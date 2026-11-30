// Chapter 3: "Teaching Switches to Reason"
// Reuses Ch2's exact 3D MOSFET assembly on a grounded silicon die circuit floor:
//  3A. Transistor A's Drain snakes physically onto Transistor B's Gate (chain reaction)
//  3B. NOT Gate (Inverter): VDD top rail + narrow pull-up resistor + wide MOSFET draining to GND
//  3C. AND Gate: 2 identical 3D MOSFETs in SERIES along 1 copper highway -> (1,0)=0, (0,1)=0, (1,1)=1
//  3D. OR Gate: the EXACT SAME 2 MOSFETs physically slide out of series into PARALLEL tracks!
//  3E. Half Adder (1 + 1 = 10): Carry (1, gold) on LEFT, Sum (0, dark) on RIGHT!
import React, { useMemo } from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import {
  Color,
  CylinderGeometry,
  Group,
  Mesh,
  MeshPhysicalMaterial,
  MeshStandardMaterial,
  PointLight,
  Vector3,
} from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { C } from "../FiveHundredMileEmail/theme";
import { aim, orbit, rig } from "../kit/motion/camera";
import { Stage3D } from "./Stage3D";
import { BitStatusBar, ChapterFade, CinemaLabel } from "./hud";
import { buildMosfetRig } from "./mosfet";
import {
  PAL,
  buildCopperTrace,
  buildGroundedStage,
  easeInOut,
  easeOut,
  makeBrushedMetalTextures,
  mix,
  seg,
} from "./pbr";
import { makeSandCue } from "./timing";

export const Ch3LogicGates: React.FC = () => {
  const frame = useCurrentFrame();
  const cue = useMemo(() => makeSandCue("ch3"), []);

  const fNot = cue("NOT gate");
  const fNotZero = cue("Send in a zero");
  const fNotOne = cue("Send in a one");
  const fAnd = cue("in series");
  const fAndFirst = cue("only the first input");
  const fAndSecond = cue("only the second");
  const fAndBoth = cue("both one");
  const fOr = cue("parallel copper tracks");
  const fOrEnergize = cue("Energize input A");
  const fExtra = cue("something extraordinary");
  const fFeed = cue("one plus one");
  const fCarry = cue("carry bit");
  const fArith = cue("did arithmetic");
  const len = cue.len;

  const build = useMemo(() => {
    return (_gl: unknown, envMap: import("three").Texture) => {
      const root = new Group();
      const stage = buildGroundedStage(envMap, "die", 0);
      root.add(stage.group);

      const metalTex = makeBrushedMetalTextures(310);
      const boardLight = new PointLight(PAL.signalHigh, 2.5, 22, 1.7);
      boardLight.position.set(0, 4.2, 2.6);
      root.add(boardLight);

      // Helper: glowing 3D cylindrical indicator beacon pad for live Output / Carry / Sum
      const makeBeacon = (pos: [number, number, number], r = 0.52) => {
        const g = new Group();
        g.position.set(pos[0], pos[1], pos[2]);
        const ring = new Mesh(
          new CylinderGeometry(r + 0.1, r + 0.14, 0.24, 32),
          new MeshPhysicalMaterial({
            color: new Color("#1c2538"),
            metalness: 0.8,
            roughness: 0.25,
            envMap,
          }),
        );
        ring.position.y = 0.12;
        const lensMat = new MeshStandardMaterial({
          color: new Color("#202d44"),
          emissive: new Color(PAL.signalHigh),
          emissiveIntensity: 0,
          roughness: 0.16,
          metalness: 0.2,
        });
        const lens = new Mesh(new CylinderGeometry(r, r, 0.28, 32), lensMat);
        lens.position.y = 0.16;
        g.add(ring, lens);
        const setLit = (v: number, hex = PAL.signalHigh) => {
          lensMat.emissive.set(hex);
          lensMat.emissiveIntensity = v * 1.15;
          lensMat.color.set(v > 0.35 ? hex : "#1b2436");
        };
        return { group: g, setLit };
      };

      // =====================================================================
      // ACT 3A: Transistor A Output -> Transistor B Gate Cascade
      // =====================================================================
      const act3A = new Group();
      const tA = buildMosfetRig(envMap, metalTex.roughMap, { scale: 0.72, seed: 301, withLight: true, electronCount: 28 });
      tA.group.position.set(-2.5, 0, 0);
      const tB = buildMosfetRig(envMap, metalTex.roughMap, { scale: 0.72, seed: 302, withLight: true, electronCount: 28 });
      tB.group.position.set(2.5, 0, 0);
      act3A.add(tA.group, tB.group);

      // Copper bridge snaking from A's Drain (-2.5 + 1.12) straight onto B's Gate (2.5, z=-0.42)!
      const trAIn = buildCopperTrace([-5.6, 1.24, 0], [-3.6, 1.24, 0], 0.24, 0.14, envMap, metalTex.roughMap);
      const trAGate = buildCopperTrace([-2.5, 1.56, -2.2], [-2.5, 1.56, -0.42], 0.2, 0.14, envMap, metalTex.roughMap);
      const trLink1 = buildCopperTrace([-1.38, 1.24, 0], [0.55, 1.24, 0], 0.24, 0.14, envMap, metalTex.roughMap);
      const trLink2 = buildCopperTrace([0.55, 1.56, 0], [0.55, 1.56, -0.42], 0.24, 0.44, envMap, metalTex.roughMap);
      const trLink3 = buildCopperTrace([0.55, 1.56, -0.42], [2.5, 1.56, -0.42], 0.22, 0.14, envMap, metalTex.roughMap);
      const trBSrc = buildCopperTrace([1.38, 1.24, 1.6], [1.38, 1.24, 0], 0.24, 0.14, envMap, metalTex.roughMap);
      const trBOut = buildCopperTrace([3.62, 1.24, 0], [5.8, 1.24, 0], 0.26, 0.14, envMap, metalTex.roughMap);
      const beacon3A = makeBeacon([6.1, 0, 0], 0.48);
      act3A.add(trAIn.mesh, trAGate.mesh, trLink1.mesh, trLink2.mesh, trLink3.mesh, trBSrc.mesh, trBOut.mesh, beacon3A.group);
      root.add(act3A);

      // =====================================================================
      // ACT 3B: NOT Gate (Inverter) — Top VDD Rail + Narrow Pull-Up + Wide MOSFET to Ground Sink
      // =====================================================================
      const act3B = new Group();
      const tNot = buildMosfetRig(envMap, metalTex.roughMap, { scale: 0.85, seed: 303, withLight: true, electronCount: 34 });
      // Rotate so current drains cleanly forward (+Z toward dark Ground sink)
      tNot.group.rotation.y = -Math.PI / 2;
      tNot.group.position.set(0, 0, 0.9);
      act3B.add(tNot.group);

      // Top glowing VDD power rail (-Z back) -> narrow pull-up resistor -> central Output junction -> right Output bar
      const vddBar = buildCopperTrace([-2.8, 1.46, -2.8], [2.8, 1.46, -2.8], 0.34, 0.22, envMap, metalTex.roughMap);
      // Narrow pull-up resistor neck (Picker recommendation: narrow fill vs wide drain!)
      const pullUp = buildCopperTrace([0, 1.46, -2.7], [0, 1.46, -0.45], 0.12, 0.12, envMap, metalTex.roughMap);
      const resBody = new Mesh(
        new RoundedBoxGeometry(0.32, 0.26, 0.72, 2, 0.04),
        new MeshPhysicalMaterial({ color: new Color("#3a4b68"), roughness: 0.35, metalness: 0.4, envMap }),
      );
      resBody.position.set(0, 1.48, -1.65);
      // Horizontal Output bar jutting right from junction (0, 1.46, -0.42)
      const notOutBar = buildCopperTrace([0, 1.46, -0.42], [4.2, 1.46, -0.42], 0.3, 0.16, envMap, metalTex.roughMap);
      // Gate input feed from left (-3.6 -> Gate)
      const notGateIn = buildCopperTrace([-3.8, 1.85, 0.9], [0.48, 1.85, 0.9], 0.22, 0.14, envMap, metalTex.roughMap);
      // Dark obsidian Ground sink at front (+Z)
      const gndDrain = buildCopperTrace([0, 1.46, 2.22], [0, 0.35, 3.3], 0.34, 0.18, envMap, metalTex.roughMap);
      const gndSink = new Mesh(
        new CylinderGeometry(0.92, 1.05, 0.22, 32),
        new MeshStandardMaterial({ color: new Color("#090b12"), roughness: 0.7, metalness: 0.3 }),
      );
      gndSink.position.set(0, 0.11, 3.45);
      const beaconNot = makeBeacon([4.2, 0, -0.42], 0.56);
      const notOutDropMat = new MeshPhysicalMaterial({
        color: new Color("#a85f38"),
        emissive: new Color(PAL.signalHigh),
        emissiveIntensity: 0,
        metalness: 0.85,
        roughness: 0.22,
        envMap,
      });
      const notOutDrop = new Mesh(
        new CylinderGeometry(0.14, 0.16, 1.32, 16),
        notOutDropMat,
      );
      notOutDrop.position.set(4.2, 0.8, -0.42);
      act3B.add(vddBar.mesh, pullUp.mesh, resBody, notOutBar.mesh, notOutDrop, notGateIn.mesh, gndDrain.mesh, gndSink, beaconNot.group);
      act3B.visible = false;
      root.add(act3B);

      // =====================================================================
      // ACT 3C & 3D: Two Morphing MOSFETs — SERIES (AND Gate) -> Slide Apart to PARALLEL (OR Gate)!
      // =====================================================================
      const act3CD = new Group();
      const t1 = buildMosfetRig(envMap, metalTex.roughMap, { scale: 0.72, seed: 304, withLight: true, electronCount: 28 });
      const t2 = buildMosfetRig(envMap, metalTex.roughMap, { scale: 0.72, seed: 305, withLight: true, electronCount: 28 });
      act3CD.add(t1.group, t2.group);

      // Series tracks (AND)
      const serGroup = new Group();
      const serIn = buildCopperTrace([-5.6, 1.24, 0], [-3.42, 1.24, 0], 0.28, 0.16, envMap, metalTex.roughMap);
      const serMid = buildCopperTrace([-1.18, 1.24, 0], [1.18, 1.24, 0], 0.28, 0.16, envMap, metalTex.roughMap);
      const serOut = buildCopperTrace([3.42, 1.24, 0], [5.6, 1.24, 0], 0.28, 0.16, envMap, metalTex.roughMap);
      const serGA = buildCopperTrace([-2.3, 1.56, -2.4], [-2.3, 1.56, -0.42], 0.2, 0.14, envMap, metalTex.roughMap);
      const serGB = buildCopperTrace([2.3, 1.56, -2.4], [2.3, 1.56, -0.42], 0.2, 0.14, envMap, metalTex.roughMap);
      serGroup.add(serIn.mesh, serMid.mesh, serOut.mesh, serGA.mesh, serGB.mesh);
      act3CD.add(serGroup);

      // Parallel fork tracks (OR)
      const parGroup = new Group();
      const parTrunkIn = buildCopperTrace([-5.6, 1.24, 0], [-3.1, 1.24, 0], 0.28, 0.16, envMap, metalTex.roughMap);
      const parSplitA = buildCopperTrace([-3.1, 1.24, 0], [-3.1, 1.24, -1.65], 0.26, 0.16, envMap, metalTex.roughMap);
      const parSplitB = buildCopperTrace([-3.1, 1.24, 0], [-3.1, 1.24, 1.65], 0.26, 0.16, envMap, metalTex.roughMap);
      const parAIn = buildCopperTrace([-3.1, 1.24, -1.65], [-1.12, 1.24, -1.65], 0.26, 0.16, envMap, metalTex.roughMap);
      const parBIn = buildCopperTrace([-3.1, 1.24, 1.65], [-1.12, 1.24, 1.65], 0.26, 0.16, envMap, metalTex.roughMap);
      const parAOut = buildCopperTrace([1.12, 1.24, -1.65], [3.1, 1.24, -1.65], 0.26, 0.16, envMap, metalTex.roughMap);
      const parBOut = buildCopperTrace([1.12, 1.24, 1.65], [3.1, 1.24, 1.65], 0.26, 0.16, envMap, metalTex.roughMap);
      const parJoinA = buildCopperTrace([3.1, 1.24, -1.65], [3.1, 1.24, 0], 0.26, 0.16, envMap, metalTex.roughMap);
      const parJoinB = buildCopperTrace([3.1, 1.24, 1.65], [3.1, 1.24, 0], 0.26, 0.16, envMap, metalTex.roughMap);
      const parTrunkOut = buildCopperTrace([3.1, 1.24, 0], [5.6, 1.24, 0], 0.28, 0.16, envMap, metalTex.roughMap);
      parGroup.add(
        parTrunkIn.mesh, parSplitA.mesh, parSplitB.mesh,
        parAIn.mesh, parBIn.mesh, parAOut.mesh, parBOut.mesh,
        parJoinA.mesh, parJoinB.mesh, parTrunkOut.mesh,
      );
      parGroup.visible = false;
      act3CD.add(parGroup);

      const beaconCD = makeBeacon([6.0, 0, 0], 0.56);
      act3CD.add(beaconCD.group);
      act3CD.visible = false;
      root.add(act3CD);

      // =====================================================================
      // ACT 3E: Half Adder (1 + 1 = 10 -> CARRY=1 on LEFT, SUM=0 on RIGHT!)
      // =====================================================================
      const act3E = new Group();
      // Grounded recessed Silicon Logic Blocks: Left = AND (CARRY), Right = XOR (SUM)
      const blockMat = new MeshPhysicalMaterial({
        color: new Color("#15233e"),
        roughness: 0.28,
        metalness: 0.45,
        clearcoat: 0.65,
        envMap,
      });
      const carryHousing = new Mesh(new RoundedBoxGeometry(3.2, 0.55, 2.2, 3, 0.06), blockMat);
      carryHousing.position.set(-2.2, 0.28, -0.3);
      carryHousing.castShadow = true;
      const sumHousing = new Mesh(new RoundedBoxGeometry(3.2, 0.55, 2.2, 3, 0.06), blockMat);
      sumHousing.position.set(2.2, 0.28, -0.3);
      sumHousing.castShadow = true;
      act3E.add(carryHousing, sumHousing);

      // Actual micro-MOSFETs mounted atop each block
      const haCarry1 = buildMosfetRig(envMap, metalTex.roughMap, { scale: 0.42, seed: 311, electronCount: 16 });
      haCarry1.group.position.set(-2.95, 0.55, -0.3);
      const haCarry2 = buildMosfetRig(envMap, metalTex.roughMap, { scale: 0.42, seed: 312, electronCount: 16 });
      haCarry2.group.position.set(-1.45, 0.55, -0.3);
      const haSum1 = buildMosfetRig(envMap, metalTex.roughMap, { scale: 0.42, seed: 313, electronCount: 16 });
      haSum1.group.position.set(1.45, 0.55, -0.3);
      const haSumNot = buildMosfetRig(envMap, metalTex.roughMap, { scale: 0.42, seed: 314, electronCount: 16 });
      haSumNot.group.position.set(2.95, 0.55, -0.3);
      act3E.add(haCarry1.group, haCarry2.group, haSum1.group, haSumNot.group);

      // Input rails (A=1 and B=1 arriving from back -Z, forking into Carry AND and Sum XOR)
      const haInA = buildCopperTrace([-1.8, 0.68, -4.4], [-1.8, 0.68, -1.6], 0.24, 0.14, envMap, metalTex.roughMap);
      const haInB = buildCopperTrace([1.8, 0.68, -4.4], [1.8, 0.68, -1.6], 0.24, 0.14, envMap, metalTex.roughMap);
      const haBusA = buildCopperTrace([-2.95, 0.68, -1.6], [2.2, 0.68, -1.6], 0.2, 0.12, envMap, metalTex.roughMap);
      const haBusB = buildCopperTrace([-1.45, 0.68, -1.95], [2.95, 0.68, -1.95], 0.2, 0.12, envMap, metalTex.roughMap);
      // Carry tap crossing from Carry AND -> cutting Sum XOR dark (Picker insight!)
      const haCancelTap = buildCopperTrace([-0.6, 0.85, 0.55], [2.95, 0.85, 0.55], 0.18, 0.12, envMap, metalTex.roughMap);
      // Outputs: CARRY (Left, x=-2.2) = 1 (gold!), SUM (Right, x=+2.2) = 0 (dark!)
      const haCarryOut = buildCopperTrace([-2.2, 0.68, 0.8], [-2.2, 0.68, 2.7], 0.34, 0.18, envMap, metalTex.roughMap);
      const haSumOut = buildCopperTrace([2.2, 0.68, 0.8], [2.2, 0.68, 2.7], 0.34, 0.18, envMap, metalTex.roughMap);

      const beaconCarry = makeBeacon([-2.2, 0, 3.2], 0.68); // LEFT = 1
      const beaconSum = makeBeacon([2.2, 0, 3.2], 0.68); // RIGHT = 0
      act3E.add(
        haInA.mesh, haInB.mesh, haBusA.mesh, haBusB.mesh,
        haCancelTap.mesh, haCarryOut.mesh, haSumOut.mesh,
        beaconCarry.group, beaconSum.group,
      );
      act3E.visible = false;
      root.add(act3E);

      // ---- Smooth Cinema Camera Rig ----
      const camRig = rig([
        { at: 0, pos: orbit(new Vector3(0, 1.1, 0), 9.2, 4.4, -18), look: new Vector3(0.4, 1.0, 0), mm: 38 },
        { at: fNot - 6, pos: orbit(new Vector3(0, 1.1, 0), 8.2, 3.8, 16), look: new Vector3(0.5, 1.0, 0), mm: 40 },
        { at: fNot + 8, pos: orbit(new Vector3(0.5, 1.2, 0.4), 7.8, 4.6, -24), look: new Vector3(0.6, 1.0, 0.2), mm: 38 },
        { at: fNotOne + 20, pos: orbit(new Vector3(0.5, 1.2, 0.4), 7.2, 4.0, 18), look: new Vector3(0.6, 1.0, 0.4), mm: 40 },
        { at: fAnd + 6, pos: orbit(new Vector3(0, 1.1, 0), 9.6, 4.8, -16), look: new Vector3(0.2, 1.0, 0), mm: 36 },
        { at: fAndBoth + 16, pos: orbit(new Vector3(0, 1.1, 0), 8.6, 4.2, 12), look: new Vector3(0.3, 1.0, 0), mm: 38 },
        { at: fOr + 10, pos: orbit(new Vector3(0, 1.1, 0), 9.8, 5.4, -10), look: new Vector3(0.2, 1.0, 0), mm: 36 },
        { at: fExtra, pos: orbit(new Vector3(0, 1.0, 0.2), 9.4, 5.8, -12), look: new Vector3(0, 0.7, 0.4), mm: 38 },
        { at: fArith, pos: orbit(new Vector3(0, 1.0, 0.4), 8.4, 5.2, 14), look: new Vector3(0, 0.7, 0.8), mm: 40 },
        { at: len, pos: orbit(new Vector3(0, 1.0, 0.4), 8.8, 5.5, 22), look: new Vector3(0, 0.7, 0.8), mm: 38 },
      ]);

      const pose = (t: number, camera: import("three").PerspectiveCamera) => {
        aim(camera, camRig(t));

        const in3A = t < fNot;
        const in3B = t >= fNot && t < fAnd;
        const in3CD = t >= fAnd && t < fExtra;
        const in3E = t >= fExtra;

        act3A.visible = in3A;
        act3B.visible = in3B;
        act3CD.visible = in3CD;
        act3E.visible = in3E;

        const flow = t / 30;

        // ---- 3A: Cascade A -> B ----
        if (in3A) {
          const pA = easeInOut(seg(t, 24, 65));
          const pB = easeInOut(seg(t, 72, 118));
          tA.update({ gateLevel: pA, sourceLive: 1, flowPhase: flow });
          tB.update({ gateLevel: pB, sourceLive: 1, flowPhase: flow });
          trAIn.setActive(1, PAL.signalHigh);
          trAGate.setActive(pA, PAL.signalGate);
          trLink1.setActive(pA, PAL.signalHigh);
          trLink2.setActive(pA, PAL.signalGate);
          trLink3.setActive(pB, PAL.signalGate);
          trBSrc.setActive(1, PAL.signalHigh);
          trBOut.setActive(pB, PAL.signalHigh);
          beacon3A.setLit(pB, PAL.signalHigh);
          boardLight.color.set(PAL.signalHigh);
          boardLight.intensity = 2.4 + pB * 2.5;
        }

        // ---- 3B: NOT Gate (Inverter) ----
        if (in3B) {
          const inp = easeInOut(seg(t, fNotOne - 4, fNotOne + 22));
          const out = 1 - inp;
          tNot.update({ gateLevel: inp, sourceLive: 1, flowPhase: flow });
          vddBar.setActive(1, PAL.signalHigh);
          pullUp.setActive(0.7, PAL.signalHigh);
          notGateIn.setActive(inp, PAL.signalGate);
          notOutBar.setActive(out, PAL.signalHigh);
          notOutDropMat.emissiveIntensity = out * 0.68;
          notOutDropMat.color.set(out > 0.35 ? PAL.signalHigh : "#a85f38");
          gndDrain.setActive(inp, PAL.signalLow);
          beaconNot.setLit(out, PAL.signalHigh);
          boardLight.color.set(out > 0.5 ? PAL.signalHigh : PAL.signalLow);
          boardLight.intensity = 2.6 + out * 2.0;
        }

        // ---- 3C (AND Series) morphing seamlessly into 3D (OR Parallel) ----
        if (in3CD) {
          const pMorph = easeInOut(seg(t, fOr - 16, fOr + 24));
          const isOr = pMorph > 0.5;
          serGroup.visible = pMorph < 0.45;
          parGroup.visible = pMorph >= 0.45;

          // Physical slide from Series (-2.3, 0) & (+2.3, 0) -> Parallel (0, -1.65) & (0, +1.65)!
          t1.group.position.set(mix(-2.3, 0, pMorph), 0, mix(0, -1.65, pMorph));
          t2.group.position.set(mix(2.3, 0, pMorph), 0, mix(0, 1.65, pMorph));

          let gA = 0;
          let gB = 0;
          if (!isOr) {
            // AND Gate tests: (1,0) -> (0,1) -> (1,1)
            if (t >= fAndFirst && t < fAndSecond) {
              gA = easeInOut(seg(t, fAndFirst, fAndFirst + 16));
              gB = 0;
            } else if (t >= fAndSecond && t < fAndBoth) {
              gA = 0;
              gB = easeInOut(seg(t, fAndSecond, fAndSecond + 16));
            } else if (t >= fAndBoth) {
              gA = easeInOut(seg(t, fAndBoth - 6, fAndBoth + 14));
              gB = easeInOut(seg(t, fAndBoth - 2, fAndBoth + 18));
            }
            const midLive = gA;
            const outLive = gA * gB;
            t1.update({ gateLevel: gA, sourceLive: 1, flowPhase: flow });
            t2.update({ gateLevel: gB, sourceLive: midLive, flowPhase: flow });
            serIn.setActive(1, PAL.signalHigh);
            serMid.setActive(midLive, PAL.signalHigh);
            serOut.setActive(outLive, PAL.signalHigh);
            serGA.setActive(gA, PAL.signalGate);
            serGB.setActive(gB, PAL.signalGate);
            beaconCD.setLit(outLive, PAL.signalHigh);
            boardLight.color.set(outLive > 0.4 ? PAL.signalHigh : PAL.signalGate);
            boardLight.intensity = 2.4 + outLive * 3.0;
          } else {
            // OR Gate tests: (1,0) -> (0,1) -> (1,1)
            const orDur = Math.max(30, fExtra - fOrEnergize);
            const u = seg(t, fOrEnergize, fExtra - 8);
            if (u < 0.34) {
              gA = easeOut(u / 0.14);
              gB = 0;
            } else if (u < 0.67) {
              gA = 0;
              gB = easeOut((u - 0.34) / 0.14);
            } else {
              gA = easeOut((u - 0.67) / 0.12);
              gB = easeOut((u - 0.67) / 0.12);
            }
            const outLive = Math.max(gA, gB);
            t1.update({ gateLevel: gA, sourceLive: 1, flowPhase: flow });
            t2.update({ gateLevel: gB, sourceLive: 1, flowPhase: flow });
            parTrunkIn.setActive(1, PAL.signalHigh);
            parSplitA.setActive(1, PAL.signalHigh);
            parSplitB.setActive(1, PAL.signalHigh);
            parAIn.setActive(1, PAL.signalHigh);
            parBIn.setActive(1, PAL.signalHigh);
            parAOut.setActive(gA, PAL.signalHigh);
            parBOut.setActive(gB, PAL.signalHigh);
            parJoinA.setActive(gA, PAL.signalHigh);
            parJoinB.setActive(gB, PAL.signalHigh);
            parTrunkOut.setActive(outLive, PAL.signalHigh);
            beaconCD.setLit(outLive, PAL.signalHigh);
            boardLight.color.set(PAL.signalHigh);
            boardLight.intensity = 2.5 + outLive * 2.8 + orDur * 0;
          }
        }

        // ---- 3E: Half Adder (1 + 1 = 1 0) ----
        if (in3E) {
          const pFeed = easeInOut(seg(t, fFeed - 6, fFeed + 24));
          const pCarry = easeInOut(seg(t, fCarry - 12, fCarry + 18));
          const sumBrief = pFeed * (1 - pCarry);

          haInA.setActive(pFeed, PAL.signalHigh);
          haInB.setActive(pFeed, PAL.signalHigh);
          haBusA.setActive(pFeed, PAL.signalHigh);
          haBusB.setActive(pFeed, PAL.signalHigh);

          haCarry1.update({ gateLevel: pFeed, sourceLive: pFeed, flowPhase: flow });
          haCarry2.update({ gateLevel: pFeed, sourceLive: pFeed, flowPhase: flow });
          haSum1.update({ gateLevel: pFeed, sourceLive: pFeed, flowPhase: flow });
          // Carry tap shuts Sum off!
          haSumNot.update({ gateLevel: pCarry, sourceLive: pFeed, flowPhase: flow });

          haCancelTap.setActive(pCarry, PAL.signalGate);
          haCarryOut.setActive(pCarry, PAL.signalGate);
          haSumOut.setActive(sumBrief * 0.45, PAL.signalHigh);

          beaconCarry.setLit(pCarry, PAL.signalGate); // LEFT = 1
          beaconSum.setLit(sumBrief * 0.3, PAL.signalHigh); // RIGHT = 0 (cancelled dark!)
          boardLight.color.set(PAL.signalGate);
          boardLight.intensity = 2.6 + pCarry * 3.2;
        }
      };

      return { root, pose };
    };
  }, [
    fNot, fNotZero, fNotOne, fAnd, fAndFirst, fAndSecond, fAndBoth,
    fOr, fOrEnergize, fExtra, fFeed, fCarry, fArith, len,
  ]);

  // Dynamic HUD BitStatusBar state
  const notInputIsOne = frame >= fNotOne + 4;
  const andA =
    (frame >= fAndFirst + 4 && frame < fAndSecond) || frame >= fAndBoth;
  const andB = frame >= fAndSecond + 4;
  const orU = seg(frame, fOrEnergize, fExtra - 8);
  const orA = orU < 0.34 || orU >= 0.67;
  const orB = orU >= 0.34;

  return (
    <AbsoluteFill>
      <Stage3D
        mood="die"
        bgColor={PAL.bgDie}
        fogDensity={0.018}
        exposure={0.86}
        build={build}
      >
        <CinemaLabel
          text="TRANSISTOR CHAIN"
          sub="OUTPUT A DRIVES GATE B"
          color={C.cyan}
          from={8}
          to={fNot - 8}
          position="top-left"
        />
        <CinemaLabel
          text="NOT GATE (INVERTER)"
          sub="FLIPS TRUTH UPSIDE DOWN"
          color={C.gold}
          from={fNot + 4}
          to={fAnd - 8}
          position="top-left"
        />
        <CinemaLabel
          text="AND GATE · SERIES"
          sub="BOTH BRIDGES MUST OPEN"
          color={C.cyan}
          from={fAnd + 4}
          to={fOr - 8}
          position="top-left"
        />
        <CinemaLabel
          text="OR GATE · PARALLEL"
          sub="EITHER HIGHWAY CONDUCTS"
          color={C.cyan}
          from={fOr + 4}
          to={fExtra - 8}
          position="top-left"
        />
        <CinemaLabel
          text="BINARY HALF ADDER"
          sub="1 + 1 = 10 (BINARY TWO)"
          color={C.gold}
          from={fExtra + 4}
          to={len - 8}
          position="top-left"
        />

        {/* Dynamic Live Truth Bars */}
        <BitStatusBar
          title="NOT GATE"
          items={[
            { label: "IN", value: notInputIsOne ? "1" : "0" },
            { label: "OUT", value: notInputIsOne ? "0" : "1", highlight: true },
          ]}
          from={fNotZero - 8}
          to={fAnd - 8}
        />
        <BitStatusBar
          title="AND GATE"
          items={[
            { label: "A", value: andA ? "1" : "0" },
            { label: "B", value: andB ? "1" : "0" },
            { label: "OUT", value: andA && andB ? "1" : "0", highlight: true },
          ]}
          from={fAndFirst - 6}
          to={fOr - 10}
        />
        <BitStatusBar
          title="OR GATE"
          items={[
            { label: "A", value: orA ? "1" : "0" },
            { label: "B", value: orB ? "1" : "0" },
            { label: "OUT", value: orA || orB ? "1" : "0", highlight: true },
          ]}
          from={fOrEnergize - 4}
          to={fExtra - 10}
        />
        <BitStatusBar
          title="1 + 1 ="
          items={[
            { label: "CARRY", value: frame >= fCarry - 4 ? "1" : "0", highlight: true },
            { label: "SUM", value: "0", highlight: true },
          ]}
          from={fFeed}
          to={len - 8}
        />

        <ChapterFade durationInFrames={len} fadeIn={12} fadeOut={12} />
      </Stage3D>
    </AbsoluteFill>
  );
};
