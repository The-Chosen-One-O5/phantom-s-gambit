import bpy
import bmesh
import math
import os
from mathutils import Vector, Matrix

def clear_scene():
    bpy.ops.wm.read_factory_settings(use_empty=True)

def ensure_uv_and_ao(obj, base_color=(0.88, 0.85, 0.80, 1.0), ao_dark=0.52):
    """Apply transforms, ground min_z=0, add box-projected UVs and vertical+crevice vertex AO."""
    bpy.context.view_layer.objects.active = obj
    obj.select_set(True)
    bpy.ops.object.transform_apply(location=False, rotation=True, scale=True)

    mesh = obj.data
    # Ground min_z to 0
    min_z = min((v.co.z for v in mesh.vertices), default=0.0)
    max_z = max((v.co.z for v in mesh.vertices), default=1.0)
    height = max(max_z - min_z, 1e-4)
    for v in mesh.vertices:
        v.co.z -= min_z
    mesh.update()

    # Create UV map using simple cylindrical/box projection
    bm = bmesh.new()
    bm.from_mesh(mesh)
    uv_layer = bm.loops.layers.uv.verify()
    color_layer = bm.loops.layers.color.verify()

    for face in bm.faces:
        n = face.normal
        ax, ay, az = abs(n.x), abs(n.y), abs(n.z)
        for loop in face.loops:
            co = loop.vert.co
            if az >= ax and az >= ay:
                u, v_coord = co.x * 1.2 + 0.5, co.y * 1.2 + 0.5
            elif ax >= ay:
                u, v_coord = co.y * 1.2 + 0.5, co.z / height
            else:
                u, v_coord = co.x * 1.2 + 0.5, co.z / height
            loop[uv_layer].uv = (u, v_coord)

            # Vertical gradient AO + slight normal upward boost
            t = max(0.0, min(1.0, co.z / height))
            n_boost = 0.88 + 0.12 * max(0.0, loop.vert.normal.z)
            ao = (ao_dark + (1.0 - ao_dark) * (0.35 + 0.65 * (t ** 0.65))) * n_boost
            loop[color_layer] = (
                min(1.0, base_color[0] * ao),
                min(1.0, base_color[1] * ao),
                min(1.0, base_color[2] * ao),
                1.0,
            )

    bm.to_mesh(mesh)
    bm.free()

    # Assign vertex-color material
    mat = bpy.data.materials.new(name=f"Mat_{obj.name}")
    mat.use_nodes = True
    nodes = mat.node_tree.nodes
    links = mat.node_tree.links
    bsdf = nodes.get("Principled BSDF")
    vcol = nodes.new(type="ShaderNodeVertexColor")
    vcol.layer_name = mesh.color_attributes[0].name
    links.new(vcol.outputs["Color"], bsdf.inputs["Base Color"])
    bsdf.inputs["Roughness"].default_value = 0.42
    bsdf.inputs["Metallic"].default_value = 0.08
    mesh.materials.clear()
    mesh.materials.append(mat)

    obj.select_set(False)
    return obj

def make_lathe(name, profile, segments=16):
    """Build a closed revolved mesh from a list of (radius, z) points."""
    bm = bmesh.new()
    rings = []
    for r, z in profile:
        if r <= 1e-4:
            v = bm.verts.new((0.0, 0.0, z))
            rings.append([v])
        else:
            ring = []
            for i in range(segments):
                ang = (2.0 * math.pi * i) / segments
                ring.append(bm.verts.new((r * math.cos(ang), r * math.sin(ang), z)))
            rings.append(ring)

    for k in range(len(rings) - 1):
        r0 = rings[k]
        r1 = rings[k + 1]
        if len(r0) == 1 and len(r1) > 1:
            for i in range(segments):
                j = (i + 1) % segments
                bm.faces.new((r0[0], r1[j], r1[i]))
        elif len(r0) > 1 and len(r1) == 1:
            for i in range(segments):
                j = (i + 1) % segments
                bm.faces.new((r0[i], r0[j], r1[0]))
        elif len(r0) > 1 and len(r1) > 1:
            for i in range(segments):
                j = (i + 1) % segments
                bm.faces.new((r0[i], r0[j], r1[j], r1[i]))

    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    mesh = bpy.data.meshes.new(name)
    bm.to_mesh(mesh)
    bm.free()
    obj = bpy.data.objects.new(name, mesh)
    bpy.context.collection.objects.link(obj)
    return obj

def join_objects(objs, final_name):
    bpy.ops.object.select_all(action='DESELECT')
    for o in objs:
        o.select_set(True)
    bpy.context.view_layer.objects.active = objs[0]
    if len(objs) > 1:
        bpy.ops.object.join()
    res = bpy.context.view_layer.objects.active
    res.name = final_name
    res.data.name = final_name
    res.select_set(False)
    return res

def add_box(bm, center, size, rot_euler=(0, 0, 0)):
    mat = Matrix.Translation(center) @ Matrix.Rotation(rot_euler[2], 4, 'Z') @ Matrix.Rotation(rot_euler[1], 4, 'Y') @ Matrix.Rotation(rot_euler[0], 4, 'X')
    ret = bmesh.ops.create_cube(bm, size=1.0)
    verts = ret['verts']
    for v in verts:
        v.co.x *= size[0]
        v.co.y *= size[1]
        v.co.z *= size[2]
        v.co = mat @ v.co

def build_pawn():
    profile = [
        (0.0, 0.0), (0.30, 0.0), (0.31, 0.06), (0.26, 0.11),
        (0.24, 0.15), (0.16, 0.24), (0.11, 0.44), (0.17, 0.48),
        (0.10, 0.52), (0.15, 0.59), (0.17, 0.67), (0.14, 0.75),
        (0.07, 0.80), (0.0, 0.82)
    ]
    obj = make_lathe("Pawn", profile, segments=14)
    return ensure_uv_and_ao(obj)

def build_rook():
    profile = [
        (0.0, 0.0), (0.34, 0.0), (0.35, 0.07), (0.29, 0.13),
        (0.26, 0.18), (0.20, 0.28), (0.17, 0.68), (0.25, 0.74),
        (0.26, 0.86), (0.18, 0.86), (0.18, 0.78), (0.0, 0.78)
    ]
    base = make_lathe("Rook_base", profile, segments=16)

    # Crenellations (6 battlements around the rim)
    bm = bmesh.new()
    for i in range(6):
        ang = (2.0 * math.pi * i) / 6.0
        r = 0.22
        add_box(bm, (r * math.cos(ang), r * math.sin(ang), 0.91), (0.09, 0.13, 0.12), (0, 0, ang))
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    m = bpy.data.meshes.new("Rook_crens")
    bm.to_mesh(m)
    bm.free()
    crens = bpy.data.objects.new("Rook_crens", m)
    bpy.context.collection.objects.link(crens)

    obj = join_objects([base, crens], "Rook")
    return ensure_uv_and_ao(obj)

def build_bishop():
    profile = [
        (0.0, 0.0), (0.33, 0.0), (0.34, 0.07), (0.28, 0.13),
        (0.24, 0.18), (0.16, 0.30), (0.12, 0.60), (0.20, 0.65),
        (0.13, 0.70), (0.20, 0.82), (0.21, 0.94), (0.14, 1.07),
        (0.05, 1.15), (0.08, 1.20), (0.06, 1.25), (0.0, 1.27)
    ]
    obj = make_lathe("Bishop", profile, segments=14)
    return ensure_uv_and_ao(obj)

def build_knight():
    # Pedestal
    profile = [
        (0.0, 0.0), (0.34, 0.0), (0.35, 0.07), (0.29, 0.13),
        (0.25, 0.19), (0.21, 0.27), (0.0, 0.27)
    ]
    base = make_lathe("Knight_base", profile, segments=14)

    # Sculpted angular low-poly horse head & arched neck
    bm = bmesh.new()
    # Neck lower
    add_box(bm, (0.0, -0.02, 0.44), (0.24, 0.30, 0.36), (0.20, 0, 0))
    # Neck upper arched forward
    add_box(bm, (0.0, 0.04, 0.70), (0.21, 0.28, 0.34), (-0.30, 0, 0))
    # Head / snout angled down-forward (+Y is forward)
    add_box(bm, (0.0, 0.18, 0.80), (0.17, 0.34, 0.18), (0.45, 0, 0))
    # Snout tip
    add_box(bm, (0.0, 0.32, 0.73), (0.13, 0.14, 0.13), (0.55, 0, 0))
    # Mane ridge along back (-Y)
    add_box(bm, (0.0, -0.14, 0.64), (0.09, 0.14, 0.44), (-0.15, 0, 0))
    # Ears
    add_box(bm, (-0.07, 0.02, 0.96), (0.05, 0.07, 0.16), (-0.25, 0, 0))
    add_box(bm, (0.07, 0.02, 0.96), (0.05, 0.07, 0.16), (-0.25, 0, 0))

    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    m = bpy.data.meshes.new("Knight_head")
    bm.to_mesh(m)
    bm.free()
    head = bpy.data.objects.new("Knight_head", m)
    bpy.context.collection.objects.link(head)

    obj = join_objects([base, head], "Knight")
    return ensure_uv_and_ao(obj)

def build_queen():
    profile = [
        (0.0, 0.0), (0.37, 0.0), (0.38, 0.08), (0.31, 0.15),
        (0.27, 0.21), (0.18, 0.36), (0.14, 0.80), (0.23, 0.87),
        (0.15, 0.93), (0.24, 1.08), (0.27, 1.18), (0.18, 1.24),
        (0.10, 1.32), (0.08, 1.38), (0.0, 1.41)
    ]
    base = make_lathe("Queen_base", profile, segments=16)

    # Crown spikes (8 points)
    bm = bmesh.new()
    for i in range(8):
        ang = (2.0 * math.pi * i) / 8.0
        r = 0.24
        add_box(bm, (r * math.cos(ang), r * math.sin(ang), 1.25), (0.05, 0.05, 0.16), (0.0, 0.22, ang))
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    m = bpy.data.meshes.new("Queen_crown")
    bm.to_mesh(m)
    bm.free()
    crown = bpy.data.objects.new("Queen_crown", m)
    bpy.context.collection.objects.link(crown)

    obj = join_objects([base, crown], "Queen")
    return ensure_uv_and_ao(obj)

def build_king():
    profile = [
        (0.0, 0.0), (0.39, 0.0), (0.40, 0.08), (0.33, 0.16),
        (0.28, 0.23), (0.19, 0.39), (0.15, 0.88), (0.25, 0.96),
        (0.17, 1.03), (0.26, 1.20), (0.28, 1.30), (0.18, 1.35),
        (0.0, 1.36)
    ]
    base = make_lathe("King_base", profile, segments=16)

    # Royal cross on top
    bm = bmesh.new()
    add_box(bm, (0.0, 0.0, 1.49), (0.07, 0.07, 0.28))
    add_box(bm, (0.0, 0.0, 1.52), (0.22, 0.07, 0.07))
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    m = bpy.data.meshes.new("King_cross")
    bm.to_mesh(m)
    bm.free()
    cross = bpy.data.objects.new("King_cross", m)
    bpy.context.collection.objects.link(cross)

    obj = join_objects([base, cross], "King")
    return ensure_uv_and_ao(obj)

def build_sword():
    """Spectral royal broadsword for Queen capture animation (pivot at hilt)."""
    bm = bmesh.new()
    # Pommel
    add_box(bm, (0.0, 0.0, 0.05), (0.08, 0.08, 0.08))
    # Grip
    add_box(bm, (0.0, 0.0, 0.20), (0.05, 0.05, 0.24))
    # Crossguard
    add_box(bm, (0.0, 0.0, 0.34), (0.38, 0.07, 0.06))
    # Blade main
    add_box(bm, (0.0, 0.0, 0.86), (0.11, 0.03, 1.00))
    # Blade tip
    add_box(bm, (0.0, 0.0, 1.44), (0.07, 0.025, 0.18))
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    m = bpy.data.meshes.new("Sword")
    bm.to_mesh(m)
    bm.free()
    obj = bpy.data.objects.new("Sword", m)
    bpy.context.collection.objects.link(obj)
    return ensure_uv_and_ao(obj, base_color=(0.85, 0.90, 1.0, 1.0), ao_dark=0.65)

def build_revolver():
    """Dark iron revolver for Host checkmate finale (barrel points along +Y)."""
    bm = bmesh.new()
    # Grip
    add_box(bm, (0.0, -0.14, 0.12), (0.08, 0.11, 0.26), (-0.32, 0, 0))
    # Frame
    add_box(bm, (0.0, 0.04, 0.26), (0.09, 0.30, 0.13))
    # Cylinder
    ret = bmesh.ops.create_cone(
        bm, cap_ends=True, cap_tris=False, segments=10,
        radius1=0.075, radius2=0.075, depth=0.14
    )
    rot_x = Matrix.Rotation(math.pi / 2.0, 4, 'X')
    for v in ret['verts']:
        v.co = (Matrix.Translation((0.0, 0.06, 0.28)) @ rot_x) @ v.co
    # Barrel (+Y)
    add_box(bm, (0.0, 0.34, 0.30), (0.055, 0.36, 0.065))
    # Sight
    add_box(bm, (0.0, 0.50, 0.345), (0.02, 0.04, 0.03))
    # Hammer
    add_box(bm, (0.0, -0.11, 0.33), (0.03, 0.07, 0.06), (0.4, 0, 0))
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    m = bpy.data.meshes.new("Revolver")
    bm.to_mesh(m)
    bm.free()
    obj = bpy.data.objects.new("Revolver", m)
    bpy.context.collection.objects.link(obj)
    return ensure_uv_and_ao(obj, base_color=(0.24, 0.25, 0.28, 1.0), ao_dark=0.45)

def build_candelabra():
    """Ornate gothic iron candelabra with 3 candles."""
    stem_profile = [
        (0.0, 0.0), (0.28, 0.0), (0.29, 0.05), (0.22, 0.10),
        (0.10, 0.18), (0.06, 0.62), (0.11, 0.68), (0.06, 0.74),
        (0.05, 0.92), (0.12, 0.98), (0.09, 1.00), (0.0, 1.00)
    ]
    stem = make_lathe("Cand_stem", stem_profile, segments=12)

    bm = bmesh.new()
    # Left & right curved arms
    for side in (-1.0, 1.0):
        add_box(bm, (side * 0.16, 0.0, 0.78), (0.30, 0.04, 0.04), (0, -side * 0.28, 0))
        add_box(bm, (side * 0.30, 0.0, 0.87), (0.04, 0.04, 0.18))
        # Drip saucer
        ret = bmesh.ops.create_cone(bm, cap_ends=True, cap_tris=False, segments=10, radius1=0.06, radius2=0.10, depth=0.04)
        for v in ret['verts']:
            v.co += Vector((side * 0.30, 0.0, 0.96))
        # Wax candle
        ret2 = bmesh.ops.create_cone(bm, cap_ends=True, cap_tris=False, segments=10, radius1=0.045, radius2=0.042, depth=0.34)
        for v in ret2['verts']:
            v.co += Vector((side * 0.30, 0.0, 1.15))

    # Center wax candle (taller)
    ret3 = bmesh.ops.create_cone(bm, cap_ends=True, cap_tris=False, segments=10, radius1=0.05, radius2=0.046, depth=0.42)
    for v in ret3['verts']:
        v.co += Vector((0.0, 0.0, 1.21))

    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    m = bpy.data.meshes.new("Cand_arms")
    bm.to_mesh(m)
    bm.free()
    arms = bpy.data.objects.new("Cand_arms", m)
    bpy.context.collection.objects.link(arms)

    obj = join_objects([stem, arms], "Candelabra")
    return ensure_uv_and_ao(obj, base_color=(0.35, 0.30, 0.25, 1.0), ao_dark=0.35)

def main():
    clear_scene()
    objs = [
        build_pawn(),
        build_rook(),
        build_knight(),
        build_bishop(),
        build_queen(),
        build_king(),
        build_sword(),
        build_revolver(),
        build_candelabra(),
    ]
    # Keep each object centered at origin so cloning by name in Three.js has exact local origin
    for o in objs:
        o.location = (0.0, 0.0, 0.0)

    out_path = "/workspace/assets/models/chess_pieces.glb"
    os.makedirs(os.path.dirname(out_path), exist_ok=True)
    bpy.ops.export_scene.gltf(
        filepath=out_path,
        export_format='GLB',
        export_lights=False,
        export_image_format='WEBP',
        export_image_quality=85,
        export_vertex_color='ACTIVE',
    )
    print(f"Exported {out_path} with {len(objs)} meshes.")

if __name__ == "__main__":
    main()
