import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { C, INTER, MONO, glow, svgGlow } from "../FiveHundredMileEmail/theme";
import { MinimalLabel } from "../CosmicSpeedLimit/ui";
import { makeOomCue } from "./timing";
import {
  BadgeBox,
  FactModelPill,
  KineticIllustration,
  StageBeat,
  SvgArrow,
  SvgCheck,
  SvgCross,
  ramp,
} from "../SolarDarkMatter/visuals";

const cue = makeOomCue("ch6");

const MASS_LINE_DOTS = [
  { name: "mu", x: -195, y: 120, c: C.dim },
  { name: "tau", x: -115, y: 78, c: C.cyan },
  { name: "b", x: -45, y: 40, c: C.cyan },
  { name: "W", x: 55, y: -15, c: C.green },
  { name: "Z", x: 105, y: -42, c: C.green },
  { name: "t", x: 200, y: -92, c: C.gold },
];

const easeOutCubic = (t: number) => 1 - Math.pow(1 - t, 3);

export const Chapter6FrontierClose: React.FC = () => {
  const frame = useCurrentFrame();

  // Strictly monotonic cue anchors mapped to ch6 words.json
  const fSharpLine = Math.max(8, cue("sharp line", -0.25));
  const fConfirmedFact = Math.max(fSharpLine + 80, cue("confirmed experimental fact", -0.3));
  const fAtlasCMS = Math.max(fConfirmedFact + 180, cue("ATLAS and CMS", -0.3));
  const fMassLine = Math.max(fAtlasCMS + 220, cue("exact mass line", -0.35));

  const fThreeMysteries = Math.max(fMassLine + 65, cue("three enormous mysteries", -0.3));
  const fFirstGap = Math.max(fThreeMysteries + 130, cue("First:", -0.25));
  const fGap300k = Math.max(fFirstGap + 75, cue("three hundred thousand", -0.3));
  const fNoExplain = Math.max(fGap300k + 95, cue("no explanation", -0.3));
  const fByHand = Math.max(fNoExplain + 80, cue("type the numbers", -0.25));

  const fSecondNeutrino = Math.max(fByHand + 45, cue("Second:", -0.25));
  const fNobel2015 = Math.max(fSecondNeutrino + 95, cue("twenty fifteen Nobel", -0.3));
  const fThirdMech = Math.max(fNobel2015 + 240, cue("different third mechanism", -0.3));
  const fCosmicSeesaw = Math.max(fThirdMech + 90, cue("cosmic seesaw", -0.35));

  const fSelfMass = Math.max(fCosmicSeesaw + 40, cue("give mass to itself", -0.3));
  const fRunThree = Math.max(fSelfMass + 90, cue("LHC Run Three", -0.3));
  const fHLLHC = Math.max(fRunThree + 140, cue("High-Luminosity", -0.3));
  const fDiHiggs = Math.max(fHLLHC + 150, cue("pairs of Higgs bosons", -0.3));
  const fVacuumStable = Math.max(fDiHiggs + 140, cue("permanently stable", -0.35));

  const fNoBilliard = Math.max(fVacuumStable + 60, cue("solid little billiard", -0.3));
  const fConfinedEnergy = Math.max(fNoBilliard + 110, cue("mass is confined energy", -0.3));
  const fGluonElectronDance = Math.max(fConfinedEnergy + 75, cue("raging inside a proton", -0.3));
  const fElectronDance = Math.max(fGluonElectronDance + 55, cue("massless electrons dancing", -0.25));

  const fQuestionAB = Math.max(fElectronDance + 100, cue("question for you", -0.3));
  const fOptionA = Math.max(fQuestionAB + 75, cue("deeper, unified mathematical", -0.3));
  const fOptionB = Math.max(fOptionA + 280, cue("Higgs coupling numbers", -0.3));
  const fDropAB = Math.max(fOptionB + 220, cue("Drop A or B", -0.3));
  const fSubscribe = Math.max(fDropAB + 200, cue("hit subscribe", -0.3));

  // Beat 1 progress: Sharp Line -> Lattice QCD centered -> glides left as ATLAS/CMS enters right
  const lineIntroOut = 1 - ramp(frame, fConfirmedFact - 8, fConfirmedFact + 4, 0, 1);
  const sharpDraw = easeOutCubic(ramp(frame, fSharpLine, fSharpLine + 24, 0, 1));
  const lqcdAlpha = ramp(frame, fConfirmedFact - 2, fConfirmedFact + 12, 0, 1);
  const atlasSlide = easeOutCubic(ramp(frame, fAtlasCMS, fAtlasCMS + 18, 0, 1));
  const atlasAlpha = ramp(frame, fAtlasCMS, fAtlasCMS + 14, 0, 1);
  const dotRevealCount = Math.floor(ramp(frame, fAtlasCMS + 12, fMassLine + 24, 1, 6.2));
  const lineGlow = ramp(frame, fMassLine - 15, fMassLine + 20, 0, 1);

  // Beat 2 progress: Three Mysteries intro -> Electron vs Top centered -> glides up for Typed-By-Hand box
  const mysteriesOut = 1 - ramp(frame, fFirstGap - 8, fFirstGap + 4, 0, 1);
  const gapRowAlpha = ramp(frame, fFirstGap - 2, fFirstGap + 12, 0, 1);
  const gapBadgeAlpha = ramp(frame, fGap300k, fGap300k + 14, 0, 1);
  const rowLift = easeOutCubic(ramp(frame, fNoExplain, fNoExplain + 18, 0, 1));
  const noExplainAlpha = ramp(frame, fNoExplain, fNoExplain + 14, 0, 1);
  const byHandLineAlpha = ramp(frame, fByHand, fByHand + 14, 0, 1);

  // Beat 3 progress: Neutrino Wave centered -> glides up gently as Seesaw enters below
  const wavePhase = frame * 0.14;
  const nobelTagAlpha = ramp(frame, fNobel2015, fNobel2015 + 14, 0, 1);
  const waveLift = easeOutCubic(ramp(frame, fThirdMech - 6, fThirdMech + 14, 0, 1));
  const seesawAlpha = ramp(frame, fThirdMech - 6, fThirdMech + 14, 0, 1);
  const seesawAngle = ramp(frame, fCosmicSeesaw - 4, fCosmicSeesaw + 18, -3, -11);

  // Beat 4 progress: Self-mass prompt -> Roadmap centered -> slides left as Di-Higgs enters right
  const selfIntroOut = 1 - ramp(frame, fRunThree - 8, fRunThree + 4, 0, 1);
  const roadmapAlpha = ramp(frame, fRunThree - 2, fRunThree + 12, 0, 1);
  const hlAlpha = ramp(frame, fHLLHC, fHLLHC + 16, 0, 1);
  const diSlide = easeOutCubic(ramp(frame, fDiHiggs, fDiHiggs + 18, 0, 1));
  const diHiggsAlpha = ramp(frame, fDiHiggs, fDiHiggs + 14, 0, 1);
  const stableAlpha = ramp(frame, fVacuumStable, fVacuumStable + 16, 0, 1);

  // Beat 5 progress: Billiard cross centered -> glides up for Confined Energy + sequential 99% / 1%
  const pillLift = easeOutCubic(ramp(frame, fConfinedEnergy - 4, fConfinedEnergy + 14, 0, 1));
  const energyCardAlpha = ramp(frame, fConfinedEnergy - 2, fConfinedEnergy + 14, 0, 1);
  const gluonBoxAlpha = ramp(frame, fGluonElectronDance, fGluonElectronDance + 14, 0, 1);
  const electronBoxAlpha = ramp(frame, fElectronDance, fElectronDance + 14, 0, 1);

  // Beat 6 progress: Comment Intro -> Card A centered -> slides left as Card B enters right -> Drop A/B -> Subscribe
  const abIntroOut = 1 - ramp(frame, fOptionA - 8, fOptionA + 4, 0, 1);
  const opAAlpha = ramp(frame, fOptionA - 2, fOptionA + 12, 0, 1);
  const bSlide = easeOutCubic(ramp(frame, fOptionB, fOptionB + 18, 0, 1));
  const opBAlpha = ramp(frame, fOptionB - 2, fOptionB + 12, 0, 1);
  const dropABAlpha = ramp(frame, fDropAB - 2, fDropAB + 14, 0, 1);
  const subEnter = ramp(frame, fSubscribe - 6, fSubscribe + 10, 0, 1);
  const subClicked = frame >= fSubscribe + 24;
  const subRingR = ramp(frame, fSubscribe + 24, fSubscribe + 50, 16, 46);
  const subRingO = ramp(frame, fSubscribe + 24, fSubscribe + 50, 0.85, 0);

  return (
    <AbsoluteFill>
      {/* ===================== BEAT 1: Sharp Dividing Line -> Lattice QCD -> + ATLAS/CMS ===================== */}
      <StageBeat frame={frame} from={0} to={fThreeMysteries + 8} fade={10}>
        <svg width={1920} height={1080} viewBox="0 0 1920 1080">
          {/* 1A: Sharp Line separating Confirmed Science vs. Open Mysteries */}
          {lineIntroOut > 0.02 && (
            <g opacity={lineIntroOut}>
              <line
                x1={960}
                y1={240}
                x2={960}
                y2={240 + sharpDraw * 560}
                stroke={C.white}
                strokeWidth={4}
                strokeDasharray="12 8"
              />
              <g transform="translate(560, 520)">
                <rect x={-280} y={-90} width={560} height={180} rx={22} fill="#06162d" stroke={C.green} strokeWidth={3.5} style={{ filter: svgGlow(C.green, 10) }} />
                <text x={0} y={-12} textAnchor="middle" fontFamily={MONO} fontSize={32} fontWeight={900} fill={C.green}>
                  CONFIRMED SCIENCE
                </text>
                <text x={0} y={38} textAnchor="middle" fontFamily={MONO} fontSize={20} fontWeight={800} fill={C.white}>
                  EXPERIMENTS &amp; MATH
                </text>
              </g>
              <g transform="translate(1360, 520)">
                <rect x={-280} y={-90} width={560} height={180} rx={22} fill="#141008" stroke={C.gold} strokeWidth={3.5} style={{ filter: svgGlow(C.gold, 10) }} />
                <text x={0} y={-12} textAnchor="middle" fontFamily={MONO} fontSize={32} fontWeight={900} fill={C.gold}>
                  OPEN MYSTERIES
                </text>
                <text x={0} y={38} textAnchor="middle" fontFamily={MONO} fontSize={20} fontWeight={800} fill={C.white}>
                  UNSOLVED FRONTIER
                </text>
              </g>
            </g>
          )}

          {/* 1B/1C: Lattice QCD centered -> glides left as ATLAS & CMS enters right */}
          {lqcdAlpha > 0.02 && (
            <g transform={`translate(${(960 - atlasSlide * 460).toFixed(1)}, 535)`} opacity={lqcdAlpha}>
              <rect
                x={-350}
                y={-245}
                width={700}
                height={490}
                rx={22}
                fill="#06142c"
                stroke={C.green}
                strokeWidth={3.5}
                style={{ filter: svgGlow(C.green, 12) }}
              />
              <SvgCheck x={-260} y={-175} size={32} color={C.green} alpha={1} />
              <text x={24} y={-168} textAnchor="middle" fontFamily={MONO} fontSize={26} fontWeight={900} fill={C.green}>
                CONFIRMED: LATTICE QCD
              </text>
              <text x={0} y={-88} textAnchor="middle" fontFamily={MONO} fontSize={44} fontWeight={900} fill={C.white}>
                938.3 MeV
              </text>
              <text x={0} y={-20} textAnchor="middle" fontFamily={INTER} fontSize={25} fontWeight={700} fill={C.cyan}>
                REPRODUCES PROTONS &amp; NEUTRONS
              </text>
              <text x={0} y={24} textAnchor="middle" fontFamily={INTER} fontSize={25} fontWeight={700} fill={C.cyan}>
                DIRECTLY FROM MASSLESS GLUONS
              </text>
              <rect x={-260} y={88} width={520} height={74} rx={14} fill="#082442" stroke={C.green} strokeWidth={2} />
              <text x={0} y={134} textAnchor="middle" fontFamily={MONO} fontSize={22} fontWeight={900} fill={C.green}>
                VERIFIED FIRST-PRINCIPLES MATH
              </text>
            </g>
          )}

          {atlasAlpha > 0.02 && (
            <g transform={`translate(${(1520 - atlasSlide * 100).toFixed(1)}, 535)`} opacity={atlasAlpha}>
              <rect
                x={-360}
                y={-245}
                width={720}
                height={490}
                rx={22}
                fill="#06122c"
                stroke={C.cyan}
                strokeWidth={3.5}
                style={{ filter: svgGlow(C.cyan, 10) }}
              />
              <text x={0} y={-185} textAnchor="middle" fontFamily={MONO} fontSize={24} fontWeight={900} fill={C.cyan}>
                ATLAS &amp; CMS: HIGGS COUPLING VS. MASS
              </text>

              <line x1={-250} y1={155} x2={250} y2={155} stroke={C.dim} strokeWidth={2.5} />
              <line x1={-250} y1={-125} x2={-250} y2={155} stroke={C.dim} strokeWidth={2.5} />

              <line
                x1={-230}
                y1={140}
                x2={230}
                y2={-110}
                stroke={C.gold}
                strokeOpacity={lineGlow}
                strokeWidth={4}
                strokeDasharray="10 6"
              />

              {MASS_LINE_DOTS.slice(0, dotRevealCount).map((pt) => (
                <g key={pt.name} transform={`translate(${pt.x}, ${pt.y})`}>
                  <circle r={11} fill={pt.c} stroke={C.white} strokeWidth={2.5} style={{ filter: svgGlow(pt.c, 10) }} />
                  <text x={0} y={-20} textAnchor="middle" fontFamily={MONO} fontSize={19} fontWeight={900} fill={pt.c}>
                    {pt.name}
                  </text>
                </g>
              ))}

              <text x={0} y={202} textAnchor="middle" fontFamily={MONO} fontSize={21} fontWeight={900} fill={C.gold} opacity={lineGlow}>
                MATCHES EXACT STANDARD MODEL LINE
              </text>
            </g>
          )}

          <FactModelPill kind="fact" x={235} y={165} alpha={lqcdAlpha} />
        </svg>

        <MinimalLabel
          text={lqcdAlpha > 0.4 ? "CONFIRMED EXPERIMENTAL FACT" : "FACT VS. OPEN MYSTERY"}
          color={C.green}
          x={960}
          y={48}
          size={36}
          delay={6}
        />
      </StageBeat>

      {/* ===================== BEAT 2: Three Mysteries Intro -> 300,000x Gap Centered -> Typed By Hand Below ===================== */}
      <StageBeat frame={frame} from={fThreeMysteries - 4} to={fSecondNeutrino + 8} fade={10}>
        <svg width={1920} height={1080} viewBox="0 0 1920 1080">
          {/* 2A: Three Open Mysteries centered */}
          {mysteriesOut > 0.02 && (
            <g transform="translate(960, 535)" opacity={mysteriesOut}>
              {[
                { x: -340, n: "1" },
                { x: 0, n: "2" },
                { x: 340, n: "3" },
              ].map((m) => (
                <g key={m.n} transform={`translate(${m.x}, -40)`}>
                  <circle r={96} fill="#140c18" stroke={C.gold} strokeWidth={4} style={{ filter: svgGlow(C.gold, 12) }} />
                  <text x={0} y={24} textAnchor="middle" fontFamily={MONO} fontSize={72} fontWeight={900} fill={C.gold}>
                    ?{m.n}
                  </text>
                </g>
              ))}
              <BadgeBox x={0} y={145} text="THREE ENORMOUS OPEN MYSTERIES" color={C.gold} fontSize={26} alpha={1} />
            </g>
          )}

          {/* 2B/2C: Electron vs Top centered at y=535 -> glides up cleanly to y=395 as No Explanation enters at y=745 */}
          {gapRowAlpha > 0.02 && (
            <g opacity={gapRowAlpha}>
              <g transform={`translate(0, ${(-rowLift * 140).toFixed(1)})`}>
                <g transform="translate(460, 535)">
                  <rect x={-300} y={-155} width={600} height={310} rx={22} fill="#06122c" stroke={C.cyan} strokeWidth={3.5} />
                  <circle cx={0} cy={-35} r={14} fill={C.cyan} style={{ filter: svgGlow(C.cyan, 12) }} />
                  <text x={0} y={35} textAnchor="middle" fontFamily={MONO} fontSize={28} fontWeight={900} fill={C.cyan}>
                    ELECTRON (e)
                  </text>
                  <text x={0} y={85} textAnchor="middle" fontFamily={MONO} fontSize={32} fontWeight={900} fill={C.white}>
                    0.511 MeV
                  </text>
                </g>

                <g transform="translate(960, 535)" opacity={gapBadgeAlpha}>
                  <SvgArrow x1={-155} y1={-35} x2={155} y2={-35} color={C.red} width={5} head={14} />
                  <rect x={-165} y={10} width={330} height={95} rx={16} fill="#180c18" stroke={C.red} strokeWidth={3} />
                  <text x={0} y={50} textAnchor="middle" fontFamily={MONO} fontSize={26} fontWeight={900} fill={C.red}>
                    &gt; 300,000x GAP!
                  </text>
                  <text x={0} y={86} textAnchor="middle" fontFamily={MONO} fontSize={20} fontWeight={800} fill={C.white}>
                    WHY THIS RATIO?
                  </text>
                </g>

                <g transform="translate(1460, 535)">
                  <rect x={-300} y={-155} width={600} height={310} rx={22} fill="#181207" stroke={C.gold} strokeWidth={3.5} style={{ filter: svgGlow(C.gold, 12) }} />
                  <circle cx={0} cy={-45} r={54} fill={C.gold} fillOpacity={0.28} stroke={C.gold} strokeWidth={4} style={{ filter: svgGlow(C.gold, 14) }} />
                  <text x={0} y={42} textAnchor="middle" fontFamily={MONO} fontSize={28} fontWeight={900} fill={C.gold}>
                    TOP QUARK (t)
                  </text>
                  <text x={0} y={90} textAnchor="middle" fontFamily={MONO} fontSize={32} fontWeight={900} fill={C.white}>
                    172,600 MeV
                  </text>
                </g>
              </g>

              {noExplainAlpha > 0.02 && (
                <g transform="translate(960, 745)" opacity={noExplainAlpha}>
                  <rect
                    x={-680}
                    y={-95}
                    width={1360}
                    height={190}
                    rx={22}
                    fill="#06122c"
                    stroke={C.red}
                    strokeWidth={3.5}
                    style={{ filter: svgGlow(C.red, 10) }}
                  />
                  <text x={0} y={-28} textAnchor="middle" fontFamily={MONO} fontSize={26} fontWeight={900} fill={C.red}>
                    NO STANDARD MODEL EXPLANATION
                  </text>
                  <text x={0} y={34} textAnchor="middle" fontFamily={MONO} fontSize={26} fontWeight={900} fill={C.white} opacity={byHandLineAlpha}>
                    TYPED IN BY HAND: <tspan fill={C.cyan}>y_e = 0.0000029</tspan>  vs.  <tspan fill={C.gold}>y_t = 0.99</tspan>
                  </text>
                </g>
              )}

              <FactModelPill kind="limit" x={235} y={165} alpha={1} />
            </g>
          )}
        </svg>

        <MinimalLabel
          text={gapBadgeAlpha > 0.4 ? "MYSTERY #1: 300,000-TO-1 GAP" : gapRowAlpha > 0.4 ? "MYSTERY #1: COUPLING STRENGTH" : "THREE OPEN MYSTERIES"}
          color={C.red}
          x={960}
          y={48}
          size={36}
          delay={fThreeMysteries}
        />
      </StageBeat>

      {/* ===================== BEAT 3: Neutrino Wave Centered -> Lifts for Seesaw Below ===================== */}
      <StageBeat frame={frame} from={fSecondNeutrino - 4} to={fSelfMass + 8} fade={10}>
        <svg width={1920} height={1080} viewBox="0 0 1920 1080">
          {/* Neutrino Oscillation wave card starts centered at y=535, lifts to y=315 at fThirdMech */}
          <g transform={`translate(960, ${(535 - waveLift * 220).toFixed(1)})`} opacity={1 - waveLift * 0.45}>
            <rect
              x={-680}
              y={-120}
              width={1360}
              height={230}
              rx={22}
              fill="#06142e"
              stroke={C.cyan}
              strokeWidth={3.5}
            />
            <text x={-620} y={-68} textAnchor="start" fontFamily={MONO} fontSize={23} fontWeight={900} fill={C.gold} opacity={nobelTagAlpha}>
              2015 NOBEL PRIZE: CONFIRMED NEUTRINO OSCILLATIONS
            </text>
            <path
              d={Array.from({ length: 48 })
                .map((_, i) => {
                  const x = -560 + i * 23.5;
                  const y = -5 + Math.sin(i * 0.35 - wavePhase) * 26;
                  return `${i === 0 ? "M" : "L"} ${x.toFixed(1)},${y.toFixed(1)}`;
                })
                .join(" ")}
              fill="none"
              stroke={C.cyan}
              strokeWidth={4}
            />
            <text x={0} y={70} textAnchor="middle" fontFamily={MONO} fontSize={24} fontWeight={900} fill={C.white}>
              NON-ZERO MASS: <tspan fill={C.cyan}>MILLIONS OF TIMES LIGHTER</tspan> THAN AN ELECTRON
            </text>
          </g>

          {/* Cosmic Seesaw enters strictly 0 -> 1 below at fThirdMech */}
          {seesawAlpha > 0.02 && (
            <g transform="translate(960, 680)" opacity={seesawAlpha}>
              <polygon points="-28,155 28,155 0,105" fill="#183260" stroke={C.gold} strokeWidth={3} />
              <g transform={`rotate(${seesawAngle})`}>
                <line x1={-460} y1={105} x2={460} y2={105} stroke={C.white} strokeWidth={5} strokeLinecap="round" />

                <g transform="translate(-430, 5)">
                  <rect x={-230} y={-110} width={460} height={175} rx={18} fill="#181209" stroke={C.gold} strokeWidth={3.5} />
                  <text x={0} y={-50} textAnchor="middle" fontFamily={MONO} fontSize={24} fontWeight={900} fill={C.gold}>
                    HEAVY MAJORANA PARTNER?
                  </text>
                  <text x={0} y={-4} textAnchor="middle" fontFamily={MONO} fontSize={24} fontWeight={900} fill={C.white}>
                    10<tspan baselineShift="super" fontSize={16}>14</tspan> GeV SCALE (SPECULATIVE)
                  </text>
                  <text x={0} y={38} textAnchor="middle" fontFamily={MONO} fontSize={18} fontWeight={800} fill={C.dim}>
                    TIPS THE SEESAW DOWN
                  </text>
                </g>

                <g transform="translate(430, 5)">
                  <rect x={-220} y={-110} width={440} height={175} rx={18} fill="#07183c" stroke={C.cyan} strokeWidth={3.5} />
                  <text x={0} y={-50} textAnchor="middle" fontFamily={MONO} fontSize={24} fontWeight={900} fill={C.cyan}>
                    GHOSTLY NEUTRINO (nu)
                  </text>
                  <text x={0} y={-4} textAnchor="middle" fontFamily={MONO} fontSize={24} fontWeight={900} fill={C.white}>
                    &lt; 0.1 eV (FEATHERWEIGHT)
                  </text>
                  <text x={0} y={38} textAnchor="middle" fontFamily={MONO} fontSize={18} fontWeight={800} fill={C.green}>
                    HIGGS OR 3RD MECHANISM?
                  </text>
                </g>
              </g>
            </g>
          )}

          <FactModelPill kind="model" x={235} y={165} alpha={seesawAlpha} />
        </svg>

        <MinimalLabel
          text="MYSTERY #2: GHOSTLY NEUTRINO MASS"
          color={C.cyan}
          x={960}
          y={48}
          size={36}
          delay={fSecondNeutrino}
        />
      </StageBeat>

      {/* ===================== BEAT 4: Self-Mass Prompt -> Roadmap Centered -> Slides Left for Di-Higgs ===================== */}
      <StageBeat frame={frame} from={fSelfMass - 4} to={fNoBilliard + 8} fade={10}>
        <KineticIllustration
          src="originofmass/media/ch0-cern-collider.jpg"
          progress={ramp(frame, fSelfMass, fNoBilliard, 0, 1)}
          zoomFrom={1.03}
          zoomTo={1.14}
          tintOpacity={0.64}
        />
        <svg
          width={1920}
          height={1080}
          viewBox="0 0 1920 1080"
          style={{ position: "absolute", inset: 0 }}
        >
          {selfIntroOut > 0.02 && (
            <g transform="translate(960, 540)" opacity={selfIntroOut}>
              <rect x={-580} y={-115} width={1160} height={230} rx={24} fill="#06122c" fillOpacity={0.95} stroke={C.gold} strokeWidth={4} style={{ filter: svgGlow(C.gold, 14) }} />
              <text x={0} y={-24} textAnchor="middle" fontFamily={MONO} fontSize={26} fontWeight={900} fill={C.gold}>
                MYSTERY #3
              </text>
              <text x={0} y={40} textAnchor="middle" fontFamily={INTER} fontSize={36} fontWeight={900} fill={C.white}>
                HOW DOES THE HIGGS GIVE MASS TO ITSELF?
              </text>
            </g>
          )}

          {/* CERN Upgrade Roadmap enters centered (960), slides cleanly left to 500 when Di-Higgs arrives */}
          {roadmapAlpha > 0.02 && (
            <g transform={`translate(${(960 - diSlide * 460).toFixed(1)}, 535)`} opacity={roadmapAlpha}>
              <rect
                x={-355}
                y={-245}
                width={710}
                height={490}
                rx={22}
                fill="#06122c"
                fillOpacity={0.94}
                stroke={C.cyan}
                strokeWidth={3.5}
                style={{ filter: svgGlow(C.cyan, 10) }}
              />
              <text x={0} y={-180} textAnchor="middle" fontFamily={MONO} fontSize={25} fontWeight={900} fill={C.cyan}>
                CERN UPGRADE ROADMAP
              </text>

              <rect x={-280} y={-125} width={560} height={86} rx={14} fill="#0b1e42" stroke={C.dim} strokeWidth={2} />
              <text x={0} y={-74} textAnchor="middle" fontFamily={MONO} fontSize={23} fontWeight={900} fill={C.white}>
                MID-2026: LHC RUN 3 ENDS -&gt; UPGRADE
              </text>

              <g opacity={hlAlpha}>
                <SvgArrow x1={0} y1={-30} x2={0} y2={25} color={C.gold} width={4} head={12} />
                <rect x={-295} y={35} width={590} height={150} rx={16} fill="#0c2648" stroke={C.gold} strokeWidth={3} />
                <text x={0} y={88} textAnchor="middle" fontFamily={MONO} fontSize={28} fontWeight={900} fill={C.gold}>
                  2030: HIGH-LUMINOSITY LHC
                </text>
                <text x={0} y={140} textAnchor="middle" fontFamily={MONO} fontSize={25} fontWeight={900} fill={C.green}>
                  10x MORE COLLISION DATA!
                </text>
              </g>
            </g>
          )}

          {/* Di-Higgs Self-Coupling enters strictly 0 -> 1 at fDiHiggs */}
          {diHiggsAlpha > 0.02 && (
            <g transform={`translate(${(1520 - diSlide * 100).toFixed(1)}, 535)`} opacity={diHiggsAlpha}>
              <rect
                x={-355}
                y={-245}
                width={710}
                height={490}
                rx={22}
                fill="#07122b"
                fillOpacity={0.94}
                stroke={C.gold}
                strokeWidth={3.5}
                style={{ filter: svgGlow(C.gold, 12) }}
              />
              <text x={0} y={-180} textAnchor="middle" fontFamily={MONO} fontSize={24} fontWeight={900} fill={C.gold}>
                DI-HIGGS SELF-COUPLING (H -&gt; H + H)
              </text>

              <line x1={-220} y1={-55} x2={-20} y2={-55} stroke={C.gold} strokeWidth={5} />
              <circle cx={-20} cy={-55} r={14} fill={C.white} />
              <line x1={-20} y1={-55} x2={180} y2={-115} stroke={C.cyan} strokeWidth={5} />
              <line x1={-20} y1={-55} x2={180} y2={5} stroke={C.cyan} strokeWidth={5} />
              <text x={215} y={-106} textAnchor="start" fontFamily={MONO} fontSize={26} fontWeight={900} fill={C.cyan}>H</text>
              <text x={215} y={14} textAnchor="start" fontFamily={MONO} fontSize={26} fontWeight={900} fill={C.cyan}>H</text>

              <text x={0} y={76} textAnchor="middle" fontFamily={INTER} fontSize={23} fontWeight={700} fill={C.white}>
                PAIRS OF HIGGS BOSONS BORN TOGETHER
              </text>
              <text x={0} y={152} textAnchor="middle" fontFamily={MONO} fontSize={23} fontWeight={900} fill={C.green} opacity={stableAlpha}>
                IS THE 246 GeV OCEAN PERMANENTLY STABLE?
              </text>
            </g>
          )}

          <FactModelPill kind="experiment" x={235} y={165} alpha={roadmapAlpha} />
        </svg>

        <MinimalLabel
          text="MYSTERY #3: HIGGS SELF-MASS"
          color={C.gold}
          x={960}
          y={48}
          size={36}
          delay={fSelfMass}
        />
      </StageBeat>

      {/* ===================== BEAT 5: Billiard Myth Crossed Out Centered -> Lifts for Confined Energy ===================== */}
      <StageBeat frame={frame} from={fNoBilliard - 4} to={fQuestionAB + 8} fade={10}>
        <KineticIllustration
          src="originofmass/media/ch0-proton-storm.jpg"
          progress={ramp(frame, fNoBilliard, fQuestionAB, 0, 1)}
          zoomFrom={1.04}
          zoomTo={1.15}
          tintOpacity={0.62}
        />
        <svg
          width={1920}
          height={1080}
          viewBox="0 0 1920 1080"
          style={{ position: "absolute", inset: 0 }}
        >
          {/* Myth crossed out pill starts centered at y=535, glides smoothly up to y=230 at fConfinedEnergy */}
          <g transform={`translate(960, ${(535 - pillLift * 305).toFixed(1)})`} opacity={1 - pillLift * 0.45}>
            <rect x={-480} y={-44} width={960} height={88} rx={44} fill="#180c16" fillOpacity={0.95} stroke={C.red} strokeWidth={3.5} />
            <SvgCross x={-410} y={0} size={30} color={C.red} alpha={1} />
            <text x={18} y={10} textAnchor="middle" fontFamily={MONO} fontSize={26} fontWeight={900} fill={C.red}>
              MASS WAS NEVER SOLID LITTLE BILLIARD BALLS
            </text>
          </g>

          {/* Hero Confined Energy card reveals strictly 0 -> 1 below at fConfinedEnergy */}
          {energyCardAlpha > 0.02 && (
            <g transform="translate(960, 575)" opacity={energyCardAlpha}>
              <rect
                x={-720}
                y={-215}
                width={1440}
                height={430}
                rx={24}
                fill="#06122c"
                fillOpacity={0.95}
                stroke={C.gold}
                strokeWidth={4}
                style={{ filter: svgGlow(C.gold, 14) }}
              />
              <text x={0} y={-120} textAnchor="middle" fontFamily={MONO} fontSize={44} fontWeight={900} fill={C.white}>
                MASS = <tspan fill={C.gold}>CONFINED ENERGY</tspan>
              </text>

              <g opacity={gluonBoxAlpha}>
                <rect x={-640} y={-40} width={600} height={190} rx={18} fill="#081e42" stroke={C.cyan} strokeWidth={3} />
                <text x={-340} y={24} textAnchor="middle" fontFamily={MONO} fontSize={28} fontWeight={900} fill={C.cyan}>
                  99%: PROTON GLUON CAGES
                </text>
                <text x={-340} y={84} textAnchor="middle" fontFamily={INTER} fontSize={24} fontWeight={700} fill={C.white}>
                  MASSLESS GLUONS RAGING AT c
                </text>
              </g>

              <g opacity={electronBoxAlpha}>
                <rect x={40} y={-40} width={600} height={190} rx={18} fill="#181207" stroke={C.gold} strokeWidth={3} />
                <text x={340} y={24} textAnchor="middle" fontFamily={MONO} fontSize={28} fontWeight={900} fill={C.gold}>
                  1%: HIGGS CHIRAL DANCE
                </text>
                <text x={340} y={84} textAnchor="middle" fontFamily={INTER} fontSize={24} fontWeight={700} fill={C.white}>
                  ELECTRONS BOUNCING IN OCEAN
                </text>
              </g>
            </g>
          )}
        </svg>

        <MinimalLabel
          text="AT THE DEEPEST LEVEL OF PHYSICS"
          color={C.gold}
          x={960}
          y={48}
          size={36}
          delay={fNoBilliard}
        />
      </StageBeat>

      {/* ===================== BEAT 6: Prompt -> Card A Centered -> Slides Left as Card B Enters -> CTAs ===================== */}
      <StageBeat frame={frame} from={fQuestionAB - 4} to={cue.len + 60} fade={10}>
        <svg width={1920} height={1080} viewBox="0 0 1920 1080">
          {/* Comment prompt intro while fOptionA hasn't started yet */}
          {abIntroOut > 0.02 && (
            <g transform="translate(960, 520)" opacity={abIntroOut}>
              <rect x={-520} y={-110} width={1040} height={220} rx={24} fill="#06122c" stroke={C.gold} strokeWidth={4} style={{ filter: svgGlow(C.gold, 14) }} />
              <text x={0} y={-12} textAnchor="middle" fontFamily={MONO} fontSize={38} fontWeight={900} fill={C.white}>
                QUESTION FOR YOU:
              </text>
              <text x={0} y={48} textAnchor="middle" fontFamily={MONO} fontSize={34} fontWeight={900} fill={C.gold}>
                PICK A OR B IN THE COMMENTS
              </text>
            </g>
          )}

          {/* Card A centered at x=960 when introduced, slides smoothly left to x=500 as Card B enters right */}
          {opAAlpha > 0.02 && (
            <g transform={`translate(${(960 - bSlide * 460).toFixed(1)}, 500)`} opacity={opAAlpha}>
              <rect
                x={-360}
                y={-255}
                width={720}
                height={510}
                rx={24}
                fill="#061634"
                stroke={C.cyan}
                strokeWidth={4}
                style={{ filter: svgGlow(C.cyan, 14) }}
              />
              <text x={0} y={-110} textAnchor="middle" fontFamily={MONO} fontSize={92} fontWeight={900} fill={C.cyan}>
                A
              </text>
              <line x1={-220} y1={-55} x2={220} y2={-55} stroke={C.cyan} strokeOpacity={0.45} strokeWidth={3} />
              <text x={0} y={22} textAnchor="middle" fontFamily={MONO} fontSize={29} fontWeight={900} fill={C.white}>
                A DEEPER MATHEMATICAL LAW
              </text>
              <text x={0} y={92} textAnchor="middle" fontFamily={INTER} fontSize={24} fontWeight={700} fill={C.cyan}>
                EXPLAINS EVERY PARTICLE MASS,
              </text>
              <text x={0} y={132} textAnchor="middle" fontFamily={INTER} fontSize={24} fontWeight={700} fill={C.cyan}>
                NEUTRINOS &amp; THE 300,000-TO-1 GAP
              </text>
            </g>
          )}

          {/* Card B enters strictly 0 -> 1 at fOptionB */}
          {opBAlpha > 0.02 && (
            <g transform={`translate(${(1520 - bSlide * 100).toFixed(1)}, 500)`} opacity={opBAlpha}>
              <rect
                x={-360}
                y={-255}
                width={720}
                height={510}
                rx={24}
                fill="#181209"
                stroke={C.gold}
                strokeWidth={4}
                style={{ filter: svgGlow(C.gold, 14) }}
              />
              <text x={0} y={-110} textAnchor="middle" fontFamily={MONO} fontSize={92} fontWeight={900} fill={C.gold}>
                B
              </text>
              <line x1={-220} y1={-55} x2={220} y2={-55} stroke={C.gold} strokeOpacity={0.45} strokeWidth={3} />
              <text x={0} y={22} textAnchor="middle" fontFamily={MONO} fontSize={29} fontWeight={900} fill={C.white}>
                FROZEN RANDOM VALUES
              </text>
              <text x={0} y={92} textAnchor="middle" fontFamily={INTER} fontSize={24} fontWeight={700} fill={C.gold}>
                NO DEEPER FORMULA - LOCKED IN
              </text>
              <text x={0} y={132} textAnchor="middle" fontFamily={INTER} fontSize={24} fontWeight={700} fill={C.gold}>
                WHEN THE EARLY UNIVERSE COOLED
              </text>
            </g>
          )}
        </svg>

        {/* Bottom-left A/B Comment Callout gated strictly on fDropAB */}
        {dropABAlpha > 0.02 && (
          <div
            style={{
              position: "absolute",
              left: 64,
              bottom: 52,
              opacity: dropABAlpha,
              transform: `translateY(${(1 - dropABAlpha) * 20}px)`,
              padding: "16px 32px",
              borderRadius: 48,
              background: "rgba(5, 10, 24, 0.92)",
              border: `2px solid ${C.cyan}`,
              boxShadow: glow(C.cyan, 10),
              fontFamily: MONO,
              fontWeight: 900,
              fontSize: 22,
              color: C.white,
            }}
          >
            DROP <span style={{ color: C.cyan }}>A</span> OR <span style={{ color: C.gold }}>B</span> BELOW &amp; TELL ME WHY
          </div>
        )}

        {/* Bottom-right Animated Subscribe CTA Toast gated strictly on fSubscribe (0 -> 1) */}
        {subEnter > 0.02 && (
          <div
            style={{
              position: "absolute",
              bottom: 52,
              right: 64,
              opacity: subEnter,
              transform: `translateY(${(1 - subEnter) * 20}px)`,
              display: "inline-flex",
              alignItems: "center",
              gap: 16,
              padding: "14px 32px",
              borderRadius: 48,
              background: "rgba(5, 10, 24, 0.92)",
              border: `2px solid ${subClicked ? C.gold : C.red}`,
              boxShadow: `${glow(subClicked ? C.gold : C.red, 14)}, 0 12px 32px rgba(0, 0, 0, 0.8)`,
            }}
          >
            <svg width={40} height={40} viewBox="0 0 44 44" style={{ overflow: "visible" }}>
              {subClicked && (
                <circle
                  cx={22}
                  cy={22}
                  r={subRingR}
                  fill="none"
                  stroke={C.gold}
                  strokeWidth={3}
                  opacity={subRingO}
                />
              )}
              <rect
                x={4}
                y={9}
                width={36}
                height={26}
                rx={7}
                fill={subClicked ? C.gold : C.red}
              />
              <polygon points="18,15 30,22 18,29" fill="#050a18" />
            </svg>
            <div
              style={{
                fontFamily: INTER,
                fontWeight: 900,
                fontSize: 24,
                color: subClicked ? C.gold : C.white,
                letterSpacing: 0.6,
              }}
            >
              {subClicked ? "SUBSCRIBED!" : "HIT SUBSCRIBE"}
            </div>
          </div>
        )}

        <MinimalLabel
          text="PICK A OR B IN THE COMMENTS"
          color={C.gold}
          x={960}
          y={48}
          size={36}
          delay={fQuestionAB}
        />
      </StageBeat>
    </AbsoluteFill>
  );
};
