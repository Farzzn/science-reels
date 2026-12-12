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
  SvgCross,
  clamp01,
  easeOutCubic,
  ramp,
} from "../SolarDarkMatter/visuals";

const cue = makePlasmaCue("ch1");

const LATTICE_4X4 = [
  [-120, -105], [-40, -105], [40, -105], [120, -105],
  [-120, -35], [-40, -35], [40, -35], [120, -35],
  [-120, 35], [-40, 35], [40, 35], [120, 35],
  [-120, 105], [-40, 105], [40, 105], [120, 105],
];

const BILLIARD_BALLS = [
  { ax: 380, ay: 185, fx: 0.043, fy: 0.057, px: 0.4, py: 1.1, col: "#38e8ff" },
  { ax: 410, ay: 175, fx: 0.051, fy: 0.039, px: 2.0, py: 0.3, col: "#ffd066" },
  { ax: 360, ay: 190, fx: 0.037, fy: 0.061, px: 2.3, py: 2.4, col: "#ff7ee5" },
  { ax: 420, ay: 165, fx: 0.047, fy: 0.049, px: 1.2, py: 4.0, col: "#68b8ff" },
  { ax: 350, ay: 180, fx: 0.059, fy: 0.044, px: 5.5, py: 1.7, col: "#74f9c2" },
  { ax: 390, ay: 170, fx: 0.034, fy: 0.053, px: 0.9, py: 5.2, col: "#ffa64d" },
];

export const Chapter1Break: React.FC = () => {
  const frame = useCurrentFrame();

  // Strictly monotonic ch1 cues matching public/plasma/words.json
  const fSepStates = Math.max(20, cue("What separates solid, liquid, and gas", -0.15));
  const fKeepGoing = Math.max(fSepStates + 60, cue("what happens when you keep going", -0.15));
  const fIceCube = Math.max(fKeepGoing + 45, cue("one cube of ice", -0.18));
  const fNeatGrid = Math.max(fIceCube + 60, cue("locked in a neat grid", -0.18));
  const fJiggle = Math.max(fNeatGrid + 60, cue("jiggle in place", -0.15));
  const fAddHeat = Math.max(fJiggle + 24, cue("Now add heat", -0.15));
  const fHeatMotion = Math.max(fAddHeat + 50, cue("heat is simply motion", -0.15));
  const fBreakGrid = Math.max(fHeatMotion + 80, cue("break out of their grid", -0.18));
  const fMarbles = Math.max(fBreakGrid + 80, cue("marbles in a bowl", -0.18));
  const fLiquidIs = Math.max(fMarbles + 24, cue("That is a liquid", -0.12));
  const fMoreHeat = Math.max(fLiquidIs + 35, cue("Add more heat", -0.15));
  const f100C = Math.max(fMoreHeat + 30, cue("one hundred degrees Celsius", -0.15));
  const fBreakFree = Math.max(f100C + 80, cue("break free from their neighbors", -0.18));
  const fNowGas = Math.max(fBreakFree + 50, cue("Now you have a gas", -0.15));

  const fBilliard = Math.max(fNowGas + 50, cue("giant billiard table", -0.2));
  const fIntactBall = Math.max(fBilliard + 80, cue("intact atom or molecule", -0.18));
  const fCollideBounce = Math.max(fIntactBall + 100, cue("collide and bounce away", -0.18));

  const fLookInside = Math.max(fCollideBounce + 35, cue("look inside one of those atoms", -0.18));
  const fPosNucleus = Math.max(fLookInside + 80, cue("positive nucleus", -0.15));
  const fNegElectrons = Math.max(fPosNucleus + 50, cue("negative electrons", -0.15));
  const fCancelOut = Math.max(fNegElectrons + 60, cue("cancel out", -0.15));
  const fZeroCharge = Math.max(fCancelOut + 50, cue("zero electric charge", -0.15));
  const fNeutral = Math.max(fZeroCharge + 35, cue("completely neutral", -0.15));
  const fDryAir = Math.max(fNeutral + 40, cue("dry air blocks electricity", -0.18));
  const fMagnetBalloon = Math.max(fDryAir + 50, cue("magnet beside a helium balloon", -0.18));
  const fNoPull = Math.max(fMagnetBalloon + 60, cue("does not pull", -0.12));
  const fNoPush = Math.max(fNoPull + 20, cue("does not push", -0.12));
  const fInvisible = Math.max(fNoPush + 60, cue("neutral gas is invisible", -0.18));

  const fKeepHeat = Math.max(fInvisible + 35, cue("keep turning up the heat", -0.18));
  const fAtomIntact = Math.max(fKeepHeat + 120, cue("Every atom stayed intact", -0.18));
  const fBreakAtom = Math.max(fAtomIntact + 45, cue("Breaking an atom takes far more energy", -0.18));
  const fPast10k = Math.max(fBreakAtom + 50, cue("Past ten thousand degrees Celsius", -0.18));
  const fKnockedOff = Math.max(fPast10k + 120, cue("electrons get knocked clean off", -0.18));
  const f136eV = Math.max(fKnockedOff + 80, cue("thirteen-point-six electron-volts", -0.18));
  const fNoBoiling = Math.max(f136eV + 50, cue("no sharp boiling point", -0.18));
  const fGradualClimb = Math.max(fNoBoiling + 50, cue("As heat climbs, more atoms break apart", -0.18));
  const fTwoGroups = Math.max(fGradualClimb + 90, cue("two roaming groups", -0.18));
  const fFastElectrons = Math.max(fTwoGroups + 30, cue("tiny, fast negative electrons", -0.15));
  const fHeavyIons = Math.max(fFastElectrons + 50, cue("heavier positive leftovers called ions", -0.18));

  const fCrookes = Math.max(fHeavyIons + 60, cue("eighteen seventy-nine", -0.18));
  const fBendMagnet = Math.max(fCrookes + 70, cue("bend near magnets", -0.15));
  const fFourthMatter = Math.max(fBendMagnet + 50, cue("fourth state of matter", -0.15));
  const fLangmuir = Math.max(fFourthMatter + 30, cue("nineteen twenty-eight", -0.18));
  const fNamedPlasma = Math.max(fLangmuir + 50, cue("named it plasma", -0.15));
  const fBloodPlasma = Math.max(fNamedPlasma + 70, cue("blood plasma carries cells", -0.18));

  const fPauseObj = Math.max(fBloodPlasma + 50, cue("Now pause, because a fair objection", -0.18));
  const fWhyNewState = Math.max(fPauseObj + 150, cue("why call it a new state", -0.18));
  const fStillHotGas = Math.max(fWhyNewState + 40, cue("Isn't plasma still just really hot gas", -0.18));

  // ---------------- BEAT 1 ANIMATION PROGRESS ----------------
  const introOut = ramp(frame, fIceCube - 12, fIceCube, 1, 0);
  const introBoxIn = ramp(frame, 4, 24, 0, 1);
  const q1Show = easeOutCubic(ramp(frame, fSepStates, fSepStates + 20, 0, 1));
  const q2Shift = easeOutCubic(ramp(frame, fKeepGoing, fKeepGoing + 22, 0, 1));

  const labBgAlpha = ramp(frame, fIceCube, fIceCube + 28, 0, 0.28);
  const chamberIn = easeOutCubic(ramp(frame, fIceCube, fIceCube + 22, 0, 1));
  const latticeMorph = easeOutCubic(ramp(frame, fNeatGrid, fNeatGrid + 26, 0, 1));
  const heatMotionOn = easeOutCubic(ramp(frame, fHeatMotion, fHeatMotion + 22, 0, 1));
  const liquidMelt = easeOutCubic(ramp(frame, fBreakGrid, fMarbles + 24, 0, 1));
  const liquidBadgeAlpha = ramp(frame, fLiquidIs, fLiquidIs + 16, 0, 1) * ramp(frame, fMoreHeat - 8, fMoreHeat + 4, 1, 0);
  const boilSurge = easeOutCubic(ramp(frame, fMoreHeat, f100C + 24, 0, 1));
  const gasBreak = easeOutCubic(ramp(frame, fBreakFree, fNowGas + 22, 0, 1));
  const gasBadgeAlpha = ramp(frame, fNowGas, fNowGas + 18, 0, 1);

  const b1LabelSolid = ramp(frame, fIceCube, fIceCube + 18, 0, 1) * ramp(frame, fBreakGrid - 8, fBreakGrid + 4, 1, 0);
  const b1LabelLiquid = ramp(frame, fBreakGrid + 4, fBreakGrid + 20, 0, 1) * ramp(frame, f100C - 8, f100C + 4, 1, 0);
  const b1LabelGas = ramp(frame, f100C + 4, f100C + 20, 0, 1) * ramp(frame, fBilliard - 12, fBilliard, 1, 0);

  // ---------------- BEAT 2 ANIMATION PROGRESS ----------------
  const tableIn = easeOutCubic(ramp(frame, fBilliard, fBilliard + 24, 0, 1));
  const intactTagIn = easeOutCubic(ramp(frame, fIntactBall, fIntactBall + 20, 0, 1));
  const bounceStage = ramp(frame, fCollideBounce - 14, fCollideBounce + 56, 0, 1);
  const b2LabelAlpha = ramp(frame, fBilliard + 4, fBilliard + 20, 0, 1) * ramp(frame, fLookInside - 12, fLookInside, 1, 0);

  // ---------------- BEAT 3 ANIMATION PROGRESS ----------------
  const s3AOut = ramp(frame, fDryAir - 12, fDryAir, 1, 0);
  const atomShellIn = easeOutCubic(ramp(frame, fLookInside, fLookInside + 24, 0, 1));
  const posNucIn = easeOutCubic(ramp(frame, fPosNucleus, fPosNucleus + 20, 0, 1));
  const negElecIn = easeOutCubic(ramp(frame, fNegElectrons, fNegElectrons + 22, 0, 1));
  const cancelIn = easeOutCubic(ramp(frame, fCancelOut, fCancelOut + 20, 0, 1));
  const neutralHaloIn = easeOutCubic(ramp(frame, fZeroCharge, fNeutral + 20, 0, 1));
  const b3ALabelAlpha = ramp(frame, fLookInside + 4, fLookInside + 20, 0, 1) * ramp(frame, fDryAir - 12, fDryAir, 1, 0);

  const test1In = easeOutCubic(ramp(frame, fDryAir, fDryAir + 22, 0, 1));
  const testsSplit = easeOutCubic(ramp(frame, fMagnetBalloon, fMagnetBalloon + 26, 0, 1));
  const test2In = easeOutCubic(ramp(frame, fMagnetBalloon + 4, fMagnetBalloon + 22, 0, 1));
  const noPullIn = ramp(frame, fNoPull, fNoPull + 14, 0, 1);
  const noPushIn = ramp(frame, fNoPush, fNoPush + 14, 0, 1);
  const invisibleIn = easeOutCubic(ramp(frame, fInvisible, fInvisible + 20, 0, 1));
  const b3BLabelAlpha = ramp(frame, fDryAir + 4, fDryAir + 20, 0, 1) * ramp(frame, fKeepHeat - 12, fKeepHeat, 1, 0);

  // ---------------- BEAT 4 ANIMATION PROGRESS ----------------
  const s4AOut = ramp(frame, fPast10k - 12, fPast10k, 1, 0);
  const s4AIn = easeOutCubic(ramp(frame, fKeepHeat, fKeepHeat + 22, 0, 1));
  const atomStayIn = easeOutCubic(ramp(frame, fAtomIntact, fAtomIntact + 20, 0, 1));
  const surgeRightIn = easeOutCubic(ramp(frame, fBreakAtom, fBreakAtom + 26, 0, 1));

  const s4BOut = ramp(frame, fNoBoiling - 12, fNoBoiling, 1, 0);
  const crashStageIn = easeOutCubic(ramp(frame, fPast10k, fPast10k + 22, 0, 1));
  const crashApproach = easeOutCubic(ramp(frame, fPast10k + 12, fKnockedOff, 0, 1));
  const crashRip = easeOutCubic(ramp(frame, fKnockedOff, fKnockedOff + 36, 0, 1));
  const soupBgAlpha = ramp(frame, fKnockedOff, fKnockedOff + 32, 0, 0.34);
  const eV136In = easeOutCubic(ramp(frame, f136eV, f136eV + 22, 0, 1));
  const b4BLabelAlpha = ramp(frame, fPast10k + 4, fPast10k + 20, 0, 1) * ramp(frame, fNoBoiling - 12, fNoBoiling, 1, 0);

  const s4COut = ramp(frame, fTwoGroups - 12, fTwoGroups, 1, 0);
  const curveStageIn = easeOutCubic(ramp(frame, fNoBoiling, fNoBoiling + 22, 0, 1));
  const cliffSlashIn = easeOutCubic(ramp(frame, fNoBoiling + 8, fNoBoiling + 26, 0, 1));
  const sCurveProg = easeOutCubic(ramp(frame, fGradualClimb, fTwoGroups - 20, 0, 1));
  const b4CLabelAlpha = ramp(frame, fNoBoiling + 4, fNoBoiling + 20, 0, 1) * ramp(frame, fTwoGroups - 12, fTwoGroups, 1, 0);

  const popStageIn = easeOutCubic(ramp(frame, fTwoGroups, fTwoGroups + 22, 0, 1));
  const fastLaneIn = easeOutCubic(ramp(frame, fFastElectrons, fFastElectrons + 20, 0, 1));
  const heavyLaneIn = easeOutCubic(ramp(frame, fHeavyIons, fHeavyIons + 20, 0, 1));
  const b4DLabelAlpha = ramp(frame, fTwoGroups + 4, fTwoGroups + 20, 0, 1) * ramp(frame, fCrookes - 12, fCrookes, 1, 0);

  // ---------------- BEAT 5 ANIMATION PROGRESS ----------------
  const crookesBgAlpha = ramp(frame, fCrookes, fCrookes + 28, 0, 0.36);
  const crookesIn = easeOutCubic(ramp(frame, fCrookes, fCrookes + 22, 0, 1));
  const magnetBend = easeOutCubic(ramp(frame, fBendMagnet, fBendMagnet + 32, 0, 1));
  const fourthBadgeIn = easeOutCubic(ramp(frame, fFourthMatter, fFourthMatter + 20, 0, 1));
  const histSplit = easeOutCubic(ramp(frame, fLangmuir, fLangmuir + 26, 0, 1));
  const langmuirIn = easeOutCubic(ramp(frame, fLangmuir + 4, fLangmuir + 24, 0, 1));
  const namedPlasmaIn = easeOutCubic(ramp(frame, fNamedPlasma, fNamedPlasma + 20, 0, 1));
  const bloodAnalogyIn = easeOutCubic(ramp(frame, fBloodPlasma, fBloodPlasma + 24, 0, 1));
  const b5LabelAlpha = ramp(frame, fCrookes + 4, fCrookes + 20, 0, 1) * ramp(frame, fPauseObj - 12, fPauseObj, 1, 0);

  // ---------------- BEAT 6 ANIMATION PROGRESS ----------------
  const pauseEnter = easeOutCubic(ramp(frame, fPauseObj, fPauseObj + 20, 0, 1));
  const pauseLift = easeOutCubic(ramp(frame, fWhyNewState - 18, fWhyNewState + 8, 0, 1));
  const objQ1In = easeOutCubic(ramp(frame, fWhyNewState, fWhyNewState + 20, 0, 1));
  const objQ1Shift = easeOutCubic(ramp(frame, fStillHotGas, fStillHotGas + 22, 0, 1));
  const objQ2In = easeOutCubic(ramp(frame, fStillHotGas + 4, fStillHotGas + 22, 0, 1));

  // Derived coordinates & physics kinematics
  const jiggleAmp = 2 + heatMotionOn * 6.5 - liquidMelt * 4;
  const tempPercent = clamp01(0.14 + heatMotionOn * 0.34 + boilSurge * 0.52);
  const meterTempC = Math.round(
    heatMotionOn * 45 + liquidMelt * 40 + boilSurge * (100 - 45 - 40) + gasBreak * 25,
  );

  // Hero collision pair on Beat 2 billiard table
  const collideTime = clamp01(bounceStage);
  const heroDist =
    collideTime < 0.45
      ? interpolate(collideTime, [0, 0.45], [240, 26])
      : interpolate(collideTime, [0.45, 1], [26, 260]);
  const collideFlash =
    collideTime > 0.42 && collideTime < 0.62
      ? Math.sin(((collideTime - 0.42) / 0.2) * Math.PI)
      : 0;

  // Test 1 slide left on Beat 3B
  const test1Cx = interpolate(testsSplit, [0, 1], [960, 535]);

  // History card slide left on Beat 5
  const crookesCx = interpolate(histSplit, [0, 1], [960, 520]);

  return (
    <AbsoluteFill>
      {/* ===================== BEAT 1: Solid -> Liquid -> Gas Phase Ladder ===================== */}
      <StageBeat frame={frame} from={0} to={fBilliard - 4} fade={10}>
        {labBgAlpha > 0.01 && (
          <KineticIllustration
            src="plasma/media/ch1-ice-crystal-lab.jpg"
            alpha={labBgAlpha}
            progress={ramp(frame, fIceCube, fBilliard, 0, 1)}
            zoomFrom={1.0}
            zoomTo={1.08}
            tintOpacity={0.42}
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
              id="ch1_heat_bar"
              gradientUnits="userSpaceOnUse"
              x1={560}
              y1={845}
              x2={1360}
              y2={845}
            >
              <stop offset="0%" stopColor={C.cyan} />
              <stop offset="55%" stopColor="#61a5ff" />
              <stop offset="100%" stopColor={C.gold} />
            </linearGradient>
            <radialGradient
              id="ch1_ice_glow"
              gradientUnits="userSpaceOnUse"
              cx={960}
              cy={470}
              r={210}
            >
              <stop offset="0%" stopColor={C.cyan} stopOpacity={0.28} />
              <stop offset="100%" stopColor={C.cyan} stopOpacity={0} />
            </radialGradient>
          </defs>

          {/* Stage 1A: Chapter Question Card (Retires cleanly at fIceCube) */}
          {introOut > 0.01 && (
            <g opacity={introOut * introBoxIn}>
              <g
                transform={`translate(960, ${interpolate(q2Shift, [0, 1], [520, 405]).toFixed(1)})`}
              >
                <rect
                  x={-490}
                  y={-95}
                  width={980}
                  height={190}
                  rx={24}
                  fill="#071128"
                  stroke={C.cyan}
                  strokeWidth={2.8}
                  style={{ filter: svgGlow(C.cyan, 10) }}
                />
                <text
                  x={0}
                  y={-30}
                  textAnchor="middle"
                  fontFamily={MONO}
                  fontSize={22}
                  fontWeight={800}
                  letterSpacing={2}
                  fill={C.cyan}
                >
                  CHAPTER 01 // THE FIRST QUESTION
                </text>
                <text
                  x={0}
                  y={32}
                  textAnchor="middle"
                  fontFamily={INTER}
                  fontSize={q1Show > 0.1 ? 38 : 34}
                  fontWeight={700}
                  fill="#ffffff"
                >
                  {q1Show > 0.1
                    ? "What separates solid, liquid, and gas?"
                    : "Sounds easy... until you zoom inside."}
                </text>
              </g>

              {q2Shift > 0.01 && (
                <g opacity={q2Shift} transform="translate(960, 645)">
                  <rect
                    x={-490}
                    y={-85}
                    width={980}
                    height={170}
                    rx={24}
                    fill="#100b26"
                    stroke="#ff68e8"
                    strokeWidth={2.8}
                    style={{ filter: svgGlow("#ff68e8", 10) }}
                  />
                  <text
                    x={0}
                    y={14}
                    textAnchor="middle"
                    fontFamily={INTER}
                    fontSize={36}
                    fontWeight={700}
                    fill="#ffe6fb"
                  >
                    And what happens when you keep going?
                  </text>
                </g>
              )}
            </g>
          )}

          {/* Stage 1B: One Chamber Transforming Ice -> Lattice -> Liquid -> Gas */}
          {chamberIn > 0.01 && (
            <g opacity={chamberIn}>
              <rect
                x={460}
                y={195}
                width={1000}
                height={560}
                rx={28}
                fill="#060f22"
                fillOpacity={0.92}
                stroke={gasBreak > 0.4 ? C.gold : liquidMelt > 0.4 ? "#5aa8ff" : C.cyan}
                strokeWidth={3}
                style={{
                  filter: svgGlow(
                    gasBreak > 0.4 ? C.gold : liquidMelt > 0.4 ? "#5aa8ff" : C.cyan,
                    12,
                  ),
                }}
              />
              <circle cx={960} cy={470} r={210} fill="url(#ch1_ice_glow)" opacity={1 - boilSurge * 0.7} />

              {/* Isometric Ice Cube (fades smoothly into 4x4 grid on fNeatGrid) */}
              {latticeMorph < 0.98 && (
                <g
                  transform="translate(960, 470)"
                  opacity={1 - latticeMorph}
                >
                  <polygon
                    points="0,-105 95,-52 0,0 -95,-52"
                    fill="#88f3ff"
                    fillOpacity={0.42}
                    stroke={C.cyan}
                    strokeWidth={3}
                  />
                  <polygon
                    points="-95,-52 0,0 0,105 -95,52"
                    fill="#1f76a8"
                    fillOpacity={0.55}
                    stroke={C.cyan}
                    strokeWidth={3}
                  />
                  <polygon
                    points="95,-52 0,0 0,105 95,52"
                    fill="#114b78"
                    fillOpacity={0.62}
                    stroke={C.cyan}
                    strokeWidth={3}
                  />
                </g>
              )}

              {/* Curved Liquid Bowl Contour (visible during liquid melt phase) */}
              {liquidMelt > 0.15 && gasBreak < 0.85 && (
                <path
                  d="M 650,480 Q 680,685 960,685 Q 1240,685 1270,480"
                  fill="#184994"
                  fillOpacity={0.22 * liquidMelt * (1 - gasBreak)}
                  stroke="#5aa8ff"
                  strokeWidth={3.5}
                  opacity={liquidMelt * (1 - gasBreak)}
                />
              )}

              {/* 4x4 Crystal Lattice -> Liquid Bowl -> Gas Chamber Particles */}
              {latticeMorph > 0.02 && (
                <g opacity={latticeMorph}>
                  {/* Grid Lattice Bonds fade out cleanly as crystal melts */}
                  {liquidMelt < 0.85 && (
                    <g opacity={clamp01(1 - liquidMelt * 1.4)}>
                      {[-105, -35, 35, 105].map((y, idx) => (
                        <line
                          key={`h${idx}`}
                          x1={840}
                          y1={470 + y}
                          x2={1080}
                          y2={470 + y}
                          stroke={C.cyan}
                          strokeOpacity={0.38}
                          strokeWidth={2}
                        />
                      ))}
                      {[-120, -40, 40, 120].map((x, idx) => (
                        <line
                          key={`v${idx}`}
                          x1={960 + x}
                          y1={365}
                          x2={960 + x}
                          y2={575}
                          stroke={C.cyan}
                          strokeOpacity={0.38}
                          strokeWidth={2}
                        />
                      ))}
                    </g>
                  )}

                  {/* 16 Molecules transforming across Solid -> Liquid -> Gas */}
                  {LATTICE_4X4.map(([gx, gy], idx) => {
                    const row = Math.floor(idx / 4);
                    const col = idx % 4;

                    // Solid jiggling position
                    const sx = 960 + gx + Math.sin(frame * 0.45 + idx * 1.3) * jiggleAmp;
                    const sy = 470 + gy + Math.cos(frame * 0.42 + idx * 1.9) * jiggleAmp;

                    // Liquid sliding marbles comfortably inside curved bowl
                    const lx = 775 + col * 123 + Math.sin(frame * 0.07 + idx * 0.9) * 32;
                    const ly = 550 + (row % 2) * 46 + Math.cos(frame * 0.09 + idx * 1.1) * 18;

                    // Bounded Gas motion strictly inside [510..1410, 245..695]
                    const gpx = 960 + Math.sin(frame * (0.048 + (idx % 5) * 0.009) + idx * 1.7) * 415;
                    const gpy = 465 + Math.cos(frame * (0.055 + (idx % 4) * 0.01) + idx * 2.1) * 195;

                    const mx = interpolate(liquidMelt, [0, 1], [sx, lx]);
                    const my = interpolate(liquidMelt, [0, 1], [sy, ly]);
                    const px = interpolate(gasBreak, [0, 1], [mx, gpx]);
                    const py = interpolate(gasBreak, [0, 1], [my, gpy]);

                    const dotCol = gasBreak > 0.45 ? C.gold : liquidMelt > 0.45 ? "#68b8ff" : C.cyan;
                    return (
                      <circle
                        key={idx}
                        cx={px}
                        cy={py}
                        r={gasBreak > 0.45 ? 11 : 13}
                        fill={dotCol}
                        style={{ filter: svgGlow(dotCol, 7) }}
                      />
                    );
                  })}
                </g>
              )}

              {/* Phase State Badges cleanly inside bottom of chamber */}
              {liquidBadgeAlpha > 0.01 && (
                <BadgeBox x={960} y={715} text="LIQUID // SLIDING MOLECULES" color="#68b8ff" fontSize={22} alpha={liquidBadgeAlpha} />
              )}
              {gasBadgeAlpha > 0.01 && (
                <BadgeBox x={960} y={715} text="GAS // FLYING INDEPENDENTLY" color={C.gold} fontSize={22} alpha={gasBadgeAlpha} />
              )}

              {/* Heat = Motion Energy Thermometer Bar at bottom */}
              <g transform="translate(0, 0)">
                <rect
                  x={560}
                  y={822}
                  width={800}
                  height={44}
                  rx={22}
                  fill="#081226"
                  stroke="#365585"
                  strokeWidth={2}
                />
                <rect
                  x={564}
                  y={826}
                  width={792 * tempPercent}
                  height={36}
                  rx={18}
                  fill="url(#ch1_heat_bar)"
                />
                <text
                  x={560}
                  y={806}
                  fontFamily={MONO}
                  fontSize={20}
                  fontWeight={800}
                  fill={heatMotionOn > 0.1 ? "#ffffff" : "#8ba8d6"}
                >
                  {heatMotionOn > 0.1 ? "HEAT = ATOMIC MOTION" : "THERMAL ENERGY"}
                </text>
                <text
                  x={1360}
                  y={806}
                  textAnchor="end"
                  fontFamily={MONO}
                  fontSize={22}
                  fontWeight={800}
                  fill={boilSurge > 0.5 ? C.gold : C.cyan}
                >
                  {`${meterTempC} C`}
                </text>
              </g>
            </g>
          )}
        </svg>

        {b1LabelSolid > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: b1LabelSolid, pointerEvents: "none" }}>
            <MinimalLabel x={960} y={74} text="SOLID // LOCKED IN A GRID" color={C.cyan} size={34} />
          </div>
        )}
        {b1LabelLiquid > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: b1LabelLiquid, pointerEvents: "none" }}>
            <MinimalLabel x={960} y={74} text="LIQUID // MARBLES IN A BOWL" color="#68b8ff" size={34} />
          </div>
        )}
        {b1LabelGas > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: b1LabelGas, pointerEvents: "none" }}>
            <MinimalLabel x={960} y={74} text="GAS // BOILING AT 100 C" color={C.gold} size={34} />
          </div>
        )}
      </StageBeat>

      {/* ===================== BEAT 2: Idea 01 - The Giant Billiard Table ===================== */}
      <StageBeat frame={frame} from={fBilliard - 6} to={fLookInside - 4} fade={10}>
        <svg
          width={1920}
          height={1080}
          viewBox="0 0 1920 1080"
          style={{ position: "absolute", inset: 0 }}
        >
          <defs>
            <linearGradient
              id="ch1_table_felt"
              gradientUnits="userSpaceOnUse"
              x1={380}
              y1={230}
              x2={1540}
              y2={850}
            >
              <stop offset="0%" stopColor="#0a2638" />
              <stop offset="100%" stopColor="#051324" />
            </linearGradient>
          </defs>

          <g opacity={tableIn}>
            {/* Billiard Table Rail + Felt */}
            <rect
              x={360}
              y={215}
              width={1200}
              height={620}
              rx={36}
              fill="#0b1526"
              stroke="#4875a8"
              strokeWidth={4}
            />
            <rect
              x={396}
              y={251}
              width={1128}
              height={548}
              rx={22}
              fill="url(#ch1_table_felt)"
              stroke="#2d638a"
              strokeWidth={2}
            />

            {/* 6 Table Pockets */}
            {[
              [412, 267], [960, 260], [1508, 267],
              [412, 783], [960, 790], [1508, 783],
            ].map(([px, py], idx) => (
              <circle key={idx} cx={px} cy={py} r={20} fill="#030712" stroke="#1e3d59" strokeWidth={2} />
            ))}

            {/* Background gliding intact billiard spheres */}
            {BILLIARD_BALLS.map((b, idx) => {
              const bx = 960 + Math.sin(frame * b.fx + b.px) * b.ax;
              const by = 525 + Math.cos(frame * b.fy + b.py) * b.ay;
              const isHighlighted = idx === 0 && intactTagIn > 0.05 && bounceStage < 0.05;
              return (
                <g key={idx}>
                  <circle
                    cx={bx}
                    cy={by}
                    r={22}
                    fill={b.col}
                    style={{ filter: svgGlow(b.col, 8) }}
                  />
                  <circle cx={bx} cy={by} r={22} fill="none" stroke="#ffffff" strokeOpacity={0.35} strokeWidth={1.5} />
                  {isHighlighted && (
                    <g opacity={intactTagIn}>
                      <circle cx={bx} cy={by} r={34} fill="none" stroke={C.cyan} strokeWidth={3} strokeDasharray="6 4" />
                      <rect x={bx - 125} y={by - 78} width={250} height={36} rx={10} fill="#06142e" stroke={C.cyan} strokeWidth={2} />
                      <text x={bx} y={by - 54} textAnchor="middle" fontFamily={MONO} fontSize={18} fontWeight={800} fill={C.cyan}>
                        INTACT ATOM
                      </text>
                    </g>
                  )}
                </g>
              );
            })}

            {/* Center Colliding Hero Pair (on "collide and bounce away") */}
            {bounceStage > 0.01 && (
              <g>
                <circle
                  cx={960 - heroDist}
                  cy={525}
                  r={26}
                  fill="#ffffff"
                  style={{ filter: svgGlow(C.cyan, 12) }}
                />
                <circle
                  cx={960 + heroDist}
                  cy={525}
                  r={26}
                  fill={C.gold}
                  style={{ filter: svgGlow(C.gold, 12) }}
                />

                {/* Incoming or rebound vector arrows */}
                {collideTime < 0.45 ? (
                  <g opacity={0.85}>
                    <SvgArrow x1={960 - heroDist + 36} y1={525} x2={960 - heroDist + 95} y2={525} color={C.cyan} width={3.5} head={11} />
                    <SvgArrow x1={960 + heroDist - 36} y1={525} x2={960 + heroDist - 95} y2={525} color={C.gold} width={3.5} head={11} />
                  </g>
                ) : (
                  <g opacity={0.9}>
                    <SvgArrow x1={960 - heroDist - 36} y1={525} x2={960 - heroDist - 100} y2={525} color={C.cyan} width={3.5} head={11} />
                    <SvgArrow x1={960 + heroDist + 36} y1={525} x2={960 + heroDist + 100} y2={525} color={C.gold} width={3.5} head={11} />
                  </g>
                )}

                {collideFlash > 0.02 && (
                  <circle
                    cx={960}
                    cy={525}
                    r={28 + collideFlash * 60}
                    fill="none"
                    stroke="#ffffff"
                    strokeWidth={5 * collideFlash}
                    opacity={collideFlash}
                  />
                )}
              </g>
            )}

            <BadgeBox
              x={960}
              y={905}
              text={bounceStage > 0.45 ? "TOUCH-ONLY COLLISIONS" : "WHOLE ATOMS RACING THROUGH SPACE"}
              color={bounceStage > 0.45 ? C.gold : C.cyan}
              fontSize={23}
              alpha={tableIn}
            />
          </g>
        </svg>

        {b2LabelAlpha > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: b2LabelAlpha, pointerEvents: "none" }}>
            <MinimalLabel x={960} y={74} text="IDEA 01 // THE BILLIARD TABLE" color={C.cyan} size={36} />
          </div>
        )}
      </StageBeat>

      {/* ===================== BEAT 3: Inside One Atom -> Neutral Gas Tests ===================== */}
      <StageBeat frame={frame} from={fLookInside - 6} to={fKeepHeat - 4} fade={10}>
        <svg
          width={1920}
          height={1080}
          viewBox="0 0 1920 1080"
          style={{ position: "absolute", inset: 0 }}
        >
          <defs>
            <radialGradient id="ch1_nuc_glow" gradientUnits="userSpaceOnUse" cx={960} cy={495} r={120}>
              <stop offset="0%" stopColor="#ff5ce8" stopOpacity={0.55} />
              <stop offset="100%" stopColor="#ff5ce8" stopOpacity={0} />
            </radialGradient>
            <linearGradient id="ch1_magnet_u" gradientUnits="userSpaceOnUse" x1={1260} y1={350} x2={1410} y2={570}>
              <stop offset="0%" stopColor="#ef4444" />
              <stop offset="100%" stopColor="#3b82f6" />
            </linearGradient>
          </defs>

          {/* STAGE 3A: Zoom Inside One Neutral Atom (Retires cleanly at fDryAir) */}
          {s3AOut > 0.01 && (
            <g opacity={s3AOut * atomShellIn}>
              {/* Outer Neutral Ghost Boundary */}
              <circle
                cx={960}
                cy={495}
                r={260}
                fill="#071026"
                fillOpacity={0.68}
                stroke={neutralHaloIn > 0.3 ? C.green : "#2a4574"}
                strokeWidth={neutralHaloIn > 0.3 ? 4 : 2}
                strokeDasharray={neutralHaloIn > 0.5 ? undefined : "10 8"}
                style={{ filter: neutralHaloIn > 0.3 ? svgGlow(C.green, 12) : undefined }}
              />

              {/* Positive Nucleus */}
              {posNucIn > 0.01 && (
                <g opacity={posNucIn}>
                  <circle cx={960} cy={495} r={120} fill="url(#ch1_nuc_glow)" />
                  <circle cx={944} cy={485} r={22} fill="#ff4fb6" stroke="#ffd6f4" strokeWidth={2} />
                  <circle cx={976} cy={485} r={22} fill="#6b7a99" stroke="#cbd5e1" strokeWidth={2} />
                  <circle cx={960} cy={512} r={22} fill="#ff4fb6" stroke="#ffd6f4" strokeWidth={2} />
                  <text x={944} y={494} textAnchor="middle" fontFamily={MONO} fontSize={26} fontWeight={800} fill="#ffffff">+</text>
                  <text x={960} y={521} textAnchor="middle" fontFamily={MONO} fontSize={26} fontWeight={800} fill="#ffffff">+</text>

                  <SvgArrow x1={1242} y1={428} x2={1000} y2={482} color="#ff7ae5" width={3} head={10} />
                  <text x={1256} y={432} fontFamily={MONO} fontSize={22} fontWeight={800} fill="#ff7ae5">
                    POSITIVE NUCLEUS (+2)
                  </text>
                </g>
              )}

              {/* Orbiting Negative Electrons */}
              {negElecIn > 0.01 && (
                <g opacity={negElecIn}>
                  <g transform="translate(960, 495) rotate(-24)">
                    <ellipse cx={0} cy={0} rx={210} ry={78} fill="none" stroke={C.cyan} strokeOpacity={0.45} strokeWidth={2.5} />
                    <circle
                      cx={Math.cos(frame * 0.09) * 210}
                      cy={Math.sin(frame * 0.09) * 78}
                      r={14}
                      fill={C.cyan}
                      style={{ filter: svgGlow(C.cyan, 10) }}
                    />
                    <text
                      x={Math.cos(frame * 0.09) * 210}
                      y={Math.sin(frame * 0.09) * 78 + 5}
                      textAnchor="middle"
                      fontFamily={MONO}
                      fontSize={18}
                      fontWeight={800}
                      fill="#041024"
                    >
                      -
                    </text>
                  </g>
                  <g transform="translate(960, 495) rotate(24)">
                    <ellipse cx={0} cy={0} rx={210} ry={78} fill="none" stroke={C.cyan} strokeOpacity={0.45} strokeWidth={2.5} />
                    <circle
                      cx={Math.cos(frame * 0.09 + 2.6) * 210}
                      cy={Math.sin(frame * 0.09 + 2.6) * 78}
                      r={14}
                      fill={C.cyan}
                      style={{ filter: svgGlow(C.cyan, 10) }}
                    />
                    <text
                      x={Math.cos(frame * 0.09 + 2.6) * 210}
                      y={Math.sin(frame * 0.09 + 2.6) * 78 + 5}
                      textAnchor="middle"
                      fontFamily={MONO}
                      fontSize={18}
                      fontWeight={800}
                      fill="#041024"
                    >
                      -
                    </text>
                  </g>

                  <SvgArrow x1={680} y1={590} x2={795} y2={535} color={C.cyan} width={3} head={10} />
                  <text x={665} y={602} textAnchor="end" fontFamily={MONO} fontSize={22} fontWeight={800} fill={C.cyan}>
                    NEGATIVE ELECTRONS (-2)
                  </text>
                </g>
              )}

              {/* Charge Balance Pill */}
              {cancelIn > 0.01 && (
                <BadgeBox
                  x={960}
                  y={852}
                  text={neutralHaloIn > 0.5 ? "(+2) + (-2) = 0  // COMPLETELY NEUTRAL" : "(+2) + (-2) = 0  // CANCEL OUT"}
                  color={neutralHaloIn > 0.5 ? C.green : C.cyan}
                  fontSize={24}
                  icon={neutralHaloIn > 0.5 ? "check" : undefined}
                  alpha={cancelIn}
                />
              )}
            </g>
          )}

          {/* STAGE 3B: Two Neutral Proof Tests (Dry Air vs Electricity, Balloon vs Magnet) */}
          {test1In > 0.01 && (
            <g opacity={test1In}>
              {/* Test 1 Card: Dry Air Blocks Electricity */}
              <g transform={`translate(${test1Cx}, 510)`}>
                <rect x={-310} y={-240} width={620} height={480} rx={24} fill="#071024" stroke={C.red} strokeWidth={2.8} style={{ filter: svgGlow(C.red, 10) }} />
                <text x={0} y={-182} textAnchor="middle" fontFamily={MONO} fontSize={26} fontWeight={800} fill="#ffa8a8">
                  TEST 1: ELECTRICITY
                </text>

                {/* Battery + Open Air Gap Circuit */}
                <rect x={-230} y={-75} width={74} height={115} rx={10} fill="#16294a" stroke={C.cyan} strokeWidth={2.5} />
                <text x={-193} y={-12} textAnchor="middle" fontFamily={MONO} fontSize={20} fontWeight={800} fill={C.cyan}>12V</text>
                <line x1={-156} y1={-40} x2={-48} y2={-40} stroke="#f59e0b" strokeWidth={5} />
                <line x1={48} y1={-40} x2={160} y2={-40} stroke="#475569" strokeWidth={5} />
                <line x1={-156} y1={14} x2={160} y2={14} stroke="#475569" strokeWidth={5} />

                {/* Lightbulb staying dark */}
                <circle cx={195} cy={-15} r={34} fill="#0b1326" stroke="#64748b" strokeWidth={3} />
                <text x={195} y={-8} textAnchor="middle" fontFamily={MONO} fontSize={16} fontWeight={700} fill="#64748b">OFF</text>

                {/* Blocked current spark stopping at gap */}
                <circle cx={-48} cy={-40} r={9 + Math.sin(frame * 0.3) * 2} fill={C.red} style={{ filter: svgGlow(C.red, 8) }} />
                <rect x={-42} y={-78} width={84} height={44} rx={8} fill="#120b1f" stroke={C.red} strokeWidth={2} strokeDasharray="5 4" />
                <text x={0} y={-50} textAnchor="middle" fontFamily={MONO} fontSize={14} fontWeight={800} fill="#fca5a5">DRY AIR</text>

                <BadgeBox x={0} y={156} text="BLOCKS ELECTRICITY" color={C.red} fontSize={23} icon="cross" alpha={1} />
              </g>

              {/* Test 2 Card: Magnet Beside a Helium Balloon */}
              {test2In > 0.01 && (
                <g opacity={test2In} transform="translate(1385, 510)">
                  <rect x={-310} y={-240} width={620} height={480} rx={24} fill="#071024" stroke="#68b8ff" strokeWidth={2.8} style={{ filter: svgGlow("#68b8ff", 10) }} />
                  <text x={0} y={-182} textAnchor="middle" fontFamily={MONO} fontSize={26} fontWeight={800} fill="#a8d8ff">
                    TEST 2: MAGNETISM
                  </text>

                  {/* Magnet on Left Side of Card */}
                  <g transform="translate(-145, -18)">
                    <path
                      d="M -60,-65 L 10,-65 A 45,45 0 0 1 10,25 L -60,25"
                      fill="none"
                      stroke="#64748b"
                      strokeWidth={30}
                      strokeLinecap="butt"
                    />
                    <rect x={-70} y={-80} width={44} height={30} rx={4} fill="#ef4444" />
                    <rect x={-70} y={10} width={44} height={30} rx={4} fill="#3b82f6" />
                    <text x={-48} y={-59} textAnchor="middle" fontFamily={MONO} fontSize={18} fontWeight={800} fill="#fff">N</text>
                    <text x={-48} y={31} textAnchor="middle" fontFamily={MONO} fontSize={18} fontWeight={800} fill="#fff">S</text>
                  </g>

                  {/* Magnetic field lines passing right through balloon unaffected */}
                  <path d="M -70,-58 Q 20,-75 110,-48" fill="none" stroke="#60a5fa" strokeOpacity={0.45} strokeWidth={2.5} strokeDasharray="6 5" />
                  <path d="M -70,8 Q 20,25 110,-2" fill="none" stroke="#60a5fa" strokeOpacity={0.45} strokeWidth={2.5} strokeDasharray="6 5" />

                  {/* Steady Floating Helium Balloon */}
                  <g transform={`translate(105, ${(-35 + Math.sin(frame * 0.06) * 4).toFixed(1)})`}>
                    <ellipse cx={0} cy={0} rx={52} ry={66} fill="#14628c" fillOpacity={0.75} stroke={C.cyan} strokeWidth={3} />
                    <text x={0} y={8} textAnchor="middle" fontFamily={MONO} fontSize={26} fontWeight={800} fill="#d9f9ff">He</text>
                    <line x1={0} y1={66} x2={0} y2={98} stroke="#94a3b8" strokeWidth={2} />
                  </g>

                  {noPullIn > 0.01 && (
                    <g opacity={noPullIn} transform="translate(-125, 118)">
                      <SvgCross x={-62} y={0} size={18} color={C.red} />
                      <text x={-40} y={6} fontFamily={MONO} fontSize={20} fontWeight={800} fill="#fca5a5">NO PULL</text>
                    </g>
                  )}
                  {noPushIn > 0.01 && (
                    <g opacity={noPushIn} transform="translate(95, 118)">
                      <SvgCross x={-62} y={0} size={18} color={C.red} />
                      <text x={-40} y={6} fontFamily={MONO} fontSize={20} fontWeight={800} fill="#fca5a5">NO PUSH</text>
                    </g>
                  )}

                  <BadgeBox x={0} y={178} text="COMPLETELY UNAFFECTED" color="#68b8ff" fontSize={21} alpha={test2In} />
                </g>
              )}

              {invisibleIn > 0.01 && (
                <BadgeBox
                  x={960}
                  y={905}
                  text="TO ELECTRICITY & MAGNETISM, NEUTRAL GAS IS INVISIBLE"
                  color={C.gold}
                  fontSize={22}
                  alpha={invisibleIn}
                />
              )}
            </g>
          )}
        </svg>

        {b3ALabelAlpha > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: b3ALabelAlpha, pointerEvents: "none" }}>
            <MinimalLabel x={960} y={74} text="INSIDE A NEUTRAL ATOM" color={C.cyan} size={36} />
          </div>
        )}
        {b3BLabelAlpha > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: b3BLabelAlpha, pointerEvents: "none" }}>
            <MinimalLabel x={960} y={74} text="WHY NEUTRAL GAS IGNORES FORCES" color={C.gold} size={34} />
          </div>
        )}
      </StageBeat>

      {/* ===================== BEAT 4: Breaking Atoms Past 10,000 C (Ionization) ===================== */}
      <StageBeat frame={frame} from={fKeepHeat - 6} to={fCrookes - 4} fade={10}>
        {soupBgAlpha > 0.01 && (
          <KineticIllustration
            src="plasma/media/ch1-plasma-soup.jpg"
            alpha={soupBgAlpha}
            progress={ramp(frame, fKnockedOff, fCrookes, 0, 1)}
            zoomFrom={1.0}
            zoomTo={1.09}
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
            <linearGradient id="ch1_scurve" gradientUnits="userSpaceOnUse" x1={520} y1={720} x2={1400} y2={300}>
              <stop offset="0%" stopColor={C.cyan} />
              <stop offset="100%" stopColor="#ff5ce8" />
            </linearGradient>
          </defs>

          {/* STAGE 4A: 100 C Boiling vs Atom Breaking Energy (Retires cleanly at fPast10k) */}
          {s4AOut > 0.01 && s4AIn > 0.01 && (
            <g opacity={s4AOut * s4AIn}>
              <g transform={`translate(${interpolate(surgeRightIn, [0, 1], [960, 600]).toFixed(1)}, 500)`}>
                <rect x={-290} y={-180} width={580} height={360} rx={24} fill="#071024" stroke="#68b8ff" strokeWidth={2.6} />
                <text x={0} y={-115} textAnchor="middle" fontFamily={MONO} fontSize={30} fontWeight={800} fill="#68b8ff">
                  100 C // BOILING WATER
                </text>
                {/* Whole intact water clusters drifting apart */}
                <circle cx={-105} cy={-5} r={24} fill={C.cyan} />
                <circle cx={105} cy={-5} r={24} fill={C.cyan} />
                <SvgArrow x1={-55} y1={-5} x2={55} y2={-5} color="#68b8ff" width={3} head={10} />
                {atomStayIn > 0.01 && (
                  <BadgeBox x={0} y={115} text="ATOMS STAY INTACT" color={C.green} fontSize={22} icon="check" alpha={atomStayIn} />
                )}
              </g>

              {surgeRightIn > 0.01 && (
                <g opacity={surgeRightIn}>
                  <SvgArrow x1={910} y1={500} x2={1035} y2={500} color="#ff5ce8" width={5} head={14} />
                  <rect x={1055} y={320} width={580} height={360} rx={24} fill="#190a2b" stroke="#ff5ce8" strokeWidth={3} style={{ filter: svgGlow("#ff5ce8", 12) }} />
                  <text x={1345} y={445} textAnchor="middle" fontFamily={MONO} fontSize={32} fontWeight={800} fill="#ff7ae5">
                    BREAKING AN ATOM
                  </text>
                  <text x={1345} y={510} textAnchor="middle" fontFamily={INTER} fontSize={28} fontWeight={600} fill="#ffffff">
                    Takes FAR more energy
                  </text>
                  <text x={1345} y={565} textAnchor="middle" fontFamily={MONO} fontSize={34} fontWeight={800} fill={C.gold}>
                    &gt; 10,000 C
                  </text>
                </g>
              )}
            </g>
          )}

          {/* STAGE 4B: Violent Collision Past 10,000 C & 13.6 eV Ripping Free (Retires cleanly at fNoBoiling) */}
          {s4BOut > 0.01 && crashStageIn > 0.01 && (
            <g opacity={s4BOut * crashStageIn}>
              <FactModelPill kind="fact" x={960} y={146} alpha={s4BOut * crashStageIn} />

              <BadgeBox x={960} y={230} text="> 10,000 C // VIOLENT CRASHES" color="#ff68e8" fontSize={26} alpha={crashStageIn} />

              {/* Atom 1 racing from left */}
              {(() => {
                const cX1 = interpolate(crashApproach, [0, 1], [480, 912]) - crashRip * 120;
                const cX2 = interpolate(crashApproach, [0, 1], [1440, 1008]) + crashRip * 120;
                const e1X = cX1 + Math.cos(frame * 0.25) * 65 - crashRip * 280;
                const e1Y = 510 + Math.sin(frame * 0.25) * 65 - crashRip * 190;
                const e2X = cX2 - Math.cos(frame * 0.25) * 65 + crashRip * 290;
                const e2Y = 510 - Math.sin(frame * 0.25) * 65 + crashRip * 170;

                return (
                  <g>
                    {crashRip < 0.2 && (
                      <g opacity={1 - crashRip * 5}>
                        <circle cx={cX1} cy={510} r={66} fill="none" stroke={C.cyan} strokeOpacity={0.5} strokeWidth={2.5} />
                        <circle cx={cX2} cy={510} r={66} fill="none" stroke={C.cyan} strokeOpacity={0.5} strokeWidth={2.5} />
                      </g>
                    )}

                    {/* Proton cores */}
                    <circle cx={cX1} cy={510} r={24} fill="#ff4fb6" style={{ filter: svgGlow("#ff4fb6", 12) }} />
                    <text x={cX1} y={519} textAnchor="middle" fontFamily={MONO} fontSize={26} fontWeight={800} fill="#fff">+</text>

                    <circle cx={cX2} cy={510} r={24} fill="#ff4fb6" style={{ filter: svgGlow("#ff4fb6", 12) }} />
                    <text x={cX2} y={519} textAnchor="middle" fontFamily={MONO} fontSize={26} fontWeight={800} fill="#fff">+</text>

                    {/* Electrons ripped cleanly free on crash */}
                    <circle cx={e1X} cy={e1Y} r={14} fill={C.cyan} style={{ filter: svgGlow(C.cyan, 14) }} />
                    <text x={e1X} y={e1Y + 5} textAnchor="middle" fontFamily={MONO} fontSize={18} fontWeight={800} fill="#041024">-</text>

                    <circle cx={e2X} cy={e2Y} r={14} fill={C.cyan} style={{ filter: svgGlow(C.cyan, 14) }} />
                    <text x={e2X} y={e2Y + 5} textAnchor="middle" fontFamily={MONO} fontSize={18} fontWeight={800} fill="#041024">-</text>

                    {crashRip > 0.04 && crashRip < 0.65 && (
                      <circle
                        cx={960}
                        cy={510}
                        r={30 + crashRip * 240}
                        fill="none"
                        stroke="#ffffff"
                        strokeWidth={5 * (1 - crashRip)}
                        opacity={1 - crashRip}
                      />
                    )}
                  </g>
                );
              })()}

              {eV136In > 0.01 && (
                <BadgeBox
                  x={960}
                  y={845}
                  text="HYDROGEN BREAKING POINT // 13.6 eV"
                  color={C.gold}
                  fontSize={26}
                  alpha={eV136In}
                />
              )}
            </g>
          )}

          {/* STAGE 4C: Gradual Ionization S-Curve (Retires cleanly at fTwoGroups) */}
          {s4COut > 0.01 && curveStageIn > 0.01 && (
            <g opacity={s4COut * curveStageIn}>
              <rect x={410} y={205} width={1100} height={630} rx={26} fill="#060f22" fillOpacity={0.93} stroke="#365585" strokeWidth={2.5} />

              {/* Chart Axes */}
              <line x1={540} y1={715} x2={1390} y2={715} stroke="#7896c4" strokeWidth={3} />
              <line x1={540} y1={715} x2={540} y2={280} stroke="#7896c4" strokeWidth={3} />
              <text x={965} y={768} textAnchor="middle" fontFamily={MONO} fontSize={21} fontWeight={700} fill="#a8c4ed">
                TEMPERATURE / ENERGY
              </text>
              <text x={495} y={500} textAnchor="middle" fontFamily={MONO} fontSize={21} fontWeight={700} fill="#a8c4ed" transform="rotate(-90, 495, 500)">
                IONIZED %
              </text>

              {/* Sharp Boiling Cliff Crossed Out */}
              <g opacity={0.45}>
                <polyline points="540,715 920,715 920,310 1370,310" fill="none" stroke={C.red} strokeWidth={3.5} strokeDasharray="8 6" />
              </g>
              {cliffSlashIn > 0.01 && (
                <g opacity={cliffSlashIn}>
                  <BadgeBox x={960} y={885} text="NO SHARP BOILING POINT" color={C.red} fontSize={24} icon="cross" alpha={cliffSlashIn} />
                </g>
              )}

              {/* Smooth Gradual Ionization S-Curve */}
              {sCurveProg > 0.01 && (() => {
                const t = sCurveProg;
                const mt = 1 - t;
                const bx = mt * mt * mt * 540 + 3 * mt * mt * t * 770 + 3 * mt * t * t * 850 + t * t * t * 1370;
                const by = mt * mt * mt * 712 + 3 * mt * mt * t * 710 + 3 * mt * t * t * 350 + t * t * t * 312;
                return (
                  <g>
                    <path
                      d="M 540,712 C 770,710 850,350 1370,312"
                      fill="none"
                      stroke="url(#ch1_scurve)"
                      strokeWidth={7}
                      pathLength={1000}
                      strokeDasharray={1000}
                      strokeDashoffset={1000 * (1 - t)}
                      strokeLinecap="round"
                      style={{ filter: svgGlow("#ff5ce8", 12) }}
                    />
                    <circle
                      cx={bx}
                      cy={by}
                      r={12}
                      fill="#ffffff"
                      style={{ filter: svgGlow(C.cyan, 10) }}
                    />
                  </g>
                );
              })()}
            </g>
          )}

          {/* STAGE 4D: Two Roaming Groups (Fast Negative e- vs Heavy Positive Ions) */}
          {popStageIn > 0.01 && (
            <g opacity={popStageIn}>
              {/* Top Lane: Featherweight Fast Electrons */}
              {fastLaneIn > 0.01 && (
                <g opacity={fastLaneIn}>
                  <rect x={300} y={240} width={1320} height={265} rx={24} fill="#06152b" fillOpacity={0.93} stroke={C.cyan} strokeWidth={2.8} style={{ filter: svgGlow(C.cyan, 10) }} />
                  <text x={360} y={300} fontFamily={MONO} fontSize={26} fontWeight={800} fill={C.cyan}>
                    GROUP 1: TINY, FAST NEGATIVE ELECTRONS (-)
                  </text>
                  {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => {
                    const ex = 960 + Math.sin(frame * (0.14 + (i % 3) * 0.03) + i * 1.4) * 580;
                    const ey = 398 + Math.cos(frame * 0.16 + i * 2.1) * 44;
                    return (
                      <g key={i}>
                        <line x1={ex - 38} y1={ey} x2={ex} y2={ey} stroke={C.cyan} strokeOpacity={0.5} strokeWidth={4} strokeLinecap="round" />
                        <circle cx={ex} cy={ey} r={11} fill={C.cyan} style={{ filter: svgGlow(C.cyan, 8) }} />
                      </g>
                    );
                  })}
                </g>
              )}

              {/* Bottom Lane: Heavy Positive Ions */}
              {heavyLaneIn > 0.01 && (
                <g opacity={heavyLaneIn}>
                  <rect x={300} y={555} width={1320} height={265} rx={24} fill="#180c29" fillOpacity={0.93} stroke="#ff68e8" strokeWidth={2.8} style={{ filter: svgGlow("#ff68e8", 10) }} />
                  <text x={360} y={615} fontFamily={MONO} fontSize={26} fontWeight={800} fill="#ff7ae5">
                    GROUP 2: HEAVIER POSITIVE IONS (+)
                  </text>
                  {[0, 1, 2, 3, 4].map((i) => {
                    const ix = 960 + Math.sin(frame * 0.025 + i * 1.6) * 500;
                    const iy = 720 + Math.cos(frame * 0.03 + i * 2.2) * 32;
                    return (
                      <g key={i}>
                        <circle cx={ix} cy={iy} r={34} fill="#ff4fb6" fillOpacity={0.9} stroke="#ffd6f4" strokeWidth={2.5} style={{ filter: svgGlow("#ff4fb6", 10) }} />
                        <text x={ix} y={iy + 11} textAnchor="middle" fontFamily={MONO} fontSize={32} fontWeight={800} fill="#ffffff">+</text>
                      </g>
                    );
                  })}
                </g>
              )}
            </g>
          )}
        </svg>

        {b4BLabelAlpha > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: b4BLabelAlpha, pointerEvents: "none" }}>
            <MinimalLabel x={960} y={74} text="CROSSING THE IONIZATION THRESHOLD" color="#ff7ae5" size={34} />
          </div>
        )}
        {b4CLabelAlpha > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: b4CLabelAlpha, pointerEvents: "none" }}>
            <MinimalLabel x={960} y={74} text="A GRADUAL BREAKUP AS HEAT CLIMBS" color={C.cyan} size={34} />
          </div>
        )}
        {b4DLabelAlpha > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: b4DLabelAlpha, pointerEvents: "none" }}>
            <MinimalLabel x={960} y={74} text="TWO ROAMING POPULATIONS" color={C.gold} size={36} />
          </div>
        )}
      </StageBeat>

      {/* ===================== BEAT 5: 1879 William Crookes & 1928 Irving Langmuir ===================== */}
      <StageBeat frame={frame} from={fCrookes - 6} to={fPauseObj - 4} fade={10}>
        {crookesBgAlpha > 0.01 && (
          <KineticIllustration
            src="plasma/media/ch1-crookes-tube.jpg"
            alpha={crookesBgAlpha}
            progress={ramp(frame, fCrookes, fPauseObj, 0, 1)}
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
          {/* Card 1: 1879 William Crookes */}
          {crookesIn > 0.01 && (
            <g opacity={crookesIn} transform={`translate(${crookesCx}, 545)`}>
              <rect x={-330} y={-280} width={660} height={560} rx={26} fill="#071024" fillOpacity={0.94} stroke="#c084ff" strokeWidth={2.8} style={{ filter: svgGlow("#c084ff", 10) }} />
              <text x={0} y={-215} textAnchor="middle" fontFamily={MONO} fontSize={28} fontWeight={800} letterSpacing={2} fill={C.gold}>
                1879 // WILLIAM CROOKES
              </text>

              {/* Crookes Vacuum Glass Tube */}
              <rect x={-240} y={-110} width={480} height={150} rx={75} fill="#0b1838" fillOpacity={0.85} stroke="#78a6e8" strokeWidth={3} />
              <rect x={-225} y={-55} width={22} height={40} rx={4} fill="#94a3b8" />

              {/* Glowing Beam Bending Downward Near Magnet */}
              <path
                d={`M -202,-35 Q 20,${(-35 + magnetBend * 62).toFixed(1)} 215,${(-35 + magnetBend * 52).toFixed(1)}`}
                fill="none"
                stroke="#ff68e8"
                strokeWidth={14}
                strokeLinecap="round"
                style={{ filter: svgGlow("#ff68e8", 12) }}
              />

              {/* Magnet Sliding Up from Below on fBendMagnet */}
              {magnetBend > 0.02 && (
                <g opacity={magnetBend} transform={`translate(20, ${(125 - magnetBend * 35).toFixed(1)})`}>
                  <rect x={-48} y={-26} width={96} height={52} rx={10} fill="#ef4444" stroke="#ffffff" strokeWidth={2} />
                  <text x={0} y={8} textAnchor="middle" fontFamily={MONO} fontSize={20} fontWeight={800} fill="#ffffff">MAGNET</text>
                </g>
              )}

              <BadgeBox x={0} y={208} text="FOURTH STATE OF MATTER" color={C.gold} fontSize={23} alpha={fourthBadgeIn} />
            </g>
          )}

          {/* Card 2: 1928 Irving Langmuir */}
          {langmuirIn > 0.01 && (
            <g opacity={langmuirIn} transform="translate(1390, 545)">
              <rect x={-330} y={-280} width={660} height={560} rx={26} fill="#071024" fillOpacity={0.94} stroke={C.cyan} strokeWidth={2.8} style={{ filter: svgGlow(C.cyan, 10) }} />
              <text x={0} y={-215} textAnchor="middle" fontFamily={MONO} fontSize={28} fontWeight={800} letterSpacing={2} fill={C.cyan}>
                1928 // IRVING LANGMUIR
              </text>

              {namedPlasmaIn > 0.01 && (
                <g opacity={namedPlasmaIn}>
                  <rect x={-230} y={-155} width={460} height={84} rx={18} fill="#180d36" stroke="#ff68e8" strokeWidth={2.5} />
                  <text x={0} y={-100} textAnchor="middle" fontFamily={MONO} fontSize={34} fontWeight={800} fill="#ff84f2">
                    NAMED IT: PLASMA
                  </text>
                </g>
              )}

              {/* Blood Plasma vs Electrified Plasma Analogy */}
              {bloodAnalogyIn > 0.01 && (
                <g opacity={bloodAnalogyIn}>
                  {/* Blood Vessel */}
                  <rect x={-250} y={-25} width={220} height={155} rx={18} fill="#240b18" stroke="#fb7185" strokeWidth={2} />
                  <circle cx={-190} cy={38} r={14} fill="#f43f5e" />
                  <circle cx={-125} cy={52} r={14} fill="#f43f5e" />
                  <circle cx={-85} cy={22} r={12} fill="#f43f5e" />
                  <text x={-140} y={108} textAnchor="middle" fontFamily={MONO} fontSize={16} fontWeight={800} fill="#fda4af">BLOOD PLASMA</text>

                  <SvgArrow x1={-22} y1={52} x2={22} y2={52} color={C.cyan} width={3.5} head={10} />

                  {/* Charged Medium */}
                  <rect x={30} y={-25} width={220} height={155} rx={18} fill="#091b38" stroke={C.cyan} strokeWidth={2} />
                  <circle cx={90} cy={40} r={14} fill="#ff68e8" />
                  <circle cx={155} cy={50} r={14} fill="#ff68e8" />
                  <circle cx={125} cy={18} r={8} fill={C.cyan} />
                  <circle cx={195} cy={26} r={8} fill={C.cyan} />
                  <text x={140} y={108} textAnchor="middle" fontFamily={MONO} fontSize={16} fontWeight={800} fill={C.cyan}>IONS + ELECTRONS</text>

                  <text x={0} y={196} textAnchor="middle" fontFamily={INTER} fontSize={23} fontWeight={600} fill="#dce8ff">
                    Loose charges suspended inside the flow
                  </text>
                </g>
              )}
            </g>
          )}
        </svg>

        {b5LabelAlpha > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: b5LabelAlpha, pointerEvents: "none" }}>
            <MinimalLabel x={960} y={74} text="HOW PLASMA GOT ITS NAME" color={C.cyan} size={36} />
          </div>
        )}
      </StageBeat>

      {/* ===================== BEAT 6: Fair Objection Handoff to Ch2 ===================== */}
      <StageBeat frame={frame} from={fPauseObj - 6} to={cue.len + 26} fade={10}>
        <svg
          width={1920}
          height={1080}
          viewBox="0 0 1920 1080"
          style={{ position: "absolute", inset: 0 }}
        >
          {/* Pause Bars Icon + Header Gliding Up */}
          {pauseEnter > 0.01 && (
            <g
              opacity={pauseEnter}
              transform={`translate(960, ${interpolate(pauseLift, [0, 1], [520, 215]).toFixed(1)})`}
            >
              <rect x={-36} y={-64} width={24} height={82} rx={8} fill={C.gold} style={{ filter: svgGlow(C.gold, 12) }} />
              <rect x={12} y={-64} width={24} height={82} rx={8} fill={C.gold} style={{ filter: svgGlow(C.gold, 12) }} />
              <text
                x={0}
                y={72}
                textAnchor="middle"
                fontFamily={MONO}
                fontSize={30}
                fontWeight={800}
                letterSpacing={2.5}
                fill={C.gold}
              >
                HOLD ON // A FAIR OBJECTION
              </text>
            </g>
          )}

          {/* Question 1 Card */}
          {objQ1In > 0.01 && (
            <g
              opacity={objQ1In}
              transform={`translate(960, ${interpolate(objQ1Shift, [0, 1], [540, 460]).toFixed(1)})`}
            >
              <rect x={-520} y={-95} width={1040} height={190} rx={24} fill="#071024" stroke={C.cyan} strokeWidth={2.8} style={{ filter: svgGlow(C.cyan, 10) }} />
              <text x={0} y={-18} textAnchor="middle" fontFamily={INTER} fontSize={28} fontWeight={500} fill="#a8c8f5">
                If you only heated a gas until electrons knocked loose...
              </text>
              <text x={0} y={40} textAnchor="middle" fontFamily={MONO} fontSize={36} fontWeight={800} fill="#ffffff">
                WHY CALL IT A NEW STATE?
              </text>
            </g>
          )}

          {/* Question 2 Card (Hook directly into Chapter 2) */}
          {objQ2In > 0.01 && (
            <g opacity={objQ2In} transform="translate(960, 710)">
              <rect x={-520} y={-95} width={1040} height={190} rx={24} fill="#180a29" stroke="#ff68e8" strokeWidth={3.2} style={{ filter: svgGlow("#ff68e8", 14) }} />
              <text x={0} y={14} textAnchor="middle" fontFamily={INTER} fontSize={44} fontWeight={700} fill="#ffffff">
                Isn't plasma still just really hot gas?
              </text>
            </g>
          )}
        </svg>
      </StageBeat>
    </AbsoluteFill>
  );
};
