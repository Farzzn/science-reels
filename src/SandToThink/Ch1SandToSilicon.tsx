// Chapter 1: "From Sand to Mirror Crystal"
// 5 physically modelled 3D acts:
//  1A. 2,000 C Electric Arc Furnace: SiO2 clusters raided by Carbon -> CO gas rises, pure Si pools
//  1B. Nine Nines Purification (99.9999999%): gleaming silver atom sea + 1 lone copper flaw plucked out
//  1C. 1,425 C Czochralski Pull: rotating seed needle pulling flawless mirror silicon boule from fire
//  1D. Diamond-Wire Harp Saw slicing ingot into fanned iridescent rainbow mirror wafers (<1 mm)
//  1E. 13.5 nm EUV Photolithography vacuum column shrinking patterned mask to carve nanoscale trenches
import React, { useMemo } from "react";
import { AbsoluteFill } from "remotion";
import {
  Color,
  ConeGeometry,
  CylinderGeometry,
  Group,
  InstancedMesh,
  LatheGeometry,
  Matrix4,
  Mesh,
  MeshPhysicalMaterial,
  MeshStandardMaterial,
  PointLight,
  SphereGeometry,
  TorusGeometry,
  Vector2,
  Vector3,
} from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { C } from "../FiveHundredMileEmail/theme";
import { aim, orbit, rig, shake } from "../kit/motion/camera";
import { Stage3D } from "./Stage3D";
import { ChapterFade, CinemaLabel } from "./hud";
import {
  PAL,
  buildGroundedStage,
  clamp01,
  easeInOut,
  easeOut,
  makeBrushedMetalTextures,
  makeCopperMaterial,
  makeMoltenTexture,
  makeOxideGlassMaterial,
  makeSiliconMirrorMaterial,
  makeWaferDieGridTextures,
  mix,
  mulberry32,
  seg,
} from "./pbr";
import { makeSandCue } from "./timing";

export const Ch1SandToSilicon: React.FC = () => {
  const cue = useMemo(() => makeSandCue("ch1"), []);

  const fFurnace = cue("blazing electric arc furnace");
  const fRip = cue("rips the oxygen away");
  const fDirty = cue("still far too dirty");
  const fNineNines = cue("nine nines");
  const fMeltCrucible = cue("melts in a glowing crucible");
  const fSeed = cue("seed crystal dips");
  const fPull = cue("pulling out a gleaming");
  const fSaw = cue("diamond wire saw");
  const fPhoto = cue("magic of photolithography");
  const fEuv = cue("extreme ultraviolet light");
  const fCarve = cue("carving billions of nanoscale trenches");
  const len = cue.len;

  const build = useMemo(() => {
    return (_gl: unknown, envMap: import("three").Texture) => {
      const root = new Group();
      const stage = buildGroundedStage(envMap, "foundry", 0);
      root.add(stage.group);

      const metalTex = makeBrushedMetalTextures(111);
      const moltenTex = makeMoltenTexture(112);
      const waferTex = makeWaferDieGridTextures(113);
      const rand = mulberry32(114);

      const dynamicLight = new PointLight("#ff7b24", 4, 20, 1.7);
      dynamicLight.position.set(0, 2.2, 1.2);
      root.add(dynamicLight);

      // =====================================================================
      // ACT 1A: 2,000 C Electric Arc Furnace + SiO2 + 2C -> Si + 2CO
      // =====================================================================
      const act1A = new Group();
      const crucibleOuter = new Mesh(
        new CylinderGeometry(2.6, 2.2, 1.35, 48, 1, true),
        new MeshPhysicalMaterial({
          color: new Color("#262228"),
          roughness: 0.55,
          metalness: 0.45,
          roughnessMap: metalTex.roughMap,
          envMap,
          side: 2,
        }),
      );
      crucibleOuter.position.set(0, 0.68, 0);
      crucibleOuter.castShadow = true;
      act1A.add(crucibleOuter);

      const crucibleRim = new Mesh(
        new TorusGeometry(2.58, 0.14, 14, 56).rotateX(Math.PI / 2),
        new MeshStandardMaterial({
          color: new Color("#342c2e"),
          roughness: 0.48,
          metalness: 0.55,
        }),
      );
      crucibleRim.position.set(0, 1.35, 0);
      act1A.add(crucibleRim);

      const lavaMat = new MeshStandardMaterial({
        color: new Color("#ff6214"),
        emissive: new Color("#ff7a18"),
        emissiveMap: moltenTex,
        emissiveIntensity: 3.1,
        roughness: 0.2,
      });
      const furnaceLava = new Mesh(new CylinderGeometry(2.45, 2.45, 0.2, 48), lavaMat);
      furnaceLava.position.set(0, 0.92, 0);
      act1A.add(furnaceLava);

      // 3 Graphite electrodes
      const elecMat = new MeshPhysicalMaterial({
        color: new Color("#1d1f26"),
        roughness: 0.58,
        metalness: 0.3,
        roughnessMap: metalTex.roughMap,
        envMap,
      });
      for (let i = 0; i < 3; i++) {
        const a = (i / 3) * Math.PI * 2 + 0.35;
        const e = new Mesh(new CylinderGeometry(0.22, 0.22, 4.4, 24), elecMat);
        e.position.set(Math.cos(a) * 1.15, 3.3, Math.sin(a) * 1.15);
        e.castShadow = true;
        act1A.add(e);
      }

      // 10 Hero SiO2 molecular clusters + raiding Carbon atoms
      const siMat = makeSiliconMirrorMaterial(envMap, metalTex.roughMap);
      const oxMat = new MeshPhysicalMaterial({
        color: new Color("#ff3c4e"),
        emissive: new Color("#881120"),
        emissiveIntensity: 0.9,
        roughness: 0.22,
        metalness: 0.18,
        clearcoat: 0.8,
        envMap,
      });
      const carbMat = new MeshPhysicalMaterial({
        color: new Color("#1a1e28"),
        roughness: 0.38,
        metalness: 0.45,
        clearcoat: 0.5,
        envMap,
      });
      const bondMat = new MeshStandardMaterial({
        color: new Color("#e8f0ff"),
        emissive: new Color("#ffb86c"),
        emissiveIntensity: 0.6,
        roughness: 0.3,
      });

      const clusters: {
        si: Mesh;
        ox1: Mesh;
        ox2: Mesh;
        c1: Mesh;
        c2: Mesh;
        b1: Mesh;
        b2: Mesh;
        base: Vector3;
        driftX: number;
      }[] = [];
      const sphSi = new SphereGeometry(0.24, 20, 16);
      const sphOx = new SphereGeometry(0.16, 16, 12);
      const sphC = new SphereGeometry(0.18, 16, 12);
      const bondG = new CylinderGeometry(0.032, 0.032, 0.42, 8);

      for (let i = 0; i < 10; i++) {
        const ang = (i / 10) * Math.PI * 2;
        const r = i < 4 ? 0.65 : 1.48;
        const base = new Vector3(
          Math.cos(ang) * r,
          1.78 + (i % 3) * 0.48,
          Math.sin(ang) * r * 0.72,
        );
        const si = new Mesh(sphSi, siMat);
        const ox1 = new Mesh(sphOx, oxMat);
        const ox2 = new Mesh(sphOx, oxMat);
        const c1 = new Mesh(sphC, carbMat);
        const c2 = new Mesh(sphC, carbMat);
        const b1 = new Mesh(bondG, bondMat);
        const b2 = new Mesh(bondG, bondMat);
        act1A.add(si, ox1, ox2, c1, c2, b1, b2);
        clusters.push({ si, ox1, ox2, c1, c2, b1, b2, base, driftX: (rand() - 0.5) * 1.4 });
      }
      root.add(act1A);

      // =====================================================================
      // ACT 1B: Nine Nines Purity (99.9999999%) — Infinite Silver Atom Sea
      // =====================================================================
      const act1B = new Group();
      const gridDim = 15;
      const atomTotal = gridDim * gridDim;
      const pureAtoms = new InstancedMesh(
        new SphereGeometry(0.22, 18, 14),
        makeSiliconMirrorMaterial(envMap, metalTex.roughMap),
        atomTotal,
      );
      pureAtoms.castShadow = true;
      pureAtoms.receiveShadow = true;
      const impurityIdx = Math.floor(atomTotal / 2); // Center hero slot!
      act1B.add(pureAtoms);

      // Lone tarnished copper-orange foreign atom in center slot
      const flawAtom = new Mesh(
        new SphereGeometry(0.26, 22, 16),
        new MeshPhysicalMaterial({
          color: new Color("#ff5b2e"),
          emissive: new Color("#ff3b1c"),
          emissiveIntensity: 1.65,
          roughness: 0.45,
          metalness: 0.65,
          envMap,
        }),
      );
      act1B.add(flawAtom);

      // Clean extraction ring beam lifting the lone impurity away
      const extractRing = new Mesh(
        new CylinderGeometry(0.36, 0.36, 4.5, 28, 1, true),
        new MeshStandardMaterial({
          color: new Color(PAL.signalHigh),
          emissive: new Color(PAL.signalHigh),
          emissiveIntensity: 2.6,
          transparent: true,
          opacity: 0,
          side: 2,
          depthWrite: false,
        }),
      );
      extractRing.position.set(0, 2.4, 0);
      act1B.add(extractRing);
      act1B.visible = false;
      root.add(act1B);

      // =====================================================================
      // ACT 1C: 1,425 C Czochralski Single-Crystal Puller
      // =====================================================================
      const act1C = new Group();
      const czCrucible = new Mesh(
        new CylinderGeometry(2.35, 1.95, 1.15, 56, 1, true),
        new MeshPhysicalMaterial({
          color: new Color("#282c38"),
          metalness: 0.72,
          roughness: 0.32,
          roughnessMap: metalTex.roughMap,
          envMap,
          side: 2,
        }),
      );
      czCrucible.position.set(0, 0.58, 0);
      act1C.add(czCrucible);

      const czPool = new Mesh(new CylinderGeometry(2.22, 2.22, 0.14, 56), lavaMat);
      czPool.position.set(0, 0.96, 0);
      act1C.add(czPool);

      // Glowing meniscus ring where liquid freezes into crystal
      const meniscus = new Mesh(
        new TorusGeometry(0.76, 0.06, 14, 48).rotateX(Math.PI / 2),
        new MeshStandardMaterial({
          color: new Color("#fff4cc"),
          emissive: new Color("#ffaa33"),
          emissiveIntensity: 4.5,
        }),
      );
      meniscus.position.set(0, 1.06, 0);
      act1C.add(meniscus);

      // Pull shaft + seed crystal + growing mirror silicon boule
      const bouleGroup = new Group();
      const pullShaft = new Mesh(
        new CylinderGeometry(0.075, 0.075, 4.8, 20),
        new MeshPhysicalMaterial({
          color: new Color("#c8d4e3"),
          metalness: 0.94,
          roughness: 0.14,
          envMap,
        }),
      );
      pullShaft.position.set(0, 4.9, 0);
      bouleGroup.add(pullShaft);

      const bouleProfile: Vector2[] = [
        new Vector2(0.01, 0),
        new Vector2(0.74, 0.1),
        new Vector2(0.76, 2.35),
        new Vector2(0.6, 2.66),
        new Vector2(0.14, 2.95),
        new Vector2(0.09, 3.15),
      ];
      const bouleMesh = new Mesh(
        new LatheGeometry(bouleProfile, 64),
        makeSiliconMirrorMaterial(envMap, metalTex.roughMap),
      );
      bouleMesh.castShadow = true;
      bouleGroup.add(bouleMesh);
      act1C.add(bouleGroup);

      // Swirling molten silicon droplets snapping upward into the meniscus
      const meltDots = new InstancedMesh(
        new SphereGeometry(0.055, 10, 8),
        new MeshStandardMaterial({
          color: new Color("#ffdca0"),
          emissive: new Color("#ff8a24"),
          emissiveIntensity: 2.8,
        }),
        48,
      );
      const meltSeeds = Array.from({ length: 48 }, () => ({
        ang: rand() * Math.PI * 2,
        rad: 0.85 + rand() * 1.25,
        spd: 0.6 + rand() * 0.8,
      }));
      act1C.add(meltDots);
      act1C.visible = false;
      root.add(act1C);

      // =====================================================================
      // ACT 1D: Diamond-Wire Harp Saw -> Fanned Iridescent Rainbow Wafers
      // =====================================================================
      const act1D = new Group();
      const cradle = new Mesh(
        new RoundedBoxGeometry(4.4, 0.42, 1.9, 3, 0.05),
        new MeshPhysicalMaterial({
          color: new Color("#1d2434"),
          metalness: 0.62,
          roughness: 0.34,
          roughnessMap: metalTex.roughMap,
          envMap,
        }),
      );
      cradle.position.set(0, 0.21, 0);
      cradle.receiveShadow = true;
      act1D.add(cradle);

      const waferMat = new MeshPhysicalMaterial({
        color: new Color("#88a0c2"),
        map: waferTex.map,
        bumpMap: waferTex.bumpMap,
        bumpScale: 0.012,
        metalness: 0.9,
        roughness: 0.08,
        clearcoat: 1.0,
        clearcoatRoughness: 0.05,
        iridescence: 0.96,
        iridescenceIOR: 1.9,
        iridescenceThicknessMinimum: 180,
        iridescenceThicknessMaximum: 560,
        envMap,
        envMapIntensity: 1.9,
      });
      const slicedWafers: Mesh[] = [];
      const nWafers = 11;
      for (let i = 0; i < nWafers; i++) {
        const w = new Mesh(
          new CylinderGeometry(1.12, 1.12, 0.055, 64).rotateZ(Math.PI / 2),
          waferMat,
        );
        w.castShadow = true;
        w.receiveShadow = true;
        act1D.add(w);
        slicedWafers.push(w);
      }

      // Tensioned diamond-wire harp frame descending vertically through the boule
      const harpGroup = new Group();
      const harpMat = makeCopperMaterial(envMap, metalTex.roughMap, false);
      const harpLeft = new Mesh(new RoundedBoxGeometry(0.18, 0.26, 3.2, 2, 0.03), harpMat);
      harpLeft.position.set(-1.95, 0, 0);
      const harpRight = new Mesh(new RoundedBoxGeometry(0.18, 0.26, 3.2, 2, 0.03), harpMat);
      harpRight.position.set(1.95, 0, 0);
      harpGroup.add(harpLeft, harpRight);

      const wireMat = new MeshStandardMaterial({
        color: new Color("#e8f8ff"),
        emissive: new Color("#7ee8ff"),
        emissiveIntensity: 2.2,
      });
      for (let i = 0; i < nWafers - 1; i++) {
        const x = -1.5 + (i + 0.5) * (3.0 / nWafers);
        const wire = new Mesh(
          new CylinderGeometry(0.012, 0.012, 3.1, 8).rotateX(Math.PI / 2),
          wireMat,
        );
        wire.position.set(x, 0, 0);
        harpGroup.add(wire);
      }
      act1D.add(harpGroup);
      act1D.visible = false;
      root.add(act1D);

      // =====================================================================
      // ACT 1E: 13.5 nm EUV Photolithography Vacuum Column
      // =====================================================================
      const act1E = new Group();
      const chuck = new Mesh(
        new CylinderGeometry(2.05, 2.25, 0.36, 56),
        new MeshPhysicalMaterial({
          color: new Color("#1c2333"),
          metalness: 0.72,
          roughness: 0.26,
          roughnessMap: metalTex.roughMap,
          envMap,
        }),
      );
      chuck.position.set(0, 0.18, 0);
      chuck.receiveShadow = true;
      act1E.add(chuck);

      const euvWafer = new Mesh(new CylinderGeometry(1.78, 1.78, 0.06, 64), waferMat);
      euvWafer.position.set(0, 0.39, 0);
      euvWafer.receiveShadow = true;
      act1E.add(euvWafer);

      // Suspended patterned Chrome-on-Quartz Reticle Mask above wafer
      const reticleGroup = new Group();
      reticleGroup.position.set(0, 3.4, 0);
      const maskGlass = new Mesh(
        new RoundedBoxGeometry(2.6, 0.09, 2.6, 2, 0.02),
        makeOxideGlassMaterial(envMap),
      );
      reticleGroup.add(maskGlass);
      const maskFrame = new Mesh(
        new TorusGeometry(1.88, 0.07, 10, 4).rotateX(Math.PI / 2).rotateY(Math.PI / 4),
        new MeshStandardMaterial({ color: "#303a4f", metalness: 0.85, roughness: 0.28 }),
      );
      reticleGroup.add(maskFrame);
      const chromeMat = new MeshStandardMaterial({
        color: new Color("#101522"),
        metalness: 0.9,
        roughness: 0.2,
      });
      for (let i = -3; i <= 3; i++) {
        const bar = new Mesh(new RoundedBoxGeometry(2.2, 0.11, 0.11, 1, 0.01), chromeMat);
        bar.position.set(0, 0, i * 0.33);
        reticleGroup.add(bar);
        if (i % 2 === 0) {
          const cross = new Mesh(new RoundedBoxGeometry(0.11, 0.11, 2.2, 1, 0.01), chromeMat);
          cross.position.set(i * 0.33, 0, 0);
          reticleGroup.add(cross);
        }
      }
      act1E.add(reticleGroup);

      // Shrinking EUV violet beam cone (4x demagnification!)
      const euvBeamMat = new MeshStandardMaterial({
        color: new Color(PAL.euvViolet),
        emissive: new Color(PAL.euvViolet),
        emissiveIntensity: 1.25,
        transparent: true,
        opacity: 0,
        depthWrite: false,
        side: 2,
      });
      const euvBeam = new Mesh(new ConeGeometry(1.32, 3.05, 48, 1, true), euvBeamMat);
      euvBeam.position.set(0, 1.9, 0);
      euvBeam.rotation.x = Math.PI; // Wide at top mask -> razor focused onto wafer!
      act1E.add(euvBeam);

      // Carved nanoscale silicon fins/trenches rising into crisp relief on the wafer!
      const trenchGroup = new Group();
      trenchGroup.position.set(0, 0.43, 0);
      const finMat = new MeshPhysicalMaterial({
        color: new Color("#1e345c"),
        emissive: new Color("#4c8fff"),
        emissiveIntensity: 0.65,
        metalness: 0.72,
        roughness: 0.2,
        envMap,
      });
      const finGeo = new RoundedBoxGeometry(0.08, 0.14, 1.85, 2, 0.015);
      const fins = new InstancedMesh(finGeo, finMat, 48);
      trenchGroup.add(fins);
      act1E.add(trenchGroup);
      act1E.visible = false;
      root.add(act1E);

      // ---- Cinema Camera Rig spanning all 5 acts smoothly ----
      const camRig = rig([
        { at: 0, pos: orbit(new Vector3(0, 1.7, 0), 6.2, 2.2, -22), look: new Vector3(0, 1.5, 0), mm: 38 },
        { at: fRip + 15, pos: orbit(new Vector3(0, 1.9, 0), 5.2, 1.8, 18), look: new Vector3(0, 1.85, 0), mm: 42 },
        { at: fDirty, pos: orbit(new Vector3(0, 0.8, 0), 6.6, 3.4, -30), look: new Vector3(0, 0.35, 0), mm: 40 },
        { at: fNineNines + 35, pos: orbit(new Vector3(0, 0.5, 0), 3.0, 1.8, 12), look: new Vector3(0, 0.3, 0), mm: 52 },
        { at: fMeltCrucible, pos: orbit(new Vector3(0, 1.5, 0), 6.4, 2.5, -18), look: new Vector3(0, 1.4, 0), mm: 38 },
        { at: fPull + 30, pos: orbit(new Vector3(0, 2.1, 0), 5.8, 2.0, 34), look: new Vector3(0, 2.05, 0), mm: 36 },
        { at: fSaw, pos: orbit(new Vector3(0, 1.3, 0), 5.8, 1.9, -24), look: new Vector3(0, 1.25, 0), mm: 40 },
        { at: fSaw + 110, pos: orbit(new Vector3(0, 1.3, 0), 5.1, 1.45, 28), look: new Vector3(0, 1.25, 0), mm: 44 },
        { at: fPhoto, pos: orbit(new Vector3(0, 1.9, 0), 6.6, 2.3, -20), look: new Vector3(0, 1.75, 0), mm: 36 },
        { at: fCarve, pos: orbit(new Vector3(0, 1.1, 0), 4.2, 1.9, 18), look: new Vector3(0, 0.65, 0), mm: 44 },
        { at: len, pos: orbit(new Vector3(0, 0.6, 0), 2.3, 1.15, 34), look: new Vector3(0, 0.45, 0), mm: 52 },
      ]);

      const tmpM = new Matrix4();

      const pose = (t: number, camera: import("three").PerspectiveCamera) => {
        const sh = shake(t, [
          { at: fFurnace + 8, amp: 0.45, len: 14 },
          { at: fEuv + 10, amp: 0.5, len: 12 },
        ]);
        aim(camera, camRig(t), sh);

        moltenTex.offset.set(t * 0.0022, t * 0.0014);

        // Act windows (clean handoffs)
        const in1A = t < fDirty;
        const in1B = t >= fDirty && t < fMeltCrucible;
        const in1C = t >= fMeltCrucible && t < fSaw;
        const in1D = t >= fSaw && t < fPhoto;
        const in1E = t >= fPhoto;

        act1A.visible = in1A;
        act1B.visible = in1B;
        act1C.visible = in1C;
        act1D.visible = in1D;
        act1E.visible = in1E;

        // ---- 1A: Carbon raids SiO2 ----
        if (in1A) {
          const pApproach = easeInOut(seg(t, fFurnace, fRip + 4));
          const pRip = easeInOut(seg(t, fRip - 4, fDirty - 16));
          for (let i = 0; i < clusters.length; i++) {
            const cl = clusters[i];
            const siY = mix(cl.base.y, 1.02, easeInOut(pRip));
            cl.si.position.set(cl.base.x * (1 - pRip * 0.25), siY, cl.base.z * (1 - pRip * 0.25));

            const gasLift = easeInOut(seg(pRip, 0.12, 1.0)) * 3.8;
            const ox1x = cl.base.x - 0.34 - pRip * 0.35 + cl.driftX * pRip;
            const ox2x = cl.base.x + 0.34 + pRip * 0.35 - cl.driftX * pRip;
            cl.ox1.position.set(ox1x, cl.base.y + 0.14 + gasLift, cl.base.z);
            cl.ox2.position.set(ox2x, cl.base.y - 0.1 + gasLift * 1.12, cl.base.z);

            // Carbon swoops in from sides, locks onto Oxygen, and flies upward as CO gas!
            cl.c1.position.set(
              mix(cl.base.x - 2.6, ox1x - 0.22, pApproach),
              mix(cl.base.y + 0.5, cl.ox1.position.y + 0.1, pApproach),
              cl.base.z,
            );
            cl.c2.position.set(
              mix(cl.base.x + 2.6, ox2x + 0.22, pApproach),
              mix(cl.base.y + 0.5, cl.ox2.position.y + 0.1, pApproach),
              cl.base.z,
            );

            // Bonds snap cleanly as rip begins
            const bondAlive = clamp01(1 - pRip * 4.5);
            cl.b1.visible = bondAlive > 0.02;
            cl.b2.visible = bondAlive > 0.02;
            cl.b1.position.set((cl.si.position.x + cl.ox1.position.x) * 0.5, (cl.si.position.y + cl.ox1.position.y) * 0.5, cl.base.z);
            cl.b1.rotation.z = 1.25;
            cl.b1.scale.setScalar(bondAlive);
            cl.b2.position.set((cl.si.position.x + cl.ox2.position.x) * 0.5, (cl.si.position.y + cl.ox2.position.y) * 0.5, cl.base.z);
            cl.b2.rotation.z = -1.25;
            cl.b2.scale.setScalar(bondAlive);
          }
          dynamicLight.color.set("#ff7a1f");
          dynamicLight.intensity = 8.5;
        }

        // ---- 1B: Nine Nines Purity ----
        if (in1B) {
          const pClean = easeInOut(seg(t, fNineNines + 28, fMeltCrucible - 20));
          const spread = 0.68;
          let idx = 0;
          for (let gx = 0; gx < gridDim; gx++) {
            for (let gz = 0; gz < gridDim; gz++) {
              const x = (gx - (gridDim - 1) / 2) * spread;
              const z = (gz - (gridDim - 1) / 2) * spread;
              let s = 1;
              if (idx === impurityIdx) {
                // Silver replacement drops cleanly in once flaw is lifted away
                s = easeOut(seg(pClean, 0.55, 0.95));
              }
              tmpM.makeScale(s, s, s);
              tmpM.setPosition(x, 0.34, z);
              pureAtoms.setMatrixAt(idx, tmpM);
              idx++;
            }
          }
          pureAtoms.instanceMatrix.needsUpdate = true;

          // Flaw atom lifts smoothly upward inside cyan purification column
          flawAtom.position.set(0, 0.38 + easeInOut(seg(pClean, 0.05, 0.72)) * 4.5, 0);
          flawAtom.scale.setScalar(1 - easeInOut(seg(pClean, 0.65, 0.95)));
          (extractRing.material as MeshStandardMaterial).opacity =
            Math.sin(clamp01(pClean) * Math.PI) * 0.55;
          dynamicLight.color.set(PAL.signalHigh);
          dynamicLight.intensity = 3.2 + pClean * 2.5;
        }

        // ---- 1C: Czochralski Crystal Pull ----
        if (in1C) {
          const pDip = easeInOut(seg(t, fMeltCrucible, fSeed + 24));
          const pPull = easeInOut(seg(t, fSeed + 24, fSaw - 10));
          // Lower seed to meniscus -> then pull growing mirror boule steadily upward while spinning!
          bouleGroup.position.y = mix(2.2, 0.96, pDip) + pPull * 0.48;
          bouleMesh.scale.set(
            mix(0.18, 1.0, easeOut(pPull)),
            mix(0.12, 1.05, pPull),
            mix(0.18, 1.0, easeOut(pPull)),
          );
          bouleGroup.rotation.y = (t - fMeltCrucible) * 0.052;
          meniscus.scale.setScalar(mix(0.28, 1.04, easeOut(pPull)));

          for (let i = 0; i < meltSeeds.length; i++) {
            const ms = meltSeeds[i];
            const ang = ms.ang + (t - fMeltCrucible) * 0.025 * ms.spd;
            const pullIn = clamp01(((ms.ang / 6.28) + (t - fMeltCrucible) * 0.008) % 1);
            const r = mix(ms.rad, 0.72, pullIn * pPull);
            const y = 1.04 + pullIn * pullIn * 0.35 * pPull;
            tmpM.makeScale(1 - pullIn * 0.5, 1 - pullIn * 0.5, 1 - pullIn * 0.5);
            tmpM.setPosition(Math.cos(ang) * r, y, Math.sin(ang) * r);
            meltDots.setMatrixAt(i, tmpM);
          }
          meltDots.instanceMatrix.needsUpdate = true;

          dynamicLight.color.set("#ff7d24");
          dynamicLight.intensity = 8.5;
        }

        // ---- 1D: Diamond-Wire Harp Saw -> Fanned Rainbow Wafers ----
        if (in1D) {
          const pCut = easeInOut(seg(t, fSaw + 6, fSaw + 85));
          const pFan = easeOut(seg(t, fSaw + 78, fPhoto - 14));
          // Harp slices down cleanly through horizontal ingot
          harpGroup.position.y = mix(2.65, 0.25, pCut);
          harpGroup.position.z = ((t - fSaw) * 0.06) % 0.45 - 0.22; // fast wire motion
          harpGroup.visible = pFan < 0.65;

          for (let i = 0; i < nWafers; i++) {
            const w = slicedWafers[i];
            const k = (i - (nWafers - 1) / 2) / ((nWafers - 1) / 2);
            const baseX = k * 1.48;
            w.position.set(
              baseX * (1 + pFan * 0.82),
              1.48 + (i === Math.floor(nWafers / 2) ? pFan * 0.22 : 0),
              pFan * Math.abs(k) * -0.55,
            );
            w.rotation.y = pFan * k * 0.52;
          }
          dynamicLight.color.set("#b4dcff");
          dynamicLight.intensity = 3.8;
        }

        // ---- 1E: EUV Photolithography (13.5 nm) ----
        if (in1E) {
          const pFlash = easeOut(seg(t, fEuv, fCarve));
          const pEtch = easeOut(seg(t, fCarve - 6, len - 8));
          euvWafer.rotation.y = (t - fPhoto) * 0.005;
          reticleGroup.position.y = mix(3.75, 3.25, easeOut(seg(t, fPhoto, fEuv + 20)));
          euvBeamMat.opacity = pFlash * 0.48;
          euvBeam.rotation.y = t * 0.04;

          for (let i = 0; i < 48; i++) {
            const row = Math.floor(i / 12);
            const col = i % 12;
            const x = (col - 5.5) * 0.2;
            const z = (row - 1.5) * 0.55;
            const h = Math.max(0.01, pEtch * (0.45 + 0.55 * ((col + row) % 2)));
            tmpM.makeScale(1, h, 0.24);
            tmpM.setPosition(x, h * 0.07, z);
            fins.setMatrixAt(i, tmpM);
          }
          fins.instanceMatrix.needsUpdate = true;

          dynamicLight.color.set(PAL.euvViolet);
          dynamicLight.intensity = 2.5 + pFlash * 7.2;
        }
      };

      return { root, pose };
    };
  }, [fFurnace, fRip, fDirty, fNineNines, fMeltCrucible, fSeed, fPull, fSaw, fPhoto, fEuv, fCarve, len]);

  return (
    <AbsoluteFill>
      <Stage3D
        mood="foundry"
        bgColor={PAL.bgFoundry}
        fogDensity={0.024}
        exposure={0.86}
        build={build}
      >
        <CinemaLabel
          text="ARC FURNACE · 2,000 °C"
          sub="SiO₂ + 2C → Si + 2CO"
          color="#ff8c38"
          from={8}
          to={fDirty - 8}
          position="top-left"
        />
        <CinemaLabel
          text="99.9999999% PURE"
          sub="NINE NINES · <1 FLAW PER BILLION"
          color={C.cyan}
          from={fDirty + 6}
          to={fMeltCrucible - 8}
          position="top-left"
        />
        <CinemaLabel
          text="CZOCHRALSKI PULL · 1,425 °C"
          sub="SINGLE-CRYSTAL SILICON INGOT"
          color={C.gold}
          from={fMeltCrucible + 6}
          to={fSaw - 8}
          position="top-left"
        />
        <CinemaLabel
          text="DIAMOND WIRE SAW"
          sub="MIRROR WAFERS < 1 mm THICK"
          color={C.cyan}
          from={fSaw + 6}
          to={fPhoto - 8}
          position="top-left"
        />
        <CinemaLabel
          text="EUV LITHOGRAPHY · 13.5 nm"
          sub="CARVING NANOSCALE TRENCHES"
          color="#b98aff"
          from={fPhoto + 6}
          to={len - 8}
          position="top-left"
        />
        <ChapterFade durationInFrames={len} fadeIn={12} fadeOut={12} />
      </Stage3D>
    </AbsoluteFill>
  );
};
