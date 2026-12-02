// Deterministic procedural high-res Earth textures (equirectangular continents, oceans, clouds,
// geological cutaway interior) + native single-pass GLSL Rayleigh atmosphere Fresnel shader.
import {
  AdditiveBlending,
  BackSide,
  CanvasTexture,
  Color,
  SRGBColorSpace,
  ShaderMaterial,
  Vector3,
} from "three";
import { mulberry32 } from "../SandToThink/pbr";

// Convert geographic (lat deg, lon deg) to unit sphere point matching Three.js SphereGeometry UV mapping
export const latLonToVec3 = (latDeg: number, lonDeg: number, radius = 1): Vector3 => {
  const u = (lonDeg + 180) / 360;
  const v = (90 - latDeg) / 180;
  const phi = u * Math.PI * 2;
  const theta = v * Math.PI;
  return new Vector3(
    -radius * Math.cos(phi) * Math.sin(theta),
    radius * Math.cos(theta),
    radius * Math.sin(phi) * Math.sin(theta),
  );
};

// Equirectangular Earth color + roughness + cloud maps (recognizable real continents!)
export const makeEarthTextures = () => {
  const W = 2048;
  const H = 1024;
  const rand = mulberry32(4201);

  const dc = document.createElement("canvas");
  dc.width = W;
  dc.height = H;
  const ctx = dc.getContext("2d")!;

  const rc = document.createElement("canvas");
  rc.width = W;
  rc.height = H;
  const rctx = rc.getContext("2d")!;

  // 1. Rich ocean bathymetry gradient
  const oceanG = ctx.createLinearGradient(0, 0, 0, H);
  oceanG.addColorStop(0, "#10325c");
  oceanG.addColorStop(0.18, "#0a2a54");
  oceanG.addColorStop(0.5, "#072044");
  oceanG.addColorStop(0.82, "#0a2a54");
  oceanG.addColorStop(1, "#10325c");
  ctx.fillStyle = oceanG;
  ctx.fillRect(0, 0, W, H);

  // Smooth specular oceans (low roughness = 0.28 -> dark grey in roughness map)
  rctx.fillStyle = "#484848";
  rctx.fillRect(0, 0, W, H);

  // Subtle deep-ocean currents & continental shelf variation
  for (let i = 0; i < 160; i++) {
    const x = rand() * W;
    const y = rand() * H;
    const rad = 18 + rand() * 75;
    const g = ctx.createRadialGradient(x, y, 2, x, y, rad);
    g.addColorStop(0, "rgba(22, 92, 152, 0.16)");
    g.addColorStop(1, "rgba(7, 32, 68, 0)");
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(x, y, rad, 0, Math.PI * 2);
    ctx.fill();
  }

  // Helper: map (lon, lat) -> canvas (x, y)
  const pt = (lon: number, lat: number): [number, number] => [
    ((lon + 180) / 360) * W,
    ((90 - lat) / 180) * H,
  ];

  const drawContinent = (
    poly: [number, number][],
    fill: string,
    desert?: { lon: number; lat: number; rx: number; ry: number; col: string },
  ) => {
    // Shallow coastal shelf turquoise halo first
    ctx.save();
    ctx.beginPath();
    poly.forEach(([lo, la], idx) => {
      const [x, y] = pt(lo, la);
      if (idx === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    });
    ctx.closePath();
    ctx.lineJoin = "round";
    ctx.strokeStyle = "rgba(26, 132, 178, 0.42)";
    ctx.lineWidth = 10;
    ctx.stroke();

    // Land interior
    ctx.fillStyle = fill;
    ctx.fill();
    ctx.clip();

    // Subtle vegetation & mountain texture speckles inside continent
    for (let i = 0; i < 140; i++) {
      const bx = rand() * W;
      const by = rand() * H;
      const r = 4 + rand() * 20;
      ctx.fillStyle = rand() > 0.45 ? "rgba(38, 118, 66, 0.25)" : "rgba(148, 134, 92, 0.2)";
      ctx.beginPath();
      ctx.arc(bx, by, r, 0, Math.PI * 2);
      ctx.fill();
    }

    if (desert) {
      const [dx, dy] = pt(desert.lon, desert.lat);
      const dg = ctx.createRadialGradient(dx, dy, 4, dx, dy, desert.rx);
      dg.addColorStop(0, desert.col);
      dg.addColorStop(1, "rgba(176, 146, 94, 0)");
      ctx.fillStyle = dg;
      ctx.beginPath();
      ctx.ellipse(dx, dy, desert.rx, desert.ry, 0, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();

    // Matte land in roughness map (high roughness = 0.85)
    rctx.beginPath();
    poly.forEach(([lo, la], idx) => {
      const [x, y] = pt(lo, la);
      if (idx === 0) rctx.moveTo(x, y);
      else rctx.lineTo(x, y);
    });
    rctx.closePath();
    rctx.fillStyle = "#d8d8d8";
    rctx.fill();
  };

  // North America (Texas right at lon=-98, lat=+30, New York at lon=-74, lat=+41!)
  const naPoly: [number, number][] = [
    [-166, 66], [-140, 70], [-115, 69], [-92, 63], [-78, 60], [-62, 52],
    [-55, 47], [-66, 44], [-74, 40], [-81, 30], [-82, 25], [-89, 30],
    [-97, 26], [-97, 19], [-88, 16], [-83, 10], [-79, 9], [-86, 12],
    [-93, 15], [-105, 20], [-112, 28], [-117, 32], [-124, 41], [-125, 49],
    [-138, 59], [-154, 58],
  ];
  drawContinent(
    naPoly,
    "#2f6f46",
    { lon: -108, lat: 34, rx: 52, ry: 28, col: "rgba(182, 148, 92, 0.72)" },
  );

  // Subtle glowing US coastline accent + golden Texas highlight painted 1-to-1 on the 3D globe!
  const usCoastPoly: [number, number][] = [
    [-124.7, 48.4], [-124.4, 46.2], [-124.5, 42.8], [-124.2, 40.4], [-122.5, 37.8],
    [-120.6, 34.5], [-117.1, 32.5], [-111.1, 31.3], [-106.5, 31.8], [-103.3, 29.0],
    [-97.5, 25.9], [-93.8, 29.7], [-89.4, 29.1], [-83.2, 29.2], [-80.2, 25.3],
    [-81.4, 30.7], [-75.5, 35.2], [-74.0, 40.5], [-67.0, 44.8], [-74.8, 45.0],
    [-83.5, 45.8], [-90.5, 46.8], [-95.1, 49.0], [-122.8, 49.0],
  ];
  ctx.save();
  ctx.beginPath();
  usCoastPoly.forEach(([lo, la], idx) => {
    const [x, y] = pt(lo, la);
    if (idx === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  });
  ctx.closePath();
  ctx.strokeStyle = "rgba(110, 210, 255, 0.72)";
  ctx.lineWidth = 3.2;
  ctx.stroke();
  ctx.restore();

  const txGlobePoly: [number, number][] = [
    [-103.0, 36.5], [-100.0, 36.5], [-100.0, 34.5], [-96.5, 33.9], [-94.4, 33.6],
    [-93.8, 29.7], [-95.2, 29.0], [-97.1, 27.8], [-97.5, 25.9], [-99.5, 27.5],
    [-101.4, 29.8], [-103.3, 29.0], [-106.5, 31.8], [-103.0, 32.0],
  ];
  ctx.save();
  ctx.beginPath();
  txGlobePoly.forEach(([lo, la], idx) => {
    const [x, y] = pt(lo, la);
    if (idx === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  });
  ctx.closePath();
  ctx.fillStyle = "rgba(255, 206, 72, 0.96)";
  ctx.fill();
  ctx.strokeStyle = "#fff8dc";
  ctx.lineWidth = 4.0;
  ctx.stroke();
  ctx.restore();

  // Greenland
  drawContinent(
    [[-52, 61], [-42, 60], [-22, 70], [-20, 81], [-48, 82], [-64, 76]],
    "#c8daec",
  );

  // South America
  drawContinent(
    [
      [-79, 9], [-68, 11], [-50, 1], [-35, -6], [-39, -18], [-48, -26],
      [-58, -38], [-67, -54], [-74, -52], [-72, -35], [-71, -18], [-81, -5],
    ],
    "#2c7244",
    { lon: -66, lat: -28, rx: 24, ry: 44, col: "rgba(156, 134, 88, 0.45)" },
  );

  // Europe + UK (London at lon=0, lat=+51!)
  drawContinent(
    [
      [-9, 37], [3, 43], [-4, 48], [2, 51], [9, 54], [12, 58], [6, 61],
      [18, 69], [32, 70], [44, 66], [42, 50], [28, 42], [18, 40], [10, 44], [0, 39],
    ],
    "#3a774b",
  );
  drawContinent([[-6, 50], [2, 51], [0, 58], [-6, 56]], "#3c7c4e");

  // Africa
  drawContinent(
    [
      [-17, 15], [-6, 36], [10, 37], [32, 31], [43, 12], [51, 11],
      [41, -3], [35, -24], [20, -35], [14, -22], [9, 4], [-8, 5],
    ],
    "#477846",
    { lon: 14, lat: 22, rx: 95, ry: 42, col: "rgba(202, 168, 108, 0.85)" },
  );

  // Asia + India + Japan (Tokyo at lon=+140, lat=+36!)
  drawContinent(
    [
      [36, 42], [44, 67], [78, 73], [116, 73], [150, 70], [172, 65],
      [160, 56], [141, 52], [132, 42], [122, 36], [121, 24], [108, 14],
      [100, 5], [96, 16], [86, 21], [77, 8], [68, 23], [58, 25],
      [50, 29], [43, 13], [35, 32],
    ],
    "#3a734a",
    { lon: 88, lat: 40, rx: 110, ry: 42, col: "rgba(186, 158, 106, 0.72)" },
  );
  drawContinent([[131, 32], [141, 36], [145, 44], [138, 42]], "#3f8252");

  // Australia (east of the Southern Indian Ocean antipode at lon=+82, lat=-30!)
  drawContinent(
    [
      [114, -22], [129, -14], [142, -11], [153, -27], [147, -38],
      [136, -35], [115, -34],
    ],
    "#a87442",
    { lon: 132, lat: -25, rx: 44, ry: 26, col: "rgba(196, 128, 68, 0.85)" },
  );

  // Subtle feathered polar ice caps (avoid hard flat grey circle on tilted globe)
  const northG = ctx.createLinearGradient(0, 0, 0, 26);
  northG.addColorStop(0, "rgba(210, 232, 250, 0.58)");
  northG.addColorStop(1, "rgba(210, 232, 250, 0)");
  ctx.fillStyle = northG;
  ctx.fillRect(0, 0, W, 26);

  const southG = ctx.createLinearGradient(0, H - 30, 0, H);
  southG.addColorStop(0, "rgba(210, 232, 250, 0)");
  southG.addColorStop(1, "rgba(210, 232, 250, 0.52)");
  ctx.fillStyle = southG;
  ctx.fillRect(0, H - 30, W, 30);

  const map = new CanvasTexture(dc);
  map.colorSpace = SRGBColorSpace;
  const roughMap = new CanvasTexture(rc);

  // Crisp wispy atmospheric cloud bands
  const cc = document.createElement("canvas");
  cc.width = 512;
  cc.height = 256;
  const cctx = cc.getContext("2d")!;
  cctx.clearRect(0, 0, 512, 256);
  for (let i = 0; i < 95; i++) {
    const x = rand() * 512;
    const y = 26 + rand() * 204;
    const rx = 18 + rand() * 44;
    const ry = 2.5 + rand() * 6.5;
    const cg = cctx.createRadialGradient(x, y, 1, x, y, rx);
    cg.addColorStop(0, "rgba(235, 246, 255, 0.24)");
    cg.addColorStop(1, "rgba(235, 246, 255, 0)");
    cctx.fillStyle = cg;
    cctx.beginPath();
    cctx.ellipse(x, y, rx, ry, (rand() - 0.5) * 0.25, 0, Math.PI * 2);
    cctx.fill();
  }
  const cloudMap = new CanvasTexture(cc);
  cloudMap.colorSpace = SRGBColorSpace;

  return { map, roughMap, cloudMap };
};

// High-contrast geological cutaway disc texture (Crust -> Mantle -> Outer Core -> Iron Inner Core)
export const makeEarthInteriorTexture = () => {
  const S = 512;
  const c = document.createElement("canvas");
  c.width = S;
  c.height = S;
  const ctx = c.getContext("2d")!;
  const cx = S / 2;
  const cy = S / 2;
  const R = S / 2;
  const rand = mulberry32(4209);

  // Radial geological layers (exact Earth layer proportions!)
  const g = ctx.createRadialGradient(cx, cy, 2, cx, cy, R);
  g.addColorStop(0.0, "#fff4cf");   // Solid inner iron core (incandescent pale gold)
  g.addColorStop(0.19, "#ffd26b");  // Inner core edge
  g.addColorStop(0.22, "#ff9324");  // Molten liquid outer core
  g.addColorStop(0.52, "#e84c12");  // Outer core boundary
  g.addColorStop(0.55, "#8f1f0c");  // Deep lower mantle
  g.addColorStop(0.84, "#52130b");  // Upper mantle
  g.addColorStop(0.95, "#2b1615");  // Lithosphere
  g.addColorStop(0.985, "#172b45"); // Thin planetary crust
  g.addColorStop(1.0, "#0d1b30");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, S, S);

  // Subtle volcanic convection striations inside mantle & outer core
  for (let i = 0; i < 180; i++) {
    const a = rand() * Math.PI * 2;
    const rad = R * (0.24 + rand() * 0.68);
    const len = 0.2 + rand() * 0.5;
    ctx.strokeStyle =
      rad < R * 0.53
        ? `rgba(255, 224, 130, ${0.12 + rand() * 0.14})`
        : `rgba(255, 92, 28, ${0.08 + rand() * 0.12})`;
    ctx.lineWidth = 2 + rand() * 5;
    ctx.beginPath();
    ctx.arc(cx, cy, rad, a, a + len);
    ctx.stroke();
  }

  // Crisp subtle layer boundary rings for scientific clarity
  for (const frac of [0.21, 0.54, 0.96]) {
    ctx.strokeStyle = "rgba(255, 232, 185, 0.25)";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(cx, cy, R * frac, 0, Math.PI * 2);
    ctx.stroke();
  }

  const tex = new CanvasTexture(c);
  tex.colorSpace = SRGBColorSpace;
  return tex;
};

// Lightweight single-pass Rayleigh blue atmosphere limb glow shader (zero bloom cost!)
export const makeAtmosphereMaterial = (colorHex = "#38b6ff", intensity = 1.15) =>
  new ShaderMaterial({
    uniforms: {
      uColor: { value: new Color(colorHex) },
      uIntensity: { value: intensity },
    },
    vertexShader: /* glsl */ `
      varying vec3 vNormal;
      varying vec3 vViewDir;
      void main() {
        vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
        vNormal = normalize(normalMatrix * normal);
        vViewDir = normalize(-mvPos.xyz);
        gl_Position = projectionMatrix * mvPos;
      }
    `,
    fragmentShader: /* glsl */ `
      uniform vec3 uColor;
      uniform float uIntensity;
      varying vec3 vNormal;
      varying vec3 vViewDir;
      void main() {
        float rim = clamp(0.65 - dot(vNormal, vViewDir), 0.0, 1.0);
        float glow = pow(rim, 3.2) * uIntensity;
        gl_FragColor = vec4(uColor * glow, glow);
      }
    `,
    blending: AdditiveBlending,
    side: BackSide,
    transparent: true,
    depthWrite: false,
  });
