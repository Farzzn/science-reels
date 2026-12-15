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
  easeOutCubic,
  ramp,
} from "../SolarDarkMatter/visuals";

const cue = makeBecCue("ch5");

// Build horizontal sine wave path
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

// Build smooth Gaussian envelope curve (open bell curve)
function buildBellPath(
  cx: number,
  baseY: number,
  peakH: number,
  sigma: number,
  halfSpan: number,
): string {
  const steps = 64;
  let d = "";
  for (let i = 0; i <= steps; i++) {
    const dx = -halfSpan + (i / steps) * (halfSpan * 2);
    const y = baseY - peakH * Math.exp(-(dx * dx) / (2 * sigma * sigma));
    const x = cx + dx;
    d +=
      i === 0
        ? `M ${x.toFixed(1)},${y.toFixed(1)}`
        : ` L ${x.toFixed(1)},${y.toFixed(1)}`;
  }
  return d;
}

// Build closed parabolic magnetic bowl rim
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

// Generate 19 Abrikosov triangular vortex lattice points around (0, 0)
const VORTEX_STEP = 50;
const VORTEX_PTS: { x: number; y: number }[] = [];
for (let q = -2; q <= 2; q++) {
  for (let r = -2; r <= 2; r++) {
    const s = -q - r;
    if (Math.abs(s) <= 2) {
      const px = VORTEX_STEP * (q + r * 0.5);
      const py = VORTEX_STEP * ((Math.sqrt(3) / 2) * r);
      VORTEX_PTS.push({ x: px, y: py });
    }
  }
}

// Precompute nearest-neighbor edges for triangular vortex lattice
const VORTEX_EDGES: { a: number; b: number }[] = [];
for (let i = 0; i < VORTEX_PTS.length; i++) {
  for (let j = i + 1; j < VORTEX_PTS.length; j++) {
    const d = Math.hypot(
      VORTEX_PTS[i].x - VORTEX_PTS[j].x,
      VORTEX_PTS[i].y - VORTEX_PTS[j].y,
    );
    if (d < VORTEX_STEP * 1.15) {
      VORTEX_EDGES.push({ a: i, b: j });
    }
  }
}

// Classical billiard balls positions inside Gaussian heap
const HEAP_BALLS = Array.from({ length: 24 }, (_, i) => {
  const col = (i % 7) - 3;
  const xOff = col * 32 + ((i * 17) % 14) - 7;
  const stackIdx = Math.floor(i / 7);
  const maxH = 128 * Math.exp(-(xOff * xOff) / (2 * 76 * 76));
  const yOff = 14 + ((stackIdx * 28 + (i % 3) * 8) % Math.max(18, maxH));
  return { xOff, yOff, i };
});

// Showerhead chaotic droplets
const SHOWER_DROPS = Array.from({ length: 18 }, (_, i) => ({
  i,
  ang: -0.34 + ((i * 19) % 13) * 0.056,
  speed: 1.55 + (i % 5) * 0.36,
  phase: (i * 0.19) % 1,
  r: 4.5 + (i % 3) * 1.6,
}));

// Sodium spin chain atoms for 2001 stored light pulse
const SPIN_ATOMS = Array.from({ length: 15 }, (_, i) => ({
  i,
  u: i / 14,
  xOff: -280 + i * 40,
}));

export const Chapter5GiantWave: React.FC = () => {
  const frame = useCurrentFrame();

  // ---- Beat 1A: Intro Bridge ----
  const cRipples = cue("pond ripples lock in step");
  const cChalk = cue("steps off the chalkboard");
  const cCam = cue("onto a camera sensor");
  const cExp = cue("confirmed lab experiment");

  // ---- Beat 1B: Experiment #1 Interference ----
  const cFirst = cue("First:");
  const cCancel = cue("atoms canceling atoms");
  const c1997 = cue("nineteen ninety-seven");
  const cKett = cue("Wolfgang Ketterle's");
  const cSlice = cue("sliced one sodium condensate");
  const cSheet = cue("sheet of laser light");
  const cDrop = cue("dropped both clouds");
  const cOverlap = cue("they overlapped");
  const cBilliard = cue("Hard billiard balls");
  const cHeap = cue("smooth heap");
  const cInstead = cue("Instead, the camera");
  const cStripes = cue("dark and bright stripes");
  const cPond2 = cue("colliding pond ripples");
  const cCrest = cue("wave crests doubled up");
  const cTrough = cue("crests met troughs");
  const cCancelOut = cue("canceled out");
  const cPlusZero = cue("atoms plus atoms literally");
  const cZero = cue("zero atoms");

  // ---- Beat 2: Experiment #2 Quantized Vortices ----
  const cSecond = cue("Second: frictionless");
  const cWhirl = cue("frictionless superfluid whirlpools");
  const cCoffee = cue("Stir hot coffee");
  const cSwirl = cue("swirls smoothly");
  const cAnySpeed = cue("any speed");
  const cDrag = cue("drag stops it");
  const cStirBec = cue("Stir a Bose-Einstein");
  const cLaserBeam = cue("with a laser beam");
  const cImposs = cue("smooth swirling becomes impossible");
  const cUnbroken = cue("one unbroken quantum wave");
  const cPunches = cue("punches tiny, identical whirlpools");
  const cQuant = cue("quantized vortices");
  const cTri = cue("neat triangular grids");
  const cNoFric = cue("spin without ordinary friction");

  // ---- Beat 3: Experiment #3 Atom Laser ----
  const cThird = cue("Third:");
  const cAtomLaser = cue("the atom laser");
  const cTap = cue("Tap a small leak");
  const cBowl = cue("magnetic bowl");
  const cRF = cue("radio waves");
  const cShower = cue("random droplets from a showerhead");
  const cSync = cue("synchronized beam of matter waves");
  const cOptLaser = cue("optical laser aligns light");
  const cAtomAlign = cue("atom laser aligns whole atoms");

  // ---- Beat 4: Experiment #4 Slow & Stopped Light ----
  const cFourth = cue("Fourth:");
  const cBikeTitle = cue("slowing light to bicycle speed");
  const cVac = cue("Light normally races");
  const c300k = cue("three hundred thousand kilometers");
  const c1999 = cue("nineteen ninety-nine");
  const cHau = cue("Harvard physicist Lene Hau");
  const cCouple = cue("coupling laser");
  const cSteer = cue("steer a light pulse");
  const c18m = cue("slowed nearly eighteen million times");
  const c17ms = cue("seventeen meters per second");
  const c38mph = cue("thirty-eight miles per hour");
  const c2001 = cue("Two years later");
  const cPause = cue("paused a light pulse completely");
  const cStore = cue("stored it in atomic spins");
  const cRelease = cue("released it intact");

  // =========================================================================
  // BEAT 1A VALUES -- Intro Bridge
  // =========================================================================
  const b1aTo = cFirst - 2;
  const b1aBgProg = clamp01(frame / Math.max(1, b1aTo));
  const sub1aA = clamp01(1 - ramp(frame, cChalk - 12, cChalk, 0, 1));
  const sub1bA = ramp(frame, cChalk, cChalk + 12, 0, 1);
  const ripplesLock = easeInOutCubic(
    clamp01((frame - cRipples) / 42),
  );
  const srcSep = 115 * (1 - ripplesLock);
  const camA = ramp(frame, cCam + 5, cCam + 17, 0, 1);
  const chalkSlide = easeInOutCubic(
    clamp01((frame - (cCam - 12)) / 18),
  );
  const chalkCx = 960 - 390 * chalkSlide;
  const expA = ramp(frame, cExp, cExp + 14, 0, 1);

  // =========================================================================
  // BEAT 1B VALUES -- 1997 MIT Matter-Wave Interference
  // =========================================================================
  const b1bFrom = cFirst - 2;
  const b1bTo = cSecond - 2;
  const b1bBgProg = clamp01((frame - b1bFrom) / Math.max(1, b1bTo - b1bFrom));

  const hdr1bPreA =
    clamp01(ramp(frame, cFirst, cFirst + 10, 0, 1)) *
    (1 - ramp(frame, cCancel - 10, cCancel, 0, 1));
  const hdr1bMainA = ramp(frame, cCancel, cCancel + 12, 0, 1);

  // Sub-stage 1B-i (cloud slicing & drop) -- retires cleanly before cBilliard
  const s1biAlpha =
    ramp(frame, cFirst, cFirst + 12, 0, 1) *
    (1 - ramp(frame, cBilliard - 12, cBilliard, 0, 1));
  const meta97A = ramp(frame, c1997, c1997 + 10, 0, 1);
  const metaKettA = ramp(frame, cKett, cKett + 10, 0, 1);
  const metaSliceA = ramp(frame, cSlice, cSlice + 10, 0, 1);
  const metaDropA = ramp(frame, cDrop, cDrop + 10, 0, 1);
  const metaH =
    190 +
    easeOutCubic(metaKettA) * 120 +
    easeOutCubic(metaSliceA) * 85 +
    easeOutCubic(metaDropA) * 85;

  const emitterA = ramp(frame, cSlice - 8, cSlice, 0, 1);
  const sliceP = easeInOutCubic(clamp01((frame - cSlice) / 28));
  const sheetA =
    ramp(frame, cSlice - 4, cSlice + 8, 0, 1) *
    (1 - ramp(frame, cDrop, cDrop + 12, 0, 1));
  const sheetFocus = ramp(frame, cSheet - 4, cSheet + 8, 0.72, 1);
  const dropP = easeInOutCubic(clamp01((frame - cDrop) / 48));
  const overlapP = ramp(frame, cOverlap, cOverlap + 16, 0, 1);

  const cloudCy = 380 + dropP * 260;
  const cloudSep = sliceP * 165 - dropP * 78;
  const cloudRx = 180 * (1 - sliceP * 0.42) + dropP * 92;
  const cloudRy = 52 + dropP * 52;

  // Sub-stage 1B-ii (classical vs MIT stripes) -- enters strictly at cBilliard
  const s1biiAlpha = ramp(frame, cBilliard, cBilliard + 12, 0, 1);
  const heapA = ramp(frame, cHeap, cHeap + 12, 0, 1);
  const insteadA = ramp(frame, cInstead + 5, cInstead + 18, 0, 1);
  const left1bSlide = easeInOutCubic(clamp01((frame - (cInstead - 12)) / 18));
  const left1bCx = 960 - 425 * left1bSlide;
  const stripesA = ramp(frame, cStripes, cStripes + 14, 0, 1);
  const crestRowA = ramp(frame, cPond2, cPond2 + 12, 0, 1);
  const crestSumA = ramp(frame, cCrest, cCrest + 10, 0, 1);
  const troughRowA = ramp(frame, cTrough, cTrough + 12, 0, 1);
  const cancelOutA = ramp(frame, cCancelOut, cCancelOut + 10, 0, 1);
  const plusZeroA = ramp(frame, cPlusZero, cPlusZero + 12, 0, 1);
  const zeroGlow = ramp(frame, cZero, cZero + 12, 0, 1);
  const mitCardH =
    290 +
    easeOutCubic(crestRowA) * 155 +
    easeOutCubic(troughRowA) * 145;
  const mitProofH =
    crestRowA > 0.01
      ? easeOutCubic(crestRowA) * 140 + easeOutCubic(troughRowA) * 132
      : 0;

  // =========================================================================
  // BEAT 2 VALUES -- Frictionless Superfluid Whirlpools
  // =========================================================================
  const b2From = cSecond - 2;
  const b2To = cThird - 2;
  const b2BgProg = clamp01((frame - b2From) / Math.max(1, b2To - b2From));

  const hdr2PreA =
    clamp01(ramp(frame, cSecond, cSecond + 8, 0, 1)) *
    (1 - ramp(frame, cWhirl - 10, cWhirl, 0, 1));
  const hdr2MainA = ramp(frame, cWhirl, cWhirl + 12, 0, 1);

  const whirlIntroA =
    ramp(frame, cSecond, cSecond + 10, 0, 1) *
    (1 - ramp(frame, cCoffee - 12, cCoffee, 0, 1));
  const coffeeA = ramp(frame, cCoffee, cCoffee + 12, 0, 1);
  const swirlBoost = ramp(frame, cSwirl, cSwirl + 14, 0, 1);
  const anySpeedA = ramp(frame, cAnySpeed, cAnySpeed + 10, 0, 1);
  const dragA = ramp(frame, cDrag, cDrag + 14, 0, 1);
  const coffeeCardH = 425 + easeOutCubic(Math.max(anySpeedA, dragA)) * 165;

  // Smooth coffee rotation speed: accelerates, then brakes cleanly to 0 at cDrag
  const coffeeRotDeg =
    (Math.max(0, Math.min(frame, cDrag) - cCoffee) * 2.2 +
      Math.max(0, Math.min(frame, cDrag) - cSwirl) * 2.8) +
    (1 - easeOutCubic(clamp01((frame - cDrag) / 36))) * 0;
  const activeCoffeeRot =
    frame <= cDrag
      ? coffeeRotDeg
      : coffeeRotDeg +
        easeOutCubic(clamp01((frame - cDrag) / 38)) * 68;
  const coffeeSpeedBar =
    0.28 +
    0.64 * swirlBoost * (1 - dragA) -
    0.28 * dragA;

  const becStirA = ramp(frame, cStirBec + 5, cStirBec + 18, 0, 1);
  const coffeeGlide = easeInOutCubic(clamp01((frame - (cStirBec - 12)) / 18));
  const coffeeCx = 960 - 425 * coffeeGlide;

  const laserStirA = ramp(frame, cLaserBeam, cLaserBeam + 12, 0, 1);
  const impossA =
    ramp(frame, cImposs, cImposs + 10, 0, 1) *
    (1 - ramp(frame, cPunches, cPunches + 8, 0, 1));
  const unbrokenA = ramp(frame, cUnbroken, cUnbroken + 12, 0, 1);
  const punchA = ramp(frame, cPunches, cPunches + 18, 0, 1);
  const quantA = ramp(frame, cQuant, cQuant + 12, 0, 1);
  const triA = ramp(frame, cTri, cTri + 16, 0, 1);
  const noFricA = ramp(frame, cNoFric, cNoFric + 12, 0, 1);
  const vortexRot = (frame - cPunches) * 0.52;

  // Footer note transitions inside Quantum Superfluid card (zero overlap)
  const becNoteImpossA =
    ramp(frame, cImposs, cImposs + 10, 0, 1) *
    (1 - ramp(frame, cUnbroken - 8, cUnbroken, 0, 1));
  const becNoteUnbrokenA =
    ramp(frame, cUnbroken, cUnbroken + 10, 0, 1) *
    (1 - ramp(frame, cQuant - 8, cQuant, 0, 1));
  const becNoteQuantA =
    ramp(frame, cQuant, cQuant + 10, 0, 1) *
    (1 - ramp(frame, cTri - 8, cTri, 0, 1));
  const becNoteTriA = ramp(frame, cTri, cTri + 10, 0, 1);

  // =========================================================================
  // BEAT 3 VALUES -- The Atom Laser
  // =========================================================================
  const b3From = cThird - 2;
  const b3To = cFourth - 2;
  const b3BgProg = clamp01((frame - b3From) / Math.max(1, b3To - b3From));

  const hdr3PreA =
    clamp01(ramp(frame, cThird, cThird + 8, 0, 1)) *
    (1 - ramp(frame, cAtomLaser - 10, cAtomLaser, 0, 1));
  const hdr3MainA = ramp(frame, cAtomLaser, cAtomLaser + 12, 0, 1);

  const tapA = ramp(frame, cAtomLaser, cAtomLaser + 14, 0, 1);
  const rfA = ramp(frame, cRF, cRF + 12, 0, 1);
  const tapLeakA = ramp(frame, cTap, cTap + 12, 0, 1) * (1 - rfA);
  const bowlBright = ramp(frame, cBowl, cBowl + 10, 0, 1);
  const showerA = ramp(frame, cShower + 5, cShower + 18, 0, 1);
  const atomCardGlide = easeInOutCubic(clamp01((frame - (cShower - 12)) / 18));
  const atomCardCx = 960 + 425 * atomCardGlide;
  const syncA = ramp(frame, cSync, cSync + 12, 0, 1);
  const atomTitlePreA = 1 - ramp(frame, cSync - 8, cSync, 0, 1);
  const atomTitleMainA = ramp(frame, cSync, cSync + 10, 0, 1);
  const atomCardH = 265 + easeOutCubic(rfA) * 251;
  const optLaserA = ramp(frame, cOptLaser, cOptLaser + 12, 0, 1);
  const atomAlignA = ramp(frame, cAtomAlign, cAtomAlign + 12, 0, 1);

  // =========================================================================
  // BEAT 4 VALUES -- Slowing & Stopping Light (1999 & 2001 Lene Hau)
  // =========================================================================
  const b4From = cFourth - 2;
  const b4To = cue.len + 25;
  const b4BgProg = clamp01((frame - b4From) / Math.max(1, b4To - b4From));

  const hdr4PreA =
    clamp01(ramp(frame, cFourth, cFourth + 8, 0, 1)) *
    (1 - ramp(frame, cBikeTitle - 10, cBikeTitle, 0, 1));
  const hdr4SlowA =
    ramp(frame, cBikeTitle, cBikeTitle + 12, 0, 1) *
    (1 - ramp(frame, c2001 - 10, c2001, 0, 1));
  const hdr4PreStopA =
    ramp(frame, c2001, c2001 + 12, 0, 1) *
    (1 - ramp(frame, cPause - 10, cPause, 0, 1));
  const hdr4StopA = ramp(frame, cPause, cPause + 12, 0, 1);

  // Sub-stage 4A (1999 slow light) -- enters cleanly at cBikeTitle, retires before c2001
  const s4aAlpha =
    ramp(frame, cBikeTitle, cBikeTitle + 12, 0, 1) *
    (1 - ramp(frame, c2001 - 12, c2001, 0, 1));
  const vacTrackPreA = 1 - ramp(frame, cVac - 8, cVac, 0, 1);
  const vacTrackMainA = ramp(frame, cVac, cVac + 10, 0, 1);
  const speed300kA = ramp(frame, c300k, c300k + 12, 0, 1);
  const hauRowA = ramp(frame, c1999, c1999 + 14, 0, 1);
  const hauMetaA = ramp(frame, cHau, cHau + 10, 0, 1);
  const benchH = 165 + easeOutCubic(hauRowA) * 185;
  const coupleA = ramp(frame, cCouple, cCouple + 12, 0, 1);
  const steerA = ramp(frame, cSteer, cSteer + 12, 0, 1);

  // Probe pulse position in Track 2: enters fast to cloud x=720, then crawls across 720..1240
  const steerLocal = Math.max(0, frame - cSteer);
  const probeInP = clamp01(steerLocal / 16);
  const probeCrawlP = clamp01((steerLocal - 16) / 360);
  const probeX =
    steerLocal < 16
      ? 430 + easeOutCubic(probeInP) * 290
      : 720 + probeCrawlP * 520;
  const probeWidth = steerLocal < 16 ? 130 - probeInP * 84 : 46;

  // Lower speed cards in 4A
  const card18mA = ramp(frame, c18m, c18m + 12, 0, 1);
  const card17msA = ramp(frame, c17ms + 5, c17ms + 18, 0, 1);
  const card18mSlide = easeInOutCubic(clamp01((frame - (c17ms - 12)) / 18));
  const card18mCx = 960 - 425 * card18mSlide;
  const bikeMphA = ramp(frame, c38mph, c38mph + 10, 0, 1);
  const bikeXOffset = clamp01((frame - c17ms) / Math.max(1, c2001 - c17ms)) * 150;
  const wheelSpinDeg = Math.max(0, frame - c17ms) * 7.5;

  // Sub-stage 4B (2001 stored light pulse) -- enters strictly at c2001
  const s4bAlpha = ramp(frame, c2001, c2001 + 14, 0, 1);
  const pauseA = ramp(frame, cPause, cPause + 14, 0, 1);
  const storeA = ramp(frame, cStore, cStore + 16, 0, 1);
  const relA = ramp(frame, cRelease, cRelease + 14, 0, 1);
  const stopBoxH = 435 + easeOutCubic(pauseA) * 173;

  // Coupling laser beam is ON before cPause, OFF during cPause..cRelease, ON again at cRelease
  const coupleLaserOn = clamp01(1 - pauseA + relA);

  // Probe pulse x and opacity during 2001 store/release
  const enterPulseX =
    frame < cPause
      ? 230 + easeOutCubic(clamp01((frame - c2001) / Math.max(12, cPause - c2001))) * 730
      : 960;
  const enterPulseA =
    clamp01((frame - c2001) / 10) *
    (1 - ramp(frame, cPause, cPause + 18, 0, 1));
  const exitPulseX = 960 + easeInOutCubic(clamp01((frame - cRelease) / 34)) * 730;
  const exitPulseA = ramp(frame, cRelease + 2, cRelease + 12, 0, 1);

  // Spin wave strength builds cleanly during cStore and unwinds on cRelease
  const spinImprint = storeA * (1 - ramp(frame, cRelease, cRelease + 16, 0, 1));
  const relBadgeA = ramp(frame, cRelease + 4, cRelease + 16, 0, 1);

  return (
    <div style={{ position: "absolute", inset: 0 }}>
      {/* =================================================================== */}
      {/* BEAT 1A -- Intro Bridge: Chalkboard -> Camera Sensor                 */}
      {/* =================================================================== */}
      <StageBeat frame={frame} from={0} to={b1aTo}>
        <KineticIllustration
          src="boseeinstein/media/ch5-interference-waves.jpg"
          alpha={0.26}
          zoomFrom={1.0}
          zoomTo={1.07}
          progress={b1aBgProg}
          tintOpacity={0.24}
        />

        <svg
          width={1920}
          height={1080}
          viewBox="0 0 1920 1080"
          style={{ position: "absolute", inset: 0 }}
        >
          <defs>
            <radialGradient
              id="ch5_pond_glow"
              gradientUnits="userSpaceOnUse"
              cx={960}
              cy={515}
              r={260}
            >
              <stop offset="0%" stopColor={C.cyan} stopOpacity={0.34} />
              <stop offset="65%" stopColor={C.cyan} stopOpacity={0.1} />
              <stop offset="100%" stopColor={C.cyan} stopOpacity={0} />
            </radialGradient>
            <linearGradient
              id="ch5_sensor_beam"
              gradientUnits="userSpaceOnUse"
              x1={860}
              y1={445}
              x2={1060}
              y2={445}
            >
              <stop offset="0%" stopColor={C.gold} stopOpacity={0.85} />
              <stop offset="100%" stopColor={C.cyan} stopOpacity={0.95} />
            </linearGradient>
          </defs>

          <FactModelPill kind="experiment" x={960} y={158} alpha={expA} />

          {/* Sub-view 1A-i: Pond ripples locking in step */}
          {sub1aA > 0.01 && (
            <g opacity={sub1aA}>
              <rect
                x={460}
                y={235}
                width={1000}
                height={555}
                rx={24}
                fill="#060f26"
                fillOpacity={0.88}
                stroke={C.cyan}
                strokeOpacity={0.48}
                strokeWidth={2}
              />
              <text
                x={960}
                y={288}
                textAnchor="middle"
                fontFamily={MONO}
                fontSize={21}
                fontWeight={800}
                letterSpacing={2}
                fill={C.cyan}
              >
                MATTER WAVES LOCK IN STEP
              </text>

              <circle cx={960} cy={515} r={240} fill="url(#ch5_pond_glow)" />

              {[0, 1, 2, 3, 4].map((ring) => {
                const rr = 42 + ring * 38 + ((frame * 0.9) % 38);
                const fadeIn = clamp01((rr - 42) / 24);
                const fadeR = clamp01(1 - rr / 232) * fadeIn;
                return (
                  <g key={ring} opacity={fadeR * 0.85}>
                    <circle
                      cx={960 - srcSep}
                      cy={515}
                      r={rr}
                      fill="none"
                      stroke={C.cyan}
                      strokeWidth={2.6}
                    />
                    {srcSep > 3 && (
                      <circle
                        cx={960 + srcSep}
                        cy={515}
                        r={rr}
                        fill="none"
                        stroke={C.gold}
                        strokeWidth={2.4}
                        opacity={clamp01(srcSep / 45)}
                      />
                    )}
                  </g>
                );
              })}

              <circle
                cx={960 - srcSep}
                cy={515}
                r={12}
                fill={C.cyan}
                style={{ filter: svgGlow(C.cyan, 8) }}
              />
              {srcSep > 3 && (
                <circle
                  cx={960 + srcSep}
                  cy={515}
                  r={12}
                  fill={C.gold}
                  opacity={clamp01(srcSep / 45)}
                />
              )}

              <text
                x={960}
                y={750}
                textAnchor="middle"
                fontFamily={MONO}
                fontSize={20}
                fontWeight={700}
                letterSpacing={1.4}
                fill={ripplesLock > 0.6 ? C.green : C.dim}
              >
                {ripplesLock > 0.6
                  ? "ONE SYNCHRONIZED QUANTUM WAVE"
                  : "INDIVIDUAL RIPPLES CONVERGING"}
              </text>
            </g>
          )}

          {/* Sub-view 1A-ii: Chalkboard glides left -> Camera Sensor arrives */}
          {sub1bA > 0.01 && (
            <g opacity={sub1bA}>
              {/* Left / Centered Chalkboard Card */}
              <g transform={`translate(${chalkCx}, 445)`}>
                <rect
                  x={-280}
                  y={-200}
                  width={560}
                  height={400}
                  rx={22}
                  fill="#061026"
                  fillOpacity={0.92}
                  stroke={C.gold}
                  strokeOpacity={0.65}
                  strokeWidth={2.2}
                />
                <text
                  x={0}
                  y={-148}
                  textAnchor="middle"
                  fontFamily={MONO}
                  fontSize={20}
                  fontWeight={800}
                  letterSpacing={1.8}
                  fill={C.gold}
                >
                  THEORY // CHALKBOARD
                </text>
                {/* Chalkboard inner slate */}
                <rect
                  x={-232}
                  y={-118}
                  width={464}
                  height={230}
                  rx={14}
                  fill="#08162c"
                  stroke="#1c3560"
                  strokeWidth={1.6}
                />
                {[-70, -25, 20, 65].map((gy) => (
                  <line
                    key={gy}
                    x1={-212}
                    y1={gy}
                    x2={212}
                    y2={gy}
                    stroke="#12274a"
                    strokeWidth={1}
                  />
                ))}
                <path
                  d={buildSinePath(-196, 196, -8, 46, 3.2, frame * 0.07, 0.7)}
                  fill="none"
                  stroke={C.cyan}
                  strokeWidth={3.4}
                  style={{ filter: svgGlow(C.cyan, 6) }}
                />
                <text
                  x={0}
                  y={84}
                  textAnchor="middle"
                  fontFamily={MONO}
                  fontSize={19}
                  fontWeight={700}
                  fill={C.white}
                >
                  ψ(r, t) = √n · exp(iφ)
                </text>
                <text
                  x={0}
                  y={162}
                  textAnchor="middle"
                  fontFamily={MONO}
                  fontSize={18}
                  fontWeight={700}
                  letterSpacing={1.2}
                  fill={C.dim}
                >
                  COHERENT WAVE EQUATIONS
                </text>
              </g>

              {/* Connecting Optical Arrow */}
              <SvgArrow
                x1={880}
                y1={445}
                x2={1040}
                y2={445}
                color={C.cyan}
                width={3.5}
                alpha={camA}
              />

              {/* Right Camera Sensor Card */}
              {camA > 0.01 && (
                <g transform="translate(1350, 445)" opacity={camA}>
                  <rect
                    x={-280}
                    y={-200}
                    width={560}
                    height={400}
                    rx={22}
                    fill="#061026"
                    fillOpacity={0.92}
                    stroke={C.cyan}
                    strokeOpacity={0.75}
                    strokeWidth={2.4}
                  />
                  <text
                    x={0}
                    y={-148}
                    textAnchor="middle"
                    fontFamily={MONO}
                    fontSize={20}
                    fontWeight={800}
                    letterSpacing={1.8}
                    fill={C.cyan}
                  >
                    LAB // CAMERA SENSOR
                  </text>

                  {/* CCD Chip Viewport */}
                  <rect
                    x={-224}
                    y={-118}
                    width={448}
                    height={230}
                    rx={14}
                    fill="#030712"
                    stroke={C.cyan}
                    strokeOpacity={0.5}
                    strokeWidth={1.8}
                  />
                  {/* Alternating captured laser shadow fringes inside sensor */}
                  {[-120, -72, -24, 24, 72, 120].map((fx, idx) => (
                    <rect
                      key={idx}
                      x={fx - 12}
                      y={-94}
                      width={24}
                      height={182}
                      rx={8}
                      fill={C.cyan}
                      opacity={
                        0.18 +
                        0.55 *
                          Math.exp(-(fx * fx) / (2 * 95 * 95)) *
                          (0.82 + 0.18 * Math.sin(frame * 0.09 + idx))
                      }
                      style={{ filter: svgGlow(C.cyan, 8) }}
                    />
                  ))}
                  {/* Corner reticles */}
                  {[
                    [-202, -96, 1, 1],
                    [202, -96, -1, 1],
                    [-202, 92, 1, -1],
                    [202, 92, -1, -1],
                  ].map(([rx, ry, sx, sy], idx) => (
                    <path
                      key={idx}
                      d={`M ${rx},${ry + sy * 18} L ${rx},${ry} L ${rx + sx * 18},${ry}`}
                      fill="none"
                      stroke={C.gold}
                      strokeWidth={2.2}
                    />
                  ))}
                  <text
                    x={0}
                    y={162}
                    textAnchor="middle"
                    fontFamily={MONO}
                    fontSize={18}
                    fontWeight={700}
                    letterSpacing={1.2}
                    fill={C.green}
                  >
                    DIRECT ABSORPTION IMAGING
                  </text>
                </g>
              )}

              {/* 4 Non-Spoiler Confirmed Lab Dossier Index Chips */}
              {expA > 0.01 && (
                <g opacity={expA}>
                  {[0, 1, 2, 3].map((idx) => {
                    const cx = 360 + idx * 400;
                    return (
                      <g key={idx} transform={`translate(${cx}, 748)`}>
                        <rect
                          x={-165}
                          y={-38}
                          width={330}
                          height={76}
                          rx={14}
                          fill="#07122b"
                          fillOpacity={0.94}
                          stroke={C.green}
                          strokeOpacity={0.62}
                          strokeWidth={2}
                        />
                        <SvgCheck x={-126} y={0} size={18} color={C.green} />
                        <text
                          x={16}
                          y={7}
                          textAnchor="middle"
                          fontFamily={MONO}
                          fontSize={21}
                          fontWeight={800}
                          letterSpacing={1.4}
                          fill={C.white}
                        >
                          {`EXPERIMENT 0${idx + 1}`}
                        </text>
                      </g>
                    );
                  })}
                </g>
              )}

              <BadgeBox
                x={960}
                y={915}
                text="FOUR CONFIRMED LAB EXPERIMENTS"
                icon="check"
                color={C.green}
                alpha={expA}
              />
            </g>
          )}
        </svg>

        <div
          style={{
            position: "absolute",
            inset: 0,
            opacity: clamp01(frame / 12),
            pointerEvents: "none",
          }}
        >
          <MinimalLabel
            x={960}
            y={80}
            size={36}
            text="MACROSCOPIC QUANTUM MATTER"
            color={C.cyan}
          />
        </div>
      </StageBeat>

      {/* =================================================================== */}
      {/* BEAT 1B -- Experiment #1: 1997 MIT Matter-Wave Interference          */}
      {/* =================================================================== */}
      <StageBeat frame={frame} from={b1bFrom} to={b1bTo}>
        <KineticIllustration
          src="boseeinstein/media/ch5-interference-waves.jpg"
          alpha={0.28}
          zoomFrom={1.0}
          zoomTo={1.08}
          panXFrom={-18}
          panXTo={18}
          progress={b1bBgProg}
          tintOpacity={0.24}
        />

        <svg
          width={1920}
          height={1080}
          viewBox="0 0 1920 1080"
          style={{ position: "absolute", inset: 0 }}
        >
          <defs>
            <radialGradient
              id="ch5_bec_cloud_a"
              gradientUnits="userSpaceOnUse"
              cx={1208 - cloudSep}
              cy={cloudCy}
              r={Math.max(60, cloudRx)}
            >
              <stop offset="0%" stopColor="#9af4ff" stopOpacity={0.92} />
              <stop offset="48%" stopColor={C.cyan} stopOpacity={0.48} />
              <stop offset="100%" stopColor={C.cyan} stopOpacity={0} />
            </radialGradient>
            <radialGradient
              id="ch5_bec_cloud_b"
              gradientUnits="userSpaceOnUse"
              cx={1208 + cloudSep}
              cy={cloudCy}
              r={Math.max(60, cloudRx)}
            >
              <stop offset="0%" stopColor="#9af4ff" stopOpacity={0.92} />
              <stop offset="48%" stopColor={C.cyan} stopOpacity={0.48} />
              <stop offset="100%" stopColor={C.cyan} stopOpacity={0} />
            </radialGradient>
            <linearGradient
              id="ch5_laser_sheet"
              gradientUnits="userSpaceOnUse"
              x1={1188}
              y1={270}
              x2={1228}
              y2={270}
            >
              <stop offset="0%" stopColor={C.gold} stopOpacity={0} />
              <stop offset="50%" stopColor="#fff0a6" stopOpacity={0.95} />
              <stop offset="100%" stopColor={C.gold} stopOpacity={0} />
            </linearGradient>
            <linearGradient
              id="ch5_fringe_bright"
              gradientUnits="userSpaceOnUse"
              x1={1075}
              y1={390}
              x2={1695}
              y2={390}
            >
              <stop offset="0%" stopColor={C.cyan} stopOpacity={0.18} />
              <stop offset="50%" stopColor="#aef6ff" stopOpacity={0.98} />
              <stop offset="100%" stopColor={C.cyan} stopOpacity={0.18} />
            </linearGradient>
            <clipPath id="ch5_meta_card_clip">
              <rect x={145} y={235} width={445} height={metaH} rx={20} />
            </clipPath>
            <clipPath id="ch5_mit_card_clip">
              <rect x={-355} y={-295} width={710} height={mitCardH} rx={24} />
            </clipPath>
            <clipPath id="ch5_mit_proof_clip">
              <rect
                x={-305}
                y={-5}
                width={610}
                height={Math.max(1, mitProofH)}
                rx={14}
              />
            </clipPath>
          </defs>

          <FactModelPill kind="experiment" x={960} y={158} alpha={1} />

          {/* ---- Sub-stage 1B-i: MIT Laser Slicing & Cloud Drop ---- */}
          {s1biAlpha > 0.01 && (
            <g opacity={s1biAlpha}>
              {/* Left Progressive Lab Metadata Card (never shows empty void!) */}
              <g>
                <rect
                  x={145}
                  y={235}
                  width={445}
                  height={metaH}
                  rx={20}
                  fill="#061026"
                  fillOpacity={0.92}
                  stroke={C.cyan}
                  strokeOpacity={0.58}
                  strokeWidth={2}
                />
                <g clipPath="url(#ch5_meta_card_clip)">
                  <text
                    x={185}
                    y={285}
                    fontFamily={MONO}
                    fontSize={18}
                    fontWeight={800}
                    letterSpacing={1.6}
                    fill={meta97A > 0.3 ? C.gold : C.cyan}
                  >
                    {meta97A > 0.3 ? "1997 // MIT LAB" : "EXPERIMENT 01"}
                  </text>
                  <text
                    x={185}
                    y={334}
                    fontFamily={INTER}
                    fontSize={30}
                    fontWeight={800}
                    fill={C.white}
                  >
                    Sodium-23 Cloud
                  </text>
                  <text
                    x={185}
                    y={374}
                    fontFamily={INTER}
                    fontSize={21}
                    fontWeight={500}
                    fill={C.dim}
                  >
                    Single macroscopic BEC
                  </text>

                  {metaKettA > 0.01 && (
                    <g opacity={metaKettA}>
                      <line
                        x1={185}
                        y1={408}
                        x2={550}
                        y2={408}
                        stroke="#1b335c"
                        strokeWidth={1.5}
                      />
                      <text
                        x={185}
                        y={446}
                        fontFamily={MONO}
                        fontSize={17}
                        fontWeight={700}
                        letterSpacing={1.2}
                        fill={C.cyan}
                      >
                        LEAD RESEARCHER
                      </text>
                      <text
                        x={185}
                        y={486}
                        fontFamily={INTER}
                        fontSize={26}
                        fontWeight={700}
                        fill={C.white}
                      >
                        Wolfgang Ketterle (MIT)
                      </text>
                    </g>
                  )}

                  {metaSliceA > 0.01 && (
                    <g opacity={metaSliceA}>
                      <line
                        x1={185}
                        y1={518}
                        x2={550}
                        y2={518}
                        stroke="#1b335c"
                        strokeWidth={1.5}
                      />
                      <text
                        x={185}
                        y={554}
                        fontFamily={MONO}
                        fontSize={17}
                        fontWeight={700}
                        letterSpacing={1.2}
                        fill={C.gold}
                      >
                        STEP 01 // SPLIT
                      </text>
                      <text
                        x={185}
                        y={588}
                        fontFamily={INTER}
                        fontSize={22}
                        fontWeight={600}
                        fill={C.white}
                      >
                        Laser light sheet slices in 2
                      </text>
                    </g>
                  )}

                  {metaDropA > 0.01 && (
                    <g opacity={metaDropA}>
                      <line
                        x1={185}
                        y1={614}
                        x2={550}
                        y2={614}
                        stroke="#1b335c"
                        strokeWidth={1.5}
                      />
                      <text
                        x={185}
                        y={650}
                        fontFamily={MONO}
                        fontSize={17}
                        fontWeight={700}
                        letterSpacing={1.2}
                        fill={C.green}
                      >
                        STEP 02 // RELEASE
                      </text>
                      <text
                        x={185}
                        y={684}
                        fontFamily={INTER}
                        fontSize={22}
                        fontWeight={600}
                        fill={C.white}
                      >
                        Both clouds fall and overlap
                      </text>
                    </g>
                  )}
                </g>
              </g>

              {/* Main Vacuum Chamber Viewport */}
              <rect
                x={635}
                y={235}
                width={1145}
                height={610}
                rx={24}
                fill="#050d20"
                fillOpacity={0.9}
                stroke={C.cyan}
                strokeOpacity={0.5}
                strokeWidth={2.2}
              />
              <text
                x={680}
                y={280}
                fontFamily={MONO}
                fontSize={18}
                fontWeight={700}
                letterSpacing={1.6}
                fill={C.dim}
              >
                OPTICAL VACUUM CHAMBER
              </text>
              {/* Subtle vertical height ruler ticks along inner chamber walls */}
              {[360, 440, 520, 600, 680, 760].map((ty) => (
                <g key={ty} opacity={0.35}>
                  <line
                    x1={652}
                    y1={ty}
                    x2={668}
                    y2={ty}
                    stroke="#2f5288"
                    strokeWidth={1.6}
                  />
                  <line
                    x1={1746}
                    y1={ty}
                    x2={1762}
                    y2={ty}
                    stroke="#2f5288"
                    strokeWidth={1.6}
                  />
                </g>
              ))}

              {/* Overhead Laser Slicing Emitter */}
              {emitterA > 0.01 && (
                <g opacity={emitterA}>
                  <rect
                    x={1158}
                    y={246}
                    width={100}
                    height={30}
                    rx={8}
                    fill="#0d1b38"
                    stroke={sheetA > 0.05 ? C.gold : "#2f4a78"}
                    strokeWidth={2}
                  />
                  <text
                    x={1208}
                    y={267}
                    textAnchor="middle"
                    fontFamily={MONO}
                    fontSize={14}
                    fontWeight={800}
                    fill={sheetA > 0.05 ? C.gold : C.dim}
                  >
                    LASER
                  </text>
                </g>
              )}

              {/* Laser Light Sheet */}
              {sheetA > 0.01 && (
                <g opacity={sheetA}>
                  <rect
                    x={1188}
                    y={276}
                    width={40}
                    height={260}
                    fill="url(#ch5_laser_sheet)"
                  />
                  <line
                    x1={1208}
                    y1={276}
                    x2={1208}
                    y2={536}
                    stroke="#fff6c2"
                    strokeWidth={3.2 + (sheetFocus - 0.72) * 3}
                    style={{ filter: svgGlow(C.gold, 10) }}
                  />
                  <text
                    x={1272}
                    y={267}
                    fontFamily={MONO}
                    fontSize={17}
                    fontWeight={800}
                    letterSpacing={1.2}
                    fill={C.gold}
                    opacity={sheetFocus}
                  >
                    LASER LIGHT SHEET
                  </text>
                </g>
              )}

              {/* Two Sodium BEC Clouds (start unified at sep=0, separate, then drop & overlap) */}
              <ellipse
                cx={1208 - cloudSep}
                cy={cloudCy}
                rx={cloudRx}
                ry={cloudRy}
                fill="url(#ch5_bec_cloud_a)"
                stroke={C.cyan}
                strokeOpacity={0.55}
                strokeWidth={2}
              />
              {sliceP > 0.005 && (
                <ellipse
                  cx={1208 + cloudSep}
                  cy={cloudCy}
                  rx={cloudRx}
                  ry={cloudRy}
                  fill="url(#ch5_bec_cloud_b)"
                  stroke={C.cyan}
                  strokeOpacity={0.55}
                  strokeWidth={2}
                  opacity={clamp01(sliceP * 3)}
                />
              )}

              {/* Expanding Concentric Matter Waves during drop & overlap */}
              {dropP > 0.05 && (
                <g opacity={dropP * 0.65}>
                  {[0, 1, 2].map((rIdx) => {
                    const p = (frame * 0.015) % 0.28;
                    const rScale = 0.55 + rIdx * 0.28 + p;
                    const u = clamp01((rScale - 0.55) / 0.84);
                    const ringOp = 0.48 * Math.sin(u * Math.PI);
                    return (
                      <g key={rIdx}>
                        <ellipse
                          cx={1208 - cloudSep}
                          cy={cloudCy}
                          rx={cloudRx * rScale}
                          ry={cloudRy * rScale}
                          fill="none"
                          stroke={C.cyan}
                          strokeWidth={1.6}
                          opacity={ringOp}
                        />
                        <ellipse
                          cx={1208 + cloudSep}
                          cy={cloudCy}
                          rx={cloudRx * rScale}
                          ry={cloudRy * rScale}
                          fill="none"
                          stroke={C.cyan}
                          strokeWidth={1.6}
                          opacity={ringOp}
                        />
                      </g>
                    );
                  })}
                </g>
              )}

              {/* Emerging faint interference ripples inside central overlap zone */}
              {overlapP > 0.01 && (
                <g opacity={overlapP}>
                  {[-66, -44, -22, 0, 22, 44, 66].map((dx, idx) => (
                    <line
                      key={idx}
                      x1={1208 + dx}
                      y1={cloudCy - 72}
                      x2={1208 + dx}
                      y2={cloudCy + 72}
                      stroke={idx % 2 === 0 ? "#b8f8ff" : "#040814"}
                      strokeWidth={idx % 2 === 0 ? 7 : 9}
                      strokeLinecap="round"
                      opacity={idx % 2 === 0 ? 0.8 : 0.7}
                    />
                  ))}
                  <text
                    x={1208}
                    y={802}
                    textAnchor="middle"
                    fontFamily={MONO}
                    fontSize={20}
                    fontWeight={800}
                    letterSpacing={1.6}
                    fill={C.green}
                  >
                    CLOUDS EXPAND AND OVERLAP
                  </text>
                </g>
              )}

              {/* Cloud A & Cloud B labels */}
              {sliceP > 0.35 && dropP < 0.85 && (
                <g opacity={clamp01((sliceP - 0.35) * 2) * (1 - overlapP * 0.7)}>
                  <text
                    x={1208 - cloudSep}
                    y={cloudCy + cloudRy + 28}
                    textAnchor="middle"
                    fontFamily={MONO}
                    fontSize={17}
                    fontWeight={800}
                    fill={C.cyan}
                  >
                    HALF A
                  </text>
                  <text
                    x={1208 + cloudSep}
                    y={cloudCy + cloudRy + 28}
                    textAnchor="middle"
                    fontFamily={MONO}
                    fontSize={17}
                    fontWeight={800}
                    fill={C.cyan}
                  >
                    HALF B
                  </text>
                </g>
              )}

              {/* Gravity drop arrows */}
              {dropP > 0.05 && dropP < 0.85 && (
                <g opacity={Math.sin(dropP * Math.PI) * 0.85}>
                  <SvgArrow
                    x1={880}
                    y1={385}
                    x2={880}
                    y2={520}
                    color={C.dim}
                    width={2.5}
                    dashed="6 6"
                  />
                  <SvgArrow
                    x1={1536}
                    y1={385}
                    x2={1536}
                    y2={520}
                    color={C.dim}
                    width={2.5}
                    dashed="6 6"
                  />
                </g>
              )}
            </g>
          )}

          {/* ---- Sub-stage 1B-ii: Classical Billiard Balls vs MIT Camera Stripes ---- */}
          {s1biiAlpha > 0.01 && (
            <g opacity={s1biiAlpha}>
              {/* Left / Centered Classical Prediction Card */}
              <g transform={`translate(${left1bCx}, 530)`}>
                <rect
                  x={-355}
                  y={-295}
                  width={710}
                  height={590}
                  rx={24}
                  fill="#061026"
                  fillOpacity={0.92}
                  stroke={C.gold}
                  strokeOpacity={0.62}
                  strokeWidth={2.2}
                />
                <text
                  x={0}
                  y={-246}
                  textAnchor="middle"
                  fontFamily={MONO}
                  fontSize={20}
                  fontWeight={800}
                  letterSpacing={1.6}
                  fill={C.gold}
                >
                  CLASSICAL: BILLIARD BALLS
                </text>

                {/* Upper sphere streams mixing */}
                <rect
                  x={-305}
                  y={-220}
                  width={610}
                  height={165}
                  rx={14}
                  fill="#040b1c"
                  stroke="#1c2f55"
                  strokeWidth={1.6}
                />
                {[0, 1, 2, 3, 4, 5].map((i) => {
                  const prog = ((frame * 0.028 + i * 0.18) % 1);
                  const bxL = -135 + prog * 116 + (i % 2) * 14;
                  const bxR = 135 - prog * 116 - (i % 2) * 14;
                  const by = -202 + prog * 92;
                  return (
                    <g
                      key={i}
                      opacity={clamp01(1 - prog * 0.2) * Math.sin(prog * Math.PI)}
                    >
                      <circle cx={bxL} cy={by} r={8.5} fill={C.gold} />
                      <circle cx={bxR} cy={by} r={8.5} fill="#ff8f3a" />
                    </g>
                  );
                })}
                <text
                  x={0}
                  y={-70}
                  textAnchor="middle"
                  fontFamily={MONO}
                  fontSize={16}
                  fontWeight={700}
                  fill={C.dim}
                >
                  SOLID PARTICLES SIMPLY MIX
                </text>

                {/* Lower Density Curve (Gaussian smooth mound) */}
                <rect
                  x={-305}
                  y={-35}
                  width={610}
                  height={300}
                  rx={14}
                  fill="#040b1c"
                  stroke="#1c2f55"
                  strokeWidth={1.6}
                />
                <line
                  x1={-255}
                  y1={185}
                  x2={255}
                  y2={185}
                  stroke="#28426f"
                  strokeWidth={2}
                />
                {HEAP_BALLS.map((b) => (
                  <circle
                    key={b.i}
                    cx={b.xOff}
                    cy={182 - b.yOff}
                    r={6.5}
                    fill={b.i % 2 === 0 ? C.gold : "#ff9b42"}
                    opacity={0.78}
                  />
                ))}
                <path
                  d={buildBellPath(0, 185, 160, 86, 235)}
                  fill="none"
                  stroke={C.gold}
                  strokeWidth={3.5}
                  strokeLinecap="round"
                  style={{ filter: svgGlow(C.gold, 6) }}
                />
                <text
                  x={0}
                  y={238}
                  textAnchor="middle"
                  fontFamily={MONO}
                  fontSize={20}
                  fontWeight={800}
                  letterSpacing={1.4}
                  fill={C.gold}
                  opacity={heapA}
                >
                  SMOOTH BLENDED HEAP
                </text>
              </g>

              {/* Right Card: MIT Camera Matter-Wave Stripes */}
              {insteadA > 0.01 && (
                <g transform="translate(1385, 530)" opacity={insteadA}>
                  <rect
                    x={-355}
                    y={-295}
                    width={710}
                    height={mitCardH}
                    rx={24}
                    fill="#061026"
                    fillOpacity={0.94}
                    stroke={C.cyan}
                    strokeOpacity={0.75}
                    strokeWidth={2.4}
                  />
                  <g clipPath="url(#ch5_mit_card_clip)">
                    <text
                      x={0}
                      y={-246}
                      textAnchor="middle"
                      fontFamily={MONO}
                      fontSize={20}
                      fontWeight={800}
                      letterSpacing={1.6}
                      fill={C.cyan}
                    >
                      MIT CAMERA: MATTER WAVES
                    </text>

                    {/* Camera Capture Viewport with High-Contrast Bright/Dark Interference Stripes */}
                    <rect
                      x={-305}
                      y={-220}
                      width={610}
                      height={195}
                      rx={14}
                      fill="#02050d"
                      stroke={C.cyan}
                      strokeOpacity={0.55}
                      strokeWidth={1.8}
                    />
                    {/* Subtle CCD optical sensor crosshairs visible while capturing */}
                    {stripesA < 0.95 && (
                      <g opacity={(1 - stripesA * 0.7) * 0.45}>
                        <line x1={-280} y1={-136} x2={280} y2={-136} stroke="#1a345c" strokeWidth={1.2} strokeDasharray="6 6" />
                        <line x1={0} y1={-205} x2={0} y2={-65} stroke="#1a345c" strokeWidth={1.2} strokeDasharray="6 6" />
                      </g>
                    )}
                    {[-200, -150, -100, -50, 0, 50, 100, 150, 200].map(
                      (sx, idx) => {
                        const env = Math.exp(-(sx * sx) / (2 * 135 * 135));
                        const isBright = idx % 2 === 0;
                        const stripeAlpha = isBright
                          ? clamp01(stripesA) * (0.28 + 0.72 * env)
                          : clamp01(stripesA) * 0.95;
                        return (
                          <rect
                            key={idx}
                            x={sx - 21}
                            y={-202}
                            width={42}
                            height={128}
                            rx={6}
                            fill={isBright ? "#a8f4ff" : "#02040a"}
                            opacity={stripeAlpha}
                            style={
                              isBright && env > 0.4
                                ? { filter: svgGlow(C.cyan, 8) }
                                : undefined
                            }
                          />
                        );
                      },
                    )}
                    <text
                      x={0}
                      y={-42}
                      textAnchor="middle"
                      fontFamily={MONO}
                      fontSize={18}
                      fontWeight={800}
                      letterSpacing={1.4}
                      fill={stripesA > 0.4 ? C.white : C.dim}
                    >
                      {stripesA > 0.4
                        ? "CRISP BRIGHT AND DARK STRIPES"
                        : "CAPTURING SHADOW ABSORPTION"}
                    </text>

                    {/* Lower Wave Sum Proof Panel (Progressive 2 rows, zero empty void!) */}
                    {mitProofH > 4 && (
                      <rect
                        x={-305}
                        y={-5}
                        width={610}
                        height={mitProofH}
                        rx={14}
                        fill="#040b1c"
                        stroke="#1c3560"
                        strokeWidth={1.6}
                      />
                    )}

                    <g clipPath="url(#ch5_mit_proof_clip)">
                      {/* Row 1: Crest + Crest = Bright Band */}
                      {crestRowA > 0.01 && (
                        <g opacity={crestRowA}>
                          <path
                            d={buildSinePath(-280, -110, 52, 22, 2.2, frame * 0.08)}
                            fill="none"
                            stroke={C.cyan}
                            strokeWidth={2.6}
                          />
                          <path
                            d={buildSinePath(-280, -110, 52, 22, 2.2, frame * 0.08)}
                            fill="none"
                            stroke={C.gold}
                            strokeWidth={2}
                            strokeDasharray="5 5"
                          />
                          <SvgArrow
                            x1={-90}
                            y1={52}
                            x2={-35}
                            y2={52}
                            color={C.cyan}
                            width={2.5}
                            alpha={crestSumA}
                          />
                          <path
                            d={buildSinePath(-18, 96, 52, 38, 2.2, frame * 0.08)}
                            fill="none"
                            stroke="#aef6ff"
                            strokeWidth={3.4}
                            opacity={crestSumA}
                            style={{ filter: svgGlow(C.cyan, 7) }}
                          />
                          <text
                            x={288}
                            y={46}
                            textAnchor="end"
                            fontFamily={MONO}
                            fontSize={16}
                            fontWeight={800}
                            fill={C.cyan}
                            opacity={crestSumA}
                          >
                            CREST + CREST
                          </text>
                          <text
                            x={288}
                            y={70}
                            textAnchor="end"
                            fontFamily={MONO}
                            fontSize={16}
                            fontWeight={800}
                            fill={C.green}
                            opacity={crestSumA}
                          >
                            BRIGHT BAND
                          </text>
                        </g>
                      )}

                      {/* Divider */}
                      {troughRowA > 0.01 && (
                        <line
                          x1={-275}
                          y1={128}
                          x2={275}
                          y2={128}
                          stroke="#142748"
                          strokeWidth={1.4}
                          opacity={troughRowA}
                        />
                      )}

                      {/* Row 2: Crest + Trough = Dark Stripe (Zero Atoms) */}
                      {troughRowA > 0.01 && (
                        <g opacity={troughRowA}>
                          <path
                            d={buildSinePath(-280, -110, 195, 22, 2.2, frame * 0.08)}
                            fill="none"
                            stroke={C.cyan}
                            strokeWidth={2.6}
                          />
                          <path
                            d={buildSinePath(
                              -280,
                              -110,
                              195,
                              22,
                              2.2,
                              frame * 0.08 + Math.PI,
                            )}
                            fill="none"
                            stroke={C.red}
                            strokeWidth={2.4}
                          />
                          <SvgArrow
                            x1={-90}
                            y1={195}
                            x2={-35}
                            y2={195}
                            color={C.red}
                            width={2.5}
                            alpha={cancelOutA}
                          />
                          <line
                            x1={-18}
                            y1={195}
                            x2={96}
                            y2={195}
                            stroke={C.red}
                            strokeWidth={3.6}
                            opacity={cancelOutA}
                            style={{ filter: svgGlow(C.red, 6) }}
                          />
                          <text
                            x={288}
                            y={188}
                            textAnchor="end"
                            fontFamily={MONO}
                            fontSize={16}
                            fontWeight={800}
                            fill={C.gold}
                            opacity={cancelOutA}
                          >
                            CREST + TROUGH
                          </text>
                          <text
                            x={288}
                            y={212}
                            textAnchor="end"
                            fontFamily={MONO}
                            fontSize={16}
                            fontWeight={800}
                            fill={C.red}
                            opacity={cancelOutA}
                          >
                            DARK STRIPE (ZERO)
                          </text>
                        </g>
                      )}
                    </g>
                  </g>
                </g>
              )}

              <BadgeBox
                x={960}
                y={920}
                text="ATOMS + ATOMS = ZERO ATOMS"
                icon={zeroGlow > 0.5 ? "check" : undefined}
                color={zeroGlow > 0.5 ? C.cyan : C.gold}
                alpha={plusZeroA}
              />
            </g>
          )}
        </svg>

        {hdr1bPreA > 0.01 && (
          <div
            style={{
              position: "absolute",
              inset: 0,
              opacity: hdr1bPreA,
              pointerEvents: "none",
            }}
          >
            <MinimalLabel
              x={960}
              y={80}
              size={36}
              text="EXPERIMENT 01"
              color={C.cyan}
            />
          </div>
        )}
        {hdr1bMainA > 0.01 && (
          <div
            style={{
              position: "absolute",
              inset: 0,
              opacity: hdr1bMainA,
              pointerEvents: "none",
            }}
          >
            <MinimalLabel
              x={960}
              y={80}
              size={36}
              text="01 // ATOMS CANCELING ATOMS"
              color={C.cyan}
            />
          </div>
        )}
      </StageBeat>

      {/* =================================================================== */}
      {/* BEAT 2 -- Experiment #2: Frictionless Superfluid Whirlpools          */}
      {/* =================================================================== */}
      <StageBeat frame={frame} from={b2From} to={b2To}>
        <KineticIllustration
          src="boseeinstein/media/ch5-superfluid-vortex.jpg"
          alpha={0.3}
          zoomFrom={1.0}
          zoomTo={1.08}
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
            <radialGradient
              id="ch5_coffee_fill"
              gradientUnits="userSpaceOnUse"
              cx={0}
              cy={-50}
              r={140}
            >
              <stop offset="0%" stopColor="#854414" />
              <stop offset="68%" stopColor="#42200a" />
              <stop offset="100%" stopColor="#1e0d04" />
            </radialGradient>
            <radialGradient
              id="ch5_bec_disk"
              gradientUnits="userSpaceOnUse"
              cx={0}
              cy={-50}
              r={156}
            >
              <stop offset="0%" stopColor="#6beeff" stopOpacity={0.34} />
              <stop offset="65%" stopColor={C.cyan} stopOpacity={0.22} />
              <stop offset="100%" stopColor="#092448" stopOpacity={0.85} />
            </radialGradient>
            <clipPath id="ch5_coffee_card_clip">
              <rect x={-355} y={-295} width={710} height={coffeeCardH} rx={24} />
            </clipPath>
          </defs>

          <FactModelPill kind="experiment" x={960} y={158} alpha={1} />

          {/* Brief opening Beat 2 setup preview card (zero dead screen before coffee!) */}
          {whirlIntroA > 0.01 && (
            <g transform="translate(960, 520)" opacity={whirlIntroA}>
              <rect
                x={-390}
                y={-185}
                width={780}
                height={370}
                rx={24}
                fill="#061026"
                fillOpacity={0.92}
                stroke={C.cyan}
                strokeOpacity={0.65}
                strokeWidth={2.2}
              />
              <text
                x={0}
                y={-130}
                textAnchor="middle"
                fontFamily={MONO}
                fontSize={20}
                fontWeight={800}
                letterSpacing={1.8}
                fill={C.cyan}
              >
                ROTATING A QUANTUM WAVE
              </text>
              {/* Left teaser: smooth classical swirl */}
              <g transform={`translate(-175, 10) rotate(${frame * 1.8})`}>
                <circle
                  cx={0}
                  cy={0}
                  r={72}
                  fill="none"
                  stroke={C.gold}
                  strokeWidth={3}
                  strokeDasharray="65 30"
                />
                <circle
                  cx={0}
                  cy={0}
                  r={42}
                  fill="none"
                  stroke={C.gold}
                  strokeWidth={2.5}
                  strokeDasharray="40 24"
                />
              </g>
              <text
                x={-175}
                y={128}
                textAnchor="middle"
                fontFamily={MONO}
                fontSize={16}
                fontWeight={800}
                fill={C.gold}
              >
                ORDINARY FLUID
              </text>
              {/* Vs divider */}
              <text
                x={0}
                y={18}
                textAnchor="middle"
                fontFamily={MONO}
                fontSize={22}
                fontWeight={900}
                fill={C.dim}
              >
                VS
              </text>
              {/* Right teaser: unbroken superfluid ring */}
              <circle
                cx={175}
                cy={10}
                r={72}
                fill="none"
                stroke={C.cyan}
                strokeWidth={4}
                style={{ filter: svgGlow(C.cyan, 8) }}
              />
              <text
                x={175}
                y={128}
                textAnchor="middle"
                fontFamily={MONO}
                fontSize={16}
                fontWeight={800}
                fill={C.cyan}
              >
                QUANTUM SUPERFLUID
              </text>
            </g>
          )}

          {/* Left / Centered Ordinary Fluid Card: Hot Coffee */}
          {coffeeA > 0.01 && (
            <g transform={`translate(${coffeeCx}, 525)`} opacity={coffeeA}>
              <rect
                x={-355}
                y={-295}
                width={710}
                height={coffeeCardH}
                rx={24}
                fill="#061026"
                fillOpacity={0.92}
                stroke={C.gold}
                strokeOpacity={0.62}
                strokeWidth={2.2}
              />
              <g clipPath="url(#ch5_coffee_card_clip)">
                <text
                  x={0}
                  y={-246}
                  textAnchor="middle"
                  fontFamily={MONO}
                  fontSize={20}
                  fontWeight={800}
                  letterSpacing={1.6}
                  fill={C.gold}
                >
                  ORDINARY FLUID: HOT COFFEE
                </text>

                {/* Top-down Mug */}
                <circle
                  cx={0}
                  cy={-50}
                  r={152}
                  fill="#0f172b"
                  stroke="#6b7f9e"
                  strokeWidth={5}
                />
                {/* Mug handle */}
                <path
                  d="M 150,-82 L 182,-82 C 194,-82 200,-72 200,-50 C 200,-28 194,-18 182,-18 L 150,-18"
                  fill="none"
                  stroke="#6b7f9e"
                  strokeWidth={10}
                  strokeLinecap="round"
                />
                <circle cx={0} cy={-50} r={140} fill="url(#ch5_coffee_fill)" />

                {/* Rotating continuous fluid swirl streamlines + stirrer */}
                <g transform={`translate(0, -50) rotate(${activeCoffeeRot})`}>
                  {[42, 76, 110].map((sr, idx) => (
                    <circle
                      key={idx}
                      cx={0}
                      cy={0}
                      r={sr}
                      fill="none"
                      stroke="#ffb86c"
                      strokeWidth={2.4 - idx * 0.4}
                      strokeDasharray={`${sr * 1.4} ${sr * 0.9}`}
                      strokeLinecap="round"
                      opacity={0.55 * (1 - dragA * 0.5)}
                    />
                  ))}
                  {/* Stirring spoon handle */}
                  <line
                    x1={0}
                    y1={0}
                    x2={108}
                    y2={-38}
                    stroke="#d6e2f5"
                    strokeWidth={6}
                    strokeLinecap="round"
                    opacity={1 - dragA * 0.65}
                  />
                  <circle
                    cx={112}
                    cy={-40}
                    r={9}
                    fill="#9ab0d6"
                    opacity={1 - dragA * 0.65}
                  />
                </g>

                {/* Red friction drag arc when drag stops it */}
                {dragA > 0.01 && (
                  <g opacity={dragA}>
                    <path
                      d="M -115,-145 A 150,150 0 0 0 -130,30"
                      fill="none"
                      stroke={C.red}
                      strokeWidth={4}
                      strokeDasharray="10 7"
                      strokeLinecap="round"
                    />
                    <path
                      d="M 115,45 A 150,150 0 0 0 130,-130"
                      fill="none"
                      stroke={C.red}
                      strokeWidth={4}
                      strokeDasharray="10 7"
                      strokeLinecap="round"
                    />
                  </g>
                )}

                {/* Smooth speed gauge box */}
                {(anySpeedA > 0.01 || dragA > 0.01) && (
                  <g opacity={Math.max(anySpeedA, dragA)}>
                    <rect
                      x={-285}
                      y={140}
                      width={570}
                      height={122}
                      rx={14}
                      fill="#040b1c"
                      stroke={dragA > 0.5 ? C.red : C.gold}
                      strokeOpacity={0.62}
                      strokeWidth={1.8}
                    />
                    <text
                      x={0}
                      y={178}
                      textAnchor="middle"
                      fontFamily={MONO}
                      fontSize={19}
                      fontWeight={800}
                      letterSpacing={1.4}
                      fill={dragA > 0.5 ? C.red : C.gold}
                    >
                      {dragA > 0.5
                        ? "VISCOUS DRAG STOPS SPIN"
                        : "CONTINUOUS: ANY SPEED ALLOWED"}
                    </text>
                    <rect
                      x={-230}
                      y={204}
                      width={460}
                      height={18}
                      rx={9}
                      fill="#0c1936"
                      stroke="#1e3562"
                      strokeWidth={1.4}
                    />
                    <rect
                      x={-230}
                      y={204}
                      width={Math.max(12, 460 * coffeeSpeedBar)}
                      height={18}
                      rx={9}
                      fill={dragA > 0.5 ? C.red : C.gold}
                    />
                  </g>
                )}
              </g>
            </g>
          )}

          {/* Right Quantum Superfluid BEC Card */}
          {becStirA > 0.01 && (
            <g transform="translate(1385, 525)" opacity={becStirA}>
              <rect
                x={-355}
                y={-295}
                width={710}
                height={590}
                rx={24}
                fill="#061026"
                fillOpacity={0.94}
                stroke={C.cyan}
                strokeOpacity={0.78}
                strokeWidth={2.4}
              />
              <text
                x={0}
                y={-246}
                textAnchor="middle"
                fontFamily={MONO}
                fontSize={20}
                fontWeight={800}
                letterSpacing={1.6}
                fill={C.cyan}
              >
                QUANTUM SUPERFLUID: BEC
              </text>

              {/* Glowing Unbroken Wave Condensate Disk */}
              <circle
                cx={0}
                cy={-50}
                r={156}
                fill="url(#ch5_bec_disk)"
                stroke={C.cyan}
                strokeWidth={unbrokenA > 0.2 ? 4.2 : 2.6}
                style={
                  unbrokenA > 0.2 ? { filter: svgGlow(C.cyan, 9) } : undefined
                }
              />

              {/* Rotating Triangular Abrikosov Lattice of Quantized Vortices */}
              <g transform={`translate(0, -50) rotate(${vortexRot})`}>
                {triA > 0.01 && (
                  <g opacity={triA * 0.85}>
                    {VORTEX_EDGES.map((e, idx) => (
                      <line
                        key={idx}
                        x1={VORTEX_PTS[e.a].x}
                        y1={VORTEX_PTS[e.a].y}
                        x2={VORTEX_PTS[e.b].x}
                        y2={VORTEX_PTS[e.b].y}
                        stroke={C.gold}
                        strokeWidth={1.8}
                      />
                    ))}
                  </g>
                )}

                {punchA > 0.01 &&
                  VORTEX_PTS.map((vp, idx) => {
                    const localDelay = clamp01((punchA * 1.35) - (idx % 5) * 0.08);
                    const vr = 10.5 * localDelay;
                    if (vr <= 0.4) return null;
                    return (
                      <g key={idx}>
                        <circle
                          cx={vp.x}
                          cy={vp.y}
                          r={vr + 5.5}
                          fill="none"
                          stroke={quantA > 0.4 ? "#9df4ff" : C.cyan}
                          strokeWidth={1.6}
                          strokeDasharray="16 8"
                          opacity={0.78 * localDelay}
                        />
                        <circle
                          cx={vp.x}
                          cy={vp.y}
                          r={vr}
                          fill="#030714"
                          stroke={C.cyan}
                          strokeWidth={1.8}
                        />
                      </g>
                    );
                  })}
              </g>

              {/* Orbiting Gold Laser Stirrer Dot */}
              {laserStirA > 0.01 && (
                <g opacity={laserStirA}>
                  <g
                    transform={`translate(0, -50) rotate(${frame * 3.1})`}
                  >
                    <circle
                      cx={144}
                      cy={0}
                      r={8.5}
                      fill={C.gold}
                      style={{ filter: svgGlow(C.gold, 10) }}
                    />
                    <circle
                      cx={144}
                      cy={0}
                      r={14.5}
                      fill="none"
                      stroke={C.gold}
                      strokeWidth={2}
                      opacity={0.7}
                    />
                  </g>
                  <line
                    x1={164}
                    y1={-152}
                    x2={132}
                    y2={-114}
                    stroke={C.gold}
                    strokeOpacity={0.55}
                    strokeWidth={1.6}
                  />
                  <text
                    x={226}
                    y={-150}
                    textAnchor="middle"
                    fontFamily={MONO}
                    fontSize={16}
                    fontWeight={800}
                    fill={C.gold}
                  >
                    LASER STIRRER
                  </text>
                </g>
              )}

              {/* Forbidden Cross overlay before vortex lattice punches in */}
              {impossA > 0.01 && (
                <g opacity={impossA}>
                  <circle
                    cx={0}
                    cy={-50}
                    r={62}
                    fill="#040814"
                    fillOpacity={0.76}
                    stroke={C.red}
                    strokeWidth={3}
                  />
                  <SvgCross x={0} y={-50} size={36} color={C.red} />
                </g>
              )}

              {/* Clean single-slot progressive footer status inside BEC card */}
              {(becNoteImpossA > 0.01 ||
                becNoteUnbrokenA > 0.01 ||
                becNoteQuantA > 0.01 ||
                becNoteTriA > 0.01) && (
                <g>
                  <rect
                    x={-285}
                    y={140}
                    width={570}
                    height={122}
                    rx={14}
                    fill="#040b1c"
                    stroke={becNoteImpossA > 0.5 ? C.red : C.cyan}
                    strokeOpacity={0.65}
                    strokeWidth={1.8}
                  />
                  {becNoteImpossA > 0.01 && (
                    <g opacity={becNoteImpossA}>
                      <text
                        x={0}
                        y={192}
                        textAnchor="middle"
                        fontFamily={MONO}
                        fontSize={20}
                        fontWeight={800}
                        letterSpacing={1.4}
                        fill={C.red}
                      >
                        SMOOTH SWIRLING FORBIDDEN
                      </text>
                      <text
                        x={0}
                        y={228}
                        textAnchor="middle"
                        fontFamily={INTER}
                        fontSize={19}
                        fontWeight={500}
                        fill={C.dim}
                      >
                        Phase cannot vary smoothly across a loop
                      </text>
                    </g>
                  )}
                  {becNoteUnbrokenA > 0.01 && (
                    <g opacity={becNoteUnbrokenA}>
                      <text
                        x={0}
                        y={192}
                        textAnchor="middle"
                        fontFamily={MONO}
                        fontSize={20}
                        fontWeight={800}
                        letterSpacing={1.4}
                        fill={C.cyan}
                      >
                        ONE UNBROKEN QUANTUM WAVE
                      </text>
                      <text
                        x={0}
                        y={228}
                        textAnchor="middle"
                        fontFamily={INTER}
                        fontSize={19}
                        fontWeight={500}
                        fill={C.dim}
                      >
                        Rotation must punch identical phase holes
                      </text>
                    </g>
                  )}
                  {becNoteQuantA > 0.01 && (
                    <g opacity={becNoteQuantA}>
                      <text
                        x={0}
                        y={192}
                        textAnchor="middle"
                        fontFamily={MONO}
                        fontSize={20}
                        fontWeight={800}
                        letterSpacing={1.4}
                        fill={C.cyan}
                      >
                        IDENTICAL QUANTIZED VORTICES
                      </text>
                      <text
                        x={0}
                        y={228}
                        textAnchor="middle"
                        fontFamily={INTER}
                        fontSize={19}
                        fontWeight={500}
                        fill={C.dim}
                      >
                        Each miniature whirlpool carries 1 quantum unit
                      </text>
                    </g>
                  )}
                  {becNoteTriA > 0.01 && (
                    <g opacity={becNoteTriA}>
                      <text
                        x={0}
                        y={192}
                        textAnchor="middle"
                        fontFamily={MONO}
                        fontSize={20}
                        fontWeight={800}
                        letterSpacing={1.4}
                        fill={C.gold}
                      >
                        TRIANGULAR VORTEX LATTICE
                      </text>
                      <text
                        x={0}
                        y={228}
                        textAnchor="middle"
                        fontFamily={INTER}
                        fontSize={19}
                        fontWeight={500}
                        fill={C.white}
                      >
                        19 pinned vortices spinning frictionlessly
                      </text>
                    </g>
                  )}
                </g>
              )}
            </g>
          )}

          <BadgeBox
            x={960}
            y={920}
            text="QUANTIZED VORTICES: ZERO ORDINARY FRICTION"
            icon="check"
            color={C.cyan}
            alpha={noFricA}
          />
        </svg>

        {hdr2PreA > 0.01 && (
          <div
            style={{
              position: "absolute",
              inset: 0,
              opacity: hdr2PreA,
              pointerEvents: "none",
            }}
          >
            <MinimalLabel
              x={960}
              y={80}
              size={36}
              text="EXPERIMENT 02"
              color={C.cyan}
            />
          </div>
        )}
        {hdr2MainA > 0.01 && (
          <div
            style={{
              position: "absolute",
              inset: 0,
              opacity: hdr2MainA,
              pointerEvents: "none",
            }}
          >
            <MinimalLabel
              x={960}
              y={80}
              size={36}
              text="02 // SUPERFLUID WHIRLPOOLS"
              color={C.cyan}
            />
          </div>
        )}
      </StageBeat>

      {/* =================================================================== */}
      {/* BEAT 3 -- Experiment #3: The Atom Laser                              */}
      {/* =================================================================== */}
      <StageBeat frame={frame} from={b3From} to={b3To}>
        <KineticIllustration
          src="boseeinstein/media/ch5-interference-waves.jpg"
          alpha={0.24}
          zoomFrom={1.06}
          zoomTo={1.0}
          panXFrom={18}
          panXTo={-18}
          progress={b3BgProg}
          tintOpacity={0.26}
        />

        <svg
          width={1920}
          height={1080}
          viewBox="0 0 1920 1080"
          style={{ position: "absolute", inset: 0 }}
        >
          <defs>
            <linearGradient
              id="ch5_atom_beam_glow"
              gradientUnits="userSpaceOnUse"
              x1={0}
              y1={-64}
              x2={0}
              y2={184}
            >
              <stop offset="0%" stopColor="#aef6ff" stopOpacity={0.62} />
              <stop offset="60%" stopColor={C.cyan} stopOpacity={0.28} />
              <stop offset="100%" stopColor={C.cyan} stopOpacity={0.02} />
            </linearGradient>
            <clipPath id="ch5_atom_card_clip">
              <rect x={-355} y={-258} width={710} height={atomCardH} rx={24} />
            </clipPath>
          </defs>

          <FactModelPill kind="experiment" x={960} y={158} alpha={1} />

          {/* Left Card: Showerhead Random Droplets Contrast */}
          {showerA > 0.01 && (
            <g transform="translate(535, 478)" opacity={showerA}>
              <rect
                x={-355}
                y={-258}
                width={710}
                height={516}
                rx={24}
                fill="#061026"
                fillOpacity={0.92}
                stroke={C.gold}
                strokeOpacity={0.62}
                strokeWidth={2.2}
              />
              <text
                x={0}
                y={-212}
                textAnchor="middle"
                fontFamily={MONO}
                fontSize={20}
                fontWeight={800}
                letterSpacing={1.5}
                fill={C.gold}
              >
                ORDINARY SOURCE: SHOWERHEAD
              </text>

              {/* Showerhead pipe + flared head */}
              <path
                d="M 0,-182 L 0,-148 L -64,-116 L 64,-116 L 0,-148"
                fill="#112244"
                stroke="#85a0c9"
                strokeWidth={3.5}
                strokeLinejoin="round"
              />
              <line
                x1={-66}
                y1={-114}
                x2={66}
                y2={-114}
                stroke={C.gold}
                strokeWidth={4}
                strokeLinecap="round"
              />

              {/* Diverging random droplets */}
              {SHOWER_DROPS.map((d) => {
                const p = (d.phase + frame * 0.016 * d.speed) % 1;
                const dist = p * 275;
                const dx = Math.sin(d.ang) * dist * 1.15;
                const dy = -104 + Math.cos(d.ang) * dist;
                return (
                  <circle
                    key={d.i}
                    cx={dx}
                    cy={dy}
                    r={d.r}
                    fill={d.i % 3 === 0 ? "#ffb347" : C.gold}
                    opacity={clamp01(1 - p * 0.35) * Math.sin(p * Math.PI)}
                  />
                );
              })}

              <text
                x={0}
                y={222}
                textAnchor="middle"
                fontFamily={MONO}
                fontSize={19}
                fontWeight={800}
                letterSpacing={1.4}
                fill={C.gold}
              >
                RANDOM DROPLETS AND PHASES
              </text>
            </g>
          )}

          {/* Right / Centered Card: Atom Laser Coherent Matter Beam */}
          {tapA > 0.01 && (
            <g transform={`translate(${atomCardCx}, 478)`} opacity={tapA}>
              <rect
                x={-355}
                y={-258}
                width={710}
                height={atomCardH}
                rx={24}
                fill="#061026"
                fillOpacity={0.94}
                stroke={C.cyan}
                strokeOpacity={0.78}
                strokeWidth={2.4}
              />
              <g clipPath="url(#ch5_atom_card_clip)">
                {atomTitlePreA > 0.01 && (
                  <text
                    x={0}
                    y={-212}
                    textAnchor="middle"
                    fontFamily={MONO}
                    fontSize={20}
                    fontWeight={800}
                    letterSpacing={1.5}
                    fill={C.cyan}
                    opacity={atomTitlePreA}
                  >
                    ATOM LASER // BEC SOURCE
                  </text>
                )}
                {atomTitleMainA > 0.01 && (
                  <text
                    x={0}
                    y={-212}
                    textAnchor="middle"
                    fontFamily={MONO}
                    fontSize={20}
                    fontWeight={800}
                    letterSpacing={1.5}
                    fill={C.cyan}
                    opacity={atomTitleMainA}
                  >
                    ATOM LASER: COHERENT MATTER BEAM
                  </text>
                )}

                {/* Compact Upright Parabolic Magnetic Bowl */}
                <path
                  d={buildBowlPath(0, 152, -68, 102)}
                  fill="none"
                  stroke={bowlBright > 0.3 ? C.cyan : "#4a76b0"}
                  strokeWidth={3.6}
                  strokeLinecap="round"
                  style={
                    bowlBright > 0.3 ? { filter: svgGlow(C.cyan, 6) } : undefined
                  }
                />
                {/* Trapped cyan condensate nestled inside bowl */}
                <ellipse
                  cx={0}
                  cy={-96}
                  rx={74}
                  ry={22}
                  fill={C.cyan}
                  fillOpacity={0.44}
                  stroke="#a8f6ff"
                  strokeWidth={2}
                  style={{ filter: svgGlow(C.cyan, 8) }}
                />
                {/* Subtle bottom leak tap cue at cTap before RF waves fire */}
                {tapLeakA > 0.01 && (
                  <g opacity={tapLeakA}>
                    <rect x={-12} y={-72} width={24} height={9} fill="#061026" />
                    <circle
                      cx={0}
                      cy={-68}
                      r={10 + 4 * Math.sin(frame * 0.2)}
                      fill="none"
                      stroke={C.gold}
                      strokeWidth={2}
                      opacity={0.85}
                    />
                  </g>
                )}
                {bowlBright > 0.2 && (
                  <g opacity={bowlBright}>
                    <line
                      x1={142}
                      y1={-130}
                      x2={166}
                      y2={-130}
                      stroke={C.cyan}
                      strokeOpacity={0.55}
                      strokeWidth={1.6}
                    />
                    <text
                      x={172}
                      y={-134}
                      textAnchor="start"
                      fontFamily={MONO}
                      fontSize={15}
                      fontWeight={800}
                      fill={C.cyan}
                    >
                      MAGNETIC
                    </text>
                    <text
                      x={172}
                      y={-114}
                      textAnchor="start"
                      fontFamily={MONO}
                      fontSize={15}
                      fontWeight={800}
                      fill={C.cyan}
                    >
                      BOWL
                    </text>
                  </g>
                )}

                {/* RF Tap Waves striking bottom leak */}
                {rfA > 0.01 && (
                  <g opacity={rfA}>
                    {/* Tiny exit aperture break in bowl floor */}
                    <rect x={-14} y={-72} width={28} height={9} fill="#061026" />
                    {[0, 1, 2].map((w) => {
                      const u = ((frame * 2.1 + w * 24) % 72) / 72;
                      const rxOff = 120 - u * 72;
                      const op = Math.sin(u * Math.PI);
                      return (
                        <path
                          key={w}
                          d={`M ${-rxOff},-84 Q ${-rxOff - 10},-68 ${-rxOff},-52`}
                          fill="none"
                          stroke={C.gold}
                          strokeWidth={2.6}
                          opacity={op}
                        />
                      );
                    })}
                    <text
                      x={-152}
                      y={-64}
                      textAnchor="end"
                      fontFamily={MONO}
                      fontSize={16}
                      fontWeight={800}
                      fill={C.gold}
                    >
                      RF TAP
                    </text>

                    {/* Coherent glowing matter-wave beam pouring out */}
                    <polygon
                      points="-13,-64 13,-64 46,184 -46,184"
                      fill="url(#ch5_atom_beam_glow)"
                    />
                    {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => {
                      const p = ((frame * 0.025 + i * 0.125) % 1);
                      const wy = -46 + p * 218;
                      const halfSpan = 16 + p * 26;
                      return (
                        <path
                          key={i}
                          d={`M ${-halfSpan.toFixed(1)},${wy.toFixed(1)} Q 0,${(wy + 9).toFixed(1)} ${halfSpan.toFixed(1)},${wy.toFixed(1)}`}
                          fill="none"
                          stroke="#aef6ff"
                          strokeWidth={2.6}
                          opacity={clamp01(1 - p * 0.42) * Math.sin(p * Math.PI)}
                        />
                      );
                    })}
                  </g>
                )}

                <text
                  x={0}
                  y={222}
                  textAnchor="middle"
                  fontFamily={MONO}
                  fontSize={19}
                  fontWeight={800}
                  letterSpacing={1.4}
                  fill={C.cyan}
                  opacity={syncA}
                >
                  SYNCHRONIZED MATTER WAVES
                </text>
              </g>
            </g>
          )}

          {/* Bottom Analogy Pill 1: Optical Laser */}
          {optLaserA > 0.01 && (
            <g opacity={optLaserA}>
              <rect
                x={180}
                y={772}
                width={710}
                height={122}
                rx={18}
                fill="#061026"
                fillOpacity={0.94}
                stroke={C.gold}
                strokeOpacity={0.72}
                strokeWidth={2.2}
              />
              {/* Mini aligned gold light wave icon */}
              {[0, 1, 2].map((lIdx) => (
                <line
                  key={lIdx}
                  x1={215}
                  y1={817 + lIdx * 16}
                  x2={305}
                  y2={817 + lIdx * 16}
                  stroke={C.gold}
                  strokeWidth={3}
                  strokeLinecap="round"
                  style={{ filter: svgGlow(C.gold, 5) }}
                />
              ))}
              <text
                x={338}
                y={824}
                fontFamily={MONO}
                fontSize={22}
                fontWeight={800}
                letterSpacing={1.2}
                fill={C.gold}
              >
                OPTICAL LASER
              </text>
              <text
                x={338}
                y={858}
                fontFamily={INTER}
                fontSize={24}
                fontWeight={700}
                fill={C.white}
              >
                Aligns photons of light in step
              </text>
            </g>
          )}

          {/* Bottom Analogy Pill 2: Atom Laser */}
          {atomAlignA > 0.01 && (
            <g opacity={atomAlignA}>
              <SvgArrow
                x1={912}
                y1={833}
                x2={1008}
                y2={833}
                color={C.cyan}
                width={3.2}
              />
              <rect
                x={1030}
                y={772}
                width={710}
                height={122}
                rx={18}
                fill="#061026"
                fillOpacity={0.94}
                stroke={C.cyan}
                strokeOpacity={0.82}
                strokeWidth={2.4}
              />
              {/* Mini coherent cyan matter wave icon */}
              {[0, 1, 2].map((wIdx) => (
                <path
                  key={wIdx}
                  d={buildSinePath(
                    1062,
                    1154,
                    815 + wIdx * 18,
                    5,
                    2.5,
                    frame * 0.14,
                  )}
                  fill="none"
                  stroke={C.cyan}
                  strokeWidth={2.8}
                  style={{ filter: svgGlow(C.cyan, 5) }}
                />
              ))}
              <text
                x={1185}
                y={824}
                fontFamily={MONO}
                fontSize={22}
                fontWeight={800}
                letterSpacing={1.2}
                fill={C.cyan}
              >
                ATOM LASER
              </text>
              <text
                x={1185}
                y={858}
                fontFamily={INTER}
                fontSize={24}
                fontWeight={700}
                fill={C.white}
              >
                Aligns whole atoms in one wave
              </text>
            </g>
          )}
        </svg>

        {hdr3PreA > 0.01 && (
          <div
            style={{
              position: "absolute",
              inset: 0,
              opacity: hdr3PreA,
              pointerEvents: "none",
            }}
          >
            <MinimalLabel
              x={960}
              y={80}
              size={36}
              text="EXPERIMENT 03"
              color={C.cyan}
            />
          </div>
        )}
        {hdr3MainA > 0.01 && (
          <div
            style={{
              position: "absolute",
              inset: 0,
              opacity: hdr3MainA,
              pointerEvents: "none",
            }}
          >
            <MinimalLabel
              x={960}
              y={80}
              size={36}
              text="03 // THE ATOM LASER"
              color={C.cyan}
            />
          </div>
        )}
      </StageBeat>

      {/* =================================================================== */}
      {/* BEAT 4 -- Experiment #4: Slowing & Stopping Light (Lene Hau)         */}
      {/* =================================================================== */}
      <StageBeat frame={frame} from={b4From} to={b4To}>
        <KineticIllustration
          src="boseeinstein/media/ch5-slow-light-lab.jpg"
          alpha={0.32}
          zoomFrom={1.0}
          zoomTo={1.08}
          progress={b4BgProg}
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
              id="ch5_vac_streak"
              gradientUnits="userSpaceOnUse"
              x1={420}
              y1={288}
              x2={1320}
              y2={288}
            >
              <stop offset="0%" stopColor={C.gold} stopOpacity={0} />
              <stop offset="45%" stopColor="#fff4b8" stopOpacity={0.95} />
              <stop offset="100%" stopColor={C.gold} stopOpacity={0.25} />
            </linearGradient>
            <radialGradient
              id="ch5_probe_packet"
              gradientUnits="userSpaceOnUse"
              cx={probeX}
              cy={470}
              r={Math.max(46, probeWidth)}
            >
              <stop offset="0%" stopColor="#fff5bd" stopOpacity={0.98} />
              <stop offset="45%" stopColor={C.gold} stopOpacity={0.85} />
              <stop offset="100%" stopColor={C.gold} stopOpacity={0} />
            </radialGradient>
            <radialGradient
              id="ch5_stop_cloud"
              gradientUnits="userSpaceOnUse"
              cx={960}
              cy={485}
              r={330}
            >
              <stop offset="0%" stopColor="#84f3ff" stopOpacity={0.34} />
              <stop offset="58%" stopColor={C.cyan} stopOpacity={0.18} />
              <stop offset="100%" stopColor={C.cyan} stopOpacity={0} />
            </radialGradient>
            <clipPath id="ch5_bench_clip">
              <rect x={150} y={220} width={1620} height={benchH} rx={22} />
            </clipPath>
            <clipPath id="ch5_opt_cell_clip">
              <rect x={465} y={420} width={850} height={102} rx={14} />
            </clipPath>
            <clipPath id="ch5_stop_box_clip">
              <rect x={160} y={220} width={1600} height={stopBoxH} rx={24} />
            </clipPath>
          </defs>

          <FactModelPill kind="experiment" x={960} y={158} alpha={1} />

          {/* ---- Sub-stage 4A: 1999 Lene Hau Slow Light (17 m/s bicycle speed) ---- */}
          {s4aAlpha > 0.01 && (
            <g opacity={s4aAlpha}>
              {/* Progressive Upper Dual-Track Optical Bench */}
              <rect
                x={150}
                y={220}
                width={1620}
                height={benchH}
                rx={22}
                fill="#061026"
                fillOpacity={0.92}
                stroke={C.cyan}
                strokeOpacity={0.56}
                strokeWidth={2.2}
              />

              <g clipPath="url(#ch5_bench_clip)">
                {/* Track 1: Vacuum Light Speed (no VACUUM spoiler before cVac) */}
                {vacTrackPreA > 0.01 && (
                  <g opacity={vacTrackPreA}>
                    <text
                      x={195}
                      y={272}
                      fontFamily={MONO}
                      fontSize={18}
                      fontWeight={800}
                      letterSpacing={1.4}
                      fill={C.gold}
                    >
                      OPTICAL BENCH // TRACK 01
                    </text>
                    <text
                      x={195}
                      y={308}
                      fontFamily={INTER}
                      fontSize={24}
                      fontWeight={700}
                      fill={C.white}
                    >
                      Light beam reference
                    </text>
                  </g>
                )}
                {vacTrackMainA > 0.01 && (
                  <g opacity={vacTrackMainA}>
                    <text
                      x={195}
                      y={272}
                      fontFamily={MONO}
                      fontSize={18}
                      fontWeight={800}
                      letterSpacing={1.4}
                      fill={C.gold}
                    >
                      TRACK 01 // VACUUM
                    </text>
                    <text
                      x={195}
                      y={308}
                      fontFamily={INTER}
                      fontSize={24}
                      fontWeight={700}
                      fill={C.white}
                    >
                      Free space corridor
                    </text>
                  </g>
                )}

                <rect
                  x={465}
                  y={254}
                  width={850}
                  height={68}
                  rx={12}
                  fill="#030816"
                  stroke="#2a3d66"
                  strokeWidth={1.6}
                />
                {/* Fast photon streak across Track 1 */}
                {(() => {
                  const u = ((frame * 26) % 740) / 740;
                  const fastX = 500 + u * 740;
                  const streakOp = Math.min(1, Math.sin(u * Math.PI) * 2.4);
                  return (
                    <g opacity={streakOp}>
                      <line
                        x1={Math.max(478, fastX - 110)}
                        y1={288}
                        x2={Math.min(1300, fastX + 20)}
                        y2={288}
                        stroke="url(#ch5_vac_streak)"
                        strokeWidth={6}
                        strokeLinecap="round"
                      />
                      <circle
                        cx={Math.min(1292, fastX + 18)}
                        cy={288}
                        r={9}
                        fill="#fff6c7"
                        style={{ filter: svgGlow(C.gold, 10) }}
                      />
                    </g>
                  );
                })()}

                {/* Right speed readout for Vacuum */}
                <g opacity={speed300kA}>
                  <text
                    x={1720}
                    y={292}
                    textAnchor="end"
                    fontFamily={MONO}
                    fontSize={34}
                    fontWeight={900}
                    fill={C.gold}
                  >
                    300,000 km/s
                  </text>
                  <text
                    x={1720}
                    y={324}
                    textAnchor="end"
                    fontFamily={MONO}
                    fontSize={16}
                    fontWeight={700}
                    letterSpacing={1.2}
                    fill={C.dim}
                  >
                    SPEED OF LIGHT IN VACUUM
                  </text>
                </g>

                {/* Track 2: 1999 Lene Hau Sodium Condensate */}
                {hauRowA > 0.01 && (
                  <g opacity={hauRowA}>
                    <line
                      x1={195}
                      y1={374}
                      x2={1725}
                      y2={374}
                      stroke="#182f57"
                      strokeWidth={1.5}
                    />
                    <text
                      x={195}
                      y={422}
                      fontFamily={MONO}
                      fontSize={18}
                      fontWeight={800}
                      letterSpacing={1.4}
                      fill={C.cyan}
                    >
                      1999 // HARVARD LAB
                    </text>
                    <text
                      x={195}
                      y={464}
                      fontFamily={INTER}
                      fontSize={28}
                      fontWeight={800}
                      fill={C.white}
                      opacity={hauMetaA}
                    >
                      Lene Hau Team
                    </text>
                    <text
                      x={195}
                      y={498}
                      fontFamily={INTER}
                      fontSize={20}
                      fontWeight={500}
                      fill={C.dim}
                      opacity={hauMetaA}
                    >
                      Ultracold Na-23 BEC
                    </text>

                    {/* Optical BEC Cell */}
                    <rect
                      x={465}
                      y={420}
                      width={850}
                      height={102}
                      rx={14}
                      fill="#030816"
                      stroke={C.cyan}
                      strokeOpacity={0.5}
                      strokeWidth={1.8}
                    />
                    {/* Sodium cloud inside corridor */}
                    <ellipse
                      cx={980}
                      cy={470}
                      rx={265}
                      ry={36}
                      fill={C.cyan}
                      fillOpacity={0.28}
                      stroke={C.cyan}
                      strokeWidth={2}
                      style={{ filter: svgGlow(C.cyan, 8) }}
                    />

                    {/* Coupling laser overhead beam */}
                    {coupleA > 0.01 && (
                      <g opacity={coupleA}>
                        <rect
                          x={908}
                          y={386}
                          width={144}
                          height={24}
                          rx={7}
                          fill="#0a2436"
                          stroke={C.green}
                          strokeWidth={1.8}
                        />
                        <text
                          x={980}
                          y={403}
                          textAnchor="middle"
                          fontFamily={MONO}
                          fontSize={13}
                          fontWeight={800}
                          fill={C.green}
                        >
                          COUPLING LASER
                        </text>
                        <polygon
                          points="930,410 1030,410 1120,516 840,516"
                          fill={C.green}
                          fillOpacity={0.14}
                        />
                      </g>
                    )}

                    {/* Slow creeping light pulse inside BEC (clipped cleanly to optical cell) */}
                    {steerA > 0.01 && (
                      <g opacity={steerA}>
                        <g clipPath="url(#ch5_opt_cell_clip)">
                          <ellipse
                            cx={probeX}
                            cy={470}
                            rx={probeWidth}
                            ry={22}
                            fill="url(#ch5_probe_packet)"
                          />
                          <ellipse
                            cx={probeX}
                            cy={470}
                            rx={Math.max(12, probeWidth * 0.45)}
                            ry={11}
                            fill="#fff7cc"
                            style={{ filter: svgGlow(C.gold, 8) }}
                          />
                        </g>
                        <text
                          x={1720}
                          y={464}
                          textAnchor="end"
                          fontFamily={MONO}
                          fontSize={22}
                          fontWeight={800}
                          fill={C.cyan}
                        >
                          PULSE COMPRESSED
                        </text>
                        <text
                          x={1720}
                          y={496}
                          textAnchor="end"
                          fontFamily={MONO}
                          fontSize={16}
                          fontWeight={700}
                          fill={C.dim}
                        >
                          DRAGGED BY ATOM COHERENCE
                        </text>
                      </g>
                    )}
                  </g>
                )}
              </g>

              {/* Lower Speed Readout Card: 18 Million Times Slower (centered -> glides left) */}
              {card18mA > 0.01 && (
                <g transform={`translate(${card18mCx}, 742)`} opacity={card18mA}>
                  <rect
                    x={-355}
                    y={-136}
                    width={710}
                    height={272}
                    rx={22}
                    fill="#061026"
                    fillOpacity={0.94}
                    stroke={C.cyan}
                    strokeOpacity={0.75}
                    strokeWidth={2.2}
                  />
                  <text
                    x={0}
                    y={-84}
                    textAnchor="middle"
                    fontFamily={MONO}
                    fontSize={19}
                    fontWeight={800}
                    letterSpacing={1.5}
                    fill={C.cyan}
                  >
                    LIGHT SLOWDOWN FACTOR
                  </text>
                  <text
                    x={0}
                    y={16}
                    textAnchor="middle"
                    fontFamily={INTER}
                    fontSize={82}
                    fontWeight={900}
                    fill={C.white}
                    style={{ filter: svgGlow(C.cyan, 10) }}
                  >
                    18,000,000×
                  </text>
                  <text
                    x={0}
                    y={86}
                    textAnchor="middle"
                    fontFamily={MONO}
                    fontSize={20}
                    fontWeight={800}
                    letterSpacing={1.4}
                    fill={C.gold}
                  >
                    SLOWER THAN VACUUM SPEED
                  </text>
                </g>
              )}

              {/* Lower Right Card: Bicycle Speed 17 m/s (~38 mph) */}
              {card17msA > 0.01 && (
                <g transform="translate(1385, 742)" opacity={card17msA}>
                  <rect
                    x={-355}
                    y={-136}
                    width={710}
                    height={272}
                    rx={22}
                    fill="#061026"
                    fillOpacity={0.94}
                    stroke={C.gold}
                    strokeOpacity={0.75}
                    strokeWidth={2.2}
                  />
                  <text
                    x={0}
                    y={-84}
                    textAnchor="middle"
                    fontFamily={MONO}
                    fontSize={19}
                    fontWeight={800}
                    letterSpacing={1.5}
                    fill={C.gold}
                  >
                    INSIDE SODIUM CONDENSATE
                  </text>

                  {/* Left track + Vector Racing Bicycle */}
                  <rect
                    x={-315}
                    y={-52}
                    width={310}
                    height={155}
                    rx={14}
                    fill="#040b1c"
                    stroke="#1c3560"
                    strokeWidth={1.6}
                  />
                  <line
                    x1={-295}
                    y1={66}
                    x2={-25}
                    y2={66}
                    stroke="#2b4b7c"
                    strokeWidth={2.5}
                    strokeLinecap="round"
                  />
                  {/* Moving bicycle silhouette */}
                  <g transform={`translate(${-248 + bikeXOffset * 0.72}, 34)`}>
                    {/* Rear & front wheels */}
                    {[-28, 28].map((wx, wIdx) => (
                      <g
                        key={wIdx}
                        transform={`translate(${wx}, 12) rotate(${wheelSpinDeg})`}
                      >
                        <circle
                          cx={0}
                          cy={0}
                          r={20}
                          fill="none"
                          stroke={C.cyan}
                          strokeWidth={3}
                        />
                        {[0, 60, 120].map((sa) => (
                          <line
                            key={sa}
                            x1={Math.cos((sa * Math.PI) / 180) * -18}
                            y1={Math.sin((sa * Math.PI) / 180) * -18}
                            x2={Math.cos((sa * Math.PI) / 180) * 18}
                            y2={Math.sin((sa * Math.PI) / 180) * 18}
                            stroke={C.cyan}
                            strokeOpacity={0.55}
                            strokeWidth={1.4}
                          />
                        ))}
                      </g>
                    ))}
                    {/* Diamond frame + handlebars + saddle */}
                    <path
                      d="M -28,12 L -4,12 L 16,-14 L -10,-14 Z M -4,12 L -13,-24 M -20,-24 L -6,-24 M 28,12 L 14,-24 L 26,-24"
                      fill="none"
                      stroke={C.gold}
                      strokeWidth={3.2}
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </g>

                  {/* Speed numbers right side */}
                  <text
                    x={168}
                    y={6}
                    textAnchor="middle"
                    fontFamily={INTER}
                    fontSize={62}
                    fontWeight={900}
                    fill={C.cyan}
                  >
                    17 m/s
                  </text>
                  <g opacity={bikeMphA}>
                    <rect
                      x={46}
                      y={34}
                      width={244}
                      height={48}
                      rx={24}
                      fill="#0a1936"
                      stroke={C.gold}
                      strokeWidth={2}
                    />
                    <text
                      x={168}
                      y={66}
                      textAnchor="middle"
                      fontFamily={MONO}
                      fontSize={22}
                      fontWeight={800}
                      fill={C.gold}
                    >
                      ~38 MPH
                    </text>
                  </g>
                </g>
              )}
            </g>
          )}

          {/* ---- Sub-stage 4B: 2001 Pausing, Storing in Spins, and Releasing Light ---- */}
          {s4bAlpha > 0.01 && (
            <g opacity={s4bAlpha}>
              <rect
                x={160}
                y={220}
                width={1600}
                height={stopBoxH}
                rx={24}
                fill="#061026"
                fillOpacity={0.94}
                stroke={C.cyan}
                strokeOpacity={0.68}
                strokeWidth={2.4}
              />

              <g clipPath="url(#ch5_stop_box_clip)">
                <text
                  x={210}
                  y={272}
                  fontFamily={MONO}
                  fontSize={19}
                  fontWeight={800}
                  letterSpacing={1.6}
                  fill={C.gold}
                >
                  2001 // HARVARD // LENE HAU LAB
                </text>

                {/* Dynamic Coupling Laser Status Box */}
                <g transform="translate(1495, 266)">
                  <rect
                    x={-195}
                    y={-22}
                    width={390}
                    height={44}
                    rx={22}
                    fill="#040b1c"
                    stroke={coupleLaserOn > 0.5 ? C.green : C.red}
                    strokeWidth={2.2}
                  />
                  <circle
                    cx={-162}
                    cy={0}
                    r={6}
                    fill={coupleLaserOn > 0.5 ? C.green : C.red}
                  />
                  <text
                    x={12}
                    y={7}
                    textAnchor="middle"
                    fontFamily={MONO}
                    fontSize={18}
                    fontWeight={800}
                    letterSpacing={1.3}
                    fill={coupleLaserOn > 0.5 ? C.green : C.red}
                  >
                    {coupleLaserOn > 0.5
                      ? "COUPLING LASER: ON"
                      : "COUPLING LASER: OFF"}
                  </text>
                </g>

                {/* Coupling Laser Beam Column onto Sodium Cloud */}
                {coupleLaserOn > 0.02 && (
                  <g opacity={coupleLaserOn}>
                    <polygon
                      points="820,305 1100,305 1230,585 690,585"
                      fill={C.green}
                      fillOpacity={0.14}
                    />
                    <line
                      x1={960}
                      y1={305}
                      x2={960}
                      y2={392}
                      stroke={C.green}
                      strokeWidth={3}
                      strokeDasharray="8 6"
                    />
                  </g>
                )}

                {/* Ultracold Sodium Gas Cloud */}
                <ellipse
                  cx={960}
                  cy={485}
                  rx={335}
                  ry={96}
                  fill="url(#ch5_stop_cloud)"
                  stroke={C.cyan}
                  strokeOpacity={0.62}
                  strokeWidth={2.2}
                />

                {/* Incoming probe pulse stopping at center */}
                {enterPulseA > 0.01 && (
                  <g opacity={enterPulseA}>
                    <ellipse
                      cx={enterPulseX}
                      cy={485}
                      rx={48}
                      ry={22}
                      fill="#ffe89e"
                      style={{ filter: svgGlow(C.gold, 12) }}
                    />
                    <ellipse cx={enterPulseX} cy={485} rx={24} ry={12} fill="#ffffff" />
                  </g>
                )}

                {/* 15 Sodium Atomic Spins inside cloud storing the light wave imprint */}
                {SPIN_ATOMS.map((a) => {
                  const waveAng =
                    -90 + Math.sin(a.u * Math.PI * 3) * 58 * spinImprint;
                  const neutralAng = -25 + Math.sin(frame * 0.06 + a.i) * 18;
                  const deg =
                    neutralAng * (1 - spinImprint) + waveAng * spinImprint;
                  const isStored = spinImprint > 0.35;
                  const ax = 960 + a.xOff;
                  const ay = 485;
                  return (
                    <g key={a.i} transform={`translate(${ax}, ${ay})`}>
                      <circle
                        cx={0}
                        cy={0}
                        r={7}
                        fill={isStored ? C.gold : C.cyan}
                        opacity={0.85}
                      />
                      <g transform={`rotate(${deg})`}>
                        <line
                          x1={0}
                          y1={14}
                          x2={0}
                          y2={-22}
                          stroke={isStored ? "#ffe184" : C.cyan}
                          strokeWidth={isStored ? 3 : 2}
                          strokeLinecap="round"
                        />
                        <path
                          d="M 0,-26 L -5,-16 L 5,-16 Z"
                          fill={isStored ? "#ffe184" : C.cyan}
                        />
                      </g>
                    </g>
                  );
                })}

                {/* Released intact probe pulse exiting cleanly right */}
                {exitPulseA > 0.01 && (
                  <g opacity={exitPulseA}>
                    <ellipse
                      cx={exitPulseX}
                      cy={485}
                      rx={48}
                      ry={22}
                      fill="#ffe89e"
                      style={{ filter: svgGlow(C.gold, 12) }}
                    />
                    <ellipse cx={exitPulseX} cy={485} rx={24} ry={12} fill="#ffffff" />
                  </g>
                )}

                {/* Center Cloud Status Tag (switches cleanly between PAUSED -> STORED -> RELEASED) */}
                {pauseA > 0.01 && (
                  <text
                    x={960}
                    y={614}
                    textAnchor="middle"
                    fontFamily={MONO}
                    fontSize={21}
                    fontWeight={800}
                    letterSpacing={1.5}
                    fill={relA > 0.5 ? C.green : storeA > 0.5 ? C.gold : C.cyan}
                  >
                    {relA > 0.5
                      ? "PULSE REFORMED AND RELEASED INTACT"
                      : storeA > 0.5
                        ? "ATOMIC SPIN-WAVE IMPRINT STORED"
                        : "LIGHT PULSE PAUSED INSIDE CLOUD (0 m/s)"}
                  </text>
                )}

                {/* 3-Step Sequential Progress Cards (strictly 0 -> 1 as each step happens!) */}
                {pauseA > 0.01 && (
                  <g opacity={pauseA}>
                    <rect
                      x={250}
                      y={678}
                      width={410}
                      height={102}
                      rx={16}
                      fill="#040b1c"
                      stroke={C.cyan}
                      strokeWidth={2}
                    />
                    <text
                      x={455}
                      y={720}
                      textAnchor="middle"
                      fontFamily={MONO}
                      fontSize={19}
                      fontWeight={800}
                      fill={C.cyan}
                    >
                      01 // PAUSE LIGHT
                    </text>
                    <text
                      x={455}
                      y={754}
                      textAnchor="middle"
                      fontFamily={INTER}
                      fontSize={20}
                      fontWeight={600}
                      fill={C.white}
                    >
                      Coupling laser switches off
                    </text>
                  </g>
                )}

                {storeA > 0.01 && (
                  <g opacity={storeA}>
                    <SvgArrow
                      x1={676}
                      y1={729}
                      x2={738}
                      y2={729}
                      color={C.gold}
                      width={3}
                    />
                    <rect
                      x={755}
                      y={678}
                      width={410}
                      height={102}
                      rx={16}
                      fill="#040b1c"
                      stroke={C.gold}
                      strokeWidth={2}
                    />
                    <text
                      x={960}
                      y={720}
                      textAnchor="middle"
                      fontFamily={MONO}
                      fontSize={19}
                      fontWeight={800}
                      fill={C.gold}
                    >
                      02 // STORE IN SPINS
                    </text>
                    <text
                      x={960}
                      y={754}
                      textAnchor="middle"
                      fontFamily={INTER}
                      fontSize={20}
                      fontWeight={600}
                      fill={C.white}
                    >
                      Ultracold Na spins hold shape
                    </text>
                  </g>
                )}

                {relA > 0.01 && (
                  <g opacity={relA}>
                    <SvgArrow
                      x1={1182}
                      y1={729}
                      x2={1244}
                      y2={729}
                      color={C.green}
                      width={3}
                    />
                    <rect
                      x={1260}
                      y={678}
                      width={410}
                      height={102}
                      rx={16}
                      fill="#040b1c"
                      stroke={C.green}
                      strokeWidth={2}
                    />
                    <text
                      x={1465}
                      y={720}
                      textAnchor="middle"
                      fontFamily={MONO}
                      fontSize={19}
                      fontWeight={800}
                      fill={C.green}
                    >
                      03 // RELEASE INTACT
                    </text>
                    <text
                      x={1465}
                      y={754}
                      textAnchor="middle"
                      fontFamily={INTER}
                      fontSize={20}
                      fontWeight={600}
                      fill={C.white}
                    >
                      Identical pulse exits cloud
                    </text>
                  </g>
                )}
              </g>

              <BadgeBox
                x={960}
                y={920}
                text="LIGHT PAUSED, STORED IN SPINS, RELEASED INTACT"
                icon="check"
                color={C.green}
                alpha={relBadgeA}
              />
            </g>
          )}
        </svg>

        {hdr4PreA > 0.01 && (
          <div
            style={{
              position: "absolute",
              inset: 0,
              opacity: hdr4PreA,
              pointerEvents: "none",
            }}
          >
            <MinimalLabel
              x={960}
              y={80}
              size={36}
              text="EXPERIMENT 04"
              color={C.cyan}
            />
          </div>
        )}
        {hdr4SlowA > 0.01 && (
          <div
            style={{
              position: "absolute",
              inset: 0,
              opacity: hdr4SlowA,
              pointerEvents: "none",
            }}
          >
            <MinimalLabel
              x={960}
              y={80}
              size={36}
              text="04 // SLOWING LIGHT TO BICYCLE SPEED"
              color={C.cyan}
            />
          </div>
        )}
        {hdr4PreStopA > 0.01 && (
          <div
            style={{
              position: "absolute",
              inset: 0,
              opacity: hdr4PreStopA,
              pointerEvents: "none",
            }}
          >
            <MinimalLabel
              x={960}
              y={80}
              size={36}
              text="04 // 2001 HARVARD LAB"
              color={C.gold}
            />
          </div>
        )}
        {hdr4StopA > 0.01 && (
          <div
            style={{
              position: "absolute",
              inset: 0,
              opacity: hdr4StopA,
              pointerEvents: "none",
            }}
          >
            <MinimalLabel
              x={960}
              y={80}
              size={36}
              text="04 // PAUSING AND STORING LIGHT"
              color={C.green}
            />
          </div>
        )}
      </StageBeat>
    </div>
  );
};
