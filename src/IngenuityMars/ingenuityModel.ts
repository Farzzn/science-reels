// Hero-detailed 3D NASA Ingenuity Mars Helicopter (~1.20m rotor span, 0.49m+ scaled height):
// - Crinkled gold Kapton thermal fuselage with dynamic cutaway revealing Snapdragon 801 PCB & thermal heater
// - Top monocrystalline solar panel with dynamic Martian dust layer + 1903 Wright Flyer muslin swatch underneath
// - Counter-rotating coaxial hubs, swashplate, pitch linkages & 4 carbon-fiber blades with detachable outer tips (Flight 72)
// - GLSL radial motion-blur rotor discs at 2,537 RPM (Mach 0.7 tip rim) + downward Optical-Mouse odometry scan frustum
import {
  AdditiveBlending,
  CanvasTexture,
  Color,
  ConeGeometry,
  CylinderGeometry,
  DoubleSide,
  Group,
  Mesh,
  MeshBasicMaterial,
  MeshPhysicalMaterial,
  MeshStandardMaterial,
  PlaneGeometry,
  RepeatWrapping,
  ShaderMaterial,
  SphereGeometry,
  SRGBColorSpace,
  Texture,
  TorusGeometry,
  Vector3,
} from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { clamp01, mix, mulberry32 } from "../SandToThink/pbr";

const makeKaptonTextures = (seed = 311) => {
  const rand = mulberry32(seed);
  const c = document.createElement("canvas");
  c.width = 512;
  c.height = 512;
  const ctx = c.getContext("2d")!;

  const bc = document.createElement("canvas");
  bc.width = 512;
  bc.height = 512;
  const bctx = bc.getContext("2d")!;

  ctx.fillStyle = "#c98b1e";
  ctx.fillRect(0, 0, 512, 512);
  bctx.fillStyle = "#808080";
  bctx.fillRect(0, 0, 512, 512);

  // Crinkled metallic gold foil facets
  for (let i = 0; i < 420; i++) {
    const x = rand() * 512;
    const y = rand() * 512;
    const sz = 14 + rand() * 44;
    const ang = rand() * Math.PI;
    const bright = rand() > 0.45;
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(ang);
    ctx.fillStyle = bright
      ? `rgba(255, 224, 120, ${(0.12 + rand() * 0.22).toFixed(2)})`
      : `rgba(128, 72, 8, ${(0.14 + rand() * 0.24).toFixed(2)})`;
    ctx.beginPath();
    ctx.moveTo(-sz, -sz * 0.4);
    ctx.lineTo(sz * 0.8, -sz * 0.2);
    ctx.lineTo(sz * 0.2, sz * 0.6);
    ctx.closePath();
    ctx.fill();
    ctx.restore();

    bctx.save();
    bctx.translate(x, y);
    bctx.rotate(ang);
    const bv = bright ? 185 : 70;
    bctx.fillStyle = `rgba(${bv},${bv},${bv},0.35)`;
    bctx.beginPath();
    bctx.moveTo(-sz, -sz * 0.4);
    bctx.lineTo(sz * 0.8, -sz * 0.2);
    bctx.lineTo(sz * 0.2, sz * 0.6);
    bctx.closePath();
    bctx.fill();
    bctx.restore();
  }

  const map = new CanvasTexture(c);
  map.colorSpace = SRGBColorSpace;
  map.wrapS = RepeatWrapping;
  map.wrapT = RepeatWrapping;

  const bumpMap = new CanvasTexture(bc);
  bumpMap.wrapS = RepeatWrapping;
  bumpMap.wrapT = RepeatWrapping;

  return { map, bumpMap };
};

const makeSolarTextures = () => {
  const c = document.createElement("canvas");
  c.width = 512;
  c.height = 256;
  const ctx = c.getContext("2d")!;

  ctx.fillStyle = "#0e2246";
  ctx.fillRect(0, 0, 512, 256);

  // Monocrystalline photovoltaic cell grid with silver fingers
  const cols = 8;
  const rows = 4;
  const cw = 512 / cols;
  const ch = 256 / rows;
  for (let r = 0; r < rows; r++) {
    for (let k = 0; k < cols; k++) {
      const x = k * cw;
      const y = r * ch;
      const g = ctx.createLinearGradient(x, y, x + cw, y + ch);
      g.addColorStop(0, "#14356e");
      g.addColorStop(0.5, "#0d2552");
      g.addColorStop(1, "#184284");
      ctx.fillStyle = g;
      ctx.fillRect(x + 3, y + 3, cw - 6, ch - 6);

      ctx.strokeStyle = "rgba(198, 224, 255, 0.38)";
      ctx.lineWidth = 1;
      for (let fy = y + 10; fy < y + ch - 6; fy += 9) {
        ctx.beginPath();
        ctx.moveTo(x + 5, fy);
        ctx.lineTo(x + cw - 5, fy);
        ctx.stroke();
      }
      ctx.strokeStyle = "rgba(225, 240, 255, 0.72)";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(x + cw * 0.5, y + 3);
      ctx.lineTo(x + cw * 0.5, y + ch - 3);
      ctx.stroke();
    }
  }
  const solarMap = new CanvasTexture(c);
  solarMap.colorSpace = SRGBColorSpace;

  // Martian red dust layer canvas texture
  const dc = document.createElement("canvas");
  dc.width = 512;
  dc.height = 256;
  const dctx = dc.getContext("2d")!;
  const rand = mulberry32(9201);
  dctx.clearRect(0, 0, 512, 256);
  for (let i = 0; i < 420; i++) {
    const x = rand() * 512;
    const y = rand() * 256;
    const rad = 6 + rand() * 28;
    const dg = dctx.createRadialGradient(x, y, 1, x, y, rad);
    dg.addColorStop(0, "rgba(182, 92, 54, 0.72)");
    dg.addColorStop(1, "rgba(182, 92, 54, 0)");
    dctx.fillStyle = dg;
    dctx.beginPath();
    dctx.arc(x, y, rad, 0, Math.PI * 2);
    dctx.fill();
  }
  const dustMap = new CanvasTexture(dc);
  dustMap.colorSpace = SRGBColorSpace;

  return { solarMap, dustMap };
};

const makeCarbonWeaveTexture = () => {
  const c = document.createElement("canvas");
  c.width = 256;
  c.height = 256;
  const ctx = c.getContext("2d")!;
  ctx.fillStyle = "#191c22";
  ctx.fillRect(0, 0, 256, 256);
  for (let y = 0; y < 256; y += 8) {
    for (let x = 0; x < 256; x += 8) {
      const even = ((x + y) / 8) % 2 === 0;
      ctx.fillStyle = even ? "#2a303a" : "#12151a";
      ctx.fillRect(x, y, 7, 7);
    }
  }
  const map = new CanvasTexture(c);
  map.colorSpace = SRGBColorSpace;
  map.wrapS = RepeatWrapping;
  map.wrapT = RepeatWrapping;
  map.repeat.set(8, 2);
  return map;
};

const makeSnapdragonPcbTexture = () => {
  const c = document.createElement("canvas");
  c.width = 512;
  c.height = 512;
  const ctx = c.getContext("2d")!;
  const rand = mulberry32(801);

  ctx.fillStyle = "#0b5436";
  ctx.fillRect(0, 0, 512, 512);

  // Gold copper PCB circuit traces
  ctx.strokeStyle = "#d9b44a";
  ctx.lineWidth = 3;
  for (let i = 0; i < 72; i++) {
    const a = (i / 72) * Math.PI * 2;
    const x1 = 256 + Math.cos(a) * 85;
    const y1 = 256 + Math.sin(a) * 85;
    const x2 = 256 + Math.cos(a) * (170 + rand() * 70);
    const y2 = 256 + Math.sin(a) * (170 + rand() * 70);
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);
    ctx.stroke();
  }
  // Surface mount pads
  ctx.fillStyle = "#f2cf68";
  for (let i = 0; i < 28; i++) {
    ctx.fillRect(28 + rand() * 440, 28 + rand() * 440, 10, 6);
  }
  // Central dark epoxy Snapdragon SoC outline
  ctx.fillStyle = "#181d26";
  ctx.fillRect(184, 184, 144, 144);
  ctx.strokeStyle = "#34ecff";
  ctx.lineWidth = 3;
  ctx.strokeRect(188, 188, 136, 136);

  const map = new CanvasTexture(c);
  map.colorSpace = SRGBColorSpace;
  return map;
};

const makeBlurDiscMaterial = () =>
  new ShaderMaterial({
    transparent: true,
    depthWrite: false,
    side: DoubleSide,
    blending: AdditiveBlending,
    uniforms: {
      uOpacity: { value: 0 },
      uSpin: { value: 0 },
      uMachGlow: { value: 0 },
    },
    vertexShader: /* glsl */ `
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,
    fragmentShader: /* glsl */ `
      uniform float uOpacity;
      uniform float uSpin;
      uniform float uMachGlow;
      varying vec2 vUv;
      void main() {
        vec2 p = vUv * 2.0 - 1.0;
        float r = length(p);
        if (r > 1.0 || r < 0.08) discard;
        float ang = atan(p.y, p.x);
        float streak = 0.55 + 0.45 * sin(ang * 2.0 + uSpin);
        float ring = smoothstep(0.12, 0.35, r) * (1.0 - smoothstep(0.92, 1.0, r));
        float rim = smoothstep(0.84, 0.96, r) * (1.0 - smoothstep(0.97, 1.0, r));
        vec3 baseCol = mix(vec3(0.72, 0.78, 0.88), vec3(0.22, 0.92, 1.0), uMachGlow * rim);
        float alpha = (ring * 0.24 * streak + rim * (0.28 + 0.45 * uMachGlow)) * uOpacity;
        gl_FragColor = vec4(baseCol, alpha);
      }
    `,
  });

export interface IngenuityHandle {
  root: Group;
  upperRotor: Group;
  lowerRotor: Group;
  snapTips: Group[];
  fallenBladeTip: Mesh;
  odoConeMat: MeshBasicMaterial;
  odoRingMat: MeshBasicMaterial;
  odometryGroup: Group;
  setRpm: (rpmNorm: number, fr: number) => void;
  setCutaway: (amount: number) => void;
  setHeater: (amount: number) => void;
  setDust: (amount: number) => void;
  setScan: (opacity: number, lockLost: boolean, fr: number) => void;
  setBrokenBlades: (
    snapProgress: number,
    groundAt?: (x: number, z: number) => number,
  ) => void;
}

export const buildIngenuityHelicopter = (envMap: Texture): IngenuityHandle => {
  const root = new Group();
  const kapton = makeKaptonTextures();
  const solar = makeSolarTextures();
  const carbonMap = makeCarbonWeaveTexture();
  const pcbMap = makeSnapdragonPcbTexture();

  // ---- Shared Realistic PBR Materials ----
  const kaptonMat = new MeshPhysicalMaterial({
    color: new Color("#e8b038"),
    map: kapton.map,
    bumpMap: kapton.bumpMap,
    bumpScale: 0.012,
    metalness: 0.86,
    roughness: 0.32,
    clearcoat: 0.35,
    transparent: true,
    opacity: 1,
    envMap,
    envMapIntensity: 1.55,
  });

  const carbonMat = new MeshStandardMaterial({
    color: new Color("#2c323c"),
    map: carbonMap,
    metalness: 0.35,
    roughness: 0.48,
    envMap,
    envMapIntensity: 0.9,
  });

  const titaniumMat = new MeshStandardMaterial({
    color: new Color("#b8c2d0"),
    metalness: 0.88,
    roughness: 0.24,
    envMap,
    envMapIntensity: 1.4,
  });

  // ---- 1. Gold Kapton Thermal Fuselage + Cutaway Shell ----
  const fuselageGroup = new Group();
  fuselageGroup.position.set(0, 0.23, 0);
  const bodyShell = new Mesh(
    new RoundedBoxGeometry(0.185, 0.165, 0.205, 3, 0.014),
    kaptonMat,
  );
  bodyShell.castShadow = true;
  bodyShell.receiveShadow = true;
  fuselageGroup.add(bodyShell);

  // Dark structural corner rails + bottom optical sensor bevel
  const framePlate = new Mesh(
    new RoundedBoxGeometry(0.192, 0.022, 0.212, 2, 0.005),
    carbonMat,
  );
  framePlate.position.y = 0.084;
  framePlate.castShadow = true;
  fuselageGroup.add(framePlate);

  // Belly optical camera barrel + sapphire lens (points -Y!)
  const camBarrel = new Mesh(
    new CylinderGeometry(0.02, 0.024, 0.032, 14),
    carbonMat,
  );
  camBarrel.position.set(0.03, -0.088, 0.035);
  const camLens = new Mesh(
    new SphereGeometry(0.016, 12, 10),
    new MeshStandardMaterial({
      color: new Color("#34ecff"),
      emissive: new Color("#1cc8ff"),
      emissiveIntensity: 0.65,
      metalness: 0.5,
      roughness: 0.1,
    }),
  );
  camLens.position.set(0.03, -0.1, 0.035);
  fuselageGroup.add(camBarrel, camLens);

  // ---- 2. Internal Avionics Bay (Revealed in X-ray Cutaway!) ----
  const pcbMesh = new Mesh(
    new RoundedBoxGeometry(0.142, 0.014, 0.148, 1, 0.003),
    new MeshStandardMaterial({
      map: pcbMap,
      roughness: 0.32,
      metalness: 0.45,
      emissive: new Color("#12b878"),
      emissiveIntensity: 0.35,
      envMap,
    }),
  );
  pcbMesh.position.set(0, 0.025, 0);
  fuselageGroup.add(pcbMesh);

  // Snapdragon SoC hero chip centered on PCB
  const chipMesh = new Mesh(
    new RoundedBoxGeometry(0.048, 0.012, 0.048, 1, 0.002),
    new MeshStandardMaterial({
      color: new Color("#1b2230"),
      emissive: new Color("#34ecff"),
      emissiveIntensity: 0.65,
      metalness: 0.65,
      roughness: 0.2,
    }),
  );
  chipMesh.position.set(0, 0.036, 0);
  fuselageGroup.add(chipMesh);

  // Warm Thermal Heater Core + 6-Cell Li-ion Battery Bank
  const heaterMat = new MeshStandardMaterial({
    color: new Color("#d86820"),
    emissive: new Color("#ff7e1a"),
    emissiveIntensity: 0.15,
    roughness: 0.3,
  });
  const heaterCore = new Mesh(
    new RoundedBoxGeometry(0.068, 0.044, 0.044, 2, 0.008),
    heaterMat,
  );
  heaterCore.position.set(-0.035, -0.025, -0.025);
  fuselageGroup.add(heaterCore);

  for (let b = 0; b < 3; b++) {
    const cell = new Mesh(
      new CylinderGeometry(0.013, 0.013, 0.075, 10).rotateZ(Math.PI / 2),
      titaniumMat,
    );
    cell.position.set(0.035, -0.028, -0.035 + b * 0.032);
    fuselageGroup.add(cell);
  }
  root.add(fuselageGroup);

  // ---- 3. Four Splayed Carbon Landing Legs + Martian Footpads ----
  const legDirs: [number, number][] = [
    [-1, -1],
    [1, -1],
    [-1, 1],
    [1, 1],
  ];
  for (const [sx, sz] of legDirs) {
    const top = new Vector3(sx * 0.09, 0.215, sz * 0.092);
    const bot = new Vector3(sx * 0.255, 0.012, sz * 0.265);
    const dir = bot.clone().sub(top);
    const len = dir.length();
    const mid = top.clone().add(bot).multiplyScalar(0.5);
    const leg = new Mesh(new CylinderGeometry(0.007, 0.0055, len, 8), carbonMat);
    leg.position.copy(mid);
    leg.quaternion.setFromUnitVectors(new Vector3(0, 1, 0), dir.normalize());
    leg.castShadow = true;
    root.add(leg);

    const pad = new Mesh(new CylinderGeometry(0.024, 0.03, 0.012, 12), titaniumMat);
    pad.position.set(bot.x, 0.006, bot.z);
    pad.castShadow = true;
    pad.receiveShadow = true;
    root.add(pad);
  }

  // ---- 4. Titanium Mast, Shroud Cuff & Swashplate Control Ring ----
  const mast = new Mesh(new CylinderGeometry(0.016, 0.018, 0.39, 14), titaniumMat);
  mast.position.set(0, 0.505, 0);
  mast.castShadow = true;
  root.add(mast);

  const cuff = new Mesh(new CylinderGeometry(0.032, 0.038, 0.085, 14), carbonMat);
  cuff.position.set(0, 0.355, 0);
  cuff.castShadow = true;
  root.add(cuff);

  const swashplate = new Mesh(new TorusGeometry(0.044, 0.007, 8, 24).rotateX(Math.PI / 2), titaniumMat);
  swashplate.position.set(0, 0.415, 0);
  root.add(swashplate);

  // ---- 5. Coaxial Counter-Rotating Hubs + 4 Carbon Blades with Snap-Tips ----
  const snapTips: Group[] = [];
  const buildBladePair = (hubY: number, phaseOffset: number) => {
    const rotor = new Group();
    rotor.position.set(0, hubY, 0);

    const hub = new Mesh(new CylinderGeometry(0.036, 0.036, 0.032, 16), titaniumMat);
    hub.castShadow = true;
    rotor.add(hub);

    // Pitch linkage rods down to swashplate
    for (let k = 0; k < 2; k++) {
      const a = phaseOffset + k * Math.PI + 0.5;
      const rod = new Mesh(new CylinderGeometry(0.0035, 0.0035, 0.055, 6), titaniumMat);
      rod.position.set(Math.cos(a) * 0.038, -0.025, Math.sin(a) * 0.038);
      rotor.add(rod);
    }

    for (let s = 0; s < 2; s++) {
      const sideArm = new Group();
      sideArm.rotation.y = phaseOffset + s * Math.PI;

      // Inner 63% blade root (stays intact on hub)
      const inner = new Mesh(
        new RoundedBoxGeometry(0.35, 0.008, 0.088, 2, 0.003),
        carbonMat,
      );
      inner.position.set(0.205, 0, 0);
      inner.rotation.x = s === 0 ? 0.14 : -0.14;
      inner.castShadow = true;

      // Outer 37% blade tip (snaps backward & bends on Flight 72!)
      const tipPivot = new Group();
      tipPivot.position.set(0.38, 0, 0);
      const tipMesh = new Mesh(
        new RoundedBoxGeometry(0.225, 0.0065, 0.068, 2, 0.0025),
        carbonMat,
      );
      tipMesh.position.set(0.11, 0, 0);
      tipMesh.rotation.x = s === 0 ? 0.1 : -0.1;
      tipMesh.castShadow = true;
      tipPivot.add(tipMesh);

      snapTips.push(tipPivot);
      sideArm.add(inner, tipPivot);
      rotor.add(sideArm);
    }

    return rotor;
  };

  const upperRotor = buildBladePair(0.585, 0);
  const lowerRotor = buildBladePair(0.465, Math.PI * 0.5);
  root.add(upperRotor, lowerRotor);

  // Detached broken blade tip fragment mounted cleanly at world level by Short.tsx so it lies flush on sand!
  const fallenBladeTip = new Mesh(
    new RoundedBoxGeometry(0.22, 0.007, 0.066, 2, 0.0025),
    carbonMat,
  );
  fallenBladeTip.visible = false;
  fallenBladeTip.castShadow = true;

  // GLSL Radial Motion-Blur Coaxial Rotor Discs (R = 0.605 -> 1.21m diameter)
  const upperBlurMat = makeBlurDiscMaterial();
  const lowerBlurMat = makeBlurDiscMaterial();
  const blurGeo = new PlaneGeometry(1.22, 1.22).rotateX(-Math.PI / 2);
  const upperBlur = new Mesh(blurGeo, upperBlurMat);
  upperBlur.position.set(0, 0.588, 0);
  const lowerBlur = new Mesh(blurGeo, lowerBlurMat);
  lowerBlur.position.set(0, 0.468, 0);
  root.add(upperBlur, lowerBlur);

  // ---- 6. Top Solar Panel + Dust Layer + 1903 Wright Flyer Swatch Underneath ----
  const solarGroup = new Group();
  solarGroup.position.set(0, 0.702, 0);
  const solarFrame = new Mesh(
    new RoundedBoxGeometry(0.44, 0.014, 0.19, 2, 0.004),
    titaniumMat,
  );
  solarFrame.castShadow = true;

  const solarTop = new Mesh(
    new PlaneGeometry(0.422, 0.172).rotateX(-Math.PI / 2),
    new MeshPhysicalMaterial({
      map: solar.solarMap,
      roughness: 0.16,
      metalness: 0.3,
      clearcoat: 0.85,
      envMap,
      envMapIntensity: 1.5,
    }),
  );
  solarTop.position.y = 0.008;

  const dustLayerMat = new MeshStandardMaterial({
    map: solar.dustMap,
    transparent: true,
    opacity: 0.08,
    roughness: 0.96,
    depthWrite: false,
  });
  const solarDust = new Mesh(
    new PlaneGeometry(0.422, 0.172).rotateX(-Math.PI / 2),
    dustLayerMat,
  );
  solarDust.position.y = 0.0095;

  // 1903 Wright Brothers Flyer 1 unbleached muslin swatch secured cleanly beneath the solar panel!
  const wrightPatch = new Mesh(
    new RoundedBoxGeometry(0.042, 0.004, 0.036, 1, 0.001),
    new MeshStandardMaterial({
      color: new Color("#e7d8b4"),
      roughness: 0.88,
      metalness: 0.02,
    }),
  );
  wrightPatch.position.set(0.07, -0.0085, 0);
  const tapeStrip = new Mesh(
    new RoundedBoxGeometry(0.054, 0.0045, 0.012, 1, 0.001),
    new MeshStandardMaterial({
      color: new Color("#d98b1e"),
      roughness: 0.35,
      metalness: 0.3,
    }),
  );
  tapeStrip.position.set(0.07, -0.0082, 0);

  solarGroup.add(solarFrame, solarTop, solarDust, wrightPatch, tapeStrip);
  root.add(solarGroup);

  // ---- 7. Downward Optical-Mouse Navigation Scan Frustum ----
  const odometryGroup = new Group();
  odometryGroup.position.set(0.03, 0.13, 0.035);
  const odoConeMat = new MeshBasicMaterial({
    color: new Color("#36ff98"),
    transparent: true,
    opacity: 0,
    side: DoubleSide,
    blending: AdditiveBlending,
    depthWrite: false,
  });
  const odoConeGeo = new ConeGeometry(0.95, 1.0, 4, 1, true);
  odoConeGeo.translate(0, -0.5, 0);
  odoConeGeo.rotateY(Math.PI * 0.25);
  const odoCone = new Mesh(odoConeGeo, odoConeMat);

  const odoRingMat = new MeshBasicMaterial({
    color: new Color("#36ff98"),
    transparent: true,
    opacity: 0,
    side: DoubleSide,
    blending: AdditiveBlending,
    depthWrite: false,
  });
  const odoRing = new Mesh(
    new TorusGeometry(0.92, 0.024, 6, 36).rotateX(Math.PI / 2),
    odoRingMat,
  );
  odoRing.position.y = -0.99;

  odometryGroup.add(odoCone, odoRing);
  odometryGroup.visible = false;
  root.add(odometryGroup);

  // ---- Control Helpers ----
  let spinAccum = 0;
  let lastFr = -1;

  const setRpm = (rpmNorm: number, fr: number) => {
    const k = clamp01(rpmNorm);
    if (lastFr < 0) lastFr = fr;
    const dt = fr - lastFr;
    lastFr = fr;
    // Counter-rotating dual blades spin briskly without aliasing, transitioning into blur disc
    const rate = mix(0.0, 1.45, k);
    spinAccum = dt > 0 && Math.abs(dt) < 5 ? spinAccum + dt * rate : fr * rate;
    upperRotor.rotation.y = spinAccum;
    lowerRotor.rotation.y = -spinAccum * 1.03;

    const blurAlpha = clamp01((k - 0.25) / 0.55);
    upperBlurMat.uniforms.uOpacity.value = blurAlpha;
    lowerBlurMat.uniforms.uOpacity.value = blurAlpha;
    upperBlurMat.uniforms.uSpin.value = fr * 1.65;
    lowerBlurMat.uniforms.uSpin.value = -fr * 1.65;
    const mach = clamp01((k - 0.65) / 0.35);
    upperBlurMat.uniforms.uMachGlow.value = mach;
    lowerBlurMat.uniforms.uMachGlow.value = mach;
  };

  const setCutaway = (amount: number) => {
    const k = clamp01(amount);
    kaptonMat.opacity = mix(1.0, 0.2, k);
    kaptonMat.depthWrite = k < 0.15;
    chipMesh.material.emissiveIntensity = mix(0.35, 1.65, k);
  };

  const setHeater = (amount: number) => {
    heaterMat.emissiveIntensity = 0.15 + clamp01(amount) * 2.1;
  };

  const setDust = (amount: number) => {
    dustLayerMat.opacity = mix(0.08, 0.72, clamp01(amount));
  };

  const setScan = (opacity: number, lockLost: boolean, fr: number) => {
    const op = clamp01(opacity);
    odometryGroup.visible = op > 0.02;
    if (!odometryGroup.visible) return;
    const blink = lockLost ? 0.65 + 0.35 * Math.sin(fr * 0.55) : 1.0;
    const colHex = lockLost ? "#ff4d63" : "#36ff98";
    odoConeMat.color.set(colHex);
    odoRingMat.color.set(colHex);
    odoConeMat.opacity = op * 0.28 * blink;
    odoRingMat.opacity = op * 0.9 * blink;
    odometryGroup.scale.set(1, 1.45, 1);
  };

  const setBrokenBlades = (
    snapProgress: number,
    groundAt?: (x: number, z: number) => number,
  ) => {
    const k = clamp01(snapProgress);
    for (let i = 0; i < snapTips.length; i++) {
      const tp = snapTips[i];
      if (i === 0 && k > 0.15) {
        // One tip detaches completely onto the sand nearby!
        tp.visible = false;
      } else {
        tp.visible = true;
        tp.rotation.z = -k * (0.68 + i * 0.14);
        tp.rotation.y = k * (i % 2 === 0 ? 0.35 : -0.35);
      }
    }
    fallenBladeTip.visible = k > 0.2;
    if (fallenBladeTip.visible) {
      const f = clamp01((k - 0.15) / 0.85);
      const wx = mix(root.position.x + 0.42, root.position.x + 0.85, f);
      const wz = mix(root.position.z + 0.05, root.position.z + 0.55, f);
      const gFloor = groundAt ? groundAt(wx, wz) + 0.015 : root.position.y;
      const wy = mix(root.position.y + 0.45, gFloor, easeOutLocal(f));
      fallenBladeTip.position.set(wx, wy, wz);
      fallenBladeTip.rotation.set(0.06 * f, 0.72 * f, 0.14 * (1 - f));
    }
  };

  const easeOutLocal = (t: number) => 1 - Math.pow(1 - clamp01(t), 3);

  return {
    root,
    upperRotor,
    lowerRotor,
    snapTips,
    fallenBladeTip,
    odoConeMat,
    odoRingMat,
    odometryGroup,
    setRpm,
    setCutaway,
    setHeater,
    setDust,
    setScan,
    setBrokenBlades,
  };
};
