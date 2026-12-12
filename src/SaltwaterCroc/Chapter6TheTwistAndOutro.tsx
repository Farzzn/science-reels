import React from "react";
import { useCurrentFrame } from "remotion";
import { BiomeCanvas } from "../StoryKit/BiomeCanvas";
import { MinimalLabel } from "../StoryKit/RetentionUI";
import { StageBeat, StoryPlate } from "../StoryKit/StoryPlate";
import { DISPLAY, MONO, SC, clamp01, easeInOutCubic, easeOutCubic, fadeWindow, glow, ramp, svgGlow } from "../StoryKit/theme";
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

const gaussianSexMale = (tempC: number): number => {
  const diff = tempC - 31.6;
  return Math.exp(-(diff * diff) / (2 * 0.58 * 0.58));
};

const TSD_POINTS: Array<[number, number]> = (() => {
  const pts: Array<[number, number]> = [];
  for (let i = 0; i <= 60; i++) {
    const temp = 28.6 + (i / 60) * 6.0;
    const x = 300 + (i / 60) * 1320;
    const y = 760 - gaussianSexMale(temp) * 390;
    pts.push([x, y]);
  }
  return pts;
})();

const TSD_PATH_D = TSD_POINTS.map(
  (pt, i) => `${i === 0 ? "M" : "L"} ${pt[0].toFixed(1)},${pt[1].toFixed(1)}`,
).join(" ");

const CRASH_PTS: Array<[number, number]> = [
  [300, 330],
  [540, 355],
  [780, 420],
  [1020, 560],
  [1240, 705],
  [1440, 760],
  [1620, 772],
];

const CRASH_D = "M 300,330 C 640,340 840,420 1020,560 C 1200,700 1360,762 1620,772";
const RECOVERY_D = "M 280,620 C 560,606 940,460 1580,292";

export const Chapter6TheTwistAndOutro: React.FC<{ totalFrames: number }> = ({ totalFrames }) => {
  const frame = useCurrentFrame();
  const cue = makeStoryCue(WORDS, TIMINGS, "ch6");

  // Synchronized word-level cues
  const nightFuelF = cue("pure nightmare fuel");
  const surpPartF = cue("surprising part");
  const wetSeasonF = cue("wet season");
  const moundF = cue("mound of mud");
  const eggs60F = cue("forty to sixty eggs");

  const noChromF = cue("no sex chromosomes");
  const tempDecidesF = cue("temperature decides everything");
  const deg316F = cue("thirty-one point six degrees");
  const allMalesF = cue("almost all males");
  const coolerHotterF = cue("cooler or hotter");
  const getFemalesF = cue("get females");

  const eightyDaysF = cue("eighty days later");
  const chirpsF = cue("high-pitched chirps");
  const digsOpenF = cue("digs the nest open");
  const jawForceF = cue("three thousand seven hundred");
  const fragileEggF = cue("fragile egg");
  const gentlyRollsF = cue("gently rolls it");
  const noBruisingF = cue("without bruising");

  const pressDotsF = cue("pressure dots");
  const huntSensF = cue("hunting sensors");
  const tweezersF = cue("precision tweezers");
  const hatchlingsF = cue("newborn hatchlings");
  const carrySafelyF = cue("carry them safely");

  const otherWayF = cue("the other way");
  const skinHuntF = cue("skin hunting");
  const brinkF = cue("to the brink");
  const protect1971F = cue("nineteen seventy-one");
  const fewThousandF = cue("few thousand");
  const hundredK_F = cue("hundred thousand");

  const valPlumF = cue("Val Plumwood");
  const beingPreyF = cue("Being Prey");
  const ownersF = cue("owners of the river");
  const visitorsF = cue("just visitors");

  const dryGroundF = cue("dry ground");
  const meters50F = cue("fifty meters back");
  const olderDinoF = cue("older than the dinosaurs");
  const scheduleF = cue("remembering your schedule");
  const respectEdgeF = cue("respect the edge");

  const thanksF = cue("thanks for watching");
  const faceToFaceF = cue("face to face");
  const inCommentsF = cue("in the comments");
  const readThemF = cue("actually read them");

  // Strict monotonic beat boundaries
  const b1aStart = 0;
  const b1aEnd = Math.max(120, wetSeasonF - 8);

  const b1bStart = Math.max(b1aStart + 20, b1aEnd - 8);
  const b1bEnd = Math.max(b1bStart + 40, noChromF - 8);

  const b2Start = Math.max(b1bStart + 20, b1bEnd - 8);
  const b2End = Math.max(b2Start + 40, eightyDaysF - 8);

  const b3Start = Math.max(b2Start + 20, b2End - 8);
  const b3End = Math.max(b3Start + 60, pressDotsF - 8);

  const b4Start = Math.max(b3Start + 20, b3End - 8);
  const b4End = Math.max(b4Start + 40, otherWayF - 8);

  const b5aStart = Math.max(b4Start + 20, b4End - 8);
  const b5aEnd = Math.max(b5aStart + 40, protect1971F - 10);

  const b5bStart = Math.max(b5aStart + 20, b5aEnd - 8);
  const b5bEnd = Math.max(b5bStart + 40, valPlumF - 8);

  const b6Start = Math.max(b5bStart + 20, b5bEnd - 8);
  const b6End = Math.max(b6Start + 40, dryGroundF - 8);

  const b7Start = Math.max(b6Start + 20, b6End - 8);
  const b7End = Math.max(b7Start + 40, thanksF - 8);

  const b8Start = Math.max(b7Start + 20, b7End - 8);
  const b8End = Math.max(b8Start + 60, totalFrames);

  // ---- Beat 1A: Nightmare Fuel Twist Hook ----
  const b1aProg = safeRamp(frame, b1aStart, b1aEnd, 0, 1);
  const l1aNightA = safeWin(frame, 8, Math.max(24, nightFuelF - 60), surpPartF - 14, surpPartF);
  const l1aSurpA = safeWin(frame, surpPartF - 10, surpPartF + 6, b1aEnd - 8, b1aEnd);

  // ---- Beat 1B: Wet Season Nest ----
  const b1bProg = safeRamp(frame, b1bStart, b1bEnd, 0, 1);
  const l1bWetA = safeWin(frame, b1bStart + 4, wetSeasonF + 10, moundF - 10, moundF);
  const l1bFloodA = safeWin(frame, moundF - 8, moundF + 6, eggs60F - 10, eggs60F);
  const l1bEggsA = safeWin(frame, eggs60F - 8, eggs60F + 6, b1bEnd - 8, b1bEnd);

  // ---- Beat 2: Temperature-Dependent Sex Determination Curve ----
  const tsdCurveP = easeOutCubic(safeRamp(frame, tempDecidesF - 12, deg316F + 24, 0, 1));
  const tsdCurveRevealLen = 1900;
  const tsdMaleGlow = easeOutCubic(safeRamp(frame, deg316F - 8, allMalesF + 10, 0, 1));
  const tsdFemaleGlow = easeOutCubic(safeRamp(frame, coolerHotterF - 10, getFemalesF + 10, 0, 1));

  const l2ChromA = safeWin(frame, b2Start + 4, noChromF + 8, tempDecidesF - 8, tempDecidesF);
  const l2TempA = safeWin(frame, tempDecidesF - 6, tempDecidesF + 6, deg316F - 8, deg316F);
  const l2MaleA = safeWin(frame, deg316F - 6, deg316F + 8, coolerHotterF - 8, coolerHotterF);
  const l2FemaleA = safeWin(frame, coolerHotterF - 6, coolerHotterF + 8, b2End - 8, b2End);

  // ---- Beat 3: Gentle Jaw & Cracked Egg (Egg centroid: 1092, 713) ----
  const b3Prog = safeRamp(frame, b3Start, b3End, 0, 1);
  const b3Ease = easeInOutCubic(b3Prog);
  const b3Scale = 1.0 + 0.22 * b3Ease;
  const b3PanX = -10 + 22 * b3Ease;
  const eggPt = lockPt(1092, 713, b3Scale, b3PanX, 0);

  const chirpP = ((Math.max(0, frame - (chirpsF - 24))) * 0.045) % 1;
  const chirpA = safeWin(frame, chirpsF - 18, chirpsF + 4, jawForceF - 12, jawForceF + 8);
  const eggGlowA = safeRamp(frame, fragileEggF - 16, gentlyRollsF + 10, 0, 1);
  const bruiseCalm = easeOutCubic(safeRamp(frame, noBruisingF - 16, noBruisingF + 14, 0, 1));

  const l3DaysA = safeWin(frame, b3Start + 4, eightyDaysF + 8, chirpsF - 10, chirpsF);
  const l3ChirpsA = safeWin(frame, chirpsF - 8, chirpsF + 4, digsOpenF - 8, digsOpenF);
  const l3DigsA = safeWin(frame, digsOpenF - 6, digsOpenF + 6, jawForceF - 10, jawForceF);
  const l3ForceA = safeWin(frame, jawForceF - 8, jawForceF + 6, fragileEggF - 10, fragileEggF);
  const l3EggA = safeWin(frame, fragileEggF - 8, fragileEggF + 6, noBruisingF - 10, noBruisingF);
  const l3SafeA = safeWin(frame, noBruisingF - 8, noBruisingF + 6, b3End - 8, b3End);

  // ---- Beat 4: Precision Tweezers & Mother Carrying Hatchlings ----
  const b4Prog = safeRamp(frame, b4Start, b4End, 0, 1);
  const b4Ease = easeInOutCubic(b4Prog);
  const b4Scale = 1.0 + 0.2 * b4Ease;
  const b4PanX = 10 - 20 * b4Ease;
  const b4Dots: [number, number][] = [
    [1330, 682],
    [1420, 694],
    [1515, 704],
    [1610, 706],
    [1690, 692],
    [1240, 816],
    [1340, 848],
    [1450, 868],
    [1560, 872],
    [1665, 862],
  ];
  const b4RipplePt = lockPt(1440, 878, b4Scale, b4PanX, 0);
  const b4RipplePhase = ((Math.max(0, frame - b4Start)) * 0.04) % 1;
  const b4DotWarmth = easeOutCubic(safeRamp(frame, tweezersF - 14, hatchlingsF + 8, 0, 1));

  const l4DotsA = safeWin(frame, b4Start + 4, pressDotsF + 8, huntSensF - 8, huntSensF);
  const l4NotHuntA = safeWin(frame, huntSensF - 6, huntSensF + 6, tweezersF - 8, tweezersF);
  const l4TweezA = safeWin(frame, tweezersF - 6, tweezersF + 6, carrySafelyF - 10, carrySafelyF);
  const l4CarryA = safeWin(frame, carrySafelyF - 8, carrySafelyF + 6, b4End - 8, b4End);

  // ---- Beat 5A: Population Crash Line Chart ----
  const crashDrawP = easeOutCubic(safeRamp(frame, skinHuntF - 16, brinkF + 18, 0, 1));
  const crashPathLen = 1520;
  const l5aOtherA = safeWin(frame, b5aStart + 4, otherWayF + 8, skinHuntF - 10, skinHuntF);
  const l5aDecimA = safeWin(frame, skinHuntF - 8, skinHuntF + 6, b5aEnd - 8, b5aEnd);

  // ---- Beat 5B: 1971 -> Today Recovery Over Real Wildlife Photo ----
  const b5bProg = safeRamp(frame, b5bStart, b5bEnd, 0, 1);
  const recDrawP = easeOutCubic(safeRamp(frame, fewThousandF + 4, hundredK_F + 26, 0, 1));
  const recPathLen = 1480;
  const popCounterVal = Math.round(3000 + 97000 * recDrawP);
  const popLabel = popCounterVal >= 98500 ? "100,000" : popCounterVal.toLocaleString("en-US");

  const l5bLawA = safeWin(frame, b5bStart + 4, protect1971F + 8, fewThousandF - 10, fewThousandF);
  const l5bFewA = safeWin(frame, fewThousandF - 8, fewThousandF + 6, hundredK_F - 10, hundredK_F);
  const l5bTodayA = safeWin(frame, hundredK_F - 8, hundredK_F + 6, b5bEnd - 8, b5bEnd);

  // ---- Beat 6: Being Prey / Just Visitors ----
  const b6Prog = safeRamp(frame, b6Start, b6End, 0, 1);
  const b6RuleW = 420 * easeOutCubic(safeRamp(frame, beingPreyF - 14, beingPreyF + 12, 0, 1));

  const l6ValA = safeWin(frame, b6Start + 4, valPlumF + 12, beingPreyF - 12, beingPreyF);
  const l6PreyA = safeWin(frame, beingPreyF - 8, beingPreyF + 6, ownersF - 10, ownersF);
  const l6OwnA = safeWin(frame, ownersF - 8, ownersF + 6, visitorsF - 8, visitorsF);
  const l6VisA = safeWin(frame, visitorsF - 6, visitorsF + 6, b6End - 8, b6End);

  // ---- Beat 7: Dawn River Edge Callback ----
  const b7Prog = safeRamp(frame, b7Start, b7End, 0, 1);
  const b7Ease = easeInOutCubic(b7Prog);
  const b7Scale = 1.0 + 0.16 * b7Ease;
  const b7PanX = -10 + 18 * b7Ease;
  const crocGlintPt = lockPt(1342, 706, b7Scale, b7PanX, 0);
  const crocGlintA = safeWin(frame, olderDinoF - 14, olderDinoF + 6, respectEdgeF - 12, respectEdgeF + 6);

  const l7DryA = safeWin(frame, b7Start + 4, dryGroundF + 8, meters50F - 10, meters50F);
  const l7Edge50A = safeWin(frame, meters50F - 8, meters50F + 6, olderDinoF - 10, olderDinoF);
  const l7DinoA = safeWin(frame, olderDinoF - 8, olderDinoF + 6, scheduleF - 10, scheduleF);
  const l7SchedA = safeWin(frame, scheduleF - 8, scheduleF + 6, respectEdgeF - 10, respectEdgeF);
  const l7RespA = safeWin(frame, respectEdgeF - 8, respectEdgeF + 6, b7End - 8, b7End);

  // ---- Beat 8: Uncluttered Channel Outro & Fadeout ----
  const b8Prog = safeRamp(frame, b8Start, b8End, 0, 1);
  const outroFadeOut = safeRamp(frame, Math.max(b8Start + 20, b8End - 36), b8End, 1, 0);
  const brandIn = easeOutCubic(safeRamp(frame, thanksF - 8, thanksF + 18, 0, 1));
  const promptIn = easeOutCubic(safeRamp(frame, faceToFaceF - 12, faceToFaceF + 14, 0, 1));
  const subIn = easeOutCubic(safeRamp(frame, inCommentsF - 10, readThemF + 8, 0, 1));

  return (
    <div style={{ position: "relative", width: 1920, height: 1080, overflow: "hidden", backgroundColor: SC.bg0 }}>
      <BiomeCanvas biome="jungle-night" seed={66} rayStrength={0.65} />

      {/* BEAT 1A: Nightmare Fuel Hook Callback */}
      <StageBeat frame={frame} from={b1aStart} to={b1aEnd} fade={10}>
        <StoryPlate
          src="saltwatercroc/media/ch0-open-jaw.jpg"
          progress={b1aProg}
          zoomFrom={1.06}
          zoomTo={1.22}
          tintOpacity={0.22}
        />

        {l1aNightA > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: l1aNightA, pointerEvents: "none" }}>
            <MinimalLabel text="PURE NIGHTMARE FUEL?" color={SC.crimson} x={960} y={70} size={56} delay={0} />
          </div>
        )}
        {l1aSurpA > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: l1aSurpA, pointerEvents: "none" }}>
            <MinimalLabel text="NOBODY EXPECTS THIS" color={SC.amber} x={960} y={70} size={56} delay={0} />
          </div>
        )}
      </StageBeat>

      {/* BEAT 1B: Wet Season Nest */}
      <StageBeat frame={frame} from={b1bStart} to={b1bEnd} fade={10}>
        <StoryPlate
          src="saltwatercroc/media/ch6-wet-season-nest.jpg"
          progress={b1bProg}
          zoomFrom={1.04}
          zoomTo={1.22}
          panXFrom={-12}
          panXTo={12}
          tintOpacity={0.14}
        />
        <svg
          width={1920}
          height={1080}
          viewBox="0 0 1920 1080"
          style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
        >
          {/* Subtle drifting monsoon rain lines */}
          {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => {
            const xBase = 160 + i * 225;
            const yFall = ((frame * 14 + i * 135) % 1080) - 90;
            return (
              <line
                key={i}
                x1={xBase}
                y1={yFall}
                x2={xBase - 28}
                y2={yFall + 92}
                stroke={SC.teal}
                strokeOpacity={0.18}
                strokeWidth={2}
                strokeLinecap="round"
              />
            );
          })}
        </svg>

        {l1bWetA > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: l1bWetA, pointerEvents: "none" }}>
            <MinimalLabel text="WET SEASON" color={SC.teal} x={960} y={70} size={56} delay={0} />
          </div>
        )}
        {l1bFloodA > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: l1bFloodA, pointerEvents: "none" }}>
            <MinimalLabel text="ABOVE THE FLOODLINE" color={SC.bone} x={960} y={70} size={54} delay={0} />
          </div>
        )}
        {l1bEggsA > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: l1bEggsA, pointerEvents: "none" }}>
            <MinimalLabel text="40 TO 60 EGGS" color={SC.amber} x={960} y={70} size={58} delay={0} />
          </div>
        )}
      </StageBeat>

      {/* BEAT 2: Temperature-Dependent Sex Determination Curve */}
      <StageBeat frame={frame} from={b2Start} to={b2End} fade={10}>
        <svg
          width={1920}
          height={1080}
          viewBox="0 0 1920 1080"
          style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
        >
          <defs>
            <linearGradient id="ch6_thermal_bar" gradientUnits="userSpaceOnUse" x1={300} y1={0} x2={1620} y2={0}>
              <stop offset="0%" stopColor={SC.teal} />
              <stop offset="35%" stopColor={SC.amber} />
              <stop offset="50%" stopColor={SC.amber} />
              <stop offset="65%" stopColor={SC.amber} />
              <stop offset="100%" stopColor={SC.teal} />
            </linearGradient>
            <linearGradient id="ch6_tsd_fill" gradientUnits="userSpaceOnUse" x1={960} y1={350} x2={960} y2={760}>
              <stop offset="0%" stopColor={SC.amber} stopOpacity={0.38} />
              <stop offset="100%" stopColor={SC.amber} stopOpacity={0.02} />
            </linearGradient>
          </defs>

          {/* Subtle temperature axis & baseline */}
          <line x1={300} y1={760} x2={1620} y2={760} stroke="rgba(226, 232, 240, 0.25)" strokeWidth={2} />
          <rect x={300} y={754} width={1320} height={12} rx={6} fill="url(#ch6_thermal_bar)" opacity={0.85} />

          {/* Left & Right Female thermal zone highlights cleanly below axis */}
          {tsdFemaleGlow > 0.02 && (
            <g opacity={tsdFemaleGlow}>
              <rect
                x={270}
                y={854}
                width={380}
                height={54}
                rx={12}
                fill="rgba(46, 196, 182, 0.16)"
                stroke={SC.teal}
                strokeWidth={2}
              />
              <text x={460} y={889} textAnchor="middle" fontFamily={MONO} fontSize={22} fontWeight={800} fill={SC.teal}>
                {"< 30.2 C: FEMALES"}
              </text>

              <rect
                x={1270}
                y={854}
                width={380}
                height={54}
                rx={12}
                fill="rgba(46, 196, 182, 0.16)"
                stroke={SC.teal}
                strokeWidth={2}
              />
              <text x={1460} y={889} textAnchor="middle" fontFamily={MONO} fontSize={22} fontWeight={800} fill={SC.teal}>
                {"> 33.0 C: FEMALES"}
              </text>
            </g>
          )}

          {/* Bell curve fill & animated trace */}
          {tsdCurveP > 0.02 && (
            <>
              <path d={`${TSD_PATH_D} L 1620,760 L 300,760 Z`} fill="url(#ch6_tsd_fill)" opacity={tsdCurveP * 0.85} />
              <path
                d={TSD_PATH_D}
                fill="none"
                stroke={SC.amber}
                strokeWidth={6}
                strokeLinecap="round"
                strokeDasharray={tsdCurveRevealLen}
                strokeDashoffset={tsdCurveRevealLen * (1 - tsdCurveP)}
                style={{ filter: svgGlow(SC.amber, 7) }}
              />
            </>
          )}

          {/* Peak vertical stem & generous pill for 31.6 C */}
          {tsdMaleGlow > 0.02 && (
            <g opacity={tsdMaleGlow}>
              <line
                x1={960}
                y1={370}
                x2={960}
                y2={760}
                stroke={SC.amber}
                strokeWidth={2.5}
                strokeDasharray="8 6"
                strokeOpacity={0.7}
              />
              <circle cx={960} cy={370} r={14} fill={SC.amber} style={{ filter: svgGlow(SC.amber, 10) }} />
              <circle cx={960} cy={370} r={26} fill="none" stroke={SC.amber} strokeOpacity={0.55} strokeWidth={2.5} />

              <rect
                x={820}
                y={278}
                width={280}
                height={58}
                rx={14}
                fill="rgba(8, 12, 18, 0.9)"
                stroke={SC.amber}
                strokeWidth={2.5}
                style={{ filter: svgGlow(SC.amber, 5) }}
              />
              <text x={960} y={316} textAnchor="middle" fontFamily={MONO} fontSize={28} fontWeight={800} fill={SC.amber}>
                {"31.6 C"}
              </text>
            </g>
          )}

          {/* Axis ticks */}
          {[300, 960, 1620].map((tx, idx) => (
            <g key={tx}>
              <line x1={tx} y1={768} x2={tx} y2={786} stroke={SC.slate} strokeWidth={2} />
              <text
                x={tx}
                y={822}
                textAnchor="middle"
                fontFamily={MONO}
                fontSize={22}
                fontWeight={700}
                fill={idx === 1 ? SC.amber : SC.teal}
              >
                {idx === 0 ? "28.6 C" : idx === 1 ? "31.6 C" : "34.6 C"}
              </text>
            </g>
          ))}
        </svg>

        {l2ChromA > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: l2ChromA, pointerEvents: "none" }}>
            <MinimalLabel text="NO SEX CHROMOSOMES" color={SC.bone} x={960} y={72} size={56} delay={0} />
          </div>
        )}
        {l2TempA > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: l2TempA, pointerEvents: "none" }}>
            <MinimalLabel text="TEMPERATURE DECIDES" color={SC.amber} x={960} y={72} size={58} delay={0} />
          </div>
        )}
        {l2MaleA > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: l2MaleA, pointerEvents: "none" }}>
            <MinimalLabel text="31.6 C: ALMOST ALL MALES" color={SC.amber} x={960} y={72} size={54} delay={0} />
          </div>
        )}
        {l2FemaleA > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: l2FemaleA, pointerEvents: "none" }}>
            <MinimalLabel text="COOLER OR HOTTER: FEMALES" color={SC.teal} x={960} y={72} size={52} delay={0} />
          </div>
        )}
      </StageBeat>

      {/* BEAT 3: Gentle Jaw Rolling the Fragile Egg */}
      <StageBeat frame={frame} from={b3Start} to={b3End} fade={10}>
        <StoryPlate
          src="saltwatercroc/media/ch6-gentle-egg-jaw.jpg"
          progress={b3Prog}
          zoomFrom={1.0}
          zoomTo={1.22}
          panXFrom={-10}
          panXTo={12}
          tintOpacity={0.14}
        />
        <svg
          width={1920}
          height={1080}
          viewBox="0 0 1920 1080"
          style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
        >
          {/* High-pitched acoustic chirp rings around egg */}
          {chirpA > 0.02 &&
            [0, 1].map((idx) => {
              const ph = (chirpP + idx * 0.5) % 1;
              return (
                <circle
                  key={idx}
                  cx={eggPt[0]}
                  cy={eggPt[1]}
                  r={(78 + 140 * ph) * b3Scale}
                  fill="none"
                  stroke={SC.amber}
                  strokeOpacity={chirpA * (1 - ph) * 0.72}
                  strokeWidth={3}
                />
              );
            })}

          {/* Gentle protective aura ellipse hugging the oval egg */}
          {eggGlowA > 0.02 && (
            <g opacity={eggGlowA}>
              <ellipse
                cx={eggPt[0]}
                cy={eggPt[1]}
                rx={92 * b3Scale}
                ry={70 * b3Scale}
                fill="none"
                stroke={bruiseCalm > 0.4 ? SC.emerald : SC.amber}
                strokeOpacity={0.78}
                strokeWidth={3}
                strokeDasharray="10 8"
                style={{ filter: svgGlow(bruiseCalm > 0.4 ? SC.emerald : SC.amber, 6) }}
              />
            </g>
          )}
        </svg>

        {l3DaysA > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: l3DaysA, pointerEvents: "none" }}>
            <MinimalLabel text="80 DAYS LATER" color={SC.bone} x={960} y={68} size={56} delay={0} />
          </div>
        )}
        {l3ChirpsA > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: l3ChirpsA, pointerEvents: "none" }}>
            <MinimalLabel text="CHIRPS THROUGH THE MUD" color={SC.amber} x={960} y={68} size={52} delay={0} />
          </div>
        )}
        {l3DigsA > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: l3DigsA, pointerEvents: "none" }}>
            <MinimalLabel text="THE MOTHER DIGS OPEN" color={SC.bone} x={960} y={68} size={54} delay={0} />
          </div>
        )}
        {l3ForceA > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: l3ForceA, pointerEvents: "none" }}>
            <MinimalLabel text="3,700 LBS OF JAW FORCE" color={SC.crimson} x={960} y={68} size={52} delay={0} />
          </div>
        )}
        {l3EggA > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: l3EggA, pointerEvents: "none" }}>
            <MinimalLabel text="ROLLS ONE FRAGILE EGG" color={SC.amber} x={960} y={68} size={52} delay={0} />
          </div>
        )}
        {l3SafeA > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: l3SafeA, pointerEvents: "none" }}>
            <MinimalLabel text="WITHOUT BRUISING THE BABY" color={SC.emerald} x={960} y={68} size={52} delay={0} />
          </div>
        )}
      </StageBeat>

      {/* BEAT 4: Precision Tweezers Carrying Hatchlings */}
      <StageBeat frame={frame} from={b4Start} to={b4End} fade={10}>
        <StoryPlate
          src="saltwatercroc/media/ch6-mother-hatchlings.jpg"
          progress={b4Prog}
          zoomFrom={1.0}
          zoomTo={1.2}
          panXFrom={10}
          panXTo={-10}
          tintOpacity={0.14}
        />
        <svg
          width={1920}
          height={1080}
          viewBox="0 0 1920 1080"
          style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
        >
          {/* Gentle waterline ripples */}
          {[0, 1].map((idx) => {
            const ph = (b4RipplePhase + idx * 0.5) % 1;
            return (
              <ellipse
                key={idx}
                cx={b4RipplePt[0]}
                cy={b4RipplePt[1]}
                rx={(140 + 180 * ph) * b4Scale}
                ry={(26 + 34 * ph) * b4Scale}
                fill="none"
                stroke={SC.teal}
                strokeOpacity={(1 - ph) * 0.45}
                strokeWidth={2.5}
              />
            );
          })}

          {/* Sensory dome dots shifting from red hunting to emerald/amber gentle precision */}
          {b4Dots.map((dot, idx) => {
            const p = lockPt(dot[0], dot[1], b4Scale, b4PanX, 0);
            const pulse = 1 + 0.16 * Math.sin(frame * 0.12 + idx * 0.8);
            const dotColor = b4DotWarmth > 0.45 ? SC.emerald : SC.amber;
            return (
              <circle
                key={idx}
                cx={p[0]}
                cy={p[1]}
                r={5.5 * pulse * b4Scale}
                fill={dotColor}
                fillOpacity={0.85}
                style={{ filter: svgGlow(dotColor, 5) }}
              />
            );
          })}
        </svg>

        {l4DotsA > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: l4DotsA, pointerEvents: "none" }}>
            <MinimalLabel text="SAME PRESSURE DOTS" color={SC.teal} x={960} y={68} size={56} delay={0} />
          </div>
        )}
        {l4NotHuntA > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: l4NotHuntA, pointerEvents: "none" }}>
            <MinimalLabel text="NOT JUST FOR HUNTING" color={SC.bone} x={960} y={68} size={54} delay={0} />
          </div>
        )}
        {l4TweezA > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: l4TweezA, pointerEvents: "none" }}>
            <MinimalLabel text="PRECISION TWEEZERS" color={SC.amber} x={960} y={68} size={58} delay={0} />
          </div>
        )}
        {l4CarryA > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: l4CarryA, pointerEvents: "none" }}>
            <MinimalLabel text="CARRIED SAFELY TO WATER" color={SC.emerald} x={960} y={68} size={52} delay={0} />
          </div>
        )}
      </StageBeat>

      {/* BEAT 5A: Population Crash Line Chart */}
      <StageBeat frame={frame} from={b5aStart} to={b5aEnd} fade={10}>
        <svg
          width={1920}
          height={1080}
          viewBox="0 0 1920 1080"
          style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
        >
          <defs>
            <linearGradient id="ch6_crash_grad" gradientUnits="userSpaceOnUse" x1={300} y1={330} x2={1620} y2={772}>
              <stop offset="0%" stopColor={SC.amber} />
              <stop offset="55%" stopColor={SC.crimson} />
              <stop offset="100%" stopColor={SC.crimson} />
            </linearGradient>
          </defs>

          {/* Subtle coordinate grid */}
          {[330, 480, 630, 780].map((gy) => (
            <line key={gy} x1={260} y1={gy} x2={1660} y2={gy} stroke="rgba(226, 232, 240, 0.14)" strokeWidth={1.5} />
          ))}

          {/* Crash curve */}
          <path
            d={CRASH_D}
            fill="none"
            stroke="url(#ch6_crash_grad)"
            strokeWidth={7}
            strokeLinecap="round"
            strokeDasharray={crashPathLen}
            strokeDashoffset={crashPathLen * (1 - crashDrawP)}
            style={{ filter: svgGlow(SC.crimson, 8) }}
          />

          {/* Plot nodes */}
          {CRASH_PTS.map((pt, idx) => {
            const thresh = idx / (CRASH_PTS.length - 1);
            if (crashDrawP < thresh) return null;
            const isLast = idx === CRASH_PTS.length - 1;
            return (
              <circle
                key={idx}
                cx={pt[0]}
                cy={pt[1]}
                r={isLast ? 14 : 7}
                fill={idx < 2 ? SC.amber : SC.crimson}
                style={{ filter: svgGlow(SC.crimson, isLast ? 12 : 4) }}
              />
            );
          })}

          {/* 1971 Brink floor badge */}
          {crashDrawP > 0.86 && (
            <g opacity={clamp01((crashDrawP - 0.86) * 7)}>
              <rect
                x={1400}
                y={806}
                width={320}
                height={56}
                rx={12}
                fill="rgba(16, 8, 12, 0.9)"
                stroke={SC.crimson}
                strokeWidth={2}
              />
              <text x={1560} y={843} textAnchor="middle" fontFamily={MONO} fontSize={23} fontWeight={800} fill={SC.crimson}>
                {"1971: BRINK"}
              </text>
            </g>
          )}
        </svg>

        {l5aOtherA > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: l5aOtherA, pointerEvents: "none" }}>
            <MinimalLabel text="DANGER WENT BOTH WAYS" color={SC.amber} x={960} y={72} size={54} delay={0} />
          </div>
        )}
        {l5aDecimA > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: l5aDecimA, pointerEvents: "none" }}>
            <MinimalLabel text="DECIMATED BY HUNTING" color={SC.crimson} x={960} y={72} size={56} delay={0} />
          </div>
        )}
      </StageBeat>

      {/* BEAT 5B: 1971 -> 100,000 Rebound over Real Hatchling Photo */}
      <StageBeat frame={frame} from={b5bStart} to={b5bEnd} fade={10}>
        <StoryPlate
          src="saltwatercroc/broll/croc-hatchling.jpg"
          progress={b5bProg}
          zoomFrom={1.04}
          zoomTo={1.2}
          panXFrom={-10}
          panXTo={10}
          tintOpacity={0.38}
        />
        <svg
          width={1920}
          height={1080}
          viewBox="0 0 1920 1080"
          style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
        >
          <defs>
            <linearGradient id="ch6_top_scrim_5b" gradientUnits="userSpaceOnUse" x1={0} y1={0} x2={0} y2={240}>
              <stop offset="0%" stopColor="#05080c" stopOpacity={0.9} />
              <stop offset="100%" stopColor="#05080c" stopOpacity={0} />
            </linearGradient>
          </defs>
          <rect x={0} y={0} width={1920} height={240} fill="url(#ch6_top_scrim_5b)" />

          {/* Rising emerald recovery curve above the hatchling */}
          <path
            d={RECOVERY_D}
            fill="none"
            stroke={SC.emerald}
            strokeWidth={7}
            strokeLinecap="round"
            strokeDasharray={recPathLen}
            strokeDashoffset={recPathLen * (1 - recDrawP)}
            style={{ filter: svgGlow(SC.emerald, 9) }}
          />

          {/* 1971 start node + pill */}
          <rect
            x={160}
            y={646}
            width={240}
            height={54}
            rx={12}
            fill="rgba(8, 12, 18, 0.88)"
            stroke={SC.crimson}
            strokeWidth={2}
          />
          <text x={280} y={682} textAnchor="middle" fontFamily={MONO} fontSize={23} fontWeight={800} fill={SC.crimson}>
            {"1971: LOW"}
          </text>
          <circle cx={280} cy={620} r={10} fill={SC.crimson} style={{ filter: svgGlow(SC.crimson, 6) }} />

          {/* Apex counter pill at TODAY end */}
          {recDrawP > 0.1 && (
            <g opacity={clamp01(recDrawP * 4)}>
              <circle cx={1580} cy={292} r={12} fill={SC.emerald} style={{ filter: svgGlow(SC.emerald, 10) }} />
              <rect
                x={1405}
                y={192}
                width={350}
                height={68}
                rx={14}
                fill="rgba(6, 16, 14, 0.9)"
                stroke={SC.emerald}
                strokeWidth={2.5}
                style={{ filter: svgGlow(SC.emerald, 6) }}
              />
              <text x={1580} y={237} textAnchor="middle" fontFamily={MONO} fontSize={32} fontWeight={800} fill={SC.emerald}>
                {popLabel}
              </text>
            </g>
          )}
        </svg>

        {l5bLawA > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: l5bLawA, pointerEvents: "none" }}>
            <MinimalLabel text="1971: PROTECTED BY LAW" color={SC.teal} x={960} y={68} size={54} delay={0} />
          </div>
        )}
        {l5bFewA > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: l5bFewA, pointerEvents: "none" }}>
            <MinimalLabel text="ONLY A FEW THOUSAND LEFT" color={SC.crimson} x={960} y={68} size={52} delay={0} />
          </div>
        )}
        {l5bTodayA > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: l5bTodayA, pointerEvents: "none" }}>
            <MinimalLabel text="TODAY: 100,000 STRONG" color={SC.emerald} x={960} y={68} size={56} delay={0} />
          </div>
        )}
      </StageBeat>

      {/* BEAT 6: Val Plumwood - "Being Prey" / Just Visitors */}
      <StageBeat frame={frame} from={b6Start} to={b6End} fade={10}>
        <StoryPlate
          src="saltwatercroc/media/ch4-mud-escape.jpg"
          progress={b6Prog}
          zoomFrom={1.06}
          zoomTo={1.24}
          panXFrom={-12}
          panXTo={10}
          tintOpacity={0.3}
        />
        <svg
          width={1920}
          height={1080}
          viewBox="0 0 1920 1080"
          style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
        >
          {/* Minimalist gold accent rule under headline */}
          {b6RuleW > 4 && (
            <line
              x1={960 - b6RuleW}
              y1={148}
              x2={960 + b6RuleW}
              y2={148}
              stroke={SC.amber}
              strokeOpacity={0.65}
              strokeWidth={3}
              strokeLinecap="round"
            />
          )}
        </svg>

        {l6ValA > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: l6ValA, pointerEvents: "none" }}>
            <MinimalLabel text="VAL PLUMWOOD SURVIVED" color={SC.bone} x={960} y={68} size={54} delay={0} />
          </div>
        )}
        {l6PreyA > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: l6PreyA, pointerEvents: "none" }}>
            <MinimalLabel text={'"BEING PREY"'} color={SC.amber} x={960} y={68} size={62} delay={0} />
          </div>
        )}
        {l6OwnA > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: l6OwnA, pointerEvents: "none" }}>
            <MinimalLabel text="NOT OUR RIVER" color={SC.crimson} x={960} y={68} size={58} delay={0} />
          </div>
        )}
        {l6VisA > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: l6VisA, pointerEvents: "none" }}>
            <MinimalLabel text="WE ARE JUST VISITORS" color={SC.teal} x={960} y={68} size={56} delay={0} />
          </div>
        )}
      </StageBeat>

      {/* BEAT 7: Dawn River Edge Callback */}
      <StageBeat frame={frame} from={b7Start} to={b7End} fade={10}>
        <StoryPlate
          src="saltwatercroc/media/ch6-dawn-river-edge.jpg"
          progress={b7Prog}
          zoomFrom={1.0}
          zoomTo={1.16}
          panXFrom={-10}
          panXTo={8}
          tintOpacity={0.14}
        />
        <svg
          width={1920}
          height={1080}
          viewBox="0 0 1920 1080"
          style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
        >
          {/* Subtle drifting dawn mist motes */}
          {[0, 1, 2, 3, 4, 5].map((i) => {
            const mx = (260 + i * 290 + frame * 0.45) % 1920;
            const my = 460 + (i % 3) * 85 + Math.sin(frame * 0.03 + i) * 14;
            return (
              <ellipse
                key={i}
                cx={mx}
                cy={my}
                rx={120}
                ry={18}
                fill={SC.bone}
                fillOpacity={0.04}
              />
            );
          })}

          {/* Subtle golden-crimson eyeshine glimmer far out on the right water */}
          {crocGlintA > 0.02 && (
            <g opacity={crocGlintA}>
              <circle
                cx={crocGlintPt[0]}
                cy={crocGlintPt[1]}
                r={10 * b7Scale}
                fill={SC.amber}
                fillOpacity={0.68}
                style={{ filter: svgGlow(SC.amber, 10) }}
              />
              <circle
                cx={crocGlintPt[0]}
                cy={crocGlintPt[1]}
                r={26 * b7Scale}
                fill="none"
                stroke={SC.crimson}
                strokeOpacity={0.45}
                strokeWidth={2}
              />
            </g>
          )}
        </svg>

        {l7DryA > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: l7DryA, pointerEvents: "none" }}>
            <MinimalLabel text="SAFE ON DRY GROUND?" color={SC.bone} x={960} y={68} size={56} delay={0} />
          </div>
        )}
        {l7Edge50A > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: l7Edge50A, pointerEvents: "none" }}>
            <MinimalLabel text="50 METERS. NO ROUTINE." color={SC.emerald} x={960} y={68} size={54} delay={0} />
          </div>
        )}
        {l7DinoA > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: l7DinoA, pointerEvents: "none" }}>
            <MinimalLabel text="OLDER THAN THE DINOSAURS" color={SC.amber} x={960} y={68} size={52} delay={0} />
          </div>
        )}
        {l7SchedA > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: l7SchedA, pointerEvents: "none" }}>
            <MinimalLabel text="REMEMBERING YOUR SCHEDULE" color={SC.crimson} x={960} y={68} size={52} delay={0} />
          </div>
        )}
        {l7RespA > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: l7RespA, pointerEvents: "none" }}>
            <MinimalLabel text="RESPECT THE EDGE" color={SC.teal} x={960} y={68} size={60} delay={0} />
          </div>
        )}
      </StageBeat>

      {/* BEAT 8: Clean Centered Channel Outro & Smooth Black Fade */}
      <StageBeat frame={frame} from={b8Start} to={b8End} fade={12}>
        <div style={{ position: "absolute", inset: 0, opacity: outroFadeOut, pointerEvents: "none" }}>
          <StoryPlate
            src="saltwatercroc/media/ch6-dawn-river-edge.jpg"
            progress={b8Prog}
            zoomFrom={1.14}
            zoomTo={1.24}
            panXFrom={8}
            panXTo={-6}
            tintOpacity={0.48}
          />
          <svg
            width={1920}
            height={1080}
            viewBox="0 0 1920 1080"
            style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
          >
            <defs>
              <linearGradient id="ch6_outro_div" gradientUnits="userSpaceOnUse" x1={560} y1={0} x2={1360} y2={0}>
                <stop offset="0%" stopColor={SC.crimson} stopOpacity={0} />
                <stop offset="50%" stopColor={SC.amber} stopOpacity={0.95} />
                <stop offset="100%" stopColor={SC.teal} stopOpacity={0} />
              </linearGradient>
            </defs>
            {brandIn > 0.02 && (
              <line
                x1={960 - 400 * brandIn}
                y1={514}
                x2={960 + 400 * brandIn}
                y2={514}
                stroke="url(#ch6_outro_div)"
                strokeWidth={3.5}
              />
            )}
          </svg>

          <div
            style={{
              position: "absolute",
              inset: 0,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              gap: 38,
              pointerEvents: "none",
            }}
          >
            <div
              style={{
                opacity: brandIn,
                transform: `translateY(${(1 - brandIn) * 18}px)`,
                fontFamily: DISPLAY,
                fontSize: 82,
                fontWeight: 900,
                letterSpacing: 6,
                color: SC.bone,
                textShadow: `0 8px 34px rgba(0, 0, 0, 0.96), ${glow(SC.amber, 10)}`,
              }}
            >
              HOSTILE EARTH
            </div>

            <div
              style={{
                opacity: promptIn,
                transform: `translateY(${(1 - promptIn) * 14}px)`,
                fontFamily: DISPLAY,
                fontSize: 44,
                fontWeight: 900,
                letterSpacing: 3,
                color: SC.amber,
                textShadow: `0 6px 26px rgba(0, 0, 0, 0.96), ${glow(SC.amber, 8)}`,
              }}
            >
              WHO NEXT? COMMENT BELOW
            </div>

            <div
              style={{
                opacity: subIn,
                transform: `scale(${0.92 + 0.08 * subIn})`,
                padding: "14px 40px",
                borderRadius: 40,
                backgroundColor: "rgba(230, 57, 70, 0.92)",
                fontFamily: MONO,
                fontSize: 22,
                fontWeight: 800,
                letterSpacing: 3,
                color: SC.bone,
                boxShadow: `0 10px 30px rgba(0, 0, 0, 0.72), ${glow(SC.crimson, 10)}`,
              }}
            >
              SUBSCRIBE
            </div>
          </div>
        </div>
      </StageBeat>
    </div>
  );
};
