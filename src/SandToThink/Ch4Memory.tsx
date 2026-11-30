// Chapter 4: "How Sand Remembers"
//  4A. Fatal Catch: Voltage probes lift off the Half Adder -> glowing 1 0 collapses into dead dark rock
//  4B. Cross-Coupled NOT-Gate Loop (powered by continuous VDD rails): pulse 1 -> half-cyan / half-dark
//      ring locks itself -> external input probe physically retracts away, bit stays trapped!
//  4C. 6T SRAM Overwrite: two flanking gold Access Transistors open -> wider/brighter WRITE 0 pulse
//      overpowers the hold, snapping the loop 180 degrees to the opposite locked state -> seals shut!
//  4D. Rapid geometric pullback into a vast twinkling 16x16 SRAM memory checkerboard + LikePromptToast!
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
  TorusGeometry,
  Vector3,
} from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { C } from "../FiveHundredMileEmail/theme";
import { aim, orbit, rig, shake } from "../kit/motion/camera";
import { Stage3D } from "./Stage3D";
import {
  BitStatusBar,
  ChapterFade,
  CinemaLabel,
  LikePromptToast,
} from "./hud";
import { buildMosfetRig } from "./mosfet";
import {
  PAL,
  buildCopperTrace,
  buildGroundedStage,
  clamp01,
  easeInOut,
  easeOut,
  makeBrushedMetalTextures,
  makeCopperMaterial,
  mix,
  mulberry32,
  seg,
} from "./pbr";
import { makeSandCue } from "./timing";

export const Ch4Memory: React.FC = () => {
  const frame = useCurrentFrame();
  const cue = useMemo(() => makeSandCue("ch4"), []);

  const fRemove = cue("remove the input voltage");
  const fMemory = cue("needs memory");
  const fTwoNot = cue("two NOT gates");
  const fPulseOne = cue("pulse a one");
  const fDisconnect = cue("disconnect the input");
  const fChange = cue("change that memory");
  const fAccess = cue("access switches");
  const fSnap = cue("snapping the entire circuit");
  const fSram = cue("SRAM memory cell");
  const fStack = cue("Stack millions");
  const len = cue.len;

  const build = useMemo(() => {
    return (_gl: unknown, envMap: import("three").Texture) => {
      const root = new Group();
      const stage = buildGroundedStage(envMap, "die", 0);
      root.add(stage.group);

      const metalTex = makeBrushedMetalTextures(410);
      const rand = mulberry32(411);
      const memLight = new PointLight(PAL.signalHigh, 3.0, 22, 1.7);
      memLight.position.set(0, 4.2, 2.2);
      root.add(memLight);

      // =====================================================================
      // ACT 4A: Amnesia — Probes Lift Off Half Adder -> 1 0 Vanishes Dark
      // =====================================================================
      const act4A = new Group();
      const adderBase = new Mesh(
        new RoundedBoxGeometry(6.8, 0.45, 3.2, 3, 0.06),
        new MeshPhysicalMaterial({
          color: new Color("#15233e"),
          roughness: 0.3,
          metalness: 0.45,
          envMap,
        }),
      );
      adderBase.position.set(0, 0.22, 0);
      act4A.add(adderBase);

      const fadeTraceL = buildCopperTrace([-2.0, 0.52, -1.6], [-2.0, 0.52, 2.4], 0.32, 0.16, envMap, metalTex.roughMap);
      const fadeTraceR = buildCopperTrace([2.0, 0.52, -1.6], [2.0, 0.52, 2.4], 0.32, 0.16, envMap, metalTex.roughMap);
      const fadeCross = buildCopperTrace([-2.0, 0.52, 0.0], [2.0, 0.52, 0.0], 0.22, 0.14, envMap, metalTex.roughMap);
      act4A.add(fadeTraceL.mesh, fadeTraceR.mesh, fadeCross.mesh);

      // Twin physical brass needle probes that lift smoothly off the input pads!
      const probeMat = makeCopperMaterial(envMap, metalTex.roughMap, true);
      const probeL = new Mesh(new CylinderGeometry(0.11, 0.04, 2.4, 20), probeMat);
      const probeR = new Mesh(new CylinderGeometry(0.11, 0.04, 2.4, 20), probeMat);
      act4A.add(probeL, probeR);

      // Glowing Carry beacon (1) that dies out into cold slate
      const carryMat = new MeshStandardMaterial({
        color: new Color(PAL.signalGate),
        emissive: new Color(PAL.signalGate),
        emissiveIntensity: 3.0,
        roughness: 0.18,
      });
      const carryPad = new Mesh(new CylinderGeometry(0.68, 0.72, 0.28, 32), carryMat);
      carryPad.position.set(-2.0, 0.18, 2.8);
      const sumPad = new Mesh(
        new CylinderGeometry(0.68, 0.72, 0.28, 32),
        new MeshStandardMaterial({ color: new Color("#192233"), roughness: 0.35 }),
      );
      sumPad.position.set(2.0, 0.18, 2.8);
      act4A.add(carryPad, sumPad);
      root.add(act4A);

      // =====================================================================
      // ACT 4B & 4C: Powered Cross-Coupled NOT-Gate Ring + 2 Gold Access Switches (6T SRAM!)
      // =====================================================================
      const act4BC = new Group();
      // Left Inverter (Inverter 1) & Right Inverter (Inverter 2) facing each other across the memory ring
      const inv1 = buildMosfetRig(envMap, metalTex.roughMap, { scale: 0.68, seed: 421, withLight: true, electronCount: 26 });
      inv1.group.position.set(-2.2, 0, 0);
      inv1.group.rotation.y = Math.PI / 2;

      const inv2 = buildMosfetRig(envMap, metalTex.roughMap, { scale: 0.68, seed: 422, withLight: true, electronCount: 26 });
      inv2.group.position.set(2.2, 0, 0);
      inv2.group.rotation.y = -Math.PI / 2;
      act4BC.add(inv1.group, inv2.group);

      // Continuous overhead VDD power rail + true vertical copper drop pillars into BOTH inverters!
      const vddRail = buildCopperTrace([-3.8, 2.45, -1.9], [3.8, 2.45, -1.9], 0.26, 0.18, envMap, metalTex.roughMap);
      vddRail.setActive(0.75, PAL.signalGate);
      const vddMat = makeCopperMaterial(envMap, metalTex.roughMap, true);
      vddMat.emissive = new Color(PAL.signalGate);
      vddMat.emissiveIntensity = 0.55;
      const vddPostL = new Mesh(new CylinderGeometry(0.11, 0.11, 1.45, 16), vddMat);
      vddPostL.position.set(-2.2, 1.72, -1.9);
      const vddPostR = new Mesh(new CylinderGeometry(0.11, 0.11, 1.45, 16), vddMat);
      vddPostR.position.set(2.2, 1.72, -1.9);
      const vddBridgeL = buildCopperTrace([-2.2, 1.05, -1.9], [-2.2, 1.05, -1.05], 0.18, 0.14, envMap, metalTex.roughMap);
      const vddBridgeR = buildCopperTrace([2.2, 1.05, -1.9], [2.2, 1.05, -1.05], 0.18, 0.14, envMap, metalTex.roughMap);
      vddBridgeL.setActive(0.75, PAL.signalGate);
      vddBridgeR.setActive(0.75, PAL.signalGate);
      act4BC.add(vddRail.mesh, vddPostL, vddPostR, vddBridgeL.mesh, vddBridgeR.mesh);

      // Closed Yin-Yang Feedback Ring PHYSICALLY ANCHORED to both inverters via 4 vertical copper vias!
      const qArcMat = new MeshPhysicalMaterial({
        color: new Color("#9a5c3a"),
        emissive: new Color(PAL.signalHigh),
        emissiveIntensity: 0,
        metalness: 0.85,
        roughness: 0.2,
        envMap,
      });
      const qbArcMat = qArcMat.clone();
      const qArc = new Mesh(new TorusGeometry(2.2, 0.14, 16, 48, Math.PI), qArcMat);
      qArc.rotation.x = Math.PI / 2;
      qArc.position.set(0, 1.56, 0);
      qArc.castShadow = true;

      const qbArc = new Mesh(new TorusGeometry(2.2, 0.14, 16, 48, Math.PI), qbArcMat);
      qbArc.rotation.x = Math.PI / 2;
      qbArc.rotation.z = Math.PI;
      qbArc.position.set(0, 1.56, 0);
      qbArc.castShadow = true;

      // 4 Physical Vertical Contact Vias mechanically locking ring to Inverter 1 & Inverter 2 terminals
      const viaRingGeo = new CylinderGeometry(0.11, 0.12, 0.72, 16);
      const viaQ1 = new Mesh(viaRingGeo, qArcMat);
      viaQ1.position.set(-2.12, 1.2, -0.58);
      const viaQ2 = new Mesh(viaRingGeo, qArcMat);
      viaQ2.position.set(2.12, 1.2, -0.58);
      const viaQb1 = new Mesh(viaRingGeo, qbArcMat);
      viaQb1.position.set(-2.12, 1.2, 0.58);
      const viaQb2 = new Mesh(viaRingGeo, qbArcMat);
      viaQb2.position.set(2.12, 1.2, 0.58);
      act4BC.add(qArc, qbArc, viaQ1, viaQ2, viaQb1, viaQb2);

      // Cleanly centered Q (back) & Q-bar (front) status pillars — zero HUD overlap!
      const qPillMat = new MeshStandardMaterial({ color: "#1c283d", emissive: PAL.signalHigh, emissiveIntensity: 0, roughness: 0.18 });
      const qbPillMat = new MeshStandardMaterial({ color: "#1c283d", emissive: PAL.signalHigh, emissiveIntensity: 0, roughness: 0.18 });
      const qPill = new Mesh(new CylinderGeometry(0.36, 0.42, 0.52, 28), qPillMat);
      qPill.position.set(0, 0.28, -1.15);
      const qbPill = new Mesh(new CylinderGeometry(0.36, 0.42, 0.52, 28), qbPillMat);
      qbPill.position.set(0, 0.28, 1.15);
      act4BC.add(qPill, qbPill);

      // External Initial Input Probe (pulses 1 into Node Q, then physically retracts & disappears!)
      const extProbeGroup = new Group();
      const extShaft = new Mesh(
        new CylinderGeometry(0.12, 0.05, 2.6, 20),
        makeCopperMaterial(envMap, metalTex.roughMap, true),
      );
      extShaft.position.set(0, 2.9, -2.2);
      const extTipMat = new MeshStandardMaterial({
        color: new Color(PAL.signalHigh),
        emissive: new Color(PAL.signalHigh),
        emissiveIntensity: 3.5,
      });
      const extTip = new Mesh(new CylinderGeometry(0.14, 0.14, 0.22, 20), extTipMat);
      extTip.position.set(0, 1.62, -2.2);
      extProbeGroup.add(extShaft, extTip);
      act4BC.add(extProbeGroup);

      // Two Flanking Gold Access Transistors + Heavy Bitlines (for 6T SRAM Overwrite!)
      const accGroup = new Group();
      const accL = buildMosfetRig(envMap, metalTex.roughMap, { scale: 0.56, seed: 423, electronCount: 20 });
      accL.group.position.set(-4.8, 0, 0);
      const accR = buildMosfetRig(envMap, metalTex.roughMap, { scale: 0.56, seed: 424, electronCount: 20 });
      accR.group.position.set(4.8, 0, 0);

      // Visibly WIDER / BRIGHTER differential bitlines overpowering the feedback loop (Picker!)
      const blLeft = buildCopperTrace([-7.2, 0.96, -3.5], [-7.2, 0.96, 3.5], 0.42, 0.24, envMap, metalTex.roughMap);
      const blRight = buildCopperTrace([7.2, 0.96, -3.5], [7.2, 0.96, 3.5], 0.42, 0.24, envMap, metalTex.roughMap);
      const linkAccL = buildCopperTrace([-7.1, 0.96, 0], [-2.3, 1.35, 0], 0.34, 0.18, envMap, metalTex.roughMap);
      const linkAccR = buildCopperTrace([2.3, 1.35, 0], [7.1, 0.96, 0], 0.34, 0.18, envMap, metalTex.roughMap);
      accGroup.add(accL.group, accR.group, blLeft.mesh, blRight.mesh, linkAccL.mesh, linkAccR.mesh);
      accGroup.visible = false;
      act4BC.add(accGroup);

      act4BC.visible = false;
      root.add(act4BC);

      // =====================================================================
      // ACT 4D: Vast Twinkling 16x16 SRAM Memory Bank Array
      // =====================================================================
      const act4D = new Group();
      const arrN = 16;
      const cellCount = arrN * arrN;
      const sramCellGeo = new RoundedBoxGeometry(0.68, 0.22, 0.68, 2, 0.04);
      // InstancedMesh.setColorAt multiplies diffuse color, NOT emissive! Use MeshBasicMaterial
      // so dark 0 cells stay sleek obsidian-navy and lit 1 cells shine rich electric cyan & gold!
      const sramCellMat = new MeshPhysicalMaterial({
        color: new Color("#ffffff"),
        emissive: new Color("#000000"),
        roughness: 0.22,
        metalness: 0.25,
        clearcoat: 0.7,
        envMap,
        envMapIntensity: 0.9,
      });
      const sramArray = new InstancedMesh(sramCellGeo, sramCellMat, cellCount);
      sramArray.receiveShadow = true;
      const cellBits = Array.from({ length: cellCount }, () => (rand() > 0.46 ? 1 : 0));
      act4D.add(sramArray);
      act4D.visible = false;
      root.add(act4D);

      // ---- Smooth Cinema Camera Rig ----
      const camRig = rig([
        { at: 0, pos: orbit(new Vector3(0, 0.8, 0.6), 8.2, 4.8, -14), look: new Vector3(0, 0.5, 0.8), mm: 38 },
        { at: fMemory - 8, pos: orbit(new Vector3(0, 0.8, 0.6), 7.6, 4.2, 16), look: new Vector3(0, 0.5, 0.8), mm: 40 },
        { at: fTwoNot, pos: orbit(new Vector3(0, 1.2, 0), 8.8, 5.2, -22), look: new Vector3(0, 1.0, 0), mm: 38 },
        { at: fDisconnect, pos: orbit(new Vector3(0, 1.2, 0), 7.6, 4.2, 18), look: new Vector3(0, 1.0, 0), mm: 42 },
        { at: fAccess, pos: orbit(new Vector3(0, 1.2, 0), 11.4, 5.8, -12), look: new Vector3(0, 1.0, 0), mm: 34 },
        { at: fSram, pos: orbit(new Vector3(0, 1.2, 0), 10.6, 5.4, 24), look: new Vector3(0, 1.0, 0), mm: 36 },
        { at: fStack, pos: orbit(new Vector3(0, 0.8, 0), 10.5, 6.2, -16), look: new Vector3(0, 0.4, 0), mm: 38 },
        { at: len, pos: orbit(new Vector3(0, 0.8, 0), 17.5, 11.2, 26), look: new Vector3(0, 0.3, 0), mm: 32 },
      ]);

      const tmpM = new Matrix4();
      const tmpC = new Color();

      const pose = (t: number, camera: import("three").PerspectiveCamera) => {
        const sh = shake(t, [
          { at: fPulseOne + 10, amp: 0.38, len: 10 },
          { at: fSnap + 4, amp: 0.65, len: 14 },
        ]);
        aim(camera, camRig(t), sh);

        const in4A = t < fTwoNot - 10;
        const in4BC = t >= fTwoNot - 10 && t < fStack - 6;
        const in4D = t >= fStack - 6;

        act4A.visible = in4A;
        act4BC.visible = in4BC;
        act4D.visible = in4D;

        const flow = t / 30;

        // ---- 4A: Voltage probes lift -> 1 0 drains dark ----
        if (in4A) {
          const pLift = easeInOut(seg(t, fRemove, fRemove + 52));
          const pFade = 1 - easeInOut(seg(t, fRemove + 10, fRemove + 68));
          probeL.position.set(-2.0, mix(1.72, 5.4, pLift), -1.4);
          probeR.position.set(2.0, mix(1.72, 5.4, pLift), -1.4);
          fadeTraceL.setActive(pFade, PAL.signalGate);
          fadeTraceR.setActive(pFade * 0.45, PAL.signalHigh);
          fadeCross.setActive(pFade * 0.75, PAL.signalGate);
          carryMat.emissiveIntensity = pFade * 3.0;
          carryMat.color.set(pFade > 0.25 ? PAL.signalGate : "#1a2234");
          memLight.color.set(PAL.signalGate);
          memLight.intensity = 1.2 + pFade * 3.2;
        }

        // ---- 4B & 4C: Powered Cross-Coupled NOT-Gate Ring + 6T Overwrite ----
        if (in4BC) {
          const pInject = easeOut(seg(t, fPulseOne - 4, fPulseOne + 22));
          const pRetract = easeInOut(seg(t, fDisconnect - 6, fDisconnect + 34));
          const pAccIn = easeOut(seg(t, fAccess - 12, fAccess + 18));
          const pWriteOpen =
            easeOut(seg(t, fAccess + 10, fSnap)) *
            (1 - easeInOut(seg(t, fSnap + 26, fSram)));
          const pFlip = easeInOut(seg(t, fSnap - 4, fSnap + 18));

          // Q = Upper Ring state (1 after pulse, snaps to 0 at fSnap!)
          const qState = pInject * (1 - pFlip);
          // Q-bar = Lower Ring state (0 after pulse, snaps to 1 at fSnap!)
          const qbState = pInject * pFlip;

          // External input probe touches Node Q -> then physically retracts & disappears!
          extProbeGroup.visible = t < fDisconnect + 46;
          extProbeGroup.position.y = pRetract * 5.2;
          extTipMat.emissiveIntensity = (1 - pRetract) * 3.6;

          // Both inverters run off real transistor channels driven by opposite loop node!
          inv1.update({ gateLevel: qState, sourceLive: 1, flowPhase: flow });
          inv2.update({ gateLevel: qbState, sourceLive: 1, flowPhase: flow });

          // Upper Q ring glows rich electric cyan when Q=1, dark copper when Q=0 (no white blowout!)
          qArcMat.emissive.set(qState > 0.5 ? PAL.signalHigh : PAL.signalLow);
          qArcMat.emissiveIntensity = qState > 0.5 ? 0.95 : 0.1;
          qbArcMat.emissive.set(qbState > 0.5 ? PAL.signalHigh : PAL.signalLow);
          qbArcMat.emissiveIntensity = qbState > 0.5 ? 0.95 : 0.1;

          qPillMat.emissive.set(qState > 0.5 ? PAL.signalHigh : PAL.signalLow);
          qPillMat.emissiveIntensity = qState > 0.5 ? 1.15 : 0.12;
          qbPillMat.emissive.set(qbState > 0.5 ? PAL.signalHigh : PAL.signalLow);
          qbPillMat.emissiveIntensity = qbState > 0.5 ? 1.15 : 0.12;

          // Access transistors drop onto flanks for 6T SRAM overwrite
          accGroup.visible = pAccIn > 0.02;
          accGroup.position.y = (1 - pAccIn) * 3.2;
          accL.update({ gateLevel: pWriteOpen, sourceLive: pWriteOpen, flowPhase: flow });
          accR.update({ gateLevel: pWriteOpen, sourceLive: pWriteOpen, flowPhase: flow });
          blLeft.setActive(pWriteOpen, PAL.signalLow);
          linkAccL.setActive(pWriteOpen, PAL.signalLow);
          blRight.setActive(pWriteOpen, PAL.signalHigh);
          linkAccR.setActive(pWriteOpen, PAL.signalHigh);

          memLight.color.set(pWriteOpen > 0.4 ? PAL.signalGate : PAL.signalHigh);
          memLight.intensity = 2.8 + pInject * 2.2;
        }

        // ---- 4D: Vast Twinkling SRAM Checkerboard Matrix ----
        if (in4D) {
          const pReveal = easeOut(seg(t, fStack - 6, len - 12));
          let idx = 0;
          for (let gx = 0; gx < arrN; gx++) {
            for (let gz = 0; gz < arrN; gz++) {
              const x = (gx - (arrN - 1) / 2) * 0.92;
              const z = (gz - (arrN - 1) / 2) * 0.92;
              const dist = Math.hypot(x, z) / 11;
              const pop = easeOut(clamp01((pReveal * 1.45 - dist * 0.65) * 2.2));
              const isOne = cellBits[idx] === 1;
              const sweep = clamp01(1 - Math.abs(((t - fStack) * 0.008) % 1.2 - gx / arrN) * 4);
              tmpM.makeScale(pop, Math.max(0.05, pop * (isOne ? 1.55 + sweep * 0.8 : 0.45)), pop);
              tmpM.setPosition(x, 0.14, z);
              sramArray.setMatrixAt(idx, tmpM);

              if (isOne) {
                tmpC.set(PAL.signalHigh).multiplyScalar(1.32 + sweep * 0.55);
              } else {
                tmpC.set("#0d182d");
              }
              sramArray.setColorAt(idx, tmpC);
              idx++;
            }
          }
          sramArray.instanceMatrix.needsUpdate = true;
          if (sramArray.instanceColor) sramArray.instanceColor.needsUpdate = true;
          memLight.color.set(PAL.signalHigh);
          memLight.intensity = 4.2;
        }
      };

      return { root, pose };
    };
  }, [fRemove, fMemory, fTwoNot, fPulseOne, fDisconnect, fChange, fAccess, fSnap, fSram, fStack, len]);

  // HUD live memory bit status
  const storedBit = frame >= fSnap + 6 ? "0" : frame >= fPulseOne + 4 ? "1" : "0";
  const inputConnected = frame < fDisconnect + 6;
  const writing = frame >= fAccess + 10 && frame <= fSnap + 24;

  return (
    <AbsoluteFill>
      <Stage3D
        mood="die"
        bgColor={PAL.bgDie}
        fogDensity={0.016}
        exposure={0.86}
        build={build}
      >
        <CinemaLabel
          text="NO MEMORY · INSTANT AMNESIA"
          sub="VOLTAGE REMOVED → ANSWER LOST"
          color={C.red}
          from={8}
          to={fTwoNot - 12}
          position="top-left"
        />
        <CinemaLabel
          text="FEEDBACK LOOP · 2 NOT GATES"
          sub="SELF-LOCKING BISTABLE RING"
          color={C.cyan}
          from={fTwoNot}
          to={fAccess - 10}
          position="top-left"
        />
        <CinemaLabel
          text="6T SRAM MEMORY CELL"
          sub="ACCESS SWITCHES OVERWRITE THE BIT"
          color={C.gold}
          from={fAccess}
          to={fStack - 8}
          position="top-left"
        />
        <CinemaLabel
          text="MILLIONS OF SRAM TRAPS"
          sub="NUMBERS · WORDS · IMAGES · CODE"
          color={C.cyan}
          from={fStack}
          to={len - 8}
          position="top-left"
        />

        <BitStatusBar
          title="SRAM BIT"
          items={[
            { label: "INPUT", value: writing ? "0" : inputConnected ? "1" : "OFF" },
            { label: "STORED", value: storedBit, highlight: true },
          ]}
          from={fPulseOne - 8}
          to={fStack - 10}
        />

        {/* Organic mid-video Like Prompt Toast right after the SRAM mind-blown payoff! */}
        <LikePromptToast at={fStack + 24} dur={Math.max(120, len - fStack - 42)} />

        <ChapterFade durationInFrames={len} fadeIn={12} fadeOut={12} />
      </Stage3D>
    </AbsoluteFill>
  );
};
