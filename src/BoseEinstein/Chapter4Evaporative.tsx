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
  clamp01,
  easeInOutCubic,
  easeOutCubic,
  ramp,
} from "../SolarDarkMatter/visuals";

const cue = makeBecCue("ch4");

// Smooth parabolic magnetic bowl path from x0 to x1 around cx
function buildParabolaPath(
  cx: number,
  halfW: number,
  baseY: number,
  height: number,
  uFrom = -1,
  uTo = 1,
): string {
  const steps = 80;
  let d = "";
  for (let i = 0; i <= steps; i++) {
    const u = uFrom + (i / steps) * (uTo - uFrom);
    const x = cx + u * halfW;
    const y = baseY - height * u * u;
    d += i === 0 ? `M ${x.toFixed(1)},${y.toFixed(1)}` : ` L ${x.toFixed(1)},${y.toFixed(1)}`;
  }
  return d;
}

// Closed parabolic potential bowl fill below clipFrac (0..1 of full height)
function buildParabolaFill(
  cx: number,
  halfW: number,
  baseY: number,
  height: number,
  fillFrac: number,
): string {
  const f = clamp01(fillFrac);
  if (f <= 0.01) return "";
  const uMax = Math.sqrt(f);
  const rimPath = buildParabolaPath(cx, halfW, baseY, height, -uMax, uMax);
  return `${rimPath} Z`;
}

// Smooth sinusoidal RF wave across horizontal span
function buildWaveLine(
  x0: number,
  x1: number,
  cy: number,
  amp: number,
  wavelengthPx: number,
  phase: number,
): string {
  const steps = 110;
  let d = "";
  for (let i = 0; i <= steps; i++) {
    const u = i / steps;
    const x = x0 + u * (x1 - x0);
    const env = Math.sin(u * Math.PI);
    const y = cy + Math.sin((u * Math.abs(x1 - x0)) / wavelengthPx * Math.PI * 2 - phase) * amp * env;
    d += i === 0 ? `M ${x.toFixed(1)},${y.toFixed(1)}` : ` L ${x.toFixed(1)},${y.toFixed(1)}`;
  }
  return d;
}

// Builds one closed isometric slice ribbon for the 2.5D velocity distribution surface
function buildIsoRibbon(
  plotCx: number,
  plotCy: number,
  vVal: number,
  thermalH: number,
  spikeH: number,
): { poly: string; ridge: string; peakZ: number } {
  const steps = 38;
  const ridgePts: string[] = [];
  const basePts: string[] = [];
  let peakZ = 0;

  for (let i = 0; i <= steps; i++) {
    const u = -1 + (i / steps) * 2;
    const r2 = u * u + vVal * vVal;
    const z =
      thermalH * Math.exp(-r2 / (2 * 0.42 * 0.42)) +
      spikeH * Math.exp(-r2 / (2 * 0.105 * 0.105));
    if (z > peakZ) peakZ = z;
    const sx = plotCx + (u - vVal) * 215;
    const syBase = plotCy + (u + vVal) * 58;
    const syTop = syBase - z;
    ridgePts.push(`${sx.toFixed(1)},${syTop.toFixed(1)}`);
    basePts.unshift(`${sx.toFixed(1)},${syBase.toFixed(1)}`);
  }

  return {
    poly: `M ${ridgePts.join(" L ")} L ${basePts.join(" L ")} Z`,
    ridge: `M ${ridgePts.join(" L ")}`,
    peakZ,
  };
}

// 8-point clean SVG star path for 2001 Nobel medallion (strictly non-Unicode!)
function buildStarPath(cx: number, cy: number, rOuter: number, rInner: number): string {
  let d = "";
  const pts = 16;
  for (let i = 0; i < pts; i++) {
    const angle = (i * Math.PI) / 8 - Math.PI / 2;
    const r = i % 2 === 0 ? rOuter : rInner;
    const x = cx + Math.cos(angle) * r;
    const y = cy + Math.sin(angle) * r;
    d += i === 0 ? `M ${x.toFixed(1)},${y.toFixed(1)}` : ` L ${x.toFixed(1)},${y.toFixed(1)}`;
  }
  return `${d} Z`;
}

const SOUP_COOL_ATOMS = Array.from({ length: 12 }, (_, i) => ({
  i,
  xOff: -210 + ((i * 73) % 420),
  yOff: -12 + ((i * 29) % 72),
  fx: 0.11 + (i % 4) * 0.03,
  fy: 0.14 + (i % 3) * 0.04,
  ph: i * 1.15,
}));

const SOUP_STEAM_ATOMS = [
  { xOff: -145, seed: 0.1 },
  { xOff: -45, seed: 0.35 },
  { xOff: 55, seed: 0.62 },
  { xOff: 155, seed: 0.85 },
];

const GLASS_BOIL_ATOMS = Array.from({ length: 16 }, (_, i) => {
  const angle = i * 2.39996;
  const rNorm = 0.25 + 0.75 * Math.sqrt((i + 0.5) / 16);
  const cos = Math.cos(angle);
  const sin = Math.sin(angle);
  return {
    i,
    cos,
    sin,
    rNorm,
    side: cos >= 0 ? 1 : -1,
    hitBottom: sin > 0.55 && Math.abs(cos) < 0.55,
    bounceX: -cos * (75 + (i % 4) * 28),
    bounceY: -Math.abs(sin) * (55 + (i % 3) * 24) - 22,
  };
});

const TRAP_ATOMS = Array.from({ length: 12 }, (_, i) => ({
  i,
  u0: -0.78 + (i / 11) * 1.56,
  ph: i * 0.72,
  freq: 0.08 + (i % 4) * 0.025,
}));

const EVAP_HOT_SPILL = [
  { side: -1, uPhase: 0.05 },
  { side: 1, uPhase: 0.32 },
  { side: -1, uPhase: 0.58 },
  { side: 1, uPhase: 0.84 },
];

const EVAP_COOL_CORE = Array.from({ length: 10 }, (_, i) => ({
  i,
  dx: -95 + ((i * 41) % 190),
  dy: -16 + ((i * 19) % 34),
  ph: i * 0.9,
}));

const FALL_CLOUD_ATOMS = Array.from({ length: 18 }, (_, i) => {
  const angle = i * 2.39996;
  const rNorm = Math.sqrt((i + 0.5) / 18);
  return {
    i,
    cos: Math.cos(angle),
    sin: Math.sin(angle),
    rNorm,
    isCore: i < 8,
  };
});

export const Chapter4Evaporative: React.FC = () => {
  const frame = useCurrentFrame();

  // ---------------- Strictly monotonic ch4 cue anchors (47 unique cues) ----------------
  const fMicroNano = Math.max(2, cue("microkelvins down to nanokelvins", -0.15));
  const fLasersOff = Math.max(fMicroNano + 90, cue("turned off the lasers", -0.18));
  const fDinnerTrick = Math.max(fLasersOff + 50, cue("dinner-table trick", -0.18));
  const fHotSoup = Math.max(fDinnerTrick + 80, cue("steaming bowl of hot soup", -0.18));
  const fBlowTop = Math.max(fHotSoup + 45, cue("blow across the top", -0.18));
  const fFastestMol = Math.max(fBlowTop + 60, cue("fastest, hottest molecules", -0.18));
  const fEscapeSteam = Math.max(fFastestMol + 80, cue("escape as steam", -0.18));
  const fBlowAway = Math.max(fEscapeSteam + 30, cue("Blow them away", -0.18));
  const fSurvivors = Math.max(fBlowAway + 40, cue("slower survivors collide", -0.18));
  const fLowerTemp = Math.max(fSurvivors + 70, cue("lower average temperature", -0.18));
  const fEvapCool = Math.max(fLowerTemp + 80, cue("evaporative cooling", -0.18));

  const fWaitBowl = Math.max(fEvapCool + 45, cue("Wait:", -0.18));
  const fMillionths = Math.max(fWaitBowl + 90, cue("millionths of a degree", -0.18));
  const fGlassWall = Math.max(fMillionths + 40, cue("Any solid glass wall", -0.18));
  const fBoilContact = Math.max(fGlassWall + 90, cue("boil the cloud on contact", -0.18));
  const fSuspendVac = Math.max(fBoilContact + 80, cue("suspend the cloud in vacuum", -0.18));
  const fMagBowl = Math.max(fSuspendVac + 70, cue("invisible magnetic bowl", -0.18));
  const fAtomicMagnets = Math.max(fMagBowl + 55, cue("Atomic magnets naturally settle", -0.18));
  const fNoWallTouch = Math.max(fAtomicMagnets + 90, cue("without ever touching a wall", -0.18));

  const fRadioWaves = Math.max(fNoWallTouch + 75, cue("tuned radio waves gently lower", -0.18));
  const fFlipPoles = Math.max(fRadioWaves + 120, cue("flip the magnetic poles", -0.18));
  const fSpillOut = Math.max(fFlipPoles + 120, cue("spill cleanly out of the trap", -0.18));
  const fSacrifice99 = Math.max(fSpillOut + 70, cue("sacrifice over ninety-nine percent", -0.18));
  const fShareEnergy = Math.max(fSacrifice99 + 115, cue("survivors share their dwindling energy", -0.18));
  const fTensNk = Math.max(fShareEnergy + 110, cue("tens of nanokelvins", -0.18));

  const fJune5 = Math.max(fTensNk + 50, cue("June fifth, nineteen ninety-five", -0.18));
  const fJilaLab = Math.max(fJune5 + 60, cue("JILA in Boulder", -0.18));
  const fCornellWieman = Math.max(fJilaLab + 40, cue("Eric Cornell and Carl Wieman", -0.18));
  const fRb87 = Math.max(fCornellWieman + 130, cue("rubidium eighty-seven", -0.18));
  const fBelow170 = Math.max(fRb87 + 20, cue("below one hundred seventy nanokelvins", -0.18));
  const fTwoThousand = Math.max(fBelow170 + 70, cue("roughly two thousand atoms", -0.18));
  const fFirstBec = Math.max(fTwoThousand + 70, cue("first gaseous Bose-Einstein condensate", -0.18));
  const fFourMonths = Math.max(fFirstBec + 100, cue("Four months later at MIT", -0.18));
  const fKetterle = Math.max(fFourMonths + 45, cue("Wolfgang Ketterle", -0.18));
  const fHalfMillion = Math.max(fKetterle + 85, cue("half a million sodium twenty-three", -0.18));
  const fNobel2001 = Math.max(fHalfMillion + 130, cue("two thousand one Nobel Prize", -0.18));

  const fToProveIt = Math.max(fNobel2001 + 75, cue("To prove it", -0.18));
  const fSwitchOff = Math.max(fToProveIt + 25, cue("switched the magnetic bowl off", -0.18));
  const fFallExpand = Math.max(fSwitchOff + 50, cue("let the cloud fall and expand", -0.18));
  const fShadowPhoto = Math.max(fFallExpand + 55, cue("snapped a shadow photo", -0.18));
  const fJustAbove = Math.max(fShadowPhoto + 65, cue("Just above the threshold", -0.18));
  const fWideHill = Math.max(fJustAbove + 85, cue("wide, blurry hill of random speeds", -0.18));
  const fDropColder = Math.max(fWideHill + 70, cue("Drop a hair colder", -0.18));
  const fRazorSpike = Math.max(fDropColder + 40, cue("razor-sharp spike shot straight up", -0.18));
  const fNearZero = Math.max(fRazorSpike + 190, cue("virtually the same near-zero speed", -0.18));
  const fSeventyYears = Math.max(fNearZero + 70, cue("Seventy years after Einstein's math", -0.18));
  const fFifthCamera = Math.max(fSeventyYears + 70, cue("fifth state of matter stood before a camera", -0.18));

  // ---------------- BEAT 1 ALPHAS (0 .. fWaitBowl) ----------------
  const b1Lbl1 = ramp(frame, 2, 16, 0, 1) * ramp(frame, fHotSoup - 12, fHotSoup - 2, 1, 0);
  const b1Lbl2 =
    ramp(frame, fHotSoup, fHotSoup + 14, 0, 1) * ramp(frame, fEvapCool - 12, fEvapCool - 2, 1, 0);
  const b1Lbl3 =
    ramp(frame, fEvapCool, fEvapCool + 14, 0, 1) * ramp(frame, fWaitBowl - 18, fWaitBowl - 8, 1, 0);

  const s1A = easeOutCubic(ramp(frame, 2, 16, 0, 1)) * ramp(frame, fHotSoup - 12, fHotSoup - 2, 1, 0);
  const microNanoP = easeInOutCubic(ramp(frame, fMicroNano, fMicroNano + 48, 0, 1));
  const b1SwitchOff = easeInOutCubic(ramp(frame, fLasersOff, fLasersOff + 22, 0, 1));
  const trickSlide = easeInOutCubic(ramp(frame, fDinnerTrick - 24, fDinnerTrick - 2, 0, 1));
  const trickCardIn = easeOutCubic(ramp(frame, fDinnerTrick, fDinnerTrick + 18, 0, 1));

  const s1B = easeOutCubic(ramp(frame, fHotSoup, fHotSoup + 18, 0, 1));
  const soupSlide = easeInOutCubic(ramp(frame, fSurvivors - 24, fSurvivors - 2, 0, 1));
  const bowlCx = 960 - soupSlide * 262;
  const steamIn = easeOutCubic(ramp(frame, fFastestMol - 10, fEscapeSteam + 14, 0, 1));
  const breezeIn = easeOutCubic(ramp(frame, fBlowTop, fBlowTop + 20, 0, 1));
  const blowAwayP = easeInOutCubic(ramp(frame, fBlowAway, fBlowAway + 28, 0, 1));
  const avgTempPanelIn = easeOutCubic(ramp(frame, fSurvivors - 2, fSurvivors + 18, 0, 1));
  const soupCapOut = 1 - clamp01(avgTempPanelIn / 0.45);
  const soupCapIn = clamp01((avgTempPanelIn - 0.55) / 0.45);
  const lowerTempP = easeInOutCubic(ramp(frame, fLowerTemp - 6, fLowerTemp + 32, 0, 1));
  const evapBadge = easeOutCubic(ramp(frame, fEvapCool, fEvapCool + 18, 0, 1));

  // ---------------- BEAT 2 ALPHAS (fWaitBowl - 8 .. fRadioWaves) ----------------
  const b2Lbl1 =
    ramp(frame, fWaitBowl, fWaitBowl + 14, 0, 1) * ramp(frame, fSuspendVac - 12, fSuspendVac - 2, 1, 0);
  const b2Lbl2a =
    ramp(frame, fSuspendVac, fSuspendVac + 14, 0, 1) * ramp(frame, fMagBowl - 12, fMagBowl - 2, 1, 0);
  const b2Lbl2b =
    ramp(frame, fMagBowl, fMagBowl + 14, 0, 1) * ramp(frame, fRadioWaves - 18, fRadioWaves - 8, 1, 0);

  const s2A1 =
    easeOutCubic(ramp(frame, fWaitBowl, fWaitBowl + 16, 0, 1)) *
    ramp(frame, fGlassWall - 12, fGlassWall - 2, 1, 0);
  const millionthsIn = easeOutCubic(ramp(frame, fMillionths, fMillionths + 18, 0, 1));

  const s2A2 =
    easeOutCubic(ramp(frame, fGlassWall, fGlassWall + 16, 0, 1)) *
    ramp(frame, fSuspendVac - 12, fSuspendVac - 2, 1, 0);
  const boilBurst = easeOutCubic(ramp(frame, fBoilContact, fBoilContact + 28, 0, 1));
  const boilBadge = easeOutCubic(ramp(frame, fBoilContact + 10, fBoilContact + 26, 0, 1));

  const s2B = easeOutCubic(ramp(frame, fSuspendVac, fSuspendVac + 18, 0, 1));
  const magBowlIn = easeOutCubic(ramp(frame, fMagBowl, fMagBowl + 24, 0, 1));
  const settleIn = easeInOutCubic(ramp(frame, fAtomicMagnets, fNoWallTouch + 12, 0, 1));
  const noWallBadge = easeOutCubic(ramp(frame, fNoWallTouch, fNoWallTouch + 18, 0, 1));

  // ---------------- BEAT 3 ALPHAS (fRadioWaves - 8 .. fJune5) ----------------
  const b3Lbl1 =
    ramp(frame, fRadioWaves, fRadioWaves + 14, 0, 1) * ramp(frame, fTensNk - 12, fTensNk - 2, 1, 0);
  const b3Lbl2 =
    ramp(frame, fTensNk, fTensNk + 14, 0, 1) * ramp(frame, fJune5 - 18, fJune5 - 8, 1, 0);

  const bowl3Slide = easeInOutCubic(ramp(frame, fSacrifice99 - 22, fSacrifice99, 0, 1));
  const bowl3Cx = 960 - bowl3Slide * 255;
  const rfWaveIn = easeOutCubic(ramp(frame, fRadioWaves, fRadioWaves + 20, 0, 1));
  const rfRimDrop = easeInOutCubic(ramp(frame, fRadioWaves + 18, fTensNk, 0, 1));
  const flipPolesIn = easeOutCubic(ramp(frame, fFlipPoles, fFlipPoles + 20, 0, 1));
  const spillOutIn = easeOutCubic(ramp(frame, fSpillOut, fSpillOut + 22, 0, 1));
  const b3CapOut = 1 - clamp01(spillOutIn / 0.45);
  const b3CapIn = clamp01((spillOutIn - 0.55) / 0.45);
  const sacCardIn = easeOutCubic(ramp(frame, fSacrifice99, fSacrifice99 + 18, 0, 1));
  const sacPctDrop = easeInOutCubic(ramp(frame, fSacrifice99, fShareEnergy - 10, 0, 1));
  const shareEnergyIn = easeOutCubic(ramp(frame, fShareEnergy, fShareEnergy + 20, 0, 1));
  const nkDrop = easeInOutCubic(ramp(frame, fShareEnergy + 12, fTensNk + 20, 0, 1));
  const nkBadge = easeOutCubic(ramp(frame, fTensNk, fTensNk + 18, 0, 1));

  // ---------------- BEAT 4 ALPHAS (fJune5 - 8 .. fToProveIt) ----------------
  const b4Lbl = ramp(frame, fJune5, fJune5 + 14, 0, 1) * ramp(frame, fToProveIt - 18, fToProveIt - 8, 1, 0);
  const mitSlide = easeInOutCubic(ramp(frame, fFourMonths - 22, fFourMonths - 2, 0, 1));
  const jilaCx = 960 - mitSlide * 430;
  const jilaW = 820 - mitSlide * 90;
  const jilaLabIn = easeOutCubic(ramp(frame, fJilaLab, fJilaLab + 18, 0, 1));
  const cornellIn = easeOutCubic(ramp(frame, fCornellWieman, fCornellWieman + 18, 0, 1));
  const rb87In = easeOutCubic(ramp(frame, fRb87, fRb87 + 16, 0, 1));
  const below170In = easeOutCubic(ramp(frame, fBelow170, fBelow170 + 18, 0, 1));
  const twoThousandIn = easeOutCubic(ramp(frame, fTwoThousand, fTwoThousand + 18, 0, 1));
  const firstBecIn = easeOutCubic(ramp(frame, fFirstBec, fFirstBec + 18, 0, 1));
  const mitCardIn = easeOutCubic(ramp(frame, fFourMonths, fFourMonths + 16, 0, 1));
  const ketterleIn = easeOutCubic(ramp(frame, fKetterle, fKetterle + 14, 0, 1));
  const halfMilIn = easeOutCubic(ramp(frame, fHalfMillion, fHalfMillion + 18, 0, 1));
  const nobelIn = easeOutCubic(ramp(frame, fNobel2001, fNobel2001 + 20, 0, 1));

  // ---------------- BEAT 5 ALPHAS (fToProveIt - 8 .. cue.len + 26) ----------------
  const b5Lbl1 =
    ramp(frame, fToProveIt, fToProveIt + 14, 0, 1) * ramp(frame, fJustAbove - 12, fJustAbove - 2, 1, 0);
  const b5Lbl2 =
    ramp(frame, fJustAbove, fJustAbove + 14, 0, 1) * ramp(frame, fRazorSpike - 12, fRazorSpike - 2, 1, 0);
  const b5Lbl3 = ramp(frame, fRazorSpike, fRazorSpike + 14, 0, 1);

  const s5A =
    easeOutCubic(ramp(frame, fToProveIt, fToProveIt + 16, 0, 1)) *
    ramp(frame, fJustAbove - 12, fJustAbove - 2, 1, 0);
  const bowlOffP = easeOutCubic(ramp(frame, fSwitchOff, fSwitchOff + 18, 0, 1));
  const fallExpandP = easeInOutCubic(ramp(frame, fFallExpand, fShadowPhoto + 10, 0, 1));
  const b5aCapOut = 1 - clamp01(fallExpandP / 0.45);
  const b5aCapIn = clamp01((fallExpandP - 0.55) / 0.45);
  const shadowBeamIn = easeOutCubic(ramp(frame, fShadowPhoto - 6, fShadowPhoto + 14, 0, 1));
  const shutterFlash =
    ramp(frame, fShadowPhoto, fShadowPhoto + 6, 0, 1) *
    ramp(frame, fShadowPhoto + 10, fShadowPhoto + 28, 1, 0);

  const s5B = easeOutCubic(ramp(frame, fJustAbove, fJustAbove + 18, 0, 1));
  const hillDrawIn = easeOutCubic(ramp(frame, fJustAbove, fWideHill + 16, 0, 1));
  const spikeP = easeOutCubic(ramp(frame, fDropColder, fRazorSpike + 26, 0, 1));
  const telemLowerIn = easeOutCubic(ramp(frame, fRazorSpike + 12, fRazorSpike + 32, 0, 1));
  const nearZeroIn = easeOutCubic(ramp(frame, fNearZero, fNearZero + 18, 0, 1));
  const seventyIn = easeOutCubic(ramp(frame, fSeventyYears, fSeventyYears + 20, 0, 1));
  const cameraBadge = easeOutCubic(ramp(frame, fFifthCamera, fFifthCamera + 18, 0, 1));

  const b3RfRimY = 355 + rfRimDrop * 185;
  const b3RimX = 390 * Math.sqrt(clamp01((770 - b3RfRimY) / 415));
  const plotThermalH = 122 - spikeP * 78;
  const plotSpikeH = spikeP * 325;
  const plotTempValue = Math.round(215 - spikeP * 165);

  return (
    <div style={{ position: "absolute", inset: 0, overflow: "hidden" }}>
      {/* ===================== BEAT 1: LASERS OFF -> HOT SOUP ANALOGY ===================== */}
      <StageBeat frame={frame} from={0} to={fWaitBowl} fade={8}>
        <KineticIllustration
          src="boseeinstein/media/ch4-hot-soup-steam.jpg"
          alpha={0.28}
          progress={clamp01(frame / Math.max(1, fWaitBowl))}
          zoomFrom={1.0}
          zoomTo={1.06}
          tintOpacity={0.3}
        />

        <svg
          width={1920}
          height={1080}
          viewBox="0 0 1920 1080"
          style={{ position: "absolute", inset: 0 }}
        >
          <defs>
            <clipPath id="ch4_soup_card_clip">
              <rect x={bowlCx - 455} y={215} width={910} height={605} rx={28} />
            </clipPath>
            <linearGradient
              id="ch4_bridge_arrow"
              gradientUnits="userSpaceOnUse"
              x1={680}
              y1={368}
              x2={1240}
              y2={368}
            >
              <stop offset="0%" stopColor={C.gold} />
              <stop offset="100%" stopColor={C.cyan} />
            </linearGradient>
            <linearGradient
              id="ch4_bowl_body"
              gradientUnits="userSpaceOnUse"
              x1={bowlCx - 295}
              y1={535}
              x2={bowlCx + 295}
              y2={745}
            >
              <stop offset="0%" stopColor="#1d3566" />
              <stop offset="52%" stopColor="#122347" />
              <stop offset="100%" stopColor="#091328" />
            </linearGradient>
            <linearGradient
              id="ch4_soup_surf"
              gradientUnits="userSpaceOnUse"
              x1={bowlCx - 285}
              y1={535}
              x2={bowlCx + 285}
              y2={535}
            >
              <stop offset="0%" stopColor={lowerTempP > 0.55 ? "#144872" : "#6b2b1d"} />
              <stop offset="50%" stopColor={lowerTempP > 0.55 ? "#1f7a9e" : "#b84e1d"} />
              <stop offset="100%" stopColor={lowerTempP > 0.55 ? "#144872" : "#6b2b1d"} />
            </linearGradient>
            <linearGradient
              id="ch4_therm_grad"
              gradientUnits="userSpaceOnUse"
              x1={1267}
              y1={325}
              x2={1267}
              y2={710}
            >
              <stop offset="0%" stopColor={C.red} />
              <stop offset="48%" stopColor={C.gold} />
              <stop offset="100%" stopColor={C.cyan} />
            </linearGradient>
          </defs>

          <FactModelPill kind="fact" x={960} y={158} alpha={clamp01(s1A + s1B)} />

          {/* Sub-stage 1A: Lasers Off + uK -> nK Bridge */}
          {s1A > 0.01 && (
            <g opacity={s1A}>
              <rect
                x={240}
                y={215}
                width={1440}
                height={605}
                rx={28}
                fill="#061026"
                fillOpacity={0.94}
                stroke="#3562a8"
                strokeWidth={2.5}
              />

              {/* Left chip: Microkelvins */}
              <rect x={290} y={272} width={375} height={180} rx={22} fill="#0c1b3e" stroke={C.gold} strokeWidth={2.5} />
              <text x={477} y={326} textAnchor="middle" fontFamily={MONO} fontSize={22} fontWeight={800} fill={C.gold}>
                LASER RECOIL FLOOR
              </text>
              <text x={477} y={384} textAnchor="middle" fontFamily={MONO} fontSize={40} fontWeight={900} fill={C.white}>
                MICROKELVINS
              </text>
              <text x={477} y={426} textAnchor="middle" fontFamily={MONO} fontSize={21} fontWeight={700} fill={C.dim}>
                ~100 μK (MILLIONTHS)
              </text>

              {/* Connecting leap arrow */}
              <path
                d="M 690,362 C 840,280 1080,280 1230,362"
                fill="none"
                stroke="url(#ch4_bridge_arrow)"
                strokeWidth={6}
                strokeDasharray="14 10"
                strokeLinecap="round"
              />
              <polygon points="1235,365 1212,347 1216,374" fill={C.cyan} />
              <text x={960} y={276} textAnchor="middle" fontFamily={MONO} fontSize={20} fontWeight={800} fill={C.cyan}>
                1,000× COLDER LEAP
              </text>

              {/* Right chip: Nanokelvins */}
              <rect
                x={1255}
                y={272}
                width={375}
                height={180}
                rx={22}
                fill={microNanoP > 0.25 ? "#0b2748" : "#0a1736"}
                stroke={microNanoP > 0.25 ? C.cyan : "#3a5c94"}
                strokeWidth={microNanoP > 0.25 ? 3 : 2}
              />
              <text x={1442} y={326} textAnchor="middle" fontFamily={MONO} fontSize={22} fontWeight={800} fill={C.cyan}>
                QUANTUM TARGET
              </text>
              <text x={1442} y={384} textAnchor="middle" fontFamily={MONO} fontSize={40} fontWeight={900} fill={C.cyan}>
                NANOKELVINS
              </text>
              <text x={1442} y={426} textAnchor="middle" fontFamily={MONO} fontSize={21} fontWeight={700} fill={C.white}>
                10<tspan fontSize="0.68em" baselineShift="super">-9</tspan> K (BILLIONTHS)
              </text>

              {/* Bottom left: Lasers switch OFF (centers cleanly before Dinner-Table Trick arrives) */}
              <g transform={`translate(${(1 - trickSlide) * 352.5}, 0)`}>
                <rect x={290} y={502} width={635} height={272} rx={22} fill="#0a1634" stroke={b1SwitchOff > 0.5 ? C.cyan : "#465e91"} strokeWidth={2} />
                <text
                  x={607}
                  y={558}
                  textAnchor="middle"
                  fontFamily={MONO}
                  fontSize={27}
                  fontWeight={900}
                  fill={b1SwitchOff > 0.5 ? C.cyan : C.red}
                >
                  {b1SwitchOff > 0.5 ? "LASERS: OFF" : "LASERS: ON"}
                </text>
                <rect
                  x={502}
                  y={584}
                  width={210}
                  height={58}
                  rx={29}
                  fill="#101b38"
                  stroke={b1SwitchOff > 0.5 ? C.cyan : C.red}
                  strokeWidth={3}
                />
                <circle
                  cx={531 + b1SwitchOff * 152}
                  cy={613}
                  r={21}
                  fill={b1SwitchOff > 0.5 ? C.cyan : C.red}
                  style={{ filter: svgGlow(b1SwitchOff > 0.5 ? C.cyan : C.red, 8) }}
                />
                <text x={607} y={700} textAnchor="middle" fontFamily={INTER} fontSize={22} fontWeight={600} fill={C.white}>
                  Shut down optical molasses completely
                </text>
                <text x={607} y={736} textAnchor="middle" fontFamily={INTER} fontSize={19} fill={C.dim}>
                  No more laser photons kicking the cloud
                </text>
              </g>

              {/* Bottom right: Dinner-table trick card */}
              {trickCardIn > 0.01 && (
                <g opacity={trickCardIn}>
                  <rect x={995} y={502} width={635} height={272} rx={22} fill="#141a32" stroke={C.gold} strokeWidth={2.5} />
                  <text x={1312} y={558} textAnchor="middle" fontFamily={MONO} fontSize={25} fontWeight={900} fill={C.gold}>
                    DINNER-TABLE TRICK
                  </text>
                  {/* Simple ceramic bowl silhouette */}
                  <path d="M 1235,612 L 1390,612 C 1384,658 1345,672 1312,672 C 1280,672 1241,658 1235,612 Z" fill="#283d68" stroke={C.gold} strokeWidth={2.5} />
                  <path d="M 1265,595 Q 1272,580 1265,568 M 1312,595 Q 1320,578 1312,564 M 1358,595 Q 1366,580 1358,568" fill="none" stroke={C.gold} strokeWidth={2.5} strokeLinecap="round" opacity={0.85} />
                  <text x={1312} y={726} textAnchor="middle" fontFamily={INTER} fontSize={21} fontWeight={600} fill={C.white}>
                    Cool atoms the same way you cool hot soup
                  </text>
                </g>
              )}
            </g>
          )}

          {/* Sub-stage 1B: Steaming Hot Soup Analogy + Avg Temperature Panel */}
          {s1B > 0.01 && (
            <g opacity={s1B}>
              <rect
                x={bowlCx - 455}
                y={215}
                width={910}
                height={605}
                rx={28}
                fill="#061026"
                fillOpacity={0.94}
              />

              <g clipPath="url(#ch4_soup_card_clip)">
                {/* Breeze streamlines sweeping left -> right across full soup bowl with smooth sin fade */}
                {breezeIn > 0.01 && (
                  <g opacity={breezeIn}>
                    {[0, 1, 2, 3].map((idx) => {
                      const y = 335 + idx * 34;
                      const cyc = 68;
                      const u = ((((frame - fBlowTop + idx * 17) % cyc) + cyc) % cyc) / cyc;
                      const env = Math.sin(u * Math.PI);
                      const bx = bowlCx - 275 + u * 550;
                      const ay = y - 6 - env * 5;
                      return (
                        <g key={idx}>
                          <path
                            d={`M ${bowlCx - 320},${y} Q ${bowlCx},${y - 18} ${bowlCx + 335},${y + 4}`}
                            fill="none"
                            stroke={C.cyan}
                            strokeWidth={3}
                            strokeOpacity={0.32}
                            strokeDasharray="16 14"
                          />
                          <SvgArrow
                            x1={bx - 35}
                            y1={ay}
                            x2={bx + 75}
                            y2={ay}
                            color={C.cyan}
                            width={4}
                            head={11}
                            alpha={env}
                          />
                        </g>
                      );
                    })}
                    <text
                      x={bowlCx - 295}
                      y={305}
                      fontFamily={MONO}
                      fontSize={20}
                      fontWeight={900}
                      fill={C.cyan}
                    >
                      BLOW ACROSS TOP →
                    </text>
                  </g>
                )}

                {/* Escaping fast/hot steam molecules */}
                {steamIn > 0.01 &&
                  SOUP_STEAM_ATOMS.map((st, idx) => {
                    const cyc = 52;
                    const t = ((((frame - fFastestMol + idx * 14) % cyc) + cyc) % cyc) / cyc;
                    const riseY = 525 - t * 235;
                    const driftX = bowlCx + st.xOff + blowAwayP * t * 230 + Math.sin(t * 7 + st.seed * 6) * 14;
                    const op = steamIn * clamp01((1 - t) * 1.4);
                    return (
                      <g key={idx} opacity={op}>
                        <circle cx={driftX} cy={riseY} r={10} fill={C.red} style={{ filter: svgGlow(C.gold, 6) }} />
                        <SvgArrow
                          x1={driftX}
                          y1={riseY}
                          x2={driftX + blowAwayP * 28}
                          y2={riseY - 26}
                          color={C.gold}
                          width={2.5}
                          head={8}
                        />
                      </g>
                    );
                  })}

                {blowAwayP > 0.25 && (
                  <text
                    x={bowlCx + 195}
                    y={275}
                    textAnchor="middle"
                    fontFamily={MONO}
                    fontSize={20}
                    fontWeight={900}
                    fill={C.gold}
                    opacity={clamp01((blowAwayP - 0.25) * 1.6)}
                  >
                    HOTTEST ESCAPE AS STEAM
                  </text>
                )}

                {/* Ceramic bowl & glowing broth */}
                <path
                  d={`M ${bowlCx - 295},535 L ${bowlCx + 295},535 C ${bowlCx + 280},705 ${bowlCx + 150},748 ${bowlCx},748 C ${bowlCx - 150},748 ${bowlCx - 280},705 ${bowlCx - 295},535 Z`}
                  fill="url(#ch4_bowl_body)"
                  stroke="#4b77be"
                  strokeWidth={3}
                />
                <ellipse
                  cx={bowlCx}
                  cy={535}
                  rx={295}
                  ry={44}
                  fill="url(#ch4_soup_surf)"
                  stroke={lowerTempP > 0.5 ? C.cyan : C.gold}
                  strokeWidth={3}
                />

                {/* Slower cool survivor molecules colliding gently inside broth/lower bowl */}
                {SOUP_COOL_ATOMS.map((m) => {
                  const ampMul = 1 - lowerTempP * 0.45;
                  const ax = bowlCx + m.xOff + Math.sin(frame * m.fx + m.ph) * 24 * ampMul;
                  const ay = 550 + m.yOff + Math.cos(frame * m.fy + m.ph) * 14 * ampMul;
                  const ringP = ((frame + m.i * 11) % 36) / 36;
                  return (
                    <g key={m.i}>
                      {avgTempPanelIn > 0.2 && m.i % 3 === 0 && (
                        <circle
                          cx={ax}
                          cy={ay}
                          r={8 + ringP * 22}
                          fill="none"
                          stroke={C.cyan}
                          strokeWidth={1.6}
                          opacity={avgTempPanelIn * (1 - ringP) * 0.65}
                        />
                      )}
                      <circle
                        cx={ax}
                        cy={ay}
                        r={9}
                        fill={lowerTempP > 0.45 ? C.cyan : "#8fe8ff"}
                        style={{ filter: svgGlow(C.cyan, 4) }}
                      />
                    </g>
                  );
                })}

                {soupCapOut > 0.01 && (
                  <text
                    x={bowlCx}
                    y={788}
                    textAnchor="middle"
                    fontFamily={MONO}
                    fontSize={21}
                    fontWeight={800}
                    fill={C.gold}
                    opacity={soupCapOut}
                  >
                    STEAMING HOT SOUP BOWL
                  </text>
                )}
                {soupCapIn > 0.01 && (
                  <text
                    x={bowlCx}
                    y={788}
                    textAnchor="middle"
                    fontFamily={MONO}
                    fontSize={21}
                    fontWeight={800}
                    fill={C.white}
                    opacity={soupCapIn}
                  >
                    SLOWER SURVIVORS STAY BEHIND &amp; SETTLE
                  </text>
                )}
              </g>

              <rect
                x={bowlCx - 455}
                y={215}
                width={910}
                height={605}
                rx={28}
                fill="none"
                stroke={lowerTempP > 0.5 ? C.cyan : C.gold}
                strokeWidth={2.5}
              />

              {/* Right-hand Avg Temperature Panel (symmetric 243px outer margins) */}
              {avgTempPanelIn > 0.01 && (
                <g opacity={avgTempPanelIn}>
                  <rect x={1197} y={215} width={480} height={605} rx={28} fill="#0a1634" stroke={C.cyan} strokeWidth={2.5} />
                  <text x={1437} y={272} textAnchor="middle" fontFamily={MONO} fontSize={23} fontWeight={900} fill={C.cyan}>
                    AVERAGE TEMPERATURE
                  </text>

                  {/* Thermometer bar */}
                  <rect x={1244} y={325} width={46} height={385} rx={23} fill="#0e1e44" stroke="#426bb0" strokeWidth={2.5} />
                  {(() => {
                    const fillH = Math.round(350 - lowerTempP * 215);
                    const topY = 695 - fillH;
                    return (
                      <rect
                        x={1254}
                        y={topY}
                        width={26}
                        height={fillH}
                        rx={13}
                        fill="url(#ch4_therm_grad)"
                      />
                    );
                  })()}
                  <circle cx={1267} cy={726} r={26} fill={lowerTempP > 0.5 ? C.cyan : C.gold} style={{ filter: svgGlow(lowerTempP > 0.5 ? C.cyan : C.gold, 8) }} />

                  {/* Two right info cards */}
                  <rect x={1324} y={325} width={320} height={150} rx={18} fill="#181728" stroke={C.gold} strokeWidth={2} />
                  <text x={1484} y={376} textAnchor="middle" fontFamily={MONO} fontSize={20} fontWeight={900} fill={C.gold}>
                    1. SKIM THE TOP
                  </text>
                  <text x={1484} y={415} textAnchor="middle" fontFamily={INTER} fontSize={19} fill={C.white}>
                    Fastest energy leaves
                  </text>
                  <text x={1484} y={445} textAnchor="middle" fontFamily={INTER} fontSize={19} fill={C.dim}>
                    blown away as steam
                  </text>

                  <rect
                    x={1324}
                    y={510}
                    width={320}
                    height={190}
                    rx={18}
                    fill={lowerTempP > 0.5 ? "#0b2748" : "#0e1d3f"}
                    stroke={lowerTempP > 0.5 ? C.cyan : "#3f65a6"}
                    strokeWidth={2.5}
                  />
                  <text x={1484} y={562} textAnchor="middle" fontFamily={MONO} fontSize={20} fontWeight={900} fill={C.cyan}>
                    2. LOWER AVERAGE
                  </text>
                  <text x={1484} y={606} textAnchor="middle" fontFamily={INTER} fontSize={19} fill={C.white}>
                    Cool survivors collide
                  </text>
                  <text x={1484} y={640} textAnchor="middle" fontFamily={INTER} fontSize={19} fill={C.white}>
                    and share lower energy
                  </text>
                  {lowerTempP > 0.45 && (
                    <text x={1484} y={678} textAnchor="middle" fontFamily={MONO} fontSize={18} fontWeight={900} fill={C.green} opacity={clamp01((lowerTempP - 0.45) * 2)}>
                      TEMP DROPS STEADILY
                    </text>
                  )}
                </g>
              )}

              <BadgeBox
                x={960}
                y={910}
                text="SKIM HOTTEST → AVERAGE COOLS"
                color={C.cyan}
                fontSize={25}
                icon="check"
                alpha={evapBadge}
              />
            </g>
          )}
        </svg>

        {b1Lbl1 > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: b1Lbl1, pointerEvents: "none" }}>
            <MinimalLabel x={960} y={80} text="NEXT COOLING STAGE" color={C.cyan} size={36} />
          </div>
        )}
        {b1Lbl2 > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: b1Lbl2, pointerEvents: "none" }}>
            <MinimalLabel x={960} y={80} text="ANALOGY #4: HOT SOUP" color={C.gold} size={36} />
          </div>
        )}
        {b1Lbl3 > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: b1Lbl3, pointerEvents: "none" }}>
            <MinimalLabel x={960} y={80} text="EVAPORATIVE COOLING" color={C.cyan} size={36} />
          </div>
        )}
      </StageBeat>

      {/* ===================== BEAT 2: GLASS WALLS BOIL IT -> INVISIBLE MAGNETIC BOWL ===================== */}
      <StageBeat frame={frame} from={fWaitBowl - 8} to={fRadioWaves} fade={8}>
        <KineticIllustration
          src="boseeinstein/media/ch4-magnetic-bowl.jpg"
          alpha={0.28}
          progress={clamp01((frame - fWaitBowl) / Math.max(1, fRadioWaves - fWaitBowl))}
          zoomFrom={1.0}
          zoomTo={1.06}
          tintOpacity={0.32}
        />

        <svg
          width={1920}
          height={1080}
          viewBox="0 0 1920 1080"
          style={{ position: "absolute", inset: 0 }}
        >
          <defs>
            <linearGradient
              id="ch4_glass_glow"
              gradientUnits="userSpaceOnUse"
              x1={350}
              y1={300}
              x2={350}
              y2={740}
            >
              <stop offset="0%" stopColor="#ff6c37" />
              <stop offset="100%" stopColor="#ff2e4c" />
            </linearGradient>
            <linearGradient
              id="ch4_mag_bowl_fill"
              gradientUnits="userSpaceOnUse"
              x1={960}
              y1={350}
              x2={960}
              y2={745}
            >
              <stop offset="0%" stopColor="#3ee0ff" stopOpacity="0.06" />
              <stop offset="100%" stopColor="#3ee0ff" stopOpacity="0.28" />
            </linearGradient>
          </defs>

          {/* Sub-stage 2A-1: Skepticism Question Card */}
          {s2A1 > 0.01 && (
            <g opacity={s2A1}>
              <rect
                x={320}
                y={260}
                width={1280}
                height={470}
                rx={28}
                fill="#061026"
                fillOpacity={0.94}
                stroke={C.gold}
                strokeWidth={3}
              />
              <circle cx={960} cy={375} r={54} fill="#1f180b" stroke={C.gold} strokeWidth={3} style={{ filter: svgGlow(C.gold, 8) }} />
              <text x={960} y={396} textAnchor="middle" fontFamily={MONO} fontSize={58} fontWeight={900} fill={C.gold}>
                ?
              </text>
              <text x={960} y={495} textAnchor="middle" fontFamily={INTER} fontSize={44} fontWeight={800} fill={C.white}>
                What kind of bowl holds atoms
              </text>
              <text x={960} y={555} textAnchor="middle" fontFamily={INTER} fontSize={44} fontWeight={800} fill={C.cyan}>
                at millionths of a degree?
              </text>
              {millionthsIn > 0.01 && (
                <g opacity={millionthsIn}>
                  <rect x={600} y={605} width={720} height={60} rx={30} fill="#101e40" stroke={C.cyan} strokeWidth={2} />
                  <text x={960} y={644} textAnchor="middle" fontFamily={MONO} fontSize={23} fontWeight={800} fill={C.cyan}>
                    EVEN CRYOGENIC WALLS ARE SCORCHING HOT
                  </text>
                </g>
              )}
            </g>
          )}

          {/* Sub-stage 2A-2: Solid Glass Wall Boils Cloud */}
          {s2A2 > 0.01 && (
            <g opacity={s2A2}>
              <FactModelPill kind="fact" x={960} y={158} alpha={s2A2} />
              <rect
                x={220}
                y={215}
                width={1480}
                height={600}
                rx={28}
                fill="#061026"
                fillOpacity={0.94}
                stroke={C.red}
                strokeWidth={2.5}
              />
              <text x={960} y={272} textAnchor="middle" fontFamily={MONO} fontSize={25} fontWeight={900} fill={C.red}>
                SOLID GLASS CONTAINER = ~300 K (ROOM TEMPERATURE)
              </text>

              {/* Glowing hot glass walls left, right, bottom (clean clearance inside [220..1700]) */}
              <rect x={420} y={310} width={48} height={415} rx={10} fill="url(#ch4_glass_glow)" opacity={0.92} style={{ filter: svgGlow(C.red, 8) }} />
              <rect x={1452} y={310} width={48} height={415} rx={10} fill="url(#ch4_glass_glow)" opacity={0.92} style={{ filter: svgGlow(C.red, 8) }} />
              <rect x={420} y={685} width={1080} height={45} rx={10} fill="url(#ch4_glass_glow)" opacity={0.85} />
              <text x={320} y={505} textAnchor="middle" fontFamily={MONO} fontSize={21} fontWeight={800} fill={C.gold}>
                300 K
              </text>
              <text x={320} y={535} textAnchor="middle" fontFamily={MONO} fontSize={21} fontWeight={800} fill={C.gold}>
                WALL
              </text>
              <text x={1600} y={505} textAnchor="middle" fontFamily={MONO} fontSize={21} fontWeight={800} fill={C.gold}>
                300 K
              </text>
              <text x={1600} y={535} textAnchor="middle" fontFamily={MONO} fontSize={21} fontWeight={800} fill={C.gold}>
                WALL
              </text>

              {/* Organic golden-angle dispersed cloud expanding to inner walls and boiling off */}
              {GLASS_BOIL_ATOMS.map((a) => {
                const reach = easeOutCubic(ramp(frame, fGlassWall + 8, fBoilContact + 24, 0, 1));
                const hit = boilBurst;
                const rx = (115 + reach * 345) * a.rNorm;
                const ry = (65 + reach * 105) * a.rNorm;
                const ax = Math.max(480, Math.min(1440, 960 + a.cos * rx + hit * a.bounceX));
                const ay = Math.max(335, Math.min(670, 505 + a.sin * ry + hit * (a.sin > 0 ? -65 : 42)));
                const col = hit > 0.35 ? C.red : C.cyan;
                const impactX = a.hitBottom ? 960 + a.cos * rx : (a.side < 0 ? 468 : 1452);
                const impactY = a.hitBottom ? 685 : Math.min(670, Math.max(335, 498 + a.sin * ry));
                return (
                  <g key={a.i}>
                    {hit > 0.25 && a.rNorm > 0.58 && (
                      <circle
                        cx={impactX}
                        cy={impactY}
                        r={12 + hit * 30}
                        fill="none"
                        stroke={C.gold}
                        strokeWidth={2}
                        opacity={(1 - hit) * 0.85}
                      />
                    )}
                    <circle cx={ax} cy={ay} r={9.5} fill={col} style={{ filter: svgGlow(col, 6) }} />
                  </g>
                );
              })}

              <text x={960} y={778} textAnchor="middle" fontFamily={INTER} fontSize={22} fontWeight={600} fill={C.white}>
                Thermal wall vibrations instantly transfer massive heat into the cloud
              </text>

              <BadgeBox
                x={960}
                y={910}
                text="WALL CONTACT = INSTANT BOIL-OFF"
                color={C.red}
                fontSize={25}
                icon="cross"
                alpha={boilBadge}
              />
            </g>
          )}

          {/* Sub-stage 2B: Invisible Magnetic Bowl inside Vacuum Chamber */}
          {s2B > 0.01 && (
            <g opacity={s2B}>
              <FactModelPill kind="fact" x={960} y={158} alpha={s2B} />
              <rect
                x={200}
                y={215}
                width={1520}
                height={605}
                rx={28}
                fill="#061026"
                fillOpacity={0.94}
                stroke={C.cyan}
                strokeWidth={2.5}
              />
              <text x={960} y={268} textAnchor="middle" fontFamily={MONO} fontSize={24} fontWeight={900} fill={C.cyan}>
                ULTRA-HIGH VACUUM CHAMBER  (NO PHYSICAL CONTACT)
              </text>

              {/* Left & Right Magnetic Coil Towers */}
              <rect x={252} y={355} width={96} height={330} rx={16} fill="#14264d" stroke="#5387d9" strokeWidth={3} />
              <rect x={1572} y={355} width={96} height={330} rx={16} fill="#14264d" stroke="#5387d9" strokeWidth={3} />
              {[0, 1, 2, 3, 4].map((w) => (
                <g key={w}>
                  <rect x={264} y={385 + w * 56} width={72} height={32} rx={8} fill="#b57135" stroke={C.gold} strokeWidth={1.5} />
                  <rect x={1584} y={385 + w * 56} width={72} height={32} rx={8} fill="#b57135" stroke={C.gold} strokeWidth={1.5} />
                </g>
              ))}
              <text x={300} y={722} textAnchor="middle" fontFamily={MONO} fontSize={18} fontWeight={800} fill={C.gold}>
                COIL L
              </text>
              <text x={1620} y={722} textAnchor="middle" fontFamily={MONO} fontSize={18} fontWeight={800} fill={C.gold}>
                COIL R
              </text>

              {/* Clean nested non-crossing symmetric magnetic field flux arcs */}
              {[0, 1, 2].map((idx) => {
                const yTop = 380 + idx * 40;
                const yBot = 660 - idx * 40;
                const reachL = 470 - idx * 36;
                const reachR = 1450 + idx * 36;
                return (
                  <g key={idx} opacity={0.44}>
                    <path
                      d={`M 356,${yTop} Q ${reachL},520 356,${yBot}`}
                      fill="none"
                      stroke={C.cyan}
                      strokeWidth={2}
                      strokeDasharray="6 6"
                    />
                    <path
                      d={`M 1564,${yTop} Q ${reachR},520 1564,${yBot}`}
                      fill="none"
                      stroke={C.cyan}
                      strokeWidth={2}
                      strokeDasharray="6 6"
                    />
                  </g>
                );
              })}

              {/* Parabolic Invisible Magnetic Potential Bowl */}
              {magBowlIn > 0.01 && (
                <g opacity={magBowlIn}>
                  <path
                    d={buildParabolaFill(960, 440, 745, 385, 1)}
                    fill="url(#ch4_mag_bowl_fill)"
                  />
                  <path
                    d={buildParabolaPath(960, 440, 745, 385, -1, 1)}
                    fill="none"
                    stroke={C.cyan}
                    strokeWidth={5.5}
                    strokeLinecap="round"
                    style={{ filter: svgGlow(C.cyan, 8) }}
                  />
                  <text x={960} y={325} textAnchor="middle" fontFamily={MONO} fontSize={21} fontWeight={900} fill={C.cyan}>
                    PARABOLIC POTENTIAL WELL U(r)
                  </text>
                </g>
              )}

              {/* Settling dipole atomic magnets */}
              {TRAP_ATOMS.map((at) => {
                const spread = 1 - settleIn * 0.72;
                const u = at.u0 * spread + Math.sin(frame * at.freq + at.ph) * 0.06;
                const ax = 960 + u * 355;
                const ay = 708 - 340 * u * u + Math.cos(frame * 0.14 + at.ph) * 10;
                return (
                  <g key={at.i}>
                    <circle cx={ax} cy={ay} r={11} fill={C.cyan} style={{ filter: svgGlow(C.cyan, 6) }} />
                    {/* Miniature N->S magnetic dipole arrow pointing up */}
                    <line x1={ax} y1={ay + 8} x2={ax} y2={ay - 10} stroke={C.white} strokeWidth={2.5} strokeLinecap="round" />
                    <polygon points={`${ax},${ay - 14} ${ax - 4.5},${ay - 6} ${ax + 4.5},${ay - 6}`} fill={C.gold} />
                  </g>
                );
              })}

              <text x={960} y={782} textAnchor="middle" fontFamily={INTER} fontSize={21} fontWeight={600} fill={C.white}>
                Magnetic fields suspend atoms in quiet empty space far from every wall
              </text>

              <BadgeBox
                x={960}
                y={910}
                text="QUIET CENTER - ZERO WALL CONTACT"
                color={C.green}
                fontSize={25}
                icon="check"
                alpha={noWallBadge}
              />
            </g>
          )}
        </svg>

        {b2Lbl1 > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: b2Lbl1, pointerEvents: "none" }}>
            <MinimalLabel x={960} y={80} text="THE CONTAINER PROBLEM" color={C.gold} size={36} />
          </div>
        )}
        {b2Lbl2a > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: b2Lbl2a, pointerEvents: "none" }}>
            <MinimalLabel x={960} y={80} text="VACUUM SUSPENSION" color={C.cyan} size={36} />
          </div>
        )}
        {b2Lbl2b > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: b2Lbl2b, pointerEvents: "none" }}>
            <MinimalLabel x={960} y={80} text="INVISIBLE MAGNETIC BOWL" color={C.cyan} size={36} />
          </div>
        )}
      </StageBeat>

      {/* ===================== BEAT 3: RF KNIFE EVAPORATION -> NANOKELVINS ===================== */}
      <StageBeat frame={frame} from={fRadioWaves - 8} to={fJune5} fade={8}>
        <KineticIllustration
          src="boseeinstein/media/ch4-magnetic-bowl.jpg"
          alpha={0.26}
          progress={clamp01((frame - fRadioWaves) / Math.max(1, fJune5 - fRadioWaves))}
          zoomFrom={1.06}
          zoomTo={1.0}
          tintOpacity={0.32}
        />

        <svg
          width={1920}
          height={1080}
          viewBox="0 0 1920 1080"
          style={{ position: "absolute", inset: 0 }}
        >
          <defs>
            <clipPath id="ch4_b3_bowl_clip">
              <rect x={bowl3Cx - 515} y={215} width={1030} height={615} rx={28} />
            </clipPath>
            <clipPath id="ch4_b3_telem_clip">
              <rect x={1255} y={215} width={480} height={330 + shareEnergyIn * 285} rx={28} />
            </clipPath>
            <linearGradient
              id="ch4_rf_bowl_fill"
              gradientUnits="userSpaceOnUse"
              x1={bowl3Cx}
              y1={355}
              x2={bowl3Cx}
              y2={770}
            >
              <stop offset="0%" stopColor="#3ee0ff" stopOpacity="0.06" />
              <stop offset="100%" stopColor="#3ee0ff" stopOpacity="0.28" />
            </linearGradient>
            <linearGradient
              id="ch4_surv_bar"
              gradientUnits="userSpaceOnUse"
              x1={1295}
              y1={360}
              x2={1695}
              y2={360}
            >
              <stop offset="0%" stopColor={C.cyan} />
              <stop offset="100%" stopColor={C.gold} />
            </linearGradient>
          </defs>

          <FactModelPill kind="fact" x={960} y={158} alpha={1} />

          {/* Main Left/Center Magnetic Bowl Trap Card (glides smoothly 960 -> 705) */}
          <rect
            x={bowl3Cx - 515}
            y={215}
            width={1030}
            height={615}
            rx={28}
            fill="#061026"
            fillOpacity={0.94}
          />

          <g clipPath="url(#ch4_b3_bowl_clip)">
            <text x={bowl3Cx} y={266} textAnchor="middle" fontFamily={MONO} fontSize={23} fontWeight={900} fill={C.gold}>
              RF KNIFE EVAPORATIVE COOLING
            </text>

            {/* Upper trimmed parabola walls (above RF knife) dimmed dashed */}
            <path
              d={buildParabolaPath(bowl3Cx, 390, 770, 415, -1, 1)}
              fill="none"
              stroke="#324e82"
              strokeWidth={3.5}
              strokeDasharray="10 8"
            />

            {/* Active Lowered Magnetic Bowl below RF Knife */}
            {(() => {
              const activeFrac = clamp01((770 - b3RfRimY) / 415);
              const uRim = Math.sqrt(activeFrac);
              return (
                <g>
                  <path
                    d={buildParabolaFill(bowl3Cx, 390, 770, 415, activeFrac)}
                    fill="url(#ch4_rf_bowl_fill)"
                  />
                  <path
                    d={buildParabolaPath(bowl3Cx, 390, 770, 415, -uRim, uRim)}
                    fill="none"
                    stroke={C.cyan}
                    strokeWidth={5.5}
                    strokeLinecap="round"
                    style={{ filter: svgGlow(C.cyan, 8) }}
                  />
                </g>
              );
            })()}

            {/* Tuned RF Knife horizontal cutoff & oscillating radio waves */}
            {rfWaveIn > 0.01 && (
              <g opacity={rfWaveIn}>
                <line
                  x1={bowl3Cx - 395}
                  y1={b3RfRimY}
                  x2={bowl3Cx + 395}
                  y2={b3RfRimY}
                  stroke={C.gold}
                  strokeWidth={2.5}
                  strokeDasharray="10 8"
                />
                <path
                  d={buildWaveLine(bowl3Cx - 365, bowl3Cx + 395, b3RfRimY, 15, 58, frame * 0.36)}
                  fill="none"
                  stroke={C.gold}
                  strokeWidth={3.5}
                  style={{ filter: svgGlow(C.gold, 5) }}
                />
                {/* RF Antenna emitter right side */}
                <rect x={bowl3Cx + 402} y={b3RfRimY - 22} width={78} height={44} rx={10} fill="#1f180b" stroke={C.gold} strokeWidth={2.5} />
                <text x={bowl3Cx + 441} y={b3RfRimY + 7} textAnchor="middle" fontFamily={MONO} fontSize={18} fontWeight={900} fill={C.gold}>
                  RF
                </text>
                <text
                  x={bowl3Cx - 415}
                  y={b3RfRimY + 6}
                  textAnchor="end"
                  fontFamily={MONO}
                  fontSize={16}
                  fontWeight={800}
                  fill={C.gold}
                >
                  RIM CUT
                </text>
              </g>
            )}

            {/* Hot atoms reaching exact lowered parabolic rim and flipping pole 180 deg */}
            {flipPolesIn > 0.01 &&
              [-1, 1].map((side) => {
                const hx = bowl3Cx + side * b3RimX;
                const hy = b3RfRimY - 12;
                const rot = clamp01((flipPolesIn - 0.15) * 1.4) * 180;
                return (
                  <g key={side} opacity={flipPolesIn}>
                    <circle cx={hx} cy={hy} r={24} fill="none" stroke={C.gold} strokeWidth={2} strokeDasharray="5 4" />
                    <circle cx={hx} cy={hy} r={12} fill={C.red} style={{ filter: svgGlow(C.red, 6) }} />
                    <g transform={`translate(${hx}, ${hy}) rotate(${rot})`}>
                      <line x1={0} y1={8} x2={0} y2={-10} stroke={C.white} strokeWidth={2.5} />
                      <polygon points="0,-14 -4.5,-6 4.5,-6" fill={C.gold} />
                    </g>
                  </g>
                );
              })}

            {flipPolesIn > 0.35 && (
              <g opacity={clamp01((flipPolesIn - 0.35) * 1.8)}>
                <rect x={bowl3Cx - 165} y={300} width={330} height={42} rx={14} fill="#1f160d" stroke={C.gold} strokeWidth={2} />
                <text x={bowl3Cx} y={327} textAnchor="middle" fontFamily={MONO} fontSize={18} fontWeight={900} fill={C.gold}>
                  MAGNETIC POLES FLIPPED
                </text>
              </g>
            )}

            {/* Hottest atoms spilling cleanly over the lowered rim out of the trap */}
            {spillOutIn > 0.01 &&
              EVAP_HOT_SPILL.map((sp, idx) => {
                const cyc = 44;
                const t = ((((frame - fSpillOut + sp.uPhase * cyc) % cyc) + cyc) % cyc) / cyc;
                const sx = bowl3Cx + sp.side * (b3RimX + (1 - Math.pow(1 - t, 1.4)) * 135);
                const sy = b3RfRimY - 14 - Math.sin(t * Math.PI) * 44 + t * t * 170;
                return (
                  <g key={idx} opacity={spillOutIn * clamp01((1 - t) * 1.5)}>
                    <circle cx={sx} cy={sy} r={9} fill={C.red} style={{ filter: svgGlow(C.gold, 5) }} />
                    <g transform={`translate(${sx}, ${sy}) rotate(180)`}>
                      <line x1={0} y1={7} x2={0} y2={-8} stroke={C.gold} strokeWidth={2} />
                    </g>
                  </g>
                );
              })}

            {/* Cold cyan survivor cluster settling deeper in the bowl */}
            {EVAP_COOL_CORE.map((c) => {
              const tight = 1 - nkDrop * 0.45;
              const ax = bowl3Cx + c.dx * tight + Math.sin(frame * 0.14 + c.ph) * (10 - nkDrop * 5);
              const ay = 716 + c.dy * tight + Math.cos(frame * 0.16 + c.ph) * 6;
              const r = 9 + nkDrop * 3;
              return (
                <circle
                  key={c.i}
                  cx={ax}
                  cy={ay}
                  r={r}
                  fill={C.cyan}
                  opacity={0.92}
                  style={{ filter: svgGlow(C.cyan, 6 + nkDrop * 4) }}
                />
              );
            })}

            {b3CapOut > 0.01 && (
              <text
                x={bowl3Cx}
                y={796}
                textAnchor="middle"
                fontFamily={INTER}
                fontSize={20}
                fontWeight={600}
                fill={C.dim}
                opacity={b3CapOut}
              >
                Tuned radio waves trim the top of the magnetic bowl
              </text>
            )}
            {b3CapIn > 0.01 && (
              <text
                x={bowl3Cx}
                y={796}
                textAnchor="middle"
                fontFamily={INTER}
                fontSize={20}
                fontWeight={600}
                fill={C.white}
                opacity={b3CapIn}
              >
                Only the coldest survivors stay trapped at the bottom center
              </text>
            )}
          </g>

          <rect
            x={bowl3Cx - 515}
            y={215}
            width={1030}
            height={615}
            rx={28}
            fill="none"
            stroke={C.cyan}
            strokeWidth={2.5}
          />

          {/* Right-hand Telemetry Card (>99% sacrificed & tens of nK, clipped cleanly while growing) */}
          {sacCardIn > 0.01 && (
            <g opacity={sacCardIn}>
              <rect
                x={1255}
                y={215}
                width={480}
                height={330 + shareEnergyIn * 285}
                rx={28}
                fill="#0a1634"
              />

              <g clipPath="url(#ch4_b3_telem_clip)">
                {/* Top Section: Cloud Sacrifice Meter */}
                <rect x={1285} y={248} width={420} height={265} rx={20} fill="#14172b" stroke={C.gold} strokeWidth={2} />
                <text x={1495} y={295} textAnchor="middle" fontFamily={MONO} fontSize={21} fontWeight={900} fill={C.gold}>
                  CLOUD SACRIFICED
                </text>
                <text x={1495} y={358} textAnchor="middle" fontFamily={MONO} fontSize={44} fontWeight={900} fill={C.white}>
                  {sacPctDrop > 0.4 ? "> 99% LOST" : "TRIMMING..."}
                </text>
                <rect x={1315} y={392} width={360} height={24} rx={12} fill="#1b264a" />
                <rect
                  x={1315}
                  y={392}
                  width={Math.max(20, 360 * (1 - sacPctDrop * 0.96))}
                  height={24}
                  rx={12}
                  fill="url(#ch4_surv_bar)"
                />
                <text x={1495} y={452} textAnchor="middle" fontFamily={INTER} fontSize={19} fill={C.dim}>
                  Left behind: &lt; 1% coldest survivors
                </text>
                <text x={1495} y={482} textAnchor="middle" fontFamily={INTER} fontSize={18} fill={C.gold}>
                  Hot steam leaves; cold core stays
                </text>

                {/* Bottom Section: Temperature Plunge */}
                {shareEnergyIn > 0.01 && (
                  <g opacity={shareEnergyIn}>
                    <rect x={1285} y={538} width={420} height={262} rx={20} fill="#0a2342" stroke={C.cyan} strokeWidth={2.5} />
                    <text x={1495} y={586} textAnchor="middle" fontFamily={MONO} fontSize={21} fontWeight={900} fill={C.cyan}>
                      SURVIVOR TEMPERATURE
                    </text>
                    <text x={1495} y={660} textAnchor="middle" fontFamily={MONO} fontSize={44} fontWeight={900} fill={C.cyan}>
                      {nkDrop > 0.5 ? "TENS OF nK" : "~100 μK"}
                    </text>
                    <text x={1495} y={718} textAnchor="middle" fontFamily={INTER} fontSize={19} fill={C.white}>
                      Survivors share dwindling energy
                    </text>
                    <text
                      x={1495}
                      y={752}
                      textAnchor="middle"
                      fontFamily={MONO}
                      fontSize={18}
                      fontWeight={800}
                      fill={nkDrop > 0.5 ? C.green : C.dim}
                    >
                      {nkDrop > 0.5 ? "BILLIONTHS ABOVE 0 K" : "MICROKELVIN STARTING FLOOR"}
                    </text>
                  </g>
                )}
              </g>

              <rect
                x={1255}
                y={215}
                width={480}
                height={330 + shareEnergyIn * 285}
                rx={28}
                fill="none"
                stroke={C.gold}
                strokeWidth={2.5}
              />
            </g>
          )}

          <BadgeBox
            x={960}
            y={912}
            text="< 1% SURVIVES  -  TENS OF NANOKELVINS"
            color={C.cyan}
            fontSize={25}
            icon="check"
            alpha={nkBadge}
          />
        </svg>

        {b3Lbl1 > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: b3Lbl1, pointerEvents: "none" }}>
            <MinimalLabel x={960} y={80} text="RADIO-WAVE EVAPORATION" color={C.gold} size={36} />
          </div>
        )}
        {b3Lbl2 > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: b3Lbl2, pointerEvents: "none" }}>
            <MinimalLabel x={960} y={80} text="PLUNGING TO NANOKELVINS" color={C.cyan} size={36} />
          </div>
        )}
      </StageBeat>

      {/* ===================== BEAT 4: 1995 JILA & MIT BREAKTHROUGHS + 2001 NOBEL ===================== */}
      <StageBeat frame={frame} from={fJune5 - 8} to={fToProveIt} fade={8}>
        <KineticIllustration
          src="boseeinstein/media/ch4-jila-peak.jpg"
          alpha={0.26}
          progress={clamp01((frame - fJune5) / Math.max(1, fToProveIt - fJune5))}
          zoomFrom={1.0}
          zoomTo={1.06}
          tintOpacity={0.3}
        />

        <svg
          width={1920}
          height={1080}
          viewBox="0 0 1920 1080"
          style={{ position: "absolute", inset: 0 }}
        >
          {(() => {
            const jilaH =
              92 +
              jilaLabIn * 44 +
              cornellIn * 50 +
              rb87In * 68 +
              below170In * 88 +
              twoThousandIn * 130 +
              firstBecIn * 98;
            const mitH = 182 + ketterleIn * 108 + halfMilIn * 280;
            const pulseDot = 4 + 1.4 * Math.sin(frame * 0.14);
            return (
              <>
                <defs>
                  <clipPath id="ch4_jila_card_clip">
                    <rect x={-jilaW / 2} y={215} width={jilaW} height={jilaH} rx={28} />
                  </clipPath>
                  <clipPath id="ch4_mit_card_clip">
                    <rect x={-365} y={215} width={730} height={mitH} rx={28} />
                  </clipPath>
                </defs>

                <FactModelPill kind="experiment" x={960} y={158} alpha={1} />

                {/* Left/Center Hero Card: June 5, 1995 JILA (glides cleanly centered -> left; clipped while growing) */}
                <g transform={`translate(${jilaCx}, 0)`}>
                  <rect
                    x={-jilaW / 2}
                    y={215}
                    width={jilaW}
                    height={jilaH}
                    rx={28}
                    fill="#061026"
                    fillOpacity={0.95}
                  />

                  <g clipPath="url(#ch4_jila_card_clip)">
                    <rect x={-jilaW / 2 + 28} y={238} width={jilaW - 56} height={44} rx={14} fill="#1f180b" stroke={C.gold} strokeWidth={2} />
                    <circle cx={-jilaW / 2 + 54} cy={260} r={pulseDot} fill={C.gold} style={{ filter: svgGlow(C.gold, 5) }} />
                    <text x={8} y={267} textAnchor="middle" fontFamily={MONO} fontSize={22} fontWeight={900} fill={C.gold}>
                      JUNE 5, 1995  -  BREAKTHROUGH MILESTONE
                    </text>

                    {jilaLabIn > 0.01 && (
                      <g opacity={jilaLabIn}>
                        <rect x={-jilaW / 2 + 28} y={292} width={jilaW - 56} height={38} rx={12} fill="#0e1e42" stroke={C.cyan} strokeWidth={1.8} />
                        <text x={0} y={317} textAnchor="middle" fontFamily={MONO} fontSize={19} fontWeight={900} fill={C.cyan}>
                          JILA LAB  |  BOULDER, COLORADO
                        </text>
                      </g>
                    )}

                    {cornellIn > 0.01 && (
                      <text x={0} y={368} textAnchor="middle" fontFamily={INTER} fontSize={31} fontWeight={900} fill={C.white} opacity={cornellIn}>
                        Eric Cornell &amp; Carl Wieman
                      </text>
                    )}

                    {rb87In > 0.01 && (
                      <g opacity={rb87In}>
                        <rect x={-315} y={392} width={145} height={50} rx={12} fill="#142347" stroke={C.cyan} strokeWidth={2.5} />
                        <text x={-242} y={425} textAnchor="middle" fontFamily={MONO} fontSize={25} fontWeight={900} fill={C.cyan}>
                          Rb-87
                        </text>
                        <text x={-145} y={424} fontFamily={INTER} fontSize={23} fontWeight={700} fill={C.white}>
                          Rubidium-87  (Composite Boson)
                        </text>
                      </g>
                    )}

                    {below170In > 0.01 && (
                      <g opacity={below170In}>
                        <rect x={-315} y={460} width={630} height={68} rx={16} fill="#0b2444" stroke={C.cyan} strokeWidth={2.5} />
                        <text x={0} y={504} textAnchor="middle" fontFamily={MONO} fontSize={31} fontWeight={900} fill={C.cyan}>
                          &lt; 170 nK  (NANOKELVINS)
                        </text>
                      </g>
                    )}

                    {twoThousandIn > 0.01 && (
                      <g opacity={twoThousandIn}>
                        <rect x={-315} y={546} width={630} height={112} rx={18} fill="#0b1838" stroke="#476fb8" strokeWidth={2} />
                        <circle
                          cx={-225}
                          cy={602}
                          r={30 + 2.8 * Math.sin(frame * 0.09)}
                          fill="none"
                          stroke={C.cyan}
                          strokeWidth={1.5}
                          opacity={0.38}
                        />
                        {Array.from({ length: 7 }, (_, k) => {
                          const ang = k * 2.39996 + frame * 0.015;
                          const rr = (k === 0 ? 0 : 12 + Math.sqrt(k / 6) * 14) * (1 + 0.08 * Math.sin(frame * 0.11 + k * 0.9));
                          const dotR = 6.2 + 0.9 * Math.sin(frame * 0.14 + k * 1.1);
                          const dotOp = 0.78 + 0.22 * Math.sin(frame * 0.16 + k * 1.3);
                          return (
                            <circle
                              key={k}
                              cx={-225 + Math.cos(ang) * rr}
                              cy={602 + Math.sin(ang) * rr}
                              r={dotR}
                              fill={k % 2 === 0 ? C.white : C.cyan}
                              opacity={dotOp}
                              style={{ filter: svgGlow(C.cyan, 4) }}
                            />
                          );
                        })}
                        <text x={-140} y={596} fontFamily={MONO} fontSize={29} fontWeight={900} fill={C.white}>
                          ~2,000 ATOMS
                        </text>
                        <text x={-140} y={632} fontFamily={INTER} fontSize={19} fill={C.dim}>
                          First tiny locked gaseous cloud
                        </text>
                      </g>
                    )}

                    {firstBecIn > 0.01 && (
                      <g opacity={firstBecIn}>
                        <rect x={-315} y={678} width={630} height={62} rx={31} fill="#092920" stroke={C.green} strokeWidth={2.5} />
                        <SvgCheck x={-245} y={709} size={22} color={C.green} />
                        <text x={16} y={717} textAnchor="middle" fontFamily={MONO} fontSize={24} fontWeight={900} fill={C.green}>
                          FIRST GASEOUS BEC
                        </text>
                      </g>
                    )}
                  </g>

                  <rect
                    x={-jilaW / 2}
                    y={215}
                    width={jilaW}
                    height={jilaH}
                    rx={28}
                    fill="none"
                    stroke={C.gold}
                    strokeWidth={3}
                  />
                </g>

                {/* Right Card: Fall 1995 MIT Ketterle (pre-sized & clipped while expanding briskly) */}
                {mitCardIn > 0.01 && (
                  <g opacity={mitCardIn} transform="translate(1390, 0)">
                    <rect
                      x={-365}
                      y={215}
                      width={730}
                      height={mitH}
                      rx={28}
                      fill="#061026"
                      fillOpacity={0.95}
                    />

                    <g clipPath="url(#ch4_mit_card_clip)">
                      <rect x={-337} y={238} width={674} height={44} rx={14} fill="#0a2444" stroke={C.cyan} strokeWidth={2} />
                      <text x={0} y={267} textAnchor="middle" fontFamily={MONO} fontSize={22} fontWeight={900} fill={C.cyan}>
                        FALL 1995  |  MIT, CAMBRIDGE MA
                      </text>

                      <rect x={-315} y={298} width={630} height={58} rx={29} fill="#0a2444" stroke={C.cyan} strokeWidth={2.5} />
                      <SvgCheck x={-245} y={327} size={22} color={C.cyan} />
                      <text x={16} y={335} textAnchor="middle" fontFamily={MONO} fontSize={23} fontWeight={900} fill={C.cyan}>
                        4 MONTHS LATER AT MIT
                      </text>

                      {ketterleIn > 0.01 && (
                        <g opacity={ketterleIn}>
                          <text x={0} y={406} textAnchor="middle" fontFamily={INTER} fontSize={32} fontWeight={900} fill={C.white}>
                            Wolfgang Ketterle
                          </text>
                          <text x={0} y={444} textAnchor="middle" fontFamily={INTER} fontSize={20} fill={C.dim}>
                            Built a much larger atomic condensate
                          </text>
                        </g>
                      )}

                      {halfMilIn > 0.01 && (
                        <g opacity={halfMilIn}>
                          <rect x={-315} y={474} width={145} height={54} rx={12} fill="#142347" stroke={C.gold} strokeWidth={2.5} />
                          <text x={-242} y={510} textAnchor="middle" fontFamily={MONO} fontSize={25} fontWeight={900} fill={C.gold}>
                            Na-23
                          </text>
                          <text x={-145} y={509} fontFamily={INTER} fontSize={23} fontWeight={700} fill={C.white}>
                            Sodium-23  (Composite Boson)
                          </text>

                          <rect x={-315} y={548} width={630} height={116} rx={18} fill="#0b1838" stroke="#476fb8" strokeWidth={2} />
                          <circle
                            cx={-225}
                            cy={606}
                            r={38 + 2.8 * Math.sin(frame * 0.08)}
                            fill="none"
                            stroke={C.cyan}
                            strokeWidth={1.5}
                            opacity={0.36}
                          />
                          {/* True spherical golden-angle dense atom cluster with breathing/shimmer */}
                          {Array.from({ length: 18 }, (_, k) => {
                            const angle = k * 2.39996 + frame * 0.012;
                            const r = Math.sqrt((k + 0.5) / 18) * 32 * (1 + 0.07 * Math.sin(frame * 0.1 + k * 0.7));
                            const dotR = 5.3 + 0.75 * Math.sin(frame * 0.14 + k * 0.9);
                            const dotOp = 0.78 + 0.22 * Math.sin(frame * 0.15 + k * 1.2);
                            return (
                              <circle
                                key={k}
                                cx={-225 + Math.cos(angle) * r}
                                cy={606 + Math.sin(angle) * r}
                                r={dotR}
                                fill={k % 3 === 0 ? C.white : C.cyan}
                                opacity={dotOp}
                                style={{ filter: svgGlow(C.cyan, 4) }}
                              />
                            );
                          })}
                          <text x={-140} y={601} fontFamily={MONO} fontSize={29} fontWeight={900} fill={C.cyan}>
                            ~500,000 ATOMS
                          </text>
                          <text x={-140} y={637} fontFamily={INTER} fontSize={19} fill={C.dim}>
                            Half a million atoms condensed together
                          </text>

                          <rect x={-315} y={684} width={630} height={68} rx={16} fill="#1f180b" stroke={C.gold} strokeWidth={2.5} />
                          <text x={0} y={728} textAnchor="middle" fontFamily={MONO} fontSize={28} fontWeight={900} fill={C.gold}>
                            250× LARGER CLOUD
                          </text>
                        </g>
                      )}
                    </g>

                    <rect
                      x={-365}
                      y={215}
                      width={730}
                      height={mitH}
                      rx={28}
                      fill="none"
                      stroke={C.cyan}
                      strokeWidth={3}
                    />
                  </g>
                )}
              </>
            );
          })()}

          {/* 2001 Nobel Prize Full-Width Ribbon with pure SVG Medallion */}
          {nobelIn > 0.01 && (
            <g opacity={nobelIn}>
              <rect
                x={210}
                y={818}
                width={1500}
                height={102}
                rx={22}
                fill="#1b1407"
                fillOpacity={0.96}
                stroke={C.gold}
                strokeWidth={3}
                style={{ filter: svgGlow(C.gold, 8) }}
              />
              <circle cx={292} cy={869} r={30} fill="#3a2909" stroke={C.gold} strokeWidth={3} />
              <path d={buildStarPath(292, 869, 18, 8)} fill={C.gold} />
              <text x={985} y={880} textAnchor="middle" fontFamily={MONO} fontSize={28} fontWeight={900} fill={C.gold}>
                2001 NOBEL PRIZE IN PHYSICS  -  CORNELL, WIEMAN &amp; KETTERLE
              </text>
            </g>
          )}
        </svg>

        {b4Lbl > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: b4Lbl, pointerEvents: "none" }}>
            <MinimalLabel x={960} y={80} text="1995 BEC BREAKTHROUGHS" color={C.gold} size={36} />
          </div>
        )}
      </StageBeat>

      {/* ===================== BEAT 5: SHADOW PHOTO -> 2.5D VELOCITY PEAK ===================== */}
      <StageBeat frame={frame} from={fToProveIt - 8} to={cue.len + 26} fade={8}>
        <KineticIllustration
          src="boseeinstein/media/ch4-jila-peak.jpg"
          alpha={0.28}
          progress={clamp01((frame - fToProveIt) / Math.max(1, cue.len - fToProveIt))}
          zoomFrom={1.06}
          zoomTo={1.0}
          tintOpacity={0.3}
        />

        <svg
          width={1920}
          height={1080}
          viewBox="0 0 1920 1080"
          style={{ position: "absolute", inset: 0 }}
        >
          <defs>
            <clipPath id="ch4_b5_telem_clip">
              <rect x={1255} y={242} width={450} height={345 + telemLowerIn * 157} rx={22} />
            </clipPath>
            <linearGradient
              id="ch4_probe_beam"
              gradientUnits="userSpaceOnUse"
              x1={325}
              y1={560}
              x2={1415}
              y2={560}
            >
              <stop offset="0%" stopColor={C.cyan} stopOpacity="0.65" />
              <stop offset="65%" stopColor={C.cyan} stopOpacity="0.28" />
              <stop offset="100%" stopColor={C.white} stopOpacity="0.48" />
            </linearGradient>
          </defs>

          {/* Sub-stage 5A: Trap Off -> Drop & Expand -> Shadow Photo */}
          {s5A > 0.01 && (
            <g opacity={s5A}>
              <FactModelPill kind="experiment" x={960} y={158} alpha={s5A} />
              <rect
                x={200}
                y={215}
                width={1520}
                height={605}
                rx={28}
                fill="#061026"
                fillOpacity={0.94}
                stroke={C.cyan}
                strokeWidth={2.5}
              />

              {/* Top trap coils powering OFF (with visible copper winding bands) */}
              <rect
                x={745}
                y={258}
                width={84}
                height={95}
                rx={12}
                fill={bowlOffP > 0.5 ? "#151e34" : "#1d386b"}
                stroke={bowlOffP > 0.5 ? "#4a5b80" : C.cyan}
                strokeWidth={2.5}
              />
              <rect
                x={1091}
                y={258}
                width={84}
                height={95}
                rx={12}
                fill={bowlOffP > 0.5 ? "#151e34" : "#1d386b"}
                stroke={bowlOffP > 0.5 ? "#4a5b80" : C.cyan}
                strokeWidth={2.5}
              />
              {[0, 1, 2].map((w) => (
                <g key={w}>
                  <rect
                    x={755}
                    y={273 + w * 26}
                    width={64}
                    height={14}
                    rx={4}
                    fill={bowlOffP > 0.5 ? "#2e3c5c" : "#b57135"}
                    stroke={bowlOffP > 0.5 ? "#576891" : C.gold}
                    strokeWidth={1.2}
                  />
                  <rect
                    x={1101}
                    y={273 + w * 26}
                    width={64}
                    height={14}
                    rx={4}
                    fill={bowlOffP > 0.5 ? "#2e3c5c" : "#b57135"}
                    stroke={bowlOffP > 0.5 ? "#576891" : C.gold}
                    strokeWidth={1.2}
                  />
                </g>
              ))}
              <rect x={855} y={248} width={210} height={42} rx={21} fill="#14192e" stroke={bowlOffP > 0.5 ? C.red : C.cyan} strokeWidth={2} />
              <text x={960} y={276} textAnchor="middle" fontFamily={MONO} fontSize={18} fontWeight={900} fill={bowlOffP > 0.5 ? "#ff7d8e" : C.cyan}>
                {bowlOffP > 0.5 ? "BOWL: OFF" : "BOWL: ON"}
              </text>

              {/* Expanding cloud falling downward into probe beam */}
              {(() => {
                const cy = 325 + fallExpandP * 240;
                const spreadR = 26 + fallExpandP * 78;
                return (
                  <g>
                    {fallExpandP > 0.1 && (
                      <g opacity={clamp01(fallExpandP * 1.4)}>
                        <SvgArrow x1={820} y1={385} x2={820} y2={535} color={C.gold} width={4.5} head={12} />
                        <text x={800} y={468} textAnchor="end" fontFamily={MONO} fontSize={18} fontWeight={800} fill={C.gold}>
                          FALL &amp; EXPAND
                        </text>
                      </g>
                    )}

                    {/* Outer thermal halo */}
                    <circle cx={960} cy={cy} r={spreadR} fill={C.gold} fillOpacity={0.14} stroke={C.gold} strokeWidth={1.5} strokeDasharray="6 6" />
                    {FALL_CLOUD_ATOMS.map((a) => {
                      const r = a.isCore ? spreadR * 0.28 * a.rNorm : spreadR * (0.45 + 0.5 * a.rNorm);
                      return (
                        <circle
                          key={a.i}
                          cx={960 + a.cos * r}
                          cy={cy + a.sin * r}
                          r={a.isCore ? 6.5 : 5}
                          fill={a.isCore ? C.cyan : C.gold}
                          style={{ filter: svgGlow(a.isCore ? C.cyan : C.gold, 4) }}
                        />
                      );
                    })}
                  </g>
                );
              })()}

              {/* Probe Imaging Laser -> CCD Camera Shadow Sensor */}
              {shadowBeamIn > 0.01 && (
                <g opacity={shadowBeamIn}>
                  <rect x={245} y={530} width={115} height={70} rx={12} fill="#0c264a" stroke={C.cyan} strokeWidth={2.5} />
                  <text x={302} y={572} textAnchor="middle" fontFamily={MONO} fontSize={18} fontWeight={900} fill={C.cyan}>
                    PROBE
                  </text>
                  <polygon points="365,542 1385,512 1385,618 365,588" fill="url(#ch4_probe_beam)" />

                  {/* CCD Sensor card right */}
                  <rect x={1395} y={445} width={275} height={240} rx={20} fill="#0b1736" stroke={C.white} strokeWidth={2.5} />
                  <text x={1532} y={482} textAnchor="middle" fontFamily={MONO} fontSize={18} fontWeight={900} fill={C.white}>
                    CAMERA SENSOR
                  </text>
                  <rect x={1445} y={502} width={174} height={126} rx={12} fill="#0e3b5c" stroke={C.cyan} strokeWidth={2} />
                  {/* Dark shadow spot + sharp bright core dot */}
                  <circle cx={1532} cy={565} r={42} fill="#08152e" opacity={0.85} />
                  <circle cx={1532} cy={565} r={14} fill="#030714" stroke={C.cyan} strokeWidth={2.5} />
                  <text x={1532} y={662} textAnchor="middle" fontFamily={MONO} fontSize={16} fontWeight={800} fill={C.cyan}>
                    SHADOW CAPTURED
                  </text>

                  {shutterFlash > 0.01 && (
                    <circle
                      cx={1532}
                      cy={565}
                      r={24 + (1 - shutterFlash) * 75}
                      fill="none"
                      stroke={C.white}
                      strokeWidth={4}
                      opacity={shutterFlash}
                    />
                  )}
                </g>
              )}

              {b5aCapOut > 0.01 && (
                <text
                  x={960}
                  y={778}
                  textAnchor="middle"
                  fontFamily={INTER}
                  fontSize={21}
                  fontWeight={600}
                  fill={C.dim}
                  opacity={b5aCapOut}
                >
                  Switch off the magnetic trap so the cloud drops in free fall
                </text>
              )}
              {b5aCapIn > 0.01 && (
                <text
                  x={960}
                  y={778}
                  textAnchor="middle"
                  fontFamily={INTER}
                  fontSize={21}
                  fontWeight={600}
                  fill={C.white}
                  opacity={b5aCapIn}
                >
                  Fast thermal atoms spread wide while zero-speed atoms stay locked
                </text>
              )}

              <BadgeBox
                x={960}
                y={910}
                text="ABSORPTION SHADOW REVEALS ATOM SPEEDS"
                color={C.cyan}
                fontSize={25}
                alpha={shadowBeamIn}
              />
            </g>
          )}

          {/* Sub-stage 5B: Iconic 2.5D Isometric Velocity Peak & 1995 Camera Proof */}
          {s5B > 0.01 && (
            <g opacity={s5B}>
              <FactModelPill kind="experiment" x={960} y={158} alpha={s5B} />
              <rect
                x={175}
                y={210}
                width={1570}
                height={625}
                rx={28}
                fill="#061026"
                fillOpacity={0.95}
                stroke={spikeP > 0.25 ? C.cyan : C.gold}
                strokeWidth={2.5}
              />

              {/* Base Isometric Axes (center plotCx=740, plotCy=608) */}
              <g opacity={0.8}>
                <line x1={525} y1={550} x2={955} y2={666} stroke="#4e72b8" strokeWidth={2} strokeDasharray="6 6" />
                <line x1={955} y1={550} x2={525} y2={666} stroke="#4e72b8" strokeWidth={2} strokeDasharray="6 6" />
                <text x={1155} y={645} textAnchor="end" fontFamily={MONO} fontSize={18} fontWeight={800} fill={C.dim}>
                  Vx
                </text>
                <text x={325} y={645} textAnchor="start" fontFamily={MONO} fontSize={18} fontWeight={800} fill={C.dim}>
                  Vy
                </text>
              </g>

              {/* 23 Back-to-Front Isometric Velocity Ribbons with subtle peak ridge shimmer */}
              {hillDrawIn > 0.01 &&
                Array.from({ length: 23 }, (_, k) => {
                  const j = k - 11;
                  const vVal = j / 11;
                  const { poly, ridge, peakZ } = buildIsoRibbon(
                    740,
                    608,
                    vVal,
                    plotThermalH * hillDrawIn,
                    plotSpikeH,
                  );
                  const isPeak = peakZ > 155;
                  const ridgeShimmer = isPeak ? 0.5 + 0.5 * Math.sin(frame * 0.16 - Math.abs(j) * 0.45) : 0;
                  const fillCol = isPeak
                    ? peakZ > 260
                      ? "#3ee0ff"
                      : "#2674c9"
                    : spikeP > 0.25
                      ? "#15346e"
                      : "#452e1e";
                  const strokeCol = isPeak
                    ? peakZ > 260
                      ? C.white
                      : C.cyan
                    : spikeP > 0.25
                      ? "#4e8be6"
                      : C.gold;
                  return (
                    <g key={j} opacity={hillDrawIn}>
                      <path
                        d={poly}
                        fill={fillCol}
                        fillOpacity={isPeak ? 0.5 + ridgeShimmer * 0.14 : 0.42}
                      />
                      <path
                        d={ridge}
                        fill="none"
                        stroke={strokeCol}
                        strokeWidth={isPeak ? 2.8 + ridgeShimmer * 0.6 : 2}
                        strokeOpacity={isPeak ? 0.84 + ridgeShimmer * 0.16 : 1}
                        style={isPeak ? { filter: svgGlow(C.cyan, 4 + ridgeShimmer * 4) } : undefined}
                      />
                    </g>
                  );
                })}

              {/* Razor-sharp glowing peak highlight (pulsing aura ring + soft halo + bright core pin) */}
              {spikeP > 0.35 && (() => {
                const peakPulse = 0.5 + 0.5 * Math.sin(frame * 0.16);
                const peakY = 608 - (plotThermalH + plotSpikeH);
                return (
                  <g opacity={clamp01((spikeP - 0.35) * 1.5)}>
                    <circle
                      cx={740}
                      cy={peakY}
                      r={20 + peakPulse * 10}
                      fill="none"
                      stroke={C.cyan}
                      strokeWidth={2}
                      opacity={0.48 - peakPulse * 0.22}
                    />
                    <circle
                      cx={740}
                      cy={peakY}
                      r={15 + peakPulse * 3.5}
                      fill={C.cyan}
                      fillOpacity={0.28 + peakPulse * 0.16}
                      style={{ filter: svgGlow(C.cyan, 10 + peakPulse * 4) }}
                    />
                    <circle
                      cx={740}
                      cy={peakY}
                      r={5.5 + peakPulse * 1.1}
                      fill={C.white}
                      style={{ filter: svgGlow(C.white, 5) }}
                    />
                  </g>
                );
              })()}

              {/* Base v=0 label cleanly below wireframe front corner (724..726) and above milestone bar (764) */}
              <rect x={675} y={728} width={130} height={28} rx={10} fill="#0b1736" stroke="#486db5" strokeWidth={1.5} />
              <text x={740} y={747} textAnchor="middle" fontFamily={MONO} fontSize={17} fontWeight={800} fill={C.cyan}>
                v = 0
              </text>

              {/* Right Telemetry Panel (expands cleanly after fRazorSpike + clipped inside ch4_b5_telem_clip) */}
              <rect
                x={1255}
                y={242}
                width={450}
                height={345 + telemLowerIn * 157}
                rx={22}
                fill="#0a1634"
              />

              <g clipPath="url(#ch4_b5_telem_clip)">
                <text x={1480} y={290} textAnchor="middle" fontFamily={MONO} fontSize={21} fontWeight={900} fill={C.dim}>
                  CLOUD TEMPERATURE
                </text>
                <text
                  x={1480}
                  y={356}
                  textAnchor="middle"
                  fontFamily={MONO}
                  fontSize={48}
                  fontWeight={900}
                  fill={spikeP > 0.25 ? C.cyan : C.gold}
                >
                  {spikeP > 0.25 ? `< ${plotTempValue} nK` : `~${plotTempValue} nK`}
                </text>

                {/* Phase Box */}
                <rect
                  x={1285}
                  y={390}
                  width={390}
                  height={155}
                  rx={18}
                  fill={spikeP > 0.25 ? "#0b2847" : "#1c1814"}
                  stroke={spikeP > 0.25 ? C.cyan : C.gold}
                  strokeWidth={2.5}
                />
                <text
                  x={1480}
                  y={438}
                  textAnchor="middle"
                  fontFamily={MONO}
                  fontSize={22}
                  fontWeight={900}
                  fill={spikeP > 0.25 ? C.cyan : C.gold}
                >
                  {spikeP > 0.25 ? "BELOW THRESHOLD" : "ABOVE THRESHOLD"}
                </text>
                <text x={1480} y={482} textAnchor="middle" fontFamily={INTER} fontSize={20} fontWeight={600} fill={C.white}>
                  {spikeP > 0.25 ? "Razor-sharp center spike" : "Wide, blurry thermal hill"}
                </text>
                <text x={1480} y={516} textAnchor="middle" fontFamily={INTER} fontSize={18} fill={C.dim}>
                  {spikeP > 0.25 ? "Macroscopic quantum ground state" : "Random thermal atom speeds"}
                </text>

                {/* Lower Condensate Core / Near-Zero Speed Callout Box */}
                {telemLowerIn > 0.01 && (
                  <g opacity={telemLowerIn}>
                    <rect
                      x={1285}
                      y={572}
                      width={390}
                      height={140}
                      rx={18}
                      fill={nearZeroIn > 0.2 ? "#0a2422" : "#0d1e42"}
                      stroke={nearZeroIn > 0.2 ? C.green : C.cyan}
                      strokeWidth={2.5}
                    />
                    <text
                      x={1480}
                      y={618}
                      textAnchor="middle"
                      fontFamily={MONO}
                      fontSize={21}
                      fontWeight={900}
                      fill={nearZeroIn > 0.2 ? C.green : C.cyan}
                    >
                      {nearZeroIn > 0.2 ? "NEAR-ZERO SPEED" : "CONDENSATE SPIKE"}
                    </text>
                    <text x={1480} y={656} textAnchor="middle" fontFamily={INTER} fontSize={19} fill={C.white}>
                      {nearZeroIn > 0.2 ? "Thousands occupy the exact" : "Atoms pile into the sharp"}
                    </text>
                    <text x={1480} y={688} textAnchor="middle" fontFamily={INTER} fontSize={19} fill={C.white}>
                      {nearZeroIn > 0.2 ? "same lowest energy state" : "central ground-state peak"}
                    </text>
                  </g>
                )}
              </g>

              <rect
                x={1255}
                y={242}
                width={450}
                height={345 + telemLowerIn * 157}
                rx={22}
                fill="none"
                stroke={spikeP > 0.25 ? C.cyan : C.gold}
                strokeWidth={2.5}
              />

              {/* Green leader arrow directly from NEAR-ZERO SPEED box to peak (outside clipPath) */}
              {nearZeroIn > 0.01 && (
                <SvgArrow
                  x1={1245}
                  y1={608}
                  x2={778}
                  y2={258}
                  color={C.green}
                  width={4}
                  head={12}
                  alpha={nearZeroIn}
                />
              )}

              {/* Bottom 70-Year Milestone Bar inside frame */}
              {seventyIn > 0.01 && (
                <g opacity={seventyIn}>
                  <rect x={215} y={764} width={1490} height={50} rx={14} fill="#0e1a3a" stroke={C.gold} strokeWidth={2} />
                  <text x={450} y={796} textAnchor="middle" fontFamily={MONO} fontSize={19} fontWeight={800} fill={C.dim}>
                    1924-25 EINSTEIN&apos;S MATH
                  </text>
                  <SvgArrow x1={650} y1={789} x2={1250} y2={789} color={C.gold} width={3} head={10} />
                  <rect x={855} y={771} width={190} height={36} rx={12} fill="#1f180b" />
                  <text x={950} y={796} textAnchor="middle" fontFamily={MONO} fontSize={18} fontWeight={900} fill={C.gold}>
                    70 YEARS
                  </text>
                  <text x={1470} y={796} textAnchor="middle" fontFamily={MONO} fontSize={19} fontWeight={900} fill={C.cyan}>
                    1995 CAMERA PROOF
                  </text>
                </g>
              )}

              <BadgeBox
                x={960}
                y={910}
                text="FIFTH STATE OF MATTER - PROVED ON CAMERA"
                color={C.gold}
                fontSize={25}
                icon="check"
                alpha={cameraBadge}
              />
            </g>
          )}
        </svg>

        {b5Lbl1 > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: b5Lbl1, pointerEvents: "none" }}>
            <MinimalLabel x={960} y={80} text="TIME-OF-FLIGHT IMAGING" color={C.cyan} size={36} />
          </div>
        )}
        {b5Lbl2 > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: b5Lbl2, pointerEvents: "none" }}>
            <MinimalLabel x={960} y={80} text="VELOCITY DISTRIBUTION" color={C.gold} size={36} />
          </div>
        )}
        {b5Lbl3 > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: b5Lbl3, pointerEvents: "none" }}>
            <MinimalLabel x={960} y={80} text="THE CONDENSATE PEAK" color={C.cyan} size={36} />
          </div>
        )}
      </StageBeat>
    </div>
  );
};
