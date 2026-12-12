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
  SvgCheck,
  SvgCross,
  clamp01,
  easeOutCubic,
  ramp,
} from "../SolarDarkMatter/visuals";

const cue = makePlasmaCue("ch5");

// Symmetric laser ray angles for Beat 2A (NIF 192-beam chamber illustration)
const NIF_BEAMS = Array.from({ length: 24 }, (_, i) => (i / 24) * Math.PI * 2);

// Custom subtle stars for deep-space thermal / closing sections
const CH5_STARS = Array.from({ length: 36 }, (_, i) => ({
  x: 70 + ((i * 251) % 1780),
  y: 65 + ((i * 173) % 920),
  r: 1.0 + (i % 3) * 0.65,
}));

export const Chapter5Fusion: React.FC = () => {
  const frame = useCurrentFrame();

  // Strictly monotonic ch5 cues verified against public/plasma/words.json
  const fTempCatch = Math.max(8, cue("staggering temperature catch", -0.15));
  const fSun15M = Math.max(fTempCatch + 120, cue("fuses hydrogen at fifteen million degrees", -0.15));
  const fEarth150M = Math.max(fSun15M + 160, cue("deuterium and tritium, takes roughly one hundred fifty million degrees", -0.15));
  const f10xCore = Math.max(fEarth150M + 110, cue("ten times hotter than the solar core", -0.15));

  const fAskObvious = Math.max(f10xCore + 60, cue("Stop and ask the obvious question", -0.15));
  const fTungsten = Math.max(fAskObvious + 60, cue("tungsten melts around three thousand four hundred degrees", -0.15));
  const fNoVaporize = Math.max(fTungsten + 110, cue("hold plasma at one hundred fifty million degrees without vaporizing", -0.15));
  const fNone = Math.max(fNoVaporize + 100, cue("None.", -0.12));
  const fNoTouch = Math.max(fNone + 40, cue("never let it touch a wall", -0.15));

  const fReachBeads = Math.max(fNoTouch + 55, cue("reach back for beads on invisible wires", -0.15));
  const fTokamak = Math.max(fReachBeads + 80, cue("donut chamber called a tokamak", -0.15));
  const fCorkCage = Math.max(fTokamak + 130, cue("closed corkscrew cage", -0.15));
  const fHoverCm = Math.max(fCorkCage + 110, cue("hovering centimeters from metal walls without touching them", -0.15));

  const fSepFrontier = Math.max(fHoverCm + 90, cue("separate confirmed lab milestones from the live engineering frontier", -0.18));
  const fFirstLaser = Math.max(fSepFrontier + 110, cue("First, confirmed laser experiments", -0.15));
  const f192Lasers = Math.max(fFirstLaser + 120, cue("one hundred ninety-two lasers crush a peppercorn-sized fuel pellet", -0.15));
  const fDec2022 = Math.max(f192Lasers + 190, cue("December two thousand twenty-two", -0.15));
  const fApr2025 = Math.max(fDec2022 + 70, cue("April two thousand twenty-five", -0.15));
  const f86MJ = Math.max(fApr2025 + 60, cue("eight-point-six megajoules of fusion output from two-point-zero-eight megajoules", -0.15));
  const fGain4 = Math.max(f86MJ + 130, cue("target gain above four", -0.15));

  const fCatchSkip = Math.max(fGain4 + 55, cue("Here is the catch headlines skip", -0.15));
  const fNotWallPlug = Math.max(fCatchSkip + 65, cue("target gain, not wall-plug electricity", -0.15));
  const fGrid300 = Math.max(fNotWallPlug + 120, cue("three hundred to four hundred megajoules from the grid", -0.15));
  const fUnder1Pct = Math.max(fGrid300 + 65, cue("Wall-plug efficiency stays under one percent", -0.15));
  const fProvedIgn = Math.max(fUnder1Pct + 70, cue("NIF proved ignition works", -0.15));
  const fSteeperClimb = Math.max(fProvedIgn + 50, cue("rapid-fire power plant is a steeper climb", -0.15));

  const fSecondMag = Math.max(fSteeperClimb + 60, cue("Second, confirmed magnetic experiments", -0.15));
  const fJet69 = Math.max(fSecondMag + 110, cue("sixty-nine megajoules of fusion heat over five seconds", -0.15));
  const fGrainSand = Math.max(fJet69 + 130, cue("roughly one grain of sand", -0.15));
  const fEast1066 = Math.max(fGrainSand + 130, cue("one thousand sixty-six seconds, nearly eighteen minutes", -0.15));
  const fEastCardIn = fEast1066 - 125;
  const fIter = Math.max(fEast1066 + 120, cue("France's ITER reactor is building a giant magnetic bottle", -0.15));
  const fFrontierStart = fIter - 36;
  const fSparc = Math.max(fIter + 180, cue("Compact reactors like SPARC in Massachusetts", -0.15));

  const fThreeHurdles = Math.max(fSparc + 200, cue("Still, three tough hurdles remain", -0.15));
  const fHurdle1 = Math.max(fThreeHurdles + 70, cue("Taming sudden instabilities that hit walls in milliseconds", -0.15));
  const fHurdle2 = Math.max(fHurdle1 + 80, cue("Building armor for relentless neutrons while breeding scarce tritium fuel", -0.15));
  const fHurdle3 = Math.max(fHurdle2 + 120, cue("turning lab pulses into affordable round-the-clock power", -0.15));

  const fBringTogether = Math.max(fHurdle3 + 100, cue("bring it all together", -0.15));
  const fBilliard = Math.max(fBringTogether + 100, cue("bounce like balls on a billiard table", -0.15));
  const fConnectedSwarm = Math.max(fBilliard + 160, cue("wire them into a connected swarm", -0.15));
  const fCrowdedRoom = Math.max(fConnectedSwarm + 60, cue("cloak charges like a crowded room and ripple as one", -0.15));
  const fPingPong = Math.max(fCrowdedRoom + 160, cue("ping-pong collisions give you cold plasma", -0.15));
  const fBeads4 = Math.max(fPingPong + 200, cue("slide like beads on invisible wires", -0.15));

  const fThoughtLeave = Math.max(fBeads4 + 180, cue("Here is a thought to leave you with", -0.15));
  const fSolidNormal = Math.max(fThoughtLeave + 45, cue("Solid ground, oceans, and air feel normal", -0.15));
  const fOasisEnds = Math.max(fSolidNormal + 110, cue("Climb sixty kilometers up, and our quiet oasis ends", -0.15));
  const fNotStrange = Math.max(fOasisEnds + 150, cue("plasma is not the strange fourth state", -0.15));
  const fRareException = Math.max(fNotStrange + 70, cue("We are the rare exception", -0.15));

  const fPickAB = Math.max(fRareException + 70, cue("Pick A or B in the comments", -0.15));
  const fOptionA = Math.max(fPickAB + 65, cue("Magnetic bottles, like tokamaks or stellarators", -0.15));
  const fOptionB = Math.max(fOptionA + 180, cue("Rapid-fire laser ignition will cross the finish line first", -0.15));
  const fDropBelow = Math.max(fOptionB + 110, cue("Drop A or B below and tell me why", -0.15));
  const fSubscribe = Math.max(fDropBelow + 150, cue("hit subscribe for the next deep dive", -0.15));
  const fSubSlideIn = fSubscribe - 105;

  // ---------------- BEAT 1 ANIMATION PROGRESS ----------------
  const tokBgAlpha = ramp(frame, fTokamak, fTokamak + 28, 0, 0.36);
  const b1AOut = ramp(frame, fAskObvious - 12, fAskObvious, 1, 0);
  const scaleAxisIn = easeOutCubic(ramp(frame, 4, 28, 0, 1));
  const sunBarIn = easeOutCubic(ramp(frame, fSun15M, fSun15M + 22, 0, 1));
  const barsSplitP = easeOutCubic(ramp(frame, fEarth150M, fEarth150M + 26, 0, 1));
  const earthBarIn = easeOutCubic(ramp(frame, fEarth150M + 4, fEarth150M + 26, 0, 1));
  const tenXBadgeIn = ramp(frame, f10xCore, f10xCore + 18, 0, 1);
  const b1ALabelAlpha = ramp(frame, fTempCatch + 4, fTempCatch + 20, 0, 1) * b1AOut;

  const b1BOut = ramp(frame, fReachBeads - 12, fReachBeads, 1, 0);
  const tungstenOut = ramp(frame, fNone - 10, fNone, 1, 0);
  const tungstenIn = easeOutCubic(ramp(frame, fTungsten, fTungsten + 22, 0, 1)) * tungstenOut;
  const meltGlow = easeOutCubic(ramp(frame, fNoVaporize, fNoVaporize + 26, 0, 1));
  const noneIn = easeOutCubic(ramp(frame, fNone, fNone + 14, 0, 1));
  const noTouchIn = easeOutCubic(ramp(frame, fNoTouch, fNoTouch + 20, 0, 1));
  const b1BLabelAlpha = ramp(frame, fTungsten + 4, fTungsten + 20, 0, 1) * b1BOut;

  const tokIn = easeOutCubic(ramp(frame, fReachBeads, fReachBeads + 24, 0, 1));
  const corkGlowIn = easeOutCubic(ramp(frame, fCorkCage, fCorkCage + 24, 0, 1));
  const tokShiftLeft = easeOutCubic(ramp(frame, fHoverCm, fHoverCm + 26, 0, 1));
  const hoverCaliperIn = easeOutCubic(ramp(frame, fHoverCm + 4, fHoverCm + 22, 0, 1));
  const b1CLabelAlpha = ramp(frame, fTokamak + 4, fTokamak + 20, 0, 1);

  // ---------------- BEAT 2 ANIMATION PROGRESS ----------------
  const nifBgAlpha = ramp(frame, fFirstLaser, fFirstLaser + 28, 0, 0.4);
  const b2IntroOut = ramp(frame, fFirstLaser - 12, fFirstLaser, 1, 0);
  const b2IntroIn = easeOutCubic(ramp(frame, fSepFrontier, fSepFrontier + 22, 0, 1)) * b2IntroOut;

  const b2AOut = ramp(frame, fCatchSkip - 12, fCatchSkip, 1, 0);
  const nifExpPill = ramp(frame, fFirstLaser, fFirstLaser + 18, 0, 1) * b2AOut;
  const nifChamberIn = easeOutCubic(ramp(frame, f192Lasers, f192Lasers + 24, 0, 1));
  const nifShiftLeft = easeOutCubic(ramp(frame, fDec2022, fDec2022 + 24, 0, 1));
  const nifCardIn = easeOutCubic(ramp(frame, fDec2022 + 2, fDec2022 + 20, 0, 1));
  const nifApr25In = ramp(frame, fApr2025, fApr2025 + 16, 0, 1);
  const nif86In = ramp(frame, f86MJ, f86MJ + 18, 0, 1);
  const nifGainIn = ramp(frame, fGain4, fGain4 + 18, 0, 1);
  const b2ALabelAlpha = ramp(frame, fFirstLaser + 4, fFirstLaser + 20, 0, 1) * b2AOut;

  const b2BIn = easeOutCubic(ramp(frame, fCatchSkip, fCatchSkip + 22, 0, 1));
  const limitPill2B = ramp(frame, fNotWallPlug, fNotWallPlug + 18, 0, 1);
  const gridFunnelIn = easeOutCubic(ramp(frame, fGrid300, fGrid300 + 24, 0, 1));
  const under1In = easeOutCubic(ramp(frame, fUnder1Pct, fUnder1Pct + 20, 0, 1));
  const provedIgnIn = ramp(frame, fProvedIgn, fProvedIgn + 18, 0, 1);
  const steeperIn = ramp(frame, fSteeperClimb, fSteeperClimb + 18, 0, 1);
  const b2BLabelAlpha = ramp(frame, fCatchSkip + 4, fCatchSkip + 20, 0, 1);

  // ---------------- BEAT 3 ANIMATION PROGRESS ----------------
  const b3AOut = ramp(frame, fFrontierStart - 12, fFrontierStart, 1, 0);
  const factPill3A = ramp(frame, fSecondMag, fSecondMag + 18, 0, 1) * b3AOut;
  const jetCardIn = easeOutCubic(ramp(frame, fJet69, fJet69 + 22, 0, 1));
  const sandBadgeIn = ramp(frame, fGrainSand, fGrainSand + 18, 0, 1);
  const b3ACardsSplit = easeOutCubic(ramp(frame, fEastCardIn, fEastCardIn + 24, 0, 1));
  const eastCardIn = easeOutCubic(ramp(frame, fEastCardIn + 4, fEastCardIn + 22, 0, 1));
  const east1066In = easeOutCubic(ramp(frame, fEast1066, fEast1066 + 22, 0, 1));
  const b3ALabelAlpha = ramp(frame, fSecondMag + 4, fSecondMag + 20, 0, 1) * b3AOut;

  const b3BIn = easeOutCubic(ramp(frame, fFrontierStart, fFrontierStart + 22, 0, 1));
  const iterIn = easeOutCubic(ramp(frame, fIter, fIter + 22, 0, 1));
  const b3BCardsSplit = easeOutCubic(ramp(frame, fSparc, fSparc + 24, 0, 1));
  const sparcIn = easeOutCubic(ramp(frame, fSparc + 4, fSparc + 22, 0, 1));
  const b3BLabelAlpha = ramp(frame, fFrontierStart + 4, fFrontierStart + 20, 0, 1);

  // ---------------- BEAT 4 ANIMATION PROGRESS ----------------
  const hurdlesTitleOut = ramp(frame, fHurdle1 - 10, fHurdle1, 1, 0);
  const hurdlesBannerIn = easeOutCubic(ramp(frame, fThreeHurdles, fThreeHurdles + 20, 0, 1)) * hurdlesTitleOut;
  const h1In = easeOutCubic(ramp(frame, fHurdle1, fHurdle1 + 20, 0, 1));
  const h2In = easeOutCubic(ramp(frame, fHurdle2, fHurdle2 + 20, 0, 1));
  const h3In = easeOutCubic(ramp(frame, fHurdle3, fHurdle3 + 20, 0, 1));
  const b4LabelAlpha = ramp(frame, fThreeHurdles + 4, fThreeHurdles + 20, 0, 1);

  // ---------------- BEAT 5 ANIMATION PROGRESS ----------------
  const anchor1In = easeOutCubic(ramp(frame, fBilliard - 75, fBilliard - 53, 0, 1));
  const anchor2In = easeOutCubic(ramp(frame, fConnectedSwarm, fConnectedSwarm + 22, 0, 1));
  const anchor2Crowd = ramp(frame, fCrowdedRoom, fCrowdedRoom + 18, 0, 1);
  const anchor3In = easeOutCubic(ramp(frame, fPingPong, fPingPong + 22, 0, 1));
  const anchor4In = easeOutCubic(ramp(frame, fBeads4 - 75, fBeads4 - 53, 0, 1));
  const b5LabelAlpha = ramp(frame, fBringTogether + 4, fBringTogether + 20, 0, 1);

  // ---------------- BEAT 6 ANIMATION PROGRESS ----------------
  const oasisBgAlpha = ramp(frame, fOasisEnds, fOasisEnds + 32, 0, 0.54);
  const solidIn = easeOutCubic(ramp(frame, fSolidNormal, fSolidNormal + 24, 0, 1));
  const oasisShrinkP = easeOutCubic(ramp(frame, fOasisEnds, fOasisEnds + 34, 0, 1));
  const solidCapOut = ramp(frame, fOasisEnds - 10, fOasisEnds + 4, 1, 0);
  const notStrangeIn = ramp(frame, fNotStrange, fNotStrange + 22, 0, 1);
  const rareExIn = easeOutCubic(ramp(frame, fRareException, fRareException + 24, 0, 1));
  const b6ALabelAlpha = ramp(frame, fSolidNormal + 4, fSolidNormal + 20, 0, 1) * ramp(frame, fNotStrange - 12, fNotStrange, 1, 0);
  const b6BLabelAlpha = ramp(frame, fNotStrange + 4, fNotStrange + 20, 0, 1);

  // ---------------- BEAT 7 ANIMATION PROGRESS ----------------
  const optAIn = easeOutCubic(ramp(frame, fOptionA, fOptionA + 22, 0, 1));
  const abSplitP = easeOutCubic(ramp(frame, fOptionB, fOptionB + 24, 0, 1));
  const optBIn = easeOutCubic(ramp(frame, fOptionB + 4, fOptionB + 22, 0, 1));
  const dropBelowIn = ramp(frame, fDropBelow, fDropBelow + 18, 0, 1);
  const subBarIn = easeOutCubic(ramp(frame, fSubSlideIn, fSubSlideIn + 22, 0, 1));
  const subClickP = easeOutCubic(ramp(frame, fSubscribe, fSubscribe + 18, 0, 1));
  const bellRing = Math.sin(ramp(frame, fSubscribe, fSubscribe + 32, 0, Math.PI * 5)) * clamp01(1 - (frame - fSubscribe) / 42) * 14;
  const b7LabelAlpha = ramp(frame, fPickAB + 4, fPickAB + 20, 0, 1);

  return (
    <AbsoluteFill>
      {/* ===================== BEAT 1: 150M C Catch, Tungsten Wall & Tokamak ===================== */}
      <StageBeat frame={frame} from={0} to={fSepFrontier - 6} fade={10}>
        <KineticIllustration
          src="plasma/media/ch5-tokamak-chamber.jpg"
          alpha={tokBgAlpha}
          zoomFrom={1.0}
          zoomTo={1.08}
          progress={clamp01((frame - fTokamak) / Math.max(1, fSepFrontier - fTokamak))}
          tintOpacity={0.34}
        />

        <svg
          width={1920}
          height={1080}
          viewBox="0 0 1920 1080"
          style={{ position: "absolute", inset: 0 }}
        >
          <defs>
            <linearGradient id="ch5_b1_sunbar" gradientUnits="userSpaceOnUse" x1={0} y1={-60} x2={0} y2={165}>
              <stop offset="0%" stopColor="#ffe478" />
              <stop offset="100%" stopColor="#ff7e29" />
            </linearGradient>
            <linearGradient id="ch5_b1_earthbar" gradientUnits="userSpaceOnUse" x1={0} y1={-250} x2={0} y2={165}>
              <stop offset="0%" stopColor="#ffffff" />
              <stop offset="35%" stopColor={C.cyan} />
              <stop offset="100%" stopColor="#ff6842" />
            </linearGradient>
            <linearGradient id="ch5_b1_torus" gradientUnits="userSpaceOnUse" x1={-400} y1={-180} x2={400} y2={180}>
              <stop offset="0%" stopColor="#264075" />
              <stop offset="50%" stopColor="#122142" />
              <stop offset="100%" stopColor="#2c4b87" />
            </linearGradient>
          </defs>

          {CH5_STARS.map((st, idx) => (
            <circle key={idx} cx={st.x} cy={st.y} r={st.r} fill="#d7e6ff" opacity={0.34} />
          ))}

          {/* 1A: Temperature Catch (15M C Sun vs 150M C Earth Fusion) */}
          {b1AOut > 0.01 && (
            <g opacity={b1AOut}>
              {/* Clean Thermometer Baseline */}
              {scaleAxisIn > 0.01 && (
                <g opacity={scaleAxisIn}>
                  <line x1={320} y1={765} x2={1600} y2={765} stroke="#4e74bd" strokeWidth={3} />
                  <text x={320} y={805} fontFamily={MONO} fontSize={18} fontWeight={800} fill="#88aeee">
                    FUSION TEMPERATURE SCALE
                  </text>
                </g>
              )}

              {/* Left Bar Card: Solar Core 15,000,000 C */}
              {sunBarIn > 0.01 && (
                <g
                  opacity={sunBarIn}
                  transform={`translate(${interpolate(barsSplitP, [0, 1], [960, 610]).toFixed(1)}, 595)`}
                >
                  <rect x={-195} y={-20} width={390} height={190} rx={18} fill="#181006" fillOpacity={0.94} stroke={C.gold} strokeWidth={2.8} />
                  <rect x={-70} y={102} width={140} height={68} rx={10} fill="url(#ch5_b1_sunbar)" />
                  <text x={0} y={24} textAnchor="middle" fontFamily={MONO} fontSize={19} fontWeight={800} fill={C.gold}>
                    SOLAR CORE (+ GRAVITY)
                  </text>
                  <text x={0} y={76} textAnchor="middle" fontFamily={MONO} fontSize={36} fontWeight={900} fill="#ffffff">
                    15,000,000 C
                  </text>
                </g>
              )}

              {/* Right Bar Card: Earth D-T Fusion 150,000,000 C */}
              {earthBarIn > 0.01 && (
                <g opacity={earthBarIn} transform="translate(1310, 520)">
                  <rect x={-220} y={-305} width={440} height={550} rx={22} fill="#081633" fillOpacity={0.95} stroke={C.cyan} strokeWidth={3.2} style={{ filter: svgGlow(C.cyan, 12) }} />
                  <rect x={-82} y={-80} width={164} height={325} rx={14} fill="url(#ch5_b1_earthbar)" style={{ filter: svgGlow(C.cyan, 10) }} />
                  <text x={0} y={-246} textAnchor="middle" fontFamily={MONO} fontSize={20} fontWeight={800} fill={C.cyan}>
                    EARTH FUSION (D + T)
                  </text>
                  <text x={0} y={-188} textAnchor="middle" fontFamily={MONO} fontSize={40} fontWeight={900} fill="#ffffff">
                    150,000,000 C
                  </text>
                  <text x={0} y={-136} textAnchor="middle" fontFamily={INTER} fontSize={21} fontWeight={700} fill={C.gold}>
                    No crushing star gravity on Earth
                  </text>
                </g>
              )}

              <BadgeBox x={960} y={910} text="10x HOTTER THAN THE SOLAR CORE" color={C.gold} fontSize={24} alpha={tenXBadgeIn} />
            </g>
          )}

          {/* 1B: Tungsten Wall vs 150M C -> "NONE." -> Never Let Touch */}
          {b1BOut > 0.01 && (
            <g opacity={b1BOut}>
              {tungstenIn > 0.01 && (
                <g opacity={tungstenIn}>
                  {/* Tungsten Solid Barrier on Left */}
                  <g transform="translate(650, 505)">
                    <rect x={-110} y={-210} width={220} height={420} rx={18} fill="#1d283d" stroke={meltGlow > 0.3 ? "#ff7747" : "#6c84b3"} strokeWidth={4} />
                    <text x={0} y={-40} textAnchor="middle" fontFamily={MONO} fontSize={24} fontWeight={900} fill="#e6f0ff">
                      TUNGSTEN
                    </text>
                    <text x={0} y={8} textAnchor="middle" fontFamily={MONO} fontSize={20} fontWeight={800} fill="#9cb5e3">
                      MELTS AT
                    </text>
                    <text x={0} y={54} textAnchor="middle" fontFamily={MONO} fontSize={34} fontWeight={900} fill={C.gold}>
                      3,400 C
                    </text>
                    {meltGlow > 0.1 && (
                      <path
                        d="M 105,-80 L 45,-35 L 85,18 L 22,72 L 95,125"
                        fill="none"
                        stroke="#ff5e33"
                        strokeWidth={5}
                        opacity={meltGlow}
                        style={{ filter: svgGlow("#ff5e33", 10) }}
                      />
                    )}
                  </g>

                  {/* 150M C Plasma Heat Wave on Right */}
                  {meltGlow > 0.01 && (
                    <g opacity={meltGlow} transform="translate(1245, 505)">
                      <circle r={168} fill="#ff5c33" opacity={0.22} style={{ filter: svgGlow("#ff6a33", 18) }} />
                      <circle r={118} fill="#260c0b" stroke="#ff6640" strokeWidth={4} />
                      <text x={0} y={-16} textAnchor="middle" fontFamily={MONO} fontSize={20} fontWeight={800} fill="#ffa36b">
                        FUSION PLASMA
                      </text>
                      <text x={0} y={32} textAnchor="middle" fontFamily={MONO} fontSize={34} fontWeight={900} fill="#ffffff">
                        150,000,000 C
                      </text>
                    </g>
                  )}

                  <BadgeBox x={960} y={870} text="44,000x HOTTER THAN TUNGSTEN'S MELTING POINT" color="#ff6f59" fontSize={22} alpha={meltGlow} />
                </g>
              )}

              {/* "NONE." -> Never Let It Touch a Wall */}
              {noneIn > 0.01 && (
                <g opacity={noneIn}>
                  <g transform="translate(960, 445)">
                    <circle r={66} fill="#2e0a16" stroke={C.red} strokeWidth={4} style={{ filter: svgGlow(C.red, 12) }} />
                    <SvgCross x={0} y={0} size={46} color={C.red} />
                  </g>
                  <text x={960} y={590} textAnchor="middle" fontFamily={MONO} fontSize={78} fontWeight={900} fill="#ffffff">
                    NONE.
                  </text>
                  <BadgeBox
                    x={960}
                    y={745}
                    text="SO ENGINEERS NEVER LET IT TOUCH A WALL"
                    color={C.cyan}
                    fontSize={25}
                    icon="check"
                    alpha={noTouchIn}
                  />
                </g>
              )}
            </g>
          )}

          {/* 1C: Tokamak Magnetic Corkscrew Cage & Hover Caliper */}
          {tokIn > 0.01 && (
            <g opacity={tokIn}>
              <g transform={`translate(${interpolate(tokShiftLeft, [0, 1], [960, 690]).toFixed(1)}, 495)`}>
                {/* Outer Vacuum Vessel Torus */}
                <ellipse cx={0} cy={0} rx={385} ry={178} fill="none" stroke="url(#ch5_b1_torus)" strokeWidth={96} />
                <ellipse cx={0} cy={0} rx={433} ry={226} fill="none" stroke="#4f74bd" strokeWidth={3} opacity={0.68} />
                <ellipse cx={0} cy={0} rx={337} ry={130} fill="none" stroke="#4f74bd" strokeWidth={3} opacity={0.68} />

                {/* Pinched Star-Hot Plasma Ring Hovering Inside */}
                <ellipse
                  cx={0}
                  cy={0}
                  rx={282}
                  ry={122}
                  fill="none"
                  stroke="#ff7833"
                  strokeWidth={46}
                  opacity={0.45 + corkGlowIn * 0.2}
                  style={{ filter: svgGlow("#ff6a29", 16) }}
                />
                <ellipse
                  cx={0}
                  cy={0}
                  rx={282}
                  ry={122}
                  fill="none"
                  stroke="#fff0ad"
                  strokeWidth={16}
                  style={{ filter: svgGlow("#ffd059", 10) }}
                />

                {/* 12 Radial D-Coils & Twisted Cyan Corkscrew Cage */}
                {Array.from({ length: 12 }, (_, idx) => {
                  const a = (idx / 12) * Math.PI * 2 + frame * 0.008;
                  const cx = Math.cos(a) * 282;
                  const cy = Math.sin(a) * 122;
                  return (
                    <ellipse
                      key={idx}
                      cx={cx.toFixed(1)}
                      cy={cy.toFixed(1)}
                      rx={58}
                      ry={28}
                      fill="none"
                      stroke={C.cyan}
                      strokeWidth={2.6}
                      opacity={0.45 + corkGlowIn * 0.45}
                      transform={`rotate(${((a * 180) / Math.PI).toFixed(1)} ${cx.toFixed(1)} ${cy.toFixed(1)})`}
                    />
                  );
                })}

                {/* Racing Plasma Beads along Helical Cage */}
                {corkGlowIn > 0.1 && Array.from({ length: 8 }, (_, idx) => {
                  const a = (idx / 8) * Math.PI * 2 - frame * 0.045;
                  const bx = Math.cos(a) * 282 + Math.cos(a * 6) * 8;
                  const by = Math.sin(a) * 122 + Math.sin(a * 6) * 8;
                  return (
                    <circle key={idx} cx={bx.toFixed(1)} cy={by.toFixed(1)} r={7} fill="#ffffff" style={{ filter: svgGlow(C.cyan, 8) }} />
                  );
                })}

                <ellipse cx={0} cy={0} rx={142} ry={52} fill="#040814" />
                <text x={0} y={8} textAnchor="middle" fontFamily={MONO} fontSize={20} fontWeight={800} fill={C.cyan}>
                  TOKAMAK BOTTLE
                </text>
              </g>

              {/* Right Vacuum Gap Zoomed Caliper Card */}
              {hoverCaliperIn > 0.01 && (
                <g opacity={hoverCaliperIn}>
                  <line x1={1123} y1={495} x2={1255} y2={495} stroke={C.cyan} strokeWidth={3} strokeDasharray="8 6" />
                  <g transform="translate(1505, 495)">
                    <rect x={-250} y={-155} width={500} height={310} rx={24} fill="#08142e" fillOpacity={0.95} stroke={C.cyan} strokeWidth={3} style={{ filter: svgGlow(C.cyan, 10) }} />
                    <text x={0} y={-105} textAnchor="middle" fontFamily={MONO} fontSize={21} fontWeight={800} fill={C.cyan}>
                      VACUUM INSULATION GAP
                    </text>

                    {/* Plasma layer */}
                    <rect x={-195} y={-68} width={150} height={95} rx={12} fill="#ff732e" stroke="#ffe49e" strokeWidth={2} />
                    <text x={-120} y={-12} textAnchor="middle" fontFamily={MONO} fontSize={17} fontWeight={900} fill="#ffffff">
                      150M C
                    </text>

                    {/* Gap arrows */}
                    <SvgArrow x1={-32} y1={-20} x2={32} y2={-20} color={C.green} width={3} head={9} />
                    <text x={0} y={-40} textAnchor="middle" fontFamily={MONO} fontSize={16} fontWeight={800} fill={C.green}>
                      CM GAP
                    </text>

                    {/* Metal Wall */}
                    <rect x={45} y={-68} width={150} height={95} rx={12} fill="#253657" stroke="#7da2e0" strokeWidth={2} />
                    <text x={120} y={-12} textAnchor="middle" fontFamily={MONO} fontSize={17} fontWeight={900} fill="#d7e6ff">
                      WALL
                    </text>

                    <SvgCheck x={-125} y={88} size={24} color={C.green} />
                    <text x={18} y={96} textAnchor="middle" fontFamily={INTER} fontSize={24} fontWeight={800} fill={C.green}>
                      Zero Physical Contact
                    </text>
                  </g>
                </g>
              )}

              <BadgeBox x={960} y={895} text="CLOSED MAGNETIC CORKSCREW CAGE" color={C.cyan} fontSize={23} alpha={corkGlowIn} />
            </g>
          )}
        </svg>

        {b1ALabelAlpha > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: b1ALabelAlpha, pointerEvents: "none" }}>
            <MinimalLabel x={960} y={74} text="EARTH FUSION: THE TEMPERATURE CATCH" color={C.gold} size={35} />
          </div>
        )}
        {b1BLabelAlpha > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: b1BLabelAlpha, pointerEvents: "none" }}>
            <MinimalLabel x={960} y={74} text="NO SOLID WALL CAN SURVIVE" color={C.red} size={36} />
          </div>
        )}
        {b1CLabelAlpha > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: b1CLabelAlpha, pointerEvents: "none" }}>
            <MinimalLabel x={960} y={74} text="HOVERING INSIDE A MAGNETIC BOTTLE" color={C.cyan} size={35} />
          </div>
        )}
      </StageBeat>

      {/* ===================== BEAT 2: NIF Laser Ignition Milestone vs Wall-Plug Catch ===================== */}
      <StageBeat frame={frame} from={fSepFrontier - 6} to={fSecondMag - 6} fade={10}>
        <KineticIllustration
          src="plasma/media/ch5-nif-lasers.jpg"
          alpha={nifBgAlpha}
          zoomFrom={1.0}
          zoomTo={1.08}
          progress={clamp01((frame - fFirstLaser) / Math.max(1, fSecondMag - fFirstLaser))}
          tintOpacity={0.3}
        />

        <svg
          width={1920}
          height={1080}
          viewBox="0 0 1920 1080"
          style={{ position: "absolute", inset: 0 }}
        >
          <defs>
            <radialGradient id="ch5_b2_flash" gradientUnits="userSpaceOnUse" cx={0} cy={0} r={95}>
              <stop offset="0%" stopColor="#ffffff" />
              <stop offset="45%" stopColor={C.gold} stopOpacity={0.85} />
              <stop offset="100%" stopColor="#ff5522" stopOpacity={0} />
            </radialGradient>
            <linearGradient id="ch5_b2_grid" gradientUnits="userSpaceOnUse" x1={0} y1={330} x2={0} y2={715}>
              <stop offset="0%" stopColor="#ff5c77" />
              <stop offset="100%" stopColor="#a31f42" />
            </linearGradient>
          </defs>

          {/* 2A-Intro: Fact vs Engineering Frontier Roadmap */}
          {b2IntroIn > 0.01 && (
            <g opacity={b2IntroIn}>
              <text x={960} y={245} textAnchor="middle" fontFamily={INTER} fontSize={44} fontWeight={900} fill="#ffffff">
                Separating Lab Reality From Future Engineering
              </text>
              <g transform="translate(600, 560)">
                <rect x={-300} y={-175} width={600} height={350} rx={26} fill="#081d18" fillOpacity={0.94} stroke={C.green} strokeWidth={3} />
                <SvgCheck x={0} y={-75} size={42} color={C.green} />
                <text x={0} y={8} textAnchor="middle" fontFamily={MONO} fontSize={26} fontWeight={900} fill={C.green}>
                  CONFIRMED LAB MILESTONES
                </text>
                <text x={0} y={64} textAnchor="middle" fontFamily={INTER} fontSize={23} fontWeight={600} fill="#e8f5ff">
                  NIF, JET, and EAST measurements
                </text>
              </g>
              <g transform="translate(1320, 560)">
                <rect x={-300} y={-175} width={600} height={350} rx={26} fill="#1f1506" fillOpacity={0.94} stroke={C.gold} strokeWidth={3} />
                <text x={0} y={-55} textAnchor="middle" fontFamily={MONO} fontSize={52} fontWeight={900} fill={C.gold}>
                  -&gt;
                </text>
                <text x={0} y={8} textAnchor="middle" fontFamily={MONO} fontSize={26} fontWeight={900} fill={C.gold}>
                  LIVE ENGINEERING FRONTIER
                </text>
                <text x={0} y={64} textAnchor="middle" fontFamily={INTER} fontSize={23} fontWeight={600} fill="#fff3d6">
                  ITER, SPARC, and power plant hurdles
                </text>
              </g>
            </g>
          )}

          {/* 2A: NIF 192-Laser Crushing Pellet & Target Gain > 4 */}
          {nifChamberIn > 0.01 && b2AOut > 0.01 && (
            <g opacity={nifChamberIn * b2AOut}>
              <FactModelPill kind="experiment" x={960} y={142} alpha={nifExpPill} />

              {/* Left / Centered 192-Laser Target Chamber */}
              <g transform={`translate(${interpolate(nifShiftLeft, [0, 1], [960, 565]).toFixed(1)}, 515)`}>
                <circle r={275} fill="#060f24" fillOpacity={0.86} stroke="#385fa8" strokeWidth={4} />
                {NIF_BEAMS.map((ang, bi) => {
                  const x1 = Math.cos(ang) * 265;
                  const y1 = Math.sin(ang) * 265;
                  const x2 = Math.cos(ang) * 24;
                  const y2 = Math.sin(ang) * 24;
                  return (
                    <line
                      key={bi}
                      x1={x1.toFixed(1)}
                      y1={y1.toFixed(1)}
                      x2={x2.toFixed(1)}
                      y2={y2.toFixed(1)}
                      stroke={C.cyan}
                      strokeWidth={2.5}
                      opacity={0.76}
                    />
                  );
                })}
                <circle r={nif86In > 0.2 ? 86 : 36} fill="url(#ch5_b2_flash)" />
                <circle r={12} fill="#ffffff" stroke={C.gold} strokeWidth={2.5} style={{ filter: svgGlow(C.cyan, 10) }} />
                <text x={0} y={328} textAnchor="middle" fontFamily={MONO} fontSize={20} fontWeight={800} fill={C.cyan}>
                  192 LASERS -&gt; PEPPERCORN PELLET
                </text>
              </g>

              {/* Right Milestone Readout Card */}
              {nifCardIn > 0.01 && (
                <g opacity={nifCardIn} transform="translate(1335, 505)">
                  <rect x={-320} y={-230} width={640} height={460} rx={26} fill="#08142e" fillOpacity={0.95} stroke={C.cyan} strokeWidth={3} />
                  <text x={0} y={-170} textAnchor="middle" fontFamily={MONO} fontSize={21} fontWeight={800} fill={C.cyan}>
                    NATIONAL IGNITION FACILITY (USA)
                  </text>

                  <g transform="translate(-250, -108)">
                    <SvgCheck x={12} y={0} size={22} color={C.green} />
                    <text x={42} y={7} fontFamily={INTER} fontSize={23} fontWeight={700} fill="#ffffff">
                      Dec 2022: First net target ignition
                    </text>
                  </g>

                  {nifApr25In > 0.01 && (
                    <g opacity={nifApr25In} transform="translate(-250, -48)">
                      <SvgCheck x={12} y={0} size={22} color={C.green} />
                      <text x={42} y={7} fontFamily={INTER} fontSize={23} fontWeight={700} fill={C.green}>
                        Apr 2025: Pushed higher to new record
                      </text>
                    </g>
                  )}

                  {nif86In > 0.01 && (
                    <g opacity={nif86In}>
                      <rect x={-265} y={8} width={530} height={116} rx={16} fill="#0c1e42" stroke="#3c6bc4" strokeWidth={2} />
                      <text x={-130} y={52} textAnchor="middle" fontFamily={MONO} fontSize={18} fontWeight={800} fill={C.cyan}>
                        LASER LIGHT IN
                      </text>
                      <text x={-130} y={96} textAnchor="middle" fontFamily={MONO} fontSize={32} fontWeight={900} fill="#ffffff">
                        2.08 MJ
                      </text>
                      <SvgArrow x1={-25} y1={72} x2={35} y2={72} color={C.gold} width={4} head={11} />
                      <text x={145} y={52} textAnchor="middle" fontFamily={MONO} fontSize={18} fontWeight={800} fill={C.green}>
                        FUSION OUT
                      </text>
                      <text x={145} y={96} textAnchor="middle" fontFamily={MONO} fontSize={32} fontWeight={900} fill={C.green}>
                        8.6 MJ
                      </text>
                    </g>
                  )}

                  {nifGainIn > 0.01 && (
                    <g opacity={nifGainIn} transform="translate(0, 174)">
                      <rect x={-205} y={-32} width={410} height={64} rx={32} fill="#0c2b22" stroke={C.green} strokeWidth={2.8} style={{ filter: svgGlow(C.green, 8) }} />
                      <text x={0} y={9} textAnchor="middle" fontFamily={MONO} fontSize={25} fontWeight={900} fill={C.green}>
                        TARGET GAIN Q &gt; 4
                      </text>
                    </g>
                  )}
                </g>
              )}
            </g>
          )}

          {/* 2B: Target Gain vs Wall-Plug Energy Reality Check */}
          {b2BIn > 0.01 && (
            <g opacity={b2BIn}>
              <FactModelPill kind="limit" x={960} y={142} alpha={limitPill2B} />

              <rect x={260} y={225} width={1400} height={560} rx={28} fill="#071126" fillOpacity={0.94} stroke="#30508f" strokeWidth={2.8} />
              <line x1={330} y1={715} x2={1590} y2={715} stroke="#5d82c7" strokeWidth={3} />

              {gridFunnelIn > 0.01 && (
                <g opacity={gridFunnelIn}>
                  {/* Grid Wall-Plug Input Bar (300 - 400 MJ) */}
                  <rect x={410} y={325} width={180} height={390} rx={12} fill="url(#ch5_b2_grid)" style={{ filter: svgGlow("#ff5c77", 10) }} />
                  <text x={500} y={295} textAnchor="middle" fontFamily={MONO} fontSize={26} fontWeight={900} fill="#ff8298">
                    300 - 400 MJ
                  </text>
                  <text x={500} y={754} textAnchor="middle" fontFamily={MONO} fontSize={19} fontWeight={800} fill="#ffb8c4">
                    GRID WALL-PLUG INPUT
                  </text>

                  {/* Tiny Laser Light & Fusion Output Slivers */}
                  <SvgArrow x1={630} y1={650} x2={815} y2={690} color={C.gold} width={3.5} head={11} />
                  <rect x={855} y={703} width={180} height={12} rx={4} fill={C.cyan} />
                  <text x={945} y={678} textAnchor="middle" fontFamily={MONO} fontSize={21} fontWeight={900} fill={C.cyan}>
                    2.08 MJ
                  </text>
                  <text x={945} y={754} textAnchor="middle" fontFamily={MONO} fontSize={19} fontWeight={800} fill={C.cyan}>
                    LASER LIGHT
                  </text>

                  <SvgArrow x1={1075} y1={705} x2={1225} y2={705} color={C.green} width={3.5} head={11} />
                  <rect x={1275} y={677} width={180} height={38} rx={8} fill={C.green} />
                  <text x={1365} y={655} textAnchor="middle" fontFamily={MONO} fontSize={24} fontWeight={900} fill={C.green}>
                    8.6 MJ
                  </text>
                  <text x={1365} y={754} textAnchor="middle" fontFamily={MONO} fontSize={19} fontWeight={800} fill={C.green}>
                    FUSION OUTPUT
                  </text>
                </g>
              )}

              {under1In > 0.01 && (
                <g opacity={under1In} transform="translate(1190, 415)">
                  <rect x={-285} y={-88} width={570} height={176} rx={22} fill="#240b18" stroke={C.gold} strokeWidth={3} style={{ filter: svgGlow(C.gold, 10) }} />
                  <text x={0} y={-22} textAnchor="middle" fontFamily={MONO} fontSize={21} fontWeight={800} fill={C.gold}>
                    WALL-PLUG EFFICIENCY
                  </text>
                  <text x={0} y={42} textAnchor="middle" fontFamily={MONO} fontSize={48} fontWeight={900} fill="#ffffff">
                    UNDER 1%
                  </text>
                </g>
              )}

              <BadgeBox x={560} y={885} text="NIF PROVED IGNITION WORKS" color={C.green} fontSize={22} icon="check" alpha={provedIgnIn} />
              <BadgeBox x={1360} y={885} text="POWER PLANT IS A STEEPER CLIMB" color={C.gold} fontSize={22} alpha={steeperIn} />
            </g>
          )}
        </svg>

        {b2ALabelAlpha > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: b2ALabelAlpha, pointerEvents: "none" }}>
            <MinimalLabel x={960} y={74} text="CONFIRMED LASER MILESTONE: NIF" color={C.cyan} size={35} />
          </div>
        )}
        {b2BLabelAlpha > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: b2BLabelAlpha, pointerEvents: "none" }}>
            <MinimalLabel x={960} y={74} text="TARGET GAIN VS. WALL-PLUG REALITY" color={C.gold} size={35} />
          </div>
        )}
      </StageBeat>

      {/* ===================== BEAT 3: JET & EAST Confirmed + ITER & SPARC Frontier ===================== */}
      <StageBeat frame={frame} from={fSecondMag - 6} to={fThreeHurdles - 6} fade={10}>
        <KineticIllustration
          src="plasma/media/ch5-tokamak-chamber.jpg"
          alpha={0.34}
          zoomFrom={1.0}
          zoomTo={1.08}
          progress={clamp01((frame - fSecondMag) / Math.max(1, fThreeHurdles - fSecondMag))}
          tintOpacity={0.32}
        />

        <svg
          width={1920}
          height={1080}
          viewBox="0 0 1920 1080"
          style={{ position: "absolute", inset: 0 }}
        >
          {/* 3A: Confirmed Magnetic Experiments (JET 69 MJ & EAST 1,066 s) */}
          {jetCardIn > 0.01 && b3AOut > 0.01 && (
            <g opacity={jetCardIn * b3AOut}>
              <FactModelPill kind="fact" x={960} y={142} alpha={factPill3A} />

              {/* Left Card: Europe's JET Tokamak */}
              <g transform={`translate(${interpolate(b3ACardsSplit, [0, 1], [960, 560]).toFixed(1)}, 535)`}>
                <rect x={-330} y={-230} width={660} height={460} rx={26} fill="#08142e" fillOpacity={0.95} stroke={C.cyan} strokeWidth={3} style={{ filter: svgGlow(C.cyan, 10) }} />
                <text x={0} y={-162} textAnchor="middle" fontFamily={MONO} fontSize={22} fontWeight={800} fill={C.cyan}>
                  EUROPE // JET TOKAMAK
                </text>
                <text x={0} y={-50} textAnchor="middle" fontFamily={MONO} fontSize={78} fontWeight={900} fill="#ffffff">
                  69 MJ
                </text>
                <text x={0} y={12} textAnchor="middle" fontFamily={INTER} fontSize={25} fontWeight={700} fill="#b8d6ff">
                  Sustained fusion heat over 5 seconds
                </text>
                {sandBadgeIn > 0.01 && (
                  <g opacity={sandBadgeIn} transform="translate(0, 118)">
                    <rect x={-255} y={-40} width={510} height={80} rx={16} fill="#14223d" stroke={C.gold} strokeWidth={2.4} />
                    <circle cx={-208} cy={0} r={8} fill={C.gold} style={{ filter: svgGlow(C.gold, 8) }} />
                    <text x={18} y={8} textAnchor="middle" fontFamily={MONO} fontSize={20} fontWeight={800} fill={C.gold}>
                      0.2 MG FUEL = 1 GRAIN OF SAND
                    </text>
                  </g>
                )}
              </g>

              {/* Right Card: China's EAST Tokamak (1,066 s) */}
              {eastCardIn > 0.01 && (
                <g opacity={eastCardIn} transform="translate(1360, 535)">
                  <rect x={-330} y={-230} width={660} height={460} rx={26} fill="#071b24" fillOpacity={0.95} stroke={C.green} strokeWidth={3} style={{ filter: svgGlow(C.green, 10) }} />
                  <text x={0} y={-162} textAnchor="middle" fontFamily={MONO} fontSize={22} fontWeight={800} fill={C.green}>
                    CHINA // EAST TOKAMAK
                  </text>
                  <circle cx={0} cy={-40} r={62} fill="none" stroke="#183d4d" strokeWidth={10} />
                  <circle
                    cx={0}
                    cy={-40}
                    r={62}
                    fill="none"
                    stroke={C.green}
                    strokeWidth={10}
                    strokeDasharray={`${(389 * east1066In).toFixed(1)} 400`}
                    transform="rotate(-90 0 -40)"
                  />
                  {east1066In > 0.01 && (
                    <g opacity={east1066In}>
                      <text x={0} y={84} textAnchor="middle" fontFamily={MONO} fontSize={54} fontWeight={900} fill="#ffffff">
                        1,066 SECONDS
                      </text>
                      <text x={0} y={142} textAnchor="middle" fontFamily={INTER} fontSize={25} fontWeight={700} fill={C.green}>
                        Nearly 18 minutes steady confinement
                      </text>
                    </g>
                  )}
                </g>
              )}
            </g>
          )}

          {/* 3B: Live Engineering Frontier (ITER Mid-2030s & SPARC 2027) */}
          {b3BIn > 0.01 && (
            <g opacity={b3BIn}>
              {/* Live Frontier Pill */}
              {(() => {
                const label = "LIVE ENGINEERING FRONTIER";
                const pw = Math.ceil(label.length * 15 * 0.64) + 120;
                return (
                  <g transform="translate(960, 142)">
                    <rect x={-pw / 2} y={-18} width={pw} height={36} rx={18} fill="#040814" fillOpacity={0.92} stroke={C.gold} strokeWidth={2} />
                    <circle cx={-pw / 2 + 28} cy={0} r={4.5} fill={C.gold} />
                    <text x={8} y={5} textAnchor="middle" fontFamily={MONO} fontSize={15} fontWeight={800} letterSpacing={1.4} fill={C.gold}>
                      {label}
                    </text>
                  </g>
                );
              })()}

              {/* Left Card: ITER (France) */}
              {iterIn > 0.01 && (
                <g
                  opacity={iterIn}
                  transform={`translate(${interpolate(b3BCardsSplit, [0, 1], [960, 560]).toFixed(1)}, 535)`}
                >
                  <rect x={-330} y={-230} width={660} height={460} rx={26} fill="#141129" fillOpacity={0.95} stroke={C.gold} strokeWidth={3} />
                  <text x={0} y={-162} textAnchor="middle" fontFamily={MONO} fontSize={22} fontWeight={800} fill={C.gold}>
                    FRANCE // ITER TOKAMAK
                  </text>
                  <ellipse cx={0} cy={-55} rx={125} ry={48} fill="none" stroke={C.gold} strokeWidth={6} opacity={0.85} />
                  <ellipse cx={0} cy={-55} rx={85} ry={28} fill="none" stroke={C.cyan} strokeWidth={3} strokeDasharray="8 6" />
                  <text x={0} y={52} textAnchor="middle" fontFamily={MONO} fontSize={40} fontWeight={900} fill="#ffffff">
                    10x HEAT GAIN
                  </text>
                  <text x={0} y={108} textAnchor="middle" fontFamily={INTER} fontSize={24} fontWeight={700} fill="#ffd88f">
                    Giant magnetic bottle (Q = 10 target)
                  </text>
                  <text x={0} y={158} textAnchor="middle" fontFamily={MONO} fontSize={21} fontWeight={800} fill={C.gold}>
                    TARGET: MID-2030s
                  </text>
                </g>
              )}

              {/* Right Card: SPARC (Massachusetts) */}
              {sparcIn > 0.01 && (
                <g opacity={sparcIn} transform="translate(1360, 535)">
                  <rect x={-330} y={-230} width={660} height={460} rx={26} fill="#0b1530" fillOpacity={0.95} stroke={C.cyan} strokeWidth={3} />
                  <text x={0} y={-162} textAnchor="middle" fontFamily={MONO} fontSize={22} fontWeight={800} fill={C.cyan}>
                    MASSACHUSETTS // SPARC
                  </text>
                  <ellipse cx={0} cy={-55} rx={78} ry={34} fill="none" stroke={C.cyan} strokeWidth={7} style={{ filter: svgGlow(C.cyan, 10) }} />
                  <text x={0} y={52} textAnchor="middle" fontFamily={MONO} fontSize={38} fontWeight={900} fill="#ffffff">
                    COMPACT HTS MAGNETS
                  </text>
                  <text x={0} y={108} textAnchor="middle" fontFamily={INTER} fontSize={24} fontWeight={700} fill="#b8dbff">
                    Next-generation superconducting coils
                  </text>
                  <text x={0} y={158} textAnchor="middle" fontFamily={MONO} fontSize={21} fontWeight={800} fill={C.cyan}>
                    FIRST PLASMA TARGET: 2027
                  </text>
                </g>
              )}
            </g>
          )}
        </svg>

        {b3ALabelAlpha > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: b3ALabelAlpha, pointerEvents: "none" }}>
            <MinimalLabel x={960} y={74} text="CONFIRMED MAGNETIC MILESTONES" color={C.green} size={35} />
          </div>
        )}
        {b3BLabelAlpha > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: b3BLabelAlpha, pointerEvents: "none" }}>
            <MinimalLabel x={960} y={74} text="NEXT-GENERATION FUSION REACTORS" color={C.gold} size={35} />
          </div>
        )}
      </StageBeat>

      {/* ===================== BEAT 4: Three Tough Engineering Hurdles ===================== */}
      <StageBeat frame={frame} from={fThreeHurdles - 6} to={fBringTogether - 6} fade={10}>
        <svg
          width={1920}
          height={1080}
          viewBox="0 0 1920 1080"
          style={{ position: "absolute", inset: 0 }}
        >
          {/* Intro title strictly before fHurdle1 */}
          {hurdlesBannerIn > 0.01 && (
            <g opacity={hurdlesBannerIn} transform="translate(960, 520)">
              <rect x={-460} y={-90} width={920} height={180} rx={26} fill="#180c1c" stroke={C.gold} strokeWidth={3} />
              <text x={0} y={12} textAnchor="middle" fontFamily={INTER} fontSize={40} fontWeight={900} fill="#ffffff">
                Three Tough Hurdles Remain
              </text>
            </g>
          )}

          {/* Hurdle 1: Sudden Instabilities */}
          {h1In > 0.01 && (
            <g opacity={h1In} transform="translate(960, 335)">
              <rect x={-640} y={-76} width={1280} height={152} rx={22} fill="#1a0c18" fillOpacity={0.95} stroke="#ff5c77" strokeWidth={3} style={{ filter: svgGlow("#ff5c77", 8) }} />
              <path d="M -545,-28 L -565,4 L -535,4 L -552,32" fill="none" stroke="#ff6e85" strokeWidth={5} strokeLinecap="round" strokeLinejoin="round" />
              <text x={-480} y={-14} fontFamily={MONO} fontSize={23} fontWeight={900} fill="#ff738f">
                01 // SUDDEN INSTABILITIES
              </text>
              <text x={-480} y={32} fontFamily={INTER} fontSize={27} fontWeight={700} fill="#ffffff">
                Taming sudden plasma disruptions that hit walls in milliseconds
              </text>
            </g>
          )}

          {/* Hurdle 2: Neutron Armor & Tritium Breeding */}
          {h2In > 0.01 && (
            <g opacity={h2In} transform="translate(960, 530)">
              <rect x={-640} y={-76} width={1280} height={152} rx={22} fill="#181207" fillOpacity={0.95} stroke={C.gold} strokeWidth={3} style={{ filter: svgGlow(C.gold, 8) }} />
              <path d="M -550,-32 L -522,-18 L -522,6 C -522,22 -536,34 -550,38 C -564,34 -578,22 -578,6 L -578,-18 Z" fill="none" stroke={C.gold} strokeWidth={4} />
              <text x={-480} y={-14} fontFamily={MONO} fontSize={23} fontWeight={900} fill={C.gold}>
                02 // NEUTRON ARMOR AND TRITIUM BREEDING
              </text>
              <text x={-480} y={32} fontFamily={INTER} fontSize={27} fontWeight={700} fill="#ffffff">
                Building armor for relentless neutrons while breeding scarce fuel
              </text>
            </g>
          )}

          {/* Hurdle 3: Affordable 24/7 Power */}
          {h3In > 0.01 && (
            <g opacity={h3In} transform="translate(960, 725)">
              <rect x={-640} y={-76} width={1280} height={152} rx={22} fill="#08142e" fillOpacity={0.95} stroke={C.cyan} strokeWidth={3} style={{ filter: svgGlow(C.cyan, 8) }} />
              <circle cx={-550} cy={2} r={28} fill="none" stroke={C.cyan} strokeWidth={4} />
              <path d="M -550,-14 L -550,4 L -536,12" fill="none" stroke={C.cyan} strokeWidth={4} strokeLinecap="round" />
              <text x={-480} y={-14} fontFamily={MONO} fontSize={23} fontWeight={900} fill={C.cyan}>
                03 // AFFORDABLE ROUND-THE-CLOCK POWER
              </text>
              <text x={-480} y={32} fontFamily={INTER} fontSize={27} fontWeight={700} fill="#ffffff">
                Turning brief lab pulses into reliable commercial electricity
              </text>
            </g>
          )}
        </svg>

        {b4LabelAlpha > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: b4LabelAlpha, pointerEvents: "none" }}>
            <MinimalLabel x={960} y={74} text="THREE TOUGH ENGINEERING HURDLES" color={C.gold} size={35} />
          </div>
        )}
      </StageBeat>

      {/* ===================== BEAT 5: Four-Anchor Synthesis Showcase ===================== */}
      <StageBeat frame={frame} from={fBringTogether - 6} to={fThoughtLeave - 6} fade={10}>
        <svg
          width={1920}
          height={1080}
          viewBox="0 0 1920 1080"
          style={{ position: "absolute", inset: 0 }}
        >
          {/* Anchor 1: Billiard Table */}
          {anchor1In > 0.01 && (
            <g opacity={anchor1In} transform="translate(565, 390)">
              <rect x={-360} y={-148} width={720} height={296} rx={24} fill="#091329" fillOpacity={0.95} stroke="#7da2e0" strokeWidth={2.8} />
              <circle cx={-285} cy={-38} r={24} fill="#9eb8e6" />
              <circle cx={-220} cy={-38} r={24} fill={C.gold} />
              <SvgArrow x1={-260} y1={-38} x2={-245} y2={-38} color="#ffffff" width={2.5} head={6} />
              <text x={-165} y={-56} fontFamily={MONO} fontSize={21} fontWeight={900} fill="#9ec2ff">
                ANCHOR 01 // BILLIARD TABLE
              </text>
              <text x={-165} y={-10} fontFamily={INTER} fontSize={24} fontWeight={700} fill="#ffffff">
                Solids, liquids, and neutral gas
              </text>
              <text x={-165} y={40} fontFamily={INTER} fontSize={20} fontWeight={500} fill="#b5ccf2">
                Atoms interact only through touch-only
              </text>
              <text x={-165} y={68} fontFamily={INTER} fontSize={20} fontWeight={500} fill="#b5ccf2">
                direct collisions
              </text>
            </g>
          )}

          {/* Anchor 2: Crowded Room */}
          {anchor2In > 0.01 && (
            <g opacity={anchor2In} transform="translate(1355, 390)">
              <rect x={-360} y={-148} width={720} height={296} rx={24} fill="#081633" fillOpacity={0.95} stroke={C.cyan} strokeWidth={2.8} style={{ filter: svgGlow(C.cyan, 8) }} />
              <circle cx={-255} cy={-38} r={34} fill="none" stroke={C.cyan} strokeWidth={2.5} strokeDasharray="6 5" opacity={0.4 + anchor2Crowd * 0.6} />
              <circle cx={-255} cy={-38} r={14} fill={C.gold} />
              <text x={-165} y={-56} fontFamily={MONO} fontSize={21} fontWeight={900} fill={C.cyan}>
                ANCHOR 02 // CROWDED ROOM
              </text>
              <text x={-165} y={-10} fontFamily={INTER} fontSize={24} fontWeight={700} fill="#ffffff">
                Connected electric swarm
              </text>
              <text x={-165} y={40} fontFamily={INTER} fontSize={20} fontWeight={500} fill="#b5ccf2">
                Cloaks extra charges and ripples as one
              </text>
              <text x={-165} y={68} fontFamily={INTER} fontSize={20} fontWeight={500} fill="#b5ccf2">
                conducting medium
              </text>
            </g>
          )}

          {/* Anchor 3: Ping-Pong Collisions */}
          {anchor3In > 0.01 && (
            <g opacity={anchor3In} transform="translate(565, 730)">
              <rect x={-360} y={-148} width={720} height={296} rx={24} fill="#180c24" fillOpacity={0.95} stroke="#ff68e8" strokeWidth={2.8} />
              <circle cx={-288} cy={-38} r={11} fill="#e8fdff" />
              <circle cx={-225} cy={-38} r={28} fill="#9e1e48" stroke="#ff7fa4" strokeWidth={2} />
              <text x={-165} y={-56} fontFamily={MONO} fontSize={21} fontWeight={900} fill="#ff8af0">
                ANCHOR 03 // PING-PONG MASS RATIO
              </text>
              <text x={-165} y={-10} fontFamily={INTER} fontSize={24} fontWeight={700} fill="#ffffff">
                Cold non-equilibrium plasma
              </text>
              <text x={-165} y={40} fontFamily={INTER} fontSize={20} fontWeight={500} fill="#f2d6ff">
                Powers glowing neon shop signs and
              </text>
              <text x={-165} y={68} fontFamily={INTER} fontSize={20} fontWeight={500} fill="#f2d6ff">
                microchip etch chambers
              </text>
            </g>
          )}

          {/* Anchor 4: Beads on Invisible Wires */}
          {anchor4In > 0.01 && (
            <g opacity={anchor4In} transform="translate(1355, 730)">
              <rect x={-360} y={-148} width={720} height={296} rx={24} fill="#071d1d" fillOpacity={0.95} stroke={C.green} strokeWidth={2.8} style={{ filter: svgGlow(C.green, 8) }} />
              <line x1={-310} y1={-38} x2={-195} y2={-38} stroke="#8bb5ff" strokeWidth={3} />
              <path d="M -300,-38 Q -280,-66 -260,-38 T -220,-38 T -198,-38" fill="none" stroke={C.green} strokeWidth={3} />
              <circle cx={-252} cy={-38} r={9} fill={C.gold} />
              <text x={-165} y={-56} fontFamily={MONO} fontSize={21} fontWeight={900} fill={C.green}>
                ANCHOR 04 // BEADS ON WIRES
              </text>
              <text x={-165} y={-10} fontFamily={INTER} fontSize={24} fontWeight={700} fill="#ffffff">
                Magnetically sculpted cosmos
              </text>
              <text x={-165} y={40} fontFamily={INTER} fontSize={20} fontWeight={500} fill="#c4ffea">
                Builds auroras, stars, galaxies, and
              </text>
              <text x={-165} y={68} fontFamily={INTER} fontSize={20} fontWeight={500} fill="#c4ffea">
                fusion magnetic bottles
              </text>
            </g>
          )}
        </svg>

        {b5LabelAlpha > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: b5LabelAlpha, pointerEvents: "none" }}>
            <MinimalLabel x={960} y={74} text="FOUR SIMPLE IDEAS EXPLAIN PLASMA" color={C.cyan} size={35} />
          </div>
        )}
      </StageBeat>

      {/* ===================== BEAT 6: Goosebump Perspective Finale ===================== */}
      <StageBeat frame={frame} from={fThoughtLeave - 6} to={fPickAB - 6} fade={10}>
        <KineticIllustration
          src="plasma/media/ch5-cosmic-oasis.jpg"
          alpha={oasisBgAlpha}
          zoomFrom={1.0}
          zoomTo={1.12}
          progress={clamp01((frame - fOasisEnds) / Math.max(1, fPickAB - fOasisEnds))}
          tintOpacity={0.28}
        />

        <svg
          width={1920}
          height={1080}
          viewBox="0 0 1920 1080"
          style={{ position: "absolute", inset: 0 }}
        >
          <defs>
            <radialGradient id="ch5_b6_earth" gradientUnits="userSpaceOnUse" cx={-28} cy={-28} r={180}>
              <stop offset="0%" stopColor="#61c7ff" />
              <stop offset="60%" stopColor="#1456ad" />
              <stop offset="100%" stopColor="#051738" />
            </radialGradient>
          </defs>

          {/* Cosmic Plasma Web Filaments blooming outward after Earth oasis shrinks */}
          {oasisShrinkP > 0.1 && (
            <g opacity={oasisShrinkP * 0.85}>
              {[240, 370, 520, 690].map((rx, idx) => (
                <ellipse
                  key={idx}
                  cx={960}
                  cy={455}
                  rx={rx}
                  ry={(rx * 0.42).toFixed(1)}
                  fill="none"
                  stroke={idx % 2 === 0 ? C.cyan : "#c478ff"}
                  strokeWidth={2}
                  strokeDasharray="16 12"
                  opacity={0.55 - idx * 0.09}
                  transform={`rotate(${idx * 18 - 20} 960 455)`}
                />
              ))}
            </g>
          )}

          {/* Earth shrinking into fragile 60 km oasis pinpoint */}
          {solidIn > 0.01 && (
            <g
              opacity={solidIn}
              transform={`translate(960, ${interpolate(oasisShrinkP, [0, 1], [500, 455]).toFixed(1)})`}
            >
              <circle
                r={interpolate(oasisShrinkP, [0, 1], [208, 42]).toFixed(1)}
                fill="none"
                stroke={C.cyan}
                strokeWidth={2.5}
                strokeDasharray="8 6"
                opacity={0.75}
              />
              <circle
                r={interpolate(oasisShrinkP, [0, 1], [158, 22]).toFixed(1)}
                fill="url(#ch5_b6_earth)"
                stroke="#7ad6ff"
                strokeWidth={3}
                style={{ filter: svgGlow(C.cyan, 14) }}
              />
            </g>
          )}

          {solidCapOut > 0.01 && (
            <text x={960} y={770} textAnchor="middle" fontFamily={INTER} fontSize={36} fontWeight={800} fill="#ffffff" opacity={solidIn * solidCapOut}>
              Solid ground, oceans, and air feel normal
            </text>
          )}

          {notStrangeIn > 0.01 && (
            <text x={960} y={245} textAnchor="middle" fontFamily={MONO} fontSize={26} fontWeight={800} fill={C.cyan} opacity={notStrangeIn}>
              ACROSS 99% OF THE VISIBLE UNIVERSE, PLASMA IS NOT STRANGE
            </text>
          )}

          {rareExIn > 0.01 && (
            <g opacity={rareExIn}>
              <text
                x={960}
                y={745}
                textAnchor="middle"
                fontFamily={INTER}
                fontSize={70}
                fontWeight={900}
                fill="#ffffff"
                style={{ filter: svgGlow(C.cyan, 16) }}
              >
                WE ARE THE RARE EXCEPTION.
              </text>
            </g>
          )}
        </svg>

        {b6ALabelAlpha > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: b6ALabelAlpha, pointerEvents: "none" }}>
            <MinimalLabel x={960} y={74} text="OUR QUIET 60 KM OASIS" color={C.cyan} size={35} />
          </div>
        )}
        {b6BLabelAlpha > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: b6BLabelAlpha, pointerEvents: "none" }}>
            <MinimalLabel x={960} y={74} text="BEYOND EARTH'S 60 KM SHELL" color={C.gold} size={35} />
          </div>
        )}
      </StageBeat>

      {/* ===================== BEAT 7: A/B Comment Fork & Subscribe CTA (Hold Through End) ===================== */}
      <StageBeat frame={frame} from={fPickAB - 6} to={cue.len + 70} fade={10}>
        <KineticIllustration
          src="plasma/media/ch5-cosmic-oasis.jpg"
          alpha={0.36}
          zoomFrom={1.04}
          zoomTo={1.1}
          progress={clamp01((frame - fPickAB) / Math.max(1, cue.len + 70 - fPickAB))}
          tintOpacity={0.32}
        />

        <svg
          width={1920}
          height={1080}
          viewBox="0 0 1920 1080"
          style={{ position: "absolute", inset: 0 }}
        >
          {/* Option A: Magnetic Bottles */}
          {optAIn > 0.01 && (
            <g
              opacity={optAIn}
              transform={`translate(${interpolate(abSplitP, [0, 1], [960, 555]).toFixed(1)}, 425)`}
            >
              <rect x={-340} y={-175} width={680} height={350} rx={26} fill="#08142e" fillOpacity={0.95} stroke={C.cyan} strokeWidth={3.5} style={{ filter: svgGlow(C.cyan, 12) }} />
              {/* Mini Tokamak Icon */}
              <ellipse cx={0} cy={-86} rx={68} ry={26} fill="none" stroke={C.cyan} strokeWidth={5} />
              <ellipse cx={0} cy={-86} rx={42} ry={12} fill="none" stroke={C.gold} strokeWidth={3} />
              <rect x={-260} y={-22} width={54} height={54} rx={14} fill={C.cyan} />
              <text x={-233} y={17} textAnchor="middle" fontFamily={MONO} fontSize={32} fontWeight={900} fill="#040814">
                A
              </text>
              <text x={35} y={14} textAnchor="middle" fontFamily={MONO} fontSize={28} fontWeight={900} fill={C.cyan}>
                MAGNETIC BOTTLES
              </text>
              <text x={0} y={78} textAnchor="middle" fontFamily={INTER} fontSize={22} fontWeight={600} fill="#ffffff">
                Tokamaks or stellarators deliver the first
              </text>
              <text x={0} y={112} textAnchor="middle" fontFamily={INTER} fontSize={22} fontWeight={600} fill="#ffffff">
                commercial fusion electricity
              </text>
            </g>
          )}

          {/* Option B: Rapid-Fire Laser Ignition */}
          {optBIn > 0.01 && (
            <g opacity={optBIn} transform="translate(1365, 425)">
              <rect x={-340} y={-175} width={680} height={350} rx={26} fill="#181207" fillOpacity={0.95} stroke={C.gold} strokeWidth={3.5} style={{ filter: svgGlow(C.gold, 12) }} />
              {/* Mini Laser Convergence Icon */}
              <line x1={-55} y1={-110} x2={-6} y2={-86} stroke={C.gold} strokeWidth={3.5} />
              <line x1={-55} y1={-62} x2={-6} y2={-86} stroke={C.gold} strokeWidth={3.5} />
              <line x1={55} y1={-110} x2={6} y2={-86} stroke={C.gold} strokeWidth={3.5} />
              <line x1={55} y1={-62} x2={6} y2={-86} stroke={C.gold} strokeWidth={3.5} />
              <circle cx={0} cy={-86} r={9} fill="#ffffff" style={{ filter: svgGlow(C.gold, 10) }} />
              <rect x={-260} y={-22} width={54} height={54} rx={14} fill={C.gold} />
              <text x={-233} y={17} textAnchor="middle" fontFamily={MONO} fontSize={32} fontWeight={900} fill="#040814">
                B
              </text>
              <text x={35} y={14} textAnchor="middle" fontFamily={MONO} fontSize={28} fontWeight={900} fill={C.gold}>
                RAPID-FIRE LASERS
              </text>
              <text x={0} y={78} textAnchor="middle" fontFamily={INTER} fontSize={22} fontWeight={600} fill="#ffffff">
                Laser target ignition crosses the commercial
              </text>
              <text x={0} y={112} textAnchor="middle" fontFamily={INTER} fontSize={22} fontWeight={600} fill="#ffffff">
                finish line first
              </text>
            </g>
          )}

          {/* Low-Friction Comment Prompt Pill */}
          <BadgeBox
            x={960}
            y={700}
            text="DROP A OR B IN THE COMMENTS AND TELL US WHY"
            color={C.gold}
            fontSize={22}
            alpha={dropBelowIn}
          />

          {/* Pure Vector Subscribe CTA Bar (zero emojis, pure SVG play triangle & ringing bell) */}
          {subBarIn > 0.01 && (
            <g opacity={subBarIn} transform="translate(960, 875)">
              <rect x={-480} y={-52} width={960} height={104} rx={52} fill="#071126" fillOpacity={0.95} stroke={subClickP > 0.5 ? C.green : C.cyan} strokeWidth={3} style={{ filter: svgGlow(subClickP > 0.5 ? C.green : C.cyan, 10) }} />

              {/* Subscribe Button Pill */}
              <g transform={`translate(-270, 0) scale(${(1 - Math.sin(subClickP * Math.PI) * 0.07).toFixed(3)})`}>
                <rect x={-165} y={-32} width={330} height={64} rx={32} fill={subClickP > 0.5 ? "#1ea866" : "#f23850"} />
                {/* Pure SVG Play Icon */}
                <path d="M -124,-10 L -102,0 L -124,10 Z" fill="#ffffff" />
                <text x={12} y={9} textAnchor="middle" fontFamily={MONO} fontSize={23} fontWeight={900} fill="#ffffff">
                  {subClickP > 0.5 ? "SUBSCRIBED" : "SUBSCRIBE"}
                </text>
              </g>

              {/* Pure SVG Notification Bell ringing on fSubscribe */}
              <g transform={`translate(-48, 0) rotate(${bellRing.toFixed(1)})`}>
                <path
                  d="M 0,-18 C 9,-18 14,-10 14,2 L 18,9 L -18,9 L -14,2 C -14,-10 -9,-18 0,-18 Z"
                  fill="none"
                  stroke={subClickP > 0.5 ? C.green : "#ffffff"}
                  strokeWidth={3}
                  strokeLinejoin="round"
                />
                <circle cx={0} cy={14} r={3.5} fill={subClickP > 0.5 ? C.green : "#ffffff"} />
              </g>

              <text x={208} y={9} textAnchor="middle" fontFamily={INTER} fontSize={26} fontWeight={800} fill="#ffffff">
                For the next deep dive
              </text>
            </g>
          )}
        </svg>

        {b7LabelAlpha > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: b7LabelAlpha, pointerEvents: "none" }}>
            <MinimalLabel x={960} y={74} text="COMMERCIAL FUSION: YOUR PREDICTION" color={C.gold} size={35} />
          </div>
        )}
      </StageBeat>
    </AbsoluteFill>
  );
};
