import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { C, INTER, MONO, svgGlow } from "../FiveHundredMileEmail/theme";
import { LikePromptToast, MinimalLabel } from "../CosmicSpeedLimit/ui";
import { makePlasmaCue } from "./timing";
import {
  BadgeBox,
  FactModelPill,
  KineticIllustration,
  StageBeat,
  SvgArrow,
  SvgCheck,
  SvgCross,
  clamp01,
  easeOutCubic,
  ramp,
} from "../SolarDarkMatter/visuals";

const cue = makePlasmaCue("ch2");

// 28 deterministic particles across the Beat 1D long-range network (bounded inside [240..1680, 210..860])
const NET_NODES = Array.from({ length: 28 }, (_, i) => {
  const cols = 7;
  const gx = i % cols;
  const gy = Math.floor(i / cols);
  return {
    bx: 310 + gx * 215 + ((i * 53) % 45) - 22,
    by: 245 + gy * 185 + ((i * 37) % 38) - 19,
    ax: 22 + (i % 5) * 6,
    ay: 18 + ((i * 3) % 5) * 5,
    fx: 0.021 + (i % 4) * 0.005,
    fy: 0.017 + ((i + 2) % 4) * 0.005,
    ph: i * 1.37,
    charge: i % 2 === 0 ? -1 : 1,
  };
});

// 7 x 4 = 28 evenly spaced crowded-room grid (inside [490..1430, 255..725])
const ROOM_GRID = Array.from({ length: 28 }, (_, i) => {
  const gx = i % 7;
  const gy = Math.floor(i / 7);
  const bx = 520 + gx * 146;
  const by = 275 + gy * 145;
  const isElectron = i % 2 === 0;
  // Angle & distance around center intruder (960, 500) for close-in electron shielding huddle
  const dx = bx - 960;
  const dy = by - 500;
  const dist = Math.max(1, Math.hypot(dx, dy));
  const ang = Math.atan2(dy, dx);
  const huddleR = 68 + (i % 4) * 16;
  const tx = 960 + Math.cos(ang + (i % 3) * 0.14) * huddleR;
  const ty = 500 + Math.sin(ang + (i % 3) * 0.14) * huddleR;
  return { bx, by, tx, ty, dist, ang, isElectron, idx: i };
});

// 18 internal active charges inside Beat 2B magnifying lens at (1360, 520)
const LENS_PARTICLES = Array.from({ length: 18 }, (_, i) => ({
  baseR: 32 + (i % 6) * 25,
  spd: (i % 2 === 0 ? 0.036 : -0.022) + (i % 3) * 0.007,
  ph: i * 0.92,
  wobR: 12 + (i % 4) * 6,
  isElec: i % 2 === 0,
}));

// 36 stadium fan positions across 4 curved parabolic tiers in Beat 3B
const STADIUM_TIERS = [0, 1, 2, 3];
const STADIUM_COLS = Array.from({ length: 34 }, (_, i) => i);

export const Chapter2Swarm: React.FC = () => {
  const frame = useCurrentFrame();

  // Strictly monotonic ch2 cues verified against public/plasma/words.json
  const fNotice = Math.max(18, cue("how particles notice each other", -0.18));
  const fBilliard = Math.max(fNotice + 55, cue("Think back to our billiard table", -0.18));
  const fTouchOnly = Math.max(fBilliard + 90, cue("forces are touch-only", -0.15));
  const fMmApart = Math.max(fTouchOnly + 80, cue("a millimeter apart", -0.15));
  const fPhysHit = Math.max(fMmApart + 90, cue("physically hit", -0.15));

  const fBreakFree = Math.max(fPhysHit + 35, cue("Break the electrons free", -0.18));
  const fNegElec = Math.max(fBreakFree + 100, cue("Every free electron is negative", -0.15));
  const fPosIon = Math.max(fNegElec + 45, cue("Every bare ion is positive", -0.15));
  const fNoTouch = Math.max(fPosIon + 85, cue("do not need to touch", -0.15));
  const fOppPull = Math.max(fNoTouch + 85, cue("Opposite charges pull across empty space", -0.15));
  const fMatchPush = Math.max(fOppPull + 65, cue("Matching charges push across empty space", -0.15));

  const fThousands = Math.max(fMatchPush + 140, cue("thousands of distant neighbors", -0.18));
  const fThreeBeh = Math.max(fThousands + 110, cue("three behaviors neutral gas can never match", -0.18));

  const fShielding = Math.max(fThreeBeh + 90, cue("First is shielding", -0.18));
  const fCrowdedRoom = Math.max(fShielding + 60, cue("crowded room full of people", -0.18));
  const fDropPos = Math.max(fCrowdedRoom + 140, cue("extra positive charge right in the middle", -0.18));
  const fRushIn = Math.max(fDropPos + 100, cue("fast negative electrons rush in", -0.18));
  const fTightHuddle = Math.max(fRushIn + 80, cue("packing into a tight huddle", -0.15));
  const fDebye = Math.max(fTightHuddle + 115, cue("called the Debye length", -0.18));
  const fPullDisappear = Math.max(fDebye + 45, cue("extra charge's pull disappears", -0.15));
  const fCloaked = Math.max(fPullDisappear + 100, cue("cloaked it completely", -0.15));
  const fZoomOut = Math.max(fCloaked + 40, cue("Zoom out past that bubble", -0.18));
  const fQuasi = Math.max(fZoomOut + 170, cue("called quasineutral", -0.18));
  const fAliveInside = Math.max(fQuasi + 55, cue("alive with free charges inside", -0.15));

  const fSecond = Math.max(fAliveInside + 70, cue("Second: moving as one", -0.18));
  const fNudge = Math.max(fSecond + 75, cue("Nudge a patch of electrons", -0.18));
  const fYankBack = Math.max(fNudge + 65, cue("Heavy positive ions left behind yank them back", -0.18));
  const fOvershoot = Math.max(fYankBack + 85, cue("They overshoot, bounce again", -0.15));
  const fRipple = Math.max(fOvershoot + 50, cue("ripple sweeps through the whole swarm", -0.18));
  const fStadium = Math.max(fRipple + 120, cue("eighty thousand fans doing a wave", -0.18));

  const fThird = Math.max(fStadium + 100, cue("Third: extraordinary conductivity", -0.18));
  const fDryAir = Math.max(fThird + 75, cue("Dry air blocks electricity", -0.18));
  const fBetterCopper = Math.max(fDryAir + 115, cue("carries current even better than copper", -0.18));
  const fBuildMag = Math.max(fBetterCopper + 105, cue("build magnetic fields", -0.18));
  const fThreads = Math.max(fBuildMag + 75, cue("glowing threads and sheets", -0.18));

  const fPauseLand = Math.max(fThreads + 60, cue("Pause and let that land", -0.18));
  const fNotHotGas = Math.max(fPauseLand + 75, cue("did not just make hotter gas", -0.15));
  const fBlindBalls = Math.max(fNotHotGas + 70, cue("blind billiard balls", -0.18));
  const fShieldsSelf = Math.max(fBlindBalls + 95, cue("shields itself", -0.12));
  const fRipplesOne = Math.max(fShieldsSelf + 35, cue("ripples as one", -0.12));
  const fConductsMetal = Math.max(fRipplesOne + 25, cue("conducts like metal", -0.12));

  const fPlasmaClick = Math.max(fConductsMetal + 70, cue("made plasma click for you", -0.15));
  const fTakeSecLike = Math.max(fPlasmaClick + 35, cue("take a second to hit the like button", -0.15));
  const fHitLike = Math.max(fTakeSecLike + 12, cue("hit the like button", -0.1));
  const fCuriousMinds = Math.max(fHitLike + 95, cue("reach more curious minds", -0.15));

  const fRealTest = Math.max(fCuriousMinds + 85, cue("real test for plasma", -0.18));
  const fBothTwists = Math.max(fRealTest + 32, cue("solve both twists from the start", -0.15));
  const fCandleTwist = Math.max(fBothTwists + 60, cue("Why isn't a candle flame plasma", -0.18));
  const fNeonTwist = Math.max(fCandleTwist + 65, cue("how can a cool glass sign be", -0.18));

  // ---------------- BEAT 1 ANIMATION PROGRESS ----------------
  const b1AOut = ramp(frame, fBilliard - 12, fBilliard, 1, 0);
  const fairQIn = easeOutCubic(ramp(frame, 4, 24, 0, 1));
  const fairQLift = easeOutCubic(ramp(frame, fNotice, fNotice + 22, 0, 1));
  const shiftCardIn = easeOutCubic(ramp(frame, fNotice + 4, fNotice + 24, 0, 1));

  const b1BOut = ramp(frame, fBreakFree - 12, fBreakFree, 1, 0);
  const tableIn = easeOutCubic(ramp(frame, fBilliard, fBilliard + 22, 0, 1));
  const touchBadgeIn = easeOutCubic(ramp(frame, fTouchOnly, fTouchOnly + 18, 0, 1));
  const mmCaliperAlpha = ramp(frame, fMmApart, fMmApart + 16, 0, 1) * ramp(frame, fPhysHit - 8, fPhysHit + 4, 1, 0);
  const b1Approach = easeOutCubic(ramp(frame, fMmApart, fPhysHit, 0, 1));
  const b1Rebound = easeOutCubic(ramp(frame, fPhysHit, fBreakFree - 8, 0, 1));
  const b1CrashFlash = ramp(frame, fPhysHit - 2, fPhysHit + 5, 0, 1) * ramp(frame, fPhysHit + 8, fPhysHit + 34, 1, 0);
  const b1BLabelAlpha = ramp(frame, fBilliard + 4, fBilliard + 20, 0, 1) * ramp(frame, fBreakFree - 12, fBreakFree, 1, 0);

  const b1CStage1Out = ramp(frame, fOppPull - 10, fOppPull + 2, 1, 0);
  const breakSplit = easeOutCubic(ramp(frame, fBreakFree, fBreakFree + 26, 0, 1));
  const negElecIn = easeOutCubic(ramp(frame, fNegElec, fNegElec + 18, 0, 1));
  const posIonIn = easeOutCubic(ramp(frame, fPosIon, fPosIon + 18, 0, 1));
  const noTouchWaves = easeOutCubic(ramp(frame, fNoTouch, fNoTouch + 24, 0, 1));

  const b1CStage2In = easeOutCubic(ramp(frame, fOppPull, fOppPull + 20, 0, 1));
  const pullSlideLeft = easeOutCubic(ramp(frame, fMatchPush, fMatchPush + 24, 0, 1));
  const pushCardIn = easeOutCubic(ramp(frame, fMatchPush + 4, fMatchPush + 22, 0, 1));
  const pullMotion = easeOutCubic(ramp(frame, fOppPull + 8, fOppPull + 62, 0, 1));
  const pushMotion = easeOutCubic(ramp(frame, fMatchPush + 8, fMatchPush + 64, 0, 1));
  const b1COut = ramp(frame, fThousands - 12, fThousands, 1, 0);
  const b1CLabelAlpha = ramp(frame, fBreakFree + 4, fBreakFree + 20, 0, 1) * ramp(frame, fThousands - 12, fThousands, 1, 0);

  const netBgAlpha = ramp(frame, fThousands, fThousands + 28, 0, 0.42);
  const netEnter = easeOutCubic(ramp(frame, fThousands, fThousands + 24, 0, 1));
  const threeBehIn = easeOutCubic(ramp(frame, fThreeBeh, fThreeBeh + 24, 0, 1));
  const b1DLabelAlpha = ramp(frame, fThousands + 4, fThousands + 20, 0, 1) * ramp(frame, fShielding - 12, fShielding, 1, 0);

  // ---------------- BEAT 2 ANIMATION PROGRESS ----------------
  const s2AOut = ramp(frame, fZoomOut - 12, fZoomOut, 1, 0);
  const roomIn = easeOutCubic(ramp(frame, fCrowdedRoom, fCrowdedRoom + 24, 0, 1));
  const dropPosP = easeOutCubic(ramp(frame, fDropPos, fDropPos + 22, 0, 1));
  const rushInP = easeOutCubic(ramp(frame, fRushIn, fTightHuddle + 20, 0, 1));
  const debyeRingIn = easeOutCubic(ramp(frame, fDebye, fDebye + 20, 0, 1));
  const factPill2Alpha = ramp(frame, fDebye, fDebye + 18, 0, 1) * s2AOut;
  const cloakDim = ramp(frame, fPullDisappear, fCloaked + 18, 1, 0);
  const cloakedBadgeIn = easeOutCubic(ramp(frame, fCloaked, fCloaked + 20, 0, 1));
  const b2ALabelAlpha = ramp(frame, fShielding + 4, fShielding + 20, 0, 1) * s2AOut;

  const s2BIn = easeOutCubic(ramp(frame, fZoomOut, fZoomOut + 26, 0, 1));
  const quasiTagIn = easeOutCubic(ramp(frame, fQuasi, fQuasi + 20, 0, 1));
  const aliveLensIn = easeOutCubic(ramp(frame, fAliveInside, fAliveInside + 22, 0, 1));
  const b2BLabelAlpha = ramp(frame, fZoomOut + 4, fZoomOut + 20, 0, 1) * ramp(frame, fSecond - 12, fSecond, 1, 0);

  // ---------------- BEAT 3 ANIMATION PROGRESS ----------------
  const s3AOut = ramp(frame, fStadium - 12, fStadium, 1, 0);
  const ionsRowIn = easeOutCubic(ramp(frame, fSecond, fSecond + 22, 0, 1));
  const nudgeP = easeOutCubic(ramp(frame, fNudge, fNudge + 24, 0, 1)) * ramp(frame, fOvershoot - 4, fOvershoot + 6, 1, 0);
  const yankP = ramp(frame, fYankBack, fYankBack + 20, 0, 1) * ramp(frame, fOvershoot - 4, fOvershoot + 6, 1, 0);
  const waveAmp = easeOutCubic(ramp(frame, fOvershoot, fRipple + 24, 0, 1));
  const rippleBadgeIn = easeOutCubic(ramp(frame, fRipple, fRipple + 20, 0, 1));
  const b3ALabelAlpha = ramp(frame, fSecond + 4, fSecond + 20, 0, 1) * s3AOut;

  const stadiumBgAlpha = ramp(frame, fStadium, fStadium + 26, 0, 0.48);
  const stadiumContrastIn = easeOutCubic(ramp(frame, fStadium, fStadium + 22, 0, 1));
  const b3BLabelAlpha = ramp(frame, fStadium + 4, fStadium + 20, 0, 1) * ramp(frame, fThird - 12, fThird, 1, 0);

  // ---------------- BEAT 4 ANIMATION PROGRESS ----------------
  const s4AOut = ramp(frame, fBuildMag - 12, fBuildMag, 1, 0);
  const dryAirIn = easeOutCubic(ramp(frame, fDryAir, fDryAir + 22, 0, 1));
  const splitCond = easeOutCubic(ramp(frame, fBetterCopper, fBetterCopper + 24, 0, 1));
  const copperMeter = easeOutCubic(ramp(frame, fBetterCopper + 12, fBetterCopper + 48, 0, 1));
  const b4ALabelAlpha = ramp(frame, fThird + 4, fThird + 20, 0, 1) * s4AOut;

  const filBgAlpha = ramp(frame, fBuildMag, fBuildMag + 26, 0, 0.46);
  const magLoopsIn = easeOutCubic(ramp(frame, fBuildMag, fBuildMag + 24, 0, 1));
  const threadsMorph = easeOutCubic(ramp(frame, fThreads, fThreads + 26, 0, 1));
  const b4BLabelAlpha = ramp(frame, fBuildMag + 4, fBuildMag + 20, 0, 1) * ramp(frame, fPauseLand - 12, fPauseLand, 1, 0);

  // ---------------- BEAT 5 ANIMATION PROGRESS ----------------
  const s5AOut = ramp(frame, fBlindBalls - 12, fBlindBalls, 1, 0);
  const pause5In = easeOutCubic(ramp(frame, fPauseLand, fPauseLand + 20, 0, 1));
  const pause5Lift = easeOutCubic(ramp(frame, fNotHotGas, fNotHotGas + 22, 0, 1));
  const notHotCardIn = easeOutCubic(ramp(frame, fNotHotGas + 4, fNotHotGas + 22, 0, 1));

  const s5BIn = easeOutCubic(ramp(frame, fBlindBalls, fBlindBalls + 22, 0, 1));
  const chkShield = easeOutCubic(ramp(frame, fShieldsSelf, fShieldsSelf + 16, 0, 1));
  const chkRipple = easeOutCubic(ramp(frame, fRipplesOne, fRipplesOne + 16, 0, 1));
  const chkConduct = easeOutCubic(ramp(frame, fConductsMetal, fConductsMetal + 16, 0, 1));
  const likeClickGlow = ramp(frame, fHitLike, fHitLike + 20, 0, 1) * ramp(frame, fCuriousMinds, fRealTest - 10, 1, 0);
  const b5BLabelAlpha = ramp(frame, fBlindBalls + 4, fBlindBalls + 20, 0, 1) * ramp(frame, fRealTest - 12, fRealTest, 1, 0);

  // ---------------- BEAT 6 ANIMATION PROGRESS ----------------
  const b6LabelAlpha = ramp(frame, fRealTest + 4, fRealTest + 20, 0, 1);
  const bridgePillIn = easeOutCubic(ramp(frame, fBothTwists, fBothTwists + 20, 0, 1));
  const candleIn = easeOutCubic(ramp(frame, fCandleTwist, fCandleTwist + 20, 0, 1));
  const twistSplit = easeOutCubic(ramp(frame, fNeonTwist, fNeonTwist + 24, 0, 1));
  const neonIn = easeOutCubic(ramp(frame, fNeonTwist + 4, fNeonTwist + 22, 0, 1));

  return (
    <AbsoluteFill>
      {/* ===================== BEAT 1: Touch-Only vs Long-Range Forces ===================== */}
      <StageBeat frame={frame} from={0} to={fShielding - 6} fade={10}>
        {/* Sub-beat 1D background photo strictly gated to fThousands */}
        <KineticIllustration
          src="plasma/media/ch2-elastic-network.jpg"
          alpha={netBgAlpha}
          zoomFrom={1.0}
          zoomTo={1.08}
          progress={clamp01((frame - fThousands) / Math.max(1, fShielding - fThousands))}
          tintOpacity={0.34}
        />

        <svg
          width={1920}
          height={1080}
          viewBox="0 0 1920 1080"
          style={{ position: "absolute", inset: 0 }}
        >
          <defs>
            <radialGradient id="ch2_b1_elec" gradientUnits="userSpaceOnUse" cx={0} cy={0} r={26}>
              <stop offset="0%" stopColor="#d8fbff" />
              <stop offset="55%" stopColor={C.cyan} />
              <stop offset="100%" stopColor="#085e8c" />
            </radialGradient>
            <radialGradient id="ch2_b1_ion" gradientUnits="userSpaceOnUse" cx={0} cy={0} r={44}>
              <stop offset="0%" stopColor="#ffe4fb" />
              <stop offset="55%" stopColor="#ff68e8" />
              <stop offset="100%" stopColor="#72116e" />
            </radialGradient>
            <linearGradient id="ch2_b1_table" gradientUnits="userSpaceOnUse" x1={440} y1={260} x2={1480} y2={800}>
              <stop offset="0%" stopColor="#091a38" />
              <stop offset="100%" stopColor="#050c1d" />
            </linearGradient>
          </defs>

          {/* 1A: Intro Question -> Notice Shift */}
          {b1AOut > 0.01 && (
            <g opacity={b1AOut}>
              <g
                opacity={fairQIn}
                transform={`translate(960, ${interpolate(fairQLift, [0, 1], [520, 345]).toFixed(1)})`}
              >
                <rect x={-265} y={-40} width={530} height={80} rx={40} fill="#08142e" stroke={C.cyan} strokeWidth={2.5} style={{ filter: svgGlow(C.cyan, 8) }} />
                <text x={0} y={10} textAnchor="middle" fontFamily={MONO} fontSize={26} fontWeight={800} letterSpacing={2.2} fill={C.cyan}>
                  IT IS A FAIR QUESTION
                </text>
              </g>

              {shiftCardIn > 0.01 && (
                <g opacity={shiftCardIn} transform="translate(960, 610)">
                  <rect x={-520} y={-110} width={1040} height={220} rx={26} fill="#071128" stroke={C.gold} strokeWidth={3} style={{ filter: svgGlow(C.gold, 12) }} />
                  <text x={0} y={-32} textAnchor="middle" fontFamily={MONO} fontSize={24} fontWeight={800} letterSpacing={2.8} fill={C.gold}>
                    ONE SIMPLE SHIFT
                  </text>
                  <text x={0} y={38} textAnchor="middle" fontFamily={INTER} fontSize={46} fontWeight={800} fill="#ffffff">
                    How particles notice each other
                  </text>
                </g>
              )}
            </g>
          )}

          {/* 1B: Neutral Gas Touch-Only Billiard Table */}
          {tableIn > 0.01 && b1BOut > 0.01 && (
            <g opacity={tableIn * b1BOut}>
              <rect x={440} y={260} width={1040} height={520} rx={30} fill="url(#ch2_b1_table)" stroke="#2d5aa8" strokeWidth={4} />
              <rect x={464} y={284} width={992} height={472} rx={20} fill="none" stroke="#183264" strokeWidth={2} />

              {/* Left & Right intact neutral air molecules converging and bouncing */}
              {(() => {
                const startSep = 250;
                const hitSep = 54;
                const bounceOut = 185 * b1Rebound;
                const xOff = startSep - (startSep - hitSep) * b1Approach + bounceOut;
                const xL = 960 - xOff;
                const xR = 960 + xOff;
                return (
                  <g>
                    {/* 1 mm distance caliper */}
                    {mmCaliperAlpha > 0.01 && (
                      <g opacity={mmCaliperAlpha}>
                        <line x1={xL + 58} y1={420} x2={xR - 58} y2={420} stroke={C.gold} strokeWidth={2.5} strokeDasharray="8 7" />
                        <line x1={xL + 58} y1={405} x2={xL + 58} y2={435} stroke={C.gold} strokeWidth={2.5} />
                        <line x1={xR - 58} y1={405} x2={xR - 58} y2={435} stroke={C.gold} strokeWidth={2.5} />
                        <rect x={820} y={362} width={280} height={40} rx={20} fill="#061026" stroke={C.gold} strokeWidth={1.8} />
                        <text x={960} y={388} textAnchor="middle" fontFamily={MONO} fontSize={19} fontWeight={800} fill={C.gold}>
                          1 mm APART // BLIND
                        </text>
                      </g>
                    )}

                    {/* Left Neutral Air Molecule */}
                    <g transform={`translate(${xL.toFixed(1)}, 525)`}>
                      <circle r={52} fill="#16305c" stroke="#7eb6ff" strokeWidth={3.5} />
                      <circle r={12} fill="#ffd066" />
                      <text y={82} textAnchor="middle" fontFamily={MONO} fontSize={18} fontWeight={700} fill="#b8d6ff">
                        NEUTRAL AIR
                      </text>
                    </g>

                    {/* Right Neutral Air Molecule */}
                    <g transform={`translate(${xR.toFixed(1)}, 525)`}>
                      <circle r={52} fill="#16305c" stroke="#7eb6ff" strokeWidth={3.5} />
                      <circle r={12} fill="#ffd066" />
                      <text y={82} textAnchor="middle" fontFamily={MONO} fontSize={18} fontWeight={700} fill="#b8d6ff">
                        NEUTRAL AIR
                      </text>
                    </g>

                    {/* Hard impact starburst right on contact */}
                    {b1CrashFlash > 0.01 && (
                      <g transform="translate(960, 525)" opacity={b1CrashFlash}>
                        <circle r={32 + (1 - b1CrashFlash) * 70} fill="none" stroke={C.gold} strokeWidth={5} style={{ filter: svgGlow(C.gold, 10) }} />
                        <text y={-80} textAnchor="middle" fontFamily={MONO} fontSize={24} fontWeight={800} fill={C.gold}>
                          BOUNCE!
                        </text>
                      </g>
                    )}
                  </g>
                );
              })()}

              <BadgeBox
                x={960}
                y={868}
                text="FORCES ARE TOUCH-ONLY UNTIL CONTACT"
                color={C.gold}
                fontSize={24}
                alpha={touchBadgeIn}
              />
            </g>
          )}

          {/* 1C: Electrons Break Free -> Long-Range Pull & Push */}
          {breakSplit > 0.01 && b1COut > 0.01 && (
            <g opacity={b1COut}>
              {/* Stage 1: Free Electron (-) vs Bare Ion (+) feeling across gap */}
              {b1CStage1Out > 0.01 && (
                <g opacity={b1CStage1Out}>
                  {/* No-contact concentric waves across vacuum */}
                  {noTouchWaves > 0.01 && (
                    <g opacity={noTouchWaves}>
                      {[0, 1, 2, 3].map((k) => {
                        const t = ((frame * 0.025 + k * 0.25) % 1);
                        const rx = 60 + t * 240;
                        return (
                          <g key={k} opacity={(1 - t) * 0.65}>
                            <circle cx={680} cy={465} r={rx} fill="none" stroke="#ff68e8" strokeWidth={2.5} strokeDasharray="10 10" />
                            <circle cx={1240} cy={465} r={rx} fill="none" stroke={C.cyan} strokeWidth={2.5} strokeDasharray="10 10" />
                          </g>
                        );
                      })}
                      <BadgeBox x={960} y={700} text="CHARGES FEEL ACROSS EMPTY SPACE" color={C.cyan} fontSize={24} alpha={noTouchWaves} />
                    </g>
                  )}

                  {/* Heavy Bare Ion (+) on Left */}
                  <g
                    opacity={Math.max(breakSplit * 0.4, posIonIn)}
                    transform={`translate(${(960 - 280 * breakSplit).toFixed(1)}, 465)`}
                  >
                    <circle r={44} fill="url(#ch2_b1_ion)" style={{ filter: svgGlow("#ff68e8", 12) }} />
                    <path d="M -14,0 L 14,0 M 0,-14 L 0,14" stroke="#ffffff" strokeWidth={5} strokeLinecap="round" />
                    {posIonIn > 0.01 && (
                      <g opacity={posIonIn}>
                        <text y={84} textAnchor="middle" fontFamily={MONO} fontSize={22} fontWeight={800} fill="#ff8cf0">
                          BARE ION (+)
                        </text>
                        <text y={114} textAnchor="middle" fontFamily={INTER} fontSize={19} fontWeight={600} fill="#d6d0ff">
                          Positive charge
                        </text>
                      </g>
                    )}
                  </g>

                  {/* Fast Free Electron (-) on Right */}
                  <g
                    opacity={Math.max(breakSplit * 0.4, negElecIn)}
                    transform={`translate(${(960 + 280 * breakSplit).toFixed(1)}, 465)`}
                  >
                    <circle r={26} fill="url(#ch2_b1_elec)" style={{ filter: svgGlow(C.cyan, 12) }} />
                    <path d="M -10,0 L 10,0" stroke="#041226" strokeWidth={4.5} strokeLinecap="round" />
                    {negElecIn > 0.01 && (
                      <g opacity={negElecIn}>
                        <text y={68} textAnchor="middle" fontFamily={MONO} fontSize={22} fontWeight={800} fill={C.cyan}>
                          FREE ELECTRON (-)
                        </text>
                        <text y={98} textAnchor="middle" fontFamily={INTER} fontSize={19} fontWeight={600} fill="#c4f6ff">
                          Negative charge
                        </text>
                      </g>
                    )}
                  </g>
                </g>
              )}

              {/* Stage 2: Paired Pull (Left) & Push (Right) */}
              {b1CStage2In > 0.01 && (
                <g opacity={b1CStage2In}>
                  {/* Card 1: Opposite Charges Pull (enters centered, glides left on MatchPush) */}
                  <g transform={`translate(${interpolate(pullSlideLeft, [0, 1], [960, 560]).toFixed(1)}, 530)`}>
                    <rect x={-340} y={-220} width={680} height={440} rx={26} fill="#07122c" stroke={C.cyan} strokeWidth={2.8} style={{ filter: svgGlow(C.cyan, 10) }} />
                    <text x={0} y={-152} textAnchor="middle" fontFamily={MONO} fontSize={25} fontWeight={800} letterSpacing={1.4} fill={C.cyan}>
                      OPPOSITE CHARGES PULL
                    </text>

                    {/* + and - pulling inward along curved field lines */}
                    {(() => {
                      const d = 170 - pullMotion * 88 + Math.sin(frame * 0.07) * 6 * pullMotion;
                      return (
                        <g transform="translate(0, -10)">
                          <path d={`M ${(-d + 36).toFixed(1)},-24 Q 0,-75 ${(d - 30).toFixed(1)},-24`} fill="none" stroke={C.gold} strokeWidth={2.4} strokeDasharray="6 6" opacity={0.75} />
                          <path d={`M ${(-d + 36).toFixed(1)},24 Q 0,75 ${(d - 30).toFixed(1)},24`} fill="none" stroke={C.gold} strokeWidth={2.4} strokeDasharray="6 6" opacity={0.75} />
                          <SvgArrow x1={-d + 46} y1={0} x2={-22} y2={0} color={C.gold} width={3.5} head={10} />
                          <SvgArrow x1={d - 46} y1={0} x2={22} y2={0} color={C.gold} width={3.5} head={10} />
                          <g transform={`translate(${(-d).toFixed(1)}, 0)`}>
                            <circle r={34} fill="url(#ch2_b1_ion)" />
                            <path d="M -11,0 L 11,0 M 0,-11 L 0,11" stroke="#fff" strokeWidth={4} strokeLinecap="round" />
                          </g>
                          <g transform={`translate(${d.toFixed(1)}, 0)`}>
                            <circle r={24} fill="url(#ch2_b1_elec)" />
                            <path d="M -8,0 L 8,0" stroke="#041226" strokeWidth={3.8} strokeLinecap="round" />
                          </g>
                        </g>
                      );
                    })()}

                    <text x={0} y={145} textAnchor="middle" fontFamily={INTER} fontSize={24} fontWeight={600} fill="#dcecff">
                      Attract across empty space
                    </text>
                  </g>

                  {/* Card 2: Matching Charges Push (enters right on MatchPush) */}
                  {pushCardIn > 0.01 && (
                    <g opacity={pushCardIn} transform="translate(1360, 530)">
                      <rect x={-340} y={-220} width={680} height={440} rx={26} fill="#1a0924" stroke="#ff6b81" strokeWidth={2.8} style={{ filter: svgGlow("#ff6b81", 10) }} />
                      <text x={0} y={-152} textAnchor="middle" fontFamily={MONO} fontSize={25} fontWeight={800} letterSpacing={1.4} fill="#ff788d">
                        MATCHING CHARGES PUSH
                      </text>

                      {(() => {
                        const d = 64 + pushMotion * 118 + Math.sin(frame * 0.07) * 6 * pushMotion;
                        return (
                          <g transform="translate(0, -10)">
                            <path d={`M -18,-55 Q -26,0 -18,55`} fill="none" stroke="#ff788d" strokeWidth={2.5} strokeDasharray="6 6" opacity={0.75} />
                            <path d={`M 18,-55 Q 26,0 18,55`} fill="none" stroke="#ff788d" strokeWidth={2.5} strokeDasharray="6 6" opacity={0.75} />
                            <SvgArrow x1={-d + 28} y1={-56} x2={-d - 32} y2={-56} color="#ff788d" width={3.5} head={10} />
                            <SvgArrow x1={d - 28} y1={-56} x2={d + 32} y2={-56} color="#ff788d" width={3.5} head={10} />
                            <g transform={`translate(${(-d).toFixed(1)}, 0)`}>
                              <circle r={24} fill="url(#ch2_b1_elec)" />
                              <path d="M -8,0 L 8,0" stroke="#041226" strokeWidth={3.8} strokeLinecap="round" />
                            </g>
                            <g transform={`translate(${d.toFixed(1)}, 0)`}>
                              <circle r={24} fill="url(#ch2_b1_elec)" />
                              <path d="M -8,0 L 8,0" stroke="#041226" strokeWidth={3.8} strokeLinecap="round" />
                            </g>
                          </g>
                        );
                      })()}

                      <text x={0} y={145} textAnchor="middle" fontFamily={INTER} fontSize={24} fontWeight={600} fill="#ffe4ea">
                        Repel across empty space
                      </text>
                    </g>
                  )}
                </g>
              )}
            </g>
          )}

          {/* 1D: Long-Range Network -> 3 Behaviors Teaser */}
          {netEnter > 0.01 && (
            <g opacity={netEnter}>
              {(() => {
                const pos = NET_NODES.map((n) => ({
                  x: n.bx + Math.sin(frame * n.fx + n.ph) * n.ax,
                  y: n.by + Math.cos(frame * n.fy + n.ph) * n.ay,
                  c: n.charge,
                }));
                const netDim = 1 - threeBehIn * 0.58;
                return (
                  <g opacity={netDim}>
                    {/* Long-range tethers connecting nearby particles */}
                    {pos.map((a, idx) =>
                      pos.slice(idx + 1).map((b, j2) => {
                        const dist = Math.hypot(a.x - b.x, a.y - b.y);
                        if (dist > 315) return null;
                        const str = (1 - dist / 315) * 0.52;
                        const col = a.c === b.c ? "#ff788d" : C.cyan;
                        return (
                          <line
                            key={`${idx}_${j2}`}
                            x1={a.x.toFixed(1)}
                            y1={a.y.toFixed(1)}
                            x2={b.x.toFixed(1)}
                            y2={b.y.toFixed(1)}
                            stroke={col}
                            strokeWidth={1.6}
                            opacity={str}
                          />
                        );
                      }),
                    )}
                    {pos.map((p, idx) => (
                      <g key={idx} transform={`translate(${p.x.toFixed(1)}, ${p.y.toFixed(1)})`}>
                        <circle
                          r={p.c > 0 ? 15 : 10}
                          fill={p.c > 0 ? "#ff68e8" : C.cyan}
                          style={idx % 3 === 0 ? { filter: svgGlow(p.c > 0 ? "#ff68e8" : C.cyan, 6) } : undefined}
                        />
                        {p.c > 0 ? (
                          <path d="M -5,0 L 5,0 M 0,-5 L 0,5" stroke="#fff" strokeWidth={2.4} strokeLinecap="round" />
                        ) : (
                          <path d="M -4,0 L 4,0" stroke="#041226" strokeWidth={2.2} strokeLinecap="round" />
                        )}
                      </g>
                    ))}
                  </g>
                );
              })()}

              {/* Centered 3-Behavior Unlocks Card */}
              {threeBehIn > 0.01 && (
                <g opacity={threeBehIn} transform="translate(960, 520)">
                  <rect x={-480} y={-175} width={960} height={350} rx={28} fill="#050d22" fillOpacity={0.95} stroke={C.gold} strokeWidth={3} style={{ filter: svgGlow(C.gold, 14) }} />
                  <text x={0} y={-78} textAnchor="middle" fontFamily={MONO} fontSize={23} fontWeight={800} letterSpacing={2.2} fill={C.gold}>
                    LONG-RANGE COLLECTIVE PULLS UNLOCK
                  </text>
                  <text x={0} y={-8} textAnchor="middle" fontFamily={INTER} fontSize={44} fontWeight={800} fill="#ffffff">
                    3 Behaviors Neutral Gas Never Sees
                  </text>
                  {["01", "02", "03"].map((num, idx) => (
                    <g key={num} transform={`translate(${(idx - 1) * 210}, 86)`}>
                      <rect x={-72} y={-34} width={144} height={68} rx={16} fill="#0c1d42" stroke={C.cyan} strokeWidth={2.4} />
                      <text y={10} textAnchor="middle" fontFamily={MONO} fontSize={28} fontWeight={800} fill={C.cyan}>
                        {num}
                      </text>
                    </g>
                  ))}
                </g>
              )}
            </g>
          )}
        </svg>

        {b1BLabelAlpha > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: b1BLabelAlpha, pointerEvents: "none" }}>
            <MinimalLabel x={960} y={74} text="NEUTRAL GAS: TOUCH-ONLY FORCES" color={C.gold} size={36} />
          </div>
        )}
        {b1CLabelAlpha > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: b1CLabelAlpha, pointerEvents: "none" }}>
            <MinimalLabel x={960} y={74} text="FREE CHARGES FEEL ACROSS EMPTY SPACE" color={C.cyan} size={34} />
          </div>
        )}
        {b1DLabelAlpha > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: b1DLabelAlpha, pointerEvents: "none" }}>
            <MinimalLabel x={960} y={74} text="COLLECTIVE LONG-RANGE NETWORK" color={C.cyan} size={36} />
          </div>
        )}
      </StageBeat>

      {/* ===================== BEAT 2: Shielding & Quasineutrality (The Crowded Room) ===================== */}
      <StageBeat frame={frame} from={fShielding - 6} to={fSecond - 6} fade={10}>
        <svg
          width={1920}
          height={1080}
          viewBox="0 0 1920 1080"
          style={{ position: "absolute", inset: 0 }}
        >
          <defs>
            <radialGradient id="ch2_b2_goldglow" gradientUnits="userSpaceOnUse" cx={960} cy={500} r={240}>
              <stop offset="0%" stopColor={C.gold} stopOpacity={0.35} />
              <stop offset="100%" stopColor={C.gold} stopOpacity={0} />
            </radialGradient>
            <radialGradient id="ch2_b2_plasma" gradientUnits="userSpaceOnUse" cx={560} cy={510} r={215}>
              <stop offset="0%" stopColor="#1b4372" stopOpacity={0.62} />
              <stop offset="70%" stopColor="#0a1c42" stopOpacity={0.85} />
              <stop offset="100%" stopColor="#061028" stopOpacity={0.95} />
            </radialGradient>
            <radialGradient id="ch2_b2_lens" gradientUnits="userSpaceOnUse" cx={1360} cy={510} r={230}>
              <stop offset="0%" stopColor="#132b5e" />
              <stop offset="80%" stopColor="#06122c" />
              <stop offset="100%" stopColor="#040917" />
            </radialGradient>
          </defs>

          <FactModelPill kind="fact" x={960} y={142} alpha={factPill2Alpha} />

          {/* 2A: Crowded Room Shielding & Debye Length */}
          {roomIn > 0.01 && s2AOut > 0.01 && (
            <g opacity={roomIn * s2AOut}>
              {/* Crowded room floor */}
              <rect x={440} y={205} width={1040} height={585} rx={30} fill="#060f24" stroke="#284c8e" strokeWidth={3} />
              <rect x={464} y={229} width={992} height={537} rx={20} fill="none" stroke="#152b58" strokeWidth={1.8} />

              {/* Outward electric pull rings from extra + charge (collapse to 0 once cloaked) */}
              {dropPosP > 0.01 && cloakDim > 0.01 && (
                <g opacity={dropPosP * cloakDim}>
                  {[0, 1, 2].map((k) => {
                    const cyc = (frame * 0.02 + k * 0.33) % 1;
                    const rr = 65 + cyc * 290;
                    return (
                      <circle
                        key={k}
                        cx={960}
                        cy={500}
                        r={rr}
                        fill="none"
                        stroke={C.gold}
                        strokeWidth={2.6}
                        strokeDasharray="12 10"
                        opacity={(1 - cyc) * 0.72}
                      />
                    );
                  })}
                </g>
              )}

              {/* Room charges: + ions stay evenly spread, - electrons rush inward to huddle */}
              {ROOM_GRID.map((p) => {
                const jx = Math.sin(frame * 0.08 + p.idx * 1.1) * 4;
                const jy = Math.cos(frame * 0.07 + p.idx * 1.4) * 4;
                if (!p.isElectron) {
                  return (
                    <g key={p.idx} transform={`translate(${(p.bx + jx).toFixed(1)}, ${(p.by + jy).toFixed(1)})`}>
                      <circle r={15} fill="#ff68e8" fillOpacity={0.88} />
                      <path d="M -5.5,0 L 5.5,0 M 0,-5.5 L 0,5.5" stroke="#fff" strokeWidth={2.5} strokeLinecap="round" />
                    </g>
                  );
                }
                // Inner half rush into tight huddle; outer few shift partway inward so grid still looks balanced outside
                const isHuddler = p.dist < 420;
                const px = p.bx + (p.tx - p.bx) * (isHuddler ? rushInP : rushInP * 0.35) + jx * 1.4;
                const py = p.by + (p.ty - p.by) * (isHuddler ? rushInP : rushInP * 0.35) + jy * 1.4;
                return (
                  <g key={p.idx} transform={`translate(${px.toFixed(1)}, ${py.toFixed(1)})`}>
                    <circle
                      r={11.5}
                      fill={C.cyan}
                      style={isHuddler && rushInP > 0.3 ? { filter: svgGlow(C.cyan, 6) } : undefined}
                    />
                    <path d="M -4.5,0 L 4.5,0" stroke="#041226" strokeWidth={2.6} strokeLinecap="round" />
                  </g>
                );
              })}

              {/* Extra positive charge dropped in center */}
              {dropPosP > 0.01 && (
                <g transform={`translate(960, ${interpolate(dropPosP, [0, 1], [340, 500]).toFixed(1)})`} opacity={dropPosP}>
                  <circle cx={0} cy={0} r={24} fill={C.gold} style={{ filter: svgGlow(C.gold, 14) }} />
                  <path d="M -8.5,0 L 8.5,0 M 0,-8.5 L 0,8.5" stroke="#061026" strokeWidth={4} strokeLinecap="round" />
                </g>
              )}

              {/* Debye length dashed shield boundary + callout card clearly outside circle */}
              {debyeRingIn > 0.01 && (
                <g opacity={debyeRingIn}>
                  <circle
                    cx={960}
                    cy={500}
                    r={148}
                    fill="none"
                    stroke={C.gold}
                    strokeWidth={3}
                    strokeDasharray="12 8"
                    style={{ filter: svgGlow(C.gold, 8) }}
                  />
                  {/* Radial dimension arrow */}
                  <SvgArrow x1={960} y1={500} x2={1064} y2={395} color={C.gold} width={2.8} head={9} />
                  {/* Clean leader elbow to card placed neatly in right room margin */}
                  <line x1={1082} y1={390} x2={1165} y2={342} stroke={C.gold} strokeWidth={2.2} />
                  <rect x={1165} y={300} width={270} height={84} rx={16} fill="#061026" fillOpacity={0.95} stroke={C.gold} strokeWidth={2.4} />
                  <text x={1300} y={336} textAnchor="middle" fontFamily={MONO} fontSize={20} fontWeight={800} fill={C.gold}>
                    DEBYE LENGTH
                  </text>
                  <text x={1300} y={366} textAnchor="middle" fontFamily={INTER} fontSize={18} fontWeight={500} fill="#dcecff">
                    Cloaking radius
                  </text>
                </g>
              )}

              <BadgeBox
                x={960}
                y={868}
                text="OUTSIDE HUDDLE: PULL = ZERO (CLOAKED)"
                color={C.green}
                fontSize={24}
                icon="check"
                alpha={cloakedBadgeIn}
              />
            </g>
          )}

          {/* 2B: Quasineutral Macro vs Live Micro Lens */}
          {s2BIn > 0.01 && (
            <g opacity={s2BIn}>
              {/* Macro Plasma Cloud on Left (560, 510) */}
              <g>
                <circle cx={560} cy={510} r={215} fill="url(#ch2_b2_plasma)" stroke={C.cyan} strokeWidth={3.5} style={{ filter: svgGlow(C.cyan, 10) }} />
                {/* Subtle neutral visual balance shifted cleanly left of zoom sample circle */}
                <text x={516} y={492} textAnchor="middle" fontFamily={MONO} fontSize={56} fontWeight={900} fill="#ffffff" opacity={0.9}>
                  + / -
                </text>
                <text x={516} y={552} textAnchor="middle" fontFamily={MONO} fontSize={23} fontWeight={800} letterSpacing={1.6} fill="#b8d6ff">
                  BALANCE ~ 0
                </text>
                {/* Small inset sample spot where lens zooms in (clear of text) */}
                <circle cx={688} cy={510} r={26} fill="none" stroke={C.gold} strokeWidth={2.8} strokeDasharray="5 4" />
                <BadgeBox
                  x={560}
                  y={815}
                  text="QUASINEUTRAL // NEUTRAL FROM AFAR"
                  color={C.gold}
                  fontSize={21}
                  alpha={quasiTagIn}
                />
              </g>

              {/* Connecting Zoom Wedge Lines */}
              {aliveLensIn > 0.01 && (
                <g opacity={aliveLensIn}>
                  <line x1={698} y1={486} x2={1210} y2={325} stroke={C.gold} strokeWidth={2.2} strokeDasharray="8 6" opacity={0.65} />
                  <line x1={698} y1={534} x2={1210} y2={695} stroke={C.gold} strokeWidth={2.2} strokeDasharray="8 6" opacity={0.65} />

                  {/* High-magnification lens at (1360, 510) */}
                  <circle cx={1360} cy={510} r={225} fill="url(#ch2_b2_lens)" stroke={C.gold} strokeWidth={4} style={{ filter: svgGlow(C.gold, 12) }} />
                  {LENS_PARTICLES.map((p, idx) => {
                    const ang = p.ph + frame * p.spd;
                    const rr = p.baseR + Math.sin(frame * 0.06 + idx) * p.wobR;
                    const px = 1360 + Math.cos(ang) * rr;
                    const py = 510 + Math.sin(ang) * rr;
                    return (
                      <g key={idx} transform={`translate(${px.toFixed(1)}, ${py.toFixed(1)})`}>
                        <circle r={p.isElec ? 11 : 15} fill={p.isElec ? C.cyan : "#ff68e8"} />
                        {p.isElec ? (
                          <path d="M -4,0 L 4,0" stroke="#041226" strokeWidth={2.5} strokeLinecap="round" />
                        ) : (
                          <path d="M -5,0 L 5,0 M 0,-5 L 0,5" stroke="#fff" strokeWidth={2.5} strokeLinecap="round" />
                        )}
                      </g>
                    );
                  })}

                  <BadgeBox
                    x={1360}
                    y={815}
                    text="ALIVE WITH FREE CHARGES INSIDE"
                    color={C.cyan}
                    fontSize={21}
                    icon="check"
                    alpha={aliveLensIn}
                  />
                </g>
              )}
            </g>
          )}
        </svg>

        {b2ALabelAlpha > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: b2ALabelAlpha, pointerEvents: "none" }}>
            <MinimalLabel x={960} y={74} text="1. SHIELDING // THE CROWDED ROOM" color={C.gold} size={36} />
          </div>
        )}
        {b2BLabelAlpha > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: b2BLabelAlpha, pointerEvents: "none" }}>
            <MinimalLabel x={960} y={74} text="QUASINEUTRAL: NEUTRAL AFAR, ALIVE INSIDE" color={C.cyan} size={34} />
          </div>
        )}
      </StageBeat>

      {/* ===================== BEAT 3: Moving As One (Collective Waves & Stadium) ===================== */}
      <StageBeat frame={frame} from={fSecond - 6} to={fThird - 6} fade={10}>
        {/* Sub-beat 3B dark stadium background strictly gated on fStadium */}
        <KineticIllustration
          src="plasma/media/ch2-stadium-wave-dark.jpg"
          alpha={stadiumBgAlpha}
          zoomFrom={1.0}
          zoomTo={1.09}
          progress={clamp01((frame - fStadium) / Math.max(1, fThird - fStadium))}
          tintOpacity={0.28}
        />

        <svg
          width={1920}
          height={1080}
          viewBox="0 0 1920 1080"
          style={{ position: "absolute", inset: 0 }}
        >
          <defs>
            <linearGradient id="ch2_b3_band" gradientUnits="userSpaceOnUse" x1={220} y1={285} x2={1700} y2={765}>
              <stop offset="0%" stopColor="#081533" />
              <stop offset="100%" stopColor="#050b1d" />
            </linearGradient>
          </defs>

          {/* 3A: Nudge Patch -> Ions Yank Back -> Whole Swarm Ripple */}
          {ionsRowIn > 0.01 && s3AOut > 0.01 && (
            <g opacity={ionsRowIn * s3AOut}>
              <rect x={220} y={290} width={1480} height={470} rx={30} fill="url(#ch2_b3_band)" stroke="#294c8e" strokeWidth={3} />

              {/* Top Status Cue above box */}
              {nudgeP > 0.01 && yankP <= 0.1 && (
                <g opacity={nudgeP}>
                  <BadgeBox x={960} y={215} text="NUDGE PATCH OF ELECTRONS SIDEWAYS" color={C.cyan} fontSize={23} />
                </g>
              )}
              {yankP > 0.01 && (
                <g opacity={yankP}>
                  <BadgeBox x={960} y={215} text="HEAVY POSITIVE IONS YANK THEM BACK" color="#ff7ee5" fontSize={23} />
                </g>
              )}

              {/* 8 x 3 Plasma Lattice: Fixed Heavy (+) Ions on upper row + Oscillating Light (-) Electrons 44px below */}
              {[0, 1, 2].map((row) => {
                const ry = 378 + row * 145;
                const ionY = ry - 16;
                return Array.from({ length: 8 }, (_, col) => {
                  const rx = 345 + col * 176;
                  const isCenterPatch = col >= 3 && col <= 4;
                  const nudgeShift = isCenterPatch ? nudgeP * 62 : 0;
                  const wavePhase = col * 0.85 - (frame - fOvershoot) * 0.14;
                  const waveShift = waveAmp * 58 * Math.sin(wavePhase);
                  const elecX = rx + nudgeShift + waveShift;
                  const elecY = ry + 28 + waveAmp * 12 * Math.cos(wavePhase);
                  return (
                    <g key={`${row}_${col}`}>
                      {/* Heavy Positive Ion stays anchored above electron lane */}
                      <circle cx={rx} cy={ionY} r={20} fill="#ff68e8" fillOpacity={0.9} />
                      <path d={`M ${rx - 7.5},${ionY} L ${rx + 7.5},${ionY} M ${rx},${ionY - 7.5} L ${rx},${ionY + 7.5}`} stroke="#fff" strokeWidth={2.8} strokeLinecap="round" />

                      {/* Restoring force arrow pulling nudged electrons back toward heavy ions */}
                      {isCenterPatch && yankP > 0.01 && (
                        <SvgArrow
                          x1={elecX - 10}
                          y1={elecY - 12}
                          x2={rx + 8}
                          y2={ionY + 18}
                          color={C.gold}
                          width={3.2}
                          head={9}
                          alpha={yankP}
                        />
                      )}

                      {/* Light Negative Electron shifts cleanly without intersecting + circles */}
                      <circle
                        cx={elecX.toFixed(1)}
                        cy={elecY.toFixed(1)}
                        r={12.5}
                        fill={C.cyan}
                        style={isCenterPatch || waveAmp > 0.1 ? { filter: svgGlow(C.cyan, 8) } : undefined}
                      />
                      <path
                        d={`M ${(elecX - 4.8).toFixed(1)},${elecY.toFixed(1)} L ${(elecX + 4.8).toFixed(1)},${elecY.toFixed(1)}`}
                        stroke="#041226"
                        strokeWidth={2.8}
                        strokeLinecap="round"
                      />
                    </g>
                  );
                });
              })}

              <BadgeBox
                x={960}
                y={855}
                text="WHOLE SWARM RIPPLES TOGETHER"
                color={C.gold}
                fontSize={24}
                alpha={rippleBadgeIn}
              />
            </g>
          )}

          {/* 3B: Stadium Wave Visual Contrast */}
          {stadiumContrastIn > 0.01 && (
            <g opacity={stadiumContrastIn}>
              {/* Upper clean contrast strip */}
              <g transform="translate(960, 235)">
                <rect x={-720} y={-60} width={1440} height={120} rx={24} fill="#060f24" fillOpacity={0.92} stroke="#284c8e" strokeWidth={2.5} />
                {/* Left crossed neutral picture */}
                <g transform="translate(-395, 0)" opacity={0.74}>
                  <SvgCross x={-215} y={0} size={24} color={C.red} />
                  <text x={20} y={9} textAnchor="middle" fontFamily={MONO} fontSize={23} fontWeight={700} fill="#ffb8c0">
                    2 BILLIARD BALLS BUMPING
                  </text>
                </g>
                <SvgArrow x1={-45} y1={0} x2={35} y2={0} color={C.gold} width={3.5} head={11} />
                {/* Right stadium wave check */}
                <g transform="translate(365, 0)">
                  <SvgCheck x={-245} y={0} size={24} color={C.green} />
                  <text x={20} y={9} textAnchor="middle" fontFamily={MONO} fontSize={24} fontWeight={800} fill={C.cyan}>
                    80,000 FANS: ONE STADIUM WAVE
                  </text>
                </g>
              </g>

              {/* Animated Curved 4-Tier Stadium Fan Wave (sweep phase locked cleanly to frame) */}
              {(() => {
                const crestCol = ((Math.max(0, frame - fStadium) * 0.24) % 44) - 5;
                return (
                  <g>
                    {STADIUM_TIERS.map((tier) => {
                      const baseY = 540 + tier * 90;
                      return STADIUM_COLS.map((col) => {
                        const t = col / 33;
                        const x = 180 + t * 1560;
                        // Gentle stadium bowl curve
                        const curveY = baseY + Math.pow(t - 0.5, 2) * (190 - tier * 25);
                        const distCrest = Math.abs(col - (crestCol - tier * 1.2));
                        const liftP = Math.exp(-Math.pow(distCrest / 3.1, 2));
                        const y = curveY - liftP * 44;
                        const r = 7.5 + liftP * 5.5;
                        const fillCol = liftP > 0.45 ? C.gold : C.cyan;
                        return (
                          <circle
                            key={`${tier}_${col}`}
                            cx={x.toFixed(1)}
                            cy={y.toFixed(1)}
                            r={r.toFixed(1)}
                            fill={fillCol}
                            opacity={0.42 + liftP * 0.58}
                            style={liftP > 0.55 ? { filter: svgGlow(C.gold, 8) } : undefined}
                          />
                        );
                      });
                    })}
                  </g>
                );
              })()}
            </g>
          )}
        </svg>

        {b3ALabelAlpha > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: b3ALabelAlpha, pointerEvents: "none" }}>
            <MinimalLabel x={960} y={74} text="2. MOVING AS ONE // COLLECTIVE WAVES" color={C.cyan} size={36} />
          </div>
        )}
        {b3BLabelAlpha > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: b3BLabelAlpha, pointerEvents: "none" }}>
            <MinimalLabel x={960} y={74} text="NOT TWO BALLS // A STADIUM WAVE" color={C.gold} size={36} />
          </div>
        )}
      </StageBeat>

      {/* ===================== BEAT 4: Extraordinary Conductivity & Magnetic Threads ===================== */}
      <StageBeat frame={frame} from={fThird - 6} to={fPauseLand - 6} fade={10}>
        {/* Sub-beat 4B plasma filaments background strictly gated on fBuildMag */}
        <KineticIllustration
          src="plasma/media/ch2-plasma-filaments.jpg"
          alpha={filBgAlpha}
          zoomFrom={1.0}
          zoomTo={1.09}
          progress={clamp01((frame - fBuildMag) / Math.max(1, fPauseLand - fBuildMag))}
          tintOpacity={0.28}
        />

        <svg
          width={1920}
          height={1080}
          viewBox="0 0 1920 1080"
          style={{ position: "absolute", inset: 0 }}
        >
          <defs>
            <linearGradient id="ch2_b4_plasma" gradientUnits="userSpaceOnUse" x1={960} y1={320} x2={1660} y2={760}>
              <stop offset="0%" stopColor="#071936" />
              <stop offset="100%" stopColor="#060f22" />
            </linearGradient>
            <linearGradient id="ch2_b4_beam" gradientUnits="userSpaceOnUse" x1={320} y1={520} x2={1600} y2={520}>
              <stop offset="0%" stopColor={C.cyan} stopOpacity={0.25} />
              <stop offset="50%" stopColor={C.cyan} stopOpacity={0.95} />
              <stop offset="100%" stopColor="#ff68e8" stopOpacity={0.35} />
            </linearGradient>
          </defs>

          {/* 4A: Dry Air Blocks vs Hot Plasma > Copper */}
          {dryAirIn > 0.01 && s4AOut > 0.01 && (
            <g opacity={dryAirIn * s4AOut}>
              {/* Left Card: Dry Air Insulator (enters centered 960, glides left to 540 on BetterCopper) */}
              <g
                opacity={1 - splitCond * 0.35}
                transform={`translate(${interpolate(splitCond, [0, 1], [960, 540]).toFixed(1)}, 530)`}
              >
                <rect x={-320} y={-225} width={640} height={450} rx={26} fill="#140a1d" stroke="#ff5c77" strokeWidth={2.8} />
                <text x={0} y={-158} textAnchor="middle" fontFamily={MONO} fontSize={26} fontWeight={800} letterSpacing={1.8} fill="#ff788d">
                  DRY AIR // INSULATOR
                </text>

                {/* Terminals + central insulation wall */}
                <rect x={-240} y={-55} width={52} height={110} rx={10} fill="#1d355e" stroke={C.cyan} strokeWidth={2} />
                <rect x={188} y={-55} width={52} height={110} rx={10} fill="#3d173d" stroke="#ff68e8" strokeWidth={2} />
                <line x1={0} y1={-90} x2={0} y2={90} stroke="#ff5c77" strokeWidth={5} strokeDasharray="10 8" />
                <SvgCross x={0} y={0} size={34} color={C.red} />
                {/* Blocked pulses hovering left of barrier */}
                {[0, 1, 2].map((k) => {
                  const prog = ((frame * 0.03 + k * 0.33) % 1);
                  const bx = -170 + Math.sin(prog * Math.PI) * 125;
                  return <circle key={k} cx={bx.toFixed(1)} cy={(k - 1) * 28} r={7.5} fill={C.cyan} opacity={0.85} />;
                })}

                <BadgeBox x={0} y={148} text="BLOCKS ELECTRICITY" color={C.red} fontSize={21} icon="cross" />
              </g>

              {/* Right Card: Hot Plasma Conducts Better Than Copper */}
              {splitCond > 0.01 && (
                <g opacity={splitCond} transform="translate(1350, 530)">
                  <rect x={-360} y={-225} width={720} height={450} rx={26} fill="url(#ch2_b4_plasma)" stroke={C.cyan} strokeWidth={3} style={{ filter: svgGlow(C.cyan, 12) }} />
                  <text x={0} y={-158} textAnchor="middle" fontFamily={MONO} fontSize={26} fontWeight={800} letterSpacing={1.8} fill={C.cyan}>
                    HOT PLASMA CHANNEL
                  </text>

                  {/* Superconducting Plasma Conduit Streaming Electrons */}
                  <rect x={-280} y={-68} width={560} height={92} rx={46} fill="#082449" stroke={C.cyan} strokeWidth={2.4} />
                  {Array.from({ length: 12 }, (_, k) => {
                    const cyc = (frame * 0.038 + k * (1 / 12)) % 1;
                    const ex = -245 + cyc * 490;
                    const ey = -22 + Math.sin(k * 2.1 + frame * 0.14) * 16;
                    return <circle key={k} cx={ex.toFixed(1)} cy={ey.toFixed(1)} r={8.5} fill={C.cyan} style={{ filter: svgGlow(C.cyan, 6) }} />;
                  })}

                  {/* Conductivity Bar Comparison vs Copper */}
                  <g transform="translate(-260, 74)">
                    <text x={0} y={-4} fontFamily={MONO} fontSize={17} fontWeight={700} fill="#f4b488">
                      COPPER
                    </text>
                    <rect x={140} y={-20} width={380} height={22} rx={11} fill="#0b1834" />
                    <rect x={140} y={-20} width={(250 * copperMeter).toFixed(1)} height={22} rx={11} fill="#e89a54" />

                    <text x={0} y={38} fontFamily={MONO} fontSize={17} fontWeight={800} fill={C.green}>
                      HOT PLASMA
                    </text>
                    <rect x={140} y={22} width={380} height={22} rx={11} fill="#0b1834" />
                    <rect x={140} y={22} width={(370 * copperMeter).toFixed(1)} height={22} rx={11} fill={C.green} style={{ filter: svgGlow(C.green, 6) }} />
                  </g>

                  <BadgeBox x={0} y={168} text="CONDUCTS BETTER THAN COPPER" color={C.green} fontSize={20} icon="check" alpha={copperMeter} />
                </g>
              )}
            </g>
          )}

          {/* 4B: Moving Charges Build Magnetic Rings -> Glowing Threads & Sheets */}
          {magLoopsIn > 0.01 && (
            <g opacity={magLoopsIn}>
              {/* Central current beam fades into helical braided filaments */}
              <g opacity={1 - threadsMorph * 0.65}>
                <line x1={320} y1={520} x2={1600} y2={520} stroke="url(#ch2_b4_beam)" strokeWidth={18} strokeLinecap="round" style={{ filter: svgGlow(C.cyan, 14) }} />
                {Array.from({ length: 16 }, (_, k) => {
                  const cyc = (frame * 0.025 + k / 16) % 1;
                  const cx = 340 + cyc * 1240;
                  return <circle key={k} cx={cx.toFixed(1)} cy={520} r={9} fill="#ffffff" />;
                })}
              </g>

              {/* Magnetic B-field rings circling the current */}
              {[560, 820, 1080, 1340].map((lx, idx) => {
                const rot = Math.sin(frame * 0.05 + idx) * 6;
                return (
                  <g key={lx} transform={`translate(${lx}, 520) rotate(${rot.toFixed(1)})`} opacity={1 - threadsMorph * 0.35}>
                    <ellipse cx={0} cy={0} rx={44} ry={175} fill="none" stroke={C.gold} strokeWidth={3.2} strokeDasharray="16 10" style={{ filter: svgGlow(C.gold, 8) }} />
                    <circle cx={0} cy={-175} r={7} fill={C.gold} />
                    <text x={0} y={-198} textAnchor="middle" fontFamily={MONO} fontSize={18} fontWeight={800} fill={C.gold}>
                      B-FIELD
                    </text>
                  </g>
                );
              })}

              {/* Braided Glowing Plasma Threads & Ribbons on fThreads */}
              {threadsMorph > 0.01 && (
                <g opacity={threadsMorph}>
                  {[
                    { amp: 95, freq: 0.008, ph: 0, col: C.cyan, w: 7 },
                    { amp: 120, freq: 0.0065, ph: 2.1, col: "#ff68e8", w: 6 },
                    { amp: 70, freq: 0.0095, ph: 4.2, col: C.gold, w: 4.5 },
                  ].map((strand, sIdx) => {
                    const pts = Array.from({ length: 34 }, (_, k) => {
                      const px = 260 + k * 42;
                      const py = 520 + Math.sin(px * strand.freq - frame * 0.08 + strand.ph) * strand.amp * threadsMorph;
                      return `${px.toFixed(1)},${py.toFixed(1)}`;
                    }).join(" L ");
                    return (
                      <path
                        key={sIdx}
                        d={`M ${pts}`}
                        fill="none"
                        stroke={strand.col}
                        strokeWidth={strand.w}
                        strokeLinecap="round"
                        style={{ filter: svgGlow(strand.col, 12) }}
                      />
                    );
                  })}

                  <BadgeBox x={960} y={865} text="GLOWING THREADS & MAGNETIC SHEETS" color="#ff8cf0" fontSize={23} alpha={threadsMorph} />
                </g>
              )}
            </g>
          )}
        </svg>

        {b4ALabelAlpha > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: b4ALabelAlpha, pointerEvents: "none" }}>
            <MinimalLabel x={960} y={74} text="3. EXTRAORDINARY CONDUCTIVITY" color={C.green} size={36} />
          </div>
        )}
        {b4BLabelAlpha > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: b4BLabelAlpha, pointerEvents: "none" }}>
            <MinimalLabel x={960} y={74} text="MOVING CHARGES BUILD MAGNETIC FIELDS" color={C.gold} size={34} />
          </div>
        )}
      </StageBeat>

      {/* ===================== BEAT 5: Mid-Video Payoff + Organic Like CTA ===================== */}
      <StageBeat frame={frame} from={fPauseLand - 6} to={fRealTest - 6} fade={10}>
        <svg
          width={1920}
          height={1080}
          viewBox="0 0 1920 1080"
          style={{ position: "absolute", inset: 0 }}
        >
          {/* 5A: Pause & Let That Land -> Did Not Just Make Hotter Gas */}
          {pause5In > 0.01 && s5AOut > 0.01 && (
            <g opacity={pause5In * s5AOut}>
              <g transform={`translate(960, ${interpolate(pause5Lift, [0, 1], [500, 315]).toFixed(1)})`}>
                <rect x={-36} y={-60} width={24} height={82} rx={8} fill={C.gold} style={{ filter: svgGlow(C.gold, 12) }} />
                <rect x={12} y={-60} width={24} height={82} rx={8} fill={C.gold} style={{ filter: svgGlow(C.gold, 12) }} />
                <text x={0} y={70} textAnchor="middle" fontFamily={MONO} fontSize={30} fontWeight={800} letterSpacing={2.4} fill={C.gold}>
                  PAUSE AND LET THAT LAND
                </text>
              </g>

              {notHotCardIn > 0.01 && (
                <g opacity={notHotCardIn} transform="translate(960, 610)">
                  <rect x={-470} y={-105} width={940} height={210} rx={26} fill="#180a22" stroke="#ff5c77" strokeWidth={3} />
                  <SvgCross x={-310} y={0} size={34} color={C.red} />
                  <text x={30} y={14} textAnchor="middle" fontFamily={INTER} fontSize={44} fontWeight={800} fill="#ffffff">
                    Not just hotter neutral gas
                  </text>
                </g>
              )}
            </g>
          )}

          {/* 5B: Blind Billiard Balls -> Connected Living Medium (bottom-right kept open for LikePromptToast) */}
          {s5BIn > 0.01 && (
            <g opacity={s5BIn}>
              {/* Left Compact Neutral Card */}
              <g transform="translate(460, 490)">
                <rect x={-250} y={-175} width={500} height={350} rx={26} fill="#0c1528" stroke="#476396" strokeWidth={2.5} opacity={0.85} />
                <text x={0} y={-95} textAnchor="middle" fontFamily={MONO} fontSize={23} fontWeight={800} fill="#93b4f0">
                  NEUTRAL GAS
                </text>
                {[-90, -15, 65, -45, 45].map((bx, idx) => {
                  const px = bx + Math.sin(frame * 0.06 + idx * 1.3) * 28;
                  const py = (idx < 3 ? -15 : 42) + Math.cos(frame * 0.05 + idx) * 18;
                  return <circle key={idx} cx={px.toFixed(1)} cy={py.toFixed(1)} r={16} fill="#6b85b8" />;
                })}
                <text x={0} y={122} textAnchor="middle" fontFamily={INTER} fontSize={24} fontWeight={700} fill="#c0d2f0">
                  Blind billiard balls
                </text>
              </g>

              <SvgArrow x1={735} y1={490} x2={835} y2={490} color={C.gold} width={4.5} head={14} />

              {/* Right Hero Connected Medium Card (sits at y=260..720 so bottom-right LikePromptToast never collides) */}
              <g transform="translate(1280, 490)">
                <rect
                  x={-410}
                  y={-230}
                  width={820}
                  height={460}
                  rx={28}
                  fill="#061229"
                  stroke={likeClickGlow > 0.1 ? C.gold : C.cyan}
                  strokeWidth={3.5}
                  style={{ filter: svgGlow(likeClickGlow > 0.1 ? C.gold : C.cyan, 14) }}
                />
                <text x={0} y={-155} textAnchor="middle" fontFamily={MONO} fontSize={28} fontWeight={800} letterSpacing={2.2} fill={C.cyan}>
                  CONNECTED LIVING MEDIUM
                </text>

                {[
                  { y: -62, label: "SHIELDS ITSELF", alpha: chkShield, col: C.gold },
                  { y: 36, label: "RIPPLES AS ONE", alpha: chkRipple, col: C.cyan },
                  { y: 134, label: "CONDUCTS LIKE METAL", alpha: chkConduct, col: C.green },
                ].map((row) => (
                  <g key={row.label} transform={`translate(0, ${row.y})`} opacity={row.alpha}>
                    <rect x={-320} y={-36} width={640} height={72} rx={16} fill="#0a1c40" stroke={row.col} strokeWidth={2.2} />
                    <SvgCheck x={-262} y={0} size={24} color={row.col} />
                    <text x={-215} y={10} fontFamily={MONO} fontSize={27} fontWeight={800} letterSpacing={1.2} fill="#ffffff">
                      {row.label}
                    </text>
                  </g>
                ))}
              </g>
            </g>
          )}
        </svg>

        {b5BLabelAlpha > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: b5BLabelAlpha, pointerEvents: "none" }}>
            <MinimalLabel x={960} y={74} text="FROM BLIND BALLS TO A LIVING MEDIUM" color={C.cyan} size={35} />
          </div>
        )}

        {/* Organic Mid-Video Like CTA synced directly to spoken "hit the like button" */}
        <LikePromptToast
          at={fTakeSecLike}
          dur={Math.max(150, fRealTest - fTakeSecLike - 22)}
          label="Enjoying this? Hit Like!"
        />
      </StageBeat>

      {/* ===================== BEAT 6: Two-Twist Handoff to Chapter 3 ===================== */}
      <StageBeat frame={frame} from={fRealTest - 6} to={cue.len + 26} fade={10}>
        <svg
          width={1920}
          height={1080}
          viewBox="0 0 1920 1080"
          style={{ position: "absolute", inset: 0 }}
        >
          <defs>
            <linearGradient id="ch2_b6_flame" gradientUnits="userSpaceOnUse" x1={0} y1={-95} x2={0} y2={25}>
              <stop offset="0%" stopColor="#fff3a8" />
              <stop offset="55%" stopColor="#ff942e" />
              <stop offset="100%" stopColor="#ff4020" />
            </linearGradient>
          </defs>

          <BadgeBox
            x={960}
            y={215}
            text="SOLVING BOTH TWISTS FROM THE START"
            color={C.gold}
            fontSize={24}
            alpha={bridgePillIn}
          />

          {/* Twist 1: Candle Flame (enters centered 960, glides cleanly left to 560 on fNeonTwist) */}
          {candleIn > 0.01 && (
            <g opacity={candleIn} transform={`translate(${interpolate(twistSplit, [0, 1], [960, 560]).toFixed(1)}, 575)`}>
              <rect x={-340} y={-230} width={680} height={460} rx={28} fill="#140b18" stroke="#ff9d47" strokeWidth={3} style={{ filter: svgGlow("#ff9d47", 10) }} />
              {/* Vector Candle Illustration */}
              <g transform={`translate(0, -45) scale(${(1 + Math.sin(frame * 0.14) * 0.035).toFixed(3)})`}>
                <path
                  d="M 0,-105 C 32,-62 46,-15 26,18 C 12,38 -12,38 -26,18 C -46,-15 -32,-62 0,-105 Z"
                  fill="url(#ch2_b6_flame)"
                  style={{ filter: svgGlow("#ff9d47", 12) }}
                />
                <path d="M 0,-56 C 14,-30 18,-6 8,10 C 3,18 -3,18 -8,10 C -18,-6 -14,-30 0,-56 Z" fill="#fff9d6" />
                <rect x={-26} y={24} width={52} height={74} rx={8} fill="#e8ddc5" stroke="#b8a88a" strokeWidth={2} />
                <line x1={0} y1={16} x2={0} y2={26} stroke="#332211" strokeWidth={3} />
              </g>
              <text x={0} y={96} textAnchor="middle" fontFamily={MONO} fontSize={21} fontWeight={800} letterSpacing={1.8} fill="#ffb36b">
                TWIST 01 // ORDINARY CANDLE
              </text>
              <text x={0} y={145} textAnchor="middle" fontFamily={INTER} fontSize={32} fontWeight={800} fill="#ffffff">
                Why isn't fire true plasma?
              </text>
            </g>
          )}

          {/* Twist 2: Cool Neon Glass Sign (glides in on right 1360) */}
          {neonIn > 0.01 && (
            <g opacity={neonIn} transform="translate(1360, 575)">
              <rect x={-340} y={-230} width={680} height={460} rx={28} fill="#120926" stroke="#ff5ec4" strokeWidth={3} style={{ filter: svgGlow("#ff5ec4", 12) }} />
              {/* Vector Cool Neon Glass Tube */}
              <g transform="translate(0, -40)">
                <rect x={-165} y={-55} width={330} height={110} rx={55} fill="#1c0d2e" stroke="#ff4d7e" strokeWidth={8} style={{ filter: svgGlow("#ff4d7e", 14) }} />
                <rect x={-148} y={-40} width={296} height={80} rx={40} fill="none" stroke="#ffd4e5" strokeWidth={2.5} opacity={0.85} />
                <rect x={-188} y={-18} width={28} height={36} rx={6} fill="#3a4c6e" stroke={C.cyan} strokeWidth={2} />
                <rect x={160} y={-18} width={28} height={36} rx={6} fill="#3a4c6e" stroke={C.cyan} strokeWidth={2} />
              </g>
              <text x={0} y={96} textAnchor="middle" fontFamily={MONO} fontSize={21} fontWeight={800} letterSpacing={1.8} fill="#ff8ad4">
                TWIST 02 // COOL GLASS SIGN
              </text>
              <text x={0} y={145} textAnchor="middle" fontFamily={INTER} fontSize={32} fontWeight={800} fill="#ffffff">
                How can a cool tube be plasma?
              </text>
            </g>
          )}
        </svg>

        {b6LabelAlpha > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: b6LabelAlpha, pointerEvents: "none" }}>
            <MinimalLabel x={960} y={74} text="THE REAL TEST FOR PLASMA" color={C.cyan} size={36} />
          </div>
        )}
      </StageBeat>
    </AbsoluteFill>
  );
};
