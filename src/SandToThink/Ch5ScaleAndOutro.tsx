// Chapter 5: "Billions of Grains Thinking as One"
//  5A. 12-Layer Copper Skyscraper City: camera ascends vertically through orthogonal rose-gold
//      copper metallization layers & vertical vias above the glowing transistor floor!
//  5B. Grounded Cutaway Quartz Crystal Oscillator Can wired to a symmetrical H-Tree Copper Clock:
//      concentric golden clock shockwaves march cyan pulses synchronously Memory -> Logic -> Memory!
//  5C & 5D. Unbroken scale pullback onto the dark optical lab bench: iridescent fingernail-sized
//      CPU die in a dark ceramic package with gold pads sitting millimeters beside the EXACT rough
//      translucent quartz sand grain from Frame 0, as luminous computed arcs bloom cleanly above!
import React, { useMemo } from "react";
import { AbsoluteFill } from "remotion";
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
  TorusGeometry,
  Vector3,
} from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { C } from "../FiveHundredMileEmail/theme";
import { aim, orbit, rig } from "../kit/motion/camera";
import { Stage3D } from "./Stage3D";
import { ChapterFade, CinemaLabel } from "./hud";
import {
  PAL,
  buildCopperTrace,
  buildGroundedStage,
  buildQuartzGrain,
  easeInOut,
  easeOut,
  makeBrushedMetalTextures,
  makeCopperMaterial,
  makeElectronMaterial,
  makeOxideGlassMaterial,
  makeWaferDieGridTextures,
  mix,
  mulberry32,
  seg,
} from "./pbr";
import { makeSandCue } from "./timing";

export const Ch5ScaleAndOutro: React.FC = () => {
  const cue = useMemo(() => makeSandCue("ch5"), []);

  const fSkyscraper = cue("skyscraper floors");
  const fCrystal = cue("vibrating crystal");
  const fMarch = cue("marching electrons");
  const fZoomOut = cue("Zoom out");
  const fBeside = cue("single grain of sand");
  const fUniverse = cue("compute the universe");
  const fSubscribe = cue("hit subscribe");
  const len = cue.len;

  const build = useMemo(() => {
    return (_gl: unknown, envMap: import("three").Texture) => {
      const root = new Group();
      const stage = buildGroundedStage(envMap, "lab", 0);
      root.add(stage.group);

      const metalTex = makeBrushedMetalTextures(510);
      const waferTex = makeWaferDieGridTextures(512);
      const rand = mulberry32(514);

      const heroLight = new PointLight(PAL.signalGate, 3.5, 26, 1.7);
      heroLight.position.set(0, 5.5, 3.0);
      root.add(heroLight);

      // =====================================================================
      // ACT 5A: 12-Layer Copper Interconnect Skyscraper Metropolis
      // =====================================================================
      const act5A = new Group();
      const copMat = makeCopperMaterial(envMap, metalTex.roughMap, true);
      const busTraces: { x: number; y: number; z: number; sx: number; sy: number; sz: number; tier: number }[] = [];
      for (let tier = 0; tier < 12; tier++) {
        const y = 0.55 + tier * 0.58;
        const alongX = tier % 2 === 0;
        const count = tier < 4 ? 10 : tier < 8 ? 7 : 5;
        const thick = 0.08 + tier * 0.022;
        const span = 8.4;
        for (let i = 0; i < count; i++) {
          const offset = ((i - (count - 1) / 2) / Math.max(1, count - 1)) * 7.2;
          busTraces.push({
            x: alongX ? 0 : offset,
            y,
            z: alongX ? offset : 0,
            sx: alongX ? span : thick,
            sy: thick * 0.72,
            sz: alongX ? thick : span,
            tier,
          });
        }
      }
      const busInst = new InstancedMesh(
        new RoundedBoxGeometry(1, 1, 1, 2, 0.14),
        copMat,
        busTraces.length,
      );
      busInst.castShadow = true;
      busInst.receiveShadow = true;
      const m4 = new Matrix4();
      busTraces.forEach((b, idx) => {
        m4.makeScale(b.sx, b.sy, b.sz);
        m4.setPosition(b.x, b.y, b.z);
        busInst.setMatrixAt(idx, m4);
      });
      busInst.instanceMatrix.needsUpdate = true;
      act5A.add(busInst);

      // Vertical copper elevator vias linking adjacent tiers
      const nVias = 110;
      const viaInst = new InstancedMesh(
        new CylinderGeometry(0.055, 0.055, 0.58, 10),
        copMat,
        nVias,
      );
      for (let i = 0; i < nVias; i++) {
        const tier = Math.floor(rand() * 11);
        const vx = (rand() - 0.5) * 6.8;
        const vz = (rand() - 0.5) * 6.8;
        m4.makeTranslation(vx, 0.84 + tier * 0.58, vz);
        viaInst.setMatrixAt(i, m4);
      }
      viaInst.instanceMatrix.needsUpdate = true;
      act5A.add(viaInst);

      // Glowing signal packets racing along the copper highway floors
      const nSig = 60;
      const sigInst = new InstancedMesh(
        new SphereGeometry(0.11, 12, 10),
        makeElectronMaterial(PAL.signalHigh, 3.0),
        nSig,
      );
      const sigData = Array.from({ length: nSig }, () => {
        const b = busTraces[Math.floor(rand() * busTraces.length)];
        return { b, phase: rand(), spd: 0.25 + rand() * 0.35 };
      });
      act5A.add(sigInst);
      root.add(act5A);

      // =====================================================================
      // ACT 5B: Grounded Cutaway Quartz Crystal Oscillator + Symmetrical H-Tree Clock
      // =====================================================================
      const act5B = new Group();

      // Grounded cutaway brushed-steel oscillator housing (Picker: no hovering quartz!)
      const oscBase = new Mesh(
        new RoundedBoxGeometry(2.3, 0.26, 2.3, 3, 0.04),
        new MeshPhysicalMaterial({ color: "#222938", metalness: 0.85, roughness: 0.26, envMap }),
      );
      oscBase.position.set(0, 0.13, 0);
      const oscShell = new Mesh(
        new CylinderGeometry(0.95, 0.95, 1.55, 32, 1, true, 0, Math.PI * 1.45),
        makeOxideGlassMaterial(envMap),
      );
      oscShell.position.set(0, 1.0, 0);
      oscShell.rotation.y = Math.PI * 0.28;
      act5B.add(oscBase, oscShell);

      // Translucent quartz tuning-fork crystal mounted inside the cutaway can!
      const forkMat = new MeshPhysicalMaterial({
        color: new Color(PAL.quartz),
        emissive: new Color(PAL.signalGate),
        emissiveIntensity: 0.85,
        roughness: 0.12,
        transparent: true,
        opacity: 0.85,
        clearcoat: 1.0,
        ior: 1.544,
        envMap,
      });
      const forkStem = new Mesh(new RoundedBoxGeometry(0.28, 0.45, 0.14, 2, 0.03), forkMat);
      forkStem.position.set(0, 0.45, 0);
      const tineL = new Mesh(new RoundedBoxGeometry(0.14, 0.95, 0.12, 2, 0.025), forkMat);
      tineL.position.set(-0.22, 1.05, 0);
      const tineR = new Mesh(new RoundedBoxGeometry(0.14, 0.95, 0.12, 2, 0.025), forkMat);
      tineR.position.set(0.22, 1.05, 0);
      act5B.add(forkStem, tineL, tineR);

      // Symmetrical Fractal H-Tree Clock Distribution Network grounded on the die
      const hSegs: ReturnType<typeof buildCopperTrace>[] = [];
      const addH = (a: [number, number, number], b: [number, number, number], w = 0.22) => {
        const tr = buildCopperTrace(a, b, w, 0.12, envMap, metalTex.roughMap);
        act5B.add(tr.mesh);
        hSegs.push(tr);
      };
      addH([-3.6, 0.2, 0], [3.6, 0.2, 0], 0.26);
      addH([-3.6, 0.2, -2.6], [-3.6, 0.2, 2.6], 0.22);
      addH([3.6, 0.2, -2.6], [3.6, 0.2, 2.6], 0.22);
      for (const sx of [-3.6, 3.6]) {
        for (const sz of [-2.6, 2.6]) {
          addH([sx - 1.35, 0.2, sz], [sx + 1.35, 0.2, sz], 0.16);
        }
      }

      // Expanding concentric golden clock shockwave rings
      const clockRings: { mesh: Mesh; mat: MeshStandardMaterial }[] = [];
      for (let i = 0; i < 3; i++) {
        const rMat = new MeshStandardMaterial({
          color: new Color(PAL.signalGate),
          emissive: new Color(PAL.signalGate),
          emissiveIntensity: 1.35,
          transparent: true,
          opacity: 0,
          depthWrite: false,
        });
        const rMesh = new Mesh(
          new TorusGeometry(1, 0.045, 10, 64).rotateX(Math.PI / 2),
          rMat,
        );
        rMesh.position.set(0, 0.34, 0);
        act5B.add(rMesh);
        clockRings.push({ mesh: rMesh, mat: rMat });
      }

      // Synchronized Logic & Memory corner nodes receiving the rhythmic clock pulse
      const cornerMat = new MeshPhysicalMaterial({
        color: new Color("#162844"),
        emissive: new Color(PAL.signalHigh),
        emissiveIntensity: 0.4,
        roughness: 0.25,
        metalness: 0.55,
        envMap,
      });
      const cornerPositions: [number, number][] = [
        [-4.95, -2.6], [-2.25, -2.6], [-4.95, 2.6], [-2.25, 2.6],
        [2.25, -2.6], [4.95, -2.6], [2.25, 2.6], [4.95, 2.6],
      ];
      const corners = cornerPositions.map(([cx, cz]) => {
        const m = new Mesh(new RoundedBoxGeometry(0.95, 0.36, 0.95, 2, 0.05), cornerMat.clone());
        m.position.set(cx, 0.22, cz);
        act5B.add(m);
        return m;
      });
      act5B.visible = false;
      root.add(act5B);

      // =====================================================================
      // ACT 5C & 5D: Finished Iridescent CPU Package Beside Frame 0's Quartz Sand Grain!
      // =====================================================================
      const act5CD = new Group();

      // Matte-dark ceramic BGA CPU substrate + gold corner contacts + iridescent mirror silicon die!
      const cpuGroup = new Group();
      cpuGroup.position.set(-1.35, 0, 0);

      const pkg = new Mesh(
        new RoundedBoxGeometry(3.2, 0.22, 3.2, 3, 0.04),
        new MeshPhysicalMaterial({
          color: new Color("#10221c"),
          roughness: 0.36,
          metalness: 0.25,
          clearcoat: 0.55,
          envMap,
        }),
      );
      pkg.position.set(0, 0.11, 0);
      pkg.castShadow = true;
      pkg.receiveShadow = true;
      cpuGroup.add(pkg);

      // Gold perimeter contact pads around the CPU package
      const goldMat = new MeshPhysicalMaterial({
        color: new Color(PAL.goldMetal),
        metalness: 0.95,
        roughness: 0.16,
        envMap,
        envMapIntensity: 1.7,
      });
      const padGeo = new RoundedBoxGeometry(0.14, 0.04, 0.28, 1, 0.01);
      for (let i = -5; i <= 5; i++) {
        for (const s of [-1, 1]) {
          const p1 = new Mesh(padGeo, goldMat);
          p1.position.set(i * 0.24, 0.23, s * 1.42);
          const p2 = new Mesh(padGeo, goldMat);
          p2.rotation.y = Math.PI / 2;
          p2.position.set(s * 1.42, 0.23, i * 0.24);
          cpuGroup.add(p1, p2);
        }
      }

      // Exposed Fingernail-Sized Iridescent Silicon Die sitting cleanly in the center
      const dieMat = new MeshPhysicalMaterial({
        color: new Color("#7f96b8"),
        map: waferTex.map,
        bumpMap: waferTex.bumpMap,
        bumpScale: 0.01,
        metalness: 0.92,
        roughness: 0.08,
        clearcoat: 1.0,
        clearcoatRoughness: 0.05,
        iridescence: 0.96,
        iridescenceIOR: 1.9,
        iridescenceThicknessMinimum: 180,
        iridescenceThicknessMaximum: 560,
        envMap,
        envMapIntensity: 1.95,
      });
      const cpuDie = new Mesh(new RoundedBoxGeometry(1.75, 0.14, 1.75, 2, 0.02), dieMat);
      cpuDie.position.set(0, 0.29, 0);
      cpuDie.castShadow = true;
      cpuGroup.add(cpuDie);

      // Luminous computed cosmos/orbital arcs anchored right to the silicon die grid (Picker!)
      const cosmosGroup = new Group();
      cosmosGroup.position.set(0, 0.38, 0);
      const arcMats: MeshStandardMaterial[] = [];
      const arcRadii = [0.68, 1.08, 1.52];
      const arcTilts: [number, number][] = [
        [0.45, 0.2],
        [-0.52, 0.85],
        [0.25, -0.65],
      ];
      for (let i = 0; i < 3; i++) {
        const am = new MeshStandardMaterial({
          color: new Color(i === 1 ? PAL.signalGate : PAL.signalHigh),
          emissive: new Color(i === 1 ? PAL.signalGate : PAL.signalHigh),
          emissiveIntensity: 2.2,
          transparent: true,
          opacity: 0,
          depthWrite: false,
        });
        const ring = new Mesh(new TorusGeometry(arcRadii[i], 0.018, 10, 72), am);
        ring.position.y = 0.85 + i * 0.22;
        ring.rotation.set(arcTilts[i][0], arcTilts[i][1], 0);
        cosmosGroup.add(ring);
        arcMats.push(am);
      }
      // Sparkling star-data nodes rising cleanly from the die grid
      const starInst = new InstancedMesh(
        new SphereGeometry(0.036, 10, 8),
        makeElectronMaterial(PAL.signalHigh, 3.0),
        48,
      );
      const starSeeds = Array.from({ length: 48 }, () => ({
        ang: rand() * Math.PI * 2,
        rad: 0.25 + rand() * 1.45,
        h: 0.35 + rand() * 1.9,
        spd: 0.35 + rand() * 0.65,
      }));
      cosmosGroup.add(starInst);
      cpuGroup.add(cosmosGroup);
      act5CD.add(cpuGroup);

      // The EXACT Original Translucent Quartz Sand Grain from Chapter 0 resting beside the CPU!
      const grain = buildQuartzGrain(envMap, 19, 0.72);
      grain.group.position.set(2.1, 0.42, 0.25);
      act5CD.add(grain.group);

      act5CD.visible = false;
      root.add(act5CD);

      // ---- Smooth Cinema Camera Rig ----
      const camRig = rig([
        { at: 0, pos: orbit(new Vector3(0, 1.4, 0), 6.2, 1.2, -24), look: new Vector3(0, 2.2, 0), mm: 34 },
        { at: fCrystal - 6, pos: orbit(new Vector3(0, 5.2, 0), 7.8, 3.2, 26), look: new Vector3(0, 3.8, 0), mm: 32 },
        { at: fCrystal + 8, pos: orbit(new Vector3(0, 0.8, 0), 9.6, 5.4, -18), look: new Vector3(0, 0.5, 0), mm: 36 },
        { at: fZoomOut - 6, pos: orbit(new Vector3(0, 0.8, 0), 11.2, 6.6, 16), look: new Vector3(0, 0.4, 0), mm: 34 },
        { at: fZoomOut + 8, pos: orbit(new Vector3(-1.35, 0.5, 0), 2.6, 1.4, -20), look: new Vector3(-1.35, 0.35, 0), mm: 50 },
        { at: fBeside + 12, pos: orbit(new Vector3(0.2, 0.65, 0.1), 5.8, 2.3, 8), look: new Vector3(0.25, 0.55, 0.1), mm: 42 },
        { at: fUniverse + 16, pos: orbit(new Vector3(0.15, 0.9, 0.1), 6.6, 2.6, 28), look: new Vector3(-0.15, 0.85, 0.05), mm: 38 },
        { at: len, pos: orbit(new Vector3(0.15, 0.95, 0.1), 7.4, 2.9, 44), look: new Vector3(-0.15, 0.85, 0.05), mm: 36 },
      ]);

      const tmpM = new Matrix4();

      const pose = (t: number, camera: import("three").PerspectiveCamera) => {
        aim(camera, camRig(t));

        const in5A = t < fCrystal;
        const in5B = t >= fCrystal && t < fZoomOut;
        const in5CD = t >= fZoomOut;

        act5A.visible = in5A;
        act5B.visible = in5B;
        act5CD.visible = in5CD;

        // ---- 5A: 12-Layer Copper Skyscraper City ----
        if (in5A) {
          for (let i = 0; i < nSig; i++) {
            const sd = sigData[i];
            const u = (sd.phase + (t / 30) * sd.spd) % 1;
            const alongX = sd.b.tier % 2 === 0;
            const px = alongX ? mix(-4.1, 4.1, u) : sd.b.x;
            const pz = alongX ? sd.b.z : mix(-4.1, 4.1, u);
            tmpM.makeScale(1, 1, 1);
            tmpM.setPosition(px, sd.b.y + sd.b.sy * 0.6, pz);
            sigInst.setMatrixAt(i, tmpM);
          }
          sigInst.instanceMatrix.needsUpdate = true;
          heroLight.color.set(PAL.signalGate);
          heroLight.intensity = 4.2 + easeOut(seg(t, fSkyscraper, fCrystal)) * 2.0;
        }

        // ---- 5B: Grounded Quartz Crystal Oscillator + H-Tree Clock ----
        if (in5B) {
          const dt = (t - fCrystal) / 30;
          // Crisp rhythmic clock cycle accelerating smoothly as narrator describes billions of beats/sec!
          const rate = mix(1.1, 2.6, easeInOut(seg(t, fMarch, fZoomOut - 10)));
          const beatPhase = (dt * rate) % 1;

          // Subtle physical quartz tine deflection synced to clock pulse
          const flex = Math.exp(-beatPhase * 5.0) * 0.045;
          tineL.position.x = -0.22 - flex;
          tineR.position.x = 0.22 + flex;

          for (let i = 0; i < clockRings.length; i++) {
            const u = (dt * rate + i / clockRings.length) % 1;
            const r = 0.8 + u * 6.4;
            clockRings[i].mesh.scale.set(r, r, 1);
            clockRings[i].mat.opacity = (1 - u) * 0.78;
          }

          const hGlow = Math.exp(-beatPhase * 3.5);
          for (const tr of hSegs) {
            tr.setActive(0.32 + hGlow * 0.68, PAL.signalGate);
          }
          corners.forEach((c, idx) => {
            const mat = c.material as MeshPhysicalMaterial;
            const lit = Math.exp(-((beatPhase + (idx % 2) * 0.22) % 1) * 4.5);
            mat.emissiveIntensity = 0.22 + lit * 1.05;
          });

          heroLight.color.set(PAL.signalGate);
          heroLight.intensity = 3.2 + hGlow * 3.5;
        }

        // ---- 5C & 5D: CPU Package Beside Original Sand Grain + Computed Cosmos ----
        if (in5CD) {
          const pCosmos = easeOut(seg(t, fUniverse - 16, len - 18));
          grain.group.rotation.y = (t - fZoomOut) * 0.005;
          cosmosGroup.visible = pCosmos > 0.01;
          for (let i = 0; i < arcMats.length; i++) {
            arcMats[i].opacity = pCosmos * (0.72 - i * 0.12);
          }
          cosmosGroup.rotation.y = (t - fZoomOut) * 0.008;

          for (let i = 0; i < starSeeds.length; i++) {
            const ss = starSeeds[i];
            const ang = ss.ang + (t - fZoomOut) * 0.012 * ss.spd;
            const sc = pCosmos * 1.1;
            tmpM.makeScale(sc, sc, sc);
            tmpM.setPosition(
              Math.cos(ang) * ss.rad * pCosmos,
              ss.h * pCosmos,
              Math.sin(ang) * ss.rad * pCosmos,
            );
            starInst.setMatrixAt(i, tmpM);
          }
          starInst.instanceMatrix.needsUpdate = true;
          heroLight.color.set(PAL.signalGate);
          heroLight.intensity = 2.6 + pCosmos * 3.4;
        }
      };

      return { root, pose };
    };
  }, [fSkyscraper, fCrystal, fMarch, fZoomOut, fBeside, fUniverse, fSubscribe, len]);

  return (
    <AbsoluteFill>
      <Stage3D
        mood="lab"
        bgColor={PAL.bgLab}
        fogDensity={0.018}
        exposure={0.88}
        build={build}
      >
        <CinemaLabel
          text="12+ COPPER INTERCONNECT LAYERS"
          sub="3D NANOSCALE METROPOLIS"
          color={C.gold}
          from={8}
          to={fCrystal - 8}
          position="top-left"
        />
        <CinemaLabel
          text="QUARTZ CRYSTAL CLOCK"
          sub="BILLIONS OF SYNCHRONIZED BEATS / SEC"
          color={C.gold}
          from={fCrystal + 4}
          to={fZoomOut - 8}
          position="top-left"
        />
        <CinemaLabel
          text="SAND → THOUGHT"
          sub="TENS OF BILLIONS OF CARVED SWITCHES"
          color={C.cyan}
          from={fBeside - 6}
          to={fSubscribe - 8}
          position="top-left"
        />
        <CinemaLabel
          text="SUBSCRIBE FOR MORE DEEP PHYSICS"
          sub="WHAT SHOULD WE FLY INSIDE NEXT?"
          color={C.gold}
          from={fSubscribe}
          to={len - 6}
          position="bottom-center"
        />

        <ChapterFade durationInFrames={len} fadeIn={12} fadeOut={18} />
      </Stage3D>
    </AbsoluteFill>
  );
};
