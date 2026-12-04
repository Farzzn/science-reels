import React from "react";
import { AbsoluteFill, staticFile, useCurrentFrame } from "remotion";
import { C, INTER, MONO, svgGlow } from "../FiveHundredMileEmail/theme";
import { MinimalLabel } from "../CosmicSpeedLimit/ui";
import { makeSdmCue } from "./timing";
import {
  ArchivalPhotoFrame,
  BadgeBox,
  CalloutCard,
  FactModelPill,
  IceCubeDetectorBox,
  KineticIllustration,
  StageBeat,
  SvgArrow,
  SvgCheck,
  SvgCross,
  VintagePRLCard,
  clamp01,
  ramp,
} from "./visuals";

const cue = makeSdmCue("ch5");

const AnalogyPill: React.FC<{ x?: number; y?: number; alpha?: number }> = ({
  x = 960,
  y = 44,
  alpha = 1,
}) => {
  if (alpha <= 0.01) return null;
  const label = "VISUAL ANALOGY";
  const fontSize = 15;
  const w = Math.ceil(label.length * fontSize * 0.64) + 120;
  return (
    <g transform={`translate(${x}, ${y})`} opacity={clamp01(alpha)}>
      <rect
        x={-w / 2}
        y={-18}
        width={w}
        height={36}
        rx={18}
        fill="#040814"
        fillOpacity={0.92}
        stroke={C.gold}
        strokeWidth={2}
      />
      <circle cx={-w / 2 + 28} cy={0} r={4.5} fill={C.gold} />
      <text
        x={8}
        y={5}
        textAnchor="middle"
        fontFamily={MONO}
        fontSize={fontSize}
        fontWeight={800}
        letterSpacing={1.4}
        fill={C.gold}
      >
        {label}
      </text>
    </g>
  );
};

const CroppedSunDisc: React.FC<{
  cx: number;
  cy: number;
  r: number;
  clipId: string;
  strokeColor?: string;
  alpha?: number;
}> = ({ cx, cy, r, clipId, strokeColor = C.gold, alpha = 1 }) => {
  if (alpha <= 0.01) return null;
  // 1.12x overscale crops NASA UT bottom timestamp cleanly
  const rImg = r * 1.12;
  return (
    <g opacity={clamp01(alpha)}>
      <defs>
        <clipPath id={clipId}>
          <circle cx={cx} cy={cy} r={r} />
        </clipPath>
      </defs>
      <image
        href={staticFile("solardarkmatter/media/sun-sdo.jpg")}
        x={cx - rImg}
        y={cy - rImg}
        width={rImg * 2}
        height={rImg * 2}
        preserveAspectRatio="xMidYMid slice"
        clipPath={`url(#${clipId})`}
      />
      <circle
        cx={cx}
        cy={cy}
        r={r}
        fill="none"
        stroke={strokeColor}
        strokeWidth={3}
        style={{ filter: svgGlow(strokeColor, 8) }}
      />
    </g>
  );
};

// Deterministic stars (ES2015 safe)
const CH5_STARS = Array.from({ length: 56 }).map((_, i) => ({
  x: ((i * 331 + 59) % 1860) + 30,
  y: ((i * 211 + 37) % 980) + 50,
  r: 0.8 + ((i * 19) % 10) * 0.14,
  o: 0.16 + ((i * 23) % 10) * 0.045,
}));

export const Chapter5WimpMiracle: React.FC = () => {
  const frame = useCurrentFrame();

  // =========================================================================
  // Strictly monotonic sentence & clause cues (47 phrases, 0 misses / +0 push)
  // =========================================================================
  const cDecade = Math.max(10, cue("more than a decade", -0.2));
  const cWhatMeasure = Math.max(cDecade + 25, cue("actually measure", -0.25));

  const b2Start = Math.max(cWhatMeasure + 20, cue("Zero.", -0.15));
  const cNoExcess = Math.max(b2Start + 25, cue("statistically significant excess", -0.25));
  const cSunsCore = Math.max(cNoExcess + 30, cue("Sun's core", -0.25));

  const b3Start = Math.max(cSunsCore + 18, cue("obvious reaction", -1.2));
  const cFailedExp = Math.max(b3Start + 30, cue("failed experiment", -0.25));
  const cMajorDisc = Math.max(cFailedExp + 30, cue("major discovery", -0.25));

  const b4Start = Math.max(cMajorDisc + 25, cue("treasure map", -0.6));
  const cGoldChest = Math.max(b4Start + 30, cue("fifty-pound chest of gold", -0.25));
  const cDetector = Math.max(cGoldChest + 30, cue("calibrated metal detector", -0.25));
  const cDeadSilence = Math.max(cDetector + 30, cue("dead silence", -0.25));

  const b5Start = Math.max(cDeadSilence + 25, cue("experiment fail", -0.8));
  const cNotAtAll = Math.max(b5Start + 20, cue("Not at all", -0.2));
  const cMapWrong = Math.max(cNotAtAll + 30, cue("treasure map is wrong", -0.25));

  const b6Start = Math.max(cMapWrong + 30, cue("most famous treasure map", -1.6));
  const cWimpMiracle = Math.max(b6Start + 30, cue("WIMP Miracle", -0.25));

  const b7Start = Math.max(cWimpMiracle + 24, cue("scorching early universe", -1.6));
  const cHundredGeV = Math.max(b7Start + 30, cue("one hundred GeV", -0.25));
  const cWeakForce = Math.max(cHundredGeV + 25, cue("weak nuclear force", -0.25));
  const cExactDensity = Math.max(cWeakForce + 30, cue("exact density", -0.25));
  const cTooTidy = Math.max(cExactDensity + 30, cue("too tidy", -0.25));

  const b8Start = Math.max(cTooTidy + 30, cue("uniquely lethal", -3.5));
  const cXenonTanks = Math.max(b8Start + 30, cue("underground xenon tanks", -0.25));
  const cPuzzle = Math.max(cXenonTanks + 25, cue("piece of the puzzle", -0.25));
  const cBarMagnet = Math.max(cPuzzle + 30, cue("tiny bar magnet", -0.25));

  const b9Start = Math.max(cBarMagnet + 30, cue("heavy underground xenon atom", -0.35));
  const cHundredThirty = Math.max(b9Start + 25, cue("one hundred thirty", -0.25));
  const cOppositeSpins = Math.max(cHundredThirty + 30, cue("opposite spins", -0.25));
  const cCancelOut = Math.max(cOppositeSpins + 30, cue("cancel out", -0.25));
  const cSpinIndep = Math.max(cCancelOut + 30, cue("spin-independent scattering", -0.25));
  const cBlindSpin = Math.max(cSpinIndep + 25, cue("blind to spin", -0.25));

  const b10Start = Math.max(cBlindSpin + 30, cue("seventy-three percent pure hydrogen", -3.2));
  const cUnpaired = Math.max(b10Start + 30, cue("unpaired protons", -0.25));
  const cSpinDepTrap = Math.max(cUnpaired + 30, cue("spin-dependent dark matter trap", -0.25));

  const b11Start = Math.max(cSpinDepTrap + 30, cue("two thousand seven", -1.7));
  const cTwentyTwo = Math.max(b11Start + 30, cue("twenty-two prototype strings", -0.25));
  const cSingleWinter = Math.max(cTwentyTwo + 20, cue("single Antarctic winter", -0.25));

  const b12Start = Math.max(cSingleWinter + 30, cue("Physical Review Letters", -1.4));
  const cSlicing = Math.max(b12Start + 30, cue("slicing straight through", -0.25));

  const b13Start = Math.max(cSlicing + 30, cue("five thousand one hundred sixty", -0.8));
  const cDeepCoreOnline = Math.max(b13Start + 25, cue("DeepCore came online", -0.25));
  const cCrushed = Math.max(cDeepCoreOnline + 25, cue("crushed the allowed", -0.25));
  const cOrdersMag = Math.max(cCrushed + 30, cue("orders of magnitude", -0.25));

  const b14Start = Math.max(cOrdersMag + 30, cue("simplest, textbook version", -0.15));
  const cAssumedYears = Math.max(b14Start + 35, cue("find within years", -0.25));
  const cRuledOut = Math.max(cAssumedYears + 25, cue("systematically ruled out", -0.25));

  return (
    <AbsoluteFill style={{ backgroundColor: "#040814" }}>
      {/* Subtle drifting starfield base */}
      <svg
        width={1920}
        height={1080}
        viewBox="0 0 1920 1080"
        style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
      >
        {CH5_STARS.map((s, idx) => (
          <circle
            key={idx}
            cx={(s.x + frame * 0.08) % 1920}
            cy={s.y}
            r={s.r}
            fill="#dcecff"
            opacity={s.o}
          />
        ))}
      </svg>

      {/* ===================== BEAT 1 (0..8.2s): 10+ Years Peering Through Earth Into Solar Core ===================== */}
      <StageBeat frame={frame} from={0} to={b2Start + 4} fade={8}>
        {(() => {
          const p = ramp(frame, 0, b2Start, 0, 1);
          const decP = ramp(frame, cDecade, cWhatMeasure, 0, 1);
          const yr = Math.round(2011 + decP * 14);
          const suspenseP = ramp(frame, cWhatMeasure - 8, b2Start, 0, 1);
          return (
            <div style={{ position: "absolute", inset: 0 }}>
              <KineticIllustration
                src="solardarkmatter/media/ch4-earth-cutaway-shield.jpg"
                progress={p}
                zoomFrom={1.06}
                zoomTo={1.15}
                tintOpacity={0.54}
              />
              <svg
                width={1920}
                height={1080}
                viewBox="0 0 1920 1080"
                style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
              >
                <FactModelPill kind="experiment" x={960} y={44} />
                <BadgeBox
                  x={960}
                  y={110}
                  text={
                    frame < cWhatMeasure - 8
                      ? "10+ YEARS PEERING STRAIGHT THROUGH EARTH INTO THE SUN"
                      : "WHAT DID ICECUBE ACTUALLY MEASURE FROM THE SOLAR CORE?"
                  }
                  color={C.cyan}
                  fontSize={22}
                />

                {/* Left: Decade Observation Odometer */}
                <rect x={125} y={245} width={520} height={545} rx={22} fill="#050d21" fillOpacity={0.92} stroke={C.cyan} strokeWidth={2.5} />
                <text x={385} y={305} textAnchor="middle" fontFamily={MONO} fontSize={21} fontWeight={800} fill={C.white}>
                  OBSERVATION TIMELINE
                </text>
                <text x={385} y={435} textAnchor="middle" fontFamily={MONO} fontSize={92} fontWeight={900} fill={C.cyan} style={{ filter: svgGlow(C.cyan, 10) }}>
                  {yr}
                </text>
                <text x={385} y={495} textAnchor="middle" fontFamily={MONO} fontSize={22} fontWeight={800} fill={C.gold}>
                  2011 - 2025 · 10+ YEARS
                </text>
                <rect x={190} y={548} width={390} height={18} rx={9} fill="#102242" />
                <rect x={190} y={548} width={Math.max(24, 390 * decP)} height={18} rx={9} fill={C.cyan} />
                <text x={385} y={635} textAnchor="middle" fontFamily={INTER} fontSize={21} fill={C.dim}>
                  Continuous austral-winter runs
                </text>
                <text x={385} y={666} textAnchor="middle" fontFamily={INTER} fontSize={21} fill={C.dim}>
                  filtering cosmic rays through Earth
                </text>

                {/* Center beam from Earth core into Sun */}
                <CroppedSunDisc cx={960} cy={520} r={145} clipId="ch5_b1_sun" strokeColor={C.gold} />
                <SvgArrow x1={960} y1={355} x2={960} y2={240} color={C.cyan} width={4.5} head={13} dashed="10 8" />

                {/* Right: Suspense Readout */}
                <rect x={1275} y={245} width={520} height={545} rx={22} fill="#050d21" fillOpacity={0.92} stroke={C.gold} strokeWidth={2.5} />
                <text x={1535} y={305} textAnchor="middle" fontFamily={MONO} fontSize={21} fontWeight={800} fill={C.gold}>
                  HIGH-ENERGY SOLAR SIGNAL
                </text>
                <text
                  x={1535}
                  y={490}
                  textAnchor="middle"
                  fontFamily={MONO}
                  fontSize={120}
                  fontWeight={900}
                  fill={C.gold}
                  opacity={0.5 + 0.5 * suspenseP}
                  style={{ filter: svgGlow(C.gold, 14) }}
                >
                  ???
                </text>
                <BadgeBox x={1535} y={670} text="MEASUREMENT PENDING..." color={C.cyan} fontSize={19} />
              </svg>
              <MinimalLabel
                x={960}
                y={935}
                text="CHAPTER 5 · AFTER 10+ YEARS, WHAT DID ICECUBE FIND?"
                color={C.white}
                size={25}
                align="center"
                delay={12}
              />
            </div>
          );
        })()}
      </StageBeat>

      {/* ===================== BEAT 2 (8.2..18.7s): ZERO! Flat Baseline Histogram ===================== */}
      <StageBeat frame={frame} from={b2Start - 4} to={b3Start + 4} fade={8}>
        {(() => {
          const shockR = ramp(frame, b2Start, b2Start + 26, 60, 290);
          const shockA = 1 - ramp(frame, b2Start, b2Start + 28, 0, 1);
          const histP = ramp(frame, cNoExcess - 10, cSunsCore + 10, 0, 1);
          const quietA = ramp(frame, cSunsCore - 10, cSunsCore + 12, 0, 1);
          const bins = [18, 22, 19, 24, 21, 20, 23, 19, 22, 20];
          return (
            <div style={{ position: "absolute", inset: 0 }}>
              <svg
                width={1920}
                height={1080}
                viewBox="0 0 1920 1080"
                style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
              >
                <FactModelPill kind="fact" x={960} y={44} />
                <BadgeBox
                  x={960}
                  y={110}
                  text={
                    frame < cNoExcess - 8
                      ? "MEASURED SOLAR DARK MATTER EXCESS = ZERO"
                      : "ZERO STATISTICALLY SIGNIFICANT NEUTRINO EXCESS FROM SOLAR CORE"
                  }
                  color={C.cyan}
                  fontSize={22}
                />

                {/* Left Hero ZERO Panel */}
                <rect x={115} y={205} width={650} height={635} rx={26} fill="#061026" fillOpacity={0.95} stroke={C.cyan} strokeWidth={3.5} style={{ filter: svgGlow(C.cyan, 10) }} />
                <line
                  x1={145}
                  y1={245 + ((frame * 4) % 550)}
                  x2={735}
                  y2={245 + ((frame * 4) % 550)}
                  stroke={C.cyan}
                  strokeWidth={2}
                  strokeOpacity={0.28}
                />
                {shockA > 0.02 && (
                  <circle cx={440} cy={495} r={shockR} fill="none" stroke={C.cyan} strokeWidth={5} opacity={shockA} />
                )}
                <text x={440} y={270} textAnchor="middle" fontFamily={MONO} fontSize={22} fontWeight={800} fill={C.dim}>
                  MEASURED EXCESS EVENTS
                </text>
                <text
                  x={440}
                  y={585}
                  textAnchor="middle"
                  fontFamily={MONO}
                  fontSize={270}
                  fontWeight={900}
                  fill={C.cyan}
                  style={{ filter: svgGlow(C.cyan, 20) }}
                >
                  0
                </text>
                <BadgeBox x={440} y={760} text="PURE COSMIC SILENCE" color={C.gold} fontSize={22} />

                {/* Right Histogram Panel: Flat on Atmospheric Background Baseline */}
                <rect x={815} y={205} width={990} height={635} rx={24} fill="#050d21" fillOpacity={0.94} stroke="#366ba8" strokeWidth={2.5} />
                <text x={1310} y={260} textAnchor="middle" fontFamily={MONO} fontSize={22} fontWeight={800} fill={C.white}>
                  NEUTRINO DIRECTION HISTOGRAM (TOWARD SUN)
                </text>
                <line x1={895} y1={705} x2={1735} y2={705} stroke={C.dim} strokeWidth={2.5} />
                <line x1={895} y1={325} x2={895} y2={705} stroke={C.dim} strokeWidth={2.5} />

                {/* Expected atmospheric background baseline */}
                <line x1={905} y1={565} x2={1720} y2={565} stroke={C.gold} strokeWidth={2.5} strokeDasharray="10 8" />
                <text x={1720} y={548} textAnchor="end" fontFamily={MONO} fontSize={16} fontWeight={800} fill={C.gold}>
                  EXPECTED ATMOSPHERIC BACKGROUND
                </text>

                {bins.map((val, i) => {
                  const bx = 935 + i * 76;
                  const bh = val * 6.5 * histP;
                  const isCenterSun = i === 4 || i === 5;
                  return (
                    <g key={i}>
                      <rect
                        x={bx}
                        y={705 - bh}
                        width={54}
                        height={bh}
                        rx={6}
                        fill={isCenterSun ? "#1d4f8c" : "#15325c"}
                        stroke={isCenterSun ? C.cyan : "#3b659e"}
                        strokeWidth={2}
                      />
                      <circle cx={bx + 27} cy={705 - bh - 10} r={5} fill={isCenterSun ? C.cyan : C.white} opacity={histP} />
                    </g>
                  );
                })}
                <text x={1310} y={745} textAnchor="middle" fontFamily={MONO} fontSize={18} fontWeight={800} fill={C.cyan}>
                  ANGULAR OFFSET FROM SOLAR CORE (0 DEG = SUN CENTER)
                </text>
                {quietA > 0.05 && (
                  <g opacity={quietA}>
                    <CroppedSunDisc cx={1670} cy={385} r={62} clipId="ch5_b2_sun" strokeColor="#3b659e" />
                    <BadgeBox x={1310} y={405} text="NO EXCESS SPIKE AT 0 DEG" color={C.cyan} fontSize={19} icon="check" />
                  </g>
                )}
              </svg>
              <MinimalLabel
                x={960}
                y={935}
                text="ZERO STATISTICALLY SIGNIFICANT SIGNAL FROM THE SUN'S CORE"
                color={C.cyan}
                size={25}
                align="center"
                delay={b2Start + 6}
              />
            </div>
          );
        })()}
      </StageBeat>

      {/* ===================== BEAT 3 (18.7..33.2s): Failed Experiment? Why Silence Is a Major Discovery ===================== */}
      <StageBeat frame={frame} from={b3Start - 4} to={b4Start + 4} fade={8}>
        {(() => {
          const leftA = ramp(frame, cFailedExp - 14, cFailedExp + 10, 0.35, 1);
          const rightA = ramp(frame, cMajorDisc - 14, cMajorDisc + 12, 0, 1);
          return (
            <div style={{ position: "absolute", inset: 0 }}>
              <svg
                width={1920}
                height={1080}
                viewBox="0 0 1920 1080"
                style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
              >
                <FactModelPill kind="fact" x={960} y={44} />
                <BadgeBox
                  x={960}
                  y={110}
                  text={
                    frame < cMajorDisc - 10
                      ? "WAIT — IF YOU FOUND ZERO, DID THE EXPERIMENT FAIL?"
                      : "WHY PHYSICS TREATS CALIBRATED SILENCE AS A MAJOR DISCOVERY"
                  }
                  color={frame >= cMajorDisc - 10 ? C.green : C.red}
                  fontSize={22}
                />

                {/* Left Card: Viewer Skepticism Out Loud */}
                <g opacity={leftA}>
                  <rect x={130} y={220} width={720} height={600} rx={24} fill="#160a14" fillOpacity={0.94} stroke={C.red} strokeWidth={3} />
                  <text x={490} y={290} textAnchor="middle" fontFamily={MONO} fontSize={23} fontWeight={800} fill={C.red}>
                    THE OBVIOUS SKEPTICAL REACTION
                  </text>
                  <text x={490} y={420} textAnchor="middle" fontFamily={MONO} fontSize={78} fontWeight={900} fill={C.white}>
                    10 YEARS = 0
                  </text>
                  <text x={490} y={495} textAnchor="middle" fontFamily={INTER} fontSize={26} fontWeight={600} fill={C.dim}>
                    &ldquo;Spent a billion-ton detector for a decade&rdquo;
                  </text>
                  <text x={490} y={532} textAnchor="middle" fontFamily={INTER} fontSize={26} fontWeight={600} fill={C.dim}>
                    &ldquo;and measured zero excess?!&rdquo;
                  </text>
                  <BadgeBox x={490} y={710} text="FAILED EXPERIMENT?" color={C.red} fontSize={22} icon="cross" />
                </g>

                {/* Pivot Arrow */}
                <SvgArrow x1={875} y1={520} x2={1035} y2={520} color={rightA > 0.2 ? C.green : C.dim} width={6} head={16} alpha={0.4 + 0.6 * rightA} />

                {/* Right Card: Scientific Verdict */}
                {rightA > 0.03 && (
                  <g opacity={rightA}>
                    <rect x={1070} y={220} width={720} height={600} rx={24} fill="#061b26" fillOpacity={0.95} stroke={C.green} strokeWidth={3} style={{ filter: svgGlow(C.green, 10) }} />
                    <text x={1430} y={290} textAnchor="middle" fontFamily={MONO} fontSize={23} fontWeight={800} fill={C.green}>
                      CALIBRATED SILENCE = DISCOVERY
                    </text>
                    <SvgCheck x={1430} y={415} size={86} color={C.green} />
                    <text x={1430} y={535} textAnchor="middle" fontFamily={INTER} fontSize={26} fontWeight={700} fill={C.white}>
                      Null measurements ruthlessly
                    </text>
                    <text x={1430} y={572} textAnchor="middle" fontFamily={INTER} fontSize={26} fontWeight={700} fill={C.white}>
                      eliminate false theories!
                    </text>
                    <BadgeBox x={1430} y={710} text="MAJOR SCIENTIFIC DISCOVERY" color={C.green} fontSize={21} icon="check" />
                  </g>
                )}
              </svg>
              <MinimalLabel
                x={960}
                y={935}
                text="IN PARTICLE PHYSICS · SILENCE SEPARATES FACT FROM FICTION"
                color={C.white}
                size={25}
                align="center"
                delay={b3Start + 6}
              />
            </div>
          );
        })()}
      </StageBeat>

      {/* ===================== BEAT 4 (33.2..47.4s): Backyard Treasure Map -> Calibrated Metal Detector Silence ===================== */}
      <StageBeat frame={frame} from={b4Start - 4} to={b5Start + 4} fade={8}>
        {(() => {
          const pMap = ramp(frame, b4Start, cDetector, 0, 1);
          const stage2 = ramp(frame, cDetector - 10, cDetector + 10, 0, 1);
          const pDet = ramp(frame, cDetector - 8, b5Start, 0, 1);
          const chestA = ramp(frame, cGoldChest - 10, cGoldChest + 14, 0, 1);
          const silenceA = ramp(frame, cDeadSilence - 10, b5Start, 0, 1);
          const sweepOsc = Math.sin(frame * 0.14) * 185;
          return (
            <div style={{ position: "absolute", inset: 0 }}>
              {/* Stage 4A: Antique Backyard Treasure Map */}
              {stage2 < 0.98 && (
                <div style={{ position: "absolute", inset: 0, opacity: 1 - stage2 }}>
                  <KineticIllustration
                    src="solardarkmatter/media/ch5-treasure-map-backyard.jpg"
                    progress={pMap}
                    zoomFrom={1.06}
                    zoomTo={1.16}
                    panXFrom={-10}
                    panXTo={-36}
                    tintOpacity={0.2}
                  />
                </div>
              )}
              {/* Stage 4B: Calibrated Metal Detector Lawn Cutaway */}
              {stage2 > 0.02 && (
                <div style={{ position: "absolute", inset: 0, opacity: stage2 }}>
                  <KineticIllustration
                    src="solardarkmatter/media/analogy-metal-detector.jpg"
                    progress={pDet}
                    zoomFrom={1.06}
                    zoomTo={1.16}
                    panXFrom={12}
                    panXTo={-14}
                    tintOpacity={0.22}
                  />
                </div>
              )}
              <svg
                width={1920}
                height={1080}
                viewBox="0 0 1920 1080"
                style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
              >
                <AnalogyPill x={960} y={44} />
                <BadgeBox
                  x={960}
                  y={110}
                  text={
                    frame < cDetector - 8
                      ? "TREASURE MAP CLAIMS: 50-lb CHEST OF GOLD UNDER YOUR LAWN"
                      : "CALIBRATED METAL DETECTOR SWEEPS EVERY INCH -> DEAD SILENCE"
                  }
                  color={C.gold}
                  fontSize={22}
                />

                {/* Stage 4A Overlay: Target circle on crimson X + 50-lb claim banner */}
                {stage2 < 0.98 && (
                  <g opacity={(1 - stage2) * chestA}>
                    <circle cx={1125} cy={385} r={58 + 8 * Math.sin(frame * 0.2)} fill="none" stroke={C.gold} strokeWidth={4} strokeDasharray="10 6" />
                    <BadgeBox x={500} y={530} text="CLAIM: 50-lb GOLD · 2 FT DEEP" color={C.gold} fontSize={21} />
                  </g>
                )}

                {/* Stage 4B Overlay: Active Radar Sweep + Flatline Audio Meter */}
                {stage2 > 0.02 && (
                  <g opacity={stage2}>
                    <circle
                      cx={960 + sweepOsc}
                      cy={470}
                      r={48 + ((frame * 4.5) % 135)}
                      fill="none"
                      stroke={C.cyan}
                      strokeWidth={3}
                      opacity={0.6}
                    />
                    <rect x={135} y={665} width={455} height={165} rx={18} fill="#061026" fillOpacity={0.93} stroke={C.cyan} strokeWidth={2.5} />
                    <text x={362} y={715} textAnchor="middle" fontFamily={MONO} fontSize={20} fontWeight={800} fill={C.cyan}>
                      DETECTOR SOIL DEPTH
                    </text>
                    <text x={362} y={760} textAnchor="middle" fontFamily={MONO} fontSize={28} fontWeight={900} fill={C.white}>
                      0 ft -&gt; 2+ ft SCANNED
                    </text>
                    <text x={362} y={802} textAnchor="middle" fontFamily={INTER} fontSize={18} fill={C.green}>
                      100% lawn area verified
                    </text>

                    <rect x={1330} y={665} width={455} height={165} rx={18} fill="#061026" fillOpacity={0.93} stroke={silenceA > 0.2 ? C.red : C.gold} strokeWidth={2.5} />
                    <text x={1557} y={715} textAnchor="middle" fontFamily={MONO} fontSize={20} fontWeight={800} fill={silenceA > 0.2 ? C.red : C.gold}>
                      AUDIO SIGNAL READOUT
                    </text>
                    <line x1={1380} y1={772} x2={1735} y2={772} stroke={C.cyan} strokeWidth={4} />
                    <text x={1557} y={812} textAnchor="middle" fontFamily={MONO} fontSize={21} fontWeight={800} fill={C.white}>
                      0 dB · DEAD SILENCE
                    </text>
                  </g>
                )}
              </svg>
              <MinimalLabel
                x={960}
                y={935}
                text={
                  frame < cDetector - 8
                    ? "SOMEONE HANDS YOU A TREASURE MAP FOR YOUR BACKYARD"
                    : "EVERY SQUARE INCH SWEPT · NOTHING BUT DEAD SILENCE"
                }
                color={C.white}
                size={25}
                align="center"
                delay={b4Start + 6}
              />
            </div>
          );
        })()}
      </StageBeat>

      {/* ===================== BEAT 5 (47.4..57.7s): Not At All! Silence Proves the Map Is Wrong ===================== */}
      <StageBeat frame={frame} from={b5Start - 4} to={b6Start + 4} fade={8}>
        {(() => {
          const p = ramp(frame, b5Start, b6Start, 0, 1);
          const notA = ramp(frame, cNotAtAll - 10, cNotAtAll + 12, 0, 1);
          const slashP = ramp(frame, cMapWrong - 12, cMapWrong + 16, 0, 1);
          return (
            <div style={{ position: "absolute", inset: 0 }}>
              <KineticIllustration
                src="solardarkmatter/media/analogy-metal-detector.jpg"
                progress={p}
                zoomFrom={1.08}
                zoomTo={1.16}
                tintOpacity={0.58}
              />
              {/* Right Framed Backyard Map waiting to be crossed out */}
              <div style={{ position: "absolute", right: 135, top: 215 }}>
                <ArchivalPhotoFrame
                  src="solardarkmatter/media/ch5-treasure-map-backyard.jpg"
                  caption="CLAIMED TREASURE MAP"
                  sub="PREDICTED: 50-lb GOLD CHEST"
                  width={680}
                  height={420}
                  borderColor={slashP > 0.25 ? C.red : C.gold}
                  zoom={1.06 + 0.05 * p}
                />
              </div>

              <svg
                width={1920}
                height={1080}
                viewBox="0 0 1920 1080"
                style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
              >
                <AnalogyPill x={960} y={44} />
                <BadgeBox
                  x={960}
                  y={110}
                  text={
                    frame < cMapWrong - 8
                      ? "DID YOUR EXPERIMENT FAIL? NOT AT ALL!"
                      : "CALIBRATED SILENCE IS HARD PROOF THE TREASURE MAP IS WRONG"
                  }
                  color={frame >= cMapWrong - 8 ? C.red : C.green}
                  fontSize={22}
                />

                {/* Left Card: Did Experiment Fail? -> NOT AT ALL! */}
                <rect x={135} y={215} width={720} height={595} rx={24} fill="#061026" fillOpacity={0.94} stroke={C.green} strokeWidth={3} />
                <text x={495} y={290} textAnchor="middle" fontFamily={MONO} fontSize={23} fontWeight={800} fill={C.gold}>
                  VERDICT ON YOUR DETECTOR
                </text>
                <text x={495} y={395} textAnchor="middle" fontFamily={INTER} fontSize={30} fontWeight={700} fill={C.white}>
                  &ldquo;Did your experiment fail?&rdquo;
                </text>
                {notA > 0.03 && (
                  <g opacity={notA}>
                    <rect x={245} y={455} width={500} height={115} rx={20} fill="#07281e" stroke={C.green} strokeWidth={4} style={{ filter: svgGlow(C.green, 12) }} />
                    <SvgCheck x={310} y={512} size={38} color={C.green} />
                    <text x={520} y={528} textAnchor="middle" fontFamily={MONO} fontSize={44} fontWeight={900} fill={C.green}>
                      NOT AT ALL!
                    </text>
                  </g>
                )}
                <text x={495} y={655} textAnchor="middle" fontFamily={INTER} fontSize={23} fill={C.dim}>
                  The instrument worked perfectly.
                </text>
                <text x={495} y={692} textAnchor="middle" fontFamily={INTER} fontSize={23} fill={C.dim}>
                  Nothing was buried at the X.
                </text>

                {/* Animated Crimson X Slash across Framed Map */}
                {slashP > 0.04 && (
                  <g opacity={slashP}>
                    <line
                      x1={1155}
                      y1={255}
                      x2={1155 + 575 * slashP}
                      y2={255 + 345 * slashP}
                      stroke={C.red}
                      strokeWidth={14}
                      strokeLinecap="round"
                      style={{ filter: svgGlow(C.red, 12) }}
                    />
                    <line
                      x1={1730}
                      y1={255}
                      x2={1730 - 575 * slashP}
                      y2={255 + 345 * slashP}
                      stroke={C.red}
                      strokeWidth={14}
                      strokeLinecap="round"
                      style={{ filter: svgGlow(C.red, 12) }}
                    />
                    <BadgeBox x={1445} y={785} text="TREASURE MAP IS WRONG!" color={C.red} fontSize={22} icon="cross" />
                  </g>
                )}
              </svg>
              <MinimalLabel
                x={960}
                y={935}
                text="SILENCE = EXPERIMENTAL PROOF THE MAP WAS WRONG"
                color={C.white}
                size={25}
                align="center"
                delay={b5Start + 6}
              />
            </div>
          );
        })()}
      </StageBeat>

      {/* ===================== BEAT 6 (57.7..68.9s): Dark Matter's Most Famous Map — The WIMP Miracle ===================== */}
      <StageBeat frame={frame} from={b6Start - 4} to={b7Start + 4} fade={8}>
        {(() => {
          const p = ramp(frame, b6Start, b7Start, 0, 1);
          const miracleA = ramp(frame, cWimpMiracle - 12, cWimpMiracle + 16, 0, 1);
          return (
            <div style={{ position: "absolute", inset: 0 }}>
              <KineticIllustration
                src="solardarkmatter/media/ch5-early-universe-fireball.jpg"
                progress={p}
                zoomFrom={1.06}
                zoomTo={1.15}
                tintOpacity={0.38}
              />
              <svg
                width={1920}
                height={1080}
                viewBox="0 0 1920 1080"
                style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
              >
                <FactModelPill kind="model" x={960} y={44} />
                <BadgeBox
                  x={960}
                  y={110}
                  text='FOR DECADES · PHYSICS&apos; MOST FAMOUS MAP: THE "WIMP MIRACLE"'
                  color={C.gold}
                  fontSize={22}
                />

                {/* Center Cosmic Blueprint Box */}
                <rect x={285} y={240} width={1350} height={555} rx={28} fill="#060f24" fillOpacity={0.86} stroke={C.gold} strokeWidth={3} />
                <text x={960} y={325} textAnchor="middle" fontFamily={MONO} fontSize={24} fontWeight={800} fill={C.cyan}>
                  THE DOMINANT DARK MATTER PARADIGM (1980s - 2010s)
                </text>
                <text
                  x={960}
                  y={470}
                  textAnchor="middle"
                  fontFamily={MONO}
                  fontSize={96}
                  fontWeight={900}
                  fill={C.gold}
                  opacity={0.45 + 0.55 * miracleA}
                  style={{ filter: svgGlow(C.gold, 16) }}
                >
                  WIMP MIRACLE
                </text>
                <text x={960} y={545} textAnchor="middle" fontFamily={INTER} fontSize={28} fontWeight={700} fill={C.white}>
                  Weakly Interacting Massive Particle (~100 GeV)
                </text>

                {/* Reticle pulsing around center */}
                <circle
                  cx={960}
                  cy={675}
                  r={38 + 8 * Math.sin(frame * 0.2)}
                  fill="#7b3fe4"
                  fillOpacity={0.42}
                  stroke={C.cyan}
                  strokeWidth={3}
                />
                <BadgeBox x={960} y={675} text="THE X ON THE COSMIC TREASURE MAP" color={C.gold} fontSize={20} />
              </svg>
              <MinimalLabel
                x={960}
                y={935}
                text="A MATHEMATICAL COINCIDENCE THAT GUIDED 40 YEARS OF SEARCHES"
                color={C.gold}
                size={24}
                align="center"
                delay={b6Start + 8}
              />
            </div>
          );
        })()}
      </StageBeat>

      {/* ===================== BEAT 7 (68.9..91.3s): Thermal Freeze-Out Calculation -> ~27% Exact Density ===================== */}
      <StageBeat frame={frame} from={b7Start - 4} to={b8Start + 4} fade={8}>
        {(() => {
          const p = ramp(frame, b7Start, b8Start, 0, 1);
          const massA = ramp(frame, cHundredGeV - 10, cHundredGeV + 14, 0, 1);
          const weakA = ramp(frame, cWeakForce - 10, cWeakForce + 14, 0, 1);
          const freezeP = ramp(frame, cWeakForce - 6, cExactDensity + 14, 0.08, 1);
          const pieA = ramp(frame, cExactDensity - 10, cExactDensity + 16, 0, 1);
          const tidyA = ramp(frame, cTooTidy - 10, b8Start, 0, 1);
          const endX = 760 + freezeP * 390;
          const endY = freezeP < 0.55 ? 360 + (freezeP / 0.55) * 280 : 640;
          return (
            <div style={{ position: "absolute", inset: 0 }}>
              <KineticIllustration
                src="solardarkmatter/media/ch5-early-universe-fireball.jpg"
                progress={p}
                zoomFrom={1.08}
                zoomTo={1.16}
                tintOpacity={0.56}
              />
              <svg
                width={1920}
                height={1080}
                viewBox="0 0 1920 1080"
                style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
              >
                <FactModelPill kind="model" x={960} y={44} />
                <BadgeBox
                  x={960}
                  y={110}
                  text={
                    frame < cExactDensity - 8
                      ? "100 GeV + WEAK FORCE -> CALCULATING SURVIVING DARK MATTER"
                      : "MATH SPITS OUT THE EXACT DARK MATTER DENSITY OBSERVED TODAY"
                  }
                  color={frame >= cTooTidy - 8 ? C.gold : C.green}
                  fontSize={22}
                />

                {/* Column 1: Two Theoretical Inputs */}
                <rect x={100} y={205} width={520} height={635} rx={22} fill="#061026" fillOpacity={0.94} stroke={C.gold} strokeWidth={2.5} />
                <text x={360} y={260} textAnchor="middle" fontFamily={MONO} fontSize={22} fontWeight={800} fill={C.gold}>
                  EARLY UNIVERSE INPUTS
                </text>
                <g opacity={0.35 + 0.65 * massA}>
                  <rect x={145} y={310} width={430} height={165} rx={16} fill="#0e1e42" stroke={C.white} strokeWidth={2} />
                  <text x={360} y={375} textAnchor="middle" fontFamily={MONO} fontSize={44} fontWeight={900} fill={C.white}>
                    m ~ 100 GeV
                  </text>
                  <text x={360} y={422} textAnchor="middle" fontFamily={INTER} fontSize={20} fill={C.cyan}>
                    ~107x proton mass
                  </text>
                </g>
                <g opacity={0.35 + 0.65 * weakA}>
                  <rect x={145} y={515} width={430} height={165} rx={16} fill="#0e1e42" stroke={C.cyan} strokeWidth={2} />
                  <text x={360} y={585} textAnchor="middle" fontFamily={MONO} fontSize={29} fontWeight={900} fill={C.cyan}>
                    WEAK NUCLEAR FORCE
                  </text>
                  <text x={360} y={632} textAnchor="middle" fontFamily={INTER} fontSize={20} fill={C.dim}>
                    Controls annihilation rate
                  </text>
                </g>
                <BadgeBox x={360} y={760} text="2 SIMPLE ASSUMPTIONS" color={C.gold} fontSize={18} />

                {/* Column 2: Thermal Freeze-Out Graph */}
                <rect x={665} y={205} width={580} height={635} rx={22} fill="#050d21" fillOpacity={0.94} stroke={C.cyan} strokeWidth={2.5} />
                <text x={955} y={260} textAnchor="middle" fontFamily={MONO} fontSize={22} fontWeight={800} fill={C.cyan}>
                  THERMAL FREEZE-OUT CURVE
                </text>
                <line x1={740} y1={705} x2={1185} y2={705} stroke={C.dim} strokeWidth={2.5} />
                <line x1={740} y1={325} x2={740} y2={705} stroke={C.dim} strokeWidth={2.5} />
                <path
                  d={`M 760,360 L ${endX.toFixed(0)},${endY.toFixed(0)}`}
                  fill="none"
                  stroke={C.gold}
                  strokeWidth={6}
                  strokeLinecap="round"
                  style={{ filter: svgGlow(C.gold, 8) }}
                />
                {freezeP > 0.55 && (
                  <line x1={975} y1={640} x2={1165} y2={640} stroke={C.green} strokeWidth={5} style={{ filter: svgGlow(C.green, 8) }} />
                )}
                <circle cx={endX} cy={endY} r={11} fill="#ffffff" stroke={C.cyan} strokeWidth={4} />
                <text x={960} y={755} textAnchor="middle" fontFamily={MONO} fontSize={18} fontWeight={800} fill={C.dim}>
                  COSMIC COOLING TIME -&gt;
                </text>
                <BadgeBox x={955} y={805} text="RELIC DENSITY LOCKS IN" color={C.green} fontSize={18} alpha={clamp01(freezeP * 1.4)} />

                {/* Column 3: Observed Cosmos ~27% Dark Matter Match */}
                <rect x={1290} y={205} width={530} height={635} rx={22} fill="#061026" fillOpacity={0.94} stroke={C.green} strokeWidth={2.5} />
                <text x={1555} y={260} textAnchor="middle" fontFamily={MONO} fontSize={22} fontWeight={800} fill={C.green}>
                  OBSERVED TODAY
                </text>
                <g opacity={pieA}>
                  <circle cx={1555} cy={455} r={115} fill="#0b1a36" stroke="#2c4e85" strokeWidth={3} />
                  {/* ~27% arc (97 degrees) */}
                  <circle
                    cx={1555}
                    cy={455}
                    r={94}
                    fill="none"
                    stroke={C.green}
                    strokeWidth={32}
                    strokeDasharray={`${(159 * pieA).toFixed(1)} 600`}
                    transform="rotate(-90 1555 455)"
                    style={{ filter: svgGlow(C.green, 8) }}
                  />
                  <text x={1555} y={472} textAnchor="middle" fontFamily={MONO} fontSize={44} fontWeight={900} fill={C.white}>
                    ~27%
                  </text>
                  <text x={1555} y={625} textAnchor="middle" fontFamily={MONO} fontSize={20} fontWeight={800} fill={C.green}>
                    EXACT COSMIC DARK MATTER
                  </text>
                </g>
                {tidyA > 0.05 && (
                  <BadgeBox
                    x={1555}
                    y={760}
                    text="ALMOST TOO TIDY?"
                    color={C.gold}
                    fontSize={20}
                    icon="check"
                    alpha={tidyA}
                  />
                )}
              </svg>
              <MinimalLabel
                x={960}
                y={935}
                text="THE WIMP MIRACLE PREDICTED ~27% DARK MATTER OUT OF THIN AIR"
                color={C.white}
                size={24}
                align="center"
                delay={cExactDensity - 8}
              />
            </div>
          );
        })()}
      </StageBeat>

      {/* ===================== BEAT 8 (91.3..105.5s): IceCube Beats Xenon -> Quantum Spin = Tiny Bar Magnet ===================== */}
      <StageBeat frame={frame} from={b8Start - 4} to={b9Start + 4} fade={8}>
        {(() => {
          const p = ramp(frame, b8Start, b9Start, 0, 1);
          const stageB = ramp(frame, cBarMagnet - 14, cBarMagnet + 8, 0, 1);
          const puzzleA = ramp(frame, cPuzzle - 12, cPuzzle + 14, 0, 1);
          return (
            <div style={{ position: "absolute", inset: 0 }}>
              {/* Stage 8B Background: Macro Obsidian Bar Magnets */}
              {stageB > 0.02 && (
                <div style={{ position: "absolute", inset: 0, opacity: stageB }}>
                  <KineticIllustration
                    src="solardarkmatter/media/ch5-bar-magnets-studio.jpg"
                    progress={p}
                    zoomFrom={1.06}
                    zoomTo={1.15}
                    tintOpacity={0.34}
                  />
                </div>
              )}

              {/* Stage 8A Photos: Underground Xenon Tank vs IceCube Deep Grid */}
              {stageB < 0.98 && (
                <div style={{ position: "absolute", inset: 0, opacity: 1 - stageB }}>
                  <div style={{ position: "absolute", left: 135, top: 205 }}>
                    <ArchivalPhotoFrame
                      src="solardarkmatter/media/analogy-xenon-cavern.jpg"
                      caption="UNDERGROUND XENON TANKS"
                      sub="WORLD-LEADING SPIN-INDEPENDENT DETECTORS"
                      width={760}
                      height={460}
                      borderColor={C.dim}
                      zoom={1.04 + 0.05 * p}
                    />
                  </div>
                  <div style={{ position: "absolute", right: 135, top: 205 }}>
                    <ArchivalPhotoFrame
                      src="solardarkmatter/media/ch3-icecube-deep-grid.jpg"
                      caption="ICECUBE SOLAR SEARCH"
                      sub="UNIQUELY LETHAL ON QUANTUM SPIN"
                      width={760}
                      height={460}
                      borderColor={C.cyan}
                      zoom={1.04 + 0.05 * p}
                    />
                  </div>
                </div>
              )}

              <svg
                width={1920}
                height={1080}
                viewBox="0 0 1920 1080"
                style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
              >
                {stageB > 0.5 ? <AnalogyPill x={960} y={44} /> : <FactModelPill kind="experiment" x={960} y={44} />}
                <BadgeBox
                  x={960}
                  y={110}
                  text={
                    frame < cBarMagnet - 10
                      ? "HOW ICECUBE BEAT GIANT XENON TANKS AT ONE CRUCIAL PUZZLE"
                      : "THINK OF QUANTUM SPIN AS A TINY BAR MAGNET IN EVERY PROTON"
                  }
                  color={frame >= cBarMagnet - 10 ? C.gold : C.cyan}
                  fontSize={22}
                />

                {/* Stage 8A Lower Keystone Comparison Badges */}
                {stageB < 0.98 && puzzleA > 0.03 && (
                  <g opacity={(1 - stageB) * puzzleA}>
                    <BadgeBox x={515} y={815} text="XENON: HEAVY NUCLEI" color={C.dim} fontSize={19} />
                    <BadgeBox x={1405} y={815} text="ICECUBE: BEATS XENON ON SPIN!" color={C.cyan} fontSize={19} icon="check" />
                  </g>
                )}

                {/* Stage 8B Overlay: Glowing Proton containing North-South Bar Magnet + Dipole Field Arcs */}
                {stageB > 0.04 && (
                  <g opacity={stageB} transform="translate(960, 485)">
                    {[-1, 1].map((side) => (
                      <g key={side}>
                        <path
                          d={`M 0,-75 C ${side * 165},-160 ${side * 165},160 0,75`}
                          fill="none"
                          stroke={C.cyan}
                          strokeWidth={3}
                          strokeDasharray="10 8"
                          opacity={0.75}
                        />
                        <path
                          d={`M 0,-55 C ${side * 105},-105 ${side * 105},105 0,55`}
                          fill="none"
                          stroke={C.cyan}
                          strokeWidth={2.4}
                          opacity={0.55}
                        />
                      </g>
                    ))}
                    <circle cx={0} cy={0} r={108} fill="#081229" fillOpacity={0.9} stroke={C.gold} strokeWidth={4} style={{ filter: svgGlow(C.gold, 12) }} />
                    {/* Mini vertical bar magnet N-S inside proton */}
                    <rect x={-26} y={-68} width={52} height={68} rx={6} fill={C.red} />
                    <rect x={-26} y={0} width={52} height={68} rx={6} fill="#3678d9" />
                    <text x={0} y={-24} textAnchor="middle" fontFamily={MONO} fontSize={26} fontWeight={900} fill={C.white}>
                      N
                    </text>
                    <text x={0} y={44} textAnchor="middle" fontFamily={MONO} fontSize={26} fontWeight={900} fill={C.white}>
                      S
                    </text>
                    <BadgeBox x={0} y={190} text="PROTON SPIN = BUILT-IN BAR MAGNET" color={C.cyan} fontSize={21} />
                  </g>
                )}
              </svg>
              <MinimalLabel
                x={960}
                y={935}
                text={
                  frame < cBarMagnet - 10
                    ? "SOLAR PROTONS UNLOCK A BLIND SPOT IN XENON DETECTORS"
                    : "EVERY PROTON CARRIES QUANTUM SPIN LIKE A TINY BAR MAGNET"
                }
                color={C.white}
                size={25}
                align="center"
                delay={b8Start + 6}
              />
            </div>
          );
        })()}
      </StageBeat>

      {/* ===================== BEAT 9 (105.5..133.4s): Xenon's Paired Magnets Cancel Spin Out (Blind to Spin) ===================== */}
      <StageBeat frame={frame} from={b9Start - 4} to={b10Start + 4} fade={8}>
        {(() => {
          const p = ramp(frame, b9Start, b10Start, 0, 1);
          const snapP = ramp(frame, cOppositeSpins - 10, cCancelOut + 14, 0, 1);
          const pairGap = (1 - snapP) * 28;
          const massA = ramp(frame, cSpinIndep - 10, cSpinIndep + 14, 0, 1);
          const blindA = ramp(frame, cBlindSpin - 10, cBlindSpin + 14, 0, 1);
          return (
            <div style={{ position: "absolute", inset: 0 }}>
              <KineticIllustration
                src="solardarkmatter/media/ch5-bar-magnets-studio.jpg"
                progress={p}
                zoomFrom={1.08}
                zoomTo={1.16}
                tintOpacity={0.62}
              />
              <svg
                width={1920}
                height={1080}
                viewBox="0 0 1920 1080"
                style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
              >
                <FactModelPill kind="fact" x={960} y={44} />
                <BadgeBox
                  x={960}
                  y={110}
                  text={
                    frame < cCancelOut - 8
                      ? "HEAVY XENON NUCLEUS (130+ NUCLEONS): OPPOSITE SPINS SNAP SHUT"
                      : "EXCELLENT FOR TOTAL MASS · LARGELY BLIND TO QUANTUM SPIN"
                  }
                  color={frame >= cBlindSpin - 8 ? C.red : C.gold}
                  fontSize={22}
                />

                {/* Left Box: Paired Opposite Bar Magnets Canceling Out */}
                <rect x={115} y={195} width={780} height={660} rx={24} fill="#061026" fillOpacity={0.94} stroke={C.dim} strokeWidth={2.5} />
                <text x={505} y={252} textAnchor="middle" fontFamily={MONO} fontSize={23} fontWeight={800} fill={C.white}>
                  HEAVY XENON-131 ATOM NUCLEUS
                </text>
                <text x={505} y={288} textAnchor="middle" fontFamily={INTER} fontSize={20} fill={C.dim}>
                  130+ protons &amp; neutrons pair up North-to-South
                </text>

                {[0, 1, 2].map((row) => {
                  const baseY = 345 + row * 112;
                  return (
                    <g key={row}>
                      {/* Upper magnet: N (left) -> S (right) */}
                      <rect x={345} y={baseY - pairGap} width={160} height={36} rx={6} fill={C.red} />
                      <rect x={505} y={baseY - pairGap} width={160} height={36} rx={6} fill="#3678d9" />
                      <text x={375} y={baseY - pairGap + 25} fontFamily={MONO} fontSize={19} fontWeight={800} fill={C.white}>
                        N
                      </text>
                      <text x={635} y={baseY - pairGap + 25} textAnchor="end" fontFamily={MONO} fontSize={19} fontWeight={800} fill={C.white}>
                        S
                      </text>

                      {/* Lower inverted partner: S (left) -> N (right) snapping together */}
                      <rect x={345} y={baseY + 40 + pairGap} width={160} height={36} rx={6} fill="#3678d9" />
                      <rect x={505} y={baseY + 40 + pairGap} width={160} height={36} rx={6} fill={C.red} />
                      <text x={375} y={baseY + 40 + pairGap + 25} fontFamily={MONO} fontSize={19} fontWeight={800} fill={C.white}>
                        S
                      </text>
                      <text x={635} y={baseY + 40 + pairGap + 25} textAnchor="end" fontFamily={MONO} fontSize={19} fontWeight={800} fill={C.white}>
                        N
                      </text>
                    </g>
                  );
                })}
                <BadgeBox
                  x={505}
                  y={778}
                  text="NET SPIN ~ 0 · MAGNETIC PULL CANCELED"
                  color={snapP > 0.65 ? C.red : C.gold}
                  fontSize={19}
                  icon={snapP > 0.65 ? "cross" : undefined}
                />

                {/* Right Box: Spin-Independent vs Spin-Dependent Sensitivity */}
                <rect x={955} y={195} width={850} height={660} rx={24} fill="#050d21" fillOpacity={0.94} stroke="#366ba8" strokeWidth={2.5} />
                <text x={1380} y={252} textAnchor="middle" fontFamily={MONO} fontSize={23} fontWeight={800} fill={C.white}>
                  WHAT UNDERGROUND XENON SEES
                </text>

                {/* Top Meter: Spin-Independent (MASS) */}
                <g opacity={0.35 + 0.65 * massA}>
                  <rect x={1015} y={310} width={730} height={225} rx={18} fill="#08241d" stroke={C.green} strokeWidth={2.5} />
                  <text x={1055} y={362} fontFamily={MONO} fontSize={21} fontWeight={800} fill={C.green}>
                    SPIN-INDEPENDENT (TOTAL MASS)
                  </text>
                  <SvgCheck x={1705} y={356} size={24} color={C.green} />
                  <rect x={1055} y={395} width={650} height={34} rx={10} fill="#10362b" />
                  <rect x={1055} y={395} width={620 * massA} height={34} rx={10} fill={C.green} />
                  <text x={1055} y={482} fontFamily={INTER} fontSize={22} fill={C.white}>
                    131 nucleons pull together {"->"} extreme mass sensitivity
                  </text>
                </g>

                {/* Bottom Meter: Spin-Dependent */}
                <g opacity={0.35 + 0.65 * blindA}>
                  <rect x={1015} y={580} width={730} height={225} rx={18} fill="#210b15" stroke={C.red} strokeWidth={2.5} />
                  <text x={1055} y={632} fontFamily={MONO} fontSize={21} fontWeight={800} fill={C.red}>
                    SPIN-DEPENDENT SCATTERING
                  </text>
                  <SvgCross x={1705} y={626} size={24} color={C.red} />
                  <rect x={1055} y={665} width={650} height={34} rx={10} fill="#36121d" />
                  <rect x={1055} y={665} width={45} height={34} rx={10} fill={C.red} />
                  <text x={1055} y={752} fontFamily={INTER} fontSize={22} fill={C.white}>
                    Paired spins cancel each other {"->"} largely blind to spin
                  </text>
                </g>
              </svg>
              <MinimalLabel
                x={960}
                y={935}
                text="PAIRED XENON MAGNETS CANCEL OUT -> BLIND TO SPIN"
                color={C.red}
                size={25}
                align="center"
                delay={cCancelOut - 8}
              />
            </div>
          );
        })()}
      </StageBeat>

      {/* ===================== BEAT 10 (133.4..149.8s): The Sun = 73% Bare Solo Hydrogen Protons! ===================== */}
      <StageBeat frame={frame} from={b10Start - 4} to={b11Start + 4} fade={8}>
        {(() => {
          const p = ramp(frame, b10Start, b11Start, 0, 1);
          const unpA = ramp(frame, cUnpaired - 12, cUnpaired + 14, 0, 1);
          const trapA = ramp(frame, cSpinDepTrap - 12, b11Start, 0, 1);
          const protonCoords = [
            [1110, 405],
            [1325, 365],
            [1545, 410],
            [1215, 575],
            [1435, 540],
            [1650, 580],
          ];
          return (
            <div style={{ position: "absolute", inset: 0 }}>
              <KineticIllustration
                src="solardarkmatter/media/ch5-hydrogen-sun-plasma.jpg"
                progress={p}
                zoomFrom={1.06}
                zoomTo={1.16}
                tintOpacity={0.34}
              />
              <svg
                width={1920}
                height={1080}
                viewBox="0 0 1920 1080"
                style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
              >
                <FactModelPill kind="fact" x={960} y={44} />
                <BadgeBox
                  x={960}
                  y={110}
                  text={
                    frame < cSpinDepTrap - 8
                      ? "THE SUN: ~73% PURE HYDROGEN · SOLO UNPAIRED PROTONS!"
                      : "MOST POWERFUL SPIN-DEPENDENT WIMP TRAP IN THE SOLAR SYSTEM"
                  }
                  color={C.gold}
                  fontSize={22}
                  icon={frame >= cSpinDepTrap - 8 ? "check" : undefined}
                />

                {/* Left Solar Hydrogen Composition Dial */}
                <rect x={115} y={205} width={660} height={640} rx={24} fill="#060e20" fillOpacity={0.9} stroke={C.gold} strokeWidth={3} />
                <CroppedSunDisc cx={445} cy={430} r={145} clipId="ch5_b10_sun" strokeColor={C.gold} />
                {/* 73% composition ring */}
                <circle
                  cx={445}
                  cy={430}
                  r={168}
                  fill="none"
                  stroke={C.green}
                  strokeWidth={14}
                  strokeDasharray="770 1100"
                  transform="rotate(-90 445 430)"
                  style={{ filter: svgGlow(C.green, 8) }}
                />
                <text x={445} y={662} textAnchor="middle" fontFamily={MONO} fontSize={44} fontWeight={900} fill={C.gold}>
                  ~73% HYDROGEN
                </text>
                <text x={445} y={712} textAnchor="middle" fontFamily={INTER} fontSize={22} fill={C.white}>
                  Each nucleus is 1 bare proton
                </text>
                <BadgeBox x={445} y={782} text="NO PARTNER TO CANCEL SPIN" color={C.green} fontSize={19} icon="check" />

                {/* Right Solo Unpaired Proton Arena */}
                <rect x={835} y={205} width={970} height={640} rx={24} fill="#071226" fillOpacity={0.9} stroke={C.green} strokeWidth={3} />
                <text x={1320} y={258} textAnchor="middle" fontFamily={MONO} fontSize={23} fontWeight={800} fill={C.green}>
                  SOLAR CORE · UNPAIRED SPINNING PROTONS (p+)
                </text>

                {protonCoords.map(([px, py], i) => {
                  const dy = Math.sin(frame * 0.08 + i * 1.1) * 8;
                  return (
                    <g key={i} transform={`translate(${px}, ${py + dy})`} opacity={0.4 + 0.6 * unpA}>
                      <circle r={42} fill="#5e320b" fillOpacity={0.92} stroke={C.gold} strokeWidth={3.5} style={{ filter: svgGlow(C.gold, 8) }} />
                      <text y={9} textAnchor="middle" fontFamily={MONO} fontSize={24} fontWeight={900} fill={C.white}>
                        p+
                      </text>
                      {/* Uncanceled magnetic spin arrow */}
                      <SvgArrow x1={56} y1={28} x2={56} y2={-32} color={C.green} width={5} head={12} />
                    </g>
                  );
                })}

                {/* Incoming dark matter WIMP coupling strongly onto solar proton spin */}
                {trapA > 0.05 && (
                  <g opacity={trapA}>
                    <circle
                      cx={1325 + (1 - trapA) * 280}
                      cy={455 + Math.sin(frame * 0.15) * 8}
                      r={20}
                      fill="#9d5cff"
                      stroke={C.cyan}
                      strokeWidth={4}
                      style={{ filter: svgGlow("#9d5cff", 14) }}
                    />
                    <BadgeBox
                      x={1320}
                      y={768}
                      text="STRONGEST SPIN-DEPENDENT WIMP TRAP IN SOLAR SYSTEM"
                      color={C.green}
                      fontSize={19}
                      icon="check"
                    />
                  </g>
                )}
              </svg>
              <MinimalLabel
                x={960}
                y={935}
                text="BARE SOLAR HYDROGEN PROTONS MAKE THE SUN A MAGNETIC TRAP"
                color={C.gold}
                size={25}
                align="center"
                delay={b10Start + 8}
              />
            </div>
          );
        })()}
      </StageBeat>

      {/* ===================== BEAT 11 (149.8..161.2s): 2007 IC-22 Prototype — Just 22 Strings Across 1 Winter ===================== */}
      <StageBeat frame={frame} from={b11Start - 4} to={b12Start + 4} fade={8}>
        {(() => {
          const p = ramp(frame, b11Start, b12Start, 0, 1);
          const icP = ramp(frame, cTwentyTwo - 10, cTwentyTwo + 16, 0, 1);
          const winP = ramp(frame, cSingleWinter - 10, b12Start, 0, 1);
          return (
            <div style={{ position: "absolute", inset: 0 }}>
              <KineticIllustration
                src="solardarkmatter/media/ch3-icecube-deep-grid.jpg"
                progress={p}
                zoomFrom={1.06}
                zoomTo={1.14}
                tintOpacity={0.6}
              />
              <svg
                width={1920}
                height={1080}
                viewBox="0 0 1920 1080"
                style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
              >
                <FactModelPill kind="experiment" x={960} y={44} />
                <BadgeBox
                  x={960}
                  y={110}
                  text="EVEN IN 2007 · WITH JUST 22 PROTOTYPE STRINGS ACROSS ONE WINTER"
                  color={C.gold}
                  fontSize={22}
                />

                {/* Left Isometric Detector highlighting 22 strings */}
                <IceCubeDetectorBox cx={545} cy={520} size={460} deployProgress={1} ic22Lit={1} />
                <BadgeBox x={545} y={830} text="IC-22 PROTOTYPE (25% BUILT)" color={C.gold} fontSize={20} />

                {/* Right Card: 2007 Specs */}
                <rect x={1020} y={215} width={780} height={635} rx={24} fill="#061026" fillOpacity={0.94} stroke={C.gold} strokeWidth={2.5} />
                <text x={1410} y={275} textAnchor="middle" fontFamily={MONO} fontSize={24} fontWeight={800} fill={C.gold}>
                  PRE-COMPLETION EARLY STRIKE (2007)
                </text>

                {/* Strings Progress Bar */}
                <g opacity={0.35 + 0.65 * icP}>
                  <text x={1090} y={365} fontFamily={MONO} fontSize={21} fontWeight={800} fill={C.white}>
                    ACTIVE STRINGS: 22 OF 86 PLANNED
                  </text>
                  <rect x={1090} y={392} width={640} height={36} rx={10} fill="#102140" stroke="#365e99" strokeWidth={2} />
                  <rect x={1090} y={392} width={Math.max(20, 165 * icP)} height={36} rx={10} fill={C.gold} />
                </g>

                {/* Single Winter Run Box */}
                <g opacity={0.35 + 0.65 * winP}>
                  <rect x={1090} y={485} width={640} height={195} rx={18} fill="#0a1936" stroke={C.cyan} strokeWidth={2.5} />
                  <text x={1410} y={550} textAnchor="middle" fontFamily={MONO} fontSize={44} fontWeight={900} fill={C.cyan}>
                    104.3 DAYS
                  </text>
                  <text x={1410} y={596} textAnchor="middle" fontFamily={MONO} fontSize={20} fontWeight={800} fill={C.white}>
                    1 SINGLE ANTARCTIC WINTER RUN
                  </text>
                  <text x={1410} y={640} textAnchor="middle" fontFamily={INTER} fontSize={19} fill={C.dim}>
                    Enough sensitivity to hunt WIMPs years ahead of schedule
                  </text>
                </g>

                <BadgeBox x={1410} y={765} text="3 YEARS BEFORE FULL COMPLETION" color={C.cyan} fontSize={19} icon="check" />
              </svg>
              <MinimalLabel
                x={960}
                y={935}
                text="22 STRINGS · ONE ANTARCTIC WINTER · FIRST LANDMARK RESULT"
                color={C.white}
                size={25}
                align="center"
                delay={b11Start + 6}
              />
            </div>
          );
        })()}
      </StageBeat>

      {/* ===================== BEAT 12 (161.2..169.5s): 2009 Physical Review Letters Landmark Paper ===================== */}
      <StageBeat frame={frame} from={b12Start - 4} to={b13Start + 4} fade={8}>
        {(() => {
          const hlP = ramp(frame, b12Start + 8, b12Start + 44, 0, 1);
          const sliceP = ramp(frame, cSlicing - 10, cSlicing + 12, 0, 1);
          return (
            <div style={{ position: "absolute", inset: 0 }}>
              {/* Real Archival PRL 2009 Journal Sheet cleanly positioned on right */}
              <div style={{ position: "absolute", right: 105, top: 230 }}>
                <VintagePRLCard highlightProgress={hlP} />
              </div>

              <svg
                width={1920}
                height={1080}
                viewBox="0 0 1920 1080"
                style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
              >
                <FactModelPill kind="experiment" x={960} y={44} />
                <BadgeBox
                  x={960}
                  y={110}
                  text="2009 PHYSICAL REVIEW LETTERS · SLICING CLASSIC WIMP PREDICTIONS"
                  color={C.gold}
                  fontSize={22}
                />

                {/* Left Compact IC-22 Detector + Slicing Model Box */}
                <IceCubeDetectorBox cx={395} cy={435} size={325} deployProgress={1} ic22Lit={1} />
                <text x={395} y={635} textAnchor="middle" fontFamily={MONO} fontSize={20} fontWeight={800} fill={C.gold}>
                  IC-22 (MAY 2009 PUBLICATION)
                </text>

                <SvgArrow x1={620} y1={435} x2={885} y2={435} color={C.gold} width={5} head={14} />

                {/* Bottom-Right Slicing WIMP Prediction Callout below PRL card */}
                {sliceP > 0.04 && (
                  <g opacity={sliceP}>
                    <rect x={915} y={675} width={895} height={150} rx={18} fill="#140b18" stroke={C.red} strokeWidth={2.5} />
                    <text x={1362} y={732} textAnchor="middle" fontFamily={MONO} fontSize={25} fontWeight={900} fill={C.red}>
                      SLICING THROUGH CLASSIC WIMP PREDICTIONS
                    </text>
                    <text x={1362} y={782} textAnchor="middle" fontFamily={INTER} fontSize={19} fill={C.white}>
                      World&apos;s strictest spin-dependent limits — before completion!
                    </text>
                  </g>
                )}
              </svg>
              <MinimalLabel
                x={960}
                y={935}
                text="PRL 2009 · EVEN THE PROTOTYPE BEGAN CARVING OUT WIMP SPACE"
                color={C.cyan}
                size={25}
                align="center"
                delay={b12Start + 6}
              />
            </div>
          );
        })()}
      </StageBeat>

      {/* ===================== BEAT 13 (169.5..181.6s): 5,160 Sensors + DeepCore -> Crushed Orders of Magnitude ===================== */}
      <StageBeat frame={frame} from={b13Start - 4} to={b14Start + 4} fade={8}>
        {(() => {
          const dcOn = ramp(frame, cDeepCoreOnline - 10, cDeepCoreOnline + 16, 0, 1);
          const dropP = ramp(frame, cCrushed - 8, cOrdersMag + 12, 0, 1);
          const depthY = 475 + dropP * 245; // drops from 10^-39 (~y=475) down past 10^-41 (~y=720)
          return (
            <div style={{ position: "absolute", inset: 0 }}>
              <svg
                width={1920}
                height={1080}
                viewBox="0 0 1920 1080"
                style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
              >
                <defs>
                  <linearGradient id="ch5_b13_excl" gradientUnits="userSpaceOnUse" x1={0} y1={245} x2={0} y2={745}>
                    <stop offset="0%" stopColor={C.red} stopOpacity={0.34} />
                    <stop offset="100%" stopColor={C.cyan} stopOpacity={0.14} />
                  </linearGradient>
                </defs>

                <FactModelPill kind="experiment" x={960} y={44} />
                <BadgeBox
                  x={960}
                  y={110}
                  text={
                    frame < cCrushed - 8
                      ? "FULL 5,160 SENSORS + DEEPCORE ONLINE"
                      : "ALLOWED SPIN-DEPENDENT STRENGTH CRUSHED BY ORDERS OF MAGNITUDE"
                  }
                  color={C.cyan}
                  fontSize={22}
                />

                {/* Left Compact Full Array + DeepCore Highlight */}
                <rect x={95} y={195} width={400} height={660} rx={22} fill="#061026" fillOpacity={0.94} stroke={C.cyan} strokeWidth={2.5} />
                <IceCubeDetectorBox cx={285} cy={455} size={290} deployProgress={1} deepCoreLit={dcOn} />
                <BadgeBox x={295} y={765} text="5,160 DOMs + DEEPCORE" color={C.green} fontSize={18} icon="check" alpha={Math.max(0.35, dcOn)} />

                {/* Right Main Logarithmic Exclusion Curve Drop Chart */}
                <rect x={535} y={195} width={1285} height={660} rx={22} fill="#050d21" fillOpacity={0.95} stroke="#366ba8" strokeWidth={2.5} />
                <text x={1177} y={248} textAnchor="middle" fontFamily={MONO} fontSize={22} fontWeight={800} fill={C.white}>
                  EXCLUSION FLOOR DROPS BY ORDERS OF MAGNITUDE
                </text>

                <line x1={670} y1={775} x2={1740} y2={775} stroke={C.dim} strokeWidth={2.5} />
                <line x1={670} y1={275} x2={670} y2={775} stroke={C.dim} strokeWidth={2.5} />

                {[
                  { y: 335, exp: "-38", col: C.gold },
                  { y: 475, exp: "-39", col: C.gold },
                  { y: 615, exp: "-40", col: C.cyan },
                  { y: 745, exp: "-41", col: C.green },
                ].map((tk) => (
                  <g key={tk.exp}>
                    <line x1={670} y1={tk.y} x2={1740} y2={tk.y} stroke="#1a3159" strokeWidth={1.6} strokeDasharray="6 6" />
                    <text x={650} y={tk.y + 6} textAnchor="end" fontFamily={MONO} fontSize={18} fontWeight={800} fill={tk.col}>
                      10<tspan baselineShift="super" fontSize="68%">{tk.exp}</tspan>
                    </text>
                  </g>
                ))}
                <text x={1205} y={822} textAnchor="middle" fontFamily={MONO} fontSize={19} fontWeight={800} fill={C.dim}>
                  WIMP MASS (10 GeV -&gt; 100 GeV -&gt; 1,000 GeV) · cm<tspan baselineShift="super" fontSize="68%">2</tspan>
                </text>

                {/* Shaded Ruled-Out Exclusion Region */}
                <path
                  d={`M 690,295 L 1720,295 L 1720,${(depthY - 35).toFixed(0)} Q 1120,${(depthY + 15).toFixed(0)} 690,395 Z`}
                  fill="url(#ch5_b13_excl)"
                />

                {/* Old 2009 IC-22 baseline curve */}
                <path d="M 690,340 Q 1080,470 1720,445" fill="none" stroke={C.gold} strokeWidth={3} strokeDasharray="10 8" opacity={0.85} />
                <text x={1515} y={428} fontFamily={MONO} fontSize={17} fontWeight={800} fill={C.gold}>
                  2009 IC-22 LIMIT
                </text>

                {/* Dropping Full IceCube + DeepCore Exclusion Floor */}
                <path
                  d={`M 690,395 Q 1120,${(depthY + 15).toFixed(0)} 1720,${(depthY - 35).toFixed(0)}`}
                  fill="none"
                  stroke={C.cyan}
                  strokeWidth={6}
                  style={{ filter: svgGlow(C.cyan, 12) }}
                />
                <SvgArrow x1={1205} y1={455} x2={1205} y2={Math.max(480, depthY - 10)} color={C.red} width={6} head={16} />
                <BadgeBox
                  x={1205}
                  y={365}
                  text="EXCLUDED BY SILENCE (100x+ STRICTER)"
                  color={C.red}
                  fontSize={20}
                  icon="cross"
                  alpha={Math.max(0.25, dropP)}
                />
              </svg>
              <MinimalLabel
                x={960}
                y={935}
                text="COSMIC SILENCE CRUSHES ALLOWED INTERACTION STRENGTH"
                color={C.cyan}
                size={25}
                align="center"
                delay={b13Start + 6}
              />
            </div>
          );
        })()}
      </StageBeat>

      {/* ===================== BEAT 14 (181.6..195.0s, to={cue.len + 40}): Textbook 100 GeV WIMP Miracle SYSTEMATICALLY RULED OUT ===================== */}
      <StageBeat frame={frame} from={b14Start - 4} to={cue.len + 40} fade={8}>
        {(() => {
          const yearsPulse = 0.75 + 0.25 * Math.sin(frame * 0.22);
          const slashP = ramp(frame, cRuledOut - 12, cRuledOut + 10, 0, 1);
          const verdictA = ramp(frame, cRuledOut - 6, cRuledOut + 16, 0, 1);
          const pulseCyan = 1 + 0.08 * Math.sin(frame * 0.16);
          return (
            <div style={{ position: "absolute", inset: 0 }}>
              <svg
                width={1920}
                height={1080}
                viewBox="0 0 1920 1080"
                style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
              >
                <FactModelPill kind="experiment" x={960} y={44} />
                <BadgeBox
                  x={960}
                  y={110}
                  text={
                    frame < cRuledOut - 6
                      ? "CLASSIC TEXTBOOK 100 GeV WIMP MIRACLE"
                      : "VANILLA 100 GeV WIMP MIRACLE · SYSTEMATICALLY RULED OUT"
                  }
                  color={frame >= cRuledOut - 6 ? C.red : C.gold}
                  fontSize={22}
                  icon={frame >= cRuledOut - 6 ? "cross" : undefined}
                />

                {/* Full-Width High-Impact Exclusion Plot */}
                <rect x={155} y={190} width={1610} height={665} rx={24} fill="#061026" fillOpacity={0.95} stroke="#366ba8" strokeWidth={2.5} />
                <line x1={300} y1={765} x2={1660} y2={765} stroke={C.dim} strokeWidth={2.5} />
                <line x1={300} y1={245} x2={300} y2={765} stroke={C.dim} strokeWidth={2.5} />

                {[
                  { y: 315, exp: "-39", col: C.gold },
                  { y: 495, exp: "-40", col: C.cyan },
                  { y: 695, exp: "-41", col: C.green },
                ].map((tk) => (
                  <g key={tk.exp}>
                    <line x1={300} y1={tk.y} x2={1660} y2={tk.y} stroke="#1a3159" strokeWidth={1.6} strokeDasharray="6 6" />
                    <text x={280} y={tk.y + 6} textAnchor="end" fontFamily={MONO} fontSize={19} fontWeight={800} fill={tk.col}>
                      10<tspan baselineShift="super" fontSize="68%">{tk.exp}</tspan>
                    </text>
                  </g>
                ))}
                <text x={980} y={818} textAnchor="middle" fontFamily={MONO} fontSize={20} fontWeight={800} fill={C.white}>
                  DARK MATTER MASS (GeV) · 10 -&gt; 100 -&gt; 1,000 GeV · CROSS SECTION (cm<tspan baselineShift="super" fontSize="68%">2</tspan>)
                </text>

                {/* Highlighted Textbook 100 GeV WIMP Miracle Region above the IceCube Floor */}
                <rect
                  x={640}
                  y={285}
                  width={560}
                  height={275}
                  rx={24}
                  fill={slashP > 0.3 ? C.red : C.gold}
                  fillOpacity={0.18 * yearsPulse}
                  stroke={slashP > 0.3 ? C.red : C.gold}
                  strokeWidth={3.5}
                  strokeDasharray="12 8"
                />
                {/* Semi-transparent crimson X behind crisp labels so all text remains sharp */}
                {slashP > 0.04 && (
                  <g opacity={0.55 * slashP}>
                    <line
                      x1={660}
                      y1={300}
                      x2={660 + 520 * slashP}
                      y2={300 + 245 * slashP}
                      stroke={C.red}
                      strokeWidth={10}
                      strokeLinecap="round"
                    />
                    <line
                      x1={1180}
                      y1={300}
                      x2={1180 - 520 * slashP}
                      y2={300 + 245 * slashP}
                      stroke={C.red}
                      strokeWidth={10}
                      strokeLinecap="round"
                    />
                  </g>
                )}
                <text x={920} y={358} textAnchor="middle" fontFamily={MONO} fontSize={28} fontWeight={900} fill={C.gold}>
                  TEXTBOOK ~100 GeV
                </text>
                <text x={920} y={398} textAnchor="middle" fontFamily={MONO} fontSize={28} fontWeight={900} fill={C.white}>
                  WIMP MIRACLE ZONE
                </text>
                <text x={920} y={442} textAnchor="middle" fontFamily={INTER} fontSize={21} fill={C.dim}>
                  &ldquo;Expected to be discovered within years&rdquo;
                </text>
                {slashP > 0.04 && (
                  <BadgeBox x={920} y={515} text="SYSTEMATICALLY RULED OUT" color={C.red} fontSize={21} icon="cross" alpha={slashP} />
                )}

                {/* Solid Cyan IceCube + DeepCore Exclusion Floor Holding Steady Beneath */}
                <path
                  d="M 330,395 Q 720,715 960,720 T 1630,665"
                  fill="none"
                  stroke={C.cyan}
                  strokeWidth={6.5}
                  style={{ filter: svgGlow(C.cyan, 12) }}
                />
                <circle
                  cx={960}
                  cy={720}
                  r={10 * pulseCyan}
                  fill="#ffffff"
                  stroke={C.cyan}
                  strokeWidth={4}
                  style={{ filter: svgGlow(C.cyan, 14) }}
                />
                <text x={1445} y={635} textAnchor="middle" fontFamily={MONO} fontSize={20} fontWeight={800} fill={C.cyan}>
                  ICECUBE + DEEPCORE LIMIT (~10<tspan baselineShift="super" fontSize="68%">-41</tspan> cm<tspan baselineShift="super" fontSize="68%">2</tspan>)
                </text>
              </svg>

              {/* Right Summary Callout Card placed cleanly ABOVE svg */}
              <div style={{ position: "absolute", right: 185, top: 225 }}>
                <CalloutCard
                  title="THE LESSON"
                  subtitle="Cosmic silence didn't fail — it eliminated physics' favorite candidate and forced a brand-new search."
                  color={C.cyan}
                  width={435}
                  alpha={verdictA}
                  style={{ background: "rgba(6, 14, 34, 0.96)" }}
                />
              </div>

              <MinimalLabel
                x={960}
                y={935}
                text="COSMIC SILENCE ELIMINATED THE CLASSIC 100 GeV WIMP MIRACLE"
                color={C.white}
                size={25}
                align="center"
                delay={b14Start + 8}
              />
            </div>
          );
        })()}
      </StageBeat>
    </AbsoluteFill>
  );
};
