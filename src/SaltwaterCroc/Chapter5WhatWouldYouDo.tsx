import React from "react";
import { useCurrentFrame } from "remotion";
import { BiomeCanvas } from "../StoryKit/BiomeCanvas";
import { SvgCheck } from "../StoryKit/DataViz";
import { MinimalLabel } from "../StoryKit/RetentionUI";
import { StageBeat, StoryPlate } from "../StoryKit/StoryPlate";
import { MONO, SC, easeInOutCubic, easeOutCubic, fadeWindow, ramp, svgGlow } from "../StoryKit/theme";
import { makeStoryCue } from "../StoryKit/timing";
import { TIMINGS, WORDS } from "./data";

// Lock native 1920x1080 StoryPlate point (ix, iy) cleanly to current zoom + pan transform
const lockPt = (ix: number, iy: number, scale: number, tx = 0, ty = 0): [number, number] => [
  960 + (ix - 960) * scale + tx,
  540 + (iy - 540) * scale + ty,
];

export const Chapter5WhatWouldYouDo: React.FC = () => {
  const frame = useCurrentFrame();
  const cue = makeStoryCue(WORDS, TIMINGS, "ch5");

  // Synchronized word-level cues
  const am2F = cue("two in the morning");
  const whatDoF = cue("what would you actually do");
  const breakF = cue("break it down");
  const zigF = cue("run in a zig-zag");
  const burstF = cue("one brutal burst");
  const tiresF = cue("tires fast");
  const extra2F = cue("two extra seconds");
  const freezeF = cue("freeze and stay");
  const domesF = cue("black sensory domes");
  const weightF = cue("weight settle into the mud");
  const boatF = cue("small boat");
  const sweetBoatF = cue("Sweetheart's aluminum");
  const valAirF = cue("Val Plumwood");
  const playDeadF = cue("playing dead");
  const effortF = cue("saving it the effort");
  const verdictF = cue("honest verdict");
  const beforeStrikeF = cue("before the strike");
  const m50F = cue("fifty meters back");
  const noFishF = cue("never clean fish");
  const sameHrF = cue("same hour twice");
  const skipZigF = cue("skip the zig-zag");
  const sprintF = cue("sprint straight away");
  const offSwF = cue("two off-switches");
  const eyesSwF = cue("straight into its eyes");
  const flapSwF = cue("pry open that throat flap");
  const floodF = cue("flooding its airway");

  // Beat boundaries
  const b1Start = 0;
  const b1End = Math.max(240, zigF - 20);

  const b2Start = Math.max(12, zigF - 28);
  const b2End = freezeF - 12;

  const b3Start = Math.max(b2Start + 20, freezeF - 20);
  const b3End = boatF - 48;

  const b4aStart = Math.max(b3Start + 20, b3End - 8);
  const b4aEnd = valAirF - 6;

  const b4bStart = Math.max(b4aStart + 16, valAirF - 12);
  const b4bEnd = playDeadF - 76;

  const b5Start = Math.max(b4bStart + 16, b4bEnd - 8);
  const b5End = verdictF - 6;

  const b6Start = Math.max(b5Start + 20, verdictF - 12);
  const b6End = skipZigF - 25;

  const b7Start = Math.max(b6Start + 20, b6End - 8);
  const b7End = offSwF - 80;

  const b8Start = Math.max(b7Start + 16, b7End - 10);
  const b8End = cue.len;

  // ---- Beat 1: 2:00 AM Bank Charge ----
  const b1Prog = ramp(frame, b1Start, b1End, 0, 1);
  const l1Am2A = fadeWindow(frame, Math.max(8, am2F - 110), Math.max(20, am2F - 90), whatDoF - 10, whatDoF);
  const l1WhatA = fadeWindow(frame, whatDoF - 10, whatDoF + 4, breakF - 10, breakF);
  const l1BreakA = fadeWindow(frame, breakF - 8, breakF + 4, b1End - 8, b1End);

  // ---- Beat 2: Option 1 Zig-Zag Fails (Top-Down Vector Map) ----
  const zigP = ramp(frame, zigF - 8, Math.max(zigF + 60, extra2F - 30), 0, 1);
  const runnerX = 430 + 470 * zigP;
  const runnerY = 540 + Math.sin(zigP * Math.PI * 5.0) * 145;
  const zigPathPts: string[] = [];
  for (let i = 0; i <= 50; i++) {
    const u = (i / 50) * zigP;
    const x = 430 + 470 * u;
    const y = 540 + Math.sin(u * Math.PI * 5.0) * 145;
    zigPathPts.push(`${i === 0 ? "M" : "L"} ${x.toFixed(1)},${y.toFixed(1)}`);
  }
  const crocBurstP = easeOutCubic(ramp(frame, burstF - 12, tiresF + 14, 0, 1));
  const crocBurstX = 240 + 560 * crocBurstP;
  const zigFailP = easeOutCubic(ramp(frame, extra2F - 60, extra2F - 40, 0, 1));

  const l2OptA = fadeWindow(frame, b2Start + 6, zigF + 12, burstF - 90, burstF - 76);
  const l2CheA = fadeWindow(frame, burstF - 82, burstF - 66, burstF - 10, burstF);
  const l2BurA = fadeWindow(frame, burstF - 8, burstF + 6, extra2F - 58, extra2F - 46);
  const l2FailA = fadeWindow(frame, extra2F - 50, extra2F - 36, b2End - 8, b2End);

  // ---- Beat 3: Option 2 Freeze Still (boot: 480, 672; snout dots: 720..1166) ----
  const b3Prog = ramp(frame, b3Start, b3End, 0, 1);
  const b3Ease = easeInOutCubic(b3Prog);
  const b3Scale = 1.0 + 0.22 * b3Ease;
  const b3BootPt = lockPt(480, 672, b3Scale);
  const b3DomesGlow = ramp(frame, domesF - 16, domesF + 14, 0.2, 1);
  const b3VibPhase = ((Math.max(0, frame - b3Start)) * 0.05) % 1;
  const b3SnoutDots: [number, number][] = [
    [720, 622],
    [768, 636],
    [824, 646],
    [886, 650],
    [954, 644],
    [1024, 634],
    [1096, 622],
    [1166, 610],
  ];

  const l3OptA = fadeWindow(frame, b3Start + 6, freezeF + 10, domesF - 10, domesF);
  const l3DomeA = fadeWindow(frame, domesF - 8, domesF + 6, weightF - 10, weightF);
  const l3FeltA = fadeWindow(frame, weightF - 8, weightF + 6, b3End - 8, b3End);

  // ---- Beat 4A: Boat Callback ----
  const b4aProg = ramp(frame, b4aStart, b4aEnd, 0, 1);
  const b4aSlashP = easeOutCubic(ramp(frame, sweetBoatF - 10, sweetBoatF + 10, 0, 1));
  const l4aOptA = fadeWindow(frame, b4aStart + 4, b4aStart + 18, sweetBoatF - 10, sweetBoatF);
  const l4aSwA = fadeWindow(frame, sweetBoatF - 8, sweetBoatF + 4, b4aEnd - 8, b4aEnd);

  // ---- Beat 4B: Branch Callback ----
  const b4bProg = ramp(frame, b4bStart, b4bEnd, 0, 1);
  const b4bSlashP = easeOutCubic(ramp(frame, b4bStart + 18, b4bStart + 42, 0, 1));

  // ---- Beat 5: Play Dead Callback ----
  const b5Prog = ramp(frame, b5Start, b5End, 0, 1);
  const b5SlashP = easeOutCubic(ramp(frame, effortF - 24, effortF - 4, 0, 1));
  const l5OptA = fadeWindow(frame, b5Start + 4, playDeadF + 10, effortF - 30, effortF - 18);
  const l5NotA = fadeWindow(frame, effortF - 24, effortF - 10, b5End - 8, b5End);

  // ---- Beat 6: Safe Camp 50M Back (river: 340, 635 -> tent: 1585, 480) ----
  const b6Prog = ramp(frame, b6Start, b6End, 0, 1);
  const b6Ease = easeInOutCubic(b6Prog);
  const b6Scale = 1.0 + 0.2 * b6Ease;
  const b6PanX = -10 + 24 * b6Ease;
  const riverPt = lockPt(340, 635, b6Scale, b6PanX, 0);
  const tentPt = lockPt(1585, 480, b6Scale, b6PanX, 0);
  const mid50Pt: [number, number] = [(riverPt[0] + tentPt[0]) * 0.5, (riverPt[1] + tentPt[1]) * 0.5];
  const m50LineP = easeOutCubic(ramp(frame, m50F - 14, m50F + 12, 0, 1));
  const m50A = fadeWindow(frame, m50F - 18, m50F - 2, b6End - 10, b6End);

  const l6OddsA = fadeWindow(frame, b6Start + 4, verdictF + 16, beforeStrikeF - 10, beforeStrikeF);
  const l6WinA = fadeWindow(frame, beforeStrikeF - 8, beforeStrikeF + 6, m50F - 10, m50F);
  const l6CampA = fadeWindow(frame, m50F - 8, m50F + 6, noFishF - 10, noFishF);
  const l6FishA = fadeWindow(frame, noFishF - 8, noFishF + 6, sameHrF - 10, sameHrF);
  const l6RoutA = fadeWindow(frame, sameHrF - 8, sameHrF + 6, b6End - 8, b6End);

  // ---- Beat 7: Sprint Straight Away (Top-Down Vector) ----
  const b7SprintP = easeOutCubic(ramp(frame, sprintF - 12, sprintF + 34, 0, 1));
  const b7ArrowX = 320 + 1320 * b7SprintP;
  const l7SkipA = fadeWindow(frame, b7Start + 4, skipZigF + 6, sprintF - 6, sprintF + 4);
  const l7SprintA = fadeWindow(frame, sprintF - 4, sprintF + 8, b7End - 8, b7End);

  // ---- Beat 8: Two Off-Switches (Eye: 1054, 213; Valve: 1175, 552) ----
  const b8Prog = ramp(frame, b8Start, b8End, 0, 1);
  const b8Ease = easeInOutCubic(b8Prog);
  const b8Scale = 1.12 + 0.12 * b8Ease;
  const b8PanX = 10 - 24 * b8Ease;
  const b8PanY = 55 + 55 * b8Ease;
  const tEyePt = lockPt(1054, 213, b8Scale, b8PanX, b8PanY);
  const tValvePt = lockPt(1175, 552, b8Scale, b8PanX, b8PanY);
  const tFlowInPt = lockPt(310, 548, b8Scale, b8PanX, b8PanY);
  const tFlowOutPt = lockPt(1620, 588, b8Scale, b8PanX, b8PanY);

  const t1EyeA = fadeWindow(frame, eyesSwF - 18, eyesSwF + 2, flapSwF - 6, flapSwF + 12);
  const t2FlapA = fadeWindow(frame, flapSwF - 16, flapSwF + 4, b8End - 2, b8End + 2);
  const t2FloodP = easeOutCubic(ramp(frame, floodF - 12, floodF + 18, 0, 1));
  const prySpread = 18 * easeOutCubic(ramp(frame, flapSwF - 10, flapSwF + 16, 0, 1));

  const l8IntroA = fadeWindow(frame, b8Start + 4, offSwF + 12, eyesSwF - 10, eyesSwF);
  const l8EyeA = fadeWindow(frame, eyesSwF - 8, eyesSwF + 4, flapSwF - 10, flapSwF);
  const l8FlapA = fadeWindow(frame, flapSwF - 8, flapSwF + 4, floodF - 10, floodF);
  const l8FloodA = fadeWindow(frame, floodF - 8, floodF + 4, b8End - 2, b8End + 2);

  return (
    <div style={{ position: "relative", width: 1920, height: 1080, overflow: "hidden", backgroundColor: SC.bg0 }}>
      <BiomeCanvas biome="jungle-night" seed={55} rayStrength={0.75} />

      {/* BEAT 1: 2:00 AM Bank Charge */}
      <StageBeat frame={frame} from={b1Start} to={b1End} fade={10}>
        <StoryPlate
          src="saltwatercroc/media/ch5-bank-charge.jpg"
          progress={b1Prog}
          zoomFrom={1.0}
          zoomTo={1.24}
          tintOpacity={0.14}
        />

        {l1Am2A > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: l1Am2A, pointerEvents: "none" }}>
            <MinimalLabel text="2:00 AM ON THE BANK" color={SC.bone} x={960} y={76} size={54} delay={0} />
          </div>
        )}
        {l1WhatA > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: l1WhatA, pointerEvents: "none" }}>
            <MinimalLabel text="WHAT WOULD YOU DO?" color={SC.crimson} x={960} y={76} size={58} delay={0} />
          </div>
        )}
        {l1BreakA > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: l1BreakA, pointerEvents: "none" }}>
            <MinimalLabel text="LET'S BREAK IT DOWN" color={SC.amber} x={960} y={76} size={54} delay={0} />
          </div>
        )}
      </StageBeat>

      {/* BEAT 2: Option 1 - Zig-Zag Fails (Top-Down Tactical Vector) */}
      <StageBeat frame={frame} from={b2Start} to={b2End} fade={8}>
        <svg
          width={1920}
          height={1080}
          viewBox="0 0 1920 1080"
          style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
        >
          <defs>
            <linearGradient id="ch5_river_bank" gradientUnits="userSpaceOnUse" x1={0} y1={0} x2={340} y2={0}>
              <stop offset="0%" stopColor="#072233" stopOpacity={0.95} />
              <stop offset="100%" stopColor="#0b3044" stopOpacity={0.62} />
            </linearGradient>
          </defs>

          {/* River zone on left */}
          <rect x={0} y={190} width={310} height={740} fill="url(#ch5_river_bank)" />
          <line x1={310} y1={190} x2={310} y2={930} stroke={SC.teal} strokeWidth={3} strokeOpacity={0.65} />
          <text x={155} y={248} textAnchor="middle" fontFamily={MONO} fontSize={22} fontWeight={800} letterSpacing={2} fill={SC.teal}>
            RIVER
          </text>

          {/* Translucent danger burst zone */}
          <rect
            x={310}
            y={230}
            width={630}
            height={660}
            fill="rgba(230, 57, 70, 0.10)"
            stroke={SC.crimson}
            strokeOpacity={0.35}
            strokeWidth={2}
            strokeDasharray="10 8"
          />

          {/* Zig-zag runner trace & moving dot */}
          {zigPathPts.length >= 2 && (
            <path
              d={zigPathPts.join(" ")}
              fill="none"
              stroke={SC.amber}
              strokeWidth={4.5}
              strokeDasharray="14 10"
              strokeLinecap="round"
            />
          )}
          <circle cx={runnerX} cy={runnerY} r={14} fill={SC.amber} style={{ filter: svgGlow(SC.amber, 7) }} />

          {/* Crocodile brute burst arrow surging forward & stalling */}
          {crocBurstP > 0.02 && (
            <g>
              <line
                x1={230}
                y1={540}
                x2={crocBurstX}
                y2={540}
                stroke={SC.crimson}
                strokeWidth={12}
                strokeLinecap="round"
                style={{ filter: svgGlow(SC.crimson, 8) }}
              />
              <path
                d={`M ${(crocBurstX + 26).toFixed(1)},540 L ${(crocBurstX - 18).toFixed(1)},512 L ${(crocBurstX - 18).toFixed(1)},568 Z`}
                fill={SC.crimson}
              />
            </g>
          )}

          {/* Crimson X crossing out zig-zag */}
          {zigFailP > 0.02 && (
            <g opacity={zigFailP}>
              <line
                x1={470}
                y1={360}
                x2={470 + 420 * zigFailP}
                y2={360 + 360 * zigFailP}
                stroke={SC.crimson}
                strokeWidth={12}
                strokeLinecap="round"
                style={{ filter: svgGlow(SC.crimson, 8) }}
              />
              <line
                x1={890}
                y1={360}
                x2={890 - 420 * zigFailP}
                y2={360 + 360 * zigFailP}
                stroke={SC.crimson}
                strokeWidth={12}
                strokeLinecap="round"
                style={{ filter: svgGlow(SC.crimson, 8) }}
              />
            </g>
          )}
        </svg>

        {l2OptA > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: l2OptA, pointerEvents: "none" }}>
            <MinimalLabel text="OPTION 1: ZIG-ZAG" color={SC.amber} x={960} y={82} size={56} delay={0} />
          </div>
        )}
        {l2CheA > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: l2CheA, pointerEvents: "none" }}>
            <MinimalLabel text="NOT A CHEETAH" color={SC.bone} x={960} y={82} size={56} delay={0} />
          </div>
        )}
        {l2BurA > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: l2BurA, pointerEvents: "none" }}>
            <MinimalLabel text="ONE BURST, TIRES FAST" color={SC.amber} x={960} y={82} size={54} delay={0} />
          </div>
        )}
        {l2FailA > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: l2FailA, pointerEvents: "none" }}>
            <MinimalLabel text="ZIG-ZAG FAILS" color={SC.crimson} x={960} y={82} size={60} delay={0} />
          </div>
        )}
      </StageBeat>

      {/* BEAT 3: Option 2 - Freeze In The Shallows (boot: 480, 672 -> snout dots) */}
      <StageBeat frame={frame} from={b3Start} to={b3End} fade={8}>
        <StoryPlate
          src="saltwatercroc/media/ch5-freeze-shallows.jpg"
          progress={b3Prog}
          zoomFrom={1.0}
          zoomTo={1.22}
          tintOpacity={0.14}
        />
        <svg
          width={1920}
          height={1080}
          viewBox="0 0 1920 1080"
          style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
        >
          {[0, 0.35, 0.7].map((off, idx) => {
            const ph = (b3VibPhase + off) % 1;
            const r = (44 + ph * 310) * b3Scale;
            return (
              <circle
                key={idx}
                cx={b3BootPt[0]}
                cy={b3BootPt[1]}
                r={r}
                fill="none"
                stroke={frame >= weightF - 10 ? SC.crimson : SC.amber}
                strokeWidth={2.6}
                strokeOpacity={(1 - ph) * 0.65}
              />
            );
          })}

          {b3SnoutDots.map((pt, idx) => {
            const [vx, vy] = lockPt(pt[0], pt[1], b3Scale);
            const pulse = 0.55 + 0.45 * Math.sin(frame * 0.24 - idx * 0.6);
            return (
              <circle
                key={idx}
                cx={vx}
                cy={vy}
                r={(4.2 + pulse * 2.2) * b3Scale}
                fill={frame >= weightF - 10 ? SC.crimson : SC.amber}
                fillOpacity={b3DomesGlow * 0.9}
                style={{ filter: svgGlow(frame >= weightF - 10 ? SC.crimson : SC.amber, 6) }}
              />
            );
          })}
        </svg>

        {l3OptA > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: l3OptA, pointerEvents: "none" }}>
            <MinimalLabel text="OPTION 2: FREEZE STILL" color={SC.bone} x={960} y={76} size={54} delay={0} />
          </div>
        )}
        {l3DomeA > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: l3DomeA, pointerEvents: "none" }}>
            <MinimalLabel text="BLACK SENSORY DOMES" color={SC.amber} x={960} y={76} size={56} delay={0} />
          </div>
        )}
        {l3FeltA > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: l3FeltA, pointerEvents: "none" }}>
            <MinimalLabel text="IT ALREADY FELT YOU" color={SC.crimson} x={960} y={76} size={56} delay={0} />
          </div>
        )}
      </StageBeat>

      {/* BEAT 4A: Option 3A - Boat Callback */}
      <StageBeat frame={frame} from={b4aStart} to={b4aEnd} fade={8}>
        <StoryPlate
          src="saltwatercroc/media/ch4-sweetheart-boat.jpg"
          progress={b4aProg}
          zoomFrom={1.08}
          zoomTo={1.26}
          tintOpacity={0.16}
        />
        <svg
          width={1920}
          height={1080}
          viewBox="0 0 1920 1080"
          style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
        >
          {b4aSlashP > 0.02 && (
            <g opacity={0.85}>
              <line
                x1={460}
                y1={280}
                x2={460 + 1000 * b4aSlashP}
                y2={280 + 560 * b4aSlashP}
                stroke={SC.crimson}
                strokeWidth={13}
                strokeLinecap="round"
                style={{ filter: svgGlow(SC.crimson, 8) }}
              />
              <line
                x1={1460}
                y1={280}
                x2={1460 - 1000 * b4aSlashP}
                y2={280 + 560 * b4aSlashP}
                stroke={SC.crimson}
                strokeWidth={13}
                strokeLinecap="round"
                style={{ filter: svgGlow(SC.crimson, 8) }}
              />
            </g>
          )}
        </svg>

        {l4aOptA > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: l4aOptA, pointerEvents: "none" }}>
            <MinimalLabel text="OPTION 3: BOAT OR BRANCH" color={SC.amber} x={960} y={76} size={52} delay={0} />
          </div>
        )}
        {l4aSwA > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: l4aSwA, pointerEvents: "none" }}>
            <MinimalLabel text="SWEETHEART CHEWED BOATS" color={SC.crimson} x={960} y={76} size={54} delay={0} />
          </div>
        )}
      </StageBeat>

      {/* BEAT 4B: Option 3B - Branch Callback */}
      <StageBeat frame={frame} from={b4bStart} to={b4bEnd} fade={8}>
        <StoryPlate
          src="saltwatercroc/media/ch4-paperbark-launch.jpg"
          progress={b4bProg}
          zoomFrom={1.08}
          zoomTo={1.26}
          tintOpacity={0.16}
        />
        <svg
          width={1920}
          height={1080}
          viewBox="0 0 1920 1080"
          style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
        >
          {b4bSlashP > 0.02 && (
            <g opacity={0.85}>
              <line
                x1={460}
                y1={280}
                x2={460 + 1000 * b4bSlashP}
                y2={280 + 560 * b4bSlashP}
                stroke={SC.crimson}
                strokeWidth={13}
                strokeLinecap="round"
                style={{ filter: svgGlow(SC.crimson, 8) }}
              />
              <line
                x1={1460}
                y1={280}
                x2={1460 - 1000 * b4bSlashP}
                y2={280 + 560 * b4bSlashP}
                stroke={SC.crimson}
                strokeWidth={13}
                strokeLinecap="round"
                style={{ filter: svgGlow(SC.crimson, 8) }}
              />
            </g>
          )}
        </svg>

        <MinimalLabel text="PULLED FROM MID-AIR" color={SC.crimson} x={960} y={76} size={56} delay={4} />
      </StageBeat>

      {/* BEAT 5: Option 4 - Play Dead Fails */}
      <StageBeat frame={frame} from={b5Start} to={b5End} fade={8}>
        <StoryPlate
          src="saltwatercroc/media/ch0-open-jaw.jpg"
          progress={b5Prog}
          zoomFrom={1.06}
          zoomTo={1.26}
          tintOpacity={0.22}
        />
        <svg
          width={1920}
          height={1080}
          viewBox="0 0 1920 1080"
          style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
        >
          {b5SlashP > 0.02 && (
            <g opacity={0.88}>
              <line
                x1={460}
                y1={280}
                x2={460 + 1000 * b5SlashP}
                y2={280 + 560 * b5SlashP}
                stroke={SC.crimson}
                strokeWidth={14}
                strokeLinecap="round"
                style={{ filter: svgGlow(SC.crimson, 10) }}
              />
              <line
                x1={1460}
                y1={280}
                x2={1460 - 1000 * b5SlashP}
                y2={280 + 560 * b5SlashP}
                stroke={SC.crimson}
                strokeWidth={14}
                strokeLinecap="round"
                style={{ filter: svgGlow(SC.crimson, 10) }}
              />
            </g>
          )}
        </svg>

        {l5OptA > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: l5OptA, pointerEvents: "none" }}>
            <MinimalLabel text="OPTION 4: PLAY DEAD" color={SC.bone} x={960} y={76} size={56} delay={0} />
          </div>
        )}
        {l5NotA > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: l5NotA, pointerEvents: "none" }}>
            <MinimalLabel text="NOT A SURVIVAL TACTIC" color={SC.crimson} x={960} y={76} size={56} delay={0} />
          </div>
        )}
      </StageBeat>

      {/* BEAT 6: Safe Camp 50M Back (river: 340, 635 -> tent: 1585, 480) */}
      <StageBeat frame={frame} from={b6Start} to={b6End} fade={8}>
        <StoryPlate
          src="saltwatercroc/media/ch5-safe-camp-50m.jpg"
          progress={b6Prog}
          zoomFrom={1.0}
          zoomTo={1.2}
          panXFrom={-10}
          panXTo={14}
          tintOpacity={0.16}
        />
        <svg
          width={1920}
          height={1080}
          viewBox="0 0 1920 1080"
          style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
        >
          {m50A > 0.01 && (
            <g opacity={m50A}>
              <line
                x1={riverPt[0]}
                y1={riverPt[1] - 28}
                x2={riverPt[0]}
                y2={riverPt[1] + 28}
                stroke={SC.emerald}
                strokeWidth={4}
                strokeLinecap="round"
              />
              <line
                x1={riverPt[0]}
                y1={riverPt[1]}
                x2={riverPt[0] + (tentPt[0] - riverPt[0]) * m50LineP}
                y2={riverPt[1] + (tentPt[1] - riverPt[1]) * m50LineP}
                stroke={SC.emerald}
                strokeWidth={4}
                strokeDasharray="16 10"
                style={{ filter: svgGlow(SC.emerald, 6) }}
              />
              {m50LineP > 0.9 && (
                <line
                  x1={tentPt[0]}
                  y1={tentPt[1] - 28}
                  x2={tentPt[0]}
                  y2={tentPt[1] + 28}
                  stroke={SC.emerald}
                  strokeWidth={4}
                  strokeLinecap="round"
                />
              )}
              <g transform={`translate(${mid50Pt[0].toFixed(1)}, ${(mid50Pt[1] - 46).toFixed(1)})`} opacity={m50LineP}>
                <rect
                  x={-88}
                  y={-28}
                  width={176}
                  height={56}
                  rx={28}
                  fill="rgba(5, 11, 18, 0.92)"
                  stroke={SC.emerald}
                  strokeWidth={2.5}
                  style={{ filter: svgGlow(SC.emerald, 6) }}
                />
                <SvgCheck x={-50} y={0} size={22} color={SC.emerald} />
                <text x={14} y={9} textAnchor="middle" fontFamily={MONO} fontSize={26} fontWeight={800} fill={SC.emerald}>
                  50M
                </text>
              </g>
            </g>
          )}
        </svg>

        {l6OddsA > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: l6OddsA, pointerEvents: "none" }}>
            <MinimalLabel text="ODDS STACKED AGAINST YOU" color={SC.crimson} x={960} y={76} size={54} delay={0} />
          </div>
        )}
        {l6WinA > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: l6WinA, pointerEvents: "none" }}>
            <MinimalLabel text="WIN BEFORE THE STRIKE" color={SC.amber} x={960} y={76} size={56} delay={0} />
          </div>
        )}
        {l6CampA > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: l6CampA, pointerEvents: "none" }}>
            <MinimalLabel text="CAMP 50 METERS BACK" color={SC.emerald} x={960} y={76} size={56} delay={0} />
          </div>
        )}
        {l6FishA > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: l6FishA, pointerEvents: "none" }}>
            <MinimalLabel text="NEVER CLEAN FISH THERE" color={SC.amber} x={960} y={76} size={54} delay={0} />
          </div>
        )}
        {l6RoutA > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: l6RoutA, pointerEvents: "none" }}>
            <MinimalLabel text="BREAK YOUR ROUTINE" color={SC.emerald} x={960} y={76} size={56} delay={0} />
          </div>
        )}
      </StageBeat>

      {/* BEAT 7: On Dry Ground - Sprint Straight Away */}
      <StageBeat frame={frame} from={b7Start} to={b7End} fade={6}>
        <svg
          width={1920}
          height={1080}
          viewBox="0 0 1920 1080"
          style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
        >
          {/* Faded dashed crossed-out zig-zag */}
          <path
            d="M 320,660 Q 430,520 540,660 T 760,660"
            fill="none"
            stroke={SC.slate}
            strokeOpacity={0.35}
            strokeWidth={3.5}
            strokeDasharray="10 8"
          />
          <line x1={440} y1={560} x2={640} y2={720} stroke={SC.crimson} strokeOpacity={0.55} strokeWidth={5} strokeLinecap="round" />
          <line x1={640} y1={560} x2={440} y2={720} stroke={SC.crimson} strokeOpacity={0.55} strokeWidth={5} strokeLinecap="round" />

          {/* Clean straight emerald escape vector past burst zone */}
          <line x1={960} y1={240} x2={960} y2={880} stroke={SC.slate} strokeOpacity={0.28} strokeWidth={2} strokeDasharray="10 8" />
          <line
            x1={320}
            y1={500}
            x2={b7ArrowX}
            y2={500}
            stroke={SC.emerald}
            strokeWidth={12}
            strokeLinecap="round"
            style={{ filter: svgGlow(SC.emerald, 9) }}
          />
          <path
            d={`M ${(b7ArrowX + 32).toFixed(1)},500 L ${(b7ArrowX - 20).toFixed(1)},468 L ${(b7ArrowX - 20).toFixed(1)},532 Z`}
            fill={SC.emerald}
          />
          {b7SprintP > 0.8 && <SvgCheck x={1700} y={500} size={46} color={SC.emerald} alpha={1} />}
        </svg>

        {l7SkipA > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: l7SkipA, pointerEvents: "none" }}>
            <MinimalLabel text="SKIP THE ZIG-ZAG" color={SC.amber} x={960} y={84} size={58} delay={0} />
          </div>
        )}
        {l7SprintA > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: l7SprintA, pointerEvents: "none" }}>
            <MinimalLabel text="SPRINT STRAIGHT AWAY" color={SC.emerald} x={960} y={84} size={60} delay={0} />
          </div>
        )}
      </StageBeat>

      {/* BEAT 8: Two Off-Switches (Eye: 1054, 213; Palatal Valve: 1175, 552) */}
      <StageBeat frame={frame} from={b8Start} to={b8End} fade={8}>
        <StoryPlate
          src="saltwatercroc/media/ch2-palatal-valve.jpg"
          progress={b8Prog}
          zoomFrom={1.12}
          zoomTo={1.24}
          panXFrom={10}
          panXTo={-14}
          panYFrom={55}
          panYTo={110}
          tintOpacity={0.14}
        />
        <svg
          width={1920}
          height={1080}
          viewBox="0 0 1920 1080"
          style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
        >
          {/* Target 1: Amber Crosshair on Crocodile Eye */}
          {t1EyeA > 0.01 && (
            <g transform={`translate(${tEyePt[0].toFixed(1)}, ${tEyePt[1].toFixed(1)}) scale(${b8Scale.toFixed(3)})`} opacity={t1EyeA}>
              <circle cx={0} cy={0} r={38} fill="none" stroke={SC.amber} strokeWidth={3.5} style={{ filter: svgGlow(SC.amber, 7) }} />
              <line x1={-52} y1={0} x2={-18} y2={0} stroke={SC.amber} strokeWidth={3} strokeLinecap="round" />
              <line x1={18} y1={0} x2={52} y2={0} stroke={SC.amber} strokeWidth={3} strokeLinecap="round" />
              <line x1={0} y1={-52} x2={0} y2={-18} stroke={SC.amber} strokeWidth={3} strokeLinecap="round" />
              <line x1={0} y1={18} x2={0} y2={52} stroke={SC.amber} strokeWidth={3} strokeLinecap="round" />
            </g>
          )}

          {/* Target 2: Pry Throat Flap Open + Flood Airway */}
          {t2FlapA > 0.01 && (
            <g opacity={t2FlapA}>
              <circle
                cx={tValvePt[0]}
                cy={tValvePt[1]}
                r={54 * b8Scale}
                fill="none"
                stroke={SC.crimson}
                strokeWidth={3.5}
                strokeDasharray="12 8"
                style={{ filter: svgGlow(SC.crimson, 7) }}
              />
              {/* Opposing pry arrows */}
              <g transform={`translate(${tValvePt[0].toFixed(1)}, ${(tValvePt[1] - prySpread * b8Scale).toFixed(1)})`}>
                <path d="M -18,-36 L 0,-56 L 18,-36" fill="none" stroke={SC.crimson} strokeWidth={4} strokeLinecap="round" strokeLinejoin="round" />
              </g>
              <g transform={`translate(${tValvePt[0].toFixed(1)}, ${(tValvePt[1] + prySpread * b8Scale).toFixed(1)})`}>
                <path d="M -18,36 L 0,56 L 18,36" fill="none" stroke={SC.crimson} strokeWidth={4} strokeLinecap="round" strokeLinejoin="round" />
              </g>

              {/* Water streamlines flooding RIGHT PAST valve into rear windpipe */}
              {t2FloodP > 0.02 &&
                [-22, 0, 22].map((dy, idx) => (
                  <line
                    key={idx}
                    x1={tFlowInPt[0]}
                    y1={tFlowInPt[1] + dy * b8Scale}
                    x2={tFlowInPt[0] + (tFlowOutPt[0] - tFlowInPt[0]) * t2FloodP}
                    y2={tFlowInPt[1] + dy * b8Scale + (tFlowOutPt[1] - tFlowInPt[1]) * t2FloodP * 0.4}
                    stroke={SC.teal}
                    strokeOpacity={0.85}
                    strokeWidth={4}
                    strokeDasharray="22 14"
                    strokeDashoffset={-frame * 6.5 - idx * 14}
                    strokeLinecap="round"
                    style={{ filter: svgGlow(SC.teal, 5) }}
                  />
                ))}
            </g>
          )}
        </svg>

        {l8IntroA > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: l8IntroA, pointerEvents: "none" }}>
            <MinimalLabel text="ONLY TWO OFF-SWITCHES" color={SC.amber} x={960} y={50} size={52} delay={0} />
          </div>
        )}
        {l8EyeA > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: l8EyeA, pointerEvents: "none" }}>
            <MinimalLabel text="1. TARGET THE EYES" color={SC.amber} x={960} y={50} size={54} delay={0} />
          </div>
        )}
        {l8FlapA > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: l8FlapA, pointerEvents: "none" }}>
            <MinimalLabel text="2. PRY THROAT FLAP" color={SC.crimson} x={960} y={50} size={54} delay={0} />
          </div>
        )}
        {l8FloodA > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: l8FloodA, pointerEvents: "none" }}>
            <MinimalLabel text="FLOOD THE AIRWAY" color={SC.teal} x={960} y={50} size={56} delay={0} />
          </div>
        )}
      </StageBeat>
    </div>
  );
};
