import React from "react";
import { AbsoluteFill, Img, staticFile, useCurrentFrame } from "remotion";
import { C, INTER, MONO, svgGlow } from "../FiveHundredMileEmail/theme";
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
  ramp,
} from "./visuals";

const cue = makeSdmCue("ch6");

// Deterministic subtle starfield (ES2015 safe)
const CH6_STARS = Array.from({ length: 58 }).map((_, i) => ({
  x: ((i * 337 + 71) % 1860) + 30,
  y: ((i * 223 + 43) % 980) + 50,
  r: 0.8 + ((i * 17) % 10) * 0.14,
  o: 0.14 + ((i * 29) % 10) * 0.04,
}));

const CroppedSunDisc: React.FC<{
  cx: number;
  cy: number;
  r: number;
  clipId: string;
  strokeColor?: string;
  alpha?: number;
}> = ({ cx, cy, r, clipId, strokeColor = C.gold, alpha = 1 }) => {
  if (alpha <= 0.01) return null;
  // 1.12x overscale crops NASA SDO bottom timestamp cleanly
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

export const Chapter6Higgsino2026: React.FC = () => {
  const frame = useCurrentFrame();

  // =========================================================================
  // Strictly monotonic sentence & clause cues (70 phrases, 0 misses / +0 push)
  // =========================================================================
  // Beat 1 (0s - 13.7s): Late 2026 live frontier & rule (experiments vs theorists)
  const cFrontier = Math.max(8, cue("live frontier", -0.25));
  const cLate2026 = Math.max(cFrontier + 20, cue("late twenty twenty-six", -0.25));
  const cRule = Math.max(cLate2026 + 20, cue("Remember our rule", -0.15));
  const cExpRuled = Math.max(cRule + 20, cue("experiments have ruled out", -0.2));
  const cStillExploring = Math.max(
    cExpRuled + 20,
    cue("theorists are still exploring", -0.2),
  );

  // Beat 2 (13.7s - 29.9s): Subtler models -> 1.1 TeV Higgsino (> 1,000x proton)
  const b2Start = Math.max(
    cStillExploring + 15,
    cue("simplest WIMPs ruled out", -0.5),
  );
  const cSubtler = Math.max(b2Start + 25, cue("subtler surviving models", -0.2));
  const cHiggsino = Math.max(cSubtler + 20, cue("higgsino", -0.2));
  const cSusy = Math.max(cHiggsino + 15, cue("predicted by supersymmetry", -0.2));
  const cOnePointOne = Math.max(
    cSusy + 20,
    cue("one-point-one tera-electron-volts", -0.2),
  );
  const cThousandProton = Math.max(
    cOnePointOne + 20,
    cue("thousand times heavier than a proton", -0.2),
  );

  // Beat 3 (29.9s - 46.2s): LUX-ZEPLIN recoil hints -> Halzen South Pole check
  const b3Start = Math.max(
    cThousandProton + 18,
    cue("underground detectors", -1.1),
  );
  const cLZ = Math.max(b3Start + 25, cue("LUX-ZEPLIN", -0.25));
  const cRecoilHints = Math.max(cLZ + 18, cue("unusual recoil hints", -0.2));
  const cGlimpsing = Math.max(cRecoilHints + 25, cue("glimpsing a higgsino", -0.2));
  const cRealityCheck = Math.max(cGlimpsing + 18, cue("first reality check", -0.2));
  const cSouthPoleIce = Math.max(cRealityCheck + 25, cue("South Pole ice", -0.25));

  // Beat 4 (46.2s - 64.1s): Thermal higgsino chain -> Silence -> Pinned against wall
  const b4Start = Math.max(cSouthPoleIce + 12, cue("thermal higgsino", -0.25));
  const cHintsEarth = Math.max(b4Start + 25, cue("hints on Earth", -0.2));
  const cTrapAnnih = Math.max(cHintsEarth + 20, cue("trapping and annihilating", -0.2));
  const cBillionsYrs = Math.max(cTrapAnnih + 18, cue("billions of years", -0.2));
  const cLightIceCube = Math.max(cBillionsYrs + 12, cue("lighting up IceCube", -0.2));
  const cSilence = Math.max(cLightIceCube + 20, cue("still sees silence", -0.2));
  const cPinned = Math.max(
    cSilence + 25,
    cue("pinned tightly against the wall", -0.25),
  );

  // Beat 5 (64.1s - 82.0s): Sharper eyes -> 2025/2026 IceCube Upgrade (mDOM / D-Egg)
  const b5Start = Math.max(cPinned + 18, cue("sharper eyes", -2.05));
  const cSharperEyes = Math.max(b5Start + 18, cue("sharper eyes", -0.2));
  const cSummer2526 = Math.max(cSharperEyes + 12, cue("twenty twenty-five", -0.2));
  const cUpgrade = Math.max(cSummer2526 + 30, cue("IceCube Upgrade", -0.25));
  const cDrilling = Math.max(
    cUpgrade + 12,
    cue("drilling new densely packed strings", -0.15),
  );
  const cDeepCore = Math.max(cDrilling + 20, cue("DeepCore", -0.2));
  const cMultiSensor = Math.max(
    cDeepCore + 20,
    cue("multi-sensor optical modules", -0.25),
  );

  // Beat 6 (82.0s - 94.9s): Few GeV threshold + ice calibration + IceCube-Gen2
  const b6Start = Math.max(
    cMultiSensor + 15,
    cue("drops IceCube's energy threshold", -0.95),
  );
  const cDropThresh = Math.max(
    b6Start + 12,
    cue("drops IceCube's energy threshold", -0.15),
  );
  const cFewGeV = Math.max(cDropThresh + 25, cue("few GeV", -0.2));
  const cCalibration = Math.max(
    cFewGeV + 10,
    cue("sharpens our calibration", -0.15),
  );
  const cGen2 = Math.max(
    cCalibration + 25,
    cue("massive future IceCube-Gen2", -0.25),
  );

  // Beat 7 (94.9s - 107.9s): Honest limits intro -> Galaxy gravity rock-solid
  const b7Start = Math.max(cGen2 + 20, cue("honest about two real limits", -1.35));
  const cTwoLimits = Math.max(
    b7Start + 15,
    cue("honest about two real limits", -0.2),
  );
  const cDoesNotProve = Math.max(
    cTwoLimits + 30,
    cue("does not prove dark matter", -0.2),
  );
  const cFarFromIt = Math.max(cDoesNotProve + 20, cue("far from it", -0.2));
  const cGalaxies = Math.max(
    cFarFromIt + 15,
    cue("gravitational evidence in galaxies", -0.2),
  );
  const cRockSolid = Math.max(cGalaxies + 18, cue("rock-solid", -0.2));

  // Beat 8 (107.9s - 115.3s): What solar search tests (heavy + proton scatter + nu)
  const b8Start = Math.max(cRockSolid + 12, cue("solar neutrino search", -0.1));
  const cHeavyDM = Math.max(b8Start + 18, cue("heavy dark matter particles", -0.2));
  const cBounceProtons = Math.max(cHeavyDM + 18, cue("bounce off protons", -0.2));
  const cAnnihNu = Math.max(
    cBounceProtons + 16,
    cue("annihilate into neutrinos", -0.2),
  );

  // Beat 9 (115.3s - 128.4s): Untouched alternatives (axions, dark sectors, PBHs)
  const b9Start = Math.max(
    cAnnihNu + 20,
    cue("ultralight waves called axions", -1.65),
  );
  const cAxions = Math.max(
    b9Start + 20,
    cue("ultralight waves called axions", -0.2),
  );
  const cDarkSectors = Math.max(cAxions + 22, cue("hidden dark sectors", -0.2));
  const cPBH = Math.max(
    cDarkSectors + 25,
    cue("ancient primordial black holes", -0.2),
  );
  const cCatchSingleOne = Math.max(cPBH + 25, cue("catch a single one", -0.25));

  // Beat 10 (128.4s - 148.8s): Natural ceiling -> cosmic rays -> solar neutrino fog
  const b10Start = Math.max(
    cCatchSingleOne + 20,
    cue("unavoidable natural ceiling", -4.1),
  );
  const cNatCeiling = Math.max(
    b10Start + 25,
    cue("unavoidable natural ceiling", -0.2),
  );
  const cCosmicRays = Math.max(
    cNatCeiling + 20,
    cue("High-energy cosmic rays", -0.15),
  );
  const cOuterAtm = Math.max(cCosmicRays + 25, cue("outer atmosphere", -0.2));
  const cBgHaze = Math.max(cOuterAtm + 20, cue("natural background haze", -0.2));
  const cSolarFog = Math.max(cBgHaze + 25, cue("solar neutrino fog", -0.2));

  // Beat 11 (148.8s - 157.6s): Upgraded IceCube pushes -> cleanest fork
  const b11Start = Math.max(cSolarFog + 25, cue("upgraded IceCube pushes", -1.7));
  const cPushFog = Math.max(b11Start + 18, cue("upgraded IceCube pushes", -0.2));
  const cFogLine = Math.max(cPushFog + 20, cue("fog line", -0.2));
  const cCleanestFork = Math.max(
    cFogLine + 20,
    cue("cleanest forks in modern physics", -0.2),
  );

  // Beat 12 (157.6s - 173.3s): Neutrinos blaze out vs silence -> stranger worlds
  const b12Start = Math.max(
    cCleanestFork + 25,
    cue("blaze out of the Sun's core", -2.75),
  );
  const cBlazeCore = Math.max(
    b12Start + 25,
    cue("blaze out of the Sun's core", -0.2),
  );
  const cNearlyCentury = Math.max(cBlazeCore + 25, cue("nearly a century", -0.2));
  const cOrSilence = Math.max(cNearlyCentury + 12, cue("or that silence", -0.15));
  const cHeavyWimpsForever = Math.max(
    cOrSilence + 20,
    cue("heavy WIMPs forever", -0.2),
  );
  const cStrangerWorlds = Math.max(
    cHeavyWimpsForever + 20,
    cue("stranger hidden worlds", -0.2),
  );

  // Beat 13 (173.3s - 178.1s): Universe speaks loudest through what refuses to show
  const b13Start = Math.max(
    cStrangerWorlds + 20,
    cue("universe speaks loudest", -0.8),
  );
  const cRefusesShow = Math.max(b13Start + 25, cue("refuses to show up", -0.2));

  // Beat 14 (178.1s - end): Pick A or B comment prompt + Nobel IceCube + subscribe
  const b14Start = Math.max(cRefusesShow + 18, cue("pick A or B", -2.4));
  const cPickAB = Math.max(b14Start + 20, cue("pick A or B", -0.2));
  const cOptA = Math.max(cPickAB + 18, cue("Dark matter really is hiding", -0.2));
  const cNewlyUpgraded = Math.max(cOptA + 25, cue("newly upgraded IceCube", -0.2));
  const cOptB = Math.max(cNewlyUpgraded + 25, cue("The Sun will stay silent", -0.2));
  const cSomethingDiff = Math.max(
    cOptB + 25,
    cue("something completely different", -0.2),
  );
  const cDropAB = Math.max(cSomethingDiff + 25, cue("Drop A or B below", -0.2));
  const cNobelIceCube = Math.max(
    cDropAB + 25,
    cue("Nobel Prize-winning ice cube", -0.2),
  );
  const cHitSubscribe = Math.max(cNobelIceCube + 30, cue("hit subscribe", -0.25));

  // Animation derived helpers
  const splitRuleP = ramp(frame, cRule - 4, cExpRuled + 10);
  const seesawDeg = ramp(frame, cOnePointOne - 4, cThousandProton + 14, -4, 7.5);
  const protonRatio = Math.round(
    ramp(frame, cOnePointOne, cThousandProton + 12, 1, 1170),
  );
  const realityWipe = ramp(frame, cRealityCheck - 8, cRealityCheck + 16);
  const billionYrs = ramp(frame, cTrapAnnih, cBillionsYrs + 18, 0, 4.6);
  const sunBeamOn =
    frame >= cLightIceCube - 4 && frame < cSilence
      ? ramp(frame, cLightIceCube - 4, cLightIceCube + 8)
      : frame >= cSilence
        ? 1 - ramp(frame, cSilence, cSilence + 10)
        : 0;
  const wallClampX = ramp(frame, cPinned - 8, cPinned + 20, 210, 995);

  const upgDrillP = ramp(frame, cDrilling - 4, cDeepCore + 22);
  const threshY = ramp(frame, cDropThresh, cFewGeV + 16, 330, 742);
  const calibSharp = ramp(frame, cCalibration - 4, cCalibration + 26);
  const gen2Zoom = ramp(frame, cGen2 - 6, cGen2 + 24);

  const rightBranchActive = frame >= cOrSilence - 4;
  const leftCardHi =
    (frame >= cOptA - 4 && frame < cOptB - 4) || frame >= cDropAB - 4;
  const rightCardHi =
    (frame >= cOptB - 4 && frame < cDropAB - 4) || frame >= cDropAB - 4;

  return (
    <AbsoluteFill>
      {/* ===================== BEAT 1: Live 2026 Frontier & Our Rule ===================== */}
      <StageBeat frame={frame} from={0} to={b2Start + 4} fade={8}>
        <KineticIllustration
          src="solardarkmatter/media/ch4-antarctica-globe-southpole.jpg"
          progress={ramp(frame, 0, b2Start + 4)}
          zoomFrom={1.03}
          zoomTo={1.13}
          panYFrom={-10}
          panYTo={14}
          tintOpacity={0.38}
        />
        <svg
          width={1920}
          height={1080}
          viewBox="0 0 1920 1080"
          style={{ position: "absolute", inset: 0 }}
        >
          {CH6_STARS.map((s, idx) => (
            <circle
              key={`b1_${idx}`}
              cx={s.x}
              cy={s.y}
              r={s.r}
              fill={C.white}
              opacity={s.o}
            />
          ))}
          <FactModelPill kind="experiment" x={960} y={44} />

          {/* Sweeping Historical Timeline (fades smoothly before Rule card opens) */}
          {frame <= cRule + 10 && (
            <g opacity={1 - ramp(frame, cRule - 6, cRule + 8)}>
              <BadgeBox
                x={960}
                y={116}
                text={
                  frame < cLate2026 - 6
                    ? "THE LIVE FRONTIER OF DARK MATTER PHYSICS"
                    : "LATE 2026 · REAL-TIME EXPERIMENTAL VERDICT"
                }
                color={C.gold}
                fontSize={24}
              />

              <rect
                x={170}
                y={355}
                width={1580}
                height={165}
                rx={22}
                fill="#060f26"
                fillOpacity={0.86}
                stroke={C.cyan}
                strokeOpacity={0.5}
                strokeWidth={2.2}
              />
              <line
                x1={250}
                y1={432}
                x2={1670}
                y2={432}
                stroke="#244878"
                strokeWidth={4}
              />
              <line
                x1={250}
                y1={432}
                x2={250 + ramp(frame, 4, cLate2026 + 12, 0, 1420)}
                y2={432}
                stroke={C.gold}
                strokeWidth={6}
                style={{ filter: svgGlow(C.gold, 8) }}
              />
              {[
                { x: 260, yr: "1985", sub: "WIMP MIRACLE" },
                { x: 615, yr: "2009", sub: "IC-22 PRL" },
                { x: 960, yr: "2010", sub: "ICECUBE FULL" },
                { x: 1315, yr: "2025", sub: "UPGRADE" },
                { x: 1650, yr: "LATE 2026", sub: "LIVE NOW" },
              ].map((node, idx) => {
                const threshold = idx * 0.23;
                const prog = ramp(frame, 4, cLate2026 + 12);
                const lit = clamp01((prog - threshold) / 0.14);
                const isEnd = idx === 4;
                const col = isEnd ? C.gold : C.cyan;
                return (
                  <g key={node.yr} opacity={0.35 + 0.65 * lit}>
                    <circle
                      cx={node.x}
                      cy={432}
                      r={isEnd ? 18 + 3 * Math.sin(frame * 0.16) : 13}
                      fill="#061026"
                      stroke={col}
                      strokeWidth={3.5}
                      style={{ filter: lit > 0.5 ? svgGlow(col, 9) : undefined }}
                    />
                    <text
                      x={node.x}
                      y={398}
                      textAnchor="middle"
                      fontFamily={MONO}
                      fontSize={22}
                      fontWeight={800}
                      fill={col}
                    >
                      {node.yr}
                    </text>
                    <text
                      x={node.x}
                      y={484}
                      textAnchor="middle"
                      fontFamily={MONO}
                      fontSize={16}
                      fontWeight={700}
                      fill={C.white}
                    >
                      {node.sub}
                    </text>
                  </g>
                );
              })}
            </g>
          )}

          {/* Split Rule Stage on cRule */}
          {frame >= cRule - 6 && (
            <g opacity={ramp(frame, cRule - 6, cRule + 12)}>
              <BadgeBox
                x={960}
                y={122}
                text="OUR CORE RULE · SEPARATE FACT FROM MODEL"
                color={C.white}
                fontSize={24}
              />

              {/* Left Panel: Experiments HAVE Ruled Out */}
              <g
                transform={`translate(${-ramp(frame, cRule - 4, cRule + 14, 70, 0)}, 0)`}
                opacity={0.45 + 0.55 * ramp(frame, cExpRuled - 6, cExpRuled + 10)}
              >
                <rect
                  x={135}
                  y={325}
                  width={775}
                  height={510}
                  rx={24}
                  fill="#14091b"
                  fillOpacity={0.93}
                  stroke={C.red}
                  strokeWidth={3}
                  style={{ filter: svgGlow(C.red, 8) }}
                />
                <text
                  x={522}
                  y={392}
                  textAnchor="middle"
                  fontFamily={MONO}
                  fontSize={25}
                  fontWeight={900}
                  fill={C.red}
                >
                  RULED OUT BY EXPERIMENT
                </text>
                <rect
                  x={215}
                  y={442}
                  width={615}
                  height={165}
                  rx={16}
                  fill="#0b0816"
                  stroke={C.red}
                  strokeOpacity={0.55}
                  strokeWidth={2}
                />
                <text
                  x={522}
                  y={510}
                  textAnchor="middle"
                  fontFamily={MONO}
                  fontSize={28}
                  fontWeight={800}
                  fill={C.dim}
                >
                  SIMPLEST ~100 GeV WIMPs
                </text>
                <text
                  x={522}
                  y={558}
                  textAnchor="middle"
                  fontFamily={INTER}
                  fontSize={20}
                  fontWeight={600}
                  fill={C.white}
                >
                  10+ Years Solar Silence + Underground Xenon Nulls
                </text>
                <line
                  x1={235}
                  y1={502}
                  x2={235 + 575 * splitRuleP}
                  y2={502}
                  stroke={C.red}
                  strokeWidth={6}
                  strokeLinecap="round"
                />
                <BadgeBox
                  x={522}
                  y={725}
                  text="LOCKED OUT · CLOSED CHAPTER"
                  color={C.red}
                  fontSize={21}
                  icon="lock"
                />
              </g>

              {/* Center VS Divider */}
              <line
                x1={960}
                y1={350}
                x2={960}
                y2={815}
                stroke={C.gold}
                strokeWidth={2}
                strokeDasharray="10 8"
                opacity={0.7}
              />

              {/* Right Panel: Theorists ARE Still Exploring */}
              <g
                transform={`translate(${ramp(frame, cStillExploring - 8, cStillExploring + 12, 70, 0)}, 0)`}
                opacity={
                  0.35 +
                  0.65 *
                    ramp(frame, cStillExploring - 8, cStillExploring + 10)
                }
              >
                <rect
                  x={1010}
                  y={325}
                  width={775}
                  height={510}
                  rx={24}
                  fill="#0a102a"
                  fillOpacity={0.93}
                  stroke="#b788ff"
                  strokeWidth={3}
                  style={{ filter: svgGlow("#b788ff", 9) }}
                />
                <text
                  x={1398}
                  y={392}
                  textAnchor="middle"
                  fontFamily={MONO}
                  fontSize={25}
                  fontWeight={900}
                  fill="#cfaeff"
                >
                  STILL BEING EXPLORED (MODELS)
                </text>
                <circle
                  cx={1398}
                  cy={560}
                  r={105}
                  fill="none"
                  stroke="#9f6aff"
                  strokeOpacity={0.35}
                  strokeWidth={2}
                />
                <circle
                  cx={1398}
                  cy={560}
                  r={64 + 14 * Math.sin(frame * 0.14)}
                  fill="none"
                  stroke={C.cyan}
                  strokeOpacity={0.55}
                  strokeWidth={2.2}
                />
                <BadgeBox
                  x={1398}
                  y={488}
                  text="1.1 TeV SUSY HIGGSINO"
                  color="#d7baff"
                  fontSize={20}
                />
                <BadgeBox
                  x={1398}
                  y={576}
                  text="AXIONS & HIDDEN DARK SECTORS"
                  color={C.cyan}
                  fontSize={19}
                />
                <BadgeBox
                  x={1398}
                  y={725}
                  text="ON TRIAL AT THE 2026 FRONTIER"
                  color={C.gold}
                  fontSize={20}
                />
              </g>
            </g>
          )}
        </svg>
      </StageBeat>

      {/* ===================== BEAT 2: Subtler Models -> 1.1 TeV Higgsino ===================== */}
      <StageBeat frame={frame} from={b2Start - 4} to={b3Start + 4} fade={8}>
        <KineticIllustration
          src="solardarkmatter/media/ch5-early-universe-fireball.jpg"
          progress={ramp(frame, b2Start, b3Start + 4)}
          zoomFrom={1.04}
          zoomTo={1.14}
          panXFrom={16}
          panXTo={-16}
          tintOpacity={0.44}
        />
        <svg
          width={1920}
          height={1080}
          viewBox="0 0 1920 1080"
          style={{ position: "absolute", inset: 0 }}
        >
          <defs>
            <radialGradient
              id="ch6_higg_orb"
              gradientUnits="userSpaceOnUse"
              cx={1180}
              cy={435}
              r={125}
            >
              <stop offset="0%" stopColor="#ffffff" />
              <stop offset="28%" stopColor="#d0a4ff" />
              <stop offset="68%" stopColor="#7232e0" />
              <stop offset="100%" stopColor="#14072b" stopOpacity={0} />
            </radialGradient>
          </defs>
          <FactModelPill kind="model" x={960} y={44} />
          <BadgeBox
            x={960}
            y={114}
            text={
              frame < cHiggsino - 4
                ? "BEYOND RULED-OUT WIMPs · SUBTLER SURVIVING MODELS"
                : "SUSY CANDIDATE · THE 1.1 TeV HIGGSINO"
            }
            color="#cfaeff"
            fontSize={24}
          />

          {/* Left Card: Simplest WIMPs Crossed Out */}
          <g opacity={0.78}>
            <rect
              x={130}
              y={245}
              width={520}
              height={380}
              rx={22}
              fill="#120919"
              fillOpacity={0.92}
              stroke={C.red}
              strokeWidth={2.5}
            />
            <text
              x={390}
              y={312}
              textAnchor="middle"
              fontFamily={MONO}
              fontSize={23}
              fontWeight={800}
              fill={C.red}
            >
              SIMPLEST WIMPs
            </text>
            <circle
              cx={390}
              cy={425}
              r={58}
              fill="#1e102c"
              stroke={C.dim}
              strokeWidth={2.5}
            />
            <SvgCross x={390} y={425} size={86} color={C.red} />
            <BadgeBox
              x={390}
              y={558}
              text="RULED OUT"
              color={C.red}
              fontSize={21}
              icon="cross"
            />
          </g>

          <SvgArrow
            x1={665}
            y1={435}
            x2={835}
            y2={435}
            color="#c59eff"
            width={5}
            head={15}
            alpha={ramp(frame, cSubtler - 8, cSubtler + 8)}
          />

          {/* Right Card: Higgsino SUSY Emergence */}
          <g opacity={ramp(frame, cSubtler - 8, cSubtler + 10)}>
            <rect
              x={850}
              y={215}
              width={940}
              height={440}
              rx={24}
              fill="#0a0e29"
              fillOpacity={0.93}
              stroke="#b788ff"
              strokeWidth={3}
              style={{ filter: svgGlow("#b788ff", 9) }}
            />
            <text
              x={1320}
              y={276}
              textAnchor="middle"
              fontFamily={MONO}
              fontSize={24}
              fontWeight={800}
              fill="#e1c7ff"
            >
              {frame < cHiggsino - 4
                ? "SUBTLER SURVIVING MODELS"
                : "HIGGSINO · SUPERSYMMETRY PARTNER"}
            </text>

            {/* Spinning SUSY Rings + Higgsino Core */}
            {frame >= cHiggsino - 6 && (
              <g opacity={ramp(frame, cHiggsino - 6, cHiggsino + 10)}>
                <circle cx={1180} cy={435} r={120} fill="url(#ch6_higg_orb)" />
                <g
                  transform={`translate(1180, 435) rotate(${frame * 1.4})`}
                  opacity={ramp(frame, cSusy - 8, cSusy + 10, 0.25, 0.95)}
                >
                  <ellipse
                    rx={118}
                    ry={42}
                    fill="none"
                    stroke={C.cyan}
                    strokeWidth={2.2}
                  />
                  <ellipse
                    rx={118}
                    ry={42}
                    transform="rotate(60)"
                    fill="none"
                    stroke="#cfaeff"
                    strokeWidth={2.2}
                  />
                  <ellipse
                    rx={118}
                    ry={42}
                    transform="rotate(120)"
                    fill="none"
                    stroke={C.gold}
                    strokeWidth={2}
                  />
                </g>
                <circle
                  cx={1180}
                  cy={435}
                  r={38}
                  fill="#6728d9"
                  stroke="#ffffff"
                  strokeWidth={2.5}
                />
                <text
                  x={1180}
                  y={442}
                  textAnchor="middle"
                  fontFamily={MONO}
                  fontSize={20}
                  fontWeight={900}
                  fill={C.white}
                >
                  H0
                </text>

                {/* Readout box inside right side of card */}
                <text
                  x={1535}
                  y={378}
                  textAnchor="middle"
                  fontFamily={MONO}
                  fontSize={20}
                  fontWeight={700}
                  fill={C.cyan}
                >
                  THEORY ORIGIN
                </text>
                <text
                  x={1535}
                  y={412}
                  textAnchor="middle"
                  fontFamily={INTER}
                  fontSize={23}
                  fontWeight={700}
                  fill={C.white}
                >
                  {frame >= cSusy - 4
                    ? "Supersymmetry (SUSY)"
                    : "Subtle Surviving Class"}
                </text>
                <text
                  x={1535}
                  y={482}
                  textAnchor="middle"
                  fontFamily={MONO}
                  fontSize={20}
                  fontWeight={700}
                  fill={C.gold}
                >
                  MASS TARGET
                </text>
                <text
                  x={1535}
                  y={525}
                  textAnchor="middle"
                  fontFamily={MONO}
                  fontSize={42}
                  fontWeight={900}
                  fill={frame >= cOnePointOne - 4 ? C.gold : C.dim}
                >
                  {frame >= cOnePointOne - 4 ? "1.1 TeV" : "~? TeV"}
                </text>
                <text
                  x={1535}
                  y={564}
                  textAnchor="middle"
                  fontFamily={MONO}
                  fontSize={19}
                  fontWeight={700}
                  fill="#d7baff"
                >
                  {frame >= cOnePointOne - 4
                    ? "(~1,100 GeV REST MASS)"
                    : "(HEAVY ELECTROWEAK SCALE)"}
                </text>
              </g>
            )}
          </g>

          {/* Bottom Heavy Seesaw Mass Comparison on cOnePointOne -> cThousandProton */}
          {frame >= cOnePointOne - 8 && (
            <g opacity={ramp(frame, cOnePointOne - 8, cOnePointOne + 12)}>
              <rect
                x={260}
                y={695}
                width={1400}
                height={250}
                rx={24}
                fill="#060f26"
                fillOpacity={0.95}
                stroke={C.gold}
                strokeWidth={2.5}
              />
              {/* Seesaw Fulcrum */}
              <polygon
                points="960,872 934,918 986,918"
                fill={C.cyan}
                opacity={0.85}
              />
              {/* Tilting Beam: flips down toward Higgsino on Left (1.1 TeV) */}
              <g transform={`translate(960, 872) rotate(${-seesawDeg})`}>
                <line
                  x1={-410}
                  y1={0}
                  x2={410}
                  y2={0}
                  stroke={C.white}
                  strokeWidth={6}
                  strokeLinecap="round"
                />
                {/* Heavy Higgsino Ball */}
                <circle
                  cx={-340}
                  cy={-42}
                  r={40}
                  fill="#7c3aed"
                  stroke="#ffffff"
                  strokeWidth={2.8}
                  style={{ filter: svgGlow("#b788ff", 9) }}
                />
                <text
                  x={-340}
                  y={-35}
                  textAnchor="middle"
                  fontFamily={MONO}
                  fontSize={17}
                  fontWeight={900}
                  fill={C.white}
                >
                  1.1 TeV
                </text>
                {/* Tiny Proton Ball */}
                <circle
                  cx={360}
                  cy={-16}
                  r={14}
                  fill={C.cyan}
                  stroke="#ffffff"
                  strokeWidth={2}
                />
                <text
                  x={360}
                  y={-42}
                  textAnchor="middle"
                  fontFamily={MONO}
                  fontSize={18}
                  fontWeight={800}
                  fill={C.cyan}
                >
                  1 PROTON (~0.94 GeV)
                </text>
              </g>
              <BadgeBox
                x={960}
                y={732}
                text={`~${protonRatio.toLocaleString()}x HEAVIER THAN A PROTON (> 1,000x)`}
                color={C.gold}
                fontSize={21}
              />
            </g>
          )}
        </svg>
      </StageBeat>

      {/* ===================== BEAT 3: LUX-ZEPLIN Recoil Hints -> Halzen Reality Check ===================== */}
      <StageBeat frame={frame} from={b3Start - 4} to={b4Start + 4} fade={8}>
        <KineticIllustration
          src="solardarkmatter/media/analogy-xenon-cavern.jpg"
          progress={ramp(frame, b3Start, b4Start + 4)}
          zoomFrom={1.02}
          zoomTo={1.12}
          panXFrom={-14}
          panXTo={14}
          tintOpacity={0.38}
        />
        {/* Right-side ice wipe on reality check */}
        {frame >= cRealityCheck - 8 && (
          <div
            style={{
              position: "absolute",
              right: 0,
              top: 0,
              bottom: 0,
              width: "49%",
              overflow: "hidden",
              opacity: realityWipe,
              borderLeft: `3px solid ${C.cyan}`,
              pointerEvents: "none",
            }}
          >
            <Img
              src={staticFile("solardarkmatter/media/ch3-icecube-deep-grid.jpg")}
              style={{
                width: "100%",
                height: "100%",
                objectFit: "cover",
                transform: `scale(${ramp(frame, cRealityCheck, b4Start, 1.04, 1.12)})`,
              }}
            />
            <div
              style={{
                position: "absolute",
                inset: 0,
                background:
                  "linear-gradient(180deg, rgba(4,8,20,0.62) 0%, rgba(4,8,20,0.42) 50%, rgba(4,8,20,0.78) 100%)",
              }}
            />
          </div>
        )}

        <svg
          width={1920}
          height={1080}
          viewBox="0 0 1920 1080"
          style={{ position: "absolute", inset: 0 }}
        >
          <FactModelPill kind="experiment" x={960} y={44} />
          <BadgeBox
            x={960}
            y={114}
            text={
              frame < cRealityCheck - 4
                ? "UNDERGROUND DETECTOR HINTS · SENSITIVE XENON LABS"
                : "THE FIRST REALITY CHECK · FRANCIS HALZEN'S SOUTH POLE ICE"
            }
            color={frame < cRealityCheck - 4 ? C.gold : C.cyan}
            fontSize={23}
          />

          {/* Left Card: LUX-ZEPLIN Oscillating Recoil Hints */}
          <rect
            x={110}
            y={205}
            width={775}
            height={665}
            rx={24}
            fill="#07122b"
            fillOpacity={0.93}
            stroke={C.gold}
            strokeWidth={3}
            style={{ filter: svgGlow(C.gold, 8) }}
          />
          <text
            x={498}
            y={268}
            textAnchor="middle"
            fontFamily={MONO}
            fontSize={24}
            fontWeight={900}
            fill={C.gold}
          >
            {frame >= cLZ - 6
              ? "LUX-ZEPLIN (1 MILE UNDERGROUND)"
              : "SENSITIVE UNDERGROUND DETECTORS"}
          </text>

          {/* Animated Higgsino nudge on Xe nucleus */}
          <circle
            cx={295 + Math.sin(frame * 0.08) * 34}
            cy={405}
            r={26}
            fill="#7e42f5"
            stroke="#ffffff"
            strokeWidth={2.5}
            style={{ filter: svgGlow("#b788ff", 9) }}
          />
          <text
            x={295}
            y={462}
            textAnchor="middle"
            fontFamily={MONO}
            fontSize={18}
            fontWeight={700}
            fill="#d9bfff"
          >
            CANDIDATE?
          </text>
          <SvgArrow x1={355} y1={405} x2={515} y2={405} color={C.gold} width={4.5} head={13} />
          <circle
            cx={580 + Math.max(0, Math.sin(frame * 0.08)) * 16}
            cy={405}
            r={34}
            fill="#123970"
            stroke={C.cyan}
            strokeWidth={3}
          />
          <text
            x={580 + Math.max(0, Math.sin(frame * 0.08)) * 16}
            y={414}
            textAnchor="middle"
            fontFamily={MONO}
            fontSize={24}
            fontWeight={900}
            fill={C.white}
          >
            Xe
          </text>
          <text
            x={585}
            y={462}
            textAnchor="middle"
            fontFamily={MONO}
            fontSize={17}
            fontWeight={700}
            fill={C.cyan}
          >
            LIQUID XENON ATOM
          </text>

          {/* Recoil Signal Oscilloscope */}
          <rect
            x={175}
            y={505}
            width={645}
            height={175}
            rx={16}
            fill="#040b1d"
            stroke={C.gold}
            strokeOpacity={0.45}
            strokeWidth={2}
          />
          <path
            d="M 210,635 L 430,635 Q 498,520 560,635 L 785,635"
            fill="none"
            stroke={C.gold}
            strokeWidth={4}
            opacity={frame >= cRecoilHints - 8 ? 1 : 0.25}
          />
          <circle
            cx={496}
            cy={576}
            r={8 + 4 * Math.sin(frame * 0.18)}
            fill={C.gold}
            opacity={frame >= cRecoilHints - 8 ? 0.92 : 0}
            style={{ filter: svgGlow(C.gold, 8) }}
          />
          <text
            x={498}
            y={666}
            textAnchor="middle"
            fontFamily={MONO}
            fontSize={18}
            fontWeight={700}
            fill={C.gold}
          >
            {frame >= cRecoilHints - 6
              ? "UNUSUAL NUCLEAR RECOIL HINTS SPOTTED"
              : "MONITORING LOW-ENERGY RECOILS"}
          </text>

          <BadgeBox
            x={498}
            y={778}
            text={
              frame >= cGlimpsing - 6
                ? "COULD THIS BE A HIGGSINO?"
                : "INTRIGUING LAB SIGNAL?"
            }
            color={frame >= cGlimpsing - 6 ? "#d7baff" : C.gold}
            fontSize={22}
            alpha={ramp(frame, cLZ - 6, cLZ + 10)}
          />

          {/* Reality Check Telemetry Arrow */}
          {frame >= cRealityCheck - 8 && (
            <g opacity={realityWipe}>
              <SvgArrow
                x1={895}
                y1={535}
                x2={1015}
                y2={535}
                color={C.cyan}
                width={6}
                head={16}
              />
              <rect
                x={1035}
                y={205}
                width={775}
                height={665}
                rx={24}
                fill="#061229"
                fillOpacity={0.92}
                stroke={C.cyan}
                strokeWidth={3}
                style={{ filter: svgGlow(C.cyan, 10) }}
              />
              <text
                x={1422}
                y={268}
                textAnchor="middle"
                fontFamily={MONO}
                fontSize={24}
                fontWeight={900}
                fill={C.cyan}
              >
                SOUTH POLE REALITY CHECK
              </text>
              <IceCubeDetectorBox
                cx={1610}
                cy={525}
                size={270}
                deepCoreLit={1}
                muonProgress={(frame * 0.028) % 1}
              />
              <BadgeBox
                x={1422}
                y={778}
                text="CHECK FRANCIS HALZEN'S ICECUBE DATA"
                color={C.cyan}
                fontSize={20}
                alpha={ramp(frame, cSouthPoleIce - 12, cSouthPoleIce + 8)}
              />
            </g>
          )}
        </svg>

        {/* Francis Halzen Portrait Card inside Left Half of Right Panel */}
        {frame >= cRealityCheck - 4 && (
          <div
            style={{
              position: "absolute",
              left: 1088,
              top: 315,
              opacity: realityWipe,
            }}
          >
            <ArchivalPhotoFrame
              src="solardarkmatter/media/halzen.jpg"
              caption="FRANCIS HALZEN"
              sub="IceCube Principal Investigator"
              width={275}
              height={315}
              borderColor={C.cyan}
              zoom={1.04}
            />
          </div>
        )}
      </StageBeat>

      {/* ===================== BEAT 4: Thermal Higgsino Test -> Silence -> Pinned ===================== */}
      <StageBeat frame={frame} from={b4Start - 4} to={b5Start + 4} fade={8}>
        <KineticIllustration
          src="solardarkmatter/media/ch5-hydrogen-sun-plasma.jpg"
          progress={ramp(frame, b4Start, b5Start + 4)}
          zoomFrom={1.02}
          zoomTo={1.12}
          panYFrom={-10}
          panYTo={12}
          tintOpacity={0.44}
        />
        <svg
          width={1920}
          height={1080}
          viewBox="0 0 1920 1080"
          style={{ position: "absolute", inset: 0 }}
        >
          <FactModelPill
            kind={frame < cSilence - 4 ? "model" : "experiment"}
            x={960}
            y={44}
          />
          <BadgeBox
            x={960}
            y={114}
            text={
              frame < cSilence - 4
                ? "HYPOTHESIS · IF THERMAL HIGGSINOS EXPLAIN EARTH HINTS..."
                : "OBSERVATION · ICECUBE STILL SEES SILENCE"
            }
            color={frame < cSilence - 4 ? "#cfaeff" : C.cyan}
            fontSize={23}
          />

          {/* Step 1: Earth Lab Hints */}
          <rect
            x={105}
            y={255}
            width={345}
            height={340}
            rx={22}
            fill="#07122b"
            fillOpacity={0.93}
            stroke={C.gold}
            strokeWidth={2.5}
          />
          <text
            x={278}
            y={312}
            textAnchor="middle"
            fontFamily={MONO}
            fontSize={21}
            fontWeight={800}
            fill={C.gold}
          >
            EARTH HINTS
          </text>
          <circle
            cx={278}
            cy={420}
            r={54}
            fill="#123970"
            stroke={C.cyan}
            strokeWidth={3}
          />
          <text
            x={278}
            y={429}
            textAnchor="middle"
            fontFamily={MONO}
            fontSize={28}
            fontWeight={900}
            fill={C.white}
          >
            Xe
          </text>
          <text
            x={278}
            y={520}
            textAnchor="middle"
            fontFamily={INTER}
            fontSize={19}
            fontWeight={600}
            fill={C.white}
          >
            Requires proton / quark
          </text>
          <text
            x={278}
            y={548}
            textAnchor="middle"
            fontFamily={INTER}
            fontSize={19}
            fontWeight={600}
            fill={C.white}
          >
            scattering strength
          </text>

          <SvgArrow
            x1={465}
            y1={425}
            x2={640}
            y2={425}
            color={C.gold}
            width={4.5}
            head={13}
            alpha={ramp(frame, cHintsEarth - 6, cHintsEarth + 8)}
          />

          {/* Step 2: Sun Capturing for Billions of Years */}
          <CroppedSunDisc
            cx={845}
            cy={425}
            r={165}
            clipId="ch6_b4_sunclip"
            strokeColor={C.gold}
          />
          {[0, 1, 2, 3].map((idx) => {
            const ang = idx * 1.57 + frame * 0.05;
            const rad = 165 - ((frame * 2.2 + idx * 40) % 130);
            return (
              <circle
                key={`b4_in_${idx}`}
                cx={845 + Math.cos(ang) * rad}
                cy={425 + Math.sin(ang) * rad}
                r={7}
                fill="#c79aff"
                opacity={clamp01(ramp(frame, cTrapAnnih - 6, cTrapAnnih + 10))}
                style={{ filter: svgGlow("#b788ff", 8) }}
              />
            );
          })}
          {frame >= cTrapAnnih - 6 && (
            <BadgeBox
              x={845}
              y={630}
              text={
                frame >= cBillionsYrs - 4
                  ? `TRAPPED FOR ${billionYrs.toFixed(1)} BILLION YRS`
                  : "TRAPPING & ANNIHILATING"
              }
              color={C.gold}
              fontSize={19}
            />
          )}

          {/* Beam from Sun to IceCube when lighting up -> fades on Silence */}
          <SvgArrow
            x1={1030}
            y1={425}
            x2={1275}
            y2={425}
            color={C.cyan}
            width={6}
            head={16}
            dashed="12 10"
            alpha={sunBeamOn}
          />

          {/* Step 3: IceCube Panel */}
          <rect
            x={1275}
            y={205}
            width={550}
            height={445}
            rx={24}
            fill="#07122b"
            fillOpacity={0.94}
            stroke={frame >= cSilence - 4 ? C.red : C.cyan}
            strokeWidth={3}
          />
          <IceCubeDetectorBox
            cx={1535}
            cy={405}
            size={285}
            deepCoreLit={1}
            muonProgress={
              frame >= cLightIceCube - 4 && frame < cSilence
                ? ((frame - cLightIceCube) * 0.038) % 1
                : 0
            }
          />
          <BadgeBox
            x={1550}
            y={605}
            text={
              frame >= cSilence - 4
                ? "ICECUBE SEES 0 EXCESS (SILENCE)"
                : "SHOULD LIGHT UP ICECUBE!"
            }
            color={frame >= cSilence - 4 ? C.red : C.cyan}
            fontSize={18}
            icon={frame >= cSilence - 4 ? "cross" : undefined}
            alpha={ramp(frame, cLightIceCube - 8, cLightIceCube + 8)}
          />

          {/* Bottom Hydraulic Wall Pin on cPinned */}
          {frame >= cPinned - 10 && (
            <g opacity={ramp(frame, cPinned - 10, cPinned + 8)}>
              <rect
                x={190}
                y={715}
                width={1540}
                height={205}
                rx={22}
                fill="#11081b"
                fillOpacity={0.95}
                stroke={C.red}
                strokeWidth={3}
                style={{ filter: svgGlow(C.red, 10) }}
              />
              {/* Parameter Space Wall at Right */}
              <rect
                x={1470}
                y={745}
                width={220}
                height={145}
                rx={14}
                fill="#290b16"
                stroke={C.red}
                strokeWidth={3}
              />
              <text
                x={1580}
                y={824}
                textAnchor="middle"
                fontFamily={MONO}
                fontSize={24}
                fontWeight={900}
                fill={C.red}
              >
                THE WALL
              </text>
              {/* Excluded sweeping piston pushing Higgsino box tightly against wall */}
              <rect
                x={225}
                y={765}
                width={wallClampX - 225}
                height={105}
                rx={12}
                fill="#ff4e6a"
                fillOpacity={0.22}
                stroke={C.red}
                strokeWidth={2.5}
              />
              {wallClampX > 480 && (
                <text
                  x={(225 + wallClampX) / 2}
                  y={825}
                  textAnchor="middle"
                  fontFamily={MONO}
                  fontSize={20}
                  fontWeight={900}
                  fill="#ff7b90"
                >
                  ICECUBE SILENCE EXCLUSION
                </text>
              )}
              <rect
                x={wallClampX}
                y={760}
                width={450}
                height={115}
                rx={14}
                fill="#1c1138"
                stroke="#cfaeff"
                strokeWidth={3}
              />
              <text
                x={wallClampX + 225}
                y={812}
                textAnchor="middle"
                fontFamily={MONO}
                fontSize={22}
                fontWeight={900}
                fill="#e2c8ff"
              >
                CLASSIC THERMAL HIGGSINO
              </text>
              <text
                x={wallClampX + 225}
                y={848}
                textAnchor="middle"
                fontFamily={MONO}
                fontSize={19}
                fontWeight={800}
                fill={C.red}
              >
                PINNED TIGHTLY AGAINST THE WALL
              </text>
            </g>
          )}
        </svg>
      </StageBeat>

      {/* ===================== BEAT 5: 2025/2026 IceCube Upgrade & Sharper Eyes ===================== */}
      <StageBeat frame={frame} from={b5Start - 4} to={b6Start + 4} fade={8}>
        <KineticIllustration
          src="solardarkmatter/media/ch6-icecube-upgrade-drill.jpg"
          progress={ramp(frame, b5Start, b6Start + 4)}
          zoomFrom={1.0}
          zoomTo={1.12}
          panYFrom={-10}
          panYTo={18}
          tintOpacity={0.34}
        />
        <svg
          width={1920}
          height={1080}
          viewBox="0 0 1920 1080"
          style={{ position: "absolute", inset: 0 }}
        >
          <defs>
            <linearGradient
              id="ch6_degg_grad"
              gradientUnits="userSpaceOnUse"
              x1={1515}
              y1={360}
              x2={1515}
              y2={560}
            >
              <stop offset="0%" stopColor="#143a68" />
              <stop offset="50%" stopColor="#081a38" />
              <stop offset="100%" stopColor="#1b4372" />
            </linearGradient>
          </defs>

          <FactModelPill kind="experiment" x={960} y={44} />
          <BadgeBox
            x={960}
            y={114}
            text={
              frame < cSummer2526 - 4
                ? "THE SOUTH POLE TRAP JUST GOT SHARPER EYES"
                : frame < cUpgrade - 4
                  ? "2025 / 2026 ANTARCTIC SUMMER FIELD SEASON"
                  : "ICECUBE UPGRADE COMPLETED · NEW DEEPCORE STRINGS"
            }
            color={frame >= cUpgrade - 4 ? C.cyan : C.gold}
            fontSize={23}
            icon={frame >= cUpgrade - 4 ? "check" : undefined}
          />

          {/* Optical Focus Iris on "sharper eyes" before full layout rises */}
          {frame < cSummer2526 && (
            <g opacity={ramp(frame, b5Start, cSharperEyes + 10)}>
              <circle
                cx={960}
                cy={555}
                r={215 - ramp(frame, cSharperEyes - 6, cSharperEyes + 14, 0, 75)}
                fill="none"
                stroke={C.cyan}
                strokeWidth={3.5}
                strokeDasharray="18 10"
                style={{ filter: svgGlow(C.cyan, 10) }}
              />
              <circle
                cx={960}
                cy={555}
                r={58}
                fill="none"
                stroke={C.gold}
                strokeWidth={2.5}
              />
              <BadgeBox
                x={960}
                y={825}
                text="SHARPER EYES INSIDE THE ANTARCTIC ICE"
                color={C.cyan}
                fontSize={24}
              />
            </g>
          )}

          {/* Left IceCube Box + Right mDOM / D-Egg Schematics on Upgrade */}
          {frame >= cSummer2526 - 4 && (
            <g opacity={ramp(frame, cSummer2526 - 4, cSummer2526 + 14)}>
              <rect
                x={110}
                y={205}
                width={790}
                height={680}
                rx={24}
                fill="#061229"
                fillOpacity={0.9}
                stroke={C.cyan}
                strokeWidth={2.8}
              />
              <text
                x={505}
                y={264}
                textAnchor="middle"
                fontFamily={MONO}
                fontSize={22}
                fontWeight={800}
                fill={C.cyan}
              >
                {frame >= cDeepCore - 4
                  ? "DENSE NEW STRINGS DRILLED INTO DEEPCORE"
                  : "2025 / 2026 ANTARCTIC SUMMER DRILLING"}
              </text>
              <IceCubeDetectorBox
                cx={500}
                cy={555}
                size={380}
                deepCoreLit={1}
                upgradeLit={upgDrillP}
              />
              <BadgeBox
                x={505}
                y={828}
                text={
                  frame >= cDrilling - 4
                    ? "7 NEW DENSELY PACKED DEEPCORE STRINGS"
                    : "SOUTH POLE HOT-WATER DRILL CAMPAIGN"
                }
                color={C.green}
                fontSize={18}
                icon="check"
              />

              {/* Right Card: Multi-Sensor Optical Modules */}
              <rect
                x={945}
                y={205}
                width={865}
                height={680}
                rx={24}
                fill="#061229"
                fillOpacity={0.93}
                stroke={C.gold}
                strokeWidth={2.8}
              />
              <text
                x={1378}
                y={264}
                textAnchor="middle"
                fontFamily={MONO}
                fontSize={22}
                fontWeight={800}
                fill={C.white}
              >
                NEXT-GEN MULTI-SENSOR OPTICAL MODULES
              </text>

              {/* Module 1: mDOM (24 PMTs) */}
              <g
                transform="translate(1175, 480)"
                opacity={ramp(frame, cMultiSensor - 18, cMultiSensor + 6, 0.45, 1)}
              >
                <circle
                  r={108}
                  fill="#0b2149"
                  stroke={C.cyan}
                  strokeWidth={4}
                  style={{ filter: svgGlow(C.cyan, 10) }}
                />
                {[-54, -18, 18, 54].map((dx, i) =>
                  [-46, -12, 22, 54].map((dy, j) => {
                    if (dx * dx + dy * dy > 82 * 82) return null;
                    return (
                      <circle
                        key={`mdom_${i}_${j}`}
                        cx={dx}
                        cy={dy}
                        r={12}
                        fill="#10386e"
                        stroke="#9beeff"
                        strokeWidth={2}
                        opacity={0.65 + 0.35 * Math.sin(frame * 0.16 + i + j)}
                      />
                    );
                  }),
                )}
                <text
                  y={152}
                  textAnchor="middle"
                  fontFamily={MONO}
                  fontSize={24}
                  fontWeight={900}
                  fill={C.cyan}
                >
                  mDOM (24 PMTs)
                </text>
                <text
                  y={182}
                  textAnchor="middle"
                  fontFamily={INTER}
                  fontSize={18}
                  fontWeight={500}
                  fill={C.dim}
                >
                  Segmented 360-degree vision
                </text>
              </g>

              {/* Module 2: D-Egg (Dual 8-inch PMTs) */}
              <g
                transform="translate(1585, 480)"
                opacity={ramp(frame, cMultiSensor - 18, cMultiSensor + 6, 0.45, 1)}
              >
                <ellipse
                  rx={76}
                  ry={112}
                  fill="url(#ch6_degg_grad)"
                  stroke={C.gold}
                  strokeWidth={4}
                  style={{ filter: svgGlow(C.gold, 10) }}
                />
                <circle
                  cx={0}
                  cy={-48}
                  r={28}
                  fill="#1f497d"
                  stroke="#ffe18c"
                  strokeWidth={3}
                />
                <circle
                  cx={0}
                  cy={48}
                  r={28}
                  fill="#1f497d"
                  stroke="#ffe18c"
                  strokeWidth={3}
                />
                <line
                  x1={-56}
                  y1={0}
                  x2={56}
                  y2={0}
                  stroke={C.gold}
                  strokeOpacity={0.55}
                  strokeWidth={2}
                />
                <text
                  y={152}
                  textAnchor="middle"
                  fontFamily={MONO}
                  fontSize={24}
                  fontWeight={900}
                  fill={C.gold}
                >
                  D-EGG (DUAL 8&quot;)
                </text>
                <text
                  y={182}
                  textAnchor="middle"
                  fontFamily={INTER}
                  fontSize={18}
                  fontWeight={500}
                  fill={C.dim}
                >
                  Up + down photon capture
                </text>
              </g>

              <BadgeBox
                x={1378}
                y={822}
                text="MULTI-EYE SENSORS INSIDE BORED DEEPCORE ICE"
                color={C.cyan}
                fontSize={18}
              />
            </g>
          )}
        </svg>
      </StageBeat>

      {/* ===================== BEAT 6: Threshold Drop + Ice Calibration -> Gen2 ===================== */}
      <StageBeat frame={frame} from={b6Start - 4} to={b7Start + 4} fade={8}>
        <KineticIllustration
          src="solardarkmatter/media/ch4-bubble-free-glacial-ice.jpg"
          progress={ramp(frame, b6Start, b7Start + 4)}
          zoomFrom={1.03}
          zoomTo={1.13}
          panXFrom={-12}
          panXTo={12}
          tintOpacity={0.42}
        />
        <svg
          width={1920}
          height={1080}
          viewBox="0 0 1920 1080"
          style={{ position: "absolute", inset: 0 }}
        >
          <FactModelPill kind="experiment" x={960} y={44} />
          <BadgeBox
            x={960}
            y={114}
            text="WHAT THE UPGRADE UNLOCKS · TODAY AND NEXT DECADE"
            color={C.cyan}
            fontSize={24}
          />

          {/* Column 1: Energy Threshold Drops to Few GeV */}
          <rect
            x={105}
            y={205}
            width={535}
            height={690}
            rx={24}
            fill="#061229"
            fillOpacity={0.93}
            stroke={C.green}
            strokeWidth={3}
          />
          <text
            x={372}
            y={264}
            textAnchor="middle"
            fontFamily={MONO}
            fontSize={22}
            fontWeight={900}
            fill={C.green}
          >
            1. ENERGY THRESHOLD
          </text>
          <rect
            x={215}
            y={310}
            width={46}
            height={470}
            rx={23}
            fill="#0a1c3d"
            stroke={C.cyan}
            strokeWidth={2}
          />
          <rect
            x={219}
            y={threshY}
            width={38}
            height={Math.max(20, 776 - threshY)}
            rx={19}
            fill={C.green}
            style={{ filter: svgGlow(C.green, 8) }}
          />
          <text x={290} y={345} fontFamily={MONO} fontSize={20} fontWeight={800} fill={C.dim}>
            ~100 GeV (IC-86)
          </text>
          <text x={290} y={530} fontFamily={MONO} fontSize={20} fontWeight={800} fill={C.cyan}>
            ~10 GeV (DEEPCORE)
          </text>
          <rect
            x={280}
            y={710}
            width={325}
            height={78}
            rx={14}
            fill="#08241d"
            stroke={C.green}
            strokeWidth={2.5}
          />
          <text
            x={442}
            y={744}
            textAnchor="middle"
            fontFamily={MONO}
            fontSize={24}
            fontWeight={900}
            fill={C.green}
          >
            FEW GeV
          </text>
          <text
            x={442}
            y={773}
            textAnchor="middle"
            fontFamily={INTER}
            fontSize={16}
            fontWeight={600}
            fill={C.white}
          >
            Lighter dark-matter masses
          </text>
          <BadgeBox
            x={372}
            y={845}
            text="LOW-ENERGY FLOOR UNLOCKED"
            color={C.green}
            fontSize={18}
            icon="check"
          />

          {/* Column 2: Sharpens Calibration of Deep Ice */}
          <g opacity={ramp(frame, cCalibration - 12, cCalibration + 10, 0.32, 1)}>
            <rect
              x={692}
              y={205}
              width={535}
              height={690}
              rx={24}
              fill="#061229"
              fillOpacity={0.93}
              stroke={C.cyan}
              strokeWidth={3}
            />
            <text
              x={960}
              y={264}
              textAnchor="middle"
              fontFamily={MONO}
              fontSize={22}
              fontWeight={900}
              fill={C.cyan}
            >
              2. DEEP ICE CALIBRATION
            </text>
            {/* Uncalibrated blurry cone (top) vs calibrated razor-sharp track (bottom) */}
            <circle
              cx={960}
              cy={425}
              r={75 - 32 * calibSharp}
              fill={C.cyan}
              fillOpacity={0.28 - 0.14 * calibSharp}
              stroke={C.cyan}
              strokeDasharray="6 6"
              strokeWidth={2}
            />
            <line
              x1={830}
              y1={640}
              x2={1090}
              y2={530}
              stroke={C.gold}
              strokeWidth={5}
              opacity={calibSharp}
              style={{ filter: svgGlow(C.gold, 8) }}
            />
            {[0.2, 0.45, 0.7, 0.9].map((t, i) => (
              <circle
                key={`cal_${i}`}
                cx={830 + 260 * t}
                cy={640 - 110 * t}
                r={8}
                fill={C.cyan}
                opacity={calibSharp}
              />
            ))}
            <text
              x={960}
              y={728}
              textAnchor="middle"
              fontFamily={INTER}
              fontSize={21}
              fontWeight={600}
              fill={C.white}
            >
              LED flashers map dust &amp; scattering
            </text>
            <text
              x={960}
              y={760}
              textAnchor="middle"
              fontFamily={INTER}
              fontSize={21}
              fontWeight={600}
              fill={C.white}
            >
              for pinpoint neutrino pointing
            </text>
            <BadgeBox
              x={960}
              y={845}
              text="SHARP OPTICAL RECONSTRUCTION"
              color={C.cyan}
              fontSize={18}
              icon="check"
            />
          </g>

          {/* Column 3: Foundation for Massive Future IceCube-Gen2 */}
          <g opacity={ramp(frame, cGen2 - 14, cGen2 + 10, 0.28, 1)}>
            <rect
              x={1280}
              y={205}
              width={535}
              height={690}
              rx={24}
              fill="#061229"
              fillOpacity={0.93}
              stroke={C.gold}
              strokeWidth={3}
            />
            <text
              x={1548}
              y={264}
              textAnchor="middle"
              fontFamily={MONO}
              fontSize={22}
              fontWeight={900}
              fill={C.gold}
            >
              3. ICECUBE-GEN2 FOUNDATION
            </text>
            {/* Outer Gen2 Cube expanding smoothly around existing 1 km^3 cube */}
            <g transform={`translate(1548, 490) scale(${0.62 + 0.38 * gen2Zoom})`}>
              <rect
                x={-165}
                y={-145}
                width={330}
                height={280}
                rx={16}
                fill="#ffb84d"
                fillOpacity={0.12}
                stroke={C.gold}
                strokeWidth={3}
                strokeDasharray="10 6"
              />
              <rect
                x={-58}
                y={-48}
                width={116}
                height={100}
                rx={8}
                fill={C.cyan}
                fillOpacity={0.28}
                stroke={C.cyan}
                strokeWidth={2.5}
              />
              <text
                y={6}
                textAnchor="middle"
                fontFamily={MONO}
                fontSize={17}
                fontWeight={900}
                fill={C.cyan}
              >
                1 km
                <tspan fontSize={12} dy={-6}>
                  3
                </tspan>
                <tspan dy={6} />
              </text>
              <text
                y={-110}
                textAnchor="middle"
                fontFamily={MONO}
                fontSize={21}
                fontWeight={900}
                fill={C.gold}
              >
                ~8 km
                <tspan fontSize={14} dy={-7}>
                  3
                </tspan>
                <tspan dy={7}> GEN2</tspan>
              </text>
            </g>
            <text
              x={1548}
              y={728}
              textAnchor="middle"
              fontFamily={INTER}
              fontSize={21}
              fontWeight={600}
              fill={C.white}
            >
              8x larger instrumented ice volume
            </text>
            <text
              x={1548}
              y={760}
              textAnchor="middle"
              fontFamily={INTER}
              fontSize={21}
              fontWeight={600}
              fill={C.white}
            >
              for next-decade neutrino searches
            </text>
            <BadgeBox
              x={1548}
              y={845}
              text="MASSIVE FUTURE OBSERVATORY"
              color={C.gold}
              fontSize={18}
            />
          </g>
        </svg>
      </StageBeat>

      {/* ===================== BEAT 7: Honest Limit #1 -> Galaxy Gravity Rock-Solid ===================== */}
      <StageBeat frame={frame} from={b7Start - 4} to={b8Start + 4} fade={8}>
        <KineticIllustration
          src="solardarkmatter/media/ch1-milky-way.jpg"
          progress={ramp(frame, b7Start, b8Start + 4)}
          zoomFrom={1.04}
          zoomTo={1.14}
          panXFrom={10}
          panXTo={-10}
          tintOpacity={0.42}
        />
        <svg
          width={1920}
          height={1080}
          viewBox="0 0 1920 1080"
          style={{ position: "absolute", inset: 0 }}
        >
          <FactModelPill
            kind={frame >= cGalaxies - 4 ? "fact" : "limit"}
            x={960}
            y={44}
          />
          <BadgeBox
            x={960}
            y={114}
            text={
              frame < cDoesNotProve - 4
                ? "BEING COMPLETELY HONEST · TWO REAL LIMITS"
                : "HONEST LIMIT #1 · SILENCE DOES NOT DISPROVE DARK MATTER"
            }
            color={frame >= cGalaxies - 4 ? C.green : C.gold}
            fontSize={23}
          />

          {/* Opening Twin Seals before expanding Limit #1 */}
          {frame < cDoesNotProve && (
            <g>
              <rect
                x={275}
                y={330}
                width={630}
                height={330}
                rx={24}
                fill="#07122b"
                fillOpacity={0.94}
                stroke={C.gold}
                strokeWidth={3}
              />
              <text
                x={590}
                y={415}
                textAnchor="middle"
                fontFamily={MONO}
                fontSize={34}
                fontWeight={900}
                fill={C.gold}
              >
                REAL LIMIT #1
              </text>
              <text
                x={590}
                y={476}
                textAnchor="middle"
                fontFamily={INTER}
                fontSize={24}
                fontWeight={600}
                fill={C.white}
              >
                Scope of what the Sun can trap
              </text>
              <BadgeBox
                x={590}
                y={575}
                text="CANDIDATE SENSITIVITY"
                color={C.gold}
                fontSize={20}
              />

              <rect
                x={1015}
                y={330}
                width={630}
                height={330}
                rx={24}
                fill="#07122b"
                fillOpacity={0.82}
                stroke={C.cyan}
                strokeWidth={2.5}
              />
              <text
                x={1330}
                y={415}
                textAnchor="middle"
                fontFamily={MONO}
                fontSize={34}
                fontWeight={900}
                fill={C.cyan}
              >
                REAL LIMIT #2
              </text>
              <text
                x={1330}
                y={476}
                textAnchor="middle"
                fontFamily={INTER}
                fontSize={24}
                fontWeight={600}
                fill={C.white}
              >
                Solar cosmic-ray neutrino haze
              </text>
              <BadgeBox
                x={1330}
                y={575}
                text="NATURAL FOG CEILING"
                color={C.cyan}
                fontSize={20}
              />
            </g>
          )}

          {/* Myth vs Galaxy Gravity Fact */}
          {frame >= cDoesNotProve - 6 && (
            <g opacity={ramp(frame, cDoesNotProve - 6, cDoesNotProve + 10)}>
              {/* Left Card: False Conclusion Slashed */}
              <rect
                x={120}
                y={220}
                width={790}
                height={620}
                rx={24}
                fill="#110a20"
                fillOpacity={0.93}
                stroke={C.red}
                strokeWidth={3}
              />
              <text
                x={515}
                y={290}
                textAnchor="middle"
                fontFamily={MONO}
                fontSize={24}
                fontWeight={900}
                fill={C.red}
              >
                FALSE LEAP TO AVOID
              </text>
              <rect
                x={185}
                y={355}
                width={660}
                height={155}
                rx={16}
                fill="#070b18"
                stroke={C.dim}
                strokeWidth={2}
              />
              <line
                x1={230}
                y1={413}
                x2={800}
                y2={413}
                stroke={C.red}
                strokeWidth={4}
                strokeOpacity={0.65 * ramp(frame, cDoesNotProve, cFarFromIt + 6)}
              />
              <text
                x={515}
                y={422}
                textAnchor="middle"
                fontFamily={MONO}
                fontSize={26}
                fontWeight={800}
                fill={C.dim}
              >
                &ldquo;ICECUBE SILENCE = NO DARK MATTER&rdquo;
              </text>
              <text
                x={515}
                y={468}
                textAnchor="middle"
                fontFamily={INTER}
                fontSize={20}
                fontWeight={500}
                fill={C.white}
              >
                Solar silence only constrains certain WIMP models.
              </text>
              <SvgCross
                x={515}
                y={592}
                size={84}
                color={C.red}
                alpha={ramp(frame, cDoesNotProve, cFarFromIt + 6)}
              />
              <BadgeBox
                x={515}
                y={715}
                text="FAR FROM IT!"
                color={C.green}
                fontSize={26}
                icon="check"
                alpha={ramp(frame, cFarFromIt - 8, cFarFromIt + 6)}
              />

              {/* Right Card: Rock-Solid Galaxy Rotation Curves */}
              <g opacity={ramp(frame, cGalaxies - 8, cGalaxies + 8, 0.25, 1)}>
                <rect
                  x={985}
                  y={220}
                  width={815}
                  height={620}
                  rx={24}
                  fill="#06142a"
                  fillOpacity={0.94}
                  stroke={C.green}
                  strokeWidth={3}
                />
                <text
                  x={1392}
                  y={285}
                  textAnchor="middle"
                  fontFamily={MONO}
                  fontSize={24}
                  fontWeight={900}
                  fill={C.green}
                >
                  GALACTIC GRAVITY EVIDENCE
                </text>
                {/* Rotation Curve Plot */}
                <line x1={1085} y1={635} x2={1720} y2={635} stroke={C.dim} strokeWidth={2.5} />
                <line x1={1085} y1={355} x2={1085} y2={635} stroke={C.dim} strokeWidth={2.5} />
                {/* Visible Stars Only (Keplerian drop) */}
                <path
                  d="M 1085,635 Q 1165,445 1230,490 T 1705,602"
                  fill="none"
                  stroke={C.dim}
                  strokeWidth={3}
                  strokeDasharray="10 8"
                />
                <text x={1560} y={558} textAnchor="middle" fontFamily={MONO} fontSize={17} fill={C.dim}>
                  VISIBLE STARS ONLY
                </text>
                {/* Observed Flat Curve */}
                <path
                  d="M 1085,635 Q 1165,415 1255,405 L 1705,392"
                  fill="none"
                  stroke={C.cyan}
                  strokeWidth={5}
                  style={{ filter: svgGlow(C.cyan, 8) }}
                />
                <text x={1515} y={372} textAnchor="middle" fontFamily={MONO} fontSize={19} fontWeight={800} fill={C.cyan}>
                  OBSERVED FLAT GALAXY ORBITS
                </text>
                <BadgeBox
                  x={1392}
                  y={748}
                  text="ROCK-SOLID ESTABLISHED FACT"
                  color={C.green}
                  fontSize={22}
                  icon="check"
                  alpha={ramp(frame, cRockSolid - 10, cRockSolid + 8)}
                />
              </g>
            </g>
          )}
        </svg>
      </StageBeat>

      {/* ===================== BEAT 8: What Solar Search Tests (3-Gate Pipeline) ===================== */}
      <StageBeat frame={frame} from={b8Start - 4} to={b9Start + 4} fade={8}>
        <KineticIllustration
          src="solardarkmatter/media/ch5-hydrogen-sun-plasma.jpg"
          progress={ramp(frame, b8Start, b9Start + 4)}
          zoomFrom={1.03}
          zoomTo={1.11}
          tintOpacity={0.46}
        />
        <svg
          width={1920}
          height={1080}
          viewBox="0 0 1920 1080"
          style={{ position: "absolute", inset: 0 }}
        >
          <FactModelPill kind="limit" x={960} y={44} />
          <BadgeBox
            x={960}
            y={114}
            text="A SOLAR NEUTRINO SEARCH CAN ONLY TEST:"
            color={C.gold}
            fontSize={24}
          />

          {/* Gate 1: Heavy Dark Matter Particles */}
          <g opacity={ramp(frame, cHeavyDM - 10, cHeavyDM + 8, 0.3, 1)}>
            <rect
              x={110}
              y={255}
              width={500}
              height={500}
              rx={24}
              fill="#07122b"
              fillOpacity={0.94}
              stroke="#c09cff"
              strokeWidth={3}
            />
            <text x={360} y={322} textAnchor="middle" fontFamily={MONO} fontSize={23} fontWeight={900} fill="#d7baff">
              GATE 1 · HEAVY MASS
            </text>
            <circle
              cx={360}
              cy={470}
              r={68}
              fill="#5d2ad4"
              stroke="#ffffff"
              strokeWidth={3}
              style={{ filter: svgGlow("#b788ff", 10) }}
            />
            <text x={360} y={478} textAnchor="middle" fontFamily={MONO} fontSize={24} fontWeight={900} fill={C.white}>
              GeV–TeV
            </text>
            <text x={360} y={605} textAnchor="middle" fontFamily={INTER} fontSize={22} fontWeight={600} fill={C.white}>
              Heavy particles slow enough
            </text>
            <text x={360} y={638} textAnchor="middle" fontFamily={INTER} fontSize={22} fontWeight={600} fill={C.white}>
              to sink into the solar core
            </text>
            <BadgeBox x={360} y={705} text="REQUIRED" color={C.green} fontSize={18} icon="check" />
          </g>

          <SvgArrow x1={625} y1={505} x2={695} y2={505} color={C.cyan} width={4.5} head={13} />

          {/* Gate 2: Bounce Off Protons */}
          <g opacity={ramp(frame, cBounceProtons - 10, cBounceProtons + 8, 0.3, 1)}>
            <rect
              x={710}
              y={255}
              width={500}
              height={500}
              rx={24}
              fill="#07122b"
              fillOpacity={0.94}
              stroke={C.gold}
              strokeWidth={3}
            />
            <text x={960} y={322} textAnchor="middle" fontFamily={MONO} fontSize={23} fontWeight={900} fill={C.gold}>
              GATE 2 · PROTON SCATTER
            </text>
            <circle
              cx={870 + Math.sin(frame * 0.1) * 28}
              cy={470}
              r={26}
              fill="#8f54ff"
              stroke="#ffffff"
              strokeWidth={2.5}
            />
            <circle cx={1025} cy={470} r={34} fill="#ff4e6a" stroke="#ffffff" strokeWidth={2.5} />
            <text x={1025} y={480} textAnchor="middle" fontFamily={MONO} fontSize={26} fontWeight={900} fill={C.white}>
              p+
            </text>
            <text x={960} y={605} textAnchor="middle" fontFamily={INTER} fontSize={22} fontWeight={600} fill={C.white}>
              Must bounce off hydrogen
            </text>
            <text x={960} y={638} textAnchor="middle" fontFamily={INTER} fontSize={22} fontWeight={600} fill={C.white}>
              protons inside the Sun
            </text>
            <BadgeBox x={960} y={705} text="REQUIRED" color={C.green} fontSize={18} icon="check" />
          </g>

          <SvgArrow x1={1225} y1={505} x2={1295} y2={505} color={C.cyan} width={4.5} head={13} />

          {/* Gate 3: Annihilate Into Neutrinos */}
          <g opacity={ramp(frame, cAnnihNu - 10, cAnnihNu + 8, 0.3, 1)}>
            <rect
              x={1310}
              y={255}
              width={500}
              height={500}
              rx={24}
              fill="#07122b"
              fillOpacity={0.94}
              stroke={C.cyan}
              strokeWidth={3}
            />
            <text x={1560} y={322} textAnchor="middle" fontFamily={MONO} fontSize={22} fontWeight={900} fill={C.cyan}>
              GATE 3 · NEUTRINO SIGNAL
            </text>
            <circle cx={1560} cy={470} r={34 + 8 * Math.sin(frame * 0.15)} fill={C.cyan} fillOpacity={0.25} stroke={C.cyan} strokeWidth={2.5} />
            <SvgArrow x1={1560} y1={470} x2={1695} y2={425} color={C.cyan} width={4} head={12} />
            <SvgArrow x1={1560} y1={470} x2={1695} y2={515} color={C.cyan} width={4} head={12} />
            <circle cx={1560} cy={470} r={14} fill="#ffffff" style={{ filter: svgGlow(C.cyan, 10) }} />
            <text x={1560} y={605} textAnchor="middle" fontFamily={INTER} fontSize={22} fontWeight={600} fill={C.white}>
              Pair annihilation must produce
            </text>
            <text x={1560} y={638} textAnchor="middle" fontFamily={INTER} fontSize={22} fontWeight={600} fill={C.white}>
              escaping GeV neutrinos
            </text>
            <BadgeBox x={1560} y={705} text="REQUIRED" color={C.green} fontSize={18} icon="check" />
          </g>

          <BadgeBox
            x={960}
            y={875}
            text="IF ANY ONE GATE FAILS, THE SOLAR TRAP CATCHES NOTHING"
            color={C.gold}
            fontSize={22}
          />
        </svg>
      </StageBeat>

      {/* ===================== BEAT 9: Untouched Alternatives (Axions, Dark Sectors, PBHs) ===================== */}
      <StageBeat frame={frame} from={b9Start - 4} to={b10Start + 4} fade={8}>
        <KineticIllustration
          src="solardarkmatter/media/ch6-alternative-dark-candidates.jpg"
          progress={ramp(frame, b9Start, b10Start + 4)}
          zoomFrom={1.01}
          zoomTo={1.08}
          tintOpacity={0.3}
        />
        <svg
          width={1920}
          height={1080}
          viewBox="0 0 1920 1080"
          style={{ position: "absolute", inset: 0 }}
        >
          <FactModelPill kind="limit" x={960} y={44} />
          <BadgeBox
            x={960}
            y={114}
            text="UNTOUCHED BY THE SOLAR TRAP · OTHER DARK MATTER CANDIDATES"
            color="#d7baff"
            fontSize={23}
          />

          {/* Column 1: Ultralight Axions */}
          <g opacity={ramp(frame, cAxions - 10, cAxions + 8, 0.25, 1)}>
            <rect x={115} y={195} width={520} height={240} rx={20} fill="#07122b" fillOpacity={0.86} stroke={C.cyan} strokeWidth={2.5} />
            <text x={375} y={248} textAnchor="middle" fontFamily={MONO} fontSize={23} fontWeight={900} fill={C.cyan}>
              ULTRALIGHT AXION WAVES
            </text>
            <text x={375} y={288} textAnchor="middle" fontFamily={INTER} fontSize={20} fontWeight={500} fill={C.white}>
              Tiny sub-eV quantum wave ripples
            </text>
            <BadgeBox x={375} y={372} text="GLIDES RIGHT THROUGH SUN" color={C.cyan} fontSize={18} />
          </g>

          {/* Column 2: Hidden Dark Sectors */}
          <g opacity={ramp(frame, cDarkSectors - 10, cDarkSectors + 8, 0.25, 1)}>
            <rect x={700} y={195} width={520} height={240} rx={20} fill="#0a102a" fillOpacity={0.86} stroke="#c09cff" strokeWidth={2.5} />
            <text x={960} y={248} textAnchor="middle" fontFamily={MONO} fontSize={23} fontWeight={900} fill="#d7baff">
              HIDDEN DARK SECTORS
            </text>
            <text x={960} y={288} textAnchor="middle" fontFamily={INTER} fontSize={20} fontWeight={500} fill={C.white}>
              Barely speak to ordinary atoms
            </text>
            <BadgeBox x={960} y={372} text="NO PROTON SCATTER" color="#d7baff" fontSize={18} />
          </g>

          {/* Column 3: Ancient Primordial Black Holes */}
          <g opacity={ramp(frame, cPBH - 10, cPBH + 8, 0.25, 1)}>
            <rect x={1285} y={195} width={520} height={240} rx={20} fill="#14101f" fillOpacity={0.86} stroke={C.gold} strokeWidth={2.5} />
            <text x={1545} y={248} textAnchor="middle" fontFamily={MONO} fontSize={22} fontWeight={900} fill={C.gold}>
              PRIMORDIAL BLACK HOLES
            </text>
            <text x={1545} y={288} textAnchor="middle" fontFamily={INTER} fontSize={20} fontWeight={500} fill={C.white}>
              Ancient relic gravity compact objects
            </text>
            <BadgeBox x={1545} y={372} text="NO WIMP ANNIHILATION" color={C.gold} fontSize={18} />
          </g>

          {/* Animated passing streams bypassing bottom Sun Trap */}
          {[375, 960, 1545].map((bx, idx) => {
            const p = ((frame * 0.018 + idx * 0.3) % 1);
            const py = 500 + p * 390;
            const col = idx === 0 ? C.cyan : idx === 1 ? "#c09cff" : C.gold;
            return (
              <g key={`bypass_${idx}`}>
                <line
                  x1={bx}
                  y1={465}
                  x2={bx}
                  y2={910}
                  stroke={col}
                  strokeOpacity={0.35}
                  strokeWidth={3}
                  strokeDasharray="10 10"
                />
                <circle cx={bx} cy={py} r={9} fill={col} style={{ filter: svgGlow(col, 8) }} />
              </g>
            );
          })}

          <CroppedSunDisc
            cx={960}
            cy={815}
            r={82}
            clipId="ch6_b9_sun"
            strokeColor={C.gold}
            alpha={0.85}
          />
          {frame >= cCatchSingleOne - 8 && (
            <BadgeBox
              x={960}
              y={945}
              text="THE SUN'S TRAP CATCHES: ZERO OF THESE"
              color={C.red}
              fontSize={24}
              icon="cross"
              alpha={ramp(frame, cCatchSingleOne - 8, cCatchSingleOne + 8)}
            />
          )}
        </svg>
      </StageBeat>

      {/* ===================== BEAT 10: Natural Ceiling -> Solar Neutrino Fog ===================== */}
      <StageBeat frame={frame} from={b10Start - 4} to={b11Start + 4} fade={8}>
        <KineticIllustration
          src="solardarkmatter/media/ch6-solar-neutrino-fog.jpg"
          progress={ramp(frame, b10Start, b11Start + 4)}
          zoomFrom={1.01}
          zoomTo={1.09}
          panXFrom={-10}
          panXTo={14}
          tintOpacity={0.28}
        />
        <svg
          width={1920}
          height={1080}
          viewBox="0 0 1920 1080"
          style={{ position: "absolute", inset: 0 }}
        >
          <defs>
            <linearGradient
              id="ch6_fog_band"
              gradientUnits="userSpaceOnUse"
              x1={1135}
              y1={640}
              x2={1135}
              y2={790}
            >
              <stop offset="0%" stopColor="#3ee0ff" stopOpacity={0.34} />
              <stop offset="100%" stopColor="#082442" stopOpacity={0.72} />
            </linearGradient>
          </defs>
          <FactModelPill kind="limit" x={960} y={44} />
          <BadgeBox
            x={960}
            y={114}
            text={
              frame < cSolarFog - 4
                ? "HONEST LIMIT #2 · AN UNAVOIDABLE NATURAL CEILING"
                : "NATURAL BACKGROUND HAZE · THE SOLAR NEUTRINO FOG"
            }
            color={C.gold}
            fontSize={23}
          />

          {/* Animated Galactic Cosmic Ray Hits & Fog Diffusion on Left Solar Limb */}
          {frame >= cCosmicRays - 10 && (
            <g opacity={ramp(frame, cCosmicRays - 10, cCosmicRays + 8)}>
              {[0, 1, 2].map((idx) => {
                const cyHit = 365 + idx * 145;
                const pRay = ((frame * 0.03 + idx * 0.34) % 1);
                const rx = 860 - pRay * 390;
                const ry = cyHit - 90 + pRay * 90;
                return (
                  <g key={`cr_${idx}`}>
                    <SvgArrow
                      x1={880}
                      y1={cyHit - 95}
                      x2={495}
                      y2={cyHit}
                      color={C.red}
                      width={3.5}
                      head={12}
                      dashed="10 8"
                    />
                    <circle cx={rx} cy={ry} r={8} fill="#ff667a" style={{ filter: svgGlow(C.red, 9) }} />
                    {frame >= cOuterAtm - 8 && (
                      <circle
                        cx={485}
                        cy={cyHit}
                        r={12 + 6 * Math.sin(frame * 0.2 + idx)}
                        fill={C.gold}
                        opacity={0.75}
                      />
                    )}
                    {frame >= cBgHaze - 8 && (
                      <line
                        x1={495}
                        y1={cyHit}
                        x2={1060}
                        y2={cyHit + (idx - 1) * 34}
                        stroke={C.cyan}
                        strokeWidth={2.5}
                        strokeDasharray="8 8"
                        strokeDashoffset={-frame * 5}
                        opacity={0.75}
                      />
                    )}
                  </g>
                );
              })}
              <BadgeBox x={565} y={240} text="GALACTIC COSMIC RAYS" color={C.red} fontSize={20} />
              {frame >= cOuterAtm - 6 && (
                <BadgeBox x={565} y={845} text="OUTER SOLAR ATMOSPHERE FOG" color={C.cyan} fontSize={20} />
              )}
            </g>
          )}

          {/* Right Chart: Natural Sensitivity Floor */}
          <rect
            x={1085}
            y={220}
            width={725}
            height={650}
            rx={24}
            fill="#061229"
            fillOpacity={0.94}
            stroke={C.cyan}
            strokeWidth={3}
          />
          <text
            x={1448}
            y={282}
            textAnchor="middle"
            fontFamily={MONO}
            fontSize={23}
            fontWeight={900}
            fill={C.white}
          >
            {frame >= cNatCeiling - 4
              ? "NATURAL SENSITIVITY FLOOR"
              : "DETECTOR SENSITIVITY TRAJECTORY"}
          </text>

          {/* Axes */}
          <line x1={1155} y1={790} x2={1750} y2={790} stroke={C.dim} strokeWidth={2.5} />
          <line x1={1155} y1={335} x2={1155} y2={790} stroke={C.dim} strokeWidth={2.5} />

          {/* Solar Neutrino Fog Band */}
          <rect
            x={1157}
            y={640}
            width={592}
            height={148}
            fill="url(#ch6_fog_band)"
            stroke={C.cyan}
            strokeWidth={2}
          />
          <text
            x={1453}
            y={722}
            textAnchor="middle"
            fontFamily={MONO}
            fontSize={22}
            fontWeight={900}
            fill={C.cyan}
          >
            {frame >= cSolarFog - 6
              ? "SOLAR NEUTRINO FOG CEILING"
              : "NATURAL BACKGROUND FLOOR"}
          </text>

          {/* Descending Sensitivity Probe */}
          <path
            d="M 1185,375 Q 1410,505 1705,628"
            fill="none"
            stroke={C.gold}
            strokeWidth={5}
          />
          {(() => {
            const tp = ramp(frame, b10Start + 8, cSolarFog + 14);
            const px =
              (1 - tp) * (1 - tp) * 1185 +
              2 * (1 - tp) * tp * 1410 +
              tp * tp * 1705;
            const py =
              (1 - tp) * (1 - tp) * 375 +
              2 * (1 - tp) * tp * 505 +
              tp * tp * 628;
            return (
              <circle
                cx={px}
                cy={py}
                r={10}
                fill="#ffffff"
                style={{ filter: svgGlow(C.gold, 12) }}
              />
            );
          })()}
          <text
            x={1480}
            y={395}
            textAnchor="middle"
            fontFamily={MONO}
            fontSize={19}
            fontWeight={800}
            fill={C.gold}
          >
            ICECUBE SENSITIVITY MARCH
          </text>
        </svg>
      </StageBeat>

      {/* ===================== BEAT 11: Upgraded IceCube -> Cleanest Fork ===================== */}
      <StageBeat frame={frame} from={b11Start - 4} to={b12Start + 4} fade={8}>
        <KineticIllustration
          src="solardarkmatter/media/ch6-cosmic-fork-crossroads.jpg"
          progress={ramp(frame, b11Start, b12Start + 4)}
          zoomFrom={1.01}
          zoomTo={1.1}
          tintOpacity={0.36}
        />
        <svg
          width={1920}
          height={1080}
          viewBox="0 0 1920 1080"
          style={{ position: "absolute", inset: 0 }}
        >
          <FactModelPill kind="experiment" x={960} y={44} />
          <BadgeBox
            x={960}
            y={114}
            text={
              frame >= cCleanestFork - 6
                ? "ONE OF THE CLEANEST FORKS IN MODERN PHYSICS"
                : "NEXT FEW YEARS · PUSHING TOWARD THE FOG LINE"
            }
            color={frame >= cCleanestFork - 6 ? C.gold : C.cyan}
            fontSize={24}
          />

          {/* Central Decision Track Splitting at Fog Line */}
          <line
            x1={960}
            y1={890}
            x2={960}
            y2={585}
            stroke={C.cyan}
            strokeWidth={7}
            style={{ filter: svgGlow(C.cyan, 9) }}
          />
          {/* Horizontal Fog Line Horizon */}
          <line
            x1={320}
            y1={585}
            x2={1600}
            y2={585}
            stroke={C.cyan}
            strokeOpacity={frame >= cFogLine - 6 ? 0.9 : 0.35}
            strokeWidth={3}
            strokeDasharray="14 10"
          />
          <BadgeBox
            x={960}
            y={642}
            text="SOLAR NEUTRINO FOG LINE (2026 -> 2030+)"
            color={C.cyan}
            fontSize={19}
          />

          {/* Probe dot climbing center stem */}
          <circle
            cx={960}
            cy={ramp(frame, cPushFog - 4, cFogLine + 8, 865, 585)}
            r={12}
            fill="#ffffff"
            style={{ filter: svgGlow(C.cyan, 12) }}
          />

          {/* Diverging Y-Fork Branches */}
          <g opacity={ramp(frame, cFogLine - 4, cCleanestFork + 10, 0.25, 1)}>
            <path
              d="M 960,585 Q 760,490 480,360"
              fill="none"
              stroke={C.gold}
              strokeWidth={6}
              style={{ filter: svgGlow(C.gold, 9) }}
            />
            <path
              d="M 960,585 Q 1160,490 1440,360"
              fill="none"
              stroke="#c09cff"
              strokeWidth={6}
              style={{ filter: svgGlow("#c09cff", 9) }}
            />
            <rect
              x={145}
              y={235}
              width={620}
              height={175}
              rx={20}
              fill="#07152e"
              fillOpacity={0.94}
              stroke={C.gold}
              strokeWidth={3}
            />
            <text x={455} y={304} textAnchor="middle" fontFamily={MONO} fontSize={25} fontWeight={900} fill={C.gold}>
              BRANCH A · SOLAR DETECTION
            </text>
            <text x={455} y={352} textAnchor="middle" fontFamily={INTER} fontSize={22} fontWeight={600} fill={C.white}>
              Core neutrinos reveal dark matter
            </text>

            <rect
              x={1155}
              y={235}
              width={620}
              height={175}
              rx={20}
              fill="#110b29"
              fillOpacity={0.94}
              stroke="#c09cff"
              strokeWidth={3}
            />
            <text x={1465} y={304} textAnchor="middle" fontFamily={MONO} fontSize={25} fontWeight={900} fill="#d7baff">
              BRANCH B · DEEP SILENCE
            </text>
            <text x={1465} y={352} textAnchor="middle" fontFamily={INTER} fontSize={22} fontWeight={600} fill={C.white}>
              Physics pivots beyond heavy WIMPs
            </text>
          </g>
        </svg>
      </StageBeat>

      {/* ===================== BEAT 12: Neutrinos Blaze vs Heavy WIMPs Left Behind ===================== */}
      <StageBeat frame={frame} from={b12Start - 4} to={b13Start + 4} fade={8}>
        <KineticIllustration
          src="solardarkmatter/media/ch6-cosmic-fork-crossroads.jpg"
          progress={ramp(frame, b12Start, b13Start + 4)}
          zoomFrom={1.04}
          zoomTo={1.12}
          tintOpacity={0.4}
        />
        <svg
          width={1920}
          height={1080}
          viewBox="0 0 1920 1080"
          style={{ position: "absolute", inset: 0 }}
        >
          <FactModelPill kind="experiment" x={960} y={38} />
          <BadgeBox
            x={960}
            y={104}
            text={
              !rightBranchActive
                ? "OUTCOME 1 · NEUTRINOS BLAZE OUT OF THE SUN'S CORE"
                : "OUTCOME 2 · SILENCE PUSHES PHYSICS BEYOND HEAVY WIMPs"
            }
            color={!rightBranchActive ? C.gold : "#d7baff"}
            fontSize={24}
          />

          {/* Left Outcome Card */}
          <g opacity={rightBranchActive ? 0.42 : 1}>
            <rect
              x={115}
              y={195}
              width={800}
              height={700}
              rx={26}
              fill="#07142d"
              fillOpacity={0.93}
              stroke={C.gold}
              strokeWidth={3.5}
              style={{ filter: !rightBranchActive ? svgGlow(C.gold, 10) : undefined }}
            />
            <text x={515} y={262} textAnchor="middle" fontFamily={MONO} fontSize={26} fontWeight={900} fill={C.gold}>
              HIGH-ENERGY NEUTRINOS BLAZE
            </text>
            <CroppedSunDisc
              cx={515}
              cy={505}
              r={145}
              clipId="ch6_b12_sun"
              strokeColor={C.gold}
            />
            {[0, 1, 2, 3, 4, 5].map((idx) => {
              const ang = (idx * Math.PI) / 3 + 0.3;
              const reach = frame >= cBlazeCore - 6 ? 150 + 85 * ((frame * 0.05) % 1) : 155;
              return (
                <SvgArrow
                  key={`blaze_${idx}`}
                  x1={515 + Math.cos(ang) * 45}
                  y1={505 + Math.sin(ang) * 45}
                  x2={515 + Math.cos(ang) * reach}
                  y2={505 + Math.sin(ang) * reach}
                  color={C.cyan}
                  width={4.5}
                  head={12}
                  alpha={ramp(frame, cBlazeCore - 8, cBlazeCore + 8)}
                />
              );
            })}
            <BadgeBox
              x={515}
              y={805}
              text="CENTURY-OLD MYSTERY SOLVED"
              color={C.cyan}
              fontSize={21}
              icon="check"
              alpha={ramp(frame, cNearlyCentury - 8, cNearlyCentury + 8)}
            />
          </g>

          {/* Right Outcome Card */}
          <g opacity={rightBranchActive ? 1 : 0.36}>
            <rect
              x={1005}
              y={195}
              width={800}
              height={700}
              rx={26}
              fill="#110b29"
              fillOpacity={0.94}
              stroke="#c09cff"
              strokeWidth={3.5}
              style={{ filter: rightBranchActive ? svgGlow("#c09cff", 11) : undefined }}
            />
            <text x={1405} y={262} textAnchor="middle" fontFamily={MONO} fontSize={26} fontWeight={900} fill="#d7baff">
              CONTINUED SILENCE PIVOTS PHYSICS
            </text>
            <rect
              x={1135}
              y={340}
              width={540}
              height={130}
              rx={16}
              fill="#1b0a18"
              stroke={C.red}
              strokeWidth={2.5}
            />
            <line
              x1={1225}
              y1={405}
              x2={1615}
              y2={405}
              stroke={C.red}
              strokeWidth={4}
              strokeOpacity={0.7 * ramp(frame, cHeavyWimpsForever - 8, cHeavyWimpsForever + 8)}
            />
            <text x={1425} y={415} textAnchor="middle" fontFamily={MONO} fontSize={27} fontWeight={900} fill={C.dim}>
              HEAVY WIMPs FOREVER
            </text>
            <SvgCross
              x={1185}
              y={405}
              size={38}
              color={C.red}
              alpha={ramp(frame, cHeavyWimpsForever - 8, cHeavyWimpsForever + 8)}
            />
            <SvgArrow
              x1={1405}
              y1={490}
              x2={1405}
              y2={585}
              color="#c09cff"
              width={5.5}
              head={16}
            />
            <rect
              x={1115}
              y={605}
              width={580}
              height={215}
              rx={20}
              fill="#0a0e29"
              stroke={C.cyan}
              strokeWidth={2.5}
              opacity={ramp(frame, cStrangerWorlds - 8, cStrangerWorlds + 10, 0.35, 1)}
            />
            <text x={1405} y={678} textAnchor="middle" fontFamily={MONO} fontSize={27} fontWeight={900} fill="#e1c7ff">
              STRANGER HIDDEN WORLDS
            </text>
            <text x={1405} y={730} textAnchor="middle" fontFamily={INTER} fontSize={22} fontWeight={600} fill={C.cyan}>
              Axions · Dark Sectors · New Frontiers
            </text>
          </g>
        </svg>
      </StageBeat>

      {/* ===================== BEAT 13: Universe Speaks Loudest Through Silence ===================== */}
      <StageBeat frame={frame} from={b13Start - 4} to={b14Start + 4} fade={8}>
        <KineticIllustration
          src="solardarkmatter/media/ch1-milky-way.jpg"
          progress={ramp(frame, b13Start, b14Start + 4)}
          zoomFrom={1.06}
          zoomTo={1.0}
          tintOpacity={0.62}
        />
        <svg
          width={1920}
          height={1080}
          viewBox="0 0 1920 1080"
          style={{ position: "absolute", inset: 0 }}
        >
          {[0, 1, 2, 3].map((idx) => {
            const rad = 110 + ((frame * 2.4 + idx * 90) % 360);
            const op = Math.max(0, 1 - (rad - 110) / 360) * 0.42;
            return (
              <circle
                key={`b13_ring_${idx}`}
                cx={960}
                cy={540}
                r={rad}
                fill="none"
                stroke={idx % 2 === 0 ? C.cyan : C.gold}
                strokeWidth={2}
                opacity={op}
              />
            );
          })}
          <text
            x={960}
            y={478}
            textAnchor="middle"
            fontFamily={INTER}
            fontSize={46}
            fontWeight={800}
            fill={C.white}
          >
            Sometimes the universe speaks loudest
          </text>
          <text
            x={960}
            y={565}
            textAnchor="middle"
            fontFamily={INTER}
            fontSize={52}
            fontWeight={900}
            fill={C.gold}
            opacity={ramp(frame, cRefusesShow - 8, cRefusesShow + 10, 0.25, 1)}
            style={{ filter: svgGlow(C.gold, 10) }}
          >
            through what refuses to show up.
          </text>
        </svg>
      </StageBeat>

      {/* ===================== BEAT 14: Pick A or B Comment Prompt + Nobel Subscribe Outro ===================== */}
      <StageBeat frame={frame} from={b14Start - 4} to={cue.len + 80} fade={8}>
        <KineticIllustration
          src="solardarkmatter/media/ch6-cosmic-fork-crossroads.jpg"
          progress={ramp(frame, b14Start, cue.len + 40)}
          zoomFrom={1.0}
          zoomTo={1.08}
          tintOpacity={0.44}
        />
        <svg
          width={1920}
          height={1080}
          viewBox="0 0 1920 1080"
          style={{ position: "absolute", inset: 0 }}
        >
          <BadgeBox
            x={960}
            y={76}
            text={
              frame >= cPickAB - 6
                ? "YOUR TURN IN THE COMMENTS · PICK A OR B"
                : "MY QUESTION FOR YOU"
            }
            color={frame >= cPickAB - 6 ? C.gold : C.white}
            fontSize={25}
          />
        </svg>

        {/* Side-by-side Option A & Option B Voting Cards */}
        <div
          style={{
            position: "absolute",
            left: 162,
            top: 138,
            display: "flex",
            gap: 56,
          }}
        >
          <div
            style={{
              transform: `scale(${leftCardHi ? 1.02 : 0.99})`,
              transition: "transform 120ms ease",
            }}
          >
            <CalloutCard
              title="OPTION A · HIDING INSIDE THE SUN"
              subtitle="Heavy dark matter really is accumulating in the solar core, and the newly upgraded IceCube is finally about to catch it."
              color={leftCardHi ? C.green : C.cyan}
              width={770}
              alpha={frame >= cOptA - 8 ? 1 : 0.68}
            >
              <div
                style={{
                  marginTop: 22,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                }}
              >
                <div
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 14,
                    fontFamily: MONO,
                    fontSize: 32,
                    fontWeight: 900,
                    color: leftCardHi ? C.green : C.cyan,
                  }}
                >
                  <svg width={44} height={44} viewBox="-22 -22 44 44">
                    <circle
                      r={20}
                      fill="#071e2d"
                      stroke={leftCardHi ? C.green : C.cyan}
                      strokeWidth={2.6}
                    />
                    <SvgCheck x={0} y={0} size={22} color={leftCardHi ? C.green : C.cyan} />
                  </svg>
                  COMMENT &ldquo;A&rdquo;
                </div>
                <span
                  style={{
                    fontFamily: MONO,
                    fontSize: 17,
                    fontWeight: 800,
                    color: frame >= cNewlyUpgraded - 6 ? C.gold : C.dim,
                  }}
                >
                  UPGRADED ICECUBE CATCH
                </span>
              </div>
            </CalloutCard>
          </div>

          <div
            style={{
              transform: `scale(${rightCardHi ? 1.02 : 0.99})`,
              transition: "transform 120ms ease",
            }}
          >
            <CalloutCard
              title="OPTION B · BEYOND HEAVY WIMPs"
              subtitle="The Sun stays silent forever — dark matter isn't a WIMP at all, but ultralight axions or a hidden dark sector."
              color={rightCardHi ? "#d0a8ff" : "#7c67a8"}
              width={770}
              alpha={frame >= cOptB - 8 ? 1 : 0.68}
            >
              <div
                style={{
                  marginTop: 22,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                }}
              >
                <div
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 14,
                    fontFamily: MONO,
                    fontSize: 32,
                    fontWeight: 900,
                    color: rightCardHi ? "#d8b8ff" : "#9c87c8",
                  }}
                >
                  <svg width={44} height={44} viewBox="-22 -22 44 44">
                    <circle
                      r={20}
                      fill="#16102e"
                      stroke={rightCardHi ? "#d8b8ff" : "#9c87c8"}
                      strokeWidth={2.6}
                    />
                    <SvgLock
                      x={0}
                      y={0}
                      size={20}
                      color={rightCardHi ? "#d8b8ff" : "#9c87c8"}
                    />
                  </svg>
                  COMMENT &ldquo;B&rdquo;
                </div>
                <span
                  style={{
                    fontFamily: MONO,
                    fontSize: 17,
                    fontWeight: 800,
                    color: frame >= cSomethingDiff - 6 ? C.gold : C.dim,
                  }}
                >
                  AXIONS / DARK SECTOR
                </span>
              </div>
            </CalloutCard>
          </div>
        </div>

        {/* Bottom Nobel Medallion + Drop A/B + Subscribe Outro Strip */}
        {frame >= cDropAB - 10 && (
          <div
            style={{
              position: "absolute",
              left: 162,
              top: 668,
              width: 1596,
              padding: "22px 32px",
              borderRadius: 24,
              background: "rgba(6, 13, 32, 0.94)",
              border: `2.8px solid ${C.gold}`,
              boxShadow: `0 0 36px ${C.gold}30, 0 22px 54px rgba(0,0,0,0.75)`,
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              gap: 28,
              boxSizing: "border-box",
              opacity: ramp(frame, cDropAB - 10, cDropAB + 10),
            }}
          >
            {/* Left Nobel Medal Circle */}
            <div
              style={{
                width: 136,
                height: 136,
                borderRadius: "50%",
                overflow: "hidden",
                flexShrink: 0,
                border: `3px solid ${frame >= cNobelIceCube - 4 ? C.gold : C.cyan}`,
                boxShadow:
                  frame >= cNobelIceCube - 4
                    ? `0 0 28px ${C.gold}88`
                    : undefined,
              }}
            >
              <Img
                src={staticFile("solardarkmatter/media/ch0-nobel-medal.jpg")}
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                  transform: `scale(${ramp(frame, cNobelIceCube - 6, cHitSubscribe, 1.06, 1.15)})`,
                }}
              />
            </div>

            {/* Center Prompt Text */}
            <div style={{ flex: 1 }}>
              <div
                style={{
                  fontFamily: MONO,
                  fontSize: 27,
                  fontWeight: 900,
                  letterSpacing: 1.5,
                  color: C.gold,
                  marginBottom: 8,
                }}
              >
                DROP &ldquo;A&rdquo; OR &ldquo;B&rdquo; BELOW &amp; TELL ME WHY
              </div>
              <div
                style={{
                  fontFamily: INTER,
                  fontSize: 22,
                  fontWeight: 600,
                  lineHeight: 1.38,
                  color: C.white,
                }}
              >
                If seeing how a 2026 Nobel Prize-winning Antarctic ice cube turned
                the Sun into a trap changed how you picture dark matter...
              </div>
            </div>

            {/* Right Subscribe Pill with SVG Play Icon */}
            <div
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 14,
                padding: "20px 34px",
                borderRadius: 999,
                flexShrink: 0,
                background:
                  frame >= cHitSubscribe - 6
                    ? "linear-gradient(135deg, #ff3b5c 0%, #ffb84d 100%)"
                    : "rgba(255, 78, 106, 0.25)",
                border: `2.5px solid ${frame >= cHitSubscribe - 6 ? C.white : C.red}`,
                boxShadow:
                  frame >= cHitSubscribe - 6
                    ? "0 0 36px rgba(255, 92, 118, 0.72)"
                    : undefined,
                transform: `scale(${frame >= cHitSubscribe - 6 ? 1.05 + 0.025 * Math.sin(frame * 0.22) : 1})`,
              }}
            >
              <svg width={26} height={26} viewBox="-13 -13 26 26">
                <path d="M -6,-9 L 10,0 L -6,9 Z" fill="#ffffff" />
              </svg>
              <span
                style={{
                  fontFamily: MONO,
                  fontSize: 24,
                  fontWeight: 900,
                  letterSpacing: 1.6,
                  color: C.white,
                }}
              >
                SUBSCRIBE
              </span>
            </div>
          </div>
        )}
      </StageBeat>
    </AbsoluteFill>
  );
};
