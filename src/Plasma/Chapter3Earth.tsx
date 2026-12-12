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

const cue = makePlasmaCue("ch3");

// 20 particles for Beat 1B (< 1 in 10,000,000 ratio illustration)
const RATIO_DOTS = Array.from({ length: 20 }, (_, i) => ({
  x: -330 + (i % 10) * 73,
  y: -15 + Math.floor(i / 10) * 62,
  ionized: i === 14,
}));

// Deterministic glowing carbon soot specks rising inside Beat 1B soot card
const SOOT_SPECKS = Array.from({ length: 14 }, (_, i) => ({
  bx: -155 + ((i * 59) % 310),
  by: 35 - ((i * 23) % 90),
  spd: 0.45 + (i % 4) * 0.18,
  r: 4 + (i % 3) * 1.8,
  ph: i * 1.1,
}));

// 9 neon atoms evenly arranged inside Beat 3B-2 discharge tube
const NEON_ATOMS = Array.from({ length: 9 }, (_, i) => ({
  x: 495 + (i % 5) * 230 + (i >= 5 ? 115 : 0),
  y: i < 5 ? 455 : 550,
  hitAt: (i % 5) * 0.18,
}));

export const Chapter3Earth: React.FC = () => {
  const frame = useCurrentFrame();

  // Strictly monotonic ch3 cues verified against public/plasma/words.json
  const fCandleTest = Math.max(8, cue("test a birthday candle first", -0.15));
  const fMythPlasma = Math.max(fCandleTest + 60, cue("heard that fire is plasma", -0.15));
  const fVerdict = Math.max(fMythPlasma + 140, cue("confirmed verdict", -0.18));
  const fNotPlasma = Math.max(fVerdict + 60, cue("mostly hot neutral gas, not true plasma", -0.15));
  const fTemp1000 = Math.max(fNotPlasma + 120, cue("one thousand to fourteen hundred degrees Celsius", -0.18));
  const fCarbonSoot = Math.max(fTemp1000 + 120, cue("specks of hot carbon soot", -0.18));
  const fOneIn10M = Math.max(fCarbonSoot + 180, cue("Fewer than one molecule in ten million", -0.18));

  const fCrowdTest = Math.max(fOneIn10M + 110, cue("Apply our crowded-room test", -0.18));
  const fNoHuddle = Math.max(fCrowdTest + 100, cue("electrons cannot form a shielding huddle", -0.18));
  const fDebyeWider = Math.max(fNoHuddle + 100, cue("Debye distance grows wider than the flame", -0.18));
  const fHotGasBeh = Math.max(fDebyeWider + 140, cue("behaves like hot gas", -0.15));
  const fTorches = Math.max(fHotGasBeh + 50, cue("Industrial torches seeded with metals", -0.18));
  const fCandleFails = Math.max(fTorches + 100, cue("dinner candle fails the test", -0.15));

  const fSecondTwist = Math.max(fCandleFails + 70, cue("second twist, which feels backwards", -0.18));
  const fNeonSign = Math.max(fSecondTwist + 80, cue("glowing neon sign in a shop window", -0.18));
  const fTouchWarm = Math.max(fNeonSign + 60, cue("Touch the glass, and it feels barely warm", -0.15));
  const fGenuinePlasma = Math.max(fTouchWarm + 70, cue("what glows inside is genuine plasma", -0.15));
  const fTenKConflict = Math.max(fGenuinePlasma + 120, cue("tearing electrons off by heat takes over ten thousand degrees", -0.18));
  const fCoolGlassQ = Math.max(fTenKConflict + 120, cue("live inside a cool glass tube", -0.15));

  const fNotOnlyHeat = Math.max(fCoolGlassQ + 70, cue("heat is not the only way", -0.18));
  const fPullElec = Math.max(fNotOnlyHeat + 80, cue("pull it loose with electricity", -0.15));
  const fHighVolt = Math.max(fPullElec + 45, cue("High voltage pulls straight down the tube", -0.18));
  const fSlamNeon = Math.max(fHighVolt + 120, cue("slam into neon atoms", -0.15));
  const fCrimsonGlow = Math.max(fSlamNeon + 110, cue("glow bright crimson-orange", -0.15));
  const fTenToTwentyK = Math.max(fCrimsonGlow + 140, cue("ten thousand to twenty thousand degrees", -0.18));
  const fWhyNoMelt = Math.max(fTenToTwentyK + 65, cue("Why don't they melt the glass", -0.15));

  const fPingPong = Math.max(fWhyNoMelt + 55, cue("ping-pong ball and a bowling ball", -0.18));
  const fMass36k = Math.max(fPingPong + 85, cue("thirty-six thousand times more than an electron", -0.15));
  const fBounceBack = Math.max(fMass36k + 140, cue("ping-pong ball bounces straight back", -0.15));
  const fBarelyBudges = Math.max(fBounceBack + 60, cue("bowling ball barely budges", -0.15));

  const fLightHot = Math.max(fBarelyBudges + 85, cue("light electrons stay blazing hot", -0.18));
  const fHeavyRoom = Math.max(fLightHot + 70, cue("heavy neon atoms stay near room temperature", -0.15));
  const fColdPlasma = Math.max(fHeavyRoom + 100, cue("cold, non-equilibrium plasma", -0.18));
  const fMicrochips = Math.max(fColdPlasma + 110, cue("etch billion-transistor microchips", -0.18));
  const fNoMeltSi = Math.max(fMicrochips + 70, cue("without melting the silicon", -0.15));

  const fHeatBoth = Math.max(fNoMeltSi + 55, cue("Heat electrons and heavy ions together", -0.18));
  const fLightning = Math.max(fHeatBoth + 95, cue("thermal plasma: lightning", -0.18));
  const f30kDeg = Math.max(fLightning + 150, cue("thirty thousand degrees Celsius", -0.15));
  const f5xSun = Math.max(f30kDeg + 55, cue("five times hotter than the Sun's surface", -0.15));
  const fThunder = Math.max(f5xSun + 110, cue("blasting outward as thunder", -0.15));

  const fSixtyKm = Math.max(fThunder + 65, cue("Sixty kilometers up", -0.18));
  const fSolarUV = Math.max(fSixtyKm + 35, cue("solar ultraviolet light ionizes thin air", -0.15));
  const fIonosphere = Math.max(fSolarUV + 70, cue("into the ionosphere", -0.15));
  const fRadioMirror = Math.max(fIonosphere + 45, cue("plasma mirror bouncing radio waves", -0.15));
  const fDoorway = Math.max(fRadioMirror + 95, cue("shell is only the doorway", -0.15));

  // ---------------- BEAT 1 ANIMATION PROGRESS ----------------
  const candleBgAlpha = ramp(frame, 4, 30, 0, 0.44);
  const b1AOut = ramp(frame, fTemp1000 - 12, fTemp1000, 1, 0);
  const candleEnter = easeOutCubic(ramp(frame, 4, fCandleTest + 22, 0, 1));
  const mythPillAlpha = ramp(frame, fMythPlasma, fMythPlasma + 18, 0, 1) * ramp(frame, fVerdict - 8, fVerdict + 4, 1, 0);
  const candleShiftLeft = easeOutCubic(ramp(frame, fVerdict, fVerdict + 24, 0, 1));
  const factPill1Alpha = ramp(frame, fVerdict, fVerdict + 18, 0, 1) * b1AOut;
  const verdictCardIn = easeOutCubic(ramp(frame, fNotPlasma, fNotPlasma + 22, 0, 1));
  const b1ALabelAlpha = ramp(frame, fCandleTest, fCandleTest + 18, 0, 1) * b1AOut;

  const b1BTempIn = easeOutCubic(ramp(frame, fTemp1000, fTemp1000 + 22, 0, 1));
  const b1BTempLeft = easeOutCubic(ramp(frame, fCarbonSoot, fCarbonSoot + 24, 0, 1));
  const b1BSootIn = easeOutCubic(ramp(frame, fCarbonSoot + 4, fCarbonSoot + 22, 0, 1));
  const b1BTopOut = ramp(frame, fOneIn10M - 12, fOneIn10M, 1, 0);
  const ratioCardIn = easeOutCubic(ramp(frame, fOneIn10M, fOneIn10M + 24, 0, 1));
  const b1BLabelAlpha = ramp(frame, fTemp1000 + 4, fTemp1000 + 20, 0, 1) * ramp(frame, fCrowdTest - 12, fCrowdTest, 1, 0);

  // ---------------- BEAT 2 ANIMATION PROGRESS ----------------
  const s2AOut = ramp(frame, fTorches - 12, fTorches, 1, 0);
  const crowdFlameIn = easeOutCubic(ramp(frame, fCrowdTest, fCrowdTest + 22, 0, 1));
  const noHuddleIn = easeOutCubic(ramp(frame, fNoHuddle, fNoHuddle + 20, 0, 1));
  const debyeExpand = easeOutCubic(ramp(frame, fDebyeWider, fDebyeWider + 26, 0, 1));
  const hotGasBehIn = easeOutCubic(ramp(frame, fHotGasBeh, fHotGasBeh + 20, 0, 1));

  const torchIn = easeOutCubic(ramp(frame, fTorches, fTorches + 22, 0, 1));
  const torchSlideLeft = easeOutCubic(ramp(frame, fCandleFails, fCandleFails + 24, 0, 1));
  const candleFailIn = easeOutCubic(ramp(frame, fCandleFails + 4, fCandleFails + 22, 0, 1));
  const b2LabelAlpha = ramp(frame, fCrowdTest + 4, fCrowdTest + 20, 0, 1) * ramp(frame, fSecondTwist - 12, fSecondTwist, 1, 0);

  // ---------------- BEAT 3 ANIMATION PROGRESS ----------------
  const neonBgAlpha = ramp(frame, fNeonSign, fNeonSign + 28, 0, 0.42);
  const s3AOut = ramp(frame, fNotOnlyHeat - 12, fNotOnlyHeat, 1, 0);
  const neonHeroIn = easeOutCubic(ramp(frame, fSecondTwist, fSecondTwist + 24, 0, 1));
  const neonSignLit = easeOutCubic(ramp(frame, fNeonSign, fNeonSign + 24, 0, 1));
  const touchWarmIn = easeOutCubic(ramp(frame, fTouchWarm, fTouchWarm + 18, 0, 1));
  const genuineIn = easeOutCubic(ramp(frame, fGenuinePlasma, fGenuinePlasma + 18, 0, 1));
  const tenKBoxIn = easeOutCubic(ramp(frame, fTenKConflict, fCoolGlassQ + 18, 0, 1));
  const b3ALabelAlpha = ramp(frame, fSecondTwist + 4, fSecondTwist + 20, 0, 1) * s3AOut;

  const s3B1Out = ramp(frame, fHighVolt - 12, fHighVolt, 1, 0);
  const notHeatIn = easeOutCubic(ramp(frame, fNotOnlyHeat, fNotOnlyHeat + 20, 0, 1));
  const heatSlideLeft = easeOutCubic(ramp(frame, fPullElec, fPullElec + 24, 0, 1));
  const elecPullIn = easeOutCubic(ramp(frame, fPullElec + 4, fPullElec + 20, 0, 1));

  const s3B2Out = ramp(frame, fTenToTwentyK - 12, fTenToTwentyK, 1, 0);
  const tubeAvIn = easeOutCubic(ramp(frame, fHighVolt, fHighVolt + 22, 0, 1));
  const avalancheLit = easeOutCubic(ramp(frame, fSlamNeon, fCrimsonGlow + 24, 0, 1));
  const crimsonBadgeIn = easeOutCubic(ramp(frame, fCrimsonGlow, fCrimsonGlow + 18, 0, 1));

  const s3B3In = easeOutCubic(ramp(frame, fTenToTwentyK, fTenToTwentyK + 20, 0, 1));
  const s3B3Lift = easeOutCubic(ramp(frame, fWhyNoMelt, fWhyNoMelt + 22, 0, 1));
  const whyNoMeltIn = easeOutCubic(ramp(frame, fWhyNoMelt + 4, fWhyNoMelt + 20, 0, 1));
  const b3BLabelAlpha = ramp(frame, fNotOnlyHeat + 4, fNotOnlyHeat + 20, 0, 1) * ramp(frame, fPingPong - 12, fPingPong, 1, 0);

  // ---------------- BEAT 4 ANIMATION PROGRESS ----------------
  const s4AOut = ramp(frame, fLightHot - 12, fLightHot, 1, 0);
  const arena4AIn = easeOutCubic(ramp(frame, fPingPong, fPingPong + 22, 0, 1));
  const mass36kIn = easeOutCubic(ramp(frame, fMass36k, fMass36k + 20, 0, 1));
  const ballChargeP = easeOutCubic(ramp(frame, fMass36k + 30, fBounceBack, 0, 1));
  const ballReboundP = easeOutCubic(ramp(frame, fBounceBack, fBarelyBudges + 24, 0, 1));
  const bowlingJar = Math.sin(ramp(frame, fBounceBack, fBounceBack + 14, 0, Math.PI)) * 6;
  const bounceBadgeIn = easeOutCubic(ramp(frame, fBarelyBudges, fBarelyBudges + 18, 0, 1));
  const b4ALabelAlpha = ramp(frame, fPingPong + 4, fPingPong + 20, 0, 1) * s4AOut;

  const s4BOut = ramp(frame, fMicrochips - 12, fMicrochips, 1, 0);
  const hotElecCardIn = easeOutCubic(ramp(frame, fLightHot, fLightHot + 22, 0, 1));
  const cards4BSplit = easeOutCubic(ramp(frame, fHeavyRoom, fHeavyRoom + 24, 0, 1));
  const heavyAtomCardIn = easeOutCubic(ramp(frame, fHeavyRoom + 4, fHeavyRoom + 22, 0, 1));
  const coldBadgeIn = easeOutCubic(ramp(frame, fColdPlasma, fColdPlasma + 20, 0, 1));
  const factPill4Alpha = ramp(frame, fColdPlasma, fColdPlasma + 18, 0, 1) * s4BOut;
  const b4BLabelAlpha = ramp(frame, fLightHot + 4, fLightHot + 20, 0, 1) * s4BOut;

  const etchStageIn = easeOutCubic(ramp(frame, fMicrochips, fMicrochips + 22, 0, 1));
  const etchBeamOn = easeOutCubic(ramp(frame, fMicrochips + 16, fNoMeltSi, 0, 1));
  const noMeltSiIn = easeOutCubic(ramp(frame, fNoMeltSi, fNoMeltSi + 20, 0, 1));
  const b4CLabelAlpha = ramp(frame, fMicrochips + 4, fMicrochips + 20, 0, 1) * ramp(frame, fHeatBoth - 12, fHeatBoth, 1, 0);

  // ---------------- BEAT 5 ANIMATION PROGRESS ----------------
  const stormBgAlpha = ramp(frame, fLightning, fLightning + 28, 0, 0.48);
  const heatBothIn = easeOutCubic(ramp(frame, fHeatBoth, fHeatBoth + 22, 0, 1));
  const boltIn = easeOutCubic(ramp(frame, fLightning, fLightning + 18, 0, 1));
  const deg30kIn = easeOutCubic(ramp(frame, f30kDeg, f30kDeg + 20, 0, 1));
  const sun5xIn = easeOutCubic(ramp(frame, f5xSun, f5xSun + 24, 0, 1));
  const thunderIn = easeOutCubic(ramp(frame, fThunder, fThunder + 22, 0, 1));
  const b5LabelAlpha = ramp(frame, fHeatBoth + 4, fHeatBoth + 20, 0, 1) * ramp(frame, fSixtyKm - 12, fSixtyKm, 1, 0);

  // ---------------- BEAT 6 ANIMATION PROGRESS ----------------
  const earthLimbIn = easeOutCubic(ramp(frame, fSixtyKm, fSixtyKm + 24, 0, 1));
  const uvRaysIn = easeOutCubic(ramp(frame, fSolarUV, fSolarUV + 24, 0, 1));
  const ionoShellIn = easeOutCubic(ramp(frame, fIonosphere, fIonosphere + 24, 0, 1));
  const radioBounceIn = easeOutCubic(ramp(frame, fRadioMirror, fRadioMirror + 26, 0, 1));
  const doorwayIn = easeOutCubic(ramp(frame, fDoorway, fDoorway + 24, 0, 1));
  const b6LabelAlpha = ramp(frame, fSixtyKm + 4, fSixtyKm + 20, 0, 1);

  return (
    <AbsoluteFill>
      {/* ===================== BEAT 1: Birthday Candle Myth-Busting ===================== */}
      <StageBeat frame={frame} from={0} to={fCrowdTest - 6} fade={10}>
        <KineticIllustration
          src="plasma/media/ch3-candle-dark.jpg"
          alpha={candleBgAlpha}
          zoomFrom={1.0}
          zoomTo={1.09}
          progress={clamp01(frame / Math.max(1, fCrowdTest))}
          tintOpacity={0.34}
        />

        <svg
          width={1920}
          height={1080}
          viewBox="0 0 1920 1080"
          style={{ position: "absolute", inset: 0 }}
        >
          <defs>
            <linearGradient id="ch3_b1_flame" gradientUnits="userSpaceOnUse" x1={0} y1={-155} x2={0} y2={35}>
              <stop offset="0%" stopColor="#fff7b8" />
              <stop offset="50%" stopColor="#ff9a2e" />
              <stop offset="100%" stopColor="#e83d14" />
            </linearGradient>
            <linearGradient id="ch3_b1_wax" gradientUnits="userSpaceOnUse" x1={0} y1={35} x2={0} y2={175}>
              <stop offset="0%" stopColor="#f2e6cf" />
              <stop offset="100%" stopColor="#a69578" />
            </linearGradient>
          </defs>

          <FactModelPill kind="fact" x={960} y={142} alpha={factPill1Alpha} />

          {/* 1A: Birthday Candle -> Confirmed Verdict: Not True Plasma */}
          {candleEnter > 0.01 && b1AOut > 0.01 && (
            <g opacity={candleEnter * b1AOut}>
              {/* Candle Vector (starts centered 960, glides left to 570 on Verdict) */}
              <g transform={`translate(${interpolate(candleShiftLeft, [0, 1], [960, 570]).toFixed(1)}, 475)`}>
                <g transform={`scale(${(1 + Math.sin(frame * 0.16) * 0.04).toFixed(3)}, ${(1 + Math.cos(frame * 0.13) * 0.045).toFixed(3)})`}>
                  <path
                    d="M 0,-165 C 50,-95 68,-22 40,26 C 18,52 -18,52 -40,26 C -68,-22 -50,-95 0,-165 Z"
                    fill="url(#ch3_b1_flame)"
                    style={{ filter: svgGlow("#ff9d2e", 16) }}
                  />
                  <path
                    d="M 0,-92 C 22,-48 28,-8 12,16 C 4,28 -4,28 -12,16 C -28,-8 -22,-48 0,-92 Z"
                    fill="#fffbe0"
                  />
                </g>
                <line x1={0} y1={26} x2={0} y2={42} stroke="#2a1c10" strokeWidth={4} />
                <rect x={-36} y={42} width={72} height={130} rx={10} fill="url(#ch3_b1_wax)" stroke="#c8b99e" strokeWidth={2.5} />
              </g>

              <BadgeBox
                x={960}
                y={745}
                text="COMMON MYTH: FIRE IS PLASMA?"
                color={C.gold}
                fontSize={24}
                alpha={mythPillAlpha}
              />

              {/* Right Verdict Card */}
              {verdictCardIn > 0.01 && (
                <g opacity={verdictCardIn} transform="translate(1260, 495)">
                  <rect x={-390} y={-170} width={780} height={340} rx={28} fill="#18091a" stroke="#ff5c77" strokeWidth={3.2} style={{ filter: svgGlow("#ff5c77", 12) }} />
                  <text x={0} y={-90} textAnchor="middle" fontFamily={MONO} fontSize={23} fontWeight={800} letterSpacing={2.2} fill="#ff8ea0">
                    CONFIRMED VERDICT
                  </text>
                  <text x={0} y={-15} textAnchor="middle" fontFamily={INTER} fontSize={40} fontWeight={800} fill="#ffffff">
                    Mostly Hot Neutral Gas
                  </text>
                  <BadgeBox x={0} y={84} text="NOT TRUE PLASMA" color={C.red} fontSize={24} icon="cross" />
                </g>
              )}
            </g>
          )}

          {/* 1B: Temperature + Soot -> Fewer than 1 in 10,000,000 Ionized */}
          {b1BTempIn > 0.01 && b1BTopOut > 0.01 && (
            <g opacity={b1BTempIn * b1BTopOut}>
              {/* Left Card: Flame Temperature vs Ionization Threshold */}
              <g transform={`translate(${interpolate(b1BTempLeft, [0, 1], [960, 560]).toFixed(1)}, 515)`}>
                <rect x={-340} y={-215} width={680} height={430} rx={26} fill="#081228" stroke="#ff9d47" strokeWidth={2.8} />
                <text x={0} y={-148} textAnchor="middle" fontFamily={MONO} fontSize={23} fontWeight={800} letterSpacing={1.8} fill="#ffb36b">
                  CANDLE TEMPERATURE
                </text>
                <text x={0} y={-68} textAnchor="middle" fontFamily={MONO} fontSize={46} fontWeight={900} fill="#ffffff">
                  1,000 - 1,400 C
                </text>

                {/* Horizontal Scale Bar against 10,000 C Thermal Ionization */}
                <g transform="translate(-260, 42)">
                  <rect x={0} y={-16} width={520} height={32} rx={16} fill="#0e1e3f" stroke="#2c4b86" strokeWidth={2} />
                  <rect x={0} y={-16} width={74} height={32} rx={16} fill="#ff8f36" style={{ filter: svgGlow("#ff8f36", 8) }} />
                  <line x1={460} y1={-32} x2={460} y2={32} stroke={C.cyan} strokeWidth={3} strokeDasharray="6 4" />
                  <text x={460} y={-44} textAnchor="middle" fontFamily={MONO} fontSize={17} fontWeight={800} fill={C.cyan}>
                    10,000 C IONIZATION
                  </text>
                </g>
                <text x={0} y={138} textAnchor="middle" fontFamily={INTER} fontSize={23} fontWeight={600} fill="#ffd5ad">
                  Far too cool to tear many atoms apart
                </text>
              </g>

              {/* Right Card: Glowing Carbon Soot */}
              {b1BSootIn > 0.01 && (
                <g opacity={b1BSootIn} transform="translate(1360, 515)">
                  <rect x={-340} y={-215} width={680} height={430} rx={26} fill="#140d1c" stroke={C.gold} strokeWidth={2.8} />
                  <text x={0} y={-148} textAnchor="middle" fontFamily={MONO} fontSize={23} fontWeight={800} letterSpacing={1.8} fill={C.gold}>
                    WHERE YELLOW GLOW COMES FROM
                  </text>
                  {SOOT_SPECKS.map((sp, idx) => {
                    const dy = ((frame * sp.spd + idx * 17) % 130);
                    const py = 55 - dy;
                    const px = sp.bx + Math.sin(frame * 0.06 + sp.ph) * 14;
                    return (
                      <circle
                        key={idx}
                        cx={px.toFixed(1)}
                        cy={py.toFixed(1)}
                        r={sp.r}
                        fill="#ffb84d"
                        opacity={Math.max(0.25, 1 - dy / 145)}
                        style={{ filter: svgGlow("#ff9d2e", 8) }}
                      />
                    );
                  })}
                  <text x={0} y={118} textAnchor="middle" fontFamily={INTER} fontSize={28} fontWeight={800} fill="#ffffff">
                    Hot Carbon Soot Specks
                  </text>
                  <text x={0} y={156} textAnchor="middle" fontFamily={INTER} fontSize={21} fontWeight={500} fill="#c4d6f5">
                    Incandescent solid ash, not free electrons
                  </text>
                </g>
              )}
            </g>
          )}

          {/* 1B-2: Focused Ratio Card (< 1 in 10,000,000) */}
          {ratioCardIn > 0.01 && (
            <g opacity={ratioCardIn} transform="translate(960, 515)">
              <rect x={-520} y={-215} width={1040} height={430} rx={30} fill="#061026" stroke={C.red} strokeWidth={3} style={{ filter: svgGlow(C.red, 10) }} />
              <text x={0} y={-130} textAnchor="middle" fontFamily={MONO} fontSize={24} fontWeight={800} letterSpacing={2.2} fill={C.gold}>
                IONIZATION FRACTION INSIDE A CANDLE
              </text>
              <text x={0} y={-44} textAnchor="middle" fontFamily={MONO} fontSize={54} fontWeight={900} fill="#ffffff">
                {"< 1 IN 10,000,000"}
              </text>
              <g transform="translate(0, 70)">
                {RATIO_DOTS.map((d, idx) => (
                  <g key={idx} transform={`translate(${d.x}, ${d.y})`}>
                    <circle
                      r={d.ionized ? 14 : 11}
                      fill={d.ionized ? C.cyan : "#334c7a"}
                      style={d.ionized ? { filter: svgGlow(C.cyan, 12) } : undefined}
                    />
                    {d.ionized && <path d="M -5,0 L 5,0" stroke="#041226" strokeWidth={2.5} strokeLinecap="round" />}
                  </g>
                ))}
              </g>
              <text x={0} y={175} textAnchor="middle" fontFamily={INTER} fontSize={22} fontWeight={600} fill="#ffb8c0">
                Almost every molecule stays intact and neutral
              </text>
            </g>
          )}
        </svg>

        {b1ALabelAlpha > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: b1ALabelAlpha, pointerEvents: "none" }}>
            <MinimalLabel x={960} y={74} text="TWIST 01 // THE BIRTHDAY CANDLE TEST" color={C.gold} size={36} />
          </div>
        )}
        {b1BLabelAlpha > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: b1BLabelAlpha, pointerEvents: "none" }}>
            <MinimalLabel x={960} y={74} text="WHY A CANDLE FLAME FAILS THE TEST" color="#ff8e52" size={36} />
          </div>
        )}
      </StageBeat>

      {/* ===================== BEAT 2: Crowded-Room Test Fails & Torch Contrast ===================== */}
      <StageBeat frame={frame} from={fCrowdTest - 6} to={fSecondTwist - 6} fade={10}>
        <svg
          width={1920}
          height={1080}
          viewBox="0 0 1920 1080"
          style={{ position: "absolute", inset: 0 }}
        >
          <defs>
            <linearGradient id="ch3_b2_flame" gradientUnits="userSpaceOnUse" x1={0} y1={-215} x2={0} y2={115}>
              <stop offset="0%" stopColor="#ffae42" stopOpacity={0.35} />
              <stop offset="100%" stopColor="#ff5020" stopOpacity={0.18} />
            </linearGradient>
            <linearGradient id="ch3_b2_torch" gradientUnits="userSpaceOnUse" x1={0} y1={-120} x2={0} y2={40}>
              <stop offset="0%" stopColor="#e8fdff" />
              <stop offset="45%" stopColor={C.cyan} />
              <stop offset="100%" stopColor="#4f6eff" />
            </linearGradient>
          </defs>

          {/* 2A: Sparse Charges + Debye Sphere Wider Than Flame */}
          {crowdFlameIn > 0.01 && s2AOut > 0.01 && (
            <g opacity={crowdFlameIn * s2AOut}>
              {/* Giant Candle Silhouette */}
              <g transform="translate(960, 505)">
                <path
                  d="M 0,-215 C 92,-115 118,-10 72,72 C 34,118 -34,118 -72,72 C -118,-10 -92,-115 0,-215 Z"
                  fill="url(#ch3_b2_flame)"
                  stroke="#ff9d47"
                  strokeWidth={3}
                />
                <rect x={-42} y={108} width={84} height={70} rx={10} fill="#2c241b" stroke="#75634b" strokeWidth={2} />

                {/* Many neutral circles, only 3 scattered cyan free charges */}
                {[
                  [-46, -24], [38, -58], [0, 32], [-56, 38], [52, 24], [-18, -108], [26, -12], [12, 72],
                ].map(([nx, ny], idx) => (
                  <circle key={idx} cx={nx} cy={ny} r={10} fill="#3d4d6e" opacity={0.7} />
                ))}

                {[
                  [-34, -68], [46, 2], [-22, 54],
                ].map(([ex, ey], idx) => (
                  <g key={idx} transform={`translate(${ex}, ${ey})`}>
                    <circle r={11} fill={C.cyan} style={{ filter: svgGlow(C.cyan, 8) }} />
                    <path d="M -4.5,0 L 4.5,0" stroke="#041226" strokeWidth={2.5} strokeLinecap="round" />
                  </g>
                ))}

                {/* Huge Debye radius expanding well outside flame width */}
                {debyeExpand > 0.01 && (
                  <g opacity={debyeExpand}>
                    <circle
                      cx={0}
                      cy={-20}
                      r={(75 + 200 * debyeExpand).toFixed(1)}
                      fill="none"
                      stroke={C.gold}
                      strokeWidth={3.5}
                      strokeDasharray="14 10"
                      style={{ filter: svgGlow(C.gold, 10) }}
                    />
                    <SvgArrow x1={0} y1={-20} x2={275 * debyeExpand} y2={-20} color={C.gold} width={3} head={10} />
                    {/* Clean side callout outside Debye boundary */}
                    <line x1={275 * debyeExpand} y1={-20} x2={345} y2={-95} stroke={C.gold} strokeWidth={2.4} />
                    <rect x={345} y={-140} width={360} height={92} rx={16} fill="#061026" stroke={C.gold} strokeWidth={2.4} />
                    <text x={525} y={-102} textAnchor="middle" fontFamily={MONO} fontSize={20} fontWeight={800} fill={C.gold}>
                      DEBYE DISTANCE
                    </text>
                    <text x={525} y={-70} textAnchor="middle" fontFamily={INTER} fontSize={19} fontWeight={600} fill="#ffffff">
                      Wider than the entire flame
                    </text>
                  </g>
                )}
              </g>

              {noHuddleIn > 0.01 && hotGasBehIn <= 0.1 && (
                <BadgeBox
                  x={960}
                  y={875}
                  text="TOO SPARSE FOR A SHIELDING HUDDLE"
                  color={C.gold}
                  fontSize={24}
                  alpha={noHuddleIn * (1 - hotGasBehIn)}
                />
              )}

              <BadgeBox
                x={960}
                y={875}
                text="NO SHIELDING OR WAVES: BEHAVES LIKE HOT GAS"
                color={C.red}
                fontSize={23}
                icon="cross"
                alpha={hotGasBehIn}
              />
            </g>
          )}

          {/* 2B: Industrial Metal-Seeded Torch vs Dinner Candle */}
          {torchIn > 0.01 && (
            <g opacity={torchIn}>
              {/* Card 1: Industrial Plasma Torch */}
              <g transform={`translate(${interpolate(torchSlideLeft, [0, 1], [960, 560]).toFixed(1)}, 530)`}>
                <rect x={-340} y={-230} width={680} height={460} rx={28} fill="#07152e" stroke={C.cyan} strokeWidth={3} style={{ filter: svgGlow(C.cyan, 10) }} />
                {/* Plasma Torch Nozzle + Intense Blue-White Jet */}
                <g transform="translate(0, -15)">
                  <path d="M -26,-135 L 26,-135 L 18,-75 L -18,-75 Z" fill="#4f638a" stroke="#9ec0ff" strokeWidth={2} />
                  <path
                    d="M 0,48 C 36,-4 38,-48 14,-75 L -14,-75 C -38,-48 -36,-4 0,48 Z"
                    fill="url(#ch3_b2_torch)"
                    style={{ filter: svgGlow(C.cyan, 14) }}
                  />
                </g>
                <text x={0} y={88} textAnchor="middle" fontFamily={MONO} fontSize={22} fontWeight={800} fill={C.cyan}>
                  METAL-SEEDED TORCH
                </text>
                <BadgeBox x={0} y={156} text="WEAK PLASMA POSSIBLE" color={C.green} fontSize={20} icon="check" />
              </g>

              {/* Card 2: Dinner Candle */}
              {candleFailIn > 0.01 && (
                <g opacity={candleFailIn} transform="translate(1360, 530)">
                  <rect x={-340} y={-230} width={680} height={460} rx={28} fill="#180a18" stroke="#ff5c77" strokeWidth={3} />
                  <g transform="translate(0, -15)">
                    <path d="M 0,-120 C 32,-70 42,-20 22,12 C 8,30 -8,30 -22,12 C -42,-20 -32,-70 0,-120 Z" fill="#ff9d42" />
                    <rect x={-24} y={20} width={48} height={68} rx={6} fill="#dfd2b8" />
                  </g>
                  <text x={0} y={108} textAnchor="middle" fontFamily={MONO} fontSize={22} fontWeight={800} fill="#ffb8c0">
                    DINNER CANDLE
                  </text>
                  <BadgeBox x={0} y={168} text="FAILS THE PLASMA TEST" color={C.red} fontSize={20} icon="cross" />
                </g>
              )}
            </g>
          )}
        </svg>

        {b2LabelAlpha > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: b2LabelAlpha, pointerEvents: "none" }}>
            <MinimalLabel x={960} y={74} text="APPLY THE CROWDED-ROOM TEST" color={C.gold} size={36} />
          </div>
        )}
      </StageBeat>

      {/* ===================== BEAT 3: Cool Neon Sign & High-Voltage Avalanche ===================== */}
      <StageBeat frame={frame} from={fSecondTwist - 6} to={fPingPong - 6} fade={10}>
        <KineticIllustration
          src="plasma/media/ch3-neon-microchip.jpg"
          alpha={neonBgAlpha}
          zoomFrom={1.0}
          zoomTo={1.08}
          progress={clamp01((frame - fNeonSign) / Math.max(1, fPingPong - fNeonSign))}
          tintOpacity={0.34}
        />

        <svg
          width={1920}
          height={1080}
          viewBox="0 0 1920 1080"
          style={{ position: "absolute", inset: 0 }}
        >
          <defs>
            <linearGradient id="ch3_b3_neonglow" gradientUnits="userSpaceOnUse" x1={520} y1={420} x2={1400} y2={420}>
              <stop offset="0%" stopColor="#ff3b5c" />
              <stop offset="50%" stopColor="#ff6e3b" />
              <stop offset="100%" stopColor="#ff3b5c" />
            </linearGradient>
          </defs>

          {/* 3A: Shop-Window Neon Tube Paradox */}
          {neonHeroIn > 0.01 && s3AOut > 0.01 && (
            <g opacity={neonHeroIn * s3AOut}>
              {/* Vector Neon Tube Sign */}
              <g transform="translate(960, 405)">
                <rect
                  x={-420}
                  y={-120}
                  width={840}
                  height={240}
                  rx={120}
                  fill="#12081e"
                  stroke={neonSignLit > 0.2 ? "url(#ch3_b3_neonglow)" : "#3a4566"}
                  strokeWidth={16}
                  style={neonSignLit > 0.2 ? { filter: svgGlow("#ff482e", 18 * neonSignLit) } : undefined}
                />
                <rect
                  x={-392}
                  y={-92}
                  width={784}
                  height={184}
                  rx={92}
                  fill="none"
                  stroke="#ffd6ce"
                  strokeWidth={3.5}
                  opacity={neonSignLit * 0.9}
                />
                <rect x={-444} y={-28} width={38} height={56} rx={8} fill="#2c3e66" stroke={C.cyan} strokeWidth={2.5} />
                <rect x={406} y={-28} width={38} height={56} rx={8} fill="#2c3e66" stroke={C.cyan} strokeWidth={2.5} />
              </g>

              <BadgeBox x={640} y={625} text="GLASS SHELL: BARELY WARM" color={C.cyan} fontSize={21} alpha={touchWarmIn} />
              <BadgeBox x={1280} y={625} text="INSIDE: GENUINE PLASMA" color={C.green} fontSize={21} icon="check" alpha={genuineIn} />

              {tenKBoxIn > 0.01 && (
                <g opacity={tenKBoxIn} transform="translate(960, 805)">
                  <rect x={-530} y={-78} width={1060} height={156} rx={24} fill="#061026" fillOpacity={0.94} stroke={C.gold} strokeWidth={2.8} />
                  <text x={0} y={-16} textAnchor="middle" fontFamily={MONO} fontSize={22} fontWeight={800} fill={C.gold}>
                    HEAT ALONE NEEDS OVER 10,000 C
                  </text>
                  <text x={0} y={34} textAnchor="middle" fontFamily={INTER} fontSize={32} fontWeight={800} fill="#ffffff">
                    How can plasma live inside a cool glass tube?
                  </text>
                </g>
              )}
            </g>
          )}

          {/* 3B-1: Heat vs Electricity Option */}
          {notHeatIn > 0.01 && s3B1Out > 0.01 && (
            <g opacity={notHeatIn * s3B1Out}>
              <g transform={`translate(${interpolate(heatSlideLeft, [0, 1], [960, 560]).toFixed(1)}, 515)`}>
                <rect x={-320} y={-180} width={640} height={360} rx={26} fill="#180b1c" stroke="#ff6b81" strokeWidth={2.8} />
                <SvgCross x={0} y={-68} size={38} color={C.red} />
                <text x={0} y={14} textAnchor="middle" fontFamily={MONO} fontSize={26} fontWeight={800} fill="#ffb8c0">
                  HEAT ALONE
                </text>
                <text x={0} y={68} textAnchor="middle" fontFamily={INTER} fontSize={28} fontWeight={700} fill="#ffffff">
                  Not the only way
                </text>
              </g>

              {elecPullIn > 0.01 && (
                <g opacity={elecPullIn} transform="translate(1360, 515)">
                  <rect x={-320} y={-180} width={640} height={360} rx={26} fill="#071632" stroke={C.cyan} strokeWidth={3} style={{ filter: svgGlow(C.cyan, 12) }} />
                  <SvgCheck x={0} y={-68} size={38} color={C.green} />
                  <text x={0} y={14} textAnchor="middle" fontFamily={MONO} fontSize={26} fontWeight={800} fill={C.cyan}>
                    ELECTRICITY
                  </text>
                  <text x={0} y={68} textAnchor="middle" fontFamily={INTER} fontSize={28} fontWeight={700} fill="#ffffff">
                    Pulls electrons loose directly
                  </text>
                </g>
              )}
            </g>
          )}

          {/* 3B-2: High-Voltage Neon Discharge Tube Avalanche */}
          {tubeAvIn > 0.01 && s3B2Out > 0.01 && (
            <g opacity={tubeAvIn * s3B2Out}>
              {/* Outer glass cylinder */}
              <rect
                x={300}
                y={375}
                width={1320}
                height={270}
                rx={135}
                fill={avalancheLit > 0.35 ? "#2e0c18" : "#071226"}
                stroke={avalancheLit > 0.35 ? "#ff5238" : C.cyan}
                strokeWidth={5}
                style={avalancheLit > 0.35 ? { filter: svgGlow("#ff482e", 16 * avalancheLit) } : undefined}
              />

              {/* Electrodes */}
              <g transform="translate(275, 510)">
                <rect x={-26} y={-68} width={52} height={136} rx={12} fill="#14325c" stroke={C.cyan} strokeWidth={3} />
                <text y={10} textAnchor="middle" fontFamily={MONO} fontSize={36} fontWeight={900} fill={C.cyan}>-</text>
              </g>
              <g transform="translate(1645, 510)">
                <rect x={-26} y={-68} width={52} height={136} rx={12} fill="#3d1438" stroke="#ff68e8" strokeWidth={3} />
                <text y={10} textAnchor="middle" fontFamily={MONO} fontSize={36} fontWeight={900} fill="#ff68e8">+</text>
              </g>

              {/* High Voltage Pull Arrows along tube */}
              <SvgArrow x1={420} y1={325} x2={1500} y2={325} color={C.gold} width={4} head={13} />
              <BadgeBox x={960} y={260} text="HIGH VOLTAGE PULLS ELECTRONS DOWN THE TUBE" color={C.gold} fontSize={22} />

              {/* Neutral Neon Atoms inside tube */}
              {NEON_ATOMS.map((na, idx) => {
                const hit = avalancheLit > na.hitAt;
                return (
                  <g key={idx} transform={`translate(${na.x}, ${na.y})`}>
                    <circle
                      r={24}
                      fill={hit ? "#ff5c38" : "#223b66"}
                      stroke={hit ? "#ffd0b8" : "#5e86c9"}
                      strokeWidth={2.5}
                      style={hit ? { filter: svgGlow("#ff5c38", 10) } : undefined}
                    />
                    <text y={6} textAnchor="middle" fontFamily={MONO} fontSize={16} fontWeight={800} fill="#ffffff">
                      Ne
                    </text>
                  </g>
                );
              })}

              {/* Racing Free Electrons knocking additional electrons loose */}
              {Array.from({ length: avalancheLit > 0.2 ? 18 : 6 }, (_, k) => {
                const cyc = ((Math.max(0, frame - fHighVolt) * 0.028 + k * 0.13) % 1);
                const ex = 355 + cyc * 1210;
                const ey = 450 + (k % 3) * 60 + Math.sin(cyc * 14 + k) * 14;
                return (
                  <circle
                    key={k}
                    cx={ex.toFixed(1)}
                    cy={ey.toFixed(1)}
                    r={7.5}
                    fill={C.cyan}
                    style={{ filter: svgGlow(C.cyan, 8) }}
                  />
                );
              })}

              <BadgeBox
                x={960}
                y={748}
                text="GLOWS BRIGHT CRIMSON-ORANGE"
                color="#ff6e54"
                fontSize={23}
                alpha={crimsonBadgeIn}
              />
            </g>
          )}

          {/* 3B-3: Electrons Hot -> Why Don't They Melt Glass? */}
          {s3B3In > 0.01 && (
            <g opacity={s3B3In}>
              <g transform={`translate(960, ${interpolate(s3B3Lift, [0, 1], [520, 360]).toFixed(1)})`}>
                <rect x={-460} y={-98} width={920} height={196} rx={26} fill="#07132c" stroke={C.cyan} strokeWidth={3} style={{ filter: svgGlow(C.cyan, 10) }} />
                <text x={0} y={-24} textAnchor="middle" fontFamily={MONO} fontSize={23} fontWeight={800} fill={C.cyan}>
                  FAST ELECTRON TEMPERATURE
                </text>
                <text x={0} y={40} textAnchor="middle" fontFamily={MONO} fontSize={44} fontWeight={900} fill="#ffffff">
                  10,000 - 20,000 C
                </text>
              </g>

              {whyNoMeltIn > 0.01 && (
                <g opacity={whyNoMeltIn} transform="translate(960, 625)">
                  <rect x={-460} y={-95} width={920} height={190} rx={26} fill="#180a26" stroke={C.gold} strokeWidth={3} style={{ filter: svgGlow(C.gold, 12) }} />
                  <text x={0} y={14} textAnchor="middle" fontFamily={INTER} fontSize={42} fontWeight={800} fill="#ffffff">
                    Why don't they melt the glass?
                  </text>
                </g>
              )}
            </g>
          )}
        </svg>

        {b3ALabelAlpha > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: b3ALabelAlpha, pointerEvents: "none" }}>
            <MinimalLabel x={960} y={74} text="TWIST 02 // COOL GLASS NEON SIGN" color="#ff68e8" size={36} />
          </div>
        )}
        {b3BLabelAlpha > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: b3BLabelAlpha, pointerEvents: "none" }}>
            <MinimalLabel x={960} y={74} text="HIGH VOLTAGE RIPS ELECTRONS FREE" color={C.cyan} size={35} />
          </div>
        )}
      </StageBeat>

      {/* ===================== BEAT 4: Ping-Pong vs Bowling Ball & Microchips ===================== */}
      <StageBeat frame={frame} from={fPingPong - 6} to={fHeatBoth - 6} fade={10}>
        <svg
          width={1920}
          height={1080}
          viewBox="0 0 1920 1080"
          style={{ position: "absolute", inset: 0 }}
        >
          <defs>
            <radialGradient id="ch3_b4_bowling" gradientUnits="userSpaceOnUse" cx={-28} cy={-28} r={115}>
              <stop offset="0%" stopColor="#ff738f" />
              <stop offset="55%" stopColor="#991a42" />
              <stop offset="100%" stopColor="#2e0717" />
            </radialGradient>
            <linearGradient id="ch3_b4_beam" gradientUnits="userSpaceOnUse" x1={960} y1={220} x2={960} y2={620}>
              <stop offset="0%" stopColor={C.cyan} stopOpacity={0.1} />
              <stop offset="65%" stopColor={C.cyan} stopOpacity={0.75} />
              <stop offset="100%" stopColor="#9efffa" stopOpacity={0.95} />
            </linearGradient>
          </defs>

          <FactModelPill kind="fact" x={960} y={142} alpha={factPill4Alpha} />

          {/* 4A: Ping-Pong Ball vs Bowling Ball */}
          {arena4AIn > 0.01 && s4AOut > 0.01 && (
            <g opacity={arena4AIn * s4AOut}>
              <BadgeBox x={960} y={215} text="NEON ATOM = 36,000x HEAVIER THAN AN ELECTRON" color={C.gold} fontSize={22} alpha={mass36kIn} />

              <rect x={280} y={285} width={1360} height={470} rx={30} fill="#071128" stroke="#284c8e" strokeWidth={3} />

              {/* Ping-Pong Ball (Electron): rushes right to bowling ball edge, bounces back cleanly */}
              {(() => {
                const startX = 480;
                const hitX = 1110;
                const px = startX + ballChargeP * (hitX - startX) - ballReboundP * 610;
                return (
                  <g transform={`translate(${px.toFixed(1)}, 515)`}>
                    {ballReboundP > 0.05 && (
                      <SvgArrow x1={26} y1={-44} x2={-52} y2={-44} color={C.cyan} width={3.5} head={10} />
                    )}
                    <circle r={17} fill="#e8fdff" stroke={C.cyan} strokeWidth={3} style={{ filter: svgGlow(C.cyan, 12) }} />
                    <text y={48} textAnchor="middle" fontFamily={MONO} fontSize={18} fontWeight={800} fill={C.cyan}>
                      PING-PONG (ELECTRON)
                    </text>
                  </g>
                );
              })()}

              {/* Bowling Ball (Heavy Neon Atom): barely budges */}
              <g transform={`translate(${(1240 + bowlingJar).toFixed(1)}, 515)`}>
                <circle r={104} fill="url(#ch3_b4_bowling)" stroke="#ff82a1" strokeWidth={3.5} style={{ filter: svgGlow("#ff4d7e", 12) }} />
                {/* Classic 3 grip holes subtle detail */}
                <circle cx={-34} cy={-36} r={9} fill="#1f0510" />
                <circle cx={-12} cy={-48} r={9} fill="#1f0510" />
                <circle cx={-18} cy={-22} r={9} fill="#1f0510" />
                <text y={136} textAnchor="middle" fontFamily={MONO} fontSize={19} fontWeight={800} fill="#ff9eb8">
                  BOWLING BALL (NEON ATOM)
                </text>
              </g>

              <BadgeBox
                x={960}
                y={848}
                text="PING-PONG BOUNCES BACK // BOWLING BALL BARELY BUDGES"
                color={C.cyan}
                fontSize={22}
                alpha={bounceBadgeIn}
              />
            </g>
          )}

          {/* 4B: Cold Non-Equilibrium Plasma Split */}
          {hotElecCardIn > 0.01 && s4BOut > 0.01 && (
            <g opacity={hotElecCardIn * s4BOut}>
              {/* Left Card: Blazing Electrons */}
              <g transform={`translate(${interpolate(cards4BSplit, [0, 1], [960, 560]).toFixed(1)}, 510)`}>
                <rect x={-330} y={-210} width={660} height={420} rx={28} fill="#071934" stroke={C.cyan} strokeWidth={3} style={{ filter: svgGlow(C.cyan, 10) }} />
                <text x={0} y={-135} textAnchor="middle" fontFamily={MONO} fontSize={24} fontWeight={800} fill={C.cyan}>
                  LIGHT ELECTRONS
                </text>
                <text x={0} y={-32} textAnchor="middle" fontFamily={MONO} fontSize={44} fontWeight={900} fill="#ffffff">
                  10,000 - 20,000 C
                </text>
                <text x={0} y={55} textAnchor="middle" fontFamily={INTER} fontSize={26} fontWeight={700} fill="#ffd88a">
                  Blazing hot, tiny mass
                </text>
                <text x={0} y={115} textAnchor="middle" fontFamily={INTER} fontSize={21} fontWeight={500} fill="#b8d6ff">
                  Carry barely any thermal energy to the glass
                </text>
              </g>

              {/* Right Card: Room-Temp Neon Atoms */}
              {heavyAtomCardIn > 0.01 && (
                <g opacity={heavyAtomCardIn} transform="translate(1360, 510)">
                  <rect x={-330} y={-210} width={660} height={420} rx={28} fill="#091326" stroke="#75a6ff" strokeWidth={3} />
                  <text x={0} y={-135} textAnchor="middle" fontFamily={MONO} fontSize={24} fontWeight={800} fill="#8cb8ff">
                    HEAVY NEON ATOMS
                  </text>
                  <text x={0} y={-32} textAnchor="middle" fontFamily={MONO} fontSize={44} fontWeight={900} fill="#ffffff">
                    ~25 C (ROOM TEMP)
                  </text>
                  <text x={0} y={55} textAnchor="middle" fontFamily={INTER} fontSize={26} fontWeight={700} fill={C.green}>
                    Safe to touch outside glass
                  </text>
                  <text x={0} y={115} textAnchor="middle" fontFamily={INTER} fontSize={21} fontWeight={500} fill="#b8d6ff">
                    99.997% of the atom mass stays cool
                  </text>
                </g>
              )}

              <BadgeBox x={960} y={832} text="COLD, NON-EQUILIBRIUM PLASMA" color={C.gold} fontSize={24} alpha={coldBadgeIn} />
            </g>
          )}

          {/* 4C: Microchip Atom-by-Atom Etching */}
          {etchStageIn > 0.01 && (
            <g opacity={etchStageIn}>
              {/* Plasma Etch Nozzle Top */}
              <rect x={780} y={190} width={360} height={70} rx={16} fill="#162b54" stroke={C.cyan} strokeWidth={3} />
              <text x={960} y={234} textAnchor="middle" fontFamily={MONO} fontSize={22} fontWeight={800} fill={C.cyan}>
                COLD PLASMA SOURCE
              </text>

              {/* Glowing Ion/Plasma Stream Downward onto Silicon Wafer */}
              <path
                d={`M 830,260 L 1090,260 L ${(1180 + etchBeamOn * 60).toFixed(1)},600 L ${(740 - etchBeamOn * 60).toFixed(1)},600 Z`}
                fill="url(#ch3_b4_beam)"
                opacity={0.45 + etchBeamOn * 0.45}
              />

              {/* Animated etching ion dots streaming down */}
              {Array.from({ length: 12 }, (_, k) => {
                const cyc = ((frame * 0.045 + k * 0.083) % 1);
                const py = 270 + cyc * 320;
                const px = 860 + (k % 5) * 50 + Math.sin(k + frame * 0.08) * 14;
                return <circle key={k} cx={px.toFixed(1)} cy={py.toFixed(1)} r={6.5} fill="#e8fdff" />;
              })}

              {/* Dark Patterned Silicon Wafer with Micro-Trenches */}
              <rect x={460} y={600} width={1000} height={145} rx={16} fill="#0e1b38" stroke="#4f75bd" strokeWidth={3} />
              {Array.from({ length: 11 }, (_, idx) => {
                const tx = 530 + idx * 82;
                const depth = 36 * etchBeamOn;
                return (
                  <rect
                    key={idx}
                    x={tx}
                    y={600}
                    width={36}
                    height={depth.toFixed(1)}
                    fill="#040814"
                    stroke={C.cyan}
                    strokeWidth={1.5}
                  />
                );
              })}
              <text x={960} y={695} textAnchor="middle" fontFamily={MONO} fontSize={24} fontWeight={800} fill="#ffffff">
                BILLION-TRANSISTOR SILICON WAFER
              </text>

              <BadgeBox x={960} y={845} text="ETCHED ATOM BY ATOM WITHOUT MELTING" color={C.green} fontSize={23} icon="check" alpha={noMeltSiIn} />
            </g>
          )}
        </svg>

        {b4ALabelAlpha > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: b4ALabelAlpha, pointerEvents: "none" }}>
            <MinimalLabel x={960} y={74} text="MASS RATIO: 36,000 TO 1" color={C.gold} size={36} />
          </div>
        )}
        {b4BLabelAlpha > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: b4BLabelAlpha, pointerEvents: "none" }}>
            <MinimalLabel x={960} y={74} text="COLD, NON-EQUILIBRIUM PLASMA" color={C.cyan} size={36} />
          </div>
        )}
        {b4CLabelAlpha > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: b4CLabelAlpha, pointerEvents: "none" }}>
            <MinimalLabel x={960} y={74} text="ETCHING MICROCHIPS WITHOUT MELTING" color={C.green} size={35} />
          </div>
        )}
      </StageBeat>

      {/* ===================== BEAT 5: Thermal Plasma - Lightning (30,000 C) ===================== */}
      <StageBeat frame={frame} from={fHeatBoth - 6} to={fSixtyKm - 6} fade={10}>
        <KineticIllustration
          src="plasma/media/ch3-lightning-ionosphere.jpg"
          alpha={stormBgAlpha}
          zoomFrom={1.0}
          zoomTo={1.07}
          progress={clamp01((frame - fLightning) / Math.max(1, fSixtyKm - fLightning))}
          tintOpacity={0.28}
        />

        <svg
          width={1920}
          height={1080}
          viewBox="0 0 1920 1080"
          style={{ position: "absolute", inset: 0 }}
        >
          <defs>
            <linearGradient id="ch3_b5_bolt" gradientUnits="userSpaceOnUse" x1={960} y1={170} x2={960} y2={880}>
              <stop offset="0%" stopColor="#ffffff" />
              <stop offset="50%" stopColor={C.cyan} />
              <stop offset="100%" stopColor="#94a8ff" />
            </linearGradient>
          </defs>

          {/* Left Card: Heat Electrons + Ions Together */}
          {heatBothIn > 0.01 && (
            <g opacity={heatBothIn} transform="translate(410, 515)">
              <rect x={-265} y={-190} width={530} height={380} rx={26} fill="#08142e" fillOpacity={0.93} stroke={C.cyan} strokeWidth={3} />
              <text x={0} y={-110} textAnchor="middle" fontFamily={MONO} fontSize={22} fontWeight={800} fill={C.cyan}>
                THERMAL PLASMA
              </text>
              <text x={0} y={-20} textAnchor="middle" fontFamily={INTER} fontSize={32} fontWeight={800} fill="#ffffff">
                Electrons + Heavy Ions
              </text>
              <text x={0} y={32} textAnchor="middle" fontFamily={INTER} fontSize={28} fontWeight={700} fill={C.gold}>
                Heated Together
              </text>
              <text x={0} y={110} textAnchor="middle" fontFamily={INTER} fontSize={20} fontWeight={500} fill="#b8d6ff">
                Instant thermal equilibrium
              </text>
            </g>
          )}

          {/* Central Lightning Bolt & Thunder Expansion Waves */}
          {boltIn > 0.01 && (
            <g opacity={boltIn}>
              {thunderIn > 0.01 && [0, 1, 2].map((k) => {
                const cyc = ((frame * 0.032 + k * 0.33) % 1);
                const rx = 50 + cyc * 240;
                return (
                  <ellipse
                    key={k}
                    cx={960}
                    cy={530}
                    rx={rx}
                    ry={(rx * 0.65).toFixed(1)}
                    fill="none"
                    stroke={C.gold}
                    strokeWidth={3}
                    opacity={(1 - cyc) * 0.72 * thunderIn}
                  />
                );
              })}

              <path
                d="M 975,180 L 915,385 L 985,400 L 905,645 L 975,660 L 915,875"
                fill="none"
                stroke="url(#ch3_b5_bolt)"
                strokeWidth={14}
                strokeLinecap="round"
                strokeLinejoin="round"
                style={{ filter: svgGlow(C.cyan, 18) }}
              />
              <path
                d="M 975,180 L 915,385 L 985,400 L 905,645 L 975,660 L 915,875"
                fill="none"
                stroke="#ffffff"
                strokeWidth={5}
                strokeLinecap="round"
                strokeLinejoin="round"
              />

              <BadgeBox x={960} y={928} text="VIOLENT EXPANSION -> THUNDER" color={C.gold} fontSize={22} alpha={thunderIn} />
            </g>
          )}

          {/* Right Cards: 30,000 C & 5x Sun's Surface */}
          {deg30kIn > 0.01 && (
            <g opacity={deg30kIn} transform="translate(1505, 385)">
              <rect x={-275} y={-115} width={550} height={230} rx={24} fill="#091530" fillOpacity={0.94} stroke={C.gold} strokeWidth={3} style={{ filter: svgGlow(C.gold, 10) }} />
              <text x={0} y={-44} textAnchor="middle" fontFamily={MONO} fontSize={21} fontWeight={800} fill={C.gold}>
                AIR HEATS IN MICROSECONDS
              </text>
              <text x={0} y={36} textAnchor="middle" fontFamily={MONO} fontSize={56} fontWeight={900} fill="#ffffff">
                30,000 C
              </text>
            </g>
          )}

          {sun5xIn > 0.01 && (
            <g opacity={sun5xIn} transform="translate(1505, 650)">
              <rect x={-275} y={-110} width={550} height={220} rx={24} fill="#140c24" fillOpacity={0.94} stroke={C.cyan} strokeWidth={2.8} />
              <text x={0} y={-50} textAnchor="middle" fontFamily={MONO} fontSize={20} fontWeight={800} fill="#ffb86c">
                SUN SURFACE: 5,500 C
              </text>
              <rect x={-220} y={-32} width={85} height={22} rx={11} fill="#ff9f43" />
              <text x={0} y={32} textAnchor="middle" fontFamily={MONO} fontSize={21} fontWeight={800} fill={C.cyan}>
                LIGHTNING: 5x HOTTER
              </text>
              <rect x={-220} y={50} width={440} height={22} rx={11} fill={C.cyan} style={{ filter: svgGlow(C.cyan, 8) }} />
            </g>
          )}
        </svg>

        {b5LabelAlpha > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: b5LabelAlpha, pointerEvents: "none" }}>
            <MinimalLabel x={960} y={74} text="THERMAL PLASMA: LIGHTNING" color={C.cyan} size={36} />
          </div>
        )}
      </StageBeat>

      {/* ===================== BEAT 6: 60 km Up Ionosphere Radio Mirror & Doorway ===================== */}
      <StageBeat frame={frame} from={fSixtyKm - 6} to={cue.len + 26} fade={10}>
        <KineticIllustration
          src="plasma/media/ch3-lightning-ionosphere.jpg"
          alpha={ramp(frame, fSixtyKm - 6, fSixtyKm + 14, 0.35, 0.44)}
          zoomFrom={1.04}
          zoomTo={1.12}
          progress={clamp01((frame - fSixtyKm) / Math.max(1, cue.len - fSixtyKm + 26))}
          tintOpacity={0.26}
        />

        <svg
          width={1920}
          height={1080}
          viewBox="0 0 1920 1080"
          style={{ position: "absolute", inset: 0 }}
        >
          <defs>
            <radialGradient id="ch3_b6_earth" gradientUnits="userSpaceOnUse" cx={960} cy={1700} r={960}>
              <stop offset="82%" stopColor="#091b3a" />
              <stop offset="100%" stopColor="#1b4d8c" />
            </radialGradient>
            <linearGradient id="ch3_b6_door" gradientUnits="userSpaceOnUse" x1={960} y1={450} x2={960} y2={265}>
              <stop offset="0%" stopColor={C.cyan} stopOpacity={0.85} />
              <stop offset="100%" stopColor={C.cyan} stopOpacity={0} />
            </linearGradient>
          </defs>

          {/* Curved Earth Horizon Limb along bottom */}
          {earthLimbIn > 0.01 && (
            <g opacity={earthLimbIn}>
              <circle cx={960} cy={1700} r={940} fill="url(#ch3_b6_earth)" stroke="#4ea0ff" strokeWidth={4} />
              <text x={960} y={895} textAnchor="middle" fontFamily={MONO} fontSize={22} fontWeight={800} letterSpacing={2.2} fill="#96c4ff">
                EARTH SURFACE
              </text>
              {/* 60 km altitude callout arrow cleanly spanning the dark gap below Ionosphere */}
              <SvgArrow x1={390} y1={935} x2={390} y2={650} color={C.gold} width={2.8} head={9} />
              <BadgeBox x={315} y={760} text="60 KM ALTITUDE" color={C.gold} fontSize={19} />
            </g>
          )}

          {/* Glowing Ionosphere Plasma Shell */}
          {ionoShellIn > 0.01 && (
            <g opacity={ionoShellIn}>
              <path
                d="M 160,695 Q 960,465 1760,695"
                fill="none"
                stroke="#ff68e8"
                strokeWidth={22}
                opacity={0.32}
                style={{ filter: svgGlow("#ff68e8", 14) }}
              />
              <path
                d="M 160,695 Q 960,465 1760,695"
                fill="none"
                stroke={C.cyan}
                strokeWidth={4}
                strokeDasharray="14 10"
              />
              <BadgeBox x={960} y={495} text="IONOSPHERE // PLASMA MIRROR" color="#ff9ef0" fontSize={22} />
            </g>
          )}

          {/* Solar UV Rays Ionizing Thin Upper Air */}
          {uvRaysIn > 0.01 && (
            <g opacity={uvRaysIn}>
              {[0, 1, 2].map((k) => {
                const x1 = 190 + k * 90;
                const y1 = 225 - k * 24;
                const x2 = 540 + k * 95;
                const y2 = 595 - k * 14;
                return (
                  <SvgArrow key={k} x1={x1} y1={y1} x2={x2} y2={y2} color={C.gold} width={3} head={10} dashed="10 8" />
                );
              })}
              <text x={245} y={360} textAnchor="middle" fontFamily={MONO} fontSize={20} fontWeight={800} fill={C.gold} transform="rotate(46 245 360)">
                SOLAR UV LIGHT
              </text>
            </g>
          )}

          {/* Radio Wave Bouncing off Ionosphere Mirror Around Earth (masts anchored cleanly on Earth limb) */}
          {radioBounceIn > 0.01 && (
            <g opacity={radioBounceIn}>
              <line x1={530} y1={864} x2={530} y2={835} stroke={C.cyan} strokeWidth={3.5} />
              <line x1={1390} y1={864} x2={1390} y2={835} stroke={C.green} strokeWidth={3.5} />
              <circle cx={530} cy={835} r={8} fill={C.cyan} />
              <circle cx={1390} cy={835} r={8} fill={C.green} />
              <path
                d="M 530,835 L 960,575 L 1390,835"
                fill="none"
                stroke={C.green}
                strokeWidth={4}
                strokeDasharray="12 8"
                style={{ filter: svgGlow(C.green, 8) }}
              />
              {/* Animated Radio Signal Pulse traveling along bounce path */}
              {(() => {
                const p = ((Math.max(0, frame - fRadioMirror) * 0.025) % 1);
                const rx = p < 0.5 ? 530 + (960 - 530) * (p * 2) : 960 + (1390 - 960) * ((p - 0.5) * 2);
                const ry = p < 0.5 ? 835 + (575 - 835) * (p * 2) : 575 + (835 - 575) * ((p - 0.5) * 2);
                return <circle cx={rx.toFixed(1)} cy={ry.toFixed(1)} r={11} fill="#ffffff" style={{ filter: svgGlow(C.green, 10) }} />;
              })()}
              <BadgeBox x={960} y={965} text="RADIO WAVES BOUNCE AROUND EARTH" color={C.green} fontSize={21} icon="check" />
            </g>
          )}

          {/* Doorway Beacon to Space cleanly above IONOSPHERE pill (Handoff to Ch4) */}
          {doorwayIn > 0.01 && (
            <g opacity={doorwayIn}>
              <path d="M 960,445 L 960,295" stroke="url(#ch3_b6_door)" strokeWidth={8} strokeLinecap="round" />
              <SvgArrow x1={960} y1={445} x2={960} y2={282} color={C.cyan} width={4} head={14} />
              <BadgeBox x={960} y={225} text="THIS SHELL IS ONLY THE DOORWAY" color={C.cyan} fontSize={25} />
            </g>
          )}
        </svg>

        {b6LabelAlpha > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: b6LabelAlpha, pointerEvents: "none" }}>
            <MinimalLabel x={960} y={74} text="60 KM UP: EARTH'S IONOSPHERE" color={C.cyan} size={36} />
          </div>
        )}
      </StageBeat>
    </AbsoluteFill>
  );
};
