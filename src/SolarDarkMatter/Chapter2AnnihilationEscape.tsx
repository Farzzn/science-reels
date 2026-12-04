import React from "react";
import { AbsoluteFill, staticFile, useCurrentFrame } from "remotion";
import { C, INTER, MONO, svgGlow } from "../FiveHundredMileEmail/theme";
import { MinimalLabel } from "../CosmicSpeedLimit/ui";
import { makeSdmCue } from "./timing";
import {
  BadgeBox,
  FactModelPill,
  KineticIllustration,
  StageBeat,
  SvgArrow,
  SvgCross,
  SvgLock,
  clamp01,
  ramp,
} from "./visuals";

const cue = makeSdmCue("ch2");

export const Chapter2AnnihilationEscape: React.FC = () => {
  const frame = useCurrentFrame();

  // Strictly monotonic sentence & clause cues anchored to ch2 words.json
  const fBillions = Math.max(40, cue("billions of years", -0.3));
  const fSunCenter = Math.max(fBillions + 30, cue("tightly inside", -0.3));

  const fEmptySpace = Math.max(fSunCenter + 30, cue("Out in empty space", -0.3));
  const fThinly = Math.max(fEmptySpace + 30, cue("spread far too thinly", -0.3));

  const fSolarCore = Math.max(fThinly + 30, cue("Inside the Sun's core", -0.3));
  const fBullEye = Math.max(fSolarCore + 30, cue("tiny bull's-eye", -0.3));

  const fWimpTheory = Math.max(fBullEye + 25, cue("most WIMP theories", -0.3));
  const fOwnAnti = Math.max(fWimpTheory + 30, cue("own antiparticles", -0.3));
  const fMatchPairs = Math.max(fOwnAnti + 25, cue("matching", -0.3));

  const fTighter = Math.max(fMatchPairs + 30, cue("tighter they crowd", -0.3));
  const fCollide = Math.max(fTighter + 30, cue("collide head-on and annihilate", -0.3));
  const fStdModel = Math.max(fCollide + 30, cue("Standard Model particles", -0.3));
  const fFlashes = Math.max(fStdModel + 25, cue("flashes of light", -0.3));
  const fElectrons = Math.max(fFlashes + 20, cue("electrons", -0.3));
  const fUnstable = Math.max(fElectrons + 20, cue("unstable heavy particles", -0.3));
  const fRapidDecay = Math.max(fUnstable + 25, cue("rapidly decay", -0.3));

  const fEquil = Math.max(fRapidDecay + 30, cue("natural balance called equilibrium", -0.3));
  const fRateDestroy = Math.max(fEquil + 30, cue("trapped pairs destroy", -0.3));
  const fRateCapture = Math.max(fRateDestroy + 30, cue("captures new particles", -0.3));
  const fEveryPair = Math.max(fRateCapture + 30, cue("Every new pair caught", -0.3));

  const fWaitQ = Math.max(fEveryPair + 30, cue("Wait", -0.3));
  const fExploding = Math.max(fWaitQ + 30, cue("exploding inside", -0.3));
  const fTelescope = Math.max(fExploding + 30, cue("point a telescope", -0.3));
  const fExtraLight = Math.max(fTelescope + 25, cue("extra light or heat", -0.3));
  const fNoWhy = Math.max(fExtraLight + 20, cue("No and here is why", -0.25));

  const fPinballRoom = Math.max(fNoWhy + 25, cue("standing inside a room", -0.3));
  const fSteelBumpers = Math.max(fPinballRoom + 30, cue("solid steel pinball bumpers", -0.3));
  const fMillimeter = Math.max(fSteelBumpers + 30, cue("barely a millimeter", -0.3));
  const fFireBall = Math.max(fMillimeter + 30, cue("fire a glowing ball", -0.3));
  const fSmacks = Math.max(fFireBall + 30, cue("smacks a bumper", -0.3));
  const fRicochets = Math.max(fSmacks + 25, cue("ricochets sideways", -0.3));
  const fBillionsTimes = Math.max(fRicochets + 30, cue("repeats billions of times", -0.3));

  const fSunCorePlasma = Math.max(fBillionsTimes + 30, cue("core of the Sun", -0.3));
  const fDensity150 = Math.max(fSunCorePlasma + 30, cue("density of liquid water", -0.3));
  const fTemp15M = Math.max(fDensity150 + 25, cue("fifteen million degrees", -0.3));
  const fSwallowed = Math.max(fTemp15M + 25, cue("Any flash of light", -0.3));
  const fScrambled = Math.max(fSwallowed + 30, cue("scrambled into ordinary heat", -0.3));

  const fHundredK = Math.max(fScrambled + 25, cue("Even ordinary sunlight", -0.3));
  const fHundKNum = Math.max(fHundredK + 30, cue("hundred thousand years", -0.3));
  const fErasing = Math.max(fHundKNum + 30, cue("erasing every trace", -0.3));
  const fTrappedWalls = Math.max(fErasing + 30, cue("trapped behind the walls", -0.3));
  const fOneException = Math.max(fTrappedWalls + 30, cue("one extraordinary exception", -0.3));

  const fNeutrinos = Math.max(fOneException + 25, cue("Neutrinos.", -0.25));
  const fDecayRelease = Math.max(fNeutrinos + 25, cue("unstable annihilation products", -0.3));
  const fHighEnergyNu = Math.max(fDecayRelease + 30, cue("high-energy neutrinos", -0.3));

  const fZeroCharge = Math.max(fHighEnergyNu + 30, cue("zero electric charge", -0.3));
  const fStrongForce = Math.max(fZeroCharge + 25, cue("strong nuclear force", -0.3));
  const fGhostsWalk = Math.max(fStrongForce + 25, cue("like ghosts walking straight", -0.3));

  const fToNeutrino = Math.max(fGhostsWalk + 35, cue("To a neutrino", -0.3));
  const fDiam14M = Math.max(fToNeutrino + 25, cue("one-point-four-million-kilometer", -0.3));
  const fEmptyGlass = Math.max(fDiam14M + 30, cue("empty glass", -0.3));

  const fSlicesOut = Math.max(fEmptyGlass + 18, cue("slices straight out", -0.3));
  const fTwoSec = Math.max(fSlicesOut + 30, cue("about two seconds", -0.3));
  const fEarth8m20 = Math.max(fTwoSec + 30, cue("eight minutes and twenty seconds", -0.3));
  const fLaserBeam = Math.max(fEarth8m20 + 30, cue("dead center of the Sun", -0.3));

  return (
    <AbsoluteFill>
      {/* ===================== BEAT 1: Billions of Years of Trapping Inside the Sun's Center ===================== */}
      <StageBeat frame={frame} from={0} to={fEmptySpace + 6}>
        {(() => {
          const sunZoom = ramp(frame, 0, fEmptySpace, 1.02, 1.46);
          const yrFrac = ramp(frame, fBillions - 6, fSunCenter + 18, 0, 1);
          const yearsVal = Math.round(yrFrac * 46) / 10;
          const coreSqueeze = ramp(frame, fSunCenter - 8, fEmptySpace, 0, 1);
          return (
            <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{ position: "absolute", inset: 0 }}>
              <defs>
                <clipPath id="ch2v3_sun1_clip">
                  <circle cx={960} cy={565} r={295} />
                </clipPath>
                <radialGradient id="ch2v3_coreglow1" gradientUnits="userSpaceOnUse" cx={960} cy={565} r={240}>
                  <stop offset="0%" stopColor="#c08eff" stopOpacity={0.62} />
                  <stop offset="48%" stopColor="#8944ff" stopOpacity={0.28} />
                  <stop offset="100%" stopColor="#050a18" stopOpacity={0} />
                </radialGradient>
              </defs>

              <FactModelPill kind="model" x={960} y={44} />
              <BadgeBox
                x={960}
                y={108}
                text={
                  frame < fSunCenter - 8
                    ? "BILLIONS OF YEARS OF TRAPPING · MODEL PREDICTION"
                    : "DARK MATTER CROWDED TIGHTLY INSIDE THE SUN'S CENTER"
                }
                color={frame < fSunCenter - 8 ? "#cfaeff" : C.gold}
                fontSize={22}
              />

              {/* Real NASA SDO solar disc zooming continuously without rotating corner seams */}
              <circle cx={960} cy={565} r={320} fill="none" stroke="#ffb84d" strokeOpacity={0.28} strokeWidth={2.5} />
              <image
                href={staticFile("solardarkmatter/media/sun-sdo.jpg")}
                x={960 - 295 * sunZoom}
                y={565 - 295 * sunZoom}
                width={590 * sunZoom}
                height={590 * sunZoom}
                preserveAspectRatio="xMidYMid slice"
                clipPath="url(#ch2v3_sun1_clip)"
              />

              {/* Luminous violet trapped dark-matter cluster in core */}
              <circle cx={960} cy={565} r={215} fill="url(#ch2v3_coreglow1)" />
              <circle
                cx={960}
                cy={565}
                r={125 - coreSqueeze * 46}
                fill="none"
                stroke="#d6b4ff"
                strokeWidth={2.8}
                strokeDasharray="10 8"
              />
              {Array.from({ length: 24 }).map((_, i) => {
                const a = i * 0.5236 + frame * 0.045;
                const baseR = 260 - ((frame * 2.2 + i * 24) % 245);
                const rad = baseR * (1 - coreSqueeze * 0.58);
                return (
                  <circle
                    key={i}
                    cx={960 + Math.cos(a) * rad}
                    cy={565 + Math.sin(a) * rad}
                    r={6 + (i % 3) * 1.5}
                    fill="#d7b3ff"
                    stroke="#ffffff"
                    strokeWidth={1.2}
                    opacity={0.85}
                  />
                );
              })}

              {/* Epoch progress arc on fBillions */}
              {frame >= fBillions - 10 && (
                <g opacity={ramp(frame, fBillions - 10, fBillions + 8)}>
                  <circle
                    cx={960}
                    cy={565}
                    r={335}
                    fill="none"
                    stroke={C.gold}
                    strokeWidth={6}
                    strokeDasharray={`${Math.max(4, yrFrac * 2104)} 2104`}
                    transform="rotate(-90 960 565)"
                    style={{ filter: svgGlow(C.gold, 8) }}
                  />
                  <BadgeBox
                    x={960}
                    y={962}
                    text={`TRAPPING TIME: ${yearsVal.toFixed(1)} BILLION YEARS`}
                    color={C.gold}
                    fontSize={22}
                  />
                </g>
              )}
            </svg>
          );
        })()}
      </StageBeat>

      {/* ===================== BEAT 2: Empty Space Between Stars (Spread Far Too Thinly) ===================== */}
      <StageBeat frame={frame} from={fEmptySpace - 4} to={fSolarCore + 6}>
        {(() => {
          const thinReveal = ramp(frame, fThinly - 10, fThinly + 14);
          const ax = 480 + ramp(frame, fEmptySpace, fSolarCore, 0, 290);
          const bx = 1440 - ramp(frame, fEmptySpace, fSolarCore, 0, 290);
          return (
            <div style={{ position: "absolute", inset: 0 }}>
              <KineticIllustration
                src="solardarkmatter/media/ch1-milky-way.jpg"
                progress={ramp(frame, fEmptySpace - 4, fSolarCore + 6, 0, 1)}
                zoomFrom={1.28}
                zoomTo={1.15}
                tintOpacity={0.48}
              />
              <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{ position: "absolute", inset: 0 }}>
                <BadgeBox
                  x={960}
                  y={104}
                  text={
                    frame < fThinly - 8
                      ? "OUT IN EMPTY SPACE BETWEEN THE STARS"
                      : "DARK MATTER SPREAD FAR TOO THINLY TO COLLIDE"
                  }
                  color={C.dim}
                  fontSize={22}
                  icon="cross"
                />

                {/* Drifting background dark matter WIMPs missing across vast space */}
                {[
                  { x0: 210, y0: 260, vx: 1.8, vy: 0.7 },
                  { x0: 1620, y0: 250, vx: -1.5, vy: 0.9 },
                  { x0: 310, y0: 760, vx: 1.4, vy: -0.6 },
                  { x0: 1580, y0: 790, vx: -1.9, vy: -0.5 },
                  { x0: 840, y0: 230, vx: 0.6, vy: 0.8 },
                  { x0: 1110, y0: 810, vx: -0.9, vy: -0.7 },
                ].map((p, i) => {
                  const dt = frame - fEmptySpace;
                  return (
                    <circle
                      key={i}
                      cx={p.x0 + dt * p.vx}
                      cy={p.y0 + dt * p.vy}
                      r={9}
                      fill="#9d5cff"
                      opacity={0.55}
                    />
                  );
                })}

                {/* Highlighted pair missing each other by a massive interstellar gap */}
                <line x1={390} y1={420} x2={1530} y2={420} stroke="#6985bd" strokeOpacity={0.35} strokeWidth={2} strokeDasharray="10 10" />
                <line x1={390} y1={660} x2={1530} y2={660} stroke="#6985bd" strokeOpacity={0.35} strokeWidth={2} strokeDasharray="10 10" />
                <circle cx={ax} cy={420} r={20} fill="#b88cff" stroke="#ffffff" strokeWidth={2.5} style={{ filter: svgGlow("#9d5cff", 10) }} />
                <circle cx={bx} cy={660} r={20} fill="#b88cff" stroke="#ffffff" strokeWidth={2.5} style={{ filter: svgGlow("#9d5cff", 10) }} />

                {frame >= fThinly - 10 && (
                  <g opacity={thinReveal}>
                    <line x1={960} y1={430} x2={960} y2={650} stroke={C.red} strokeWidth={3.5} strokeDasharray="8 6" />
                    <BadgeBox x={960} y={540} text="VAST GAPS · COLLISIONS ULTRA-RARE" color={C.red} fontSize={20} icon="cross" />
                  </g>
                )}
              </svg>
            </div>
          );
        })()}
      </StageBeat>

      {/* ===================== BEAT 3: Inside Solar Core -> Gravity Squeezed Tiny Bull's-Eye ===================== */}
      <StageBeat frame={frame} from={fSolarCore - 4} to={fWimpTheory + 6}>
        {(() => {
          const squeeze = ramp(frame, fSolarCore, fBullEye + 14, 0, 1);
          const bullOp = ramp(frame, fBullEye - 8, fBullEye + 10);
          return (
            <div style={{ position: "absolute", inset: 0 }}>
              <KineticIllustration
                src="solardarkmatter/media/ch2-solar-core-furnace.jpg"
                progress={ramp(frame, fSolarCore - 4, fWimpTheory + 6, 0, 1)}
                zoomFrom={1.04}
                zoomTo={1.24}
                tintOpacity={0.3}
              />
              <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{ position: "absolute", inset: 0 }}>
                <BadgeBox
                  x={960}
                  y={104}
                  text={
                    frame < fBullEye - 8
                      ? "INSIDE THE SUN'S CORE · GRAVITY SQUEEZES THEM INWARD"
                      : "CONCENTRATED INTO A TINY GRAVITATIONAL BULL'S-EYE"
                  }
                  color={C.gold}
                  fontSize={22}
                />

                {/* 8 radial inward gravity arrows */}
                {Array.from({ length: 8 }).map((_, i) => {
                  const ang = (i * Math.PI) / 4;
                  const rOut = 440 - squeeze * 45;
                  const rIn = 185 - squeeze * 30;
                  return (
                    <SvgArrow
                      key={i}
                      x1={960 + Math.cos(ang) * rOut}
                      y1={545 + Math.sin(ang) * rOut}
                      x2={960 + Math.cos(ang) * rIn}
                      y2={545 + Math.sin(ang) * rIn}
                      color={C.gold}
                      width={3.5}
                      head={13}
                      alpha={0.85}
                    />
                  );
                })}

                {/* Bull's-eye target rings snapping tight */}
                {frame >= fBullEye - 12 && (
                  <g opacity={bullOp}>
                    <circle cx={960} cy={545} r={240} fill="none" stroke={C.cyan} strokeOpacity={0.45} strokeWidth={2.5} strokeDasharray="12 8" />
                    <circle cx={960} cy={545} r={145} fill="none" stroke={C.cyan} strokeOpacity={0.7} strokeWidth={3} />
                    <circle cx={960} cy={545} r={68} fill="#7c3aed" fillOpacity={0.35} stroke="#ffffff" strokeWidth={3.5} style={{ filter: svgGlow(C.cyan, 14) }} />
                  </g>
                )}

                {/* 20 WIMPs squeezing tightly into center r=55 */}
                {Array.from({ length: 20 }).map((_, i) => {
                  const ang = i * 0.628 + frame * 0.05;
                  const rad = (1 - squeeze * 0.85) * 350 + (i % 3) * 18;
                  return (
                    <circle
                      key={i}
                      cx={960 + Math.cos(ang) * rad}
                      cy={545 + Math.sin(ang) * rad}
                      r={10}
                      fill="#cfaeff"
                      stroke="#ffffff"
                      strokeWidth={1.5}
                      style={{ filter: svgGlow("#9d5cff", 8) }}
                    />
                  );
                })}
              </svg>
            </div>
          );
        })()}
      </StageBeat>

      {/* ===================== BEAT 4: Own Antiparticles vs Matching Matter-Antimatter Pairs ===================== */}
      <StageBeat frame={frame} from={fWimpTheory - 4} to={fTighter + 6}>
        {(() => {
          const leftGlow = ramp(frame, fOwnAnti - 10, fOwnAnti + 12);
          const rightGlow = ramp(frame, fMatchPairs - 10, fMatchPairs + 12);
          const orbitL = (frame - fWimpTheory) * 0.07;
          const sepL = 135 - Math.abs(Math.sin(orbitL * 0.7)) * 75;
          const sepR = 135 - Math.abs(Math.cos(orbitL * 0.7)) * 75;
          return (
            <div style={{ position: "absolute", inset: 0 }}>
              <KineticIllustration
                src="solardarkmatter/media/ch2-solar-core-furnace.jpg"
                progress={ramp(frame, fWimpTheory - 4, fTighter + 6, 0, 1)}
                zoomFrom={1.22}
                zoomTo={1.32}
                tintOpacity={0.5}
              />
              <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{ position: "absolute", inset: 0 }}>
                <FactModelPill kind="model" x={960} y={44} />
                <BadgeBox
                  x={960}
                  y={108}
                  text="MOST WIMP THEORIES PREDICT TWO WAYS PARTICLES ANNIHILATE"
                  color="#cfaeff"
                  fontSize={22}
                />

                {/* Left Card: Own Antiparticle */}
                <g opacity={0.35 + leftGlow * 0.65}>
                  <rect
                    x={160}
                    y={220}
                    width={730}
                    height={560}
                    rx={26}
                    fill="#091026"
                    fillOpacity={0.93}
                    stroke="#b78aff"
                    strokeWidth={leftGlow > 0.4 ? 4 : 2}
                    style={{ filter: leftGlow > 0.4 ? svgGlow("#9d5cff", 12) : undefined }}
                  />
                  <text x={525} y={292} textAnchor="middle" fontFamily={MONO} fontSize={26} fontWeight={900} fill="#d7b4ff">
                    OPTION A · SELF-ANNIHILATING
                  </text>
                  <text x={525} y={336} textAnchor="middle" fontFamily={INTER} fontSize={36} fontWeight={900} fill={C.white}>
                    ITS OWN ANTIPARTICLE
                  </text>
                  <line x1={310} y1={520} x2={740} y2={520} stroke="#b78aff" strokeOpacity={0.35} strokeWidth={2.5} strokeDasharray="8 8" />
                  <circle cx={525 - sepL} cy={520} r={34} fill="#9d5cff" stroke="#ffffff" strokeWidth={3} />
                  <text x={525 - sepL} y={528} textAnchor="middle" fontFamily={MONO} fontSize={20} fontWeight={900} fill={C.white}>WIMP</text>
                  <circle cx={525 + sepL} cy={520} r={34} fill="#9d5cff" stroke="#ffffff" strokeWidth={3} />
                  <text x={525 + sepL} y={528} textAnchor="middle" fontFamily={MONO} fontSize={20} fontWeight={900} fill={C.white}>WIMP</text>
                  <BadgeBox x={525} y={695} text="IDENTICAL PARTICLES ANNIHILATE" color="#d7b4ff" fontSize={19} />
                </g>

                {/* Right Card: Matching Matter + Antimatter Pairs */}
                <g opacity={0.3 + rightGlow * 0.7}>
                  <rect
                    x={1030}
                    y={220}
                    width={730}
                    height={560}
                    rx={26}
                    fill="#061428"
                    fillOpacity={0.93}
                    stroke={C.cyan}
                    strokeWidth={rightGlow > 0.4 ? 4 : 2}
                    style={{ filter: rightGlow > 0.4 ? svgGlow(C.cyan, 12) : undefined }}
                  />
                  <text x={1395} y={292} textAnchor="middle" fontFamily={MONO} fontSize={26} fontWeight={900} fill={C.cyan}>
                    OPTION B · MATCHING PAIRS
                  </text>
                  <text x={1395} y={336} textAnchor="middle" fontFamily={INTER} fontSize={36} fontWeight={900} fill={C.white}>
                    MATTER + ANTIMATTER
                  </text>
                  <line x1={1180} y1={520} x2={1610} y2={520} stroke={C.cyan} strokeOpacity={0.35} strokeWidth={2.5} strokeDasharray="8 8" />
                  <circle cx={1395 - sepR} cy={520} r={34} fill="#9d5cff" stroke="#ffffff" strokeWidth={3} />
                  <text x={1395 - sepR} y={527} textAnchor="middle" fontFamily={MONO} fontSize={16} fontWeight={900} fill={C.white}>DM</text>
                  <circle cx={1395 + sepR} cy={520} r={34} fill={C.cyan} stroke="#ffffff" strokeWidth={3} />
                  <text x={1395 + sepR} y={527} textAnchor="middle" fontFamily={MONO} fontSize={15} fontWeight={900} fill="#04101e">ANTI</text>
                  <BadgeBox x={1395} y={695} text="OPPOSITE PAIRS DESTROY EACH OTHER" color={C.cyan} fontSize={19} />
                </g>

                <BadgeBox x={960} y={895} text="EITHER WAY · CROWDING TRIGGERS HEAD-ON COLLISIONS" color={C.gold} fontSize={22} />
              </svg>
            </div>
          );
        })()}
      </StageBeat>

      {/* ===================== BEAT 5: Head-On Annihilation -> Burst of Standard Model Decay Products ===================== */}
      <StageBeat frame={frame} from={fTighter - 4} to={fEquil + 6}>
        {(() => {
          const closeT = clamp01(ramp(frame, fTighter, fCollide + 8));
          const sep = (1 - closeT) * 430;
          const burst = ramp(frame, fCollide + 4, fStdModel + 14, 0, 1);
          const decayOp = ramp(frame, fStdModel - 6, fStdModel + 12);
          const flashOp = ramp(frame, fFlashes - 8, fFlashes + 10);
          const elecOp = ramp(frame, fElectrons - 8, fElectrons + 10);
          const unstableOp = ramp(frame, fUnstable - 8, fUnstable + 10);
          const rapidProg = ramp(frame, fRapidDecay - 8, fRapidDecay + 16, 0, 1);
          return (
            <div style={{ position: "absolute", inset: 0 }}>
              <KineticIllustration
                src="solardarkmatter/media/ch2-solar-core-furnace.jpg"
                progress={ramp(frame, fTighter - 4, fEquil + 6, 0, 1)}
                zoomFrom={1.08}
                zoomTo={1.26}
                tintOpacity={0.4}
              />
              <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{ position: "absolute", inset: 0 }}>
                <FactModelPill kind="model" x={960} y={44} />
                <BadgeBox
                  x={960}
                  y={108}
                  text={
                    frame < fCollide - 8
                      ? "TIGHTER CROWDING -> MORE HEAD-ON COLLISIONS"
                      : frame < fStdModel - 8
                        ? "HEAD-ON ANNIHILATION · MASS CONVERTS TO PURE ENERGY"
                        : "BURST OF FAMILIAR STANDARD MODEL PARTICLES"
                  }
                  color={frame < fCollide - 8 ? "#cfaeff" : C.gold}
                  fontSize={22}
                />

                {/* Pre-collision speeding head-on WIMPs */}
                {closeT < 0.99 && (
                  <g>
                    <line x1={500} y1={540} x2={960 - sep} y2={540} stroke="#b88cff" strokeWidth={5} strokeOpacity={0.5} />
                    <line x1={1420} y1={540} x2={960 + sep} y2={540} stroke="#b88cff" strokeWidth={5} strokeOpacity={0.5} />
                    <circle cx={960 - sep} cy={540} r={28} fill="#b88cff" stroke="#ffffff" strokeWidth={3} style={{ filter: svgGlow("#9d5cff", 14) }} />
                    <circle cx={960 + sep} cy={540} r={28} fill="#b88cff" stroke="#ffffff" strokeWidth={3} style={{ filter: svgGlow("#9d5cff", 14) }} />
                  </g>
                )}

                {/* Center shockwave + E=mc2 flash */}
                {burst > 0.02 && (
                  <g>
                    <circle
                      cx={960}
                      cy={540}
                      r={28 + burst * 290}
                      fill="none"
                      stroke={C.gold}
                      strokeWidth={5}
                      opacity={clamp01(burst * 2.4) * (1 - burst * 0.85)}
                    />
                    <circle
                      cx={960}
                      cy={540}
                      r={82}
                      fill="#1a1104"
                      fillOpacity={0.84}
                      stroke={C.gold}
                      strokeWidth={3.5}
                      style={{ filter: svgGlow(C.gold, 16) }}
                    />
                    <text x={960} y={550} textAnchor="middle" fontFamily={INTER} fontSize={30} fontWeight={900} fill={C.white}>
                      E = mc<tspan dy="-9" fontSize={19}>2</tspan>
                    </text>
                  </g>
                )}

                {/* 3 Standard Model channels fanning cleanly from core without collision */}
                {frame >= fStdModel - 8 && (
                  <g opacity={decayOp}>
                    {/* 1. Top-left: Flashes of light */}
                    <g opacity={0.25 + flashOp * 0.75}>
                      <SvgArrow x1={883} y1={493} x2={655} y2={355} color={C.gold} width={4} head={13} />
                      <rect x={170} y={200} width={475} height={240} rx={22} fill="#081126" fillOpacity={0.94} stroke={C.gold} strokeWidth={3} />
                      <path
                        d={`M 235,280 Q 280,${235 - Math.sin(frame * 0.35) * 20} 325,280 T 415,280 T 505,280 T 580,280`}
                        fill="none"
                        stroke={C.gold}
                        strokeWidth={4}
                        style={{ filter: svgGlow(C.gold, 8) }}
                      />
                      <text x={407} y={352} textAnchor="middle" fontFamily={INTER} fontSize={30} fontWeight={900} fill={C.gold}>
                        FLASHES OF LIGHT
                      </text>
                      <text x={407} y={396} textAnchor="middle" fontFamily={MONO} fontSize={18} fontWeight={700} fill={C.white}>
                        HIGH-ENERGY PHOTONS
                      </text>
                    </g>

                    {/* 2. Top-right: Electrons */}
                    <g opacity={0.25 + elecOp * 0.75}>
                      <SvgArrow x1={1037} y1={493} x2={1265} y2={355} color={C.cyan} width={4} head={13} />
                      <rect x={1275} y={200} width={475} height={240} rx={22} fill="#081126" fillOpacity={0.94} stroke={C.cyan} strokeWidth={3} />
                      <circle cx={1450} cy={272} r={20} fill={C.cyan} stroke="#ffffff" strokeWidth={2.5} />
                      <text x={1450} y={279} textAnchor="middle" fontFamily={MONO} fontSize={18} fontWeight={900} fill="#050a18">e-</text>
                      <circle cx={1575} cy={272} r={20} fill="#ff73b8" stroke="#ffffff" strokeWidth={2.5} />
                      <text x={1575} y={279} textAnchor="middle" fontFamily={MONO} fontSize={18} fontWeight={900} fill="#050a18">e+</text>
                      <text x={1512} y={352} textAnchor="middle" fontFamily={INTER} fontSize={30} fontWeight={900} fill={C.cyan}>
                        ELECTRONS
                      </text>
                      <text x={1512} y={396} textAnchor="middle" fontFamily={MONO} fontSize={18} fontWeight={700} fill={C.white}>
                        CHARGED PAIRS (e- / e+)
                      </text>
                    </g>

                    {/* 3. Bottom center: Unstable heavy particles -> rapid decay fan-out */}
                    <g opacity={0.25 + unstableOp * 0.75}>
                      <SvgArrow x1={960} y1={626} x2={960} y2={678} color={C.red} width={4} head={13} />
                      <rect x={540} y={685} width={840} height={265} rx={24} fill="#140919" fillOpacity={0.95} stroke={C.red} strokeWidth={3.5} />
                      <circle
                        cx={960}
                        cy={765}
                        r={28 * (1 - rapidProg * 0.35)}
                        fill={C.red}
                        stroke="#ffffff"
                        strokeWidth={2.5}
                        style={{ filter: svgGlow(C.red, 10) }}
                      />
                      {rapidProg > 0.05 && (
                        <>
                          <SvgArrow x1={926} y1={765} x2={750} y2={765 - rapidProg * 28} color={C.gold} width={3} head={11} alpha={rapidProg} />
                          <SvgArrow x1={994} y1={765} x2={1170} y2={765 - rapidProg * 28} color={C.cyan} width={3} head={11} alpha={rapidProg} />
                          <SvgArrow x1={926} y1={772} x2={750} y2={772 + rapidProg * 28} color={C.cyan} width={3} head={11} alpha={rapidProg} />
                          <SvgArrow x1={994} y1={772} x2={1170} y2={772 + rapidProg * 28} color={C.green} width={3} head={11} alpha={rapidProg} />
                        </>
                      )}
                      <text x={960} y={856} textAnchor="middle" fontFamily={INTER} fontSize={30} fontWeight={900} fill={C.red}>
                        {rapidProg > 0.35 ? "UNSTABLE HEAVY PARTICLES -> RAPID DECAY" : "UNSTABLE HEAVY PARTICLES"}
                      </text>
                      <text x={960} y={904} textAnchor="middle" fontFamily={MONO} fontSize={18} fontWeight={800} fill={C.white}>
                        SHORT-LIVED PRODUCTS SHATTER IN FRACTIONS OF A SECOND
                      </text>
                    </g>
                  </g>
                )}
              </svg>
            </div>
          );
        })()}
      </StageBeat>

      {/* ===================== BEAT 6: Equilibrium Balance (Capture Rate = Destruction Rate) ===================== */}
      <StageBeat frame={frame} from={fEquil - 4} to={fWaitQ + 6}>
        {(() => {
          const tiltAngle = ramp(frame, fEquil - 4, fEquil + 26, -8.5, 0);
          const capGlow = ramp(frame, fRateCapture - 10, fRateCapture + 10);
          const destGlow = ramp(frame, fRateDestroy - 10, fRateDestroy + 10);
          const bridgeOp = ramp(frame, fEveryPair - 10, fEveryPair + 10);
          return (
            <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{ position: "absolute", inset: 0 }}>
              <BadgeBox
                x={960}
                y={96}
                text={
                  frame < fEveryPair - 8
                    ? "STEADY-STATE EQUILIBRIUM INSIDE THE SUN"
                    : "EVERY NEW PAIR CAUGHT FUELS A PAIR DESTROYED"
                }
                color={frame < fEveryPair - 8 ? C.gold : C.green}
                fontSize={23}
                icon="check"
              />

              {/* Balance fulcrum & leveling beam */}
              <polygon points="960,575 918,675 1002,675" fill="#172b52" stroke={C.gold} strokeWidth={3} />
              <g transform={`translate(960, 565) rotate(${tiltAngle})`}>
                <line x1={-245} y1={0} x2={245} y2={0} stroke={C.gold} strokeWidth={8} strokeLinecap="round" style={{ filter: svgGlow(C.gold, 8) }} />
                <line x1={-245} y1={-16} x2={-245} y2={16} stroke={C.gold} strokeWidth={4} strokeLinecap="round" />
                <line x1={245} y1={-16} x2={245} y2={16} stroke={C.gold} strokeWidth={4} strokeLinecap="round" />
                <circle cx={0} cy={0} r={18} fill={C.gold} stroke="#ffffff" strokeWidth={2.5} />
              </g>

              {/* Left Pan: New Capture Rate */}
              <g opacity={0.6 + capGlow * 0.4}>
                <rect
                  x={155}
                  y={325}
                  width={560}
                  height={400}
                  rx={26}
                  fill="#081229"
                  fillOpacity={0.94}
                  stroke="#b88cff"
                  strokeWidth={3.5}
                />
                <text x={435} y={390} textAnchor="middle" fontFamily={MONO} fontSize={24} fontWeight={900} fill="#cfaeff">
                  SOLAR CAPTURE RATE
                </text>
                <text x={435} y={428} textAnchor="middle" fontFamily={MONO} fontSize={18} fontWeight={700} fill={C.dim}>
                  NEW WIMPs PULLED IN FROM SPACE
                </text>
                <circle cx={535} cy={565} r={74} fill="#ffb84d" fillOpacity={0.22} stroke={C.gold} strokeWidth={3} />
                {[0, 1, 2].map((i) => {
                  const px = 215 + ((frame * 4.8 + i * 95) % 275);
                  return <circle key={i} cx={px} cy={530 + i * 35} r={11} fill="#d4b3ff" style={{ filter: svgGlow("#9d5cff", 8) }} />;
                })}
                <BadgeBox x={435} y={672} text="+1 NEW PAIR CAUGHT" color="#d4b3ff" fontSize={19} />
              </g>

              {/* Equals Sign Center Badge */}
              <circle cx={960} cy={465} r={54} fill="#061226" stroke={C.green} strokeWidth={3.5} style={{ filter: svgGlow(C.green, 10) }} />
              <text x={960} y={488} textAnchor="middle" fontFamily={INTER} fontSize={68} fontWeight={900} fill={C.green}>=</text>

              {/* Right Pan: Pair Destruction Rate */}
              <g opacity={0.6 + destGlow * 0.4}>
                <rect
                  x={1205}
                  y={325}
                  width={560}
                  height={400}
                  rx={26}
                  fill="#061626"
                  fillOpacity={0.94}
                  stroke={C.cyan}
                  strokeWidth={3.5}
                />
                <text x={1485} y={390} textAnchor="middle" fontFamily={MONO} fontSize={24} fontWeight={900} fill={C.cyan}>
                  CORE DESTRUCTION RATE
                </text>
                <text x={1485} y={428} textAnchor="middle" fontFamily={MONO} fontSize={18} fontWeight={700} fill={C.dim}>
                  TRAPPED PAIRS ANNIHILATING
                </text>
                {[0, 1].map((i) => {
                  const phase = (frame * 0.045) % 1;
                  const dist = (1 - phase) * 115;
                  return (
                    <circle
                      key={i}
                      cx={1485 + (i === 0 ? -dist : dist)}
                      cy={565}
                      r={14}
                      fill={C.cyan}
                      stroke="#ffffff"
                      strokeWidth={2}
                    />
                  );
                })}
                <circle
                  cx={1485}
                  cy={565}
                  r={18 + ((frame * 0.045) % 1) * 44}
                  fill="none"
                  stroke={C.gold}
                  strokeWidth={3}
                  opacity={1 - ((frame * 0.045) % 1)}
                />
                <BadgeBox x={1485} y={672} text="-1 PAIR ANNIHILATED" color={C.cyan} fontSize={19} />
              </g>

              {/* Golden fuel bridge connecting Capture -> Annihilation */}
              {frame >= fEveryPair - 10 && (
                <g opacity={bridgeOp}>
                  <path
                    d="M 435,315 Q 960,175 1485,315"
                    fill="none"
                    stroke={C.gold}
                    strokeWidth={4.5}
                    strokeDasharray="16 10"
                    strokeDashoffset={-frame * 6}
                    style={{ filter: svgGlow(C.gold, 8) }}
                  />
                  <BadgeBox x={960} y={845} text="CAPTURE FUELS ANNIHILATION IN PERFECT LOCKSTEP" color={C.green} fontSize={22} icon="check" />
                </g>
              )}
            </svg>
          );
        })()}
      </StageBeat>

      {/* ===================== BEAT 7: Skeptic Objection — Point a Telescope at the Sun? NO! ===================== */}
      <StageBeat frame={frame} from={fWaitQ - 4} to={fPinballRoom + 6}>
        {(() => {
          const corePop = ramp(frame, fExploding - 10, fExploding + 10);
          const scanBeam = ramp(frame, fTelescope - 10, fTelescope + 14);
          const extraOp = ramp(frame, fExtraLight - 10, fExtraLight + 10);
          const noSlam = ramp(frame, fNoWhy - 6, fNoWhy + 10);
          return (
            <div style={{ position: "absolute", inset: 0 }}>
              <KineticIllustration
                src="solardarkmatter/media/ch2-telescope-sun.jpg"
                progress={ramp(frame, fWaitQ - 4, fPinballRoom + 6, 0, 1)}
                zoomFrom={1.06}
                zoomTo={1.2}
                panXFrom={18}
                panXTo={-18}
                tintOpacity={0.22}
              />
              <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{ position: "absolute", inset: 0 }}>
                <defs>
                  <clipPath id="ch2v3_tel_sun">
                    <circle cx={355} cy={355} r={126} />
                  </clipPath>
                </defs>

                <BadgeBox
                  x={960}
                  y={94}
                  text={
                    frame < fNoWhy - 6
                      ? "WAIT · WOULDN'T A TELESCOPE SEE THAT EXTRA LIGHT OR HEAT?"
                      : "NO · ZERO EXTRA LIGHT ESCAPES TO THE SURFACE"
                  }
                  color={frame < fNoWhy - 6 ? C.gold : C.red}
                  fontSize={22}
                  icon={frame < fNoWhy - 6 ? undefined : "cross"}
                />

                {/* Upper-left Solar Core Explosion Inset */}
                {frame >= fExploding - 10 && (
                  <g opacity={corePop}>
                    <rect x={165} y={185} width={380} height={380} rx={24} fill="#071024" fillOpacity={0.92} stroke={C.gold} strokeWidth={3} />
                    <image
                      href={staticFile("solardarkmatter/media/sun-sdo.jpg")}
                      x={355 - 142}
                      y={355 - 142}
                      width={284}
                      height={284}
                      preserveAspectRatio="xMidYMid slice"
                      clipPath="url(#ch2v3_tel_sun)"
                    />
                    <circle
                      cx={355}
                      cy={355}
                      r={24 + ((frame * 1.4) % 45)}
                      fill="none"
                      stroke={C.cyan}
                      strokeWidth={3}
                      opacity={1 - ((frame * 1.4) % 45) / 45}
                    />
                    <text x={355} y={534} textAnchor="middle" fontFamily={MONO} fontSize={19} fontWeight={900} fill={C.gold}>
                      EXPLODING IN CORE
                    </text>
                  </g>
                )}

                {/* Sightline scanning from telescope aperture toward sky flare */}
                {frame >= fTelescope - 10 && (
                  <g opacity={scanBeam}>
                    <line
                      x1={925}
                      y1={235}
                      x2={640}
                      y2={420}
                      stroke={frame >= fNoWhy - 6 ? C.red : C.cyan}
                      strokeWidth={4.5}
                      strokeDasharray="14 8"
                      strokeDashoffset={-frame * 6}
                    />
                    <circle
                      cx={760}
                      cy={342}
                      r={52}
                      fill="none"
                      stroke={frame >= fNoWhy - 6 ? C.red : C.cyan}
                      strokeWidth={3}
                    />
                  </g>
                )}

                {/* Right-bottom Optical Light/Heat Meter */}
                {frame >= fExtraLight - 10 && (
                  <g opacity={extraOp}>
                    <rect x={1325} y={565} width={455} height={250} rx={22} fill="#061024" fillOpacity={0.94} stroke={frame >= fNoWhy - 6 ? C.red : C.cyan} strokeWidth={3} />
                    <text x={1552} y={625} textAnchor="middle" fontFamily={MONO} fontSize={20} fontWeight={900} fill={C.white}>
                      SURFACE LIGHT / HEAT
                    </text>
                    <rect x={1375} y={662} width={355} height={36} rx={18} fill="#0d1e3e" stroke="#47669e" strokeWidth={2} />
                    <rect
                      x={1378}
                      y={666}
                      width={frame < fNoWhy - 6 ? 240 : 12}
                      height={28}
                      rx={14}
                      fill={frame < fNoWhy - 6 ? C.gold : C.red}
                    />
                    <text x={1552} y={760} textAnchor="middle" fontFamily={MONO} fontSize={22} fontWeight={900} fill={frame < fNoWhy - 6 ? C.gold : C.red}>
                      {frame < fNoWhy - 6 ? "+ EXTRA SIGNAL?" : "0.00% VISIBLE CHANGE"}
                    </text>
                  </g>
                )}

                {/* Bold Red Cross slamming over sightline */}
                {frame >= fNoWhy - 6 && (
                  <g opacity={noSlam}>
                    <SvgCross x={760} y={342} size={115} color={C.red} />
                    <BadgeBox x={960} y={932} text="ALL LIGHT IS BURIED DEEP INSIDE THE STAR" color={C.red} fontSize={23} icon="cross" />
                  </g>
                )}
              </svg>
            </div>
          );
        })()}
      </StageBeat>

      {/* ===================== BEAT 8: Wall-to-Wall Steel Pinball Bumpers (< 1mm, Ricochet Billions of Times) ===================== */}
      <StageBeat frame={frame} from={fPinballRoom - 4} to={fSunCorePlasma + 6}>
        {(() => {
          const caliperOp = ramp(frame, fMillimeter - 10, fMillimeter + 10);
          const launchT = ramp(frame, fFireBall - 6, fSmacks + 2, 0, 1);
          const bounceProg = clamp01(ramp(frame, fSmacks - 4, fSunCorePlasma - 6));

          // Multi-segment bumper coordinates inside central arena (380..1540, 250..820)
          const pathNodes: [number, number][] = [
            [240, 535],
            [620, 535], // Smack #1 right on fSmacks
            [860, 345], // Ricochet sideways #2
            [1110, 690],
            [745, 745],
            [1320, 415],
            [925, 290],
            [1410, 645],
            [640, 385],
            [1190, 770],
            [960, 495],
            [1495, 340],
            [815, 625],
            [1280, 540],
          ];
          const pathIdx = Math.min(pathNodes.length - 2, Math.floor(bounceProg * (pathNodes.length - 2)) + 1);
          const segT = (bounceProg * (pathNodes.length - 2)) % 1;

          let bx = 240 + launchT * 380;
          let by = 535;
          let activeD = `M 240,535 L ${bx.toFixed(1)},535`;
          if (frame >= fSmacks - 4) {
            const pts: string[] = [`M ${pathNodes[0][0]},${pathNodes[0][1]}`];
            for (let k = 1; k <= pathIdx; k++) {
              pts.push(`L ${pathNodes[k][0]},${pathNodes[k][1]}`);
            }
            const [p0x, p0y] = pathNodes[pathIdx];
            const [p1x, p1y] = pathNodes[pathIdx + 1];
            bx = p0x + (p1x - p0x) * segT;
            by = p0y + (p1y - p0y) * segT;
            pts.push(`L ${bx.toFixed(1)},${by.toFixed(1)}`);
            activeD = pts.join(" ");
          }
          const billionsMode = frame >= fBillionsTimes - 8;
          return (
            <div style={{ position: "absolute", inset: 0 }}>
              <KineticIllustration
                src="solardarkmatter/media/ch2-pinball-bumper-room.jpg"
                progress={ramp(frame, fPinballRoom - 4, fSunCorePlasma + 6, 0, 1)}
                zoomFrom={1.04}
                zoomTo={1.22}
                panYFrom={14}
                panYTo={-14}
                tintOpacity={0.24}
              />
              <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{ position: "absolute", inset: 0 }}>
                <BadgeBox
                  x={960}
                  y={94}
                  text={
                    frame < fFireBall - 8
                      ? "WALL-TO-WALL SOLID STEEL PINBALL BUMPERS · < 1 mm GAP"
                      : frame < fSmacks - 6
                        ? "FIRE A GLOWING BALL INTO THE MIDDLE"
                        : frame < fBillionsTimes - 8
                          ? "SMACKS A BUMPER -> RICOCHETS SIDEWAYS INSTANTLY"
                          : "REPEATS BILLIONS ON BILLIONS OF TIMES"
                  }
                  color={C.gold}
                  fontSize={22}
                />

                {/* Highlighted bumper targets matched to bounce nodes */}
                {frame >= fSteelBumpers - 10 &&
                  pathNodes.slice(1).map(([nx, ny], idx) => (
                    <g key={idx} transform={`translate(${nx}, ${ny})`} opacity={ramp(frame, fSteelBumpers - 10, fSteelBumpers + 10) * 0.92}>
                      <circle r={34} fill="#182a4a" fillOpacity={0.82} stroke="#8bb5f8" strokeWidth={2.5} />
                      <circle r={15} fill="#0e1930" stroke={C.gold} strokeWidth={2} />
                    </g>
                  ))}

                {/* Macro < 1mm caliper bracket */}
                {frame >= fMillimeter - 10 && frame < fSmacks + 20 && (
                  <g opacity={caliperOp * (1 - clamp01(ramp(frame, fSmacks, fSmacks + 20)))}>
                    <rect x={715} y={470} width={310} height={135} rx={16} fill="#050d20" fillOpacity={0.92} stroke={C.cyan} strokeWidth={2.5} />
                    <line x1={820} y1={520} x2={920} y2={520} stroke={C.cyan} strokeWidth={3} />
                    <line x1={820} y1={506} x2={820} y2={534} stroke={C.cyan} strokeWidth={3} />
                    <line x1={920} y1={506} x2={920} y2={534} stroke={C.cyan} strokeWidth={3} />
                    <text x={870} y={576} textAnchor="middle" fontFamily={MONO} fontSize={22} fontWeight={900} fill={C.cyan}>
                      &lt; 1 mm GAP
                    </text>
                  </g>
                )}

                {/* Glowing Ball + Golden Ricochet Trail */}
                {frame >= fFireBall - 8 && (
                  <g>
                    <path
                      d={activeD}
                      fill="none"
                      stroke={C.gold}
                      strokeWidth={4.5}
                      strokeLinejoin="round"
                      style={{ filter: svgGlow(C.gold, 10) }}
                    />
                    {frame >= fSmacks - 4 && (
                      <circle
                        cx={pathNodes[1][0]}
                        cy={pathNodes[1][1]}
                        r={42 + ramp(frame, fSmacks - 4, fSmacks + 18, 0, 55)}
                        fill="none"
                        stroke={C.gold}
                        strokeWidth={4}
                        opacity={1 - clamp01(ramp(frame, fSmacks, fSmacks + 18))}
                      />
                    )}
                    <circle cx={bx} cy={by} r={16} fill="#ffffff" stroke={C.gold} strokeWidth={4} style={{ filter: svgGlow(C.gold, 16) }} />
                  </g>
                )}

                {/* Live bounce counter card */}
                {frame >= fSmacks - 4 && (
                  <g>
                    <rect x={1440} y={845} width={365} height={110} rx={20} fill="#071126" fillOpacity={0.95} stroke={C.gold} strokeWidth={2.5} />
                    <text x={1622} y={888} textAnchor="middle" fontFamily={MONO} fontSize={17} fontWeight={800} fill={C.dim}>
                      COLLISION COUNT
                    </text>
                    <text x={1622} y={934} textAnchor="middle" fontFamily={INTER} fontSize={34} fontWeight={900} fill={C.gold}>
                      {billionsMode ? (
                        <>
                          10<tspan dy="-10" fontSize={20}>20</tspan>+ BOUNCES
                        </>
                      ) : (
                        `${Math.max(1, pathIdx)} RICOCHETS`
                      )}
                    </text>
                  </g>
                )}
              </svg>
            </div>
          );
        })()}
      </StageBeat>

      {/* ===================== BEAT 9: Solar Core Plasma (150x Water Density, 15M C -> Swallowed into Heat) ===================== */}
      <StageBeat frame={frame} from={fSunCorePlasma - 4} to={fHundredK + 6}>
        {(() => {
          const densPct = ramp(frame, fDensity150 - 8, fDensity150 + 24, 0, 1);
          const tempPct = ramp(frame, fTemp15M - 8, fTemp15M + 22, 0, 1);
          const swallowT = ramp(frame, fSwallowed - 8, fScrambled + 16, 0, 1);
          const scramOp = ramp(frame, fScrambled - 8, fScrambled + 12);
          return (
            <div style={{ position: "absolute", inset: 0 }}>
              <KineticIllustration
                src="solardarkmatter/media/ch2-solar-core-furnace.jpg"
                progress={ramp(frame, fSunCorePlasma - 4, fHundredK + 6, 0, 1)}
                zoomFrom={1.06}
                zoomTo={1.26}
                tintOpacity={0.25}
              />
              <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{ position: "absolute", inset: 0 }}>
                <BadgeBox
                  x={960}
                  y={94}
                  text={
                    frame < fSwallowed - 8
                      ? "CORE OF THE SUN · CRUSHING PLASMA MATRIX"
                      : "ANY FLASH OF LIGHT IS SWALLOWED & SCRAMBLED INTO HEAT"
                  }
                  color={frame < fSwallowed - 8 ? C.gold : C.red}
                  fontSize={22}
                  icon={frame < fSwallowed - 8 ? undefined : "cross"}
                />

                {/* Left Telemetry: 150x Density of Liquid Water */}
                <g opacity={0.4 + densPct * 0.6}>
                  <rect x={95} y={320} width={480} height={370} rx={24} fill="#081124" fillOpacity={0.93} stroke={C.cyan} strokeWidth={3} />
                  <text x={335} y={385} textAnchor="middle" fontFamily={MONO} fontSize={21} fontWeight={900} fill={C.cyan}>
                    PLASMA DENSITY
                  </text>
                  <text x={335} y={482} textAnchor="middle" fontFamily={INTER} fontSize={74} fontWeight={900} fill={C.white}>
                    {Math.max(1, Math.round(densPct * 150))}×
                  </text>
                  <text x={335} y={534} textAnchor="middle" fontFamily={MONO} fontSize={22} fontWeight={800} fill={C.gold}>
                    LIQUID WATER DENSITY
                  </text>
                  <rect x={145} y={580} width={380} height={26} rx={13} fill="#0e1e3d" />
                  <rect x={145} y={580} width={Math.max(18, densPct * 380)} height={26} rx={13} fill={C.cyan} />
                  <text x={335} y={646} textAnchor="middle" fontFamily={MONO} fontSize={18} fontWeight={700} fill={C.dim}>
                    ~150 g/cm<tspan dy="-6" fontSize={13}>3</tspan> SQUEEZED CORE
                  </text>
                </g>

                {/* Right Telemetry: 15,000,000 C */}
                <g opacity={0.4 + tempPct * 0.6}>
                  <rect x={1345} y={320} width={480} height={370} rx={24} fill="#1b0a12" fillOpacity={0.93} stroke={C.red} strokeWidth={3} />
                  <text x={1585} y={385} textAnchor="middle" fontFamily={MONO} fontSize={21} fontWeight={900} fill={C.red}>
                    CORE TEMPERATURE
                  </text>
                  <text x={1585} y={482} textAnchor="middle" fontFamily={INTER} fontSize={60} fontWeight={900} fill={C.gold}>
                    {Math.max(1, Math.round(tempPct * 15))}M °C
                  </text>
                  <text x={1585} y={534} textAnchor="middle" fontFamily={MONO} fontSize={20} fontWeight={800} fill={C.white}>
                    FIFTEEN MILLION DEGREES
                  </text>
                  <rect x={1395} y={580} width={380} height={26} rx={13} fill="#2e1218" />
                  <rect x={1395} y={580} width={Math.max(18, tempPct * 380)} height={26} rx={13} fill={C.red} />
                  <text x={1585} y={646} textAnchor="middle" fontFamily={MONO} fontSize={18} fontWeight={700} fill={C.dim}>
                    RELENTLESS THERMAL BATH
                  </text>
                </g>

                {/* Center Dense Ion Grid absorbing flash + electron */}
                <g>
                  {Array.from({ length: 5 }).map((_, col) =>
                    Array.from({ length: 4 }).map((__, row) => (
                      <circle
                        key={`${col}_${row}`}
                        cx={720 + col * 120 + Math.sin(frame * 0.25 + row) * 4}
                        cy={360 + row * 120 + Math.cos(frame * 0.22 + col) * 4}
                        r={20}
                        fill="#ffaa33"
                        fillOpacity={0.35}
                        stroke={C.gold}
                        strokeWidth={2}
                      />
                    )),
                  )}
                  {frame >= fSwallowed - 8 && (
                    <g>
                      <circle
                        cx={960 + Math.sin(swallowT * Math.PI * 3) * 58 * (1 - swallowT)}
                        cy={540 - Math.cos(swallowT * Math.PI * 2) * 32 * (1 - swallowT)}
                        r={18 * (1 - swallowT * 0.6)}
                        fill={C.cyan}
                        style={{ filter: svgGlow(C.cyan, 14) }}
                      />
                      <circle
                        cx={960}
                        cy={540}
                        r={35 + scramOp * 165}
                        fill="#ff6b2b"
                        fillOpacity={0.28 * scramOp}
                        stroke={C.red}
                        strokeWidth={3}
                        strokeDasharray="10 8"
                      />
                    </g>
                  )}
                </g>

                {frame >= fScrambled - 8 && (
                  <BadgeBox
                    x={960}
                    y={870}
                    text="SWALLOWED INSTANTLY -> SCRAMBLED INTO ORDINARY HEAT"
                    color={C.red}
                    fontSize={22}
                    icon="cross"
                    alpha={scramOp}
                  />
                )}
              </svg>
            </div>
          );
        })()}
      </StageBeat>

      {/* ===================== BEAT 10: Sunlight ~100,000-Year Random Walk -> One Extraordinary Exception ===================== */}
      <StageBeat frame={frame} from={fHundredK - 4} to={fNeutrinos + 6}>
        {(() => {
          const walkFrac = clamp01(ramp(frame, fHundredK, fErasing + 16));
          const years = Math.round(walkFrac * 100) * 1000;
          const eraseOp = ramp(frame, fErasing - 8, fErasing + 10);
          const lockOp = ramp(frame, fTrappedWalls - 8, fTrappedWalls + 10);
          const excOp = ramp(frame, fOneException - 8, fOneException + 12);

          // Erratic staggered random walk inside sun disc centered at (575, 555)
          const rw: [number, number][] = [
            [575, 555],
            [603, 533],
            [584, 496],
            [632, 514],
            [612, 462],
            [548, 488],
            [522, 434],
            [474, 476],
            [510, 568],
            [452, 608],
            [544, 636],
            [495, 698],
            [588, 672],
            [652, 624],
            [698, 686],
            [746, 610],
            [704, 526],
            [775, 488],
            [732, 405],
            [650, 368],
            [584, 315],
            [502, 355],
            [426, 398],
            [368, 496],
            [386, 588],
            [435, 692],
            [545, 768],
            [692, 745],
            [795, 655],
            [855, 530],
          ];
          const activePts = Math.max(2, Math.floor(walkFrac * (rw.length - 1)) + 1);
          const rwD = rw
            .slice(0, activePts)
            .map(([px, py], idx) => `${idx === 0 ? "M" : "L"} ${px.toFixed(1)},${py.toFixed(1)}`)
            .join(" ");

          return (
            <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{ position: "absolute", inset: 0 }}>
              <defs>
                <clipPath id="ch2v3_rw_sun">
                  <circle cx={575} cy={555} r={305} />
                </clipPath>
              </defs>

              <BadgeBox
                x={960}
                y={94}
                text={
                  frame < fTrappedWalls - 8
                    ? "ORDINARY SUNLIGHT · STAGGERS ~100,000 YEARS OUTWARD"
                    : frame < fOneException - 8
                      ? "TRAPPED BEHIND THE WALLS OF THE STAR"
                      : "WITH ONE EXTRAORDINARY EXCEPTION..."
                }
                color={frame < fOneException - 8 ? C.gold : C.cyan}
                fontSize={22}
                icon={frame >= fTrappedWalls - 8 && frame < fOneException - 8 ? "lock" : undefined}
              />

              {/* Left Solar Disc with Random Walk */}
              <image
                href={staticFile("solardarkmatter/media/sun-sdo.jpg")}
                x={575 - 342}
                y={555 - 342}
                width={684}
                height={684}
                preserveAspectRatio="xMidYMid slice"
                clipPath="url(#ch2v3_rw_sun)"
                opacity={frame >= fOneException - 6 ? 1 - excOp * 0.45 : 0.92}
              />
              <circle cx={575} cy={555} r={308} fill="none" stroke={frame >= fTrappedWalls - 8 ? C.red : C.gold} strokeWidth={frame >= fTrappedWalls - 8 ? 6 : 3} />
              <path d={rwD} fill="none" stroke="#fff3a8" strokeWidth={3.5} strokeLinejoin="round" style={{ filter: svgGlow(C.gold, 8) }} />

              {/* Bright Electric Cyan Exception Spark in Center */}
              {frame >= fOneException - 8 && (
                <g opacity={excOp}>
                  <circle cx={575} cy={555} r={22 + ((frame * 2.2) % 68)} fill="none" stroke={C.cyan} strokeWidth={4} opacity={1 - ((frame * 2.2) % 68) / 68} />
                  <circle cx={575} cy={555} r={20} fill={C.cyan} stroke="#ffffff" strokeWidth={4} style={{ filter: svgGlow(C.cyan, 18) }} />
                </g>
              )}

              {/* Right Telemetry Stack */}
              <g>
                {/* Card 1: 100,000 Years Counter */}
                <rect x={1015} y={245} width={760} height={195} rx={24} fill="#081228" fillOpacity={0.94} stroke={C.gold} strokeWidth={3} />
                <text x={1395} y={302} textAnchor="middle" fontFamily={MONO} fontSize={20} fontWeight={900} fill={C.gold}>
                  ORDINARY PHOTON RANDOM WALK
                </text>
                <text x={1395} y={392} textAnchor="middle" fontFamily={INTER} fontSize={70} fontWeight={900} fill={C.white}>
                  ~{years.toLocaleString()} YEARS
                </text>

                {/* Card 2: Origin Erased */}
                <g opacity={0.2 + eraseOp * 0.8}>
                  <rect x={1015} y={472} width={760} height={145} rx={22} fill="#140919" fillOpacity={0.94} stroke={C.red} strokeWidth={2.5} />
                  <SvgCross x={1100} y={544} size={42} color={C.red} />
                  <text x={1415} y={536} textAnchor="middle" fontFamily={INTER} fontSize={29} fontWeight={900} fill={C.red}>
                    EVERY TRACE OF ORIGIN ERASED
                  </text>
                  <text x={1415} y={580} textAnchor="middle" fontFamily={MONO} fontSize={18} fontWeight={700} fill={C.white}>
                    NO DIRECTIONAL MEMORY REACHES EARTH
                  </text>
                </g>

                {/* Card 3: Locked Behind Star Walls vs One Exception */}
                <g opacity={0.18 + Math.max(lockOp, excOp) * 0.82}>
                  <rect
                    x={1015}
                    y={648}
                    width={760}
                    height={195}
                    rx={24}
                    fill={frame >= fOneException - 8 ? "#061b28" : "#120a18"}
                    fillOpacity={0.95}
                    stroke={frame >= fOneException - 8 ? C.cyan : C.red}
                    strokeWidth={3.5}
                  />
                  {frame < fOneException - 8 ? (
                    <>
                      <SvgLock x={1100} y={746} size={44} color={C.red} />
                      <text x={1420} y={736} textAnchor="middle" fontFamily={INTER} fontSize={30} fontWeight={900} fill={C.white}>
                        LIGHT · ELECTRONS · QUARKS
                      </text>
                      <text x={1420} y={782} textAnchor="middle" fontFamily={MONO} fontSize={20} fontWeight={800} fill={C.red}>
                        ALL LOCKED INSIDE STELLAR WALLS
                      </text>
                    </>
                  ) : (
                    <>
                      <SvgArrow x1={1060} y1={746} x2={1155} y2={746} color={C.cyan} width={5} head={14} />
                      <text x={1445} y={736} textAnchor="middle" fontFamily={INTER} fontSize={32} fontWeight={900} fill={C.cyan}>
                        ONE EXTRAORDINARY EXCEPTION
                      </text>
                      <text x={1445} y={784} textAnchor="middle" fontFamily={MONO} fontSize={19} fontWeight={800} fill={C.white}>
                        ESCAPES STRAIGHT OUT OF THE CORE
                      </text>
                    </>
                  )}
                </g>
              </g>
            </svg>
          );
        })()}
      </StageBeat>

      {/* ===================== BEAT 11: NEUTRINOS -> Unstable Product Decay Release ===================== */}
      <StageBeat frame={frame} from={fNeutrinos - 4} to={fZeroCharge + 6}>
        {(() => {
          const heroShrink = ramp(frame, fDecayRelease - 8, fDecayRelease + 16, 0, 1);
          const heroY = 540 - heroShrink * 375;
          const heroScale = 1.05 - heroShrink * 0.56;
          const chainOp = ramp(frame, fDecayRelease - 4, fDecayRelease + 14);
          const nuShoot = ramp(frame, fHighEnergyNu - 10, fHighEnergyNu + 14);
          return (
            <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{ position: "absolute", inset: 0 }}>
              <defs>
                <radialGradient id="ch2v3_nu_flash" gradientUnits="userSpaceOnUse" cx={960} cy={540} r={460}>
                  <stop offset="0%" stopColor={C.cyan} stopOpacity={0.34} />
                  <stop offset="60%" stopColor="#093052" stopOpacity={0.14} />
                  <stop offset="100%" stopColor="#050a18" stopOpacity={0} />
                </radialGradient>
              </defs>

              <circle cx={960} cy={540} r={450} fill="url(#ch2v3_nu_flash)" opacity={1 - heroShrink * 0.65} />

              {/* Hero Title gliding to top on fDecayRelease */}
              <g transform={`translate(960, ${heroY}) scale(${heroScale})`}>
                <text
                  x={0}
                  y={28}
                  textAnchor="middle"
                  fontFamily={INTER}
                  fontSize={124}
                  fontWeight={900}
                  letterSpacing={8}
                  fill={C.cyan}
                  style={{ filter: svgGlow(C.cyan, 16) }}
                >
                  NEUTRINOS
                </text>
              </g>

              {/* 3-Stage Decay Chain */}
              {frame >= fDecayRelease - 6 && (
                <g opacity={chainOp}>
                  <BadgeBox x={960} y={265} text="UNSTABLE ANNIHILATION PRODUCTS DECAY DIRECTLY INTO NEUTRINOS" color={C.cyan} fontSize={21} />

                  {/* Box 1: WIMP + WIMP */}
                  <rect x={155} y={420} width={410} height={290} rx={24} fill="#100926" fillOpacity={0.94} stroke="#b687ff" strokeWidth={3} />
                  <circle cx={305} cy={530} r={24} fill="#b687ff" />
                  <circle cx={415} cy={530} r={24} fill="#b687ff" />
                  <text x={360} y={625} textAnchor="middle" fontFamily={INTER} fontSize={28} fontWeight={900} fill={C.white}>
                    WIMP COLLISION
                  </text>
                  <text x={360} y={668} textAnchor="middle" fontFamily={MONO} fontSize={18} fontWeight={700} fill="#cfaeff">
                    MASS TO ENERGY
                  </text>

                  <SvgArrow x1={585} y1={565} x2={690} y2={565} color={C.gold} width={5} head={14} />

                  {/* Box 2: Unstable Heavy Product */}
                  <rect x={710} y={420} width={455} height={290} rx={24} fill="#1b0a18" fillOpacity={0.94} stroke={C.red} strokeWidth={3} />
                  <circle cx={937} cy={530} r={34} fill={C.red} stroke="#ffffff" strokeWidth={2.5} style={{ filter: svgGlow(C.red, 10) }} />
                  <text x={937} y={625} textAnchor="middle" fontFamily={INTER} fontSize={27} fontWeight={900} fill={C.red}>
                    UNSTABLE PRODUCT
                  </text>
                  <text x={937} y={668} textAnchor="middle" fontFamily={MONO} fontSize={18} fontWeight={700} fill={C.white}>
                    INSTANT DECAY
                  </text>

                  <SvgArrow x1={1185} y1={565} x2={1290} y2={565} color={C.cyan} width={5} head={14} />

                  {/* Box 3: High-Energy Neutrino */}
                  <g opacity={0.28 + nuShoot * 0.72}>
                    <rect x={1310} y={420} width={465} height={290} rx={24} fill="#051b2c" fillOpacity={0.95} stroke={C.cyan} strokeWidth={4} style={{ filter: svgGlow(C.cyan, 12) }} />
                    <line x1={1375} y1={530} x2={1710} y2={530} stroke={C.cyan} strokeWidth={6} strokeDasharray="18 8" strokeDashoffset={-frame * 12} />
                    <circle cx={1542} cy={530} r={22} fill="#ffffff" stroke={C.cyan} strokeWidth={4} style={{ filter: svgGlow(C.cyan, 14) }} />
                    <text x={1542} y={625} textAnchor="middle" fontFamily={INTER} fontSize={27} fontWeight={900} fill={C.cyan}>
                      HIGH-ENERGY NEUTRINO
                    </text>
                    <text x={1542} y={668} textAnchor="middle" fontFamily={MONO} fontSize={18} fontWeight={800} fill={C.green}>
                      UNSTOPPABLE ESCAPEE
                    </text>
                  </g>
                </g>
              )}
            </svg>
          );
        })()}
      </StageBeat>

      {/* ===================== BEAT 12: Zero Electric Charge + No Strong Force -> Ghost Walk Through Steel Walls ===================== */}
      <StageBeat frame={frame} from={fZeroCharge - 4} to={fToNeutrino + 6}>
        {(() => {
          const chargeOp = ramp(frame, fZeroCharge - 8, fZeroCharge + 10);
          const strongOp = ramp(frame, fStrongForce - 8, fStrongForce + 10);
          const ghostPhase = ramp(frame, fStrongForce - 4, fGhostsWalk + 12, 0, 1);
          const beamX = 160 + ramp(frame, fGhostsWalk - 8, fToNeutrino, 0, 1600);
          const roomAlpha = 0.85 - ghostPhase * 0.67;
          return (
            <div style={{ position: "absolute", inset: 0 }}>
              <KineticIllustration
                src="solardarkmatter/media/ch2-pinball-bumper-room.jpg"
                alpha={roomAlpha}
                progress={ramp(frame, fZeroCharge - 4, fToNeutrino + 6, 0, 1)}
                zoomFrom={1.06}
                zoomTo={1.18}
                tintOpacity={0.34}
              />
              <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{ position: "absolute", inset: 0 }}>
                {/* Zero Charge + Zero Strong Force Pills */}
                <BadgeBox x={520} y={120} text="ELECTRIC CHARGE: 0" color={C.cyan} fontSize={22} icon="check" alpha={chargeOp} />
                <BadgeBox x={1380} y={120} text="STRONG NUCLEAR FORCE: IGNORED" color={C.green} fontSize={22} icon="check" alpha={strongOp} />

                {/* Translucent wireframe bumpers showing physical walls become empty */}
                {Array.from({ length: 7 }).map((_, idx) => {
                  const wx = 330 + idx * 210;
                  return (
                    <g key={idx} transform={`translate(${wx}, 565)`}>
                      <circle
                        r={54}
                        fill="#10203a"
                        fillOpacity={0.18 + (1 - ghostPhase) * 0.55}
                        stroke={C.cyan}
                        strokeOpacity={0.38}
                        strokeWidth={2.5}
                        strokeDasharray="8 6"
                      />
                    </g>
                  );
                })}

                {/* Ghost Neutrino slicing DEAD STRAIGHT through center of all steel bumpers */}
                {frame >= fGhostsWalk - 10 && (
                  <g>
                    <line
                      x1={160}
                      y1={565}
                      x2={beamX}
                      y2={565}
                      stroke={C.cyan}
                      strokeWidth={7}
                      style={{ filter: svgGlow(C.cyan, 14) }}
                    />
                    <circle cx={beamX} cy={565} r={20} fill="#ffffff" stroke={C.cyan} strokeWidth={4} style={{ filter: svgGlow(C.cyan, 18) }} />
                    <BadgeBox x={960} y={910} text="LIKE GHOSTS WALKING STRAIGHT THROUGH EVERY WALL" color={C.green} fontSize={23} icon="check" />
                  </g>
                )}
              </svg>
            </div>
          );
        })()}
      </StageBeat>

      {/* ===================== BEAT 13: 1,400,000 km Sun Thickness -> Empty Glass Sphere ===================== */}
      <StageBeat frame={frame} from={fToNeutrino - 4} to={fSlicesOut + 6}>
        {(() => {
          const diamOp = ramp(frame, fDiam14M - 8, fDiam14M + 10);
          const glassFade = ramp(frame, fEmptyGlass - 10, fEmptyGlass + 14, 0, 1);
          const thruX = 320 + ramp(frame, fToNeutrino, fSlicesOut + 6, 0, 1280);
          return (
            <div style={{ position: "absolute", inset: 0 }}>
              {glassFade > 0.01 && (
                <KineticIllustration
                  src="solardarkmatter/media/ch2-glass-sun-sphere.jpg"
                  alpha={glassFade}
                  progress={ramp(frame, fEmptyGlass - 10, fSlicesOut + 6, 0, 1)}
                  zoomFrom={1.04}
                  zoomTo={1.15}
                  tintOpacity={0.14}
                />
              )}
              <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{ position: "absolute", inset: 0 }}>
                <defs>
                  <clipPath id="ch2v3_sun14m">
                    <circle cx={960} cy={535} r={275} />
                  </clipPath>
                </defs>

                <BadgeBox
                  x={960}
                  y={94}
                  text={
                    glassFade < 0.4
                      ? "1,400,000-KILOMETER THICKNESS OF THE SUN"
                      : "TO A NEUTRINO: COMPLETELY EMPTY GLASS"
                  }
                  color={glassFade < 0.4 ? C.gold : C.cyan}
                  fontSize={23}
                />

                {/* Solid Sun fading smoothly into the empty crystal glass sphere */}
                {glassFade < 0.99 && (
                  <image
                    href={staticFile("solardarkmatter/media/sun-sdo.jpg")}
                    x={960 - 308}
                    y={535 - 308}
                    width={616}
                    height={616}
                    preserveAspectRatio="xMidYMid slice"
                    clipPath="url(#ch2v3_sun14m)"
                    opacity={1 - glassFade}
                  />
                )}

                {/* 1.4 Million km caliper bar */}
                {frame >= fDiam14M - 10 && (
                  <g opacity={diamOp}>
                    <line x1={685} y1={855} x2={1235} y2={855} stroke={C.gold} strokeWidth={3.5} />
                    <line x1={685} y1={838} x2={685} y2={872} stroke={C.gold} strokeWidth={3.5} />
                    <line x1={1235} y1={838} x2={1235} y2={872} stroke={C.gold} strokeWidth={3.5} />
                    <BadgeBox x={960} y={918} text="1,400,000 km DIAMETER" color={C.gold} fontSize={22} />
                  </g>
                )}

                {/* Neutrino gliding effortlessly straight through */}
                <line x1={320} y1={535} x2={thruX} y2={535} stroke={C.cyan} strokeWidth={5} style={{ filter: svgGlow(C.cyan, 12) }} />
                <circle cx={thruX} cy={535} r={16} fill="#ffffff" stroke={C.cyan} strokeWidth={4} style={{ filter: svgGlow(C.cyan, 16) }} />
              </svg>
            </div>
          );
        })()}
      </StageBeat>

      {/* ===================== BEAT 14: Clears Sun Surface (~2s) -> Reaches Earth (8m 20s) Laser Pointer ===================== */}
      <StageBeat frame={frame} from={fSlicesOut - 4} to={cue.len + 40}>
        {(() => {
          const exitSunFrac = clamp01(ramp(frame, fSlicesOut - 4, fTwoSec + 8));
          const spaceFrac = clamp01(ramp(frame, fTwoSec + 6, fEarth8m20 + 6));
          const beamTipX =
            frame < fTwoSec + 6 ? 345 + exitSunFrac * 195 : 540 + spaceFrac * 1050;
          const backTraceOp = ramp(frame, fLaserBeam - 10, fLaserBeam + 12);
          return (
            <div style={{ position: "absolute", inset: 0 }}>
              <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{ position: "absolute", inset: 0 }}>
              <defs>
                <clipPath id="ch2v3_esc_sun">
                  <circle cx={345} cy={535} r={195} />
                </clipPath>
                <clipPath id="ch2v3_esc_earth">
                  <circle cx={1590} cy={535} r={100} />
                </clipPath>
              </defs>

              <BadgeBox x={960} y={94} text="RELATIVISTIC NEUTRINO BEAM · STRAIGHT FROM SOLAR CORE TO EARTH" color={C.cyan} fontSize={22} icon="check" />

              {/* Left: Real NASA Sun Disc with transparent core reticle */}
              <image
                href={staticFile("solardarkmatter/media/sun-sdo.jpg")}
                x={345 - 218}
                y={535 - 218}
                width={436}
                height={436}
                preserveAspectRatio="xMidYMid slice"
                clipPath="url(#ch2v3_esc_sun)"
                opacity={0.86}
              />
              <circle cx={345} cy={535} r={198} fill="none" stroke={C.gold} strokeWidth={3} />
              <circle cx={345} cy={535} r={34} fill="none" stroke={C.cyan} strokeWidth={3} />
              <circle cx={345} cy={535} r={12} fill="#ffffff" stroke={C.cyan} strokeWidth={3} style={{ filter: svgGlow(C.cyan, 14) }} />
              <text x={345} y={778} textAnchor="middle" fontFamily={MONO} fontSize={20} fontWeight={900} fill={C.gold}>
                SOLAR CORE ORIGIN
              </text>

              {/* Right: Real Photorealistic Earth Sphere */}
              <image
                href={staticFile("solardarkmatter/media/ch0-earth-space.jpg")}
                x={1590 - 100}
                y={535 - 100}
                width={200}
                height={200}
                preserveAspectRatio="xMidYMid slice"
                clipPath="url(#ch2v3_esc_earth)"
              />
              <circle cx={1590} cy={535} r={102} fill="none" stroke={C.cyan} strokeWidth={3.5} style={{ filter: svgGlow(C.cyan, 10) }} />
              <text x={1590} y={405} textAnchor="middle" fontFamily={MONO} fontSize={22} fontWeight={900} fill={C.white}>
                EARTH DETECTORS
              </text>

              {/* Active Neutrino Laser Trajectory */}
              <line
                x1={345}
                y1={535}
                x2={beamTipX}
                y2={535}
                stroke={C.cyan}
                strokeWidth={7}
                style={{ filter: svgGlow(C.cyan, 14) }}
              />
              <circle cx={beamTipX} cy={535} r={14} fill="#ffffff" stroke={C.cyan} strokeWidth={4} style={{ filter: svgGlow(C.cyan, 16) }} />

              {/* ~2 Seconds Surface Milestone */}
              {frame >= fTwoSec - 8 && (
                <g opacity={ramp(frame, fTwoSec - 8, fTwoSec + 10)}>
                  <path d="M 540,535 L 540,345 L 585,345" fill="none" stroke={C.green} strokeWidth={3} strokeDasharray="6 6" />
                  <BadgeBox x={875} y={345} text="CLEARS SUN SURFACE: ~2 SECONDS" color={C.green} fontSize={20} icon="check" />
                </g>
              )}

              {/* 8m 20s Earth Arrival Milestone */}
              {frame >= fEarth8m20 - 8 && (
                <g opacity={ramp(frame, fEarth8m20 - 8, fEarth8m20 + 10)}>
                  <circle cx={1590} cy={535} r={126} fill="none" stroke={C.gold} strokeWidth={3.5} strokeDasharray="10 8" />
                  <BadgeBox x={1155} y={695} text="REACHES EARTH: 8m 20s" color={C.gold} fontSize={20} />
                </g>
              )}

              {/* Reverse-trace laser pointer pointing straight back to dead center of the Sun */}
              {frame >= fLaserBeam - 10 && (
                <g opacity={backTraceOp}>
                  <SvgArrow x1={1460} y1={502} x2={405} y2={502} color={C.gold} width={4.5} head={14} dashed="16 8" />
                  <BadgeBox x={960} y={818} text="POINTS STRAIGHT BACK TO DEAD CENTER LIKE A LASER" color={C.cyan} fontSize={21} icon="check" />
                </g>
              )}
            </svg>
              <MinimalLabel
                x={960}
                y={925}
                text="A DIRECT LINE INTO THE CENTER OF OUR STAR"
                color={C.white}
                size={28}
                align="center"
                delay={fTwoSec}
              />
            </div>
          );
        })()}
      </StageBeat>
    </AbsoluteFill>
  );
};
