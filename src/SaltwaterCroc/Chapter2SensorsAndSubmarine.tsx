import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { BiomeCanvas } from "../StoryKit/BiomeCanvas";
import { ExpeditionMap } from "../StoryKit/ExpeditionMap";
import { MinimalLabel } from "../StoryKit/RetentionUI";
import { StageBeat, StoryPlate } from "../StoryKit/StoryPlate";
import { DISPLAY, FPS, MONO, SC, clamp01, easeInOutCubic, easeOutCubic, fadeWindow, ramp, svgGlow } from "../StoryKit/theme";
import { makeStoryCue } from "../StoryKit/timing";
import { TIMINGS, WORDS } from "./data";

// Lock a native 1920x1080 StoryPlate point (ix, iy) cleanly to current zoom + pan transform
const lockPt = (ix: number, iy: number, scale: number, tx = 0, ty = 0): [number, number] => [
  960 + (ix - 960) * scale + tx,
  540 + (iy - 540) * scale + ty,
];

// Smooth phase-continuous ECG cycle counter across a linear frequency deceleration (f0 -> f1)
const ecgCyclePhase = (tSec: number, tSlow0: number, tSlow1: number, f0: number, f1: number): number => {
  if (tSec <= tSlow0) return f0 * tSec;
  const base0 = f0 * tSlow0;
  if (tSec <= tSlow1) {
    const dur = Math.max(0.2, tSlow1 - tSlow0);
    const u = tSec - tSlow0;
    return base0 + f0 * u + 0.5 * ((f1 - f0) / dur) * u * u;
  }
  const dur = Math.max(0.2, tSlow1 - tSlow0);
  const base1 = base0 + f0 * dur + 0.5 * (f1 - f0) * dur;
  return base1 + f1 * (tSec - tSlow1);
};

// Classic PQRST ECG waveform bump within cycle phase frac in [0, 1)
const ecgPulseY = (frac: number): number => {
  if (frac > 0.08 && frac < 0.16) return -12 * Math.sin(((frac - 0.08) / 0.08) * Math.PI);
  if (frac >= 0.2 && frac < 0.23) return 18 * ((frac - 0.2) / 0.03);
  if (frac >= 0.23 && frac < 0.27) return 18 - 122 * ((frac - 0.23) / 0.04);
  if (frac >= 0.27 && frac < 0.31) return -104 + 138 * ((frac - 0.27) / 0.04);
  if (frac >= 0.31 && frac < 0.35) return 34 * (1 - (frac - 0.31) / 0.04);
  if (frac >= 0.43 && frac < 0.54) return -18 * Math.sin(((frac - 0.43) / 0.11) * Math.PI);
  return 0;
};

export const Chapter2SensorsAndSubmarine: React.FC = () => {
  const frame = useCurrentFrame();
  const cue = makeStoryCue(WORDS, TIMINGS, "ch2");

  // Synchronized word-level cues
  const dotsF = cue("tiny black dots");
  const scarsF = cue("scars or dirt");
  const domesF = cue("pressure domes");
  const fingerF = cue("human fingertips");
  const rippleF = cue("tiny ripple");
  const ms50F = cue("fifty to a hundred");
  const blinkF = cue("faster than you can blink");
  const remBankF = cue("Remember standing");
  const neverTouchF = cue("never even touched");
  const bootsF = cue("boots shifted");
  const dinnerF = cue("announcing dinner");
  const subStartF = cue("And once it goes under");
  const warmF = cue("Warm-blooded animals");
  const engineF = cue("A crocodile can practically");
  const settlesF = cue("settles onto the mud");
  const bpm2F = cue("two beats per minute");
  const breathF = cue("One breath");
  const min30F = cue("thirty minutes");
  const hourF = cue("over an hour");
  const youStruggleF = cue("You'd struggle");
  const throatF = cue("At the back of its throat");
  const sealsF = cue("seals the airway");
  const dragF = cue("drag prey straight");
  const physicsF = cue("And because it");
  const bendsF = cue("bends its head");
  const spinsF = cue("spins its entire body");
  const deathRollF = cue("death roll");
  const torqueF = cue("twisting torque");
  const milesF = cue("You'd at least assume");
  const notQuiteF = cue("Not quite");
  const trackF = cue("Tracking studies");
  const tideF = cue("wait for the tide");
  const surfF = cue("surf surface currents");
  const taggedF = cue("One tagged male");
  const km590F = cue("five hundred ninety");
  const days25F = cue("twenty-five days");
  const trainF = cue("commuter train");

  // Sub-beat timing windows
  const b1aStart = 0;
  const b1aEnd = domesF + 8;

  const b1bStart = Math.max(12, domesF - 8);
  const b1bEnd = rippleF + 2;

  const b1cStart = Math.max(b1bStart + 12, rippleF - 10);
  const b1cEnd = remBankF + 8;

  const b2Start = Math.max(b1cStart + 12, remBankF - 8);
  const b2End = subStartF + 8;

  const b3aStart = Math.max(b2Start + 12, subStartF - 8);
  const b3aEnd = breathF + 8;

  const b3bStart = Math.max(b3aStart + 12, breathF - 8);
  const b3bEnd = throatF + 8;

  const b4Start = Math.max(b3bStart + 12, throatF - 8);
  const b4End = physicsF + 8;

  const b5Start = Math.max(b4Start + 12, physicsF - 8);
  const b5End = milesF + 8;

  const b6aStart = Math.max(b5Start + 12, milesF - 8);
  const b6aEnd = taggedF + 8;

  const b6bStart = Math.max(b6aStart + 12, taggedF - 8);
  const b6bEnd = cue.len;

  // ---- Beat 1A: Macro Jaw Dots + Magnifying Dome Loupe ----
  const b1aProg = ramp(frame, b1aStart, b1aEnd, 0, 1);
  const b1aEase = easeInOutCubic(b1aProg);
  const b1aScale = 1.04 + 0.2 * b1aEase;
  const b1aPanX = -32 * b1aEase;

  const b1aDotsGlow = ramp(frame, Math.max(10, dotsF - 16), dotsF + 20, 0.25, 1);
  const b1aLoupeA = fadeWindow(frame, dotsF - 6, dotsF + 12, b1aEnd - 10, b1aEnd);
  const b1aLabelDotsA = fadeWindow(frame, Math.max(14, dotsF - 24), Math.max(28, dotsF - 4), scarsF - 8, scarsF + 2);
  const b1aLabelScarsA = fadeWindow(frame, scarsF - 6, scarsF + 6, b1aEnd - 10, b1aEnd);

  const upperJawPits: [number, number][] = [
    [1008, 554],
    [1058, 566],
    [1112, 578],
    [1172, 592],
    [1240, 606],
    [1312, 616],
    [1392, 626],
    [1474, 636],
    [1558, 646],
    [1642, 656],
  ];
  const lowerJawPits: [number, number][] = [
    [1048, 626],
    [1122, 642],
    [1198, 658],
    [1282, 672],
    [1368, 686],
    [1458, 696],
  ];
  const loupeTarget = lockPt(1172, 592, b1aScale, b1aPanX, 0);

  // ---- Beat 1B: Pressure Dome vs Human Fingertip ----
  const b1bDomeProg = ramp(frame, b1bStart, Math.max(b1bStart + 26, fingerF - 20), 0, 1);
  const b1bFingerA = fadeWindow(frame, fingerF - 34, fingerF - 14, b1bEnd - 10, b1bEnd);
  const b1bBarProg = easeOutCubic(ramp(frame, fingerF - 22, fingerF + 14, 0, 1));
  const b1bPulsePhase = ((frame - b1bStart) * 0.045) % 1;
  const b1bLabelDomesA = fadeWindow(frame, b1bStart + 4, b1bStart + 14, fingerF - 26, fingerF - 14);
  const b1bLabelFingerA = fadeWindow(frame, fingerF - 18, fingerF - 6, b1bEnd - 10, b1bEnd);

  // ---- Beat 1C: Surface Ripple + 50 ms Snap + Eye Blink ----
  const b1cDropP = ramp(frame, rippleF - 14, rippleF + 4, 0, 1);
  const b1cDropY = 310 + 235 * b1cDropP;
  const b1cRippleP = ramp(frame, rippleF, Math.max(rippleF + 26, ms50F - 16), 0, 1);
  const b1cSnapProg = ramp(frame, ms50F - 4, ms50F + 2, 0, 1);
  const b1cJawOpenDeg = 22 * (1 - easeOutCubic(b1cSnapProg));
  const b1cFlashA = fadeWindow(frame, ms50F - 2, ms50F + 2, ms50F + 4, ms50F + 20);
  const b1cBlinkProg = ramp(frame, blinkF - 8, blinkF + 12, 0, 1);
  const b1cLidClose = Math.sin(b1cBlinkProg * Math.PI);
  const b1cEyeA = fadeWindow(frame, blinkF - 14, blinkF - 2, b1cEnd - 8, b1cEnd);
  const b1cMsA = fadeWindow(frame, ms50F - 8, ms50F + 4, blinkF - 10, blinkF);
  const b1cBlinkLabelA = fadeWindow(frame, blinkF - 12, blinkF, b1cEnd - 8, b1cEnd);

  // ---- Beat 2: Cold-Open Callback (Boots Mud Vibration) ----
  const b2Prog = ramp(frame, b2Start, b2End, 0, 1);
  const b2Ease = easeInOutCubic(b2Prog);
  const b2Scale = 1.0 + 0.22 * b2Ease;
  const b2PanX = 18 * b2Ease;
  const b2BootPt = lockPt(475, 355, b2Scale, b2PanX, 0);
  const b2VibA = fadeWindow(frame, bootsF - 10, bootsF + 6, b2End - 10, b2End);
  const b2DinnerFlare = ramp(frame, dinnerF - 12, dinnerF + 10, 0, 1);
  const b2VibPhase = ((Math.max(0, frame - (bootsF - 10))) * 0.055) % 1;
  const b2JawDots: [number, number][] = [
    [652, 650],
    [696, 660],
    [742, 668],
    [790, 675],
    [842, 682],
    [896, 688],
  ];
  const l2BankA = fadeWindow(frame, remBankF - 4, remBankF + 8, neverTouchF - 8, neverTouchF + 2);
  const l2TouchA = fadeWindow(frame, neverTouchF - 6, neverTouchF + 6, bootsF - 8, bootsF + 2);
  const l2BootA = fadeWindow(frame, bootsF - 6, bootsF + 6, dinnerF - 10, dinnerF);
  const l2DinnerA = fadeWindow(frame, dinnerF - 8, dinnerF + 4, b2End - 10, b2End);

  // ---- Beat 3A: Silent Submarine & Live 2 BPM ECG Trace ----
  const b3aProg = ramp(frame, b3aStart, b3aEnd, 0, 1);
  const ecgWinSec = 5.4;
  const tNowSec = frame / FPS;
  const tSlow0 = engineF / FPS;
  const tSlow1 = bpm2F / FPS;
  const fRapid = 1.35;
  const fSlow = 0.22;
  const ecgYBase = 272;
  const ecgPoints: string[] = [];
  let ecgTipY = ecgYBase;
  const ecgSamples = 170;
  for (let i = 0; i <= ecgSamples; i++) {
    const u = i / ecgSamples;
    const x = 190 + u * 1540;
    const sampleT = tNowSec - (1 - u) * ecgWinSec;
    const ph = ecgCyclePhase(sampleT, tSlow0, tSlow1, fRapid, fSlow);
    const frac = ph - Math.floor(ph);
    const y = ecgYBase + ecgPulseY(frac);
    ecgPoints.push(`${i === 0 ? "M" : "L"} ${x.toFixed(1)},${y.toFixed(1)}`);
    if (i === ecgSamples) ecgTipY = y;
  }
  const ecgPathD = ecgPoints.join(" ");
  const ecgColor = frame >= bpm2F - 12 ? SC.crimson : frame >= engineF - 10 ? SC.amber : SC.teal;
  const ecgTraceA = fadeWindow(frame, warmF - 24, warmF - 6, b3aEnd - 10, b3aEnd);

  const l3aSubA = fadeWindow(frame, b3aStart + 4, b3aStart + 14, warmF - 8, warmF + 2);
  const l3aWarmA = fadeWindow(frame, warmF - 6, warmF + 6, engineF - 8, engineF + 2);
  const l3aEngineA = fadeWindow(frame, engineF - 6, engineF + 6, settlesF - 8, settlesF + 2);
  const l3aLimbsA = fadeWindow(frame, settlesF - 6, settlesF + 6, bpm2F - 10, bpm2F);
  const l3aBpmA = fadeWindow(frame, bpm2F - 8, bpm2F + 4, b3aEnd - 10, b3aEnd);

  // ---- Beat 3B: Breath Hold Bar Duel (60+ MIN vs 1 MIN) ----
  const crocBreathM = interpolate(
    frame,
    [b3bStart + 4, min30F + 6, hourF + 8],
    [1, 30, 60],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );
  const crocBreathFrac = crocBreathM / 60;
  const youBreathP = easeOutCubic(ramp(frame, youStruggleF - 12, youStruggleF + 12, 0, 1));
  const l3bSingleA = fadeWindow(frame, b3bStart + 4, b3bStart + 14, youStruggleF - 10, youStruggleF);
  const l3bVsA = fadeWindow(frame, youStruggleF - 8, youStruggleF + 6, b3bEnd - 10, b3bEnd);

  // ---- Beat 4: Palatal Valve Seal (Pixel-Locked to native (1175, 552)) ----
  const b4Prog = ramp(frame, b4Start, b4End, 0, 1);
  const b4Ease = easeInOutCubic(b4Prog);
  const b4Scale = 1.0 + 0.2 * b4Ease;
  const b4PanX = 14 - 28 * b4Ease;
  const valvePt = lockPt(1175, 552, b4Scale, b4PanX, 0);
  const valveTopPt = lockPt(1175, 442, b4Scale, b4PanX, 0);
  const valveBotPt = lockPt(1175, 662, b4Scale, b4PanX, 0);
  const flowLeftPt = lockPt(280, 540, b4Scale, b4PanX, 0);
  const flowMidPt = lockPt(1095, 552, b4Scale, b4PanX, 0);
  const sealLockP = easeOutCubic(ramp(frame, sealsF - 10, sealsF + 12, 0, 1));
  const dragArrowsA = fadeWindow(frame, dragF - 14, dragF + 6, b4End - 10, b4End);
  const dragShift = ((frame - Math.max(0, dragF - 14)) * 2.4) % 44;

  const l4ValveA = fadeWindow(frame, b4Start + 4, b4Start + 16, sealsF - 8, sealsF + 2);
  const l4SealedA = fadeWindow(frame, sealsF - 6, sealsF + 6, dragF - 10, dragF);
  const l4DragA = fadeWindow(frame, dragF - 8, dragF + 4, b4End - 10, b4End);

  // ---- Beat 5: Death Roll Physics (Head (380,540), Core (930,500), Tail (1580,520)) ----
  const b5Prog = ramp(frame, b5Start, b5End, 0, 1);
  const b5Ease = easeInOutCubic(b5Prog);
  const b5Scale = 1.02 + 0.22 * b5Ease;
  const headCenter = lockPt(380, 540, b5Scale);
  const coreCenter = lockPt(930, 500, b5Scale);
  const tailCenter = lockPt(1580, 520, b5Scale);
  const b5BendArrowsA = fadeWindow(frame, bendsF - 8, bendsF + 8, b5End - 10, b5End);
  const b5SpinRingsA = ramp(frame, spinsF - 10, spinsF + 12, 0, 1);
  const b5SpinRot = (frame - b5Start) * 14;
  const b5TorqueBoost = ramp(frame, deathRollF - 8, deathRollF + 14, 0, 1);

  const l5PhysA = fadeWindow(frame, b5Start + 4, b5Start + 14, bendsF - 8, bendsF);
  const l5HeadTailA = fadeWindow(frame, bendsF - 6, bendsF + 6, spinsF - 8, spinsF);
  const l5RateA = fadeWindow(frame, spinsF - 6, spinsF + 6, deathRollF - 8, deathRollF);
  const l5RollA = fadeWindow(frame, deathRollF - 6, deathRollF + 4, torqueF - 8, torqueF);
  const l5TorqueA = fadeWindow(frame, torqueF - 6, torqueF + 6, b5End - 10, b5End);

  // ---- Beat 6A: Open Ocean Current Surfing ----
  const b6aProg = ramp(frame, b6aStart, b6aEnd, 0, 1);
  const b6aEase = easeInOutCubic(b6aProg);
  const b6aScale = 1.0 + 0.2 * b6aEase;
  const b6aPanX = -18 + 36 * b6aEase;
  const currentGlow = ramp(frame, tideF - 12, surfF + 14, 0.35, 1);

  const l6aMilesA = fadeWindow(frame, b6aStart + 4, b6aStart + 16, notQuiteF - 8, notQuiteF);
  const l6aNotQuiteA = fadeWindow(frame, notQuiteF - 6, notQuiteF + 4, trackF - 8, trackF);
  const l6aSmarterA = fadeWindow(frame, trackF - 4, trackF + 10, surfF - 10, surfF);
  const l6aSurfsA = fadeWindow(frame, surfF - 8, surfF + 6, b6aEnd - 10, b6aEnd);

  // ---- Beat 6B: Cape York 590 km Telemetry Map ----
  const b6bProg = ramp(frame, b6bStart, b6bEnd, 0, 1);
  const b6bMapScale = 1.0 + 0.09 * easeInOutCubic(b6bProg);
  const b6bRouteProg = ramp(frame, taggedF + 4, Math.max(taggedF + 44, days25F + 18), 0, 1);

  const l6b590A = fadeWindow(frame, b6bStart + 6, km590F + 6, days25F - 8, days25F);
  const l6bDaysA = fadeWindow(frame, days25F - 6, days25F + 6, trainF - 10, trainF);
  const l6bTrainA = fadeWindow(frame, trainF - 8, trainF + 6, b6bEnd - 6, b6bEnd);

  return (
    <div style={{ position: "relative", width: 1920, height: 1080, overflow: "hidden", backgroundColor: SC.bg0 }}>
      <BiomeCanvas biome="deep-ocean" seed={24} rayStrength={0.75} />

      {/* BEAT 1A: Macro Jaw Dots + Magnifying Sensory Dome Loupe */}
      <StageBeat frame={frame} from={b1aStart} to={b1aEnd} fade={10}>
        <StoryPlate
          src="saltwatercroc/media/ch1-dark-water-hook.jpg"
          progress={b1aProg}
          zoomFrom={1.04}
          zoomTo={1.24}
          panXFrom={0}
          panXTo={-32}
          tintOpacity={0.14}
        />
        <svg
          width={1920}
          height={1080}
          viewBox="0 0 1920 1080"
          style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
        >
          {upperJawPits.map((pt, idx) => {
            const [vx, vy] = lockPt(pt[0], pt[1], b1aScale, b1aPanX, 0);
            const pulse = 0.55 + 0.45 * Math.sin(frame * 0.22 - idx * 0.55);
            return (
              <g key={`u-${idx}`}>
                <circle
                  cx={vx}
                  cy={vy}
                  r={10 + pulse * 4}
                  fill="none"
                  stroke={SC.amber}
                  strokeOpacity={b1aDotsGlow * 0.45}
                  strokeWidth={1.6}
                />
                <circle
                  cx={vx}
                  cy={vy}
                  r={4.2 + pulse * 1.6}
                  fill={SC.amber}
                  fillOpacity={b1aDotsGlow * 0.92}
                  style={{ filter: svgGlow(SC.amber, 5) }}
                />
              </g>
            );
          })}
          {lowerJawPits.map((pt, idx) => {
            const [vx, vy] = lockPt(pt[0], pt[1], b1aScale, b1aPanX, 0);
            const pulse = 0.5 + 0.5 * Math.sin(frame * 0.22 - idx * 0.7 + 1.2);
            return (
              <circle
                key={`l-${idx}`}
                cx={vx}
                cy={vy}
                r={3.8 + pulse * 1.5}
                fill={SC.teal}
                fillOpacity={b1aDotsGlow * 0.85}
                style={{ filter: svgGlow(SC.teal, 4) }}
              />
            );
          })}

          {/* Clean magnifying dome loupe in left negative space */}
          {b1aLoupeA > 0.01 && (
            <g opacity={b1aLoupeA}>
              <line
                x1={568}
                y1={490}
                x2={loupeTarget[0]}
                y2={loupeTarget[1]}
                stroke={SC.amber}
                strokeOpacity={0.62}
                strokeWidth={2}
                strokeDasharray="8 6"
              />
              <line
                x1={568}
                y1={648}
                x2={loupeTarget[0]}
                y2={loupeTarget[1]}
                stroke={SC.amber}
                strokeOpacity={0.35}
                strokeWidth={1.6}
                strokeDasharray="8 6"
              />
              <circle
                cx={440}
                cy={568}
                r={138}
                fill="rgba(5, 11, 18, 0.94)"
                stroke={SC.amber}
                strokeWidth={3}
                style={{ filter: svgGlow(SC.amber, 7) }}
              />
              {/* Scaled microscopic dome inside loupe */}
              <path
                d="M 332,616 Q 388,616 404,588 Q 440,518 476,588 Q 492,616 548,616"
                fill="#112232"
                stroke={SC.bone}
                strokeOpacity={0.78}
                strokeWidth={3}
                strokeLinejoin="round"
              />
              <path
                d="M 412,578 Q 440,536 468,578 Z"
                fill={SC.amber}
                fillOpacity={0.28}
                stroke={SC.amber}
                strokeWidth={2.4}
              />
              <path
                d="M 440,580 Q 440,636 464,668"
                fill="none"
                stroke={SC.amber}
                strokeWidth={3}
                strokeLinecap="round"
                style={{ filter: svgGlow(SC.amber, 5) }}
              />
              {[0, 1].map((ringIdx) => {
                const ph = ((frame * 0.04) + ringIdx * 0.5) % 1;
                return (
                  <circle
                    key={ringIdx}
                    cx={440}
                    cy={556}
                    r={18 + ph * 58}
                    fill="none"
                    stroke={SC.teal}
                    strokeWidth={2}
                    strokeOpacity={(1 - ph) * 0.72}
                  />
                );
              })}
            </g>
          )}
        </svg>

        {b1aLabelDotsA > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: b1aLabelDotsA, pointerEvents: "none" }}>
            <MinimalLabel text="TINY BLACK DOTS" color={SC.amber} x={960} y={84} size={56} delay={0} />
          </div>
        )}
        {b1aLabelScarsA > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: b1aLabelScarsA, pointerEvents: "none" }}>
            <MinimalLabel text="NOT SCARS OR DIRT" color={SC.bone} x={960} y={84} size={56} delay={0} />
          </div>
        )}
      </StageBeat>

      {/* BEAT 1B: Microscopic Pressure Dome vs Human Fingertip (Vector) */}
      <StageBeat frame={frame} from={b1bStart} to={b1bEnd} fade={8}>
        <svg
          width={1920}
          height={1080}
          viewBox="0 0 1920 1080"
          style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
        >
          <defs>
            <linearGradient id="ch2_sens_croc" gradientUnits="userSpaceOnUse" x1={620} y1={0} x2={1320} y2={0}>
              <stop offset="0%" stopColor={SC.amber} />
              <stop offset="100%" stopColor={SC.crimson} />
            </linearGradient>
          </defs>

          {/* Left: Crocodile Sensory Dome + Nerve Axon */}
          <g transform="translate(560, 495)" opacity={clamp01(b1bDomeProg * 1.4)}>
            {[0, 0.5].map((off, idx) => {
              const ph = (b1bPulsePhase + off) % 1;
              return (
                <path
                  key={idx}
                  d={`M ${(-95 - ph * 60).toFixed(1)},${(-38 - ph * 34).toFixed(1)} Q 0,${(-108 - ph * 56).toFixed(1)} ${(95 + ph * 60).toFixed(1)},${(-38 - ph * 34).toFixed(1)}`}
                  fill="none"
                  stroke={SC.teal}
                  strokeWidth={2.8}
                  strokeOpacity={(1 - ph) * 0.78}
                  strokeLinecap="round"
                />
              );
            })}
            <path
              d="M -210,82 L -74,82 Q -46,82 -34,42 Q 0,-46 34,42 Q 46,82 74,82 L 210,82 L 210,136 L -210,136 Z"
              fill="#07131e"
              stroke={SC.bone}
              strokeOpacity={0.72}
              strokeWidth={3}
              strokeLinejoin="round"
            />
            <path
              d="M -46,66 Q 0,-34 46,66 Z"
              fill={SC.amber}
              fillOpacity={0.28}
              stroke={SC.amber}
              strokeWidth={3.2}
              style={{ filter: svgGlow(SC.amber, 6) }}
            />
            <path
              d={`M 0,64 C -10,112 22,146 8,194`}
              fill="none"
              stroke={SC.amber}
              strokeWidth={4}
              strokeLinecap="round"
              style={{ filter: svgGlow(SC.amber, 5) }}
            />
            <circle cx={6} cy={64 + b1bPulsePhase * 124} r={6.5} fill={SC.bone} style={{ filter: svgGlow(SC.amber, 6) }} />
            <text x={0} y={232} textAnchor="middle" fontFamily={MONO} fontSize={24} fontWeight={800} letterSpacing={2} fill={SC.amber}>
              DOME
            </text>
          </g>

          {/* Right: Human Fingertip Ridges */}
          {b1bFingerA > 0.01 && (
            <g transform="translate(1360, 495)" opacity={b1bFingerA}>
              <path
                d="M -90,145 L -90,-10 C -90,-95 90,-95 90,-10 L 90,145"
                fill="#07131e"
                stroke={SC.slate}
                strokeWidth={3}
                strokeLinecap="round"
              />
              {[-52, -34, -16, 2].map((ry, idx) => (
                <path
                  key={idx}
                  d={`M ${-56 + idx * 8},${ry + 36} Q 0,${ry - 24} ${56 - idx * 8},${ry + 36}`}
                  fill="none"
                  stroke={SC.slate}
                  strokeOpacity={0.62}
                  strokeWidth={2.4}
                  strokeLinecap="round"
                />
              ))}
              <text x={0} y={232} textAnchor="middle" fontFamily={MONO} fontSize={24} fontWeight={800} letterSpacing={2} fill={SC.slate}>
                FINGERTIP
              </text>
            </g>
          )}

          {/* Clean bottom sensitivity bars */}
          {b1bFingerA > 0.01 && (
            <g opacity={b1bFingerA}>
              <rect x={620} y={824} width={680} height={24} rx={12} fill="rgba(139, 160, 180, 0.1)" />
              <rect
                x={620}
                y={824}
                width={680 * b1bBarProg}
                height={24}
                rx={12}
                fill="url(#ch2_sens_croc)"
                style={{ filter: svgGlow(SC.amber, 6) }}
              />
              <rect x={620} y={874} width={680} height={24} rx={12} fill="rgba(139, 160, 180, 0.1)" />
              <rect x={620} y={874} width={410 * b1bBarProg} height={24} rx={12} fill={SC.slate} fillOpacity={0.75} />
            </g>
          )}
        </svg>

        {b1bLabelDomesA > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: b1bLabelDomesA, pointerEvents: "none" }}>
            <MinimalLabel text="MICROSCOPIC PRESSURE DOMES" color={SC.amber} x={960} y={84} size={54} delay={0} />
          </div>
        )}
        {b1bLabelFingerA > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: b1bLabelFingerA, pointerEvents: "none" }}>
            <MinimalLabel text="MORE SENSITIVE THAN FINGERTIPS" color={SC.bone} x={960} y={84} size={50} delay={0} />
          </div>
        )}
      </StageBeat>

      {/* BEAT 1C: Surface Ripple -> 50 ms Jaw Snap -> Blink Comparison */}
      <StageBeat frame={frame} from={b1cStart} to={b1cEnd} fade={8}>
        <svg
          width={1920}
          height={1080}
          viewBox="0 0 1920 1080"
          style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
        >
          {/* Water horizon */}
          <line x1={120} y1={560} x2={1800} y2={560} stroke={SC.teal} strokeOpacity={0.45} strokeWidth={2.5} />

          {/* Falling droplet prior to contact */}
          {frame < rippleF + 4 && (
            <path
              d={`M 360,${(b1cDropY - 26).toFixed(1)} Q 374,${b1cDropY.toFixed(1)} 360,${(b1cDropY + 14).toFixed(1)} Q 346,${b1cDropY.toFixed(1)} 360,${(b1cDropY - 26).toFixed(1)} Z`}
              fill={SC.teal}
              style={{ filter: svgGlow(SC.teal, 6) }}
            />
          )}

          {/* Concentric surface ripple reaching jaw */}
          {b1cRippleP > 0.01 &&
            [0, 0.25, 0.5].map((off, idx) => {
              const rp = clamp01(b1cRippleP * 1.4 - off);
              if (rp <= 0.01) return null;
              return (
                <ellipse
                  key={idx}
                  cx={360}
                  cy={560}
                  rx={32 + rp * 720}
                  ry={10 + rp * 54}
                  fill="none"
                  stroke={rp > 0.65 ? SC.amber : SC.teal}
                  strokeWidth={3}
                  strokeOpacity={(1 - rp * 0.72) * 0.88}
                />
              );
            })}

          {/* Snapping Noir Crocodile Jaws (hinge at x=1560, y=560; extends cleanly off right canvas) */}
          <g transform="translate(1560, 560)">
            {/* Upper jaw rotating down smoothly to clamp */}
            <g transform={`rotate(${(b1cJawOpenDeg * 0.65).toFixed(1)})`}>
              <path
                d="M 440,-66 C 140,-76 -220,-64 -510,-38 L -536,-14 L -482,-6 L -446,16 L -412,-4 L -374,16 L -338,-4 L -294,14 L -254,-4 L -206,12 L -162,-2 L 440,0 Z"
                fill="#040b12"
                stroke={SC.bone}
                strokeWidth={2.5}
                strokeLinejoin="round"
              />
              <circle cx={-380} cy={-18} r={5} fill={SC.amber} style={{ filter: svgGlow(SC.amber, 5) }} />
              <circle cx={-305} cy={-16} r={5} fill={SC.amber} style={{ filter: svgGlow(SC.amber, 5) }} />
              <circle cx={-230} cy={-14} r={5} fill={SC.amber} style={{ filter: svgGlow(SC.amber, 5) }} />
            </g>
            {/* Lower jaw rotating up cleanly */}
            <g transform={`rotate(${(-b1cJawOpenDeg * 0.65).toFixed(1)})`}>
              <path
                d="M 440,4 L -502,12 L -516,32 C -320,58 40,60 440,54 Z"
                fill="#040b12"
                stroke={SC.amber}
                strokeWidth={2.5}
                strokeLinejoin="round"
              />
            </g>
          </g>

          {/* Crisp jaw-snap shock flash at 50-100 ms */}
          {b1cFlashA > 0.01 && (
            <circle
              cx={1180}
              cy={560}
              r={40 + (1 - b1cFlashA) * 180}
              fill="none"
              stroke={SC.crimson}
              strokeWidth={5}
              strokeOpacity={b1cFlashA}
              style={{ filter: svgGlow(SC.crimson, 8) }}
            />
          )}

          {/* Minimalist Eye Blink Comparison Icon on upper left */}
          {b1cEyeA > 0.01 && (
            <g transform="translate(360, 340)" opacity={b1cEyeA}>
              <path
                d={`M -96,0 Q 0,${(-64 * (1 - b1cLidClose)).toFixed(1)} 96,0 Q 0,${(64 * (1 - b1cLidClose)).toFixed(1)} -96,0 Z`}
                fill="#040b12"
                stroke={SC.bone}
                strokeWidth={3.5}
                strokeLinejoin="round"
              />
              {b1cLidClose < 0.72 && (
                <circle cx={0} cy={0} r={22 * (1 - b1cLidClose)} fill="none" stroke={SC.slate} strokeWidth={3} />
              )}
              <text x={0} y={76} textAnchor="middle" fontFamily={MONO} fontSize={20} fontWeight={800} letterSpacing={2} fill={SC.slate}>
                ~300 MS
              </text>
            </g>
          )}
        </svg>

        {b1cMsA > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: b1cMsA, pointerEvents: "none" }}>
            <MinimalLabel text="50 TO 100 MILLISECONDS" color={SC.crimson} x={960} y={84} size={58} delay={0} />
          </div>
        )}
        {b1cBlinkLabelA > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: b1cBlinkLabelA, pointerEvents: "none" }}>
            <MinimalLabel text="FASTER THAN A BLINK" color={SC.amber} x={960} y={84} size={58} delay={0} />
          </div>
        )}
      </StageBeat>

      {/* BEAT 2: Cold-Open Callback (Boots Shifting In Mud -> Sensory Dots Flare) */}
      <StageBeat frame={frame} from={b2Start} to={b2End} fade={10}>
        <StoryPlate
          src="saltwatercroc/media/ch0-silt-ambush.jpg"
          progress={b2Prog}
          zoomFrom={1.0}
          zoomTo={1.22}
          panXFrom={0}
          panXTo={18}
          tintOpacity={0.14}
        />
        <svg
          width={1920}
          height={1080}
          viewBox="0 0 1920 1080"
          style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
        >
          {b2VibA > 0.01 && (
            <g opacity={b2VibA}>
              {[0, 0.33, 0.66].map((off, idx) => {
                const ph = (b2VibPhase + off) % 1;
                const r = (45 + ph * 340) * b2Scale;
                return (
                  <path
                    key={idx}
                    d={`M ${(b2BootPt[0] - r * 0.25).toFixed(1)},${(b2BootPt[1] + r * 0.35).toFixed(1)} A ${r.toFixed(1)},${r.toFixed(1)} 0 0 0 ${(b2BootPt[0] + r * 0.85).toFixed(1)},${(b2BootPt[1] + r * 0.58).toFixed(1)}`}
                    fill="none"
                    stroke={b2DinnerFlare > 0.4 ? SC.crimson : SC.amber}
                    strokeWidth={3.5}
                    strokeOpacity={(1 - ph) * 0.9}
                    strokeLinecap="round"
                  />
                );
              })}

              {b2JawDots.map((pt, idx) => {
                const [vx, vy] = lockPt(pt[0], pt[1], b2Scale, b2PanX, 0);
                const flare = 0.4 + 0.6 * b2DinnerFlare;
                return (
                  <circle
                    key={idx}
                    cx={vx}
                    cy={vy}
                    r={(4 + flare * 3.5) * b2Scale}
                    fill={b2DinnerFlare > 0.5 ? SC.crimson : SC.amber}
                    fillOpacity={0.85}
                    style={{ filter: svgGlow(b2DinnerFlare > 0.5 ? SC.crimson : SC.amber, 6) }}
                  />
                );
              })}
            </g>
          )}
        </svg>

        {l2BankA > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: l2BankA, pointerEvents: "none" }}>
            <MinimalLabel text="REMEMBER THAT MUDDY BANK?" color={SC.bone} x={960} y={66} size={50} delay={0} />
          </div>
        )}
        {l2TouchA > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: l2TouchA, pointerEvents: "none" }}>
            <MinimalLabel text="NEVER TOUCHED THE WATER" color={SC.teal} x={960} y={66} size={50} delay={0} />
          </div>
        )}
        {l2BootA > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: l2BootA, pointerEvents: "none" }}>
            <MinimalLabel text="TINY MUD VIBRATION" color={SC.amber} x={960} y={66} size={54} delay={0} />
          </div>
        )}
        {l2DinnerA > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: l2DinnerA, pointerEvents: "none" }}>
            <MinimalLabel text="ANNOUNCING DINNER" color={SC.crimson} x={960} y={66} size={58} delay={0} />
          </div>
        )}
      </StageBeat>

      {/* BEAT 3A: Silent Submarine & Live Decelerating 2 BPM ECG Trace */}
      <StageBeat frame={frame} from={b3aStart} to={b3aEnd} fade={10}>
        <StoryPlate
          src="saltwatercroc/media/ch2-submarine-bed.jpg"
          progress={b3aProg}
          zoomFrom={1.0}
          zoomTo={1.2}
          panYFrom={-10}
          panYTo={12}
          tintOpacity={0.18}
        />
        <svg
          width={1920}
          height={1080}
          viewBox="0 0 1920 1080"
          style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
        >
          <defs>
            <linearGradient id="ch2_ecg_grad" gradientUnits="userSpaceOnUse" x1={190} y1={0} x2={1730} y2={0}>
              <stop offset="0%" stopColor={ecgColor} stopOpacity={0.05} />
              <stop offset="28%" stopColor={ecgColor} stopOpacity={0.48} />
              <stop offset="100%" stopColor={ecgColor} stopOpacity={1} />
            </linearGradient>
          </defs>

          {ecgTraceA > 0.01 && (
            <g opacity={ecgTraceA}>
              <line x1={190} y1={ecgYBase} x2={1730} y2={ecgYBase} stroke={SC.slate} strokeOpacity={0.16} strokeWidth={1.5} />
              <path
                d={ecgPathD}
                fill="none"
                stroke="url(#ch2_ecg_grad)"
                strokeWidth={4.2}
                strokeLinecap="round"
                strokeLinejoin="round"
                style={{ filter: svgGlow(ecgColor, 6) }}
              />
              <circle cx={1730} cy={ecgTipY} r={7} fill={SC.bone} style={{ filter: svgGlow(ecgColor, 8) }} />
            </g>
          )}
        </svg>

        {l3aSubA > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: l3aSubA, pointerEvents: "none" }}>
            <MinimalLabel text="A SILENT SUBMARINE" color={SC.teal} x={960} y={76} size={56} delay={0} />
          </div>
        )}
        {l3aWarmA > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: l3aWarmA, pointerEvents: "none" }}>
            <MinimalLabel text="HUMANS: NONSTOP OXYGEN" color={SC.bone} x={960} y={76} size={54} delay={0} />
          </div>
        )}
        {l3aEngineA > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: l3aEngineA, pointerEvents: "none" }}>
            <MinimalLabel text="ENGINE TURNED OFF" color={SC.amber} x={960} y={76} size={56} delay={0} />
          </div>
        )}
        {l3aLimbsA > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: l3aLimbsA, pointerEvents: "none" }}>
            <MinimalLabel text="BLOOD LEAVES THE LIMBS" color={SC.amber} x={960} y={76} size={54} delay={0} />
          </div>
        )}
        {l3aBpmA > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: l3aBpmA, pointerEvents: "none" }}>
            <MinimalLabel text="2 BEATS PER MINUTE" color={SC.crimson} x={960} y={76} size={62} delay={0} />
          </div>
        )}
      </StageBeat>

      {/* BEAT 3B: Breath Hold Bar Duel (60+ MIN vs 1 MIN) */}
      <StageBeat frame={frame} from={b3bStart} to={b3bEnd} fade={8}>
        <svg
          width={1920}
          height={1080}
          viewBox="0 0 1920 1080"
          style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
        >
          <defs>
            <linearGradient id="ch2_breath_bar" gradientUnits="userSpaceOnUse" x1={240} y1={0} x2={1500} y2={0}>
              <stop offset="0%" stopColor={SC.teal} />
              <stop offset="55%" stopColor={SC.amber} />
              <stop offset="100%" stopColor={SC.crimson} />
            </linearGradient>
          </defs>

          {/* 30-min midpoint dashed reference ticks cleanly outside bars */}
          <line x1={870} y1={360} x2={870} y2={414} stroke={SC.slate} strokeOpacity={0.38} strokeWidth={2} strokeDasharray="6 6" />
          <line x1={870} y1={520} x2={870} y2={618} stroke={SC.slate} strokeOpacity={0.38} strokeWidth={2} strokeDasharray="6 6" />
          <line x1={870} y1={720} x2={870} y2={764} stroke={SC.slate} strokeOpacity={0.38} strokeWidth={2} strokeDasharray="6 6" />
          <text x={870} y={796} textAnchor="middle" fontFamily={MONO} fontSize={20} fontWeight={700} fill={SC.slate}>
            30M
          </text>

          {/* Top Bar: Crocodile Breath (sweeps 30 -> 60+ min) */}
          <text x={240} y={404} fontFamily={DISPLAY} fontSize={38} fontWeight={900} letterSpacing={2} fill={SC.bone}>
            CROC
          </text>
          <rect x={240} y={428} width={1260} height={76} rx={12} fill="rgba(139, 160, 180, 0.08)" />
          <rect
            x={240}
            y={428}
            width={Math.max(18, 1260 * crocBreathFrac)}
            height={76}
            rx={12}
            fill="url(#ch2_breath_bar)"
            style={{ filter: svgGlow(crocBreathM > 32 ? SC.crimson : SC.amber, 7) }}
          />
          <text
            x={272 + 1260 * crocBreathFrac}
            y={480}
            fontFamily={MONO}
            fontSize={38}
            fontWeight={800}
            fill={crocBreathM > 32 ? SC.crimson : SC.amber}
          >
            {crocBreathM >= 59 ? "60+ MIN" : `${Math.round(crocBreathM)} MIN`}
          </text>

          {/* Bottom Bar: Human Pool Breath (~1 min sliver) */}
          <text x={240} y={608} fontFamily={DISPLAY} fontSize={38} fontWeight={900} letterSpacing={2} fill={SC.slate}>
            YOU
          </text>
          <rect x={240} y={632} width={1260} height={76} rx={12} fill="rgba(139, 160, 180, 0.08)" />
          <rect
            x={240}
            y={632}
            width={22 * youBreathP}
            height={76}
            rx={8}
            fill={SC.slate}
          />
          {youBreathP > 0.1 && (
            <text x={288} y={684} fontFamily={MONO} fontSize={36} fontWeight={800} fill={SC.slate} opacity={youBreathP}>
              1 MIN
            </text>
          )}
        </svg>

        {l3bSingleA > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: l3bSingleA, pointerEvents: "none" }}>
            <MinimalLabel text="ONE SINGLE BREATH" color={SC.amber} x={960} y={96} size={58} delay={0} />
          </div>
        )}
        {l3bVsA > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: l3bVsA, pointerEvents: "none" }}>
            <MinimalLabel text="60+ MIN VS 1 MIN" color={SC.crimson} x={960} y={96} size={58} delay={0} />
          </div>
        )}
      </StageBeat>

      {/* BEAT 4: Palatal Valve Seal & Drag Under (Pixel-locked to (1175, 552)) */}
      <StageBeat frame={frame} from={b4Start} to={b4End} fade={8}>
        <StoryPlate
          src="saltwatercroc/media/ch2-palatal-valve.jpg"
          progress={b4Prog}
          zoomFrom={1.0}
          zoomTo={1.2}
          panXFrom={14}
          panXTo={-14}
          tintOpacity={0.14}
        />
        <svg
          width={1920}
          height={1080}
          viewBox="0 0 1920 1080"
          style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
        >
          {/* Animated water inflow streamlines stopping sharply before the valve */}
          {[ -26, 0, 26 ].map((dy, idx) => (
            <line
              key={idx}
              x1={flowLeftPt[0]}
              y1={flowLeftPt[1] + dy * b4Scale}
              x2={flowMidPt[0]}
              y2={flowMidPt[1] + dy * b4Scale * 0.45}
              stroke={SC.teal}
              strokeOpacity={0.68}
              strokeWidth={3.2}
              strokeDasharray="18 14"
              strokeDashoffset={-frame * 4.5 - idx * 14}
              strokeLinecap="round"
            />
          ))}

          {/* Glowing vertical palatal valve seal lock bar directly on anatomical valve */}
          {sealLockP > 0.02 && (
            <g opacity={sealLockP}>
              <line
                x1={valveTopPt[0]}
                y1={valveTopPt[1]}
                x2={valveBotPt[0]}
                y2={valveBotPt[1]}
                stroke={SC.amber}
                strokeWidth={6}
                strokeLinecap="round"
                style={{ filter: svgGlow(SC.amber, 8) }}
              />
              {/* Pure SVG Lock Icon perched just above the pinch seal */}
              <g transform={`translate(${valvePt[0].toFixed(1)}, ${(valveTopPt[1] - 48).toFixed(1)})`}>
                <circle cx={0} cy={0} r={28} fill={SC.bg0} stroke={SC.amber} strokeWidth={2.5} style={{ filter: svgGlow(SC.amber, 6) }} />
                <path
                  d={`M -9,-3 L -9,${(-12 + 4 * sealLockP).toFixed(1)} A 9,9 0 0 1 9,${(-12 + 4 * sealLockP).toFixed(1)} L 9,-3`}
                  fill="none"
                  stroke={SC.amber}
                  strokeWidth={2.6}
                  strokeLinecap="round"
                />
                <rect x={-12} y={-3} width={24} height={17} rx={4} fill={SC.amber} />
                <circle cx={0} cy={5.5} r={2.5} fill={SC.bg0} />
              </g>
            </g>
          )}

          {/* Subtle downward depth drag chevrons on right margin */}
          {dragArrowsA > 0.01 && (
            <g opacity={dragArrowsA}>
              {[0, 1, 2].map((i) => (
                <path
                  key={i}
                  d={`M 1768,${720 + i * 44 + dragShift} L 1796,${746 + i * 44 + dragShift} L 1824,${720 + i * 44 + dragShift}`}
                  fill="none"
                  stroke={SC.crimson}
                  strokeWidth={4.5}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeOpacity={1 - i * 0.24}
                  style={{ filter: svgGlow(SC.crimson, 5) }}
                />
              ))}
            </g>
          )}
        </svg>

        {l4ValveA > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: l4ValveA, pointerEvents: "none" }}>
            <MinimalLabel text="THE PALATAL VALVE" color={SC.amber} x={960} y={76} size={54} delay={0} />
          </div>
        )}
        {l4SealedA > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: l4SealedA, pointerEvents: "none" }}>
            <MinimalLabel text="AIRWAY SEALED SHUT" color={SC.amber} x={960} y={76} size={56} delay={0} />
          </div>
        )}
        {l4DragA > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: l4DragA, pointerEvents: "none" }}>
            <MinimalLabel text="DRAGS PREY UNDER" color={SC.crimson} x={960} y={76} size={56} delay={0} />
          </div>
        )}
      </StageBeat>

      {/* BEAT 5: Death Roll Physics (Head/Tail Opposing Torque + Continuous Corkscrew Rings) */}
      <StageBeat frame={frame} from={b5Start} to={b5End} fade={8}>
        <StoryPlate
          src="saltwatercroc/media/ch2-death-roll.jpg"
          progress={b5Prog}
          zoomFrom={1.02}
          zoomTo={1.24}
          tintOpacity={0.14}
        />
        <svg
          width={1920}
          height={1080}
          viewBox="0 0 1920 1080"
          style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
        >
          {/* Opposing Head & Tail Directional Torque Arcs */}
          {b5BendArrowsA > 0.01 && (
            <g opacity={b5BendArrowsA}>
              {/* Head arrow left */}
              <g transform={`translate(${headCenter[0].toFixed(1)}, ${headCenter[1].toFixed(1)}) scale(${b5Scale.toFixed(3)})`}>
                <path
                  d="M -60,-150 Q -150,-60 -120,75"
                  fill="none"
                  stroke={SC.amber}
                  strokeWidth={5.5}
                  strokeLinecap="round"
                  style={{ filter: svgGlow(SC.amber, 7) }}
                />
                <path d="M -134,58 L -116,92 L -100,56 Z" fill={SC.amber} />
              </g>

              {/* Tail opposing arrow right */}
              <g transform={`translate(${tailCenter[0].toFixed(1)}, ${tailCenter[1].toFixed(1)}) scale(${b5Scale.toFixed(3)})`}>
                <path
                  d="M 85,125 Q 155,20 110,-120"
                  fill="none"
                  stroke={SC.crimson}
                  strokeWidth={5.5}
                  strokeLinecap="round"
                  style={{ filter: svgGlow(SC.crimson, 7) }}
                />
                <path d="M 94,-104 L 106,-138 L 128,-108 Z" fill={SC.crimson} />
              </g>
            </g>
          )}

          {/* Continuous rotational spin rings around core (zero modulus jumps) */}
          {b5SpinRingsA > 0.01 && (
            <g
              transform={`translate(${coreCenter[0].toFixed(1)}, ${(coreCenter[1] + 20 * b5Scale).toFixed(1)}) scale(${b5Scale.toFixed(3)}) rotate(${b5SpinRot.toFixed(1)})`}
              opacity={b5SpinRingsA * (0.72 + 0.28 * b5TorqueBoost)}
            >
              <circle
                cx={0}
                cy={0}
                r={188}
                fill="none"
                stroke={SC.amber}
                strokeWidth={4.5}
                strokeDasharray="175 130 110 130"
                strokeLinecap="round"
                style={{ filter: svgGlow(SC.amber, 6) }}
              />
              <circle
                cx={0}
                cy={0}
                r={234}
                fill="none"
                stroke={SC.crimson}
                strokeWidth={3.5}
                strokeDasharray="130 190 95 190"
                strokeLinecap="round"
                style={{ filter: svgGlow(SC.crimson, 6) }}
              />
            </g>
          )}
        </svg>

        {l5PhysA > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: l5PhysA, pointerEvents: "none" }}>
            <MinimalLabel text="PURE PHYSICS" color={SC.bone} x={960} y={76} size={56} delay={0} />
          </div>
        )}
        {l5HeadTailA > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: l5HeadTailA, pointerEvents: "none" }}>
            <MinimalLabel text="HEAD & TAIL TORQUE" color={SC.amber} x={960} y={76} size={54} delay={0} />
          </div>
        )}
        {l5RateA > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: l5RateA, pointerEvents: "none" }}>
            <MinimalLabel text="1-2 TURNS PER SECOND" color={SC.amber} x={960} y={76} size={54} delay={0} />
          </div>
        )}
        {l5RollA > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: l5RollA, pointerEvents: "none" }}>
            <MinimalLabel text="THE DEATH ROLL" color={SC.crimson} x={960} y={76} size={62} delay={0} />
          </div>
        )}
        {l5TorqueA > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: l5TorqueA, pointerEvents: "none" }}>
            <MinimalLabel text="PURE TWISTING TORQUE" color={SC.crimson} x={960} y={76} size={56} delay={0} />
          </div>
        )}
      </StageBeat>

      {/* BEAT 6A: Open Ocean Tide & Surface Current Surfing */}
      <StageBeat frame={frame} from={b6aStart} to={b6aEnd} fade={8}>
        <StoryPlate
          src="saltwatercroc/media/ch2-ocean-current.jpg"
          progress={b6aProg}
          zoomFrom={1.0}
          zoomTo={1.2}
          panXFrom={-18}
          panXTo={18}
          tintOpacity={0.16}
        />
        <svg
          width={1920}
          height={1080}
          viewBox="0 0 1920 1080"
          style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
        >
          {/* Flowing ocean surface current streamlines along the wake/swells (clear of croc silhouette) */}
          {[
            { d: "M 520,1040 Q 940,930 1280,765 T 1850,555", col: SC.teal },
            { d: "M 690,1065 Q 1080,960 1390,810 T 1890,615", col: SC.amber },
            { d: "M 80,695 Q 340,625 650,545", col: SC.teal },
          ].map((s, idx) => {
            const p0 = lockPt(0, 0, b6aScale, b6aPanX, 0);
            return (
              <path
                key={idx}
                d={s.d}
                transform={`translate(${p0[0].toFixed(1)}, ${p0[1].toFixed(1)}) scale(${b6aScale.toFixed(4)})`}
                fill="none"
                stroke={s.col}
                strokeOpacity={currentGlow * 0.56}
                strokeWidth={3}
                strokeDasharray="44 28"
                strokeDashoffset={-frame * 5.2 - idx * 24}
                strokeLinecap="round"
                style={{ filter: svgGlow(s.col, 4) }}
              />
            );
          })}
        </svg>

        {l6aMilesA > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: l6aMilesA, pointerEvents: "none" }}>
            <MinimalLabel text="MILES FROM ANY RIVER" color={SC.bone} x={960} y={82} size={54} delay={0} />
          </div>
        )}
        {l6aNotQuiteA > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: l6aNotQuiteA, pointerEvents: "none" }}>
            <MinimalLabel text="NOT QUITE." color={SC.crimson} x={960} y={82} size={64} delay={0} />
          </div>
        )}
        {l6aSmarterA > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: l6aSmarterA, pointerEvents: "none" }}>
            <MinimalLabel text="SMARTER THAN SWIMMING" color={SC.teal} x={960} y={82} size={52} delay={0} />
          </div>
        )}
        {l6aSurfsA > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: l6aSurfsA, pointerEvents: "none" }}>
            <MinimalLabel text="SURFS OCEAN CURRENTS" color={SC.amber} x={960} y={82} size={56} delay={0} />
          </div>
        )}
      </StageBeat>

      {/* BEAT 6B: Cape York 590 km Telemetry Track */}
      <StageBeat frame={frame} from={b6bStart} to={b6bEnd} fade={10}>
        <div
          style={{
            position: "absolute",
            inset: 0,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            paddingTop: 72,
            transform: `scale(${b6bMapScale.toFixed(4)})`,
          }}
        >
          <ExpeditionMap
            title="CAPE YORK TELEMETRY"
            center={[142.6, -12.5]}
            scale={2850}
            width={1180}
            height={660}
            progress={b6bRouteProg}
            route={[
              [145.4, -15.4],
              [145.9, -14.2],
              [144.9, -12.7],
              [143.9, -11.2],
              [142.7, -9.9],
              [141.1, -10.8],
              [141.0, -12.2],
              [141.2, -13.0],
            ]}
            pins={[
              { lon: 145.4, lat: -15.4, label: "START", color: SC.teal },
              { lon: 141.2, lat: -13.0, label: "590 KM", color: SC.crimson, primary: true },
            ]}
          />
        </div>

        {l6b590A > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: l6b590A, pointerEvents: "none" }}>
            <MinimalLabel text="590 KM BY CURRENT" color={SC.amber} x={960} y={64} size={52} delay={0} />
          </div>
        )}
        {l6bDaysA > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: l6bDaysA, pointerEvents: "none" }}>
            <MinimalLabel text="25 DAYS" color={SC.crimson} x={960} y={64} size={56} delay={0} />
          </div>
        )}
        {l6bTrainA > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: l6bTrainA, pointerEvents: "none" }}>
            <MinimalLabel text="CAUGHT A COMMUTER TRAIN" color={SC.bone} x={960} y={64} size={50} delay={0} />
          </div>
        )}
      </StageBeat>
    </div>
  );
};
