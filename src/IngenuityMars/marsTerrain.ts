// High-detail procedural Martian landscape for IngenuityMarsShort:
// - Continuous 28m x 56m Jezero Crater terrain transitioning from boulder-strewn bedrock (z < 7)
//   to smooth, featureless wind-carved sand ripples + 15-deg slope dune (z > 10) for Flight 72
// - 42 fractured basalt boulders built with kit rock() + weather() Martian iron-oxide dust shader
// - Custom GLSL Martian sky dome supporting continuous Day -> -90C Indigo Night -> Dusk transition
// - 240-particle InstancedMesh swirling Martian dust vortex under rotors
import {
  AdditiveBlending,
  BackSide,
  CanvasTexture,
  Color,
  DirectionalLight,
  Group,
  HemisphereLight,
  InstancedMesh,
  Matrix4,
  Mesh,
  MeshBasicMaterial,
  MeshStandardMaterial,
  PlaneGeometry,
  RepeatWrapping,
  ShaderMaterial,
  SphereGeometry,
  SRGBColorSpace,
  Texture,
  Vector3,
} from "three";
import { rock } from "../kit/realism/shapes";
import { patch, weather } from "../kit/realism/shade";
import { fbm2 } from "../kit/realism/noise";
import { clamp01, mulberry32 } from "../SandToThink/pbr";

export const terrainHeightAt = (x: number, z: number): number => {
  const craterRim =
    fbm2(x * 0.14 + 3.1, z * 0.14 + 1.7, 901, 3) * 0.42 +
    0.018 * (x * x * 0.12);
  // Subtle micro-undulation around rocky pad (z <= 8), flattening cleanly near z = 0 pad
  const padFlat = clamp01((Math.hypot(x, z) - 0.85) / 1.8);
  const rockyDetail = fbm2(x * 0.55, z * 0.55, 907, 2) * 0.11 * padFlat;
  // Transition past z = 8 into monotonous featureless sand ripples + Flight 72 landing dune crest
  const sandBlend = clamp01((z - 7.5) / 4.0);
  const ripples =
    Math.sin(z * 4.4 + Math.sin(x * 0.45) * 0.65) * 0.042 * sandBlend;
  const f72Dune =
    Math.exp(-Math.pow((z - 16.9) / 2.2, 2)) *
    (0.38 + 0.08 * Math.sin(x * 0.35)) *
    sandBlend;
  // Distant smooth dune crest on horizon (+Z > 22) so Flight 72 looking +Z shows pure wind dunes!
  const horizonRidge = clamp01((z - 21.0) / 14.0) * (1.8 + 0.45 * Math.sin(x * 0.28));
  return (
    craterRim * (1 - 0.55 * sandBlend) +
    rockyDetail * (1 - sandBlend) +
    ripples +
    f72Dune +
    horizonRidge
  );
};

export const makeMarsSoilTextures = (seed = 701) => {
  const rand = mulberry32(seed);
  const c = document.createElement("canvas");
  c.width = 1024;
  c.height = 1024;
  const ctx = c.getContext("2d")!;

  const bc = document.createElement("canvas");
  bc.width = 1024;
  bc.height = 1024;
  const bctx = bc.getContext("2d")!;

  const bg = ctx.createLinearGradient(0, 0, 0, 1024);
  bg.addColorStop(0, "#9b5031");
  bg.addColorStop(0.5, "#ab5b38");
  bg.addColorStop(1, "#8c4427");
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, 1024, 1024);

  bctx.fillStyle = "#808080";
  bctx.fillRect(0, 0, 1024, 1024);

  // Subtle horizontal wind-blown Martian regolith bands
  for (let y = 0; y < 1024; y += 3) {
    const wave = Math.sin(y * 0.085) * 0.5 + 0.5;
    ctx.fillStyle = `rgba(210, 132, 88, ${(0.04 + wave * 0.07).toFixed(3)})`;
    ctx.fillRect(0, y, 1024, 2);
    const bv = Math.floor(110 + wave * 42);
    bctx.fillStyle = `rgb(${bv},${bv},${bv})`;
    bctx.fillRect(0, y, 1024, 2);
  }

  // Fine mineral basalt speckle & iron-oxide grit
  for (let i = 0; i < 6500; i++) {
    const x = rand() * 1024;
    const y = rand() * 1024;
    const r = 0.8 + rand() * 3.2;
    const dark = rand() > 0.42;
    ctx.fillStyle = dark
      ? `rgba(48, 22, 14, ${(0.08 + rand() * 0.16).toFixed(2)})`
      : `rgba(228, 158, 110, ${(0.07 + rand() * 0.13).toFixed(2)})`;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();

    const bv = dark ? 75 : 175;
    bctx.fillStyle = `rgba(${bv},${bv},${bv},0.22)`;
    bctx.beginPath();
    bctx.arc(x, y, r, 0, Math.PI * 2);
    bctx.fill();
  }

  const map = new CanvasTexture(c);
  map.colorSpace = SRGBColorSpace;
  map.wrapS = RepeatWrapping;
  map.wrapT = RepeatWrapping;
  map.repeat.set(9, 16);

  const bumpMap = new CanvasTexture(bc);
  bumpMap.wrapS = RepeatWrapping;
  bumpMap.wrapT = RepeatWrapping;
  bumpMap.repeat.set(9, 16);

  return { map, bumpMap };
};

export interface MarsWorldHandle {
  group: Group;
  skyMat: ShaderMaterial;
  sunLight: DirectionalLight;
  hemiLight: HemisphereLight;
  rimLight: DirectionalLight;
  rockAnchors: Vector3[];
  updateDust: (
    origin: Vector3,
    intensity: number,
    fr: number,
    isBurst?: boolean,
  ) => void;
  setDayNight: (nightMix: number, sunElev?: number) => void;
}

export const buildMarsWorld = (envMap: Texture): MarsWorldHandle => {
  const group = new Group();
  const rand = mulberry32(4207);

  // ---- 1. Procedural Martian Sky Dome (butterscotch day <-> -90C indigo starry night) ----
  const skyMat = new ShaderMaterial({
    side: BackSide,
    depthWrite: false,
    uniforms: {
      uSunDir: { value: new Vector3(0.55, 0.32, -0.68).normalize() },
      uNightMix: { value: 0 },
    },
    vertexShader: /* glsl */ `
      varying vec3 vWorldDir;
      void main() {
        vec4 wp = modelMatrix * vec4(position, 1.0);
        vWorldDir = normalize(position);
        gl_Position = projectionMatrix * viewMatrix * wp;
      }
    `,
    fragmentShader: /* glsl */ `
      uniform vec3 uSunDir;
      uniform float uNightMix;
      varying vec3 vWorldDir;
      float hash3(vec3 p) {
        p = fract(p * 0.3183099 + 0.1);
        p *= 17.0;
        return fract(p.x * p.y * p.z * (p.x + p.y + p.z));
      }
      void main() {
        vec3 d = normalize(vWorldDir);
        float h = clamp(d.y * 0.5 + 0.5, 0.0, 1.0);
        float horizon = smoothstep(-0.08, 0.55, d.y);

        // Authentic Martian daytime dome: dusty butterscotch horizon -> pale salmon zenith + bluish solar aura
        vec3 dayHaze = vec3(0.66, 0.37, 0.23);
        vec3 dayZenith = vec3(0.32, 0.21, 0.19);
        vec3 daySky = mix(dayHaze, dayZenith, pow(horizon, 0.72));

        float sunCos = max(dot(d, normalize(uSunDir)), 0.0);
        // Mars dust scatters forward sunlight with a soft cool blue-white halo near sunset/noon
        daySky += vec3(0.42, 0.48, 0.56) * pow(sunCos, 6.0) * 0.32;
        daySky += vec3(1.15, 1.05, 0.92) * smoothstep(0.996, 0.9994, sunCos) * 0.85;

        // Freezing -90C Martian night: deep indigo zenith + subtle rust horizon band + pinpoint round stars
        vec3 nightHaze = vec3(0.09, 0.07, 0.13);
        vec3 nightZenith = vec3(0.015, 0.024, 0.065);
        vec3 nightSky = mix(nightHaze, nightZenith, pow(horizon, 0.65));
        vec3 stCell = floor(d * 175.0);
        vec3 stFrac = fract(d * 175.0) - 0.5;
        float stSeed = hash3(stCell);
        float stDot = smoothstep(0.24, 0.04, length(stFrac));
        float starMask = smoothstep(0.985, 0.999, stSeed) * stDot * smoothstep(0.06, 0.42, d.y);
        nightSky += vec3(0.78, 0.88, 1.0) * starMask * 1.15;

        vec3 col = mix(daySky, nightSky, clamp(uNightMix, 0.0, 1.0));
        gl_FragColor = vec4(col, 1.0);
      }
    `,
  });
  const skyDome = new Mesh(new SphereGeometry(150, 32, 24), skyMat);
  group.add(skyDome);

  // ---- 2. High-Res Displaced Jezero Crater Terrain + Featureless Dune Sea ----
  const soil = makeMarsSoilTextures(702);
  const tGeo = new PlaneGeometry(36, 58, 96, 144);
  tGeo.rotateX(-Math.PI / 2);
  tGeo.translate(0, 0, 10); // covers z from -19 to +39
  const pos = tGeo.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    const vx = pos.getX(i);
    const vz = pos.getZ(i);
    pos.setY(i, terrainHeightAt(vx, vz));
  }
  tGeo.computeVertexNormals();

  const tMat = new MeshStandardMaterial({
    color: new Color("#e2b38c"),
    map: soil.map,
    bumpMap: soil.bumpMap,
    bumpScale: 0.032,
    roughness: 0.9,
    metalness: 0.04,
    envMap,
    envMapIntensity: 0.45,
  });
  const terrain = new Mesh(tGeo, tMat);
  terrain.receiveShadow = true;
  group.add(terrain);

  // ---- 3. 42 Fractured Basalt Boulders (ONLY in z < 7.5 rocky region!) ----
  const boulderMat = patch(
    new MeshStandardMaterial({
      color: new Color("#ffffff"),
      roughness: 1,
      metalness: 0,
      envMap,
      envMapIntensity: 0.42,
    }),
    weather({
      base: "#4c2c22",
      vary: 0.36,
      scale: 0.7,
      rough: [0.76, 0.94],
      bump: 0.008,
      bumpScale: 0.08,
      chip: { color: "#685850", amount: 0.45, rough: 0.72 },
      dust: { color: "#b66844", amount: 0.78, rough: 0.95 },
    }),
  );

  const rockAnchors: Vector3[] = [];
  for (let i = 0; i < 42; i++) {
    const isNearTrack = i < 16;
    const rx = isNearTrack
      ? (rand() - 0.5) * 3.8 + (rand() > 0.5 ? 0.35 : -0.35)
      : (rand() > 0.5 ? 1 : -1) * (1.4 + rand() * 8.5);
    const rz = isNearTrack
      ? 0.9 + rand() * 6.0
      : -6.0 + rand() * 13.0;
    // Keep right on launchpad (radius < 0.75 at 0,0) clear of boulders
    if (Math.hypot(rx, rz) < 0.78) continue;

    const sc = isNearTrack ? 0.14 + rand() * 0.22 : 0.22 + rand() * 0.55;
    const bGeo = rock({
      seed: 1200 + i * 17,
      size: [sc * (0.9 + rand() * 0.45), sc * (0.55 + rand() * 0.35), sc * (0.85 + rand() * 0.4)],
      detail: 2,
      rough: 0.24,
      cuts: 6,
    });
    const bMesh = new Mesh(bGeo, boulderMat);
    const by = terrainHeightAt(rx, rz);
    bMesh.position.set(rx, by + sc * 0.22, rz);
    bMesh.rotation.set(rand() * 0.3, rand() * Math.PI * 2, rand() * 0.3);
    bMesh.castShadow = true;
    bMesh.receiveShadow = true;
    group.add(bMesh);

    if (isNearTrack && rockAnchors.length < 10) {
      rockAnchors.push(new Vector3(rx, by + sc * 0.48, rz));
    }
  }

  // ---- 4. Physical Martian Sunlight + Hemisphere Sky Bounce + Cool Horizon Rim ----
  const hemiLight = new HemisphereLight("#e6b08a", "#4a2010", 0.65);
  group.add(hemiLight);

  const sunLight = new DirectionalLight("#fff0de", 2.75);
  sunLight.position.set(11, 14, -9);
  sunLight.castShadow = true;
  sunLight.shadow.mapSize.set(1024, 1024);
  sunLight.shadow.camera.near = 1;
  sunLight.shadow.camera.far = 48;
  sunLight.shadow.camera.left = -12;
  sunLight.shadow.camera.right = 12;
  sunLight.shadow.camera.top = 12;
  sunLight.shadow.camera.bottom = -12;
  sunLight.shadow.bias = -0.0005;
  sunLight.shadow.normalBias = 0.025;
  group.add(sunLight);

  const rimLight = new DirectionalLight("#7ca8db", 0.92);
  rimLight.position.set(-10, 6, 12);
  group.add(rimLight);

  // ---- 5. Rotor Downwash Red Dust Plume (240 Soft Multi-Scale Instanced Wisps) ----
  const dustCount = 240;
  const dustGeo = new SphereGeometry(0.024, 7, 5);
  const dustMat = new MeshBasicMaterial({
    color: new Color("#cf7849"),
    transparent: true,
    opacity: 0.28,
    depthWrite: false,
  });
  const dustMesh = new InstancedMesh(dustGeo, dustMat, dustCount);
  dustMesh.frustumCulled = false;
  group.add(dustMesh);

  const dSeeds = Array.from({ length: dustCount }, (_, i) => {
    const r = mulberry32(8300 + i * 29);
    return {
      ang: r() * Math.PI * 2,
      spd: 0.48 + r() * 1.05,
      phase: r(),
      lift: 0.08 + r() * 0.36,
      sc: 0.35 + r() * 0.95,
    };
  });
  const m4 = new Matrix4();

  const updateDust = (
    origin: Vector3,
    intensity: number,
    fr: number,
    isBurst = false,
  ) => {
    dustMesh.visible = intensity > 0.02;
    if (!dustMesh.visible) return;
    dustMat.opacity = clamp01(intensity) * (isBurst ? 0.34 : 0.24);
    for (let i = 0; i < dustCount; i++) {
      const ds = dSeeds[i];
      const u = ((fr * 0.038 + ds.phase) % 1 + 1) % 1;
      const rad = 0.18 + u * (isBurst ? 2.4 : 1.75) * ds.spd;
      const swirl = ds.ang + u * (isBurst ? 1.4 : 3.2);
      const px = origin.x + Math.cos(swirl) * rad;
      const pz = origin.z + Math.sin(swirl) * rad;
      const groundY = terrainHeightAt(px, pz);
      const py =
        groundY +
        0.04 +
        Math.sin(u * Math.PI) * ds.lift * (isBurst ? 1.85 : 1.0) * intensity;
      const s = ds.sc * Math.sin(u * Math.PI) * intensity;
      m4.makeScale(s, s * 0.72, s);
      m4.setPosition(px, py, pz);
      dustMesh.setMatrixAt(i, m4);
    }
    dustMesh.instanceMatrix.needsUpdate = true;
  };

  const dayHemiSky = new Color("#e6b08a");
  const nightHemiSky = new Color("#294578");
  const dayHemiGnd = new Color("#4a2010");
  const nightHemiGnd = new Color("#11172a");
  const daySunCol = new Color("#fff0de");
  const nightSunCol = new Color("#6f99e8");
  const dayRimCol = new Color("#7ca8db");
  const nightRimCol = new Color("#88b8ff");

  const setDayNight = (nightMix: number, sunElev = 0.42) => {
    const nm = clamp01(nightMix);
    skyMat.uniforms.uNightMix.value = nm;
    const sunAz = 0.55;
    skyMat.uniforms.uSunDir.value.set(sunAz, sunElev, -0.68).normalize();
    hemiLight.color.copy(dayHemiSky).lerp(nightHemiSky, nm);
    hemiLight.groundColor.copy(dayHemiGnd).lerp(nightHemiGnd, nm);
    hemiLight.intensity = 0.65 * (1 - nm * 0.48);

    sunLight.color.copy(daySunCol).lerp(nightSunCol, nm);
    sunLight.intensity = 2.75 * (1 - nm * 0.68);
    rimLight.color.copy(dayRimCol).lerp(nightRimCol, nm);
    rimLight.intensity = 0.92 + nm * 0.45;
  };

  // Suppress additive unused import lint if any
  void AdditiveBlending;

  return {
    group,
    skyMat,
    sunLight,
    hemiLight,
    rimLight,
    rockAnchors,
    updateDust,
    setDayNight,
  };
};
