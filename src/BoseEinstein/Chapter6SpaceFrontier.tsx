import React from "react";
import { useCurrentFrame } from "remotion";
import { C, INTER, MONO, svgGlow } from "../FiveHundredMileEmail/theme";
import { MinimalLabel } from "../CosmicSpeedLimit/ui";
import { makeBecCue } from "./timing";
import {
  BadgeBox,
  FactModelPill,
  KineticIllustration,
  StageBeat,
  SvgArrow,
  SvgCheck,
  SvgCross,
  clamp01,
  easeInOutCubic,
  ramp,
} from "../SolarDarkMatter/visuals";

const cue = makeBecCue("ch6");

// Upright parabolic magnetic bowl path
function buildBowlPath(
  cx: number,
  halfW: number,
  baseY: number,
  height: number,
): string {
  const steps = 60;
  let d = "";
  for (let i = 0; i <= steps; i++) {
    const u = -1 + (i / steps) * 2;
    const x = cx + u * halfW;
    const y = baseY - height * u * u;
    d +=
      i === 0
        ? `M ${x.toFixed(1)},${y.toFixed(1)}`
        : ` L ${x.toFixed(1)},${y.toFixed(1)}`;
  }
  return d;
}

// Smooth sinusoidal matter wave path
function buildSinePath(
  x0: number,
  x1: number,
  cy: number,
  amp: number,
  cycles: number,
  phase: number,
  envPow = 0,
): string {
  const steps = 96;
  let d = "";
  for (let i = 0; i <= steps; i++) {
    const u = i / steps;
    const x = x0 + u * (x1 - x0);
    const env = envPow > 0 ? Math.pow(Math.sin(u * Math.PI), envPow) : 1;
    const y = cy - Math.sin(u * Math.PI * 2 * cycles - phase) * amp * env;
    d +=
      i === 0
        ? `M ${x.toFixed(1)},${y.toFixed(1)}`
        : ` L ${x.toFixed(1)},${y.toFixed(1)}`;
  }
  return d;
}

const LOG_TEMPS = [
  { label: "300 K", sub: "Room", color: C.red },
  { label: "2.7 K", sub: "Space", color: C.gold },
  { label: "170 nK", sub: "1995 BEC", color: C.cyan },
  { label: "38 pK", sub: "Drop Tower", color: C.green },
];

const LATTICE_ATOMS: { gx: number; gy: number }[] = [];
for (let r = 0; r < 4; r++) {
  for (let cIdx = 0; cIdx < 5; cIdx++) {
    LATTICE_ATOMS.push({ gx: -160 + cIdx * 80, gy: -145 + r * 62 });
  }
}

export const Chapter6SpaceFrontier: React.FC = () => {
  const frame = useCurrentFrame();

  // ---- Beat 1: Gravity Obstacle ----
  const cGrav = cue("gravity. Switch");
  const cSwitchOff = cue("Switch off the magnetic bowl");
  const cYanks = cue("yanks the cloud");
  const cMs = cue("tens of milliseconds");
  const cHold = cue("Holding it up");
  const cTight = cue("tight magnetic fields");
  const cSqueeze = cue("squeeze and disturb");
  const cSpace = cue("sent the lab to space");

  // ---- Beat 2: Cold Atom Lab & Bremen Tower ----
  const c2018 = cue("two thousand eighteen");
  const cCAL = cue("Cold Atom Lab");
  const cOpticalTable = cue("entire optical table");
  const cFridge = cue("mini-fridge-sized box");
  const cOrbital = cue("orbital free fall");
  const cFullSec = cue("over a full second");
  const c2023 = cue("twenty-three and twenty-four");
  const cDual = cue("dual-species rubidium and potassium");
  const cOrbInt = cue("matter-wave interferometry in orbit");
  const cMeanwhile = cue("Meanwhile, researchers");
  const cBremen = cue("one-hundred-twenty-meter drop tower");
  const cLensed = cue("lensed a falling rubidium wave");
  const c38pk = cue("thirty-eight picokelvins");
  const cTrillionths = cue("thirty-eight trillionths");

  // ---- Beat 3: Confirmed Today vs Live Frontier ----
  const cSeparate = cue("separate confirmed milestones");
  const cConfToday = cue("Confirmed today:");
  const cSensors = cue("cold-atom sensors");
  const cGravShifts = cue("tiny gravity shifts");
  const cSpaceProof = cue("interferometry works in space");
  const cLoadGrids = cue("load condensates into grids");
  const cSim = cue("quantum simulators");
  const cComplex = cue("complex materials");
  const cFrontier = cue("On the live frontier");
  const cGpsFree = cue("GPS-free quantum navigation");
  const cShiftPhase = cue("shift phase whenever");
  const cTurns = cue("turns or accelerates");
  const cSubs = cue("submarines, ships, and spacecraft");
  const cNoSat = cue("without satellite signals");
  const cFutureOrb = cue("Future orbital interferometers");
  const cWater = cue("hidden groundwater");
  const cIce = cue("melting ice sheets");
  const cEquiv = cue("Einstein's equivalence principle");
  const cDarkGrav = cue("faint dark-matter or gravitational waves");

  // ---- Beat 4: Honest Engineering Hurdle ----
  const cHurdle = cue("Be honest about the hurdle");
  const cVacCham = cue("vacuum chambers");
  const cStabLasers = cue("stabilized lasers");
  const cMagShields = cue("magnetic shields");
  const cRugged = cue("rugged field gear");
  const cClimb = cue("steep engineering climb");

  // ---- Beat 5: Bringing All Four Pictures Home ----
  const cBringHome = cue("Bring all four pictures home");
  const cPic1 = cue("Cool billiard-ball atoms");
  const cPond = cue("pond ripples overlap");
  const cVip = cue("VIP front row");
  const cFerm = cue("fermions keep separate seats");
  const cHail = cue("laser hailstorm");
  const cSoup = cue("hot soup");
  const cNoiseFades = cue("thermal noise fades");
  const cWavesAlong = cue("matter was waves all along");

  // ---- Beat 6: Closing A/B Comment Fork + Subscribe CTA ----
  const cPickAB = cue("Pick A or B in the comments");
  const cOptA = cue("A: Freezing");
  const cOptB = cue("Or B: Watching");
  const cDropAB = cue("Drop A or B below");
  const cHitSub = cue("hit subscribe");

  // =========================================================================
  // BEAT 1 VALUES -- Ground Lab Obstacle: Gravity
  // =========================================================================
  const b1To = c2018 - 2;
  const b1BgProg = clamp01(frame / Math.max(1, b1To));
  const hdr1PreA =
    clamp01(frame / 10) * (1 - ramp(frame, cGrav - 10, cGrav, 0, 1));
  const hdr1GravA =
    ramp(frame, cGrav, cGrav + 10, 0, 1) *
    (1 - ramp(frame, cSpace - 10, cSpace, 0, 1));
  const hdr1SpaceA = ramp(frame, cSpace, cSpace + 10, 0, 1);

  const gravA = ramp(frame, cGrav, cGrav + 12, 0, 1);
  const trapOffP = ramp(frame, cSwitchOff, cSwitchOff + 10, 0, 1);
  const yankDropP = easeInOutCubic(
    clamp01((frame - cYanks) / Math.max(18, cMs - cYanks + 12)),
  );
  const msA = ramp(frame, cMs, cMs + 12, 0, 1);
  const msVal = Math.round(yankDropP * 25);

  const b1LeftH = 425 + msA * 160;
  const holdA = ramp(frame, cHold + 5, cHold + 17, 0, 1);
  const b1Slide = easeInOutCubic(clamp01((frame - (cHold - 12)) / 17));
  const b1LeftCx = 960 - 425 * b1Slide;

  const tightP = ramp(frame, cTight, cTight + 14, 0, 1);
  const squeezeP = ramp(frame, cSqueeze, cSqueeze + 14, 0, 1);
  const spaceA = ramp(frame, cSpace, cSpace + 14, 0, 1);

  // =========================================================================
  // BEAT 2 VALUES -- Cold Atom Lab on ISS + Bremen Drop Tower
  // =========================================================================
  const b2From = c2018 - 2;
  const b2To = cSeparate - 2;
  const b2BgProg = clamp01((frame - b2From) / Math.max(1, b2To - b2From));

  const s2aAlpha =
    ramp(frame, c2018, c2018 + 12, 0, 1) *
    (1 - ramp(frame, cMeanwhile - 12, cMeanwhile, 0, 1));
  const calA = ramp(frame, cCAL, cCAL + 12, 0, 1);
  const hdr2aLaunchA = s2aAlpha * (1 - ramp(frame, cCAL - 10, cCAL, 0, 1));
  const hdr2aIssA = s2aAlpha * calA;
  const opticalTableA = ramp(frame, cOpticalTable, cOpticalTable + 12, 0, 1);
  const tableSlide = easeInOutCubic(clamp01((frame - (cFridge - 12)) / 17));
  const fridgeA = ramp(frame, cFridge + 5, cFridge + 17, 0, 1);
  const issCardH = 400 + opticalTableA * 185;
  const orbitalA = ramp(frame, cOrbital + 5, cOrbital + 17, 0, 1);
  const issSlide = easeInOutCubic(clamp01((frame - (cOrbital - 12)) / 17));
  const issCx = 960 - 425 * issSlide;
  const fullSecA = ramp(frame, cFullSec, cFullSec + 12, 0, 1);
  const freeFallCardH = 400 + fullSecA * 185;
  const dual2023A = ramp(frame, c2023, c2023 + 12, 0, 1);
  const dualSpeciesA = ramp(frame, cDual, cDual + 12, 0, 1);
  const orbIntA = ramp(frame, cOrbInt, cOrbInt + 12, 0, 1);

  // Sub-stage 2B (Bremen Drop Tower) -> enters strictly at cMeanwhile
  const s2bAlpha = ramp(frame, cMeanwhile, cMeanwhile + 14, 0, 1);
  const bremenA = ramp(frame, cBremen, cBremen + 12, 0, 1);
  const hdr2bEarthA = s2bAlpha * (1 - ramp(frame, cBremen - 10, cBremen, 0, 1));
  const hdr2bBremenA = s2bAlpha * bremenA;
  const lensedA = ramp(frame, cLensed + 5, cLensed + 17, 0, 1);
  const lensedP = easeInOutCubic(clamp01((frame - cLensed) / 36));
  const towerLeftX =
    485 * (1 - easeInOutCubic(clamp01((frame - (cLensed - 12)) / 17)));
  const pk38A = ramp(frame, c38pk, c38pk + 12, 0, 1);
  const trillA = ramp(frame, cTrillionths, cTrillionths + 12, 0, 1);
  const towerRightH = 190 + pk38A * 185 + trillA * 245;

  // =========================================================================
  // BEAT 3 VALUES -- Confirmed Today vs Live Frontier
  // =========================================================================
  const b3From = cSeparate - 2;
  const b3To = cHurdle - 2;
  const b3BgProg = clamp01((frame - b3From) / Math.max(1, b3To - b3From));

  // Sub-stage 3A: Confirmed Milestones (retires cleanly before cFrontier)
  const s3aAlpha =
    ramp(frame, cSeparate, cSeparate + 12, 0, 1) *
    (1 - ramp(frame, cFrontier - 12, cFrontier, 0, 1));
  const splitIntroA =
    ramp(frame, cSeparate, cSeparate + 10, 0, 1) *
    (1 - ramp(frame, cSensors - 10, cSensors, 0, 1));
  const hdr3aSepA =
    ramp(frame, cSeparate, cSeparate + 10, 0, 1) *
    (1 - ramp(frame, cConfToday - 10, cConfToday, 0, 1));
  const hdr3aConfA =
    ramp(frame, cConfToday, cConfToday + 10, 0, 1) *
    (1 - ramp(frame, cFrontier - 10, cFrontier, 0, 1));
  const confTodayA = ramp(frame, cConfToday, cConfToday + 10, 0, 1);

  const sensorsA = ramp(frame, cSensors, cSensors + 12, 0, 1);
  const gravShiftsA = ramp(frame, cGravShifts, cGravShifts + 12, 0, 1);
  const spaceProofA = ramp(frame, cSpaceProof, cSpaceProof + 12, 0, 1);
  const p1CardH = 391 + gravShiftsA * 99 + spaceProofA * 60;
  const loadGridsA = ramp(frame, cLoadGrids + 5, cLoadGrids + 17, 0, 1);
  const p1Slide = easeInOutCubic(clamp01((frame - (cLoadGrids - 12)) / 17));
  const p1Cx = 960 - 425 * p1Slide;
  const simA = ramp(frame, cSim, cSim + 12, 0, 1);
  const complexA = ramp(frame, cComplex, cComplex + 12, 0, 1);
  const p2CardH = 391 + simA * 99 + complexA * 60;

  // Sub-stage 3B: Live Frontier GPS-Free Navigation (retires cleanly before cFutureOrb)
  const s3bAlpha =
    ramp(frame, cFrontier, cFrontier + 12, 0, 1) *
    (1 - ramp(frame, cFutureOrb - 12, cFutureOrb, 0, 1));
  const gpsFreeA = ramp(frame, cGpsFree, cGpsFree + 12, 0, 1);
  const shiftPhaseA = ramp(frame, cShiftPhase, cShiftPhase + 12, 0, 1);
  const gyroCardH = 400 + shiftPhaseA * 185;
  const turnsOsc =
    ramp(frame, cTurns, cTurns + 14, 0, 1) * Math.sin((frame - cTurns) * 0.08);
  const subsTileA = [
    ramp(frame, cSubs, cSubs + 12, 0, 1),
    ramp(frame, cSubs + 24, cSubs + 36, 0, 1),
    ramp(frame, cSubs + 48, cSubs + 60, 0, 1),
  ];
  const noSatA = ramp(frame, cNoSat, cNoSat + 12, 0, 1);
  const navOpenP = ramp(frame, cFrontier, cFrontier + 16, 0, 1);
  const navRightH = 410 + navOpenP * 175;

  // Sub-stage 3C: Live Frontier Orbital Interferometers (cFutureOrb..cHurdle)
  const s3cAlpha = ramp(frame, cFutureOrb, cFutureOrb + 12, 0, 1);
  const waterA = ramp(frame, cWater, cWater + 8, 0, 1);
  const iceA = ramp(frame, cIce, cIce + 8, 0, 1);
  const equivA = ramp(frame, cEquiv + 5, cEquiv + 15, 0, 1);
  const darkGravA = ramp(frame, cDarkGrav + 5, cDarkGrav + 15, 0, 1);
  const fSlide1 = easeInOutCubic(clamp01((frame - (cEquiv - 12)) / 17));
  const fSlide2 = easeInOutCubic(clamp01((frame - (cDarkGrav - 12)) / 17));
  const orbC1X = 960 - 275 * fSlide1 - 265 * fSlide2;
  const orbC2X = 1235 - 275 * fSlide2;

  // =========================================================================
  // BEAT 4 VALUES -- Honest Engineering Hurdle
  // =========================================================================
  const b4From = cHurdle - 2;
  const b4To = cBringHome - 2;
  const b4BgProg = clamp01((frame - b4From) / Math.max(1, b4To - b4From));

  const hurdleIntroA =
    ramp(frame, cHurdle, cHurdle + 10, 0, 1) *
    (1 - ramp(frame, cVacCham - 38, cVacCham - 28, 0, 1));
  const vacChamA = ramp(frame, cVacCham - 28, cVacCham - 16, 0, 1);
  const stabLasersA = ramp(frame, cStabLasers, cStabLasers + 10, 0, 1);
  const magShieldsA = ramp(frame, cMagShields, cMagShields + 10, 0, 1);
  const rackH = 225 + stabLasersA * 160 + magShieldsA * 165;
  const ruggedA = ramp(frame, cRugged + 5, cRugged + 17, 0, 1);
  const rackSlide = easeInOutCubic(clamp01((frame - (cRugged - 12)) / 17));
  const rackCx = 960 - 425 * rackSlide;
  const climbA = ramp(frame, cClimb, cClimb + 12, 0, 1);

  // =========================================================================
  // BEAT 5 VALUES -- Bringing All Four Pictures Home
  // =========================================================================
  const b5From = cBringHome - 2;
  const b5To = cPickAB - 2;
  const b5BgProg = clamp01((frame - b5From) / Math.max(1, b5To - b5From));

  const b5IntroA =
    ramp(frame, cBringHome, cBringHome + 10, 0, 1) *
    (1 - ramp(frame, cPic1 - 8, cPic1, 0, 1));
  const pic1A = ramp(frame, cPic1, cPic1 + 10, 0, 1);
  const pondOverP = ramp(frame, cPond, cPond + 12, 0, 1);
  const vipA = ramp(frame, cVip, cVip + 10, 0, 1);
  const fermA = ramp(frame, cFerm, cFerm + 10, 0, 1);
  const hailA = ramp(frame, cHail, cHail + 10, 0, 1);
  const soupA = ramp(frame, cSoup, cSoup + 10, 0, 1);
  const noiseFadeP = ramp(frame, cNoiseFades, cNoiseFades + 16, 0, 1);
  const wavesAlongA = ramp(frame, cWavesAlong, cWavesAlong + 14, 0, 1);
  const gridDim = 1 - noiseFadeP * 0.66;

  // =========================================================================
  // BEAT 6 VALUES -- Closing A/B Comment Fork + Subscribe CTA (NO FADE OUT!)
  // =========================================================================
  const b6From = cPickAB - 2;
  const b6To = cue.len + 70; // 5233 > seqLen (5205): holds at opacity 1 through last frame!
  const b6BgProg = clamp01((frame - b6From) / Math.max(1, b6To - b6From));

  const pickBridgeA =
    ramp(frame, cPickAB, cPickAB + 10, 0, 1) *
    (1 - ramp(frame, cOptA - 10, cOptA, 0, 1));
  const optAA = ramp(frame, cOptA, cOptA + 12, 0, 1);
  const optBA = ramp(frame, cOptB + 5, cOptB + 17, 0, 1);
  const optASlide = easeInOutCubic(clamp01((frame - (cOptB - 12)) / 17));
  const optACx = 960 - 415 * optASlide;
  const dropABA = ramp(frame, cDropAB, cDropAB + 12, 0, 1);
  const hitSubA = ramp(frame, cHitSub, cHitSub + 12, 0, 1);
  const bellSwing = Math.sin(Math.max(0, frame - cHitSub) * 0.25) * 14 * hitSubA;

  return (
    <div style={{ position: "absolute", inset: 0 }}>
      {/* =================================================================== */}
      {/* BEAT 1 -- The Stubborn Obstacle on Earth: Gravity                    */}
      {/* =================================================================== */}
      <StageBeat frame={frame} from={0} to={b1To}>
        <KineticIllustration
          src="boseeinstein/media/ch6-earth-orbit-lab.jpg"
          alpha={0.28}
          zoomFrom={1.0}
          zoomTo={1.07}
          progress={b1BgProg}
          tintOpacity={0.24}
        />

        <svg
          width={1920}
          height={1080}
          viewBox="0 0 1920 1080"
          style={{ position: "absolute", inset: 0 }}
        >
          <FactModelPill kind="limit" x={960} y={158} alpha={gravA} />

          {/* Left / Centered Card: Magnetic Bowl Switched Off */}
          <g transform={`translate(${b1LeftCx}, 525)`}>
            <defs>
              <clipPath id="ch6_b1_left">
                <rect x={-355} y={-295} width={710} height={b1LeftH} rx={24} />
              </clipPath>
            </defs>
            <rect
              x={-355}
              y={-295}
              width={710}
              height={b1LeftH}
              rx={24}
              fill="#061026"
              fillOpacity={0.92}
              stroke={trapOffP > 0.4 ? C.red : C.cyan}
              strokeOpacity={0.72}
              strokeWidth={2.2}
            />
            <g clipPath="url(#ch6_b1_left)">
              <text
                x={0}
                y={-246}
                textAnchor="middle"
                fontFamily={MONO}
                fontSize={20}
                fontWeight={800}
                letterSpacing={1.5}
                fill={trapOffP > 0.4 ? C.red : C.cyan}
              >
                {trapOffP > 0.4
                  ? "GROUND LAB: MAGNETIC BOWL OFF"
                  : "GROUND LAB: FRAGILE SUPER-ATOM"}
              </text>

              {/* Chamber inner viewport */}
              <rect
                x={-305}
                y={-215}
                width={610}
                height={315}
                rx={16}
                fill="#040a1a"
                stroke="#1c3560"
                strokeWidth={1.6}
              />

              {/* Magnetic bowl (solid when holding, dashed & dimmed when switched off) */}
              <path
                d={buildBowlPath(0, 148, -32, 96)}
                fill="none"
                stroke={trapOffP > 0.4 ? "#42587e" : C.cyan}
                strokeWidth={3.4}
                strokeDasharray={trapOffP > 0.4 ? "8 8" : undefined}
                opacity={1 - trapOffP * 0.55}
              />

              {/* Chamber metal floor */}
              <line
                x1={-255}
                y1={64}
                x2={255}
                y2={64}
                stroke={yankDropP > 0.7 ? C.red : "#324d7a"}
                strokeWidth={3.5}
                strokeLinecap="round"
              />
              <text
                x={0}
                y={86}
                textAnchor="middle"
                fontFamily={MONO}
                fontSize={14}
                fontWeight={700}
                fill={yankDropP > 0.7 ? C.red : C.dim}
              >
                VACUUM CHAMBER FLOOR
              </text>

              {/* Downward gravity vectors */}
              {gravA > 0.01 && (
                <g opacity={gravA}>
                  {[-190, 190].map((gx) => (
                    <g key={gx}>
                      <SvgArrow
                        x1={gx}
                        y1={-165}
                        x2={gx}
                        y2={-28}
                        color={C.red}
                        width={3}
                      />
                      <text
                        x={gx}
                        y={-180}
                        textAnchor="middle"
                        fontFamily={MONO}
                        fontSize={16}
                        fontWeight={800}
                        fill={C.red}
                      >
                        g = 9.8 m/s²
                      </text>
                    </g>
                  ))}
                </g>
              )}

              {/* Falling BEC cloud with gentle opening hover before yank */}
              {(() => {
                const hoverY = (1 - yankDropP) * Math.sin(frame * 0.08) * 3;
                const cy = -64 + hoverY + yankDropP * 104;
                const rx = 74 + yankDropP * 28;
                const ry = 22 - yankDropP * 6;
                return (
                  <ellipse
                    cx={0}
                    cy={cy}
                    rx={rx}
                    ry={ry}
                    fill={yankDropP > 0.8 ? C.red : C.cyan}
                    fillOpacity={0.46}
                    stroke={yankDropP > 0.8 ? C.red : "#aef6ff"}
                    strokeWidth={2.2}
                    style={{
                      filter: svgGlow(yankDropP > 0.8 ? C.red : C.cyan, 8),
                    }}
                  />
                );
              })()}

              {/* Free-fall millisecond counter box centered cleanly between g labels */}
              {yankDropP > 0.05 && (
                <g>
                  <rect
                    x={-56}
                    y={-200}
                    width={112}
                    height={30}
                    rx={15}
                    fill="#040b1c"
                    stroke={C.gold}
                    strokeOpacity={0.72}
                    strokeWidth={1.5}
                  />
                  <text
                    x={0}
                    y={-179}
                    textAnchor="middle"
                    fontFamily={MONO}
                    fontSize={18}
                    fontWeight={800}
                    fill={C.gold}
                  >
                    {`${msVal} ms`}
                  </text>
                </g>
              )}

              {/* Status box once ms hits (zero empty bottom void beforehand!) */}
              {msA > 0.01 && (
                <g opacity={msA}>
                  <rect
                    x={-285}
                    y={128}
                    width={570}
                    height={128}
                    rx={14}
                    fill="#040b1c"
                    stroke={C.red}
                    strokeOpacity={0.75}
                    strokeWidth={1.8}
                  />
                  <text
                    x={0}
                    y={178}
                    textAnchor="middle"
                    fontFamily={MONO}
                    fontSize={19}
                    fontWeight={800}
                    letterSpacing={1.2}
                    fill={C.red}
                  >
                    HITS FLOOR IN TENS OF MILLISECONDS
                  </text>
                  <text
                    x={0}
                    y={218}
                    textAnchor="middle"
                    fontFamily={INTER}
                    fontSize={20}
                    fontWeight={600}
                    fill={C.white}
                  >
                    Free-fall observation window ends almost instantly
                  </text>
                </g>
              )}
            </g>
          </g>

          {/* Right Card: Tight Magnetic Fields Squeeze & Disturb Wave */}
          {holdA > 0.01 && (() => {
            const ellRx = 95 - tightP * 6 - squeezeP * 26;
            const ellRy = 34 + tightP * 4 + squeezeP * 22;
            return (
              <g transform="translate(1385, 525)" opacity={holdA}>
                <rect
                  x={-355}
                  y={-295}
                  width={710}
                  height={585}
                  rx={24}
                  fill="#061026"
                  fillOpacity={0.94}
                  stroke={C.gold}
                  strokeOpacity={0.72}
                  strokeWidth={2.2}
                />
                <text
                  x={0}
                  y={-246}
                  textAnchor="middle"
                  fontFamily={MONO}
                  fontSize={20}
                  fontWeight={800}
                  letterSpacing={1.5}
                  fill={C.gold}
                >
                  MAGNETIC SUPPORT TRADE-OFF
                </text>

                <rect
                  x={-305}
                  y={-215}
                  width={610}
                  height={315}
                  rx={16}
                  fill="#040a1a"
                  stroke="#1c3560"
                  strokeWidth={1.6}
                />

                {/* Closing red/gold magnetic squeeze coils (tips always clear of cloud) */}
                {tightP > 0.01 && (
                  <g opacity={tightP}>
                    {[-1, 1].map((side) => {
                      const cxCoil = side * (196 - tightP * 40 - squeezeP * 20);
                      return (
                        <g key={side}>
                          <rect
                            x={cxCoil - 18}
                            y={-155}
                            width={36}
                            height={180}
                            rx={10}
                            fill="#1c1118"
                            stroke={C.red}
                            strokeWidth={2.4}
                          />
                          <SvgArrow
                            x1={cxCoil - side * 24}
                            y1={-65}
                            x2={side * (ellRx + 8)}
                            y2={-65}
                            color={C.red}
                            width={3}
                          />
                        </g>
                      );
                    })}
                  </g>
                )}

                {/* Distorted squeezed wave inside coils */}
                <ellipse
                  cx={0}
                  cy={-65}
                  rx={ellRx}
                  ry={ellRy}
                  fill={C.cyan}
                  fillOpacity={0.28}
                  stroke={squeezeP > 0.4 ? C.gold : C.cyan}
                  strokeWidth={2.6}
                />
                {squeezeP > 0.05 && (
                  <path
                    d={buildSinePath(
                      -58,
                      58,
                      -65,
                      16 * squeezeP,
                      4.5,
                      frame * 0.24,
                      0.8,
                    )}
                    fill="none"
                    stroke={C.red}
                    strokeWidth={2.6}
                    opacity={squeezeP}
                  />
                )}

                <rect
                  x={-285}
                  y={128}
                  width={570}
                  height={128}
                  rx={14}
                  fill="#040b1c"
                  stroke={C.gold}
                  strokeOpacity={0.7}
                  strokeWidth={1.8}
                />
                <text
                  x={0}
                  y={178}
                  textAnchor="middle"
                  fontFamily={MONO}
                  fontSize={19}
                  fontWeight={800}
                  letterSpacing={1.2}
                  fill={squeezeP > 0.4 ? C.red : C.gold}
                >
                  {squeezeP > 0.4
                    ? "FIELDS SQUEEZE AND DISTURB WAVE"
                    : "HEAVY COILS REQUIRED ON EARTH"}
                </text>
                <text
                  x={0}
                  y={218}
                  textAnchor="middle"
                  fontFamily={INTER}
                  fontSize={20}
                  fontWeight={600}
                  fill={C.white}
                >
                  Levitation forces corrupt ultra-fragile coherence
                </text>
              </g>
            );
          })()}

          <BadgeBox
            x={960}
            y={922}
            text="SOLUTION: MOVE THE LAB TO ORBIT"
            color={C.cyan}
            alpha={spaceA}
          />
        </svg>

        {hdr1PreA > 0.01 && (
          <div
            style={{
              position: "absolute",
              inset: 0,
              opacity: hdr1PreA,
              pointerEvents: "none",
            }}
          >
            <MinimalLabel
              x={960}
              y={80}
              size={36}
              text="THE EARTH LIMITATION"
              color={C.cyan}
            />
          </div>
        )}
        {hdr1GravA > 0.01 && (
          <div
            style={{
              position: "absolute",
              inset: 0,
              opacity: hdr1GravA,
              pointerEvents: "none",
            }}
          >
            <MinimalLabel
              x={960}
              y={80}
              size={36}
              text="ONE STUBBORN OBSTACLE: GRAVITY"
              color={C.red}
            />
          </div>
        )}
        {hdr1SpaceA > 0.01 && (
          <div
            style={{
              position: "absolute",
              inset: 0,
              opacity: hdr1SpaceA,
              pointerEvents: "none",
            }}
          >
            <MinimalLabel
              x={960}
              y={80}
              size={36}
              text="TAKING QUANTUM PHYSICS TO SPACE"
              color={C.cyan}
            />
          </div>
        )}
      </StageBeat>

      {/* =================================================================== */}
      {/* BEAT 2 -- NASA Cold Atom Lab on ISS + Bremen 120m Drop Tower         */}
      {/* =================================================================== */}
      <StageBeat frame={frame} from={b2From} to={b2To}>
        <KineticIllustration
          src="boseeinstein/media/ch6-earth-orbit-lab.jpg"
          alpha={0.3}
          zoomFrom={1.06}
          zoomTo={1.0}
          panXFrom={-16}
          panXTo={16}
          progress={b2BgProg}
          tintOpacity={0.22}
        />

        <svg
          width={1920}
          height={1080}
          viewBox="0 0 1920 1080"
          style={{ position: "absolute", inset: 0 }}
        >
          <defs>
            <linearGradient
              id="ch6_earth_limb"
              gradientUnits="userSpaceOnUse"
              x1={0}
              y1={40}
              x2={0}
              y2={110}
            >
              <stop offset="0%" stopColor={C.cyan} stopOpacity={0.55} />
              <stop offset="100%" stopColor="#071936" stopOpacity={0.95} />
            </linearGradient>
          </defs>

          {/* ---- Sub-stage 2A: NASA Cold Atom Lab on ISS ---- */}
          {s2aAlpha > 0.01 && (
            <g opacity={s2aAlpha}>
              <FactModelPill kind="experiment" x={960} y={158} alpha={1} />

              {/* Left / Centered ISS Card */}
              <g transform={`translate(${issCx}, 525)`}>
                <defs>
                  <clipPath id="ch6_b2_iss">
                    <rect x={-355} y={-295} width={710} height={issCardH} rx={24} />
                  </clipPath>
                </defs>
                <rect
                  x={-355}
                  y={-295}
                  width={710}
                  height={issCardH}
                  rx={24}
                  fill="#061026"
                  fillOpacity={0.93}
                  stroke={C.cyan}
                  strokeOpacity={0.72}
                  strokeWidth={2.2}
                />
                <g clipPath="url(#ch6_b2_iss)">
                  <text
                    x={0}
                    y={-246}
                    textAnchor="middle"
                    fontFamily={MONO}
                    fontSize={20}
                    fontWeight={800}
                    letterSpacing={1.5}
                    fill={C.cyan}
                  >
                    {calA > 0.3
                      ? "NASA COLD ATOM LAB"
                      : "2018 // ORBITAL LAUNCH"}
                  </text>

                  {/* Orbital ISS viewport with curved Earth limb anchored flush at side edges */}
                  <rect
                    x={-305}
                    y={-215}
                    width={610}
                    height={285}
                    rx={16}
                    fill="#030816"
                    stroke="#1c3560"
                    strokeWidth={1.6}
                  />
                  <path
                    d="M -305,70 Q 0,10 305,70 L 305,70 L -305,70 Z"
                    fill="url(#ch6_earth_limb)"
                  />
                  <path
                    d="M -303,70 Q 0,12 303,70"
                    fill="none"
                    stroke={C.cyan}
                    strokeOpacity={0.65}
                    strokeWidth={2.4}
                  />

                  {/* Minimal vector ISS silhouette hovering in orbit */}
                  <g
                    transform={`translate(0, ${-108 + Math.sin(frame * 0.05) * 4})`}
                  >
                    {/* Main truss */}
                    <line
                      x1={-150}
                      y1={0}
                      x2={150}
                      y2={0}
                      stroke="#b2c9eb"
                      strokeWidth={4}
                    />
                    {/* Solar array wings */}
                    {[-130, -92, 92, 130].map((sx) => (
                      <rect
                        key={sx}
                        x={sx - 12}
                        y={-56}
                        width={24}
                        height={112}
                        rx={3}
                        fill="#122f5e"
                        stroke="#5586cc"
                        strokeWidth={1.8}
                      />
                    ))}
                    {/* Central pressurized lab modules */}
                    <rect
                      x={-48}
                      y={-18}
                      width={96}
                      height={36}
                      rx={8}
                      fill="#182e52"
                      stroke="#dceaff"
                      strokeWidth={2}
                    />
                    {calA > 0.05 && (
                      <g opacity={calA}>
                        <rect
                          x={-22}
                          y={-13}
                          width={44}
                          height={26}
                          rx={5}
                          fill="#062238"
                          stroke={C.gold}
                          strokeOpacity={0.68 + 0.32 * Math.sin(frame * 0.14)}
                          strokeWidth={2.2}
                          style={{ filter: svgGlow(C.gold, 8) }}
                        />
                        <text
                          x={0}
                          y={-72}
                          textAnchor="middle"
                          fontFamily={MONO}
                          fontSize={16}
                          fontWeight={800}
                          fill={C.gold}
                        >
                          INTERNATIONAL SPACE STATION
                        </text>
                      </g>
                    )}
                  </g>

                  {/* Lower Optical Table -> Mini-Fridge Compression (progressive!) */}
                  {opticalTableA > 0.01 && (
                    <g opacity={opticalTableA}>
                      <g transform={`translate(${175 * (1 - tableSlide)}, 0)`}>
                        <rect
                          x={-285}
                          y={104}
                          width={220}
                          height={150}
                          rx={14}
                          fill="#040b1c"
                          stroke="#39578c"
                          strokeDasharray="6 6"
                          strokeWidth={1.6}
                        />
                        <line
                          x1={-250}
                          y1={134}
                          x2={-100}
                          y2={134}
                          stroke={C.cyan}
                          strokeOpacity={0.55}
                          strokeDasharray="5 5"
                          strokeWidth={1.8}
                        />
                        <text
                          x={-175}
                          y={174}
                          textAnchor="middle"
                          fontFamily={MONO}
                          fontSize={16}
                          fontWeight={800}
                          fill={C.dim}
                        >
                          FULL LAB
                        </text>
                        <text
                          x={-175}
                          y={202}
                          textAnchor="middle"
                          fontFamily={MONO}
                          fontSize={16}
                          fontWeight={800}
                          fill={C.white}
                        >
                          OPTICAL TABLE
                        </text>
                      </g>

                      {fridgeA > 0.01 && (
                        <g opacity={fridgeA}>
                          <SvgArrow
                            x1={-50}
                            y1={179}
                            x2={42}
                            y2={179}
                            color={C.gold}
                            width={3}
                          />

                          <rect
                            x={58}
                            y={104}
                            width={227}
                            height={150}
                            rx={14}
                            fill="#071a33"
                            stroke={C.gold}
                            strokeWidth={2.2}
                          />
                          <rect
                            x={134}
                            y={124}
                            width={74}
                            height={66}
                            rx={8}
                            fill="#0d2c4f"
                            stroke={C.cyan}
                            strokeWidth={2}
                          />
                          <text
                            x={171}
                            y={222}
                            textAnchor="middle"
                            fontFamily={MONO}
                            fontSize={16}
                            fontWeight={800}
                            fill={C.gold}
                          >
                            MINI-FRIDGE BOX
                          </text>
                        </g>
                      )}
                    </g>
                  )}
                </g>
              </g>

              {/* Right Orbital Free Fall & 2023-24 Dual-Species Card */}
              {orbitalA > 0.01 && (
                <g transform="translate(1385, 525)" opacity={orbitalA}>
                  <defs>
                    <clipPath id="ch6_b2_freefall">
                      <rect
                        x={-355}
                        y={-295}
                        width={710}
                        height={freeFallCardH}
                        rx={24}
                      />
                    </clipPath>
                  </defs>
                  <rect
                    x={-355}
                    y={-295}
                    width={710}
                    height={freeFallCardH}
                    rx={24}
                    fill="#061026"
                    fillOpacity={0.94}
                    stroke={C.green}
                    strokeOpacity={0.72}
                    strokeWidth={2.2}
                  />
                  <g clipPath="url(#ch6_b2_freefall)">
                    <text
                      x={0}
                      y={-246}
                      textAnchor="middle"
                      fontFamily={MONO}
                      fontSize={20}
                      fontWeight={800}
                      letterSpacing={1.5}
                      fill={C.green}
                    >
                      ORBITAL FREE FALL: ZERO SAG
                    </text>

                    {/* Circular 0g containment viewport */}
                    <rect
                      x={-305}
                      y={-215}
                      width={610}
                      height={285}
                      rx={16}
                      fill="#030816"
                      stroke="#1c3560"
                      strokeWidth={1.6}
                    />

                    {/* Weightless Rb-87 cloud (smooth glide on dualSpeciesA) */}
                    <ellipse
                      cx={-36 * dualSpeciesA}
                      cy={-72}
                      rx={118}
                      ry={42}
                      fill={C.cyan}
                      fillOpacity={0.34}
                      stroke="#aef6ff"
                      strokeWidth={2.2}
                      style={{ filter: svgGlow(C.cyan, 8) }}
                    />
                    {/* K-41 dual-species partner wave */}
                    {dualSpeciesA > 0.01 && (
                      <ellipse
                        cx={36}
                        cy={-72}
                        rx={118}
                        ry={42}
                        fill={C.gold}
                        fillOpacity={0.28 * dualSpeciesA}
                        stroke={C.gold}
                        strokeWidth={2}
                        opacity={dualSpeciesA}
                      />
                    )}
                    {/* Interference stripes inside dual-species overlap */}
                    {orbIntA > 0.01 && (
                      <g opacity={orbIntA}>
                        {[-24, -12, 0, 12, 24].map((dx, idx) => (
                          <line
                            key={idx}
                            x1={dx}
                            y1={-106}
                            x2={dx}
                            y2={-38}
                            stroke={idx % 2 === 0 ? "#ffffff" : "#030816"}
                            strokeWidth={4.5}
                          />
                        ))}
                      </g>
                    )}

                    <text
                      x={-278}
                      y={-182}
                      fontFamily={MONO}
                      fontSize={16}
                      fontWeight={800}
                      fill={C.cyan}
                    >
                      0 g FREE FALL
                    </text>
                    {dual2023A > 0.01 && (
                      <text
                        x={278}
                        y={-182}
                        textAnchor="end"
                        fontFamily={MONO}
                        fontSize={16}
                        fontWeight={800}
                        fill={C.gold}
                        opacity={dual2023A}
                      >
                        2023-24 // Rb + K
                      </text>
                    )}

                    {/* Lower progression readout (enters strictly with cFullSec) */}
                    {fullSecA > 0.01 && (
                      <g opacity={fullSecA}>
                        <rect
                          x={-285}
                          y={104}
                          width={570}
                          height={150}
                          rx={14}
                          fill="#040b1c"
                          stroke={orbIntA > 0.5 ? C.green : C.cyan}
                          strokeOpacity={0.68}
                          strokeWidth={1.8}
                        />
                        <text
                          x={0}
                          y={158}
                          textAnchor="middle"
                          fontFamily={MONO}
                          fontSize={22}
                          fontWeight={900}
                          fill={C.cyan}
                        >
                          FLOAT TIME: &gt; 1.0 SECOND
                        </text>
                        <text
                          x={0}
                          y={192}
                          textAnchor="middle"
                          fontFamily={INTER}
                          fontSize={19}
                          fontWeight={600}
                          fill={C.dim}
                        >
                          50× longer than ground drop chambers
                        </text>
                        {orbIntA > 0.01 && (
                          <g opacity={orbIntA}>
                            <SvgCheck
                              x={-198}
                              y={228}
                              size={17}
                              color={C.green}
                            />
                            <text
                              x={10}
                              y={234}
                              textAnchor="middle"
                              fontFamily={MONO}
                              fontSize={17}
                              fontWeight={800}
                              fill={C.green}
                            >
                              MATTER-WAVE INTERFEROMETRY IN ORBIT
                            </text>
                          </g>
                        )}
                      </g>
                    )}
                  </g>
                </g>
              )}
            </g>
          )}

          {/* ---- Sub-stage 2B: Bremen 120m Drop Tower & 38 Picokelvins ---- */}
          {s2bAlpha > 0.01 && (
            <g opacity={s2bAlpha}>
              <FactModelPill kind="fact" x={960} y={158} alpha={1} />

              {/* Left Drop Tower Cutaway (centered until Right Card enters at cLensed) */}
              <g transform={`translate(${towerLeftX}, 0)`}>
                <rect
                  x={205}
                  y={225}
                  width={540}
                  height={620}
                  rx={24}
                  fill="#061026"
                  fillOpacity={0.93}
                  stroke={C.cyan}
                  strokeOpacity={0.65}
                  strokeWidth={2.2}
                />
                <text
                  x={475}
                  y={272}
                  textAnchor="middle"
                  fontFamily={MONO}
                  fontSize={20}
                  fontWeight={800}
                  letterSpacing={1.4}
                  fill={C.cyan}
                >
                  {bremenA > 0.3
                    ? "ZARM VACUUM SHAFT"
                    : "VERTICAL DROP CHAMBER"}
                </text>

                {/* Ground base slab anchored cleanly inside card bottom */}
                <rect
                  x={255}
                  y={786}
                  width={440}
                  height={26}
                  rx={6}
                  fill="#14294d"
                  stroke="#375d99"
                  strokeWidth={1.6}
                />

                {/* Evacuated drop shaft */}
                <rect
                  x={425}
                  y={308}
                  width={100}
                  height={478}
                  rx={8}
                  fill="#030816"
                  stroke="#385b91"
                  strokeWidth={2}
                />

                {/* Height scale markers */}
                {[
                  { label: "120 m", y: 318 },
                  { label: "80 m", y: 470 },
                  { label: "40 m", y: 622 },
                  { label: "0 m", y: 774 },
                ].map((m) => (
                  <g key={m.label}>
                    <line
                      x1={392}
                      y1={m.y}
                      x2={420}
                      y2={m.y}
                      stroke="#3a5e96"
                      strokeWidth={1.8}
                    />
                    <text
                      x={380}
                      y={m.y + 6}
                      textAnchor="end"
                      fontFamily={MONO}
                      fontSize={16}
                      fontWeight={700}
                      fill={C.dim}
                    >
                      {m.label}
                    </text>
                  </g>
                ))}

                {/* Falling Capsule + Lensed Rubidium BEC */}
                {(() => {
                  const capY = 365 + lensedP * 335;
                  return (
                    <g transform={`translate(475, ${capY})`}>
                      <rect
                        x={-34}
                        y={-42}
                        width={68}
                        height={84}
                        rx={12}
                        fill="#0d2347"
                        stroke={C.gold}
                        strokeWidth={2.2}
                      />
                      {/* Magnetic lensing rings inside capsule */}
                      <ellipse
                        cx={0}
                        cy={0}
                        rx={24}
                        ry={9}
                        fill="none"
                        stroke={C.gold}
                        strokeWidth={1.6}
                      />
                      <circle
                        cx={0}
                        cy={0}
                        r={14}
                        fill={C.cyan}
                        fillOpacity={0.55}
                        stroke="#aef6ff"
                        strokeWidth={2}
                        style={{ filter: svgGlow(C.cyan, 8) }}
                      />
                    </g>
                  );
                })()}

                <text
                  x={552}
                  y={525}
                  fontFamily={MONO}
                  fontSize={16}
                  fontWeight={800}
                  fill={C.gold}
                  opacity={clamp01(lensedP * 2)}
                >
                  MAGNETIC
                </text>
                <text
                  x={552}
                  y={548}
                  fontFamily={MONO}
                  fontSize={16}
                  fontWeight={800}
                  fill={C.gold}
                  opacity={clamp01(lensedP * 2)}
                >
                  LENSING
                </text>
              </g>

              {/* Right Progressive Record Temperature Card (enters strictly after Left clears) */}
              {lensedA > 0.01 && (
                <g opacity={lensedA}>
                  <defs>
                    <clipPath id="ch6_b2_lensing">
                      <rect
                        x={805}
                        y={225}
                        width={910}
                        height={towerRightH}
                        rx={24}
                      />
                    </clipPath>
                  </defs>
                  <rect
                    x={805}
                    y={225}
                    width={910}
                    height={towerRightH}
                    rx={24}
                    fill="#061026"
                    fillOpacity={0.94}
                    stroke={C.cyan}
                    strokeOpacity={0.75}
                    strokeWidth={2.4}
                  />
                  <g clipPath="url(#ch6_b2_lensing)">
                    <text
                      x={1260}
                      y={278}
                      textAnchor="middle"
                      fontFamily={MONO}
                      fontSize={20}
                      fontWeight={800}
                      letterSpacing={1.6}
                      fill={C.cyan}
                    >
                      MATTER-WAVE LENSING
                    </text>
                    <text
                      x={1260}
                      y={330}
                      textAnchor="middle"
                      fontFamily={INTER}
                      fontSize={26}
                      fontWeight={600}
                      fill={C.white}
                    >
                      Falling rubidium-87 condensate wave focused in free fall
                    </text>

                    {pk38A > 0.01 && (
                      <g opacity={pk38A}>
                        <text
                          x={1260}
                          y={462}
                          textAnchor="middle"
                          fontFamily={INTER}
                          fontSize={96}
                          fontWeight={900}
                          fill={C.green}
                          style={{ filter: svgGlow(C.green, 12) }}
                        >
                          38 pK
                        </text>
                      </g>
                    )}

                    {trillA > 0.01 && (
                      <g opacity={trillA}>
                        <text
                          x={1260}
                          y={524}
                          textAnchor="middle"
                          fontFamily={MONO}
                          fontSize={21}
                          fontWeight={800}
                          letterSpacing={1.3}
                          fill={C.gold}
                        >
                          38 TRILLIONTHS OF A DEGREE ABOVE 0 K
                        </text>
                        <text
                          x={1260}
                          y={560}
                          textAnchor="middle"
                          fontFamily={MONO}
                          fontSize={18}
                          fontWeight={700}
                          fill={C.dim}
                        >
                          0.000000000038 KELVIN EFFECTIVE KINETIC TEMPERATURE
                        </text>

                        {/* 4-tier temperature benchmark strip */}
                        {LOG_TEMPS.map((item, idx) => {
                          const bx = 928 + idx * 222;
                          return (
                            <g key={item.label} transform={`translate(${bx}, 706)`}>
                              <rect
                                x={-92}
                                y={-46}
                                width={184}
                                height={92}
                                rx={14}
                                fill="#040b1c"
                                stroke={item.color}
                                strokeWidth={idx === 3 ? 2.6 : 1.6}
                              />
                              <text
                                x={0}
                                y={-6}
                                textAnchor="middle"
                                fontFamily={MONO}
                                fontSize={22}
                                fontWeight={900}
                                fill={item.color}
                              >
                                {item.label}
                              </text>
                              <text
                                x={0}
                                y={24}
                                textAnchor="middle"
                                fontFamily={INTER}
                                fontSize={17}
                                fontWeight={600}
                                fill={C.dim}
                              >
                                {item.sub}
                              </text>
                            </g>
                          );
                        })}
                      </g>
                    )}
                  </g>
                </g>
              )}
            </g>
          )}
        </svg>

        {hdr2aLaunchA > 0.05 && (
          <div
            style={{
              position: "absolute",
              inset: 0,
              opacity: hdr2aLaunchA,
              pointerEvents: "none",
            }}
          >
            <MinimalLabel
              x={960}
              y={80}
              size={36}
              text="2018 // SPACE LAB LAUNCH"
              color={C.cyan}
            />
          </div>
        )}
        {hdr2aIssA > 0.05 && (
          <div
            style={{
              position: "absolute",
              inset: 0,
              opacity: hdr2aIssA,
              pointerEvents: "none",
            }}
          >
            <MinimalLabel
              x={960}
              y={80}
              size={36}
              text="ISS MICROGRAVITY TESTBED"
              color={C.cyan}
            />
          </div>
        )}
        {hdr2bEarthA > 0.05 && (
          <div
            style={{
              position: "absolute",
              inset: 0,
              opacity: hdr2bEarthA,
              pointerEvents: "none",
            }}
          >
            <MinimalLabel
              x={960}
              y={80}
              size={36}
              text="EARTH MICROGRAVITY LAB"
              color={C.green}
            />
          </div>
        )}
        {hdr2bBremenA > 0.05 && (
          <div
            style={{
              position: "absolute",
              inset: 0,
              opacity: hdr2bBremenA,
              pointerEvents: "none",
            }}
          >
            <MinimalLabel
              x={960}
              y={80}
              size={36}
              text="BREMEN 120 m DROP TOWER"
              color={C.green}
            />
          </div>
        )}
      </StageBeat>

      {/* =================================================================== */}
      {/* BEAT 3 -- Confirmed Today vs. Live Frontier                          */}
      {/* =================================================================== */}
      <StageBeat frame={frame} from={b3From} to={b3To}>
        <KineticIllustration
          src="boseeinstein/media/ch6-quantum-frontier.jpg"
          alpha={0.28}
          zoomFrom={1.0}
          zoomTo={1.08}
          progress={b3BgProg}
          tintOpacity={0.24}
        />

        <svg
          width={1920}
          height={1080}
          viewBox="0 0 1920 1080"
          style={{ position: "absolute", inset: 0 }}
        >
          {/* ---- Sub-stage 3A: Confirmed Milestones Today ---- */}
          {s3aAlpha > 0.01 && (
            <g opacity={s3aAlpha}>
              <FactModelPill kind="fact" x={960} y={158} alpha={confTodayA} />

              {/* Clean divider intro card while saying "separate confirmed milestones..." */}
              {splitIntroA > 0.01 && (
                <g transform="translate(960, 520)" opacity={splitIntroA}>
                  <rect
                    x={-410}
                    y={-150}
                    width={820}
                    height={300}
                    rx={24}
                    fill="#061026"
                    fillOpacity={0.94}
                    stroke={C.cyan}
                    strokeOpacity={0.68}
                    strokeWidth={2.2}
                  />
                  <g transform="translate(-200, 0)">
                    <rect
                      x={-165}
                      y={-85}
                      width={330}
                      height={170}
                      rx={18}
                      fill="#041522"
                      stroke={C.green}
                      strokeWidth={2.4}
                    />
                    <SvgCheck x={0} y={-24} size={28} color={C.green} />
                    <text
                      x={0}
                      y={32}
                      textAnchor="middle"
                      fontFamily={MONO}
                      fontSize={21}
                      fontWeight={800}
                      fill={C.green}
                    >
                      CONFIRMED TODAY
                    </text>
                  </g>
                  <text
                    x={0}
                    y={10}
                    textAnchor="middle"
                    fontFamily={MONO}
                    fontSize={24}
                    fontWeight={900}
                    fill={C.dim}
                  >
                    VS
                  </text>
                  <g transform="translate(200, 0)">
                    <rect
                      x={-165}
                      y={-85}
                      width={330}
                      height={170}
                      rx={18}
                      fill="#121426"
                      stroke={C.gold}
                      strokeWidth={2.4}
                    />
                    <path
                      d="M 0,-42 L 16,-10 L -16,-10 Z"
                      fill={C.gold}
                    />
                    <text
                      x={0}
                      y={32}
                      textAnchor="middle"
                      fontFamily={MONO}
                      fontSize={21}
                      fontWeight={800}
                      fill={C.gold}
                    >
                      LIVE FRONTIER
                    </text>
                  </g>
                </g>
              )}

              {/* Pillar 1: Cold-Atom Gravity Sensors */}
              {sensorsA > 0.01 && (
                <g transform={`translate(${p1Cx}, 518)`} opacity={sensorsA}>
                  <defs>
                    <clipPath id="ch6_b3_pillar1">
                      <rect
                        x={-355}
                        y={-275}
                        width={710}
                        height={p1CardH}
                        rx={24}
                      />
                    </clipPath>
                  </defs>
                  <rect
                    x={-355}
                    y={-275}
                    width={710}
                    height={p1CardH}
                    rx={24}
                    fill="#061026"
                    fillOpacity={0.94}
                    stroke={C.green}
                    strokeOpacity={0.72}
                    strokeWidth={2.2}
                  />
                  <g clipPath="url(#ch6_b3_pillar1)">
                    <text
                      x={0}
                      y={-224}
                      textAnchor="middle"
                      fontFamily={MONO}
                      fontSize={20}
                      fontWeight={800}
                      letterSpacing={1.5}
                      fill={C.green}
                    >
                      COLD-ATOM GRAVITY SENSORS
                    </text>

                    {/* Subterranean Earth crust cutaway anchored cleanly inside viewport */}
                    <rect
                      x={-305}
                      y={-195}
                      width={610}
                      height={275}
                      rx={16}
                      fill="#040a1a"
                      stroke="#1c3560"
                      strokeWidth={1.6}
                    />
                    {/* Horizon crust layer */}
                    <rect
                      x={-303}
                      y={-42}
                      width={606}
                      height={120}
                      rx={8}
                      fill="#111d38"
                    />
                    <line
                      x1={-303}
                      y1={-42}
                      x2={303}
                      y2={-42}
                      stroke="#3e649c"
                      strokeWidth={2.4}
                    />
                    {/* Dense underground pocket shifting g */}
                    <ellipse
                      cx={0}
                      cy={22}
                      rx={96}
                      ry={34}
                      fill="#1f345e"
                      stroke={C.gold}
                      strokeOpacity={0.75}
                      strokeWidth={2}
                    />
                    <text
                      x={0}
                      y={28}
                      textAnchor="middle"
                      fontFamily={MONO}
                      fontSize={16}
                      fontWeight={800}
                      fill={C.gold}
                    >
                      SUBSURFACE MASS
                    </text>

                    {/* Sensor chamber above ground */}
                    <rect
                      x={-58}
                      y={-172}
                      width={116}
                      height={102}
                      rx={12}
                      fill="#071a33"
                      stroke={C.cyan}
                      strokeWidth={2.2}
                    />
                    <circle
                      cx={0}
                      cy={-116 + Math.sin(frame * 0.14) * 14}
                      r={12}
                      fill={C.cyan}
                      style={{ filter: svgGlow(C.cyan, 8) }}
                    />
                    {gravShiftsA > 0.01 && (
                      <g opacity={gravShiftsA}>
                        <SvgArrow
                          x1={-120}
                          y1={-150}
                          x2={-120}
                          y2={-75}
                          color={C.gold}
                          width={2.6}
                        />
                        <text
                          x={-135}
                          y={-110}
                          textAnchor="end"
                          fontFamily={MONO}
                          fontSize={16}
                          fontWeight={800}
                          fill={C.gold}
                        >
                          g + Δg
                        </text>
                      </g>
                    )}

                    {/* Footer verified check rows */}
                    {gravShiftsA > 0.01 && (
                      <g opacity={gravShiftsA}>
                        <rect
                          x={-285}
                          y={104}
                          width={570}
                          height={82 + spaceProofA * 60}
                          rx={14}
                          fill="#040b1c"
                          stroke={C.green}
                          strokeOpacity={0.62}
                          strokeWidth={1.8}
                        />
                        <SvgCheck
                          x={-232}
                          y={152}
                          size={18}
                          color={C.green}
                          alpha={gravShiftsA}
                        />
                        <text
                          x={-204}
                          y={159}
                          fontFamily={INTER}
                          fontSize={21}
                          fontWeight={700}
                          fill={C.white}
                          opacity={gravShiftsA}
                        >
                          Measures tiny gravity shifts on Earth
                        </text>

                        {spaceProofA > 0.01 && (
                          <g opacity={spaceProofA}>
                            <SvgCheck
                              x={-232}
                              y={204}
                              size={18}
                              color={C.green}
                              alpha={spaceProofA}
                            />
                            <text
                              x={-204}
                              y={211}
                              fontFamily={INTER}
                              fontSize={21}
                              fontWeight={700}
                              fill={C.green}
                            >
                              Proved interferometry works in space
                            </text>
                          </g>
                        )}
                      </g>
                    )}
                  </g>
                </g>
              )}

              {/* Pillar 2: Optical-Lattice Quantum Simulators */}
              {loadGridsA > 0.01 && (
                <g transform="translate(1385, 518)" opacity={loadGridsA}>
                  <defs>
                    <clipPath id="ch6_b3_pillar2">
                      <rect
                        x={-355}
                        y={-275}
                        width={710}
                        height={p2CardH}
                        rx={24}
                      />
                    </clipPath>
                  </defs>
                  <rect
                    x={-355}
                    y={-275}
                    width={710}
                    height={p2CardH}
                    rx={24}
                    fill="#061026"
                    fillOpacity={0.94}
                    stroke={C.cyan}
                    strokeOpacity={0.75}
                    strokeWidth={2.2}
                  />
                  <g clipPath="url(#ch6_b3_pillar2)">
                    <text
                      x={0}
                      y={-224}
                      textAnchor="middle"
                      fontFamily={MONO}
                      fontSize={20}
                      fontWeight={800}
                      letterSpacing={1.5}
                      fill={C.cyan}
                    >
                      OPTICAL-LATTICE SIMULATORS
                    </text>

                    <rect
                      x={-305}
                      y={-195}
                      width={610}
                      height={275}
                      rx={16}
                      fill="#040a1a"
                      stroke="#1c3560"
                      strokeWidth={1.6}
                    />

                    {/* Standing laser lattice grid */}
                    {[-160, -80, 0, 80, 160].map((gx) => (
                      <line
                        key={gx}
                        x1={gx}
                        y1={-175}
                        x2={gx}
                        y2={68}
                        stroke={C.cyan}
                        strokeOpacity={0.35}
                        strokeWidth={2}
                      />
                    ))}
                    {[-145, -83, -21, 41].map((gy) => (
                      <line
                        key={gy}
                        x1={-220}
                        y1={gy}
                        x2={220}
                        y2={gy}
                        stroke={C.green}
                        strokeOpacity={0.35}
                        strokeWidth={2}
                      />
                    ))}
                    {/* Trapped ordered atoms in laser egg-carton */}
                    {LATTICE_ATOMS.map((a, idx) => (
                      <circle
                        key={idx}
                        cx={a.gx + Math.sin(frame * 0.1 + idx) * 1.6}
                        cy={a.gy + Math.cos(frame * 0.1 + idx) * 1.6}
                        r={9.5}
                        fill={idx % 2 === 0 ? C.cyan : "#9af4ff"}
                        style={{ filter: svgGlow(C.cyan, 6) }}
                      />
                    ))}

                    {simA > 0.01 && (
                      <g opacity={simA}>
                        <rect
                          x={-285}
                          y={104}
                          width={570}
                          height={82 + complexA * 60}
                          rx={14}
                          fill="#040b1c"
                          stroke={C.cyan}
                          strokeOpacity={0.62}
                          strokeWidth={1.8}
                        />
                        <SvgCheck
                          x={-232}
                          y={152}
                          size={18}
                          color={C.cyan}
                          alpha={simA}
                        />
                        <text
                          x={-204}
                          y={159}
                          fontFamily={INTER}
                          fontSize={20}
                          fontWeight={700}
                          fill={C.white}
                          opacity={simA}
                        >
                          Atoms held in grids of standing laser light
                        </text>

                        {complexA > 0.01 && (
                          <g opacity={complexA}>
                            <SvgCheck
                              x={-232}
                              y={204}
                              size={18}
                              color={C.green}
                              alpha={complexA}
                            />
                            <text
                              x={-204}
                              y={211}
                              fontFamily={INTER}
                              fontSize={20}
                              fontWeight={700}
                              fill={C.cyan}
                            >
                              Models complex quantum materials
                            </text>
                          </g>
                        )}
                      </g>
                    )}
                  </g>
                </g>
              )}
            </g>
          )}

          {/* ---- Sub-stage 3B: Live Frontier -- GPS-Free Navigation ---- */}
          {s3bAlpha > 0.01 && (
            <g opacity={s3bAlpha}>
              <FactModelPill kind="experiment" x={960} y={158} alpha={1} />
              <defs>
                <clipPath id="ch6_b3_gyro">
                  <rect
                    x={175}
                    y={225}
                    width={740}
                    height={gyroCardH}
                    rx={24}
                  />
                </clipPath>
                <clipPath id="ch6_b3_nav">
                  <rect
                    x={975}
                    y={225}
                    width={770}
                    height={navRightH}
                    rx={24}
                  />
                </clipPath>
              </defs>

              {/* Left Card: Sagnac Matter-Wave Interferometer */}
              <rect
                x={175}
                y={225}
                width={740}
                height={gyroCardH}
                rx={24}
                fill="#061026"
                fillOpacity={0.94}
                stroke={C.gold}
                strokeOpacity={0.72}
                strokeWidth={2.2}
              />
              <g clipPath="url(#ch6_b3_gyro)">
                <text
                  x={545}
                  y={275}
                  textAnchor="middle"
                  fontFamily={MONO}
                  fontSize={20}
                  fontWeight={800}
                  letterSpacing={1.5}
                  fill={C.gold}
                >
                  MATTER-WAVE INERTIAL GYRO
                </text>

                {/* Rotating Diamond Interferometer Ring */}
                <g transform={`translate(545, 450) rotate(${turnsOsc * 12})`}>
                  <polygon
                    points="0,-132 155,0 0,132 -155,0"
                    fill="#040b1c"
                    stroke={C.cyan}
                    strokeWidth={3}
                    style={{ filter: svgGlow(C.cyan, 8) }}
                  />
                  {/* Counter-propagating matter-wave pulses traversing all 4 edges */}
                  {[0, 0.5].map((phaseOff) => {
                    const p = (frame * 0.016 + phaseOff) % 1;
                    const rx =
                      p <= 0.5 ? 155 * (p * 2) : 155 * (1 - (p - 0.5) * 2);
                    const ry =
                      p <= 0.5 ? -132 + 132 * (p * 2) : 132 * ((p - 0.5) * 2);
                    const op = clamp01(Math.min(p, 1 - p) * 8);
                    return (
                      <g key={phaseOff} opacity={op}>
                        <circle cx={rx} cy={ry} r={8} fill="#aef6ff" />
                        <circle cx={-rx} cy={ry} r={8} fill={C.gold} />
                      </g>
                    );
                  })}
                  {/* 4 optical mirror corner blocks (drawn above splitter fades) */}
                  {[
                    [0, -132],
                    [155, 0],
                    [0, 132],
                    [-155, 0],
                  ].map(([mx, my], idx) => (
                    <rect
                      key={idx}
                      x={mx - 12}
                      y={my - 12}
                      width={24}
                      height={24}
                      rx={4}
                      fill={C.gold}
                    />
                  ))}
                  <text
                    x={0}
                    y={6}
                    textAnchor="middle"
                    fontFamily={MONO}
                    fontSize={16}
                    fontWeight={800}
                    fill={C.white}
                  >
                    ROTATION / ACCEL
                  </text>
                </g>

                {/* Bottom Shifting Interference Fringes Readout */}
                {shiftPhaseA > 0.01 && (
                  <g opacity={shiftPhaseA}>
                    <rect
                      x={225}
                      y={622}
                      width={640}
                      height={155}
                      rx={14}
                      fill="#040b1c"
                      stroke={C.cyan}
                      strokeOpacity={0.62}
                      strokeWidth={1.8}
                    />
                    <path
                      d={buildSinePath(
                        265,
                        825,
                        684,
                        26,
                        4,
                        turnsOsc * 2.4,
                        0.5,
                      )}
                      fill="none"
                      stroke={C.cyan}
                      strokeWidth={3.2}
                    />
                    <text
                      x={545}
                      y={750}
                      textAnchor="middle"
                      fontFamily={MONO}
                      fontSize={18}
                      fontWeight={800}
                      letterSpacing={1.3}
                      fill={C.gold}
                    >
                      PHASE SHIFTS WHENEVER CRAFT TURNS
                    </text>
                  </g>
                )}
              </g>

              {/* Right Card: GPS-Free Navigation Targets (pre-sized to 585 with preview slots) */}
              <rect
                x={975}
                y={225}
                width={770}
                height={navRightH}
                rx={24}
                fill="#061026"
                fillOpacity={0.94}
                stroke={C.cyan}
                strokeOpacity={0.75}
                strokeWidth={2.2}
              />
              <g clipPath="url(#ch6_b3_nav)">
                <text
                  x={1360}
                  y={275}
                  textAnchor="middle"
                  fontFamily={MONO}
                  fontSize={20}
                  fontWeight={800}
                  letterSpacing={1.5}
                  fill={C.cyan}
                >
                  LIVE FRONTIER // NAVIGATION
                </text>

                {gpsFreeA < 0.99 && (
                  <g opacity={(1 - gpsFreeA) * navOpenP}>
                    <text
                      x={1360}
                      y={340}
                      textAnchor="middle"
                      fontFamily={INTER}
                      fontSize={30}
                      fontWeight={800}
                      fill={C.dim}
                    >
                      Quantum Inertial Reference
                    </text>
                    <text
                      x={1360}
                      y={378}
                      textAnchor="middle"
                      fontFamily={MONO}
                      fontSize={18}
                      fontWeight={700}
                      fill={C.dim}
                      opacity={0.72}
                    >
                      SELF-CONTAINED MATTER-WAVE DEAD RECKONING
                    </text>
                  </g>
                )}

                <text
                  x={1360}
                  y={338}
                  textAnchor="middle"
                  fontFamily={INTER}
                  fontSize={34}
                  fontWeight={900}
                  fill={C.white}
                  opacity={gpsFreeA}
                >
                  GPS-Free Quantum Sensing
                </text>
                <text
                  x={1360}
                  y={378}
                  textAnchor="middle"
                  fontFamily={INTER}
                  fontSize={21}
                  fontWeight={500}
                  fill={C.dim}
                  opacity={gpsFreeA}
                >
                  Dead reckoning from pure quantum matter waves
                </text>

                {/* 3 Pure-SVG Craft Tiles (dimmed preview frames from cFrontier, lit on cSubs) */}
                {[
                  { label: "SUBMARINES", cx: 1125 },
                  { label: "SHIPS", cx: 1360 },
                  { label: "SPACECRAFT", cx: 1595 },
                ].map((item, idx) => {
                  const tileLit = subsTileA[idx];
                  const tileVis = Math.max(0.24 * navOpenP + 0.14 * gpsFreeA, tileLit);
                  return (
                    <g
                      key={item.label}
                      transform={`translate(${item.cx}, 520)`}
                      opacity={tileVis}
                    >
                      <rect
                        x={-102}
                        y={-78}
                        width={204}
                        height={156}
                        rx={16}
                        fill="#040b1c"
                        stroke={tileLit > 0.2 ? C.gold : "#2d497a"}
                        strokeDasharray={tileLit > 0.2 ? undefined : "6 6"}
                        strokeOpacity={tileLit > 0.2 ? 0.8 : 0.7}
                        strokeWidth={2}
                      />
                      {/* Pure SVG vehicle icons */}
                      {idx === 0 && (
                        <g transform="translate(0, -18)">
                          <ellipse
                            cx={0}
                            cy={4}
                            rx={46}
                            ry={14}
                            fill="#0d294d"
                            stroke={C.cyan}
                            strokeWidth={2.2}
                          />
                          <rect
                            x={-10}
                            y={-18}
                            width={20}
                            height={14}
                            rx={3}
                            fill={C.cyan}
                          />
                        </g>
                      )}
                      {idx === 1 && (
                        <g transform="translate(0, -18)">
                          <polygon
                            points="-44,-2 44,-2 32,16 -32,16"
                            fill="#0d294d"
                            stroke={C.gold}
                            strokeWidth={2.2}
                          />
                          <rect
                            x={-16}
                            y={-18}
                            width={28}
                            height={16}
                            rx={3}
                            fill={C.gold}
                          />
                        </g>
                      )}
                      {idx === 2 && (
                        <g transform="translate(0, -18)">
                          <rect
                            x={-52}
                            y={-10}
                            width={28}
                            height={20}
                            fill="#122f5e"
                            stroke={C.cyan}
                            strokeWidth={1.6}
                          />
                          <rect
                            x={24}
                            y={-10}
                            width={28}
                            height={20}
                            fill="#122f5e"
                            stroke={C.cyan}
                            strokeWidth={1.6}
                          />
                          <circle
                            cx={0}
                            cy={0}
                            r={14}
                            fill="#1b3a6b"
                            stroke={C.white}
                            strokeWidth={2}
                          />
                        </g>
                      )}
                      <text
                        x={0}
                        y={48}
                        textAnchor="middle"
                        fontFamily={MONO}
                        fontSize={17}
                        fontWeight={800}
                        fill={tileLit > 0.2 ? C.white : C.dim}
                        opacity={tileLit > 0.01 ? tileLit : 0}
                      >
                        {item.label}
                      </text>
                      {tileLit < 0.99 && (
                        <text
                          x={0}
                          y={48}
                          textAnchor="middle"
                          fontFamily={MONO}
                          fontSize={15}
                          fontWeight={700}
                          fill={C.dim}
                          opacity={(1 - tileLit) * 0.7}
                        >
                          {`CRAFT 0${idx + 1}`}
                        </text>
                      )}
                    </g>
                  );
                })}

                {/* Bottom No-Satellite Callout (dimmed slot before cNoSat) */}
                {noSatA < 0.99 && (
                  <g opacity={(1 - noSatA) * 0.35 * navOpenP}>
                    <rect
                      x={1020}
                      y={642}
                      width={680}
                      height={128}
                      rx={16}
                      fill="#040b1c"
                      stroke="#2d497a"
                      strokeDasharray="8 6"
                      strokeWidth={1.8}
                    />
                    <text
                      x={1360}
                      y={714}
                      textAnchor="middle"
                      fontFamily={MONO}
                      fontSize={18}
                      fontWeight={700}
                      fill={C.dim}
                    >
                      AUTONOMOUS INERTIAL HOLD WINDOW
                    </text>
                  </g>
                )}
                {noSatA > 0.01 && (
                  <g opacity={noSatA}>
                    <rect
                      x={1020}
                      y={642}
                      width={680}
                      height={128}
                      rx={16}
                      fill="#040b1c"
                      stroke={C.green}
                      strokeWidth={2}
                    />
                    <SvgCross x={1086} y={706} size={22} color={C.red} />
                    <text
                      x={1380}
                      y={698}
                      textAnchor="middle"
                      fontFamily={MONO}
                      fontSize={20}
                      fontWeight={800}
                      fill={C.green}
                    >
                      WEEKS WITHOUT SATELLITE SIGNALS
                    </text>
                    <text
                      x={1380}
                      y={734}
                      textAnchor="middle"
                      fontFamily={INTER}
                      fontSize={19}
                      fontWeight={600}
                      fill={C.white}
                    >
                      Immune to signal jamming or deep-ocean blackout
                    </text>
                  </g>
                )}
              </g>
            </g>
          )}

          {/* ---- Sub-stage 3C: Live Frontier -- Orbital Interferometers ---- */}
          {s3cAlpha > 0.01 && (
            <g opacity={s3cAlpha}>
              <FactModelPill kind="experiment" x={960} y={158} alpha={1} />

              {/* Card 1: Earth Resource Mapping */}
              {(() => {
                const scanX = Math.sin(frame * 0.08) * 68;
                const scanPulse = (frame * 0.032) % 1;
                const pulseR = 16 + scanPulse * 82;
                const pulseOp = (1 - scanPulse) * 0.55;
                return (
                  <g transform={`translate(${orbC1X}, 515)`}>
                    <defs>
                      <clipPath id="ch6_b3_c1_vp">
                        <rect
                          x={-210}
                          y={-182}
                          width={420}
                          height={230}
                          rx={14}
                        />
                      </clipPath>
                    </defs>
                    <rect
                      x={-250}
                      y={-268}
                      width={500}
                      height={536}
                      rx={22}
                      fill="#061026"
                      fillOpacity={0.94}
                      stroke={C.cyan}
                      strokeOpacity={0.74}
                      strokeWidth={2.2}
                    />
                    <text
                      x={0}
                      y={-216}
                      textAnchor="middle"
                      fontFamily={MONO}
                      fontSize={19}
                      fontWeight={800}
                      letterSpacing={1.4}
                      fill={C.cyan}
                    >
                      ORBITAL GRAVITY MAPPING
                    </text>

                    <rect
                      x={-210}
                      y={-182}
                      width={420}
                      height={230}
                      rx={14}
                      fill="#030816"
                      stroke="#1c3560"
                      strokeWidth={1.6}
                    />
                    <g clipPath="url(#ch6_b3_c1_vp)">
                      {/* Satellite sweeping across curved Earth horizon */}
                      <path
                        d="M -210,48 Q 0,-12 210,48"
                        fill="none"
                        stroke={C.cyan}
                        strokeWidth={2.4}
                      />
                      <ellipse
                        cx={-72}
                        cy={28}
                        rx={34}
                        ry={10}
                        fill={C.cyan}
                        fillOpacity={0.14 + 0.14 * clamp01(1 - Math.abs(scanX + 72) / 90)}
                      />
                      <ellipse
                        cx={72}
                        cy={28}
                        rx={34}
                        ry={10}
                        fill={C.gold}
                        fillOpacity={0.14 + 0.14 * clamp01(1 - Math.abs(scanX - 72) / 90)}
                      />
                      <polygon
                        points={`${scanX},-116 ${scanX - 76},22 ${scanX + 76},22`}
                        fill={C.cyan}
                        fillOpacity={0.16}
                      />
                      <circle
                        cx={scanX}
                        cy={-116}
                        r={pulseR}
                        fill="none"
                        stroke={C.cyan}
                        strokeOpacity={pulseOp}
                        strokeWidth={2}
                      />
                      <rect
                        x={scanX - 22}
                        y={-136}
                        width={44}
                        height={20}
                        rx={5}
                        fill={C.gold}
                      />
                    </g>

                    {/* Dimmed target slots before cWater / cIce so Card 1 never looks empty */}
                    {waterA < 0.99 && (
                      <g opacity={(1 - waterA) * 0.42}>
                        <rect
                          x={-210}
                          y={72}
                          width={420}
                          height={76}
                          rx={12}
                          fill="#040b1c"
                          stroke="#2d497a"
                          strokeDasharray="6 6"
                          strokeWidth={1.5}
                        />
                        <text
                          x={0}
                          y={116}
                          textAnchor="middle"
                          fontFamily={MONO}
                          fontSize={16}
                          fontWeight={700}
                          fill={C.dim}
                        >
                          SCANNING MASS ANOMALIES 01
                        </text>
                      </g>
                    )}
                    {iceA < 0.99 && (
                      <g opacity={(1 - iceA) * 0.42}>
                        <rect
                          x={-210}
                          y={162}
                          width={420}
                          height={76}
                          rx={12}
                          fill="#040b1c"
                          stroke="#2d497a"
                          strokeDasharray="6 6"
                          strokeWidth={1.5}
                        />
                        <text
                          x={0}
                          y={206}
                          textAnchor="middle"
                          fontFamily={MONO}
                          fontSize={16}
                          fontWeight={700}
                          fill={C.dim}
                        >
                          SCANNING MASS ANOMALIES 02
                        </text>
                      </g>
                    )}

                    <g opacity={waterA}>
                      <rect
                        x={-210}
                        y={72}
                        width={420}
                        height={76}
                        rx={12}
                        fill="#040b1c"
                        stroke={C.cyan}
                        strokeWidth={1.6}
                      />
                      <text
                        x={0}
                        y={116}
                        textAnchor="middle"
                        fontFamily={MONO}
                        fontSize={18}
                        fontWeight={800}
                        fill={C.white}
                      >
                        HIDDEN GROUNDWATER
                      </text>
                    </g>
                    <g opacity={iceA}>
                      <rect
                        x={-210}
                        y={162}
                        width={420}
                        height={76}
                        rx={12}
                        fill="#040b1c"
                        stroke={C.cyan}
                        strokeWidth={1.6}
                      />
                      <text
                        x={0}
                        y={206}
                        textAnchor="middle"
                        fontFamily={MONO}
                        fontSize={18}
                        fontWeight={800}
                        fill={C.cyan}
                      >
                        MELTING ICE SHEETS
                      </text>
                    </g>
                  </g>
                );
              })()}

              {/* Card 2: Equivalence Principle Test */}
              {equivA > 0.01 && (() => {
                const dropP = (frame * 0.03) % 1;
                const pktY = -142 + dropP * 108;
                const pktOp = Math.sin(dropP * Math.PI);
                return (
                  <g transform={`translate(${orbC2X}, 515)`} opacity={equivA}>
                    <rect
                      x={-250}
                      y={-268}
                      width={500}
                      height={536}
                      rx={22}
                      fill="#061026"
                      fillOpacity={0.94}
                      stroke={C.gold}
                      strokeOpacity={0.74}
                      strokeWidth={2.2}
                    />
                    <text
                      x={0}
                      y={-216}
                      textAnchor="middle"
                      fontFamily={MONO}
                      fontSize={19}
                      fontWeight={800}
                      letterSpacing={1.4}
                      fill={C.gold}
                    >
                      FUNDAMENTAL PHYSICS
                    </text>

                    <rect
                      x={-210}
                      y={-182}
                      width={420}
                      height={230}
                      rx={14}
                      fill="#030816"
                      stroke="#1c3560"
                      strokeWidth={1.6}
                    />
                    {/* Dual free-fall Rb + K trajectory tracks with synchronized drop pulses */}
                    <SvgArrow
                      x1={-60}
                      y1={-142}
                      x2={-60}
                      y2={-22}
                      color={C.cyan}
                      width={3}
                    />
                    <SvgArrow
                      x1={60}
                      y1={-142}
                      x2={60}
                      y2={-22}
                      color={C.gold}
                      width={3}
                    />
                    <circle
                      cx={-60}
                      cy={pktY}
                      r={7}
                      fill="#aef6ff"
                      opacity={pktOp}
                    />
                    <circle
                      cx={60}
                      cy={pktY}
                      r={7}
                      fill="#ffe099"
                      opacity={pktOp}
                    />
                    <circle
                      cx={0}
                      cy={-82}
                      r={18 + dropP * 28}
                      fill="none"
                      stroke={C.cyan}
                      strokeOpacity={(1 - dropP) * 0.38}
                      strokeWidth={1.8}
                    />
                    <circle cx={-60} cy={-152} r={14} fill={C.cyan} />
                    <circle cx={60} cy={-152} r={14} fill={C.gold} />
                    <text
                      x={-60}
                      y={8}
                      textAnchor="middle"
                      fontFamily={MONO}
                      fontSize={16}
                      fontWeight={800}
                      fill={C.cyan}
                    >
                      Rb-87
                    </text>
                    <text
                      x={60}
                      y={8}
                      textAnchor="middle"
                      fontFamily={MONO}
                      fontSize={16}
                      fontWeight={800}
                      fill={C.gold}
                    >
                      K-41
                    </text>

                    <rect
                      x={-210}
                      y={88}
                      width={420}
                      height={146}
                      rx={12}
                      fill="#040b1c"
                      stroke={C.gold}
                      strokeWidth={1.8}
                    />
                    <text
                      x={0}
                      y={144}
                      textAnchor="middle"
                      fontFamily={MONO}
                      fontSize={19}
                      fontWeight={800}
                      fill={C.gold}
                    >
                      EINSTEIN&apos;S EQUIVALENCE
                    </text>
                    <text
                      x={0}
                      y={184}
                      textAnchor="middle"
                      fontFamily={INTER}
                      fontSize={20}
                      fontWeight={600}
                      fill={C.white}
                    >
                      Do quantum waves fall identically?
                    </text>
                  </g>
                );
              })()}

              {/* Card 3: Dark Matter & Gravitational Waves */}
              {darkGravA > 0.01 && (
                <g transform="translate(1500, 515)" opacity={darkGravA}>
                  <rect
                    x={-250}
                    y={-268}
                    width={500}
                    height={536}
                    rx={22}
                    fill="#061026"
                    fillOpacity={0.94}
                    stroke={C.green}
                    strokeOpacity={0.74}
                    strokeWidth={2.2}
                  />
                  <text
                    x={0}
                    y={-216}
                    textAnchor="middle"
                    fontFamily={MONO}
                    fontSize={19}
                    fontWeight={800}
                    letterSpacing={1.4}
                    fill={C.green}
                  >
                    COSMIC SENSING FRONTIER
                  </text>

                  <rect
                    x={-210}
                    y={-182}
                    width={420}
                    height={230}
                    rx={14}
                    fill="#030816"
                    stroke="#1c3560"
                    strokeWidth={1.6}
                  />
                  {/* Long baseline orbital atom interferometer */}
                  <circle
                    cx={-125}
                    cy={-66}
                    r={22 + Math.sin(frame * 0.14) * 4}
                    fill="none"
                    stroke={C.green}
                    strokeOpacity={0.35}
                    strokeWidth={1.6}
                  />
                  <circle
                    cx={125}
                    cy={-66}
                    r={22 + Math.sin(frame * 0.14 + 1.5) * 4}
                    fill="none"
                    stroke={C.green}
                    strokeOpacity={0.35}
                    strokeWidth={1.6}
                  />
                  <circle cx={-125} cy={-66} r={16} fill={C.cyan} />
                  <circle cx={125} cy={-66} r={16} fill={C.cyan} />
                  <path
                    d={buildSinePath(-102, 102, -66, 20, 3, frame * 0.1)}
                    fill="none"
                    stroke={C.green}
                    strokeWidth={2.8}
                  />

                  <rect
                    x={-210}
                    y={88}
                    width={420}
                    height={146}
                    rx={12}
                    fill="#040b1c"
                    stroke={C.green}
                    strokeWidth={1.8}
                  />
                  <text
                    x={0}
                    y={144}
                    textAnchor="middle"
                    fontFamily={MONO}
                    fontSize={18}
                    fontWeight={800}
                    fill={C.green}
                  >
                    FAINT DARK MATTER
                  </text>
                  <text
                    x={0}
                    y={184}
                    textAnchor="middle"
                    fontFamily={MONO}
                    fontSize={18}
                    fontWeight={800}
                    fill={C.white}
                  >
                    &amp; GRAVITATIONAL WAVES
                  </text>
                </g>
              )}
            </g>
          )}
        </svg>

        {hdr3aSepA > 0.01 && (
          <div
            style={{
              position: "absolute",
              inset: 0,
              opacity: hdr3aSepA,
              pointerEvents: "none",
            }}
          >
            <MinimalLabel
              x={960}
              y={80}
              size={36}
              text="CONFIRMED TODAY vs. LIVE FRONTIER"
              color={C.cyan}
            />
          </div>
        )}
        {hdr3aConfA > 0.01 && (
          <div
            style={{
              position: "absolute",
              inset: 0,
              opacity: hdr3aConfA,
              pointerEvents: "none",
            }}
          >
            <MinimalLabel
              x={960}
              y={80}
              size={36}
              text="CONFIRMED LAB MILESTONES"
              color={C.green}
            />
          </div>
        )}
        {s3bAlpha > 0.05 && (
          <div
            style={{
              position: "absolute",
              inset: 0,
              opacity: s3bAlpha,
              pointerEvents: "none",
            }}
          >
            <MinimalLabel
              x={960}
              y={80}
              size={36}
              text="LIVE FRONTIER // GPS-FREE NAVIGATION"
              color={C.gold}
            />
          </div>
        )}
        {s3cAlpha > 0.05 && (
          <div
            style={{
              position: "absolute",
              inset: 0,
              opacity: s3cAlpha,
              pointerEvents: "none",
            }}
          >
            <MinimalLabel
              x={960}
              y={80}
              size={36}
              text="LIVE FRONTIER // ORBITAL INTERFEROMETERS"
              color={C.cyan}
            />
          </div>
        )}
      </StageBeat>

      {/* =================================================================== */}
      {/* BEAT 4 -- The Honest Engineering Hurdle                              */}
      {/* =================================================================== */}
      <StageBeat frame={frame} from={b4From} to={b4To}>
        <KineticIllustration
          src="boseeinstein/media/ch6-quantum-frontier.jpg"
          alpha={0.26}
          zoomFrom={1.07}
          zoomTo={1.0}
          progress={b4BgProg}
          tintOpacity={0.25}
        />

        <svg
          width={1920}
          height={1080}
          viewBox="0 0 1920 1080"
          style={{ position: "absolute", inset: 0 }}
        >
          <FactModelPill kind="limit" x={960} y={158} alpha={1} />

          {/* Clean opening caution banner during "Be honest about the hurdle" */}
          {hurdleIntroA > 0.01 && (
            <g transform="translate(960, 515)" opacity={hurdleIntroA}>
              <rect
                x={-470}
                y={-135}
                width={940}
                height={270}
                rx={24}
                fill="#061026"
                fillOpacity={0.94}
                stroke={C.gold}
                strokeWidth={2.4}
              />
              <text
                x={0}
                y={-42}
                textAnchor="middle"
                fontFamily={MONO}
                fontSize={22}
                fontWeight={800}
                letterSpacing={1.8}
                fill={C.gold}
              >
                HONEST HARDWARE CHECK
              </text>
              <text
                x={0}
                y={24}
                textAnchor="middle"
                fontFamily={INTER}
                fontSize={34}
                fontWeight={800}
                fill={C.white}
              >
                From Fragile Lab Room to Rugged Field Gear
              </text>
            </g>
          )}

          {/* Left / Centered Lab Rack Hardware Card (progressive height!) */}
          {vacChamA > 0.01 && (
            <g transform={`translate(${rackCx}, 500)`} opacity={vacChamA}>
              <defs>
                <clipPath id="ch6_b4_rack">
                  <rect x={-345} y={-275} width={690} height={rackH} rx={24} />
                </clipPath>
              </defs>
              <rect
                x={-345}
                y={-275}
                width={690}
                height={rackH}
                rx={24}
                fill="#061026"
                fillOpacity={0.94}
                stroke={C.gold}
                strokeOpacity={0.74}
                strokeWidth={2.2}
              />
              <g clipPath="url(#ch6_b4_rack)">
                <text
                  x={0}
                  y={-224}
                  textAnchor="middle"
                  fontFamily={MONO}
                  fontSize={20}
                  fontWeight={800}
                  letterSpacing={1.5}
                  fill={C.gold}
                >
                  FRAGILE LAB SUBSYSTEMS
                </text>

                {/* Row 1: Vacuum Chambers */}
                <rect
                  x={-295}
                  y={-190}
                  width={590}
                  height={118}
                  rx={14}
                  fill="#040b1c"
                  stroke={C.cyan}
                  strokeWidth={1.8}
                />
                <text
                  x={-260}
                  y={-138}
                  fontFamily={MONO}
                  fontSize={20}
                  fontWeight={800}
                  fill={C.cyan}
                >
                  01 // ULTRA-HIGH VACUUM CHAMBERS
                </text>
                <text
                  x={-260}
                  y={-102}
                  fontFamily={INTER}
                  fontSize={20}
                  fontWeight={500}
                  fill={C.white}
                >
                  Glass &amp; titanium cells pumped near cosmic emptiness
                </text>

                {/* Row 2: Stabilized Lasers */}
                {stabLasersA > 0.01 && (
                  <g opacity={stabLasersA}>
                    <rect
                      x={-295}
                      y={-42}
                      width={590}
                      height={118}
                      rx={14}
                      fill="#040b1c"
                      stroke={C.gold}
                      strokeWidth={1.8}
                    />
                    <text
                      x={-260}
                      y={10}
                      fontFamily={MONO}
                      fontSize={20}
                      fontWeight={800}
                      fill={C.gold}
                    >
                      02 // STABILIZED LASER ARRAYS
                    </text>
                    <text
                      x={-260}
                      y={46}
                      fontFamily={INTER}
                      fontSize={20}
                      fontWeight={500}
                      fill={C.white}
                    >
                      Locked to sub-megahertz atomic line precision
                    </text>
                  </g>
                )}

                {/* Row 3: Magnetic Shields */}
                {magShieldsA > 0.01 && (
                  <g opacity={magShieldsA}>
                    <rect
                      x={-295}
                      y={106}
                      width={590}
                      height={118}
                      rx={14}
                      fill="#040b1c"
                      stroke={C.green}
                      strokeWidth={1.8}
                    />
                    <text
                      x={-260}
                      y={158}
                      fontFamily={MONO}
                      fontSize={20}
                      fontWeight={800}
                      fill={C.green}
                    >
                      03 // MULTI-LAYER MAGNETIC SHIELDS
                    </text>
                    <text
                      x={-260}
                      y={194}
                      fontFamily={INTER}
                      fontSize={20}
                      fontWeight={500}
                      fill={C.white}
                    >
                      Blocking stray fields &amp; mechanical vibration
                    </text>
                  </g>
                )}
              </g>
            </g>
          )}

          {/* Right Rugged Field Gear Box (symmetric 1385 + centered arrow 900..1020) */}
          {ruggedA > 0.01 && (
            <g opacity={ruggedA}>
              <SvgArrow
                x1={900}
                y1={500}
                x2={1020}
                y2={500}
                color={C.gold}
                width={3.6}
              />
              <g transform="translate(1385, 500)">
                <rect
                  x={-345}
                  y={-275}
                  width={690}
                  height={550}
                  rx={24}
                  fill="#061026"
                  fillOpacity={0.94}
                  stroke={C.red}
                  strokeOpacity={0.74}
                  strokeWidth={2.2}
                />
                <text
                  x={0}
                  y={-224}
                  textAnchor="middle"
                  fontFamily={MONO}
                  fontSize={20}
                  fontWeight={800}
                  letterSpacing={1.5}
                  fill={C.red}
                >
                  TARGET: RUGGED FIELD GEAR
                </text>

                {/* Compact Armored Field Chassis */}
                <rect
                  x={-145}
                  y={-110}
                  width={290}
                  height={190}
                  rx={18}
                  fill="#0b1833"
                  stroke={C.cyan}
                  strokeWidth={3}
                />
                <rect
                  x={-112}
                  y={-76}
                  width={224}
                  height={122}
                  rx={10}
                  fill="#040a1a"
                  stroke="#36598f"
                  strokeWidth={1.6}
                />
                <circle
                  cx={0}
                  cy={-15}
                  r={22 + Math.sin(frame * 0.16) * 2.5}
                  fill={C.cyan}
                  fillOpacity={0.45}
                  stroke={C.cyan}
                  strokeWidth={2}
                />

                {/* External vibration / thermal stress ticks */}
                {[-175, 175].map((vx) => {
                  const jy = Math.sin(frame * 0.45 + vx) * 2.5;
                  return (
                    <path
                      key={vx}
                      d={`M ${vx},${-55 + jy} L ${vx + Math.sign(vx) * 18},${-25 + jy} L ${vx},${5 + jy} L ${vx + Math.sign(vx) * 18},${35 + jy}`}
                      fill="none"
                      stroke={C.red}
                      strokeWidth={2.8}
                      strokeLinecap="round"
                    />
                  );
                })}

                <rect
                  x={-285}
                  y={114}
                  width={570}
                  height={124}
                  rx={14}
                  fill="#040b1c"
                  stroke={C.gold}
                  strokeWidth={1.8}
                />
                <text
                  x={0}
                  y={164}
                  textAnchor="middle"
                  fontFamily={MONO}
                  fontSize={19}
                  fontWeight={800}
                  fill={C.gold}
                >
                  SIZE + POWER + VIBRATION BARRIER
                </text>
                <text
                  x={0}
                  y={202}
                  textAnchor="middle"
                  fontFamily={INTER}
                  fontSize={20}
                  fontWeight={600}
                  fill={C.white}
                >
                  Lab optics must survive ships, jets, and rockets
                </text>
              </g>
            </g>
          )}

          <BadgeBox
            x={960}
            y={920}
            text="MINIATURIZATION REMAINS A STEEP CLIMB"
            icon="lock"
            color={C.gold}
            alpha={climbA}
          />
        </svg>

        <div
          style={{
            position: "absolute",
            inset: 0,
            opacity: ramp(frame, cHurdle, cHurdle + 12, 0, 1),
            pointerEvents: "none",
          }}
        >
          <MinimalLabel
            x={960}
            y={80}
            size={36}
            text="THE ENGINEERING HURDLE"
            color={C.gold}
          />
        </div>
      </StageBeat>

      {/* =================================================================== */}
      {/* BEAT 5 -- Bringing All Four Pictures Home                             */}
      {/* =================================================================== */}
      <StageBeat frame={frame} from={b5From} to={b5To}>
        <KineticIllustration
          src="boseeinstein/media/ch6-quantum-wave-finale.jpg"
          alpha={0.32}
          zoomFrom={1.0}
          zoomTo={1.08}
          progress={b5BgProg}
          tintOpacity={0.22}
        />

        <svg
          width={1920}
          height={1080}
          viewBox="0 0 1920 1080"
          style={{ position: "absolute", inset: 0 }}
        >
          <FactModelPill kind="fact" x={960} y={152} alpha={wavesAlongA} />

          {b5IntroA > 0.01 && (
            <g transform="translate(960, 520)" opacity={b5IntroA}>
              <rect
                x={-360}
                y={-110}
                width={720}
                height={220}
                rx={24}
                fill="#061026"
                fillOpacity={0.94}
                stroke={C.cyan}
                strokeWidth={2.2}
              />
              <text
                x={0}
                y={-18}
                textAnchor="middle"
                fontFamily={MONO}
                fontSize={22}
                fontWeight={800}
                letterSpacing={1.8}
                fill={C.cyan}
              >
                SYNTHESIS
              </text>
              <text
                x={0}
                y={36}
                textAnchor="middle"
                fontFamily={INTER}
                fontSize={36}
                fontWeight={900}
                fill={C.white}
              >
                Bringing All Four Pictures Home
              </text>
            </g>
          )}

          {/* 2x2 Analogy Recap Grid */}
          <g opacity={gridDim}>
            {/* Dimmed zero-spoiler placeholder slots 02, 03, 04 when Card 01 enters */}
            {pic1A > 0.01 &&
              [
                { num: "02", x: 1360, y: 345, cardA: vipA },
                { num: "03", x: 560, y: 665, cardA: hailA },
                { num: "04", x: 1360, y: 665, cardA: soupA },
              ].map((slot) => {
                const slotOp = pic1A * (1 - slot.cardA) * 0.45;
                if (slotOp <= 0.01) return null;
                return (
                  <g
                    key={slot.num}
                    transform={`translate(${slot.x}, ${slot.y})`}
                    opacity={slotOp}
                  >
                    <rect
                      x={-365}
                      y={-142}
                      width={730}
                      height={284}
                      rx={20}
                      fill="#050d20"
                      fillOpacity={0.62}
                      stroke="#2c4978"
                      strokeDasharray="10 8"
                      strokeWidth={2}
                    />
                    <text
                      x={0}
                      y={10}
                      textAnchor="middle"
                      fontFamily={MONO}
                      fontSize={28}
                      fontWeight={800}
                      letterSpacing={2}
                      fill={C.dim}
                      opacity={0.65}
                    >
                      {slot.num}
                    </text>
                  </g>
                );
              })}

            {/* Card 01: Pond Ripples */}
            {pic1A > 0.01 && (
              <g transform="translate(560, 345)" opacity={pic1A}>
                <rect
                  x={-365}
                  y={-142}
                  width={730}
                  height={284}
                  rx={20}
                  fill="#061026"
                  fillOpacity={0.93}
                  stroke={C.cyan}
                  strokeOpacity={0.75}
                  strokeWidth={2.2}
                />
                <circle
                  cx={-245 + pondOverP * 32}
                  cy={0}
                  r={38 + pondOverP * 36}
                  fill="none"
                  stroke={C.cyan}
                  strokeWidth={2.4}
                />
                <circle
                  cx={-145 - pondOverP * 32}
                  cy={0}
                  r={38 + pondOverP * 36}
                  fill="none"
                  stroke={C.gold}
                  strokeWidth={2.2}
                />
                <text
                  x={-55}
                  y={-40}
                  fontFamily={MONO}
                  fontSize={20}
                  fontWeight={800}
                  fill={C.cyan}
                >
                  01 // POND RIPPLES
                </text>
                <text
                  x={-55}
                  y={6}
                  fontFamily={INTER}
                  fontSize={26}
                  fontWeight={800}
                  fill={C.white}
                >
                  Ultracold wave overlap
                </text>
                <text
                  x={-55}
                  y={48}
                  fontFamily={INTER}
                  fontSize={20}
                  fontWeight={500}
                  fill={C.dim}
                >
                  Billiard balls blur into one coherent wave
                </text>
              </g>
            )}

            {/* Card 02: Theater Seats */}
            {vipA > 0.01 && (
              <g transform="translate(1360, 345)" opacity={vipA}>
                <rect
                  x={-365}
                  y={-142}
                  width={730}
                  height={284}
                  rx={20}
                  fill="#061026"
                  fillOpacity={0.93}
                  stroke={C.green}
                  strokeOpacity={0.75}
                  strokeWidth={2.2}
                />
                {/* VIP boson pile */}
                <rect
                  x={-315}
                  y={-52}
                  width={150}
                  height={104}
                  rx={12}
                  fill="#041522"
                  stroke={C.green}
                  strokeWidth={2}
                />
                {[-26, -10, 8, 26].map((dx, idx) => (
                  <circle
                    key={idx}
                    cx={-240 + dx * 0.8}
                    cy={idx % 2 === 0 ? -8 : 10}
                    r={10}
                    fill={C.cyan}
                  />
                ))}
                <text
                  x={-110}
                  y={-40}
                  fontFamily={MONO}
                  fontSize={20}
                  fontWeight={800}
                  fill={C.green}
                >
                  02 // THEATER SEATS
                </text>
                <text
                  x={-110}
                  y={6}
                  fontFamily={INTER}
                  fontSize={26}
                  fontWeight={800}
                  fill={C.white}
                >
                  Bosons vs. Fermions
                </text>
                <text
                  x={-110}
                  y={48}
                  fontFamily={INTER}
                  fontSize={20}
                  fontWeight={500}
                  fill={C.dim}
                  opacity={Math.max(0.4, fermA)}
                >
                  VIP pile-in state vs. one seat per particle
                </text>
              </g>
            )}

            {/* Card 03: Laser Hailstorm */}
            {hailA > 0.01 && (
              <g transform="translate(560, 665)" opacity={hailA}>
                <rect
                  x={-365}
                  y={-142}
                  width={730}
                  height={284}
                  rx={20}
                  fill="#061026"
                  fillOpacity={0.93}
                  stroke={C.gold}
                  strokeOpacity={0.75}
                  strokeWidth={2.2}
                />
                <circle
                  cx={-215}
                  cy={0}
                  r={22}
                  fill={C.cyan}
                  style={{ filter: svgGlow(C.cyan, 8) }}
                />
                <SvgArrow
                  x1={-125}
                  y1={0}
                  x2={-180}
                  y2={0}
                  color={C.cyan}
                  width={3}
                />
                <SvgArrow
                  x1={-310}
                  y1={0}
                  x2={-255}
                  y2={0}
                  color={C.red}
                  width={3}
                />
                <text
                  x={-85}
                  y={-40}
                  fontFamily={MONO}
                  fontSize={20}
                  fontWeight={800}
                  fill={C.gold}
                >
                  03 // LASER HAILSTORM
                </text>
                <text
                  x={-85}
                  y={6}
                  fontFamily={INTER}
                  fontSize={26}
                  fontWeight={800}
                  fill={C.white}
                >
                  Optical molasses brake
                </text>
                <text
                  x={-85}
                  y={48}
                  fontFamily={INTER}
                  fontSize={20}
                  fontWeight={500}
                  fill={C.dim}
                >
                  Head-on red-detuned photons slow speed
                </text>
              </g>
            )}

            {/* Card 04: Hot Soup */}
            {soupA > 0.01 && (
              <g transform="translate(1360, 665)" opacity={soupA}>
                <rect
                  x={-365}
                  y={-142}
                  width={730}
                  height={284}
                  rx={20}
                  fill="#061026"
                  fillOpacity={0.93}
                  stroke={C.gold}
                  strokeOpacity={0.75}
                  strokeWidth={2.2}
                />
                <path
                  d={buildBowlPath(-230, 76, 48, 72)}
                  fill="none"
                  stroke={C.cyan}
                  strokeWidth={3}
                />
                <circle cx={-230} cy={22} r={14} fill={C.cyan} />
                <circle cx={-188} cy={-38} r={7} fill={C.red} />
                <text
                  x={-110}
                  y={-40}
                  fontFamily={MONO}
                  fontSize={20}
                  fontWeight={800}
                  fill={C.gold}
                >
                  04 // HOT SOUP
                </text>
                <text
                  x={-110}
                  y={6}
                  fontFamily={INTER}
                  fontSize={26}
                  fontWeight={800}
                  fill={C.white}
                >
                  Evaporative skimming
                </text>
                <text
                  x={-110}
                  y={48}
                  fontFamily={INTER}
                  fontSize={20}
                  fontWeight={500}
                  fill={C.dim}
                >
                  Hottest atoms escape; survivors hit nanokelvins
                </text>
              </g>
            )}
          </g>

          {/* Sweeping Standing Wave Reveal Overlay */}
          {wavesAlongA > 0.01 && (
            <g opacity={wavesAlongA}>
              <path
                d={buildSinePath(160, 1760, 505, 68, 4.5, frame * 0.09, 0.8)}
                fill="none"
                stroke="#aef6ff"
                strokeWidth={5}
                style={{ filter: svgGlow(C.cyan, 14) }}
              />
              <BadgeBox
                x={960}
                y={920}
                text="MATTER WAS WAVES ALL ALONG"
                icon="check"
                color={C.cyan}
                alpha={wavesAlongA}
              />
            </g>
          )}
        </svg>

        <div
          style={{
            position: "absolute",
            inset: 0,
            opacity: ramp(frame, cBringHome, cBringHome + 12, 0, 1),
            pointerEvents: "none",
          }}
        >
          <MinimalLabel
            x={960}
            y={76}
            size={36}
            text="FOUR PICTURES // ONE QUANTUM WAVE"
            color={C.cyan}
          />
        </div>
      </StageBeat>

      {/* =================================================================== */}
      {/* BEAT 6 -- Closing A/B Comment Fork + Subscribe CTA (SOLID OUTRO)     */}
      {/* =================================================================== */}
      <StageBeat frame={frame} from={b6From} to={b6To}>
        <KineticIllustration
          src="boseeinstein/media/ch6-quantum-wave-finale.jpg"
          alpha={0.34}
          zoomFrom={1.06}
          zoomTo={1.0}
          progress={b6BgProg}
          tintOpacity={0.22}
        />

        <svg
          width={1920}
          height={1080}
          viewBox="0 0 1920 1080"
          style={{ position: "absolute", inset: 0 }}
        >
          {/* Opening Bridge Prompt ("Pick A or B in the comments.") */}
          {pickBridgeA > 0.01 && (
            <g transform="translate(960, 440)" opacity={pickBridgeA}>
              <rect
                x={-350}
                y={-110}
                width={700}
                height={220}
                rx={24}
                fill="#061026"
                fillOpacity={0.94}
                stroke={C.cyan}
                strokeWidth={2.4}
              />
              <text
                x={0}
                y={-20}
                textAnchor="middle"
                fontFamily={MONO}
                fontSize={22}
                fontWeight={800}
                letterSpacing={1.8}
                fill={C.gold}
              >
                AUDIENCE VOTE
              </text>
              <text
                x={0}
                y={34}
                textAnchor="middle"
                fontFamily={INTER}
                fontSize={36}
                fontWeight={900}
                fill={C.white}
              >
                Pick A or B in the Comments
              </text>
            </g>
          )}

          {/* Option A Card (enters centered -> glides left at cOptB) */}
          {optAA > 0.01 && (
            <g transform={`translate(${optACx}, 435)`} opacity={optAA}>
              <rect
                x={-360}
                y={-228}
                width={720}
                height={456}
                rx={26}
                fill="#061026"
                fillOpacity={0.95}
                stroke={C.gold}
                strokeWidth={2.6}
                style={{ filter: svgGlow(C.gold, 8) }}
              />
              {/* Option A Badge */}
              <circle cx={-265} cy={-136} r={36} fill={C.gold} />
              <text
                x={-265}
                y={-124}
                textAnchor="middle"
                fontFamily={INTER}
                fontSize={38}
                fontWeight={900}
                fill="#040814"
              >
                A
              </text>

              {/* Optical Molasses 6-Beam Icon */}
              <g transform="translate(80, -110)">
                <circle
                  cx={0}
                  cy={0}
                  r={18}
                  fill={C.cyan}
                  style={{ filter: svgGlow(C.cyan, 8) }}
                />
                {[0, 60, 120, 180, 240, 300].map((deg) => {
                  const rad = (deg * Math.PI) / 180;
                  return (
                    <SvgArrow
                      key={deg}
                      x1={Math.cos(rad) * 68}
                      y1={Math.sin(rad) * 68}
                      x2={Math.cos(rad) * 28}
                      y2={Math.sin(rad) * 28}
                      color={C.gold}
                      width={3}
                      head={9}
                    />
                  );
                })}
              </g>

              <text
                x={0}
                y={40}
                textAnchor="middle"
                fontFamily={MONO}
                fontSize={28}
                fontWeight={900}
                letterSpacing={1.4}
                fill={C.gold}
              >
                LASER COOLING
              </text>
              <text
                x={0}
                y={104}
                textAnchor="middle"
                fontFamily={INTER}
                fontSize={28}
                fontWeight={700}
                fill={C.white}
              >
                Freezing atoms colder using beams
              </text>
              <text
                x={0}
                y={144}
                textAnchor="middle"
                fontFamily={INTER}
                fontSize={28}
                fontWeight={700}
                fill={C.white}
              >
                of opposing laser light
              </text>
            </g>
          )}

          {/* Center OR Divider + Option B Card */}
          {optBA > 0.01 && (
            <g opacity={optBA}>
              <circle
                cx={960}
                cy={435}
                r={32}
                fill="#061026"
                stroke={C.white}
                strokeOpacity={0.7}
                strokeWidth={2.2}
              />
              <text
                x={960}
                y={443}
                textAnchor="middle"
                fontFamily={MONO}
                fontSize={22}
                fontWeight={900}
                fill={C.white}
              >
                OR
              </text>

              <g transform="translate(1375, 435)">
                <rect
                  x={-360}
                  y={-228}
                  width={720}
                  height={456}
                  rx={26}
                  fill="#061026"
                  fillOpacity={0.95}
                  stroke={C.cyan}
                  strokeWidth={2.6}
                  style={{ filter: svgGlow(C.cyan, 8) }}
                />
                {/* Option B Badge */}
                <circle cx={-265} cy={-136} r={36} fill={C.cyan} />
                <text
                  x={-265}
                  y={-124}
                  textAnchor="middle"
                  fontFamily={INTER}
                  fontSize={38}
                  fontWeight={900}
                  fill="#040814"
                >
                  B
                </text>

                {/* Interference Fringes Icon */}
                <g transform="translate(80, -110)">
                  {[-48, -24, 0, 24, 48].map((fx, idx) => (
                    <rect
                      key={fx}
                      x={fx - 8}
                      y={-42}
                      width={16}
                      height={84}
                      rx={4}
                      fill={idx % 2 === 0 ? "#aef6ff" : "#030712"}
                      stroke={C.cyan}
                      strokeOpacity={0.4}
                      strokeWidth={1}
                    />
                  ))}
                </g>

                <text
                  x={0}
                  y={40}
                  textAnchor="middle"
                  fontFamily={MONO}
                  fontSize={28}
                  fontWeight={900}
                  letterSpacing={1.4}
                  fill={C.cyan}
                >
                  ONE GIANT WAVE
                </text>
                <text
                  x={0}
                  y={104}
                  textAnchor="middle"
                  fontFamily={INTER}
                  fontSize={28}
                  fontWeight={700}
                  fill={C.white}
                >
                  Millions of atoms merging into
                </text>
                <text
                  x={0}
                  y={144}
                  textAnchor="middle"
                  fontFamily={INTER}
                  fontSize={28}
                  fontWeight={700}
                  fill={C.white}
                >
                  a wave that cancels itself out
                </text>
              </g>
            </g>
          )}

          {/* Comment Prompt Pill (Pure SVG Speech Bubble Icon) */}
          {dropABA > 0.01 && (
            <g transform="translate(960, 760)" opacity={dropABA}>
              <rect
                x={-370}
                y={-36}
                width={740}
                height={72}
                rx={36}
                fill="#061026"
                fillOpacity={0.94}
                stroke={C.gold}
                strokeWidth={2.2}
              />
              {/* Pure SVG speech bubble */}
              <path
                d="M -322,-14 H -288 A 6,6 0 0 1 -282,-8 V 10 A 6,6 0 0 1 -288,16 H -304 L -314,24 V 16 H -322 A 6,6 0 0 1 -328,10 V -8 A 6,6 0 0 1 -322,-14 Z"
                fill="none"
                stroke={C.gold}
                strokeWidth={2.4}
                strokeLinejoin="round"
              />
              <text
                x={20}
                y={8}
                textAnchor="middle"
                fontFamily={MONO}
                fontSize={22}
                fontWeight={800}
                letterSpacing={1.4}
                fill={C.white}
              >
                DROP A OR B BELOW AND TELL ME WHY
              </text>
            </g>
          )}

          {/* Subscribe CTA Pill (Pure SVG Play & Ringing Bell Icons) */}
          {hitSubA > 0.01 && (
            <g transform="translate(960, 892)" opacity={hitSubA}>
              <rect
                x={-440}
                y={-48}
                width={880}
                height={96}
                rx={48}
                fill="#061229"
                fillOpacity={0.96}
                stroke={C.cyan}
                strokeWidth={3}
                style={{ filter: svgGlow(C.cyan, 12) }}
              />
              {/* Pure SVG Red YouTube Play Button */}
              <g transform="translate(-374, 0)">
                <rect
                  x={-26}
                  y={-18}
                  width={52}
                  height={36}
                  rx={10}
                  fill="#ff2b4a"
                />
                <path d="M -6,-9 L 11,0 L -6,9 Z" fill="#ffffff" />
              </g>

              <text
                x={0}
                y={9}
                textAnchor="middle"
                fontFamily={MONO}
                fontSize={25}
                fontWeight={900}
                letterSpacing={1.4}
                fill={C.white}
              >
                HIT SUBSCRIBE FOR THE NEXT DEEP DIVE
              </text>

              {/* Pure SVG Gold Ringing Bell */}
              <g transform={`translate(376, 0) rotate(${bellSwing})`}>
                <path
                  d="M -12,8 H 12 L 9,2 V -5 A 9,9 0 0 0 -9,-5 V 2 Z"
                  fill={C.gold}
                />
                <circle cx={0} cy={13} r={3.5} fill={C.gold} />
              </g>
            </g>
          )}
        </svg>

        <div
          style={{
            position: "absolute",
            inset: 0,
            opacity: ramp(frame, cPickAB, cPickAB + 12, 0, 1),
            pointerEvents: "none",
          }}
        >
          <MinimalLabel
            x={960}
            y={80}
            size={38}
            text="WHICH BLEW YOUR MIND MORE?"
            color={C.white}
          />
        </div>
      </StageBeat>
    </div>
  );
};
