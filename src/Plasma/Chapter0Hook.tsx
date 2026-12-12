import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { C, INTER, MONO, svgGlow } from "../FiveHundredMileEmail/theme";
import { MinimalLabel } from "../CosmicSpeedLimit/ui";
import { makePlasmaCue } from "./timing";
import {
  BadgeBox,
  FactModelPill,
  KineticIllustration,
  StageBeat,
  SvgArrow,
  easeOutCubic,
  ramp,
} from "../SolarDarkMatter/visuals";

const cue = makePlasmaCue("ch0");

const SOLID_OFFSETS = [
  [-44, -44], [0, -44], [44, -44],
  [-44, 0], [0, 0], [44, 0],
  [-44, 44], [0, 44], [44, 44],
];

const LIQUID_DOTS = [
  { x0: -52, y0: -22, ph: 0.2 },
  { x0: -18, y0: -28, ph: 1.4 },
  { x0: 18, y0: -16, ph: 2.6 },
  { x0: 50, y0: -26, ph: 3.8 },
  { x0: -40, y0: 22, ph: 4.9 },
  { x0: -4, y0: 28, ph: 0.9 },
  { x0: 34, y0: 20, ph: 2.1 },
  { x0: 54, y0: 30, ph: 3.3 },
];

const GAS_DOTS = [
  { x0: -48, y0: -38, vx: 1.7, vy: 1.3 },
  { x0: 32, y0: -30, vx: -1.5, vy: 1.8 },
  { x0: -24, y0: 28, vx: 1.9, vy: -1.4 },
  { x0: 46, y0: 26, vx: -1.6, vy: -1.7 },
  { x0: 4, y0: -6, vx: 1.2, vy: 2.0 },
];

export const Chapter0Hook: React.FC = () => {
  const frame = useCurrentFrame();

  // Strictly monotonic cue anchors matching public/plasma/words.json (ch0)
  const fSolid = Math.max(20, cue("solid, liquid, and gas", -0.15));
  const fLiquid = Math.max(fSolid + 15, cue("liquid, and gas", -0.1));
  const fGas = Math.max(fLiquid + 18, cue("gas.", -0.12));
  const fIceMelts = Math.max(fGas + 40, cue("Ice melts into water", -0.15));
  const fWaterBoils = Math.max(fIceMelts + 40, cue("Water boils into steam", -0.15));
  const fFootnote = Math.max(fWaterBoils + 45, cue("tiny footnote", -0.18));
  const fFourthState = Math.max(fFootnote + 45, cue("fourth state called plasma", -0.15));
  const fNeonLasers = Math.max(fFourthState + 50, cue("neon signs and sci-fi lasers", -0.15));
  const fNeverTell = Math.max(fNeonLasers + 60, cue("most explanations never tell you", -0.2));
  const fStepOutside = Math.max(fNeverTell + 50, cue("Step outside Earth's thin shell", -0.18));
  const fFlip = Math.max(fStepOutside + 60, cue("flips upside down", -0.15));

  const fUniverse = Math.max(fFlip + 30, cue("Across the universe", -0.18));
  const fDarkEnergy = Math.max(fUniverse + 20, cue("dark energy makes up", -0.15));
  const f68 = Math.max(fDarkEnergy + 20, cue("sixty-eight percent", -0.12));
  const fDarkMatter = Math.max(f68 + 24, cue("dark matter twenty-seven", -0.15));
  const fOrdinary = Math.max(fDarkMatter + 40, cue("ordinary atomic matter", -0.15));
  const f5 = Math.max(fOrdinary + 40, cue("just five percent", -0.15));
  const fZoom = Math.max(f5 + 30, cue("Zoom in on that five percent", -0.18));
  const f99 = Math.max(fZoom + 120, cue("More than ninety-nine percent", -0.18));
  const fSolidRock = Math.max(f99 + 80, cue("solid rock, oceans, and air", -0.18));
  const fOceans = Math.max(fSolidRock + 18, cue("oceans, and air", -0.1));
  const fAir = Math.max(fOceans + 14, cue("and air in", -0.1));
  const fLess1 = Math.max(fAir + 40, cue("less than one percent", -0.18));

  const fTwist = Math.max(fLess1 + 45, cue("twist that catches almost everyone", -0.2));
  const fCandle = Math.max(fTwist + 60, cue("ordinary candle flame", -0.18));
  const fNotPlasma = Math.max(fCandle + 35, cue("not even true plasma", -0.15));
  const fNeonSign = Math.max(fNotPlasma + 40, cue("glowing glass sign", -0.18));
  const fBareHand = Math.max(fNeonSign + 30, cue("touch with your bare hand", -0.15));

  const fQ1 = Math.max(fBareHand + 50, cue("So what is plasma", -0.18));
  const fQ2 = Math.max(fQ1 + 35, cue("Why isn't it just hot gas", -0.18));
  const fQ3Start = Math.max(fQ2 + 45, cue("How can it sit", -0.18));
  const fCoolShop = Math.max(fQ3Start + 18, cue("cool in a shop window", -0.15));
  const fPowerSun = Math.max(fCoolShop + 30, cue("yet power the Sun", -0.15));
  const fQ4Start = Math.max(fPowerSun + 45, cue("how do engineers", -0.18));
  const f150M = Math.max(fQ4Start + 35, cue("one hundred fifty million degrees", -0.15));
  const fNoWall = Math.max(f150M + 45, cue("without touching a wall", -0.15));

  const fNoEq = Math.max(fNoWall + 40, cue("No equations", -0.15));
  const fNoJargon = Math.max(fNoEq + 18, cue("No heavy jargon", -0.12));
  const fFourIdeas = Math.max(fNoJargon + 20, cue("Just four simple ideas", -0.15));
  const fBilliard = Math.max(fFourIdeas + 45, cue("billiard table", -0.15));
  const fCrowded = Math.max(fBilliard + 24, cue("crowded room", -0.15));
  const fPingPong = Math.max(fCrowded + 24, cue("ping-pong ball", -0.15));
  const fBeads = Math.max(fPingPong + 24, cue("beads on a wire", -0.15));

  // ---------------- BEAT 1 ANIMATION PROGRESS ----------------
  const bookAlpha = ramp(frame, 6, 28, 0, 1);
  const solidAlpha = ramp(frame, fSolid, fSolid + 14, 0, 1);
  const liquidAlpha = ramp(frame, fLiquid, fLiquid + 14, 0, 1);
  const gasAlpha = ramp(frame, fGas, fGas + 14, 0, 1);
  const iceMeltAlpha = ramp(frame, fIceMelts, fIceMelts + 16, 0, 1);
  const boilAlpha = ramp(frame, fWaterBoils, fWaterBoils + 16, 0, 1);
  const footAlpha = ramp(frame, fFootnote, fFootnote + 18, 0, 1);
  const fourthGlow = easeOutCubic(ramp(frame, fFourthState, fFourthState + 20, 0, 1));
  const neonLaserAlpha = ramp(frame, fNeonLasers, fNeonLasers + 18, 0, 1);
  const warnPulse = ramp(frame, fNeverTell, fNeverTell + 20, 0, 1);
  const horizonAlpha = ramp(frame, fStepOutside, fStepOutside + 28, 0, 1);
  const flipProg = easeOutCubic(ramp(frame, fFlip, fFlip + 28, 0, 1));
  const flipAngle = flipProg * 180;
  const flipShock = ramp(frame, fFlip + 8, fFlip + 32, 0, 1);

  // Beat 1 label crossfade (outside SVG)
  const b1Label1Alpha =
    ramp(frame, 14, 28, 0, 1) * ramp(frame, fStepOutside - 8, fStepOutside + 4, 1, 0);
  const b1Label2Alpha =
    ramp(frame, fStepOutside + 4, fStepOutside + 20, 0, 1) *
    ramp(frame, fUniverse - 12, fUniverse, 1, 0);

  // ---------------- BEAT 2 ANIMATION PROGRESS ----------------
  const stage2AOut = ramp(frame, fZoom - 10, fZoom + 2, 1, 0);
  const budgetAlpha = ramp(frame, fUniverse, fUniverse + 18, 0, 1) * stage2AOut;
  const deFill = easeOutCubic(ramp(frame, fDarkEnergy, f68 + 16, 0, 1));
  const deLabelAlpha = ramp(frame, f68, f68 + 14, 0, 1);
  const dmFill = easeOutCubic(ramp(frame, fDarkMatter, fDarkMatter + 26, 0, 1));
  const omFill = easeOutCubic(ramp(frame, fOrdinary, f5 + 14, 0, 1));
  const omLabelAlpha = ramp(frame, f5, f5 + 14, 0, 1);

  const stage2BIn = easeOutCubic(ramp(frame, fZoom, fZoom + 24, 0, 1));
  const webBgAlpha = ramp(frame, f99 - 6, f99 + 24, 0, 0.56);
  const ringSweep = easeOutCubic(ramp(frame, f99, f99 + 36, 0, 1));
  const ringTextAlpha = ramp(frame, f99 + 6, f99 + 24, 0, 1);
  const trioShift = easeOutCubic(ramp(frame, fSolidRock, fSolidRock + 26, 0, 1));
  const rockAlpha = ramp(frame, fSolidRock + 6, fSolidRock + 20, 0, 1);
  const oceanAlpha = ramp(frame, fOceans, fOceans + 14, 0, 1);
  const airAlpha = ramp(frame, fAir, fAir + 14, 0, 1);
  const less1Alpha = ramp(frame, fLess1, fLess1 + 20, 0, 1);
  const b2Label2Alpha =
    ramp(frame, f99 + 8, f99 + 24, 0, 1) * ramp(frame, fTwist - 12, fTwist, 1, 0);

  // ---------------- BEAT 3 ANIMATION PROGRESS ----------------
  const teaserCardAlpha =
    ramp(frame, fTwist, fTwist + 18, 0, 1) * ramp(frame, fCandle - 12, fCandle - 1, 1, 0);
  const candleEnter = easeOutCubic(ramp(frame, fCandle, fCandle + 20, 0, 1));
  const notPlasmaAlpha = easeOutCubic(ramp(frame, fNotPlasma, fNotPlasma + 18, 0, 1));
  const splitShift = easeOutCubic(ramp(frame, fNeonSign, fNeonSign + 26, 0, 1));
  const neonCardAlpha = easeOutCubic(ramp(frame, fNeonSign + 4, fNeonSign + 22, 0, 1));
  const handReachAlpha = easeOutCubic(ramp(frame, fBareHand, fBareHand + 20, 0, 1));
  const b3LabelAlpha =
    ramp(frame, fCandle, fCandle + 16, 0, 1) * ramp(frame, fQ1 - 12, fQ1, 1, 0);

  // ---------------- BEAT 4 ANIMATION PROGRESS ----------------
  const s4AOut = ramp(frame, fQ3Start - 12, fQ3Start - 1, 1, 0);
  const q1In = easeOutCubic(ramp(frame, fQ1, fQ1 + 18, 0, 1));
  const q2Shift = easeOutCubic(ramp(frame, fQ2, fQ2 + 22, 0, 1));
  const q2In = easeOutCubic(ramp(frame, fQ2 + 4, fQ2 + 20, 0, 1));

  const s4BOut = ramp(frame, fQ4Start - 12, fQ4Start - 1, 1, 0);
  const coolSideIn = easeOutCubic(ramp(frame, fCoolShop, fCoolShop + 20, 0, 1));
  const sunSideIn = easeOutCubic(ramp(frame, fPowerSun, fPowerSun + 20, 0, 1));
  const b4BLabelAlpha =
    ramp(frame, fCoolShop, fCoolShop + 16, 0, 1) * ramp(frame, fQ4Start - 12, fQ4Start - 1, 1, 0);

  const tokamakWallIn = easeOutCubic(ramp(frame, fQ4Start, fQ4Start + 22, 0, 1));
  const plasmaIgnite = easeOutCubic(ramp(frame, f150M, f150M + 28, 0, 1));
  const noWallIn = easeOutCubic(ramp(frame, fNoWall, fNoWall + 22, 0, 1));
  const atomBreakBg = ramp(frame, fQ4Start, fQ4Start + 26, 0, 0.28);
  const b4CLabelAlpha =
    ramp(frame, fQ4Start + 4, fQ4Start + 20, 0, 1) * ramp(frame, fNoEq - 12, fNoEq - 1, 1, 0);

  // ---------------- BEAT 5 ANIMATION PROGRESS ----------------
  const s5AOut = ramp(frame, fFourIdeas - 12, fFourIdeas - 1, 1, 0);
  const noEqIn = easeOutCubic(ramp(frame, fNoEq, fNoEq + 14, 0, 1));
  const noEqSlide = easeOutCubic(ramp(frame, fNoJargon, fNoJargon + 18, 0, 1));
  const noJargonIn = easeOutCubic(ramp(frame, fNoJargon + 2, fNoJargon + 16, 0, 1));

  const fourHeaderAlpha = ramp(frame, fFourIdeas, fFourIdeas + 18, 0, 1);
  const cardBilliardIn = easeOutCubic(ramp(frame, fBilliard, fBilliard + 16, 0, 1));
  const cardCrowdedIn = easeOutCubic(ramp(frame, fCrowded, fCrowded + 16, 0, 1));
  const cardPingPongIn = easeOutCubic(ramp(frame, fPingPong, fPingPong + 16, 0, 1));
  const cardBeadsIn = easeOutCubic(ramp(frame, fBeads, fBeads + 16, 0, 1));

  // Computed geometry helpers for Beat 2B & Beat 3
  const donutCx = interpolate(trioShift, [0, 1], [960, 480]);
  const donutCy = 540;
  const donutScale = interpolate(trioShift, [0, 1], [1.0, 0.8]);
  const arcR = 235;
  const arcCirc = 2 * Math.PI * arcR;
  const arcTarget = arcCirc * 0.99;

  const candleCardCx = interpolate(splitShift, [0, 1], [960, 540]);

  return (
    <AbsoluteFill>
      {/* ===================== BEAT 1: School Textbook -> Horizon Flip ===================== */}
      <StageBeat frame={frame} from={0} to={fUniverse + 8} fade={10}>
        {horizonAlpha > 0.01 && (
          <KineticIllustration
            src="plasma/media/ch0-earth-horizon.jpg"
            alpha={horizonAlpha * 0.72}
            progress={ramp(frame, fStepOutside, fUniverse + 8, 0, 1)}
            zoomFrom={1.0}
            zoomTo={1.08}
            panYFrom={10}
            panYTo={-8}
            tintOpacity={0.28}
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
              id="ch0_book_bg"
              gradientUnits="userSpaceOnUse"
              x1={380}
              y1={200}
              x2={1540}
              y2={900}
            >
              <stop offset="0%" stopColor="#091532" />
              <stop offset="100%" stopColor="#050b1c" />
            </linearGradient>
            <linearGradient
              id="ch0_plasma_foot"
              gradientUnits="userSpaceOnUse"
              x1={440}
              y1={665}
              x2={1480}
              y2={820}
            >
              <stop offset="0%" stopColor="#2a0d3d" />
              <stop offset="100%" stopColor="#0c1e44" />
            </linearGradient>
          </defs>

          <g
            transform={`translate(960, 535) rotate(${flipAngle}) translate(-960, -535)`}
            opacity={bookAlpha}
          >
            {/* Dark Textbook Card Shell */}
            <rect
              x={380}
              y={195}
              width={1160}
              height={680}
              rx={26}
              fill="url(#ch0_book_bg)"
              stroke={warnPulse > 0.1 ? "#ff68c4" : "#27477a"}
              strokeOpacity={0.9}
              strokeWidth={warnPulse > 0.1 ? 3.5 : 2.2}
              style={{
                filter: warnPulse > 0.1 ? svgGlow("#ff68c4", 12) : undefined,
              }}
            />
            <rect
              x={396}
              y={211}
              width={1128}
              height={648}
              rx={18}
              fill="none"
              stroke="#1b325c"
              strokeWidth={1.2}
            />

            {flipAngle < 90 ? (
              <g>
                <text
                  x={960}
                  y={264}
                  textAnchor="middle"
                  fontFamily={MONO}
                  fontSize={24}
                  fontWeight={800}
                  letterSpacing={2.5}
                  fill="#8fb4ec"
                >
                  SCIENCE 101 // STATES OF MATTER
                </text>

                {/* BOX 1: SOLID */}
                <g opacity={solidAlpha}>
                  <rect
                    x={445}
                    y={305}
                    width={250}
                    height={250}
                    rx={18}
                    fill="#07152e"
                    stroke={C.cyan}
                    strokeWidth={2.5}
                    style={{ filter: svgGlow(C.cyan, 8) }}
                  />
                  <g transform="translate(570, 412)">
                    {SOLID_OFFSETS.map(([dx, dy], idx) => (
                      <circle
                        key={idx}
                        cx={dx + Math.sin(frame * 0.28 + idx) * 1.4}
                        cy={dy + Math.cos(frame * 0.25 + idx) * 1.4}
                        r={10}
                        fill={C.cyan}
                        opacity={0.92}
                      />
                    ))}
                  </g>
                  <text
                    x={570}
                    y={522}
                    textAnchor="middle"
                    fontFamily={MONO}
                    fontSize={26}
                    fontWeight={800}
                    letterSpacing={1.8}
                    fill={C.cyan}
                  >
                    SOLID
                  </text>
                </g>

                {/* Arrow 1: ICE -> WATER */}
                <g opacity={iceMeltAlpha}>
                  <SvgArrow x1={708} y1={430} x2={820} y2={430} color="#5aa8ff" width={3.5} head={12} />
                  <text
                    x={764}
                    y={395}
                    textAnchor="middle"
                    fontFamily={MONO}
                    fontSize={16}
                    fontWeight={800}
                    letterSpacing={1}
                    fill="#78c4ff"
                  >
                    MELT
                  </text>
                  <text
                    x={764}
                    y={472}
                    textAnchor="middle"
                    fontFamily={INTER}
                    fontSize={15}
                    fontWeight={600}
                    fill={C.dim}
                  >
                    Ice to Water
                  </text>
                </g>

                {/* BOX 2: LIQUID */}
                <g opacity={liquidAlpha}>
                  <rect
                    x={835}
                    y={305}
                    width={250}
                    height={250}
                    rx={18}
                    fill="#081633"
                    stroke="#5aa8ff"
                    strokeWidth={2.5}
                    style={{ filter: svgGlow("#5aa8ff", 8) }}
                  />
                  <g transform="translate(960, 412)">
                    <path
                      d={`M -84,8 Q -42,${-2 + Math.sin(frame * 0.14) * 6} 0,8 T 84,8 L 84,66 L -84,66 Z`}
                      fill="#2164c7"
                      fillOpacity={0.32}
                    />
                    {LIQUID_DOTS.map((d, idx) => (
                      <circle
                        key={idx}
                        cx={d.x0 + Math.sin(frame * 0.08 + d.ph) * 9}
                        cy={d.y0 + Math.cos(frame * 0.09 + d.ph) * 7}
                        r={8.5}
                        fill="#68b8ff"
                        opacity={0.9}
                      />
                    ))}
                  </g>
                  <text
                    x={960}
                    y={522}
                    textAnchor="middle"
                    fontFamily={MONO}
                    fontSize={26}
                    fontWeight={800}
                    letterSpacing={1.8}
                    fill="#68b8ff"
                  >
                    LIQUID
                  </text>
                </g>

                {/* Arrow 2: WATER -> STEAM */}
                <g opacity={boilAlpha}>
                  <SvgArrow x1={1098} y1={430} x2={1210} y2={430} color={C.gold} width={3.5} head={12} />
                  <text
                    x={1154}
                    y={395}
                    textAnchor="middle"
                    fontFamily={MONO}
                    fontSize={16}
                    fontWeight={800}
                    letterSpacing={1}
                    fill={C.gold}
                  >
                    BOIL
                  </text>
                  <text
                    x={1154}
                    y={472}
                    textAnchor="middle"
                    fontFamily={INTER}
                    fontSize={15}
                    fontWeight={600}
                    fill={C.dim}
                  >
                    Water to Steam
                  </text>
                </g>

                {/* BOX 3: GAS */}
                <g opacity={gasAlpha}>
                  <rect
                    x={1225}
                    y={305}
                    width={250}
                    height={250}
                    rx={18}
                    fill="#141328"
                    stroke={C.gold}
                    strokeWidth={2.5}
                    style={{ filter: svgGlow(C.gold, 8) }}
                  />
                  <g transform="translate(1350, 412)">
                    {GAS_DOTS.map((d, idx) => {
                      const bx = Math.sin(frame * 0.085 * d.vx + idx * 1.7) * 72;
                      const by = Math.cos(frame * 0.095 * d.vy + idx * 2.1) * 44;
                      return (
                        <circle
                          key={idx}
                          cx={bx}
                          cy={by}
                          r={8.5}
                          fill={C.gold}
                          opacity={0.92}
                        />
                      );
                    })}
                  </g>
                  <text
                    x={1350}
                    y={522}
                    textAnchor="middle"
                    fontFamily={MONO}
                    fontSize={26}
                    fontWeight={800}
                    letterSpacing={1.8}
                    fill={C.gold}
                  >
                    GAS
                  </text>
                </g>

                {/* TINY FOOTNOTE BAR */}
                <g opacity={footAlpha}>
                  <rect
                    x={445}
                    y={605}
                    width={1030}
                    height={195}
                    rx={16}
                    fill={fourthGlow > 0.05 ? "url(#ch0_plasma_foot)" : "#060e21"}
                    stroke={fourthGlow > 0.05 ? "#e85dff" : "#3a568a"}
                    strokeWidth={fourthGlow > 0.05 ? 2.8 : 1.8}
                    strokeDasharray={fourthGlow > 0.5 ? undefined : "8 6"}
                    style={{
                      filter: fourthGlow > 0.1 ? svgGlow("#e85dff", 10) : undefined,
                    }}
                  />
                  <text
                    x={480}
                    y={652}
                    fontFamily={MONO}
                    fontSize={18}
                    fontWeight={700}
                    letterSpacing={1.5}
                    fill="#95b4e8"
                  >
                    FOOTNOTE (USUALLY SKIPPED IN CLASS)
                  </text>

                  {/* 4. PLASMA highlight */}
                  <g opacity={fourthGlow}>
                    <rect
                      x={480}
                      y={678}
                      width={310}
                      height={84}
                      rx={14}
                      fill="#2c0b46"
                      stroke="#ff68e8"
                      strokeWidth={2.5}
                    />
                    <text
                      x={635}
                      y={731}
                      textAnchor="middle"
                      fontFamily={MONO}
                      fontSize={32}
                      fontWeight={800}
                      letterSpacing={1.8}
                      fill="#ff84f2"
                    >
                      4. PLASMA
                    </text>
                  </g>

                  {/* Neon sign + sci-fi laser icons */}
                  <g opacity={neonLaserAlpha}>
                    {/* Mini Neon Sign Pill */}
                    <g transform="translate(975, 720)">
                      <rect
                        x={-145}
                        y={-40}
                        width={290}
                        height={80}
                        rx={14}
                        fill="#100b26"
                        stroke="#ff6a3d"
                        strokeWidth={2}
                      />
                      <path
                        d="M -110,-6 C -90,-24 -70,12 -50,-6 C -30,-24 -10,12 10,-6"
                        fill="none"
                        stroke="#ff5e3a"
                        strokeWidth={4.5}
                        strokeLinecap="round"
                        style={{ filter: svgGlow("#ff5e3a", 8) }}
                      />
                      <text
                        x={78}
                        y={6}
                        textAnchor="middle"
                        fontFamily={MONO}
                        fontSize={18}
                        fontWeight={800}
                        fill="#ff8f6b"
                      >
                        NEON SIGNS
                      </text>
                    </g>

                    {/* Mini Sci-Fi Laser Pill */}
                    <g transform="translate(1295, 720)">
                      <rect
                        x={-145}
                        y={-40}
                        width={290}
                        height={80}
                        rx={14}
                        fill="#09162e"
                        stroke={C.cyan}
                        strokeWidth={2}
                      />
                      <line
                        x1={-112}
                        y1={0}
                        x2={-36}
                        y2={0}
                        stroke={C.cyan}
                        strokeWidth={4}
                        style={{ filter: svgGlow(C.cyan, 10) }}
                      />
                      <circle cx={-36} cy={0} r={6} fill="#ffffff" />
                      <text
                        x={65}
                        y={6}
                        textAnchor="middle"
                        fontFamily={MONO}
                        fontSize={18}
                        fontWeight={800}
                        fill={C.cyan}
                      >
                        SCI-FI LASERS
                      </text>
                    </g>
                  </g>
                </g>
              </g>
            ) : (
              /* Back side when flipped upside down */
              <g transform="translate(960, 535) rotate(180) translate(-960, -535)">
                <text
                  x={960}
                  y={510}
                  textAnchor="middle"
                  fontFamily={MONO}
                  fontSize={74}
                  fontWeight={800}
                  fill="#ff68e8"
                  style={{ filter: svgGlow("#ff68e8", 12) }}
                >
                  UPSIDE DOWN
                </text>
                <text
                  x={960}
                  y={580}
                  textAnchor="middle"
                  fontFamily={INTER}
                  fontSize={30}
                  fontWeight={600}
                  fill={C.cyan}
                >
                  Earth's cool air hides what builds the universe
                </text>
              </g>
            )}
          </g>

          {/* Shockwave Ring on Flip */}
          {flipShock > 0.01 && flipShock < 0.99 && (
            <circle
              cx={960}
              cy={535}
              r={180 + flipShock * 540}
              fill="none"
              stroke={C.cyan}
              strokeWidth={4 * (1 - flipShock)}
              opacity={(1 - flipShock) * 0.85}
            />
          )}
        </svg>

        {/* MinimalLabel OUTSIDE and AFTER SVG */}
        {b1Label1Alpha > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: b1Label1Alpha, pointerEvents: "none" }}>
            <MinimalLabel
              x={960}
              y={74}
              text="THE TEXTBOOK PICTURE"
              color={C.cyan}
              size={34}
            />
          </div>
        )}
        {b1Label2Alpha > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: b1Label2Alpha, pointerEvents: "none" }}>
            <MinimalLabel
              x={960}
              y={74}
              text="BEYOND EARTH'S ATMOSPHERE"
              color="#ff7ae5"
              size={36}
            />
          </div>
        )}
      </StageBeat>

      {/* ===================== BEAT 2: Cosmic Matter Budget -> >99% Plasma Dominance ===================== */}
      <StageBeat frame={frame} from={fUniverse - 6} to={fTwist - 4} fade={10}>
        {webBgAlpha > 0.01 && (
          <KineticIllustration
            src="plasma/media/ch0-cosmic-plasma-web.jpg"
            alpha={webBgAlpha}
            progress={ramp(frame, fZoom, fTwist, 0, 1)}
            zoomFrom={1.0}
            zoomTo={1.09}
            panXFrom={-10}
            panXTo={10}
            tintOpacity={0.34}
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
              id="ch0_plasma_arc"
              gradientUnits="userSpaceOnUse"
              x1={donutCx - arcR}
              y1={donutCy - arcR}
              x2={donutCx + arcR}
              y2={donutCy + arcR}
            >
              <stop offset="0%" stopColor="#ff5ce8" />
              <stop offset="100%" stopColor={C.cyan} />
            </linearGradient>
          </defs>

          {/* STAGE 2A: Cosmic Budget Horizontal Bar (Retires cleanly at fZoom) */}
          {budgetAlpha > 0.01 && (
            <g opacity={budgetAlpha}>
              <FactModelPill kind="fact" x={960} y={136} alpha={budgetAlpha} />

              {/* Bar Container */}
              <rect
                x={210}
                y={415}
                width={1500}
                height={150}
                rx={18}
                fill="#071024"
                stroke="#2b4a7a"
                strokeWidth={2.5}
              />

              {/* 68% Dark Energy */}
              {deFill > 0.01 && (
                <g>
                  <rect
                    x={210}
                    y={415}
                    width={1020 * deFill}
                    height={150}
                    rx={16}
                    fill="#4c2ec9"
                    fillOpacity={0.78}
                    stroke="#8f75ff"
                    strokeWidth={2}
                  />
                  <g opacity={deLabelAlpha}>
                    <text
                      x={720}
                      y={484}
                      textAnchor="middle"
                      fontFamily={MONO}
                      fontSize={44}
                      fontWeight={800}
                      fill="#ffffff"
                    >
                      68%
                    </text>
                    <text
                      x={720}
                      y={526}
                      textAnchor="middle"
                      fontFamily={MONO}
                      fontSize={22}
                      fontWeight={700}
                      letterSpacing={1.4}
                      fill="#d6ccff"
                    >
                      DARK ENERGY
                    </text>
                  </g>
                </g>
              )}

              {/* 27% Dark Matter */}
              {dmFill > 0.01 && (
                <g>
                  <rect
                    x={1230}
                    y={415}
                    width={405 * dmFill}
                    height={150}
                    fill="#1f53a6"
                    fillOpacity={0.85}
                    stroke="#61a5ff"
                    strokeWidth={2}
                  />
                  {dmFill > 0.65 && (
                    <g opacity={Math.max(0, Math.min(1, (dmFill - 0.65) / 0.35))}>
                      <text
                        x={1432}
                        y={484}
                        textAnchor="middle"
                        fontFamily={MONO}
                        fontSize={38}
                        fontWeight={800}
                        fill="#ffffff"
                      >
                        27%
                      </text>
                      <text
                        x={1432}
                        y={524}
                        textAnchor="middle"
                        fontFamily={MONO}
                        fontSize={19}
                        fontWeight={700}
                        letterSpacing={1.2}
                        fill="#b8d9ff"
                      >
                        DARK MATTER
                      </text>
                    </g>
                  )}
                </g>
              )}

              {/* 5% Ordinary Atomic Matter */}
              {omFill > 0.01 && (
                <g>
                  <rect
                    x={1635}
                    y={415}
                    width={75 * omFill}
                    height={150}
                    rx={8}
                    fill={C.cyan}
                    fillOpacity={0.92}
                    stroke="#ffffff"
                    strokeWidth={2.5}
                    style={{ filter: svgGlow(C.cyan, 14) }}
                  />
                  <g opacity={omLabelAlpha}>
                    <SvgArrow
                      x1={1540}
                      y1={322}
                      x2={1668}
                      y2={402}
                      color={C.cyan}
                      width={3}
                      head={11}
                    />
                    <rect
                      x={1285}
                      y={245}
                      width={425}
                      height={74}
                      rx={14}
                      fill="#061630"
                      stroke={C.cyan}
                      strokeWidth={2.5}
                      style={{ filter: svgGlow(C.cyan, 10) }}
                    />
                    <text
                      x={1498}
                      y={291}
                      textAnchor="middle"
                      fontFamily={MONO}
                      fontSize={22}
                      fontWeight={800}
                      letterSpacing={1.2}
                      fill={C.cyan}
                    >
                      5% ORDINARY MATTER
                    </text>
                  </g>
                </g>
              )}
            </g>
          )}

          {/* STAGE 2B: Zoom Into the 5% -> >99% Plasma vs <1% Earth Matter */}
          {stage2BIn > 0.01 && (
            <g opacity={stage2BIn}>
              <g
                transform={`translate(${donutCx}, ${donutCy}) scale(${donutScale})`}
              >
                {/* Background track */}
                <circle
                  cx={0}
                  cy={0}
                  r={arcR}
                  fill="#050b1c"
                  fillOpacity={0.78}
                  stroke="#1f345d"
                  strokeWidth={36}
                />

                {/* Orbiting icons on initial zoom before >99% sweeps */}
                <g opacity={1 - ringSweep * 0.35}>
                  <circle cx={-235} cy={0} r={14} fill="#5aa8ff" />
                  <circle cx={235} cy={0} r={16} fill={C.gold} style={{ filter: svgGlow(C.gold, 8) }} />
                  <ellipse cx={0} cy={-235} rx={26} ry={12} fill="#ff7ee8" fillOpacity={0.75} />
                  <ellipse cx={0} cy={235} rx={28} ry={11} fill={C.cyan} fillOpacity={0.65} />
                </g>

                {/* >99% Plasma Arc */}
                {ringSweep > 0.01 && (
                  <circle
                    cx={0}
                    cy={0}
                    r={arcR}
                    fill="none"
                    stroke="url(#ch0_plasma_arc)"
                    strokeWidth={36}
                    strokeDasharray={`${(arcTarget * ringSweep).toFixed(1)} ${arcCirc.toFixed(1)}`}
                    transform="rotate(-84)"
                    strokeLinecap="round"
                    style={{ filter: svgGlow("#ff5ce8", 14) }}
                  />
                )}

                {/* Tiny <1% Gold Sliver at top-right gap */}
                {less1Alpha > 0.01 && (
                  <circle
                    cx={0}
                    cy={0}
                    r={arcR}
                    fill="none"
                    stroke={C.gold}
                    strokeWidth={36}
                    strokeDasharray={`15 ${arcCirc.toFixed(1)}`}
                    transform="rotate(-90)"
                    opacity={less1Alpha}
                    style={{ filter: svgGlow(C.gold, 10) }}
                  />
                )}

                {/* Center Readout */}
                <g opacity={ringTextAlpha}>
                  <text
                    x={0}
                    y={14}
                    textAnchor="middle"
                    fontFamily={MONO}
                    fontSize={94}
                    fontWeight={800}
                    fill="#ffffff"
                    style={{ filter: svgGlow("#ff5ce8", 12) }}
                  >
                    {">99%"}
                  </text>
                  <text
                    x={0}
                    y={68}
                    textAnchor="middle"
                    fontFamily={MONO}
                    fontSize={30}
                    fontWeight={800}
                    letterSpacing={3.5}
                    fill={C.cyan}
                  >
                    PLASMA
                  </text>
                </g>
              </g>

              {/* Right Trio Card: Solid Rock + Oceans + Air < 1% */}
              {trioShift > 0.05 && (
                <g opacity={trioShift}>
                  {/* Leader line from <1% sliver to card */}
                  <path
                    d={`M ${(donutCx + 14).toFixed(0)},${(donutCy - arcR * donutScale).toFixed(0)} Q 760,260 910,330`}
                    fill="none"
                    stroke={C.gold}
                    strokeWidth={3}
                    strokeDasharray="8 6"
                  />

                  <rect
                    x={915}
                    y={235}
                    width={760}
                    height={610}
                    rx={24}
                    fill="#071024"
                    fillOpacity={0.94}
                    stroke="#2d4c7d"
                    strokeWidth={2.5}
                  />
                  <text
                    x={1295}
                    y={292}
                    textAnchor="middle"
                    fontFamily={MONO}
                    fontSize={23}
                    fontWeight={800}
                    letterSpacing={2}
                    fill={C.gold}
                  >
                    EVERYTHING ELSE COMBINED
                  </text>

                  {/* Row 1: Solid Rock */}
                  <g opacity={rockAlpha} transform="translate(970, 345)">
                    <rect width={650} height={106} rx={16} fill="#0c1836" stroke="#365c96" strokeWidth={2} />
                    <polygon points="56,28 84,42 74,76 38,76 28,42" fill="#708cb8" stroke={C.cyan} strokeWidth={2} />
                    <text x={125} y={62} fontFamily={MONO} fontSize={28} fontWeight={800} fill="#eef5ff">
                      SOLID ROCK
                    </text>
                  </g>

                  {/* Row 2: Oceans */}
                  <g opacity={oceanAlpha} transform="translate(970, 472)">
                    <rect width={650} height={106} rx={16} fill="#0c1836" stroke="#365c96" strokeWidth={2} />
                    <path
                      d="M 28,46 Q 42,36 56,46 T 84,46 M 28,64 Q 42,54 56,64 T 84,64"
                      fill="none"
                      stroke="#5aa8ff"
                      strokeWidth={4}
                      strokeLinecap="round"
                    />
                    <text x={125} y={62} fontFamily={MONO} fontSize={28} fontWeight={800} fill="#eef5ff">
                      LIQUID OCEANS
                    </text>
                  </g>

                  {/* Row 3: Air */}
                  <g opacity={airAlpha} transform="translate(970, 599)">
                    <rect width={650} height={106} rx={16} fill="#0c1836" stroke="#365c96" strokeWidth={2} />
                    <path
                      d="M 28,44 L 74,44 A 8,8 0 1 0 74,30 M 28,64 L 82,64"
                      fill="none"
                      stroke="#95dcff"
                      strokeWidth={4}
                      strokeLinecap="round"
                    />
                    <text x={125} y={62} fontFamily={MONO} fontSize={28} fontWeight={800} fill="#eef5ff">
                      COOL GAS &amp; AIR
                    </text>
                  </g>

                  <BadgeBox
                    x={1295}
                    y={778}
                    text="< 1% OF VISIBLE COSMOS"
                    color={C.gold}
                    fontSize={24}
                    icon="lock"
                    alpha={less1Alpha}
                  />
                </g>
              )}
            </g>
          )}
        </svg>

        {/* Beat 2 MinimalLabels OUTSIDE and AFTER SVG */}
        {budgetAlpha > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: budgetAlpha, pointerEvents: "none" }}>
            <MinimalLabel
              x={960}
              y={70}
              text="THE COSMIC MATTER BUDGET"
              color="#c8d8ff"
              size={34}
            />
          </div>
        )}
        {b2Label2Alpha > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: b2Label2Alpha, pointerEvents: "none" }}>
            <MinimalLabel
              x={960}
              y={74}
              text="OF ALL ORDINARY VISIBLE MATTER"
              color={C.cyan}
              size={36}
            />
          </div>
        )}
      </StageBeat>

      {/* ===================== BEAT 3: The Two Surprising Twists (Candle vs Neon Sign) ===================== */}
      <StageBeat frame={frame} from={fTwist - 6} to={fQ1 - 4} fade={10}>
        <svg
          width={1920}
          height={1080}
          viewBox="0 0 1920 1080"
          style={{ position: "absolute", inset: 0 }}
        >
          <defs>
            <radialGradient
              id="ch0_flame_glow"
              gradientUnits="userSpaceOnUse"
              cx={candleCardCx}
              cy={420}
              r={150}
            >
              <stop offset="0%" stopColor="#ffbe3b" stopOpacity={0.42} />
              <stop offset="100%" stopColor="#ff5500" stopOpacity={0} />
            </radialGradient>
            <radialGradient
              id="ch0_neon_glow"
              gradientUnits="userSpaceOnUse"
              cx={1380}
              cy={450}
              r={190}
            >
              <stop offset="0%" stopColor="#ff542e" stopOpacity={0.38} />
              <stop offset="100%" stopColor="#ff2200" stopOpacity={0} />
            </radialGradient>
          </defs>

          {/* Stage 3A: Teaser Card (retires cleanly to 0 before fCandle) */}
          {teaserCardAlpha > 0.01 && (
            <g opacity={teaserCardAlpha}>
              <rect
                x={460}
                y={375}
                width={1000}
                height={320}
                rx={26}
                fill="#091126"
                stroke="#ff9e3b"
                strokeWidth={3}
                style={{ filter: svgGlow("#ff9e3b", 12) }}
              />
              <text
                x={960}
                y={495}
                textAnchor="middle"
                fontFamily={MONO}
                fontSize={46}
                fontWeight={800}
                letterSpacing={2}
                fill="#ffb347"
              >
                THE SURPRISING TWIST
              </text>
              <text
                x={960}
                y={575}
                textAnchor="middle"
                fontFamily={INTER}
                fontSize={32}
                fontWeight={500}
                fill="#dce8ff"
              >
                What looks like plasma is not, and what feels cool is.
              </text>
            </g>
          )}

          {/* Stage 3B Left/Center: Candle Flame Card */}
          {candleEnter > 0.01 && (
            <g opacity={candleEnter}>
              <rect
                x={candleCardCx - 280}
                y={220}
                width={560}
                height={620}
                rx={24}
                fill="#071024"
                stroke={notPlasmaAlpha > 0.3 ? C.red : "#ffb347"}
                strokeWidth={2.8}
                style={{
                  filter: svgGlow(notPlasmaAlpha > 0.3 ? C.red : "#ffb347", 10),
                }}
              />
              <text
                x={candleCardCx}
                y={284}
                textAnchor="middle"
                fontFamily={MONO}
                fontSize={28}
                fontWeight={800}
                letterSpacing={2}
                fill="#ffd07a"
              >
                CANDLE FLAME
              </text>

              {/* Soft Glow */}
              <circle cx={candleCardCx} cy={420} r={150} fill="url(#ch0_flame_glow)" />

              {/* Candle Body & Wax */}
              <rect
                x={candleCardCx - 38}
                y={530}
                width={76}
                height={145}
                rx={10}
                fill="#d8deeb"
                stroke="#9aa8c4"
                strokeWidth={2}
              />
              <line
                x1={candleCardCx}
                y1={530}
                x2={candleCardCx}
                y2={508}
                stroke="#222"
                strokeWidth={4}
              />

              {/* Flickering Layered Flame */}
              <g
                transform={`translate(${candleCardCx}, 508) skewX(${(Math.sin(frame * 0.24) * 4.5).toFixed(2)})`}
              >
                <path
                  d="M 0,0 C -42,-28 -48,-95 0,-152 C 48,-95 42,-28 0,0 Z"
                  fill="#ff7315"
                  opacity={0.9}
                />
                <path
                  d="M 0,-6 C -26,-26 -30,-74 0,-122 C 30,-74 26,-26 0,-6 Z"
                  fill="#ffc43b"
                />
                <path
                  d="M 0,-12 C -12,-24 -14,-52 0,-80 C 14,-52 12,-24 0,-12 Z"
                  fill="#fff7cc"
                />
              </g>

              {/* NOT TRUE PLASMA Verdict Pill */}
              {notPlasmaAlpha > 0.01 && (
                <BadgeBox
                  x={candleCardCx}
                  y={762}
                  text="NOT TRUE PLASMA"
                  color={C.red}
                  fontSize={26}
                  icon="cross"
                  alpha={notPlasmaAlpha}
                />
              )}
            </g>
          )}

          {/* Stage 3B Right: Glowing Neon Glass Sign Card */}
          {neonCardAlpha > 0.01 && (
            <g opacity={neonCardAlpha}>
              <rect
                x={1100}
                y={220}
                width={560}
                height={620}
                rx={24}
                fill="#071024"
                stroke={handReachAlpha > 0.3 ? C.green : "#ff5e3a"}
                strokeWidth={2.8}
                style={{
                  filter: svgGlow(handReachAlpha > 0.3 ? C.green : "#ff5e3a", 10),
                }}
              />
              <text
                x={1380}
                y={284}
                textAnchor="middle"
                fontFamily={MONO}
                fontSize={28}
                fontWeight={800}
                letterSpacing={2}
                fill="#ff8f6b"
              >
                NEON GLASS SIGN
              </text>

              <circle cx={1380} cy={450} r={190} fill="url(#ch0_neon_glow)" />

              {/* Glass Enclosing Tube + Glowing Neon Coil */}
              <g transform="translate(1380, 455)">
                <rect
                  x={-170}
                  y={-75}
                  width={340}
                  height={150}
                  rx={32}
                  fill="#0b142c"
                  fillOpacity={0.75}
                  stroke="#6898d8"
                  strokeOpacity={0.45}
                  strokeWidth={3}
                />
                {/* Metallic Electrodes */}
                <rect x={-160} y={-20} width={22} height={40} rx={4} fill="#8ea4c8" />
                <rect x={138} y={-20} width={22} height={40} rx={4} fill="#8ea4c8" />
                {/* Glowing Red-Orange Plasma Discharge */}
                <path
                  d="M -138,0 C -110,-52 -70,52 -35,0 C 0,-52 40,52 75,0 C 102,-38 122,22 138,0"
                  fill="none"
                  stroke="#ff4a26"
                  strokeWidth={14}
                  strokeLinecap="round"
                  style={{ filter: svgGlow("#ff4a26", 14) }}
                />
                <path
                  d="M -138,0 C -110,-52 -70,52 -35,0 C 0,-52 40,52 75,0 C 102,-38 122,22 138,0"
                  fill="none"
                  stroke="#ffd2bf"
                  strokeWidth={5}
                  strokeLinecap="round"
                />
              </g>

              {/* Touch Bare Hand + Cool Wave + TRUE PLASMA Pill */}
              {handReachAlpha > 0.01 && (
                <g opacity={handReachAlpha}>
                  {/* Vector open hand silhouette touching glass safely */}
                  <g transform={`translate(${1495 - handReachAlpha * 30}, 582)`}>
                    <path
                      d="M -20,38 L -20,-8 A 6,6 0 0 1 -8,-8 L -8,14 L -8,-22 A 6,6 0 0 1 4,-22 L 4,14 L 4,-18 A 6,6 0 0 1 16,-18 L 16,18 L 28,2 A 6,6 0 0 1 38,10 L 18,44 C 10,56 -18,54 -20,38 Z"
                      fill="#7dd3fc"
                      fillOpacity={0.9}
                      stroke="#e0f2fe"
                      strokeWidth={2}
                    />
                  </g>
                  <text
                    x={1335}
                    y={605}
                    textAnchor="end"
                    fontFamily={MONO}
                    fontSize={20}
                    fontWeight={800}
                    fill="#7dd3fc"
                  >
                    COOL TO TOUCH
                  </text>

                  <BadgeBox
                    x={1380}
                    y={762}
                    text="TRUE PLASMA"
                    color={C.green}
                    fontSize={26}
                    icon="check"
                    alpha={handReachAlpha}
                  />
                </g>
              )}
            </g>
          )}
        </svg>

        {b3LabelAlpha > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: b3LabelAlpha, pointerEvents: "none" }}>
            <MinimalLabel
              x={960}
              y={74}
              text="WHAT ACTUALLY COUNTS AS PLASMA?"
              color="#ffd07a"
              size={34}
            />
          </div>
        )}
      </StageBeat>

      {/* ===================== BEAT 4: Core Questions One Spotlight at a Time ===================== */}
      <StageBeat frame={frame} from={fQ1 - 6} to={fNoEq - 4} fade={10}>
        {atomBreakBg > 0.01 && (
          <KineticIllustration
            src="plasma/media/ch0-plasma-atom-break.jpg"
            alpha={atomBreakBg}
            progress={ramp(frame, fQ4Start, fNoEq, 0, 1)}
            zoomFrom={1.0}
            zoomTo={1.08}
            tintOpacity={0.44}
          />
        )}

        <svg
          width={1920}
          height={1080}
          viewBox="0 0 1920 1080"
          style={{ position: "absolute", inset: 0 }}
        >
          <defs>
            <radialGradient
              id="ch0_b4_sun"
              gradientUnits="userSpaceOnUse"
              cx={1400}
              cy={515}
              r={210}
            >
              <stop offset="0%" stopColor="#fff3b0" />
              <stop offset="48%" stopColor="#ff9f1c" />
              <stop offset="100%" stopColor="#9e2a00" />
            </radialGradient>
            <linearGradient
              id="ch0_b4_tokamak"
              gradientUnits="userSpaceOnUse"
              x1={560}
              y1={370}
              x2={1360}
              y2={710}
            >
              <stop offset="0%" stopColor="#ff66eb" />
              <stop offset="50%" stopColor="#ffffff" />
              <stop offset="100%" stopColor={C.cyan} />
            </linearGradient>
          </defs>

          {/* STAGE 4A: Q1 + Q2 Paired Glide (Retires cleanly to 0 before fQ3Start) */}
          {s4AOut > 0.01 && (
            <g opacity={s4AOut}>
              {/* Q1 Card glides upward when Q2 enters */}
              <g
                opacity={q1In}
                transform={`translate(960, ${interpolate(q2Shift, [0, 1], [530, 395]).toFixed(1)})`}
              >
                <rect
                  x={-480}
                  y={-88}
                  width={960}
                  height={176}
                  rx={22}
                  fill="#071024"
                  stroke={C.cyan}
                  strokeWidth={2.8}
                  style={{ filter: svgGlow(C.cyan, 10) }}
                />
                {/* Ionized atom icon */}
                <circle cx={-380} cy={0} r={20} fill="#ff66eb" />
                <text x={-380} y={8} textAnchor="middle" fontFamily={MONO} fontSize={22} fontWeight={800} fill="#fff">+</text>
                <ellipse cx={-380} cy={0} rx={52} ry={24} fill="none" stroke={C.cyan} strokeWidth={2} />
                <circle cx={-328} cy={-16} r={7} fill={C.cyan} />
                <text
                  x={-280}
                  y={-12}
                  fontFamily={MONO}
                  fontSize={20}
                  fontWeight={800}
                  letterSpacing={1.5}
                  fill={C.cyan}
                >
                  QUESTION 01
                </text>
                <text
                  x={-280}
                  y={32}
                  fontFamily={INTER}
                  fontSize={38}
                  fontWeight={700}
                  fill="#ffffff"
                >
                  So what actually is plasma?
                </text>
              </g>

              {/* Q2 Card glides cleanly below */}
              {q2In > 0.01 && (
                <g opacity={q2In} transform="translate(960, 645)">
                  <rect
                    x={-480}
                    y={-88}
                    width={960}
                    height={176}
                    rx={22}
                    fill="#071024"
                    stroke="#c084ff"
                    strokeWidth={2.8}
                    style={{ filter: svgGlow("#c084ff", 10) }}
                  />
                  {/* Collective wave icon */}
                  <path
                    d="M -430,8 Q -405,-28 -380,8 T -330,8"
                    fill="none"
                    stroke="#c084ff"
                    strokeWidth={4.5}
                    strokeLinecap="round"
                  />
                  <text
                    x={-280}
                    y={-12}
                    fontFamily={MONO}
                    fontSize={20}
                    fontWeight={800}
                    letterSpacing={1.5}
                    fill="#c084ff"
                  >
                    QUESTION 02
                  </text>
                  <text
                    x={-280}
                    y={32}
                    fontFamily={INTER}
                    fontSize={38}
                    fontWeight={700}
                    fill="#ffffff"
                  >
                    Why isn't it just really hot gas?
                  </text>
                </g>
              )}
            </g>
          )}

          {/* STAGE 4B: Cool Neon Window vs Solar Core (Retires cleanly to 0 before fQ4Start) */}
          {s4BOut > 0.01 && (
            <g opacity={s4BOut}>
              {/* Left: Cool Glass Neon Sign */}
              {coolSideIn > 0.01 && (
                <g opacity={coolSideIn} transform="translate(520, 520)">
                  <rect
                    x={-300}
                    y={-220}
                    width={600}
                    height={440}
                    rx={24}
                    fill="#071024"
                    stroke={C.cyan}
                    strokeWidth={2.6}
                  />
                  <path
                    d="M -170,-40 C -120,-95 -60,20 0,-40 C 60,-95 120,20 170,-40"
                    fill="none"
                    stroke="#ff5e3a"
                    strokeWidth={14}
                    strokeLinecap="round"
                    style={{ filter: svgGlow("#ff5e3a", 12) }}
                  />
                  <text
                    x={0}
                    y={86}
                    textAnchor="middle"
                    fontFamily={MONO}
                    fontSize={32}
                    fontWeight={800}
                    fill={C.cyan}
                  >
                    COOL SHOP WINDOW
                  </text>
                  <text
                    x={0}
                    y={132}
                    textAnchor="middle"
                    fontFamily={INTER}
                    fontSize={24}
                    fontWeight={600}
                    fill="#a8d8ff"
                  >
                    Safe to touch (~300 K)
                  </text>
                </g>
              )}

              {/* Center VS + Right: Blazing Solar Core */}
              {sunSideIn > 0.01 && (
                <g opacity={sunSideIn}>
                  <text
                    x={960}
                    y={530}
                    textAnchor="middle"
                    fontFamily={MONO}
                    fontSize={42}
                    fontWeight={800}
                    fill={C.gold}
                  >
                    VS
                  </text>

                  <rect
                    x={1100}
                    y={300}
                    width={600}
                    height={440}
                    rx={24}
                    fill="#120c18"
                    stroke={C.gold}
                    strokeWidth={2.6}
                  />
                  <circle
                    cx={1400}
                    cy={470}
                    r={105}
                    fill="url(#ch0_b4_sun)"
                    style={{ filter: svgGlow("#ff9f1c", 16) }}
                  />
                  <text
                    x={1400}
                    y={628}
                    textAnchor="middle"
                    fontFamily={MONO}
                    fontSize={32}
                    fontWeight={800}
                    fill={C.gold}
                  >
                    SOLAR CORE
                  </text>
                  <text
                    x={1400}
                    y={672}
                    textAnchor="middle"
                    fontFamily={INTER}
                    fontSize={24}
                    fontWeight={600}
                    fill="#ffe3a3"
                  >
                    15,000,000 C FUSION PLASMA
                  </text>
                </g>
              )}
            </g>
          )}

          {/* STAGE 4C: 150-Million-Degree Fusion Trap (No Wall Contact) */}
          {tokamakWallIn > 0.01 && (
            <g opacity={tokamakWallIn}>
              {/* Outer Tokamak Armor Wall */}
              <ellipse
                cx={960}
                cy={535}
                rx={470}
                ry={225}
                fill="#050b19"
                fillOpacity={0.86}
                stroke="#6182b3"
                strokeWidth={18}
              />
              <ellipse
                cx={960}
                cy={535}
                rx={200}
                ry={82}
                fill="#040814"
                stroke="#46638f"
                strokeWidth={10}
              />

              {/* 150M-Degree Levitating Plasma Torus */}
              {plasmaIgnite > 0.01 && (
                <g opacity={plasmaIgnite}>
                  <ellipse
                    cx={960}
                    cy={535}
                    rx={335}
                    ry={148}
                    fill="none"
                    stroke="url(#ch0_b4_tokamak)"
                    strokeWidth={44 * (0.6 + 0.4 * plasmaIgnite)}
                    style={{ filter: svgGlow("#ff5ce8", 16) }}
                  />
                  {/* Helical Magnetic Field Loops */}
                  {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((deg, idx) => {
                    const rad = ((deg + frame * 1.4) * Math.PI) / 180;
                    const px = 960 + Math.cos(rad) * 335;
                    const py = 535 + Math.sin(rad) * 148;
                    return (
                      <circle
                        key={idx}
                        cx={px}
                        cy={py}
                        r={6.5}
                        fill={idx % 2 === 0 ? C.cyan : "#ffffff"}
                      />
                    );
                  })}

                  <rect
                    x={745}
                    y={202}
                    width={430}
                    height={68}
                    rx={16}
                    fill="#180a2e"
                    stroke="#ff68e8"
                    strokeWidth={2.5}
                  />
                  <text
                    x={960}
                    y={247}
                    textAnchor="middle"
                    fontFamily={MONO}
                    fontSize={34}
                    fontWeight={800}
                    fill="#ffffff"
                  >
                    150,000,000 C
                  </text>
                </g>
              )}

              {/* Zero Wall Contact Vacuum Gap Arrows */}
              {noWallIn > 0.01 && (
                <g opacity={noWallIn}>
                  <SvgArrow x1={498} y1={535} x2={582} y2={535} color={C.cyan} width={3.5} head={11} />
                  <SvgArrow x1={1422} y1={535} x2={1338} y2={535} color={C.cyan} width={3.5} head={11} />
                  <BadgeBox
                    x={960}
                    y={860}
                    text="VACUUM GAP // ZERO WALL CONTACT"
                    color={C.green}
                    fontSize={24}
                    icon="check"
                    alpha={noWallIn}
                  />
                </g>
              )}
            </g>
          )}
        </svg>

        {b4BLabelAlpha > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: b4BLabelAlpha, pointerEvents: "none" }}>
            <MinimalLabel
              x={960}
              y={74}
              text="HOW CAN PLASMA BE COOL YET STAR-HOT?"
              color={C.gold}
              size={34}
            />
          </div>
        )}
        {b4CLabelAlpha > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: b4CLabelAlpha, pointerEvents: "none" }}>
            <MinimalLabel
              x={960}
              y={74}
              text="TRAPPING A 150-MILLION-DEGREE STAR"
              color="#ff7ae5"
              size={34}
            />
          </div>
        )}
      </StageBeat>

      {/* ===================== BEAT 5: Four Simple Ideas Roadmap ===================== */}
      <StageBeat frame={frame} from={fNoEq - 6} to={cue.len + 26} fade={10}>
        <svg
          width={1920}
          height={1080}
          viewBox="0 0 1920 1080"
          style={{ position: "absolute", inset: 0 }}
        >
          {/* STAGE 5A: No Equations + No Heavy Jargon Strikes (Retires cleanly at fFourIdeas) */}
          {s5AOut > 0.01 && (
            <g opacity={s5AOut}>
              <g
                opacity={noEqIn}
                transform={`translate(${interpolate(noEqSlide, [0, 1], [960, 650]).toFixed(1)}, 530)`}
              >
                <rect
                  x={-230}
                  y={-130}
                  width={460}
                  height={260}
                  rx={24}
                  fill="#081126"
                  stroke={C.red}
                  strokeWidth={2.8}
                />
                <text
                  x={0}
                  y={-18}
                  textAnchor="middle"
                  fontFamily={MONO}
                  fontSize={28}
                  fontWeight={700}
                  fill="#526a94"
                >
                  dB/dt = curl(v x B)
                </text>
                <line x1={-165} y1={-40} x2={165} y2={-8} stroke={C.red} strokeWidth={5} strokeLinecap="round" />
                <text
                  x={0}
                  y={72}
                  textAnchor="middle"
                  fontFamily={MONO}
                  fontSize={30}
                  fontWeight={800}
                  fill={C.red}
                >
                  NO EQUATIONS
                </text>
              </g>

              {noJargonIn > 0.01 && (
                <g opacity={noJargonIn} transform="translate(1270, 530)">
                  <rect
                    x={-230}
                    y={-130}
                    width={460}
                    height={260}
                    rx={24}
                    fill="#081126"
                    stroke={C.red}
                    strokeWidth={2.8}
                  />
                  <text
                    x={0}
                    y={-18}
                    textAnchor="middle"
                    fontFamily={MONO}
                    fontSize={24}
                    fontWeight={700}
                    fill="#526a94"
                  >
                    MAGNETOHYDRODYNAMICS
                  </text>
                  <line x1={-190} y1={-46} x2={190} y2={-4} stroke={C.red} strokeWidth={5} strokeLinecap="round" />
                  <text
                    x={0}
                    y={72}
                    textAnchor="middle"
                    fontFamily={MONO}
                    fontSize={30}
                    fontWeight={800}
                    fill={C.red}
                  >
                    NO HEAVY JARGON
                  </text>
                </g>
              )}
            </g>
          )}

          {/* STAGE 5B: Four Simple Everyday Ideas Cards */}
          {/* Card 1: Billiard Table */}
          {cardBilliardIn > 0.01 && (
            <g opacity={cardBilliardIn} transform={`translate(285, ${560 + (1 - cardBilliardIn) * 24})`}>
              <rect x={-190} y={-245} width={380} height={490} rx={24} fill="#071128" stroke={C.cyan} strokeWidth={2.8} style={{ filter: svgGlow(C.cyan, 8) }} />
              <text x={0} y={-190} textAnchor="middle" fontFamily={MONO} fontSize={22} fontWeight={800} fill={C.cyan}>IDEA 01</text>
              <rect x={-135} y={-150} width={270} height={190} rx={16} fill="#0b2442" stroke="#3678b5" strokeWidth={2.5} />
              <circle cx={-55 + Math.sin(frame * 0.14) * 28} cy={-70} r={18} fill={C.cyan} />
              <circle cx={55 - Math.sin(frame * 0.14) * 28} cy={-40} r={18} fill={C.gold} />
              <circle cx={0} cy={-105 + Math.cos(frame * 0.12) * 16} r={16} fill="#eef6ff" />
              <text x={0} y={118} textAnchor="middle" fontFamily={MONO} fontSize={30} fontWeight={800} fill="#ffffff">BILLIARD</text>
              <text x={0} y={156} textAnchor="middle" fontFamily={MONO} fontSize={30} fontWeight={800} fill={C.cyan}>TABLE</text>
              <text x={0} y={204} textAnchor="middle" fontFamily={INTER} fontSize={20} fill={C.dim}>Neutral atoms bounce on hit</text>
            </g>
          )}

          {/* Card 2: Crowded Room */}
          {cardCrowdedIn > 0.01 && (
            <g opacity={cardCrowdedIn} transform={`translate(735, ${560 + (1 - cardCrowdedIn) * 24})`}>
              <rect x={-190} y={-245} width={380} height={490} rx={24} fill="#0b0e28" stroke="#c084ff" strokeWidth={2.8} style={{ filter: svgGlow("#c084ff", 8) }} />
              <text x={0} y={-190} textAnchor="middle" fontFamily={MONO} fontSize={22} fontWeight={800} fill="#c084ff">IDEA 02</text>
              <g transform="translate(0, -55)">
                <circle cx={0} cy={0} r={76} fill="none" stroke="#c084ff" strokeOpacity={0.35} strokeWidth={2} strokeDasharray="6 5" />
                <circle cx={0} cy={0} r={22} fill="#ff66eb" />
                <text x={0} y={9} textAnchor="middle" fontFamily={MONO} fontSize={26} fontWeight={800} fill="#fff">+</text>
                {[0, 45, 90, 135, 180, 225, 270, 315].map((a, idx) => {
                  const rr = 58 + Math.sin(frame * 0.12 + idx) * 6;
                  const rad = ((a + frame * 1.1) * Math.PI) / 180;
                  return <circle key={idx} cx={Math.cos(rad) * rr} cy={Math.sin(rad) * rr} r={8.5} fill={C.cyan} />;
                })}
              </g>
              <text x={0} y={118} textAnchor="middle" fontFamily={MONO} fontSize={30} fontWeight={800} fill="#ffffff">CROWDED</text>
              <text x={0} y={156} textAnchor="middle" fontFamily={MONO} fontSize={30} fontWeight={800} fill="#c084ff">ROOM</text>
              <text x={0} y={204} textAnchor="middle" fontFamily={INTER} fontSize={20} fill={C.dim}>Charges cloak &amp; move as one</text>
            </g>
          )}

          {/* Card 3: Ping-Pong Ball */}
          {cardPingPongIn > 0.01 && (
            <g opacity={cardPingPongIn} transform={`translate(1185, ${560 + (1 - cardPingPongIn) * 24})`}>
              <rect x={-190} y={-245} width={380} height={490} rx={24} fill="#071923" stroke={C.green} strokeWidth={2.8} style={{ filter: svgGlow(C.green, 8) }} />
              <text x={0} y={-190} textAnchor="middle" fontFamily={MONO} fontSize={22} fontWeight={800} fill={C.green}>IDEA 03</text>
              <g transform="translate(0, -55)">
                <circle cx={42} cy={4} r={54} fill="#182a4a" stroke="#5aa8ff" strokeWidth={3} />
                <circle cx={26} cy={-14} r={6} fill="#081020" />
                <circle cx={42} cy={-18} r={6} fill="#081020" />
                <circle cx={-82 + Math.abs(Math.sin(frame * 0.16)) * 56} cy={-12} r={14} fill="#ffffff" style={{ filter: svgGlow(C.green, 8) }} />
              </g>
              <text x={0} y={118} textAnchor="middle" fontFamily={MONO} fontSize={30} fontWeight={800} fill="#ffffff">PING-PONG</text>
              <text x={0} y={156} textAnchor="middle" fontFamily={MONO} fontSize={30} fontWeight={800} fill={C.green}>BALL</text>
              <text x={0} y={204} textAnchor="middle" fontFamily={INTER} fontSize={20} fill={C.dim}>Hot electrons, cool atoms</text>
            </g>
          )}

          {/* Card 4: Beads on a Wire */}
          {cardBeadsIn > 0.01 && (
            <g opacity={cardBeadsIn} transform={`translate(1635, ${560 + (1 - cardBeadsIn) * 24})`}>
              <rect x={-190} y={-245} width={380} height={490} rx={24} fill="#161224" stroke={C.gold} strokeWidth={2.8} style={{ filter: svgGlow(C.gold, 8) }} />
              <text x={0} y={-190} textAnchor="middle" fontFamily={MONO} fontSize={22} fontWeight={800} fill={C.gold}>IDEA 04</text>
              <g transform="translate(0, -55)">
                <line x1={-135} y1={0} x2={135} y2={0} stroke={C.cyan} strokeWidth={4} style={{ filter: svgGlow(C.cyan, 8) }} />
                {[-85, 0, 85].map((bx0, idx) => {
                  const bx = ((bx0 + frame * 2.2 + 135) % 240) - 120;
                  const by = Math.sin(bx * 0.09 + idx) * 26;
                  return <circle key={idx} cx={bx} cy={by} r={12} fill={C.gold} style={{ filter: svgGlow(C.gold, 8) }} />;
                })}
              </g>
              <text x={0} y={118} textAnchor="middle" fontFamily={MONO} fontSize={30} fontWeight={800} fill="#ffffff">BEADS ON</text>
              <text x={0} y={156} textAnchor="middle" fontFamily={MONO} fontSize={30} fontWeight={800} fill={C.gold}>A WIRE</text>
              <text x={0} y={204} textAnchor="middle" fontFamily={INTER} fontSize={20} fill={C.dim}>Magnetic rails in space &amp; fusion</text>
            </g>
          )}
        </svg>

        {fourHeaderAlpha > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: fourHeaderAlpha, pointerEvents: "none" }}>
            <MinimalLabel
              x={960}
              y={76}
              text="JUST FOUR SIMPLE IDEAS"
              color={C.cyan}
              size={38}
            />
          </div>
        )}
      </StageBeat>
    </AbsoluteFill>
  );
};
