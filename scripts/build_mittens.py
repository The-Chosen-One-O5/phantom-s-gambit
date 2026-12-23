import bpy
import bmesh
import math
import os
from mathutils import Vector, Matrix

def clear_scene():
    bpy.ops.wm.read_factory_settings(use_empty=True)

def make_uv_and_vcol(obj, color_fn, roughness=0.58, metallic=0.05, emit_color=None, emit_strength=0.0):
    bpy.context.view_layer.objects.active = obj
    obj.select_set(True)
    bpy.ops.object.transform_apply(location=False, rotation=True, scale=True)

    mesh = obj.data
    min_z = min((v.co.z for v in mesh.vertices), default=0.0)
    max_z = max((v.co.z for v in mesh.vertices), default=1.0)
    height = max(max_z - min_z, 1e-4)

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
                u, v_coord = co.x * 0.9 + 0.5, co.y * 0.9 + 0.5
            elif ax >= ay:
                u, v_coord = co.y * 0.9 + 0.5, (co.z - min_z) / height
            else:
                u, v_coord = co.x * 0.9 + 0.5, (co.z - min_z) / height
            loop[uv_layer].uv = (u, v_coord)
            loop[color_layer] = color_fn(co, loop.vert.normal, min_z, height)

    bm.to_mesh(mesh)
    bm.free()

    mat = bpy.data.materials.new(name=f"Mat_{obj.name}")
    mat.use_nodes = True
    nodes = mat.node_tree.nodes
    links = mat.node_tree.links
    bsdf = nodes.get("Principled BSDF")
    vcol = nodes.new(type="ShaderNodeVertexColor")
    vcol.layer_name = mesh.color_attributes[0].name
    links.new(vcol.outputs["Color"], bsdf.inputs["Base Color"])
    bsdf.inputs["Roughness"].default_value = roughness
    bsdf.inputs["Metallic"].default_value = metallic
    if emit_color is not None and emit_strength > 0.0:
        bsdf.inputs["Emission Color"].default_value = emit_color
        bsdf.inputs["Emission Strength"].default_value = emit_strength

    mesh.materials.clear()
    mesh.materials.append(mat)
    obj.select_set(False)
    return obj

def join_objs(objs, name):
    bpy.ops.object.select_all(action='DESELECT')
    for o in objs:
        o.select_set(True)
    bpy.context.view_layer.objects.active = objs[0]
    if len(objs) > 1:
        bpy.ops.object.join()
    obj = bpy.context.active_object
    bpy.ops.object.transform_apply(location=True, rotation=True, scale=True)
    obj.name = name
    obj.data.name = name
    return obj

def create_ico(name, loc, scale, subdiv=1, rot=(0, 0, 0)):
    bpy.ops.mesh.primitive_ico_sphere_add(subdivisions=subdiv, radius=1.0, location=loc, rotation=rot)
    obj = bpy.context.active_object
    obj.name = name
    obj.scale = scale
    bpy.ops.object.transform_apply(location=False, rotation=True, scale=True)
    return obj

def create_cone(name, loc, r1, r2, depth, verts=6, rot=(0, 0, 0), scale=(1, 1, 1)):
    bpy.ops.mesh.primitive_cone_add(vertices=verts, radius1=r1, radius2=r2, depth=depth, location=loc, rotation=rot)
    obj = bpy.context.active_object
    obj.name = name
    obj.scale = scale
    bpy.ops.object.transform_apply(location=False, rotation=True, scale=True)
    return obj

def create_cyl(name, loc, r, depth, verts=8, rot=(0, 0, 0), scale=(1, 1, 1)):
    bpy.ops.mesh.primitive_cylinder_add(vertices=verts, radius=r, depth=depth, location=loc, rotation=rot)
    obj = bpy.context.active_object
    obj.name = name
    obj.scale = scale
    bpy.ops.object.transform_apply(location=False, rotation=True, scale=True)
    return obj

def build_mittens():
    clear_scene()

    # Orientation: Front of cat faces -Y in Blender (which exports to +Z in glTF/Three.js)
    # Total height ~2.35 units, base at z = 0.

    # 1. TORSO + SHOULDERS + PAWS + SPECTRAL TAIL
    torso_parts = []
    # Main hunched ghostly body
    body = create_cone("BodyCore", (0, 0.08, 0.78), r1=0.72, r2=0.46, depth=1.56, verts=9, scale=(1.05, 0.85, 1.0))
    # Subtle low-poly hunch/ribbed silhouette
    for v in body.data.vertices:
        if v.co.z > 0.7:
            v.co.y -= 0.08 * ((v.co.z - 0.7) / 0.85)
    body.data.update()
    torso_parts.append(body)

    # Spectral ruff / chest fluff
    chest = create_ico("ChestFluff", (0, -0.32, 1.02), (0.42, 0.28, 0.44), subdiv=1)
    torso_parts.append(chest)

    # Hunched shoulders
    for sx in (-1, 1):
        sh = create_ico(f"Shoulder_{sx}", (sx * 0.48, -0.05, 1.24), (0.28, 0.28, 0.24), subdiv=1)
        torso_parts.append(sh)
        # Front upper legs reaching forward toward table
        arm = create_cyl(f"Arm_{sx}", (sx * 0.46, -0.34, 0.72), r=0.14, depth=0.92, verts=7, rot=(0.45, 0, sx * -0.14))
        torso_parts.append(arm)
        # Paws resting forward
        paw = create_ico(f"Paw_{sx}", (sx * 0.42, -0.62, 0.22), (0.18, 0.24, 0.12), subdiv=1)
        torso_parts.append(paw)
        # 3 sharp spectral claws per paw
        for ci in (-1, 0, 1):
            claw = create_cone(
                f"Claw_{sx}_{ci}",
                (sx * 0.42 + ci * 0.065, -0.82, 0.17),
                r1=0.024, r2=0.002, depth=0.14, verts=4,
                rot=(math.radians(82), 0, ci * -0.12)
            )
            torso_parts.append(claw)

    # Curled spectral tail rising ominously behind right side
    tail_pts = [
        (0.28, 0.42, 0.28, 0.11),
        (0.58, 0.48, 0.56, 0.095),
        (0.76, 0.36, 0.96, 0.085),
        (0.78, 0.18, 1.38, 0.075),
        (0.68, 0.04, 1.72, 0.055),
    ]
    for i, (tx, ty, tz, tr) in enumerate(tail_pts):
        seg = create_ico(f"Tail_{i}", (tx, ty, tz), (tr, tr, tr * 1.45), subdiv=1)
        torso_parts.append(seg)

    torso = join_objs(torso_parts, "MittensTorso")
    # Ground torso to z = 0
    min_tz = min(v.co.z for v in torso.data.vertices)
    for v in torso.data.vertices:
        v.co.z -= min_tz
    torso.data.update()

    def torso_color(co, n, mz, h):
        t = max(0.0, min(1.0, (co.z - mz) / h))
        # Dark ghostly charcoal-slate fur with pale ash chest ruff & claws
        is_chest = (co.y < -0.35 and abs(co.x) < 0.34 and 0.65 < co.z < 1.38)
        is_paw_tip = (co.y < -0.68 and co.z < 0.28)
        if is_paw_tip:
            base = (0.76, 0.74, 0.70)
        elif is_chest:
            base = (0.46, 0.48, 0.54)
        else:
            base = (0.14, 0.14, 0.18)
        ao = 0.52 + 0.48 * (t ** 0.6)
        rim = 0.9 + 0.12 * max(0.0, -n.y)
        return (min(1.0, base[0] * ao * rim), min(1.0, base[1] * ao * rim), min(1.0, base[2] * ao * rim), 1.0)

    make_uv_and_vcol(torso, torso_color, roughness=0.72, metallic=0.04)

    # 2. HEAD + EARS + CHEEKS + NOSE (kept centered around neck pivot at z = 1.48)
    # Build head meshes in local coordinates around origin (0, 0, 0) then place object at (0, -0.10, 1.56)
    head_parts = []
    # Main cranium (wide feline low-poly skull)
    skull = create_ico("Skull", (0, 0.0, 0.18), (0.56, 0.48, 0.48), subdiv=2)
    # Sculpt angular cat cheekbones & slight brow ridge
    for v in skull.data.vertices:
        # Narrow chin slightly, widen cheeks
        if v.co.z < 0.12:
            v.co.x *= 0.84
        if -0.05 < v.co.z < 0.18 and abs(v.co.x) > 0.25:
            v.co.x *= 1.14
        # Flatten front face slightly for huge staring eyes
        if v.co.y < -0.22:
            v.co.y = -0.22 + (v.co.y + 0.22) * 0.65
    skull.data.update()
    head_parts.append(skull)

    # Cheek fur tufts
    for sx in (-1, 1):
        tuft1 = create_cone(f"TuftA_{sx}", (sx * 0.56, -0.04, 0.04), 0.14, 0.01, 0.34, verts=4, rot=(0, sx * math.radians(108), 0))
        tuft2 = create_cone(f"TuftB_{sx}", (sx * 0.52, -0.02, -0.08), 0.11, 0.01, 0.28, verts=4, rot=(0, sx * math.radians(118), 0))
        head_parts.extend([tuft1, tuft2])

    # Snout / muzzle pads
    muzzle = create_ico("Muzzle", (0, -0.34, 0.02), (0.28, 0.18, 0.16), subdiv=1)
    head_parts.append(muzzle)

    # Small dark triangular cat nose
    nose = create_cone("Nose", (0, -0.49, 0.08), 0.075, 0.01, 0.08, verts=3, rot=(math.radians(90), math.radians(180), 0))
    head_parts.append(nose)

    # Tall pointed cat ears
    for sx in (-1, 1):
        ear = create_cone(
            f"Ear_{sx}",
            (sx * 0.36, 0.02, 0.72),
            r1=0.22, r2=0.015, depth=0.62, verts=5,
            rot=(math.radians(-6), sx * math.radians(16), 0),
            scale=(1.0, 0.65, 1.0)
        )
        head_parts.append(ear)
        # Whiskers (3 sharp thin spikes per side)
        for wi, wz in enumerate((0.06, 0.01, -0.04)):
            wh = create_cone(
                f"Whisker_{sx}_{wi}",
                (sx * 0.44, -0.32, wz),
                r1=0.012, r2=0.002, depth=0.46, verts=4,
                rot=(math.radians(8 + wi * 5), sx * math.radians(90 + (wi - 1) * 9), math.radians(-12 * sx))
            )
            head_parts.append(wh)

    head = join_objs(head_parts, "MittensHead")

    def head_color(co, n, mz, h):
        # Nose dark plum/crimson-black
        if co.y < -0.44 and abs(co.x) < 0.09 and 0.03 < co.z < 0.14:
            return (0.28, 0.07, 0.10, 1.0)
        # Whiskers pale bone-white
        if abs(co.x) > 0.32 and co.y < -0.22 and -0.10 < co.z < 0.12:
            return (0.78, 0.80, 0.84, 1.0)
        # Inner ear dark hollow
        if co.z > 0.48 and co.y < -0.02 and abs(co.x) > 0.18:
            return (0.06, 0.04, 0.08, 1.0)
        # Muzzle slightly lighter ghostly grey
        if co.y < -0.28 and abs(co.x) < 0.30 and co.z < 0.16:
            return (0.48, 0.50, 0.55, 1.0)
        # Main head dark ghostly charcoal with eerie pale highlights
        t = max(0.0, min(1.0, (co.z - mz) / h))
        ao = 0.55 + 0.45 * (t ** 0.55)
        return (0.16 * ao, 0.16 * ao, 0.21 * ao, 1.0)

    make_uv_and_vcol(head, head_color, roughness=0.66, metallic=0.05)

    # 3. HUGE WIDE-EYED STARING EYES (bulging, unblinking, ghostly pale yellow-white)
    eye_parts = []
    for sx in (-1, 1):
        eye = create_ico(f"Eye_{sx}", (sx * 0.21, -0.37, 0.24), (0.165, 0.135, 0.175), subdiv=2)
        eye_parts.append(eye)
    eyes = join_objs(eye_parts, "MittensEyes")

    def eye_color(co, n, mz, h):
        # Subtle sickly pale-yellow rim darkening at edges for bulging 3D depth
        edge = max(0.0, min(1.0, -n.y))
        r = 0.94 * (0.78 + 0.22 * edge)
        g = 0.92 * (0.76 + 0.24 * edge)
        b = 0.72 * (0.68 + 0.32 * edge)
        return (r, g, b, 1.0)

    make_uv_and_vcol(eyes, eye_color, roughness=0.14, metallic=0.02, emit_color=(0.95, 0.90, 0.62, 1.0), emit_strength=0.45)

    # 4. PINPOINT UNHINGED PUPILS (tiny staring black dots right in the center of the huge eyes)
    pupil_parts = []
    for sx in (-1, 1):
        # Vertical slit / tiny dilated pinpoint pupil
        pup = create_ico(f"Pupil_{sx}", (sx * 0.205, -0.495, 0.24), (0.036, 0.026, 0.068), subdiv=1)
        pupil_parts.append(pup)
    pupils = join_objs(pupil_parts, "MittensPupils")

    def pupil_color(co, n, mz, h):
        return (0.02, 0.01, 0.02, 1.0)

    make_uv_and_vcol(pupils, pupil_color, roughness=0.08, metallic=0.1)

    # 5. SINISTER CHESHIRE GRIN + SHARP FANGS
    grin_parts = []
    # Dark mouth cavity arc
    for i in range(-4, 5):
        ang = i * 0.22
        gx = math.sin(ang) * 0.34
        gy = -0.34 - math.cos(ang) * 0.11
        gz = -0.10 + (i * i) * 0.0085
        seg = create_ico(f"GrinCav_{i}", (gx, gy, gz), (0.055, 0.04, 0.045), subdiv=1)
        grin_parts.append(seg)

    # Sharp white teeth & fangs along the wide grin
    for i in range(-3, 4):
        ang = i * 0.24
        tx = math.sin(ang) * 0.31
        ty = -0.365 - math.cos(ang) * 0.11
        tz = -0.095 + (i * i) * 0.008
        is_fang = abs(i) == 2
        tooth = create_cone(
            f"Tooth_{i}",
            (tx, ty, tz),
            r1=0.026 if is_fang else 0.020,
            r2=0.003,
            depth=0.085 if is_fang else 0.052,
            verts=4,
            rot=(math.radians(175), 0, 0)
        )
        grin_parts.append(tooth)

    grin = join_objs(grin_parts, "MittensGrin")

    def grin_color(co, n, mz, h):
        # Teeth are further forward (-y) and sharp white; cavity is deep blood-black
        if co.y < -0.435 or co.z < -0.11:
            return (0.94, 0.92, 0.88, 1.0)
        return (0.08, 0.01, 0.02, 1.0)

    make_uv_and_vcol(grin, grin_color, roughness=0.25, metallic=0.05)

    # Keep head sub-meshes at origin in local space? No, let's position them cleanly at neck height in GLB
    # so pf-glb-check sees a grounded complete cat bust (minY = 0), while Three.js can reparent Head/Eyes/Pupils/Grin
    # under a pivot group at (0, 1.56, 0.10) by subtracting the pivot offset!
    # Actually, even cleaner: parent Head, Eyes, Pupils, Grin to an Empty "HeadPivot" at (0, -0.08, 1.52) in Blender!
    pivot = bpy.data.objects.new("MittensHeadPivot", None)
    bpy.context.collection.objects.link(pivot)
    pivot.location = (0.0, -0.08, 1.52)

    for part in (head, eyes, pupils, grin):
        part.parent = pivot
        part.location = (0.0, 0.0, 0.0)

    os.makedirs("/workspace/assets/models", exist_ok=True)
    out_path = "/workspace/assets/models/mittens_cat.glb"
    bpy.ops.export_scene.gltf(
        filepath=out_path,
        export_format='GLB',
        export_lights=False,
        export_image_format='WEBP',
        export_image_quality=85,
        export_vertex_color='ACTIVE',
    )
    print("Exported Mittens model to:", out_path)

if __name__ == "__main__":
    build_mittens()
