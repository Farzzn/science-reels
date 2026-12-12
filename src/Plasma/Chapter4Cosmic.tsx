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
  clamp01,
  easeOutCubic,
  ramp,
} from "../SolarDarkMatter/visuals";

const cue = makePlasmaCue("ch4");

// Smooth starfield dots for dark-space Beat 1 opening & transitions
const STARS = Array.from({ length: 42 }, (_, i) => ({
  x: 60 + ((i * 227) % 1800),
  y: 50 + ((i * 149) % 940),
  r: 1.1 + (i % 3) * 0.7,
  tw: 0.4 + (i % 5) * 0.14,
}));

// Cosmic web filament node coordinates for Beat 5B / 5C
const WEB_NODES = [
  { x: 430, y: 580, r: 10 }, // Milky Way miniature home node
  { x: 640, y: 360, r: 12 },
  { x: 890, y: 470, r: 14 },
  { x: 1090, y: 315, r: 11 },
  { x: 1350, y: 430, r: 13 },
  { x: 1510, y: 615, r: 11 },
  { x: 1180, y: 640, r: 12 },
  { x: 760, y: 675, r: 10 },
  { x: 520, y: 290, r: 9 },
];

const WEB_LINKS = [
  [0, 1],
  [0, 7],
  [1, 2],
  [1, 8],
  [2, 3],
  [2, 6],
  [2, 7],
  [3, 4],
  [4, 5],
  [4, 6],
  [5, 6],
  [6, 7],
  [1, 3],
  [2, 4],
];

// Deterministic aurora vertical rays framing curtains in Beat 2B
const AURORA_STEPS = 22;
const buildCurtainPath = (
  yTop: number,
  yBot: number,
  frame: number,
  phase: number,
): string => {
  const xStart = 390;
  const xEnd = 1230;
  const topPts: string[] = [];
  const botPts: string[] = [];
  for (let i = 0; i <= AURORA_STEPS; i++) {
    const u = i / AURORA_STEPS;
    const x = xStart + (xEnd - xStart) * u;
    const wave =
      Math.sin(u * 9.5 + frame * 0.045 + phase) * 18 +
      Math.cos(u * 4.2 - frame * 0.03 + phase) * 10;
    const edgeFade = Math.sin(u * Math.PI);
    const yt = yTop + wave * (0.4 + 0.6 * edgeFade);
    const yb = yBot + wave * (0.5 + 0.5 * edgeFade);
    topPts.push(`${i === 0 ? "M" : "L"} ${x.toFixed(1)},${yt.toFixed(1)}`);
    botPts.unshift(`L ${x.toFixed(1)},${yb.toFixed(1)}`);
  }
  return `${topPts.join(" ")} ${botPts.join(" ")} Z`;
};

// Generates back/front interleaved 3D corkscrew segments around a horizontal wire
const buildHelixSegments = (
  x0: number,
  x1: number,
  cy: number,
  amp: number,
  turns: number,
  phase: number,
) => {
  const steps = Math.round(turns * 16);
  const backPaths: string[] = [];
  const frontPaths: string[] = [];
  for (let i = 0; i < steps; i++) {
    const t0 = i / steps;
    const t1 = (i + 1) / steps;
    const a0 = t0 * turns * Math.PI * 2 - phase;
    const a1 = t1 * turns * Math.PI * 2 - phase;
    const px0 = x0 + (x1 - x0) * t0 + Math.cos(a0) * 8;
    const py0 = cy + Math.sin(a0) * amp;
    const px1 = x0 + (x1 - x0) * t1 + Math.cos(a1) * 8;
    const py1 = cy + Math.sin(a1) * amp;
    const d = `M ${px0.toFixed(1)},${py0.toFixed(1)} L ${px1.toFixed(1)},${py1.toFixed(1)}`;
    const depthMid = Math.cos((a0 + a1) * 0.5);
    if (depthMid < 0) {
      backPaths.push(d);
    } else {
      frontPaths.push(d);
    }
  }
  return { backPaths, frontPaths };
};

export const Chapter4Cosmic: React.FC = () => {
  const frame = useCurrentFrame();

  // Strictly monotonic ch4 cues verified against public/plasma/words.json
  const fBeadsIntro = Math.max(8, cue("glowing beads threaded onto invisible wires", -0.15));
  const fBalloon = Math.max(fBeadsIntro + 90, cue("helium balloon beside a magnet", -0.15));
  const fNeutralGlide = Math.max(fBalloon + 45, cue("Neutral gas glides right through", -0.15));
  const fPlasmaCannot = Math.max(fNeutralGlide + 80, cue("Plasma cannot", -0.12));
  const fNudgeSideways = Math.max(fPlasmaCannot + 90, cue("the field nudges it sideways", -0.15));
  const fLorentz = Math.max(fNudgeSideways + 80, cue("call this the Lorentz force", -0.15));
  const fCorkscrew = Math.max(fLorentz + 110, cue("tight corkscrew spirals locked onto magnetic field lines", -0.18));
  const fPictureBeads = Math.max(fCorkscrew + 110, cue("Picture beads threaded onto invisible wires", -0.15));
  const fSlideFreely = Math.max(fPictureBeads + 70, cue("slide freely along the wire", -0.15));
  const fPushSideways = Math.max(fSlideFreely + 75, cue("Push them sideways off the track", -0.15));
  const fZoomStep = Math.max(fPushSideways + 95, cue("zoom out step by step", -0.15));

  const fStartPoles = Math.max(fZoomStep + 140, cue("Start above Earth's poles", -0.15));
  const fSolarWind = Math.max(fStartPoles + 75, cue("supersonic plasma stream past us called the solar wind", -0.15));
  const fSpeed400 = Math.max(fSolarWind + 110, cue("four hundred to eight hundred kilometers per second", -0.15));
  const fEarth20s = Math.max(fSpeed400 + 60, cue("crossing Earth's width in twenty seconds", -0.15));
  const fDeflects = Math.max(fEarth20s + 60, cue("Earth's magnetic field deflects most of that storm", -0.15));
  const fPolesPlunge = Math.max(fDeflects + 110, cue("Near the poles, however, field lines plunge straight down", -0.15));
  const fFunnelAir = Math.max(fPolesPlunge + 180, cue("spiraling electrons funnel into our upper air", -0.15));
  const fAlt100 = Math.max(fFunnelAir + 70, cue("One hundred to one hundred fifty kilometers up", -0.15));
  const fGreenCurtains = Math.max(fAlt100 + 100, cue("paint glowing green curtains", -0.15));
  const fCrimson = Math.max(fGreenCurtains + 35, cue("Higher oxygen glows crimson", -0.15));
  const fViolet = Math.max(fCrimson + 55, cue("lower nitrogen flashes violet", -0.15));
  const fPlanetNeon = Math.max(fViolet + 85, cue("planetary neon sign powered by the Sun", -0.15));

  const fTraceSource = Math.max(fPlanetNeon + 65, cue("Trace that wind back to its source", -0.15));
  const fGiantBall = Math.max(fTraceSource + 105, cue("giant ball of plasma held by gravity", -0.15));
  const fCore15M = Math.max(fGiantBall + 75, cue("core burns at fifteen million degrees", -0.15));
  const fSurface5500 = Math.max(fCore15M + 60, cue("glowing surface cools to five thousand five hundred degrees", -0.15));
  const fCoronaStep = Math.max(fSurface5500 + 80, cue("Step above that surface into the solar corona", -0.15));
  const fJump1M = Math.max(fCoronaStep + 160, cue("Temperatures suddenly jump past one million degrees", -0.15));
  const fSuspects = Math.max(fJump1M + 85, cue("Magnetic waves and snapping field lines", -0.15));
  const fUnsolved = Math.max(fSuspects + 100, cue("exact heating balance remains unsolved", -0.15));

  const fCoronalLoops = Math.max(fUnsolved + 120, cue("towering coronal loops big enough to swallow dozens of Earths", -0.18));
  const fLoopsStart = fCoronalLoops - 85;
  const fLinesSnap = Math.max(fCoronalLoops + 130, cue("When twisted lines snap", -0.15));
  const fFlingCloud = Math.max(fLinesSnap + 55, cue("fling billion-ton clouds into space", -0.15));

  const fKeepZooming = Math.max(fFlingCloud + 55, cue("Keep zooming out", -0.15));
  const fOrion = Math.max(fKeepZooming + 70, cue("glowing plasma nurseries like the Orion Nebula", -0.15));
  const fMilkyWay = Math.max(fOrion + 80, cue("Zoom past our Milky Way", -0.15));
  const fVoidNotEmpty = Math.max(fMilkyWay + 110, cue("Even that void is not empty", -0.15));
  const fXrayFRB = Math.max(fVoidNotEmpty + 65, cue("X-ray telescopes and fast radio bursts confirm", -0.15));
  const fHalfAtoms = Math.max(fXrayFRB + 85, cue("over half of all ordinary atoms float in million-degree plasma filaments", -0.15));

  const fNinetyNine = Math.max(fHalfAtoms + 180, cue("Ninety-nine percent of visible reality", -0.15));
  const fBottleStar = Math.max(fNinetyNine + 260, cue("bottle a star on Earth", -0.15));
  const fTeaserStart = fBottleStar - 140;

  // ---------------- BEAT 1 ANIMATION PROGRESS ----------------
  const limbFadeOut = clamp01(1 - (frame - fBeadsIntro + 8) / 28);
  const b1AOut = ramp(frame, fBalloon - 12, fBalloon, 1, 0);
  const b1WiresIn = easeOutCubic(ramp(frame, fBeadsIntro, fBeadsIntro + 24, 0, 1));
  const b1ALabelAlpha = ramp(frame, fBeadsIntro + 4, fBeadsIntro + 20, 0, 1) * b1AOut;

  const b1BOut = ramp(frame, fCorkscrew - 12, fCorkscrew, 1, 0);
  const magnetIn = easeOutCubic(ramp(frame, fBalloon, fBalloon + 22, 0, 1));
  const balloonOut = ramp(frame, fPlasmaCannot - 10, fPlasmaCannot, 1, 0);
  const balloonX = interpolate(
    easeOutCubic(ramp(frame, fNeutralGlide, fPlasmaCannot - 12, 0, 1)),
    [0, 1],
    [430, 1460],
  );
  const neutralBadgeIn = ramp(frame, fNeutralGlide + 8, fNeutralGlide + 22, 0, 1) * balloonOut;

  const chargeIn = easeOutCubic(ramp(frame, fPlasmaCannot, fPlasmaCannot + 18, 0, 1));
  const chargeEnterX = interpolate(ramp(frame, fPlasmaCannot, fNudgeSideways, 0, 1), [0, 1], [380, 845]);
  const lorentzKick = easeOutCubic(ramp(frame, fNudgeSideways, fLorentz + 20, 0, 1));
  const lorentzArrowAlpha = ramp(frame, fNudgeSideways, fNudgeSideways + 16, 0, 1) * b1BOut;
  const lorentzPillAlpha = ramp(frame, fLorentz, fLorentz + 18, 0, 1) * b1BOut;
  const b1BLabelAlpha = ramp(frame, fBalloon + 4, fBalloon + 20, 0, 1) * b1BOut;

  const b1COut = ramp(frame, fZoomStep - 12, fZoomStep, 1, 0);
  const helixIn = easeOutCubic(ramp(frame, fCorkscrew, fCorkscrew + 24, 0, 1));
  const beadsTitleIn = ramp(frame, fPictureBeads, fPictureBeads + 18, 0, 1);
  const slideFreeIn = ramp(frame, fSlideFreely, fSlideFreely + 18, 0, 1);
  const slideShiftLeft = easeOutCubic(ramp(frame, fPushSideways, fPushSideways + 22, 0, 1));
  const pushBackIn = easeOutCubic(ramp(frame, fPushSideways, fPushSideways + 22, 0, 1));
  const b1CLabelAlpha = ramp(frame, fCorkscrew + 4, fCorkscrew + 20, 0, 1) * b1COut;

  const zoomStepIn = easeOutCubic(ramp(frame, fZoomStep, fZoomStep + 22, 0, 1));
  const b1DLabelAlpha = ramp(frame, fZoomStep + 4, fZoomStep + 20, 0, 1);

  // ---------------- BEAT 2 ANIMATION PROGRESS ----------------
  const b2AOut = ramp(frame, fAlt100 - 12, fAlt100, 1, 0);
  const earthIn = easeOutCubic(ramp(frame, fStartPoles, fStartPoles + 24, 0, 1));
  const windIn = easeOutCubic(ramp(frame, fSolarWind, fSolarWind + 24, 0, 1));
  const speedCardOut = ramp(frame, fPolesPlunge - 10, fPolesPlunge, 1, 0);
  const speedCardIn = easeOutCubic(ramp(frame, fSpeed400, fSpeed400 + 20, 0, 1)) * speedCardOut;
  const earth20sIn = ramp(frame, fEarth20s, fEarth20s + 18, 0, 1);
  const deflectIn = ramp(frame, fDeflects, fDeflects + 22, 0, 1) * speedCardOut;
  const plungeIn = easeOutCubic(ramp(frame, fPolesPlunge, fPolesPlunge + 24, 0, 1));
  const funnelIn = easeOutCubic(ramp(frame, fFunnelAir, fFunnelAir + 22, 0, 1));
  const b2ALabelAlpha = ramp(frame, fStartPoles + 4, fStartPoles + 20, 0, 1) * b2AOut;

  const auroraBgAlpha = ramp(frame, fGreenCurtains, fGreenCurtains + 28, 0, 0.44);
  const b2BIn = easeOutCubic(ramp(frame, fAlt100, fAlt100 + 24, 0, 1));
  const greenCurtainIn = easeOutCubic(ramp(frame, fGreenCurtains, fGreenCurtains + 22, 0, 1));
  const crimsonCurtainIn = easeOutCubic(ramp(frame, fCrimson, fCrimson + 22, 0, 1));
  const violetCurtainIn = easeOutCubic(ramp(frame, fViolet, fViolet + 22, 0, 1));
  const planetNeonIn = easeOutCubic(ramp(frame, fPlanetNeon, fPlanetNeon + 22, 0, 1));
  const b2BLabelAlpha = ramp(frame, fAlt100 + 4, fAlt100 + 20, 0, 1) * ramp(frame, fTraceSource - 12, fTraceSource, 1, 0);

  // ---------------- BEAT 3 ANIMATION PROGRESS ----------------
  const sunBgAlpha = ramp(frame, fTraceSource, fTraceSource + 28, 0, 0.36);
  const b3AOut = ramp(frame, fCoronaStep - 12, fCoronaStep, 1, 0);
  const sunIn = easeOutCubic(ramp(frame, fTraceSource, fTraceSource + 24, 0, 1));
  const gravityHoldOut = ramp(frame, fCore15M - 10, fCore15M, 1, 0);
  const gravityIn = easeOutCubic(ramp(frame, fGiantBall, fGiantBall + 20, 0, 1)) * gravityHoldOut;
  const sunShiftLeft = easeOutCubic(ramp(frame, fCore15M, fCore15M + 26, 0, 1));
  const coreCardIn = easeOutCubic(ramp(frame, fCore15M + 4, fCore15M + 22, 0, 1));
  const surfaceCardIn = easeOutCubic(ramp(frame, fSurface5500, fSurface5500 + 22, 0, 1));
  const b3ALabelAlpha = ramp(frame, fTraceSource + 4, fTraceSource + 20, 0, 1) * b3AOut;

  const chartIn = easeOutCubic(ramp(frame, fCoronaStep, fCoronaStep + 24, 0, 1));
  const coronaJumpP = easeOutCubic(ramp(frame, fJump1M, fJump1M + 32, 0, 1));
  const suspectsIn = easeOutCubic(ramp(frame, fSuspects, fSuspects + 22, 0, 1));
  const unsolvedIn = ramp(frame, fUnsolved, fUnsolved + 20, 0, 1);
  const b3BLabelAlpha = ramp(frame, fCoronaStep + 4, fCoronaStep + 20, 0, 1) * ramp(frame, fLoopsStart - 12, fLoopsStart, 1, 0);

  // ---------------- BEAT 4 ANIMATION PROGRESS ----------------
  const loopsSceneIn = easeOutCubic(ramp(frame, fLoopsStart, fLoopsStart + 24, 0, 1));
  const earthScaleOut = ramp(frame, fLinesSnap - 12, fLinesSnap, 1, 0);
  const earthScaleIn = easeOutCubic(ramp(frame, fCoronalLoops, fCoronalLoops + 22, 0, 1)) * earthScaleOut;
  const snapP = easeOutCubic(ramp(frame, fLinesSnap, fLinesSnap + 24, 0, 1));
  const cmeFlyP = easeOutCubic(ramp(frame, fFlingCloud, fFlingCloud + 42, 0, 1));
  const cmeBadgeIn = ramp(frame, fFlingCloud + 4, fFlingCloud + 22, 0, 1);
  const b4LabelAlpha = ramp(frame, fLoopsStart + 4, fLoopsStart + 20, 0, 1) * ramp(frame, fKeepZooming - 12, fKeepZooming, 1, 0);

  // ---------------- BEAT 5 ANIMATION PROGRESS ----------------
  const cosmicBgAlpha = ramp(frame, fOrion, fOrion + 28, 0, 0.42);
  const b5AOut = ramp(frame, fMilkyWay - 12, fMilkyWay, 1, 0);
  const zoomOutRingIn = easeOutCubic(ramp(frame, fKeepZooming, fKeepZooming + 20, 0, 1));
  const orionIn = easeOutCubic(ramp(frame, fOrion, fOrion + 26, 0, 1));
  const b5ALabelAlpha = ramp(frame, fKeepZooming + 4, fKeepZooming + 20, 0, 1) * b5AOut;

  const milkyWayIn = easeOutCubic(ramp(frame, fMilkyWay, fMilkyWay + 22, 0, 1));
  const milkyShrinkP = easeOutCubic(ramp(frame, fVoidNotEmpty - 15, fVoidNotEmpty + 28, 0, 1));
  const webFilamentsIn = easeOutCubic(ramp(frame, fVoidNotEmpty, fVoidNotEmpty + 28, 0, 1));
  const voidBadgeOut = ramp(frame, fXrayFRB - 10, fXrayFRB, 1, 0);
  const xrayFrbIn = easeOutCubic(ramp(frame, fXrayFRB, fXrayFRB + 22, 0, 1));
  const halfAtomsIn = easeOutCubic(ramp(frame, fHalfAtoms, fHalfAtoms + 24, 0, 1));
  const b5BCLabelAlpha = ramp(frame, fMilkyWay + 4, fMilkyWay + 20, 0, 1) * ramp(frame, fNinetyNine - 12, fNinetyNine, 1, 0);

  // ---------------- BEAT 6 ANIMATION PROGRESS ----------------
  const b6AOut = ramp(frame, fTeaserStart - 12, fTeaserStart, 1, 0);
  const hero99In = easeOutCubic(ramp(frame, fNinetyNine, fNinetyNine + 26, 0, 1));
  const b6ALabelAlpha = ramp(frame, fNinetyNine + 4, fNinetyNine + 20, 0, 1) * b6AOut;

  const teaserIn = easeOutCubic(ramp(frame, fTeaserStart, fTeaserStart + 26, 0, 1));
  const bottleHookIn = easeOutCubic(ramp(frame, fBottleStar, fBottleStar + 22, 0, 1));
  const b6BLabelAlpha = ramp(frame, fTeaserStart + 4, fTeaserStart + 20, 0, 1);

  return (
    <AbsoluteFill>
      {/* ===================== BEAT 1: Anchor #4 - Beads on Wires & Lorentz Force ===================== */}
      <StageBeat frame={frame} from={0} to={fStartPoles - 6} fade={10}>
        <svg
          width={1920}
          height={1080}
          viewBox="0 0 1920 1080"
          style={{ position: "absolute", inset: 0 }}
        >
          <defs>
            <linearGradient id="ch4_b1_limb" gradientUnits="userSpaceOnUse" x1={960} y1={860} x2={960} y2={1080}>
              <stop offset="0%" stopColor={C.cyan} stopOpacity={0.34} />
              <stop offset="100%" stopColor="#040814" stopOpacity={0.95} />
            </linearGradient>
            <linearGradient id="ch4_b1_wire" gradientUnits="userSpaceOnUse" x1={260} y1={0} x2={1660} y2={0}>
              <stop offset="0%" stopColor={C.cyan} stopOpacity={0.15} />
              <stop offset="50%" stopColor={C.cyan} stopOpacity={0.95} />
              <stop offset="100%" stopColor={C.cyan} stopOpacity={0.15} />
            </linearGradient>
            <radialGradient id="ch4_b1_balloon" gradientUnits="userSpaceOnUse" cx={-12} cy={-16} r={58}>
              <stop offset="0%" stopColor="#f5fbff" />
              <stop offset="65%" stopColor="#9ec2f5" />
              <stop offset="100%" stopColor="#4668a3" />
            </radialGradient>
          </defs>

          {/* Subtle drifting deep space stars */}
          {STARS.map((st, idx) => {
            const sx = (st.x + frame * (0.14 + (idx % 3) * 0.06)) % 1920;
            const tw = 0.28 + st.tw * 0.35 + Math.sin(frame * 0.06 + idx) * 0.16;
            return <circle key={idx} cx={sx.toFixed(1)} cy={st.y} r={st.r} fill="#d7e6ff" opacity={clamp01(tw)} />;
          })}

          {/* 1A: Stepping Outside Earth's Air -> Glowing Beads on Invisible Wires */}
          {b1AOut > 0.01 && (
            <g opacity={b1AOut}>
              {limbFadeOut > 0.01 && (
                <g opacity={limbFadeOut}>
                  <ellipse cx={960} cy={1490} rx={1250} ry={610} fill="url(#ch4_b1_limb)" stroke="#4aaeff" strokeWidth={3} />
                </g>
              )}

              {b1WiresIn > 0.01 && (
                <g opacity={b1WiresIn}>
                  {[390, 520, 650].map((wy, wi) => {
                    const span = b1WiresIn;
                    const x0 = 960 - 690 * span;
                    const x1 = 960 + 690 * span;
                    return (
                      <g key={wi}>
                        <line x1={x0} y1={wy} x2={x1} y2={wy} stroke="url(#ch4_b1_wire)" strokeWidth={3.2} />
                        {[0, 1, 2].map((bi) => {
                          const cyc = (Math.max(0, frame - fBeadsIntro) * (0.0085 + wi * 0.002) + bi * 0.33 + wi * 0.11) % 1;
                          const bx = 310 + cyc * 1300;
                          const color = (bi + wi) % 2 === 0 ? C.cyan : C.gold;
                          return (
                            <circle
                              key={bi}
                              cx={bx.toFixed(1)}
                              cy={wy}
                              r={13}
                              fill={color}
                              style={{ filter: svgGlow(color, 10) }}
                            />
                          );
                        })}
                      </g>
                    );
                  })}

                  <BadgeBox x={960} y={845} text="CHARGES LOCKED TO MAGNETIC TRACKS" color={C.cyan} fontSize={24} />
                </g>
              )}
            </g>
          )}

          {/* 1B: Neutral Balloon Glides Straight vs Plasma Charge Lorentz Sideways Deflection */}
          {magnetIn > 0.01 && b1BOut > 0.01 && (
            <g opacity={magnetIn * b1BOut}>
              <FactModelPill kind="fact" x={960} y={142} alpha={lorentzPillAlpha} />

              {/* Magnetic Poles & Downward B-Field Lines */}
              <g>
                {[840, 900, 960, 1020, 1080].map((fx, fi) => (
                  <g key={fi}>
                    <line
                      x1={fx}
                      y1={286}
                      x2={fx}
                      y2={722}
                      stroke="#59b8ff"
                      strokeWidth={2.4}
                      strokeDasharray="10 8"
                      opacity={0.72}
                    />
                    <SvgArrow x1={fx} y1={585} x2={fx} y2={625} color="#59b8ff" width={2.4} head={9} alpha={0.85} />
                  </g>
                ))}
                <text x={1155} y={345} fontFamily={MONO} fontSize={19} fontWeight={800} fill="#72c4ff">
                  MAGNETIC FIELD
                </text>

                <rect x={835} y={222} width={250} height={60} rx={14} fill="#381020" stroke="#ff5e78" strokeWidth={3} />
                <text x={960} y={261} textAnchor="middle" fontFamily={MONO} fontSize={28} fontWeight={900} fill="#ff738b">
                  N POLE
                </text>

                <rect x={835} y={730} width={250} height={60} rx={14} fill="#0c2647" stroke={C.cyan} strokeWidth={3} />
                <text x={960} y={769} textAnchor="middle" fontFamily={MONO} fontSize={28} fontWeight={900} fill={C.cyan}>
                  S POLE
                </text>
              </g>

              {/* Part 1: Neutral Helium Balloon glides right through */}
              {balloonOut > 0.01 && (
                <g opacity={balloonOut}>
                  <path
                    d="M 430,505 L 1460,505"
                    fill="none"
                    stroke="#9eb7e0"
                    strokeWidth={3}
                    strokeDasharray="8 8"
                    opacity={0.5}
                  />
                  <g transform={`translate(${balloonX.toFixed(1)}, 505)`}>
                    <line x1={0} y1={52} x2={0} y2={92} stroke="#a6bddf" strokeWidth={2.5} />
                    <ellipse cx={0} cy={0} rx={44} ry={52} fill="url(#ch4_b1_balloon)" stroke="#e6f2ff" strokeWidth={2.5} />
                    <text y={8} textAnchor="middle" fontFamily={MONO} fontSize={24} fontWeight={900} fill="#081633">
                      He (0)
                    </text>
                  </g>
                  <BadgeBox
                    x={960}
                    y={885}
                    text="NEUTRAL GAS: IGNORES MAGNETISM"
                    color="#a2bce3"
                    fontSize={22}
                    icon="cross"
                    alpha={neutralBadgeIn}
                  />
                </g>
              )}

              {/* Part 2: Free Plasma Charge enters & bends sideways under Lorentz Force */}
              {chargeIn > 0.01 && (
                <g opacity={chargeIn}>
                  {/* Trajectory line up to B-field */}
                  <line x1={380} y1={505} x2={845} y2={505} stroke={C.cyan} strokeWidth={3.5} opacity={0.75} />

                  {/* Deflected trajectory after Lorentz kick */}
                  {lorentzKick > 0.01 && (
                    <path
                      d="M 845,505 Q 1035,505 1135,688"
                      fill="none"
                      stroke={C.gold}
                      strokeWidth={4.5}
                      strokeDasharray="10 6"
                      opacity={lorentzKick}
                      style={{ filter: svgGlow(C.gold, 8) }}
                    />
                  )}

                  {/* Animated charge particle */}
                  {(() => {
                    const p = lorentzKick;
                    const cx = p < 0.01 ? chargeEnterX : (1 - p) * (1 - p) * 845 + 2 * (1 - p) * p * 1035 + p * p * 1135;
                    const cy = p < 0.01 ? 505 : (1 - p) * (1 - p) * 505 + 2 * (1 - p) * p * 505 + p * p * 688;
                    return (
                      <g transform={`translate(${cx.toFixed(1)}, ${cy.toFixed(1)})`}>
                        <circle r={22} fill="#0b2848" stroke={C.cyan} strokeWidth={3.5} style={{ filter: svgGlow(C.cyan, 12) }} />
                        <text y={8} textAnchor="middle" fontFamily={MONO} fontSize={26} fontWeight={900} fill="#ffffff">
                          -
                        </text>
                      </g>
                    );
                  })()}

                  {/* Sideways Force Arrow strictly above deflection zone */}
                  {lorentzArrowAlpha > 0.01 && (
                    <g opacity={lorentzArrowAlpha}>
                      <SvgArrow x1={890} y1={420} x2={980} y2={486} color={C.gold} width={4} head={12} />
                      <text x={770} y={405} textAnchor="middle" fontFamily={MONO} fontSize={20} fontWeight={800} fill={C.gold}>
                        SIDEWAYS KICK
                      </text>
                    </g>
                  )}

                  <BadgeBox
                    x={960}
                    y={885}
                    text="LORENTZ FORCE: SIDEWAYS DEFLECTION"
                    color={C.gold}
                    fontSize={23}
                    icon="check"
                    alpha={lorentzPillAlpha}
                  />
                </g>
              )}
            </g>
          )}

          {/* 1C: 3D Interleaved Corkscrew Spirals Locked onto Invisible Wires */}
          {helixIn > 0.01 && b1COut > 0.01 && (
            <g opacity={helixIn * b1COut}>
              <BadgeBox
                x={960}
                y={208}
                text="BEADS THREADED ON INVISIBLE WIRES"
                color={C.cyan}
                fontSize={22}
                alpha={beadsTitleIn}
              />

              {/* Upper Track: Light Electron tight rapid corkscrew */}
              {(() => {
                const phase = Math.max(0, frame - fCorkscrew) * 0.14;
                const { backPaths, frontPaths } = buildHelixSegments(280, 1640, 425, 36, 9, phase);
                const beadX = 360 + ((Math.max(0, frame - fCorkscrew) * 4.2) % 1180);
                const beadAng = ((beadX - 280) / 1360) * 9 * Math.PI * 2 - phase;
                const beadY = 425 + Math.sin(beadAng) * 36;
                return (
                  <g>
                    <text x={280} y={338} fontFamily={MONO} fontSize={20} fontWeight={800} fill={C.cyan}>
                      ELECTRON (-): TIGHT SPIRAL
                    </text>
                    {backPaths.map((d, idx) => (
                      <path key={`eb-${idx}`} d={d} fill="none" stroke={C.cyan} strokeWidth={3} opacity={0.3} />
                    ))}
                    <line x1={260} y1={425} x2={1660} y2={425} stroke="#9ec4ff" strokeWidth={4} />
                    {frontPaths.map((d, idx) => (
                      <path key={`ef-${idx}`} d={d} fill="none" stroke={C.cyan} strokeWidth={3.8} style={{ filter: svgGlow(C.cyan, 6) }} />
                    ))}
                    <circle cx={beadX.toFixed(1)} cy={beadY.toFixed(1)} r={13} fill="#e8fdff" stroke={C.cyan} strokeWidth={3} style={{ filter: svgGlow(C.cyan, 10) }} />
                    {slideFreeIn > 0.01 && (
                      <SvgArrow x1={1460} y1={355} x2={1635} y2={355} color={C.green} width={4} head={12} alpha={slideFreeIn} />
                    )}
                  </g>
                );
              })()}

              {/* Lower Track: Heavy Ion wider spiral + Sideways Push Restoring Snap */}
              {(() => {
                const phase = Math.max(0, frame - fCorkscrew) * 0.085;
                const { backPaths, frontPaths } = buildHelixSegments(280, 1640, 645, 62, 5.5, phase);
                const beadX = 420 + ((Math.max(0, frame - fCorkscrew) * 2.5) % 1080);
                const beadAng = ((beadX - 280) / 1360) * 5.5 * Math.PI * 2 - phase;
                const beadY = 645 + Math.sin(beadAng) * 62;
                return (
                  <g>
                    <text x={280} y={548} fontFamily={MONO} fontSize={20} fontWeight={800} fill={C.gold}>
                      HEAVY ION (+): WIDE SPIRAL
                    </text>
                    {backPaths.map((d, idx) => (
                      <path key={`ib-${idx}`} d={d} fill="none" stroke={C.gold} strokeWidth={3.5} opacity={0.32} />
                    ))}
                    <line x1={260} y1={645} x2={1660} y2={645} stroke="#9ec4ff" strokeWidth={4} />
                    {frontPaths.map((d, idx) => (
                      <path key={`if-${idx}`} d={d} fill="none" stroke={C.gold} strokeWidth={4.2} style={{ filter: svgGlow(C.gold, 6) }} />
                    ))}
                    <circle cx={beadX.toFixed(1)} cy={beadY.toFixed(1)} r={16} fill="#fff3c4" stroke={C.gold} strokeWidth={3} style={{ filter: svgGlow(C.gold, 10) }} />

                    {/* Sideways Push -> Magnetism Bends Right Back onto Wire */}
                    {pushBackIn > 0.01 && (
                      <g opacity={pushBackIn}>
                        <SvgArrow x1={1150} y1={645} x2={1150} y2={760} color="#ff607c" width={3.5} head={10} dashed="6 5" />
                        <path
                          d="M 1150,760 C 1225,775 1275,720 1300,655"
                          fill="none"
                          stroke={C.cyan}
                          strokeWidth={4}
                          style={{ filter: svgGlow(C.cyan, 8) }}
                        />
                        <SvgArrow x1={1290} y1={680} x2={1302} y2={650} color={C.cyan} width={3.5} head={10} />
                        <text x={1405} y={796} textAnchor="middle" fontFamily={MONO} fontSize={19} fontWeight={800} fill={C.cyan}>
                          SNAPS BACK ONTO WIRE
                        </text>
                      </g>
                    )}
                  </g>
                );
              })()}

              <BadgeBox
                x={interpolate(slideShiftLeft, [0, 1], [960, 585])}
                y={885}
                text="SLIDE FREELY ALONG WIRE"
                color={C.green}
                fontSize={21}
                icon="check"
                alpha={slideFreeIn}
              />
              <BadgeBox
                x={1335}
                y={885}
                text="LOCKED SIDEWAYS TO TRACK"
                color={C.cyan}
                fontSize={21}
                icon="lock"
                alpha={pushBackIn}
              />
            </g>
          )}

          {/* 1D: Cosmic Scale Zoom-Out Teaser Ring */}
          {zoomStepIn > 0.01 && (
            <g opacity={zoomStepIn}>
              {[135, 225, 315, 405].map((rr, idx) => {
                const scalePulse = 1 + Math.sin(frame * 0.06 - idx * 0.8) * 0.03;
                return (
                  <circle
                    key={idx}
                    cx={960}
                    cy={535}
                    r={(rr * scalePulse).toFixed(1)}
                    fill="none"
                    stroke={idx === 0 ? C.green : idx === 1 ? C.gold : idx === 2 ? "#e078ff" : C.cyan}
                    strokeWidth={3}
                    strokeDasharray="16 10"
                    opacity={0.78 - idx * 0.12}
                  />
                );
              })}
              <text x={960} y={400} textAnchor="middle" fontFamily={MONO} fontSize={22} fontWeight={800} fill={C.green}>
                01 // POLAR AURORAS
              </text>
              <text x={960} y={310} textAnchor="middle" fontFamily={MONO} fontSize={22} fontWeight={800} fill={C.gold}>
                02 // SOLAR CORONA
              </text>
              <text x={960} y={220} textAnchor="middle" fontFamily={MONO} fontSize={22} fontWeight={800} fill="#e078ff">
                03 // INTERSTELLAR NEBULAE
              </text>
              <text x={960} y={920} textAnchor="middle" fontFamily={MONO} fontSize={24} fontWeight={900} fill={C.cyan}>
                04 // THE MILLION-DEGREE COSMIC WEB
              </text>
            </g>
          )}
        </svg>

        {b1ALabelAlpha > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: b1ALabelAlpha, pointerEvents: "none" }}>
            <MinimalLabel x={960} y={74} text="ANCHOR 4: BEADS ON INVISIBLE WIRES" color={C.cyan} size={35} />
          </div>
        )}
        {b1BLabelAlpha > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: b1BLabelAlpha, pointerEvents: "none" }}>
            <MinimalLabel x={960} y={74} text="NEUTRAL GAS VS. LORENTZ FORCE" color={C.gold} size={35} />
          </div>
        )}
        {b1CLabelAlpha > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: b1CLabelAlpha, pointerEvents: "none" }}>
            <MinimalLabel x={960} y={74} text="CORKSCREW SPIRALS ON MAGNETIC LINES" color={C.cyan} size={34} />
          </div>
        )}
        {b1DLabelAlpha > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: b1DLabelAlpha, pointerEvents: "none" }}>
            <MinimalLabel x={960} y={74} text="ONE RULE SCULPTS THE COSMOS" color={C.cyan} size={36} />
          </div>
        )}
      </StageBeat>

      {/* ===================== BEAT 2: Solar Wind & Earth's Polar Auroras ===================== */}
      <StageBeat frame={frame} from={fStartPoles - 6} to={fTraceSource - 6} fade={10}>
        <KineticIllustration
          src="plasma/media/ch4-aurora-curtains.jpg"
          alpha={auroraBgAlpha}
          zoomFrom={1.0}
          zoomTo={1.08}
          progress={clamp01((frame - fGreenCurtains) / Math.max(1, fTraceSource - fGreenCurtains))}
          tintOpacity={0.28}
        />

        <svg
          width={1920}
          height={1080}
          viewBox="0 0 1920 1080"
          style={{ position: "absolute", inset: 0 }}
        >
          <defs>
            <radialGradient id="ch4_b2_earth" gradientUnits="userSpaceOnUse" cx={1230} cy={510} r={120}>
              <stop offset="0%" stopColor="#42b0ff" />
              <stop offset="55%" stopColor="#144d96" />
              <stop offset="100%" stopColor="#051633" />
            </radialGradient>
            <linearGradient id="ch4_b2_green" gradientUnits="userSpaceOnUse" x1={800} y1={450} x2={800} y2={640}>
              <stop offset="0%" stopColor="#3dffa0" stopOpacity={0.85} />
              <stop offset="100%" stopColor="#3dffa0" stopOpacity={0.14} />
            </linearGradient>
            <linearGradient id="ch4_b2_crimson" gradientUnits="userSpaceOnUse" x1={800} y1={255} x2={800} y2={420}>
              <stop offset="0%" stopColor="#ff4d6d" stopOpacity={0.8} />
              <stop offset="100%" stopColor="#ff4d6d" stopOpacity={0.12} />
            </linearGradient>
            <linearGradient id="ch4_b2_violet" gradientUnits="userSpaceOnUse" x1={800} y1={660} x2={800} y2={785}>
              <stop offset="0%" stopColor="#c478ff" stopOpacity={0.8} />
              <stop offset="100%" stopColor="#c478ff" stopOpacity={0.14} />
            </linearGradient>
            <linearGradient id="ch4_b2_ground" gradientUnits="userSpaceOnUse" x1={960} y1={830} x2={960} y2={1080}>
              <stop offset="0%" stopColor="#0b1b38" />
              <stop offset="100%" stopColor="#040814" />
            </linearGradient>
          </defs>

          {/* 2A: Magnetosphere Shield & Polar Electron Funnels */}
          {earthIn > 0.01 && b2AOut > 0.01 && (
            <g opacity={earthIn * b2AOut}>
              {/* Outer Dipole Magnetic Loops + Swept Night Tail */}
              <path d="M 1260,435 C 940,360 940,720 1260,645" fill="none" stroke={C.cyan} strokeWidth={3} opacity={0.62} />
              <path d="M 1260,435 C 830,275 830,805 1260,645" fill="none" stroke={C.cyan} strokeWidth={2.5} opacity={0.44} />
              <path d="M 1260,435 C 1480,310 1630,360 1740,420" fill="none" stroke={C.cyan} strokeWidth={2.5} opacity={0.4} />
              <path d="M 1260,645 C 1480,770 1630,720 1740,660" fill="none" stroke={C.cyan} strokeWidth={2.5} opacity={0.4} />

              {/* Polar Cusp Funnel Lines plunging down into North & South Poles */}
              <path
                d="M 960,260 C 1110,270 1200,340 1255,436"
                fill="none"
                stroke={plungeIn > 0.1 ? C.green : C.cyan}
                strokeWidth={plungeIn > 0.1 ? 5 : 2.8}
                style={plungeIn > 0.1 ? { filter: svgGlow(C.green, 10) } : undefined}
              />
              <path
                d="M 960,820 C 1110,810 1200,740 1255,644"
                fill="none"
                stroke={plungeIn > 0.1 ? C.green : C.cyan}
                strokeWidth={plungeIn > 0.1 ? 5 : 2.8}
                style={plungeIn > 0.1 ? { filter: svgGlow(C.green, 10) } : undefined}
              />

              {/* Earth Globe */}
              <circle cx={1260} cy={540} r={106} fill="url(#ch4_b2_earth)" stroke="#62c4ff" strokeWidth={3.5} style={{ filter: svgGlow("#2a8cff", 10) }} />
              <path d="M 1220,490 Q 1250,480 1270,515 Q 1245,550 1215,545 Z" fill="#2bd68d" opacity={0.45} />
              <text x={1260} y={548} textAnchor="middle" fontFamily={MONO} fontSize={20} fontWeight={800} fill="#ffffff">
                EARTH
              </text>

              {/* Solar Wind Stream & Bow Shock Deflection */}
              {windIn > 0.01 && (
                <g opacity={windIn}>
                  {[0, 1, 2, 3, 4, 5].map((k) => {
                    const y = 390 + k * 88;
                    const cyc = ((Math.max(0, frame - fSolarWind) * 0.032 + k * 0.19) % 1);
                    const x = 140 + cyc * 610;
                    return (
                      <g key={k}>
                        <line x1={120} y1={y} x2={750} y2={y} stroke={C.gold} strokeWidth={2.2} strokeDasharray="14 14" opacity={0.35} />
                        <circle cx={x.toFixed(1)} cy={y} r={6.5} fill={C.gold} style={{ filter: svgGlow(C.gold, 8) }} />
                      </g>
                    );
                  })}

                  {/* Bow Shock Shield Arc */}
                  <path
                    d="M 1050,185 Q 720,540 1050,895"
                    fill="none"
                    stroke={deflectIn > 0.1 ? C.cyan : "#ffd27a"}
                    strokeWidth={deflectIn > 0.1 ? 7 : 3.5}
                    opacity={0.45 + deflectIn * 0.5}
                    style={deflectIn > 0.1 ? { filter: svgGlow(C.cyan, 14) } : undefined}
                  />
                  {deflectIn > 0.1 && (
                    <g opacity={deflectIn}>
                      <path d="M 740,420 Q 820,250 1180,205" fill="none" stroke={C.gold} strokeWidth={3} strokeDasharray="10 8" />
                      <path d="M 740,660 Q 820,830 1180,875" fill="none" stroke={C.gold} strokeWidth={3} strokeDasharray="10 8" />
                      <SvgArrow x1={1120} y1={212} x2={1195} y2={204} color={C.gold} width={3.5} head={10} />
                      <SvgArrow x1={1120} y1={868} x2={1195} y2={876} color={C.gold} width={3.5} head={10} />
                    </g>
                  )}
                </g>
              )}

              {/* Left Solar Wind Speed Telemetry Card strictly above streams (retires on fPolesPlunge) */}
              {speedCardIn > 0.01 && (
                <g opacity={speedCardIn} transform="translate(395, 232)">
                  <rect x={-245} y={-83} width={490} height={166} rx={22} fill="#08142e" fillOpacity={0.94} stroke={C.gold} strokeWidth={2.8} />
                  <text x={0} y={-34} textAnchor="middle" fontFamily={MONO} fontSize={20} fontWeight={800} fill={C.gold}>
                    SUPERSONIC SOLAR WIND
                  </text>
                  <text x={0} y={14} textAnchor="middle" fontFamily={MONO} fontSize={34} fontWeight={900} fill="#ffffff">
                    400 - 800 km/s
                  </text>
                  {earth20sIn > 0.01 && (
                    <text x={0} y={56} textAnchor="middle" fontFamily={INTER} fontSize={22} fontWeight={700} fill={C.cyan} opacity={earth20sIn}>
                      Crosses Earth's width in 20 s
                    </text>
                  )}
                </g>
              )}

              <BadgeBox
                x={960}
                y={925}
                text="EARTH'S MAGNETIC SHIELD DEFLECTS STORM"
                color={C.cyan}
                fontSize={22}
                icon="check"
                alpha={deflectIn}
              />

              {/* Polar Funnel Label & Spiraling Funneling Electrons */}
              {plungeIn > 0.01 && (
                <g opacity={plungeIn}>
                  <BadgeBox x={1350} y={240} text="POLAR MAGNETIC FUNNEL" color={C.green} fontSize={22} />
                  <SvgArrow x1={1310} y1={276} x2={1265} y2={415} color={C.green} width={3.5} head={11} />
                </g>
              )}

              {funnelIn > 0.01 && [0, 1, 2, 3].map((k) => {
                const p = ((Math.max(0, frame - fFunnelAir) * 0.028 + k * 0.25) % 1);
                const topX = 960 + (1255 - 960) * p;
                const topY = 260 + (436 - 260) * Math.pow(p, 1.35) + Math.sin(p * 26 + k) * (1 - p * 0.65) * 14;
                const botY = 820 - (820 - 644) * Math.pow(p, 1.35) + Math.sin(p * 26 + k) * (1 - p * 0.65) * 14;
                return (
                  <g key={k} opacity={funnelIn}>
                    <circle cx={topX.toFixed(1)} cy={topY.toFixed(1)} r={7} fill="#9effd6" style={{ filter: svgGlow(C.green, 8) }} />
                    <circle cx={topX.toFixed(1)} cy={botY.toFixed(1)} r={7} fill="#9effd6" style={{ filter: svgGlow(C.green, 8) }} />
                  </g>
                );
              })}
            </g>
          )}

          {/* 2B: Altitude-Layered Polar Aurora Curtains */}
          {b2BIn > 0.01 && (
            <g opacity={b2BIn}>
              <FactModelPill kind="fact" x={960} y={142} alpha={planetNeonIn} />

              {/* Left Altitude Scale Axis */}
              <g>
                <line x1={230} y1={245} x2={230} y2={815} stroke="#6387c9" strokeWidth={3} />
                {[
                  { y: 340, t: "220 KM+" },
                  { y: 550, t: "100 - 150 KM" },
                  { y: 720, t: "< 100 KM" },
                ].map((tick, idx) => (
                  <g key={idx}>
                    <line x1={215} y1={tick.y} x2={245} y2={tick.y} stroke="#8bb5ff" strokeWidth={3} />
                    <text x={200} y={tick.y + 7} textAnchor="end" fontFamily={MONO} fontSize={19} fontWeight={800} fill="#b8d4ff">
                      {tick.t}
                    </text>
                  </g>
                ))}
              </g>

              {/* Polar Earth Ground Horizon Arc */}
              <path d="M 0,895 Q 960,825 1920,895 L 1920,1080 L 0,1080 Z" fill="url(#ch4_b2_ground)" stroke="#2c5394" strokeWidth={3} />

              {/* Green Oxygen Curtain (100 - 150 km) */}
              {greenCurtainIn > 0.01 && (
                <g opacity={greenCurtainIn}>
                  <path
                    d={buildCurtainPath(465, 630, frame, 0)}
                    fill="url(#ch4_b2_green)"
                    stroke={C.green}
                    strokeWidth={2.5}
                    style={{ filter: svgGlow(C.green, 12) }}
                  />
                  <g transform="translate(1555, 550)">
                    <rect x={-235} y={-56} width={470} height={112} rx={18} fill="#071e19" fillOpacity={0.94} stroke={C.green} strokeWidth={2.8} />
                    <text x={0} y={-10} textAnchor="middle" fontFamily={MONO} fontSize={19} fontWeight={800} fill={C.green}>
                      100 - 150 KM // OXYGEN
                    </text>
                    <text x={0} y={28} textAnchor="middle" fontFamily={INTER} fontSize={25} fontWeight={800} fill="#ffffff">
                      Glows Bright Green
                    </text>
                  </g>
                </g>
              )}

              {/* Higher Oxygen Crimson Curtain */}
              {crimsonCurtainIn > 0.01 && (
                <g opacity={crimsonCurtainIn}>
                  <path
                    d={buildCurtainPath(260, 415, frame, 1.8)}
                    fill="url(#ch4_b2_crimson)"
                    stroke="#ff4d6d"
                    strokeWidth={2.5}
                    style={{ filter: svgGlow("#ff4d6d", 12) }}
                  />
                  <g transform="translate(1555, 340)">
                    <rect x={-235} y={-56} width={470} height={112} rx={18} fill="#210914" fillOpacity={0.94} stroke="#ff4d6d" strokeWidth={2.8} />
                    <text x={0} y={-10} textAnchor="middle" fontFamily={MONO} fontSize={19} fontWeight={800} fill="#ff738f">
                      HIGHER ALTITUDE // OXYGEN
                    </text>
                    <text x={0} y={28} textAnchor="middle" fontFamily={INTER} fontSize={25} fontWeight={800} fill="#ffffff">
                      Glows Deep Crimson
                    </text>
                  </g>
                </g>
              )}

              {/* Lower Nitrogen Violet Curtain */}
              {violetCurtainIn > 0.01 && (
                <g opacity={violetCurtainIn}>
                  <path
                    d={buildCurtainPath(665, 780, frame, 3.4)}
                    fill="url(#ch4_b2_violet)"
                    stroke="#c478ff"
                    strokeWidth={2.5}
                    style={{ filter: svgGlow("#c478ff", 12) }}
                  />
                  <g transform="translate(1555, 720)">
                    <rect x={-235} y={-56} width={470} height={112} rx={18} fill="#180a29" fillOpacity={0.94} stroke="#c478ff" strokeWidth={2.8} />
                    <text x={0} y={-10} textAnchor="middle" fontFamily={MONO} fontSize={19} fontWeight={800} fill="#d69eff">
                      LOWER ALTITUDE // NITROGEN
                    </text>
                    <text x={0} y={28} textAnchor="middle" fontFamily={INTER} fontSize={25} fontWeight={800} fill="#ffffff">
                      Flashes Electric Violet
                    </text>
                  </g>
                </g>
              )}

              <BadgeBox
                x={960}
                y={945}
                text="A PLANETARY NEON SIGN POWERED BY THE SUN"
                color={C.green}
                fontSize={23}
                alpha={planetNeonIn}
              />
            </g>
          )}
        </svg>

        {b2ALabelAlpha > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: b2ALabelAlpha, pointerEvents: "none" }}>
            <MinimalLabel x={960} y={74} text="SOLAR WIND MEETS EARTH'S SHIELD" color={C.cyan} size={35} />
          </div>
        )}
        {b2BLabelAlpha > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: b2BLabelAlpha, pointerEvents: "none" }}>
            <MinimalLabel x={960} y={74} text="UPPER ATMOSPHERE AURORA SPECTRUM" color={C.green} size={35} />
          </div>
        )}
      </StageBeat>

      {/* ===================== BEAT 3: The Sun & Solar Corona Heating Mystery ===================== */}
      <StageBeat frame={frame} from={fTraceSource - 6} to={fLoopsStart - 6} fade={10}>
        <KineticIllustration
          src="plasma/media/ch4-solar-corona-loops.jpg"
          alpha={sunBgAlpha}
          zoomFrom={1.0}
          zoomTo={1.08}
          progress={clamp01((frame - fTraceSource) / Math.max(1, fLoopsStart - fTraceSource))}
          tintOpacity={0.32}
        />

        <svg
          width={1920}
          height={1080}
          viewBox="0 0 1920 1080"
          style={{ position: "absolute", inset: 0 }}
        >
          <defs>
            <radialGradient id="ch4_b3_corona" gradientUnits="userSpaceOnUse" cx={0} cy={0} r={310}>
              <stop offset="45%" stopColor="#ffae2b" stopOpacity={0.55} />
              <stop offset="100%" stopColor="#ff5e00" stopOpacity={0} />
            </radialGradient>
            <radialGradient id="ch4_b3_sun" gradientUnits="userSpaceOnUse" cx={0} cy={0} r={215}>
              <stop offset="0%" stopColor="#fffce8" />
              <stop offset="36%" stopColor="#ffd24d" />
              <stop offset="78%" stopColor="#ff7315" />
              <stop offset="100%" stopColor="#c73200" />
            </radialGradient>
            <linearGradient id="ch4_b3_jump" gradientUnits="userSpaceOnUse" x1={880} y1={720} x2={1500} y2={350}>
              <stop offset="0%" stopColor="#ff8833" />
              <stop offset="45%" stopColor={C.gold} />
              <stop offset="100%" stopColor={C.cyan} />
            </linearGradient>
          </defs>

          {/* 3A: Pure-Plasma Sun Cutaway + Core vs Surface Temperature */}
          {sunIn > 0.01 && b3AOut > 0.01 && (
            <g opacity={sunIn * b3AOut}>
              {(() => {
                const sunCx = interpolate(sunShiftLeft, [0, 1], [960, 540]);
                const pulse = 1 + Math.sin(frame * 0.06) * 0.025;
                return (
                  <g transform={`translate(${sunCx.toFixed(1)}, 525)`}>
                    <circle r={300 * pulse} fill="url(#ch4_b3_corona)" />
                    <circle r={212} fill="url(#ch4_b3_sun)" stroke="#ffb84d" strokeWidth={3} />
                    {/* Thermonuclear Plasma Core highlight (pure plasma, zero dark core!) */}
                    <circle r={78} fill="#fffef2" stroke={C.gold} strokeWidth={3} style={{ filter: svgGlow("#ffe680", 14) }} />

                    {/* 8 Inward Gravity Arrows before shifting left */}
                    {gravityIn > 0.01 && [0, 1, 2, 3, 4, 5, 6, 7].map((gi) => {
                      const ang = (gi / 8) * Math.PI * 2;
                      const x1 = Math.cos(ang) * 295;
                      const y1 = Math.sin(ang) * 295;
                      const x2 = Math.cos(ang) * 228;
                      const y2 = Math.sin(ang) * 228;
                      return (
                        <SvgArrow
                          key={gi}
                          x1={x1}
                          y1={y1}
                          x2={x2}
                          y2={y2}
                          color={C.gold}
                          width={4}
                          head={12}
                          alpha={gravityIn}
                        />
                      );
                    })}
                  </g>
                );
              })()}

              <BadgeBox
                x={960}
                y={895}
                text="GIANT PLASMA SPHERE HELD BY GRAVITY"
                color={C.gold}
                fontSize={23}
                alpha={gravityIn}
              />

              {/* Stacked Right Thermal Cards (Core 15M C -> Surface 5,500 C) */}
              {coreCardIn > 0.01 && (
                <g opacity={coreCardIn}>
                  <line x1={618} y1={525} x2={1020} y2={395} stroke="#ffe985" strokeWidth={3} strokeDasharray="8 6" />
                  <circle cx={540} cy={525} r={8} fill="#ffffff" />
                  <g transform="translate(1340, 395)">
                    <rect x={-320} y={-95} width={640} height={190} rx={24} fill="#181205" fillOpacity={0.94} stroke="#ffe270" strokeWidth={3} style={{ filter: svgGlow("#ffd24d", 10) }} />
                    <text x={0} y={-28} textAnchor="middle" fontFamily={MONO} fontSize={22} fontWeight={800} fill={C.gold}>
                      SOLAR CORE
                    </text>
                    <text x={0} y={38} textAnchor="middle" fontFamily={MONO} fontSize={50} fontWeight={900} fill="#ffffff">
                      15,000,000 C
                    </text>
                  </g>
                </g>
              )}

              {surfaceCardIn > 0.01 && (
                <g opacity={surfaceCardIn}>
                  <SvgArrow x1={1340} y1={505} x2={1340} y2={560} color="#ff9d42" width={4} head={12} />
                  <line x1={752} y1={535} x2={1020} y2={665} stroke="#ff9d42" strokeWidth={3} strokeDasharray="8 6" />
                  <g transform="translate(1340, 665)">
                    <rect x={-320} y={-95} width={640} height={190} rx={24} fill="#1f0d06" fillOpacity={0.94} stroke="#ff8533" strokeWidth={3} />
                    <text x={0} y={-28} textAnchor="middle" fontFamily={MONO} fontSize={22} fontWeight={800} fill="#ffa35c">
                      GLOWING SURFACE
                    </text>
                    <text x={0} y={38} textAnchor="middle" fontFamily={MONO} fontSize={50} fontWeight={900} fill="#ffffff">
                      5,500 C
                    </text>
                  </g>
                </g>
              )}
            </g>
          )}

          {/* 3B: Solar Corona Heating Mystery Chart */}
          {chartIn > 0.01 && (
            <g opacity={chartIn}>
              <FactModelPill kind="limit" x={960} y={142} alpha={unsolvedIn} />

              {/* Chart Container & Axes */}
              <rect x={300} y={220} width={1320} height={605} rx={28} fill="#071024" fillOpacity={0.92} stroke="#2a4885" strokeWidth={2.5} />
              <line x1={430} y1={260} x2={430} y2={760} stroke="#6387c9" strokeWidth={3} />
              <line x1={430} y1={760} x2={1555} y2={760} stroke="#6387c9" strokeWidth={3} />

              {/* Log Temperature Reference Lines */}
              {[
                { y: 285, label: "15M C" },
                { y: 405, label: "1M C" },
                { y: 720, label: "5,500 C" },
              ].map((tk, idx) => (
                <g key={idx}>
                  <line x1={430} y1={tk.y} x2={1555} y2={tk.y} stroke="#415f99" strokeWidth={1.8} strokeDasharray="8 8" opacity={0.5} />
                  <text x={412} y={tk.y + 7} textAnchor="end" fontFamily={MONO} fontSize={19} fontWeight={800} fill="#b5ceff">
                    {tk.label}
                  </text>
                </g>
              ))}

              {/* Surface Boundary */}
              <line x1={880} y1={260} x2={880} y2={760} stroke={C.gold} strokeWidth={2.5} strokeDasharray="10 8" opacity={0.65} />
              <text x={655} y={800} textAnchor="middle" fontFamily={MONO} fontSize={20} fontWeight={800} fill="#ffa857">
                CORE TO SURFACE
              </text>
              <text x={880} y={800} textAnchor="middle" fontFamily={MONO} fontSize={20} fontWeight={800} fill={C.gold}>
                SURFACE
              </text>
              <text x={1255} y={800} textAnchor="middle" fontFamily={MONO} fontSize={20} fontWeight={800} fill={C.cyan}>
                SOLAR CORONA
              </text>

              {/* Cooling Slope Core (15M C) -> Surface (5,500 C) */}
              <path
                d="M 465,285 Q 690,520 880,720"
                fill="none"
                stroke="#ff9e42"
                strokeWidth={7}
                strokeLinecap="round"
                style={{ filter: svgGlow("#ff8a2b", 10) }}
              />
              <circle cx={880} cy={720} r={9} fill="#ff9e42" />

              {/* Corona Spike past 1,000,000 C */}
              {coronaJumpP > 0.01 ? (
                <g opacity={coronaJumpP}>
                  <path
                    d={`M 880,720 C 925,520 960,${interpolate(coronaJumpP, [0, 1], [720, 415]).toFixed(1)} 1055,${interpolate(coronaJumpP, [0, 1], [720, 390]).toFixed(1)} L 1510,${interpolate(coronaJumpP, [0, 1], [720, 365]).toFixed(1)}`}
                    fill="none"
                    stroke="url(#ch4_b3_jump)"
                    strokeWidth={8}
                    strokeLinecap="round"
                    style={{ filter: svgGlow(C.cyan, 14) }}
                  />
                  <BadgeBox x={1265} y={308} text="CORONA JUMPS PAST 1,000,000 C" color={C.cyan} fontSize={22} />

                  {/* Unsolved Heating Balance note gated strictly on fUnsolved */}
                  {unsolvedIn > 0.01 && (
                    <text x={1265} y={565} textAnchor="middle" fontFamily={INTER} fontSize={24} fontWeight={700} fill="#ffd885" opacity={unsolvedIn}>
                      Exact heating balance remains unsolved
                    </text>
                  )}
                </g>
              ) : (
                <text x={1220} y={530} textAnchor="middle" fontFamily={MONO} fontSize={92} fontWeight={900} fill={C.gold} opacity={0.85}>
                  ?
                </text>
              )}

              {/* Suspect Badges cleanly below chart */}
              <BadgeBox x={620} y={915} text="SUSPECT 1: MAGNETIC WAVES" color={C.cyan} fontSize={22} alpha={suspectsIn} />
              <BadgeBox x={1300} y={915} text="SUSPECT 2: SNAPPING FIELD LINES" color={C.gold} fontSize={22} alpha={suspectsIn} />
            </g>
          )}
        </svg>

        {b3ALabelAlpha > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: b3ALabelAlpha, pointerEvents: "none" }}>
            <MinimalLabel x={960} y={74} text="THE SUN: GRAVITY-BOUND PLASMA" color={C.gold} size={35} />
          </div>
        )}
        {b3BLabelAlpha > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: b3BLabelAlpha, pointerEvents: "none" }}>
            <MinimalLabel x={960} y={74} text="SOLAR CORONA HEATING MYSTERY" color={C.cyan} size={35} />
          </div>
        )}
      </StageBeat>

      {/* ===================== BEAT 4: Coronal Loops & Magnetic Reconnection Snap ===================== */}
      <StageBeat frame={frame} from={fLoopsStart - 6} to={fKeepZooming - 6} fade={10}>
        <KineticIllustration
          src="plasma/media/ch4-solar-corona-loops.jpg"
          alpha={0.34 * loopsSceneIn}
          zoomFrom={1.0}
          zoomTo={1.08}
          progress={clamp01((frame - fLoopsStart) / Math.max(1, fKeepZooming - fLoopsStart))}
          tintOpacity={0.28}
        />

        <svg
          width={1920}
          height={1080}
          viewBox="0 0 1920 1080"
          style={{ position: "absolute", inset: 0 }}
        >
          <defs>
            <radialGradient id="ch4_b4_limb" gradientUnits="userSpaceOnUse" cx={960} cy={1750} r={1020}>
              <stop offset="76%" stopColor="#cc3f00" />
              <stop offset="92%" stopColor="#ff942e" />
              <stop offset="100%" stopColor="#ffe58f" />
            </radialGradient>
            <radialGradient id="ch4_b4_cme" gradientUnits="userSpaceOnUse" cx={0} cy={0} r={120}>
              <stop offset="0%" stopColor="#fffbe0" />
              <stop offset="45%" stopColor="#ff884d" stopOpacity={0.85} />
              <stop offset="100%" stopColor="#ff3b7d" stopOpacity={0} />
            </radialGradient>
          </defs>

          {loopsSceneIn > 0.01 && (
            <g opacity={loopsSceneIn}>
              {/* Flanking Small Solar Magnetic Loops anchored strictly into curved limb */}
              <path d="M 365,1035 C 335,565 595,545 620,865" fill="none" stroke="#ffaa42" strokeWidth={5} opacity={0.62} />
              <path d="M 1300,865 C 1325,545 1585,565 1555,1035" fill="none" stroke="#ffaa42" strokeWidth={5} opacity={0.62} />

              {/* Center Towering Coronal Loop (twists inward on fLinesSnap, then splits on fFlingCloud) */}
              {(() => {
                const pinch = snapP;
                const leftCtrlX = 640 + pinch * 260;
                const rightCtrlX = 1280 - pinch * 260;
                return (
                  <g>
                    {cmeFlyP < 0.15 ? (
                      <>
                        <path
                          d={`M 685,820 C ${leftCtrlX},160 ${rightCtrlX},160 1235,820`}
                          fill="none"
                          stroke="#ff9e3d"
                          strokeWidth={14}
                          opacity={0.42}
                          style={{ filter: svgGlow("#ff772e", 14) }}
                        />
                        <path
                          d={`M 685,820 C ${leftCtrlX},160 ${rightCtrlX},160 1235,820`}
                          fill="none"
                          stroke="#ffe896"
                          strokeWidth={4.5}
                        />
                        {/* Plasma beads streaming cleanly along central loop */}
                        {[0, 1, 2, 3].map((k) => {
                          const t = ((frame * 0.016 + k * 0.25) % 1);
                          const mt = 1 - t;
                          const bx = mt * mt * mt * 685 + 3 * mt * mt * t * leftCtrlX + 3 * mt * t * t * rightCtrlX + t * t * t * 1235;
                          const by = mt * mt * mt * 820 + 3 * mt * mt * t * 160 + 3 * mt * t * t * 160 + t * t * t * 820;
                          return <circle key={k} cx={bx.toFixed(1)} cy={by.toFixed(1)} r={8.5} fill="#ffffff" style={{ filter: svgGlow(C.gold, 8) }} />;
                        })}
                      </>
                    ) : (
                      /* Reconnected lower short solar arch */
                      <path
                        d="M 685,820 Q 960,575 1235,820"
                        fill="none"
                        stroke="#ffbe5c"
                        strokeWidth={6}
                        style={{ filter: svgGlow("#ff942e", 10) }}
                      />
                    )}
                  </g>
                );
              })()}

              {/* Solar Limb across bottom */}
              <circle cx={960} cy={1750} r={965} fill="url(#ch4_b4_limb)" stroke="#ffd269" strokeWidth={4} />

              {/* Earth To Scale Reference Inside Towering Loop (retires on snap) */}
              {earthScaleIn > 0.01 && (
                <g opacity={earthScaleIn} transform="translate(960, 560)">
                  {[-3, -2, -1, 1, 2, 3].map((offset) => (
                    <circle
                      key={offset}
                      cx={offset * 38}
                      cy={0}
                      r={13}
                      fill="none"
                      stroke="#5ebeff"
                      strokeWidth={1.6}
                      strokeDasharray="4 4"
                      opacity={0.62}
                    />
                  ))}
                  <circle cx={0} cy={0} r={13} fill="#33adff" stroke="#ffffff" strokeWidth={2} style={{ filter: svgGlow("#33adff", 8) }} />
                  <SvgArrow x1={0} y1={52} x2={0} y2={20} color={C.cyan} width={2.8} head={9} />
                  <text x={0} y={78} textAnchor="middle" fontFamily={MONO} fontSize={19} fontWeight={800} fill={C.cyan}>
                    EARTH (TO SCALE)
                  </text>
                </g>
              )}

              <BadgeBox
                x={960}
                y={940}
                text="SWALLOWS DOZENS OF EARTHS"
                color={C.gold}
                fontSize={24}
                alpha={earthScaleIn}
              />

              {/* Reconnection Snap Flash at X-Point (960, 525) */}
              {snapP > 0.12 && cmeFlyP < 0.7 && (
                <g opacity={snapP * clamp01(1 - (cmeFlyP - 0.35) * 2.5)} transform="translate(960, 525)">
                  <circle r={42 * (1 + (snapP % 0.4))} fill="none" stroke={C.cyan} strokeWidth={4} />
                  <circle r={18} fill="#ffffff" style={{ filter: svgGlow(C.cyan, 16) }} />
                  <text x={185} y={7} textAnchor="middle" fontFamily={MONO} fontSize={21} fontWeight={900} fill={C.cyan}>
                    RECONNECTION SNAP
                  </text>
                </g>
              )}

              {/* Escaping Billion-Ton Plasmoid Cloud (CME) */}
              {cmeFlyP > 0.02 && (
                <g
                  transform={`translate(${interpolate(cmeFlyP, [0, 1], [960, 1340]).toFixed(1)}, ${interpolate(cmeFlyP, [0, 1], [435, 240]).toFixed(1)}) scale(${(0.75 + cmeFlyP * 0.65).toFixed(3)})`}
                  opacity={clamp01(cmeFlyP * 2)}
                >
                  <circle r={112} fill="url(#ch4_b4_cme)" />
                  <ellipse cx={0} cy={0} rx={68} ry={44} fill="none" stroke={C.gold} strokeWidth={4.5} transform="rotate(-32)" style={{ filter: svgGlow(C.gold, 10) }} />
                  <circle cx={-12} cy={4} r={22} fill="#fff7cc" />
                </g>
              )}

              <BadgeBox
                x={960}
                y={940}
                text="BILLION-TON PLASMA CLOUD FLUNG INTO SPACE"
                color="#ff8c42"
                fontSize={23}
                alpha={cmeBadgeIn}
              />
            </g>
          )}
        </svg>

        {b4LabelAlpha > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: b4LabelAlpha, pointerEvents: "none" }}>
            <MinimalLabel x={960} y={74} text="SOLAR CORONA: GIANT MAGNETIC LOOPS" color={C.gold} size={35} />
          </div>
        )}
      </StageBeat>

      {/* ===================== BEAT 5: Orion Nebula -> Milky Way -> Cosmic Web ===================== */}
      <StageBeat frame={frame} from={fKeepZooming - 6} to={fNinetyNine - 6} fade={10}>
        <KineticIllustration
          src="plasma/media/ch4-orion-cosmic-web.jpg"
          alpha={cosmicBgAlpha}
          zoomFrom={1.0}
          zoomTo={1.1}
          progress={clamp01((frame - fOrion) / Math.max(1, fNinetyNine - fOrion))}
          tintOpacity={0.28}
        />

        <svg
          width={1920}
          height={1080}
          viewBox="0 0 1920 1080"
          style={{ position: "absolute", inset: 0 }}
        >
          <defs>
            <radialGradient id="ch4_b5_orion1" gradientUnits="userSpaceOnUse" cx={960} cy={500} r={340}>
              <stop offset="0%" stopColor="#d1f7ff" stopOpacity={0.62} />
              <stop offset="48%" stopColor="#b94dff" stopOpacity={0.44} />
              <stop offset="100%" stopColor="#040814" stopOpacity={0} />
            </radialGradient>
            <radialGradient id="ch4_b5_galaxy" gradientUnits="userSpaceOnUse" cx={0} cy={0} r={190}>
              <stop offset="0%" stopColor="#fff4d1" />
              <stop offset="35%" stopColor="#6eb4ff" stopOpacity={0.78} />
              <stop offset="100%" stopColor="#040814" stopOpacity={0} />
            </radialGradient>
          </defs>

          {/* 5A: Keep Zooming Out -> Orion Nebula Ionized Plasma Nursery */}
          {zoomOutRingIn > 0.01 && b5AOut > 0.01 && (
            <g opacity={zoomOutRingIn * b5AOut}>
              {orionIn < 0.8 && (
                <g opacity={clamp01(1 - orionIn * 0.9)}>
                  {[160, 290, 420].map((rr, idx) => (
                    <circle key={idx} cx={960} cy={510} r={rr} fill="none" stroke={C.cyan} strokeWidth={2.5} strokeDasharray="14 10" opacity={0.5} />
                  ))}
                </g>
              )}

              {orionIn > 0.01 && (
                <g opacity={orionIn}>
                  {/* Volumetric Nebula Clouds */}
                  <circle cx={960} cy={500} r={330} fill="url(#ch4_b5_orion1)" />
                  <ellipse cx={860} cy={465} rx={210} ry={130} fill="#ff4dcc" opacity={0.18} transform="rotate(-18 860 465)" />
                  <ellipse cx={1065} cy={535} rx={220} ry={135} fill={C.cyan} opacity={0.16} transform="rotate(14 1065 535)" />

                  {/* Expanding UV Ionization Shells from Newborn Trapezium Stars */}
                  {[0, 1, 2].map((k) => {
                    const p = ((frame * 0.02 + k * 0.33) % 1);
                    return (
                      <circle
                        key={k}
                        cx={960}
                        cy={500}
                        r={30 + p * 270}
                        fill="none"
                        stroke={C.cyan}
                        strokeWidth={2.5}
                        opacity={(1 - p) * 0.65}
                      />
                    );
                  })}

                  {/* Newborn Trapezium Star Cluster */}
                  {[
                    [946, 488],
                    [974, 492],
                    [954, 514],
                    [972, 512],
                  ].map(([sx, sy], idx) => (
                    <circle key={idx} cx={sx} cy={sy} r={6} fill="#ffffff" style={{ filter: svgGlow(C.cyan, 10) }} />
                  ))}

                  <BadgeBox x={960} y={885} text="ORION NEBULA: IONIZED PLASMA NURSERY" color="#e894ff" fontSize={23} />
                </g>
              )}
            </g>
          )}

          {/* 5B & 5C: Milky Way -> Intergalactic Void -> Cosmic Web Plasma Filaments */}
          {milkyWayIn > 0.01 && (
            <g opacity={milkyWayIn}>
              <FactModelPill kind="fact" x={960} y={142} alpha={xrayFrbIn} />

              {/* Cosmic Web Filaments illuminated strictly after fVoidNotEmpty */}
              {webFilamentsIn > 0.01 && (
                <g opacity={webFilamentsIn}>
                  {WEB_LINKS.map(([a, b], idx) => {
                    const n1 = WEB_NODES[a];
                    const n2 = WEB_NODES[b];
                    const glowBoost = xrayFrbIn > 0.2 ? 0.88 : 0.48;
                    return (
                      <g key={idx}>
                        <line
                          x1={n1.x}
                          y1={n1.y}
                          x2={n2.x}
                          y2={n2.y}
                          stroke={xrayFrbIn > 0.2 ? C.cyan : "#9d6bff"}
                          strokeWidth={xrayFrbIn > 0.2 ? 12 : 7}
                          opacity={glowBoost * 0.28}
                          style={{ filter: svgGlow(C.cyan, 10) }}
                        />
                        <line
                          x1={n1.x}
                          y1={n1.y}
                          x2={n2.x}
                          y2={n2.y}
                          stroke="#cfa3ff"
                          strokeWidth={2.4}
                          opacity={glowBoost}
                        />
                      </g>
                    );
                  })}
                  {WEB_NODES.slice(1).map((n, idx) => (
                    <circle key={idx} cx={n.x} cy={n.y} r={n.r} fill="#fff0b8" stroke="#c080ff" strokeWidth={2.5} style={{ filter: svgGlow("#b56eff", 8) }} />
                  ))}
                </g>
              )}

              {/* Milky Way Spiral Disk shrinking to node 0 */}
              {(() => {
                const gx = interpolate(milkyShrinkP, [0, 1], [960, 430]);
                const gy = interpolate(milkyShrinkP, [0, 1], [500, 580]);
                const sc = interpolate(milkyShrinkP, [0, 1], [1.0, 0.18]);
                return (
                  <g transform={`translate(${gx.toFixed(1)}, ${gy.toFixed(1)}) scale(${sc.toFixed(3)})`}>
                    <ellipse rx={210} ry={78} fill="url(#ch4_b5_galaxy)" transform="rotate(-14)" />
                    <ellipse rx={135} ry={46} fill="none" stroke="#94ccff" strokeWidth={4} strokeDasharray="36 22" transform="rotate(-14)" />
                    <circle r={24} fill="#fff8de" />
                  </g>
                );
              })()}

              {milkyShrinkP > 0.45 && (
                <text x={430} y={635} textAnchor="middle" fontFamily={MONO} fontSize={18} fontWeight={800} fill="#9cc4ff">
                  MILKY WAY
                </text>
              )}

              <BadgeBox
                x={960}
                y={885}
                text="INTERGALACTIC SPACE IS NOT EMPTY"
                color="#c994ff"
                fontSize={23}
                alpha={webFilamentsIn * voidBadgeOut}
              />

              {/* Observational Probes: X-ray Telescopes + Fast Radio Bursts */}
              {xrayFrbIn > 0.01 && (
                <g opacity={xrayFrbIn}>
                  {/* X-ray Beam left */}
                  <BadgeBox x={340} y={280} text="X-RAY TELESCOPES" color={C.cyan} fontSize={20} />
                  <SvgArrow x1={460} y1={315} x2={620} y2={355} color={C.cyan} width={3.5} head={11} dashed="8 6" />

                  {/* Fast Radio Bursts Wave right */}
                  <BadgeBox x={1580} y={280} text="FAST RADIO BURSTS" color={C.gold} fontSize={20} />
                  <SvgArrow x1={1475} y1={320} x2={1365} y2={415} color={C.gold} width={3.5} head={11} dashed="6 6" />
                </g>
              )}

              {/* Headline Centerpiece Stat Card (> 50% of all ordinary atoms) */}
              {halfAtomsIn > 0.01 && (
                <g opacity={halfAtomsIn} transform="translate(960, 865)">
                  <rect x={-535} y={-76} width={1070} height={152} rx={24} fill="#081229" fillOpacity={0.95} stroke={C.cyan} strokeWidth={3} style={{ filter: svgGlow(C.cyan, 10) }} />
                  <text x={0} y={-14} textAnchor="middle" fontFamily={MONO} fontSize={32} fontWeight={900} fill={C.cyan}>
                    OVER 50% OF ALL ORDINARY ATOMS
                  </text>
                  <text x={0} y={36} textAnchor="middle" fontFamily={INTER} fontSize={24} fontWeight={600} fill="#ffffff">
                    Float in million-degree plasma filaments spanning the cosmic web
                  </text>
                </g>
              )}
            </g>
          )}
        </svg>

        {b5ALabelAlpha > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: b5ALabelAlpha, pointerEvents: "none" }}>
            <MinimalLabel x={960} y={74} text="INTERSTELLAR PLASMA NURSERIES" color="#e894ff" size={35} />
          </div>
        )}
        {b5BCLabelAlpha > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: b5BCLabelAlpha, pointerEvents: "none" }}>
            <MinimalLabel x={960} y={74} text="THE MILLION-DEGREE COSMIC WEB" color={C.cyan} size={35} />
          </div>
        )}
      </StageBeat>

      {/* ===================== BEAT 6: 99% Synthesis & Bottling a Star Teaser ===================== */}
      <StageBeat frame={frame} from={fNinetyNine - 6} to={cue.len + 26} fade={10}>
        <svg
          width={1920}
          height={1080}
          viewBox="0 0 1920 1080"
          style={{ position: "absolute", inset: 0 }}
        >
          <defs>
            <linearGradient id="ch4_b6_torus" gradientUnits="userSpaceOnUse" x1={570} y1={300} x2={1350} y2={660}>
              <stop offset="0%" stopColor="#264073" />
              <stop offset="50%" stopColor="#132245" />
              <stop offset="100%" stopColor="#2d4c85" />
            </linearGradient>
            <radialGradient id="ch4_b6_plasma" gradientUnits="userSpaceOnUse" cx={960} cy={485} r={340}>
              <stop offset="40%" stopColor="#ffea9f" stopOpacity={0} />
              <stop offset="68%" stopColor="#ff9138" stopOpacity={0.95} />
              <stop offset="86%" stopColor="#ff478d" stopOpacity={0.75} />
              <stop offset="100%" stopColor="#040814" stopOpacity={0} />
            </radialGradient>
          </defs>

          {/* 6A: 99% of Visible Reality Synthesis */}
          {hero99In > 0.01 && b6AOut > 0.01 && (
            <g opacity={hero99In * b6AOut}>
              {/* 3 Magnetic Wires with Beads behind 99% */}
              {[385, 480, 575].map((wy, wi) => (
                <g key={wi}>
                  <line x1={240} y1={wy} x2={1680} y2={wy} stroke={C.cyan} strokeWidth={2.5} opacity={0.42} />
                  {[0, 1].map((bi) => {
                    const cyc = ((Math.max(0, frame - fNinetyNine) * (0.012 + wi * 0.003) + bi * 0.5 + wi * 0.18) % 1);
                    const bx = 260 + cyc * 1400;
                    return <circle key={bi} cx={bx.toFixed(1)} cy={wy} r={10} fill={bi === 0 ? C.cyan : C.gold} style={{ filter: svgGlow(C.cyan, 10) }} />;
                  })}
                </g>
              ))}

              <text
                x={960}
                y={535}
                textAnchor="middle"
                fontFamily={MONO}
                fontSize={210}
                fontWeight={900}
                fill="#f2f6ff"
                stroke="#040814"
                strokeWidth={22}
                strokeLinejoin="round"
                paintOrder="stroke"
                style={{ filter: svgGlow(C.cyan, 16) }}
              >
                99%
              </text>
              <text x={960} y={665} textAnchor="middle" fontFamily={INTER} fontSize={34} fontWeight={800} fill={C.cyan}>
                OF VISIBLE REALITY IS PLASMA SLIDING ON INVISIBLE WIRES
              </text>
            </g>
          )}

          {/* 6B: Magnetic Tokamak Teaser ("Could we bottle a star on Earth?") */}
          {teaserIn > 0.01 && (
            <g opacity={teaserIn}>
              {/* Outer Dark Vacuum Chamber Torus Shell */}
              <ellipse cx={960} cy={485} rx={395} ry={182} fill="none" stroke="url(#ch4_b6_torus)" strokeWidth={96} />
              <ellipse cx={960} cy={485} rx={443} ry={230} fill="none" stroke="#4f74bd" strokeWidth={3} opacity={0.65} />
              <ellipse cx={960} cy={485} rx={347} ry={134} fill="none" stroke="#4f74bd" strokeWidth={3} opacity={0.65} />

              {/* Suspended Star-Hot Plasma Ring Floating Cleanly Inside Without Touching Walls */}
              <ellipse
                cx={960}
                cy={485}
                rx={292}
                ry={126}
                fill="none"
                stroke="#ff7e38"
                strokeWidth={52}
                opacity={0.48}
                style={{ filter: svgGlow("#ff6e29", 18) }}
              />
              <ellipse
                cx={960}
                cy={485}
                rx={292}
                ry={126}
                fill="none"
                stroke="#ffe9a3"
                strokeWidth={18}
                style={{ filter: svgGlow("#ffd059", 10) }}
              />

              {/* Helical Cyan Magnetic Containment Coils wrapping radially around plasma ring */}
              {Array.from({ length: 12 }, (_, idx) => {
                const a = (idx / 12) * Math.PI * 2 + frame * 0.008;
                const cx = 960 + Math.cos(a) * 292;
                const cy = 485 + Math.sin(a) * 126;
                return (
                  <ellipse
                    key={idx}
                    cx={cx.toFixed(1)}
                    cy={cy.toFixed(1)}
                    rx={56}
                    ry={28}
                    fill="none"
                    stroke={C.cyan}
                    strokeWidth={2.6}
                    opacity={0.78}
                    transform={`rotate(${((a * 180) / Math.PI).toFixed(1)} ${cx.toFixed(1)} ${cy.toFixed(1)})`}
                  />
                );
              })}

              {/* Animated Racing Plasma Beads Inside Magnetic Bottle */}
              {Array.from({ length: 6 }, (_, idx) => {
                const a = (idx / 6) * Math.PI * 2 - frame * 0.04;
                const px = 960 + Math.cos(a) * 292;
                const py = 485 + Math.sin(a) * 126;
                return (
                  <circle
                    key={`pb-${idx}`}
                    cx={px.toFixed(1)}
                    cy={py.toFixed(1)}
                    r={7.5}
                    fill="#ffffff"
                    style={{ filter: svgGlow(C.cyan, 8) }}
                  />
                );
              })}

              {/* Center Hole Dark Mask & Label */}
              <ellipse cx={960} cy={485} rx={152} ry={58} fill="#040814" />
              <text x={960} y={493} textAnchor="middle" fontFamily={MONO} fontSize={21} fontWeight={800} fill={C.cyan}>
                MAGNETIC BOTTLE
              </text>

              <BadgeBox
                x={960}
                y={865}
                text="COULD WE BOTTLE A STAR ON EARTH?"
                color={C.gold}
                fontSize={26}
                alpha={bottleHookIn}
              />
            </g>
          )}
        </svg>

        {b6ALabelAlpha > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: b6ALabelAlpha, pointerEvents: "none" }}>
            <MinimalLabel x={960} y={74} text="FOURTH STATE DOMINANCE" color={C.cyan} size={36} />
          </div>
        )}
        {b6BLabelAlpha > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: b6BLabelAlpha, pointerEvents: "none" }}>
            <MinimalLabel x={960} y={74} text="THE ULTIMATE ENGINEERING CHALLENGE" color={C.gold} size={35} />
          </div>
        )}
      </StageBeat>
    </AbsoluteFill>
  );
};
