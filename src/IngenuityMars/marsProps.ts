// Bespoke 3D scientific props for IngenuityMarsShort:
// 1. Earth (100%) vs Mars (1%) Gas Molecule Columns + 30km / 3x Everest comparison spire
// 2. Earth <-> Mars 20-Minute Radio Signal Delay diorama spheres & pulse beam
// 3. 3D Ground-Locked Optical-Mouse Tracking Reticles for Jezero Crater boulders
import {
  AdditiveBlending,
  CanvasTexture,
  Color,
  ConeGeometry,
  CylinderGeometry,
  DoubleSide,
  Group,
  InstancedMesh,
  Matrix4,
  Mesh,
  MeshBasicMaterial,
  MeshStandardMaterial,
  RingGeometry,
  SphereGeometry,
  SRGBColorSpace,
  Texture,
  TorusGeometry,
  Vector3,
} from "three";
import { clamp01, mix, mulberry32 } from "../SandToThink/pbr";

export const buildAirComparisonColumns = (envMap: Texture) => {
  const group = new Group();
  const metalMat = new MeshStandardMaterial({
    color: new Color("#9eb2cc"),
    metalness: 0.86,
    roughness: 0.25,
    envMap,
  });

  const makeColumn = (
    x: number,
    z: number,
    ringHex: string,
    particleCount: number,
    particleHex: string,
    seed: number,
  ) => {
    const col = new Group();
    col.position.set(x, 0, z);
    const H = 1.65;
    const RAD = 0.26;

    const ringMat = new MeshBasicMaterial({
      color: new Color(ringHex),
      transparent: true,
      opacity: 0.85,
    });
    const baseCap = new Mesh(new CylinderGeometry(RAD + 0.02, RAD + 0.04, 0.05, 24), metalMat);
    baseCap.position.y = 0.025;
    baseCap.castShadow = true;
    const topCap = new Mesh(new CylinderGeometry(RAD + 0.03, RAD + 0.03, 0.04, 24), metalMat);
    topCap.position.y = H + 0.02;

    const botGlow = new Mesh(new TorusGeometry(RAD + 0.015, 0.014, 8, 32).rotateX(Math.PI / 2), ringMat);
    botGlow.position.y = 0.06;
    const topGlow = new Mesh(new TorusGeometry(RAD + 0.015, 0.014, 8, 32).rotateX(Math.PI / 2), ringMat);
    topGlow.position.y = H;

    // Translucent single-pass acrylic measurement tube (zero depth conflicts)
    const wallMat = new MeshStandardMaterial({
      color: new Color(ringHex),
      transparent: true,
      opacity: 0.12,
      roughness: 0.15,
      metalness: 0.1,
      depthWrite: false,
    });
    const tube = new Mesh(new CylinderGeometry(RAD, RAD, H, 24, 1, true), wallMat);
    tube.position.y = H * 0.5 + 0.02;
    col.add(baseCap, topCap, botGlow, topGlow, tube);

    // 4 skinny vertical brushed struts so the tube reads crisply at any camera angle
    for (let s = 0; s < 4; s++) {
      const a = (s / 4) * Math.PI * 2 + Math.PI / 4;
      const strut = new Mesh(new CylinderGeometry(0.006, 0.006, H, 6), metalMat);
      strut.position.set(Math.cos(a) * RAD, H * 0.5 + 0.02, Math.sin(a) * RAD);
      col.add(strut);
    }

    const pGeo = new SphereGeometry(0.022, 8, 6);
    const pMat = new MeshBasicMaterial({ color: new Color(particleHex) });
    const pMesh = new InstancedMesh(pGeo, pMat, particleCount);
    const rand = mulberry32(seed);
    const seeds = Array.from({ length: particleCount }, () => ({
      r: Math.sqrt(rand()) * (RAD * 0.78),
      a: rand() * Math.PI * 2,
      y0: 0.12 + rand() * (H - 0.2),
      spd: 0.05 + rand() * 0.1,
      ph: rand() * Math.PI * 2,
    }));
    col.add(pMesh);

    const m4 = new Matrix4();
    const update = (fr: number, vis: number) => {
      const k = clamp01(vis);
      col.visible = k > 0.02;
      if (!col.visible) return;
      col.scale.setScalar(mix(0.4, 1, k));
      ringMat.opacity = 0.85 * k;
      wallMat.opacity = 0.12 * k;
      for (let i = 0; i < particleCount; i++) {
        const sp = seeds[i];
        const ang = sp.a + fr * sp.spd;
        const py = sp.y0 + Math.sin(fr * 0.14 + sp.ph) * 0.08;
        m4.makeScale(k, k, k);
        m4.setPosition(Math.cos(ang) * sp.r, py, Math.sin(ang) * sp.r);
        pMesh.setMatrixAt(i, m4);
      }
      pMesh.instanceMatrix.needsUpdate = true;
    };

    return { col, update };
  };

  // Left: Dense Earth Air (100% — 135 bouncing cyan gas molecules)
  const earthCol = makeColumn(-0.88, -0.3, "#34ecff", 135, "#6ef2ff", 1011);
  // Right: Mars Ultra-Thin Air (1% — only 3 lone amber CO2 molecules!)
  const marsCol = makeColumn(0.88, -0.3, "#ff7847", 3, "#ffc442", 2022);

  // Miniature 3x Everest Altitude Spire next to Mars column
  const everestGroup = new Group();
  everestGroup.position.set(1.36, 0, -0.35);
  const mountain = new Mesh(
    new ConeGeometry(0.18, 0.32, 6),
    new MeshStandardMaterial({ color: new Color("#9fb4cc"), roughness: 0.82 }),
  );
  mountain.position.y = 0.16;
  mountain.castShadow = true;
  const snowCap = new Mesh(
    new ConeGeometry(0.085, 0.15, 6),
    new MeshStandardMaterial({ color: new Color("#eef6ff"), roughness: 0.55 }),
  );
  snowCap.position.y = 0.25;
  const altBar = new Mesh(
    new CylinderGeometry(0.012, 0.012, 0.96, 8),
    new MeshBasicMaterial({ color: new Color("#34ecff"), transparent: true, opacity: 0.82 }),
  );
  altBar.position.set(0, 0.48, 0);
  const tickMat = new MeshBasicMaterial({ color: new Color("#ffc442") });
  const tick1 = new Mesh(new CylinderGeometry(0.04, 0.04, 0.01, 12), tickMat);
  tick1.position.y = 0.32; // 1x Everest (8.8 km)
  const tick3 = new Mesh(new CylinderGeometry(0.05, 0.05, 0.015, 12), tickMat);
  tick3.position.y = 0.96; // 3x Everest (30 km Mars eq)
  everestGroup.add(mountain, snowCap, altBar, tick1, tick3);

  group.add(earthCol.col, marsCol.col, everestGroup);

  const update = (fr: number, vis: number) => {
    const k = clamp01(vis);
    group.visible = k > 0.02;
    if (!group.visible) return;
    earthCol.update(fr, k);
    marsCol.update(fr, k);
    everestGroup.scale.setScalar(mix(0.4, 1, k));
  };

  return { group, update };
};

const makeMiniPlanetTex = (isEarth: boolean) => {
  const c = document.createElement("canvas");
  c.width = 256;
  c.height = 128;
  const ctx = c.getContext("2d")!;
  const rand = mulberry32(isEarth ? 401 : 402);
  ctx.fillStyle = isEarth ? "#0b3d7a" : "#9c4727";
  ctx.fillRect(0, 0, 256, 128);
  for (let i = 0; i < 48; i++) {
    ctx.fillStyle = isEarth
      ? rand() > 0.25
        ? "#3c8c4a"
        : "#e8eef8"
      : rand() > 0.5
        ? "#702a14"
        : "#cc6c42";
    ctx.beginPath();
    ctx.ellipse(
      rand() * 256,
      16 + rand() * 96,
      8 + rand() * 24,
      5 + rand() * 14,
      rand(),
      0,
      Math.PI * 2,
    );
    ctx.fill();
  }
  const tex = new CanvasTexture(c);
  tex.colorSpace = SRGBColorSpace;
  return tex;
};

export const buildSignalDelayDiorama = () => {
  const group = new Group();
  const earth = new Mesh(
    new SphereGeometry(0.28, 24, 16),
    new MeshStandardMaterial({ map: makeMiniPlanetTex(true), roughness: 0.55 }),
  );
  earth.position.set(-0.92, 0, 0);

  const mars = new Mesh(
    new SphereGeometry(0.19, 24, 16),
    new MeshStandardMaterial({ map: makeMiniPlanetTex(false), roughness: 0.78 }),
  );
  mars.position.set(0.92, 0, 0);

  // Thin radio carrier beam + traveling speed-of-light signal pulse spheres
  const beamMat = new MeshBasicMaterial({
    color: new Color("#34ecff"),
    transparent: true,
    opacity: 0.42,
  });
  const beam = new Mesh(new CylinderGeometry(0.01, 0.01, 1.84, 8).rotateZ(Math.PI / 2), beamMat);

  const pulses: Mesh[] = [];
  const pulseMat = new MeshBasicMaterial({
    color: new Color("#ffc442"),
    transparent: true,
    opacity: 0.92,
  });
  for (let i = 0; i < 3; i++) {
    const pm = new Mesh(new SphereGeometry(0.042, 12, 8), pulseMat);
    pulses.push(pm);
    group.add(pm);
  }
  group.add(earth, mars, beam);
  group.visible = false;

  const update = (fr: number, vis: number) => {
    const k = clamp01(vis);
    group.visible = k > 0.02;
    if (!group.visible) return;
    group.scale.setScalar(mix(0.45, 1.0, k));
    earth.rotation.y = fr * 0.02;
    mars.rotation.y = fr * 0.025;
    beamMat.opacity = 0.42 * k;
    pulseMat.opacity = 0.92 * k;
    for (let i = 0; i < pulses.length; i++) {
      const u = ((fr * 0.016 + i / 3) % 1 + 1) % 1;
      pulses[i].position.set(mix(-0.66, 0.74, u), 0, 0);
    }
  };

  return { group, update };
};

export const buildTrackReticles = (anchors: Vector3[]) => {
  const group = new Group();
  const mat = new MeshBasicMaterial({
    color: new Color("#36ff98"),
    transparent: true,
    opacity: 0,
    side: DoubleSide,
    blending: AdditiveBlending,
    depthWrite: false,
  });
  const rings = anchors.map((pos) => {
    const r = new Mesh(new RingGeometry(0.19, 0.23, 4).rotateZ(Math.PI / 4).rotateX(-Math.PI / 2), mat);
    r.position.set(pos.x, pos.y + 0.08, pos.z);
    group.add(r);
    return { r, pos };
  });

  const update = (heliPos: Vector3, vis: number, fr: number) => {
    const k = clamp01(vis);
    group.visible = k > 0.02;
    if (!group.visible) return;
    mat.opacity = 0.88 * k;
    for (let i = 0; i < rings.length; i++) {
      const item = rings[i];
      const dist = Math.hypot(item.pos.x - heliPos.x, item.pos.z - heliPos.z);
      const near = clamp01(1 - (dist - 0.6) / 2.6);
      const pulse = 0.92 + 0.14 * Math.sin(fr * 0.35 + i);
      item.r.scale.setScalar(Math.max(0.01, near * pulse));
    }
  };

  return { group, update };
};
