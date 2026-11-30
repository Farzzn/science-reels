// Chapter 2: "The Switch With No Moving Parts"
// Grounded silicon die microscope stage:
//  2A. Diamond-cubic pure silicon crystal lattice (4 covalent bonds/atom -> rigid insulator)
//  2B. Doping: Phosphorus (5th free cyan electron -> N-type) & Boron (cobalt-indigo atom + gliding amber hole -> P-type)
//  2C. Hero isometric 3D MOSFET built layer-by-layer (P-substrate, N Source & Drain, frosted SiO2 glass, copper Gate)
//  2D. Gate 0V (electrons blocked = 0) -> Gate +1V (gold field pierces glass, repels amber holes down, pulls cyan channel up = 1)
//      -> rapid silent switching billions of times/sec with zero moving parts!
import React, { useMemo } from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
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
  Quaternion,
  SphereGeometry,
  Vector3,
} from "three";
import { C } from "../FiveHundredMileEmail/theme";
import { aim, orbit, rig, shake } from "../kit/motion/camera";
import { Stage3D } from "./Stage3D";
import { BitStatusBar, ChapterFade, CinemaLabel } from "./hud";
import { buildMosfetRig } from "./mosfet";
import {
  PAL,
  buildGroundedStage,
  easeInOut,
  easeOut,
  makeBrushedMetalTextures,
  makeElectronMaterial,
  makeSiliconMirrorMaterial,
  mix,
  seg,
} from "./pbr";
import { makeSandCue } from "./timing";

export const Ch2Transistor: React.FC = () => {
  const frame = useCurrentFrame();
  const cue = useMemo(() => makeSandCue("ch2"), []);

  const fInsulator = cue("basically an insulator");
  const fDoping = cue("process called doping");
  const fPhos = cue("phosphorus atoms");
  const fNType = cue("N-type silicon");
  const fBoron = cue("boron atoms");
  const fPType = cue("P-type silicon");
  const fTransistor = cue("a transistor");
  const fSourceDrain = cue("Source and the Drain");
  const fGlass = cue("glass insulator");
  const fGate = cue("called the Gate");
  const fZeroV = cue("zero volts on the Gate");
  const fApplyV = cue("positive voltage to the Gate");
  const fBridge = cue("glowing conductive bridge");
  const fDigitalOne = cue("digital one");
  const fNoMoving = cue("No mechanical lever");
  const len = cue.len;

  const build = useMemo(() => {
    return (_gl: unknown, envMap: import("three").Texture) => {
      const root = new Group();
      const stage = buildGroundedStage(envMap, "die", 0);
      root.add(stage.group);

      const metalTex = makeBrushedMetalTextures(210);
      const heroLight = new PointLight(PAL.signalHigh, 2.5, 16, 1.8);
      heroLight.position.set(0, 3.0, 2.2);
      root.add(heroLight);

      // =====================================================================
      // ACT 2A & 2B: 3D Silicon Crystal Lattice + Phosphorus (N) & Boron (P) Doping
      // =====================================================================
      const latticeGroup = new Group();
      latticeGroup.position.set(0, 1.8, 0);

      // 3x3x2 crystal lattice nodes (clean tetrahedral/cubic readable silicon array)
      const nodes: Vector3[] = [];
      const spacing = 1.25;
      for (let gx = -2; gx <= 2; gx++) {
        for (let gy = -1; gy <= 1; gy++) {
          for (let gz = -1; gz <= 0; gz++) {
            nodes.push(new Vector3(gx * spacing, gy * spacing, gz * spacing));
          }
        }
      }
      const centerIdx = nodes.findIndex(
        (v) => Math.abs(v.x) < 0.01 && Math.abs(v.y) < 0.01 && Math.abs(v.z) < 0.01,
      );

      const siAtomMat = makeSiliconMirrorMaterial(envMap, metalTex.roughMap);
      const atomGeo = new SphereGeometry(0.22, 20, 16);
      const siAtoms = new InstancedMesh(atomGeo, siAtomMat, nodes.length);
      siAtoms.castShadow = true;
      const m4 = new Matrix4();
      nodes.forEach((p, idx) => {
        m4.makeTranslation(p.x, p.y, p.z);
        siAtoms.setMatrixAt(idx, m4);
      });
      siAtoms.instanceMatrix.needsUpdate = true;
      latticeGroup.add(siAtoms);

      // Covalent bonds (rigid rods) + locked valence electron pairs
      const bondPairs: [Vector3, Vector3][] = [];
      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          if (nodes[i].distanceTo(nodes[j]) < spacing * 1.08) {
            bondPairs.push([nodes[i], nodes[j]]);
          }
        }
      }
      const bondGeo = new CylinderGeometry(0.036, 0.036, 1, 10);
      const bondMat = new MeshStandardMaterial({
        color: new Color("#9cb8dc"),
        emissive: new Color("#284a80"),
        emissiveIntensity: 0.45,
        roughness: 0.25,
        metalness: 0.55,
      });
      const bondInst = new InstancedMesh(bondGeo, bondMat, bondPairs.length);
      const upV = new Vector3(0, 1, 0);
      const dirV = new Vector3();
      const midV = new Vector3();
      const quat = new Quaternion();
      const sclV = new Vector3();
      bondPairs.forEach(([a, b], idx) => {
        midV.addVectors(a, b).multiplyScalar(0.5);
        dirV.subVectors(b, a);
        const l = dirV.length();
        quat.setFromUnitVectors(upV, dirV.clone().normalize());
        sclV.set(1, l, 1);
        m4.compose(midV, quat, sclV);
        bondInst.setMatrixAt(idx, m4);
      });
      bondInst.instanceMatrix.needsUpdate = true;
      latticeGroup.add(bondInst);

      // Bound valence electrons sitting mid-bond (strain slightly when cyan wave hits, rebound crimson!)
      const valGeo = new SphereGeometry(0.068, 12, 10);
      const valMat = makeElectronMaterial("#b6dcff", 1.5);
      const valElectrons = new InstancedMesh(valGeo, valMat, bondPairs.length);
      latticeGroup.add(valElectrons);

      // Sweeping cyan voltage test plane during 2A (proves rigid lattice blocks flow!)
      const pushWallMat = new MeshStandardMaterial({
        color: new Color(PAL.signalHigh),
        emissive: new Color(PAL.signalHigh),
        emissiveIntensity: 2.2,
        transparent: true,
        opacity: 0,
        depthWrite: false,
      });
      const pushWall = new Mesh(new CylinderGeometry(0.04, 0.04, 3.8, 12), pushWallMat);
      latticeGroup.add(pushWall);

      // Phosphorus Dopant Atom (emerald-teal, 5 valence electrons -> frees a roaming cyan 5th electron!)
      const phosAtom = new Mesh(
        new SphereGeometry(0.28, 22, 18),
        new MeshPhysicalMaterial({
          color: new Color("#19c79b"),
          emissive: new Color("#0c8f78"),
          emissiveIntensity: 1.4,
          roughness: 0.18,
          metalness: 0.35,
          clearcoat: 0.9,
          envMap,
        }),
      );
      phosAtom.visible = false;
      latticeGroup.add(phosAtom);

      const freeElectron = new Mesh(
        new SphereGeometry(0.115, 16, 12),
        makeElectronMaterial(PAL.signalHigh, 3.6),
      );
      freeElectron.visible = false;
      latticeGroup.add(freeElectron);

      // Boron Dopant Atom (cobalt-indigo -> 3 bonds -> glowing warm amber Hole socket!)
      const boronAtom = new Mesh(
        new SphereGeometry(0.28, 22, 18),
        new MeshPhysicalMaterial({
          color: new Color("#3c64d8"),
          emissive: new Color("#1c3ea8"),
          emissiveIntensity: 1.5,
          roughness: 0.2,
          metalness: 0.35,
          clearcoat: 0.9,
          envMap,
        }),
      );
      boronAtom.visible = false;
      latticeGroup.add(boronAtom);

      // Glowing amber hole ring + hopping electron demonstrating hole migration!
      const holeRing = new Mesh(
        new SphereGeometry(0.14, 18, 14),
        new MeshStandardMaterial({
          color: new Color(PAL.holeAmber),
          emissive: new Color(PAL.holeAmber),
          emissiveIntensity: 3.2,
          transparent: true,
          opacity: 0.85,
          wireframe: true,
        }),
      );
      holeRing.visible = false;
      latticeGroup.add(holeRing);

      const hopElectron = new Mesh(
        new SphereGeometry(0.095, 14, 12),
        makeElectronMaterial(PAL.signalHigh, 2.8),
      );
      hopElectron.visible = false;
      latticeGroup.add(hopElectron);

      root.add(latticeGroup);

      // =====================================================================
      // ACT 2C & 2D: Hero Isometric 3D MOSFET Cutaway (shared mosfet.ts rig!)
      // =====================================================================
      const mosfetWrap = new Group();
      const mosfet = buildMosfetRig(envMap, metalTex.roughMap, {
        scale: 1.25,
        seed: 202,
        withLight: true,
        electronCount: 44,
      });
      mosfetWrap.add(mosfet.group);

      // Warm amber P-type holes visible in front cutaway of the P-substrate:
      // when Gate +1V turns on, golden field repels these amber holes visibly downward!
      const nHoles = 14;
      const holeGeo = new SphereGeometry(0.068, 12, 10);
      const holeMat = new MeshStandardMaterial({
        color: new Color(PAL.holeAmber),
        emissive: new Color(PAL.holeAmber),
        emissiveIntensity: 2.1,
        roughness: 0.25,
      });
      const subHoles = new InstancedMesh(holeGeo, holeMat, nHoles);
      mosfetWrap.add(subHoles);

      mosfetWrap.visible = false;
      root.add(mosfetWrap);

      // ---- Smooth Cinema Camera Rig ----
      const camRig = rig([
        { at: 0, pos: orbit(new Vector3(0, 1.8, 0), 5.8, 1.4, -22), look: new Vector3(0, 1.8, 0), mm: 42 },
        { at: fDoping, pos: orbit(new Vector3(0, 1.8, 0), 4.6, 1.0, 16), look: new Vector3(0, 1.8, 0), mm: 46 },
        { at: fBoron, pos: orbit(new Vector3(0, 1.8, 0), 4.8, 1.2, -16), look: new Vector3(0, 1.8, 0), mm: 46 },
        { at: fTransistor, pos: orbit(new Vector3(0, 1.3, 0), 7.4, 3.2, -26), look: new Vector3(0, 1.25, 0), mm: 38 },
        { at: fGlass, pos: orbit(new Vector3(0, 1.45, 0), 6.2, 2.35, 14), look: new Vector3(0, 1.35, 0), mm: 42 },
        { at: fZeroV, pos: orbit(new Vector3(0, 1.35, 0), 5.6, 1.85, -10), look: new Vector3(-0.3, 1.25, 0), mm: 45 },
        { at: fApplyV + 18, pos: orbit(new Vector3(0, 1.35, 0), 5.2, 1.55, 8), look: new Vector3(0, 1.35, 0), mm: 48 },
        { at: fNoMoving, pos: orbit(new Vector3(0, 1.4, 0), 6.4, 2.45, 32), look: new Vector3(0, 1.35, 0), mm: 40 },
        { at: len, pos: orbit(new Vector3(0, 1.45, 0), 7.2, 2.9, 46), look: new Vector3(0, 1.3, 0), mm: 36 },
      ]);

      const tmpM = new Matrix4();

      const pose = (t: number, camera: import("three").PerspectiveCamera) => {
        const sh = shake(t, [
          { at: fApplyV + 12, amp: 0.45, len: 10 },
          { at: fBridge + 6, amp: 0.35, len: 8 },
        ]);
        aim(camera, camRig(t), sh);

        const inLattice = t < fTransistor - 6;
        latticeGroup.visible = inLattice;
        mosfetWrap.visible = !inLattice;

        if (inLattice) {
          // 2A: Voltage wave sweeps left->right; valence electrons strain slightly and snap back crimson!
          const waveP = easeInOut(seg(t, 28, fInsulator + 16));
          const waveX = mix(-3.2, 3.2, waveP);
          pushWall.visible = t < fDoping;
          pushWall.position.set(waveX, 0, 0.3);
          pushWallMat.opacity = Math.sin(waveP * Math.PI) * 0.55;

          const inPhos = t >= fPhos - 6 && t < fBoron - 6;
          const inBoron = t >= fBoron - 6;

          // Hide center Si atom when Phosphorus or Boron swaps in!
          if (centerIdx >= 0) {
            const pSwap = inPhos || inBoron ? 0.001 : 1;
            const cp = nodes[centerIdx];
            tmpM.makeScale(pSwap, pSwap, pSwap);
            tmpM.setPosition(cp.x, cp.y, cp.z);
            siAtoms.setMatrixAt(centerIdx, tmpM);
            siAtoms.instanceMatrix.needsUpdate = true;
          }

          // Pose valence electrons along bonds
          for (let i = 0; i < bondPairs.length; i++) {
            const [a, b] = bondPairs[i];
            const mx = (a.x + b.x) * 0.5;
            const my = (a.y + b.y) * 0.5;
            const mz = (a.z + b.z) * 0.5;
            const hit =
              t < fDoping ? Math.exp(-Math.pow((mx - waveX) / 0.75, 2)) : 0;
            // Strain slightly right then rebound back — never breaks free!
            tmpM.makeScale(1 + hit * 0.25, 1 + hit * 0.25, 1 + hit * 0.25);
            tmpM.setPosition(mx + hit * 0.14, my, mz);
            valElectrons.setMatrixAt(i, tmpM);
          }
          valElectrons.instanceMatrix.needsUpdate = true;
          valMat.emissive.set(
            t < fDoping && waveP > 0.15 && waveP < 0.85 ? PAL.signalLow : "#88c8ff",
          );

          // 2B-1: Phosphorus (N-type) drops into center & releases roaming 5th electron!
          phosAtom.visible = inPhos;
          freeElectron.visible = inPhos;
          if (inPhos) {
            const pDrop = easeOut(seg(t, fPhos - 4, fPhos + 22));
            phosAtom.position.set(0, mix(2.8, 0, pDrop), 0);
            const pRoam = easeInOut(seg(t, fPhos + 18, fBoron - 12));
            // Smooth monotonic escape path gliding freely through the crystal corridors
            freeElectron.position.set(
              mix(0.32, 2.75, pRoam),
              mix(0.28, -0.45, pRoam) + Math.sin(pRoam * Math.PI * 2) * 0.35,
              mix(0.2, 0.55, pRoam),
            );
            heroLight.color.set(PAL.signalHigh);
            heroLight.intensity = 4.2;
          }

          // 2B-2: Boron (P-type) drops into center & creates gliding amber hole as neighbor electrons hop left!
          boronAtom.visible = inBoron;
          holeRing.visible = inBoron;
          hopElectron.visible = inBoron;
          if (inBoron) {
            const pDrop = easeOut(seg(t, fBoron - 4, fBoron + 22));
            boronAtom.position.set(0, mix(2.8, 0, pDrop), 0);
            const pHop = easeInOut(seg(t, fBoron + 24, fTransistor - 14));
            // Step across 3 lattice hops: electron hops LEFT -> hole shifts RIGHT!
            const step = Math.min(2, Math.floor(pHop * 3));
            const frac = easeInOut((pHop * 3) - step);
            const holeX = (step * spacing) + (frac > 0.5 ? (frac - 0.5) * 2 * spacing : 0) - 0.62;
            const eFromX = (step + 1) * spacing - 0.62;
            const eToX = step * spacing - 0.62;
            holeRing.position.set(holeX, 0.08, 0.25);
            holeRing.rotation.y = t * 0.06;
            hopElectron.position.set(mix(eFromX, eToX, frac), 0.14 + Math.sin(frac * Math.PI) * 0.28, 0.25);
            heroLight.color.set(PAL.holeAmber);
            heroLight.intensity = 4.0;
          }

          if (!inPhos && !inBoron) {
            heroLight.color.set(PAL.signalHigh);
            heroLight.intensity = 2.6;
          }
        } else {
          // 2C & 2D: Hero Isometric 3D MOSFET
          const revW = easeOut(seg(t, fSourceDrain - 8, fSourceDrain + 28));
          const revO = easeOut(seg(t, fGlass - 8, fGlass + 24));
          const revG = easeOut(seg(t, fGate - 8, fGate + 24));

          // Gate state timeline:
          // - 0V (OFF) through fZeroV -> fApplyV
          // - Smoothly turns ON (+1V) at fApplyV -> stays ON through fDigitalOne -> fNoMoving
          // - Accelerating clean digital switches at fNoMoving -> len!
          let gateLevel = 0;
          if (t >= fApplyV && t < fNoMoving) {
            gateLevel = easeInOut(seg(t, fApplyV, fApplyV + 26));
          } else if (t >= fNoMoving) {
            // Monotonically accelerating switching demonstration (6 crisp cycles)
            const u = seg(t, fNoMoving, len - 6);
            const cycles = u * u * 14 + u * 2.5;
            const frac = cycles % 1;
            gateLevel = frac < 0.5 ? easeInOut(frac * 4) : 1 - easeInOut((frac - 0.5) * 4);
          }

          const flowPhase = Math.max(0, (t - fTransistor) / 30);
          mosfet.update({
            gateLevel,
            sourceLive: revW,
            flowPhase,
            revealWells: revW,
            revealOxide: revO,
            revealGate: revG,
            showField: easeOut(seg(t, fApplyV - 2, fApplyV + 22)),
          });

          // Amber P-type holes visible along front face of P-substrate —
          // visibly repelled downward when Gate +1V electric field pushes through oxide!
          for (let i = 0; i < nHoles; i++) {
            const x = ((i - (nHoles - 1) / 2) / ((nHoles - 1) / 2)) * 1.15;
            const baseY = 0.92 + (i % 2) * 0.18;
            const repelY = baseY - gateLevel * 0.56;
            tmpM.makeScale(1, 1, 1);
            tmpM.setPosition(x, repelY, 1.4);
            subHoles.setMatrixAt(i, tmpM);
          }
          subHoles.instanceMatrix.needsUpdate = true;

          heroLight.color.set(gateLevel > 0.4 ? PAL.signalHigh : PAL.signalGate);
          heroLight.intensity = 2.2 + gateLevel * 3.2;
        }
      };

      return { root, pose };
    };
  }, [
    fInsulator, fDoping, fPhos, fNType, fBoron, fPType,
    fTransistor, fSourceDrain, fGlass, fGate, fZeroV,
    fApplyV, fBridge, fDigitalOne, fNoMoving, len,
  ]);

  // Live HUD state for the MOSFET section
  const isGateOn =
    frame >= fApplyV + 10 &&
    (frame < fNoMoving || (((seg(frame, fNoMoving, len - 6) ** 2 * 14 + seg(frame, fNoMoving, len - 6) * 2.5) % 1) < 0.5));

  return (
    <AbsoluteFill>
      <Stage3D
        mood="die"
        bgColor={PAL.bgDie}
        fogDensity={0.022}
        exposure={0.86}
        build={build}
      >
        <CinemaLabel
          text="PURE SILICON LATTICE"
          sub="4 LOCKED BONDS · INSULATOR"
          color={C.cyan}
          from={8}
          to={fDoping - 6}
          position="top-left"
        />
        <CinemaLabel
          text="N-TYPE SILICON (PHOSPHORUS)"
          sub="+1 FREE ROAMING ELECTRON"
          color={C.cyan}
          from={fPhos}
          to={fBoron - 6}
          position="top-left"
        />
        <CinemaLabel
          text="P-TYPE SILICON (BORON)"
          sub="EMPTY ELECTRON HOLES"
          color={C.gold}
          from={fBoron}
          to={fTransistor - 6}
          position="top-left"
        />
        <CinemaLabel
          text="MOSFET TRANSISTOR"
          sub="P-BODY · N-SOURCE · N-DRAIN · GLASS OXIDE · GATE"
          color={C.cyan}
          from={fTransistor + 4}
          to={fNoMoving - 6}
          position="top-left"
        />
        <CinemaLabel
          text="ZERO MOVING PARTS"
          sub="BILLIONS OF SWITCHES PER SECOND"
          color={C.gold}
          from={fNoMoving}
          to={len - 8}
          position="top-left"
        />

        <BitStatusBar
          title="TRANSISTOR"
          items={[
            { label: "GATE", value: isGateOn ? "1" : "0" },
            { label: "CHANNEL", value: isGateOn ? "ON" : "OFF" },
            { label: "OUTPUT", value: isGateOn ? "1" : "0", highlight: true },
          ]}
          from={fZeroV - 6}
          to={len - 10}
        />
        <ChapterFade durationInFrames={len} fadeIn={12} fadeOut={12} />
      </Stage3D>
    </AbsoluteFill>
  );
};
