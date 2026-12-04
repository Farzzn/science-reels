import React from "react";
import { AbsoluteFill, Img, staticFile, useCurrentFrame } from "remotion";
import { C, INTER, MONO, svgGlow } from "../FiveHundredMileEmail/theme";
import { MinimalLabel } from "../CosmicSpeedLimit/ui";
import { makeSdmCue } from "./timing";
import {
  ArchivalPhotoFrame,
  BadgeBox,
  CalloutCard,
  FactModelPill,
  IceCubeDetectorBox,
  KineticIllustration,
  StageBeat,
  SvgArrow,
  SvgCheck,
  SvgCross,
  SvgLock,
  clamp01,
  fadeWindow,
  ramp,
} from "./visuals";

const cue = makeSdmCue("ch4");

const AnalogyPill: React.FC<{ x?: number; y?: number; alpha?: number }> = ({
  x = 960,
  y = 44,
  alpha = 1,
}) => {
  if (alpha <= 0.01) return null;
  const label = "VISUAL ANALOGY";
  const fontSize = 15;
  const w = Math.ceil(label.length * fontSize * 0.64) + 120;
  return (
    <g transform={`translate(${x}, ${y})`} opacity={clamp01(alpha)}>
      <rect
        x={-w / 2}
        y={-18}
        width={w}
        height={36}
        rx={18}
        fill="#040814"
        fillOpacity={0.92}
        stroke={C.gold}
        strokeWidth={2}
      />
      <circle cx={-w / 2 + 28} cy={0} r={4.5} fill={C.gold} />
      <text
        x={8}
        y={5}
        textAnchor="middle"
        fontFamily={MONO}
        fontSize={fontSize}
        fontWeight={800}
        letterSpacing={1.4}
        fill={C.gold}
      >
        {label}
      </text>
    </g>
  );
};

const CroppedSunDisc: React.FC<{
  cx: number;
  cy: number;
  r: number;
  clipId: string;
  strokeColor?: string;
  alpha?: number;
}> = ({ cx, cy, r, clipId, strokeColor = C.gold, alpha = 1 }) => {
  if (alpha <= 0.01) return null;
  // 1.12x overscale crops NASA bottom timestamp cleanly
  const rImg = r * 1.12;
  return (
    <g opacity={clamp01(alpha)}>
      <defs>
        <clipPath id={clipId}>
          <circle cx={cx} cy={cy} r={r} />
        </clipPath>
      </defs>
      <image
        href={staticFile("solardarkmatter/media/sun-sdo.jpg")}
        x={cx - rImg}
        y={cy - rImg}
        width={rImg * 2}
        height={rImg * 2}
        preserveAspectRatio="xMidYMid slice"
        clipPath={`url(#${clipId})`}
      />
      <circle
        cx={cx}
        cy={cy}
        r={r}
        fill="none"
        stroke={strokeColor}
        strokeWidth={3}
        style={{ filter: svgGlow(strokeColor, 8) }}
      />
    </g>
  );
};

const EmpireStateSilhouette: React.FC<{
  cx: number;
  yTop: number;
  totalH: number;
  color: string;
  alpha: number;
  label: string;
  depthLabel: string;
  sideAlpha?: number;
}> = ({
  cx,
  yTop,
  totalH,
  color,
  alpha,
  label,
  depthLabel,
  sideAlpha = 1,
}) => {
  if (alpha <= 0.01) return null;
  // Stepped art-deco proportions fitting cleanly into totalH
  const spireH = totalH * 0.2;
  const obsH = totalH * 0.12;
  const upperH = totalH * 0.24;
  const midH = totalH * 0.24;
  const baseH = totalH * 0.2;

  const yObs = yTop + spireH;
  const yUpper = yObs + obsH;
  const yMid = yUpper + upperH;
  const yBase = yMid + midH;
  const yBot = yTop + totalH;

  return (
    <g opacity={clamp01(alpha)}>
      {/* Spire needle */}
      <line
        x1={cx}
        y1={yTop}
        x2={cx}
        y2={yObs}
        stroke={color}
        strokeWidth={3.2}
      />
      <circle cx={cx} cy={yTop + 2} r={3.5} fill={C.white} />
      {/* Observatory cone */}
      <polygon
        points={`${cx - 10},${yUpper} ${cx - 5},${yObs + 2} ${cx + 5},${yObs + 2} ${cx + 10},${yUpper}`}
        fill="#0d2244"
        stroke={color}
        strokeWidth={1.8}
      />
      {/* Upper shaft */}
      <rect
        x={cx - 18}
        y={yUpper}
        width={36}
        height={upperH}
        fill="#10274c"
        stroke={color}
        strokeWidth={1.8}
      />
      {/* Mid setback */}
      <rect
        x={cx - 28}
        y={yMid}
        width={56}
        height={midH}
        fill="#0d2244"
        stroke={color}
        strokeWidth={1.8}
      />
      {/* Broad lower pedestal */}
      <rect
        x={cx - 42}
        y={yBase}
        width={84}
        height={baseH}
        fill="#0a1c3a"
        stroke={color}
        strokeWidth={2}
      />
      {/* Illuminated art-deco window verticals */}
      {[-8, 0, 8].map((dx) => (
        <line
          key={dx}
          x1={cx + dx}
          y1={yUpper + 4}
          x2={cx + dx}
          y2={yBot - 4}
          stroke={C.gold}
          strokeOpacity={0.55}
          strokeWidth={1.6}
          strokeDasharray="3 4"
        />
      ))}
      {/* Horizontal cumulative depth mark */}
      <line
        x1={cx + 54}
        y1={yBot}
        x2={cx + 165}
        y2={yBot}
        stroke={color}
        strokeWidth={1.4}
        strokeDasharray="4 4"
        opacity={0.7 * sideAlpha}
      />
      <text
        x={cx - 64}
        y={yTop + totalH * 0.62}
        textAnchor="end"
        fontFamily={MONO}
        fontSize={16}
        fontWeight={800}
        fill={color}
        opacity={sideAlpha}
      >
        {label}
      </text>
      <text
        x={cx + 175}
        y={yBot + 5}
        fontFamily={MONO}
        fontSize={15}
        fontWeight={700}
        fill={C.dim}
        opacity={sideAlpha}
      >
        {depthLabel}
      </text>
    </g>
  );
};

// Deterministic pseudo-random stars (ES2015 safe)
const CH4_STARS = Array.from({ length: 58 }).map((_, i) => ({
  x: ((i * 317 + 73) % 1860) + 30,
  y: ((i * 193 + 41) % 980) + 50,
  r: 0.8 + ((i * 17) % 10) * 0.14,
  o: 0.18 + ((i * 29) % 10) * 0.045,
}));

export const Chapter4IceCubeEarthShield: React.FC = () => {
  const frame = useCurrentFrame();

  // =========================================================================
  // Strictly monotonic sentence & clause cues (all pre-verified against words.json)
  // =========================================================================
  const cBuildTelescope = Math.max(20, cue("build a telescope", -0.25));
  const cBowlingNeutrino = Math.max(cBuildTelescope + 20, cue("bowling-ball neutrino", -0.25));
  const cHeartSun = Math.max(cBowlingNeutrino + 20, cue("heart of the Sun", -0.25));

  const b2Start = Math.max(cHeartSun + 20, cue("You go to the bottom", -0.15));
  const cBottomWorld = Math.max(b2Start + 12, cue("bottom of the world", -0.2));
  const cSouthPole = Math.max(cBottomWorld + 20, cue("South Pole Station", -0.25));
  const cThreeKm = Math.max(cSouthPole + 20, cue("three kilometers", -0.25));
  const cPitchDarkness = Math.max(cThreeKm + 20, cue("pitch darkness", -0.25));

  const b3Start = Math.max(cPitchDarkness + 20, cue("Starting with a pilot", -0.15));
  const cAmanda = Math.max(b3Start + 20, cue("AMANDA", -0.25));
  const cDec2010 = Math.max(cAmanda + 25, cue("December of twenty ten", -0.25));
  const cHalzen = Math.max(cDec2010 + 25, cue("Francis Halzen's", -0.25));
  const cHotWater = Math.max(cHalzen + 25, cue("hot-water drills", -0.25));
  const cEightySix = Math.max(cHotWater + 20, cue("eighty-six vertical shafts", -0.25));

  const b4Start = Math.max(cEightySix + 30, cue("To picture the depth", -0.15));
  const cFourEmpire = Math.max(b4Start + 25, cue("four Empire State Buildings", -0.25));
  const cRoofTelescope = Math.max(cFourEmpire + 30, cue("roof of the telescope", -0.25));

  const b5Start = Math.max(cRoofTelescope + 20, cue("Between one-point-five", -0.15));
  const cLowered = Math.max(b5Start + 30, cue("lowered", -0.2));
  const cFiveThousand = Math.max(cLowered + 12, cue("five thousand one hundred", -0.2));
  const cCubicKm = Math.max(cFiveThousand + 30, cue("cubic kilometer", -0.25));

  const b6Start = Math.max(cCubicKm + 20, cue("Why go that deep", -0.15));
  const cCrushingWeight = Math.max(b6Start + 25, cue("crushing frozen weight", -0.25));
  const cAirBubble = Math.max(cCrushingWeight + 25, cue("microscopic air bubble", -0.25));
  const cLabGlass = Math.max(cAirBubble + 30, cue("laboratory glass", -0.25));
  const cBlueFlash = Math.max(cLabGlass + 20, cue("single flash of blue light", -0.25));
  const cHundredMeters = Math.max(cBlueFlash + 25, cue("hundred meters", -0.25));

  const b7Start = Math.max(cHundredMeters + 30, cue("And right in the lower center", -0.15));
  const cDeepCore = Math.max(b7Start + 30, cue("DeepCore", -0.25));
  const cHundredGeV = Math.max(cDeepCore + 30, cue("one hundred GeV", -0.25));
  const cTenGeV = Math.max(cHundredGeV + 25, cue("ten GeV", -0.25));
  const cLighterDM = Math.max(cTenGeV + 20, cue("lighter dark matter", -0.25));

  const b8Start = Math.max(cLighterDM + 25, cue("Now watch what happens", -0.15));
  const cRareInstant = Math.max(b8Start + 20, cue("rare instant", -0.2));
  const cStrikesAtom = Math.max(cRareInstant + 20, cue("strikes an atom", -0.25));
  const cMuon = Math.max(cStrikesAtom + 30, cue("particle called a muon", -0.25));
  const cSameLine = Math.max(cMuon + 30, cue("exact same line", -0.25));

  const b9Start = Math.max(cSameLine + 24, cue("verified physics", -0.6));
  const cVerifiedPhysics = Math.max(b9Start + 20, cue("verified physics", -0.25));
  const cEmptySpace = Math.max(cVerifiedPhysics + 25, cue("empty space", -0.25));
  const cSlowsQuarter = Math.max(cEmptySpace + 25, cue("nearly a quarter", -0.25));

  const b10Start = Math.max(cSlowsQuarter + 25, cue("Picture a speedboat", -0.15));
  const cSpeedboat = Math.max(b10Start + 15, cue("speedboat", -0.15));
  const cFasterRipples = Math.max(cSpeedboat + 25, cue("faster than the ripples", -0.25));
  const cVWake = Math.max(cFasterRipples + 30, cue("V-shaped wake", -0.25));

  const b11Start = Math.max(cVWake + 30, cue("Inside Antarctic ice", -0.15));
  const cOutrunsLight = Math.max(b11Start + 25, cue("outruns light itself", -0.25));
  const cOpticalSonicBoom = Math.max(cOutrunsLight + 25, cue("optical sonic boom", -0.25));
  const cCherenkov = Math.max(cOpticalSonicBoom + 25, cue("Cherenkov radiation", -0.25));
  const cFortyOne = Math.max(cCherenkov + 25, cue("forty-one-degree cone", -0.25));

  const b12Start = Math.max(cFortyOne + 25, cue("As that glowing blue cone", -0.15));
  const cNanosecond = Math.max(b12Start + 30, cue("nanosecond clocks", -0.25));
  const cArrowSun = Math.max(cNanosecond + 30, cue("straight back toward the Sun", -0.25));

  const b13Start = Math.max(cArrowSun + 25, cue("next big catch", -1.8));
  const cBigCatch = Math.max(b13Start + 20, cue("next big catch", -0.2));
  const cCosmicRays = Math.max(cBigCatch + 30, cue("cosmic rays", -0.25));
  const cBillionsMuons = Math.max(cCosmicRays + 20, cue("billions of noisy muons", -0.25));
  const cBlizzardFake = Math.max(cBillionsMuons + 35, cue("blizzard of a billion fake", -0.25));

  const b14Start = Math.max(cBlizzardFake + 25, cue("Imagine standing inside", -0.15));
  const cRoaringStadium = Math.max(b14Start + 20, cue("roaring stadium", -0.2));
  const cNeverHear = Math.max(cRoaringStadium + 30, cue("never hear a thing", -0.25));
  const cPressEar = Math.max(cNeverHear + 30, cue("press your ear flat", -0.25));
  const cStoneWall = Math.max(cPressEar + 30, cue("stone wall", -0.25));
  const cNoiseDies = Math.max(cStoneWall + 25, cue("noise dies on the outside", -0.25));
  const cGhostSound = Math.max(cNoiseDies + 25, cue("ghost sound", -0.25));

  const b15Start = Math.max(cGhostSound + 35, cue("Antarctic winter trick", -2.0));
  const cWinterTrick = Math.max(b15Start + 20, cue("Antarctic winter trick", -0.2));
  const cMarchSept = Math.max(cWinterTrick + 30, cue("March to September", -0.25));
  const cNeverRises = Math.max(cMarchSept + 20, cue("never rises", -0.25));
  const cUnderneath = Math.max(cNeverRises + 30, cue("permanently underneath", -0.25));

  const b16Start = Math.max(cUnderneath + 30, cue("physicists flip their telescope", -0.25));
  const cTwelveSeven = Math.max(b16Start + 30, cue("twelve thousand seven hundred", -0.25));
  const cStopsDead = Math.max(cTwelveSeven + 35, cue("stops dead in the crust", -0.25));
  const cPassEffortlessly = Math.max(cStopsDead + 35, cue("pass effortlessly", -0.25));
  const cBurstUpward = Math.max(cPassEffortlessly + 30, cue("burst upward", -0.25));

  const b17Start = Math.max(cBurstUpward + 35, cue("Pause and appreciate", -0.2));
  const cSunTrap = Math.max(b17Start + 25, cue("Sun is the trap", -0.25));
  const cEarthShield = Math.max(cSunTrap + 30, cue("noise shield", -0.25));
  const cIceCamera = Math.max(cEarthShield + 30, cue("ice is the camera", -0.25));

  return (
    <AbsoluteFill style={{ backgroundColor: "#040814" }}>
      {/* Subtle drifting cosmos base across chapter */}
      <svg
        width={1920}
        height={1080}
        viewBox="0 0 1920 1080"
        style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
      >
        {CH4_STARS.map((s, idx) => (
          <circle
            key={idx}
            cx={(s.x + frame * 0.08) % 1920}
            cy={s.y}
            r={s.r}
            fill="#dcecff"
            opacity={s.o}
          />
        ))}
      </svg>

      {/* ===================== BEAT 1 (0..7s): Catching a Bowling-Ball Neutrino from the Sun ===================== */}
      <StageBeat frame={frame} from={0} to={b2Start + 4} fade={8}>
        {(() => {
          const buildP = ramp(frame, cBuildTelescope - 6, cBowlingNeutrino, 0, 1);
          const shootP = ramp(frame, cBowlingNeutrino - 6, b2Start + 6, 0, 1);
          const coreGlow = ramp(frame, cHeartSun - 8, cHeartSun + 20, 0.25, 1);
          const bx = 430 + shootP * 1020;
          const bPulse = 1 + 0.08 * Math.sin(frame * 0.25);
          return (
            <div style={{ position: "absolute", inset: 0 }}>
              <svg
                width={1920}
                height={1080}
                viewBox="0 0 1920 1080"
                style={{ position: "absolute", inset: 0 }}
              >
                <defs>
                  <clipPath id="ch4_b1_det_clip">
                    <rect x={1230} y={325} width={480} height={400} rx={22} />
                  </clipPath>
                  <radialGradient
                    id="ch4_b1_core"
                    gradientUnits="userSpaceOnUse"
                    cx={430}
                    cy={525}
                    r={140}
                  >
                    <stop offset="0%" stopColor="#9cf7ff" stopOpacity={0.95} />
                    <stop offset="45%" stopColor="#844aff" stopOpacity={0.55} />
                    <stop offset="100%" stopColor="#040814" stopOpacity={0} />
                  </radialGradient>
                </defs>

                <FactModelPill kind="experiment" x={960} y={44} />
                <BadgeBox
                  x={960}
                  y={110}
                  text={
                    frame < cBowlingNeutrino - 6
                      ? "HOW DO YOU BUILD A NEUTRINO TELESCOPE?"
                      : frame < cHeartSun - 6
                        ? "TARGETING A BOWLING-BALL-ENERGY NEUTRINO"
                        : "ORIGIN: DEEP INSIDE THE HEART OF THE SUN"
                  }
                  color={frame >= cHeartSun - 6 ? C.gold : C.cyan}
                  fontSize={22}
                />

                {/* Left: Sun with glowing core */}
                <CroppedSunDisc
                  cx={430}
                  cy={525}
                  r={185}
                  clipId="ch4_b1_sun"
                  strokeColor={C.gold}
                />
                <circle
                  cx={430}
                  cy={525}
                  r={135 * coreGlow}
                  fill="url(#ch4_b1_core)"
                  opacity={coreGlow}
                />
                <circle
                  cx={430}
                  cy={525}
                  r={28}
                  fill="#0b1530"
                  stroke={C.cyan}
                  strokeWidth={3}
                  opacity={coreGlow}
                />
                <text
                  x={430}
                  y={758}
                  textAnchor="middle"
                  fontFamily={MONO}
                  fontSize={22}
                  fontWeight={800}
                  fill={C.gold}
                >
                  HEART OF THE SUN
                </text>

                {/* Flight guide line */}
                <line
                  x1={625}
                  y1={525}
                  x2={1225}
                  y2={525}
                  stroke={C.cyan}
                  strokeWidth={2.4}
                  strokeDasharray="10 10"
                  opacity={0.45 + 0.4 * buildP}
                />

                {/* Right: IceCube Detector portal locked on */}
                <image
                  href={staticFile("solardarkmatter/media/ch3-icecube-deep-grid.jpg")}
                  x={1210}
                  y={305}
                  width={520}
                  height={440}
                  preserveAspectRatio="xMidYMid slice"
                  clipPath="url(#ch4_b1_det_clip)"
                  opacity={0.4 + 0.55 * buildP}
                />
                <rect
                  x={1230}
                  y={325}
                  width={480}
                  height={400}
                  rx={22}
                  fill="none"
                  stroke={C.cyan}
                  strokeWidth={3}
                  style={{ filter: svgGlow(C.cyan, 8) }}
                />
                {/* Corner targeting locks tightening with buildP */}
                {[
                  [-1, -1, 1230, 325],
                  [1, -1, 1710, 325],
                  [-1, 1, 1230, 725],
                  [1, 1, 1710, 725],
                ].map(([sx, sy, ax, ay], i) => {
                  const off = (1 - buildP) * 28;
                  return (
                    <path
                      key={i}
                      d={`M ${ax + sx * off},${ay + sy * (off - 28)} L ${ax + sx * off},${ay + sy * off} L ${ax + sx * (off - 28)},${ay + sy * off}`}
                      fill="none"
                      stroke={C.gold}
                      strokeWidth={4}
                      opacity={buildP}
                    />
                  );
                })}
                <text
                  x={1470}
                  y={768}
                  textAnchor="middle"
                  fontFamily={MONO}
                  fontSize={22}
                  fontWeight={800}
                  fill={C.cyan}
                >
                  ICECUBE TELESCOPE
                </text>

                {/* High-energy bowling-ball neutrino streaking across */}
                {shootP > 0.02 && (
                  <g opacity={clamp01(shootP * 2.5)}>
                    {[1, 2, 3].map((k) => (
                      <circle
                        key={k}
                        cx={bx - k * 34}
                        cy={525}
                        r={Math.max(4, 24 - k * 5)}
                        fill="none"
                        stroke={C.cyan}
                        strokeWidth={2.5}
                        opacity={0.75 - k * 0.2}
                      />
                    ))}
                    <circle
                      cx={bx}
                      cy={525}
                      r={24 * bPulse}
                      fill="#ffffff"
                      stroke={C.cyan}
                      strokeWidth={6}
                      style={{ filter: svgGlow(C.cyan, 16) }}
                    />
                  </g>
                )}
              </svg>
              <MinimalLabel
                x={960}
                y={935}
                text="CHAPTER 4 · THE ANTARCTIC NEUTRINO TRAP"
                sub="CATCHING HIGH-ENERGY MESSENGERS FROM THE SUN"
                color={C.white}
                size={26}
                align="center"
                delay={14}
              />
            </div>
          );
        })()}
      </StageBeat>

      {/* ===================== BEAT 2 (7..20s): South Pole Station & 3 km Ancient Dark Ice ===================== */}
      <StageBeat frame={frame} from={b2Start - 4} to={b3Start + 4} fade={8}>
        {(() => {
          const p = ramp(frame, b2Start, b3Start, 0, 1);
          const photoA = ramp(frame, cSouthPole - 14, cSouthPole + 10, 0, 1);
          const depthP = ramp(frame, cThreeKm - 8, cPitchDarkness + 10, 0, 1);
          const darkP = ramp(frame, cPitchDarkness - 8, b3Start, 0, 1);
          const reticleScale = 1.45 - 0.45 * ramp(frame, b2Start, cSouthPole, 0, 1);
          return (
            <div style={{ position: "absolute", inset: 0 }}>
              <KineticIllustration
                src="solardarkmatter/media/ch4-antarctica-globe-southpole.jpg"
                progress={p}
                zoomFrom={1.06}
                zoomTo={1.18}
                panYFrom={-10}
                panYTo={14}
                tintOpacity={0.28}
              />
              {/* Real South Pole Lab Photo on left when named */}
              <div style={{ position: "absolute", left: 105, top: 205 }}>
                <ArchivalPhotoFrame
                  src="solardarkmatter/media/icecube-lab.jpg"
                  caption="AMUNDSEN-SCOTT SOUTH POLE"
                  sub="90 DEG SOUTH · ANTARCTIC PLATEAU (2,835 m)"
                  width={760}
                  height={480}
                  borderColor={C.cyan}
                  alpha={photoA}
                  zoom={1.04 + 0.06 * p}
                />
              </div>
              <svg
                width={1920}
                height={1080}
                viewBox="0 0 1920 1080"
                style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
              >
                <defs>
                  <linearGradient
                    id="ch4_b2_icecol"
                    gradientUnits="userSpaceOnUse"
                    x1={0}
                    y1={220}
                    x2={0}
                    y2={840}
                  >
                    <stop offset="0%" stopColor="#bce8ff" stopOpacity={0.85} />
                    <stop offset="35%" stopColor="#1e6ba8" stopOpacity={0.9} />
                    <stop offset="100%" stopColor="#030714" stopOpacity={0.98} />
                  </linearGradient>
                </defs>
                <FactModelPill kind="fact" x={960} y={44} />
                <BadgeBox
                  x={960}
                  y={110}
                  text={
                    frame < cSouthPole - 8
                      ? "DESTINATION: THE BOTTOM OF THE WORLD"
                      : frame < cThreeKm - 8
                        ? "AMUNDSEN-SCOTT SOUTH POLE STATION · ANTARCTICA"
                        : "NEARLY 3 KILOMETERS OF ANCIENT PITCH-DARK GLACIAL ICE"
                  }
                  color={frame >= cThreeKm - 8 ? C.gold : C.cyan}
                  fontSize={22}
                />

                {/* Orbital locator targeting Antarctica before cards slide in */}
                {photoA < 0.95 && (
                  <g
                    transform={`translate(960, 610) scale(${reticleScale})`}
                    opacity={1 - photoA}
                  >
                    <circle
                      cx={0}
                      cy={0}
                      r={165}
                      fill="none"
                      stroke={C.cyan}
                      strokeWidth={3}
                      strokeDasharray="14 10"
                    />
                    <circle
                      cx={0}
                      cy={0}
                      r={55}
                      fill="none"
                      stroke={C.gold}
                      strokeWidth={3}
                    />
                    <line x1={-210} y1={0} x2={-75} y2={0} stroke={C.cyan} strokeWidth={2.5} />
                    <line x1={75} y1={0} x2={210} y2={0} stroke={C.cyan} strokeWidth={2.5} />
                    <line x1={0} y1={-210} x2={0} y2={-75} stroke={C.cyan} strokeWidth={2.5} />
                    <line x1={0} y1={75} x2={0} y2={210} stroke={C.cyan} strokeWidth={2.5} />
                    <text
                      x={0}
                      y={-190}
                      textAnchor="middle"
                      fontFamily={MONO}
                      fontSize={21}
                      fontWeight={800}
                      fill={C.gold}
                    >
                      90 DEG S · ANTARCTICA
                    </text>
                  </g>
                )}

                {/* Right: 3 km Ice Sheet Vertical Profile descending into darkness */}
                {frame >= cThreeKm - 12 && (
                  <g opacity={ramp(frame, cThreeKm - 12, cThreeKm + 12, 0, 1)}>
                    <rect
                      x={990}
                      y={200}
                      width={810}
                      height={660}
                      rx={22}
                      fill="#050d21"
                      fillOpacity={0.92}
                      stroke={C.cyan}
                      strokeWidth={2.5}
                    />
                    <text
                      x={1395}
                      y={246}
                      textAnchor="middle"
                      fontFamily={MONO}
                      fontSize={22}
                      fontWeight={800}
                      fill={C.white}
                    >
                      ANTARCTIC GLACIAL ICE COLUMN
                    </text>
                    {/* Ice strata box */}
                    <rect
                      x={1080}
                      y={275}
                      width={340}
                      height={535 * depthP}
                      rx={10}
                      fill="url(#ch4_b2_icecol)"
                      stroke="#5ec8ff"
                      strokeWidth={2}
                    />
                    {/* Depth ticks */}
                    {[0, 1, 2, 3].map((km) => {
                      const ty = 275 + (km / 3) * 535;
                      const active = depthP >= km / 3.1;
                      return (
                        <g key={km} opacity={active ? 1 : 0.25}>
                          <line
                            x1={1060}
                            y1={ty}
                            x2={1450}
                            y2={ty}
                            stroke={km === 3 ? C.gold : "#8fd7ff"}
                            strokeWidth={2}
                            strokeDasharray={km === 0 ? undefined : "6 6"}
                          />
                          <text
                            x={1470}
                            y={ty + 6}
                            fontFamily={MONO}
                            fontSize={19}
                            fontWeight={800}
                            fill={km === 3 ? C.gold : C.white}
                          >
                            {km === 0 ? "0.0 km (SNOWLINE)" : `-${km}.0 km DEEP`}
                          </text>
                        </g>
                      );
                    })}
                    {/* Pitch darkness abyssal sweep */}
                    <rect
                      x={1080}
                      y={530}
                      width={340}
                      height={280}
                      rx={8}
                      fill="#010308"
                      opacity={0.86 * darkP}
                    />
                    <circle
                      cx={1250}
                      cy={690}
                      r={24 + 8 * Math.sin(frame * 0.2)}
                      fill={C.cyan}
                      opacity={0.28 * darkP}
                      style={{ filter: svgGlow(C.cyan, 14) }}
                    />
                    <text
                      x={1250}
                      y={700}
                      textAnchor="middle"
                      fontFamily={MONO}
                      fontSize={19}
                      fontWeight={800}
                      fill={C.cyan}
                      opacity={darkP}
                    >
                      PITCH DARKNESS
                    </text>
                  </g>
                )}
              </svg>
              <MinimalLabel
                x={960}
                y={938}
                text="SOUTH POLE · ~3 KILOMETERS OF FROZEN PITCH DARKNESS"
                color={C.white}
                size={26}
                align="center"
                delay={b2Start + 8}
              />
            </div>
          );
        })()}
      </StageBeat>

      {/* ===================== BEAT 3 (20..37s): AMANDA -> Dec 2010 -> Francis Halzen -> 86 Hot-Water Shafts ===================== */}
      <StageBeat frame={frame} from={b3Start - 4} to={b4Start + 4} fade={8}>
        {(() => {
          const p = ramp(frame, b3Start, b4Start, 0, 1);
          const timeProg = ramp(frame, cAmanda, cDec2010 + 10, 0.08, 1);
          const halzenA = ramp(frame, cHalzen - 12, cHalzen + 10, 0, 1);
          const drillA = ramp(frame, cHotWater - 12, cHotWater + 10, 0, 1);
          const shaftsP = ramp(frame, cHotWater, cEightySix + 35, 0, 1);
          const shaftCount = Math.max(19, Math.min(86, Math.round(19 + shaftsP * 67)));
          return (
            <div style={{ position: "absolute", inset: 0 }}>
              <KineticIllustration
                src="solardarkmatter/media/icecube-2023.jpg"
                progress={p}
                zoomFrom={1.06}
                zoomTo={1.14}
                tintOpacity={0.72}
              />

              {/* Center: Francis Halzen Clean Cropped Portrait */}
              {halzenA > 0.02 && (
                <div
                  style={{
                    position: "absolute",
                    left: 695,
                    top: 262,
                    width: 400,
                    borderRadius: 18,
                    overflow: "hidden",
                    background: "#071024",
                    border: `2.5px solid ${C.gold}`,
                    boxShadow: `0 0 36px ${C.gold}30, 0 22px 54px rgba(0,0,0,0.75)`,
                    opacity: halzenA,
                  }}
                >
                  <div style={{ width: 400, height: 465, overflow: "hidden", position: "relative" }}>
                    <Img
                      src={staticFile("solardarkmatter/media/halzen.jpg")}
                      style={{
                        width: "100%",
                        height: "100%",
                        objectFit: "cover",
                        transform: `scale(${1.34 + 0.05 * p}) translate(11%, 3%)`,
                        transformOrigin: "30% 24%",
                        display: "block",
                      }}
                    />
                  </div>
                  <div style={{ padding: "12px 18px", background: "rgba(5,11,28,0.96)", borderTop: `1px solid ${C.gold}44` }}>
                    <div style={{ fontFamily: MONO, fontSize: 18, fontWeight: 800, color: C.gold, letterSpacing: 1.2 }}>
                      FRANCIS HALZEN
                    </div>
                    <div style={{ fontFamily: INTER, fontSize: 15, color: C.dim, marginTop: 2 }}>
                      IceCube Principal Investigator
                    </div>
                  </div>
                </div>
              )}

              {/* Right: Wide Hot-Water Drill Rig Archival Panorama */}
              <div style={{ position: "absolute", right: 95, top: 262 }}>
                <ArchivalPhotoFrame
                  src="solardarkmatter/media/icecube-drill-2009.jpg"
                  caption="ENHANCED HOT-WATER DRILLS"
                  sub="MELTING 86 SHAFTS STRAIGHT INTO THE GLACIER"
                  width={685}
                  height={255}
                  borderColor={C.cyan}
                  alpha={drillA}
                  zoom={1.03 + 0.05 * p}
                />
              </div>

              <svg
                width={1920}
                height={1080}
                viewBox="0 0 1920 1080"
                style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
              >
                <defs>
                  <linearGradient
                    id="ch4_b3_tl"
                    gradientUnits="userSpaceOnUse"
                    x1={320}
                    y1={0}
                    x2={1600}
                    y2={0}
                  >
                    <stop offset="0%" stopColor={C.cyan} />
                    <stop offset="100%" stopColor={C.gold} />
                  </linearGradient>
                </defs>

                <FactModelPill kind="experiment" x={960} y={44} />
                <BadgeBox
                  x={960}
                  y={110}
                  text={
                    frame < cDec2010 - 8
                      ? "1990s AMANDA PILOT -> PROVING THE ICE WORKS"
                      : frame < cHalzen - 8
                        ? "COMPLETED DEC 2010 · 1 CUBIC KM OBSERVATORY"
                        : "86 HOT-WATER DRILLED VERTICAL SHAFTS INTO THE ICE"
                  }
                  color={frame >= cDec2010 - 8 ? C.gold : C.cyan}
                  fontSize={22}
                />

                {/* Horizontal Timeline Track (1990s -> Dec 2010) */}
                <line x1={340} y1={192} x2={1580} y2={192} stroke="#23416e" strokeWidth={6} strokeLinecap="round" />
                <line
                  x1={340}
                  y1={192}
                  x2={340 + 1240 * timeProg}
                  y2={192}
                  stroke="url(#ch4_b3_tl)"
                  strokeWidth={6}
                  strokeLinecap="round"
                />
                <circle cx={340} cy={192} r={11} fill={C.cyan} stroke="#050b1c" strokeWidth={3} />
                <text x={340} y={230} textAnchor="middle" fontFamily={MONO} fontSize={18} fontWeight={800} fill={C.cyan}>
                  1990s · AMANDA PILOT
                </text>
                <circle
                  cx={1580}
                  cy={192}
                  r={12}
                  fill={frame >= cDec2010 - 6 ? C.gold : "#23416e"}
                  stroke="#050b1c"
                  strokeWidth={3}
                />
                <text
                  x={1580}
                  y={230}
                  textAnchor="middle"
                  fontFamily={MONO}
                  fontSize={18}
                  fontWeight={800}
                  fill={frame >= cDec2010 - 6 ? C.gold : C.dim}
                >
                  DEC 2010 · FULL ARRAY
                </text>

                {/* Left Hexagonal Footprint Card (19 AMANDA -> 86 IceCube Shafts) */}
                <rect
                  x={95}
                  y={262}
                  width={560}
                  height={600}
                  rx={20}
                  fill="#061026"
                  fillOpacity={0.92}
                  stroke={C.cyan}
                  strokeWidth={2.5}
                />
                <text x={375} y={310} textAnchor="middle" fontFamily={MONO} fontSize={21} fontWeight={800} fill={C.white}>
                  SURFACE FOOTPRINT GRID
                </text>
                {/* 86-point hex-style matrix */}
                {Array.from({ length: 86 }).map((_, idx) => {
                  const row = Math.floor(idx / 10);
                  const col = idx % 10;
                  const gx = 168 + col * 42 + (row % 2) * 20;
                  const gy = 365 + row * 40;
                  const isAmanda = col >= 3 && col <= 6 && row >= 2 && row <= 6;
                  const active = idx < shaftCount;
                  return (
                    <circle
                      key={idx}
                      cx={gx}
                      cy={gy}
                      r={isAmanda ? 8.5 : 7}
                      fill={
                        !active
                          ? "#122344"
                          : isAmanda
                            ? C.cyan
                            : frame >= cDec2010 - 6
                              ? C.gold
                              : C.cyan
                      }
                      opacity={active ? 0.96 : 0.45}
                    />
                  );
                })}
                <BadgeBox
                  x={375}
                  y={798}
                  text={`${shaftCount} / 86 SHAFTS DRILLED`}
                  color={shaftCount >= 86 ? C.gold : C.cyan}
                  fontSize={20}
                  icon={shaftCount >= 86 ? "check" : undefined}
                />

                {/* AMANDA 1990s Proof-of-Concept Card before Halzen & Drill rig enter */}
                {halzenA < 0.96 && (
                  <g opacity={1 - halzenA}>
                    <rect
                      x={710}
                      y={262}
                      width={1110}
                      height={600}
                      rx={20}
                      fill="#061026"
                      fillOpacity={0.9}
                      stroke={C.cyan}
                      strokeWidth={2.5}
                    />
                    <text x={1265} y={325} textAnchor="middle" fontFamily={MONO} fontSize={26} fontWeight={800} fill={C.cyan}>
                      1990s AMANDA · PROOF OF CONCEPT
                    </text>
                    <text x={1265} y={372} textAnchor="middle" fontFamily={INTER} fontSize={22} fill={C.white}>
                      Antarctic Muon And Neutrino Detector Array proved deep South Pole glacial ice
                    </text>
                    <text x={1265} y={405} textAnchor="middle" fontFamily={INTER} fontSize={22} fill={C.white}>
                      is transparent enough to scale from 19 prototype strings to a full 1 km array.
                    </text>
                    {[
                      { yr: "1996", txt: "AMANDA-A/B DEEP TESTS", col: C.cyan },
                      { yr: "2000", txt: "FIRST UPLINKED ATMOSPHERIC NEUTRINOS", col: C.cyan },
                      { yr: "2005", txt: "GREENLIGHT FOR 86-STRING ICECUBE", col: C.gold },
                    ].map((item, k) => (
                      <g key={item.yr} transform={`translate(815, ${475 + k * 96})`}>
                        <rect width={900} height={72} rx={14} fill="#0b1b3d" stroke={item.col} strokeWidth={2} />
                        <text x={36} y={44} fontFamily={MONO} fontSize={24} fontWeight={800} fill={item.col}>
                          {item.yr}
                        </text>
                        <text x={145} y={44} fontFamily={MONO} fontSize={21} fontWeight={700} fill={C.white}>
                          {item.txt}
                        </text>
                        <SvgCheck x={852} y={36} size={22} color={item.col} />
                      </g>
                    ))}
                  </g>
                )}

                {/* Animated hot-water jet boring beneath drill photo */}
                {drillA > 0.05 && (
                  <g opacity={drillA}>
                    <rect
                      x={1135}
                      y={612}
                      width={690}
                      height={250}
                      rx={18}
                      fill="#050e24"
                      fillOpacity={0.92}
                      stroke={C.cyan}
                      strokeWidth={2}
                    />
                    <text x={1480} y={648} textAnchor="middle" fontFamily={MONO} fontSize={18} fontWeight={800} fill={C.gold}>
                      PRESSURIZED HOT-WATER MELTING
                    </text>
                    {[0, 1, 2, 3, 4].map((k) => {
                      const sx = 1230 + k * 125;
                      const depthK = clamp01(shaftsP * 1.4 - k * 0.14);
                      return (
                        <g key={k}>
                          <rect x={sx - 5} y={672} width={10} height={145} rx={5} fill="#0c1f40" />
                          <rect
                            x={sx - 4}
                            y={672}
                            width={8}
                            height={145 * depthK}
                            rx={4}
                            fill={depthK > 0.85 ? C.cyan : "#ff8b3d"}
                          />
                          {depthK > 0.05 && (
                            <circle
                              cx={sx}
                              cy={672 + 145 * depthK}
                              r={7}
                              fill="#ffffff"
                              style={{ filter: svgGlow(C.cyan, 8) }}
                            />
                          )}
                        </g>
                      );
                    })}
                  </g>
                )}
              </svg>
              <MinimalLabel
                x={960}
                y={938}
                text="86 VERTICAL SHAFTS MELTED DEEP INTO ANTARCTICA"
                color={C.white}
                size={26}
                align="center"
                delay={b3Start + 6}
              />
            </div>
          );
        })()}
      </StageBeat>

      {/* ===================== BEAT 4 (37..47s): 4 Empire State Buildings Stacked Straight Down ===================== */}
      <StageBeat frame={frame} from={b4Start - 4} to={b5Start + 4} fade={8}>
        {(() => {
          const p = ramp(frame, b4Start, b5Start, 0, 1);
          const esb1 = ramp(frame, cFourEmpire - 12, cFourEmpire + 12, 0, 1);
          const esb2 = ramp(frame, cFourEmpire + 14, cFourEmpire + 38, 0, 1);
          const esb3 = ramp(frame, cFourEmpire + 40, cFourEmpire + 64, 0, 1);
          const esb4 = ramp(frame, cFourEmpire + 66, cRoofTelescope - 10, 0, 1);
          const roofP = ramp(frame, cRoofTelescope - 8, cRoofTelescope + 22, 0, 1);
          const stackedCount =
            (esb1 > 0.3 ? 1 : 0) +
            (esb2 > 0.3 ? 1 : 0) +
            (esb3 > 0.3 ? 1 : 0) +
            (esb4 > 0.3 ? 1 : 0);
          return (
            <div style={{ position: "absolute", inset: 0 }}>
              <KineticIllustration
                src="solardarkmatter/media/analogy-skyscraper-ice.jpg"
                progress={p}
                zoomFrom={1.08}
                zoomTo={1.17}
                panYFrom={14}
                panYTo={-18}
                tintOpacity={0.34}
              />
              <div style={{ position: "absolute", right: 120, top: 210 }}>
                <ArchivalPhotoFrame
                  src="solardarkmatter/media/icecube-2023.jpg"
                  caption="0 m · ANTARCTIC SNOW SURFACE"
                  sub="EVERYTHING BURIED FAR BELOW THIS FLAT WHITE SHEET"
                  width={690}
                  height={250}
                  borderColor={C.white}
                  zoom={1.04 + 0.05 * p}
                />
              </div>

              <svg
                width={1920}
                height={1080}
                viewBox="0 0 1920 1080"
                style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
              >
                <AnalogyPill x={960} y={44} />
                <BadgeBox
                  x={960}
                  y={110}
                  text={
                    frame < cRoofTelescope - 8
                      ? "STACK 4 EMPIRE STATE BUILDINGS END-TO-END BELOW SNOW"
                      : "4 SKYSCRAPERS DEEP JUST TO REACH THE DETECTOR ROOF"
                  }
                  color={frame >= cRoofTelescope - 8 ? C.cyan : C.gold}
                  fontSize={22}
                />

                {/* Left-Center Subterranean Depth Shaft */}
                <rect
                  x={125}
                  y={172}
                  width={870}
                  height={715}
                  rx={22}
                  fill="#040b1d"
                  fillOpacity={0.89}
                  stroke="#3d73b8"
                  strokeWidth={2.5}
                />
                <line x1={165} y1={220} x2={955} y2={220} stroke="#eef6ff" strokeWidth={4} />
                <text x={560} y={205} textAnchor="middle" fontFamily={MONO} fontSize={18} fontWeight={800} fill="#eef6ff">
                  0 m · SOUTH POLE SNOWLINE
                </text>

                <EmpireStateSilhouette
                  cx={470}
                  yTop={230}
                  totalH={126}
                  color={C.gold}
                  alpha={esb1}
                  label="#1"
                  depthLabel="381 m (1x)"
                />
                <EmpireStateSilhouette
                  cx={470}
                  yTop={362}
                  totalH={126}
                  color={C.gold}
                  alpha={esb2}
                  label="#2"
                  depthLabel="762 m (2x)"
                />
                <EmpireStateSilhouette
                  cx={470}
                  yTop={494}
                  totalH={126}
                  color={C.gold}
                  alpha={esb3}
                  label="#3"
                  depthLabel="1,143 m (3x)"
                />
                <EmpireStateSilhouette
                  cx={470}
                  yTop={626}
                  totalH={126}
                  color={C.cyan}
                  alpha={esb4}
                  label="#4"
                  depthLabel="1,450 m (ROOF)"
                />

                {/* Razor-bright cyan beam marking Telescope Roof */}
                {roofP > 0.02 && (
                  <g opacity={roofP}>
                    <line
                      x1={155}
                      y1={762}
                      x2={965}
                      y2={762}
                      stroke={C.cyan}
                      strokeWidth={4}
                      style={{ filter: svgGlow(C.cyan, 10) }}
                    />
                    <text
                      x={560}
                      y={794}
                      textAnchor="middle"
                      fontFamily={MONO}
                      fontSize={20}
                      fontWeight={800}
                      fill={C.cyan}
                    >
                      ROOF OF ICECUBE TELESCOPE (~1,450 m)
                    </text>
                    {/* Glowing top row of DOM spheres emerging beneath the 4th spire */}
                    {Array.from({ length: 12 }).map((_, k) => (
                      <g key={k}>
                        <line
                          x1={235 + k * 58}
                          y1={804}
                          x2={235 + k * 58}
                          y2={872}
                          stroke={C.cyan}
                          strokeWidth={1.6}
                          opacity={0.75}
                        />
                        <circle
                          cx={235 + k * 58}
                          cy={838}
                          r={6}
                          fill="#9ff2ff"
                          style={{ filter: svgGlow(C.cyan, 6) }}
                        />
                      </g>
                    ))}
                  </g>
                )}

                {/* Right Scale Summary Box */}
                <rect
                  x={1110}
                  y={580}
                  width={690}
                  height={280}
                  rx={20}
                  fill="#061026"
                  fillOpacity={0.92}
                  stroke={C.gold}
                  strokeWidth={2.5}
                />
                <text x={1455} y={642} textAnchor="middle" fontFamily={MONO} fontSize={42} fontWeight={800} fill={C.gold}>
                  {stackedCount} x 381 m = {stackedCount === 4 ? "1,524 m" : `${stackedCount * 381} m`}
                </text>
                <text x={1455} y={692} textAnchor="middle" fontFamily={INTER} fontSize={23} fontWeight={600} fill={C.white}>
                  1.5 km of solid ice overhead BEFORE
                </text>
                <text x={1455} y={725} textAnchor="middle" fontFamily={INTER} fontSize={23} fontWeight={600} fill={C.white}>
                  the very top glass sensor begins.
                </text>
                <BadgeBox
                  x={1455}
                  y={802}
                  text="OVERBURDEN SHIELD: ~1,450 METERS"
                  color={C.cyan}
                  fontSize={19}
                  icon="check"
                />
              </svg>
              <MinimalLabel
                x={960}
                y={938}
                text="4 EMPIRE STATE BUILDINGS END-TO-END TO THE TOP ROW"
                color={C.gold}
                size={25}
                align="center"
                delay={b4Start + 6}
              />
            </div>
          );
        })()}
      </StageBeat>

      {/* ===================== BEAT 5 (47..62s): 5,160 Glass DOMs Frozen in 1 km^3 of Ice ===================== */}
      <StageBeat frame={frame} from={b5Start - 4} to={b6Start + 4} fade={8}>
        {(() => {
          const p = ramp(frame, b5Start, b6Start, 0, 1);
          const depP = ramp(frame, cLowered - 10, cCubicKm, 0.08, 1);
          const count = Math.min(5160, Math.round(ramp(frame, cLowered, cCubicKm - 10, 0, 5160)));
          const cubeP = ramp(frame, cCubicKm - 12, cCubicKm + 22, 0, 1);
          return (
            <div style={{ position: "absolute", inset: 0 }}>
              <KineticIllustration
                src="solardarkmatter/media/ch3-icecube-deep-grid.jpg"
                progress={p}
                zoomFrom={1.06}
                zoomTo={1.15}
                tintOpacity={0.56}
              />
              {/* Real Basketball-Sized DOM Glass Sphere */}
              <div style={{ position: "absolute", right: 175, top: 185 }}>
                <ArchivalPhotoFrame
                  src="solardarkmatter/media/icecube-dom.jpg"
                  caption="DIGITAL OPTICAL MODULE (DOM)"
                  sub="PRESSURE-PROOF BASKETBALL-SIZED GLASS SPHERE"
                  width={450}
                  height={380}
                  borderColor={C.gold}
                  zoom={1.02 + 0.04 * p}
                />
              </div>

              <svg
                width={1920}
                height={1080}
                viewBox="0 0 1920 1080"
                style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
              >
                <FactModelPill kind="fact" x={960} y={44} />
                <BadgeBox
                  x={960}
                  y={110}
                  text={
                    frame < cFiveThousand - 8
                      ? "1.5 km TO 2.5 km DEEP · LOWERING SENSOR STRINGS"
                      : frame < cCubicKm - 8
                        ? "5,160 BASKETBALL-SIZED GLASS LIGHT SENSORS"
                        : "FROZEN PERMANENTLY IN 1 CUBIC KILOMETER OF ICE"
                  }
                  color={frame >= cCubicKm - 8 ? C.cyan : C.gold}
                  fontSize={22}
                />

                {/* Left Vertical Depth Ruler */}
                <rect x={95} y={195} width={225} height={665} rx={18} fill="#061026" fillOpacity={0.9} stroke="#366ba8" strokeWidth={2} />
                <line x1={155} y1={240} x2={155} y2={820} stroke="#284c80" strokeWidth={5} />
                <line x1={155} y1={485} x2={155} y2={820} stroke={C.cyan} strokeWidth={7} />
                <text x={175} y={260} fontFamily={MONO} fontSize={17} fontWeight={800} fill={C.dim}>
                  0.0 km SNOW
                </text>
                <text x={175} y={492} fontFamily={MONO} fontSize={19} fontWeight={800} fill={C.cyan}>
                  1.5 km TOP
                </text>
                <text x={175} y={660} fontFamily={MONO} fontSize={18} fontWeight={800} fill={C.gold}>
                  1.0 km TALL
                </text>
                <text x={175} y={822} fontFamily={MONO} fontSize={19} fontWeight={800} fill={C.cyan}>
                  2.5 km BASE
                </text>

                {/* Center Animated IceCube Array winching downward */}
                <IceCubeDetectorBox cx={690} cy={520} size={460} deployProgress={depP} />
                {/* Cubic Kilometer Highlighter Wireframe on cCubicKm */}
                {cubeP > 0.02 && (
                  <g opacity={cubeP}>
                    <rect
                      x={415}
                      y={270}
                      width={610}
                      height={515}
                      rx={18}
                      fill="none"
                      stroke={C.cyan}
                      strokeWidth={3.5}
                      strokeDasharray="16 10"
                      style={{ filter: svgGlow(C.cyan, 10) }}
                    />
                    <text
                      x={720}
                      y={836}
                      textAnchor="middle"
                      fontFamily={MONO}
                      fontSize={26}
                      fontWeight={800}
                      fill={C.cyan}
                    >
                      1 km x 1 km x 1 km = 1 km<tspan baselineShift="super" fontSize={17}>3</tspan> SOLID ICE
                    </text>
                  </g>
                )}

                {/* Bottom-Right Live Counter + Basketball Size Comparison */}
                <rect
                  x={1245}
                  y={678}
                  width={545}
                  height={185}
                  rx={18}
                  fill="#061026"
                  fillOpacity={0.94}
                  stroke={C.gold}
                  strokeWidth={2.5}
                />
                <text x={1445} y={744} textAnchor="middle" fontFamily={MONO} fontSize={50} fontWeight={800} fill={C.gold}>
                  {count.toLocaleString("en-US")}
                </text>
                <text x={1445} y={782} textAnchor="middle" fontFamily={MONO} fontSize={18} fontWeight={700} fill={C.white}>
                  OPTICAL LIGHT SENSORS
                </text>
                <text x={1445} y={828} textAnchor="middle" fontFamily={INTER} fontSize={18} fill={C.cyan}>
                  ~33 cm Diameter (Basketball Scale)
                </text>
                {/* Vector basketball silhouette */}
                <g transform="translate(1710, 770)">
                  <circle cx={0} cy={0} r={44} fill="#d96b27" stroke="#ffb36b" strokeWidth={2.5} />
                  <path d="M -44,0 Q 0,14 44,0" fill="none" stroke="#1b0e05" strokeWidth={2.5} />
                  <path d="M 0,-44 Q 16,0 0,44" fill="none" stroke="#1b0e05" strokeWidth={2.5} />
                  <path d="M -30,-31 Q -8,0 -30,31" fill="none" stroke="#1b0e05" strokeWidth={2} />
                </g>
              </svg>
              <MinimalLabel
                x={960}
                y={938}
                text="5,160 SENSORS FROZEN INSIDE A CUBIC KILOMETER OF ICE"
                color={C.gold}
                size={25}
                align="center"
                delay={b5Start + 8}
              />
            </div>
          );
        })()}
      </StageBeat>

      {/* ===================== BEAT 6 (62..81s): Crushed Air Bubbles -> Optical Clarity >100 m ===================== */}
      <StageBeat frame={frame} from={b6Start - 4} to={b7Start + 4} fade={8}>
        {(() => {
          const p = ramp(frame, b6Start, b7Start, 0, 1);
          const stage2P = ramp(frame, cLabGlass - 12, cLabGlass + 10, 0, 1);
          const crushP = ramp(frame, cCrushingWeight - 6, cAirBubble + 25, 0, 1);
          const bubbleShrink = 1 - ramp(frame, cAirBubble - 4, cLabGlass - 8, 0, 1);
          const flashP = ramp(frame, cBlueFlash - 6, cHundredMeters + 12, 0, 1);
          return (
            <div style={{ position: "absolute", inset: 0 }}>
              <KineticIllustration
                src="solardarkmatter/media/ch4-bubble-free-glacial-ice.jpg"
                progress={p}
                zoomFrom={1.06}
                zoomTo={1.16}
                panXFrom={-10}
                panXTo={12}
                tintOpacity={0.34}
              />
              <svg
                width={1920}
                height={1080}
                viewBox="0 0 1920 1080"
                style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
              >
                <FactModelPill kind="fact" x={960} y={44} />
                <BadgeBox
                  x={960}
                  y={110}
                  text={
                    frame < cCrushingWeight - 8
                      ? "WHY BURY A TELESCOPE MORE THAN A MILE DEEP?"
                      : frame < cLabGlass - 8
                        ? "CRUSHING WEIGHT SQUEEZES OUT MICROSCOPIC AIR BUBBLES"
                        : "CLEARER THAN LAB GLASS · BLUE FLASH TRAVELS >100 m"
                  }
                  color={frame >= cLabGlass - 8 ? C.cyan : C.gold}
                  fontSize={22}
                />

                {/* Stage 6A: Crushing Frozen Weight squeezing air bubbles out */}
                {stage2P < 0.98 && (
                  <g opacity={1 - stage2P}>
                    {/* Left chamber: Glacial Compression */}
                    <rect
                      x={130}
                      y={215}
                      width={780}
                      height={630}
                      rx={22}
                      fill="#050d21"
                      fillOpacity={0.9}
                      stroke={C.cyan}
                      strokeWidth={2.5}
                    />
                    <text x={520} y={266} textAnchor="middle" fontFamily={MONO} fontSize={22} fontWeight={800} fill={C.gold}>
                      1 MILE OF CRUSHING FROZEN WEIGHT
                    </text>
                    {/* Heavy piston pressing down */}
                    <rect
                      x={210}
                      y={290 + crushP * 48}
                      width={620}
                      height={58}
                      rx={10}
                      fill="#193b69"
                      stroke={C.white}
                      strokeWidth={2}
                    />
                    {[-220, -110, 0, 110, 220].map((dx, i) => (
                      <SvgArrow
                        key={i}
                        x1={520 + dx}
                        y1={282}
                        x2={520 + dx}
                        y2={340 + crushP * 48}
                        color={C.gold}
                        width={5}
                        head={13}
                        alpha={0.4 + 0.6 * crushP}
                      />
                    ))}
                    {/* Compressed crystal slab */}
                    <rect
                      x={210}
                      y={375 + crushP * 38}
                      width={620}
                      height={360 - crushP * 38}
                      rx={14}
                      fill="#0a264d"
                      fillOpacity={0.65}
                      stroke={C.cyan}
                      strokeWidth={2.5}
                    />
                    {/* 24 air bubbles shrinking down to 0 */}
                    {Array.from({ length: 24 }).map((_, i) => {
                      const bx = 255 + ((i * 97) % 530);
                      const by = 435 + ((i * 71) % 240);
                      const r = Math.max(0, (7 + (i % 4) * 2.5) * bubbleShrink);
                      return r > 0.5 ? (
                        <circle
                          key={i}
                          cx={bx}
                          cy={by}
                          r={r}
                          fill="#d6f0ff"
                          fillOpacity={0.58 * bubbleShrink}
                          stroke="#ffffff"
                          strokeWidth={1.2}
                        />
                      ) : null;
                    })}
                    <text
                      x={520}
                      y={802}
                      textAnchor="middle"
                      fontFamily={MONO}
                      fontSize={20}
                      fontWeight={800}
                      fill={bubbleShrink < 0.25 ? C.green : C.white}
                    >
                      {bubbleShrink < 0.25
                        ? "ZERO AIR BUBBLES REMAINING (PURE CRYSTAL)"
                        : "SQUEEZING OUT TRAPPED AIR BUBBLES..."}
                    </text>

                    {/* Right chamber: Shallow Cloudy vs Deep Clear */}
                    <rect
                      x={985}
                      y={215}
                      width={805}
                      height={630}
                      rx={22}
                      fill="#050d21"
                      fillOpacity={0.9}
                      stroke="#3568a6"
                      strokeWidth={2.5}
                    />
                    <text x={1387} y={272} textAnchor="middle" fontFamily={MONO} fontSize={22} fontWeight={800} fill={C.white}>
                      WHY BUBBLES MATTER FOR LIGHT
                    </text>
                    {/* Shallow panel */}
                    <rect x={1040} y={310} width={695} height={210} rx={16} fill="#14294a" stroke={C.red} strokeWidth={2} />
                    <text x={1075} y={352} fontFamily={MONO} fontSize={19} fontWeight={800} fill={C.red}>
                      SHALLOW ICE · SCATTERS LIGHT FAST
                    </text>
                    <path
                      d="M 1090,445 L 1220,445 L 1275,380 L 1320,490 L 1380,410"
                      fill="none"
                      stroke={C.cyan}
                      strokeWidth={3.5}
                      strokeDasharray="8 6"
                      opacity={0.75}
                    />
                    <SvgCross x={1690} y={346} size={22} color={C.red} />

                    {/* Deep crystal panel */}
                    <rect x={1040} y={555} width={695} height={225} rx={16} fill="#04152e" stroke={C.green} strokeWidth={2.5} />
                    <text x={1075} y={598} fontFamily={MONO} fontSize={19} fontWeight={800} fill={C.green}>
                      2 km DEEP ICE · CRYSTAL CLARITY
                    </text>
                    <SvgArrow x1={1090} y1={688} x2={1695} y2={688} color={C.cyan} width={5} head={14} />
                    <SvgCheck x={1690} y={592} size={22} color={C.green} />
                  </g>
                )}

                {/* Stage 6B: Clearer than Lab Glass -> >100m Blue Flash Rangefinder */}
                {stage2P > 0.02 && (
                  <g opacity={stage2P}>
                    <rect
                      x={130}
                      y={215}
                      width={1660}
                      height={635}
                      rx={24}
                      fill="#030a1a"
                      fillOpacity={0.84}
                      stroke={C.cyan}
                      strokeWidth={3}
                    />
                    <BadgeBox
                      x={475}
                      y={290}
                      text="CLEARER THAN LABORATORY GLASS"
                      color={C.green}
                      fontSize={21}
                      icon="check"
                    />
                    <BadgeBox
                      x={1360}
                      y={290}
                      text="OPTICAL ATTENUATION LENGTH: > 100 METERS"
                      color={C.cyan}
                      fontSize={21}
                    />

                    {/* Rangefinder distance axis */}
                    {[0, 25, 50, 75, 100].map((m) => {
                      const mx = 260 + (m / 100) * 1360;
                      const reached = flashP * 100 >= m;
                      return (
                        <g key={m}>
                          <line
                            x1={mx}
                            y1={420}
                            x2={mx}
                            y2={700}
                            stroke={reached ? C.cyan : "#1c365c"}
                            strokeWidth={m === 100 ? 3.5 : 2}
                            strokeDasharray="8 8"
                          />
                          <text
                            x={mx}
                            y={748}
                            textAnchor="middle"
                            fontFamily={MONO}
                            fontSize={22}
                            fontWeight={800}
                            fill={reached ? C.white : C.dim}
                          >
                            {m === 100 ? "100+ m" : `${m} m`}
                          </text>
                        </g>
                      );
                    })}

                    {/* Unscattered Single Blue Photon Pulse flying >100 m */}
                    {flashP > 0.02 && (
                      <g>
                        <line
                          x1={260}
                          y1={555}
                          x2={260 + flashP * 1360}
                          y2={555}
                          stroke={C.cyan}
                          strokeWidth={7}
                          style={{ filter: svgGlow(C.cyan, 12) }}
                        />
                        <circle
                          cx={260 + flashP * 1360}
                          cy={555}
                          r={18}
                          fill="#ffffff"
                          stroke={C.cyan}
                          strokeWidth={5}
                          style={{ filter: svgGlow(C.cyan, 18) }}
                        />
                        {flashP > 0.92 && (
                          <circle
                            cx={1620}
                            cy={555}
                            r={34 + 14 * Math.sin(frame * 0.25)}
                            fill="none"
                            stroke={C.green}
                            strokeWidth={4}
                          />
                        )}
                      </g>
                    )}

                    <text
                      x={960}
                      y={806}
                      textAnchor="middle"
                      fontFamily={INTER}
                      fontSize={23}
                      fontWeight={600}
                      fill={C.white}
                    >
                      One single blue light pulse crosses over a football field through pitch-black solid ice without scattering.
                    </text>
                  </g>
                )}
              </svg>
              <MinimalLabel
                x={960}
                y={938}
                text={
                  frame < cLabGlass - 8
                    ? "PRESSURE CRUSHES OUT EVERY MICROSCOPIC AIR BUBBLE"
                    : "BLUE LIGHT TRAVELS >100 METERS THROUGH CRYSTAL ICE"
                }
                color={frame >= cLabGlass - 8 ? C.cyan : C.gold}
                size={25}
                align="center"
                delay={b6Start + 6}
              />
            </div>
          );
        })()}
      </StageBeat>

      {/* ===================== BEAT 7 (81..97s): DeepCore Dense Infill (100 GeV -> ~10 GeV) ===================== */}
      <StageBeat frame={frame} from={b7Start - 4} to={b8Start + 4} fade={8}>
        {(() => {
          const p = ramp(frame, b7Start, b8Start, 0, 1);
          const dcP = ramp(frame, cDeepCore - 10, cDeepCore + 24, 0, 1);
          const dropP = ramp(frame, cHundredGeV - 4, cTenGeV + 18, 0, 1);
          const dmOrbsP = ramp(frame, cLighterDM - 10, cLighterDM + 14, 0, 1);
          const sliderY = 365 + dropP * 255;
          return (
            <div style={{ position: "absolute", inset: 0 }}>
              <KineticIllustration
                src="solardarkmatter/media/ch3-icecube-deep-grid.jpg"
                progress={p}
                zoomFrom={1.08}
                zoomTo={1.2}
                panYFrom={-10}
                panYTo={18}
                tintOpacity={0.56}
              />
              <svg
                width={1920}
                height={1080}
                viewBox="0 0 1920 1080"
                style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
              >
                <FactModelPill kind="experiment" x={960} y={44} />
                <BadgeBox
                  x={960}
                  y={110}
                  text={
                    frame < cTenGeV - 8
                      ? "LOWER-CENTER DENSE INFILL CLUSTER: DEEPCORE"
                      : "THRESHOLD DROPPED 100 GeV -> ~10 GeV FOR LIGHTER WIMPs"
                  }
                  color={C.green}
                  fontSize={22}
                />

                {/* Left Hero: Isometric IceCube highlighting DeepCore core */}
                <IceCubeDetectorBox cx={545} cy={530} size={470} deployProgress={1} deepCoreLit={dcP} />
                {dcP > 0.1 && (
                  <g opacity={dcP}>
                    <circle
                      cx={552}
                      cy={615}
                      r={72 + 16 * Math.sin(frame * 0.22)}
                      fill="none"
                      stroke={C.green}
                      strokeWidth={3}
                      strokeDasharray="10 8"
                    />
                    <BadgeBox x={545} y={840} text="DEEPCORE INNER ARRAY" color={C.green} fontSize={20} icon="check" />
                  </g>
                )}

                {/* Right Precision Energy Threshold Drop Gauge */}
                <rect
                  x={1015}
                  y={195}
                  width={795}
                  height={670}
                  rx={22}
                  fill="#050d21"
                  fillOpacity={0.93}
                  stroke={C.green}
                  strokeWidth={2.5}
                />
                <text x={1412} y={248} textAnchor="middle" fontFamily={MONO} fontSize={23} fontWeight={800} fill={C.white}>
                  ENERGY DETECTION FLOOR
                </text>

                {/* Vertical scale bar */}
                <rect x={1155} y={300} width={38} height={470} rx={12} fill="#0e1c38" stroke="#2c4d82" strokeWidth={2} />
                <rect x={1159} y={304} width={30} height={Math.max(40, sliderY - 304)} rx={10} fill={C.green} fillOpacity={0.28} />

                {/* 100 GeV marker */}
                <line x1={1135} y1={365} x2={1410} y2={365} stroke={C.gold} strokeWidth={3} strokeDasharray="8 6" />
                <text x={1425} y={372} fontFamily={MONO} fontSize={22} fontWeight={800} fill={C.gold}>
                  ~100 GeV (MAIN ARRAY)
                </text>

                {/* Live moving threshold bar dropping down to 10 GeV */}
                <line
                  x1={1125}
                  y1={sliderY}
                  x2={1415}
                  y2={sliderY}
                  stroke={C.green}
                  strokeWidth={5}
                  style={{ filter: svgGlow(C.green, 8) }}
                />
                <circle cx={1174} cy={sliderY} r={14} fill="#ffffff" stroke={C.green} strokeWidth={4} />
                <text x={1425} y={626} fontFamily={MONO} fontSize={24} fontWeight={800} fill={dropP > 0.85 ? C.green : C.dim}>
                  ~10 GeV (DEEPCORE FLOOR)
                </text>
                {dropP > 0.25 && (
                  <SvgArrow x1={1235} y1={380} x2={1235} y2={Math.max(400, sliderY - 12)} color={C.green} width={4.5} head={12} />
                )}

                {/* Unlocked lighter dark matter candidates inside 10-100 GeV window */}
                {dmOrbsP > 0.05 && (
                  <g opacity={dmOrbsP}>
                    <rect
                      x={1265}
                      y={665}
                      width={500}
                      height={165}
                      rx={16}
                      fill="#07211d"
                      stroke={C.green}
                      strokeWidth={2.5}
                    />
                    <text x={1515} y={708} textAnchor="middle" fontFamily={MONO} fontSize={19} fontWeight={800} fill={C.green}>
                      LIGHTER DARK MATTER WINDOW OPEN
                    </text>
                    {[-110, -35, 40, 115].map((dx, i) => (
                      <g key={i} transform={`translate(${1515 + dx}, 765)`}>
                        <circle
                          r={16 + 2 * Math.sin(frame * 0.2 + i)}
                          fill="#9d5cff"
                          stroke={C.cyan}
                          strokeWidth={2.5}
                          style={{ filter: svgGlow("#9d5cff", 8) }}
                        />
                        <text x={0} y={36} textAnchor="middle" fontFamily={MONO} fontSize={13} fontWeight={800} fill={C.cyan}>
                          {`${12 + i * 11} GeV`}
                        </text>
                      </g>
                    ))}
                    <SvgCheck x={1720} y={702} size={20} color={C.green} />
                  </g>
                )}
              </svg>
              <MinimalLabel
                x={960}
                y={938}
                text="DEEPCORE LOWERS THRESHOLD 10x -> TO ~10 GeV"
                color={C.green}
                size={26}
                align="center"
                delay={cDeepCore}
              />
            </div>
          );
        })()}
      </StageBeat>

      {/* ===================== BEAT 8 (97..112s): Neutrino Strikes Ice Atom -> Same-Line Muon ===================== */}
      <StageBeat frame={frame} from={b8Start - 4} to={b9Start + 4} fade={8}>
        {(() => {
          const p = ramp(frame, b8Start, b9Start, 0, 1);
          const inP = ramp(frame, cRareInstant - 6, cStrikesAtom, 0, 1);
          const hitP = fadeWindow(frame, cStrikesAtom - 4, cStrikesAtom + 8, cMuon + 25, cMuon + 55);
          const muonP = ramp(frame, cMuon - 12, b9Start + 6, 0, 1);
          const lineP = ramp(frame, cSameLine - 10, b9Start, 0, 1);
          const nuX = 240 + inP * 545;
          const muX = 815 + muonP * 840;
          return (
            <div style={{ position: "absolute", inset: 0 }}>
              <KineticIllustration
                src="solardarkmatter/media/ch4-bubble-free-glacial-ice.jpg"
                progress={p}
                zoomFrom={1.1}
                zoomTo={1.2}
                panXFrom={14}
                panXTo={-16}
                tintOpacity={0.44}
              />
              <svg
                width={1920}
                height={1080}
                viewBox="0 0 1920 1080"
                style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
              >
                <FactModelPill kind="fact" x={960} y={44} />
                <BadgeBox
                  x={960}
                  y={110}
                  text={
                    frame < cMuon - 8
                      ? "RARE COLLISION: SOLAR NEUTRINO STRIKES AN ICE ATOM"
                      : frame < cSameLine - 8
                        ? "CONVERTS INTO A FAST CHARGED PARTICLE: A MUON"
                        : "ROCKETING STRAIGHT AHEAD ON THE EXACT SAME LINE"
                  }
                  color={frame >= cSameLine - 8 ? C.gold : C.cyan}
                  fontSize={22}
                />

                {/* Interaction Stage Frame */}
                <rect
                  x={120}
                  y={210}
                  width={1680}
                  height={635}
                  rx={24}
                  fill="#040b1d"
                  fillOpacity={0.86}
                  stroke="#366ba8"
                  strokeWidth={2.5}
                />

                {/* Continuous same-line axis reference */}
                <line
                  x1={190}
                  y1={525}
                  x2={1730}
                  y2={525}
                  stroke={lineP > 0.2 ? C.gold : C.cyan}
                  strokeWidth={lineP > 0.2 ? 4 : 2}
                  strokeDasharray={lineP > 0.2 ? undefined : "12 10"}
                  opacity={0.4 + 0.55 * lineP}
                />

                {/* Water-Ice Atomic Nucleus Target at (805, 525) */}
                <g transform="translate(805, 525)">
                  <ellipse cx={0} cy={0} rx={110} ry={44} fill="none" stroke="#3675b8" strokeWidth={1.6} transform={`rotate(${frame * 1.4})`} />
                  <ellipse cx={0} cy={0} rx={110} ry={44} fill="none" stroke="#3675b8" strokeWidth={1.6} transform={`rotate(${60 - frame * 1.1})`} />
                  {[
                    [-12, -8, "#e64a4a"],
                    [10, -10, "#4ea8ff"],
                    [0, 10, "#e64a4a"],
                    [-14, 12, "#4ea8ff"],
                    [14, 8, "#ffd24d"],
                  ].map(([nx, ny, nc], idx) => (
                    <circle key={idx} cx={Number(nx)} cy={Number(ny)} r={12} fill={String(nc)} stroke="#071024" strokeWidth={2} />
                  ))}
                  <text x={0} y={145} textAnchor="middle" fontFamily={MONO} fontSize={20} fontWeight={800} fill={C.white}>
                    ICE ATOM NUCLEUS (H2O)
                  </text>
                </g>

                {/* Incoming Ghost Neutrino */}
                {inP < 0.99 && (
                  <g opacity={0.9}>
                    <line x1={220} y1={525} x2={nuX} y2={525} stroke={C.cyan} strokeWidth={3} strokeDasharray="8 8" />
                    <circle
                      cx={nuX}
                      cy={525}
                      r={14}
                      fill="none"
                      stroke={C.cyan}
                      strokeWidth={3}
                      strokeDasharray="5 4"
                      style={{ filter: svgGlow(C.cyan, 8) }}
                    />
                    <text x={Math.min(nuX, 530)} y={475} textAnchor="middle" fontFamily={MONO} fontSize={19} fontWeight={800} fill={C.cyan}>
                      GHOST NEUTRINO
                    </text>
                  </g>
                )}

                {/* Impact Shockwave Burst */}
                {hitP > 0.05 && (
                  <g opacity={hitP}>
                    <circle
                      cx={805}
                      cy={525}
                      r={24 + (1 - hitP) * 90}
                      fill="none"
                      stroke={C.gold}
                      strokeWidth={5}
                      style={{ filter: svgGlow(C.gold, 12) }}
                    />
                  </g>
                )}

                {/* Outgoing Relativistic Charged Muon (-1) */}
                {muonP > 0.02 && (
                  <g>
                    <line
                      x1={805}
                      y1={525}
                      x2={muX}
                      y2={525}
                      stroke={C.cyan}
                      strokeWidth={7}
                      style={{ filter: svgGlow(C.cyan, 10) }}
                    />
                    <circle
                      cx={muX}
                      cy={525}
                      r={22}
                      fill="#ffffff"
                      stroke={C.cyan}
                      strokeWidth={5}
                      style={{ filter: svgGlow(C.cyan, 16) }}
                    />
                    <BadgeBox x={1355} y={405} text="RELATIVISTIC MUON (-1 CHARGE)" color={C.cyan} fontSize={20} />
                  </g>
                )}

                {/* Exact same line confirmation */}
                {lineP > 0.05 && (
                  <BadgeBox
                    x={960}
                    y={765}
                    text="EXACT SAME DIRECTION LINE PRESERVED (~0.5 DEG)"
                    color={C.gold}
                    fontSize={21}
                    icon="check"
                    alpha={lineP}
                  />
                )}
              </svg>
              <MinimalLabel
                x={960}
                y={938}
                text="HIGH-ENERGY COLLISION LOCKS ONTO THE SUN'S EXACT LINE"
                color={C.white}
                size={25}
                align="center"
                delay={cMuon - 10}
              />
            </div>
          );
        })()}
      </StageBeat>

      {/* ===================== BEAT 9 (112..124s): Light Speed in Vacuum vs Slowing 24% in Ice ===================== */}
      <StageBeat frame={frame} from={b9Start - 4} to={b10Start + 4} fade={8}>
        {(() => {
          const vacP = ramp(frame, cEmptySpace - 10, b10Start, 0.05, 1);
          const iceP = ramp(frame, cSlowsQuarter - 18, b10Start + 8, 0.05, 1);
          const lightVacX = 240 + vacP * 1340;
          const muonVacX = 240 + vacP * 1240;
          const lightIceX = 240 + iceP * 920; // ~76% c (slower)
          const muonIceX = 240 + iceP * 1340; // ~99.9% c (outruns!)
          const overtake = muonIceX > lightIceX + 60 && frame >= cSlowsQuarter - 8;
          return (
            <div style={{ position: "absolute", inset: 0 }}>
              <svg
                width={1920}
                height={1080}
                viewBox="0 0 1920 1080"
                style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
              >
                <FactModelPill kind="fact" x={960} y={44} />
                <BadgeBox
                  x={960}
                  y={110}
                  text={
                    frame < cSlowsQuarter - 8
                      ? "VACUUM SPEED LIMIT: NOTHING BEATS LIGHT IN EMPTY SPACE"
                      : "INSIDE SOLID ICE: LIGHT SLOWS BY ~24% AND LOSES!"
                  }
                  color={frame >= cSlowsQuarter - 8 ? C.cyan : C.gold}
                  fontSize={22}
                />

                {/* LANE 1: EMPTY SPACE (VACUUM) */}
                <rect x={140} y={200} width={1640} height={290} rx={20} fill="#050d20" stroke="#366ba8" strokeWidth={2.5} />
                <text x={185} y={252} fontFamily={MONO} fontSize={21} fontWeight={800} fill={C.gold}>
                  LANE 1 · EMPTY SPACE (VACUUM)
                </text>
                <BadgeBox x={1510} y={248} text="100% c · LIMIT UNBROKEN" color={C.green} fontSize={17} icon="check" />
                <line x1={220} y1={345} x2={1620} y2={345} stroke="#233b66" strokeWidth={2} strokeDasharray="8 8" />
                <line x1={220} y1={420} x2={1620} y2={420} stroke="#233b66" strokeWidth={2} strokeDasharray="8 8" />

                {/* Photon winning cleanly in vacuum */}
                <circle cx={lightVacX} cy={345} r={18} fill={C.gold} style={{ filter: svgGlow(C.gold, 14) }} />
                <text x={Math.min(lightVacX, 1480)} y={315} textAnchor="middle" fontFamily={MONO} fontSize={17} fontWeight={800} fill={C.gold}>
                  PHOTON (100% c)
                </text>
                <circle cx={muonVacX} cy={420} r={16} fill={C.cyan} style={{ filter: svgGlow(C.cyan, 10) }} />
                <text x={Math.min(muonVacX, 1480)} y={462} textAnchor="middle" fontFamily={MONO} fontSize={17} fontWeight={800} fill={C.cyan}>
                  MUON (99.9% c)
                </text>

                {/* LANE 2: SOLID ANTARCTIC ICE */}
                <rect x={140} y={535} width={1640} height={320} rx={20} fill="#071d3d" fillOpacity={0.94} stroke={C.cyan} strokeWidth={3} />
                <text x={185} y={588} fontFamily={MONO} fontSize={21} fontWeight={800} fill={C.cyan}>
                  LANE 2 · SOLID ANTARCTIC ICE (n = 1.31)
                </text>
                <BadgeBox x={1495} y={584} text="LIGHT SLOWS ~24% -> MUON WINS!" color={C.cyan} fontSize={17} />

                <line x1={220} y1={685} x2={1620} y2={685} stroke="#284d80" strokeWidth={2} strokeDasharray="8 8" />
                <line x1={220} y1={775} x2={1620} y2={775} stroke="#284d80" strokeWidth={2} strokeDasharray="8 8" />

                {/* Light dragging behind in ice */}
                <circle cx={lightIceX} cy={685} r={18} fill="#ffaa33" style={{ filter: svgGlow("#ffaa33", 10) }} />
                <text x={Math.min(lightIceX, 1320)} y={655} textAnchor="middle" fontFamily={MONO} fontSize={17} fontWeight={800} fill="#ffaa33">
                  LIGHT IN ICE (~76% c)
                </text>

                {/* Muon rocketing ahead */}
                <circle cx={muonIceX} cy={775} r={18} fill="#ffffff" stroke={C.cyan} strokeWidth={5} style={{ filter: svgGlow(C.cyan, 16) }} />
                <text x={Math.min(muonIceX, 1480)} y={744} textAnchor="middle" fontFamily={MONO} fontSize={18} fontWeight={800} fill={C.cyan}>
                  MUON (99.9% c · FASTER IN ICE)
                </text>

                {overtake && (
                  <g>
                    <line x1={lightIceX} y1={685} x2={muonIceX} y2={775} stroke={C.gold} strokeWidth={2.5} strokeDasharray="6 5" />
                    <line x1={muonIceX} y1={795} x2={muonIceX} y2={840} stroke={C.gold} strokeWidth={2.5} opacity={0.85} />
                    <text x={Math.min(muonIceX, 1480)} y={834} textAnchor="middle" fontFamily={MONO} fontSize={16} fontWeight={800} fill={C.gold}>
                      OVERTAKES LIGHT IN ICE!
                    </text>
                  </g>
                )}
              </svg>
              <MinimalLabel
                x={960}
                y={938}
                text="RELATIVITY HOLDS IN VACUUM · MUON OUTRUNS LIGHT IN ICE"
                color={C.white}
                size={25}
                align="center"
                delay={b9Start + 8}
              />
            </div>
          );
        })()}
      </StageBeat>

      {/* ===================== BEAT 10 (124..136s): Speedboat Outrunning Ripples -> Sharp V-Wake ===================== */}
      <StageBeat frame={frame} from={b10Start - 4} to={b11Start + 4} fade={8}>
        {(() => {
          const p = ramp(frame, b10Start, b11Start, 0, 1);
          const wakeP = ramp(frame, cVWake - 12, cVWake + 14, 0, 1);
          const boatX = 960;
          const boatY = 580 - p * 270;
          return (
            <div style={{ position: "absolute", inset: 0 }}>
              <KineticIllustration
                src="solardarkmatter/media/analogy-speedboat-wake.jpg"
                progress={p}
                zoomFrom={1.06}
                zoomTo={1.16}
                panYFrom={14}
                panYTo={-14}
                tintOpacity={0.22}
              />
              <svg
                width={1920}
                height={1080}
                viewBox="0 0 1920 1080"
                style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
              >
                <AnalogyPill x={960} y={44} />
                <BadgeBox
                  x={960}
                  y={110}
                  text={
                    frame < cVWake - 8
                      ? "BOAT TRAVELS FASTER THAN WATER RIPPLES SPREAD OUT"
                      : "PILED-UP RIPPLES FORM A SHARP V-SHAPED WAKE"
                  }
                  color={C.cyan}
                  fontSize={22}
                />

                {/* Animated trailing spherical water ripple circles proving upward boat > ripple speed */}
                {[0.14, 0.28, 0.42, 0.56, 0.7, 0.84].map((offset, idx) => {
                  const cy = boatY + offset * 440;
                  const rad = offset * 225;
                  return (
                    <circle
                      key={idx}
                      cx={boatX}
                      cy={cy}
                      r={rad}
                      fill="none"
                      stroke={C.cyan}
                      strokeWidth={2.5}
                      opacity={0.68 - idx * 0.07}
                    />
                  );
                })}

                {/* Glowing Tangent V-Wake Envelopes aligned with vertical wake */}
                {frame >= cFasterRipples - 12 && (
                  <g opacity={clamp01(0.45 + 0.55 * wakeP)}>
                    <line
                      x1={boatX}
                      y1={boatY}
                      x2={boatX - 270}
                      y2={boatY + 455}
                      stroke={C.gold}
                      strokeWidth={4.5}
                      style={{ filter: svgGlow(C.gold, 10) }}
                    />
                    <line
                      x1={boatX}
                      y1={boatY}
                      x2={boatX + 270}
                      y2={boatY + 455}
                      stroke={C.gold}
                      strokeWidth={4.5}
                      style={{ filter: svgGlow(C.gold, 10) }}
                    />
                  </g>
                )}

                {/* Upward boat speed chevron */}
                <polygon
                  points={`${boatX},${boatY - 36} ${boatX - 18},${boatY + 24} ${boatX},${boatY + 10} ${boatX + 18},${boatY + 24}`}
                  fill="#ffffff"
                  stroke={C.cyan}
                  strokeWidth={3}
                  style={{ filter: svgGlow(C.cyan, 14) }}
                />

                {/* Clean corner geometry badges */}
                <BadgeBox
                  x={435}
                  y={800}
                  text="BOAT SPEED > RIPPLE SPREAD SPEED"
                  color={C.gold}
                  fontSize={19}
                />
                {wakeP > 0.1 && (
                  <BadgeBox
                    x={1485}
                    y={800}
                    text="CONSTRUCTIVE CRESTS -> SHARP V-WAKE"
                    color={C.cyan}
                    fontSize={19}
                    icon="check"
                    alpha={wakeP}
                  />
                )}
              </svg>
              <MinimalLabel
                x={960}
                y={938}
                text="PILED-UP WAVELETS CREATE AN INSTANT V-SHAPED SHOCK FRONT"
                color={C.white}
                size={25}
                align="center"
                delay={cFasterRipples - 6}
              />
            </div>
          );
        })()}
      </StageBeat>

      {/* ===================== BEAT 11 (136..152s): Cherenkov Radiation — 41-Degree Blue Optical Sonic Boom ===================== */}
      <StageBeat frame={frame} from={b11Start - 4} to={b12Start + 4} fade={8}>
        {(() => {
          const p = ramp(frame, b11Start, b12Start, 0, 1);
          const sonicP = ramp(frame, cOpticalSonicBoom - 10, cCherenkov + 10, 0, 1);
          const angleP = ramp(frame, cFortyOne - 10, cFortyOne + 14, 0, 1);
          const headX = 520 + p * 840;
          const headY = 670 - p * 310;
          const dx = 840;
          const dy = -310;
          const len = Math.hypot(dx, dy);
          const ux = dx / len;
          const uy = dy / len;
          const px = -uy;
          const py = ux;
          const degNow = Math.round(angleP * 41);
          const coneLen = 460 * sonicP;
          const halfW = coneLen * Math.tan((41 * Math.PI) / 180) * 0.72;
          return (
            <div style={{ position: "absolute", inset: 0 }}>
              <KineticIllustration
                src="solardarkmatter/media/ch4-bubble-free-glacial-ice.jpg"
                progress={p}
                zoomFrom={1.08}
                zoomTo={1.18}
                tintOpacity={0.42}
              />
              <svg
                width={1920}
                height={1080}
                viewBox="0 0 1920 1080"
                style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
              >
                <defs>
                  <linearGradient
                    id="ch4_b11_cone"
                    gradientUnits="userSpaceOnUse"
                    x1={headX - ux * 460}
                    y1={headY - uy * 460}
                    x2={headX}
                    y2={headY}
                  >
                    <stop offset="0%" stopColor={C.cyan} stopOpacity={0.04} />
                    <stop offset="100%" stopColor={C.cyan} stopOpacity={0.55} />
                  </linearGradient>
                </defs>

                <FactModelPill kind="fact" x={960} y={44} />
                <BadgeBox
                  x={960}
                  y={110}
                  text={
                    frame < cCherenkov - 8
                      ? "MUON OUTRUNS LIGHT -> OPTICAL SONIC BOOM"
                      : "CHERENKOV RADIATION · RAZOR-SHARP 41-DEGREE BLUE CONE"
                  }
                  color={C.cyan}
                  fontSize={22}
                />

                {/* Trailing Spherical Light Wavelets */}
                {[0.14, 0.28, 0.42, 0.56].map((off, idx) => (
                  <circle
                    key={idx}
                    cx={headX - ux * off * 500}
                    cy={headY - uy * off * 500}
                    r={off * 240}
                    fill="none"
                    stroke="#6be2ff"
                    strokeWidth={2}
                    opacity={0.45}
                  />
                ))}

                {/* Volumetric Cherenkov Blue Shock Cone */}
                <polygon
                  points={`${headX},${headY} ${headX - ux * coneLen + px * halfW},${headY - uy * coneLen + py * halfW} ${headX - ux * coneLen - px * halfW},${headY - uy * coneLen - py * halfW}`}
                  fill="url(#ch4_b11_cone)"
                  stroke={C.cyan}
                  strokeWidth={3.5}
                  style={{ filter: svgGlow(C.cyan, 14) }}
                />

                {/* Glowing muon track core */}
                <line
                  x1={headX - ux * 540}
                  y1={headY - uy * 540}
                  x2={headX}
                  y2={headY}
                  stroke="#ffffff"
                  strokeWidth={5}
                  style={{ filter: svgGlow(C.cyan, 10) }}
                />
                <circle
                  cx={headX}
                  cy={headY}
                  r={18}
                  fill="#ffffff"
                  stroke={C.cyan}
                  strokeWidth={5}
                  style={{ filter: svgGlow(C.cyan, 18) }}
                />

                {/* Animated 41 Degree Protractor Wedge */}
                {frame >= cFortyOne - 14 && (
                  <g opacity={ramp(frame, cFortyOne - 14, cFortyOne + 6, 0, 1)}>
                    <path
                      d={`M ${headX - ux * 160},${headY - uy * 160} A 160 160 0 0 0 ${headX - ux * 130 + px * 110},${headY - uy * 130 + py * 110}`}
                      fill="none"
                      stroke={C.gold}
                      strokeWidth={4}
                    />
                    <text
                      x={headX - ux * 185 + px * 58}
                      y={headY - uy * 185 + py * 58}
                      fontFamily={MONO}
                      fontSize={22}
                      fontWeight={800}
                      fill={C.gold}
                    >
                      {degNow} DEG
                    </text>
                    <BadgeBox
                      x={1450}
                      y={765}
                      text={`CONE ANGLE: ${degNow} DEG BLUE LIGHT`}
                      color={C.gold}
                      fontSize={22}
                      icon="check"
                    />
                  </g>
                )}

                {frame >= cCherenkov - 10 && (
                  <BadgeBox
                    x={470}
                    y={765}
                    text="OPTICAL SONIC BOOM IN ICE"
                    color={C.cyan}
                    fontSize={21}
                  />
                )}
              </svg>
              <MinimalLabel
                x={960}
                y={938}
                text="CHERENKOV RADIATION · 41-DEGREE BLUE LIGHT CONE"
                color={C.cyan}
                size={26}
                align="center"
                delay={cCherenkov - 8}
              />
            </div>
          );
        })()}
      </StageBeat>

      {/* ===================== BEAT 12 (152..162s): Nanosecond Clocks Trace a 3D Arrow Back to the Sun ===================== */}
      <StageBeat frame={frame} from={b12Start - 4} to={b13Start + 4} fade={8}>
        {(() => {
          const p = ramp(frame, b12Start, b13Start, 0, 1);
          const sweepP = ramp(frame, b12Start + 4, cArrowSun + 15, 0.1, 0.96);
          const arrowP = ramp(frame, cArrowSun - 8, cArrowSun + 16, 0, 1);
          const nsTick = Math.round(sweepP * 840);
          return (
            <div style={{ position: "absolute", inset: 0 }}>
              <KineticIllustration
                src="solardarkmatter/media/ch3-icecube-deep-grid.jpg"
                progress={p}
                zoomFrom={1.06}
                zoomTo={1.14}
                tintOpacity={0.62}
              />
              <svg
                width={1920}
                height={1080}
                viewBox="0 0 1920 1080"
                style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
              >
                <FactModelPill kind="experiment" x={960} y={44} />
                <BadgeBox
                  x={960}
                  y={110}
                  text={
                    frame < cNanosecond - 8
                      ? "BLUE CONE SWEEPS ACROSS FROZEN SENSOR STRINGS"
                      : frame < cArrowSun - 8
                        ? "NANOSECOND CLOCKS LOG EXACT ARRIVAL TIMESTAMPS"
                        : "3D VECTOR RECONSTRUCTED -> STRAIGHT BACK TO THE SUN"
                  }
                  color={frame >= cArrowSun - 8 ? C.gold : C.cyan}
                  fontSize={22}
                />

                {/* Left-Center IceCube Detector being swept */}
                <IceCubeDetectorBox cx={565} cy={535} size={465} deployProgress={1} muonProgress={sweepP} />

                {/* Right: Sun Target Reticle + Live Nanosecond Arrival Table */}
                <CroppedSunDisc cx={1485} cy={320} r={120} clipId="ch4_b12_sun" strokeColor={C.gold} />
                <circle cx={1485} cy={320} r={148} fill="none" stroke={C.gold} strokeWidth={2.5} strokeDasharray="10 8" />
                <text x={1485} y={482} textAnchor="middle" fontFamily={MONO} fontSize={20} fontWeight={800} fill={C.gold}>
                  SOLAR ORIGIN LOCKED
                </text>

                {/* Reconstructed 3D Arrow back toward Sun */}
                {arrowP > 0.05 && (
                  <g opacity={arrowP}>
                    <SvgArrow
                      x1={765}
                      y1={465}
                      x2={765 + (1335 - 765) * arrowP}
                      y2={465 + (342 - 465) * arrowP}
                      color={C.gold}
                      width={6}
                      head={16}
                    />
                    <BadgeBox x={1045} y={290} text="3D TRACK -> SUN" color={C.gold} fontSize={19} icon="check" />
                  </g>
                )}

                {/* Nanosecond Timing Telemetry Log Card */}
                <rect
                  x={1125}
                  y={525}
                  width={685}
                  height={335}
                  rx={20}
                  fill="#050d21"
                  fillOpacity={0.94}
                  stroke={C.cyan}
                  strokeWidth={2.5}
                />
                <text x={1467} y={576} textAnchor="middle" fontFamily={MONO} fontSize={22} fontWeight={800} fill={C.cyan}>
                  NANOSECOND TRIGGER CLOCK: {nsTick} ns
                </text>
                {[
                  { str: "STRING 36 · DOM 48", t: "+084 ns", thr: 0.25, col: "#ff5c5c" },
                  { str: "STRING 45 · DOM 32", t: "+292 ns", thr: 0.45, col: "#ffae42" },
                  { str: "STRING 54 · DOM 19", t: "+518 ns", thr: 0.65, col: C.gold },
                  { str: "STRING 63 · DOM 07", t: "+744 ns", thr: 0.85, col: C.cyan },
                ].map((row, i) => {
                  const hit = sweepP >= row.thr;
                  const ry = 626 + i * 54;
                  return (
                    <g key={i} opacity={hit ? 1 : 0.28}>
                      <circle cx={1185} cy={ry} r={10} fill={row.col} />
                      <text x={1215} y={ry + 6} fontFamily={MONO} fontSize={19} fontWeight={700} fill={C.white}>
                        {row.str}
                      </text>
                      <text x={1750} y={ry + 6} textAnchor="end" fontFamily={MONO} fontSize={20} fontWeight={800} fill={row.col}>
                        {row.t}
                      </text>
                    </g>
                  );
                })}
              </svg>
              <MinimalLabel
                x={960}
                y={938}
                text="NANOSECOND TIMING DRAWS A 3D ARROW TO THE SUN"
                color={C.gold}
                size={25}
                align="center"
                delay={cNanosecond - 8}
              />
            </div>
          );
        })()}
      </StageBeat>

      {/* ===================== BEAT 13 (162..183s): The Next Big Catch — Blizzard of 1 Billion Fake Atmospheric Muons ===================== */}
      <StageBeat frame={frame} from={b13Start - 4} to={b14Start + 4} fade={8}>
        {(() => {
          const p = ramp(frame, b13Start, b14Start, 0, 1);
          const raysP = ramp(frame, cCosmicRays - 10, cBillionsMuons, 0, 1);
          const rainP = ramp(frame, cBillionsMuons - 8, cBlizzardFake + 30, 0, 1);
          const catchP = ramp(frame, cBlizzardFake - 10, cBlizzardFake + 14, 0, 1);
          return (
            <div style={{ position: "absolute", inset: 0 }}>
              <KineticIllustration
                src="solardarkmatter/media/ch4-cosmic-ray-atmosphere.jpg"
                progress={p}
                zoomFrom={1.06}
                zoomTo={1.16}
                panYFrom={-8}
                panYTo={14}
                tintOpacity={0.28}
              />
              <svg
                width={1920}
                height={1080}
                viewBox="0 0 1920 1080"
                style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
              >
                <FactModelPill kind="limit" x={960} y={44} />
                <BadgeBox
                  x={960}
                  y={110}
                  text={
                    frame < cCosmicRays - 8
                      ? "WAIT — HERE IS THE NEXT BIG DEALBREAKER CATCH"
                      : frame < cBlizzardFake - 8
                        ? "COSMIC RAYS SLAM ATMOSPHERE -> BILLIONS OF DOWNWARD MUONS"
                        : "1 SOLAR SIGNAL LOST IN A BLIZZARD OF FAKE TRIGGERS"
                  }
                  color={C.red}
                  fontSize={22}
                  icon="cross"
                />

                {/* Cosmic Ray Showers Impacting Upper Atmosphere (~y=210 -> y=470) */}
                {raysP > 0.05 &&
                  Array.from({ length: 12 }).map((_, i) => {
                    const sx = 240 + i * 130;
                    const sy = 190 + ((i * 53) % 45);
                    const ey = 465 + ((i * 37) % 55);
                    return (
                      <g key={i} opacity={clamp01(raysP * 1.4)}>
                        <line x1={sx - 25} y1={sy} x2={sx} y2={ey} stroke="#ff9640" strokeWidth={2.5} />
                        <circle cx={sx} cy={ey} r={5} fill="#ffffff" stroke="#ff5555" strokeWidth={2} />
                        {/* Downward muon swarm streaks above cards */}
                        {[-14, 0, 14].map((dx, k) => {
                          const prog = ((frame * 0.055 + i * 0.21 + k * 0.34) % 1);
                          const yy = ey + prog * 130;
                          return (
                            <line
                              key={k}
                              x1={sx + dx * 0.5}
                              y1={yy}
                              x2={sx + dx}
                              y2={yy + 36}
                              stroke="#ff4b5c"
                              strokeWidth={3}
                              opacity={rainP * 0.85}
                            />
                          );
                        })}
                      </g>
                    );
                  })}

                {/* Subterranean IceCube Box swamped by red flashes + 1 tiny cyan solar dot */}
                <rect
                  x={665}
                  y={670}
                  width={590}
                  height={195}
                  rx={18}
                  fill="#050d20"
                  fillOpacity={0.94}
                  stroke={C.red}
                  strokeWidth={3}
                />
                <text x={960} y={712} textAnchor="middle" fontFamily={MONO} fontSize={20} fontWeight={800} fill={C.red}>
                  DOWNWARD MUON NOISE STORM (~3,000 / SECOND)
                </text>
                {Array.from({ length: 24 }).map((_, i) => {
                  const mx = 710 + ((i * 83) % 500);
                  const my = 740 + ((i * 47) % 100);
                  const blink = 0.25 + 0.75 * Math.abs(Math.sin(frame * 0.3 + i));
                  return <circle key={i} cx={mx} cy={my} r={5} fill={C.red} opacity={rainP * blink} />;
                })}
                {/* Tiny buried 1 real solar signal dot */}
                <circle
                  cx={960}
                  cy={795}
                  r={7.5}
                  fill={C.cyan}
                  opacity={0.8 + 0.2 * Math.sin(frame * 0.25)}
                  style={{ filter: svgGlow(C.cyan, 12) }}
                />

                {/* Counter Box on bottom-right */}
                <rect x={1320} y={665} width={490} height={195} rx={18} fill="#061026" fillOpacity={0.95} stroke={C.red} strokeWidth={2.5} />
                <text x={1565} y={722} textAnchor="middle" fontFamily={MONO} fontSize={26} fontWeight={800} fill={C.red}>
                  ~1,000,000,000 : 1
                </text>
                <text x={1565} y={766} textAnchor="middle" fontFamily={INTER} fontSize={20} fontWeight={600} fill={C.white}>
                  Fake downward cosmic muons
                </text>
                <text x={1565} y={798} textAnchor="middle" fontFamily={INTER} fontSize={20} fontWeight={600} fill={C.cyan}>
                  per 1 genuine solar neutrino
                </text>
              </svg>
              {/* Bottom-left Dealbreaker Callout Card placed cleanly ABOVE svg */}
              <div style={{ position: "absolute", left: 105, top: 665 }}>
                <CalloutCard
                  title="THE DEALBREAKER CATCH"
                  subtitle="1 real solar neutrino lost inside a blizzard of 1,000,000,000 downward cosmic-ray muons."
                  color={C.red}
                  width={490}
                  alpha={catchP}
                  style={{ background: "rgba(6, 14, 34, 0.96)" }}
                />
              </div>
              <MinimalLabel
                x={960}
                y={938}
                text="LOOKING UPWARDS = BLINDED BY A BILLION FAKE SIGNALS"
                color={C.red}
                size={25}
                align="center"
                delay={cBillionsMuons}
              />
            </div>
          );
        })()}
      </StageBeat>

      {/* ===================== BEAT 14 (183..207s): Stadium Whisper vs 12,000-km Stone Wall ===================== */}
      <StageBeat frame={frame} from={b14Start - 4} to={b15Start + 4} fade={8}>
        {(() => {
          const p = ramp(frame, b14Start, b15Start, 0, 1);
          const stageBP = ramp(frame, cPressEar - 12, cPressEar + 12, 0, 1);
          const diesP = ramp(frame, cNoiseDies - 8, cNoiseDies + 14, 0, 1);
          const ghostP = ramp(frame, cGhostSound - 12, cGhostSound + 18, 0, 1);
          const waveOffset = frame * 0.24;
          return (
            <div style={{ position: "absolute", inset: 0 }}>
              {/* Stage A Background: Roaring Stadium Floodlights */}
              {stageBP < 0.98 && (
                <div style={{ position: "absolute", inset: 0, opacity: 1 - stageBP }}>
                  <KineticIllustration
                    src="solardarkmatter/media/ch0-stadium-floodlight.jpg"
                    progress={p}
                    zoomFrom={1.06}
                    zoomTo={1.15}
                    tintOpacity={0.34}
                  />
                </div>
              )}
              <svg
                width={1920}
                height={1080}
                viewBox="0 0 1920 1080"
                style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
              >
                <defs>
                  <linearGradient
                    id="ch4_b14_stone"
                    gradientUnits="userSpaceOnUse"
                    x1={660}
                    y1={0}
                    x2={1250}
                    y2={0}
                  >
                    <stop offset="0%" stopColor="#1e293b" />
                    <stop offset="50%" stopColor="#334155" />
                    <stop offset="100%" stopColor="#0f172a" />
                  </linearGradient>
                </defs>

                <AnalogyPill x={960} y={44} />
                <BadgeBox
                  x={960}
                  y={110}
                  text={
                    frame < cPressEar - 8
                      ? "STADIUM CROWD DROWNS OUT EVERY WHISPER FROM OUTSIDE"
                      : "12,000 km SOLID STONE WALL: CROWD NOISE DIES · GHOST PASSES"
                  }
                  color={frame >= cGhostSound - 8 ? C.cyan : frame >= cPressEar - 8 ? C.gold : C.red}
                  fontSize={22}
                />

                {/* STAGE 14A: Roaring Stadium drowning faint whisper */}
                {stageBP < 0.98 && (
                  <g opacity={1 - stageBP}>
                    {[1, 2, 3, 4].map((k) => (
                      <path
                        key={k}
                        d={`M ${540 - k * 55},340 Q 960,${420 + k * 70 + 18 * Math.sin(frame * 0.25 + k)} ${1380 + k * 55},340`}
                        fill="none"
                        stroke={C.red}
                        strokeWidth={5}
                        opacity={0.72 - k * 0.12}
                      />
                    ))}
                    <BadgeBox x={960} y={330} text="ROARING STADIUM NOISE OVERHEAD" color={C.red} fontSize={22} icon="cross" />
                    <circle cx={960} cy={725} r={16 + 10 * ((frame * 0.04) % 1)} fill="none" stroke={C.cyan} strokeWidth={2.5} opacity={0.55} />
                    <text x={960} y={775} textAnchor="middle" fontFamily={MONO} fontSize={20} fontWeight={800} fill={C.cyan}>
                      TINY WHISPER FROM OUTSIDE (UNHEARD)
                    </text>
                    {frame >= cNeverHear - 10 && (
                      <BadgeBox x={960} y={840} text="NEVER HEAR A THING LOOKING UP" color={C.red} fontSize={20} icon="cross" />
                    )}
                  </g>
                )}

                {/* STAGE 14B: 12,000-km Stone Wall Blocking Crowd Noise, Passing Ghost Sound */}
                {stageBP > 0.02 && (
                  <g opacity={stageBP}>
                    {/* Left Noisy Outside Arena */}
                    <rect x={95} y={190} width={565} height={685} rx={18} fill="#1f0912" fillOpacity={0.78} stroke={C.red} strokeWidth={2} />
                    <text x={375} y={248} textAnchor="middle" fontFamily={MONO} fontSize={22} fontWeight={800} fill={C.red}>
                      ROARING OUTSIDE CROWD
                    </text>
                    {/* Crashing crimson sound waves dying on rock face */}
                    {[340, 460, 580, 700].map((wy, i) => (
                      <g key={i}>
                        <path
                          d={`M 140,${wy} Q 340,${wy + 38 * Math.sin(waveOffset + i)} 520,${wy} Q 600,${wy - 22} 652,${wy}`}
                          fill="none"
                          stroke={C.red}
                          strokeWidth={4.5}
                          opacity={0.85}
                        />
                        {diesP > 0.1 && <SvgCross x={635} y={wy} size={18} color={C.red} alpha={diesP} />}
                      </g>
                    ))}
                    <BadgeBox x={375} y={810} text="NOISE DIES ON THE WALL" color={C.red} fontSize={18} icon="cross" alpha={Math.max(0.2, diesP)} />

                    {/* Center 12,000-km Solid Granite Stone Wall */}
                    <rect
                      x={660}
                      y={190}
                      width={590}
                      height={685}
                      rx={12}
                      fill="url(#ch4_b14_stone)"
                      stroke="#64748b"
                      strokeWidth={3}
                    />
                    {/* Strata cracks & granite lines */}
                    {[280, 390, 500, 610, 730].map((sy, idx) => (
                      <line
                        key={idx}
                        x1={675}
                        y1={sy}
                        x2={1235}
                        y2={sy + (idx % 2 === 0 ? 18 : -14)}
                        stroke="#475569"
                        strokeWidth={2}
                        strokeDasharray="24 14"
                      />
                    ))}
                    <text x={955} y={258} textAnchor="middle" fontFamily={MONO} fontSize={24} fontWeight={800} fill={C.white}>
                      12,000-km SOLID STONE WALL
                    </text>

                    {/* Right Quiet Side + Listener pressing ear against rock */}
                    <rect x={1250} y={190} width={575} height={685} rx={18} fill="#041226" fillOpacity={0.92} stroke={C.cyan} strokeWidth={2.5} />
                    <text x={1537} y={248} textAnchor="middle" fontFamily={MONO} fontSize={22} fontWeight={800} fill={C.cyan}>
                      DEAD SILENT LISTENER
                    </text>
                    {/* Clean listener silhouette head pressed flat to stone wall */}
                    <g transform="translate(1318, 520)">
                      <path d="M -25,115 Q -15,30 35,35 L 75,115 Z" fill="#17345c" stroke={C.cyan} strokeWidth={2.5} />
                      <circle cx={15} cy={-18} r={46} fill="#17345c" stroke={C.cyan} strokeWidth={2.8} />
                      {/* Ear pressed flush near x=-32 inside stone border */}
                      <circle cx={-34} cy={-15} r={14} fill="#091a34" stroke={C.gold} strokeWidth={2.8} />
                    </g>

                    {/* Serene Cyan Ghost Signal Walking Straight Through Stone Rock */}
                    {ghostP > 0.04 && (
                      <g opacity={ghostP}>
                        <path
                          d={`M 230,505 ${Array.from({ length: 18 })
                            .map((_, k) => {
                              const x = 230 + (k + 1) * 58 * ghostP;
                              const y = 505 + Math.sin(k * 1.15 - frame * 0.25) * 18;
                              return `L ${x.toFixed(1)},${y.toFixed(1)}`;
                            })
                            .join(" ")}`}
                          fill="none"
                          stroke={C.cyan}
                          strokeWidth={5.5}
                          style={{ filter: svgGlow(C.cyan, 12) }}
                        />
                        {ghostP > 0.9 && (
                          <circle
                            cx={1284}
                            cy={505}
                            r={12 + 4 * Math.sin(frame * 0.25)}
                            fill="#ffffff"
                            stroke={C.cyan}
                            strokeWidth={4}
                            style={{ filter: svgGlow(C.cyan, 14) }}
                          />
                        )}
                        <BadgeBox
                          x={1540}
                          y={810}
                          text="GHOST SOUND WALKS THROUGH ROCK"
                          color={C.cyan}
                          fontSize={17}
                          icon="check"
                        />
                      </g>
                    )}
                  </g>
                )}
              </svg>
              <MinimalLabel
                x={960}
                y={938}
                text={
                  frame < cPressEar - 8
                    ? "LOOKING INTO THE CROWD DROWNS EVERYTHING OUT"
                    : "A 12,000-km STONE WALL SILENCES ALL SURFACE NOISE"
                }
                color={frame >= cGhostSound - 8 ? C.cyan : C.white}
                size={25}
                align="center"
                delay={b14Start + 6}
              />
            </div>
          );
        })()}
      </StageBeat>

      {/* ===================== BEAT 15 (207..221s): Antarctic Winter Trick — March to September ===================== */}
      <StageBeat frame={frame} from={b15Start - 4} to={b16Start + 4} fade={8}>
        {(() => {
          const calP = ramp(frame, cMarchSept - 8, cNeverRises + 10, 0, 1);
          const underP = ramp(frame, cUnderneath - 10, b16Start, 0, 1);
          const months = ["MAR", "APR", "MAY", "JUN", "JUL", "AUG", "SEP"];
          const litMonths = Math.floor(calP * 7.5);
          return (
            <div style={{ position: "absolute", inset: 0 }}>
              <svg
                width={1920}
                height={1080}
                viewBox="0 0 1920 1080"
                style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
              >
                <defs>
                  <clipPath id="ch4_b15_earth">
                    <circle cx={580} cy={405} r={195} />
                  </clipPath>
                </defs>

                <FactModelPill kind="fact" x={960} y={44} />
                <BadgeBox
                  x={960}
                  y={110}
                  text={
                    frame < cMarchSept - 8
                      ? "ICECUBE'S ANTARCTIC WINTER TRICK"
                      : "MARCH TO SEPTEMBER: SUN NEVER RISES ABOVE HORIZON"
                  }
                  color={C.cyan}
                  fontSize={22}
                />

                {/* Left Side: Earth with Antarctica at Top Pole + Sun Permanently Below */}
                <image
                  href={staticFile("solardarkmatter/media/ch4-earth-cutaway-shield.jpg")}
                  x={580 - 220}
                  y={405 - 220}
                  width={440}
                  height={440}
                  preserveAspectRatio="xMidYMid slice"
                  clipPath="url(#ch4_b15_earth)"
                />
                <circle cx={580} cy={405} r={195} fill="none" stroke={C.cyan} strokeWidth={3} />
                {/* South Pole IceCube Beacon on Top */}
                <circle cx={580} cy={222} r={11} fill={C.cyan} style={{ filter: svgGlow(C.cyan, 10) }} />
                {/* Horizontal Horizon Tangent Plane (Sun stays strictly below!) */}
                <line x1={260} y1={212} x2={900} y2={212} stroke="#ffffff" strokeWidth={3} strokeDasharray="12 8" />
                <text x={580} y={194} textAnchor="middle" fontFamily={MONO} fontSize={18} fontWeight={800} fill={C.white}>
                  SOUTH POLE HORIZON PLANE (ZERO SUNLIGHT ABOVE)
                </text>

                {/* Sun Permanently Underneath Earth */}
                <CroppedSunDisc cx={580} cy={765} r={105} clipId="ch4_b15_sun" strokeColor={C.gold} />
                <text x={580} y={894} textAnchor="middle" fontFamily={MONO} fontSize={19} fontWeight={800} fill={C.gold}>
                  SUN PERMANENTLY UNDERNEATH EARTH
                </text>

                {/* Sightline straight downward through Earth to Sun */}
                {underP > 0.05 && (
                  <g opacity={underP}>
                    <SvgArrow x1={580} y1={236} x2={580} y2={648} color={C.cyan} width={4.5} head={13} dashed="10 8" />
                  </g>
                )}

                {/* Right Side: 6-Month Polar Night Calendar Block */}
                <rect
                  x={1015}
                  y={215}
                  width={790}
                  height={635}
                  rx={22}
                  fill="#050d21"
                  fillOpacity={0.93}
                  stroke={C.gold}
                  strokeWidth={2.5}
                />
                <text x={1410} y={272} textAnchor="middle" fontFamily={MONO} fontSize={23} fontWeight={800} fill={C.gold}>
                  ANTARCTIC WINTER · 6 MONTHS NIGHT
                </text>
                {months.map((m, i) => {
                  const isOn = i <= litMonths;
                  const bx = 1090 + (i % 4) * 165;
                  const by = 335 + Math.floor(i / 4) * 115;
                  return (
                    <g key={m} opacity={isOn ? 1 : 0.25}>
                      <rect
                        x={bx}
                        y={by}
                        width={142}
                        height={82}
                        rx={14}
                        fill={isOn ? "#0b284d" : "#0a1428"}
                        stroke={isOn ? C.cyan : "#29446e"}
                        strokeWidth={2.5}
                      />
                      <text x={bx + 71} y={by + 49} textAnchor="middle" fontFamily={MONO} fontSize={24} fontWeight={800} fill={isOn ? C.white : C.dim}>
                        {m}
                      </text>
                    </g>
                  );
                })}
                <SvgLock x={1410} y={625} size={34} color={C.gold} alpha={calP} />
                <BadgeBox
                  x={1410}
                  y={705}
                  text="SUN LOCKED BELOW HORIZON ALL WINTER"
                  color={C.cyan}
                  fontSize={19}
                  icon="check"
                  alpha={Math.max(0.25, calP)}
                />
                <text x={1410} y={785} textAnchor="middle" fontFamily={INTER} fontSize={21} fill={C.dim}>
                  From March through September, Earth sits between
                </text>
                <text x={1410} y={815} textAnchor="middle" fontFamily={INTER} fontSize={21} fill={C.dim}>
                  IceCube at the top and the midday Sun underneath.
                </text>
              </svg>
              <MinimalLabel
                x={960}
                y={938}
                text="SIX FULL MONTHS · THE SUN STAYS UNDERNEATH ANTARCTICA"
                color={C.white}
                size={25}
                align="center"
                delay={cMarchSept - 6}
              />
            </div>
          );
        })()}
      </StageBeat>

      {/* ===================== BEAT 16 (221..245s): Flip Telescope Upside Down — Whole Earth Shield + Sun Below ===================== */}
      <StageBeat frame={frame} from={b16Start - 4} to={b17Start + 4} fade={8}>
        {(() => {
          const p = ramp(frame, b16Start, b17Start, 0, 1);
          const flipAng = ramp(frame, b16Start + 6, b16Start + 42, 0, 180);
          const calP = ramp(frame, cTwelveSeven - 10, cTwelveSeven + 18, 0, 1);
          const stopP = ramp(frame, cStopsDead - 10, cStopsDead + 20, 0, 1);
          const passP = ramp(frame, cPassEffortlessly - 8, cBurstUpward + 18, 0, 1);
          const burstP = ramp(frame, cBurstUpward - 6, cBurstUpward + 28, 0, 1);
          const neuProg = (frame * 0.016) % 1;
          const neuY = 815 - neuProg * 587;
          const camScale = 1 + p * 0.035;
          return (
            <div style={{ position: "absolute", inset: 0 }}>
              <svg
                width={1920}
                height={1080}
                viewBox="0 0 1920 1080"
                style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
              >
                <defs>
                  <clipPath id="ch4_b16_earth">
                    <circle cx={960} cy={420} r={195} />
                  </clipPath>
                </defs>

                <FactModelPill kind="experiment" x={960} y={44} />
                <BadgeBox
                  x={960}
                  y={108}
                  text={
                    frame < cTwelveSeven - 8
                      ? "FLIP THE TELESCOPE UPSIDE DOWN -> LOOK STRAIGHT DOWN"
                      : frame < cStopsDead - 8
                        ? "LOOKING THROUGH 12,700 km OF SOLID EARTH SHIELD"
                        : frame < cPassEffortlessly - 8
                          ? "EVERY COSMIC-RAY MUON STOPS DEAD IN FAR-SIDE CRUST"
                          : "GENUINE NEUTRINOS SAIL THROUGH EARTH & BURST UPWARD"
                  }
                  color={frame >= cPassEffortlessly - 8 ? C.cyan : frame >= cStopsDead - 8 ? C.red : C.gold}
                  fontSize={21}
                />

                <g transform={`translate(960, 520) scale(${camScale}) translate(-960, -520)`}>
                  {/* Whole Solid Earth Globe (Core Invisible, Antarctica on Top Pole) */}
                  <g clipPath="url(#ch4_b16_earth)">
                    <image
                      href={staticFile("solardarkmatter/media/ch0-earth-space.jpg")}
                      x={960 - 426}
                      y={420 - 240}
                      width={852}
                      height={480}
                      preserveAspectRatio="xMidYMid slice"
                      transform="rotate(180 960 420)"
                    />
                  </g>
                  <circle
                    cx={960}
                    cy={420}
                    r={195}
                    fill="none"
                    stroke="#5ec8ff"
                    strokeWidth={3}
                    style={{ filter: svgGlow("#5ec8ff", 8) }}
                  />

                  {/* Top Pole: Miniature IceCube Detector Rotating Search Beam 180 Degrees */}
                  <g transform={`translate(960, 224) rotate(${flipAng})`}>
                    <polygon
                      points="0,0 -44,-78 44,-78"
                      fill={C.cyan}
                      fillOpacity={0.34}
                      stroke={C.cyan}
                      strokeWidth={2.5}
                    />
                  </g>
                  <rect x={938} y={208} width={44} height={32} rx={6} fill="#071a38" stroke={C.cyan} strokeWidth={3} />
                  <text x={1016} y={214} fontFamily={MONO} fontSize={18} fontWeight={800} fill={C.cyan}>
                    ICECUBE (LOOKING DOWN)
                  </text>

                  {/* Left Side: 12,700 km Earth Shield Caliper */}
                  {calP > 0.04 && (
                    <g opacity={calP}>
                      <line x1={535} y1={225} x2={535} y2={615} stroke={C.gold} strokeWidth={4} />
                      <line x1={515} y1={225} x2={755} y2={225} stroke={C.gold} strokeWidth={2.5} strokeDasharray="8 6" />
                      <line x1={515} y1={615} x2={755} y2={615} stroke={C.gold} strokeWidth={2.5} strokeDasharray="8 6" />
                      <BadgeBox x={285} y={420} text="12,700 km EARTH SHIELD" color={C.gold} fontSize={19} />
                    </g>
                  )}

                  {/* Far-Side Cosmic Muons Stopping Dead in Lower Crust */}
                  {stopP > 0.05 &&
                    [815, 890, 1030, 1105].map((mx, i) => {
                      const yEdge = 420 + Math.sqrt(195 * 195 - (mx - 960) * (mx - 960));
                      return (
                        <g key={i} opacity={stopP}>
                          <line x1={mx} y1={yEdge + 72} x2={mx} y2={yEdge - 4} stroke={C.red} strokeWidth={4} />
                          <SvgCross x={mx} y={yEdge - 8} size={22} color={C.red} />
                        </g>
                      );
                    })}
                  {stopP > 0.1 && (
                    <BadgeBox
                      x={1560}
                      y={625}
                      text="COSMIC MUONS DIE IN CRUST"
                      color={C.red}
                      fontSize={18}
                      icon="cross"
                      alpha={stopP}
                    />
                  )}

                  {/* Full Visible Sun Directly Below Earth in Frame */}
                  <CroppedSunDisc cx={960} cy={815} r={108} clipId="ch4_b16_sun" strokeColor={C.gold} />
                  <text x={1095} y={822} fontFamily={MONO} fontSize={19} fontWeight={800} fill={C.gold}>
                    THE SUN (BELOW HORIZON)
                  </text>

                  {/* Clean Upward Solar Neutrinos Passing Straight Through Earth */}
                  {passP > 0.04 && (
                    <g opacity={passP}>
                      <line
                        x1={960}
                        y1={704}
                        x2={960}
                        y2={242}
                        stroke={C.cyan}
                        strokeWidth={3.5}
                        strokeDasharray="12 10"
                        opacity={0.82}
                      />
                      <circle
                        cx={960}
                        cy={neuY}
                        r={12}
                        fill="#ffffff"
                        stroke={C.cyan}
                        strokeWidth={4}
                        style={{ filter: svgGlow(C.cyan, 14) }}
                      />
                      <BadgeBox
                        x={1560}
                        y={420}
                        text="NEUTRINOS SAIL RIGHT THROUGH"
                        color={C.cyan}
                        fontSize={18}
                        icon="check"
                      />
                    </g>
                  )}

                  {/* Upward Cherenkov Flash Burst Inside Antarctic Cap */}
                  {burstP > 0.05 && (
                    <g opacity={burstP}>
                      <polygon
                        points="960,224 922,162 998,162"
                        fill={C.cyan}
                        fillOpacity={0.55}
                        stroke="#ffffff"
                        strokeWidth={2.5}
                        style={{ filter: svgGlow(C.cyan, 14) }}
                      />
                      <BadgeBox
                        x={1560}
                        y={255}
                        text="BURSTS UPWARD IN ICECUBE!"
                        color={C.green}
                        fontSize={18}
                        icon="check"
                      />
                    </g>
                  )}
                </g>
              </svg>
              <MinimalLabel
                x={960}
                y={994}
                text="EARTH ABSORBS ALL NOISE · ONLY SOLAR NEUTRINOS EMERGE UPWARD"
                color={C.white}
                size={24}
                align="center"
                delay={cTwelveSeven}
              />
            </div>
          );
        })()}
      </StageBeat>

      {/* ===================== BEAT 17 (245..256.5s, to={cue.len + 40}): Grand Triptych — Trap + Shield + Camera ===================== */}
      <StageBeat frame={frame} from={b17Start - 4} to={cue.len + 40} fade={8}>
        {(() => {
          const p = ramp(frame, b17Start, cue.len + 20, 0, 1);
          const tTrap = ramp(frame, cSunTrap - 10, cSunTrap + 18, 0.25, 1);
          const tShield = ramp(frame, cEarthShield - 10, cEarthShield + 18, 0.25, 1);
          const tCam = ramp(frame, cIceCamera - 10, cIceCamera + 18, 0.25, 1);
          const streamX = 360 + ((frame * 11) % 1200);
          return (
            <div style={{ position: "absolute", inset: 0 }}>
              <svg
                width={1920}
                height={1080}
                viewBox="0 0 1920 1080"
                style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
              >
                <defs>
                  <clipPath id="ch4_b17_card2">
                    <rect x={765} y={265} width={390} height={270} rx={16} />
                  </clipPath>
                  <clipPath id="ch4_b17_card3">
                    <rect x={1315} y={265} width={390} height={270} rx={16} />
                  </clipPath>
                </defs>

                <FactModelPill kind="experiment" x={960} y={44} />
                <BadgeBox
                  x={960}
                  y={110}
                  text="THE THREE-PART SOLAR DARK MATTER DETECTOR"
                  color={C.gold}
                  fontSize={23}
                  icon="check"
                />

                {/* Continuous linking beam running behind cards */}
                <line
                  x1={380}
                  y1={405}
                  x2={1540}
                  y2={405}
                  stroke={C.cyan}
                  strokeWidth={4}
                  strokeDasharray="14 10"
                  opacity={0.75}
                />
                <circle
                  cx={streamX}
                  cy={405}
                  r={12}
                  fill="#ffffff"
                  stroke={C.cyan}
                  strokeWidth={4}
                  style={{ filter: svgGlow(C.cyan, 14) }}
                />

                {/* CARD 1: THE SUN (THE TRAP) */}
                <g opacity={tTrap}>
                  <rect x={175} y={205} width={470} height={585} rx={22} fill="#071024" fillOpacity={0.94} stroke={C.gold} strokeWidth={3} />
                  <CroppedSunDisc cx={410} cy={400} r={130} clipId="ch4_b17_card1" strokeColor={C.gold} />
                  <circle cx={410} cy={400} r={42 + 6 * p} fill="#7b3fe4" fillOpacity={0.65} stroke={C.cyan} strokeWidth={2.5} />
                  <text x={410} y={248} textAnchor="middle" fontFamily={MONO} fontSize={22} fontWeight={800} fill={C.gold}>
                    1. THE TRAP
                  </text>
                  <text x={410} y={610} textAnchor="middle" fontFamily={MONO} fontSize={32} fontWeight={800} fill={C.white}>
                    THE SUN
                  </text>
                  <text x={410} y={655} textAnchor="middle" fontFamily={INTER} fontSize={21} fill={C.dim}>
                    Captures &amp; concentrates
                  </text>
                  <text x={410} y={685} textAnchor="middle" fontFamily={INTER} fontSize={21} fill={C.dim}>
                    dark matter at the core
                  </text>
                  <SvgCheck x={410} y={742} size={24} color={C.gold} />
                </g>

                {/* CARD 2: PLANET EARTH (THE NOISE SHIELD) */}
                <g opacity={tShield}>
                  <rect x={725} y={205} width={470} height={585} rx={22} fill="#071024" fillOpacity={0.94} stroke={C.cyan} strokeWidth={3} />
                  <image
                    href={staticFile("solardarkmatter/media/ch4-earth-cutaway-shield.jpg")}
                    x={755}
                    y={255}
                    width={410}
                    height={290}
                    preserveAspectRatio="xMidYMid slice"
                    clipPath="url(#ch4_b17_card2)"
                  />
                  <rect x={765} y={265} width={390} height={270} rx={16} fill="none" stroke={C.cyan} strokeWidth={2.5} />
                  <text x={960} y={248} textAnchor="middle" fontFamily={MONO} fontSize={22} fontWeight={800} fill={C.cyan}>
                    2. THE NOISE SHIELD
                  </text>
                  <text x={960} y={610} textAnchor="middle" fontFamily={MONO} fontSize={32} fontWeight={800} fill={C.white}>
                    PLANET EARTH
                  </text>
                  <text x={960} y={655} textAnchor="middle" fontFamily={INTER} fontSize={21} fill={C.dim}>
                    12,700 km rock stops all
                  </text>
                  <text x={960} y={685} textAnchor="middle" fontFamily={INTER} fontSize={21} fill={C.dim}>
                    noisy cosmic-ray muons
                  </text>
                  <SvgCheck x={960} y={742} size={24} color={C.cyan} />
                </g>

                {/* CARD 3: 1 KM^3 ANTARCTIC ICE (THE CAMERA) */}
                <g opacity={tCam}>
                  <rect x={1275} y={205} width={470} height={585} rx={22} fill="#071024" fillOpacity={0.94} stroke={C.green} strokeWidth={3} />
                  <image
                    href={staticFile("solardarkmatter/media/ch3-icecube-deep-grid.jpg")}
                    x={1305}
                    y={255}
                    width={410}
                    height={290}
                    preserveAspectRatio="xMidYMid slice"
                    clipPath="url(#ch4_b17_card3)"
                  />
                  <rect x={1315} y={265} width={390} height={270} rx={16} fill="none" stroke={C.green} strokeWidth={2.5} />
                  <text x={1510} y={248} textAnchor="middle" fontFamily={MONO} fontSize={22} fontWeight={800} fill={C.green}>
                    3. THE CAMERA
                  </text>
                  <text x={1510} y={610} textAnchor="middle" fontFamily={MONO} fontSize={32} fontWeight={800} fill={C.white}>
                    ANTARCTIC ICE
                  </text>
                  <text x={1510} y={655} textAnchor="middle" fontFamily={INTER} fontSize={21} fill={C.dim}>
                    5,160 sensors catch blue
                  </text>
                  <text x={1510} y={685} textAnchor="middle" fontFamily={INTER} fontSize={21} fill={C.dim}>
                    41-degree upward cones
                  </text>
                  <SvgCheck x={1510} y={742} size={24} color={C.green} />
                </g>
              </svg>
              <MinimalLabel
                x={960}
                y={935}
                text="SUN = TRAP · EARTH = SHIELD · ANTARCTIC ICE = CAMERA"
                color={C.white}
                size={27}
                align="center"
                delay={b17Start + 8}
              />
            </div>
          );
        })()}
      </StageBeat>
    </AbsoluteFill>
  );
};
