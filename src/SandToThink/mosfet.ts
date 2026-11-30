// Reusable physically modelled 3D MOSFET transistor assembly used consistently across
// Chapter 2 (Transistor Physics), Chapter 3 (NOT / AND / OR / Half-Adder), and Chapter 4 (6T SRAM).
// Every part uses bevelled geometry, PBR materials, real emissive illumination, and pure frame-driven posing.
import {
  Color,
  CylinderGeometry,
  Group,
  InstancedMesh,
  Matrix4,
  Mesh,
  MeshPhysicalMaterial,
  MeshStandardMaterial,
  PointLight,
  SphereGeometry,
  Texture,
  Vector3,
} from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import {
  PAL,
  clamp01,
  makeCopperMaterial,
  makeElectronMaterial,
  makeOxideGlassMaterial,
  mulberry32,
} from "./pbr";

export interface MosfetState {
  gateLevel: number; // 0 = OFF (0V), 1 = ON (+1V)
  sourceLive: number; // 0..1 whether Source has voltage/electrons to supply
  flowPhase: number; // monotonic increasing phase when current flows
  revealOxide?: number; // 0..1 build-in animation for Ch2 assembly
  revealGate?: number; // 0..1 build-in animation for Ch2 assembly
  revealWells?: number; // 0..1 build-in animation for Ch2 assembly
  showField?: number; // 0..1 electrostatic field beams through glass oxide
}

export interface MosfetRig {
  group: Group;
  update: (st: MosfetState) => void;
  // Anchor ports in local coordinates so copper interconnects plug in with zero gaps
  ports: {
    source: Vector3;
    drain: Vector3;
    gate: Vector3;
  };
}

export const buildMosfetRig = (
  envMap: Texture,
  roughMap: Texture,
  opts: {
    scale?: number;
    seed?: number;
    withLight?: boolean;
    electronCount?: number;
  } = {},
): MosfetRig => {
  const sc = opts.scale ?? 1;
  const seed = opts.seed ?? 42;
  const nElectrons = opts.electronCount ?? 36;
  const rand = mulberry32(seed);

  const root = new Group();
  root.scale.setScalar(sc);

  // 1. P-Type Silicon Bedrock Substrate (bevelled slab, y = 0..1.10)
  const pSubMat = new MeshPhysicalMaterial({
    color: new Color(PAL.pType),
    roughness: 0.34,
    metalness: 0.25,
    roughnessMap: roughMap,
    bumpMap: roughMap,
    bumpScale: 0.008,
    clearcoat: 0.35,
    clearcoatRoughness: 0.28,
    envMap,
    envMapIntensity: 1.15,
  });
  const pSub = new Mesh(
    new RoundedBoxGeometry(4.4, 1.1, 2.2, 3, 0.06),
    pSubMat,
  );
  pSub.position.set(0, 0.55, 0);
  pSub.castShadow = true;
  pSub.receiveShadow = true;
  root.add(pSub);

  // Subtle recessed mounting plinth under P-substrate so it sits physically grounded
  const plinth = new Mesh(
    new RoundedBoxGeometry(4.68, 0.12, 2.48, 2, 0.03),
    new MeshStandardMaterial({
      color: new Color("#0c1424"),
      roughness: 0.52,
      metalness: 0.45,
      envMap,
      envMapIntensity: 0.7,
    }),
  );
  plinth.position.set(0, 0.06, 0);
  plinth.receiveShadow = true;
  root.add(plinth);

  // 2. Twin N-Type Doped Wells (Source on -X, Drain on +X)
  const wellsGroup = new Group();
  const nWellMat = new MeshPhysicalMaterial({
    color: new Color(PAL.nType),
    emissive: new Color("#083e4a"),
    emissiveIntensity: 0.45,
    roughness: 0.24,
    metalness: 0.3,
    clearcoat: 0.5,
    clearcoatRoughness: 0.18,
    envMap,
    envMapIntensity: 1.35,
  });
  const srcWell = new Mesh(
    new RoundedBoxGeometry(1.42, 0.56, 2.02, 3, 0.05),
    nWellMat,
  );
  srcWell.position.set(-1.38, 0.85, 0);
  srcWell.castShadow = true;
  srcWell.receiveShadow = true;

  const drnWell = new Mesh(
    new RoundedBoxGeometry(1.42, 0.56, 2.02, 3, 0.05),
    nWellMat.clone(),
  );
  drnWell.position.set(1.38, 0.85, 0);
  drnWell.castShadow = true;
  drnWell.receiveShadow = true;
  wellsGroup.add(srcWell, drnWell);

  // Source & Drain Copper Contact Pads + Vertical Contact Vias
  const srcCopperMat = makeCopperMaterial(envMap, roughMap, true);
  const drnCopperMat = makeCopperMaterial(envMap, roughMap, true);
  const padGeo = new RoundedBoxGeometry(0.92, 0.18, 1.54, 2, 0.035);
  const viaGeo = new CylinderGeometry(0.16, 0.18, 0.54, 20);

  const srcPad = new Mesh(padGeo, srcCopperMat);
  srcPad.position.set(-1.46, 1.2, 0);
  srcPad.castShadow = true;
  const srcVia = new Mesh(viaGeo, srcCopperMat);
  srcVia.position.set(-1.55, 1.48, 0);
  srcVia.castShadow = true;

  const drnPad = new Mesh(padGeo, drnCopperMat);
  drnPad.position.set(1.46, 1.2, 0);
  drnPad.castShadow = true;
  const drnVia = new Mesh(viaGeo, drnCopperMat);
  drnVia.position.set(1.55, 1.48, 0);
  drnVia.castShadow = true;

  wellsGroup.add(srcPad, srcVia, drnPad, drnVia);
  root.add(wellsGroup);

  // 3. Conductive N-Channel Bridge (visible directly beneath glass oxide & along front cutaway face!)
  const channelMat = new MeshStandardMaterial({
    color: new Color(PAL.signalHigh),
    emissive: new Color(PAL.signalHigh),
    emissiveIntensity: 0,
    roughness: 0.15,
    metalness: 0.1,
    transparent: true,
    opacity: 0,
  });
  const channelMesh = new Mesh(
    new RoundedBoxGeometry(1.66, 0.22, 2.26, 2, 0.04),
    channelMat,
  );
  channelMesh.position.set(0, 1.0, 0.02);
  channelMesh.renderOrder = 2;
  root.add(channelMesh);

  // 4. Frosted Glass Gate Oxide Insulator (SiO2) — translucent so channel glows beneath it!
  const oxideGroup = new Group();
  const oxideMat = makeOxideGlassMaterial(envMap);
  const oxideMesh = new Mesh(
    new RoundedBoxGeometry(1.52, 0.18, 2.04, 3, 0.03),
    oxideMat,
  );
  oxideMesh.position.set(0, 1.21, 0);
  oxideMesh.renderOrder = 4;
  oxideGroup.add(oxideMesh);
  root.add(oxideGroup);

  // 5. Metallic Copper Gate Electrode + Gate Contact Tower
  const gateGroup = new Group();
  const gateCopperMat = makeCopperMaterial(envMap, roughMap, true);
  const gateBlock = new Mesh(
    new RoundedBoxGeometry(1.26, 0.36, 2.1, 3, 0.05),
    gateCopperMat,
  );
  gateBlock.position.set(0, 1.48, 0);
  gateBlock.castShadow = true;
  gateBlock.receiveShadow = true;

  const gateRim = new Mesh(
    new RoundedBoxGeometry(1.3, 0.07, 2.14, 2, 0.02),
    new MeshStandardMaterial({
      color: new Color(PAL.signalGate),
      emissive: new Color(PAL.signalGate),
      emissiveIntensity: 0.1,
      roughness: 0.25,
      metalness: 0.8,
    }),
  );
  gateRim.position.set(0, 1.66, 0);

  const gatePost = new Mesh(
    new CylinderGeometry(0.15, 0.17, 0.56, 20),
    gateCopperMat,
  );
  gatePost.position.set(0, 1.92, -0.58);
  gatePost.castShadow = true;

  gateGroup.add(gateBlock, gateRim, gatePost);
  root.add(gateGroup);

  // 6. Electrostatic Field Beams piercing through Glass Oxide (visible right on the front cutaway!)
  const fieldGroup = new Group();
  const fieldMat = new MeshStandardMaterial({
    color: new Color("#ffae24"),
    emissive: new Color("#ffa81c"),
    emissiveIntensity: 0.9,
    transparent: true,
    opacity: 0,
    depthWrite: false,
  });
  const fieldGeo = new CylinderGeometry(0.028, 0.028, 0.42, 8);
  for (let ix = -2; ix <= 2; ix++) {
    for (const zPos of [1.04, 0.35, -0.45]) {
      const beam = new Mesh(fieldGeo, fieldMat);
      beam.position.set(ix * 0.24, 1.18, zPos);
      beam.renderOrder = 5;
      fieldGroup.add(beam);
    }
  }
  root.add(fieldGroup);

  // 7. Instanced Glowing Electrons flowing Source -> Channel -> Drain (front cutaway lane clearly visible!)
  const eGeo = new SphereGeometry(0.064, 12, 10);
  const eMat = makeElectronMaterial(PAL.signalHigh, 1.15);
  const electrons = new InstancedMesh(eGeo, eMat, nElectrons);
  electrons.renderOrder = 3;
  const eSeeds = Array.from({ length: nElectrons }, (_, idx) => ({
    laneZ: idx < nElectrons * 0.62 ? 1.09 + (rand() - 0.5) * 0.08 : (rand() - 0.5) * 1.4,
    laneY: (rand() - 0.5) * 0.22,
    phase: rand(),
    speed: 0.85 + rand() * 0.35,
  }));
  root.add(electrons);

  // 8. Real Interactive PointLight when channel ignites (casts cyan/gold light on surroundings!)
  const channelLight = opts.withLight
    ? new PointLight(PAL.signalHigh, 0, 5.5, 2)
    : null;
  if (channelLight) {
    channelLight.position.set(0, 1.45, 0.5);
    root.add(channelLight);
  }

  const dummyM = new Matrix4();
  const posV = new Vector3();
  const sclV = new Vector3();

  const update = (st: MosfetState) => {
    const g = clamp01(st.gateLevel);
    const src = clamp01(st.sourceLive);
    const flowOn = g * src;
    const revW = clamp01(st.revealWells ?? 1);
    const revO = clamp01(st.revealOxide ?? 1);
    const revG = clamp01(st.revealGate ?? 1);
    const fieldAmt = clamp01(st.showField ?? 1);

    // Physical build-in drop transitions (for Ch2 assembly)
    wellsGroup.visible = revW > 0.01;
    wellsGroup.position.y = (1 - revW) * 1.3;
    oxideGroup.visible = revO > 0.01;
    oxideGroup.position.y = (1 - revO) * 1.8;
    gateGroup.visible = revG > 0.01;
    gateGroup.position.y = (1 - revG) * 2.2;

    // Gate electrode & rim energize rich burnished gold (no whiteout bloom!)
    gateCopperMat.emissive.set(PAL.signalGate);
    gateCopperMat.emissiveIntensity = g * 0.14;
    (gateRim.material as MeshStandardMaterial).emissiveIntensity = 0.06 + g * 0.42;

    // Source & Drain terminals glow crisp electric cyan when energized
    srcCopperMat.emissive.set(PAL.signalHigh);
    srcCopperMat.emissiveIntensity = src * 0.24;
    drnCopperMat.emissive.set(PAL.signalHigh);
    drnCopperMat.emissiveIntensity = flowOn * 0.36;

    // Drain N-well brightens when current floods through channel
    (drnWell.material as MeshPhysicalMaterial).emissive.set(
      flowOn > 0.15 ? "#1289a6" : "#083e4a",
    );
    (drnWell.material as MeshPhysicalMaterial).emissiveIntensity =
      0.24 + flowOn * 0.48;

    // Conductive N-channel materializes directly beneath the frosted glass oxide (translucent so electrons & field lines stay crisp!)
    channelMesh.visible = g > 0.02;
    channelMesh.scale.set(0.3 + 0.7 * g, 0.35 + 0.65 * g, 1);
    channelMat.opacity = g * 0.48;
    channelMat.emissiveIntensity = g * (0.42 + flowOn * 0.38);

    // Electric field lines piercing oxide (saturated amber-gold, zero blowout)
    const fVis = g * fieldAmt * revG;
    fieldGroup.visible = fVis > 0.02;
    fieldMat.opacity = fVis * 0.88;
    fieldMat.emissiveIntensity = 0.55 + fVis * 0.55;

    if (channelLight) {
      channelLight.intensity = g * (0.35 + flowOn * 0.55);
      channelLight.color.set(flowOn > 0.3 ? PAL.signalHigh : PAL.signalGate);
    }

    // Pose electrons deterministically (no Math.sin idle loops — purely flowPhase-driven!)
    for (let i = 0; i < nElectrons; i++) {
      const s = eSeeds[i];
      if (revW < 0.15 || src < 0.05) {
        sclV.set(0, 0, 0);
        posV.set(0, -10, 0);
      } else if (g < 0.2) {
        // Blocked in Source well, crowding monotonically toward the depletion boundary at x = -0.78
        const u = (s.phase + st.flowPhase * 0.06 * s.speed) % 1;
        const x = -1.96 + u * 1.14;
        const y = 0.9 + s.laneY * 0.7;
        posV.set(x, y, s.laneZ);
        sclV.setScalar(0.85 * src);
      } else {
        // Flowing smoothly from Source (-1.92) -> up into Channel (y=1.05) -> Drain (+1.92)
        const u = (s.phase + st.flowPhase * 0.42 * s.speed) % 1;
        const x = -1.95 + u * 3.9;
        // Arch gently up into the thin channel directly beneath the gate oxide!
        const inChan = Math.exp(-Math.pow(x / 0.85, 2));
        const y = 0.88 + inChan * 0.18 + s.laneY * (1 - inChan * 0.72);
        posV.set(x, y, s.laneZ);
        sclV.setScalar((0.75 + 0.35 * inChan) * (0.4 + 0.6 * flowOn));
      }
      dummyM.compose(posV, root.quaternion, sclV);
      // Reset rotation inside compose using identity quaternion via makeScale + setPosition
      dummyM.makeScale(sclV.x, sclV.y, sclV.z);
      dummyM.setPosition(posV);
      electrons.setMatrixAt(i, dummyM);
    }
    electrons.instanceMatrix.needsUpdate = true;
  };

  return {
    group: root,
    update,
    ports: {
      source: new Vector3(-1.55 * sc, 1.72 * sc, 0),
      drain: new Vector3(1.55 * sc, 1.72 * sc, 0),
      gate: new Vector3(0, 2.18 * sc, -0.58 * sc),
    },
  };
};
