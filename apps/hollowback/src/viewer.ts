import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { DRACOLoader } from "three/examples/jsm/loaders/DRACOLoader.js";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";

export type Look =
  | "clay"
  | "realistic"
  | "delft"
  | "tin"
  | "alebrije"
  | "coverage"
  | "bestview";
export type TileSheet =
  | "clay"
  | "realistic"
  | "delft"
  | "tin"
  | "alebrije"
  | "normals";

export interface CamView {
  index: number;
  az: number;
  el: number;
  c2w: number[][];
  fx: number;
  w: number;
  h: number;
}

const A = "./assets/";

// ------------------------------------------------------------ shared resources
const loader = new THREE.TextureLoader();
const textures = new Map<string, Promise<THREE.Texture>>();

/** Loads a texture once. UV textures follow glTF (flipY = false), sheets do not. */
function tex(
  file: string,
  opts: { srgb?: boolean; uv?: boolean } = {},
): Promise<THREE.Texture> {
  const key = `${file}|${opts.uv ? 1 : 0}`;
  let p = textures.get(key);
  if (!p) {
    p = loader.loadAsync(A + file).then((t) => {
      t.colorSpace =
        opts.srgb === false ? THREE.NoColorSpace : THREE.SRGBColorSpace;
      if (opts.uv) t.flipY = false;
      t.anisotropy = 8;
      return t;
    });
    textures.set(key, p);
  }
  return p;
}

let geometryP: Promise<THREE.BufferGeometry> | null = null;
function geometry(): Promise<THREE.BufferGeometry> {
  if (!geometryP) {
    const draco = new DRACOLoader().setDecoderPath("./draco/");
    const gltf = new GLTFLoader().setDRACOLoader(draco);
    geometryP = gltf.loadAsync(A + "hollowback.glb").then((g) => {
      let geo: THREE.BufferGeometry | null = null;
      g.scene.traverse((o) => {
        if ((o as THREE.Mesh).isMesh && !geo) geo = (o as THREE.Mesh).geometry;
      });
      if (!geo) throw new Error("no mesh in hollowback.glb");
      return geo;
    });
  }
  return geometryP;
}

async function makeMaterials(): Promise<
  Record<Look, THREE.MeshPhysicalMaterial>
> {
  const [albR, nrmR, ormR, albD, albT, albA, cov, best] = await Promise.all([
    tex("albedo_realistic.jpg", { uv: true }),
    tex("normal_realistic.jpg", { uv: true, srgb: false }),
    tex("orm_realistic.jpg", { uv: true, srgb: false }),
    tex("albedo_delft.jpg", { uv: true }),
    tex("albedo_tin.jpg", { uv: true }),
    tex("albedo_alebrije.jpg", { uv: true }),
    tex("uv_view_count.jpg", { uv: true }),
    tex("uv_best_view.jpg", { uv: true }),
  ]);
  // No tangents in the glb: three derives them in screen space, which with flipY=false
  // needs the green channel flipped (same rule as GLTFLoader).
  const ns = new THREE.Vector2(1, -1);
  return {
    clay: new THREE.MeshPhysicalMaterial({ color: 0x8c8c8c, roughness: 0.62 }),
    // glTF ORM packing: occlusion in R, roughness in G, metalness in B (from NB3 material IDs)
    realistic: new THREE.MeshPhysicalMaterial({
      map: albR,
      normalMap: nrmR,
      normalScale: ns,
      aoMap: ormR,
      aoMapIntensity: 1,
      roughnessMap: ormR,
      roughness: 1,
      metalnessMap: ormR,
      metalness: 1,
      envMapIntensity: 1.25,
      specularIntensity: 0.6,
    }),
    delft: new THREE.MeshPhysicalMaterial({
      map: albD,
      roughness: 0.22,
      clearcoat: 0.8,
      clearcoatRoughness: 0.06,
    }),
    tin: new THREE.MeshPhysicalMaterial({
      map: albT,
      metalness: 0.45,
      roughness: 0.3,
      clearcoat: 0.4,
      clearcoatRoughness: 0.12,
    }),
    alebrije: new THREE.MeshPhysicalMaterial({ map: albA, roughness: 0.82 }),
    coverage: new THREE.MeshPhysicalMaterial({ map: cov, roughness: 0.9 }),
    bestview: new THREE.MeshPhysicalMaterial({ map: best, roughness: 0.9 }),
  };
}

// Blender (Z up) -> three (Y up): (x, y, z) -> (x, z, -y)
const B2T = new THREE.Matrix4().set(
  1,
  0,
  0,
  0,
  0,
  0,
  1,
  0,
  0,
  -1,
  0,
  0,
  0,
  0,
  0,
  1,
);

// ------------------------------------------------------------------- viewer
export interface ViewerOptions {
  look?: Look;
  showRig?: boolean;
  autoRotate?: boolean;
  distance?: number;
}

export class Viewer {
  readonly renderer: THREE.WebGLRenderer;
  readonly scene = new THREE.Scene();
  readonly camera: THREE.PerspectiveCamera;
  readonly controls: OrbitControls;
  private mesh: THREE.Mesh | null = null;
  private mats: Record<Look, THREE.MeshPhysicalMaterial> | null = null;
  private rig = new THREE.Group();
  private tileMats: THREE.MeshBasicMaterial[] = [];
  private visible = true;
  private dirty = true;
  private homeDist: number;
  private baseDist: number;
  private wire: THREE.LineSegments | null = null;
  look: Look;
  normalMapOn = true;
  ready: Promise<void>;
  onChange: () => void = () => {};

  constructor(
    private host: HTMLElement,
    views: CamView[],
    opts: ViewerOptions = {},
  ) {
    this.look = opts.look ?? "realistic";
    this.homeDist = opts.distance ?? 4.1;
    this.baseDist = this.homeDist;
    this.renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    this.renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
    this.renderer.toneMapping = THREE.NeutralToneMapping;
    this.renderer.toneMappingExposure = 0.95;
    host.appendChild(this.renderer.domElement);

    this.camera = new THREE.PerspectiveCamera(32, 1, 0.05, 60);
    this.controls = new OrbitControls(this.camera, this.renderer.domElement);
    this.controls.enableDamping = true;
    this.controls.dampingFactor = 0.08;
    this.controls.minDistance = 0.6;
    this.controls.maxDistance = 14;
    this.controls.screenSpacePanning = true;
    this.controls.autoRotate = opts.autoRotate ?? false;
    this.controls.autoRotateSpeed = 1.2;
    this.controls.addEventListener("change", () => (this.dirty = true));
    this.home();

    const pmrem = new THREE.PMREMGenerator(this.renderer);
    this.scene.environment = pmrem.fromScene(
      new RoomEnvironment(),
      0.04,
    ).texture;
    this.scene.environmentIntensity = 0.38;
    const key = new THREE.DirectionalLight(0xffecd6, 3.1);
    key.position.set(-2.5, 3, 3);
    const rim = new THREE.DirectionalLight(0xc8d8ff, 2.6);
    rim.position.set(2, 2.2, -3.5);
    this.scene.add(key, rim);

    this.rig.visible = opts.showRig ?? false;
    this.scene.add(this.rig);
    if (views.length) this.buildRig(views);

    this.ready = Promise.all([geometry(), makeMaterials()]).then(
      ([geo, mats]) => {
        this.mats = mats;
        this.mesh = new THREE.Mesh(geo, mats[this.look]);
        this.scene.add(this.mesh);
        this.applyLook();
        host.classList.add("is-ready");
      },
    );

    new ResizeObserver(() => this.resize()).observe(host);
    new IntersectionObserver(([e]) => (this.visible = e.isIntersecting), {
      rootMargin: "100px",
    }).observe(host);
    this.resize();
    this.renderer.setAnimationLoop(() => this.frame());
  }

  home(): void {
    const d = this.homeDist;
    const az = THREE.MathUtils.degToRad(-28);
    this.camera.position.set(Math.sin(az) * d, 0.18, Math.cos(az) * d);
    this.controls.target.set(0, 0, 0);
    this.controls.update();
    this.dirty = true;
  }

  setLook(look: Look): void {
    this.look = look;
    this.applyLook();
  }

  setNormalMap(on: boolean): void {
    this.normalMapOn = on;
    this.applyLook();
  }

  setWireframe(on: boolean): void {
    if (!this.mesh) return;
    if (on && !this.wire) {
      const w = new THREE.WireframeGeometry(this.mesh.geometry);
      this.wire = new THREE.LineSegments(
        w,
        new THREE.LineBasicMaterial({
          color: 0x000000,
          transparent: true,
          opacity: 0.18,
        }),
      );
      this.scene.add(this.wire);
    }
    if (this.wire) this.wire.visible = on;
    this.dirty = true;
  }

  setRig(on: boolean): void {
    this.rig.visible = on;
    const d = on ? Math.max(this.baseDist, 8) : this.baseDist;
    if (d !== this.homeDist) {
      this.homeDist = d;
      this.home();
    }
    this.dirty = true;
  }

  get rigVisible(): boolean {
    return this.rig.visible;
  }

  setAutoRotate(on: boolean): void {
    this.controls.autoRotate = on;
  }

  async setTiles(sheet: TileSheet): Promise<void> {
    const t = await tex(`sheet_${sheet}.jpg`);
    this.tileMats.forEach((m, k) => {
      const c = t.clone();
      c.repeat.set(1 / 4, 1 / 3);
      c.offset.set((k % 4) / 4, 1 - (Math.floor(k / 4) + 1) / 3);
      c.needsUpdate = true;
      m.map?.dispose();
      m.map = c;
      m.needsUpdate = true;
    });
    this.dirty = true;
  }

  private applyLook(): void {
    if (!this.mesh || !this.mats) return;
    const m = this.mats[this.look];
    if (this.look === "realistic") {
      m.normalScale.set(this.normalMapOn ? 1 : 0, this.normalMapOn ? -1 : 0);
    }
    this.mesh.material = m;
    this.dirty = true;
    this.onChange();
  }

  /** The 12 Blender cameras: frustum lines + the painted tile on the image plane. */
  private buildRig(views: CamView[]): void {
    const lineMat = new THREE.LineBasicMaterial({
      color: 0xe0a060,
      transparent: true,
      opacity: 0.55,
    });
    const depth = 0.85; // where the tile plane sits, in front of each camera
    for (const v of views) {
      const g = new THREE.Group();
      const mb = new THREE.Matrix4().set(
        ...(v.c2w.flat() as Parameters<THREE.Matrix4["set"]>),
      );
      g.matrixAutoUpdate = false;
      g.matrix.copy(B2T.clone().multiply(mb));
      const hw = (v.w / 2 / v.fx) * depth;
      const hh = (v.h / 2 / v.fx) * depth;
      const pts = [
        [0, 0, 0],
        [-hw, -hh, -depth],
        [0, 0, 0],
        [hw, -hh, -depth],
        [0, 0, 0],
        [hw, hh, -depth],
        [0, 0, 0],
        [-hw, hh, -depth],
        [-hw, -hh, -depth],
        [hw, -hh, -depth],
        [hw, -hh, -depth],
        [hw, hh, -depth],
        [hw, hh, -depth],
        [-hw, hh, -depth],
        [-hw, hh, -depth],
        [-hw, -hh, -depth],
      ].flat();
      const lg = new THREE.BufferGeometry();
      lg.setAttribute("position", new THREE.Float32BufferAttribute(pts, 3));
      g.add(new THREE.LineSegments(lg, lineMat));
      const tm = new THREE.MeshBasicMaterial({
        transparent: true,
        opacity: 0.92,
        side: THREE.DoubleSide,
        toneMapped: false,
      });
      const plane = new THREE.Mesh(new THREE.PlaneGeometry(hw * 2, hh * 2), tm);
      plane.position.z = -depth;
      g.add(plane);
      this.tileMats.push(tm);
      this.rig.add(g);
    }
    void this.setTiles("realistic");
  }

  private resize(): void {
    const w = this.host.clientWidth;
    const h = this.host.clientHeight;
    if (!w || !h) return;
    this.renderer.setSize(w, h, false);
    this.camera.aspect = w / h;
    // Leave room for both hands on narrow portrait screens.
    this.camera.zoom = Math.min(1, this.camera.aspect / 0.8);
    this.camera.updateProjectionMatrix();
    this.dirty = true;
  }

  private frame(): void {
    if (!this.visible) return;
    const moving = this.controls.update();
    if (moving || this.dirty || this.controls.autoRotate) {
      this.renderer.render(this.scene, this.camera);
      this.dirty = false;
    }
  }
}
