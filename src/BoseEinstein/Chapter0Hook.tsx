import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { C, INTER, MONO, svgGlow } from "../FiveHundredMileEmail/theme";
import { MinimalLabel } from "../CosmicSpeedLimit/ui";
import { makeBecCue } from "./timing";
import {
  BadgeBox,
  FactModelPill,
  KineticIllustration,
  StageBeat,
  SvgArrow,
  SvgCross,
  SvgLock,
  clamp01,
  easeInOutCubic,
  easeOutCubic,
  ramp,
} from "../SolarDarkMatter/visuals";

const cue = makeBecCue("ch0");

const SOLID_OFFSETS: [number, number][] = [
  [-38, -38], [0, -38], [38, -38],
  [-38, 0], [0, 0], [38, 0],
  [-38, 38], [0, 38], [38, 38],
];

const LIQUID_DOTS = [
  { x0: -48, y0: -18, ph: 0.2 },
  { x0: -16, y0: -24, ph: 1.4 },
  { x0: 18, y0: -14, ph: 2.6 },
  { x0: 46, y0: -22, ph: 3.8 },
  { x0: -38, y0: 20, ph: 4.9 },
  { x0: -2, y0: 24, ph: 0.9 },
  { x0: 32, y0: 18, ph: 2.1 },
  { x0: 50, y0: 26, ph: 3.3 },
];

const GAS_DOTS = [
  { vx: 1.6, vy: 1.2 },
  { vx: -1.4, vy: 1.7 },
  { vx: 1.8, vy: -1.3 },
  { vx: -1.5, vy: -1.6 },
  { vx: 1.1, vy: 1.9 },
];

const RING_ATOMS = [0, 1, 2, 3, 4, 5, 6].map((idx) => {
  const ang = (idx / 7) * Math.PI * 2 - Math.PI / 2;
  return {
    idx,
    x: 960 + Math.cos(ang) * 255,
    y: 550 + Math.sin(ang) * 155,
    ph: idx * 0.9,
  };
});

export const Chapter0Hook: React.FC = () => {
  const frame = useCurrentFrame();

  // Strictly monotonic cue anchors matching public/boseeinstein/words.json (ch0)
  const fSolid = Math.max(20, cue("solid, liquid, and gas", -0.15));
  const fLiquid = Math.max(fSolid + 15, cue("liquid, and gas", -0.1));
  const fGas = Math.max(fLiquid + 16, cue("and gas.", -0.12));
  const fHeatGas = Math.max(fGas + 28, cue("Heat a gas", -0.15));
  const fPlasma = Math.max(fHeatGas + 60, cue("fourth state called plasma", -0.18));

  const fOpposite = Math.max(fPlasma + 60, cue("exact opposite way", -0.15));
  const fSteam = Math.max(fOpposite + 30, cue("Cool steam down", -0.15));
  const fWater = Math.max(fSteam + 28, cue("becomes liquid water", -0.15));
  const fZeroC = Math.max(fWater + 45, cue("zero degrees Celsius", -0.15));
  const fIce = Math.max(fZeroC + 40, cue("locks into solid ice", -0.15));
  const fStoryEnds = Math.max(fIce + 75, cue("story ends there", -0.18));

  const fDeepSpace = Math.max(fStoryEnds + 45, cue("deep space between galaxies", -0.18));
  const f27K = Math.max(fDeepSpace + 70, cue("two point seven kelvin", -0.18));
  const fBoomerang = Math.max(f27K + 90, cue("Boomerang Nebula", -0.18));
  const f1K = Math.max(fBoomerang + 30, cue("near one kelvin", -0.15));
  const fEarthLabs = Math.max(f1K + 40, cue("vacuum labs on Earth", -0.18));
  const fISS = Math.max(fEarthLabs + 40, cue("International Space Station", -0.18));
  const fNanokelvin = Math.max(fISS + 90, cue("billionths of a degree", -0.18));
  const fAbsZero = Math.max(fNanokelvin + 50, cue("minus two hundred seventy-three", -0.15));

  const fTwist = Math.max(fAbsZero + 70, cue("Here is the twist", -0.18));
  const fNotIce = Math.max(fTwist + 55, cue("freeze into an ice cube", -0.2));
  const fSeparate = Math.max(fNotIce + 55, cue("individual atoms lose", -0.18));
  const fWaves = Math.max(fSeparate + 75, cue("overlapping quantum waves", -0.18));
  const fMerge = Math.max(fWaves + 40, cue("merge into one giant", -0.18));
  const fBEC = Math.max(fMerge + 60, cue("Bose-Einstein condensate", -0.15));

  const fQ1 = Math.max(fBEC + 45, cue("Why don't they freeze solid", -0.18));
  const fQ2 = Math.max(fQ1 + 40, cue("How can laser light", -0.18));
  const fQ3 = Math.max(fQ2 + 55, cue("Why do some atoms pile", -0.18));
  const fQ4 = Math.max(fQ3 + 75, cue("what weird physics appears", -0.18));

  const fNoMath = Math.max(fQ4 + 75, cue("No heavy math", -0.18));
  const fFourPics = Math.max(fNoMath + 32, cue("Just four simple pictures", -0.18));
  const fPicRipples = Math.max(fFourPics + 45, cue("pond ripples", -0.15));
  const fPicSeats = Math.max(fPicRipples + 32, cue("theater seats", -0.15));
  const fPicHail = Math.max(fPicSeats + 32, cue("hailstorm headwind", -0.15));
  const fPicSoup = Math.max(fPicHail + 32, cue("hot soup", -0.15));

  // ---------------- BEAT 1: Familiar States -> Cooling Down ----------------
  const s1AOut = ramp(frame, fOpposite - 10, fOpposite + 2, 1, 0);
  const s1AFrame = ramp(frame, 4, 22, 0, 1) * s1AOut;
  const solidAlpha = ramp(frame, fSolid, fSolid + 14, 0, 1);
  const liquidAlpha = ramp(frame, fLiquid, fLiquid + 14, 0, 1);
  const gasAlpha = ramp(frame, fGas, fGas + 14, 0, 1);
  const heatShift = easeOutCubic(ramp(frame, fHeatGas, fHeatGas + 28, 0, 1));
  const plasmaAlpha = easeOutCubic(ramp(frame, fPlasma, fPlasma + 20, 0, 1));
  const solidX = interpolate(heatShift, [0, 1], [345, 260], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const liquidX = interpolate(heatShift, [0, 1], [815, 630], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const gasX = interpolate(heatShift, [0, 1], [1285, 1000], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const s1BIn = ramp(frame, fOpposite + 2, fOpposite + 18, 0, 1);
  const steamIn = easeOutCubic(ramp(frame, fSteam, fSteam + 18, 0, 1));
  const waterIn = easeOutCubic(ramp(frame, fWater, fWater + 18, 0, 1));
  const zeroGateIn = easeOutCubic(ramp(frame, fZeroC, fZeroC + 18, 0, 1));
  const iceIn = easeOutCubic(ramp(frame, fIce, fIce + 18, 0, 1));
  const lockWallIn = easeOutCubic(ramp(frame, fStoryEnds, fStoryEnds + 20, 0, 1));

  const b1Label1Alpha =
    ramp(frame, 8, 22, 0, 1) * ramp(frame, fOpposite - 10, fOpposite, 1, 0);
  const b1Label2Alpha =
    ramp(frame, fOpposite + 2, fOpposite + 16, 0, 1) *
    ramp(frame, fDeepSpace - 10, fDeepSpace, 1, 0);

  // ---------------- BEAT 2: Pushing Colder Than Deep Space ----------------
  const deepSpaceBg =
    ramp(frame, fDeepSpace, fDeepSpace + 28, 0, 0.42) *
    ramp(frame, fEarthLabs - 8, fEarthLabs + 18, 1, 0);
  const cryoLabBg = ramp(frame, fEarthLabs, fEarthLabs + 28, 0, 0.44);

  const railReveal = easeOutCubic(ramp(frame, fDeepSpace, fDeepSpace + 22, 0, 1));
  const railGlideLeft = easeInOutCubic(ramp(frame, f27K - 24, f27K - 2, 0, 1));
  const railShiftX = (1 - railGlideLeft) * 552.5;
  const factPillAlpha = easeOutCubic(ramp(frame, f27K - 4, f27K + 14, 0, 1));
  const railDrop = interpolate(
    frame,
    [fDeepSpace, f27K, fBoomerang, fEarthLabs, fNanokelvin, fAbsZero],
    [0.08, 0.34, 0.50, 0.72, 0.93, 1.0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );

  // Strict single-card retirement on right side
  const cmbAlpha =
    easeOutCubic(ramp(frame, f27K, f27K + 20, 0, 1)) *
    ramp(frame, fBoomerang - 12, fBoomerang - 1, 1, 0);
  const boomAlpha =
    easeOutCubic(ramp(frame, fBoomerang, fBoomerang + 20, 0, 1)) *
    ramp(frame, fEarthLabs - 12, fEarthLabs - 1, 1, 0);
  const labsRetire = ramp(frame, fNanokelvin - 12, fNanokelvin - 1, 1, 0);
  const earthLabAlpha =
    easeOutCubic(ramp(frame, fEarthLabs, fEarthLabs + 20, 0, 1)) * labsRetire;
  const issShift = easeOutCubic(ramp(frame, fISS, fISS + 20, 0, 1));
  const issLabAlpha =
    easeOutCubic(ramp(frame, fISS + 10, fISS + 26, 0, 1)) * labsRetire;
  const earthLabY = interpolate(issShift, [0, 1], [520, 385], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const nanoAlpha = easeOutCubic(ramp(frame, fNanokelvin, fNanokelvin + 24, 0, 1));
  const absZeroAlpha = easeOutCubic(ramp(frame, fAbsZero, fAbsZero + 22, 0, 1));
  const nanoHoldProgress = clamp01(
    (frame - fNanokelvin) / Math.max(1, fTwist - 6 - fNanokelvin),
  );

  const b2Label1Alpha =
    ramp(frame, fDeepSpace + 2, fDeepSpace + 18, 0, 1) *
    ramp(frame, fEarthLabs - 10, fEarthLabs + 2, 1, 0);
  const b2Label2Alpha =
    ramp(frame, fEarthLabs + 2, fEarthLabs + 18, 0, 1) *
    ramp(frame, fTwist - 10, fTwist, 1, 0);

  // ---------------- BEAT 3: The Quantum Twist -> Super-Atom Merge ----------------
  const mysteryRingAlpha =
    easeOutCubic(ramp(frame, fTwist, fTwist + 20, 0, 1)) *
    ramp(frame, fNotIce - 12, fNotIce - 1, 1, 0);

  const iceCubeAlpha =
    easeOutCubic(ramp(frame, fNotIce, fNotIce + 18, 0, 1)) *
    ramp(frame, fSeparate - 12, fSeparate - 1, 1, 0);
  const iceCrossAlpha = easeOutCubic(ramp(frame, fNotIce + 10, fNotIce + 24, 0, 1));

  const waveBgAlpha = ramp(frame, fWaves - 4, fWaves + 28, 0, 0.48);
  const atomsStageAlpha = easeOutCubic(ramp(frame, fSeparate, fSeparate + 20, 0, 1));
  const shellFade = ramp(frame, fSeparate + 18, fWaves + 10, 1, 0);
  const waveExpand = easeOutCubic(ramp(frame, fWaves, fWaves + 30, 0, 1));
  const mergeGlide = easeInOutCubic(ramp(frame, fMerge, fMerge + 42, 0, 1));
  const superPeakIn = easeOutCubic(ramp(frame, fMerge + 28, fBEC + 18, 0, 1));
  const becBadgeIn = easeOutCubic(ramp(frame, fBEC, fBEC + 20, 0, 1));

  const b3Label1Alpha =
    ramp(frame, fTwist + 2, fTwist + 18, 0, 1) *
    ramp(frame, fBEC - 10, fBEC, 1, 0);
  const b3Label2Alpha =
    ramp(frame, fBEC, fBEC + 16, 0, 1) *
    ramp(frame, fQ1 - 10, fQ1, 1, 0);

  // ---------------- BEAT 4: Four Core Questions (One at a Time) ----------------
  const qCards = [
    {
      alpha:
        easeOutCubic(ramp(frame, fQ1 - 8, fQ1 + 6, 0, 1)) *
        ramp(frame, fQ2 - 10, fQ2 - 1, 1, 0),
      enterY: (1 - easeOutCubic(ramp(frame, fQ1 - 8, fQ1 + 8, 0, 1))) * 18,
      num: "01",
      title: "NO ICE CRYSTAL",
      line1: "Why don't ultracold atoms",
      line2: "freeze solid like water?",
      color: C.cyan,
    },
    {
      alpha:
        easeOutCubic(ramp(frame, fQ2 - 2, fQ2 + 10, 0, 1)) *
        ramp(frame, fQ3 - 10, fQ3 - 1, 1, 0),
      enterY: (1 - easeOutCubic(ramp(frame, fQ2 - 2, fQ2 + 12, 0, 1))) * 18,
      num: "02",
      title: "LASER COOLING",
      line1: "How can blasting with laser",
      line2: "light make atoms colder?",
      color: "#ff6b6b",
    },
    {
      alpha:
        easeOutCubic(ramp(frame, fQ3 - 2, fQ3 + 10, 0, 1)) *
        ramp(frame, fQ4 - 10, fQ4 - 1, 1, 0),
      enterY: (1 - easeOutCubic(ramp(frame, fQ3 - 2, fQ3 + 12, 0, 1))) * 18,
      num: "03",
      title: "QUANTUM CROWDING",
      line1: "Why do some atoms pile in",
      line2: "while others refuse?",
      color: "#c084fc",
    },
    {
      alpha: easeOutCubic(ramp(frame, fQ4 - 2, fQ4 + 10, 0, 1)),
      enterY: (1 - easeOutCubic(ramp(frame, fQ4 - 2, fQ4 + 12, 0, 1))) * 18,
      num: "04",
      title: "ONE GIANT WAVE",
      line1: "What weird physics appears",
      line2: "when millions act as one?",
      color: C.gold,
    },
  ];
  const activeQIdx = frame >= fQ4 - 2 ? 3 : frame >= fQ3 - 2 ? 2 : frame >= fQ2 - 2 ? 1 : 0;
  const b4LabelAlpha =
    ramp(frame, fQ1 - 4, fQ1 + 8, 0, 1) *
    ramp(frame, fNoMath - 10, fNoMath, 1, 0);

  // ---------------- BEAT 5: No Heavy Math -> 4 Everyday Pictures ----------------
  const noMathAlpha =
    easeOutCubic(ramp(frame, fNoMath - 6, fNoMath + 10, 0, 1)) *
    ramp(frame, fFourPics - 10, fFourPics - 1, 1, 0);

  const pic1In = easeOutCubic(ramp(frame, fPicRipples, fPicRipples + 15, 0, 1));
  const pic2In = easeOutCubic(ramp(frame, fPicSeats, fPicSeats + 15, 0, 1));
  const pic3In = easeOutCubic(ramp(frame, fPicHail, fPicHail + 15, 0, 1));
  const pic4In = easeOutCubic(ramp(frame, fPicSoup - 4, fPicSoup + 6, 0, 1));
  const b5LabelAlpha = ramp(frame, fFourPics, fFourPics + 16, 0, 1);

  const railYTop = 230;
  const railYBot = 885;
  const mercuryY = railYTop + (railYBot - railYTop) * railDrop;

  return (
    <AbsoluteFill>
      {/* ===================== BEAT 1: Familiar Matter -> Cooling Down ===================== */}
      <StageBeat frame={frame} from={0} to={fDeepSpace - 6} fade={10}>
        <svg
          width={1920}
          height={1080}
          viewBox="0 0 1920 1080"
          style={{ position: "absolute", inset: 0 }}
        >
          <defs>
            <linearGradient
              id="ch0_card_bg"
              gradientUnits="userSpaceOnUse"
              x1={170}
              y1={200}
              x2={1750}
              y2={890}
            >
              <stop offset="0%" stopColor="#091632" />
              <stop offset="100%" stopColor="#050b1c" />
            </linearGradient>
            <linearGradient
              id="ch0_cool_track"
              gradientUnits="userSpaceOnUse"
              x1={1540}
              y1={535}
              x2={485}
              y2={535}
            >
              <stop offset="0%" stopColor={C.gold} />
              <stop offset="50%" stopColor="#48a8ff" />
              <stop offset="100%" stopColor={C.cyan} />
            </linearGradient>
          </defs>

          {/* Stage 1A: 3 Familiar States -> + Plasma */}
          {s1AFrame > 0.01 && (
            <g opacity={s1AFrame}>
              <rect
                x={170}
                y={215}
                width={1580}
                height={650}
                rx={28}
                fill="url(#ch0_card_bg)"
                stroke="#284a82"
                strokeWidth={2.5}
              />
              <text
                x={960}
                y={282}
                textAnchor="middle"
                fontFamily={MONO}
                fontSize={22}
                fontWeight={800}
                letterSpacing={2.2}
                fill="#90b4ec"
              >
                SCIENCE 101 // EVERYDAY MATTER
              </text>

              {/* Subtle active idle gauge before SOLID appears */}
              <g opacity={ramp(frame, 6, fSolid + 8, 1, 0)}>
                <circle
                  cx={960}
                  cy={545}
                  r={110 + Math.sin(frame * 0.1) * 6}
                  fill="none"
                  stroke={C.cyan}
                  strokeOpacity={0.35}
                  strokeWidth={2}
                  strokeDasharray="10 8"
                />
                <circle
                  cx={960}
                  cy={545}
                  r={16}
                  fill={C.cyan}
                  opacity={0.75}
                />
              </g>

              {/* SOLID */}
              <g opacity={solidAlpha}>
                <rect
                  x={solidX}
                  y={350}
                  width={290}
                  height={360}
                  rx={20}
                  fill="#07152e"
                  stroke={C.cyan}
                  strokeWidth={2.5}
                  style={{ filter: svgGlow(C.cyan, 8) }}
                />
                <g transform={`translate(${solidX + 145}, 490)`}>
                  {SOLID_OFFSETS.map(([dx, dy], i) => (
                    <circle
                      key={i}
                      cx={dx + Math.sin(frame * 0.28 + i) * 1.3}
                      cy={dy + Math.cos(frame * 0.24 + i) * 1.3}
                      r={10}
                      fill={C.cyan}
                      opacity={0.92}
                    />
                  ))}
                </g>
                <text
                  x={solidX + 145}
                  y={658}
                  textAnchor="middle"
                  fontFamily={MONO}
                  fontSize={28}
                  fontWeight={800}
                  letterSpacing={1.8}
                  fill={C.cyan}
                >
                  SOLID
                </text>
              </g>

              {/* LIQUID */}
              <g opacity={liquidAlpha}>
                <rect
                  x={liquidX}
                  y={350}
                  width={290}
                  height={360}
                  rx={20}
                  fill="#081633"
                  stroke="#5aa8ff"
                  strokeWidth={2.5}
                  style={{ filter: svgGlow("#5aa8ff", 8) }}
                />
                <g transform={`translate(${liquidX + 145}, 495)`}>
                  <path
                    d={`M -92,10 Q -46,${-2 + Math.sin(frame * 0.14) * 6} 0,10 T 92,10 L 92,72 L -92,72 Z`}
                    fill="#2164c7"
                    fillOpacity={0.34}
                  />
                  {LIQUID_DOTS.map((d, idx) => (
                    <circle
                      key={idx}
                      cx={d.x0 + Math.sin(frame * 0.08 + d.ph) * 9}
                      cy={d.y0 + Math.cos(frame * 0.09 + d.ph) * 7}
                      r={8.5}
                      fill="#68b8ff"
                    />
                  ))}
                </g>
                <text
                  x={liquidX + 145}
                  y={658}
                  textAnchor="middle"
                  fontFamily={MONO}
                  fontSize={28}
                  fontWeight={800}
                  letterSpacing={1.8}
                  fill="#68b8ff"
                >
                  LIQUID
                </text>
              </g>

              {/* GAS */}
              <g opacity={gasAlpha}>
                <rect
                  x={gasX}
                  y={350}
                  width={290}
                  height={360}
                  rx={20}
                  fill="#141328"
                  stroke={C.gold}
                  strokeWidth={2.5}
                  style={{ filter: svgGlow(C.gold, 8) }}
                />
                <g transform={`translate(${gasX + 145}, 495)`}>
                  {GAS_DOTS.map((d, idx) => (
                    <circle
                      key={idx}
                      cx={Math.sin(frame * 0.09 * d.vx + idx * 1.7) * 74}
                      cy={Math.cos(frame * 0.1 * d.vy + idx * 2.1) * 52}
                      r={8.5}
                      fill={C.gold}
                    />
                  ))}
                </g>
                <text
                  x={gasX + 145}
                  y={658}
                  textAnchor="middle"
                  fontFamily={MONO}
                  fontSize={28}
                  fontWeight={800}
                  letterSpacing={1.8}
                  fill={C.gold}
                >
                  GAS
                </text>
              </g>

              {/* 4. PLASMA tile entering cleanly on right inside frame */}
              {plasmaAlpha > 0.01 && (
                <g opacity={plasmaAlpha}>
                  <SvgArrow
                    x1={1304}
                    y1={530}
                    x2={1356}
                    y2={530}
                    color="#ff68e8"
                    width={4}
                    head={12}
                  />
                  <rect
                    x={1370}
                    y={350}
                    width={290}
                    height={360}
                    rx={20}
                    fill="#260c3d"
                    stroke="#ff68e8"
                    strokeWidth={2.5}
                    style={{ filter: svgGlow("#ff68e8", 10) }}
                  />
                  <g transform="translate(1515, 488)">
                    <circle cx={-34} cy={-26} r={11} fill="#ff84f2" />
                    <circle cx={34} cy={18} r={11} fill="#ff84f2" />
                    {[0, 1, 2, 3, 4].map((k) => (
                      <circle
                        key={k}
                        cx={Math.sin(frame * 0.18 + k * 1.4) * 64}
                        cy={Math.cos(frame * 0.21 + k * 1.9) * 56}
                        r={4.5}
                        fill={C.cyan}
                      />
                    ))}
                  </g>
                  <text
                    x={1515}
                    y={624}
                    textAnchor="middle"
                    fontFamily={MONO}
                    fontSize={20}
                    fontWeight={800}
                    fill="#ff84f2"
                  >
                    4TH STATE
                  </text>
                  <text
                    x={1515}
                    y={662}
                    textAnchor="middle"
                    fontFamily={MONO}
                    fontSize={28}
                    fontWeight={800}
                    fill="#ffffff"
                  >
                    PLASMA
                  </text>
                </g>
              )}
            </g>
          )}

          {/* Stage 1B: Reverse Cooling Track (Steam -> Water -> 0 C -> Ice -> Wall) */}
          {s1BIn > 0.01 && (
            <g opacity={s1BIn}>
              <rect
                x={200}
                y={220}
                width={1520}
                height={640}
                rx={28}
                fill="url(#ch0_card_bg)"
                stroke="#2a4c84"
                strokeWidth={2.5}
              />
              <text
                x={960}
                y={284}
                textAnchor="middle"
                fontFamily={MONO}
                fontSize={22}
                fontWeight={800}
                letterSpacing={2.2}
                fill={C.cyan}
              >
                THE COOLING LADDER (HOT TO COLD)
              </text>

              {/* Direction arrow rail from right to left */}
              <line
                x1={1540}
                y1={535}
                x2={485}
                y2={535}
                stroke="url(#ch0_cool_track)"
                strokeWidth={5}
                strokeOpacity={0.35}
              />

              {/* Right Card: STEAM */}
              <g opacity={steamIn}>
                <rect
                  x={1330}
                  y={375}
                  width={290}
                  height={320}
                  rx={18}
                  fill="#15142b"
                  stroke={C.gold}
                  strokeWidth={2.5}
                />
                <g transform="translate(1475, 495)">
                  {GAS_DOTS.map((d, i) => (
                    <circle
                      key={i}
                      cx={Math.sin(frame * 0.09 * d.vx + i * 2) * 72}
                      cy={Math.cos(frame * 0.1 * d.vy + i) * 44}
                      r={8}
                      fill={C.gold}
                    />
                  ))}
                </g>
                <text
                  x={1475}
                  y={630}
                  textAnchor="middle"
                  fontFamily={MONO}
                  fontSize={28}
                  fontWeight={800}
                  fill={C.gold}
                >
                  STEAM
                </text>
                <text
                  x={1475}
                  y={662}
                  textAnchor="middle"
                  fontFamily={INTER}
                  fontSize={18}
                  fill={C.dim}
                >
                  Fast gas molecules
                </text>
              </g>

              {/* Center Card: LIQUID WATER */}
              <g opacity={waterIn}>
                <SvgArrow
                  x1={1314}
                  y1={535}
                  x2={1224}
                  y2={535}
                  color="#68b8ff"
                  width={4}
                  head={12}
                />
                <rect
                  x={920}
                  y={375}
                  width={290}
                  height={320}
                  rx={18}
                  fill="#081836"
                  stroke="#5aa8ff"
                  strokeWidth={2.5}
                />
                <g transform="translate(1065, 498)">
                  <path
                    d={`M -90,10 Q -45,${Math.sin(frame * 0.15) * 6} 0,10 T 90,10 L 90,62 L -90,62 Z`}
                    fill="#2b75e0"
                    fillOpacity={0.38}
                  />
                  {LIQUID_DOTS.map((d, i) => (
                    <circle
                      key={i}
                      cx={d.x0 + Math.sin(frame * 0.07 + d.ph) * 8}
                      cy={d.y0 + Math.cos(frame * 0.08 + d.ph) * 6}
                      r={7.5}
                      fill="#72c2ff"
                    />
                  ))}
                </g>
                <text
                  x={1065}
                  y={630}
                  textAnchor="middle"
                  fontFamily={MONO}
                  fontSize={26}
                  fontWeight={800}
                  fill="#72c2ff"
                >
                  LIQUID WATER
                </text>
                <text
                  x={1065}
                  y={662}
                  textAnchor="middle"
                  fontFamily={INTER}
                  fontSize={18}
                  fill={C.dim}
                >
                  Condensed fluid
                </text>
              </g>

              {/* 0 C Threshold Gate */}
              <g opacity={zeroGateIn}>
                <line
                  x1={845}
                  y1={360}
                  x2={845}
                  y2={710}
                  stroke={C.cyan}
                  strokeWidth={3}
                  strokeDasharray="8 6"
                />
                <rect
                  x={785}
                  y={324}
                  width={120}
                  height={40}
                  rx={10}
                  fill="#05162f"
                  stroke={C.cyan}
                  strokeWidth={2}
                />
                <text
                  x={845}
                  y={351}
                  textAnchor="middle"
                  fontFamily={MONO}
                  fontSize={20}
                  fontWeight={800}
                  fill={C.cyan}
                >
                  0 °C
                </text>
                <SvgArrow
                  x1={905}
                  y1={535}
                  x2={792}
                  y2={535}
                  color={C.cyan}
                  width={4}
                  head={12}
                />
              </g>

              {/* Left Card: SOLID ICE */}
              <g opacity={iceIn}>
                <rect
                  x={485}
                  y={375}
                  width={290}
                  height={320}
                  rx={18}
                  fill="#071836"
                  stroke={C.cyan}
                  strokeWidth={2.5}
                  style={{ filter: svgGlow(C.cyan, 8) }}
                />
                <g transform="translate(630, 495)">
                  {SOLID_OFFSETS.map(([dx, dy], i) => (
                    <circle
                      key={i}
                      cx={dx + Math.sin(frame * 0.22 + i) * 1.1}
                      cy={dy + Math.cos(frame * 0.22 + i) * 1.1}
                      r={9}
                      fill="#9ff4ff"
                    />
                  ))}
                </g>
                <text
                  x={630}
                  y={630}
                  textAnchor="middle"
                  fontFamily={MONO}
                  fontSize={28}
                  fontWeight={800}
                  fill={C.cyan}
                >
                  SOLID ICE
                </text>
                <text
                  x={630}
                  y={662}
                  textAnchor="middle"
                  fontFamily={INTER}
                  fontSize={18}
                  fill={C.dim}
                >
                  Locked crystal grid
                </text>
              </g>

              {/* EVERYDAY LIMIT Wall */}
              <g opacity={lockWallIn}>
                <rect
                  x={270}
                  y={375}
                  width={175}
                  height={320}
                  rx={18}
                  fill="#180e24"
                  stroke={C.gold}
                  strokeWidth={2.5}
                  strokeDasharray="10 6"
                />
                <SvgLock x={357} y={485} size={46} color={C.gold} />
                <text
                  x={357}
                  y={565}
                  textAnchor="middle"
                  fontFamily={MONO}
                  fontSize={20}
                  fontWeight={800}
                  fill={C.gold}
                >
                  EVERYDAY
                </text>
                <text
                  x={357}
                  y={595}
                  textAnchor="middle"
                  fontFamily={MONO}
                  fontSize={20}
                  fontWeight={800}
                  fill={C.gold}
                >
                  LIMIT
                </text>
              </g>
            </g>
          )}
        </svg>

        {b1Label1Alpha > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: b1Label1Alpha, pointerEvents: "none" }}>
            <MinimalLabel x={960} y={84} text="FAMILIAR MATTER" color={C.cyan} size={36} />
          </div>
        )}
        {b1Label2Alpha > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: b1Label2Alpha, pointerEvents: "none" }}>
            <MinimalLabel x={960} y={84} text="COOLING DOWN" color="#72c2ff" size={36} />
          </div>
        )}
      </StageBeat>

      {/* ===================== BEAT 2: Colder Than Deep Space -> Nanokelvins ===================== */}
      <StageBeat frame={frame} from={fDeepSpace - 6} to={fTwist - 4} fade={10}>
        {deepSpaceBg > 0.01 && (
          <KineticIllustration
            src="boseeinstein/media/ch0-deep-space-cold.jpg"
            alpha={deepSpaceBg}
            progress={ramp(frame, fDeepSpace, fEarthLabs, 0, 1)}
            zoomFrom={1.0}
            zoomTo={1.08}
            tintOpacity={0.28}
          />
        )}
        {cryoLabBg > 0.01 && (
          <KineticIllustration
            src="boseeinstein/media/ch0-cryo-vacuum-lab.jpg"
            alpha={cryoLabBg}
            progress={ramp(frame, fEarthLabs, fTwist, 0, 1)}
            zoomFrom={1.02}
            zoomTo={1.1}
            tintOpacity={0.32}
          />
        )}

        <svg
          width={1920}
          height={1080}
          viewBox="0 0 1920 1080"
          style={{ position: "absolute", inset: 0 }}
        >
          <defs>
            <linearGradient
              id="ch0_rail_grad"
              gradientUnits="userSpaceOnUse"
              x1={270}
              y1={railYTop}
              x2={270}
              y2={railYBot}
            >
              <stop offset="0%" stopColor={C.gold} />
              <stop offset="45%" stopColor="#48a8ff" />
              <stop offset="100%" stopColor={C.cyan} />
            </linearGradient>
            <clipPath id="ch0_cmb_card_clip">
              <rect x={690} y={275} width={920} height={520} rx={28} />
            </clipPath>
            <clipPath id="ch0_nano_card_clip">
              <rect x={690} y={260} width={920} height={620} rx={28} />
            </clipPath>
          </defs>

          <FactModelPill kind="fact" x={1150} y={185} alpha={factPillAlpha} />

          {/* Logarithmic Temperature Rail (centered while solo, glides left for 2.7 K) */}
          {railReveal > 0.01 && (
            <g opacity={railReveal} transform={`translate(${railShiftX}, 0)`}>
              <rect
                x={185}
                y={180}
                width={445}
                height={760}
                rx={24}
                fill="#061024"
                fillOpacity={0.86}
                stroke="#27477a"
                strokeWidth={2}
              />
              <text
                x={408}
                y={216}
                textAnchor="middle"
                fontFamily={MONO}
                fontSize={18}
                fontWeight={800}
                letterSpacing={1.5}
                fill="#90b4ec"
              >
                COSMIC KELVIN SCALE
              </text>

              <line
                x1={270}
                y1={railYTop + 20}
                x2={270}
                y2={railYBot}
                stroke="#1d355e"
                strokeWidth={12}
                strokeLinecap="round"
              />
              <line
                x1={270}
                y1={railYTop + 20}
                x2={270}
                y2={Math.max(railYTop + 24, mercuryY)}
                stroke="url(#ch0_rail_grad)"
                strokeWidth={12}
                strokeLinecap="round"
                style={{ filter: svgGlow(C.cyan, 8) }}
              />
              {nanoAlpha > 0.01 && (
                <circle
                  cx={270}
                  cy={mercuryY}
                  r={18 + Math.sin(frame * 0.14) * 5}
                  fill="none"
                  stroke={C.cyan}
                  strokeWidth={2}
                  opacity={nanoAlpha * (0.45 + Math.sin(frame * 0.14) * 0.25)}
                />
              )}
              <circle
                cx={270}
                cy={mercuryY}
                r={13}
                fill="#ffffff"
                stroke={C.cyan}
                strokeWidth={4}
                style={{ filter: svgGlow(C.cyan, 10) }}
              />

              {/* Milestone Ticks (reveal strictly on spoken cue) */}
              <g opacity={ramp(frame, fDeepSpace + 10, fDeepSpace + 24, 0, 1)}>
                <circle cx={270} cy={290} r={5} fill={C.gold} />
                <text x={302} y={296} fontFamily={MONO} fontSize={20} fontWeight={700} fill={C.gold}>
                  273 K // WATER ICE
                </text>
              </g>
              <g opacity={ramp(frame, f27K, f27K + 18, 0, 1)}>
                <circle cx={270} cy={445} r={6} fill="#62b4ff" />
                <text x={302} y={452} fontFamily={MONO} fontSize={21} fontWeight={800} fill="#62b4ff">
                  2.7 K // DEEP SPACE
                </text>
              </g>
              <g opacity={ramp(frame, fBoomerang, fBoomerang + 18, 0, 1)}>
                <circle cx={270} cy={555} r={6} fill="#9f85ff" />
                <text x={302} y={562} fontFamily={MONO} fontSize={21} fontWeight={800} fill="#b5a3ff">
                  1.0 K // BOOMERANG
                </text>
              </g>
              <g opacity={ramp(frame, fEarthLabs, fEarthLabs + 18, 0, 1)}>
                <circle cx={270} cy={695} r={6} fill={C.cyan} />
                <text x={302} y={702} fontFamily={MONO} fontSize={21} fontWeight={800} fill={C.cyan}>
                  1 μK // LASER LABS
                </text>
              </g>
              <g opacity={nanoAlpha}>
                <circle
                  cx={270}
                  cy={835}
                  r={6 + Math.sin(frame * 0.16) * 1.4}
                  fill="#a8ffff"
                />
                <text x={302} y={842} fontFamily={MONO} fontSize={21} fontWeight={800} fill="#ffffff">
                  1 nK // CONDENSATE
                </text>
                {[0, 1, 2, 3].map((tIdx) => {
                  const ty = 848 + tIdx * 9;
                  const tLit = clamp01((frame - (fNanokelvin + tIdx * 34)) / 24);
                  return (
                    <line
                      key={tIdx}
                      x1={254}
                      y1={ty}
                      x2={286}
                      y2={ty}
                      stroke={tLit > 0.5 ? "#a8ffff" : "#30588f"}
                      strokeWidth={2.5}
                      strokeOpacity={0.35 + tLit * 0.65}
                    />
                  );
                })}
              </g>
              <g opacity={absZeroAlpha}>
                <line
                  x1={235}
                  y1={890}
                  x2={580}
                  y2={890}
                  stroke={C.cyan}
                  strokeWidth={2.5}
                  strokeOpacity={0.75 + Math.sin(frame * 0.12) * 0.25}
                />
                <text x={408} y={922} textAnchor="middle" fontFamily={MONO} fontSize={19} fontWeight={800} fill={C.cyan}>
                  0 K = -273.15 °C
                </text>
              </g>
            </g>
          )}

          {/* Stage 2A: Cosmic Microwave Background (2.7 K) */}
          {cmbAlpha > 0.01 && (
            <g opacity={cmbAlpha}>
              <rect
                x={690}
                y={275}
                width={920}
                height={520}
                rx={28}
                fill="#071229"
                fillOpacity={0.92}
                stroke="#5aa8ff"
                strokeWidth={2.5}
              />
              {/* Subtle CMB ripple rings clipped cleanly to card */}
              <g clipPath="url(#ch0_cmb_card_clip)">
                {[0, 1, 2, 3].map((k) => {
                  const r = 65 + ((k * 44 + frame * 1.4) % 175);
                  const a = Math.max(0, 1 - (r - 65) / 175) * 0.55;
                  return (
                    <circle
                      key={k}
                      cx={1150}
                      cy={450}
                      r={r}
                      fill="none"
                      stroke="#63b5ff"
                      strokeWidth={2.5}
                      opacity={a}
                    />
                  );
                })}
              </g>
              <text
                x={1150}
                y={465}
                textAnchor="middle"
                fontFamily={MONO}
                fontSize={108}
                fontWeight={800}
                fill="#ffffff"
                stroke="#071229"
                strokeWidth={14}
                paintOrder="stroke"
              >
                2.7 K
              </text>
              <text
                x={1150}
                y={530}
                textAnchor="middle"
                fontFamily={MONO}
                fontSize={28}
                fontWeight={800}
                letterSpacing={1.8}
                fill="#70bfff"
              >
                COSMIC BACKGROUND GLOW
              </text>
              <text
                x={1150}
                y={585}
                textAnchor="middle"
                fontFamily={INTER}
                fontSize={26}
                fill={C.dim}
              >
                Even empty space between galaxies never cools below -270.4 °C
              </text>
            </g>
          )}

          {/* Stage 2B: Boomerang Nebula (1.0 K) */}
          {boomAlpha > 0.01 && (
            <g opacity={boomAlpha}>
              <rect
                x={690}
                y={275}
                width={920}
                height={520}
                rx={28}
                fill="#09102b"
                fillOpacity={0.92}
                stroke="#9c82ff"
                strokeWidth={2.5}
              />
              {/* Bipolar Hourglass Nebula Silhouette */}
              <g transform="translate(885, 535)">
                <path
                  d="M 0,0 C -60,-105 -125,-135 0,-155 C 125,-135 60,-105 0,0 Z"
                  fill="#8c75ff"
                  fillOpacity={0.28}
                  stroke="#b3a1ff"
                  strokeWidth={2.5}
                />
                <path
                  d="M 0,0 C -60,105 -125,135 0,155 C 125,135 60,105 0,0 Z"
                  fill="#8c75ff"
                  fillOpacity={0.28}
                  stroke="#b3a1ff"
                  strokeWidth={2.5}
                />
                <circle cx={0} cy={0} r={9} fill="#ffffff" />
              </g>
              <text
                x={1300}
                y={470}
                textAnchor="middle"
                fontFamily={MONO}
                fontSize={98}
                fontWeight={800}
                fill="#ffffff"
              >
                ~1.0 K
              </text>
              <text
                x={1300}
                y={530}
                textAnchor="middle"
                fontFamily={MONO}
                fontSize={28}
                fontWeight={800}
                letterSpacing={1.6}
                fill="#c2b3ff"
              >
                BOOMERANG NEBULA
              </text>
              <text
                x={1300}
                y={585}
                textAnchor="middle"
                fontFamily={INTER}
                fontSize={25}
                fill={C.dim}
              >
                Coldest natural object known
              </text>
            </g>
          )}

          {/* Stage 2C: Paired Glide - Earth Vacuum Labs -> ISS Orbital Lab */}
          {earthLabAlpha > 0.01 && (
            <g opacity={earthLabAlpha} transform={`translate(0, ${earthLabY - 520})`}>
              <rect
                x={690}
                y={400}
                width={920}
                height={235}
                rx={24}
                fill="#07152e"
                fillOpacity={0.94}
                stroke={C.cyan}
                strokeWidth={2.5}
              />
              {/* Vacuum Viewport Icon */}
              <g transform="translate(810, 518)">
                <circle cx={0} cy={0} r={54} fill="#0a2042" stroke={C.cyan} strokeWidth={3} />
                <circle cx={0} cy={0} r={34} fill="#050d20" stroke="#75dfff" strokeWidth={2} />
                <circle
                  cx={0}
                  cy={0}
                  r={14 + Math.sin(frame * 0.14) * 2.5}
                  fill={C.cyan}
                  opacity={0.8}
                />
              </g>
              <text
                x={910}
                y={496}
                fontFamily={MONO}
                fontSize={32}
                fontWeight={800}
                fill={C.cyan}
              >
                EARTH VACUUM CHAMBERS
              </text>
              <text
                x={910}
                y={544}
                fontFamily={INTER}
                fontSize={22}
                fill={C.white}
              >
                Optical traps keep thin clouds away from warm walls
              </text>
            </g>
          )}

          {issLabAlpha > 0.01 && (
            <g opacity={issLabAlpha}>
              <rect
                x={690}
                y={565}
                width={920}
                height={235}
                rx={24}
                fill="#081633"
                fillOpacity={0.94}
                stroke="#63b8ff"
                strokeWidth={2.5}
              />
              {/* Stylized ISS Truss + Solar Wings */}
              <g transform="translate(810, 682)">
                <line x1={-66} y1={0} x2={66} y2={0} stroke="#a3d8ff" strokeWidth={4} />
                <rect x={-58} y={-38} width={20} height={76} rx={3} fill="#2565c7" stroke="#85cbff" strokeWidth={1.5} />
                <rect x={38} y={-38} width={20} height={76} rx={3} fill="#2565c7" stroke="#85cbff" strokeWidth={1.5} />
                <rect x={-18} y={-14} width={36} height={28} rx={6} fill="#e6f6ff" />
              </g>
              <text
                x={910}
                y={662}
                fontFamily={MONO}
                fontSize={32}
                fontWeight={800}
                fill="#7ac8ff"
              >
                INTERNATIONAL SPACE STATION
              </text>
              <text
                x={910}
                y={710}
                fontFamily={INTER}
                fontSize={25}
                fill={C.white}
              >
                NASA Cold Atom Lab runs free-fall cooling in orbit
              </text>
            </g>
          )}

          {/* Stage 2D: Billionths of a Degree + Absolute Zero Floor */}
          {nanoAlpha > 0.01 && (
            <g opacity={nanoAlpha}>
              <rect
                x={690}
                y={260}
                width={920}
                height={620}
                rx={28}
                fill="#061229"
                fillOpacity={0.93}
                stroke={C.cyan}
                strokeOpacity={0.78 + Math.sin(frame * 0.11) * 0.22}
                strokeWidth={3}
                style={{ filter: svgGlow(C.cyan, 9 + Math.sin(frame * 0.11) * 3) }}
              />
              {/* Pulsing cold wave rings clipped cleanly to card */}
              <g clipPath="url(#ch0_nano_card_clip)">
                {[0, 1, 2].map((k) => {
                  const rr = 85 + ((k * 52 + frame * 1.2) % 160);
                  const aa = Math.max(0, 1 - (rr - 85) / 160) * 0.48;
                  return (
                    <ellipse
                      key={k}
                      cx={1150}
                      cy={440}
                      rx={rr * 2.1}
                      ry={rr * 0.7}
                      fill="none"
                      stroke={C.cyan}
                      strokeWidth={2}
                      opacity={aa}
                    />
                  );
                })}
              </g>

              <text
                x={1150}
                y={455}
                textAnchor="middle"
                fontFamily={MONO}
                fontSize={74}
                fontWeight={800}
                fill="#ffffff"
                stroke="#061229"
                strokeWidth={14}
                paintOrder="stroke"
              >
                0.000000001 K
              </text>
              <text
                x={1150}
                y={525}
                textAnchor="middle"
                fontFamily={MONO}
                fontSize={28}
                fontWeight={800}
                letterSpacing={2}
                fill={C.cyan}
              >
                BILLIONTHS OF A DEGREE (NANOKELVINS)
              </text>
              <text
                x={1150}
                y={580}
                textAnchor="middle"
                fontFamily={INTER}
                fontSize={25}
                fill={C.dim}
              >
                Millions of times colder than intergalactic space
              </text>

              {/* Continuous sub-kelvin cooling gauge progression across the 6s hold */}
              <g>
                <line
                  x1={830}
                  y1={616}
                  x2={1470}
                  y2={616}
                  stroke="#17345e"
                  strokeWidth={4}
                  strokeLinecap="round"
                />
                <line
                  x1={830}
                  y1={616}
                  x2={830 + 640 * (0.12 + 0.88 * nanoHoldProgress)}
                  y2={616}
                  stroke={C.cyan}
                  strokeWidth={4}
                  strokeLinecap="round"
                  style={{ filter: svgGlow(C.cyan, 5) }}
                />
                {[0, 1, 2, 3, 4, 5, 6, 7, 8].map((tick) => {
                  const tx = 830 + tick * 80;
                  const threshold = tick / 8;
                  const lit = clamp01((0.12 + 0.88 * nanoHoldProgress - threshold + 0.12) / 0.12);
                  return (
                    <line
                      key={tick}
                      x1={tx}
                      y1={610}
                      x2={tx}
                      y2={622}
                      stroke={lit > 0.5 ? "#a8ffff" : "#274a7d"}
                      strokeWidth={2}
                      strokeOpacity={0.45 + lit * 0.55}
                    />
                  );
                })}
                <circle
                  cx={830 + 640 * (0.12 + 0.88 * nanoHoldProgress)}
                  cy={616}
                  r={5.5 + Math.sin(frame * 0.18) * 1.2}
                  fill="#ffffff"
                  stroke={C.cyan}
                  strokeWidth={2}
                />
              </g>

              {absZeroAlpha > 0.01 && (
                <g opacity={absZeroAlpha}>
                  <rect
                    x={770}
                    y={650}
                    width={760}
                    height={155}
                    rx={20}
                    fill="#041933"
                    stroke="#75f4ff"
                    strokeOpacity={0.72 + Math.sin(frame * 0.12) * 0.28}
                    strokeWidth={2.5}
                  />
                  <text
                    x={1150}
                    y={718}
                    textAnchor="middle"
                    fontFamily={MONO}
                    fontSize={44}
                    fontWeight={800}
                    fill="#ffffff"
                  >
                    -273.15 °C  =  0 K
                  </text>
                  <text
                    x={1150}
                    y={768}
                    textAnchor="middle"
                    fontFamily={MONO}
                    fontSize={22}
                    fontWeight={800}
                    letterSpacing={1.8}
                    fill="#75f4ff"
                  >
                    ABSOLUTE ZERO FLOOR
                  </text>
                </g>
              )}
            </g>
          )}
        </svg>

        {b2Label1Alpha > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: b2Label1Alpha, pointerEvents: "none" }}>
            <MinimalLabel x={960} y={84} text="PUSHING PAST FREEZING" color="#72c2ff" size={36} />
          </div>
        )}
        {b2Label2Alpha > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: b2Label2Alpha, pointerEvents: "none" }}>
            <MinimalLabel x={960} y={84} text="COLDER THAN DEEP SPACE" color={C.cyan} size={36} />
          </div>
        )}
      </StageBeat>

      {/* ===================== BEAT 3: The Twist -> Super-Atom Merge ===================== */}
      <StageBeat frame={frame} from={fTwist - 6} to={fQ1 - 4} fade={10}>
        {waveBgAlpha > 0.01 && (
          <KineticIllustration
            src="boseeinstein/media/ch0-superatom-wave.jpg"
            alpha={waveBgAlpha}
            progress={ramp(frame, fWaves, fQ1, 0, 1)}
            zoomFrom={1.0}
            zoomTo={1.08}
            tintOpacity={0.26}
          />
        )}

        <svg
          width={1920}
          height={1080}
          viewBox="0 0 1920 1080"
          style={{ position: "absolute", inset: 0 }}
        >
          <defs>
            <linearGradient
              id="ch0_ice_top"
              gradientUnits="userSpaceOnUse"
              x1={840}
              y1={330}
              x2={1080}
              y2={480}
            >
              <stop offset="0%" stopColor="#99f6ff" />
              <stop offset="100%" stopColor="#35a6ff" />
            </linearGradient>
            <radialGradient
              id="ch0_bec_glow"
              gradientUnits="userSpaceOnUse"
              cx={960}
              cy={525}
              r={260}
            >
              <stop offset="0%" stopColor="#ffffff" stopOpacity={0.95} />
              <stop offset="32%" stopColor={C.cyan} stopOpacity={0.62} />
              <stop offset="72%" stopColor="#845eff" stopOpacity={0.22} />
              <stop offset="100%" stopColor="#040814" stopOpacity={0} />
            </radialGradient>
          </defs>

          {/* Stage 3A: Suspense Pulse on "Here is the twist" */}
          {mysteryRingAlpha > 0.01 && (
            <g opacity={mysteryRingAlpha}>
              <circle
                cx={960}
                cy={535}
                r={155 + Math.sin(frame * 0.14) * 10}
                fill="#07132a"
                stroke={C.cyan}
                strokeWidth={3.5}
                style={{ filter: svgGlow(C.cyan, 12) }}
              />
              <circle
                cx={960}
                cy={535}
                r={215}
                fill="none"
                stroke="#9e7bff"
                strokeWidth={2}
                strokeDasharray="12 10"
                transform={`rotate(${frame * 0.8} 960 535)`}
              />
              <text
                x={960}
                y={570}
                textAnchor="middle"
                fontFamily={MONO}
                fontSize={120}
                fontWeight={800}
                fill={C.cyan}
              >
                ?
              </text>
            </g>
          )}

          {/* Stage 3B: NOT an Ice Cube */}
          {iceCubeAlpha > 0.01 && (
            <g opacity={iceCubeAlpha}>
              <g transform="translate(960, 485)">
                {/* Isometric 3D Ice Cube */}
                <polygon
                  points="0,-135 125,-65 0,5 -125,-65"
                  fill="url(#ch0_ice_top)"
                  fillOpacity={0.45}
                  stroke="#a4f7ff"
                  strokeWidth={3}
                />
                <polygon
                  points="-125,-65 0,5 0,150 -125,80"
                  fill="#1f6ed4"
                  fillOpacity={0.42}
                  stroke="#72d2ff"
                  strokeWidth={3}
                />
                <polygon
                  points="125,-65 0,5 0,150 125,80"
                  fill="#0e3c82"
                  fillOpacity={0.55}
                  stroke="#56b4ff"
                  strokeWidth={3}
                />
                <SvgCross x={0} y={10} size={175} color={C.red} alpha={iceCrossAlpha} />
              </g>
              <BadgeBox
                x={960}
                y={785}
                text="NOT A SOLID CRYSTAL"
                color={C.red}
                fontSize={28}
                icon="cross"
                alpha={iceCrossAlpha}
              />
            </g>
          )}

          {/* Stage 3C-3E: Individual Atoms -> Overlapping Waves -> Single Super-Atom */}
          {atomsStageAlpha > 0.01 && (
            <g opacity={atomsStageAlpha}>
              {RING_ATOMS.map((a) => {
                const cx = interpolate(mergeGlide, [0, 1], [a.x, 960], {
                  extrapolateLeft: "clamp",
                  extrapolateRight: "clamp",
                });
                const cy = interpolate(mergeGlide, [0, 1], [a.y, 525], {
                  extrapolateLeft: "clamp",
                  extrapolateRight: "clamp",
                });
                const driftX = (1 - mergeGlide) * Math.sin(frame * 0.07 + a.ph) * 10;
                const driftY = (1 - mergeGlide) * Math.cos(frame * 0.08 + a.ph) * 8;
                const px = cx + driftX;
                const py = cy + driftY;

                return (
                  <g key={a.idx} opacity={clamp01(1 - superPeakIn * 0.85)}>
                    {/* Individual crisp electron ring fading out as waves stretch */}
                    {shellFade > 0.02 && (
                      <g opacity={shellFade}>
                        <circle
                          cx={px}
                          cy={py}
                          r={32}
                          fill="#0a1c3d"
                          stroke={C.gold}
                          strokeWidth={2.5}
                        />
                        <circle cx={px} cy={py} r={9} fill={C.gold} />
                      </g>
                    )}

                    {/* Expanding Quantum Pond Ripples */}
                    {waveExpand > 0.02 && (
                      <g opacity={waveExpand}>
                        {[1, 2, 3].map((ring) => {
                          const rr = (28 + ring * 44) * waveExpand;
                          return (
                            <circle
                              key={ring}
                              cx={px}
                              cy={py}
                              r={rr}
                              fill="none"
                              stroke={ring % 2 === 0 ? "#a07eff" : C.cyan}
                              strokeWidth={2.5}
                              strokeOpacity={Math.max(0.2, 0.78 - ring * 0.18)}
                            />
                          );
                        })}
                        <circle cx={px} cy={py} r={11} fill="#a8ffff" />
                      </g>
                    )}
                  </g>
                );
              })}

              {/* Merged Macroscopic Super-Atom Wave Peak */}
              {superPeakIn > 0.01 && (
                <g opacity={superPeakIn}>
                  <circle cx={960} cy={525} r={260} fill="url(#ch0_bec_glow)" />
                  {[0, 1, 2, 3, 4].map((k) => {
                    const rr = 85 + ((k * 58 + frame * 1.4) % 280);
                    const op = Math.max(0, 1 - (rr - 85) / 280) * 0.72;
                    return (
                      <ellipse
                        key={k}
                        cx={960}
                        cy={565}
                        rx={rr * 1.65}
                        ry={rr * 0.56}
                        fill="none"
                        stroke={k % 2 === 0 ? C.cyan : "#9e7cff"}
                        strokeWidth={3}
                        opacity={op}
                      />
                    );
                  })}
                  {/* Smooth Translucent Gaussian Peak */}
                  <path
                    d="M 695,565 C 835,560 885,335 960,295 C 1035,335 1085,560 1225,565 Z"
                    fill={C.cyan}
                    fillOpacity={0.28}
                    stroke="#b5fbff"
                    strokeWidth={3.5}
                    style={{ filter: svgGlow(C.cyan, 14) }}
                  />
                  <path
                    d="M 800,565 C 885,562 918,395 960,360 C 1002,395 1035,562 1120,565 Z"
                    fill="#ffffff"
                    fillOpacity={0.34}
                    stroke="#ffffff"
                    strokeWidth={2}
                  />
                </g>
              )}

              {becBadgeIn > 0.01 && (
                <BadgeBox
                  x={960}
                  y={845}
                  text="BOSE-EINSTEIN CONDENSATE"
                  color={C.cyan}
                  fontSize={30}
                  icon="check"
                  alpha={becBadgeIn}
                />
              )}
            </g>
          )}
        </svg>

        {b3Label1Alpha > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: b3Label1Alpha, pointerEvents: "none" }}>
            <MinimalLabel x={960} y={84} text="THE QUANTUM TWIST" color={C.cyan} size={36} />
          </div>
        )}
        {b3Label2Alpha > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: b3Label2Alpha, pointerEvents: "none" }}>
            <MinimalLabel x={960} y={84} text="THE FIFTH STATE OF MATTER" color="#a8ffff" size={38} />
          </div>
        )}
      </StageBeat>

      {/* ===================== BEAT 4: Four Core Questions (One at a Time) ===================== */}
      <StageBeat frame={frame} from={fQ1 - 12} to={fNoMath - 4} fade={10}>
        <svg
          width={1920}
          height={1080}
          viewBox="0 0 1920 1080"
          style={{ position: "absolute", inset: 0 }}
        >
          {qCards.map((card, idx) => {
            if (card.alpha <= 0.01) return null;
            const w = 1120;
            const h = 360;
            const x0 = 960 - w / 2;
            const y0 = 510 - h / 2;
            return (
              <g
                key={card.num}
                opacity={card.alpha}
                transform={`translate(0, ${card.enterY})`}
              >
                <rect
                  x={x0}
                  y={y0}
                  width={w}
                  height={h}
                  rx={32}
                  fill="#071126"
                  fillOpacity={0.94}
                  stroke={card.color}
                  strokeWidth={2.8}
                  style={{ filter: svgGlow(card.color, 9) }}
                />

                {/* Distinct Custom SVG Icon on Left of Hero Card */}
                <g transform="translate(565, 510)">
                  <circle
                    cx={0}
                    cy={0}
                    r={86}
                    fill="#0b1a38"
                    stroke={card.color}
                    strokeOpacity={0.55}
                    strokeWidth={2.4}
                  />
                  {idx === 0 && (
                    <g transform="scale(1.38)">
                      <polygon
                        points="-24,-18 24,-18 24,18 -24,18"
                        fill="none"
                        stroke={C.cyan}
                        strokeWidth={2.5}
                      />
                      <SvgCross x={0} y={0} size={36} color={C.red} />
                    </g>
                  )}
                  {idx === 1 && (
                    <g transform="scale(1.38)">
                      <line x1={-40} y1={0} x2={-8} y2={0} stroke="#ff6b6b" strokeWidth={5} />
                      <circle cx={18} cy={0} r={14 + Math.sin(frame * 0.15) * 2.5} fill={C.cyan} />
                    </g>
                  )}
                  {idx === 2 && (
                    <g transform="scale(1.38)">
                      <rect x={-32} y={8} width={22} height={18} rx={4} fill="#5e729c" />
                      <circle cx={-21} cy={-4} r={7} fill="#9eb4e0" />
                      <rect x={6} y={8} width={28} height={18} rx={4} fill="#c084fc" />
                      <circle cx={20} cy={-4 + Math.sin(frame * 0.14) * 1.5} r={7} fill="#ffffff" />
                      <circle cx={20} cy={-20 + Math.sin(frame * 0.14 + 1) * 1.5} r={7} fill="#ffffff" />
                    </g>
                  )}
                  {idx === 3 && (
                    <g transform="scale(1.38)">
                      {[-24, -8, 8, 24].map((dx, lineIdx) => {
                        const amp = 26 + Math.sin(frame * 0.14 + lineIdx * 0.6) * 5;
                        return (
                          <line
                            key={dx}
                            x1={dx}
                            y1={-amp}
                            x2={dx}
                            y2={amp}
                            stroke={C.gold}
                            strokeWidth={4}
                            strokeLinecap="round"
                          />
                        );
                      })}
                    </g>
                  )}
                </g>

                <text
                  x={700}
                  y={438}
                  fontFamily={MONO}
                  fontSize={22}
                  fontWeight={800}
                  letterSpacing={2}
                  fill={card.color}
                >
                  QUESTION {card.num} OF 04  //  {card.title}
                </text>
                <text
                  x={700}
                  y={516}
                  fontFamily={INTER}
                  fontSize={44}
                  fontWeight={800}
                  fill={C.white}
                >
                  {card.line1}
                </text>
                <text
                  x={700}
                  y={574}
                  fontFamily={INTER}
                  fontSize={44}
                  fontWeight={800}
                  fill={C.white}
                >
                  {card.line2}
                </text>
              </g>
            );
          })}

          {/* Progress indicator across 4 questions */}
          <g transform="translate(0, 768)">
            {qCards.map((card, idx) => {
              const cx = 861 + idx * 66;
              const isActive = idx === activeQIdx;
              const isPast = idx < activeQIdx;
              return (
                <rect
                  key={card.num}
                  x={cx - (isActive ? 22 : 7)}
                  y={-5}
                  width={isActive ? 44 : 14}
                  height={10}
                  rx={5}
                  fill={isActive ? card.color : isPast ? "#4e70ad" : "#0b1733"}
                  fillOpacity={isActive ? 1 : isPast ? 0.68 : 0.85}
                  stroke={isActive ? card.color : "#1c3560"}
                  strokeWidth={isActive ? 0 : 1.5}
                  style={isActive ? { filter: svgGlow(card.color, 7) } : undefined}
                />
              );
            })}
          </g>
        </svg>

        {b4LabelAlpha > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: b4LabelAlpha, pointerEvents: "none" }}>
            <MinimalLabel x={960} y={84} text="FOUR QUESTIONS WE WILL ANSWER" color={C.cyan} size={36} />
          </div>
        )}
      </StageBeat>

      {/* ===================== BEAT 5: No Heavy Math -> 4 Simple Pictures ===================== */}
      <StageBeat frame={frame} from={fNoMath - 6} to={cue.len + 26} fade={10}>
        <svg
          width={1920}
          height={1080}
          viewBox="0 0 1920 1080"
          style={{ position: "absolute", inset: 0 }}
        >
          {/* Stage 5A: NO HEAVY MATH (Retires cleanly before fFourPics) */}
          {noMathAlpha > 0.01 && (
            <g opacity={noMathAlpha}>
              <rect
                x={460}
                y={380}
                width={1000}
                height={300}
                rx={28}
                fill="#071229"
                stroke={C.red}
                strokeWidth={3}
                style={{ filter: svgGlow(C.red, 10) }}
              />
              {/* Stylized wave equation block crossed clearly on left (never covering text) */}
              <g transform="translate(640, 530)">
                <rect x={-110} y={-72} width={220} height={144} rx={16} fill="#0d1b3a" stroke="#36558f" strokeWidth={2} />
                <path
                  d="M -78,0 Q -38,-42 0,0 T 78,0"
                  fill="none"
                  stroke="#7094cf"
                  strokeWidth={3.5}
                />
                <SvgCross x={0} y={0} size={110} color={C.red} />
              </g>
              <text
                x={1080}
                y={518}
                textAnchor="middle"
                fontFamily={MONO}
                fontSize={46}
                fontWeight={800}
                fill="#ffffff"
              >
                NO HEAVY MATH
              </text>
              <text
                x={1080}
                y={576}
                textAnchor="middle"
                fontFamily={INTER}
                fontSize={28}
                fill={C.dim}
              >
                Pure physical intuition first
              </text>
            </g>
          )}

          {/* Stage 5B: Four Simple Pictures (1: Pond Ripples, 2: Theater Seats, 3: Hailstorm, 4: Hot Soup) */}
          {[
            {
              alpha: pic1In,
              cx: 270,
              num: "01",
              title: "POND RIPPLES",
              sub1: "Cold atoms stretch",
              sub2: "and overlap as waves",
              color: C.cyan,
            },
            {
              alpha: pic2In,
              cx: 730,
              num: "02",
              title: "THEATER SEATS",
              sub1: "Strict one-per-seat",
              sub2: "vs. VIP pile-in rules",
              color: "#c084fc",
            },
            {
              alpha: pic3In,
              cx: 1190,
              num: "03",
              title: "HAILSTORM WIND",
              sub1: "Head-on laser photons",
              sub2: "brake flying atoms",
              color: "#ff6b6b",
            },
            {
              alpha: pic4In,
              cx: 1650,
              num: "04",
              title: "HOT SOUP",
              sub1: "Skimming fast atoms",
              sub2: "cools the survivors",
              color: C.gold,
            },
          ].map((pic, idx) => {
            const w = 400;
            const h = 470;
            const x0 = pic.cx - w / 2;
            const y0 = 300;
            const slotIn = easeOutCubic(
              ramp(frame, fFourPics - 4 + idx * 3, fFourPics + 10 + idx * 3, 0, 1),
            );
            const slotDimOpacity = slotIn * (1 - pic.alpha);
            const lift = (1 - pic.alpha) * 28;
            return (
              <g key={pic.num}>
                {/* Subtle spoiler-free numbered blueprint slot while awaiting spoken cue */}
                {slotDimOpacity > 0.01 && (
                  <g opacity={slotDimOpacity}>
                    <rect
                      x={x0}
                      y={y0}
                      width={w}
                      height={h}
                      rx={24}
                      fill="#060f23"
                      fillOpacity={0.58}
                      stroke={pic.color}
                      strokeOpacity={0.34}
                      strokeWidth={2}
                      strokeDasharray="10 8"
                    />
                    <circle
                      cx={pic.cx}
                      cy={445}
                      r={76}
                      fill="#081530"
                      fillOpacity={0.65}
                      stroke={pic.color}
                      strokeOpacity={0.22 + Math.sin(frame * 0.1 + idx) * 0.08}
                      strokeWidth={2}
                      strokeDasharray="8 8"
                    />
                    <text
                      x={pic.cx}
                      y={585}
                      textAnchor="middle"
                      fontFamily={MONO}
                      fontSize={18}
                      fontWeight={800}
                      letterSpacing={2}
                      fill={pic.color}
                      fillOpacity={0.65}
                    >
                      PICTURE {pic.num}
                    </text>
                    <rect
                      x={pic.cx - 90}
                      y={612}
                      width={180}
                      height={12}
                      rx={6}
                      fill="#16294f"
                    />
                    <rect
                      x={pic.cx - 115}
                      y={674}
                      width={230}
                      height={8}
                      rx={4}
                      fill="#112142"
                    />
                    <rect
                      x={pic.cx - 95}
                      y={704}
                      width={190}
                      height={8}
                      rx={4}
                      fill="#112142"
                    />
                  </g>
                )}

                {pic.alpha > 0.01 && (
                  <g opacity={pic.alpha} transform={`translate(0, ${lift})`}>
                <rect
                  x={x0}
                  y={y0}
                  width={w}
                  height={h}
                  rx={24}
                  fill="#071126"
                  fillOpacity={0.94}
                  stroke={pic.color}
                  strokeWidth={2.5}
                  style={{ filter: svgGlow(pic.color, 9) }}
                />

                {/* Icon Visual Zone */}
                <g transform={`translate(${pic.cx}, 445)`}>
                  <circle cx={0} cy={0} r={96} fill="#0b1b3a" stroke={pic.color} strokeOpacity={0.45} strokeWidth={2} />
                  {idx === 0 && (
                    <g>
                      {[0, 1, 2].map((k) => {
                        const r = 20 + ((k * 24 + frame * 0.9) % 70);
                        return (
                          <ellipse
                            key={k}
                            cx={0}
                            cy={4}
                            rx={r}
                            ry={r * 0.52}
                            fill="none"
                            stroke={C.cyan}
                            strokeWidth={2.8}
                            opacity={Math.max(0.15, 1 - (r - 20) / 70)}
                          />
                        );
                      })}
                      <circle cx={0} cy={4} r={7} fill="#ffffff" />
                    </g>
                  )}
                  {idx === 1 && (
                    <g>
                      <rect x={-52} y={14} width={34} height={24} rx={5} fill="#4b6294" />
                      <circle cx={-35} cy={0} r={9} fill="#9eb5e6" />
                      <rect x={14} y={14} width={40} height={24} rx={5} fill="#c084fc" />
                      {[0, 1, 2].map((s) => (
                        <circle key={s} cx={34} cy={-2 - s * 18} r={8.5} fill="#ffffff" />
                      ))}
                    </g>
                  )}
                  {idx === 2 && (
                    <g>
                      {[0, 1, 2, 3, 4].map((p) => {
                        const px = 48 - ((frame * 2.5 + p * 22) % 88);
                        const py = (p - 2) * 18;
                        return (
                          <g key={p}>
                            <line
                              x1={px + 4}
                              y1={py}
                              x2={px + 20}
                              y2={py}
                              stroke="#ff7373"
                              strokeOpacity={0.55}
                              strokeWidth={2.5}
                              strokeLinecap="round"
                            />
                            <circle cx={px} cy={py} r={5} fill="#ff7373" />
                          </g>
                        );
                      })}
                      <circle cx={-34} cy={0} r={16} fill={C.cyan} />
                      <SvgArrow x1={-6} y1={0} x2={-22} y2={0} color="#ff9f9f" width={3} head={8} />
                    </g>
                  )}
                  {idx === 3 && (
                    <g>
                      <path
                        d="M -60,6 Q 0,68 60,6 Z"
                        fill="#2d1e12"
                        stroke={C.gold}
                        strokeWidth={3}
                      />
                      {[-24, 0, 24].map((sx, k) => (
                        <path
                          key={k}
                          d={`M ${sx},-8 Q ${sx + Math.sin(frame * 0.14 + k) * 9},-30 ${sx},-52`}
                          fill="none"
                          stroke="#ffe19c"
                          strokeWidth={3}
                          strokeLinecap="round"
                        />
                      ))}
                    </g>
                  )}
                </g>

                <text
                  x={pic.cx}
                  y={585}
                  textAnchor="middle"
                  fontFamily={MONO}
                  fontSize={18}
                  fontWeight={800}
                  letterSpacing={2}
                  fill={pic.color}
                >
                  PICTURE {pic.num}
                </text>
                <text
                  x={pic.cx}
                  y={626}
                  textAnchor="middle"
                  fontFamily={MONO}
                  fontSize={27}
                  fontWeight={800}
                  fill="#ffffff"
                >
                  {pic.title}
                </text>
                <text
                  x={pic.cx}
                  y={678}
                  textAnchor="middle"
                  fontFamily={INTER}
                  fontSize={23}
                  fill={C.dim}
                >
                  {pic.sub1}
                </text>
                <text
                  x={pic.cx}
                  y={712}
                  textAnchor="middle"
                  fontFamily={INTER}
                  fontSize={23}
                  fill={C.dim}
                >
                  {pic.sub2}
                </text>
                  </g>
                )}
              </g>
            );
          })}
        </svg>

        {b5LabelAlpha > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: b5LabelAlpha, pointerEvents: "none" }}>
            <MinimalLabel x={960} y={84} text="FOUR EVERYDAY PICTURES" color={C.cyan} size={36} />
          </div>
        )}
      </StageBeat>
    </AbsoluteFill>
  );
};
