import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { BiomeCanvas } from "../StoryKit/BiomeCanvas";
import { BadgeBox, SvgArrow } from "../StoryKit/DataViz";
import { MinimalLabel } from "../StoryKit/RetentionUI";
import { StageBeat, StoryPlate } from "../StoryKit/StoryPlate";
import { MONO, SC, easeInOutCubic, fadeWindow, ramp } from "../StoryKit/theme";
import { makeStoryCue } from "../StoryKit/timing";
import { TIMINGS, WORDS } from "./data";

export const Chapter0ColdOpen: React.FC = () => {
  const frame = useCurrentFrame();
  const cue = makeStoryCue(WORDS, TIMINGS, "ch0");

  const fifteenF = cue("fifteen meters");
  const blinkF = cue("blink");
  const ripplesF = cue("No ripples");
  const hearF = cue("Then you hear it");
  const scrapeF = cue("slow scrape");
  const feetF = cue("three feet");
  const peopleF = cue("When most people");
  const sharkF = cue("great white shark");
  const lionF = cue("or a lion");
  const chaseF = cue("animals that chase");
  const crocCatF = cue("A saltwater crocodile is");
  const reptileF = cue("largest living reptile");
  const packsF = cue("It packs");
  const biteF = cue("strongest measured bite");
  const waitTurnF = cue("already waiting");
  const nightF = cue("meet one at night");

  // Clean alternating beat ranges (<= 5-6 words per frame, Depth Theory pacing)
  const b1Start = 0;
  const b1End = fifteenF + 8;

  const b2Start = Math.max(1, fifteenF - 8);
  const b2End = hearF + 8;

  const b3Start = Math.max(b2Start + 10, hearF - 8);
  const b3End = peopleF + 8;

  const b4aStart = Math.max(b3Start + 10, peopleF - 8);
  const b4aEnd = Math.max(b4aStart + 18, lionF + 4);

  const b4bStart = Math.max(b4aStart + 10, lionF - 6);
  const b4bEnd = crocCatF + 8;

  const b5a1Start = Math.max(b4bStart + 10, crocCatF - 8);
  const b5a1End = Math.max(b5a1Start + 18, packsF + 6);

  const b5a2Start = Math.max(b5a1Start + 10, packsF - 6);
  const b5a2End = Math.max(b5a2Start + 24, waitTurnF - 10);

  const b5bStart = Math.max(b5a2Start + 10, b5a2End - 10);
  const b5bEnd = cue.len;

  // Beat 1: Dark riverbank with strong Ken Burns push-in + sweeping beam
  const b1Prog = ramp(frame, b1Start, b1End, 0, 1);
  const beamLockF = cue("flashlight locked");
  const beamA = fadeWindow(frame, beamLockF - 8, beamLockF + 10, b1End - 14, b1End - 2);
  const beamAngle = interpolate(
    frame,
    [beamLockF - 8, Math.max(beamLockF + 10, b1End - 8)],
    [-25, -14],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );
  const timeLabelA = fadeWindow(frame, 68, 86, b1End - 16, b1End - 2);

  // Beat 2: Red eyeshine zooming in + pixel-locked eye cover & glow
  const b2Prog = ramp(frame, b2Start, b2End, 0, 1);
  const b2Scale = 1.0 + 0.16 * easeInOutCubic(b2Prog);
  const eyeCenterX = 960 + (1222 - 960) * b2Scale;
  const eyeCenterY = 540 + (558 - 540) * b2Scale;
  const eyeHalfSep = 42 * b2Scale;
  const tapetumR = 32 * b2Scale;
  const coverRx = 126 * b2Scale;
  const coverRy = 54 * b2Scale;

  const eyeGlowA =
    ramp(frame, b2Start + 4, b2Start + 14, 0, 1) *
    ramp(frame, blinkF - 2, blinkF + 5, 1, 0);
  const eyeCoverA = ramp(frame, blinkF + 2, blinkF + 14, 0, 1);
  const blinkShut = fadeWindow(frame, blinkF - 1, blinkF + 4, blinkF + 5, blinkF + 11);
  const b2BeamA = fadeWindow(frame, b2Start + 4, b2Start + 14, b2End - 14, b2End - 2);

  const distBadgeA = fadeWindow(frame, fifteenF + 6, fifteenF + 18, blinkF - 4, blinkF + 6);
  const noRipplesA = fadeWindow(frame, ripplesF, ripplesF + 12, b2End - 14, b2End - 2);

  // Beat 3: Silt cutaway zooming in + zoom-locked boots vibration anchor
  const b3Prog = ramp(frame, b3Start, b3End, 0, 1);
  const b3Ease = easeInOutCubic(b3Prog);
  const b3Scale = 1.0 + 0.18 * b3Ease;
  const b3PanY = -8 + 22 * b3Ease;
  const bootWaterX = 960 + (495 - 960) * b3Scale;
  const bootWaterY = 540 + (375 - 540) * b3Scale + b3PanY;
  const arrowTipX = 960 + (558 - 960) * b3Scale;
  const arrowTipY = 540 + (376 - 540) * b3Scale + b3PanY;

  const feetBadgeA = fadeWindow(frame, feetF - 18, feetF - 4, b3End - 12, b3End);
  const waveA = fadeWindow(frame, scrapeF, scrapeF + 12, b3End - 12, b3End);
  const wavePhase = ((Math.max(0, frame - scrapeF)) * 0.045) % 1;

  // Beat 4A: Great White Shark slicing open water
  const finProg = ramp(frame, b4aStart, b4aEnd, 0, 1);
  const sharkX = 340 + 1160 * finProg;
  const sharkY = 636 - 18 * Math.sin(finProg * Math.PI);
  const sharkLabelA = fadeWindow(frame, sharkF - 4, sharkF + 8, b4aEnd - 10, b4aEnd);

  // Beat 4B: Sprinting Lion bounding across tall dusk savanna grass
  const lionProg = ramp(frame, b4bStart, b4bEnd, 0, 1);
  const lionX = 280 + 1240 * lionProg;
  const stride = (frame - b4bStart) * 0.42;
  const boundY = -Math.abs(Math.sin(stride)) * 24;
  const lionY = 716 + boundY;
  const fDeg1 = Math.sin(stride) * 44;
  const fDeg2 = Math.sin(stride + 0.65) * 40;
  const hDeg1 = -Math.sin(stride + 0.35) * 46;
  const hDeg2 = -Math.sin(stride + 1.0) * 42;
  const tailWhip = Math.sin(stride * 0.7) * 16;
  const chaseLabelA = fadeWindow(frame, chaseF - 8, chaseF + 6, b4bEnd - 10, b4bEnd);
  const grassScrollBack = (frame * 12) % 320;
  const grassScrollFront = (frame * 22) % 360;

  // Beat 5A-1: Ambush Engineer -> Beat 5A-2: Terrifying Open Jaw Strike
  const b5a1Prog = ramp(frame, b5a1Start, b5a1End, 0, 1);
  const reptileA = fadeWindow(frame, reptileF - 6, reptileF + 8, b5a1End - 10, b5a1End);

  const b5a2Prog = ramp(frame, b5a2Start, b5a2End, 0, 1);
  const biteA = fadeWindow(frame, biteF - 6, biteF + 8, b5a2End - 10, b5a2End);

  // Beat 5B: Close-up wild saltwater crocodile eye zooming in + IT WAITS.
  const b5bProg = ramp(frame, b5bStart, b5bEnd, 0, 1);
  const waitsA = fadeWindow(
    frame,
    waitTurnF,
    waitTurnF + 12,
    Math.max(waitTurnF + 24, nightF - 8),
    Math.max(waitTurnF + 38, nightF + 4),
  );

  return (
    <div style={{ position: "relative", width: 1920, height: 1080, overflow: "hidden", backgroundColor: SC.bg0 }}>
      <BiomeCanvas biome="jungle-night" seed={10} rayStrength={0.85} />

      {/* BEAT 1: 2:00 AM Northern Australia Black-Glass River (Zoom In) */}
      <StageBeat frame={frame} from={b1Start} to={b1End} fade={10}>
        <StoryPlate
          src="saltwatercroc/media/ch0-river-glass.jpg"
          progress={b1Prog}
          zoomFrom={1.0}
          zoomTo={1.2}
          panXFrom={-16}
          panXTo={18}
          tintOpacity={0.22}
          beam={{
            x: 150,
            y: 890,
            angleDeg: beamAngle,
            spreadDeg: 22,
            length: 1380,
            color: SC.bone,
            alpha: beamA,
          }}
        />
        {timeLabelA > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: timeLabelA, pointerEvents: "none" }}>
            <MinimalLabel text="2:00 AM" color={SC.bone} x={960} y={88} size={50} delay={0} />
          </div>
        )}
      </StageBeat>

      {/* BEAT 2: Twin Red Eyes 15 Meters Out -> Blink -> Flat Water (Zoom In) */}
      <StageBeat frame={frame} from={b2Start} to={b2End} fade={10}>
        <StoryPlate
          src="saltwatercroc/media/ch0-red-eyes-water.jpg"
          progress={b2Prog}
          zoomFrom={1.0}
          zoomTo={1.16}
          tintOpacity={0.18}
          beam={{
            x: 165,
            y: 910,
            angleDeg: -16.5,
            spreadDeg: 18,
            length: 1260,
            color: SC.bone,
            alpha: b2BeamA * 0.72,
          }}
        />
        <svg
          width={1920}
          height={1080}
          viewBox="0 0 1920 1080"
          style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
        >
          <defs>
            <radialGradient
              id="ch0v3_tapetum_l"
              gradientUnits="userSpaceOnUse"
              cx={eyeCenterX - eyeHalfSep}
              cy={eyeCenterY}
              r={tapetumR}
            >
              <stop offset="0%" stopColor="#ff3040" stopOpacity={0.95} />
              <stop offset="40%" stopColor={SC.crimson} stopOpacity={0.52} />
              <stop offset="100%" stopColor={SC.crimson} stopOpacity={0} />
            </radialGradient>
            <radialGradient
              id="ch0v3_tapetum_r"
              gradientUnits="userSpaceOnUse"
              cx={eyeCenterX + eyeHalfSep}
              cy={eyeCenterY}
              r={tapetumR}
            >
              <stop offset="0%" stopColor="#ff3040" stopOpacity={0.95} />
              <stop offset="40%" stopColor={SC.crimson} stopOpacity={0.52} />
              <stop offset="100%" stopColor={SC.crimson} stopOpacity={0} />
            </radialGradient>
            <radialGradient
              id="ch0v3_eye_cover"
              gradientUnits="userSpaceOnUse"
              cx={eyeCenterX}
              cy={eyeCenterY + 2 * b2Scale}
              r={coverRx}
            >
              <stop offset="0%" stopColor="#080c12" stopOpacity={0.98} />
              <stop offset="68%" stopColor="#080c12" stopOpacity={0.92} />
              <stop offset="100%" stopColor="#080c12" stopOpacity={0} />
            </radialGradient>
          </defs>

          <ellipse
            cx={eyeCenterX}
            cy={eyeCenterY + 2 * b2Scale}
            rx={coverRx}
            ry={coverRy}
            fill="url(#ch0v3_eye_cover)"
            opacity={eyeCoverA}
          />

          <g opacity={eyeGlowA}>
            <circle cx={eyeCenterX - eyeHalfSep} cy={eyeCenterY} r={tapetumR} fill="url(#ch0v3_tapetum_l)" />
            <circle cx={eyeCenterX + eyeHalfSep} cy={eyeCenterY} r={tapetumR} fill="url(#ch0v3_tapetum_r)" />
          </g>

          <BadgeBox x={1222} y={700} text="15 METERS OUT" color={SC.crimson} fontSize={24} alpha={distBadgeA} />

          {blinkShut > 0.01 && (
            <>
              <rect x={0} y={0} width={1920} height={545 * blinkShut} fill="#000000" />
              <rect x={0} y={1080 - 545 * blinkShut} width={1920} height={545 * blinkShut} fill="#000000" />
            </>
          )}
        </svg>

        {noRipplesA > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: noRipplesA, pointerEvents: "none" }}>
            <MinimalLabel text="NO RIPPLES" color={SC.bone} x={960} y={856} size={42} delay={0} />
          </div>
        )}
      </StageBeat>

      {/* BEAT 3: Beneath Your Boots - 3 Feet Away In Brown Silt (Zoom In) */}
      <StageBeat frame={frame} from={b3Start} to={b3End} fade={10}>
        <StoryPlate
          src="saltwatercroc/media/ch0-silt-ambush.jpg"
          progress={b3Prog}
          zoomFrom={1.0}
          zoomTo={1.18}
          panYFrom={-8}
          panYTo={14}
          tintOpacity={0.16}
        />
        <svg
          width={1920}
          height={1080}
          viewBox="0 0 1920 1080"
          style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
        >
          {waveA > 0.02 && (
            <g opacity={waveA}>
              {[0, 0.33, 0.66].map((offset, idx) => {
                const ph = (wavePhase + offset) % 1;
                const r = (40 + ph * 260) * b3Scale;
                const op = (1 - ph) * 0.9;
                return (
                  <path
                    key={idx}
                    d={`M ${(bootWaterX - r * 0.32).toFixed(1)},${(bootWaterY + r * 0.38).toFixed(1)} A ${r.toFixed(1)},${r.toFixed(1)} 0 0 0 ${(bootWaterX + r * 0.72).toFixed(1)},${(bootWaterY + r * 0.56).toFixed(1)}`}
                    fill="none"
                    stroke={SC.amber}
                    strokeWidth={3.2}
                    strokeOpacity={op}
                    strokeLinecap="round"
                  />
                );
              })}
            </g>
          )}

          <g opacity={feetBadgeA}>
            <SvgArrow x1={390} y1={174} x2={arrowTipX} y2={arrowTipY} color={SC.crimson} width={3.2} />
            <BadgeBox x={390} y={128} text="3 FEET AWAY" color={SC.crimson} fontSize={24} icon="warn" />
          </g>
        </svg>
      </StageBeat>

      {/* BEAT 4A: Great White Shark Slicing Through Open Water */}
      <StageBeat frame={frame} from={b4aStart} to={b4aEnd} fade={8}>
        <BiomeCanvas biome="deep-ocean" seed={44} rayStrength={1.18} />
        <svg
          width={1920}
          height={1080}
          viewBox="0 0 1920 1080"
          style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
        >
          <defs>
            <linearGradient id="ch0v3_ocean_band" gradientUnits="userSpaceOnUse" x1={0} y1={360} x2={0} y2={1080}>
              <stop offset="0%" stopColor="#0e3b56" stopOpacity={0.35} />
              <stop offset="100%" stopColor="#020810" stopOpacity={0.94} />
            </linearGradient>
          </defs>

          <path
            d={`M -60,${380 + Math.sin(frame * 0.06) * 8} Q 420,${348 + Math.cos(frame * 0.05) * 10} 960,${380 + Math.sin(frame * 0.05) * 9} T 1980,${376 - Math.sin(frame * 0.06) * 8} L 1980,1080 L -60,1080 Z`}
            fill="url(#ch0v3_ocean_band)"
          />
          <path
            d={`M -60,${380 + Math.sin(frame * 0.06) * 8} Q 420,${348 + Math.cos(frame * 0.05) * 10} 960,${380 + Math.sin(frame * 0.05) * 9} T 1980,${376 - Math.sin(frame * 0.06) * 8}`}
            fill="none"
            stroke="#6ad1e6"
            strokeOpacity={0.45}
            strokeWidth={2.4}
          />

          <g transform={`translate(${sharkX.toFixed(1)}, ${sharkY.toFixed(1)}) scale(1.45)`}>
            <line x1={-320} y1={-4} x2={-165} y2={-4} stroke={SC.bone} strokeOpacity={0.28} strokeWidth={2.2} strokeLinecap="round" />
            <line x1={-270} y1={18} x2={-150} y2={12} stroke="#6ad1e6" strokeOpacity={0.24} strokeWidth={1.8} strokeLinecap="round" />
            <path
              d={`M -175,${(Math.sin(frame * 0.16) * 8).toFixed(1)} L -215,${(-58 + Math.sin(frame * 0.16) * 9).toFixed(1)} L -190,-6 L -222,${(44 + Math.sin(frame * 0.16) * 7).toFixed(1)} L -165,8 C -105,12 -65,24 -10,22 L -32,56 L 24,20 C 78,18 135,10 175,0 C 138,-18 82,-24 22,-22 L -18,-96 C -26,-56 -48,-32 -66,-20 C -112,-16 -148,-8 -175,${(Math.sin(frame * 0.16) * 8).toFixed(1)} Z`}
              fill="#030a12"
              stroke={SC.bone}
              strokeOpacity={0.58}
              strokeWidth={1.8}
              strokeLinejoin="round"
            />
            <path
              d="M -18,-94 C -10,-62 4,-34 22,-22 C 74,-24 128,-16 170,-2"
              fill="none"
              stroke="#8ce0f0"
              strokeOpacity={0.55}
              strokeWidth={2}
              strokeLinecap="round"
            />
            <line x1={58} y1={-6} x2={54} y2={10} stroke={SC.slate} strokeOpacity={0.55} strokeWidth={1.6} />
            <line x1={68} y1={-6} x2={64} y2={10} stroke={SC.slate} strokeOpacity={0.55} strokeWidth={1.6} />
            <line x1={78} y1={-5} x2={74} y2={10} stroke={SC.slate} strokeOpacity={0.55} strokeWidth={1.6} />
          </g>
        </svg>

        {sharkLabelA > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: sharkLabelA, pointerEvents: "none" }}>
            <MinimalLabel text="GREAT WHITE SHARK" color={SC.bone} x={960} y={142} size={58} delay={0} />
          </div>
        )}
      </StageBeat>

      {/* BEAT 4B: Lion Sprinting Across Dusk Savanna Grass */}
      <StageBeat frame={frame} from={b4bStart} to={b4bEnd} fade={8}>
        <svg
          width={1920}
          height={1080}
          viewBox="0 0 1920 1080"
          style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
        >
          <defs>
            <linearGradient id="ch0v3_savanna_sky" gradientUnits="userSpaceOnUse" x1={0} y1={0} x2={0} y2={820}>
              <stop offset="0%" stopColor="#050b12" />
              <stop offset="58%" stopColor="#0d1720" />
              <stop offset="100%" stopColor="#26190d" />
            </linearGradient>
            <radialGradient id="ch0v3_savanna_glow" gradientUnits="userSpaceOnUse" cx={960} cy={780} r={820}>
              <stop offset="0%" stopColor={SC.amber} stopOpacity={0.28} />
              <stop offset="55%" stopColor="#b85a1c" stopOpacity={0.1} />
              <stop offset="100%" stopColor="#050b12" stopOpacity={0} />
            </radialGradient>
            <linearGradient id="ch0v3_savanna_ground" gradientUnits="userSpaceOnUse" x1={0} y1={760} x2={0} y2={1080}>
              <stop offset="0%" stopColor="#140f0a" />
              <stop offset="100%" stopColor="#03060a" />
            </linearGradient>
          </defs>

          <rect x={0} y={0} width={1920} height={1080} fill="url(#ch0v3_savanna_sky)" />
          <rect x={0} y={0} width={1920} height={1080} fill="url(#ch0v3_savanna_glow)" />

          {/* Far organic savanna grass blades scrolling right-to-left (stroke only on upper tips, zero seam lines) */}
          <g opacity={0.58}>
            {Array.from({ length: 8 }, (_, tileIdx) => {
              const tx = tileIdx * 320 - grassScrollBack;
              const ridgeD =
                "M 0,18 Q 10,-22 22,-34 Q 18,-4 30,12 Q 44,-36 58,-48 Q 52,-8 66,14 Q 82,-24 98,-32 Q 92,-4 108,14 Q 124,-42 142,-56 Q 134,-8 150,12 Q 168,-26 184,-34 Q 178,-6 196,14 Q 214,-38 232,-50 Q 226,-6 244,14 Q 262,-22 280,-30 Q 274,-4 294,14 Q 308,-14 320,18";
              return (
                <g key={`bg-grass-${tileIdx}`} transform={`translate(${tx.toFixed(1)}, 786)`}>
                  <path d={`${ridgeD} L 320,300 L 0,300 Z`} fill="#080c12" />
                  <path d={ridgeD} fill="none" stroke={SC.amber} strokeOpacity={0.24} strokeWidth={1.3} strokeLinecap="round" />
                </g>
              );
            })}
          </g>

          {/* Sleek Graphic-Novel Noir sprinting lion silhouette facing right (seamless torso-to-limb silhouette) */}
          <g transform={`translate(${lionX.toFixed(1)}, ${lionY.toFixed(1)}) scale(1.42)`}>
            {/* Subtle speed wake & rear dust puff */}
            <line x1={-315} y1={-28} x2={-175} y2={-28} stroke={SC.amber} strokeOpacity={0.28} strokeWidth={2.2} strokeLinecap="round" />
            <line x1={-275} y1={4} x2={-155} y2={-2} stroke={SC.bone} strokeOpacity={0.22} strokeWidth={1.8} strokeLinecap="round" />
            <ellipse cx={-124} cy={62} rx={42} ry={7} fill={SC.amber} fillOpacity={0.14} />

            {/* Flowing S-curve tail with brush tuft */}
            <path
              d={`M -90,-26 Q -146,${(-48 + tailWhip * 0.5).toFixed(1)} -188,${(-34 + tailWhip).toFixed(1)}`}
              fill="none"
              stroke="#04080e"
              strokeWidth={5.5}
              strokeLinecap="round"
            />
            <path
              d={`M -90,-26 Q -146,${(-48 + tailWhip * 0.5).toFixed(1)} -188,${(-34 + tailWhip).toFixed(1)}`}
              fill="none"
              stroke={SC.amber}
              strokeOpacity={0.58}
              strokeWidth={1.8}
              strokeLinecap="round"
            />
            <ellipse cx={-194} cy={-34 + tailWhip} rx={11} ry={6} fill="#04080e" stroke={SC.amber} strokeOpacity={0.58} strokeWidth={1.3} />

            {/* Far legs (dimmer slate rim) */}
            <g transform={`translate(-76, -12) rotate(${hDeg2.toFixed(1)})`}>
              <path d="M -13,-8 Q -18,22 -9,56 L -14,72 Q -4,75 4,71 Q 10,36 13,-8 Z" fill="#03070c" stroke={SC.slate} strokeOpacity={0.32} strokeWidth={1.2} />
            </g>
            <g transform={`translate(54, -8) rotate(${fDeg2.toFixed(1)})`}>
              <path d="M -10,-8 Q -7,24 -1,56 L 0,70 Q 10,72 15,67 Q 15,32 10,-8 Z" fill="#03070c" stroke={SC.slate} strokeOpacity={0.32} strokeWidth={1.2} />
            </g>

            {/* Layer 1: Unified dark predator silhouette fill (torso + near legs merged seamlessly without interior joint borders) */}
            <path
              d="M -98,-26 C -82,-38 -28,-34 22,-36 C 36,-54 58,-72 86,-72 L 104,-82 L 114,-68 C 128,-62 144,-50 150,-38 C 148,-30 144,-22 138,-18 L 122,-18 C 122,-4 108,16 86,24 L 68,14 C 36,16 -8,14 -42,8 C -68,14 -88,12 -98,-6 Z"
              fill="#030a12"
            />
            <g transform={`translate(-72, -12) rotate(${hDeg1.toFixed(1)})`}>
              <path d="M -17,-10 Q -23,22 -12,58 L -16,74 Q -4,78 6,73 Q 15,38 17,-8 Z" fill="#030a12" />
            </g>
            <g transform={`translate(56, -8) rotate(${fDeg1.toFixed(1)})`}>
              <path d="M -13,-8 Q -10,24 -3,58 L -2,72 Q 9,75 16,70 Q 19,34 14,-8 Z" fill="#030a12" />
            </g>

            {/* Layer 2: Crisp bone-cream & warm amber exterior rim highlights only */}
            <path
              d="M -96,-26 C -82,-38 -28,-34 22,-36 C 36,-54 58,-72 86,-72 L 104,-82 L 114,-68 C 128,-62 144,-50 150,-38 C 148,-30 144,-22 138,-18 L 122,-18 C 122,-4 108,16 86,24"
              fill="none"
              stroke={SC.amber}
              strokeOpacity={0.85}
              strokeWidth={2.4}
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M -46,8 C -10,14 34,16 66,14"
              fill="none"
              stroke={SC.bone}
              strokeOpacity={0.42}
              strokeWidth={1.6}
              strokeLinecap="round"
            />
            <g transform={`translate(-72, -12) rotate(${hDeg1.toFixed(1)})`}>
              <path d="M -17,0 Q -21,28 -12,58 L -16,74 Q -4,78 6,73 Q 14,42 16,4" fill="none" stroke={SC.bone} strokeOpacity={0.54} strokeWidth={1.6} strokeLinecap="round" />
            </g>
            <g transform={`translate(56, -8) rotate(${fDeg1.toFixed(1)})`}>
              <path d="M -12,4 Q -9,30 -3,58 L -2,72 Q 9,75 16,70 Q 18,38 14,2" fill="none" stroke={SC.bone} strokeOpacity={0.58} strokeWidth={1.6} strokeLinecap="round" />
            </g>
            <path
              d="M 86,-52 L 66,-30 L 82,-18 L 62,2"
              fill="none"
              stroke={SC.amber}
              strokeOpacity={0.44}
              strokeWidth={1.8}
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </g>

          {/* Foreground organic curved tall grass scrolling seamlessly (zero vertical seam strokes) */}
          <g>
            {Array.from({ length: 7 }, (_, tileIdx) => {
              const tx = tileIdx * 360 - grassScrollFront;
              const ridgeD =
                "M 0,14 Q 14,-36 30,-64 Q 24,-10 42,10 Q 62,-54 84,-92 Q 74,-12 96,12 Q 118,-38 138,-68 Q 130,-8 152,14 Q 178,-58 202,-88 Q 192,-10 214,12 Q 238,-40 258,-70 Q 250,-8 274,14 Q 296,-52 320,-84 Q 312,-8 336,12 Q 348,-18 360,14";
              return (
                <g key={`fg-grass-${tileIdx}`} transform={`translate(${tx.toFixed(1)}, 866)`}>
                  <path d={`${ridgeD} L 360,240 L 0,240 Z`} fill="#03060b" />
                  <path d={ridgeD} fill="none" stroke={SC.amber} strokeOpacity={0.34} strokeWidth={1.5} strokeLinecap="round" />
                </g>
              );
            })}
          </g>
        </svg>

        {chaseLabelA > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: chaseLabelA, pointerEvents: "none" }}>
            <MinimalLabel text="THEY CHASE YOU" color={SC.bone} x={960} y={142} size={66} delay={0} />
          </div>
        )}
      </StageBeat>

      {/* BEAT 5A-1: Different Category - Largest Living Reptile (Zoom In) */}
      <StageBeat frame={frame} from={b5a1Start} to={b5a1End} fade={8}>
        <StoryPlate
          src="saltwatercroc/media/ch0-ambush-engineer.jpg"
          progress={b5a1Prog}
          zoomFrom={1.0}
          zoomTo={1.18}
          panXFrom={-18}
          panXTo={18}
          tintOpacity={0.2}
        />
        {reptileA > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: reptileA, pointerEvents: "none" }}>
            <MinimalLabel text="LARGEST LIVING REPTILE" color={SC.bone} x={960} y={96} size={54} delay={0} />
          </div>
        )}
      </StageBeat>

      {/* BEAT 5A-2: Strongest Measured Bite - Terrifying Gaping Open Jaws (Zoom In) */}
      <StageBeat frame={frame} from={b5a2Start} to={b5a2End} fade={8}>
        <StoryPlate
          src="saltwatercroc/media/ch0-open-jaw.jpg"
          progress={b5a2Prog}
          zoomFrom={1.02}
          zoomTo={1.24}
          panYFrom={6}
          panYTo={-8}
          tintOpacity={0.14}
        />
        {biteA > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: biteA, pointerEvents: "none" }}>
            <MinimalLabel text="STRONGEST BITE ALIVE" color={SC.amber} x={960} y={74} size={54} delay={0} />
          </div>
        )}
      </StageBeat>

      {/* BEAT 5B: Already Waiting -> Launch Hook (Zoom In) */}
      <StageBeat frame={frame} from={b5bStart} to={b5bEnd} fade={10}>
        <StoryPlate
          src="saltwatercroc/broll/wild-saltie.jpg"
          progress={b5bProg}
          zoomFrom={1.02}
          zoomTo={1.24}
          panYFrom={8}
          panYTo={-14}
          tintOpacity={0.44}
        />
        {waitsA > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: waitsA, pointerEvents: "none" }}>
            <MinimalLabel text="IT WAITS." color={SC.crimson} x={960} y={832} size={80} delay={0} />
          </div>
        )}
        <div
          style={{
            position: "absolute",
            left: 44,
            bottom: 34,
            padding: "8px 16px",
            borderRadius: 8,
            background: "rgba(5, 11, 18, 0.84)",
            border: "1px solid rgba(240, 236, 226, 0.22)",
            fontFamily: MONO,
            fontSize: 16,
            fontWeight: 700,
            color: SC.bone,
            letterSpacing: 0.8,
            pointerEvents: "none",
          }}
        >
          Photo: Tisha Mukherjee / Wikimedia Commons
        </div>
      </StageBeat>
    </div>
  );
};
