// Shared physically-based 3D materials, procedural canvas textures, PMREM studio/foundry/cleanroom
// environments, and reusable geometry constructors for "How We Made Sand Think".
// Every texture and geometry is deterministically seeded and ES2015-safe.
import {
  CanvasTexture,
  Color,
  DirectionalLight,
  Group,
  HemisphereLight,
  Mesh,
  MeshBasicMaterial,
  MeshPhysicalMaterial,
  MeshStandardMaterial,
  PMREMGenerator,
  PlaneGeometry,
  RepeatWrapping,
  Scene,
  SphereGeometry,
  SRGBColorSpace,
  Texture,
  Vector2,
  WebGLRenderer,
} from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { rock } from "../kit/realism/shapes";

// Canonical colour language (kept identical across all 6 chapters)
export const PAL = {
  bgLab: "#070b14",
  bgFoundry: "#140905",
  bgCleanroom: "#080c17",
  bgDie: "#050914",

  quartz: "#e8c48e",
  moltenHot: "#ff6b1a",
  moltenCore: "#fff0c4",
  euvViolet: "#a673ff",
  euvCore: "#efe2ff",

  siliconMirror: "#a8b8cc",
  siliconDark: "#1c2434",
  pType: "#1d386a",
  nType: "#0d5b6e",
  oxideGlass: "#b8e6ff",

  copperRaw: "#b56942",
  copperDark: "#6a3a22",
  goldMetal: "#e6b84c",
  steelDark: "#2a3140",

  signalHigh: "#34ecff", // Digital 1 / active electrons / HIGH voltage
  signalGate: "#ffc442", // Gate voltage / clock / carry / active trigger
  signalLow: "#ff4d63", // Digital 0 / ground drain / blocked barrier
  holeAmber: "#ff9b42", // P-type holes
  white: "#f3f7ff",
};

// Deterministic PRNG
export const mulberry32 = (seed: number) => {
  let a = seed | 0;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
};

// ============================================================================
// 1. Procedural PMREM Studio / Foundry / Cleanroom / Die Environment Maps
// ============================================================================
export type EnvMood = "lab" | "foundry" | "cleanroom" | "die";

export const makeEnvMap = (gl: WebGLRenderer, mood: EnvMood): Texture => {
  const pmrem = new PMREMGenerator(gl);
  pmrem.compileEquirectangularShader();
  const s = new Scene();

  const panel = (
    w: number,
    h: number,
    pos: [number, number, number],
    look: [number, number, number],
    color: string,
    intensity: number,
  ) => {
    const c = new Color(color).multiplyScalar(intensity);
    const m = new Mesh(
      new PlaneGeometry(w, h),
      new MeshBasicMaterial({ color: c, side: 2 }),
    );
    m.position.set(pos[0], pos[1], pos[2]);
    m.lookAt(look[0], look[1], look[2]);
    s.add(m);
  };

  if (mood === "lab") {
    s.background = new Color("#0a1020");
    // Overhead linear softboxes + side vertical light strips so mirror silicon ingots gleam!
    panel(16, 3.2, [0, 12, 2], [0, 0, 0], "#e8f2ff", 3.6);
    panel(4, 14, [-12, 3, 6], [0, 2, 0], "#b8d8ff", 3.2);
    panel(4, 14, [12, 3, 5], [0, 2, 0], "#ffd9a8", 2.8);
    panel(18, 2.5, [0, 4, -13], [0, 0, 0], "#4ec8ff", 1.8);
    panel(24, 24, [0, -8, 0], [0, 0, 0], "#151e32", 0.9);
  } else if (mood === "foundry") {
    s.background = new Color("#140906");
    // Intense lower molten crucible bounce + industrial vertical bays
    panel(16, 16, [0, -6, 0], [0, 0, 0], "#ff6e1c", 4.4);
    panel(12, 5, [0, 11, 4], [0, 0, 0], "#ffe6c8", 3.2);
    panel(4, 14, [-11, 4, 6], [0, 2, 0], "#ffaa55", 3.4);
    panel(4, 14, [12, 4, 5], [0, 2, 0], "#9bc4f0", 2.6);
    panel(12, 4, [0, 6, -12], [0, 0, 0], "#ffaa55", 2.2);
  } else if (mood === "cleanroom") {
    s.background = new Color("#0a101e");
    // Cleanroom amber + sterile white light strips + EUV violet edge bounce
    panel(18, 2.5, [0, 11, 3], [0, 0, 0], "#fff4df", 4.5);
    panel(18, 2.0, [0, 11, -5], [0, 0, 0], "#d6e9ff", 3.4);
    panel(9, 6, [-12, 5, 4], [0, 0, 0], "#ffb957", 2.4);
    panel(9, 6, [12, 5, 3], [0, 0, 0], "#b388ff", 2.9);
    panel(24, 24, [0, -8, 0], [0, 0, 0], "#141d30", 1.0);
  } else {
    // "die": high-contrast dark optical microscope stage for copper & silicon
    s.background = new Color("#080e1c");
    panel(16, 4, [0, 12, 4], [0, 0, 0], "#dceeff", 4.0);
    panel(12, 4, [-12, 7, 5], [0, 0, 0], "#5cd6ff", 2.8);
    panel(12, 4, [12, 6, -4], [0, 0, 0], "#ffd28a", 2.6);
    panel(16, 3, [0, 5, -13], [0, 0, 0], "#7cb4ff", 2.0);
    panel(24, 24, [0, -8, 0], [0, 0, 0], "#0d1628", 0.9);
  }

  const rt = pmrem.fromScene(s, 0.03);
  pmrem.dispose();
  return rt.texture;
};

// ============================================================================
// 2. Procedural Seeded Canvas PBR Textures
// ============================================================================
const makeCanvas = (w: number, h: number) => {
  const c = document.createElement("canvas");
  c.width = w;
  c.height = h;
  return { c, ctx: c.getContext("2d")! };
};

export const makeBrushedMetalTextures = (seed = 101) => {
  const rand = mulberry32(seed);
  const { c: rc, ctx: rctx } = makeCanvas(512, 512);
  rctx.fillStyle = "#525252";
  rctx.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 1600; i++) {
    const y = rand() * 512;
    const x = rand() * 512;
    const len = 40 + rand() * 180;
    const v = Math.floor(55 + rand() * 95);
    rctx.strokeStyle = `rgba(${v},${v},${v},${0.16 + rand() * 0.25})`;
    rctx.lineWidth = 0.6 + rand() * 1.4;
    rctx.beginPath();
    rctx.moveTo(x, y);
    rctx.lineTo(x + len, y + (rand() - 0.5) * 1.5);
    rctx.stroke();
  }
  const roughMap = new CanvasTexture(rc);
  roughMap.wrapS = RepeatWrapping;
  roughMap.wrapT = RepeatWrapping;
  roughMap.repeat.set(3, 3);
  return { roughMap, bumpMap: roughMap };
};

export const makeLabBenchTextures = (seed = 202) => {
  const rand = mulberry32(seed);
  const { c: dc, ctx: dctx } = makeCanvas(512, 512);
  const { c: bc, ctx: bctx } = makeCanvas(512, 512);

  dctx.fillStyle = "#101624";
  dctx.fillRect(0, 0, 512, 512);
  bctx.fillStyle = "#888888";
  bctx.fillRect(0, 0, 512, 512);

  // Subtle brushed dark slate grain
  for (let i = 0; i < 2400; i++) {
    const x = rand() * 512;
    const y = rand() * 512;
    const w = 12 + rand() * 64;
    const a = 0.04 + rand() * 0.07;
    dctx.fillStyle = rand() > 0.5 ? `rgba(180,205,245,${a})` : `rgba(4,7,14,${a})`;
    dctx.fillRect(x, y, w, 1.5);
    const bv = Math.floor(115 + rand() * 35);
    bctx.fillStyle = `rgba(${bv},${bv},${bv},0.22)`;
    bctx.fillRect(x, y, w, 1.5);
  }

  // Optical bench precision M6 tapped hole grid + subtle machined scribe lines
  const step = 64;
  dctx.strokeStyle = "rgba(80, 120, 185, 0.12)";
  dctx.lineWidth = 1;
  bctx.strokeStyle = "rgba(60, 60, 60, 0.35)";
  bctx.lineWidth = 1;
  for (let x = 0; x <= 512; x += step) {
    dctx.beginPath();
    dctx.moveTo(x, 0);
    dctx.lineTo(x, 512);
    dctx.stroke();
    dctx.beginPath();
    dctx.moveTo(0, x);
    dctx.lineTo(512, x);
    dctx.stroke();
  }
  for (let y = step / 2; y < 512; y += step) {
    for (let x = step / 2; x < 512; x += step) {
      dctx.fillStyle = "#060910";
      dctx.beginPath();
      dctx.arc(x, y, 5.2, 0, Math.PI * 2);
      dctx.fill();
      dctx.strokeStyle = "rgba(130, 165, 220, 0.18)";
      dctx.lineWidth = 1.2;
      dctx.stroke();

      bctx.fillStyle = "#222222";
      bctx.beginPath();
      bctx.arc(x, y, 5.5, 0, Math.PI * 2);
      bctx.fill();
    }
  }

  const map = new CanvasTexture(dc);
  map.colorSpace = SRGBColorSpace;
  map.wrapS = RepeatWrapping;
  map.wrapT = RepeatWrapping;
  map.repeat.set(6, 6);

  const bumpMap = new CanvasTexture(bc);
  bumpMap.wrapS = RepeatWrapping;
  bumpMap.wrapT = RepeatWrapping;
  bumpMap.repeat.set(6, 6);
  return { map, bumpMap };
};

export const makeDieSubstrateTextures = (seed = 303) => {
  const rand = mulberry32(seed);
  const { c: dc, ctx: dctx } = makeCanvas(512, 512);
  const { c: bc, ctx: bctx } = makeCanvas(512, 512);

  dctx.fillStyle = "#0c1528";
  dctx.fillRect(0, 0, 512, 512);
  bctx.fillStyle = "#808080";
  bctx.fillRect(0, 0, 512, 512);

  // Subtle etched nanoscale circuit traces in the substrate background
  for (let i = 0; i < 140; i++) {
    const horiz = rand() > 0.5;
    const x = Math.floor(rand() * 32) * 16;
    const y = Math.floor(rand() * 32) * 16;
    const len = (2 + Math.floor(rand() * 9)) * 16;
    dctx.strokeStyle =
      rand() > 0.78 ? "rgba(56, 178, 232, 0.14)" : "rgba(48, 80, 138, 0.18)";
    dctx.lineWidth = rand() > 0.7 ? 2.2 : 1.1;
    bctx.strokeStyle = "rgba(195, 195, 195, 0.32)";
    bctx.lineWidth = 2;
    dctx.beginPath();
    bctx.beginPath();
    dctx.moveTo(x, y);
    bctx.moveTo(x, y);
    if (horiz) {
      dctx.lineTo(x + len, y);
      bctx.lineTo(x + len, y);
    } else {
      dctx.lineTo(x, y + len);
      bctx.lineTo(x, y + len);
    }
    dctx.stroke();
    bctx.stroke();
  }

  // Fine regular silicon wafer grid
  dctx.strokeStyle = "rgba(70, 120, 195, 0.12)";
  dctx.lineWidth = 1;
  for (let p = 0; p < 512; p += 32) {
    dctx.beginPath();
    dctx.moveTo(p, 0);
    dctx.lineTo(p, 512);
    dctx.stroke();
    dctx.beginPath();
    dctx.moveTo(0, p);
    dctx.lineTo(512, p);
    dctx.stroke();
  }

  const map = new CanvasTexture(dc);
  map.colorSpace = SRGBColorSpace;
  map.wrapS = RepeatWrapping;
  map.wrapT = RepeatWrapping;
  map.repeat.set(8, 8);

  const bumpMap = new CanvasTexture(bc);
  bumpMap.wrapS = RepeatWrapping;
  bumpMap.wrapT = RepeatWrapping;
  bumpMap.repeat.set(8, 8);
  return { map, bumpMap };
};

export const makeWaferDieGridTextures = (seed = 404) => {
  const rand = mulberry32(seed);
  const { c: dc, ctx: dctx } = makeCanvas(1024, 1024);
  const { c: bc, ctx: bctx } = makeCanvas(1024, 1024);

  dctx.fillStyle = "#3a4b66";
  dctx.fillRect(0, 0, 1024, 1024);
  bctx.fillStyle = "#808080";
  bctx.fillRect(0, 0, 1024, 1024);

  const cell = 64;
  for (let y = 0; y < 1024; y += cell) {
    for (let x = 0; x < 1024; x += cell) {
      // Die interior with micro-blocks (cores + cache)
      const hueShift = Math.floor(rand() * 24);
      dctx.fillStyle = `rgb(${44 + hueShift}, ${64 + hueShift}, ${96 + hueShift})`;
      dctx.fillRect(x + 3, y + 3, cell - 6, cell - 6);

      // Sub-blocks inside each die
      dctx.fillStyle = "rgba(92, 196, 240, 0.24)";
      dctx.fillRect(x + 6, y + 6, 24, 20);
      dctx.fillRect(x + 34, y + 6, 22, 20);
      dctx.fillStyle = "rgba(255, 196, 84, 0.2)";
      dctx.fillRect(x + 6, y + 30, 50, 12);
      dctx.fillStyle = "rgba(155, 120, 255, 0.22)";
      dctx.fillRect(x + 6, y + 45, 50, 11);

      // Street scribe lines
      dctx.strokeStyle = "rgba(180, 215, 255, 0.35)";
      dctx.lineWidth = 1.5;
      dctx.strokeRect(x + 1, y + 1, cell - 2, cell - 2);

      bctx.fillStyle = "#b0b0b0";
      bctx.fillRect(x + 5, y + 5, cell - 10, cell - 10);
      bctx.strokeStyle = "#303030";
      bctx.lineWidth = 3;
      bctx.strokeRect(x + 1.5, y + 1.5, cell - 3, cell - 3);
    }
  }

  const map = new CanvasTexture(dc);
  map.colorSpace = SRGBColorSpace;
  const bumpMap = new CanvasTexture(bc);
  return { map, bumpMap };
};

export const makeMoltenTexture = (seed = 505) => {
  const rand = mulberry32(seed);
  const { c, ctx } = makeCanvas(512, 512);
  ctx.fillStyle = "#2b0900";
  ctx.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 240; i++) {
    const x = rand() * 512;
    const y = rand() * 512;
    const r = 18 + rand() * 68;
    const g = ctx.createRadialGradient(x, y, 2, x, y, r);
    const hot = rand() > 0.38;
    g.addColorStop(0, hot ? "rgba(255, 242, 190, 0.85)" : "rgba(255, 115, 24, 0.65)");
    g.addColorStop(0.45, "rgba(230, 72, 10, 0.35)");
    g.addColorStop(1, "rgba(40, 8, 0, 0)");
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }
  const tex = new CanvasTexture(c);
  tex.colorSpace = SRGBColorSpace;
  tex.wrapS = RepeatWrapping;
  tex.wrapT = RepeatWrapping;
  return tex;
};

// ============================================================================
// 3. Shared Physical Materials & Grounded Environments
// ============================================================================
export const makeQuartzMaterial = (envMap: Texture) =>
  new MeshPhysicalMaterial({
    color: new Color("#f0cfa0"),
    roughness: 0.16,
    metalness: 0.02,
    transmission: 0.64,
    thickness: 1.4,
    ior: 1.544, // True refractive index of natural quartz
    clearcoat: 0.9,
    clearcoatRoughness: 0.14,
    attenuationColor: new Color("#d99a4a"),
    attenuationDistance: 1.8,
    envMap,
    envMapIntensity: 1.5,
  });

export const makeCopperMaterial = (
  envMap: Texture,
  roughMap: Texture,
  bright = false,
) =>
  new MeshPhysicalMaterial({
    color: new Color(bright ? "#d88352" : "#b86b40"),
    metalness: 0.92,
    roughness: 0.24,
    roughnessMap: roughMap,
    bumpMap: roughMap,
    bumpScale: 0.008,
    clearcoat: 0.25,
    clearcoatRoughness: 0.2,
    envMap,
    envMapIntensity: 1.45,
  });

export const makeSiliconMirrorMaterial = (envMap: Texture, roughMap?: Texture) =>
  new MeshPhysicalMaterial({
    color: new Color("#98a9bf"),
    metalness: 0.94,
    roughness: 0.07,
    roughnessMap: roughMap ?? null,
    clearcoat: 1.0,
    clearcoatRoughness: 0.05,
    iridescence: 0.72,
    iridescenceIOR: 1.9,
    iridescenceThicknessMinimum: 180,
    iridescenceThicknessMaximum: 520,
    envMap,
    envMapIntensity: 1.8,
  });

export const makeOxideGlassMaterial = (envMap: Texture) =>
  new MeshPhysicalMaterial({
    color: new Color("#a8e2ff"),
    roughness: 0.09,
    metalness: 0.0,
    transmission: 0.72,
    transparent: true,
    opacity: 0.88,
    thickness: 0.45,
    ior: 1.46, // True refractive index of fused SiO2 gate oxide
    clearcoat: 1.0,
    clearcoatRoughness: 0.06,
    envMap,
    envMapIntensity: 1.6,
  });

export const buildQuartzGrain = (envMap: Texture, seed = 17, scale = 1) => {
  const g = new Group();
  const geo = rock({
    seed,
    size: [0.92 * scale, 0.68 * scale, 0.78 * scale],
    detail: 3,
    rough: 0.2,
    cuts: 8,
  });
  const outer = new Mesh(geo, makeQuartzMaterial(envMap));
  outer.castShadow = true;
  outer.receiveShadow = true;
  g.add(outer);

  // Subtle crystalline warm quartz core inclusion so light refracts richly inside
  const coreGeo = rock({
    seed: seed + 33,
    size: [0.46 * scale, 0.34 * scale, 0.38 * scale],
    detail: 2,
    rough: 0.16,
    cuts: 6,
  });
  const core = new Mesh(
    coreGeo,
    new MeshStandardMaterial({
      color: new Color("#d99c52"),
      roughness: 0.42,
      metalness: 0.05,
      emissive: new Color("#55300e"),
      emissiveIntensity: 0.35,
    }),
  );
  g.add(core);
  return { group: g, outer, core };
};

// Grounded 3-point lighting + dark optical bench floor (or infinite silicon die floor)
export const buildGroundedStage = (
  envMap: Texture,
  style: "lab" | "die" | "foundry",
  floorY = 0,
) => {
  const group = new Group();

  // Floor surface extending deep into fog (prevents floating-void syndrome)
  const tex =
    style === "die" ? makeDieSubstrateTextures(309) : makeLabBenchTextures(209);
  const floorMat = new MeshPhysicalMaterial({
    color: new Color(
      style === "foundry" ? "#1e120d" : style === "die" ? "#101b32" : "#121928",
    ),
    map: tex.map,
    bumpMap: tex.bumpMap,
    bumpScale: style === "die" ? 0.015 : 0.012,
    metalness: style === "die" ? 0.32 : 0.22,
    roughness: style === "foundry" ? 0.56 : 0.42,
    specularIntensity: 0.28, // Avoid mirror-bright horizon wash (realistic-3d rule)
    envMap,
    envMapIntensity: 0.65,
  });
  const floor = new Mesh(new PlaneGeometry(120, 120), floorMat);
  floor.rotation.x = -Math.PI / 2;
  floor.position.y = floorY;
  floor.receiveShadow = true;
  group.add(floor);

  // Physical 3-point lighting rig
  const hemi = new HemisphereLight(
    style === "foundry" ? "#ffbe88" : "#9dc8ff",
    style === "foundry" ? "#3b1408" : "#0b1224",
    style === "foundry" ? 0.55 : 0.65,
  );
  group.add(hemi);

  const key = new DirectionalLight(
    style === "foundry" ? "#ffd6ad" : "#f4f8ff",
    style === "foundry" ? 2.6 : 2.9,
  );
  key.position.set(7.5, 12, 8.5);
  key.castShadow = true;
  key.shadow.mapSize.set(2048, 2048);
  key.shadow.camera.near = 1;
  key.shadow.camera.far = 42;
  key.shadow.camera.left = -12;
  key.shadow.camera.right = 12;
  key.shadow.camera.top = 12;
  key.shadow.camera.bottom = -12;
  key.shadow.bias = -0.0005;
  key.shadow.normalBias = 0.025;
  group.add(key);

  const rim = new DirectionalLight(
    style === "foundry" ? "#ff7b29" : "#44c8ff",
    style === "foundry" ? 1.8 : 1.45,
  );
  rim.position.set(-9, 6.5, -8.5);
  group.add(rim);

  const fill = new DirectionalLight(
    style === "foundry" ? "#7799cc" : "#ffd08c",
    0.85,
  );
  fill.position.set(8, 4, -9);
  group.add(fill);

  return { group, floor, key, rim, fill };
};

// Reusable beveled copper trace segment between two 3D points (with optional live glow control)
export const buildCopperTrace = (
  a: [number, number, number],
  b: [number, number, number],
  width: number,
  height: number,
  envMap: Texture,
  roughMap: Texture,
) => {
  const dx = b[0] - a[0];
  const dy = b[1] - a[1];
  const dz = b[2] - a[2];
  const len = Math.sqrt(dx * dx + dy * dy + dz * dz);
  const geo = new RoundedBoxGeometry(len + width * 0.6, height, width, 2, height * 0.22);
  const mat = makeCopperMaterial(envMap, roughMap, true);
  mat.emissive = new Color("#000000");
  mat.emissiveIntensity = 0;
  const mesh = new Mesh(geo, mat);
  mesh.position.set((a[0] + b[0]) * 0.5, (a[1] + b[1]) * 0.5, (a[2] + b[2]) * 0.5);
  const yaw = Math.atan2(-dz, dx);
  mesh.rotation.y = yaw;
  mesh.castShadow = true;
  mesh.receiveShadow = true;

  const setActive = (level: number, colorHex = PAL.signalHigh) => {
    const k = Math.max(0, Math.min(1, level));
    mat.emissive.set(colorHex);
    mat.emissiveIntensity = k * 0.68;
    mat.color.set(k > 0.35 ? colorHex : "#a85f38");
  };
  return { mesh, mat, setActive, len };
};

// Reusable glowing electron sphere material (HDR emissive for linear bloom)
export const makeElectronMaterial = (colorHex = PAL.signalHigh, intensity = 2.6) =>
  new MeshStandardMaterial({
    color: new Color(colorHex),
    emissive: new Color(colorHex),
    emissiveIntensity: intensity,
    roughness: 0.15,
    metalness: 0.1,
  });

// Shared sphere geometry for electron / hole particles
export const makeParticleSphere = (r = 0.085) => new SphereGeometry(r, 14, 10);

// Smooth cubic helpers (strictly monotonic, no sine idle loops!)
export const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
export const seg = (frame: number, a: number, b: number) =>
  clamp01((frame - a) / Math.max(1, b - a));
export const easeOut = (t: number) => 1 - Math.pow(1 - clamp01(t), 3);
export const easeInOut = (t: number) => {
  const x = clamp01(t);
  return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
};
export const mix = (a: number, b: number, t: number) => a + (b - a) * clamp01(t);
export const smooth2 = (v: Vector2, a: number, b: number) => v.set(a, b);
