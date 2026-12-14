import React from "react";
import { useCurrentFrame } from "remotion";
import { BiomeCanvas } from "../StoryKit/BiomeCanvas";
import { MinimalLabel } from "../StoryKit/RetentionUI";
import { StageBeat, StoryPlate } from "../StoryKit/StoryPlate";
import {
  MONO,
  SC,
  clamp01,
  easeInOutCubic,
  easeOutCubic,
  fadeWindow,
  pad2,
  ramp,
  svgGlow,
} from "../StoryKit/theme";
import { makeStoryCue } from "../StoryKit/timing";
import { TIMINGS, WORDS } from "./data";

// Lock native 1920x1080 StoryPlate point (ix, iy) cleanly to current zoom + pan transform
const lockPt = (ix: number, iy: number, scale: number, tx = 0, ty = 0): [number, number] => [
  960 + (ix - 960) * scale + tx,
  540 + (iy - 540) * scale + ty,
];

const safeWin = (f: number, a0: number, a1: number, b0: number, b1: number): number => {
  const s0 = a0;
  const s1 = Math.max(s0 + 1, a1);
  const e0 = Math.max(s1 + 1, b0);
  const e1 = Math.max(e0 + 1, b1);
  return fadeWindow(f, s0, s1, e0, e1);
};

const safeRamp = (f: number, a: number, b: number, v0: number, v1: number): number =>
  ramp(f, a, Math.max(a + 1, b), v0, v1);

const polarPt = (cx: number, cy: number, r: number, deg: number): [number, number] => {
  const rad = (deg * Math.PI) / 180;
  return [cx + Math.cos(rad) * r, cy + Math.sin(rad) * r];
};

export const Chapter2MovementAndSound: React.FC = () => {
  const frame = useCurrentFrame();
  const cue = makeStoryCue(WORDS, TIMINGS, "ch2");

  // Synchronized word-level cues (all verified against words.json ch === "ch2")
  const waterF = cue("Start in the water");
  const cannotSwimF = cue("actually cannot swim");
  const whaleF = cue("like a whale");
  const otterF = cue("like an otter");
  const dogF = cue("even like a dog");
  const denseF = cue("so impossibly dense");
  const anchorF = cue("two-ton anchor");

  const sealsF = cue("seals its nostrils");
  const leapsF = cue("slow-motion leaps");
  const moonF = cue("astronaut walking");
  const breathF = cue("three to five");

  const asleepF = cue("fall completely asleep");
  const bobF = cue("bob to the surface");
  const gulpF = cue("gulp air");
  const sinkBackF = cue("sink right back down");
  const stayOutF = cue("stay out of the river");

  const dryGroundF = cue("on dry ground");
  const july2024F = cue("July twenty twenty-four");
  const rvcF = cue("Royal Veterinary College");
  const hippos32F = cue("thirty-two hippos");
  const cycles169F = cue("sixty-nine movement cycles");
  const stunnedF = cue("stunned even wildlife");

  const gallopF = cue("gallop like horses");
  const diagTrotF = cue("rapid diagonal trot");

  const topSpeedF = cue("hippo hits top");
  const speed30F = cue("thirty kilometers an hour");
  const fourFeetF = cue("lift clean off the ground");
  const pct15F = cue("fifteen percent of every stride");
  const airborneF = cue("literally airborne");
  const sprinterF = cue("trained sprinter on flat");

  const ribsF = cue("feel it in your ribs");
  const barklowF = cue("William Barklow discovered");
  const twoWorldsF = cue("broadcast in two worlds");
  const db115F = cue("one hundred fifteen decibels");
  const concertF = cue("loud as a rock");
  const jawboneF = cue("jawbone simultaneously sends");
  const ownAirF = cue("own the air above");

  // Strict monotonic Beat 1..7 windows
  const b1Start = 0;
  const b1End = Math.max(240, sealsF - 10);

  const b2Start = Math.max(b1Start + 20, b1End - 8);
  const b2End = Math.max(b2Start + 40, asleepF - 14);

  const b3Start = Math.max(b2Start + 20, b2End - 8);
  const b3End = Math.max(b3Start + 40, dryGroundF - 10);

  const b4Start = Math.max(b3Start + 20, b3End - 8);
  const b4End = Math.max(b4Start + 40, gallopF - 10);

  const b5Start = Math.max(b4Start + 20, b4End - 8);
  const b5End = Math.max(b5Start + 40, topSpeedF - 12);

  const b6Start = Math.max(b5Start + 20, b5End - 8);
  const b6End = Math.max(b6Start + 40, ribsF - 12);

  const b7Start = Math.max(b6Start + 20, b6End - 8);
  const b7End = Math.max(b7Start + 40, cue.len);

  // ---- Beat 1: Sinking Anchor (No Swim) ----
  const b1Prog = safeRamp(frame, b1Start, b1End, 0, 1);
  const cardShowP = easeOutCubic(safeRamp(frame, cannotSwimF - 10, whaleF + 8, 0, 1));
  const whaleX = easeOutCubic(safeRamp(frame, whaleF - 4, whaleF + 14, 0, 1));
  const otterX = easeOutCubic(safeRamp(frame, otterF - 4, otterF + 14, 0, 1));
  const dogX = easeOutCubic(safeRamp(frame, dogF - 4, dogF + 14, 0, 1));
  const anchorDropP = easeOutCubic(safeRamp(frame, denseF - 6, anchorF + 24, 0, 1));

  const l1BackA = safeWin(frame, 6, Math.max(24, waterF - 10), cannotSwimF - 10, cannotSwimF);
  const l1NoSwimA = safeWin(frame, cannotSwimF - 8, cannotSwimF + 6, denseF - 12, denseF);
  const l1AnchorA = safeWin(frame, denseF - 10, anchorF + 6, b1End - 6, b1End);

  // ---- Beat 2: Riverbed Moon-Walk + 3-5 Min Breath ----
  const b2Prog = safeRamp(frame, b2Start, b2End, 0, 1);
  const sealsBadgeP = easeOutCubic(safeRamp(frame, sealsF - 8, sealsF + 14, 0, 1));
  const leapArcP = easeOutCubic(safeRamp(frame, leapsF - 8, moonF + 18, 0, 1));
  const breathTimerP = easeOutCubic(safeRamp(frame, breathF - 12, b2End - 18, 0, 1));
  const breathTotalSec = Math.round(300 * breathTimerP);
  const breathMins = Math.floor(breathTotalSec / 60);
  const breathSecs = breathTotalSec % 60;
  const breathRadius = 82;
  const breathCirc = 2 * Math.PI * breathRadius;

  const l2SealsA = safeWin(frame, b2Start + 4, sealsF + 8, leapsF - 10, leapsF);
  const l2MoonA = safeWin(frame, leapsF - 8, leapsF + 8, breathF - 10, breathF);
  const l2BreathA = safeWin(frame, breathF - 8, breathF + 6, b2End - 6, b2End);

  // ---- Beat 3: Sleep Underwater Auto-Breathe Reflex ----
  const bobUpP = easeInOutCubic(safeRamp(frame, bobF - 14, gulpF - 2, 0, 1));
  const gulpPulseP = easeOutCubic(safeRamp(frame, gulpF - 4, sinkBackF - 4, 0, 1));
  const sinkBackP = easeInOutCubic(safeRamp(frame, sinkBackF - 8, stayOutF - 14, 0, 1));
  const hippoDepthY = 695 - 405 * bobUpP + 390 * sinkBackP;
  const traceHeadT = clamp01(safeRamp(frame, b3Start + 12, b3End - 14, 0, 1));
  const l3SleepA = safeWin(frame, b3Start + 4, asleepF + 8, bobF - 10, bobF);
  const l3ReflexA = safeWin(frame, bobF - 8, gulpF + 6, stayOutF - 12, stayOutF);
  const l3StayA = safeWin(frame, stayOutF - 10, stayOutF + 6, b3End - 6, b3End);

  // ---- Beat 4: July 2024 Royal Veterinary College Study ----
  const studyHeadP = easeOutCubic(safeRamp(frame, july2024F - 10, rvcF + 12, 0, 1));
  const count32P = easeOutCubic(safeRamp(frame, hippos32F - 12, hippos32F + 24, 0, 1));
  const count169P = easeOutCubic(safeRamp(frame, cycles169F - 12, cycles169F + 26, 0, 1));
  const anomalyP = easeOutCubic(safeRamp(frame, stunnedF - 10, stunnedF + 18, 0, 1));
  const rvcScanPhase = Math.max(0, frame - b4Start) * 0.14;

  const l4DryA = safeWin(frame, b4Start + 4, dryGroundF + 6, july2024F - 10, july2024F);
  const l4RvcA = safeWin(frame, july2024F - 8, rvcF + 8, hippos32F - 10, hippos32F);
  const l4CyclesA = safeWin(frame, hippos32F - 8, cycles169F + 6, stunnedF - 10, stunnedF);
  const l4StunA = safeWin(frame, stunnedF - 8, stunnedF + 6, b4End - 6, b4End);

  // ---- Beat 5: Rapid Diagonal Trot vs Gallop ----
  const gallopCrossP = easeOutCubic(safeRamp(frame, gallopF + 8, diagTrotF - 12, 0, 1));
  const trotActiveP = easeOutCubic(safeRamp(frame, diagTrotF - 10, diagTrotF + 16, 0, 1));
  const trotPhase = (Math.max(0, frame - b5Start) * 0.11) % 1;
  const pairA = trotPhase < 0.36;
  const pairB = trotPhase >= 0.5 && trotPhase < 0.86;
  const suspended = !pairA && !pairB;

  const l5GallopA = safeWin(frame, b5Start + 4, gallopF + 8, diagTrotF - 10, diagTrotF);
  const l5TrotA = safeWin(frame, diagTrotF - 8, diagTrotF + 6, b5End - 6, b5End);

  // ---- Beat 6: 30 km/h Airborne Charge ----
  const b6Prog = safeRamp(frame, b6Start, b6End, 0, 1);
  const speedBadgeP = easeOutCubic(safeRamp(frame, speed30F - 12, speed30F + 14, 0, 1));
  const airDatumP = safeWin(frame, fourFeetF - 10, fourFeetF + 18, sprinterF - 10, sprinterF + 4);
  const pct15BarP = easeOutCubic(safeRamp(frame, pct15F - 12, airborneF + 16, 0, 1));
  const sprintCmpP = easeOutCubic(safeRamp(frame, sprinterF - 12, sprinterF + 18, 0, 1));
  const stridePlayhead = ((Math.max(0, frame - b6Start) * 0.032) % 1);

  const l6TopA = safeWin(frame, b6Start + 4, speed30F + 8, fourFeetF - 10, fourFeetF);
  const l6FourA = safeWin(frame, fourFeetF - 8, fourFeetF + 6, pct15F - 10, pct15F);
  const l6PctA = safeWin(frame, pct15F - 8, airborneF + 6, sprinterF - 10, sprinterF);
  const l6SprA = safeWin(frame, sprinterF - 8, sprinterF + 6, b6End - 6, b6End);

  // ---- Beat 7: Dual-World Broadcast (115 dB Air + Jawbone Sonar) ----
  const b7Prog = safeRamp(frame, b7Start, b7End, 0, 1);
  const b7Ease = easeInOutCubic(b7Prog);
  const b7Scale = 1.03 + 0.09 * b7Ease;
  const wPt = lockPt(920, 528, b7Scale, 0, 0);
  const nostrilPt = lockPt(865, 455, b7Scale, 0, 0);
  const jawPt = lockPt(870, 625, b7Scale, 0, 0);

  const ribsPulseP = easeOutCubic(safeRamp(frame, b7Start + 4, barklowF - 6, 0, 1));
  const airWaveP = easeOutCubic(safeRamp(frame, twoWorldsF - 8, db115F + 24, 0, 1));
  const waterWaveP = easeOutCubic(safeRamp(frame, jawboneF - 12, jawboneF + 26, 0, 1));
  const acPhase = Math.max(0, frame - b7Start) * 0.055;

  const l7RibsA = safeWin(frame, b7Start + 4, ribsF + 8, barklowF - 10, barklowF);
  const l7BarkA = safeWin(frame, barklowF - 8, twoWorldsF + 6, db115F - 10, db115F);
  const l7DbA = safeWin(frame, db115F - 8, concertF + 4, jawboneF - 10, jawboneF);
  const l7JawA = safeWin(frame, jawboneF - 8, jawboneF + 8, ownAirF - 12, ownAirF);
  const l7OwnA = safeWin(frame, ownAirF - 10, b7End - 18, b7End - 2, b7End + 2);

  return (
    <div style={{ position: "relative", width: 1920, height: 1080, overflow: "hidden", backgroundColor: SC.bg0 }}>
      <BiomeCanvas biome="deep-ocean" seed={24} rayStrength={0.62} />

      {/* BEAT 1: Sinking Anchor (No Swim) */}
      <StageBeat frame={frame} from={b1Start} to={b1End} fade={8}>
        <StoryPlate
          src="hippoatnight/media/ch2-sinking-anchor.jpg"
          progress={b1Prog}
          zoomFrom={1.04}
          zoomTo={1.18}
          panYFrom={-22}
          panYTo={22}
          tintOpacity={0.14}
        />
        <svg
          width={1920}
          height={1080}
          viewBox="0 0 1920 1080"
          style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
        >
          {/* Left Checklist: Whale / Otter / Dog Cross-Outs */}
          {cardShowP > 0.02 && (
            <g transform={`translate(${75 - (1 - cardShowP) * 30}, 270)`} opacity={cardShowP}>
              <rect
                x={0}
                y={0}
                width={385}
                height={335}
                rx={16}
                fill="rgba(6, 15, 24, 0.88)"
                stroke="rgba(139, 160, 180, 0.25)"
                strokeWidth={2}
              />
              <text x={32} y={48} fontFamily={MONO} fontSize={19} fontWeight={800} fill={SC.teal} letterSpacing={2}>
                BUOYANCY CHECK
              </text>
              <line x1={28} y1={68} x2={356} y2={68} stroke="rgba(139, 160, 180, 0.22)" strokeWidth={1.5} />

              {[
                { label: "WHALE", y: 126, xProg: whaleX },
                { label: "OTTER", y: 204, xProg: otterX },
                { label: "DOG", y: 282, xProg: dogX },
              ].map((row) => (
                <g key={row.label}>
                  <text
                    x={36}
                    y={row.y}
                    fontFamily={MONO}
                    fontSize={28}
                    fontWeight={800}
                    fill={row.xProg > 0.2 ? SC.slate : SC.bone}
                    opacity={row.xProg > 0.2 ? 0.6 : 1}
                  >
                    {row.label}
                  </text>
                  {row.xProg > 0.02 && (
                    <g opacity={row.xProg}>
                      <path
                        d={`M 308,${row.y - 24} L 340,${row.y + 8} M 340,${row.y - 24} L 308,${row.y + 8}`}
                        stroke={SC.crimson}
                        strokeWidth={5}
                        strokeLinecap="round"
                        style={{ filter: svgGlow(SC.crimson, 6) }}
                      />
                    </g>
                  )}
                </g>
              ))}
            </g>
          )}

          {/* Right Vertical Gravity Plumb + 2,000 KG ANCHOR */}
          {anchorDropP > 0.02 && (
            <g opacity={anchorDropP}>
              <line
                x1={1665}
                y1={240}
                x2={1665}
                y2={240 + 470 * anchorDropP}
                stroke={SC.crimson}
                strokeWidth={4}
                strokeDasharray="12 8"
                style={{ filter: svgGlow(SC.crimson, 6) }}
              />
              {anchorDropP > 0.3 && (
                <path
                  d={`M 1647,${220 + 470 * anchorDropP} L 1665,${248 + 470 * anchorDropP} L 1683,${220 + 470 * anchorDropP}`}
                  fill="none"
                  stroke={SC.crimson}
                  strokeWidth={5}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  style={{ filter: svgGlow(SC.crimson, 8) }}
                />
              )}
              <rect
                x={1485}
                y={758}
                width={360}
                height={56}
                rx={12}
                fill="rgba(16, 8, 12, 0.9)"
                stroke={SC.crimson}
                strokeWidth={2}
              />
              <text x={1665} y={795} textAnchor="middle" fontFamily={MONO} fontSize={22} fontWeight={800} fill={SC.crimson}>
                2,000 KG ANCHOR
              </text>
            </g>
          )}
        </svg>

        {l1BackA > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: l1BackA, pointerEvents: "none" }}>
            <MinimalLabel text="BACKWARD ASSUMPTIONS" color={SC.bone} x={960} y={56} size={56} delay={0} />
          </div>
        )}
        {l1NoSwimA > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: l1NoSwimA, pointerEvents: "none" }}>
            <MinimalLabel text="HIPPOS CANNOT SWIM" color={SC.crimson} x={960} y={56} size={58} delay={0} />
          </div>
        )}
        {l1AnchorA > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: l1AnchorA, pointerEvents: "none" }}>
            <MinimalLabel text="TWO-TON RIVER ANCHOR" color={SC.crimson} x={960} y={56} size={56} delay={0} />
          </div>
        )}
      </StageBeat>

      {/* BEAT 2: Riverbed Moon-Walk + 3-5 Min Breath */}
      <StageBeat frame={frame} from={b2Start} to={b2End} fade={8}>
        <StoryPlate
          src="hippoatnight/media/ch2-riverbed-moonwalk.jpg"
          progress={b2Prog}
          zoomFrom={1.05}
          zoomTo={1.18}
          panXFrom={-24}
          panXTo={22}
          tintOpacity={0.22}
        />
        <svg
          width={1920}
          height={1080}
          viewBox="0 0 1920 1080"
          style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
        >
          {/* Submerged water silt drift particles */}
          {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => {
            const px = (190 * i + frame * (1.2 + (i % 3) * 0.4)) % 1920;
            const py = 180 + ((i * 117) % 760) + Math.sin(frame * 0.05 + i) * 14;
            return <circle key={i} cx={px} cy={py} r={2.4 + (i % 2)} fill={SC.teal} opacity={0.32} />;
          })}

          {/* Left Badge: Nostril & Ear Seal Lock */}
          {sealsBadgeP > 0.02 && (
            <g opacity={sealsBadgeP}>
              <rect
                x={85}
                y={180}
                width={320}
                height={56}
                rx={12}
                fill="rgba(16, 12, 8, 0.9)"
                stroke={SC.amber}
                strokeWidth={2}
              />
              <text x={245} y={217} textAnchor="middle" fontFamily={MONO} fontSize={22} fontWeight={800} fill={SC.amber}>
                VALVES SEALED
              </text>
            </g>
          )}

          {/* Parabolic Lunar Bound Trajectory across upper water void */}
          {leapArcP > 0.02 && (
            <g opacity={clamp01(leapArcP * 1.4)}>
              <path
                d="M 380,355 Q 765,195 1150,340"
                fill="none"
                stroke={SC.teal}
                strokeWidth={4}
                strokeDasharray="14 10"
                strokeDashoffset={320 * (1 - leapArcP)}
                style={{ filter: svgGlow(SC.teal, 6) }}
              />
              <circle cx={380} cy={355} r={7} fill={SC.amber} />
              {leapArcP > 0.9 && (
                <path
                  d="M 1132,324 L 1156,342 L 1127,352"
                  fill="none"
                  stroke={SC.teal}
                  strokeWidth={4}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              )}
            </g>
          )}

          {/* Upper-Right Breath-Hold Radial Timer */}
          {breathTimerP > 0.02 && (
            <g opacity={clamp01(breathTimerP * 4)}>
              <circle
                cx={1635}
                cy={350}
                r={breathRadius}
                fill="rgba(5, 16, 24, 0.85)"
                stroke="rgba(46, 196, 182, 0.25)"
                strokeWidth={10}
              />
              <circle
                cx={1635}
                cy={350}
                r={breathRadius}
                fill="none"
                stroke={SC.teal}
                strokeWidth={10}
                strokeDasharray={breathCirc}
                strokeDashoffset={breathCirc * (1 - breathTimerP)}
                strokeLinecap="round"
                transform="rotate(-90 1635 350)"
                style={{ filter: svgGlow(SC.teal, 7) }}
              />
              <text x={1635} y={362} textAnchor="middle" fontFamily={MONO} fontSize={32} fontWeight={800} fill={SC.bone}>
                {`${pad2(breathMins)}:${pad2(breathSecs)}`}
              </text>
              <rect
                x={1455}
                y={464}
                width={360}
                height={54}
                rx={12}
                fill="rgba(5, 16, 24, 0.9)"
                stroke={SC.teal}
                strokeWidth={2}
              />
              <text x={1635} y={499} textAnchor="middle" fontFamily={MONO} fontSize={22} fontWeight={800} fill={SC.teal}>
                3 - 5 MIN BREATH
              </text>
            </g>
          )}
        </svg>

        {l2SealsA > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: l2SealsA, pointerEvents: "none" }}>
            <MinimalLabel text="NOSTRILS & EARS SEALED" color={SC.amber} x={960} y={54} size={54} delay={0} />
          </div>
        )}
        {l2MoonA > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: l2MoonA, pointerEvents: "none" }}>
            <MinimalLabel text="RIVERBED MOON-WALK" color={SC.teal} x={960} y={54} size={56} delay={0} />
          </div>
        )}
        {l2BreathA > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: l2BreathA, pointerEvents: "none" }}>
            <MinimalLabel text="UP TO 5 MINUTES" color={SC.teal} x={960} y={54} size={58} delay={0} />
          </div>
        )}
      </StageBeat>

      {/* BEAT 3: Underwater Sleep & Auto-Breathe Reflex */}
      <StageBeat frame={frame} from={b3Start} to={b3End} fade={8}>
        <svg
          width={1920}
          height={1080}
          viewBox="0 0 1920 1080"
          style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
        >
          <defs>
            <linearGradient id="h2_water_column" gradientUnits="userSpaceOnUse" x1={0} y1={280} x2={0} y2={920}>
              <stop offset="0%" stopColor="rgba(46, 196, 182, 0.16)" />
              <stop offset="100%" stopColor="rgba(5, 11, 18, 0.85)" />
            </linearGradient>
          </defs>

          {/* Animated water body cross section */}
          <rect x={90} y={295} width={1040} height={585} rx={18} fill="url(#h2_water_column)" stroke="rgba(46, 196, 182, 0.25)" strokeWidth={2} />
          <path
            d={`M 90,295 Q 350,${295 + Math.sin(frame * 0.08) * 8} 610,295 T 1130,295`}
            fill="none"
            stroke={SC.teal}
            strokeWidth={4}
            style={{ filter: svgGlow(SC.teal, 5) }}
          />
          <text x={1100} y={272} textAnchor="end" fontFamily={MONO} fontSize={18} fontWeight={800} fill={SC.teal}>
            AIR SURFACE (0 M)
          </text>
          <line x1={90} y1={850} x2={1130} y2={850} stroke="rgba(255, 170, 34, 0.35)" strokeWidth={3} strokeDasharray="10 8" />
          <text x={125} y={832} fontFamily={MONO} fontSize={18} fontWeight={800} fill={SC.slate}>
            RIVERBED SILT (3 M)
          </text>

          {/* Stylized Pure-SVG Sleeping Hippo Silhouette bobbing vertically */}
          <g transform={`translate(450, ${hippoDepthY})`}>
            <path
              d="M -175,38 C -190,-15 -140,-58 -55,-58 L 85,-56 C 145,-56 205,-34 225,8 C 235,32 212,56 172,56 L -150,56 C -168,56 -175,48 -175,38 Z"
              fill="#2b3744"
              stroke={SC.bone}
              strokeWidth={3}
            />
            {/* Closed eye slit */}
            <path d="M 105,-20 Q 120,-14 135,-20" fill="none" stroke={SC.amber} strokeWidth={3} strokeLinecap="round" />
            {/* Short tucked legs */}
            <rect x={-125} y={48} width={44} height={42} rx={12} fill="#212a34" stroke={SC.bone} strokeWidth={2.5} />
            <rect x={90} y={48} width={44} height={42} rx={12} fill="#212a34" stroke={SC.bone} strokeWidth={2.5} />
            {/* ASCII sleeping Z markers floating cleanly */}
            {["Z", "Z", "Z"].map((z, idx) => {
              const floatY = -75 - idx * 34 - ((frame + idx * 14) % 45) * 0.45;
              const floatOp = 0.85 - idx * 0.2;
              return (
                <text key={idx} x={145 + idx * 24} y={floatY} fontFamily={MONO} fontSize={20 + idx * 3} fontWeight={800} fill={SC.amber} opacity={floatOp}>
                  {z}
                </text>
              );
            })}
          </g>

          {/* O2 Gulp ripple at surface */}
          {gulpPulseP > 0.02 && gulpPulseP < 0.98 && (
            <g opacity={Math.sin(gulpPulseP * Math.PI)}>
              <ellipse
                cx={660}
                cy={295}
                rx={40 + 130 * gulpPulseP}
                ry={14 + 28 * gulpPulseP}
                fill="none"
                stroke={SC.teal}
                strokeWidth={4}
                style={{ filter: svgGlow(SC.teal, 6) }}
              />
              <text x={660} y={248} textAnchor="middle" fontFamily={MONO} fontSize={22} fontWeight={800} fill={SC.teal}>
                + O2 GULP REFLEX
              </text>
            </g>
          )}

          {/* Right Panel: Depth Curve Telemetry */}
          <rect
            x={1180}
            y={235}
            width={650}
            height={645}
            rx={18}
            fill="rgba(6, 15, 24, 0.9)"
            stroke="rgba(139, 160, 180, 0.25)"
            strokeWidth={2}
          />
          <text x={1220} y={288} fontFamily={MONO} fontSize={20} fontWeight={800} fill={SC.slate} letterSpacing={2}>
            AUTOMATIC DEPTH CYCLE
          </text>
          <line x1={1220} y1={350} x2={1790} y2={350} stroke="rgba(46, 196, 182, 0.25)" strokeWidth={1.5} strokeDasharray="6 6" />
          <line x1={1220} y1={590} x2={1790} y2={590} stroke="rgba(255, 170, 34, 0.25)" strokeWidth={1.5} strokeDasharray="6 6" />

          {/* Smooth curve representing bottom -> surface -> bottom */}
          <path
            d="M 1225,580 C 1345,580 1385,355 1505,355 C 1625,355 1665,580 1785,580"
            fill="none"
            stroke={SC.teal}
            strokeWidth={5}
            style={{ filter: svgGlow(SC.teal, 6) }}
          />
          <circle
            cx={1225 + 560 * traceHeadT}
            cy={580 - 225 * Math.sin(traceHeadT * Math.PI)}
            r={11}
            fill={SC.amber}
            style={{ filter: svgGlow(SC.amber, 8) }}
          />

          <rect x={1325} y={664} width={360} height={54} rx={12} fill="rgba(16, 12, 8, 0.9)" stroke={SC.amber} strokeWidth={2} />
          <text x={1505} y={699} textAnchor="middle" fontFamily={MONO} fontSize={21} fontWeight={800} fill={SC.amber}>
            SLEEP: UNBROKEN
          </text>

          <rect x={1300} y={744} width={410} height={54} rx={12} fill="rgba(8, 16, 22, 0.9)" stroke={SC.teal} strokeWidth={2} />
          <text x={1505} y={779} textAnchor="middle" fontFamily={MONO} fontSize={21} fontWeight={800} fill={SC.teal}>
            AUTO-BREATHE REFLEX
          </text>
        </svg>

        {l3SleepA > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: l3SleepA, pointerEvents: "none" }}>
            <MinimalLabel text="ASLEEP UNDERWATER" color={SC.teal} x={960} y={54} size={56} delay={0} />
          </div>
        )}
        {l3ReflexA > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: l3ReflexA, pointerEvents: "none" }}>
            <MinimalLabel text="AUTO-BREATHE REFLEX" color={SC.amber} x={960} y={54} size={56} delay={0} />
          </div>
        )}
        {l3StayA > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: l3StayA, pointerEvents: "none" }}>
            <MinimalLabel text="STAY OUT OF THE RIVER" color={SC.crimson} x={960} y={54} size={56} delay={0} />
          </div>
        )}
      </StageBeat>

      {/* BEAT 4: July 2024 RVC High-Speed Study (32 Hippos / 169 Cycles) */}
      <StageBeat frame={frame} from={b4Start} to={b4End} fade={8}>
        <BiomeCanvas biome="jungle-night" seed={74} rayStrength={0.7} />
        <svg
          width={1920}
          height={1080}
          viewBox="0 0 1920 1080"
          style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
        >
          {/* High-speed lab camera reticle corners */}
          {[
            "M 140,240 L 140,185 L 195,185",
            "M 1780,240 L 1780,185 L 1725,185",
            "M 140,880 L 140,935 L 195,935",
            "M 1780,880 L 1780,935 L 1725,935",
          ].map((d, i) => (
            <path key={i} d={d} fill="none" stroke={SC.teal} strokeWidth={4} strokeLinecap="round" />
          ))}

          {/* Top Study Pill */}
          {studyHeadP > 0.02 && (
            <g opacity={studyHeadP}>
              <rect x={175} y={208} width={440} height={54} rx={12} fill="rgba(16, 12, 8, 0.9)" stroke={SC.amber} strokeWidth={2} />
              <text x={395} y={243} textAnchor="middle" fontFamily={MONO} fontSize={21} fontWeight={800} fill={SC.amber}>
                JULY 2024 - RVC STUDY
              </text>
              <text x={1745} y={243} textAnchor="end" fontFamily={MONO} fontSize={20} fontWeight={800} fill={SC.slate}>
                {`CAM FR #${pad2(Math.floor(frame % 100))}${pad2(Math.floor((frame * 3) % 100))}`}
              </text>
            </g>
          )}

          {/* Dual Counter Cards */}
          <rect x={240} y={305} width={660} height={210} rx={18} fill="rgba(6, 15, 24, 0.9)" stroke={SC.teal} strokeWidth={2.5} />
          <text x={570} y={422} textAnchor="middle" fontFamily={MONO} fontSize={88} fontWeight={800} fill={SC.teal}>
            {Math.round(32 * count32P)}
          </text>
          <text x={570} y={478} textAnchor="middle" fontFamily={MONO} fontSize={23} fontWeight={800} fill={SC.bone} letterSpacing={2}>
            HIPPOS TRACKED
          </text>

          <rect x={1020} y={305} width={660} height={210} rx={18} fill="rgba(16, 8, 12, 0.9)" stroke={SC.crimson} strokeWidth={2.5} />
          <text x={1350} y={422} textAnchor="middle" fontFamily={MONO} fontSize={88} fontWeight={800} fill={SC.crimson}>
            {Math.round(169 * count169P)}
          </text>
          <text x={1350} y={478} textAnchor="middle" fontFamily={MONO} fontSize={23} fontWeight={800} fill={SC.bone} letterSpacing={2}>
            MOVEMENT CYCLES
          </text>

          {/* Scrolling Locomotion Waveform + Anomaly Highlight */}
          <rect x={240} y={565} width={1440} height={275} rx={16} fill="rgba(5, 11, 18, 0.9)" stroke="rgba(139, 160, 180, 0.25)" strokeWidth={2} />
          <line x1={270} y1={720} x2={1650} y2={720} stroke="rgba(139, 160, 180, 0.2)" strokeWidth={1.5} />
          <path
            d={`M ${Array.from({ length: 56 }, (_, k) => {
              const x = 270 + k * 25;
              const y = 720 + Math.sin(k * 0.42 - rvcScanPhase) * 66 * (0.65 + 0.35 * Math.sin(k * 0.17));
              return `${x},${y.toFixed(1)}`;
            }).join(" L ")}`}
            fill="none"
            stroke={anomalyP > 0.4 ? SC.crimson : SC.teal}
            strokeWidth={4}
            style={{ filter: svgGlow(anomalyP > 0.4 ? SC.crimson : SC.teal, 5) }}
          />
          {anomalyP > 0.05 && (
            <g opacity={anomalyP}>
              <rect x={770} y={592} width={380} height={50} rx={10} fill="rgba(24, 8, 12, 0.94)" stroke={SC.crimson} strokeWidth={2} />
              <text x={960} y={625} textAnchor="middle" fontFamily={MONO} fontSize={20} fontWeight={800} fill={SC.crimson}>
                SUSPENSION ANOMALY
              </text>
            </g>
          )}
        </svg>

        {l4DryA > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: l4DryA, pointerEvents: "none" }}>
            <MinimalLabel text="OUTRUN IT ON LAND?" color={SC.bone} x={960} y={54} size={56} delay={0} />
          </div>
        )}
        {l4RvcA > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: l4RvcA, pointerEvents: "none" }}>
            <MinimalLabel text="ROYAL VETERINARY STUDY" color={SC.amber} x={960} y={54} size={54} delay={0} />
          </div>
        )}
        {l4CyclesA > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: l4CyclesA, pointerEvents: "none" }}>
            <MinimalLabel text="169 LOCOMOTION CYCLES" color={SC.teal} x={960} y={54} size={56} delay={0} />
          </div>
        )}
        {l4StunA > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: l4StunA, pointerEvents: "none" }}>
            <MinimalLabel text="BIOLOGISTS STUNNED" color={SC.crimson} x={960} y={54} size={58} delay={0} />
          </div>
        )}
      </StageBeat>

      {/* BEAT 5: Rapid Diagonal Trot vs Gallop */}
      <StageBeat frame={frame} from={b5Start} to={b5End} fade={8}>
        <BiomeCanvas biome="jungle-night" seed={52} rayStrength={0.58} />
        <svg
          width={1920}
          height={1080}
          viewBox="0 0 1920 1080"
          style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
        >
          {/* Left Card: Gallop Rejected */}
          <rect
            x={135}
            y={230}
            width={750}
            height={660}
            rx={20}
            fill="rgba(8, 14, 22, 0.85)"
            stroke="rgba(139, 160, 180, 0.25)"
            strokeWidth={2}
          />
          <text x={510} y={296} textAnchor="middle" fontFamily={MONO} fontSize={25} fontWeight={800} fill={SC.slate}>
            GALLOP (HORSE / RHINO)
          </text>
          <g opacity={0.45}>
            {[
              { x: 370, y: 415, num: "1" },
              { x: 650, y: 445, num: "2" },
              { x: 370, y: 695, num: "3" },
              { x: 650, y: 725, num: "4" },
            ].map((dot) => (
              <g key={dot.num}>
                <circle cx={dot.x} cy={dot.y} r={34} fill="rgba(139, 160, 180, 0.16)" stroke={SC.slate} strokeWidth={3} />
                <text x={dot.x} y={dot.y + 9} textAnchor="middle" fontFamily={MONO} fontSize={24} fontWeight={800} fill={SC.slate}>
                  {dot.num}
                </text>
              </g>
            ))}
          </g>
          {gallopCrossP > 0.02 && (
            <path
              d="M 275,355 L 745,795 M 745,355 L 275,795"
              stroke={SC.crimson}
              strokeWidth={14}
              strokeLinecap="round"
              opacity={gallopCrossP * 0.92}
              style={{ filter: svgGlow(SC.crimson, 8) }}
            />
          )}

          {/* Right Card: Hippo Diagonal Trot Animated Cadence */}
          <rect
            x={1035}
            y={230}
            width={750}
            height={660}
            rx={20}
            fill="rgba(6, 18, 26, 0.9)"
            stroke={trotActiveP > 0.3 ? (suspended ? SC.crimson : SC.teal) : "rgba(139, 160, 180, 0.3)"}
            strokeWidth={3}
          />
          <text x={1410} y={296} textAnchor="middle" fontFamily={MONO} fontSize={25} fontWeight={800} fill={SC.teal}>
            DIAGONAL TROT (HIPPO)
          </text>

          {/* Diagonal Stride Force Connectors */}
          {pairA && (
            <line
              x1={1260}
              y1={425}
              x2={1560}
              y2={715}
              stroke={SC.amber}
              strokeWidth={6}
              strokeDasharray="10 8"
              style={{ filter: svgGlow(SC.amber, 7) }}
            />
          )}
          {pairB && (
            <line
              x1={1560}
              y1={425}
              x2={1260}
              y2={715}
              stroke={SC.teal}
              strokeWidth={6}
              strokeDasharray="10 8"
              style={{ filter: svgGlow(SC.teal, 7) }}
            />
          )}

          {[
            { tag: "FL", x: 1260, y: 425, on: pairA, col: SC.amber },
            { tag: "FR", x: 1560, y: 425, on: pairB, col: SC.teal },
            { tag: "BL", x: 1260, y: 715, on: pairB, col: SC.teal },
            { tag: "BR", x: 1560, y: 715, on: pairA, col: SC.amber },
          ].map((h) => (
            <g key={h.tag}>
              <circle
                cx={h.x}
                cy={h.y}
                r={h.on ? 44 : 34}
                fill={h.on ? `${h.col}33` : "rgba(15, 24, 34, 0.9)"}
                stroke={h.on ? h.col : suspended ? SC.crimson : SC.slate}
                strokeWidth={h.on ? 5 : 2.5}
                style={{ filter: h.on ? svgGlow(h.col, 8) : undefined }}
              />
              <text x={h.x} y={h.y + 8} textAnchor="middle" fontFamily={MONO} fontSize={22} fontWeight={800} fill={h.on ? SC.bone : SC.slate}>
                {h.tag}
              </text>
            </g>
          ))}

          <rect
            x={1220}
            y={796}
            width={380}
            height={54}
            rx={12}
            fill={suspended ? "rgba(32, 8, 12, 0.95)" : "rgba(8, 22, 28, 0.9)"}
            stroke={suspended ? SC.crimson : SC.teal}
            strokeWidth={2}
          />
          <text
            x={1410}
            y={831}
            textAnchor="middle"
            fontFamily={MONO}
            fontSize={21}
            fontWeight={800}
            fill={suspended ? SC.crimson : SC.teal}
          >
            {suspended ? "0 FEET GROUNDED" : "DIAGONAL PAIR LOCK"}
          </text>
        </svg>

        {l5GallopA > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: l5GallopA, pointerEvents: "none" }}>
            <MinimalLabel text="NOT A GALLOP" color={SC.crimson} x={960} y={54} size={58} delay={0} />
          </div>
        )}
        {l5TrotA > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: l5TrotA, pointerEvents: "none" }}>
            <MinimalLabel text="RAPID DIAGONAL TROT" color={SC.teal} x={960} y={54} size={58} delay={0} />
          </div>
        )}
      </StageBeat>

      {/* BEAT 6: 30 km/h Airborne Charge + 15% Suspension */}
      <StageBeat frame={frame} from={b6Start} to={b6End} fade={8}>
        <StoryPlate
          src="hippoatnight/media/ch2-airborne-charge.jpg"
          progress={b6Prog}
          zoomFrom={1.04}
          zoomTo={1.19}
          panXFrom={-22}
          panXTo={22}
          tintOpacity={0.14}
        />
        <svg
          width={1920}
          height={1080}
          viewBox="0 0 1920 1080"
          style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
        >
          {/* Upper-left Speed Telemetry Pill */}
          {speedBadgeP > 0.02 && (
            <g opacity={speedBadgeP}>
              <rect
                x={80}
                y={155}
                width={390}
                height={58}
                rx={12}
                fill="rgba(18, 8, 12, 0.9)"
                stroke={SC.crimson}
                strokeWidth={2.5}
              />
              <text x={275} y={193} textAnchor="middle" fontFamily={MONO} fontSize={23} fontWeight={800} fill={SC.crimson}>
                30 KM/H | 19 MPH
              </text>
            </g>
          )}

          {/* Ground Air-Gap Datum beneath hooves */}
          {airDatumP > 0.02 && (
            <g opacity={airDatumP}>
              <line
                x1={660}
                y1={918}
                x2={660 + 880 * airDatumP}
                y2={918}
                stroke={SC.crimson}
                strokeWidth={4}
                strokeDasharray="14 8"
                style={{ filter: svgGlow(SC.crimson, 6) }}
              />
              <line x1={1265} y1={872} x2={1265} y2={918} stroke={SC.amber} strokeWidth={3.5} />
              <line x1={1252} y1={872} x2={1278} y2={872} stroke={SC.amber} strokeWidth={3.5} />
              <rect
                x={1495}
                y={812}
                width={360}
                height={54}
                rx={12}
                fill="rgba(18, 8, 12, 0.92)"
                stroke={SC.crimson}
                strokeWidth={2}
              />
              <text x={1675} y={847} textAnchor="middle" fontFamily={MONO} fontSize={22} fontWeight={800} fill={SC.crimson}>
                0 FEET GROUNDED
              </text>
            </g>
          )}

          {/* Bottom Stride Air-Time Percentage Rail */}
          {pct15BarP > 0.02 && (
            <g opacity={pct15BarP}>
              <rect x={240} y={966} width={1440} height={36} rx={10} fill="rgba(6, 12, 20, 0.92)" stroke="rgba(139, 160, 180, 0.35)" strokeWidth={2} />
              <rect x={244} y={970} width={1216} height={28} rx={7} fill="rgba(255, 170, 34, 0.35)" />
              <rect x={1464} y={970} width={212} height={28} rx={7} fill={SC.crimson} style={{ filter: svgGlow(SC.crimson, 6) }} />
              <text x={852} y={991} textAnchor="middle" fontFamily={MONO} fontSize={18} fontWeight={800} fill={SC.bone}>
                85% GROUND DRIVE
              </text>
              <text x={1570} y={991} textAnchor="middle" fontFamily={MONO} fontSize={18} fontWeight={800} fill={SC.bone}>
                15% AIR
              </text>
              <circle cx={244 + 1432 * stridePlayhead} cy={984} r={10} fill={SC.bone} />
            </g>
          )}

          {/* Upper-left Sprinter Comparison Card (clear obsidian sky beneath speed badge) */}
          {sprintCmpP > 0.02 && (
            <g opacity={sprintCmpP}>
              <rect x={80} y={228} width={390} height={124} rx={14} fill="rgba(6, 14, 22, 0.9)" stroke={SC.amber} strokeWidth={2} />
              <text x={102} y={272} fontFamily={MONO} fontSize={18} fontWeight={800} fill={SC.crimson}>
                HIPPO   30 KM/H
              </text>
              <rect x={282} y={256} width={164 * sprintCmpP} height={18} rx={5} fill={SC.crimson} />
              <text x={102} y={324} fontFamily={MONO} fontSize={18} fontWeight={800} fill={SC.slate}>
                HUMAN  ~22 KM/H
              </text>
              <rect x={282} y={308} width={118 * sprintCmpP} height={18} rx={5} fill={SC.slate} />
            </g>
          )}
        </svg>

        {l6TopA > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: l6TopA, pointerEvents: "none" }}>
            <MinimalLabel text="30 KM/H (19 MPH)" color={SC.crimson} x={960} y={54} size={58} delay={0} />
          </div>
        )}
        {l6FourA > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: l6FourA, pointerEvents: "none" }}>
            <MinimalLabel text="ALL 4 FEET OFF GROUND" color={SC.crimson} x={960} y={54} size={56} delay={0} />
          </div>
        )}
        {l6PctA > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: l6PctA, pointerEvents: "none" }}>
            <MinimalLabel text="15% STRIDE AIRBORNE" color={SC.amber} x={960} y={54} size={56} delay={0} />
          </div>
        )}
        {l6SprA > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: l6SprA, pointerEvents: "none" }}>
            <MinimalLabel text="UNABLE TO OUTRUN" color={SC.crimson} x={960} y={54} size={58} delay={0} />
          </div>
        )}
      </StageBeat>

      {/* BEAT 7: Dual-World Amphibious Broadcast (115 dB Air + Jawbone Sonar) */}
      <StageBeat frame={frame} from={b7Start} to={b7End} fade={8}>
        <StoryPlate
          src="hippoatnight/media/ch2-amphibious-acoustics.jpg"
          progress={b7Prog}
          zoomFrom={1.03}
          zoomTo={1.12}
          tintOpacity={0.14}
        />
        <svg
          width={1920}
          height={1080}
          viewBox="0 0 1920 1080"
          style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
        >
          {/* Waterline Tracked Horizon Rule across right side */}
          <line
            x1={wPt[0]}
            y1={wPt[1]}
            x2={1880}
            y2={wPt[1]}
            stroke="rgba(139, 160, 180, 0.38)"
            strokeWidth={2}
            strokeDasharray="10 8"
          />

          {/* Subtle Chest Vibration Ring near opening of Beat 7 */}
          {ribsPulseP > 0.05 && (
            <circle
              cx={jawPt[0] - 180}
              cy={jawPt[1] + 90}
              r={44 + ((acPhase * 30) % 75)}
              fill="none"
              stroke={SC.amber}
              strokeWidth={3}
              opacity={0.45 * (1 - ((acPhase * 0.4) % 1))}
            />
          )}

          {/* Airborne 115 dB Wheeze-Honk Arcs above Waterline */}
          {airWaveP > 0.02 && (
            <g opacity={airWaveP}>
              {[0, 1, 2, 3].map((k) => {
                const rad = 110 + ((acPhase * 120 + k * 95) % 380);
                const arcAlpha = clamp01(1 - (rad - 110) / 380);
                const pA = polarPt(nostrilPt[0], nostrilPt[1], rad, -52);
                const pB = polarPt(nostrilPt[0], nostrilPt[1], rad, -8);
                return (
                  <path
                    key={k}
                    d={`M ${pA[0].toFixed(1)},${pA[1].toFixed(1)} A ${rad.toFixed(1)},${rad.toFixed(1)} 0 0,1 ${pB[0].toFixed(1)},${pB[1].toFixed(1)}`}
                    fill="none"
                    stroke={SC.crimson}
                    strokeWidth={4.5}
                    strokeLinecap="round"
                    opacity={arcAlpha * 0.9}
                    style={{ filter: svgGlow(SC.crimson, 6) }}
                  />
                );
              })}
              <rect
                x={1400}
                y={192}
                width={445}
                height={56}
                rx={12}
                fill="rgba(18, 8, 12, 0.9)"
                stroke={SC.crimson}
                strokeWidth={2}
              />
              <text x={1622} y={228} textAnchor="middle" fontFamily={MONO} fontSize={21} fontWeight={800} fill={SC.crimson}>
                115 DB - ROCK CONCERT
              </text>
            </g>
          )}

          {/* Underwater Jawbone Sonar Arcs & Waveform below Waterline */}
          {waterWaveP > 0.02 && (
            <g opacity={waterWaveP}>
              {[0, 1, 2, 3].map((k) => {
                const rad = 110 + ((acPhase * 95 + k * 95) % 380);
                const arcAlpha = clamp01(1 - (rad - 110) / 380);
                const pA = polarPt(jawPt[0], jawPt[1], rad, 10);
                const pB = polarPt(jawPt[0], jawPt[1], rad, 54);
                return (
                  <path
                    key={k}
                    d={`M ${pA[0].toFixed(1)},${pA[1].toFixed(1)} A ${rad.toFixed(1)},${rad.toFixed(1)} 0 0,1 ${pB[0].toFixed(1)},${pB[1].toFixed(1)}`}
                    fill="none"
                    stroke={SC.teal}
                    strokeWidth={4.5}
                    strokeLinecap="round"
                    opacity={arcAlpha * 0.9}
                    style={{ filter: svgGlow(SC.teal, 6) }}
                  />
                );
              })}

              {/* Low-frequency underwater waveform strip */}
              <path
                d={`M ${Array.from({ length: 44 }, (_, idx) => {
                  const x = 1040 + idx * 18;
                  const pulse = Math.sin(idx * 0.55 - acPhase * 4.5) * 28 * Math.exp(-Math.abs(idx - 22) * 0.05);
                  return `${x},${915 + pulse}`;
                }).join(" L ")}`}
                fill="none"
                stroke={SC.teal}
                strokeWidth={3.5}
                style={{ filter: svgGlow(SC.teal, 5) }}
              />

              <rect
                x={1400}
                y={730}
                width={445}
                height={56}
                rx={12}
                fill="rgba(6, 18, 26, 0.9)"
                stroke={SC.teal}
                strokeWidth={2}
              />
              <text x={1622} y={766} textAnchor="middle" fontFamily={MONO} fontSize={21} fontWeight={800} fill={SC.teal}>
                JAWBONE SONAR CLICKS
              </text>
            </g>
          )}
        </svg>

        {l7RibsA > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: l7RibsA, pointerEvents: "none" }}>
            <MinimalLabel text="FEEL IT IN YOUR RIBS" color={SC.amber} x={960} y={54} size={56} delay={0} />
          </div>
        )}
        {l7BarkA > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: l7BarkA, pointerEvents: "none" }}>
            <MinimalLabel text="DUAL-WORLD BROADCAST" color={SC.bone} x={960} y={54} size={56} delay={0} />
          </div>
        )}
        {l7DbA > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: l7DbA, pointerEvents: "none" }}>
            <MinimalLabel text="115 DB WHEEZE-HONK" color={SC.crimson} x={960} y={54} size={58} delay={0} />
          </div>
        )}
        {l7JawA > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: l7JawA, pointerEvents: "none" }}>
            <MinimalLabel text="JAWBONE WATER CLICKS" color={SC.teal} x={960} y={54} size={56} delay={0} />
          </div>
        )}
        {l7OwnA > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: l7OwnA, pointerEvents: "none" }}>
            <MinimalLabel text="AIR & WATER OWNED" color={SC.amber} x={960} y={54} size={58} delay={0} />
          </div>
        )}
      </StageBeat>
    </div>
  );
};
