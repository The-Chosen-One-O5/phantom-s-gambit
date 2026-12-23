import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import type { ChessMove, Color, Piece, PieceType } from '../types';
import { warmupShaders } from './shaderWarmup';
import {
  createBloodStainTexture,
  createPieceWearTexture,
  createScarredTableTexture,
  createWornSquareTexture,
} from './wearTextures';

const SQ_SIZE = 0.62;
const BOARD_Y = 0.04;

const PIECE_NAME_MAP: Record<PieceType, string> = {
  p: 'Pawn',
  r: 'Rook',
  n: 'Knight',
  b: 'Bishop',
  q: 'Queen',
  k: 'King',
};

const PIECE_SCALE_MAP: Record<PieceType, number> = {
  p: 0.64,
  r: 0.66,
  n: 0.66,
  b: 0.66,
  q: 0.68,
  k: 0.70,
};

type MicroTwitchKind = 'neck_snap' | 'shudder' | 'red_flash';

interface ActivePieceMesh {
  id: string;
  color: Color;
  type: PieceType;
  square: number;
  group: THREE.Group;
  mesh: THREE.Mesh;
  baseTiltX: number;
  baseTiltZ: number;
}

interface SplinterParticle {
  mesh: THREE.Mesh;
  vel: THREE.Vector3;
  rotVel: THREE.Vector3;
  life: number;
  maxLife: number;
}

interface HangingBulb {
  index: number;
  pivot: THREE.Group;
  anchorPos: THREE.Vector3;
  cordLen: number;
  bulbMesh: THREE.Mesh;
  bulbMat: THREE.MeshStandardMaterial;
  filamentMesh: THREE.Mesh;
  filamentMat: THREE.MeshBasicMaterial;
  brokenRimMesh: THREE.Mesh;
  light: THREE.PointLight;
  intact: boolean;
  blastFlashTimer: number;
  swayPhase: number;
  swaySpeed: number;
  swayAmp: number;
  flickerSeed: number;
}

interface MoveAnimState {
  move: ChessMove;
  attacker: ActivePieceMesh;
  victim: ActivePieceMesh | null;
  rookPartner: { piece: ActivePieceMesh; fromPos: THREE.Vector3; toPos: THREE.Vector3 } | null;
  startPos: THREE.Vector3;
  endPos: THREE.Vector3;
  elapsed: number;
  duration: number;
  impactTriggered: boolean;
  onImpact: () => void;
  onComplete: () => void;
}

const NOOP_RAYCAST = (): void => {};

function hashId(str: string): number {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

export class HorrorChessScene {
  public renderer: THREE.WebGLRenderer;
  public scene: THREE.Scene;
  public camera: THREE.PerspectiveCamera;

  private canvas: HTMLCanvasElement;
  private raycaster = new THREE.Raycaster();
  private pointer = new THREE.Vector2();

  private tableGroup = new THREE.Group();
  private boardGroup = new THREE.Group();
  private squareMeshes: THREE.Mesh[] = [];
  private piecesById = new Map<string, ActivePieceMesh>();
  private pieceGeometries = new Map<string, THREE.BufferGeometry>();
  private damagedPieceGeometries = new Map<string, THREE.BufferGeometry>();

  private whitePieceMat!: THREE.MeshStandardMaterial;
  private blackPieceMat!: THREE.MeshStandardMaterial;
  private wornWhitePieceMat!: THREE.MeshStandardMaterial;
  private wornBlackPieceMat!: THREE.MeshStandardMaterial;

  // Selection & indicator overlays
  private selectRing!: THREE.Mesh;
  private checkRing!: THREE.Mesh;
  private lastFromPlate!: THREE.Mesh;
  private lastToPlate!: THREE.Mesh;
  private legalDots: THREE.Mesh[] = [];
  private captureRings: THREE.Mesh[] = [];

  // Cold Lighting & 4 Overhead Hanging Bulbs
  private hemiLight!: THREE.HemisphereLight;
  private dirLight!: THREE.DirectionalLight;
  private hangingBulbs: HangingBulb[] = [];
  private bulbGlassShards: SplinterParticle[] = [];
  private bulbSparks: SplinterParticle[] = [];
  private bulbRattle = 0;
  private bulbBloodTimer = 0;
  private suffocatingDarkTurns = 0;
  private pendingBulbShatters = 0;
  private bulbShatterDelay = 0;
  private onBulbShatterCallback: ((bulbIndex: number, remaining: number) => void) | null = null;

  // Tension / Position Evaluation
  private whiteEvalCp = 0;
  private whiteInCheck = false;
  private blackInCheck = false;

  // Ghost Host (Levy) + Mittens (Round 2 Boss) + Micro-Twitches
  private activeHost: 'levy' | 'mittens' = 'levy';
  private hostGroup = new THREE.Group();
  private hostHeadGroup = new THREE.Group();
  private hostPortraitMesh!: THREE.Mesh;
  private hostPortraitMat!: THREE.MeshStandardMaterial;
  private hostNormalTex!: THREE.Texture;
  private hostDistortedTex!: THREE.Texture;
  private hostDistorted = false;
  private hostRevolverGroup = new THREE.Group();
  private hostGlareTimer = 0;
  private hostShattered = false;

  // Mittens portrait bust (wide-eyed ginger cat, swaps to distorted screaming cat at < 60s)
  private mittensGroup = new THREE.Group();
  private mittensHeadGroup = new THREE.Group();
  private mittensPortraitMesh!: THREE.Mesh;
  private mittensPortraitMat!: THREE.MeshStandardMaterial;
  private mittensNormalTex!: THREE.Texture;
  private mittensDistortedTex!: THREE.Texture;
  private mittensDistorted = false;
  private mittensAuraMat: THREE.ShaderMaterial | null = null;
  private mittensEmergeProgress = 1;
  private mittensManiacalTimer = 0;

  // Micro-twitch state (triggered when player is in a losing position)
  private microTwitchCooldown = 3.8;
  private microTwitchTimer = 0;
  private microTwitchDuration = 0.25;
  private microTwitchKind: MicroTwitchKind = 'neck_snap';
  private microTwitchSign = 1;

  // Combat VFX (pooled & pre-warmed)
  private swordMesh!: THREE.Mesh;
  private swordMat!: THREE.MeshStandardMaterial;
  private magicRing!: THREE.Mesh;
  private magicBeam!: THREE.Mesh;
  private magicMat!: THREE.MeshBasicMaterial;
  private shockwaveRing!: THREE.Mesh;
  private shockwaveMat!: THREE.MeshBasicMaterial;
  private splinters: SplinterParticle[] = [];
  private ashParticles: SplinterParticle[] = [];
  private darkAshParticles: SplinterParticle[] = [];

  // Camera, Confinement Look-Around & Juice
  public cameraMode: 'normal' | 'high' = 'normal';
  private baseCamPos = new THREE.Vector3(0, 3.65, 4.78);
  private baseCamLook = new THREE.Vector3(0, 0.52, -1.15);
  private currentCamPos = new THREE.Vector3(0, 3.65, 4.78);
  private currentCamLook = new THREE.Vector3(0, 0.52, -1.15);
  private shakeIntensity = 0;
  private tremblingTimer = 0;

  // Look-around offsets (subtle parallax + right-drag / key peek within tight limits)
  private parallaxTargetYaw = 0;
  private parallaxTargetPitch = 0;
  private dragLookYaw = 0;
  private dragLookPitch = 0;
  private keyLookYaw = 0;
  private keyLookPitch = 0;
  private isDragLooking = false;
  private currentLookYaw = 0;
  private currentLookPitch = 0;
  private tempLookDir = new THREE.Vector3();
  private tempRightVec = new THREE.Vector3();
  private tempUpVec = new THREE.Vector3(0, 1, 0);
  private tempWorldPos = new THREE.Vector3();

  // Finale animation states
  private deathAnimActive = false;
  private deathAnimTime = 0;
  private deathShotFired = false;
  private onDeathShotCallback: (() => void) | null = null;
  private onDeathDoneCallback: (() => void) | null = null;

  private victoryAnimActive = false;
  private victoryAnimTime = 0;
  private victoryShatterFired = false;
  private onVictoryShatterCallback: (() => void) | null = null;
  private onVictoryDoneCallback: (() => void) | null = null;

  private activeAnim: MoveAnimState | null = null;
  private time = 0;
  private contextLost = false;
  private loadedTextures: THREE.Texture[] = [];

  constructor(canvas: HTMLCanvasElement) {
    this.canvas = canvas;
    this.renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: true,
      powerPreference: 'high-performance',
    });
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    this.renderer.setSize(window.innerWidth, window.innerHeight, false);
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.04;
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFShadowMap;

    this.scene = new THREE.Scene();
    // Pitch-black cold void background & dense fog so back wall crushes to pure black
    this.scene.background = new THREE.Color(0x010203);
    this.scene.fog = new THREE.FogExp2(0x010203, 0.088);

    this.camera = new THREE.PerspectiveCamera(46, window.innerWidth / window.innerHeight, 0.1, 45);
    this.updateCameraTargets();
    this.currentCamPos.copy(this.baseCamPos);
    this.currentCamLook.copy(this.baseCamLook);
    this.camera.position.copy(this.currentCamPos);
    this.camera.lookAt(this.currentCamLook);

    canvas.addEventListener('webglcontextlost', (e) => {
      e.preventDefault();
      this.contextLost = true;
    });
    canvas.addEventListener('webglcontextrestored', () => {
      this.contextLost = false;
    });
  }

  public setOnBulbShatter(cb: (bulbIndex: number, remaining: number) => void): void {
    this.onBulbShatterCallback = cb;
  }

  public async init(): Promise<void> {
    const texLoader = new THREE.TextureLoader();
    const gltfLoader = new GLTFLoader();

    const [woodTex, hostTex, hostDistortedTex, mittensTex, mittensDistortedTex, gltf] = await Promise.all([
      texLoader.loadAsync('assets/textures/dark_wood.jpg'),
      texLoader.loadAsync('assets/textures/host_bust.png'),
      texLoader.loadAsync('assets/textures/host_bust_distorted.png'),
      texLoader.loadAsync('assets/textures/mittens_bust.png'),
      texLoader.loadAsync('assets/textures/mittens_bust_distorted.png'),
      gltfLoader.loadAsync('assets/models/chess_pieces.glb'),
    ]);

    woodTex.colorSpace = THREE.SRGBColorSpace;
    woodTex.wrapS = THREE.RepeatWrapping;
    woodTex.wrapT = THREE.RepeatWrapping;
    woodTex.repeat.set(2, 2);

    hostTex.colorSpace = THREE.SRGBColorSpace;
    hostDistortedTex.colorSpace = THREE.SRGBColorSpace;
    this.hostNormalTex = hostTex;
    this.hostDistortedTex = hostDistortedTex;

    mittensTex.colorSpace = THREE.SRGBColorSpace;
    mittensDistortedTex.colorSpace = THREE.SRGBColorSpace;
    this.mittensNormalTex = mittensTex;
    this.mittensDistortedTex = mittensDistortedTex;

    // Procedural wear textures for scratched board, scarred table, blood drops, and cracked pieces
    const lightSqTex = createWornSquareTexture(true);
    const darkSqTex = createWornSquareTexture(false);
    const scarredTableTex = createScarredTableTexture();
    const pieceWearTex = createPieceWearTexture();
    const bloodTexA = createBloodStainTexture(404);
    const bloodTexB = createBloodStainTexture(809);

    this.loadedTextures = [
      woodTex,
      hostTex,
      hostDistortedTex,
      mittensTex,
      mittensDistortedTex,
      lightSqTex,
      darkSqTex,
      scarredTableTex,
      pieceWearTex,
      bloodTexA,
      bloodTexB,
    ];

    // Extract named geometries from GLB and build chipped/damaged variants
    gltf.scene.traverse((child) => {
      if (child instanceof THREE.Mesh && child.geometry) {
        this.pieceGeometries.set(child.name, child.geometry);
        if (Object.values(PIECE_NAME_MAP).includes(child.name)) {
          this.damagedPieceGeometries.set(child.name, this.createDamagedGeometry(child.geometry, child.name));
        }
      }
    });

    // Shared cold-toned piece materials (pristine + cracked/worn variants)
    this.whitePieceMat = new THREE.MeshStandardMaterial({
      color: new THREE.Color(0xdcdad2),
      roughness: 0.42,
      metalness: 0.05,
      vertexColors: true,
    });
    this.blackPieceMat = new THREE.MeshStandardMaterial({
      color: new THREE.Color(0x464b56),
      roughness: 0.34,
      metalness: 0.24,
      vertexColors: true,
    });
    this.wornWhitePieceMat = new THREE.MeshStandardMaterial({
      color: new THREE.Color(0xcbc6ba),
      map: pieceWearTex,
      roughness: 0.56,
      metalness: 0.04,
      vertexColors: true,
    });
    this.wornBlackPieceMat = new THREE.MeshStandardMaterial({
      color: new THREE.Color(0x3b3f4a),
      map: pieceWearTex,
      roughness: 0.48,
      metalness: 0.20,
      vertexColors: true,
    });

    this.setupLights();
    this.buildRoomAndTable(scarredTableTex, woodTex);
    this.buildBoardAndIndicators(lightSqTex, darkSqTex);
    this.buildBoardWearDetails(bloodTexA, bloodTexB);
    this.buildHangingBulbs();
    this.buildGhostHost(hostTex);
    this.buildMittensHost(mittensTex);
    this.buildCombatVfx();

    this.scene.add(this.tableGroup);

    await warmupShaders({
      renderer: this.renderer,
      scene: this.scene,
      camera: this.camera,
      textures: this.loadedTextures,
    });
  }

  /**
   * Clones a piece geometry and carves a subtle chip/notch in its upper profile
   * plus darkens vertex colors along a hairline crack seam.
   */
  private createDamagedGeometry(source: THREE.BufferGeometry, name: string): THREE.BufferGeometry {
    const geo = source.clone();
    const pos = geo.attributes.position;
    if (!pos) return geo;

    let minY = Infinity;
    let maxY = -Infinity;
    for (let i = 0; i < pos.count; i++) {
      const y = pos.getY(i);
      if (y < minY) minY = y;
      if (y > maxY) maxY = y;
    }
    const height = Math.max(0.01, maxY - minY);
    const chipAngle = ((hashId(name) % 360) * Math.PI) / 180;
    const chipCos = Math.cos(chipAngle);
    const chipSin = Math.sin(chipAngle);

    const col = geo.attributes.color;
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i);
      const y = pos.getY(i);
      const z = pos.getZ(i);
      const ny = (y - minY) / height;
      const radial = Math.hypot(x, z);

      if (radial > 0.04) {
        const dot = (x * chipCos + z * chipSin) / radial;
        // Localized chip near the upper rim/crown
        if (ny > 0.62 && ny < 0.96 && dot > 0.66) {
          const factor = (dot - 0.66) / 0.34;
          const indent = 1.0 - 0.28 * factor;
          pos.setXYZ(i, x * indent, y - 0.045 * height * factor, z * indent);
          if (col) {
            col.setXYZ(i, col.getX(i) * 0.55, col.getY(i) * 0.52, col.getZ(i) * 0.52);
          }
        }
        // Subtle vertical crack seam on the side
        if (ny > 0.18 && ny < 0.85 && Math.abs(dot - 0.72) < 0.08 && col) {
          col.setXYZ(i, col.getX(i) * 0.62, col.getY(i) * 0.56, col.getZ(i) * 0.56);
        }
      }
    }

    pos.needsUpdate = true;
    if (col) col.needsUpdate = true;
    geo.computeVertexNormals();
    return geo;
  }

  private setupLights(): void {
    // Cold sickly pale-blue / steel-white ambient fill; low enough for deep shadows while keeping pieces clear
    this.hemiLight = new THREE.HemisphereLight(0x7694bc, 0x0a0f18, 0.92);
    this.scene.add(this.hemiLight);

    // Steep cold overhead directional key light focused on board & host
    this.dirLight = new THREE.DirectionalLight(0xd4e8ff, 1.52);
    this.dirLight.position.set(1.2, 8.8, 2.0);
    this.dirLight.castShadow = true;
    this.dirLight.shadow.mapSize.set(1024, 1024);
    this.dirLight.shadow.camera.near = 1.0;
    this.dirLight.shadow.camera.far = 18.0;
    this.dirLight.shadow.camera.left = -5.5;
    this.dirLight.shadow.camera.right = 5.5;
    this.dirLight.shadow.camera.top = 5.5;
    this.dirLight.shadow.camera.bottom = -5.5;
    this.dirLight.shadow.bias = -0.0008;
    this.scene.add(this.dirLight);
  }

  private buildRoomAndTable(scarredTableTex: THREE.Texture, woodTex: THREE.Texture): void {
    // Crushed pitch-black walls so Levy emerges directly out of pure darkness
    const voidWallMat = new THREE.MeshStandardMaterial({
      color: new THREE.Color(0x020304),
      roughness: 0.99,
      metalness: 0.0,
    });

    const backWall = new THREE.Mesh(new THREE.PlaneGeometry(28, 16), voidWallMat);
    backWall.position.set(0, 4.2, -8.5);
    this.scene.add(backWall);

    const leftWall = new THREE.Mesh(new THREE.PlaneGeometry(24, 16), voidWallMat);
    leftWall.rotation.y = Math.PI / 2;
    leftWall.position.set(-9.5, 4.2, 0);
    this.scene.add(leftWall);

    const rightWall = new THREE.Mesh(new THREE.PlaneGeometry(24, 16), voidWallMat);
    rightWall.rotation.y = -Math.PI / 2;
    rightWall.position.set(9.5, 4.2, 0);
    this.scene.add(rightWall);

    // Pitch-black ceiling above the hanging cords
    const ceiling = new THREE.Mesh(new THREE.PlaneGeometry(26, 24), voidWallMat);
    ceiling.rotation.x = Math.PI / 2;
    ceiling.position.set(0, 6.05, 0);
    this.scene.add(ceiling);

    // Near-black floor
    const floorMat = new THREE.MeshStandardMaterial({
      map: woodTex,
      color: new THREE.Color(0x0d0f13),
      roughness: 0.92,
    });
    const floor = new THREE.Mesh(new THREE.PlaneGeometry(24, 24), floorMat);
    floor.rotation.x = -Math.PI / 2;
    floor.position.y = -2.6;
    this.scene.add(floor);

    // Cold, scarred dark wooden chess table
    const tableMat = new THREE.MeshStandardMaterial({
      map: scarredTableTex,
      color: new THREE.Color(0x6e6a68),
      roughness: 0.72,
      metalness: 0.06,
    });
    const tableTop = new THREE.Mesh(new THREE.BoxGeometry(8.2, 0.34, 6.2), tableMat);
    tableTop.position.set(0, -0.17, 0);
    tableTop.receiveShadow = true;
    tableTop.castShadow = true;
    this.tableGroup.add(tableTop);

    // Subtle 3D knife gouges along the front edge of the table
    const gougeMat = new THREE.MeshStandardMaterial({
      color: new THREE.Color(0x0c0b0c),
      roughness: 0.92,
    });
    const gougeSpecs = [
      { x: -2.1, z: 2.86, len: 0.58, rot: 0.32 },
      { x: -1.85, z: 2.91, len: 0.36, rot: 0.44 },
      { x: 1.92, z: 2.84, len: 0.64, rot: -0.28 },
      { x: 2.85, z: 0.95, len: 0.48, rot: 1.24 },
      { x: -3.05, z: -0.82, len: 0.52, rot: -1.12 },
    ];
    for (const g of gougeSpecs) {
      const gouge = new THREE.Mesh(new THREE.BoxGeometry(g.len, 0.008, 0.018), gougeMat);
      gouge.position.set(g.x, 0.002, g.z);
      gouge.rotation.y = g.rot;
      gouge.raycast = NOOP_RAYCAST;
      this.tableGroup.add(gouge);
    }

    // Table legs
    const legGeo = new THREE.BoxGeometry(0.32, 2.4, 0.32);
    const legOffsets = [[-3.6, -2.6], [3.6, -2.6], [-3.6, 2.6], [3.6, 2.6]];
    for (const [lx, lz] of legOffsets) {
      const leg = new THREE.Mesh(legGeo, tableMat);
      leg.position.set(lx, -1.5, lz);
      this.tableGroup.add(leg);
    }

    // Cold weathered board outer frame & tarnished iron/pewter trim
    const frameMat = new THREE.MeshStandardMaterial({
      map: scarredTableTex,
      color: new THREE.Color(0x3a373a),
      roughness: 0.64,
      metalness: 0.10,
    });
    const frame = new THREE.Mesh(new THREE.BoxGeometry(5.52, 0.06, 5.52), frameMat);
    frame.position.set(0, -0.01, 0);
    frame.receiveShadow = true;
    this.tableGroup.add(frame);

    const trimMat = new THREE.MeshStandardMaterial({
      color: new THREE.Color(0x4b5058),
      roughness: 0.52,
      metalness: 0.58,
    });
    const trim = new THREE.Mesh(new THREE.BoxGeometry(5.62, 0.035, 5.62), trimMat);
    trim.position.set(0, -0.025, 0);
    this.tableGroup.add(trim);
  }

  private buildBoardAndIndicators(lightSqTex: THREE.Texture, darkSqTex: THREE.Texture): void {
    const lightSqMat = new THREE.MeshStandardMaterial({
      map: lightSqTex,
      color: new THREE.Color(0xb6b9b8),
      roughness: 0.62,
      metalness: 0.04,
    });
    const darkSqMat = new THREE.MeshStandardMaterial({
      map: darkSqTex,
      color: new THREE.Color(0x525760),
      roughness: 0.66,
      metalness: 0.06,
    });
    const sqGeo = new THREE.BoxGeometry(SQ_SIZE, 0.02, SQ_SIZE);

    this.squareMeshes = new Array(64);
    for (let rank = 0; rank < 8; rank++) {
      for (let file = 0; file < 8; file++) {
        const sq = rank * 8 + file;
        const isLight = (rank + file) % 2 === 1;
        const mesh = new THREE.Mesh(sqGeo, isLight ? lightSqMat : darkSqMat);
        const pos = this.squareToWorld(sq);
        mesh.position.set(pos.x, BOARD_Y - 0.01, pos.z);
        // Rotate each square by 0/90/180/270 deg deterministically so wood grain & scratches vary naturally
        mesh.rotation.y = (((rank * 7 + file * 13) % 4) * Math.PI) / 2;
        mesh.receiveShadow = true;
        mesh.userData = { square: sq };
        this.boardGroup.add(mesh);
        this.squareMeshes[sq] = mesh;
      }
    }

    // Selection ring (cold pale steel-gold contrast)
    const ringGeo = new THREE.RingGeometry(SQ_SIZE * 0.34, SQ_SIZE * 0.45, 24);
    ringGeo.rotateX(-Math.PI / 2);
    this.selectRing = new THREE.Mesh(
      ringGeo,
      new THREE.MeshBasicMaterial({ color: 0xaad8ff, transparent: true, opacity: 0.92, side: THREE.DoubleSide })
    );
    this.selectRing.position.y = BOARD_Y + 0.009;
    this.selectRing.visible = false;
    this.boardGroup.add(this.selectRing);

    // King in check crimson ring
    this.checkRing = new THREE.Mesh(
      ringGeo,
      new THREE.MeshBasicMaterial({ color: 0xff1e24, transparent: true, opacity: 0.92, side: THREE.DoubleSide })
    );
    this.checkRing.position.y = BOARD_Y + 0.010;
    this.checkRing.visible = false;
    this.boardGroup.add(this.checkRing);

    // Last-move square plates
    const plateGeo = new THREE.PlaneGeometry(SQ_SIZE * 0.96, SQ_SIZE * 0.96);
    plateGeo.rotateX(-Math.PI / 2);
    const lastMat = new THREE.MeshBasicMaterial({
      color: 0x6ea6d8,
      transparent: true,
      opacity: 0.26,
      depthWrite: false,
    });
    this.lastFromPlate = new THREE.Mesh(plateGeo, lastMat);
    this.lastFromPlate.position.y = BOARD_Y + 0.005;
    this.lastFromPlate.visible = false;
    this.boardGroup.add(this.lastFromPlate);

    this.lastToPlate = new THREE.Mesh(plateGeo, lastMat);
    this.lastToPlate.position.y = BOARD_Y + 0.005;
    this.lastToPlate.visible = false;
    this.boardGroup.add(this.lastToPlate);

    // Pooled legal move dots & capture target rings
    const dotGeo = new THREE.CircleGeometry(SQ_SIZE * 0.14, 16);
    dotGeo.rotateX(-Math.PI / 2);
    const dotMat = new THREE.MeshBasicMaterial({ color: 0xbce0ff, transparent: true, opacity: 0.82 });

    const capRingGeo = new THREE.RingGeometry(SQ_SIZE * 0.30, SQ_SIZE * 0.44, 20);
    capRingGeo.rotateX(-Math.PI / 2);
    const capRingMat = new THREE.MeshBasicMaterial({ color: 0xff3038, transparent: true, opacity: 0.88, side: THREE.DoubleSide });

    for (let i = 0; i < 28; i++) {
      const dot = new THREE.Mesh(dotGeo, dotMat);
      dot.position.y = BOARD_Y + 0.008;
      dot.visible = false;
      this.boardGroup.add(dot);
      this.legalDots.push(dot);

      const cap = new THREE.Mesh(capRingGeo, capRingMat);
      cap.position.y = BOARD_Y + 0.009;
      cap.visible = false;
      this.boardGroup.add(cap);
      this.captureRings.push(cap);
    }

    this.tableGroup.add(this.boardGroup);
  }

  /**
   * Adds old solidified melted wax puddles onto several squares/frame edges
   * and small dark dried blood drops/stains across the board and table.
   */
  private buildBoardWearDetails(bloodTexA: THREE.Texture, bloodTexB: THREE.Texture): void {
    // 1. Old cold melted wax puddles pooling onto squares & border
    const waxMat = new THREE.MeshStandardMaterial({
      color: new THREE.Color(0x888476),
      roughness: 0.28,
      metalness: 0.02,
      transparent: true,
      opacity: 0.86,
    });
    const waxDiscGeo = new THREE.CylinderGeometry(1, 1.15, 0.014, 12);

    const waxPools: Array<{ x: number; z: number; scale: number; y: number }> = [
      // On board squares (offset near edges so pieces still read clearly)
      { x: this.squareToWorld(8).x - 0.14, z: this.squareToWorld(8).z + 0.12, scale: 0.13, y: BOARD_Y + 0.002 },   // a2
      { x: this.squareToWorld(49).x + 0.12, z: this.squareToWorld(49).z - 0.11, scale: 0.14, y: BOARD_Y + 0.002 }, // b7
      { x: this.squareToWorld(22).x + 0.13, z: this.squareToWorld(22).z + 0.10, scale: 0.12, y: BOARD_Y + 0.002 }, // g3
      { x: this.squareToWorld(47).x - 0.10, z: this.squareToWorld(47).z - 0.14, scale: 0.13, y: BOARD_Y + 0.002 }, // h6
      { x: this.squareToWorld(5).x + 0.16, z: this.squareToWorld(5).z + 0.15, scale: 0.11, y: BOARD_Y + 0.002 },   // f1
      // Dripping onto outer board frame & table
      { x: -2.62, z: 1.25, scale: 0.18, y: 0.022 },
      { x: 2.66, z: -1.42, scale: 0.17, y: 0.022 },
      { x: -2.95, z: -0.45, scale: 0.20, y: 0.004 },
    ];

    for (let i = 0; i < waxPools.length; i++) {
      const wp = waxPools[i];
      const poolGroup = new THREE.Group();
      poolGroup.position.set(wp.x, wp.y, wp.z);

      // 3 overlapping organic flattened blobs per wax puddle
      const lobeCount = 3;
      for (let l = 0; l < lobeCount; l++) {
        const lobe = new THREE.Mesh(waxDiscGeo, waxMat);
        const ang = l * 2.15 + i * 1.3;
        const dist = l === 0 ? 0 : wp.scale * 0.48;
        const r = wp.scale * (l === 0 ? 1.0 : 0.62 - l * 0.1);
        lobe.position.set(Math.cos(ang) * dist, l * 0.0018, Math.sin(ang) * dist);
        lobe.scale.set(r, 0.7 + l * 0.25, r * (0.82 + (l % 2) * 0.28));
        lobe.rotation.y = ang;
        lobe.receiveShadow = true;
        lobe.raycast = NOOP_RAYCAST;
        poolGroup.add(lobe);
      }
      this.tableGroup.add(poolGroup);
    }

    // 2. Small dark dried blood drops & stains on board squares and table edge
    const bloodMatA = new THREE.MeshStandardMaterial({
      map: bloodTexA,
      color: new THREE.Color(0x5c060a),
      roughness: 0.22,
      metalness: 0.06,
      transparent: true,
      depthWrite: false,
      polygonOffset: true,
      polygonOffsetFactor: -1,
    });
    const bloodMatB = new THREE.MeshStandardMaterial({
      map: bloodTexB,
      color: new THREE.Color(0x4c0508),
      roughness: 0.26,
      metalness: 0.04,
      transparent: true,
      depthWrite: false,
      polygonOffset: true,
      polygonOffsetFactor: -1,
    });

    const bloodDecalGeo = new THREE.PlaneGeometry(1, 1);
    bloodDecalGeo.rotateX(-Math.PI / 2);

    const bloodSpots: Array<{ x: number; z: number; size: number; y: number; rot: number; alt: boolean }> = [
      { x: this.squareToWorld(27).x + 0.08, z: this.squareToWorld(27).z - 0.06, size: 0.44, y: BOARD_Y + 0.0028, rot: 0.4, alt: false }, // d4
      { x: this.squareToWorld(36).x - 0.09, z: this.squareToWorld(36).z + 0.08, size: 0.38, y: BOARD_Y + 0.0028, rot: 2.1, alt: true },  // e5
      { x: this.squareToWorld(18).x + 0.11, z: this.squareToWorld(18).z + 0.07, size: 0.34, y: BOARD_Y + 0.0028, rot: 1.3, alt: true },  // c3
      { x: this.squareToWorld(45).x - 0.06, z: this.squareToWorld(45).z - 0.09, size: 0.40, y: BOARD_Y + 0.0028, rot: 4.5, alt: false }, // f6
      { x: this.squareToWorld(32).x + 0.04, z: this.squareToWorld(32).z + 0.05, size: 0.32, y: BOARD_Y + 0.0028, rot: 3.0, alt: true },  // a5
      { x: this.squareToWorld(54).x - 0.08, z: this.squareToWorld(54).z + 0.06, size: 0.36, y: BOARD_Y + 0.0028, rot: 5.2, alt: false }, // g7
      // Dark blood drips on table rim
      { x: 1.45, z: 2.88, size: 0.52, y: 0.003, rot: 0.9, alt: false },
      { x: -2.88, z: 1.72, size: 0.46, y: 0.003, rot: 2.7, alt: true },
    ];

    for (const bs of bloodSpots) {
      const decal = new THREE.Mesh(bloodDecalGeo, bs.alt ? bloodMatB : bloodMatA);
      decal.position.set(bs.x, bs.y, bs.z);
      decal.scale.setScalar(bs.size);
      decal.rotation.y = bs.rot;
      decal.receiveShadow = true;
      decal.raycast = NOOP_RAYCAST;
      this.tableGroup.add(decal);
    }
  }

  /**
   * Builds 4 overhead hanging light bulbs on cords above the board, swaying subtly,
   * with dedicated PointLights (kept visible=true, toggled via intensity=0) and pooled
   * glass shards & electric sparks for dramatic shattering when Levy is losing.
   */
  private buildHangingBulbs(): void {
    const cordMat = new THREE.MeshStandardMaterial({
      color: new THREE.Color(0x14161a),
      roughness: 0.9,
      metalness: 0.1,
    });
    const socketMat = new THREE.MeshStandardMaterial({
      color: new THREE.Color(0x2d3238),
      roughness: 0.55,
      metalness: 0.65,
    });
    const brokenRimMat = new THREE.MeshStandardMaterial({
      color: new THREE.Color(0x88a8c4),
      roughness: 0.25,
      metalness: 0.15,
      transparent: true,
      opacity: 0.72,
    });

    const bulbConfigs = [
      { x: -1.82, z: 0.68, cordLen: 3.36, phase: 0.2, speed: 0.92 },
      { x: 1.82, z: 0.62, cordLen: 3.30, phase: 1.9, speed: 1.04 },
      { x: -1.26, z: -1.62, cordLen: 3.42, phase: 3.5, speed: 0.86 },
      { x: 1.26, z: -1.68, cordLen: 3.37, phase: 5.1, speed: 0.98 },
    ];

    const socketGeo = new THREE.CylinderGeometry(0.052, 0.068, 0.15, 10);
    const bulbGeo = new THREE.SphereGeometry(0.115, 14, 12);
    bulbGeo.scale(0.88, 1.24, 0.88);
    const filamentGeo = new THREE.TorusGeometry(0.032, 0.008, 6, 10);
    const brokenRimGeo = new THREE.CylinderGeometry(0.055, 0.032, 0.075, 7, 1, true);

    for (let i = 0; i < bulbConfigs.length; i++) {
      const cfg = bulbConfigs[i];
      const anchorPos = new THREE.Vector3(cfg.x, 6.0, cfg.z);
      const pivot = new THREE.Group();
      pivot.position.copy(anchorPos);

      // Hanging electrical cord
      const cordGeo = new THREE.CylinderGeometry(0.012, 0.012, cfg.cordLen, 6);
      const cordMesh = new THREE.Mesh(cordGeo, cordMat);
      cordMesh.position.y = -cfg.cordLen * 0.5;
      cordMesh.raycast = NOOP_RAYCAST;
      pivot.add(cordMesh);

      // Rusted dark metal socket cap
      const socketMesh = new THREE.Mesh(socketGeo, socketMat);
      socketMesh.position.y = -cfg.cordLen;
      socketMesh.raycast = NOOP_RAYCAST;
      pivot.add(socketMesh);

      // Glass bulb mesh with cold sickly pale-blue / steel-white glow
      const bulbMat = new THREE.MeshStandardMaterial({
        color: new THREE.Color(0xdcf0ff),
        emissive: new THREE.Color(0xa6d2ff),
        emissiveIntensity: 2.1,
        roughness: 0.18,
        metalness: 0.05,
        transparent: true,
        opacity: 0.92,
      });
      const bulbMesh = new THREE.Mesh(bulbGeo, bulbMat);
      bulbMesh.position.y = -cfg.cordLen - 0.16;
      bulbMesh.raycast = NOOP_RAYCAST;
      pivot.add(bulbMesh);

      // Inner glowing filament
      const filamentMat = new THREE.MeshBasicMaterial({ color: new THREE.Color(0xf4fbff) });
      const filamentMesh = new THREE.Mesh(filamentGeo, filamentMat);
      filamentMesh.position.y = -cfg.cordLen - 0.14;
      filamentMesh.raycast = NOOP_RAYCAST;
      pivot.add(filamentMesh);

      // Jagged broken glass rim (visible only after shattering)
      const brokenRimMesh = new THREE.Mesh(brokenRimGeo, brokenRimMat);
      brokenRimMesh.position.y = -cfg.cordLen - 0.095;
      brokenRimMesh.visible = false;
      brokenRimMesh.raycast = NOOP_RAYCAST;
      pivot.add(brokenRimMesh);

      this.scene.add(pivot);

      // Dedicated PointLight (always visible=true so shaders never recompile; turned off via intensity=0)
      const light = new THREE.PointLight(0xbce0ff, 5.2, 16, 1.48);
      light.position.set(cfg.x, anchorPos.y - cfg.cordLen - 0.22, cfg.z);
      this.scene.add(light);

      this.hangingBulbs.push({
        index: i,
        pivot,
        anchorPos,
        cordLen: cfg.cordLen,
        bulbMesh,
        bulbMat,
        filamentMesh,
        filamentMat,
        brokenRimMesh,
        light,
        intact: true,
        blastFlashTimer: 0,
        swayPhase: cfg.phase,
        swaySpeed: cfg.speed,
        swayAmp: 0.022 + i * 0.003,
        flickerSeed: i * 17.3 + 4.1,
      });
    }

    // Pooled glass shards & electric sparks for bulb shattering
    const glassGeo = new THREE.TetrahedronGeometry(0.048, 0);
    const glassMat = new THREE.MeshStandardMaterial({
      color: new THREE.Color(0xcce8ff),
      emissive: new THREE.Color(0x3a6488),
      emissiveIntensity: 0.45,
      roughness: 0.12,
      metalness: 0.2,
      transparent: true,
      opacity: 0.85,
    });
    for (let i = 0; i < 36; i++) {
      const m = new THREE.Mesh(glassGeo, glassMat);
      m.visible = false;
      m.raycast = NOOP_RAYCAST;
      this.scene.add(m);
      this.bulbGlassShards.push({
        mesh: m,
        vel: new THREE.Vector3(),
        rotVel: new THREE.Vector3(),
        life: 0,
        maxLife: 1.15,
      });
    }

    const sparkGeo = new THREE.BoxGeometry(0.022, 0.085, 0.022);
    const sparkMat = new THREE.MeshBasicMaterial({ color: new THREE.Color(0xd8f4ff) });
    for (let i = 0; i < 40; i++) {
      const m = new THREE.Mesh(sparkGeo, sparkMat);
      m.visible = false;
      m.raycast = NOOP_RAYCAST;
      this.scene.add(m);
      this.bulbSparks.push({
        mesh: m,
        vel: new THREE.Vector3(),
        rotVel: new THREE.Vector3(),
        life: 0,
        maxLife: 0.58,
      });
    }
  }

  private buildGhostHost(hostTex: THREE.Texture): void {
    this.hostGroup.position.set(0, -0.1, -3.55);

    this.hostHeadGroup.position.set(0, 0.0, 0.08);
    this.hostPortraitMat = new THREE.MeshStandardMaterial({
      map: hostTex,
      transparent: true,
      alphaTest: 0.08,
      roughness: 0.74,
      metalness: 0.04,
      emissive: new THREE.Color(0x09131e),
      emissiveIntensity: 0.26,
      side: THREE.DoubleSide,
    });

    const bustW = 2.20;
    const bustH = 3.38;
    const bustGeo = new THREE.PlaneGeometry(bustW, bustH, 16, 24);
    const posAttr = bustGeo.attributes.position;
    for (let i = 0; i < posAttr.count; i++) {
      const x = posAttr.getX(i);
      const y = posAttr.getY(i);
      const nx = x / (bustW * 0.5);
      const ny = (y + bustH * 0.5) / bustH;
      const curveZ = -0.24 * nx * nx + 0.07 * Math.sin(ny * Math.PI);
      posAttr.setZ(i, curveZ);
    }
    bustGeo.computeVertexNormals();

    this.hostPortraitMesh = new THREE.Mesh(bustGeo, this.hostPortraitMat);
    this.hostPortraitMesh.position.set(0, 1.09, 0);
    this.hostPortraitMesh.castShadow = true;
    this.hostPortraitMesh.raycast = NOOP_RAYCAST;
    this.hostHeadGroup.add(this.hostPortraitMesh);

    this.hostGroup.add(this.hostHeadGroup);

    // Sculpted 3D Revolver (hidden down behind table until checkmate execution)
    this.hostRevolverGroup.position.set(0.85, 0.35, 0.75);
    this.hostRevolverGroup.visible = false;
    const revGeo = this.pieceGeometries.get('Revolver');
    if (revGeo) {
      const revMat = new THREE.MeshStandardMaterial({
        color: new THREE.Color(0x3a3c44),
        roughness: 0.35,
        metalness: 0.78,
        vertexColors: true,
      });
      const revMesh = new THREE.Mesh(revGeo, revMat);
      revMesh.scale.setScalar(1.65);
      revMesh.rotation.y = Math.PI;
      this.hostRevolverGroup.add(revMesh);
    }
    this.hostGroup.add(this.hostRevolverGroup);

    this.scene.add(this.hostGroup);
  }

  private buildMittensHost(mittensTex: THREE.Texture): void {
    // Sit Mittens right across the table in place of Levy, looming over the back rank
    this.mittensGroup.position.set(0, -0.18, -3.50);

    this.mittensHeadGroup.position.set(0, 0.0, 0.08);
    this.mittensPortraitMat = new THREE.MeshStandardMaterial({
      map: mittensTex,
      transparent: true,
      alphaTest: 0.08,
      roughness: 0.72,
      metalness: 0.04,
      emissive: new THREE.Color(0x140e18),
      emissiveIntensity: 0.28,
      side: THREE.DoubleSide,
    });

    // Aspect ratio matches 400x520 processed transparent bust canvas (0.769)
    const bustW = 2.46;
    const bustH = 3.20;
    const bustGeo = new THREE.PlaneGeometry(bustW, bustH, 16, 24);
    const posAttr = bustGeo.attributes.position;
    for (let i = 0; i < posAttr.count; i++) {
      const x = posAttr.getX(i);
      const y = posAttr.getY(i);
      const nx = x / (bustW * 0.5);
      const ny = (y + bustH * 0.5) / bustH;
      const curveZ = -0.22 * nx * nx + 0.07 * Math.sin(ny * Math.PI);
      posAttr.setZ(i, curveZ);
    }
    bustGeo.computeVertexNormals();

    this.mittensPortraitMesh = new THREE.Mesh(bustGeo, this.mittensPortraitMat);
    this.mittensPortraitMesh.position.set(0, 1.38, 0);
    this.mittensPortraitMesh.castShadow = true;
    this.mittensPortraitMesh.raycast = NOOP_RAYCAST;
    this.mittensHeadGroup.add(this.mittensPortraitMesh);

    this.mittensGroup.add(this.mittensHeadGroup);

    // Subtle sinister spectral aura halo behind Mittens so silhouette pops from the pitch-black void
    this.mittensAuraMat = new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      uniforms: {
        uTime: { value: 0 },
        uIntensity: { value: 0.45 },
        uColorInner: { value: new THREE.Color(0x5c182c) },
        uColorOuter: { value: new THREE.Color(0x1a0c2e) },
      },
      vertexShader: `
        varying vec2 vUv;
        void main() {
          vUv = uv;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,
      fragmentShader: `
        uniform float uTime;
        uniform float uIntensity;
        uniform vec3 uColorInner;
        uniform vec3 uColorOuter;
        varying vec2 vUv;
        void main() {
          vec2 p = (vUv - 0.5) * 2.0;
          float r = length(p);
          float angle = atan(p.y, p.x);
          float wisp = 0.84 + 0.16 * sin(angle * 5.0 + uTime * 2.2) * cos(r * 4.5 - uTime * 1.6);
          float radial = smoothstep(1.0, 0.18, r) * wisp;
          vec3 col = mix(uColorOuter, uColorInner, smoothstep(0.9, 0.15, r));
          float alpha = radial * radial * uIntensity;
          gl_FragColor = vec4(col, alpha);
        }
      `,
    });
    const auraMesh = new THREE.Mesh(new THREE.PlaneGeometry(3.6, 3.8), this.mittensAuraMat);
    auraMesh.position.set(0, 1.55, -0.48);
    auraMesh.raycast = NOOP_RAYCAST;
    this.mittensGroup.add(auraMesh);

    this.mittensGroup.visible = false;
    this.scene.add(this.mittensGroup);
  }

  private buildCombatVfx(): void {
    // 1. Queen's spectral sword
    const swordGeo = this.pieceGeometries.get('Sword') ?? new THREE.BoxGeometry(0.08, 1.1, 0.03);
    this.swordMat = new THREE.MeshStandardMaterial({
      color: new THREE.Color(0xd8ecff),
      emissive: new THREE.Color(0x5288ff),
      emissiveIntensity: 1.5,
      roughness: 0.2,
      metalness: 0.75,
    });
    this.swordMesh = new THREE.Mesh(swordGeo, this.swordMat);
    this.swordMesh.scale.setScalar(0.85);
    this.swordMesh.visible = false;
    this.tableGroup.add(this.swordMesh);

    // 2. Bishop's arcane rune ring & magic beam
    this.magicMat = new THREE.MeshBasicMaterial({
      color: new THREE.Color(0x9a68ff),
      transparent: true,
      opacity: 0.9,
      side: THREE.DoubleSide,
    });
    const mRingGeo = new THREE.RingGeometry(0.24, 0.34, 24);
    mRingGeo.rotateX(-Math.PI / 2);
    this.magicRing = new THREE.Mesh(mRingGeo, this.magicMat);
    this.magicRing.visible = false;
    this.tableGroup.add(this.magicRing);

    const beamGeo = new THREE.CylinderGeometry(0.055, 0.09, 1.0, 10);
    beamGeo.rotateX(Math.PI / 2);
    this.magicBeam = new THREE.Mesh(beamGeo, this.magicMat);
    this.magicBeam.visible = false;
    this.tableGroup.add(this.magicBeam);

    // 3. Rook / King impact shockwave ring
    this.shockwaveMat = new THREE.MeshBasicMaterial({
      color: new THREE.Color(0xff4238),
      transparent: true,
      opacity: 0.85,
      side: THREE.DoubleSide,
    });
    const shockGeo = new THREE.RingGeometry(0.18, 0.32, 24);
    shockGeo.rotateX(-Math.PI / 2);
    this.shockwaveRing = new THREE.Mesh(shockGeo, this.shockwaveMat);
    this.shockwaveRing.visible = false;
    this.tableGroup.add(this.shockwaveRing);

    // 4. Pooled wood/bone splinters for piece shatter bursts
    const shardGeo = new THREE.TetrahedronGeometry(0.075, 0);
    const shardMat = new THREE.MeshStandardMaterial({ color: 0xcbc6ba, roughness: 0.65 });
    for (let i = 0; i < 28; i++) {
      const m = new THREE.Mesh(shardGeo, shardMat);
      m.visible = false;
      this.tableGroup.add(m);
      this.splinters.push({
        mesh: m,
        vel: new THREE.Vector3(),
        rotVel: new THREE.Vector3(),
        life: 0,
        maxLife: 0.75,
      });
    }

    // 5. Pooled pale spectral cinders + dark drifting ash flakes for Host defeat shatter
    const ashGeo = new THREE.OctahedronGeometry(0.065, 0);
    const ashMat = new THREE.MeshBasicMaterial({ color: 0x98c8ff });
    for (let i = 0; i < 65; i++) {
      const m = new THREE.Mesh(ashGeo, ashMat);
      m.visible = false;
      m.raycast = NOOP_RAYCAST;
      this.scene.add(m);
      this.ashParticles.push({
        mesh: m,
        vel: new THREE.Vector3(),
        rotVel: new THREE.Vector3(),
        life: 0,
        maxLife: 2.3,
      });
    }

    const darkAshGeo = new THREE.PlaneGeometry(0.14, 0.14);
    const darkAshMat = new THREE.MeshStandardMaterial({
      color: new THREE.Color(0x282b33),
      emissive: new THREE.Color(0x160a0e),
      emissiveIntensity: 0.45,
      roughness: 0.92,
      side: THREE.DoubleSide,
    });
    for (let i = 0; i < 85; i++) {
      const m = new THREE.Mesh(darkAshGeo, darkAshMat);
      m.visible = false;
      m.raycast = NOOP_RAYCAST;
      this.scene.add(m);
      this.darkAshParticles.push({
        mesh: m,
        vel: new THREE.Vector3(),
        rotVel: new THREE.Vector3(),
        life: 0,
        maxLife: 2.6,
      });
    }
  }

  public squareToWorld(sq: number): THREE.Vector3 {
    const rank = sq >> 3;
    const file = sq & 7;
    const x = (file - 3.5) * SQ_SIZE;
    const z = (3.5 - rank) * SQ_SIZE;
    return new THREE.Vector3(x, BOARD_Y, z);
  }

  public syncBoard(board: (Piece | null)[]): void {
    for (const entry of this.piecesById.values()) {
      this.boardGroup.remove(entry.group);
    }
    this.piecesById.clear();

    for (let sq = 0; sq < 64; sq++) {
      const p = board[sq];
      if (!p) continue;
      this.spawnPieceMesh(p, sq);
    }
    this.clearHighlights();
  }

  private spawnPieceMesh(piece: Piece, sq: number): ActivePieceMesh {
    const geoName = PIECE_NAME_MAP[piece.type];
    const h = hashId(piece.id);
    const isDamaged = (h % 5) < 2; // ~40% of pieces carry chipped/cracked geometry & wear

    const geo =
      (isDamaged ? this.damagedPieceGeometries.get(geoName) : undefined) ??
      this.pieceGeometries.get(geoName) ??
      new THREE.CylinderGeometry(0.18, 0.24, 0.6, 12);

    const mat =
      piece.color === 'w'
        ? isDamaged
          ? this.wornWhitePieceMat
          : this.whitePieceMat
        : isDamaged
          ? this.wornBlackPieceMat
          : this.blackPieceMat;

    const group = new THREE.Group();
    const mesh = new THREE.Mesh(geo, mat);
    mesh.scale.setScalar(PIECE_SCALE_MAP[piece.type]);
    mesh.castShadow = true;
    mesh.receiveShadow = true;

    // Face knights toward opponent; slightly rotate damaged pieces so chips face various angles
    if (piece.type === 'n') {
      mesh.rotation.y = piece.color === 'w' ? Math.PI : 0;
    } else if (isDamaged) {
      mesh.rotation.y = ((h % 12) / 12) * Math.PI * 2;
    }

    // Subtle unsettling lean on a few damaged pieces
    const baseTiltX = isDamaged && (h % 3 === 0) ? (((h >> 4) % 7) - 3) * 0.012 : 0;
    const baseTiltZ = isDamaged && (h % 2 === 0) ? (((h >> 8) % 7) - 3) * 0.014 : 0;
    mesh.rotation.x = baseTiltX;
    mesh.rotation.z = baseTiltZ;

    mesh.userData = { pieceId: piece.id };
    group.add(mesh);

    const pos = this.squareToWorld(sq);
    group.position.copy(pos);
    this.boardGroup.add(group);

    const entry: ActivePieceMesh = {
      id: piece.id,
      color: piece.color,
      type: piece.type,
      square: sq,
      group,
      mesh,
      baseTiltX,
      baseTiltZ,
    };
    this.piecesById.set(piece.id, entry);
    return entry;
  }

  public promotePieceMesh(sq: number, newType: PieceType): void {
    for (const entry of this.piecesById.values()) {
      if (entry.square === sq) {
        entry.type = newType;
        const geo = this.pieceGeometries.get(PIECE_NAME_MAP[newType]);
        if (geo) {
          entry.mesh.geometry = geo;
          entry.mesh.scale.setScalar(PIECE_SCALE_MAP[newType]);
        }
        break;
      }
    }
  }

  public highlightSelection(selectedSq: number | null, legalMoves: ChessMove[]): void {
    if (selectedSq === null) {
      this.selectRing.visible = false;
    } else {
      const p = this.squareToWorld(selectedSq);
      this.selectRing.position.set(p.x, BOARD_Y + 0.009, p.z);
      this.selectRing.visible = true;
    }

    for (let i = 0; i < this.legalDots.length; i++) {
      this.legalDots[i].visible = false;
      this.captureRings[i].visible = false;
    }

    let dotIdx = 0;
    let capIdx = 0;
    const seen = new Set<number>();
    for (const m of legalMoves) {
      if (seen.has(m.to)) continue;
      seen.add(m.to);
      const p = this.squareToWorld(m.to);
      if (m.captured) {
        if (capIdx < this.captureRings.length) {
          this.captureRings[capIdx].position.set(p.x, BOARD_Y + 0.009, p.z);
          this.captureRings[capIdx].visible = true;
          capIdx++;
        }
      } else {
        if (dotIdx < this.legalDots.length) {
          this.legalDots[dotIdx].position.set(p.x, BOARD_Y + 0.008, p.z);
          this.legalDots[dotIdx].visible = true;
          dotIdx++;
        }
      }
    }
  }

  public highlightLastMove(fromSq: number | null, toSq: number | null): void {
    if (fromSq === null || toSq === null) {
      this.lastFromPlate.visible = false;
      this.lastToPlate.visible = false;
      return;
    }
    const p1 = this.squareToWorld(fromSq);
    const p2 = this.squareToWorld(toSq);
    this.lastFromPlate.position.set(p1.x, BOARD_Y + 0.005, p1.z);
    this.lastToPlate.position.set(p2.x, BOARD_Y + 0.005, p2.z);
    this.lastFromPlate.visible = true;
    this.lastToPlate.visible = true;
  }

  public highlightCheck(kingSq: number | null): void {
    if (kingSq === null) {
      this.checkRing.visible = false;
      return;
    }
    const p = this.squareToWorld(kingSq);
    this.checkRing.position.set(p.x, BOARD_Y + 0.010, p.z);
    this.checkRing.visible = true;
  }

  public clearHighlights(): void {
    this.highlightSelection(null, []);
    this.highlightLastMove(null, null);
    this.highlightCheck(null);
  }

  /**
   * Updates subtle confinement mouse-parallax look offset.
   */
  public setHoverClientPos(clientX: number, clientY: number): void {
    const rect = this.canvas.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) return;
    const nx = ((clientX - rect.left) / rect.width) * 2 - 1;
    const ny = -((clientY - rect.top) / rect.height) * 2 + 1;

    // Subtle mouse-parallax look-around with gentle center deadzone so clicking stays rock-steady
    const deadzoneX = Math.abs(nx) > 0.22 ? (nx - Math.sign(nx) * 0.22) / 0.78 : 0;
    const deadzoneY = Math.abs(ny) > 0.25 ? (ny - Math.sign(ny) * 0.25) / 0.75 : 0;
    this.parallaxTargetYaw = -deadzoneX * 0.12;
    this.parallaxTargetPitch = deadzoneY * 0.055;
  }

  public startDragLook(): void {
    this.isDragLooking = true;
  }

  public dragLookDelta(dxPx: number, dyPx: number): void {
    if (!this.isDragLooking) return;
    this.dragLookYaw = THREE.MathUtils.clamp(this.dragLookYaw - dxPx * 0.0032, -0.62, 0.62);
    this.dragLookPitch = THREE.MathUtils.clamp(this.dragLookPitch - dyPx * 0.0026, -0.10, 0.42);
  }

  public endDragLook(): void {
    this.isDragLooking = false;
  }

  public setKeyLook(yaw: number, pitch: number): void {
    this.keyLookYaw = THREE.MathUtils.clamp(yaw, -0.58, 0.58);
    this.keyLookPitch = THREE.MathUtils.clamp(pitch, -0.08, 0.38);
  }

  public setLookOffset(yaw: number, pitch: number): void {
    this.dragLookYaw = THREE.MathUtils.clamp(yaw, -0.62, 0.62);
    this.dragLookPitch = THREE.MathUtils.clamp(pitch, -0.10, 0.42);
    this.currentLookYaw = this.dragLookYaw;
    this.currentLookPitch = this.dragLookPitch;
  }

  public pickSquareAtClientPos(clientX: number, clientY: number): number | null {
    const rect = this.canvas.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) return null;
    this.pointer.x = ((clientX - rect.left) / rect.width) * 2 - 1;
    this.pointer.y = -((clientY - rect.top) / rect.height) * 2 + 1;
    this.raycaster.setFromCamera(this.pointer, this.camera);

    const pieceMeshes = Array.from(this.piecesById.values()).map((e) => e.mesh);
    const pieceHits = this.raycaster.intersectObjects(pieceMeshes, false);
    if (pieceHits.length > 0) {
      const pid = pieceHits[0].object.userData?.pieceId as string | undefined;
      if (pid) {
        const entry = this.piecesById.get(pid);
        if (entry) return entry.square;
      }
    }

    const sqHits = this.raycaster.intersectObjects(this.squareMeshes, false);
    if (sqHits.length > 0) {
      const sq = sqHits[0].object.userData?.square;
      if (typeof sq === 'number') return sq;
    }
    return null;
  }

  private findPieceAtSquare(sq: number): ActivePieceMesh | null {
    for (const entry of this.piecesById.values()) {
      if (entry.square === sq) return entry;
    }
    return null;
  }

  public animateMove(
    move: ChessMove,
    onImpact: () => void,
    onComplete: () => void
  ): void {
    const attacker = this.findPieceAtSquare(move.from);
    if (!attacker) {
      onImpact();
      onComplete();
      return;
    }

    const capSq = move.capturedSquare ?? move.to;
    const victim = move.captured ? this.findPieceAtSquare(capSq) : null;

    let rookPartner: MoveAnimState['rookPartner'] = null;
    if (move.isCastleKing || move.isCastleQueen) {
      const rFrom = move.isCastleKing
        ? (move.color === 'w' ? 7 : 63)
        : (move.color === 'w' ? 0 : 56);
      const rTo = move.isCastleKing
        ? (move.color === 'w' ? 5 : 61)
        : (move.color === 'w' ? 3 : 59);
      const rook = this.findPieceAtSquare(rFrom);
      if (rook) {
        rookPartner = {
          piece: rook,
          fromPos: this.squareToWorld(rFrom),
          toPos: this.squareToWorld(rTo),
        };
        rook.square = rTo;
      }
    }

    const startPos = this.squareToWorld(move.from);
    const endPos = this.squareToWorld(move.to);
    attacker.square = move.to;

    const isCapture = victim !== null;
    let duration = 0.34;
    if (isCapture) {
      duration = move.piece === 'r' ? 0.92 : move.piece === 'q' || move.piece === 'b' ? 0.88 : 0.72;
    }

    this.activeAnim = {
      move,
      attacker,
      victim,
      rookPartner,
      startPos,
      endPos,
      elapsed: 0,
      duration,
      impactTriggered: false,
      onImpact,
      onComplete,
    };
  }

  private spawnSplinters(pos: THREE.Vector3): void {
    for (const p of this.splinters) {
      p.mesh.visible = true;
      p.mesh.position.set(
        pos.x + (Math.random() - 0.5) * 0.2,
        pos.y + 0.15 + Math.random() * 0.35,
        pos.z + (Math.random() - 0.5) * 0.2
      );
      const ang = Math.random() * Math.PI * 2;
      const spd = 1.2 + Math.random() * 2.4;
      p.vel.set(Math.cos(ang) * spd, 2.0 + Math.random() * 2.8, Math.sin(ang) * spd);
      p.rotVel.set((Math.random() - 0.5) * 14, (Math.random() - 0.5) * 14, (Math.random() - 0.5) * 14);
      p.life = p.maxLife;
    }
  }

  private spawnBulbShatterParticles(worldPos: THREE.Vector3): void {
    // Glass shards cascading down onto the board/table
    for (const p of this.bulbGlassShards) {
      p.mesh.visible = true;
      p.mesh.position.set(
        worldPos.x + (Math.random() - 0.5) * 0.16,
        worldPos.y + (Math.random() - 0.5) * 0.14,
        worldPos.z + (Math.random() - 0.5) * 0.16
      );
      const ang = Math.random() * Math.PI * 2;
      const spd = 0.8 + Math.random() * 2.2;
      p.vel.set(Math.cos(ang) * spd, -0.4 + Math.random() * 1.4, Math.sin(ang) * spd);
      p.rotVel.set((Math.random() - 0.5) * 18, (Math.random() - 0.5) * 18, (Math.random() - 0.5) * 18);
      p.life = p.maxLife * (0.7 + Math.random() * 0.35);
    }

    // Bright electric sparks snapping outward
    for (const p of this.bulbSparks) {
      p.mesh.visible = true;
      p.mesh.position.copy(worldPos);
      const ang = Math.random() * Math.PI * 2;
      const spd = 1.8 + Math.random() * 3.8;
      p.vel.set(Math.cos(ang) * spd, 0.2 + Math.random() * 2.1, Math.sin(ang) * spd);
      p.rotVel.set((Math.random() - 0.5) * 24, (Math.random() - 0.5) * 24, (Math.random() - 0.5) * 24);
      p.life = p.maxLife * (0.55 + Math.random() * 0.5);
    }
  }

  public getIntactBulbCount(): number {
    let count = 0;
    for (const b of this.hangingBulbs) {
      if (b.intact) count++;
    }
    return count;
  }

  public getShatteredBulbCount(): number {
    return this.hangingBulbs.length - this.getIntactBulbCount();
  }

  public isHostDistorted(): boolean {
    return this.activeHost === 'mittens' ? this.mittensDistorted : this.hostDistorted;
  }

  public isMittensDistorted(): boolean {
    return this.mittensDistorted;
  }

  public setMittensDistorted(distorted: boolean): void {
    if (this.mittensDistorted === distorted) return;
    this.mittensDistorted = distorted;
    if (this.mittensPortraitMat) {
      this.mittensPortraitMat.map = distorted ? this.mittensDistortedTex : this.mittensNormalTex;
    }
    if (distorted) {
      this.triggerMicroTwitch('neck_snap');
      this.bulbRattle = Math.max(this.bulbRattle, 1.35);
      this.shakeIntensity = Math.max(this.shakeIntensity, 0.14);
    }
  }

  private setHostDistorted(distorted: boolean): void {
    if (this.hostDistorted === distorted) return;
    this.hostDistorted = distorted;
    if (this.hostPortraitMat) {
      this.hostPortraitMat.map = distorted ? this.hostDistortedTex : this.hostNormalTex;
    }
  }

  public shatterNextBulb(): boolean {
    const next = this.hangingBulbs.find((b) => b.intact);
    if (!next) return false;

    next.intact = false;
    next.bulbMesh.visible = false;
    next.filamentMesh.visible = false;
    next.brokenRimMesh.visible = true;
    next.blastFlashTimer = 0.11;
    next.light.color.setHex(0xeaf7ff);
    next.light.intensity = 22.0;

    next.bulbMesh.getWorldPosition(this.tempWorldPos);
    this.spawnBulbShatterParticles(this.tempWorldPos);

    this.bulbRattle = Math.max(this.bulbRattle, 1.85);
    this.shakeIntensity = Math.max(this.shakeIntensity, 0.22);
    this.hostGlareTimer = Math.max(this.hostGlareTimer, 1.1);

    // Swap Levy's portrait to the distorted face as soon as 2 overhead bulbs have shattered
    if (!this.hostDistorted && this.getShatteredBulbCount() >= 2) {
      this.setHostDistorted(true);
      this.triggerMicroTwitch('neck_snap');
    }

    this.onBulbShatterCallback?.(next.index, this.getIntactBulbCount());
    return true;
  }

  /**
   * Updates scene tension from the chess evaluation (from White/player perspective).
   * - When Levy is losing (whiteEvalCp >= 250/520/850/1300 or mate threat), blasts bulbs one by one.
   * - When the player is losing (whiteEvalCp <= -180 or whiteInCheck), enables rare sudden micro-twitches on Levy.
   */
  public setPositionTension(whiteEvalCp: number, whiteInCheck: boolean, blackInCheck: boolean): void {
    this.whiteEvalCp = whiteEvalCp;
    this.whiteInCheck = whiteInCheck;
    this.blackInCheck = blackInCheck;

    let desiredBroken = 0;
    if (whiteEvalCp >= 250) desiredBroken = 1;
    if (whiteEvalCp >= 520) desiredBroken = 2;
    if (whiteEvalCp >= 850) desiredBroken = 3;
    if (whiteEvalCp >= 1300 || (blackInCheck && whiteEvalCp >= 600)) desiredBroken = 4;

    const currentBroken = 4 - this.getIntactBulbCount();
    if (desiredBroken > currentBroken + this.pendingBulbShatters) {
      this.pendingBulbShatters = desiredBroken - currentBroken;
      this.bulbShatterDelay = 0.08;
    }
  }

  public triggerMicroTwitch(kind?: MicroTwitchKind): void {
    const kinds: MicroTwitchKind[] = ['neck_snap', 'shudder', 'red_flash'];
    this.microTwitchKind = kind ?? kinds[Math.floor(Math.random() * kinds.length)];
    this.microTwitchDuration =
      this.microTwitchKind === 'neck_snap' ? 0.28 : this.microTwitchKind === 'shudder' ? 0.32 : 0.22;
    this.microTwitchTimer = this.microTwitchDuration;
    this.microTwitchSign = Math.random() < 0.5 ? -1 : 1;
  }

  public triggerCandleRattle(strength = 1.0): void {
    this.bulbRattle = Math.max(this.bulbRattle, strength);
  }

  public triggerCandleBloodRoar(duration = 2.6): void {
    this.bulbBloodTimer = Math.max(this.bulbBloodTimer, duration);
    this.shakeIntensity = Math.max(this.shakeIntensity, 0.14);
  }

  public triggerHostCapturePain(): void {
    this.hostGlareTimer = 2.1;
    this.shakeIntensity = Math.max(this.shakeIntensity, 0.18);
    this.bulbRattle = 1.4;
  }

  public setSuffocatingDark(turns: number): void {
    this.suffocatingDarkTurns = turns;
  }

  public triggerTremblingHands(seconds = 6.0): void {
    this.tremblingTimer = seconds;
  }

  public toggleCameraMode(): 'normal' | 'high' {
    this.cameraMode = this.cameraMode === 'normal' ? 'high' : 'normal';
    this.updateCameraTargets();
    return this.cameraMode;
  }

  public updateCameraTargets(): void {
    const aspect = window.innerWidth / Math.max(1, window.innerHeight);
    const portraitBoost = aspect < 0.85 ? (0.85 - aspect) * 3.8 : 0;

    if (this.cameraMode === 'normal') {
      this.baseCamPos.set(0, 3.65 + portraitBoost * 0.75, 4.78 + portraitBoost * 1.15);
      this.baseCamLook.set(0, 0.52, -1.15);
      this.camera.fov = aspect < 0.85 ? 54 : 46;
    } else {
      this.baseCamPos.set(0, 5.75 + portraitBoost * 1.0, 3.35 + portraitBoost * 0.9);
      this.baseCamLook.set(0, 0.1, -0.35);
      this.camera.fov = aspect < 0.85 ? 52 : 44;
    }
    this.camera.aspect = aspect;
    this.camera.updateProjectionMatrix();
  }

  public handleResize(): void {
    this.renderer.setSize(window.innerWidth, window.innerHeight, false);
    this.updateCameraTargets();
  }

  public setActiveHost(host: 'levy' | 'mittens', emerge = false): void {
    this.activeHost = host;
    this.hostShattered = false;
    this.hostRevolverGroup.visible = false;
    if (host === 'levy') {
      this.hostGroup.visible = true;
      this.mittensGroup.visible = false;
      this.mittensEmergeProgress = 1;
      this.mittensManiacalTimer = 0;
    } else {
      this.hostGroup.visible = false;
      this.mittensGroup.visible = true;
      this.mittensEmergeProgress = emerge ? 0 : 1;
      this.mittensManiacalTimer = emerge ? 2.6 : 0;
      this.mittensGroup.position.set(0, emerge ? -2.2 : -0.18, -3.50);
      this.mittensGroup.scale.setScalar(1);
    }
  }

  public triggerMittensManiacalLaugh(duration = 2.4): void {
    this.mittensManiacalTimer = Math.max(this.mittensManiacalTimer, duration);
  }

  public playCheckmateLossFinale(onShot: () => void, onDone: () => void): void {
    this.deathAnimActive = true;
    this.deathAnimTime = 0;
    this.deathShotFired = false;
    this.onDeathShotCallback = onShot;
    this.onDeathDoneCallback = onDone;
    if (this.activeHost === 'levy') {
      this.hostRevolverGroup.visible = true;
      this.hostRevolverGroup.position.set(0.95, 0.25, 0.75);
    } else {
      this.hostRevolverGroup.visible = false;
      this.mittensManiacalTimer = 4.0;
    }
    this.hostGlareTimer = 3.5;
  }

  public playVictoryFinale(onShatter: () => void, onDone: () => void): void {
    this.victoryAnimActive = true;
    this.victoryAnimTime = 0;
    this.victoryShatterFired = false;
    this.onVictoryShatterCallback = onShatter;
    this.onVictoryDoneCallback = onDone;
    this.hostGlareTimer = 2.0;
    // Shatter any remaining bulbs dramatically as the host collapses into ash!
    const remaining = this.getIntactBulbCount();
    if (remaining > 0) {
      this.pendingBulbShatters = remaining;
      this.bulbShatterDelay = 0.05;
    }
  }

  public resetVisuals(host: 'levy' | 'mittens' = 'levy', emerge = false): void {
    this.activeAnim = null;
    this.swordMesh.visible = false;
    this.magicRing.visible = false;
    this.magicBeam.visible = false;
    this.shockwaveRing.visible = false;
    this.hostRevolverGroup.visible = false;
    this.hostShattered = false;
    this.deathAnimActive = false;
    this.victoryAnimActive = false;
    this.bulbBloodTimer = 0;
    this.bulbRattle = 0;
    this.hostGlareTimer = 0;
    this.suffocatingDarkTurns = 0;
    this.tremblingTimer = 0;
    this.shakeIntensity = 0;
    this.whiteEvalCp = 0;
    this.whiteInCheck = false;
    this.blackInCheck = false;
    this.pendingBulbShatters = 0;
    this.bulbShatterDelay = 0;
    this.microTwitchTimer = 0;
    this.microTwitchCooldown = 3.6;
    this.dragLookYaw = 0;
    this.dragLookPitch = 0;
    this.keyLookYaw = 0;
    this.keyLookPitch = 0;
    this.currentLookYaw = 0;
    this.currentLookPitch = 0;
    this.camera.rotation.z = 0;
    this.setHostDistorted(false);
    this.setMittensDistorted(false);
    this.hostPortraitMat.color.setHex(0xffffff);
    this.hostPortraitMat.opacity = 1.0;
    if (this.mittensPortraitMat) {
      this.mittensPortraitMat.color.setHex(0xffffff);
      this.mittensPortraitMat.opacity = 1.0;
    }
    this.mittensHeadGroup.position.set(0, 0, 0.08);
    this.mittensHeadGroup.rotation.set(0, 0, 0);

    this.setActiveHost(host, emerge);

    // Restore all 4 overhead hanging bulbs (cold blue for Levy, eerie pale violet-amber for Mittens)
    const bulbEmissiveHex = host === 'mittens' ? 0xd2b8ff : 0xa6d2ff;
    const bulbLightHex = host === 'mittens' ? 0xdccaff : 0xbce0ff;
    for (const b of this.hangingBulbs) {
      b.intact = true;
      b.blastFlashTimer = 0;
      b.bulbMesh.visible = true;
      b.filamentMesh.visible = true;
      b.brokenRimMesh.visible = false;
      b.bulbMat.emissive.setHex(bulbEmissiveHex);
      b.bulbMat.emissiveIntensity = 2.1;
      b.light.color.setHex(bulbLightHex);
      b.light.intensity = 5.2;
    }

    this.updateCameraTargets();
    this.currentCamPos.copy(this.baseCamPos);
    this.currentCamLook.copy(this.baseCamLook);
    for (const p of this.splinters) p.mesh.visible = false;
    for (const p of this.ashParticles) p.mesh.visible = false;
    for (const p of this.darkAshParticles) p.mesh.visible = false;
    for (const p of this.bulbGlassShards) p.mesh.visible = false;
    for (const p of this.bulbSparks) p.mesh.visible = false;
  }

  public update(dt: number): void {
    this.time += dt;
    this.updateMoveAnimation(dt);
    this.updateHangingBulbs(dt);
    this.updateGhostHost(dt);
    this.updateParticles(dt);
    this.updateFinalesAndCamera(dt);
  }

  private updateMoveAnimation(dt: number): void {
    const anim = this.activeAnim;
    if (!anim) return;

    anim.elapsed += dt;
    const t = Math.min(1, anim.elapsed / anim.duration);
    const { move, attacker, victim, startPos, endPos } = anim;

    if (anim.rookPartner) {
      const rt = Math.min(1, t * 1.15);
      const ease = rt * rt * (3 - 2 * rt);
      anim.rookPartner.piece.group.position.lerpVectors(anim.rookPartner.fromPos, anim.rookPartner.toPos, ease);
      anim.rookPartner.piece.group.position.y = BOARD_Y + Math.sin(ease * Math.PI) * 0.25;
    }

    if (!victim) {
      const ease = t * t * (3 - 2 * t);
      attacker.group.position.lerpVectors(startPos, endPos, ease);
      const lift = move.piece === 'n' ? 0.85 : 0.34;
      attacker.group.position.y = BOARD_Y + Math.sin(t * Math.PI) * lift;

      if (t >= 1) {
        attacker.group.position.copy(endPos);
        this.activeAnim = null;
        this.triggerCandleRattle(0.9);
        anim.onImpact();
        anim.onComplete();
      }
      return;
    }

    const dir = new THREE.Vector3().subVectors(endPos, startPos);
    const dist = Math.max(dir.length(), 0.01);
    const dirNorm = dir.clone().divideScalar(dist);
    const approachPos = endPos.clone().addScaledVector(dirNorm, -0.42);
    const impactT = move.piece === 'r' ? 0.72 : 0.62;

    if (move.piece === 'q') {
      const moveT = Math.min(1, t / 0.42);
      attacker.group.position.lerpVectors(startPos, approachPos, moveT);
      attacker.group.position.y = BOARD_Y + Math.sin(Math.min(1, t * 1.4) * Math.PI) * 0.42;

      this.swordMesh.visible = true;
      this.swordMesh.position.set(attacker.group.position.x, attacker.group.position.y + 0.65, attacker.group.position.z);
      const yaw = Math.atan2(dirNorm.x, dirNorm.z);
      const slashProgress = Math.max(0, Math.min(1, (t - 0.38) / 0.34));
      const swing = -1.25 + slashProgress * 2.75;
      this.swordMesh.rotation.set(0.75, yaw + swing, -0.55);

      if (t > 0.78) {
        const settleT = (t - 0.78) / 0.22;
        attacker.group.position.lerpVectors(approachPos, endPos, settleT);
        attacker.group.position.y = BOARD_Y;
        this.swordMesh.visible = false;
      }
    } else if (move.piece === 'b') {
      attacker.group.position.copy(startPos);
      const hover = t < 0.72 ? Math.sin(Math.min(1, t / 0.3) * (Math.PI / 2)) * 0.48 : (1 - (t - 0.72) / 0.28) * 0.48;
      attacker.group.position.y = BOARD_Y + hover;

      this.magicRing.visible = t < 0.78;
      this.magicRing.position.set(startPos.x, BOARD_Y + 0.08, startPos.z);
      this.magicRing.rotation.z = this.time * 7.5;
      this.magicRing.scale.setScalar(0.9 + Math.sin(this.time * 22) * 0.14);

      if (t >= 0.30 && t <= 0.72) {
        this.magicBeam.visible = true;
        const fromPt = new THREE.Vector3(startPos.x, startPos.y + 0.72, startPos.z);
        const toPt = new THREE.Vector3(endPos.x, endPos.y + 0.35, endPos.z);
        const mid = fromPt.clone().add(toPt).multiplyScalar(0.5);
        this.magicBeam.position.copy(mid);
        this.magicBeam.lookAt(toPt);
        this.magicBeam.scale.set(1, 1, fromPt.distanceTo(toPt));
      } else {
        this.magicBeam.visible = false;
      }

      if (t > 0.72) {
        const glideT = (t - 0.72) / 0.28;
        attacker.group.position.lerpVectors(startPos, endPos, glideT);
        attacker.group.position.y = BOARD_Y + (1 - glideT) * 0.35;
      }
    } else if (move.piece === 'r') {
      if (t < 0.44) {
        const riseT = t / 0.44;
        const ease = riseT * riseT * (3 - 2 * riseT);
        attacker.group.position.lerpVectors(startPos, endPos, ease);
        attacker.group.position.y = BOARD_Y + ease * 2.35;
      } else if (t < 0.60) {
        attacker.group.position.set(endPos.x, BOARD_Y + 2.35 + Math.sin(this.time * 30) * 0.03, endPos.z);
      } else if (t < 0.74) {
        const slamT = (t - 0.60) / 0.14;
        const drop = slamT * slamT;
        attacker.group.position.set(endPos.x, BOARD_Y + (1 - drop) * 2.35, endPos.z);
      } else {
        attacker.group.position.copy(endPos);
        const shockT = (t - 0.74) / 0.26;
        this.shockwaveRing.visible = true;
        this.shockwaveRing.position.set(endPos.x, BOARD_Y + 0.03, endPos.z);
        this.shockwaveRing.scale.setScalar(0.6 + shockT * 2.4);
        this.shockwaveMat.opacity = (1 - shockT) * 0.9;
      }
    } else if (move.piece === 'n') {
      if (t < 0.25) {
        const rear = t / 0.25;
        attacker.group.position.copy(startPos);
        attacker.group.rotation.x = -rear * 0.35;
      } else {
        const leapT = Math.min(1, (t - 0.25) / 0.55);
        attacker.group.position.lerpVectors(startPos, endPos, leapT);
        attacker.group.position.y = BOARD_Y + Math.sin(leapT * Math.PI) * 1.45;
        attacker.group.rotation.x = (1 - leapT) * 0.25;
      }
    } else {
      const strikeT = Math.min(1, t / 0.68);
      const ease = strikeT * strikeT;
      attacker.group.position.lerpVectors(startPos, endPos, ease);
      attacker.group.position.y = BOARD_Y + Math.sin(strikeT * Math.PI) * 0.35;
      attacker.group.rotation.x = Math.sin(strikeT * Math.PI) * (move.color === 'w' ? -0.35 : 0.35);
    }

    if (!anim.impactTriggered && t >= impactT) {
      anim.impactTriggered = true;
      this.boardGroup.remove(victim.group);
      this.piecesById.delete(victim.id);
      this.spawnSplinters(endPos);
      this.triggerCandleRattle(1.35);
      this.shakeIntensity = Math.max(this.shakeIntensity, move.piece === 'r' ? 0.22 : 0.12);
      anim.onImpact();
    }

    if (t >= 1) {
      attacker.group.position.copy(endPos);
      attacker.group.rotation.set(0, 0, 0);
      this.swordMesh.visible = false;
      this.magicRing.visible = false;
      this.magicBeam.visible = false;
      this.shockwaveRing.visible = false;
      this.activeAnim = null;
      anim.onComplete();
    }
  }

  private updateHangingBulbs(dt: number): void {
    if (this.bulbRattle > 0) this.bulbRattle = Math.max(0, this.bulbRattle - dt * 1.8);
    if (this.bulbBloodTimer > 0) this.bulbBloodTimer = Math.max(0, this.bulbBloodTimer - dt);

    // Process queued bulb blasts with dramatic staggering
    if (this.pendingBulbShatters > 0) {
      this.bulbShatterDelay -= dt;
      if (this.bulbShatterDelay <= 0) {
        this.pendingBulbShatters--;
        this.bulbShatterDelay = 0.28;
        this.shatterNextBulb();
      }
    }

    const isBlood = this.bulbBloodTimer > 0;
    const isDarkRule = this.suffocatingDarkTurns > 0;
    const isMittens = this.activeHost === 'mittens';
    const levyPressured = this.whiteEvalCp >= 160 || this.blackInCheck;

    let intactCount = 0;
    const baseLightHex = isMittens ? 0xdccaff : 0xbce0ff;
    const baseEmissiveHex = isMittens ? 0xd2b8ff : 0xa6d2ff;
    const targetLightHex = isBlood ? 0xff1c24 : isDarkRule ? 0x621c24 : baseLightHex;
    const targetEmissiveHex = isBlood ? 0xff2228 : isDarkRule ? 0x7c2028 : baseEmissiveHex;

    for (const b of this.hangingBulbs) {
      // Subtle pendulum sway (amplified briefly on impacts / bulb blasts)
      const amp = b.swayAmp + this.bulbRattle * 0.042;
      const swayZ = Math.sin(this.time * b.swaySpeed + b.swayPhase) * amp;
      const swayX = Math.cos(this.time * (b.swaySpeed * 0.77) + b.swayPhase * 1.4) * (amp * 0.65);
      b.pivot.rotation.set(swayX, 0, swayZ);

      // Keep PointLight aligned with swaying bulb tip
      b.bulbMesh.getWorldPosition(this.tempWorldPos);
      b.light.position.copy(this.tempWorldPos);

      if (!b.intact) {
        if (b.blastFlashTimer > 0) {
          b.blastFlashTimer = Math.max(0, b.blastFlashTimer - dt);
          b.light.intensity = (b.blastFlashTimer / 0.11) * 22.0;
        } else {
          b.light.intensity = 0;
        }
        continue;
      }

      intactCount++;
      // Subtle fluorescent hum + unstable voltage drop when host is pressured or rattled
      let flicker =
        Math.sin(this.time * 17.0 + b.flickerSeed) * 0.08 +
        Math.sin(this.time * 43.0 + b.flickerSeed * 1.7) * 0.04;
      if (levyPressured || this.bulbRattle > 0.25) {
        const dropWave = Math.sin(this.time * 27.0 + b.flickerSeed * 3.1) * Math.sin(this.time * 9.3 + b.index);
        if (dropWave > 0.68) flicker -= 0.72;
      }

      const baseInt = isBlood ? 8.6 : isDarkRule ? 2.6 : 6.6;
      const finalInt = Math.max(0.35, baseInt * (1.0 + flicker));
      b.light.intensity = finalInt;
      b.light.color.lerp(new THREE.Color(targetLightHex), Math.min(1, dt * 8));

      b.bulbMat.emissive.lerp(new THREE.Color(targetEmissiveHex), Math.min(1, dt * 8));
      b.bulbMat.emissiveIntensity = Math.max(0.3, (isBlood ? 3.2 : 2.2) * (1.0 + flicker * 0.65));
      b.filamentMat.color.setHex(isBlood ? 0xff7a7a : isMittens ? 0xf6e8ff : 0xf4fbff);
    }

    // Scale overhead directional & hemi fill with intact bulbs, keeping board readable even at 0 bulbs
    const bulbRatio = intactCount / 4;
    const targetHemi = isDarkRule ? 0.48 : 0.46 + bulbRatio * 0.56;
    const targetDir = isDarkRule ? 0.80 : 0.62 + bulbRatio * 1.23;
    this.hemiLight.intensity += (targetHemi - this.hemiLight.intensity) * Math.min(1, dt * 5);
    this.dirLight.intensity += (targetDir - this.dirLight.intensity) * Math.min(1, dt * 5);
    const targetDirColor = isBlood ? 0xff8888 : isMittens ? 0xe4d6ff : 0xd8ecff;
    this.dirLight.color.lerp(new THREE.Color(targetDirColor), Math.min(1, dt * 6));
  }

  private updateGhostHost(dt: number): void {
    if (this.hostShattered) return;

    if (this.hostGlareTimer > 0) {
      this.hostGlareTimer = Math.max(0, this.hostGlareTimer - dt);
    }
    if (this.mittensManiacalTimer > 0) {
      this.mittensManiacalTimer = Math.max(0, this.mittensManiacalTimer - dt);
    }

    // Trigger rare, sudden micro-twitches when player is in a losing position (or periodically for Mittens)
    const playerLosing = this.whiteEvalCp <= -180 || this.whiteInCheck || this.activeHost === 'mittens';
    if (this.microTwitchTimer > 0) {
      this.microTwitchTimer = Math.max(0, this.microTwitchTimer - dt);
    } else if (playerLosing && this.hostGlareTimer <= 0 && !this.deathAnimActive && !this.victoryAnimActive) {
      this.microTwitchCooldown -= dt;
      if (this.microTwitchCooldown <= 0) {
        this.triggerMicroTwitch();
        this.microTwitchCooldown = this.activeHost === 'mittens'
          ? 2.4 + Math.random() * 3.4
          : 3.2 + Math.random() * 4.4;
      }
    }

    const twitchActive = this.microTwitchTimer > 0;
    const twitchNorm = twitchActive ? this.microTwitchTimer / this.microTwitchDuration : 0;
    // Fast attack, brief hold, snappy return envelope
    const twitchEnv = twitchActive ? Math.sin(Math.min(1, twitchNorm) * Math.PI) : 0;

    const isNeckSnap = twitchActive && this.microTwitchKind === 'neck_snap';
    const isShudder = twitchActive && this.microTwitchKind === 'shudder';
    const isRedFlash = twitchActive && this.microTwitchKind === 'red_flash';

    if (this.activeHost === 'mittens') {
      // Smooth emergence out of the pitch-black void when Round Two begins
      if (this.mittensEmergeProgress < 1) {
        this.mittensEmergeProgress = Math.min(1, this.mittensEmergeProgress + dt * 0.72);
      }
      const emergeEase = 1 - Math.pow(1 - this.mittensEmergeProgress, 3);
      const baseY = -2.2 + emergeEase * 2.02; // rises to -0.18
      const maniacal = this.mittensManiacalTimer > 0;

      if (!this.deathAnimActive) {
        this.mittensGroup.position.set(0, baseY, -3.50);
      }

      // Subtle creepy breathing, swaying, maniacal laughter shake & micro-twitches on the portrait bust
      const swayX = Math.sin(this.time * 1.08) * 0.048;
      const breathY = Math.sin(this.time * 1.95) * 0.038;
      const maniacShakeX = maniacal ? Math.sin(this.time * 42) * 0.042 : 0;
      const maniacShakeY = maniacal ? Math.abs(Math.sin(this.time * 26)) * 0.048 : 0;
      const glareShakeX = this.hostGlareTimer > 0 ? (Math.random() - 0.5) * 0.14 : 0;
      const glareShakeY = this.hostGlareTimer > 0 ? (Math.random() - 0.5) * 0.10 : 0;
      const shudderX = isShudder ? Math.sin(this.time * 78) * 0.055 * twitchEnv : 0;
      const shudderRoll = isShudder ? Math.cos(this.time * 64) * 0.068 * twitchEnv : 0;
      const snapZ = isNeckSnap ? 0.14 * twitchEnv : 0;
      const snapRoll = isNeckSnap ? this.microTwitchSign * 0.25 * twitchEnv : 0;

      this.mittensHeadGroup.position.set(
        swayX + maniacShakeX + glareShakeX + shudderX,
        breathY + maniacShakeY + glareShakeY,
        0.08 + snapZ
      );
      this.mittensHeadGroup.rotation.z =
        Math.sin(this.time * 0.88) * 0.028 +
        snapRoll +
        shudderRoll +
        (maniacal ? Math.sin(this.time * 22) * 0.045 : 0) +
        (this.hostGlareTimer > 0 ? (Math.random() - 0.5) * 0.08 : 0);
      this.mittensHeadGroup.rotation.x =
        0.045 +
        Math.sin(this.time * 1.4) * 0.024 +
        (maniacal ? Math.sin(this.time * 24) * 0.05 : 0) +
        (this.hostGlareTimer > 0 ? 0.06 : 0) +
        (isNeckSnap ? 0.08 * twitchEnv : 0);

      // Tint & emissive glow: keep normal ginger cat warm/readable, flare blood-red on glare,
      // and lift emissive when distorted (< 60s) so the dark hollow-eyed screaming cat stays legible
      const targetTint =
        this.hostGlareTimer > 0
          ? new THREE.Color(0xff4242)
          : isRedFlash
            ? new THREE.Color(0xff8488)
            : this.mittensDistorted
              ? new THREE.Color(0xf4e4dc)
              : new THREE.Color(0xefeae6);
      this.mittensPortraitMat.color.lerp(targetTint, Math.min(1, dt * (isRedFlash ? 24 : 8)));

      if (this.hostGlareTimer > 0) {
        this.mittensPortraitMat.emissive.setHex(0x52080c);
        this.mittensPortraitMat.emissiveIntensity = 1.32;
      } else if (isRedFlash) {
        this.mittensPortraitMat.emissive.setHex(0x6c060c);
        this.mittensPortraitMat.emissiveIntensity = 0.4 + 1.05 * twitchEnv;
      } else if (this.mittensDistorted) {
        // Subtle warm-eerie lift so dark distorted cat folds & hollow eyes remain clear in dim lighting
        this.mittensPortraitMat.emissive.setHex(0x36201c);
        this.mittensPortraitMat.emissiveIntensity = 0.62 + Math.sin(this.time * 6.0) * 0.08;
      } else if (maniacal) {
        this.mittensPortraitMat.emissive.setHex(0x28141c);
        this.mittensPortraitMat.emissiveIntensity = 0.42 + Math.sin(this.time * 20) * 0.08;
      } else {
        this.mittensPortraitMat.emissive.setHex(0x161018);
        this.mittensPortraitMat.emissiveIntensity = 0.28;
      }

      if (this.mittensAuraMat) {
        this.mittensAuraMat.uniforms.uTime.value = this.time;
        const targetAura =
          this.hostGlareTimer > 0
            ? 0.90
            : this.mittensDistorted
              ? 0.72
              : maniacal
                ? 0.68
                : 0.44;
        this.mittensAuraMat.uniforms.uIntensity.value +=
          (targetAura - this.mittensAuraMat.uniforms.uIntensity.value) * Math.min(1, dt * 6);
      }
      return;
    }

    // Subtle creepy breathing, swaying & sudden neck-snap / shudder micro-twitches for Levy
    const swayX = Math.sin(this.time * 1.15) * 0.04;
    const breathY = Math.sin(this.time * 2.1) * 0.032;
    const shakeX = this.hostGlareTimer > 0 ? (Math.random() - 0.5) * 0.14 : 0;
    const shakeY = this.hostGlareTimer > 0 ? (Math.random() - 0.5) * 0.10 : 0;
    const shudderX = isShudder ? Math.sin(this.time * 78) * 0.055 * twitchEnv : 0;
    const shudderRoll = isShudder ? Math.cos(this.time * 64) * 0.065 * twitchEnv : 0;
    const snapZ = isNeckSnap ? 0.14 * twitchEnv : 0;
    const snapRoll = isNeckSnap ? this.microTwitchSign * 0.24 * twitchEnv : 0;

    this.hostHeadGroup.position.set(swayX + shakeX + shudderX, breathY + shakeY, 0.08 + snapZ);
    this.hostHeadGroup.rotation.z =
      Math.sin(this.time * 0.85) * 0.024 +
      snapRoll +
      shudderRoll +
      (this.hostGlareTimer > 0 ? (Math.random() - 0.5) * 0.08 : 0);
    this.hostHeadGroup.rotation.x =
      0.045 +
      Math.sin(this.time * 1.35) * 0.022 +
      (this.hostGlareTimer > 0 ? 0.05 : 0) +
      (isNeckSnap ? 0.08 * twitchEnv : 0);

    // Blood-red glare tint when you capture his piece, or brief red flash micro-twitch
    const targetTint =
      this.hostGlareTimer > 0
        ? new THREE.Color(0xff3b3b)
        : isRedFlash
          ? new THREE.Color(0xff8488)
          : new THREE.Color(0xdce6f2);
    this.hostPortraitMat.color.lerp(targetTint, Math.min(1, dt * (isRedFlash ? 24 : 8)));

    if (this.hostGlareTimer > 0) {
      this.hostPortraitMat.emissive.setHex(0x4a080a);
      this.hostPortraitMat.emissiveIntensity = 1.35;
    } else if (isRedFlash) {
      this.hostPortraitMat.emissive.setHex(0x68060a);
      this.hostPortraitMat.emissiveIntensity = 0.35 + 1.05 * twitchEnv;
    } else if (this.hostDistorted) {
      this.hostPortraitMat.emissive.setHex(0x161c28);
      this.hostPortraitMat.emissiveIntensity = 0.38;
    } else {
      this.hostPortraitMat.emissive.setHex(0x09131e);
      this.hostPortraitMat.emissiveIntensity = 0.24;
    }
  }

  private updateParticles(dt: number): void {
    for (const p of this.splinters) {
      if (p.life <= 0) continue;
      p.life -= dt;
      if (p.life <= 0) {
        p.mesh.visible = false;
        continue;
      }
      p.vel.y -= 9.5 * dt;
      p.mesh.position.addScaledVector(p.vel, dt);
      if (p.mesh.position.y < BOARD_Y) {
        p.mesh.position.y = BOARD_Y;
        p.vel.y *= -0.35;
        p.vel.x *= 0.7;
        p.vel.z *= 0.7;
      }
      p.mesh.rotation.x += p.rotVel.x * dt;
      p.mesh.rotation.y += p.rotVel.y * dt;
      p.mesh.scale.setScalar(Math.max(0.05, p.life / p.maxLife));
    }

    for (const p of this.bulbGlassShards) {
      if (p.life <= 0) continue;
      p.life -= dt;
      if (p.life <= 0) {
        p.mesh.visible = false;
        continue;
      }
      p.vel.y -= 9.8 * dt;
      p.mesh.position.addScaledVector(p.vel, dt);
      if (p.mesh.position.y < BOARD_Y + 0.01) {
        p.mesh.position.y = BOARD_Y + 0.01;
        p.vel.y *= -0.28;
        p.vel.x *= 0.65;
        p.vel.z *= 0.65;
      }
      p.mesh.rotation.x += p.rotVel.x * dt;
      p.mesh.rotation.y += p.rotVel.y * dt;
      p.mesh.scale.setScalar(Math.max(0.08, p.life / p.maxLife));
    }

    for (const p of this.bulbSparks) {
      if (p.life <= 0) continue;
      p.life -= dt;
      if (p.life <= 0) {
        p.mesh.visible = false;
        continue;
      }
      p.vel.y -= 11.2 * dt;
      p.mesh.position.addScaledVector(p.vel, dt);
      p.mesh.rotation.x += p.rotVel.x * dt;
      p.mesh.rotation.z += p.rotVel.z * dt;
      p.mesh.scale.setScalar(Math.max(0.05, p.life / p.maxLife));
    }

    for (const p of this.ashParticles) {
      if (p.life <= 0) continue;
      p.life -= dt;
      if (p.life <= 0) {
        p.mesh.visible = false;
        continue;
      }
      p.vel.y += 0.65 * dt;
      p.mesh.position.addScaledVector(p.vel, dt);
      p.mesh.rotation.x += p.rotVel.x * dt;
      p.mesh.rotation.y += p.rotVel.y * dt;
      p.mesh.scale.setScalar(Math.max(0.05, p.life / p.maxLife));
    }

    for (const p of this.darkAshParticles) {
      if (p.life <= 0) continue;
      p.life -= dt;
      if (p.life <= 0) {
        p.mesh.visible = false;
        continue;
      }
      // Gentle swirling upward drift into the void
      p.vel.y += 0.42 * dt;
      p.vel.x += Math.sin(this.time * 3.5 + p.rotVel.z) * 0.35 * dt;
      p.mesh.position.addScaledVector(p.vel, dt);
      p.mesh.rotation.x += p.rotVel.x * dt;
      p.mesh.rotation.y += p.rotVel.y * dt;
      p.mesh.rotation.z += p.rotVel.z * dt;
      const ratio = Math.max(0.04, p.life / p.maxLife);
      p.mesh.scale.setScalar(ratio * 1.15);
    }
  }

  private updateFinalesAndCamera(dt: number): void {
    // 1. Checkmate Loss Finale
    if (this.deathAnimActive) {
      this.deathAnimTime += dt;
      const t = this.deathAnimTime;

      const raiseT = Math.min(1, t / 0.95);
      const ease = raiseT * raiseT * (3 - 2 * raiseT);

      if (this.activeHost === 'levy') {
        this.hostRevolverGroup.position.set(
          0.95 - ease * 0.72,
          0.25 + ease * 1.45,
          0.75 + ease * 0.95
        );
        this.hostRevolverGroup.rotation.x = (1 - ease) * 0.6;
      } else {
        // Mittens looms forward across the table
        this.mittensGroup.position.set(
          Math.sin(t * 36) * 0.08,
          -0.18 + ease * 0.55,
          -3.50 + ease * 3.1
        );
      }

      const targetLook = new THREE.Vector3(0.15, 1.85, -2.5);
      this.currentCamLook.lerp(targetLook, Math.min(1, dt * 4));

      if (t >= 1.15 && !this.deathShotFired) {
        this.deathShotFired = true;
        this.shakeIntensity = 0.55;
        this.onDeathShotCallback?.();
      }

      if (t >= 1.20) {
        const fallT = Math.min(1, (t - 1.20) / 1.1);
        const fEase = fallT * fallT;
        this.currentCamPos.set(
          fEase * 1.15,
          this.baseCamPos.y - fEase * 3.15,
          this.baseCamPos.z + fEase * 0.55
        );
        this.camera.position.copy(this.currentCamPos);
        this.camera.lookAt(this.currentCamLook);
        this.camera.rotation.z = fEase * 1.15;
      } else {
        this.camera.position.copy(this.currentCamPos);
        this.camera.lookAt(this.currentCamLook);
      }

      if (t >= 2.55) {
        this.deathAnimActive = false;
        this.onDeathDoneCallback?.();
      }
      return;
    }

    // 2. Victory / Ash-Shatter Finale (used both for Levy -> Round 2 transition and Mittens defeat)
    if (this.victoryAnimActive) {
      this.victoryAnimTime += dt;
      const t = this.victoryAnimTime;
      if (t < 0.85) {
        if (this.activeHost === 'levy') {
          this.hostHeadGroup.position.x = (Math.random() - 0.5) * 0.30;
          this.hostHeadGroup.position.y = 0.08 + (Math.random() - 0.5) * 0.22;
          this.hostPortraitMat.color.setHex(0xb4dcff);
        } else {
          this.mittensHeadGroup.position.x = (Math.random() - 0.5) * 0.32;
          this.mittensHeadGroup.position.y = 0.08 + (Math.random() - 0.5) * 0.22;
          this.mittensPortraitMat.color.setHex(0xb4dcff);
        }
      } else if (!this.victoryShatterFired) {
        this.victoryShatterFired = true;
        this.hostShattered = true;
        if (this.activeHost === 'levy') {
          this.hostGroup.visible = false;
        } else {
          this.mittensGroup.visible = false;
        }
        this.shakeIntensity = 0.38;

        // Pale spectral cinders
        for (const p of this.ashParticles) {
          p.mesh.visible = true;
          p.mesh.position.set(
            (Math.random() - 0.5) * 1.9,
            0.15 + Math.random() * 2.6,
            -3.45 + (Math.random() - 0.5) * 0.85
          );
          p.vel.set((Math.random() - 0.5) * 2.4, 0.7 + Math.random() * 2.1, (Math.random() - 0.5) * 1.8);
          p.rotVel.set((Math.random() - 0.5) * 10, (Math.random() - 0.5) * 10, (Math.random() - 0.5) * 10);
          p.life = p.maxLife * (0.7 + Math.random() * 0.35);
        }

        // Dense dark drifting ash flakes dissolving into the void
        for (const p of this.darkAshParticles) {
          p.mesh.visible = true;
          p.mesh.position.set(
            (Math.random() - 0.5) * 2.1,
            0.05 + Math.random() * 2.8,
            -3.45 + (Math.random() - 0.5) * 0.9
          );
          p.vel.set(
            (Math.random() - 0.5) * 1.9,
            0.35 + Math.random() * 1.65,
            (Math.random() - 0.5) * 1.4
          );
          p.rotVel.set(
            (Math.random() - 0.5) * 12,
            (Math.random() - 0.5) * 12,
            (Math.random() - 0.5) * 12
          );
          p.life = p.maxLife * (0.65 + Math.random() * 0.4);
        }

        this.onVictoryShatterCallback?.();
      }
      if (t >= 2.45) {
        this.victoryAnimActive = false;
        this.onVictoryDoneCallback?.();
      }
    }

    // Normal camera smoothing + confinement look-around + breathing + shake
    this.currentCamPos.lerp(this.baseCamPos, Math.min(1, dt * 5));
    this.currentCamLook.lerp(this.baseCamLook, Math.min(1, dt * 5));

    // Spring-return right-drag look offset gently back to center when released
    if (!this.isDragLooking) {
      const spring = Math.min(1, dt * 3.8);
      this.dragLookYaw += (0 - this.dragLookYaw) * spring;
      this.dragLookPitch += (0 - this.dragLookPitch) * spring;
    }

    const desiredYaw = THREE.MathUtils.clamp(
      this.parallaxTargetYaw + this.dragLookYaw + this.keyLookYaw,
      -0.64,
      0.64
    );
    const desiredPitch = THREE.MathUtils.clamp(
      this.parallaxTargetPitch + this.dragLookPitch + this.keyLookPitch,
      -0.10,
      0.42
    );

    const lookLerp = Math.min(1, dt * 7.5);
    this.currentLookYaw += (desiredYaw - this.currentLookYaw) * lookLerp;
    this.currentLookPitch += (desiredPitch - this.currentLookPitch) * lookLerp;

    if (this.shakeIntensity > 0) {
      this.shakeIntensity = Math.max(0, this.shakeIntensity - dt * 0.9);
    }
    if (this.tremblingTimer > 0) {
      this.tremblingTimer = Math.max(0, this.tremblingTimer - dt);
    }

    const breathX = Math.sin(this.time * 0.9) * 0.025;
    const breathY = Math.sin(this.time * 1.65) * 0.02;
    const tremble = this.tremblingTimer > 0 ? 0.045 : 0;
    const sx = (Math.random() - 0.5) * (this.shakeIntensity + tremble);
    const sy = (Math.random() - 0.5) * (this.shakeIntensity + tremble);

    this.camera.position.set(
      this.currentCamPos.x + breathX + sx,
      this.currentCamPos.y + breathY + sy,
      this.currentCamPos.z
    );

    // Apply tightly-clamped confinement yaw/pitch look-around around the seated viewpoint
    this.tempLookDir.subVectors(this.currentCamLook, this.currentCamPos);
    const lookDist = this.tempLookDir.length();
    this.tempLookDir.normalize();
    this.tempLookDir.applyAxisAngle(this.tempUpVec, this.currentLookYaw);
    this.tempRightVec.crossVectors(this.tempLookDir, this.tempUpVec).normalize();
    this.tempLookDir.applyAxisAngle(this.tempRightVec, this.currentLookPitch);

    this.camera.lookAt(
      this.camera.position.x + this.tempLookDir.x * lookDist + sx * 0.5,
      this.camera.position.y + this.tempLookDir.y * lookDist + sy * 0.5,
      this.camera.position.z + this.tempLookDir.z * lookDist
    );

    // Table shake on big impacts
    this.tableGroup.position.set(sx * 0.35, 0, sy * 0.25);
  }

  public render(): void {
    if (this.contextLost) return;
    this.renderer.render(this.scene, this.camera);
  }
}
