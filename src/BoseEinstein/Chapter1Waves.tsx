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
  SvgCheck,
  SvgCross,
  SvgLock,
  clamp01,
  easeInOutCubic,
  easeOutCubic,
  ramp,
} from "../SolarDarkMatter/visuals";

const cue = makeBecCue("ch1");

const FAST_MOLECULES = Array.from({ length: 14 }, (_, i) => ({
  x0: 320 + ((i * 197) % 1240),
  y0: 270 + ((i * 113) % 440),
  vx: (i % 2 === 0 ? 1 : -1) * (4.5 + (i % 4) * 1.4),
  vy: (i % 3 === 0 ? 1 : -1) * (3.2 + (i % 3) * 1.3),
}));

const BILLIARD_BALLS = Array.from({ length: 10 }, (_, i) => {
  const row = Math.floor(i / 5);
  const col = i % 5;
  return {
    i,
    x0: 420 + ((i * 233) % 1060),
    y0: 270 + ((i * 149) % 420),
    vx: (i % 2 === 0 ? 1 : -1) * (3.1 + (i % 3) * 0.9),
    vy: (i % 3 === 0 ? -1 : 1) * (2.4 + (i % 4) * 0.7),
    liqX: 740 + col * 110 + (row === 1 ? 35 : 0),
    liqY: 645 + row * 48,
    crysX: 700 + col * 130,
    crysY: 430 + row * 135,
  };
});

const CROWD_ATOMS = Array.from({ length: 24 }, (_, i) => ({
  x0: 330 + ((i * 179) % 1260),
  y0: 265 + ((i * 137) % 445),
  vx: (i % 2 === 0 ? 1 : -1) * (2.2 + (i % 4) * 0.65),
  vy: (i % 3 === 0 ? 1 : -1) * (1.8 + (i % 3) * 0.55),
}));

const SPARSE_ATOMS = [
  { x: 470, y: 365, ph: 0.3 },
  { x: 960, y: 315, ph: 1.7 },
  { x: 1410, y: 385, ph: 2.9 },
  { x: 690, y: 635, ph: 4.1 },
  { x: 1245, y: 625, ph: 5.2 },
];

function wrapBounce(val: number, min: number, max: number): number {
  const span = max - min;
  const cycle = span * 2;
  const m = (((val - min) % cycle) + cycle) % cycle;
  return m <= span ? min + m : max - (m - span);
}

export const Chapter1Waves: React.FC = () => {
  const frame = useCurrentFrame();

  // Strictly monotonic cue anchors matching public/boseeinstein/words.json (ch1)
  const fRandomMotion = Math.max(20, cue("heat is simply random motion", -0.18));
  const f500ms = Math.max(fRandomMotion + 45, cue("five hundred meters per second", -0.15));
  const fJet = Math.max(f500ms + 30, cue("faster than a commercial jet", -0.15));
  const fBilliard = Math.max(fJet + 40, cue("giant billiard table", -0.18));
  const fCollide = Math.max(fBilliard + 60, cue("physically collide", -0.18));
  const fSlowCrawl = Math.max(fCollide + 55, cue("slow to a crawl", -0.18));
  const fPullLiquid = Math.max(fSlowCrawl + 45, cue("pull them into a liquid", -0.18));
  const fSolidCrystal = Math.max(fPullLiquid + 30, cue("lock them into a solid crystal", -0.15));

  const fWaitSec = Math.max(fSolidCrystal + 45, cue("Wait a second", -0.18));
  const fWhyNoIce = Math.max(fWaitSec + 55, cue("why doesn't an ultracold gas", -0.18));
  const fSeventyYrs = Math.max(fWhyNoIce + 60, cue("stalled physicists for seventy years", -0.18));

  const fDeBroglie = Math.max(fSeventyYrs + 85, cue("Louis de Broglie", -0.18));
  const fLikeWave = Math.max(fDeBroglie + 60, cue("behaves like a wave", -0.18));
  const fTinyWave = Math.max(fLikeWave + 45, cue("tiny wavelength", -0.18));
  const fHardBilliard = Math.max(fTinyWave + 70, cue("hard billiard ball", -0.18));
  const fSlowDown = Math.max(fHardBilliard + 24, cue("Now slow that atom down", -0.18));
  const fStretches = Math.max(fSlowDown + 80, cue("stretches wider and wider", -0.18));
  const fThousands = Math.max(fStretches + 80, cue("thousands of times wider", -0.18));
  const fPondRipples = Math.max(fThousands + 80, cue("spreading ripples on a pond", -0.18));

  const fCatch = Math.max(fPondRipples + 45, cue("Here is the catch", -0.18));
  const fPacked = Math.max(fCatch + 55, cue("packed tightly together", -0.18));
  const fThreeCrash = Math.max(fPacked + 45, cue("three atoms crash at once", -0.18));
  const fTwoBind = Math.max(fThreeCrash + 30, cue("Two bind into a molecule", -0.18));
  const fThirdHeat = Math.max(fTwoBind + 35, cue("third carries away heat", -0.15));
  const fFrost = Math.max(fThirdHeat + 45, cue("ordinary frost", -0.15));

  const fCleverTrick = Math.max(fFrost + 45, cue("pull a clever trick", -0.18));
  const fPumpOut = Math.max(fCleverTrick + 32, cue("pump almost everything out", -0.18));
  const f100kThinner = Math.max(fPumpOut + 60, cue("one hundred thousand times thinner", -0.18));
  const fThreeRare = Math.max(f100kThinner + 90, cue("three-way crashes become", -0.18));
  const fCoolingStretch = Math.max(fThreeRare + 70, cue("cooling stretches", -0.18));
  const fOverlap = Math.max(fCoolingStretch + 60, cue("neighboring waves overlap", -0.18));
  const fSuperWave = Math.max(fOverlap + 55, cue("fragile, gaseous super-wave", -0.18));
  const fNotEnough = Math.max(fSuperWave + 50, cue("overlapping waves are not enough", -0.18));
  const fNotAllowed = Math.max(fNotEnough + 35, cue("Not every atom is allowed", -0.15));

  // ---------------- BEAT 1: Heat = Motion -> Billiard Table Cooling ----------------
  const s1AOut = ramp(frame, fBilliard - 10, fBilliard - 1, 1, 0);
  const s1AIn = ramp(frame, 4, 20, 0, 1) * s1AOut;
  const speedBadgeIn = easeOutCubic(ramp(frame, fRandomMotion, fRandomMotion + 18, 0, 1));
  const bar500In = easeOutCubic(ramp(frame, f500ms, f500ms + 20, 0, 1));
  const barJetIn = easeOutCubic(ramp(frame, fJet, fJet + 20, 0, 1));
  const fastMolPos = (m: (typeof FAST_MOLECULES)[number], f: number) => {
    const shift = easeOutCubic(ramp(f, f500ms, f500ms + 22, 0, 1));
    const px = wrapBounce(m.x0 + f * m.vx * 2.1, 315, 1605);
    const u = wrapBounce((m.y0 - 245) / 470 + f * ((m.vy * 2.1) / 470), 0, 1);
    const py = 245 + u * (470 - shift * 285);
    return { px, py };
  };

  const billiardBgAlpha = ramp(frame, fBilliard, fBilliard + 24, 0, 0.34);
  const s1BIn = easeOutCubic(ramp(frame, fBilliard, fBilliard + 18, 0, 1));
  const collideFlash =
    ramp(frame, fCollide, fCollide + 8, 0, 1) *
    ramp(frame, fCollide + 26, fCollide + 52, 1, 0);
  const collideBadge =
    easeOutCubic(ramp(frame, fCollide, fCollide + 16, 0, 1)) *
    ramp(frame, fSlowCrawl - 10, fSlowCrawl - 1, 1, 0);
  const coolCrawl = easeInOutCubic(ramp(frame, fSlowCrawl, fPullLiquid - 6, 0, 1));
  const liquidPhase = easeInOutCubic(ramp(frame, fPullLiquid, fPullLiquid + 32, 0, 1));
  const crystalPhase = easeInOutCubic(ramp(frame, fSolidCrystal, fSolidCrystal + 32, 0, 1));
  const liquidBadge =
    easeOutCubic(ramp(frame, fPullLiquid, fPullLiquid + 16, 0, 1)) *
    ramp(frame, fSolidCrystal - 10, fSolidCrystal - 1, 1, 0);
  const crystalBadge = easeOutCubic(ramp(frame, fSolidCrystal + 6, fSolidCrystal + 22, 0, 1));

  const b1Label1Alpha =
    ramp(frame, 6, 20, 0, 1) * ramp(frame, fSlowCrawl - 10, fSlowCrawl, 1, 0);
  const b1Label2Alpha =
    ramp(frame, fSlowCrawl, fSlowCrawl + 16, 0, 1) *
    ramp(frame, fWaitSec - 10, fWaitSec, 1, 0);

  // ---------------- BEAT 2: The Freezing Paradox ----------------
  const b2CardIn = easeOutCubic(ramp(frame, fWaitSec - 6, fWaitSec + 10, 0, 1));
  const b2QuestionIn = easeOutCubic(ramp(frame, fWhyNoIce, fWhyNoIce + 18, 0, 1));
  const b2TimelineIn = easeOutCubic(ramp(frame, fSeventyYrs, fSeventyYrs + 20, 0, 1));
  const b2LabelAlpha =
    ramp(frame, fWaitSec + 2, fWaitSec + 16, 0, 1) *
    ramp(frame, fDeBroglie - 10, fDeBroglie, 1, 0);

  // ---------------- BEAT 3: de Broglie Wave Stretch ----------------
  const pondBgAlpha = ramp(frame, fPondRipples - 4, fPondRipples + 26, 0, 0.4);
  const b3FactAlpha = ramp(frame, fDeBroglie - 6, fDeBroglie + 12, 0, 1);

  const s3AOut = ramp(frame, fSlowDown - 10, fSlowDown - 1, 1, 0);
  const s3AIn = easeOutCubic(ramp(frame, fDeBroglie - 6, fDeBroglie + 12, 0, 1)) * s3AOut;
  const waveTrailIn = easeOutCubic(ramp(frame, fLikeWave, fLikeWave + 20, 0, 1));
  const hotZoom = easeInOutCubic(ramp(frame, fTinyWave, fTinyWave + 26, 0, 1));
  const hardBallBadge = easeOutCubic(ramp(frame, fHardBilliard, fHardBilliard + 16, 0, 1));

  const s3BIn = easeOutCubic(ramp(frame, fSlowDown, fSlowDown + 18, 0, 1));
  const stretchProg = easeInOutCubic(ramp(frame, fSlowDown + 15, fThousands + 20, 0, 1));
  const scaleCardIn =
    easeOutCubic(ramp(frame, fThousands, fThousands + 18, 0, 1)) *
    ramp(frame, fPondRipples - 10, fPondRipples - 1, 1, 0);
  const pondMorph = easeOutCubic(ramp(frame, fPondRipples, fPondRipples + 26, 0, 1));
  const wave1DFade = ramp(frame, fPondRipples - 6, fPondRipples + 16, 1, 0);

  const b3Label1Alpha =
    ramp(frame, fDeBroglie + 2, fDeBroglie + 18, 0, 1) *
    ramp(frame, fSlowDown - 10, fSlowDown, 1, 0);
  const b3Label2Alpha =
    ramp(frame, fSlowDown, fSlowDown + 18, 0, 1) *
    ramp(frame, fCatch - 10, fCatch, 1, 0);

  // ---------------- BEAT 4: 3-Body Density Catch -> Frost ----------------
  const b4In = easeOutCubic(ramp(frame, fCatch - 6, fCatch + 10, 0, 1));
  const crowdAlpha = interpolate(
    ramp(frame, fThreeCrash, fThreeCrash + 20, 0, 1),
    [0, 1],
    [1, 0.14],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );
  const packedBadge =
    easeOutCubic(ramp(frame, fPacked, fPacked + 16, 0, 1)) *
    ramp(frame, fThreeCrash - 10, fThreeCrash - 1, 1, 0);
  const tripletConverge = easeInOutCubic(ramp(frame, fThreeCrash, fTwoBind + 10, 0, 1));
  const moleculeBound = easeOutCubic(ramp(frame, fTwoBind, fTwoBind + 18, 0, 1));
  const thirdFly = easeOutCubic(ramp(frame, fThirdHeat, fThirdHeat + 26, 0, 1));
  const frostIn = easeOutCubic(ramp(frame, fFrost, fFrost + 22, 0, 1));
  const b4LabelAlpha =
    ramp(frame, fCatch + 2, fCatch + 16, 0, 1) *
    ramp(frame, fCleverTrick - 10, fCleverTrick, 1, 0);

  // ---------------- BEAT 5: Vacuum Dilution -> Super-Wave -> Cliffhanger Gate ----------------
  const vacBgAlpha = ramp(frame, fPumpOut, fPumpOut + 26, 0, 0.36);

  const s5ABOut = ramp(frame, fNotEnough - 10, fNotEnough - 1, 1, 0);
  const s5AIn = easeOutCubic(ramp(frame, fCleverTrick - 6, fCleverTrick + 10, 0, 1)) * s5ABOut;
  const pumpSweep = easeInOutCubic(ramp(frame, fPumpOut, f100kThinner + 10, 0, 1));
  const exhaustPortFade = ramp(frame, fOverlap - 12, fOverlap - 1, 1, 0);
  const thinnerBadge =
    easeOutCubic(ramp(frame, f100kThinner, f100kThinner + 18, 0, 1)) *
    ramp(frame, fThreeRare - 10, fThreeRare - 1, 1, 0);
  const suppressedBadge =
    easeOutCubic(ramp(frame, fThreeRare, fThreeRare + 18, 0, 1)) *
    ramp(frame, fOverlap - 10, fOverlap - 1, 1, 0);
  const preWaveGrow = easeInOutCubic(ramp(frame, fCoolingStretch, fOverlap, 0, 1)) * 0.38;
  const overlapExpand = easeOutCubic(ramp(frame, fOverlap, fOverlap + 42, 0, 1));
  const waveExpand = preWaveGrow + 0.62 * overlapExpand;
  const superWaveGlow = easeOutCubic(ramp(frame, fSuperWave, fSuperWave + 22, 0, 1));

  const gateIn = easeOutCubic(ramp(frame, fNotEnough, fNotEnough + 18, 0, 1));
  const gatePass = easeInOutCubic(ramp(frame, fNotEnough + 16, fNotAllowed + 26, 0, 1));
  const gateBounce = easeInOutCubic(ramp(frame, fNotAllowed, fNotAllowed + 28, 0, 1));
  const gateLockBadge = easeOutCubic(ramp(frame, fNotAllowed + 8, fNotAllowed + 22, 0, 1));

  const b5Label1Alpha =
    ramp(frame, fCleverTrick + 2, fCleverTrick + 16, 0, 1) *
    ramp(frame, fOverlap - 10, fOverlap, 1, 0);
  const b5Label2Alpha =
    ramp(frame, fOverlap, fOverlap + 16, 0, 1) *
    ramp(frame, fNotEnough - 10, fNotEnough, 1, 0);
  const b5Label3Alpha = ramp(frame, fNotEnough, fNotEnough + 16, 0, 1);

  // Computed helpers for Beat 3B wave stretch
  const wavelengthPx = interpolate(stretchProg, [0, 1], [44, 340], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const kelvinNum = interpolate(stretchProg, [0, 0.35, 0.7, 1], [300, 1, 0.001, 0.00000017], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const kelvinLabel =
    kelvinNum >= 10
      ? `${Math.round(kelvinNum)} K`
      : kelvinNum >= 0.05
        ? `${kelvinNum.toFixed(1)} K`
        : kelvinNum >= 0.0001
          ? `${(kelvinNum * 1000).toFixed(1)} mK`
          : "170 nK";

  // Build 1D de Broglie wavepacket SVG path centered at (cx, cy)
  const buildWavePath = (cx: number, cy: number, halfW: number, wl: number, amp: number) => {
    const pts: string[] = [];
    const steps = 180;
    for (let s = 0; s <= steps; s++) {
      const u = (s / steps) * 2 - 1;
      const dx = u * halfW;
      const env = Math.exp(-u * u * 3.1);
      const y = cy + Math.sin((dx / wl) * Math.PI * 2 - frame * 0.16) * amp * env;
      pts.push(`${s === 0 ? "M" : "L"} ${(cx + dx).toFixed(1)},${y.toFixed(1)}`);
    }
    return pts.join(" ");
  };

  // Monotonic closed-form integral of billiard speedScale (1.65 -> 0.25)
  const slowA = fSlowCrawl;
  const slowB = Math.max(slowA + 1, fPullLiquid - 6);
  const slowDur = slowB - slowA;
  const intEaseInOut = (u: number) =>
    u <= 0.5 ? u * u * u * u : u + Math.pow(1 - u, 4) - 0.5;
  const effBilliardFrame = (f: number) => {
    if (f <= slowA) return 1.65 * f;
    if (f >= slowB) return 1.65 * slowB - 0.7 * slowDur + 0.25 * (f - slowB);
    const u = (f - slowA) / slowDur;
    return 1.65 * f - 1.4 * slowDur * intEaseInOut(u);
  };
  const billiardTime = effBilliardFrame(frame);

  return (
    <AbsoluteFill>
      {/* ===================== BEAT 1: Random Motion -> Billiard Cooling ===================== */}
      <StageBeat frame={frame} from={0} to={fWaitSec - 4} fade={10}>
        {billiardBgAlpha > 0.01 && (
          <KineticIllustration
            src="boseeinstein/media/ch1-billiard-atoms.jpg"
            alpha={billiardBgAlpha}
            progress={ramp(frame, fBilliard, fWaitSec, 0, 1)}
            zoomFrom={1.0}
            zoomTo={1.06}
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
              id="ch1_panel_grad"
              gradientUnits="userSpaceOnUse"
              x1={260}
              y1={200}
              x2={1660}
              y2={820}
            >
              <stop offset="0%" stopColor="#08142e" />
              <stop offset="100%" stopColor="#040917" />
            </linearGradient>
          </defs>

          {/* Stage 1A: Thermal Random Speed & Jet Comparison */}
          {s1AIn > 0.01 && (
            <g opacity={s1AIn}>
              <rect
                x={260}
                y={205}
                width={1400}
                height={555}
                rx={26}
                fill="url(#ch1_panel_grad)"
                stroke="#284a82"
                strokeWidth={2.5}
              />

              {/* Idle thermal gauge before random motion cue */}
              <g opacity={ramp(frame, 6, fRandomMotion + 10, 1, 0)}>
                <circle
                  cx={960}
                  cy={480}
                  r={142 + Math.sin(frame * 0.12) * 8}
                  fill="none"
                  stroke={C.gold}
                  strokeOpacity={0.45}
                  strokeWidth={2.5}
                  strokeDasharray="10 8"
                />
                <text
                  x={960}
                  y={489}
                  textAnchor="middle"
                  fontFamily={MONO}
                  fontSize={28}
                  fontWeight={800}
                  fill={C.gold}
                >
                  TEMPERATURE
                </text>
              </g>

              {/* Fast Molecules (stay strictly inside upper viewport above comparison card) */}
              <g opacity={speedBadgeIn}>
                {FAST_MOLECULES.map((m, idx) => {
                  const { px, py } = fastMolPos(m, frame);
                  const prev = fastMolPos(m, frame - 1);
                  const vxStep = px - prev.px;
                  const vyStep = py - prev.py;
                  const stepLen = Math.hypot(vxStep, vyStep);
                  const maxTrail = Math.hypot(m.vx, m.vy) * 5.2;
                  const trailLen = Math.min(stepLen * (5.2 / 2.1), maxTrail);
                  const tx = stepLen > 0.001 ? px - (vxStep / stepLen) * trailLen : px;
                  const ty = stepLen > 0.001 ? py - (vyStep / stepLen) * trailLen : py;
                  return (
                    <g key={idx}>
                      <line
                        x1={px}
                        y1={py}
                        x2={tx}
                        y2={ty}
                        stroke={C.gold}
                        strokeOpacity={0.42}
                        strokeWidth={3.5}
                        strokeLinecap="round"
                      />
                      <circle cx={px} cy={py} r={10} fill={C.gold} />
                    </g>
                  );
                })}
              </g>

              {/* Speed Comparison Bars (Air 500 m/s vs Commercial Jet 250 m/s) */}
              {bar500In > 0.01 && (
                <g opacity={bar500In}>
                  <rect
                    x={310}
                    y={465}
                    width={1300}
                    height={260}
                    rx={18}
                    fill="#050e22"
                    fillOpacity={0.94}
                    stroke="#32558f"
                    strokeWidth={2}
                  />
                  {/* Air bar */}
                  <text
                    x={350}
                    y={525}
                    fontFamily={MONO}
                    fontSize={22}
                    fontWeight={800}
                    fill={C.gold}
                  >
                    ROOM-TEMP AIR MOLECULES
                  </text>
                  <rect
                    x={350}
                    y={542}
                    width={840 * bar500In}
                    height={36}
                    rx={10}
                    fill={C.gold}
                    style={{ filter: svgGlow(C.gold, 8) }}
                  />
                  <text
                    x={350 + 840 * bar500In + 22}
                    y={568}
                    fontFamily={MONO}
                    fontSize={26}
                    fontWeight={800}
                    fill="#ffffff"
                  >
                    ~500 m/s
                  </text>

                  {/* Commercial Jet bar */}
                  {barJetIn > 0.01 && (
                    <g opacity={barJetIn}>
                      <text
                        x={350}
                        y={628}
                        fontFamily={MONO}
                        fontSize={22}
                        fontWeight={800}
                        fill="#78c4ff"
                      >
                        COMMERCIAL JETLINER
                      </text>
                      <rect
                        x={350}
                        y={645}
                        width={420 * barJetIn}
                        height={36}
                        rx={10}
                        fill="#4fa8ff"
                      />
                      <text
                        x={350 + 420 * barJetIn + 22}
                        y={671}
                        fontFamily={MONO}
                        fontSize={26}
                        fontWeight={800}
                        fill="#b8e1ff"
                      >
                        ~250 m/s (HALF AS FAST)
                      </text>
                    </g>
                  )}
                </g>
              )}

              <BadgeBox
                x={960}
                y={855}
                text="HEAT = RANDOM ATOMIC SPEED"
                color={C.gold}
                fontSize={28}
                alpha={speedBadgeIn}
              />
            </g>
          )}

          {/* Stage 1B: Giant Billiard Table -> Liquid -> Crystal */}
          {s1BIn > 0.01 && (
            <g opacity={s1BIn}>
              <rect
                x={260}
                y={205}
                width={1400}
                height={560}
                rx={28}
                fill="#061229"
                fillOpacity={0.86}
                stroke={crystalPhase > 0.5 ? C.cyan : "#335894"}
                strokeWidth={3}
              />

              {/* Liquid basin glow */}
              {liquidPhase > 0.02 && crystalPhase < 0.95 && (
                <rect
                  x={640}
                  y={585}
                  width={640}
                  height={145}
                  rx={32}
                  fill="#1955b8"
                  fillOpacity={0.28 * liquidPhase * (1 - crystalPhase)}
                  stroke="#5aa8ff"
                  strokeOpacity={0.45 * liquidPhase * (1 - crystalPhase)}
                  strokeWidth={2}
                />
              )}

              {/* Crystal lattice grid lines */}
              {crystalPhase > 0.05 && (
                <g opacity={crystalPhase * 0.72}>
                  {[0, 1, 2, 3].map((col) => (
                    <g key={col}>
                      <line
                        x1={700 + col * 130}
                        y1={430}
                        x2={830 + col * 130}
                        y2={430}
                        stroke={C.cyan}
                        strokeWidth={3}
                      />
                      <line
                        x1={700 + col * 130}
                        y1={565}
                        x2={830 + col * 130}
                        y2={565}
                        stroke={C.cyan}
                        strokeWidth={3}
                      />
                    </g>
                  ))}
                  {[0, 1, 2, 3, 4].map((col) => (
                    <line
                      key={col}
                      x1={700 + col * 130}
                      y1={430}
                      x2={700 + col * 130}
                      y2={565}
                      stroke={C.cyan}
                      strokeWidth={3}
                    />
                  ))}
                </g>
              )}

              {/* Billiard Spheres transitioning smoothly Gas -> Liquid -> Crystal */}
              {BILLIARD_BALLS.map((b, idx) => {
                const gasX = wrapBounce(b.x0 + billiardTime * b.vx, 320, 1600);
                const gasY = wrapBounce(b.y0 + billiardTime * b.vy, 255, 715);
                const liqJigX = Math.sin(frame * 0.1 + idx) * 14;
                const liqJigY = Math.cos(frame * 0.11 + idx * 1.4) * 8;
                const vibX = Math.sin(frame * 0.35 + idx) * 1.8;
                const vibY = Math.cos(frame * 0.35 + idx * 1.3) * 1.8;

                const px =
                  gasX * (1 - liquidPhase) +
                  (b.liqX + liqJigX) * liquidPhase * (1 - crystalPhase) +
                  (b.crysX + vibX) * crystalPhase;
                const py =
                  gasY * (1 - liquidPhase) +
                  (b.liqY + liqJigY) * liquidPhase * (1 - crystalPhase) +
                  (b.crysY + vibY) * crystalPhase;
                const col =
                  crystalPhase > 0.5
                    ? C.cyan
                    : liquidPhase > 0.4
                      ? "#66b8ff"
                      : coolCrawl > 0.5
                        ? "#ffb84d"
                        : C.gold;
                return (
                  <circle
                    key={idx}
                    cx={px}
                    cy={py}
                    r={17}
                    fill={col}
                    stroke="#ffffff"
                    strokeOpacity={0.35}
                    strokeWidth={2}
                  />
                );
              })}

              {/* Highlighted Billiard Collision Burst */}
              {collideFlash > 0.01 && (
                <g opacity={collideFlash} transform="translate(960, 470)">
                  <circle cx={-20} cy={0} r={18} fill={C.gold} />
                  <circle cx={20} cy={0} r={18} fill={C.gold} />
                  <circle
                    cx={0}
                    cy={0}
                    r={22 + (1 - collideFlash) * 44}
                    fill="none"
                    stroke="#ffffff"
                    strokeWidth={3.5}
                  />
                </g>
              )}

              <BadgeBox
                x={960}
                y={855}
                text="TOUCH-ONLY COLLISIONS"
                color={C.gold}
                fontSize={28}
                alpha={collideBadge}
              />
              <BadgeBox
                x={960}
                y={855}
                text="STICKY LIQUID ATTRACTION"
                color="#68b8ff"
                fontSize={28}
                alpha={liquidBadge}
              />
              <BadgeBox
                x={960}
                y={855}
                text="LOCKED SOLID CRYSTAL"
                color={C.cyan}
                fontSize={28}
                icon="lock"
                alpha={crystalBadge}
              />
            </g>
          )}
        </svg>

        {b1Label1Alpha > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: b1Label1Alpha, pointerEvents: "none" }}>
            <MinimalLabel x={960} y={80} text="WHAT IS TEMPERATURE?" color={C.gold} size={36} />
          </div>
        )}
        {b1Label2Alpha > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: b1Label2Alpha, pointerEvents: "none" }}>
            <MinimalLabel x={960} y={80} text="COOLING ORDINARY GAS" color={C.cyan} size={36} />
          </div>
        )}
      </StageBeat>

      {/* ===================== BEAT 2: The Freezing Paradox ===================== */}
      <StageBeat frame={frame} from={fWaitSec - 6} to={fDeBroglie - 4} fade={10}>
        <svg
          width={1920}
          height={1080}
          viewBox="0 0 1920 1080"
          style={{ position: "absolute", inset: 0 }}
        >
          {b2CardIn > 0.01 && (
            <g opacity={b2CardIn}>
              <rect
                x={300}
                y={220}
                width={1320}
                height={330}
                rx={28}
                fill="#07132a"
                stroke="#ff7575"
                strokeWidth={3}
                style={{ filter: svgGlow("#ff7575", 10) }}
              />
              <text
                x={960}
                y={300}
                textAnchor="middle"
                fontFamily={MONO}
                fontSize={36}
                fontWeight={800}
                fill="#ffffff"
              >
                COOLING GAS  →  SOLID ICE ?
              </text>
              <g opacity={b2QuestionIn}>
                <text
                  x={960}
                  y={395}
                  textAnchor="middle"
                  fontFamily={INTER}
                  fontSize={34}
                  fontWeight={600}
                  fill="#ff9e9e"
                >
                  Why doesn't an ultracold gas simply freeze solid?
                </text>
                <text
                  x={960}
                  y={470}
                  textAnchor="middle"
                  fontFamily={MONO}
                  fontSize={22}
                  fontWeight={700}
                  letterSpacing={1.8}
                  fill={C.cyan}
                >
                  EVERYDAY INTUITION SAYS IT SHOULD
                </text>
              </g>
            </g>
          )}

          {/* 70-Year Stalled Timeline */}
          {b2TimelineIn > 0.01 && (() => {
            const lockPulse = 0.5 + 0.5 * Math.sin((frame - fSeventyYrs) * 0.14);
            return (
              <g opacity={b2TimelineIn}>
                <rect
                  x={300}
                  y={615}
                  width={1320}
                  height={215}
                  rx={24}
                  fill="#061024"
                  stroke="#36558f"
                  strokeWidth={2.2}
                />
                <line
                  x1={470}
                  y1={715}
                  x2={1450}
                  y2={715}
                  stroke={C.gold}
                  strokeWidth={4}
                  strokeDasharray="10 8"
                  strokeDashoffset={-(frame * 1.4)}
                />
                <circle cx={470} cy={715} r={14} fill={C.cyan} />
                <text x={470} y={765} textAnchor="middle" fontFamily={MONO} fontSize={26} fontWeight={800} fill={C.cyan}>
                  1924
                </text>
                <text x={470} y={798} textAnchor="middle" fontFamily={INTER} fontSize={20} fill={C.dim}>
                  Prediction
                </text>

                <rect
                  x={800}
                  y={674}
                  width={320}
                  height={82}
                  rx={18}
                  fill="#141028"
                  stroke={C.gold}
                  strokeWidth={2.5}
                  strokeOpacity={0.72 + 0.28 * lockPulse}
                  style={{ filter: svgGlow(C.gold, 4 + 5 * lockPulse) }}
                />
                <circle
                  cx={845}
                  cy={715}
                  r={19 + lockPulse * 5}
                  fill="none"
                  stroke={C.gold}
                  strokeOpacity={0.16 + 0.22 * lockPulse}
                  strokeWidth={1.8}
                />
                <SvgLock x={845} y={715} size={34} color={C.gold} />
                <text x={988} y={724} textAnchor="middle" fontFamily={MONO} fontSize={26} fontWeight={800} fill={C.gold}>
                  70 YEARS
                </text>

                <circle cx={1450} cy={715} r={14} fill="#a8ffff" />
                <text x={1450} y={765} textAnchor="middle" fontFamily={MONO} fontSize={26} fontWeight={800} fill="#ffffff">
                  1995
                </text>
                <text x={1450} y={798} textAnchor="middle" fontFamily={INTER} fontSize={20} fill={C.dim}>
                  First Lab BEC
                </text>
              </g>
            );
          })()}
        </svg>

        {b2LabelAlpha > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: b2LabelAlpha, pointerEvents: "none" }}>
            <MinimalLabel x={960} y={80} text="THE FREEZING PARADOX" color="#ff8f8f" size={36} />
          </div>
        )}
      </StageBeat>

      {/* ===================== BEAT 3: de Broglie Wave Stretch ===================== */}
      <StageBeat frame={frame} from={fDeBroglie - 6} to={fCatch - 4} fade={10}>
        {pondBgAlpha > 0.01 && (
          <KineticIllustration
            src="boseeinstein/media/ch1-pond-ripples.jpg"
            alpha={pondBgAlpha}
            progress={ramp(frame, fPondRipples, fCatch, 0, 1)}
            zoomFrom={1.0}
            zoomTo={1.08}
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
              id="ch1_cool_bar"
              gradientUnits="userSpaceOnUse"
              x1={390}
              y1={244}
              x2={1210}
              y2={244}
            >
              <stop offset="0%" stopColor={C.gold} />
              <stop offset="50%" stopColor="#5aa8ff" />
              <stop offset="100%" stopColor={C.cyan} />
            </linearGradient>
          </defs>
          <FactModelPill kind="fact" x={960} y={162} alpha={b3FactAlpha} />

          {/* Stage 3A: 1924 Louis de Broglie -> Tiny Hot Wavelength */}
          {s3AIn > 0.01 && (
            <g opacity={s3AIn}>
              <rect
                x={250}
                y={220}
                width={1420}
                height={560}
                rx={28}
                fill="#071229"
                fillOpacity={0.92}
                stroke="#355894"
                strokeWidth={2.5}
              />
              <rect x={290} y={252} width={450} height={50} rx={12} fill="#0c1c3f" stroke={C.cyan} strokeWidth={2} />
              <text x={515} y={285} textAnchor="middle" fontFamily={MONO} fontSize={22} fontWeight={800} fill={C.cyan}>
                1924 // LOUIS DE BROGLIE
              </text>

              {/* Gliding wave-particle BEFORE zoom */}
              {hotZoom < 0.95 && (
                <g opacity={1 - hotZoom}>
                  <path
                    d={buildWavePath(960, 495, 420 * waveTrailIn, 64, 48 * waveTrailIn)}
                    fill="none"
                    stroke={C.cyan}
                    strokeWidth={4}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    opacity={waveTrailIn}
                  />
                  <circle
                    cx={620 + Math.sin(frame * 0.06) * 140}
                    cy={495}
                    r={22}
                    fill={C.gold}
                    style={{ filter: svgGlow(C.gold, 10) }}
                  />
                </g>
              )}

              {/* Zoomed Hot Sphere with Tiny Squished Micro-Wave */}
              {hotZoom > 0.02 && (
                <g opacity={hotZoom}>
                  <circle
                    cx={960}
                    cy={485}
                    r={125}
                    fill="#26180c"
                    fillOpacity={0.7}
                    stroke={C.gold}
                    strokeWidth={4}
                    style={{ filter: svgGlow(C.gold, 12) }}
                  />
                  <path
                    d={buildWavePath(960, 485, 86, 15, 22)}
                    fill="none"
                    stroke="#ffe5a3"
                    strokeWidth={3.5}
                  />
                  <text
                    x={960}
                    y={675}
                    textAnchor="middle"
                    fontFamily={MONO}
                    fontSize={24}
                    fontWeight={800}
                    fill={C.gold}
                  >
                    WAVELENGTH ≪ ATOM DIAMETER
                  </text>
                </g>
              )}

              <BadgeBox
                x={960}
                y={865}
                text="HOT ATOM: ACTS LIKE A HARD SPHERE"
                color={C.gold}
                fontSize={28}
                alpha={hardBallBadge}
              />
            </g>
          )}

          {/* Stage 3B: Cooling Stretches Matter Wave -> Pond Ripples */}
          {s3BIn > 0.01 && (
            <g opacity={s3BIn}>
              {/* Live Cooling Gauge Header */}
              <rect
                x={360}
                y={215}
                width={1200}
                height={78}
                rx={18}
                fill="#071229"
                fillOpacity={0.94}
                stroke="#32558f"
                strokeWidth={2}
              />
              <rect
                x={390}
                y={244}
                width={Math.max(40, 820 * (1 - stretchProg * 0.88))}
                height={20}
                rx={10}
                fill="url(#ch1_cool_bar)"
              />
              <text
                x={1405}
                y={264}
                textAnchor="middle"
                fontFamily={MONO}
                fontSize={30}
                fontWeight={800}
                fill={stretchProg > 0.65 ? C.cyan : C.gold}
              >
                {kelvinLabel}
              </text>

              {/* 1D Stretching Wavepacket */}
              {wave1DFade > 0.01 && (
                <g opacity={wave1DFade}>
                  <path
                    d={buildWavePath(960, 510, 140 + stretchProg * 540, wavelengthPx, 48 + stretchProg * 36)}
                    fill="none"
                    stroke={stretchProg > 0.5 ? C.cyan : "#70b8ff"}
                    strokeWidth={5}
                    style={{ filter: svgGlow(C.cyan, 10) }}
                  />
                  <circle
                    cx={960}
                    cy={510}
                    r={24 - stretchProg * 10}
                    fill={stretchProg > 0.5 ? "#ffffff" : C.gold}
                    opacity={1 - stretchProg * 0.55}
                  />
                </g>
              )}

              {/* Scale Comparison Bar (thousands of times wider) */}
              {scaleCardIn > 0.01 && (
                <g opacity={scaleCardIn}>
                  <rect
                    x={360}
                    y={705}
                    width={1200}
                    height={120}
                    rx={20}
                    fill="#07132a"
                    stroke={C.cyan}
                    strokeWidth={2.5}
                  />
                  <text x={645} y={760} textAnchor="middle" fontFamily={MONO} fontSize={24} fontWeight={800} fill={C.gold}>
                    ATOM: ~0.5 nm
                  </text>
                  <SvgArrow x1={895} y1={752} x2={1025} y2={752} color={C.cyan} width={4} head={12} />
                  <text x={1255} y={760} textAnchor="middle" fontFamily={MONO} fontSize={26} fontWeight={800} fill={C.cyan}>
                    WAVE: ~1,000× WIDER
                  </text>
                  <text x={960} y={802} textAnchor="middle" fontFamily={INTER} fontSize={22} fill={C.dim}>
                    Sharp billiard marble blurs into an extended quantum ripple
                  </text>
                </g>
              )}

              {/* 2D Pond Ripples Morph */}
              {pondMorph > 0.01 && (
                <g opacity={pondMorph}>
                  {[0, 1, 2, 3, 4].map((k) => {
                    const rr = 65 + ((k * 65 + frame * 1.4) % 320);
                    const op =
                      Math.max(0.08, 1 - (rr - 65) / 320) *
                      0.85 *
                      clamp01((rr - 65) / 45);
                    return (
                      <ellipse
                        key={k}
                        cx={960}
                        cy={555}
                        rx={rr * 1.65}
                        ry={rr * 0.56}
                        fill="none"
                        stroke={k % 2 === 0 ? C.cyan : "#a07cff"}
                        strokeWidth={3.5}
                        opacity={op}
                      />
                    );
                  })}
                  <circle cx={960} cy={555} r={14} fill="#ffffff" style={{ filter: svgGlow(C.cyan, 14) }} />
                  <BadgeBox
                    x={960}
                    y={875}
                    text="ATOMS BLUR INTO POND RIPPLES"
                    color={C.cyan}
                    fontSize={28}
                    icon="check"
                    alpha={pondMorph}
                  />
                </g>
              )}
            </g>
          )}
        </svg>

        {b3Label1Alpha > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: b3Label1Alpha, pointerEvents: "none" }}>
            <MinimalLabel x={960} y={80} text="THE QUANTUM ESCAPE HATCH" color={C.cyan} size={36} />
          </div>
        )}
        {b3Label2Alpha > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: b3Label2Alpha, pointerEvents: "none" }}>
            <MinimalLabel x={960} y={80} text="STRETCHING MATTER WAVES" color="#9ef5ff" size={36} />
          </div>
        )}
      </StageBeat>

      {/* ===================== BEAT 4: 3-Body Density Catch -> Frost ===================== */}
      <StageBeat frame={frame} from={fCatch - 6} to={fCleverTrick - 4} fade={10}>
        <svg
          width={1920}
          height={1080}
          viewBox="0 0 1920 1080"
          style={{ position: "absolute", inset: 0 }}
        >
          {b4In > 0.01 && (
            <g opacity={b4In}>
              <rect
                x={260}
                y={205}
                width={1400}
                height={560}
                rx={28}
                fill="#071126"
                stroke={frostIn > 0.3 ? "#80e8ff" : "#3a568a"}
                strokeWidth={3}
              />

              {/* Crowded Air Molecules */}
              <g opacity={crowdAlpha}>
                {CROWD_ATOMS.map((a, idx) => {
                  const px = wrapBounce(a.x0 + frame * a.vx * 1.4, 310, 1610);
                  const py = wrapBounce(a.y0 + frame * a.vy * 1.4, 250, 720);
                  return <circle key={idx} cx={px} cy={py} r={14} fill={C.gold} />;
                })}
              </g>

              {packedBadge > 0.01 && (
                <g transform="translate(960, 855)" opacity={clamp01(packedBadge)}>
                  <rect
                    x={-410}
                    y={-32}
                    width={820}
                    height={64}
                    rx={32}
                    fill="#061026"
                    fillOpacity={0.94}
                    stroke={C.gold}
                    strokeWidth={2.5}
                    style={{ filter: svgGlow(C.gold, 7) }}
                  />
                  <text
                    x={0}
                    y={10}
                    textAnchor="middle"
                    fontFamily={MONO}
                    fontSize={25}
                    fontWeight={800}
                    letterSpacing={1.4}
                    fill={C.gold}
                  >
                    NORMAL AIR: ~2.5 × 10
                    <tspan fontSize="0.68em" baselineShift="super">
                      19
                    </tspan>
                    {" MOLECULES/cm³"}
                  </text>
                </g>
              )}

              {/* Central 3-Body Recombination Event */}
              {tripletConverge > 0.01 && (
                <g>
                  {/* Atom 1 & Atom 2 converge into bound dumbbell */}
                  <circle
                    cx={interpolate(tripletConverge, [0, 1], [670, 926], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })}
                    cy={interpolate(tripletConverge, [0, 1], [350, 485], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })}
                    r={22}
                    fill={moleculeBound > 0.3 ? C.cyan : C.gold}
                  />
                  <circle
                    cx={interpolate(tripletConverge, [0, 1], [720, 974], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })}
                    cy={interpolate(tripletConverge, [0, 1], [620, 485], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })}
                    r={22}
                    fill={moleculeBound > 0.3 ? C.cyan : C.gold}
                  />
                  {moleculeBound > 0.05 && (
                    <g opacity={moleculeBound}>
                      <line x1={926} y1={485} x2={974} y2={485} stroke="#ffffff" strokeWidth={8} />
                      <text x={950} y={555} textAnchor="middle" fontFamily={MONO} fontSize={22} fontWeight={800} fill={C.cyan}>
                        2 LOCK INTO MOLECULE
                      </text>
                    </g>
                  )}

                  {/* Atom 3 crashes and blasts away carrying kinetic heat */}
                  {(() => {
                    const a3x =
                      tripletConverge < 1
                        ? interpolate(tripletConverge, [0, 1], [1260, 1020], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })
                        : interpolate(thirdFly, [0, 1], [1020, 1460], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
                    const a3y =
                      tripletConverge < 1
                        ? interpolate(tripletConverge, [0, 1], [485, 485], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })
                        : interpolate(thirdFly, [0, 1], [485, 345], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
                    return (
                      <g>
                        <circle cx={a3x} cy={a3y} r={22} fill="#ff7355" />
                        {thirdFly > 0.22 && (
                          <g opacity={clamp01((thirdFly - 0.22) / 0.18)}>
                            <SvgArrow x1={1055} y1={470} x2={a3x - 32} y2={a3y + 12} color="#ff7355" width={4} head={12} />
                            <text x={1355} y={295} textAnchor="middle" fontFamily={MONO} fontSize={22} fontWeight={800} fill="#ff8f75">
                              3RD CARRIES HEAT AWAY
                            </text>
                          </g>
                        )}
                      </g>
                    );
                  })()}
                </g>
              )}

              {/* Ordinary Frost Needles along Chamber Corners */}
              {frostIn > 0.02 && (
                <g opacity={frostIn}>
                  {[
                    [290, 235, 1, 1],
                    [1630, 235, -1, 1],
                    [290, 735, 1, -1],
                    [1630, 735, -1, -1],
                  ].map(([cx, cy, sx, sy], k) => (
                    <g key={k} transform={`translate(${cx}, ${cy}) scale(${sx * frostIn}, ${sy * frostIn})`}>
                      <line x1={0} y1={0} x2={125} y2={85} stroke="#9ef6ff" strokeWidth={4} />
                      <line x1={55} y1={37} x2={95} y2={15} stroke="#9ef6ff" strokeWidth={3} />
                      <line x1={55} y1={37} x2={35} y2={82} stroke="#9ef6ff" strokeWidth={3} />
                    </g>
                  ))}
                  <BadgeBox
                    x={960}
                    y={855}
                    text="3-BODY CRASH → SOLID FROST"
                    color={C.red}
                    fontSize={28}
                    icon="cross"
                    alpha={frostIn}
                  />
                </g>
              )}
            </g>
          )}
        </svg>

        {b4LabelAlpha > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: b4LabelAlpha, pointerEvents: "none" }}>
            <MinimalLabel x={960} y={80} text="THE DENSITY CATCH" color={C.gold} size={36} />
          </div>
        )}
      </StageBeat>

      {/* ===================== BEAT 5: Vacuum Dilution -> Super-Wave -> Cliffhanger Gate ===================== */}
      <StageBeat frame={frame} from={fCleverTrick - 6} to={cue.len + 26} fade={10}>
        {vacBgAlpha > 0.01 && (
          <KineticIllustration
            src="boseeinstein/media/ch1-vacuum-waves.jpg"
            alpha={vacBgAlpha}
            progress={ramp(frame, fPumpOut, cue.len, 0, 1)}
            zoomFrom={1.0}
            zoomTo={1.08}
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
            <clipPath id="ch1_vac_clip">
              <rect x={260} y={205} width={1360} height={560} rx={28} />
            </clipPath>
          </defs>
          {/* Stage 5A-5B: Vacuum Chamber Pump-Out -> Overlapping Waves */}
          {s5AIn > 0.01 && (
            <g opacity={s5AIn}>
              <rect
                x={260}
                y={205}
                width={1360}
                height={560}
                rx={28}
                fill="#061229"
                fillOpacity={0.86}
                stroke={superWaveGlow > 0.3 ? C.cyan : "#355894"}
                strokeWidth={3}
                style={{ filter: superWaveGlow > 0.3 ? svgGlow(C.cyan, 10) : undefined }}
              />

              {/* Right Vacuum Exhaust Port */}
              {exhaustPortFade > 0.02 && (
                <g opacity={exhaustPortFade}>
                  <rect x={1605} y={405} width={115} height={160} rx={14} fill="#0b1d3d" stroke={C.cyan} strokeWidth={2.5} />
                  <SvgArrow x1={1545} y1={485} x2={1665} y2={485} color={C.cyan} width={4} head={12} />
                  <text x={1662} y={388} textAnchor="middle" fontFamily={MONO} fontSize={18} fontWeight={800} fill={C.cyan}>
                    PUMP
                  </text>
                </g>
              )}

              {/* Pumped-Out Molecules Streaming Right */}
              {pumpSweep < 0.98 && (
                <g opacity={1 - pumpSweep}>
                  {CROWD_ATOMS.slice(0, 18).map((a, idx) => {
                    const px = interpolate(pumpSweep, [0, 1], [a.x0, 1690], {
                      extrapolateLeft: "clamp",
                      extrapolateRight: "clamp",
                    });
                    const py = interpolate(pumpSweep, [0, 1], [a.y0, 485], {
                      extrapolateLeft: "clamp",
                      extrapolateRight: "clamp",
                    });
                    return <circle key={idx} cx={px} cy={py} r={10} fill={C.gold} opacity={0.8} />;
                  })}
                </g>
              )}

              {/* Rarefied Dashed Spacing Lines */}
              {suppressedBadge > 0.05 && overlapExpand < 0.8 && (
                <g opacity={suppressedBadge * (1 - overlapExpand)}>
                  <line
                    x1={470}
                    y1={365}
                    x2={960}
                    y2={315}
                    stroke="#63b8ff"
                    strokeWidth={2}
                    strokeDasharray="8 8"
                    strokeDashoffset={-(frame * 0.7)}
                  />
                  <line
                    x1={960}
                    y1={315}
                    x2={1410}
                    y2={385}
                    stroke="#63b8ff"
                    strokeWidth={2}
                    strokeDasharray="8 8"
                    strokeDashoffset={-(frame * 0.7)}
                  />
                  <line
                    x1={690}
                    y1={635}
                    x2={1245}
                    y2={625}
                    stroke="#63b8ff"
                    strokeWidth={2}
                    strokeDasharray="8 8"
                    strokeDashoffset={-(frame * 0.7)}
                  />
                </g>
              )}

              {/* 5 Ultra-Sparse Surviving Atoms -> Overlapping Matter Waves (clipped inside chamber) */}
              <g clipPath="url(#ch1_vac_clip)">
                {SPARSE_ATOMS.map((a, idx) => {
                  const px = a.x + Math.sin(frame * 0.04 + a.ph) * 14;
                  const py = a.y + Math.cos(frame * 0.045 + a.ph) * 10;
                  return (
                    <g key={idx}>
                      {suppressedBadge > 0.05 && waveExpand < 0.25 && (
                        <circle
                          cx={px}
                          cy={py}
                          r={22 + Math.sin(frame * 0.1 + a.ph) * 4}
                          fill="none"
                          stroke={C.cyan}
                          strokeOpacity={0.28 * suppressedBadge * (1 - waveExpand * 4)}
                          strokeWidth={1.8}
                        />
                      )}
                      {waveExpand > 0.02 && (
                        <g opacity={clamp01(waveExpand * 2.4)}>
                          {[1, 2, 3, 4].map((ring) => {
                            const rr = (45 + ring * 68) * waveExpand;
                            return (
                              <circle
                                key={ring}
                                cx={px}
                                cy={py}
                                r={rr}
                                fill="none"
                                stroke={ring % 2 === 0 ? "#a07cff" : C.cyan}
                                strokeWidth={2.5}
                                strokeOpacity={Math.max(0.16, 0.72 - ring * 0.14)}
                              />
                            );
                          })}
                        </g>
                      )}
                      <circle
                        cx={px}
                        cy={py}
                        r={13}
                        fill={overlapExpand > 0.4 ? "#b8fbff" : C.cyan}
                        style={{ filter: svgGlow(C.cyan, 10) }}
                      />
                    </g>
                  );
                })}
              </g>

              <BadgeBox
                x={960}
                y={855}
                text="100,000× THINNER THAN AIR"
                color={C.cyan}
                fontSize={30}
                alpha={thinnerBadge}
              />
              <BadgeBox
                x={960}
                y={855}
                text="3-BODY CRASHES SUPPRESSED"
                color={C.green}
                fontSize={28}
                icon="check"
                alpha={suppressedBadge}
              />
              <BadgeBox
                x={960}
                y={855}
                text="FRAGILE GASEOUS SUPER-WAVE"
                color={C.cyan}
                fontSize={28}
                icon="check"
                alpha={superWaveGlow}
              />
            </g>
          )}

          {/* Stage 5C: Quantum Doorway Cliffhanger ("Not every atom is allowed") */}
          {gateIn > 0.01 && (
            <g opacity={gateIn}>
              <rect
                x={420}
                y={220}
                width={1080}
                height={540}
                rx={28}
                fill="#071229"
                fillOpacity={0.94}
                stroke="#4a6ca8"
                strokeWidth={2.5}
              />
              {/* Quantum Threshold Gate */}
              <line x1={960} y1={255} x2={960} y2={725} stroke={C.cyan} strokeWidth={5} strokeDasharray="12 8" />
              <rect x={855} y={240} width={210} height={42} rx={12} fill="#0a2042" stroke={C.cyan} strokeWidth={2} />
              <text x={960} y={268} textAnchor="middle" fontFamily={MONO} fontSize={18} fontWeight={800} fill={C.cyan}>
                QUANTUM GATE
              </text>

              {/* Top Lane: Cyan Atom Enters Cleanly */}
              {(() => {
                const gateCheckAlpha = clamp01((gatePass - 0.5) / 0.22);
                return (
                  <>
                    <circle
                      cx={interpolate(gatePass, [0, 1], [590, 1300], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })}
                      cy={395}
                      r={22}
                      fill={C.cyan}
                      style={{ filter: svgGlow(C.cyan, 10) }}
                    />
                    <SvgCheck x={960} y={340} size={34} color={C.green} alpha={gateCheckAlpha} />
                    <text
                      x={1300}
                      y={448}
                      textAnchor="middle"
                      fontFamily={MONO}
                      fontSize={20}
                      fontWeight={800}
                      fill={C.green}
                      opacity={gateCheckAlpha}
                    >
                      CAN JOIN WAVE
                    </text>
                  </>
                );
              })()}

              {/* Bottom Lane: Gold Atom Blocked */}
              {(() => {
                const bx =
                  gateBounce < 0.5
                    ? interpolate(gateBounce, [0, 0.5], [590, 912], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })
                    : interpolate(gateBounce, [0.5, 1], [912, 680], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
                return (
                  <g>
                    <circle cx={bx} cy={595} r={22} fill={C.gold} />
                    <SvgCross x={960} y={595} size={36} color={C.red} alpha={gateLockBadge} />
                    <text x={680} y={655} textAnchor="middle" fontFamily={MONO} fontSize={20} fontWeight={800} fill={C.red} opacity={gateLockBadge}>
                      BLOCKED
                    </text>
                  </g>
                );
              })()}

              <BadgeBox
                x={960}
                y={855}
                text="WHO GETS TO JOIN THE CROWD?"
                color={C.gold}
                fontSize={28}
                icon="lock"
                alpha={gateLockBadge}
              />
            </g>
          )}
        </svg>

        {b5Label1Alpha > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: b5Label1Alpha, pointerEvents: "none" }}>
            <MinimalLabel x={960} y={80} text="THE VACUUM ESCAPE TRICK" color={C.cyan} size={36} />
          </div>
        )}
        {b5Label2Alpha > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: b5Label2Alpha, pointerEvents: "none" }}>
            <MinimalLabel x={960} y={80} text="OVERLAPPING MATTER WAVES" color="#a8ffff" size={36} />
          </div>
        )}
        {b5Label3Alpha > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: b5Label3Alpha, pointerEvents: "none" }}>
            <MinimalLabel x={960} y={80} text="ONE FINAL RULE" color={C.gold} size={36} />
          </div>
        )}
      </StageBeat>
    </AbsoluteFill>
  );
};
