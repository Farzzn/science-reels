import React from "react";
import { useCurrentFrame } from "remotion";
import { C, INTER, MONO, svgGlow } from "../FiveHundredMileEmail/theme";
import { LikePromptToast, MinimalLabel } from "../CosmicSpeedLimit/ui";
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

const cue = makeBecCue("ch3");

// Smooth sinusoidal wave beam between x0 and x1 with variable wavelength and amplitude
function buildBeamWave(
  x0: number,
  x1: number,
  cy: number,
  amp: number,
  wavelengthPx: number,
  phase: number,
): string {
  const steps = 160;
  const dir = x1 >= x0 ? 1 : -1;
  const dist = Math.abs(x1 - x0);
  let d = "";
  for (let i = 0; i <= steps; i++) {
    const u = i / steps;
    const x = x0 + dir * u * dist;
    const taper = clamp01(Math.min(u * 14, (1 - u) * 14));
    const y = cy + Math.sin((u * dist) / wavelengthPx * Math.PI * 2 - phase) * amp * taper;
    d += i === 0 ? `M ${x.toFixed(1)},${y.toFixed(1)}` : ` L ${x.toFixed(1)},${y.toFixed(1)}`;
  }
  return d;
}

// Smooth Gaussian photon wavepacket
function buildPhotonPulse(
  cx: number,
  cy: number,
  halfW: number,
  amp: number,
  waves: number,
  phase: number,
): string {
  const steps = 90;
  let d = "";
  for (let i = 0; i <= steps; i++) {
    const u = i / steps;
    const x = cx - halfW + u * halfW * 2;
    const normX = (u - 0.5) * 2;
    const env = Math.exp(-normX * normX * 4.2);
    const y = cy + Math.sin(u * waves * Math.PI * 2 + phase) * amp * env;
    d += i === 0 ? `M ${x.toFixed(1)},${y.toFixed(1)}` : ` L ${x.toFixed(1)},${y.toFixed(1)}`;
  }
  return d;
}

// Smooth Gaussian Lorentzian atomic absorption curve
function buildAbsorptionCurve(
  x0: number,
  x1: number,
  baseY: number,
  peakX: number,
  peakHeight: number,
  sigma: number,
): string {
  const steps = 160;
  let d = "";
  for (let i = 0; i <= steps; i++) {
    const x = x0 + (i / steps) * (x1 - x0);
    const dx = (x - peakX) / sigma;
    const y = baseY - Math.exp(-dx * dx * 0.5) * peakHeight;
    d += i === 0 ? `M ${x.toFixed(1)},${y.toFixed(1)}` : ` L ${x.toFixed(1)},${y.toFixed(1)}`;
  }
  return d;
}

const PASS_PHOTONS = [
  { x0: 360, y: 400, speed: 6.4, ph: 0.2 },
  { x0: 780, y: 460, speed: 6.4, ph: 1.5 },
  { x0: 540, y: 520, speed: 6.4, ph: 2.8 },
  { x0: 990, y: 580, speed: 6.4, ph: 4.1 },
];

const MOLASSES_ATOMS = Array.from({ length: 14 }, (_, i) => {
  const angle = i * 2.399963229728653;
  const rad = 22 + Math.sqrt((i + 0.5) / 14) * 72;
  return {
    i,
    x0: 650 + Math.cos(angle) * rad,
    y0: 495 + Math.sin(angle) * rad,
    ax: 12 + (i % 4) * 4,
    ay: 11 + (i % 3) * 5,
    fx: 0.25 + (i % 5) * 0.06,
    fy: 0.21 + (i % 4) * 0.05,
  };
});

const EMISSION_ANGLES_DEG = [28, 148, 232, 315, 76, 198, 285, 355];

export const Chapter3LaserCooling: React.FC = () => {
  const frame = useCurrentFrame();

  // ---------------- Strictly monotonic ch3 cue anchors ----------------
  const fWaitMin = Math.max(2, cue("Wait a minute", -0.15));
  const fBlastLaser = Math.max(fWaitMin + 45, cue("blasting an atom with a laser", -0.18));
  const fCutSteel = Math.max(fBlastLaser + 90, cue("Lasers cut steel", -0.18));
  const fPopBalloons = Math.max(fCutSteel + 45, cue("pop balloons", -0.18));
  const fLightEnergy = Math.max(fPopBalloons + 35, cue("Light carries energy", -0.18));
  const fTwoFacts = Math.max(fLightEnergy + 160, cue("remember two facts", -0.18));
  const fTempSpeed = Math.max(fTwoFacts + 45, cue("Temperature is just atomic speed", -0.18));
  const fMomKicks = Math.max(fTempSpeed + 110, cue("tiny kicks of momentum", -0.18));
  const fRegLasers = Math.max(fMomKicks + 50, cue("Shine regular lasers", -0.18));
  const fJiggledHot = Math.max(fRegLasers + 95, cue("jiggled hotter", -0.18));

  const f1975 = Math.max(fJiggledHot + 32, cue("nineteen seventy-five", -0.18));
  const fHaensch = Math.max(f1975 + 32, cue("Theodor Haensch", -0.18));
  const fStevenChu = Math.max(fHaensch + 110, cue("Steven Chu", -0.18));
  const fNobel97 = Math.max(fStevenChu + 110, cue("nineteen ninety-seven Nobel Prize", -0.18));
  const fTuneBelow = Math.max(fNobel97 + 75, cue("Tune the lasers slightly below", -0.18));
  const fNatAbsorb = Math.max(fTuneBelow + 60, cue("natural absorption frequency", -0.18));
  const fRedDetuned = Math.max(fNatAbsorb + 85, cue("red-detuned light", -0.18));
  const fStandStill = Math.max(fRedDetuned + 40, cue("When an atom stands still", -0.18));
  const fPassThrough = Math.max(fStandStill + 85, cue("pass right through it", -0.18));

  const fFlyToward = Math.max(fPassThrough + 70, cue("fly toward a laser beam", -0.18));
  const fHailstorm = Math.max(fFlyToward + 65, cue("running head-on into a hailstorm", -0.18));
  const fHailStill = Math.max(fHailstorm + 65, cue("Standing still, hail barely", -0.18));
  const fSmacksFace = Math.max(fHailStill + 110, cue("smacks your face faster", -0.18));
  const fDoppler = Math.max(fSmacksFace + 70, cue("Doppler effect does the same", -0.18));
  const fSqueezeHigh = Math.max(fDoppler + 170, cue("squeeze higher in frequency", -0.18));
  const fAbsorbHeadOn = Math.max(fSqueezeHigh + 120, cue("absorbs a head-on photon", -0.18));
  const fBeamBehind = Math.max(fAbsorbHeadOn + 115, cue("beam behind it shifts", -0.18));

  const fSpitOut = Math.max(fBeamBehind + 130, cue("spit that photon right back out", -0.18));
  const fRandomDir = Math.max(fSpitOut + 95, cue("completely random direction", -0.18));
  const fTensThou = Math.max(fRandomDir + 85, cue("tens of thousands of times", -0.18));
  const fAvgZero = Math.max(fTensThou + 95, cue("average to zero", -0.18));
  const fBrakeAddsUp = Math.max(fAvgZero + 50, cue("head-on braking kicks add up", -0.18));

  const fCrossSix = Math.max(fBrakeAddsUp + 85, cue("Cross six beams", -0.18));
  const fOptMolasses = Math.max(fCrossSix + 150, cue("optical molasses", -0.18));
  const fGentleStroll = Math.max(fOptMolasses + 110, cue("gentle stroll", -0.18));
  const fMillionths = Math.max(fGentleStroll + 55, cue("millionths of a degree", -0.18));
  const fLikeBtn = Math.max(fMillionths + 150, cue("take a second to hit the like button", -0.18));
  const fHardFloor = Math.max(fLikeBtn + 165, cue("random photon recoils set a hard floor", -0.18));
  const fThousandCold = Math.max(fHardFloor + 95, cue("thousand times colder", -0.18));
  const fTurnOff = Math.max(fThousandCold + 65, cue("turn the lasers off", -0.18));

  // ---------------- BEAT 1 ALPHAS ----------------
  const b1BgAlpha = ramp(frame, 6, 26, 0, 0.28);
  const b1Lbl1 = ramp(frame, 2, 16, 0, 1) * ramp(frame, fTwoFacts - 10, fTwoFacts, 1, 0);
  const b1Lbl2 =
    ramp(frame, fTwoFacts, fTwoFacts + 16, 0, 1) * ramp(frame, f1975 - 12, f1975 - 2, 1, 0);

  // Sub-stage 1A: Skepticism card
  const s1A = easeOutCubic(ramp(frame, 2, 16, 0, 1)) * ramp(frame, fCutSteel - 12, fCutSteel - 2, 1, 0);
  const blastBeamIn = easeOutCubic(ramp(frame, fBlastLaser, fBlastLaser + 22, 0, 1));

  // Sub-stage 1B: Cut Steel & Pop Balloons
  const s1B =
    easeOutCubic(ramp(frame, fCutSteel, fCutSteel + 16, 0, 1)) *
    ramp(frame, fTwoFacts - 12, fTwoFacts - 2, 1, 0);
  const steelSlide = easeInOutCubic(ramp(frame, fPopBalloons - 22, fPopBalloons, 0, 1));
  const steelCx = 960 - steelSlide * 360;
  const balloonCardIn = easeOutCubic(ramp(frame, fPopBalloons, fPopBalloons + 16, 0, 1));
  const balloonBurst = easeOutCubic(ramp(frame, fPopBalloons + 10, fPopBalloons + 26, 0, 1));
  const lightEnergyBadge = easeOutCubic(ramp(frame, fLightEnergy, fLightEnergy + 18, 0, 1));

  // Sub-stage 1C: Two Facts
  const s1C =
    easeOutCubic(ramp(frame, fTwoFacts, fTwoFacts + 16, 0, 1)) *
    ramp(frame, fRegLasers - 12, fRegLasers - 2, 1, 0);
  const twoFactsIntroIn =
    easeOutCubic(ramp(frame, fTwoFacts, fTwoFacts + 14, 0, 1)) *
    ramp(frame, fTempSpeed - 10, fTempSpeed + 2, 1, 0);
  const fact1Slide = easeInOutCubic(ramp(frame, fMomKicks - 22, fMomKicks, 0, 1));
  const fact1Cx = 960 - fact1Slide * 360;
  const fact1In = easeOutCubic(ramp(frame, fTempSpeed, fTempSpeed + 18, 0, 1));
  const fact2In = easeOutCubic(ramp(frame, fMomKicks, fMomKicks + 18, 0, 1));

  // Sub-stage 1D: Untuned regular lasers heat atom
  const s1D = easeOutCubic(ramp(frame, fRegLasers, fRegLasers + 16, 0, 1));
  const hotLevel = easeInOutCubic(ramp(frame, fRegLasers + 12, fJiggledHot + 24, 0, 1));
  const jiggledBadge = easeOutCubic(ramp(frame, fJiggledHot, fJiggledHot + 18, 0, 1));

  // ---------------- BEAT 2 ALPHAS ----------------
  const b2Lbl1 =
    ramp(frame, f1975, f1975 + 16, 0, 1) * ramp(frame, fTuneBelow - 10, fTuneBelow, 1, 0);
  const b2Lbl2 =
    ramp(frame, fTuneBelow, fTuneBelow + 16, 0, 1) *
    ramp(frame, fRedDetuned - 10, fRedDetuned, 1, 0);
  const b2Lbl3 =
    ramp(frame, fRedDetuned, fRedDetuned + 16, 0, 1) *
    ramp(frame, fFlyToward - 12, fFlyToward - 2, 1, 0);

  // Sub-stage 2A: 1975 Proposal -> 1997 Nobel
  const s2A =
    easeOutCubic(ramp(frame, f1975, f1975 + 18, 0, 1)) *
    ramp(frame, fTuneBelow - 12, fTuneBelow - 2, 1, 0);
  const haenschNamesIn = easeOutCubic(ramp(frame, fHaensch, fHaensch + 16, 0, 1));
  const haenschSubIn = easeOutCubic(ramp(frame, fHaensch + 26, fHaensch + 44, 0, 1));
  const haenschSlide = easeInOutCubic(ramp(frame, fStevenChu - 22, fStevenChu, 0, 1));
  const haenschCx = 960 - haenschSlide * 365;
  const chuCardIn = easeOutCubic(ramp(frame, fStevenChu, fStevenChu + 18, 0, 1));
  const cohenIn = easeOutCubic(ramp(frame, fStevenChu + 22, fStevenChu + 38, 0, 1));
  const phillipsIn = easeOutCubic(ramp(frame, fStevenChu + 68, fStevenChu + 84, 0, 1));
  const nobelSealIn = easeOutCubic(ramp(frame, fNobel97, fNobel97 + 20, 0, 1));

  // Sub-stage 2B: Red-Detuned Spectrum
  const s2B =
    easeOutCubic(ramp(frame, fTuneBelow, fTuneBelow + 18, 0, 1)) *
    ramp(frame, fStandStill - 12, fStandStill - 2, 1, 0);
  const absorbPeakIn = easeOutCubic(ramp(frame, fNatAbsorb, fNatAbsorb + 20, 0, 1));
  const detuneShift = easeInOutCubic(ramp(frame, fTuneBelow + 14, fRedDetuned + 8, 0, 1));
  const redDetunedBadge = easeOutCubic(ramp(frame, fRedDetuned, fRedDetuned + 18, 0, 1));

  // Sub-stage 2C: Stationary atom lets photons pass right through
  const s2C = easeOutCubic(ramp(frame, fStandStill, fStandStill + 16, 0, 1));
  const passBadge = easeOutCubic(ramp(frame, fPassThrough, fPassThrough + 18, 0, 1));

  // ---------------- BEAT 3 ALPHAS ----------------
  const b3HailBg =
    ramp(frame, fHailstorm - 4, fHailstorm + 18, 0, 0.34) *
    ramp(frame, fDoppler - 10, fDoppler, 1, 0);
  const b3OptBg = ramp(frame, fDoppler - 4, fDoppler + 18, 0, 0.26);
  const b3FactAlpha = ramp(frame, fDoppler, fDoppler + 16, 0, 1);

  const b3Lbl1 =
    ramp(frame, fFlyToward, fFlyToward + 14, 0, 1) *
    ramp(frame, fHailstorm - 10, fHailstorm, 1, 0);
  const b3Lbl2 =
    ramp(frame, fHailstorm, fHailstorm + 16, 0, 1) * ramp(frame, fDoppler - 10, fDoppler, 1, 0);
  const b3Lbl3 =
    ramp(frame, fDoppler, fDoppler + 16, 0, 1) * ramp(frame, fSpitOut - 12, fSpitOut - 2, 1, 0);

  // Sub-stage 3A: Moving atom enters beam track
  const s3A =
    easeOutCubic(ramp(frame, fFlyToward, fFlyToward + 16, 0, 1)) *
    ramp(frame, fHailstorm - 12, fHailstorm - 2, 1, 0);
  const trackMove = easeOutCubic(ramp(frame, fFlyToward + 8, fHailstorm - 8, 0, 1));

  // Sub-stage 3B: Hailstorm Analogy
  const s3B =
    easeOutCubic(ramp(frame, fHailstorm, fHailstorm + 16, 0, 1)) *
    ramp(frame, fDoppler - 12, fDoppler - 2, 1, 0);
  const hailPreviewIn =
    easeOutCubic(ramp(frame, fHailstorm, fHailstorm + 14, 0, 1)) *
    ramp(frame, fHailStill - 10, fHailStill + 4, 1, 0);
  const hailStillIn = easeOutCubic(ramp(frame, fHailStill, fHailStill + 16, 0, 1));
  const hailCardSlide = easeInOutCubic(ramp(frame, fSmacksFace - 22, fSmacksFace, 0, 1));
  const hailCard1Cx = 960 - hailCardSlide * 360;
  const hailRunIn = easeOutCubic(ramp(frame, fSmacksFace, fSmacksFace + 16, 0, 1));

  // Sub-stage 3C: Hero Doppler Braking Diagram
  const s3C = easeOutCubic(ramp(frame, fDoppler, fDoppler + 18, 0, 1));
  const frontCalloutIn = easeOutCubic(ramp(frame, fSqueezeHigh - 10, fSqueezeHigh + 12, 0, 1));
  const squeezeProg = easeInOutCubic(ramp(frame, fSqueezeHigh - 10, fAbsorbHeadOn, 0, 1));
  const absorbFlash =
    ramp(frame, fAbsorbHeadOn, fAbsorbHeadOn + 10, 0, 1) *
    ramp(frame, fAbsorbHeadOn + 24, fAbsorbHeadOn + 48, 1, 0);
  const brakeKickIn = easeOutCubic(ramp(frame, fAbsorbHeadOn + 4, fAbsorbHeadOn + 24, 0, 1));
  const rearStretchIn = easeInOutCubic(ramp(frame, fBeamBehind, fBeamBehind + 28, 0, 1));

  // ---------------- BEAT 4 ALPHAS ----------------
  const b4Lbl1 =
    ramp(frame, fSpitOut, fSpitOut + 14, 0, 1) * ramp(frame, fRandomDir - 10, fRandomDir, 1, 0);
  const b4Lbl2a =
    ramp(frame, fRandomDir, fRandomDir + 16, 0, 1) *
    ramp(frame, fBrakeAddsUp - 10, fBrakeAddsUp, 1, 0);
  const b4Lbl2b =
    ramp(frame, fBrakeAddsUp, fBrakeAddsUp + 16, 0, 1) *
    ramp(frame, fCrossSix - 12, fCrossSix - 2, 1, 0);
  const randomEmitIn = easeOutCubic(ramp(frame, fRandomDir, fRandomDir + 18, 0, 1));
  const cyclesBadgeIn = easeOutCubic(ramp(frame, fTensThou, fTensThou + 18, 0, 1));
  const emitShift = easeInOutCubic(ramp(frame, fAvgZero - 22, fAvgZero, 0, 1));
  const emitOffsetX = (1 - emitShift) * 385;
  const avgZeroCardIn = easeOutCubic(ramp(frame, fAvgZero, fAvgZero + 18, 0, 1));
  const brakeAddCardIn = easeOutCubic(ramp(frame, fBrakeAddsUp, fBrakeAddsUp + 18, 0, 1));

  // ---------------- BEAT 5 ALPHAS ----------------
  const b5BgAlpha = ramp(frame, fCrossSix - 4, fCrossSix + 18, 0, 0.30);
  const b5FactAlpha =
    ramp(frame, fCrossSix, fCrossSix + 14, 0, 1) *
    ramp(frame, fHardFloor - 12, fHardFloor - 2, 1, 0);
  const b5LimitAlpha = ramp(frame, fHardFloor, fHardFloor + 16, 0, 1);
  const b5Lbl1 =
    ramp(frame, fCrossSix, fCrossSix + 16, 0, 1) *
    ramp(frame, fHardFloor - 10, fHardFloor, 1, 0);
  const b5Lbl2 = ramp(frame, fHardFloor, fHardFloor + 16, 0, 1);

  // Sub-stage 5A: 6-Beam Optical Molasses
  const s5A =
    easeOutCubic(ramp(frame, fCrossSix, fCrossSix + 18, 0, 1)) *
    ramp(frame, fHardFloor - 12, fHardFloor - 2, 1, 0);
  const molassesPillIn = easeOutCubic(ramp(frame, fOptMolasses, fOptMolasses + 18, 0, 1));
  const molassesShift = easeInOutCubic(ramp(frame, fGentleStroll - 10, fGentleStroll + 12, 0, 1));
  const molassesCx = 960 - molassesShift * 310;
  const speedCardIn = easeOutCubic(ramp(frame, fGentleStroll, fGentleStroll + 18, 0, 1));
  const speedSlowProg = easeInOutCubic(ramp(frame, fGentleStroll, fMillionths + 24, 0, 1));
  const tempCardIn = easeOutCubic(ramp(frame, fMillionths, fMillionths + 18, 0, 1));
  const tempDropProg = easeInOutCubic(ramp(frame, fMillionths, fMillionths + 28, 0, 1));
  const molassesBadge =
    easeOutCubic(ramp(frame, fMillionths + 10, fMillionths + 24, 0, 1)) *
    ramp(frame, fLikeBtn - 12, fLikeBtn - 1, 1, 0);

  // Sub-stage 5B: Photon Recoil Floor -> Lasers Off
  const s5B = easeOutCubic(ramp(frame, fHardFloor, fHardFloor + 18, 0, 1));
  const floorShift = easeInOutCubic(ramp(frame, fThousandCold - 24, fThousandCold - 2, 0, 1));
  const floorShiftX = (1 - floorShift) * 348;
  const lasersOffPanelIn = easeOutCubic(ramp(frame, fThousandCold, fThousandCold + 18, 0, 1));
  const switchFlip = easeInOutCubic(ramp(frame, fTurnOff, fTurnOff + 22, 0, 1));
  const turnOffBadge = easeOutCubic(ramp(frame, fTurnOff + 8, fTurnOff + 24, 0, 1));

  return (
    <div style={{ position: "absolute", inset: 0 }}>
      {/* ===================== BEAT 1: SKEPTICISM & TWO FACTS ===================== */}
      <StageBeat frame={frame} from={0} to={f1975 - 4} fade={10}>
        {b1BgAlpha > 0.01 && (
          <KineticIllustration
            src="boseeinstein/media/ch3-laser-optics.jpg"
            alpha={b1BgAlpha}
            progress={clamp01(frame / Math.max(1, f1975))}
            zoomFrom={1.0}
            zoomTo={1.07}
            tintOpacity={0.3}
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
              id="ch3_hot_gauge"
              gradientUnits="userSpaceOnUse"
              x1={330}
              y1={690}
              x2={330}
              y2={310}
            >
              <stop offset="0%" stopColor={C.gold} />
              <stop offset="100%" stopColor={C.red} />
            </linearGradient>
          </defs>

          {/* Sub-stage 1A: Wait - Lasers Make Atoms Colder? */}
          {s1A > 0.01 && (
            <g opacity={s1A}>
              <rect
                x={310}
                y={220}
                width={1300}
                height={555}
                rx={30}
                fill="#07122a"
                fillOpacity={0.93}
                stroke={C.gold}
                strokeWidth={3}
              />

              {/* Vector '?' Emblem */}
              <circle cx={960} cy={292} r={34} fill="#14234a" stroke={C.gold} strokeWidth={3} />
              <path
                d="M 950,282 A 11,11 0 1 1 967,292 C 967,298 960,299 960,306"
                fill="none"
                stroke={C.gold}
                strokeWidth={4}
                strokeLinecap="round"
              />
              <circle cx={960} cy={315} r={2.8} fill={C.gold} />

              {/* Optical emitter at left */}
              <rect x={390} y={462} width={115} height={76} rx={12} fill="#1b2644" stroke="#ff5c72" strokeWidth={2.5} />
              <text x={448} y={507} textAnchor="middle" fontFamily={MONO} fontSize={19} fontWeight={800} fill="#ff7a8c">
                LASER
              </text>

              {/* Red beam hitting suspended atom at fBlastLaser */}
              {blastBeamIn > 0.01 && (
                <g opacity={blastBeamIn}>
                  <line
                    x1={510}
                    y1={500}
                    x2={510 + blastBeamIn * 415}
                    y2={500}
                    stroke={C.red}
                    strokeWidth={12}
                    strokeOpacity={0.28}
                    strokeLinecap="round"
                  />
                  <line
                    x1={510}
                    y1={500}
                    x2={510 + blastBeamIn * 415}
                    y2={500}
                    stroke="#ff8a98"
                    strokeWidth={4}
                    strokeLinecap="round"
                    style={{ filter: svgGlow(C.red, 8) }}
                  />
                </g>
              )}

              {/* Target atom */}
              <circle cx={960} cy={500} r={42} fill={C.cyan} fillOpacity={0.22} stroke={C.cyan} strokeWidth={3} />
              <circle cx={960} cy={500} r={18} fill={C.cyan} style={{ filter: svgGlow(C.cyan, 8) }} />

              <text
                x={960}
                y={665}
                textAnchor="middle"
                fontFamily={MONO}
                fontSize={27}
                fontWeight={900}
                fill={C.white}
                opacity={blastBeamIn}
              >
                BLAST WITH LASER LIGHT → COLDER?!
              </text>
            </g>
          )}

          {/* Sub-stage 1B: Lasers Cut Steel + Pop Balloons */}
          {s1B > 0.01 && (
            <g opacity={s1B}>
              {/* Card 1: Lasers Cut Steel */}
              <g transform={`translate(${steelCx}, 495)`}>
                <rect
                  x={-290}
                  y={-215}
                  width={580}
                  height={430}
                  rx={26}
                  fill="#07122a"
                  fillOpacity={0.94}
                  stroke="#ff5c72"
                  strokeWidth={3.5}
                />
                <text x={0} y={-148} textAnchor="middle" fontFamily={MONO} fontSize={27} fontWeight={900} fill="#ff6e80">
                  LASERS CUT STEEL
                </text>
                {/* Steel plate */}
                <rect x={-160} y={40} width={320} height={42} rx={6} fill="#314162" stroke="#6f87b8" strokeWidth={2} />
                <line
                  x1={0}
                  y1={-95}
                  x2={0}
                  y2={46}
                  stroke={C.red}
                  strokeWidth={7 + Math.sin(frame * 0.55) * 1.4}
                  style={{ filter: svgGlow(C.red, 8) }}
                />
                <circle
                  cx={0}
                  cy={40}
                  r={7 + Math.sin(frame * 0.7) * 2.5}
                  fill={C.gold}
                  opacity={0.65 + 0.3 * Math.cos(frame * 0.85)}
                  style={{ filter: svgGlow(C.gold, 8) }}
                />
                {/* Continuously flickering molten sparks */}
                {[
                  { dir: -1, vx: 78, vy: 62, phase: 0 },
                  { dir: 1, vx: 74, vy: 68, phase: 3 },
                  { dir: -1, vx: 56, vy: 82, phase: 7 },
                  { dir: 1, vx: 92, vy: 46, phase: 11 },
                  { dir: -1, vx: 96, vy: 40, phase: 14 },
                  { dir: 1, vx: 52, vy: 78, phase: 16 },
                ].map((sp, i) => {
                  const cyc = 18;
                  const local = (((frame - fCutSteel + sp.phase) % cyc) + cyc) % cyc;
                  const t = local / cyc;
                  const sx = sp.dir * sp.vx * t;
                  const sy = 40 - sp.vy * t + 26 * t * t;
                  const tail = Math.max(0, t - 0.16);
                  const tx = sp.dir * sp.vx * tail;
                  const ty = 40 - sp.vy * tail + 26 * tail * tail;
                  const flicker = 0.55 + 0.45 * Math.abs(Math.sin(frame * 0.9 + i * 1.7));
                  return (
                    <g key={i} opacity={(1 - t) * flicker}>
                      <line
                        x1={tx}
                        y1={ty}
                        x2={sx}
                        y2={sy}
                        stroke={C.gold}
                        strokeWidth={3}
                        strokeLinecap="round"
                      />
                      <circle cx={sx} cy={sy} r={2.8} fill="#fff3b0" />
                    </g>
                  );
                })}
                <text x={0} y={150} textAnchor="middle" fontFamily={INTER} fontSize={22} fill={C.dim}>
                  Focused optical power melts metal
                </text>
              </g>

              {/* Card 2: Pop Balloons */}
              {balloonCardIn > 0.01 && (
                <g opacity={balloonCardIn} transform="translate(1320, 495)">
                  <rect
                    x={-290}
                    y={-215}
                    width={580}
                    height={430}
                    rx={26}
                    fill="#07122a"
                    fillOpacity={0.94}
                    stroke={C.gold}
                    strokeWidth={3.5}
                  />
                  <text x={0} y={-148} textAnchor="middle" fontFamily={MONO} fontSize={27} fontWeight={900} fill={C.gold}>
                    POP BALLOONS
                  </text>
                  <line
                    x1={-205}
                    y1={-5}
                    x2={-18 + clamp01((balloonBurst - 0.55) / 0.45) * 198}
                    y2={-5}
                    stroke={C.red}
                    strokeWidth={5.5 + Math.sin(frame * 0.5) * 1}
                    opacity={0.85 + 0.15 * Math.sin(frame * 0.45)}
                    style={{ filter: svgGlow(C.red, 6) }}
                  />
                  {balloonBurst < 0.7 && (
                    <circle cx={35} cy={-5} r={54} fill="#ff4d5e" fillOpacity={0.75 * (1 - balloonBurst)} stroke="#ff9aa6" strokeWidth={2.5} />
                  )}
                  {balloonBurst > 0.2 && (() => {
                    const burstAge = Math.max(0, frame - (fPopBalloons + 10));
                    const drift = Math.min(1, burstAge / 42);
                    return (
                      <g opacity={clamp01((balloonBurst - 0.2) * 2)}>
                        {[0, 45, 90, 135, 180, 225, 270, 315].map((deg, i) => {
                          const rad = (deg * Math.PI) / 180;
                          const pulseR = ((burstAge + i * 3) % 24) / 24;
                          const r1 = 22 + balloonBurst * 22 + pulseR * 12;
                          const r2 = 42 + balloonBurst * 26 + pulseR * 16;
                          const fx = 35 + Math.cos(rad) * (44 + drift * 58) + Math.sin(frame * 0.12 + i * 1.3) * 10;
                          const fy = -5 + Math.sin(rad) * (34 + drift * 42) + Math.cos(frame * 0.10 + i * 1.7) * 9;
                          const rot = deg + Math.sin(frame * 0.09 + i) * 28;
                          return (
                            <g key={i}>
                              <line
                                x1={35 + Math.cos(rad) * r1}
                                y1={-5 + Math.sin(rad) * r1}
                                x2={35 + Math.cos(rad) * r2}
                                y2={-5 + Math.sin(rad) * r2}
                                stroke={C.gold}
                                strokeWidth={3}
                                strokeLinecap="round"
                                opacity={(1 - pulseR * 0.65) * 0.75}
                              />
                              <g transform={`translate(${fx.toFixed(1)}, ${fy.toFixed(1)}) rotate(${rot.toFixed(1)})`}>
                                <rect
                                  x={-7}
                                  y={-3}
                                  width={14}
                                  height={6}
                                  rx={3}
                                  fill={i % 2 === 0 ? "#ff6e80" : "#ff9aa6"}
                                  opacity={0.78 + 0.2 * Math.sin(frame * 0.18 + i)}
                                />
                              </g>
                            </g>
                          );
                        })}
                      </g>
                    );
                  })()}
                  <text x={0} y={150} textAnchor="middle" fontFamily={INTER} fontSize={22} fill={C.dim}>
                    Absorbed energy bursts rubber
                  </text>
                </g>
              )}

              <BadgeBox
                x={960}
                y={892}
                text="LIGHT CARRIES ENERGY → HEATS MATTER UP"
                color={C.red}
                fontSize={26}
                alpha={lightEnergyBadge}
              />
            </g>
          )}

          {/* Sub-stage 1C: Two Foundational Facts */}
          {s1C > 0.01 && (
            <g opacity={s1C}>
              {/* Intro card bridging fTwoFacts -> fTempSpeed with zero blank hold or spoiler */}
              {twoFactsIntroIn > 0.01 && (
                <g opacity={twoFactsIntroIn} transform="translate(960, 500)">
                  <rect
                    x={-295}
                    y={-220}
                    width={590}
                    height={440}
                    rx={26}
                    fill="#07122a"
                    fillOpacity={0.94}
                    stroke={C.cyan}
                    strokeWidth={3.5}
                  />
                  <text x={0} y={-152} textAnchor="middle" fontFamily={MONO} fontSize={24} fontWeight={900} fill={C.cyan}>
                    TWO FOUNDATIONAL FACTS
                  </text>
                  <g transform="translate(-125, -8)">
                    <rect x={-105} y={-85} width={210} height={170} rx={20} fill="#0b1b3d" stroke={C.cyan} strokeWidth={2.5} />
                    <circle
                      cx={0}
                      cy={-16}
                      r={28 + Math.sin(frame * 0.22) * 3}
                      fill={C.cyan}
                      fillOpacity={0.2}
                      stroke={C.cyan}
                      strokeWidth={2.5}
                    />
                    <circle cx={Math.sin(frame * 0.35) * 10} cy={-16} r={10} fill={C.cyan} style={{ filter: svgGlow(C.cyan, 6) }} />
                    <text x={0} y={50} textAnchor="middle" fontFamily={MONO} fontSize={20} fontWeight={900} fill={C.white}>
                      FACT 01
                    </text>
                  </g>
                  <g transform="translate(125, -8)">
                    <rect x={-105} y={-85} width={210} height={170} rx={20} fill="#0b1b3d" stroke={C.gold} strokeWidth={2.5} />
                    <path
                      d={buildPhotonPulse(0, -16, 62, 14, 3, frame * 0.26)}
                      fill="none"
                      stroke={C.gold}
                      strokeWidth={3.5}
                      strokeLinecap="round"
                    />
                    <text x={0} y={50} textAnchor="middle" fontFamily={MONO} fontSize={20} fontWeight={900} fill={C.gold}>
                      FACT 02
                    </text>
                  </g>
                  <text x={0} y={156} textAnchor="middle" fontFamily={INTER} fontSize={21} fill={C.dim}>
                    Two basic rules explain how light cools atoms
                  </text>
                </g>
              )}

              {/* Fact 1 Card */}
              <g opacity={fact1In} transform={`translate(${fact1Cx}, 500)`}>
                <rect
                  x={-295}
                  y={-220}
                  width={590}
                  height={440}
                  rx={26}
                  fill="#07122a"
                  fillOpacity={0.94}
                  stroke={C.cyan}
                  strokeWidth={3.5}
                />
                <text x={0} y={-152} textAnchor="middle" fontFamily={MONO} fontSize={23} fontWeight={900} fill={C.cyan}>
                  FACT 1 // TEMPERATURE = SPEED
                </text>

                {/* Fast = Hot */}
                <circle cx={-120} cy={-45} r={22} fill={C.gold} style={{ filter: svgGlow(C.gold, 7) }} />
                <SvgArrow x1={-84} y1={-45} x2={45} y2={-45} color={C.gold} width={5} head={14} />
                <text x={135} y={-37} textAnchor="middle" fontFamily={MONO} fontSize={21} fontWeight={800} fill={C.gold}>
                  FAST = HOT
                </text>

                {/* Slow = Cold */}
                <circle cx={-120} cy={65} r={22} fill={C.cyan} style={{ filter: svgGlow(C.cyan, 7) }} />
                <SvgArrow x1={-84} y1={65} x2={-28} y2={65} color={C.cyan} width={5} head={12} />
                <text x={135} y={73} textAnchor="middle" fontFamily={MONO} fontSize={21} fontWeight={800} fill={C.cyan}>
                  SLOW = COLD
                </text>

                <text x={0} y={156} textAnchor="middle" fontFamily={INTER} fontSize={21} fill={C.dim}>
                  Slow down the atoms and temperature drops
                </text>
              </g>

              {/* Fact 2 Card */}
              {fact2In > 0.01 && (
                <g opacity={fact2In} transform="translate(1320, 500)">
                  <rect
                    x={-295}
                    y={-220}
                    width={590}
                    height={440}
                    rx={26}
                    fill="#07122a"
                    fillOpacity={0.94}
                    stroke={C.gold}
                    strokeWidth={3.5}
                  />
                  <text x={0} y={-152} textAnchor="middle" fontFamily={MONO} fontSize={23} fontWeight={900} fill={C.gold}>
                    FACT 2 // LIGHT = MOMENTUM
                  </text>

                  {/* Photon tapping atom */}
                  <path
                    d={buildPhotonPulse(-110, 5, 85, 22, 4, frame * 0.22)}
                    fill="none"
                    stroke={C.gold}
                    strokeWidth={4}
                    strokeLinecap="round"
                  />
                  <SvgArrow x1={-15} y1={5} x2={42} y2={5} color={C.gold} width={4.5} head={13} />
                  <circle cx={105} cy={5} r={28} fill={C.cyan} style={{ filter: svgGlow(C.cyan, 7) }} />
                  <SvgArrow x1={142} y1={5} x2={195} y2={5} color={C.cyan} width={4.5} head={12} />

                  <text x={0} y={156} textAnchor="middle" fontFamily={INTER} fontSize={21} fill={C.dim}>
                    Every photon delivers a physical push
                  </text>
                </g>
              )}
            </g>
          )}

          {/* Sub-stage 1D: Untuned regular lasers from all sides just jiggle hotter */}
          {s1D > 0.01 && (
            <g opacity={s1D}>
              <rect
                x={230}
                y={220}
                width={1460}
                height={565}
                rx={28}
                fill="#061026"
                fillOpacity={0.93}
                stroke="#ff5c72"
                strokeWidth={2.5}
              />

              {/* Thermal gauge on left */}
              <text x={330} y={278} textAnchor="middle" fontFamily={MONO} fontSize={20} fontWeight={800} fill={C.red}>
                HEAT
              </text>
              <rect x={312} y={298} width={36} height={405} rx={18} fill="#101836" stroke="#485d8e" strokeWidth={2} />
              <rect
                x={317}
                y={695 - (120 + hotLevel * 265)}
                width={26}
                height={120 + hotLevel * 265}
                rx={13}
                fill="url(#ch3_hot_gauge)"
              />

              {/* 4 Untuned Beams blasting atom */}
              <line x1={520} y1={505} x2={915} y2={505} stroke={C.red} strokeWidth={7} opacity={0.75} />
              <line x1={1420} y1={505} x2={1025} y2={505} stroke={C.red} strokeWidth={7} opacity={0.75} />
              <line x1={970} y1={270} x2={970} y2={450} stroke={C.red} strokeWidth={7} opacity={0.75} />
              <line x1={970} y1={740} x2={970} y2={560} stroke={C.red} strokeWidth={7} opacity={0.75} />

              {/* Wildly jittering hot atom */}
              {(() => {
                const jx = 970 + Math.sin(frame * 1.45) * (8 + hotLevel * 12);
                const jy = 505 + Math.cos(frame * 1.85) * (7 + hotLevel * 10);
                return (
                  <g>
                    <circle cx={jx} cy={jy} r={44} fill={C.red} fillOpacity={0.28} />
                    <circle cx={jx} cy={jy} r={24} fill={C.gold} style={{ filter: svgGlow(C.red, 10) }} />
                  </g>
                );
              })()}

              <BadgeBox
                x={960}
                y={892}
                text="REGULAR LASERS JUST JIGGLE ATOMS HOTTER"
                color={C.red}
                fontSize={26}
                icon="cross"
                alpha={jiggledBadge}
              />
            </g>
          )}
        </svg>

        {b1Lbl1 > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: b1Lbl1, pointerEvents: "none" }}>
            <MinimalLabel x={960} y={80} text="WAIT: DON'T LASERS HEAT THINGS?" color={C.gold} size={36} />
          </div>
        )}
        {b1Lbl2 > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: b1Lbl2, pointerEvents: "none" }}>
            <MinimalLabel x={960} y={80} text="TWO KEY FACTS ABOUT HEAT & LIGHT" color={C.cyan} size={36} />
          </div>
        )}
      </StageBeat>

      {/* ===================== BEAT 2: 1975-1997 NOBEL & RED-DETUNED LIGHT ===================== */}
      <StageBeat frame={frame} from={f1975 - 4} to={fFlyToward - 4} fade={10}>
        <KineticIllustration
          src="boseeinstein/media/ch3-laser-optics.jpg"
          alpha={0.26}
          progress={clamp01((frame - f1975) / Math.max(1, fFlyToward - f1975))}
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
            <linearGradient
              id="ch3_spectrum_grad"
              gradientUnits="userSpaceOnUse"
              x1={310}
              y1={675}
              x2={1610}
              y2={675}
            >
              <stop offset="0%" stopColor="#ff4d5e" />
              <stop offset="50%" stopColor={C.gold} />
              <stop offset="100%" stopColor={C.cyan} />
            </linearGradient>
          </defs>

          <FactModelPill kind="fact" x={960} y={158} alpha={1} />

          {/* Sub-stage 2A: 1975 Haensch & Schawlow -> 1997 Nobel Trio */}
          {s2A > 0.01 && (
            <g opacity={s2A}>
              {/* 1975 Card */}
              <g transform={`translate(${haenschCx}, 510)`}>
                <rect
                  x={-305}
                  y={-225}
                  width={610}
                  height={450}
                  rx={26}
                  fill="#07122a"
                  fillOpacity={0.94}
                  stroke={C.gold}
                  strokeWidth={3.5}
                />
                <text x={0} y={-158} textAnchor="middle" fontFamily={MONO} fontSize={23} fontWeight={900} fill={C.gold}>
                  1975 // THE WORKAROUND
                </text>
                {/* Animated optical tuning wave emblem visible from f1975 onward */}
                <path
                  d={buildPhotonPulse(0, -92, 110, 12, 4, frame * 0.16)}
                  fill="none"
                  stroke={C.gold}
                  strokeWidth={3}
                  strokeLinecap="round"
                  opacity={0.55 + 0.3 * Math.sin(frame * 0.14)}
                />
                {haenschNamesIn > 0.01 && (
                  <g opacity={haenschNamesIn}>
                    <text x={0} y={-18} textAnchor="middle" fontFamily={MONO} fontSize={28} fontWeight={900} fill={C.white}>
                      THEODOR HAENSCH
                    </text>
                    <text x={0} y={36} textAnchor="middle" fontFamily={MONO} fontSize={28} fontWeight={900} fill={C.white}>
                      ARTHUR SCHAWLOW
                    </text>
                  </g>
                )}
                {haenschSubIn > 0.01 && (
                  <text x={0} y={128} textAnchor="middle" fontFamily={INTER} fontSize={22} fill={C.dim} opacity={haenschSubIn}>
                    Proposed frequency-tuned Doppler cooling
                  </text>
                )}
              </g>

              {/* 1997 Nobel Card */}
              {chuCardIn > 0.01 && (
                <g opacity={chuCardIn} transform="translate(1325, 510)">
                  <rect
                    x={-305}
                    y={-225}
                    width={610}
                    height={450}
                    rx={26}
                    fill="#07122a"
                    fillOpacity={0.94}
                    stroke={C.cyan}
                    strokeWidth={3.5}
                  />
                  <text x={0} y={-158} textAnchor="middle" fontFamily={MONO} fontSize={23} fontWeight={900} fill={C.cyan}>
                    EXPERIMENTAL MASTERY
                  </text>
                  <text x={0} y={-76} textAnchor="middle" fontFamily={MONO} fontSize={25} fontWeight={900} fill={C.white}>
                    STEVEN CHU
                  </text>
                  <text x={0} y={-28} textAnchor="middle" fontFamily={MONO} fontSize={25} fontWeight={900} fill={C.white} opacity={cohenIn}>
                    CLAUDE COHEN-TANNOUDJI
                  </text>
                  <text x={0} y={20} textAnchor="middle" fontFamily={MONO} fontSize={25} fontWeight={900} fill={C.white} opacity={phillipsIn}>
                    WILLIAM PHILLIPS
                  </text>

                  {nobelSealIn > 0.01 && (
                    <g opacity={nobelSealIn}>
                      <rect x={-255} y={84} width={510} height={68} rx={18} fill="#142244" stroke={C.gold} strokeWidth={2.5} />
                      <circle cx={-215} cy={118} r={14} fill={C.gold} />
                      <text x={18} y={126} textAnchor="middle" fontFamily={MONO} fontSize={22} fontWeight={900} fill={C.gold}>
                        1997 NOBEL PRIZE IN PHYSICS
                      </text>
                    </g>
                  )}
                </g>
              )}
            </g>
          )}

          {/* Sub-stage 2B: Red-Detuned Light Frequency Curve */}
          {s2B > 0.01 && (
            <g opacity={s2B}>
              <rect
                x={200}
                y={215}
                width={1520}
                height={575}
                rx={28}
                fill="#061026"
                fillOpacity={0.93}
                stroke="#2e528c"
                strokeWidth={2.5}
              />

              {/* Horizontal Spectrum Bar */}
              <rect x={310} y={665} width={1300} height={14} rx={7} fill="url(#ch3_spectrum_grad)" />
              <text x={315} y={722} fontFamily={MONO} fontSize={20} fontWeight={800} fill="#ff6e80">
                LOWER FREQ (REDDER)
              </text>
              <text x={1605} y={722} textAnchor="end" fontFamily={MONO} fontSize={20} fontWeight={800} fill={C.cyan}>
                HIGHER FREQ (BLUER)
              </text>

              {/* Natural Absorption Curve peaking at x=1080 */}
              {absorbPeakIn > 0.01 && (
                <g opacity={absorbPeakIn}>
                  <path
                    d={buildAbsorptionCurve(340, 1580, 665, 1080, 315, 72)}
                    fill="none"
                    stroke={C.cyan}
                    strokeWidth={4.5}
                    strokeLinecap="round"
                    style={{ filter: svgGlow(C.cyan, 8) }}
                  />
                  <line x1={1080} y1={350} x2={1080} y2={665} stroke={C.cyan} strokeWidth={2} strokeDasharray="8 8" opacity={0.65} />
                  <rect x={1155} y={260} width={410} height={74} rx={16} fill="#0b1e42" stroke={C.cyan} strokeWidth={2} />
                  <text x={1360} y={293} textAnchor="middle" fontFamily={MONO} fontSize={19} fontWeight={800} fill={C.cyan}>
                    ATOM'S NATURAL
                  </text>
                  <text x={1360} y={320} textAnchor="middle" fontFamily={MONO} fontSize={19} fontWeight={800} fill={C.white}>
                    ABSORPTION PEAK
                  </text>
                  <SvgArrow x1={1152} y1={305} x2={1088} y2={348} color={C.cyan} width={3} head={10} />
                </g>
              )}

              {/* Laser Marker shifting slightly below resonance (1080 -> 825) */}
              {(() => {
                const lx = 1080 - detuneShift * 255;
                return (
                  <g>
                    <line
                      x1={lx}
                      y1={370}
                      x2={lx}
                      y2={665}
                      stroke="#ff4d5e"
                      strokeWidth={6}
                      style={{ filter: svgGlow("#ff4d5e", 9) }}
                    />
                    <circle cx={lx} cy={665} r={10} fill="#ff6e80" />
                    <g opacity={clamp01((detuneShift - 0.15) * 1.5)}>
                      <rect x={330} y={390} width={360} height={76} rx={16} fill="#251126" stroke="#ff5c72" strokeWidth={2.5} />
                      <text x={510} y={423} textAnchor="middle" fontFamily={MONO} fontSize={19} fontWeight={800} fill="#ff7a8c">
                        LASER FREQUENCY
                      </text>
                      <text x={510} y={451} textAnchor="middle" fontFamily={MONO} fontSize={19} fontWeight={800} fill={C.white}>
                        SLIGHTLY BELOW PEAK
                      </text>
                      <SvgArrow x1={694} y1={428} x2={lx - 10} y2={428} color="#ff5c72" width={3.5} head={10} />
                    </g>
                  </g>
                );
              })()}

              <BadgeBox
                x={960}
                y={892}
                text="RED-DETUNED LIGHT: BELOW RESONANCE"
                color="#ff6e80"
                fontSize={26}
                alpha={redDetunedBadge}
              />
            </g>
          )}

          {/* Sub-stage 2C: Stationary Atom Ignores Red-Detuned Photons */}
          {s2C > 0.01 && (
            <g opacity={s2C}>
              <rect
                x={220}
                y={220}
                width={1480}
                height={565}
                rx={28}
                fill="#061026"
                fillOpacity={0.93}
                stroke="#2e528c"
                strokeWidth={2.5}
              />

              {/* Red-detuned wavepackets passing straight through stationary atom */}
              {PASS_PHOTONS.map((p, idx) => {
                const span = 1260;
                const rawX = p.x0 + frame * p.speed;
                const px = 330 + (((rawX % span) + span) % span);
                const fade = clamp01(Math.min(px - 330, 1590 - px) / 120);
                return (
                  <g key={idx} opacity={fade * 0.92}>
                    <path
                      d={buildPhotonPulse(px, p.y, 90, 18, 3, frame * 0.2 + p.ph)}
                      fill="none"
                      stroke="#ff4d5e"
                      strokeWidth={4}
                      strokeLinecap="round"
                    />
                  </g>
                );
              })}

              {/* Calm stationary atom at center */}
              <circle cx={960} cy={490} r={54} fill={C.cyan} fillOpacity={0.18} stroke={C.cyan} strokeWidth={3} />
              <circle cx={960} cy={490} r={22} fill={C.cyan} style={{ filter: svgGlow(C.cyan, 9) }} />
              <rect x={730} y={668} width={460} height={54} rx={14} fill="#0c1c3e" stroke={C.cyan} strokeWidth={2} />
              <text x={960} y={703} textAnchor="middle" fontFamily={MONO} fontSize={21} fontWeight={800} fill={C.cyan}>
                SPEED = 0 // OUT OF TUNE
              </text>

              <BadgeBox
                x={960}
                y={892}
                text="STATIONARY ATOM: PHOTONS PASS THROUGH"
                color={C.cyan}
                fontSize={26}
                alpha={passBadge}
              />
            </g>
          )}
        </svg>

        {b2Lbl1 > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: b2Lbl1, pointerEvents: "none" }}>
            <MinimalLabel x={960} y={80} text="THE LASER COOLING BREAKTHROUGH" color={C.cyan} size={36} />
          </div>
        )}
        {b2Lbl2 > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: b2Lbl2, pointerEvents: "none" }}>
            <MinimalLabel x={960} y={80} text="TUNING BELOW RESONANCE" color={C.gold} size={36} />
          </div>
        )}
        {b2Lbl3 > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: b2Lbl3, pointerEvents: "none" }}>
            <MinimalLabel x={960} y={80} text="RED-DETUNED PHOTONS" color="#ff6e80" size={36} />
          </div>
        )}
      </StageBeat>

      {/* ===================== BEAT 3: HAILSTORM HEADWIND & DOPPLER BRAKE ===================== */}
      <StageBeat frame={frame} from={fFlyToward - 4} to={fSpitOut - 4} fade={10}>
        {b3HailBg > 0.01 && (
          <KineticIllustration
            src="boseeinstein/media/ch3-hailstorm-wind.jpg"
            alpha={b3HailBg}
            progress={clamp01((frame - fHailstorm) / Math.max(1, fDoppler - fHailstorm))}
            zoomFrom={1.0}
            zoomTo={1.08}
            tintOpacity={0.26}
          />
        )}
        {b3OptBg > 0.01 && (
          <KineticIllustration
            src="boseeinstein/media/ch3-laser-optics.jpg"
            alpha={b3OptBg}
            progress={clamp01((frame - fDoppler) / Math.max(1, fSpitOut - fDoppler))}
            zoomFrom={1.0}
            zoomTo={1.06}
            tintOpacity={0.3}
          />
        )}

        <svg
          width={1920}
          height={1080}
          viewBox="0 0 1920 1080"
          style={{ position: "absolute", inset: 0 }}
        >
          <defs>
            <clipPath id="ch3_hail_preview_clip">
              <rect x={-260} y={-95} width={520} height={240} rx={14} />
            </clipPath>
            <clipPath id="ch3_hail1_clip">
              <rect x={-260} y={-95} width={520} height={240} rx={14} />
            </clipPath>
            <clipPath id="ch3_hail2_clip">
              <rect x={-260} y={-95} width={520} height={240} rx={14} />
            </clipPath>
          </defs>

          <FactModelPill kind="fact" x={960} y={158} alpha={b3FactAlpha} />

          {/* Sub-stage 3A: Atom Flies Toward Beam */}
          {s3A > 0.01 && (
            <g opacity={s3A}>
              <rect
                x={230}
                y={235}
                width={1460}
                height={545}
                rx={28}
                fill="#061026"
                fillOpacity={0.92}
                stroke={C.cyan}
                strokeWidth={2.5}
              />
              {/* Right Laser Source */}
              <rect x={1515} y={458} width={120} height={84} rx={12} fill="#1b2644" stroke="#ff5c72" strokeWidth={3} />
              <text x={1575} y={507} textAnchor="middle" fontFamily={MONO} fontSize={20} fontWeight={800} fill="#ff7a8c">
                BEAM
              </text>
              <path
                d={buildBeamWave(1510, 880, 500, 18, 62, frame * 0.25)}
                fill="none"
                stroke="#ff4d5e"
                strokeWidth={4.5}
                strokeLinecap="round"
              />

              {/* Moving Atom accelerating toward right laser */}
              {(() => {
                const ax = 430 + trackMove * 405;
                return (
                  <g>
                    <circle cx={ax} cy={500} r={34} fill={C.cyan} style={{ filter: svgGlow(C.cyan, 9) }} />
                    <SvgArrow x1={ax - 44} y1={442} x2={ax + 52} y2={442} color={C.gold} width={5} head={13} />
                    <text x={ax + 4} y={418} textAnchor="middle" fontFamily={MONO} fontSize={20} fontWeight={800} fill={C.gold}>
                      v →
                    </text>
                  </g>
                );
              })()}
            </g>
          )}

          {/* Sub-stage 3B: Hailstorm Headwind Analogy */}
          {s3B > 0.01 && (
            <g opacity={s3B}>
              {/* Centered Hailstorm Preview at fHailstorm -> crossfades cleanly into Standing Still */}
              {hailPreviewIn > 0.01 && (
                <g opacity={hailPreviewIn} transform="translate(960, 510)">
                  <rect
                    x={-295}
                    y={-230}
                    width={590}
                    height={460}
                    rx={26}
                    fill="#07122a"
                    fillOpacity={0.94}
                    stroke={C.cyan}
                    strokeWidth={3.5}
                  />
                  <text x={0} y={-162} textAnchor="middle" fontFamily={MONO} fontSize={27} fontWeight={900} fill={C.cyan}>
                    HEAD-ON HAILSTORM
                  </text>
                  <g clipPath="url(#ch3_hail_preview_clip)">
                    {Array.from({ length: 18 }, (_, i) => {
                      const span = 520;
                      const hx = 260 - (((frame * 8 + i * 73) % span + span) % span);
                      const hy = -80 + (((frame * 3 + i * 47) % 210 + 210) % 210);
                      return (
                        <line
                          key={i}
                          x1={hx}
                          y1={hy}
                          x2={hx + 24}
                          y2={hy - 10}
                          stroke="#9ad8ff"
                          strokeWidth={3}
                          strokeLinecap="round"
                          opacity={0.8}
                        />
                      );
                    })}
                    <SvgArrow x1={-95} y1={24} x2={95} y2={24} color={C.gold} width={5} head={14} />
                  </g>
                  <text x={0} y={185} textAnchor="middle" fontFamily={MONO} fontSize={21} fontWeight={800} fill={C.dim}>
                    IMAGINE RUNNING INTO FALLING HAIL
                  </text>
                </g>
              )}

              {/* Card 1: Standing Still */}
              <g opacity={hailStillIn} transform={`translate(${hailCard1Cx}, 510)`}>
                <rect
                  x={-295}
                  y={-230}
                  width={590}
                  height={460}
                  rx={26}
                  fill="#07122a"
                  fillOpacity={0.94}
                  stroke="#5da8ff"
                  strokeWidth={3.5}
                />
                <text x={0} y={-162} textAnchor="middle" fontFamily={MONO} fontSize={27} fontWeight={900} fill="#78c8ff">
                  STANDING STILL
                </text>

                <g clipPath="url(#ch3_hail1_clip)">
                  {/* Gentle near-vertical hail pellets */}
                  {Array.from({ length: 14 }, (_, i) => {
                    const hx = -220 + ((i * 89) % 440);
                    const hy = -90 + (((frame * 2.4 + i * 37) % 230 + 230) % 230);
                    return <circle key={i} cx={hx} cy={hy} r={4.5} fill="#b8e6ff" opacity={0.75} />;
                  })}
                  {/* Upright stylized geometric person */}
                  <circle cx={0} cy={-25} r={18} fill={C.white} />
                  <line x1={0} y1={-5} x2={0} y2={62} stroke={C.white} strokeWidth={8} strokeLinecap="round" />
                  <line x1={0} y1={62} x2={-14} y2={112} stroke={C.white} strokeWidth={7} strokeLinecap="round" />
                  <line x1={0} y1={62} x2={14} y2={112} stroke={C.white} strokeWidth={7} strokeLinecap="round" />
                </g>

                <text x={0} y={185} textAnchor="middle" fontFamily={MONO} fontSize={21} fontWeight={800} fill="#78c8ff">
                  HAIL BARELY TAPS YOU
                </text>
              </g>

              {/* Card 2: Running Head-On */}
              {hailRunIn > 0.01 && (
                <g opacity={hailRunIn} transform="translate(1320, 510)">
                  <rect
                    x={-295}
                    y={-230}
                    width={590}
                    height={460}
                    rx={26}
                    fill="#07122a"
                    fillOpacity={0.94}
                    stroke={C.gold}
                    strokeWidth={3.5}
                  />
                  <text x={0} y={-162} textAnchor="middle" fontFamily={MONO} fontSize={27} fontWeight={900} fill={C.gold}>
                    RUNNING HEAD-ON
                  </text>

                  <g clipPath="url(#ch3_hail2_clip)">
                    {/* Fast dense horizontal-diagonal hail streaks smacking front */}
                    {Array.from({ length: 20 }, (_, i) => {
                      const span = 520;
                      const hx = 260 - (((frame * 11 + i * 71) % span + span) % span);
                      const hy = -75 + ((i * 53) % 200);
                      return (
                        <line
                          key={i}
                          x1={hx}
                          y1={hy}
                          x2={hx + 34}
                          y2={hy - 7}
                          stroke={C.cyan}
                          strokeWidth={3.5}
                          strokeLinecap="round"
                          opacity={0.88}
                        />
                      );
                    })}
                    {/* Leaning runner facing right */}
                    <circle cx={-30} cy={-20} r={18} fill={C.gold} />
                    <line x1={-36} y1={-2} x2={-58} y2={62} stroke={C.gold} strokeWidth={8} strokeLinecap="round" />
                    <line x1={-58} y1={62} x2={-28} y2={110} stroke={C.gold} strokeWidth={7} strokeLinecap="round" />
                    <line x1={-58} y1={62} x2={-86} y2={106} stroke={C.gold} strokeWidth={7} strokeLinecap="round" />
                    <SvgArrow x1={12} y1={28} x2={98} y2={28} color={C.white} width={4.5} head={12} />
                  </g>

                  <text x={0} y={185} textAnchor="middle" fontFamily={MONO} fontSize={21} fontWeight={800} fill={C.gold}>
                    FASTER + HARDER HEAD-ON HITS
                  </text>
                </g>
              )}
            </g>
          )}

          {/* Sub-stage 3C: Hero Doppler Braking Diagram */}
          {s3C > 0.01 && (
            <g opacity={s3C}>
              <rect
                x={185}
                y={215}
                width={1550}
                height={595}
                rx={28}
                fill="#061026"
                fillOpacity={0.94}
                stroke={C.cyan}
                strokeWidth={2.5}
              />

              {/* Left Emitter & Rear Beam (stretched longer wavelength, dimmer red) */}
              <rect x={215} y={458} width={96} height={74} rx={12} fill="#182240" stroke="#9e304c" strokeWidth={2.5} />
              <text x={263} y={502} textAnchor="middle" fontFamily={MONO} fontSize={17} fontWeight={800} fill="#d6788e">
                LASER
              </text>
              <path
                d={buildBeamWave(315, 895, 495, 18, 72 + rearStretchIn * 24, frame * 0.28)}
                fill="none"
                stroke={rearStretchIn > 0.3 ? "#a63858" : "#ff4d5e"}
                strokeWidth={4}
                strokeLinecap="round"
                opacity={1 - rearStretchIn * 0.25}
              />
              {rearStretchIn > 0.01 && (
                <g opacity={rearStretchIn}>
                  <rect x={315} y={260} width={485} height={72} rx={16} fill="#221226" stroke="#a63858" strokeWidth={2.5} />
                  <text x={557} y={291} textAnchor="middle" fontFamily={MONO} fontSize={19} fontWeight={800} fill="#ff8fa3">
                    REAR BEAM (STRETCHED)
                  </text>
                  <text x={557} y={318} textAnchor="middle" fontFamily={MONO} fontSize={18} fontWeight={700} fill={C.dim}>
                    FURTHER OUT OF TUNE - IGNORED
                  </text>
                  <SvgCross x={865} y={445} size={32} color={C.red} alpha={rearStretchIn} />
                </g>
              )}

              {/* Right Emitter & Front Beam (compressed wavelength shifting red -> cyan into tune!) */}
              <rect x={1609} y={458} width={96} height={74} rx={12} fill="#182240" stroke={squeezeProg > 0.5 ? C.cyan : "#ff5c72"} strokeWidth={2.5} />
              <text x={1657} y={502} textAnchor="middle" fontFamily={MONO} fontSize={17} fontWeight={800} fill={squeezeProg > 0.5 ? C.cyan : "#ff7a8c"}>
                LASER
              </text>
              <path
                d={buildBeamWave(1605, 1025, 495, 20, 68 - squeezeProg * 36, frame * 0.34)}
                fill="none"
                stroke={squeezeProg > 0.45 ? C.cyan : "#ff4d5e"}
                strokeWidth={5}
                strokeLinecap="round"
                style={{ filter: svgGlow(squeezeProg > 0.45 ? C.cyan : "#ff4d5e", 8) }}
              />
              {frontCalloutIn > 0.01 && (
                <g opacity={frontCalloutIn}>
                  <rect x={1120} y={260} width={485} height={72} rx={16} fill="#0c2042" stroke={squeezeProg > 0.45 ? C.cyan : "#ff5c72"} strokeWidth={2.5} />
                  <text x={1362} y={291} textAnchor="middle" fontFamily={MONO} fontSize={19} fontWeight={800} fill={squeezeProg > 0.45 ? C.cyan : "#ff8a98"}>
                    FRONT BEAM (SQUEEZED)
                  </text>
                  <text x={1362} y={318} textAnchor="middle" fontFamily={MONO} fontSize={18} fontWeight={700} fill={C.white}>
                    {squeezeProg > 0.45 ? "SHIFTED INTO TUNE!" : "BLUESHIFTING HIGHER"}
                  </text>
                </g>
              )}

              {/* Center Moving Atom */}
              <text x={960} y={412} textAnchor="middle" fontFamily={MONO} fontSize={20} fontWeight={800} fill={C.gold}>
                MOVING RIGHT (v →)
              </text>
              <circle cx={960} cy={495} r={42} fill={C.cyan} fillOpacity={0.22} stroke={C.cyan} strokeWidth={3} />
              <circle cx={960} cy={495} r={22} fill={C.cyan} style={{ filter: svgGlow(C.cyan, 9) }} />
              <SvgArrow x1={923} y1={436} x2={997} y2={436} color={C.gold} width={4} head={11} />

              {/* Head-on absorption burst & leftward braking kick */}
              {absorbFlash > 0.01 && (
                <circle
                  cx={960}
                  cy={495}
                  r={46 + (1 - absorbFlash) * 44}
                  fill="none"
                  stroke={C.white}
                  strokeWidth={4}
                  opacity={absorbFlash}
                />
              )}

              {brakeKickIn > 0.01 && (
                <g opacity={brakeKickIn}>
                  <SvgArrow x1={912} y1={585} x2={765} y2={585} color={C.cyan} width={6} head={16} />
                  <text x={838} y={624} textAnchor="middle" fontFamily={MONO} fontSize={20} fontWeight={900} fill={C.cyan}>
                    ← BRAKING KICK
                  </text>

                  {/* Mini Speedometer gauge cleanly below atom */}
                  <rect x={765} y={668} width={390} height={92} rx={16} fill="#0a1838" stroke="#3c66ad" strokeWidth={2} />
                  <text x={960} y={700} textAnchor="middle" fontFamily={MONO} fontSize={18} fontWeight={800} fill={C.white}>
                    ATOM SPEED DROPPING
                  </text>
                  <rect x={795} y={718} width={330} height={18} rx={9} fill="#12244c" />
                  <rect x={795} y={718} width={330 * (0.9 - brakeKickIn * 0.45)} height={18} rx={9} fill={C.cyan} />
                </g>
              )}

              <BadgeBox
                x={960}
                y={895}
                text="ONLY THE HEAD-ON BEAM BRAKES THE ATOM"
                color={C.cyan}
                fontSize={26}
                icon="check"
                alpha={brakeKickIn}
              />
            </g>
          )}
        </svg>

        {b3Lbl1 > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: b3Lbl1, pointerEvents: "none" }}>
            <MinimalLabel x={960} y={80} text="NOW PUT THE ATOM IN MOTION" color={C.cyan} size={36} />
          </div>
        )}
        {b3Lbl2 > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: b3Lbl2, pointerEvents: "none" }}>
            <MinimalLabel x={960} y={80} text="THE HAILSTORM HEADWIND" color={C.gold} size={36} />
          </div>
        )}
        {b3Lbl3 > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: b3Lbl3, pointerEvents: "none" }}>
            <MinimalLabel x={960} y={80} text="DOPPLER BRAKING IN ACTION" color={C.cyan} size={36} />
          </div>
        )}
      </StageBeat>

      {/* ===================== BEAT 4: RANDOM RE-EMISSION CANCELS OUT ===================== */}
      <StageBeat frame={frame} from={fSpitOut - 4} to={fCrossSix - 4} fade={10}>
        <KineticIllustration
          src="boseeinstein/media/ch3-laser-optics.jpg"
          alpha={0.24}
          progress={clamp01((frame - fSpitOut) / Math.max(1, fCrossSix - fSpitOut))}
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
            <clipPath id="ch3_emit_clip">
              <rect x={235} y={248} width={680} height={522} rx={22} />
            </clipPath>
          </defs>

          <FactModelPill kind="fact" x={960} y={158} alpha={1} />

          {/* Main Container (compact & centered while solo, expands smoothly as right cards enter) */}
          <rect
            x={195 + (1 - emitShift) * 385}
            y={215}
            width={1530 - (1 - emitShift) * 770}
            height={595}
            rx={28}
            fill="#061026"
            fillOpacity={0.94}
            stroke="#32599a"
            strokeWidth={2.5}
          />

          {/* Left Chamber: Atom spits photons in 360 random compass directions */}
          <g transform={`translate(${emitOffsetX}, 0)`}>
            <rect x={235} y={248} width={680} height={522} rx={22} fill="#0a1634" stroke="#3c66ad" strokeWidth={2} />
            <text x={575} y={295} textAnchor="middle" fontFamily={MONO} fontSize={23} fontWeight={900} fill={C.gold}>
              ABSORB → SPIT OUT PHOTON
            </text>

            <g clipPath="url(#ch3_emit_clip)">
              {/* Incoming cyan head-on photon from right */}
              <SvgArrow x1={875} y1={495} x2={640} y2={495} color={C.cyan} width={5} head={14} />
              {(() => {
                const cyc = 26;
                const local = (((frame - fSpitOut) % cyc) + cyc) % cyc;
                const t = local / cyc;
                const px = 855 - t * 225;
                const fade = clamp01(Math.min(t * 4.5, (1 - t) * 4.5));
                return (
                  <g opacity={fade}>
                    <path
                      d={buildPhotonPulse(px, 495, 36, 10, 3, frame * 0.3)}
                      fill="none"
                      stroke={C.cyan}
                      strokeWidth={3.5}
                      strokeLinecap="round"
                      style={{ filter: svgGlow(C.cyan, 6) }}
                    />
                  </g>
                );
              })()}

              {/* Cycling random outward emitted gold photons (capped at r_max=150 so py stays <= 675 above badge) */}
              {randomEmitIn > 0.01 &&
                EMISSION_ANGLES_DEG.map((deg, idx) => {
                  const cycleLen = 28;
                  const local = (((frame - fRandomDir + idx * 9) % cycleLen) + cycleLen) % cycleLen;
                  const t = local / cycleLen;
                  const rad = (deg * Math.PI) / 180;
                  const r = 36 + t * 114;
                  const px = 575 + Math.cos(rad) * r;
                  const py = 495 + Math.sin(rad) * r;
                  return (
                    <g key={idx} opacity={randomEmitIn * (1 - t * 0.7)}>
                      <line
                        x1={575 + Math.cos(rad) * 32}
                        y1={495 + Math.sin(rad) * 32}
                        x2={px}
                        y2={py}
                        stroke={C.gold}
                        strokeWidth={2.5}
                        strokeDasharray="6 6"
                        opacity={0.45}
                      />
                      <circle cx={px} cy={py} r={9} fill={C.gold} style={{ filter: svgGlow(C.gold, 6) }} />
                    </g>
                  );
                })}

              <circle cx={575} cy={495} r={34 + Math.sin(frame * 0.22) * 2.5} fill={C.cyan} fillOpacity={0.22} stroke={C.cyan} strokeWidth={3} />
              <circle cx={575} cy={495} r={17} fill={C.cyan} style={{ filter: svgGlow(C.cyan, 8) }} />
            </g>

            {cyclesBadgeIn > 0.01 && (
              <g opacity={cyclesBadgeIn}>
                <rect x={375} y={692} width={400} height={54} rx={16} fill="#102248" stroke={C.cyan} strokeWidth={2.5} />
                <text x={575} y={726} textAnchor="middle" fontFamily={MONO} fontSize={21} fontWeight={900} fill={C.cyan}>
                  10,000+ CYCLES / SECOND
                </text>
              </g>
            )}
          </g>

          {/* Right Top Card: Random Outward Kicks Average = 0 */}
          {avgZeroCardIn > 0.01 && (
            <g opacity={avgZeroCardIn}>
              <rect x={955} y={248} width={730} height={242} rx={22} fill="#0a1634" stroke="#5d78ad" strokeWidth={2.5} />
              <text x={990} y={294} fontFamily={MONO} fontSize={23} fontWeight={900} fill={C.gold}>
                RANDOM OUTWARD RECOILS
              </text>
              {/* Balanced 8-direction compass */}
              {EMISSION_ANGLES_DEG.map((deg, idx) => {
                const rad = (deg * Math.PI) / 180;
                return (
                  <SvgArrow
                    key={idx}
                    x1={1095 + Math.cos(rad) * 16}
                    y1={392 + Math.sin(rad) * 16}
                    x2={1095 + Math.cos(rad) * 62}
                    y2={392 + Math.sin(rad) * 62}
                    color={C.gold}
                    width={3}
                    head={9}
                  />
                );
              })}
              <circle cx={1095} cy={392} r={8} fill={C.white} />
              <text x={1445} y={390} textAnchor="middle" fontFamily={MONO} fontSize={38} fontWeight={900} fill={C.dim}>
                AVERAGE = 0
              </text>
              <text x={1445} y={430} textAnchor="middle" fontFamily={INTER} fontSize={20} fill={C.dim}>
                Every random push cancels out
              </text>
            </g>
          )}

          {/* Right Bottom Card: Head-On Braking Kicks Add Up */}
          {brakeAddCardIn > 0.01 && (
            <g opacity={brakeAddCardIn}>
              <rect x={955} y={518} width={730} height={252} rx={22} fill="#0a203e" stroke={C.green} strokeWidth={3} />
              <text x={990} y={566} fontFamily={MONO} fontSize={23} fontWeight={900} fill={C.green}>
                HEAD-ON BRAKING KICKS
              </text>
              {[605, 638, 671, 704, 737].map((ay, idx) => (
                <SvgArrow key={idx} x1={1205} y1={ay} x2={1020} y2={ay} color={C.cyan} width={4.5} head={12} />
              ))}
              <SvgCheck x={1315} y={649} size={36} color={C.green} />
              <text x={1485} y={662} textAnchor="middle" fontFamily={MONO} fontSize={36} fontWeight={900} fill={C.green}>
                ADDS UP!
              </text>
              <text x={1485} y={705} textAnchor="middle" fontFamily={INTER} fontSize={20} fill={C.white}>
                Relentless net deceleration
              </text>
            </g>
          )}

          <BadgeBox
            x={960}
            y={895}
            text="RANDOM EMISSION = 0  //  BRAKING ADDS UP"
            color={C.green}
            fontSize={26}
            icon="check"
            alpha={brakeAddCardIn}
          />
        </svg>

        {b4Lbl1 > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: b4Lbl1, pointerEvents: "none" }}>
            <MinimalLabel x={960} y={80} text="WAIT: WHAT ABOUT RE-EMISSION?" color={C.gold} size={36} />
          </div>
        )}
        {b4Lbl2a > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: b4Lbl2a, pointerEvents: "none" }}>
            <MinimalLabel x={960} y={80} text="COMPLETELY RANDOM DIRECTIONS" color={C.gold} size={36} />
          </div>
        )}
        {b4Lbl2b > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: b4Lbl2b, pointerEvents: "none" }}>
            <MinimalLabel x={960} y={80} text="RANDOM KICKS CANCEL - BRAKING ADDS UP" color={C.cyan} size={36} />
          </div>
        )}
      </StageBeat>

      {/* ===================== BEAT 5: 6-BEAM OPTICAL MOLASSES & RECOIL FLOOR ===================== */}
      <StageBeat frame={frame} from={fCrossSix - 4} to={cue.len + 36} fade={10}>
        {b5BgAlpha > 0.01 && (
          <KineticIllustration
            src="boseeinstein/media/ch3-optical-molasses.jpg"
            alpha={b5BgAlpha}
            progress={clamp01((frame - fCrossSix) / Math.max(1, cue.len - fCrossSix))}
            zoomFrom={1.0}
            zoomTo={1.08}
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
              id="ch3_speed_grad"
              gradientUnits="userSpaceOnUse"
              x1={1155}
              y1={415}
              x2={1635}
              y2={415}
            >
              <stop offset="0%" stopColor={C.cyan} />
              <stop offset="100%" stopColor={C.gold} />
            </linearGradient>
            <linearGradient
              id="ch3_mol_temp"
              gradientUnits="userSpaceOnUse"
              x1={1155}
              y1={685}
              x2={1635}
              y2={685}
            >
              <stop offset="0%" stopColor="#65d8ff" />
              <stop offset="100%" stopColor={C.red} />
            </linearGradient>
          </defs>

          <FactModelPill kind="fact" x={960} y={158} alpha={b5FactAlpha} />
          <FactModelPill kind="limit" x={960} y={158} alpha={b5LimitAlpha} />

          {/* Sub-stage 5A: 6-Beam Optical Molasses */}
          {s5A > 0.01 && (
            <g opacity={s5A}>
              <rect
                x={195 + (1 - molassesShift) * 295}
                y={215}
                width={1530 - (1 - molassesShift) * 590}
                height={595}
                rx={28}
                fill="#061026"
                fillOpacity={0.93}
                stroke={C.cyan}
                strokeWidth={2.5}
              />

              {/* Left Optical Molasses Zone (enters centered at 960 -> glides smoothly left to 650) */}
              <g transform={`translate(${molassesCx - 650}, 0)`}>
                {/* Horizontal +X/-X Beams */}
                <line x1={270} y1={495} x2={1030} y2={495} stroke="#ff4d5e" strokeWidth={24} strokeOpacity={0.22} strokeLinecap="round" />
                <line x1={270} y1={495} x2={1030} y2={495} stroke="#ff6e80" strokeWidth={4} strokeLinecap="round" />
                {/* Vertical +Y/-Y Beams */}
                <line x1={650} y1={260} x2={650} y2={730} stroke="#ff4d5e" strokeWidth={24} strokeOpacity={0.22} strokeLinecap="round" />
                <line x1={650} y1={260} x2={650} y2={730} stroke="#ff6e80" strokeWidth={4} strokeLinecap="round" />
                {/* Diagonal +Z/-Z Beams */}
                <line x1={390} y1={315} x2={910} y2={675} stroke={C.gold} strokeWidth={18} strokeOpacity={0.2} strokeLinecap="round" />
                <line x1={390} y1={315} x2={910} y2={675} stroke={C.gold} strokeWidth={3.5} strokeLinecap="round" />

                {/* Magnetic trap coil rings */}
                <ellipse cx={650} cy={380} rx={155} ry={34} fill="none" stroke={C.gold} strokeWidth={3} strokeDasharray="10 8" opacity={0.75} />
                <ellipse cx={650} cy={610} rx={155} ry={34} fill="none" stroke={C.gold} strokeWidth={3} strokeDasharray="10 8" opacity={0.75} />

                {/* Molasses Viscous Cyan Cloud */}
                <circle cx={650} cy={495} r={142} fill={C.cyan} fillOpacity={0.14} stroke={C.cyan} strokeWidth={2.5} opacity={0.8} />

                {/* Atoms slowing inside molasses */}
                {MOLASSES_ATOMS.map((a) => {
                  const ampScale = 1 - speedSlowProg * 0.84;
                  const ax = a.x0 + Math.sin(frame * a.fx + a.i) * a.ax * ampScale;
                  const ay = a.y0 + Math.cos(frame * a.fy + a.i * 1.3) * a.ay * ampScale;
                  return (
                    <circle
                      key={a.i}
                      cx={ax}
                      cy={ay}
                      r={9}
                      fill={speedSlowProg > 0.5 ? C.cyan : C.gold}
                      style={{ filter: svgGlow(speedSlowProg > 0.5 ? C.cyan : C.gold, 5) }}
                    />
                  );
                })}

                {molassesPillIn > 0.01 && (
                  <g opacity={molassesPillIn}>
                    <rect x={475} y={732} width={350} height={50} rx={14} fill="#0c1c3e" stroke={C.cyan} strokeWidth={2.5} />
                    <text x={650} y={764} textAnchor="middle" fontFamily={MONO} fontSize={22} fontWeight={900} fill={C.cyan}>
                      OPTICAL MOLASSES
                    </text>
                  </g>
                )}
              </g>

              {/* Right Telemetry Cards */}
              {speedCardIn > 0.01 && (
                <g opacity={speedCardIn}>
                  <rect x={1115} y={252} width={565} height={240} rx={22} fill="#0a1634" stroke={C.cyan} strokeWidth={2.5} />
                  <text x={1155} y={300} fontFamily={MONO} fontSize={23} fontWeight={900} fill={C.cyan}>
                    ATOMIC SPEED
                  </text>
                  <text x={1155} y={356} fontFamily={MONO} fontSize={36} fontWeight={900} fill={C.white}>
                    {speedSlowProg > 0.65 ? "~10 cm/s (STROLL)" : "500 m/s (JET)"}
                  </text>
                  <rect x={1155} y={406} width={480} height={20} rx={10} fill="#12244c" />
                  <rect
                    x={1155}
                    y={406}
                    width={Math.max(48, 480 * (1 - speedSlowProg * 0.88))}
                    height={20}
                    rx={10}
                    fill="url(#ch3_speed_grad)"
                  />
                  <text x={1155} y={462} fontFamily={INTER} fontSize={19} fill={C.dim}>
                    Slowed in just a few milliseconds
                  </text>
                </g>
              )}

              {tempCardIn > 0.01 && (
                <g opacity={tempCardIn}>
                  <rect x={1115} y={522} width={565} height={248} rx={22} fill="#0a1634" stroke={C.gold} strokeWidth={2.5} />
                  <text x={1155} y={570} fontFamily={MONO} fontSize={23} fontWeight={900} fill={C.gold}>
                    CLOUD TEMPERATURE
                  </text>
                  <text x={1155} y={626} fontFamily={MONO} fontSize={38} fontWeight={900} fill={C.cyan}>
                    {tempDropProg > 0.65 ? "~100 μK" : "300 K"}
                  </text>
                  <rect x={1155} y={676} width={480} height={20} rx={10} fill="#12244c" />
                  <rect
                    x={1155}
                    y={676}
                    width={Math.max(44, 480 * (1 - tempDropProg * 0.9))}
                    height={20}
                    rx={10}
                    fill="url(#ch3_mol_temp)"
                  />
                  <text x={1155} y={732} fontFamily={INTER} fontSize={19} fill={C.white}>
                    Millionths of a degree above 0 K
                  </text>
                </g>
              )}

              <BadgeBox
                x={960}
                y={895}
                text="300 K → MICROKELVINS IN MILLISECONDS"
                color={C.cyan}
                fontSize={26}
                icon="check"
                alpha={molassesBadge}
              />
            </g>
          )}

          {/* Sub-stage 5B: Photon Recoil Floor -> Turn Lasers Off */}
          {s5B > 0.01 && (
            <g opacity={s5B}>
              <rect
                x={200 + (1 - floorShift) * 348}
                y={220}
                width={1520 - (1 - floorShift) * 696}
                height={575}
                rx={28}
                fill="#061026"
                fillOpacity={0.94}
                stroke={C.gold}
                strokeWidth={2.5}
              />

              {/* Left Half: Hard Photon Recoil Floor (enters centered -> glides smoothly left) */}
              <g transform={`translate(${floorShiftX}, 0)`}>
                <rect x={240} y={255} width={745} height={505} rx={22} fill="#0a1634" stroke={C.gold} strokeWidth={2} />
                <text x={612} y={306} textAnchor="middle" fontFamily={MONO} fontSize={25} fontWeight={900} fill={C.gold}>
                  PHOTON RECOIL FLOOR
                </text>

                {/* Glowing hard floor bar */}
                <line x1={305} y1={590} x2={920} y2={590} stroke={C.gold} strokeWidth={6} style={{ filter: svgGlow(C.gold, 8) }} />
                <text x={612} y={634} textAnchor="middle" fontFamily={MONO} fontSize={21} fontWeight={800} fill={C.gold}>
                  HARD LIMIT (~1 μK TO ~100 μK)
                </text>

                {/* Recoiling atom unable to drop below floor */}
                {(() => {
                  const rx = 612 + Math.sin(frame * 0.42) * 32;
                  const ry = 490 + Math.cos(frame * 0.55) * 26;
                  return (
                    <g>
                      <SvgArrow x1={rx + 18} y1={ry - 14} x2={rx + 66} y2={ry - 48} color="#ff7a8c" width={3.5} head={10} />
                      <circle cx={rx} cy={ry} r={24} fill={C.cyan} style={{ filter: svgGlow(C.cyan, 8) }} />
                    </g>
                  );
                })()}
                <text x={612} y={710} textAnchor="middle" fontFamily={INTER} fontSize={21} fill={C.white}>
                  Every emitted photon gives an unavoidable kick
                </text>
              </g>

              {/* Right Half: Lasers Off Switch -> 1,000x Colder */}
              {lasersOffPanelIn > 0.01 && (
                <g opacity={lasersOffPanelIn}>
                  <rect x={1025} y={255} width={655} height={505} rx={22} fill="#0a1f3d" stroke={C.cyan} strokeWidth={3} />
                  <text x={1352} y={306} textAnchor="middle" fontFamily={MONO} fontSize={25} fontWeight={900} fill={C.cyan}>
                    TO GO 1,000× COLDER
                  </text>

                  {/* Status header ABOVE toggle track so knob never collides with letters */}
                  <text
                    x={1352}
                    y={382}
                    textAnchor="middle"
                    fontFamily={MONO}
                    fontSize={28}
                    fontWeight={900}
                    fill={switchFlip > 0.5 ? C.cyan : "#ff6e80"}
                  >
                    {switchFlip > 0.5 ? "LASERS: OFF" : "LASERS: ON"}
                  </text>
                  <rect x={1242} y={408} width={220} height={60} rx={30} fill="#101a38" stroke={switchFlip > 0.5 ? C.cyan : C.red} strokeWidth={3} />
                  <circle
                    cx={1432 - switchFlip * 160}
                    cy={438}
                    r={22}
                    fill={switchFlip > 0.5 ? C.cyan : C.red}
                    style={{ filter: svgGlow(switchFlip > 0.5 ? C.cyan : C.red, 8) }}
                  />

                  {/* Arrow plunging past floor to nanokelvins */}
                  {switchFlip > 0.2 && (
                    <g opacity={switchFlip}>
                      <SvgArrow x1={1352} y1={496} x2={1352} y2={628} color={C.cyan} width={6} head={18} />
                      <text x={1352} y={688} textAnchor="middle" fontFamily={MONO} fontSize={34} fontWeight={900} fill={C.cyan}>
                        NANOKELVINS (nK)
                      </text>
                    </g>
                  )}
                </g>
              )}

              <BadgeBox
                x={960}
                y={895}
                text="NEXT: TURN LASERS OFF TO REACH nK"
                color={C.gold}
                fontSize={27}
                alpha={turnOffBadge}
              />
            </g>
          )}
        </svg>

        {b5Lbl1 > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: b5Lbl1, pointerEvents: "none" }}>
            <MinimalLabel x={960} y={80} text="6-BEAM OPTICAL MOLASSES" color={C.cyan} size={36} />
          </div>
        )}
        {b5Lbl2 > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: b5Lbl2, pointerEvents: "none" }}>
            <MinimalLabel x={960} y={80} text="THE PHOTON RECOIL FLOOR" color={C.gold} size={36} />
          </div>
        )}
      </StageBeat>

      {/* Mandatory Mid-Video Organic Like CTA (rendered OUTSIDE StageBeat & svg!) */}
      <LikePromptToast at={fLikeBtn} dur={170} label="Hit Like!" />
    </div>
  );
};
