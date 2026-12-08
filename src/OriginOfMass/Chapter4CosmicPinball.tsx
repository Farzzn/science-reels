import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { C, INTER, MONO, svgGlow } from "../FiveHundredMileEmail/theme";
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

const cue = makeOomCue("ch4");

const COUPLING_ROWS = [
  { name: "PHOTONS & GLUONS", mass: "0 MeV", tag: "LIGHT SPEED FOREVER", freq: 0, color: C.dim },
  { name: "ELECTRON (e)", mass: "0.511 MeV", tag: "WHISPERS WEAKLY", freq: 1.5, color: C.cyan },
  { name: "UP / DOWN QUARKS", mass: "2.2 / 4.7 MeV", tag: "MODERATE FLIPS", freq: 3.2, color: C.green },
  { name: "TOP QUARK (t)", mass: "172.6 GeV", tag: "~ 1 ENTIRE GOLD ATOM!", freq: 7.5, color: C.gold },
];

const easeOutCubic = (t: number) => 1 - Math.pow(1 - t, 3);

export const Chapter4CosmicPinball: React.FC = () => {
  const frame = useCurrentFrame();

  // Strictly monotonic cue anchors mapped to ch4 words.json
  const fCreateMass = Math.max(8, cue("actually create mass", -0.25));
  const fElecWord = Math.max(fCreateMass + 30, cue("electrons", -0.2));
  const fQuarkWord = Math.max(fElecWord + 18, cue("quarks", -0.2));
  const fWeakCarriers = Math.max(fQuarkWord + 20, cue("weak nuclear force", -0.25));
  const fUnified = Math.max(fWeakCarriers + 30, cue("deeply unified physics", -0.25));
  const fTrappedMotion = Math.max(fUnified + 45, cue("turns out to be", -0.25));
  const fRelativity = Math.max(fTrappedMotion + 85, cue("Einstein's relativity", -0.25));
  const fNoRest = Math.max(fRelativity + 90, cue("no rest frame", -0.3));

  const fQuantumMech = Math.max(fNoRest + 150, cue("in quantum mechanics", -0.25));
  const fChirality = Math.max(fQuantumMech + 120, cue("called chirality", -0.35));
  const fLeftScrew = Math.max(fChirality + 35, cue("left-handed screw", -0.2));
  const fRightScrew = Math.max(fLeftScrew + 30, cue("right-handed screw", -0.2));
  const fWeakPicky = Math.max(fRightScrew + 30, cue("weak nuclear force is picky", -0.3));
  const fTalksLeft = Math.max(fWeakPicky + 65, cue("only talks to left-handed", -0.2));
  const fIgnoresRight = Math.max(fTalksLeft + 65, cue("ignores right-handed", -0.2));
  const fWithoutHiggs = Math.max(fIgnoresRight + 160, cue("Without the Higgs field", -0.3));
  const fConserved = Math.max(fWithoutHiggs + 120, cue("has to be conserved", -0.25));
  const fUnableFlip = Math.max(fConserved + 60, cue("Unable to flip", -0.3));

  const fSwitchOnHiggs = Math.max(fUnableFlip + 150, cue("switch on the calm", -0.3));
  const fDumpCharge = Math.max(fSwitchOnHiggs + 120, cue("light-speed left-handed", -0.25));
  const fBorrowBack = Math.max(fDumpCharge + 140, cue("borrows weak charge", -0.3));
  const fSprinterHall = Math.max(fBorrowBack + 110, cue("narrow hallway", -0.35));
  const fSitStill = Math.max(fSprinterHall + 380, cue("sit completely still", -0.35));
  const fZeroFriction = Math.max(fSitStill + 90, cue("zero friction", -0.3));
  const fTrappedDance = Math.max(fZeroFriction + 180, cue("perpetual left-right", -0.3));
  const fEinsteinRest = Math.max(fTrappedDance + 120, cue("m equals E over c", -0.35));

  const fCouplingSpectrum = Math.max(fEinsteinRest + 160, cue("couple to the Higgs", -0.3));
  const fPhotonsZero = Math.max(fCouplingSpectrum + 85, cue("Photons and gluons", -0.25));
  const fElectronWhisper = Math.max(fPhotonsZero + 160, cue("Electrons whisper", -0.25));
  const fQuarksCouple = Math.max(fElectronWhisper + 150, cue("Up and down quarks", -0.25));
  const fTopQuark = Math.max(fQuarksCouple + 140, cue("colossal top quark", -0.3));

  const fWZBosons = Math.max(fTopQuark + 340, cue("W and Z bosons", -0.3));
  const fSoakRipples = Math.max(fWZBosons + 140, cue("soak up ripples", -0.3));
  const fSuperconductor = Math.max(fSoakRipples + 90, cue("just like magnetic", -0.25));

  // Beat 1 progress: 1A (3 particles centered, no bottom hero) -> 1B (unified hero card alone) -> 1C (light-speed sprint)
  const stage1aOut = 1 - ramp(frame, fUnified - 8, fUnified + 4, 0, 1);
  const particleAlphas = [
    ramp(frame, fElecWord, fElecWord + 12, 0, 1),
    ramp(frame, fQuarkWord, fQuarkWord + 12, 0, 1),
    ramp(frame, fWeakCarriers, fWeakCarriers + 12, 0, 1),
  ];
  const stage1bIn = ramp(frame, fUnified - 2, fUnified + 12, 0, 1);
  const stage1bOut = 1 - ramp(frame, fRelativity - 8, fRelativity + 4, 0, 1);
  const stage1bAlpha = stage1bIn * stage1bOut;
  const trappedWordAlpha = ramp(frame, fTrappedMotion, fTrappedMotion + 14, 0, 1);
  const stage1cIn = ramp(frame, fRelativity - 2, fRelativity + 12, 0, 1);
  const photonSprintX = -560 + ((Math.max(0, frame - fRelativity) * 22) % 1120);

  // Beat 2 progress: Chirality helices alone -> Weak charge ON / ZERO when spoken -> Blocked gate
  const helixShift = frame * 0.14;
  const leftScrewPulse = ramp(frame, fLeftScrew, fLeftScrew + 14, 0.55, 1);
  const rightScrewPulse = ramp(frame, fRightScrew, fRightScrew + 14, 0.55, 1);
  const talksLeftAlpha = ramp(frame, fTalksLeft, fTalksLeft + 14, 0, 1);
  const ignoresRightAlpha = ramp(frame, fIgnoresRight, fIgnoresRight + 14, 0, 1);
  const blockedAlpha = ramp(frame, fWithoutHiggs, fWithoutHiggs + 14, 0, 1);
  const conservedAlpha = ramp(frame, fConserved, fConserved + 14, 0, 1);
  const unableAlpha = ramp(frame, fUnableFlip, fUnableFlip + 14, 0, 1);

  // Beat 3 progress: Ocean bank alone -> Dump/Borrow arrows -> Sprinter Hallway -> Hero card enters at fZeroFriction
  const chargeExchangeAlpha = ramp(frame, fDumpCharge, fDumpCharge + 14, 0, 1);
  const dumpPhase = Math.sin(Math.max(0, frame - fDumpCharge) * 0.08);
  const swapCycle = dumpPhase >= 0;
  const borrowAlpha = ramp(frame, fBorrowBack, fBorrowBack + 14, 0, 1);
  const hallAlpha = ramp(frame, fSprinterHall - 6, fSprinterHall + 12, 0, 1);
  const sitStillAlpha = ramp(frame, fSitStill, fSitStill + 18, 0, 1);
  const zeroFrictionAlpha = ramp(frame, fZeroFriction, fZeroFriction + 16, 0, 1);
  const hallLift = easeOutCubic(zeroFrictionAlpha) * 65;
  const bundleDriftX = zeroFrictionAlpha > 0.1 ? ((Math.max(0, frame - fZeroFriction) * 4.5) % 420) - 210 : 0;
  const zigT = ((Math.max(0, frame - fSprinterHall) * 0.055) % 4);
  const einsteinAlpha = ramp(frame, fEinsteinRest, fEinsteinRest + 16, 0, 1);

  // Beat 4 progress (strictly 0 -> 1 per particle row!)
  const rowAlphas = [
    ramp(frame, fPhotonsZero, fPhotonsZero + 14, 0, 1),
    ramp(frame, fElectronWhisper, fElectronWhisper + 14, 0, 1),
    ramp(frame, fQuarksCouple, fQuarksCouple + 14, 0, 1),
    ramp(frame, fTopQuark, fTopQuark + 14, 0, 1),
  ];

  // Beat 5 progress (W & Z centered alone -> glides left as Cold Superconductor slides in right)
  const soakAlpha = ramp(frame, fSoakRipples, fSoakRipples + 16, 0, 1);
  const superSlide = easeOutCubic(ramp(frame, fSuperconductor, fSuperconductor + 18, 0, 1));
  const superAlpha = ramp(frame, fSuperconductor, fSuperconductor + 14, 0, 1);
  const ripplePulse = 45 + ((frame * 2.2) % 65);

  return (
    <AbsoluteFill>
      {/* ===================== BEAT 1: 3 Particle Families -> Trapped Motion -> Light-Speed Sprint ===================== */}
      <StageBeat frame={frame} from={0} to={fQuantumMech + 8} fade={10}>
        <KineticIllustration
          src="originofmass/media/ch0-higgs-myth.jpg"
          progress={ramp(frame, 0, fQuantumMech, 0, 1)}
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
          {/* Sub-phase 1A: Centered 3 Fundamental Particle Cards revealing strictly when named */}
          {stage1aOut > 0.02 && (
            <g transform="translate(960, 535)" opacity={stage1aOut}>
              {[
                { x: -480, t: "ELECTRONS", sub: "0.511 MeV", c: C.cyan, a: particleAlphas[0] },
                { x: 0, t: "QUARKS", sub: "2.2 MeV - 172.6 GeV", c: C.green, a: particleAlphas[1] },
                { x: 480, t: "W & Z BOSONS", sub: "80.4 & 91.2 GeV", c: C.gold, a: particleAlphas[2] },
              ].map((item) => (
                <g key={item.t} transform={`translate(${item.x}, 0)`} opacity={item.a}>
                  <rect
                    x={-205}
                    y={-95}
                    width={410}
                    height={190}
                    rx={20}
                    fill="#06122c"
                    fillOpacity={0.94}
                    stroke={item.c}
                    strokeWidth={3.5}
                    style={{ filter: svgGlow(item.c, 10) }}
                  />
                  <text x={0} y={-14} textAnchor="middle" fontFamily={MONO} fontSize={27} fontWeight={900} fill={item.c}>
                    {item.t}
                  </text>
                  <text x={0} y={38} textAnchor="middle" fontFamily={MONO} fontSize={21} fontWeight={700} fill={C.white}>
                    {item.sub}
                  </text>
                </g>
              ))}
            </g>
          )}

          {/* Sub-phase 1B: Unification Hero Card Alone */}
          {stage1bAlpha > 0.02 && (
            <g transform="translate(960, 540)" opacity={stage1bAlpha}>
              <rect
                x={-650}
                y={-155}
                width={1300}
                height={310}
                rx={24}
                fill="#06122c"
                fillOpacity={0.95}
                stroke={C.gold}
                strokeWidth={4}
                style={{ filter: svgGlow(C.gold, 14) }}
              />
              <text x={0} y={-75} textAnchor="middle" fontFamily={MONO} fontSize={24} fontWeight={800} fill={C.dim}>
                DEEPLY UNIFIED PHYSICS:
              </text>
              <text x={0} y={8} textAnchor="middle" fontFamily={MONO} fontSize={44} fontWeight={900} fill={C.white}>
                MASS = <tspan fill={C.gold} opacity={Math.max(0.25, trappedWordAlpha)}>TRAPPED LIGHT-SPEED MOTION</tspan>
              </text>
              <text x={0} y={82} textAnchor="middle" fontFamily={INTER} fontSize={26} fontWeight={700} fill={C.cyan} opacity={trappedWordAlpha}>
                EXACT SAME PRINCIPLE AS GLUONS, INSIDE THE HIGGS OCEAN
              </text>
            </g>
          )}

          {/* Sub-phase 1C: Massless Particle Sprint at c */}
          {stage1cIn > 0.02 && (
            <g opacity={stage1cIn}>
              <g transform="translate(960, 540)">
                <rect
                  x={-720}
                  y={-210}
                  width={1440}
                  height={420}
                  rx={24}
                  fill="#06122c"
                  fillOpacity={0.95}
                  stroke={C.cyan}
                  strokeWidth={3.5}
                  style={{ filter: svgGlow(C.cyan, 12) }}
                />
                <text x={0} y={-140} textAnchor="middle" fontFamily={MONO} fontSize={26} fontWeight={900} fill={C.gold}>
                  EINSTEIN&apos;S RELATIVITY RULE (m = 0):
                </text>

                <line x1={-600} y1={10} x2={600} y2={10} stroke={C.cyan} strokeOpacity={0.35} strokeWidth={3} strokeDasharray="12 10" />
                <g transform={`translate(${photonSprintX}, 10)`}>
                  <line x1={-150} y1={-12} x2={-35} y2={-12} stroke={C.gold} strokeWidth={3} strokeLinecap="round" />
                  <line x1={-180} y1={12} x2={-35} y2={12} stroke={C.cyan} strokeWidth={3} strokeLinecap="round" />
                  <circle r={24} fill={C.gold} style={{ filter: svgGlow(C.gold, 14) }} />
                  <text x={0} y={-44} textAnchor="middle" fontFamily={MONO} fontSize={22} fontWeight={900} fill={C.gold}>
                    v = c (NO REST FRAME!)
                  </text>
                </g>

                <text x={0} y={138} textAnchor="middle" fontFamily={MONO} fontSize={27} fontWeight={900} fill={C.white}>
                  FORCED TO SPRINT AT LIGHT SPEED FOREVER
                </text>
              </g>
            </g>
          )}
        </svg>

        <MinimalLabel
          text={stage1cIn > 0.45 ? "NO REST FRAME AT ZERO MASS" : "HOW THE HIGGS CREATES MASS"}
          color={stage1cIn > 0.45 ? C.cyan : C.gold}
          x={960}
          y={48}
          size={36}
          delay={6}
        />
      </StageBeat>

      {/* ===================== BEAT 2: Chirality Waves -> Picky Weak Force -> Blocked Without Higgs ===================== */}
      <StageBeat frame={frame} from={fQuantumMech - 4} to={fSwitchOnHiggs + 8} fade={10}>
        <svg width={1920} height={1080} viewBox="0 0 1920 1080">
          {/* Left Card: Left-Handed Electron (e_L) */}
          <g transform="translate(470, 505)">
            <rect
              x={-350}
              y={-225}
              width={700}
              height={450}
              rx={22}
              fill="#06142e"
              stroke={C.cyan}
              strokeWidth={3.5}
              style={{ filter: svgGlow(C.cyan, 10) }}
            />
            <text x={0} y={-162} textAnchor="middle" fontFamily={MONO} fontSize={26} fontWeight={900} fill={C.cyan}>
              LEFT-HANDED ELECTRON (e_L)
            </text>

            <path
              d={Array.from({ length: 42 })
                .map((_, i) => {
                  const x = -210 + i * 10.2;
                  const y = -40 + Math.sin(i * 0.45 - helixShift) * 44;
                  return `${i === 0 ? "M" : "L"} ${x.toFixed(1)},${y.toFixed(1)}`;
                })
                .join(" ")}
              fill="none"
              stroke={C.cyan}
              strokeOpacity={leftScrewPulse}
              strokeWidth={4.5}
              style={{ filter: svgGlow(C.cyan, 8) }}
            />

            {/* Strict 0 -> 1 reveal ONLY at fTalksLeft */}
            <g opacity={talksLeftAlpha} transform="translate(0, 95)">
              <rect x={-260} y={-48} width={520} height={110} rx={14} fill="#082442" stroke={C.green} strokeWidth={2.5} />
              <SvgCheck x={-195} y={8} size={30} color={C.green} alpha={1} />
              <text x={32} y={-4} textAnchor="middle" fontFamily={MONO} fontSize={24} fontWeight={900} fill={C.green}>
                WEAK CHARGE = ON
              </text>
              <text x={32} y={32} textAnchor="middle" fontFamily={MONO} fontSize={19} fontWeight={700} fill={C.white}>
                WEAK FORCE TALKS TO e_L
              </text>
            </g>
          </g>

          {/* Right Card: Right-Handed Electron (e_R) */}
          <g transform="translate(1450, 505)">
            <rect
              x={-350}
              y={-225}
              width={700}
              height={450}
              rx={22}
              fill="#120d26"
              stroke={C.gold}
              strokeWidth={3.5}
              style={{ filter: svgGlow(C.gold, 10) }}
            />
            <text x={0} y={-162} textAnchor="middle" fontFamily={MONO} fontSize={26} fontWeight={900} fill={C.gold}>
              RIGHT-HANDED ELECTRON (e_R)
            </text>

            <path
              d={Array.from({ length: 42 })
                .map((_, i) => {
                  const x = -210 + i * 10.2;
                  const y = -40 - Math.sin(i * 0.45 + helixShift) * 44;
                  return `${i === 0 ? "M" : "L"} ${x.toFixed(1)},${y.toFixed(1)}`;
                })
                .join(" ")}
              fill="none"
              stroke={C.gold}
              strokeOpacity={rightScrewPulse}
              strokeWidth={4.5}
              style={{ filter: svgGlow(C.gold, 8) }}
            />

            {/* Strict 0 -> 1 reveal ONLY at fIgnoresRight */}
            <g opacity={ignoresRightAlpha} transform="translate(0, 95)">
              <rect x={-260} y={-48} width={520} height={110} rx={14} fill="#24131c" stroke={C.red} strokeWidth={2.5} />
              <SvgCross x={-195} y={8} size={30} color={C.red} alpha={1} />
              <text x={32} y={-4} textAnchor="middle" fontFamily={MONO} fontSize={24} fontWeight={900} fill={C.red}>
                WEAK CHARGE = ZERO (0)
              </text>
              <text x={32} y={32} textAnchor="middle" fontFamily={MONO} fontSize={19} fontWeight={700} fill={C.white}>
                WEAK FORCE IGNORES e_R
              </text>
            </g>
          </g>

          {/* Center Blocked Flip Gate strictly at fWithoutHiggs */}
          <g transform="translate(960, 505)" opacity={blockedAlpha}>
            <SvgArrow x1={-100} y1={-40} x2={100} y2={-40} color={C.red} width={5} head={14} dashed="8 6" />
            <circle r={42} cy={-40} fill="#180c18" stroke={C.red} strokeWidth={3.5} style={{ filter: svgGlow(C.red, 10) }} />
            <SvgCross x={0} y={-40} size={36} color={C.red} alpha={1} />
            <rect x={-120} y={24} width={240} height={74} rx={12} fill="#160c1a" stroke={C.red} strokeWidth={2} />
            <text x={0} y={54} textAnchor="middle" fontFamily={MONO} fontSize={17} fontWeight={900} fill={C.red}>
              NO HIGGS FIELD:
            </text>
            <text x={0} y={80} textAnchor="middle" fontFamily={MONO} fontSize={16} fontWeight={800} fill={C.white}>
              NOWHERE FOR CHARGE
            </text>
          </g>

          <FactModelPill kind="fact" x={235} y={165} alpha={1} />
          <BadgeBox
            x={960}
            y={905}
            text={unableAlpha > 0.3 ? "UNABLE TO FLIP -> STUCK SPRINTING AT c (ZERO MASS)" : "CONSERVATION RULE: WEAK CHARGE CANNOT VANISH"}
            color={unableAlpha > 0.3 ? C.red : C.gold}
            fontSize={25}
            alpha={conservedAlpha}
          />
        </svg>

        <MinimalLabel
          text={blockedAlpha > 0.4 ? "WITHOUT HIGGS: ELECTRONS TRAPPED AT c" : "CHIRALITY & THE PICKY WEAK FORCE"}
          color={blockedAlpha > 0.4 ? C.red : C.cyan}
          x={960}
          y={48}
          size={36}
          delay={fQuantumMech}
        />
      </StageBeat>

      {/* ===================== BEAT 3: Weak-Charge Bank -> Pinball Hallway -> m = E/c^2 ===================== */}
      <StageBeat frame={frame} from={fSwitchOnHiggs - 4} to={fCouplingSpectrum + 8} fade={10}>
        <svg width={1920} height={1080} viewBox="0 0 1920 1080">
          {/* Sub-phase 3a: Calm 246 GeV Ocean first, then e_L <-> e_R charge swap when spoken */}
          {hallAlpha < 0.96 && (
            <g opacity={1 - hallAlpha}>
              <g transform="translate(960, 725)">
                <rect x={-680} y={-95} width={1360} height={190} rx={22} fill="#062244" stroke={C.cyan} strokeWidth={3.5} style={{ filter: svgGlow(C.cyan, 12) }} />
                <text x={0} y={-20} textAnchor="middle" fontFamily={MONO} fontSize={30} fontWeight={900} fill={C.cyan}>
                  THE 246 GeV HIGGS OCEAN (WEAK-CHARGE BANK)
                </text>
                <text x={0} y={32} textAnchor="middle" fontFamily={INTER} fontSize={24} fontWeight={700} fill={C.white}>
                  CARRIES WEAK CHARGE EVERYWHERE IN SPACE
                </text>
              </g>

              {chargeExchangeAlpha > 0.02 && (
                <g transform="translate(960, 395)" opacity={chargeExchangeAlpha}>
                  <g transform="translate(-390, 0)">
                    <circle r={68} fill="#07224a" stroke={C.cyan} strokeWidth={4} style={{ filter: svgGlow(C.cyan, 12) }} />
                    <text x={0} y={10} textAnchor="middle" fontFamily={MONO} fontSize={34} fontWeight={900} fill={C.cyan}>e_L</text>
                    <text x={0} y={108} textAnchor="middle" fontFamily={MONO} fontSize={20} fontWeight={800} fill={C.green}>WEAK CHARGE = ON</text>
                  </g>

                  <SvgArrow x1={-250} y1={-15} x2={250} y2={-15} color={swapCycle ? C.gold : C.cyan} width={5} head={14} />
                  <SvgArrow x1={0} y1={-10} x2={0} y2={205} color={C.gold} width={4.5} head={13} />
                  <BadgeBox
                    x={0}
                    y={-145}
                    text={borrowAlpha > 0.25 ? "DUMPS -> e_R  |  BORROWS BACK -> e_L" : "DUMPS WEAK CHARGE -> FLIPS TO e_R"}
                    color={C.gold}
                    fontSize={23}
                    alpha={1}
                  />

                  <g transform="translate(390, 0)">
                    <circle r={68} fill="#261438" stroke={C.gold} strokeWidth={4} style={{ filter: svgGlow(C.gold, 12) }} />
                    <text x={0} y={10} textAnchor="middle" fontFamily={MONO} fontSize={34} fontWeight={900} fill={C.gold}>e_R</text>
                    <text x={0} y={108} textAnchor="middle" fontFamily={MONO} fontSize={20} fontWeight={800} fill={C.dim}>WEAK CHARGE = 0</text>
                  </g>
                </g>
              )}
            </g>
          )}

          {/* Sub-phase 3b: Frictionless Hallway centered first -> shifts gently up only when Hero Card appears at fZeroFriction */}
          {hallAlpha > 0.02 && (
            <g opacity={hallAlpha}>
              <g transform={`translate(${960 + (sitStillAlpha > 0.3 && zeroFrictionAlpha < 0.2 ? 0 : bundleDriftX)}, ${(535 - hallLift).toFixed(1)})`}>
                <rect x={-640} y={-205} width={1280} height={34} rx={12} fill="#142b52" stroke={C.cyan} strokeWidth={3} />
                <text x={0} y={-182} textAnchor="middle" fontFamily={MONO} fontSize={18} fontWeight={900} fill={C.cyan}>
                  HIGGS OCEAN BUMPER
                </text>

                <rect x={-640} y={170} width={1280} height={34} rx={12} fill="#142b52" stroke={C.cyan} strokeWidth={3} />
                <text x={0} y={194} textAnchor="middle" fontFamily={MONO} fontSize={18} fontWeight={900} fill={C.cyan}>
                  HIGGS OCEAN BUMPER
                </text>

                {sitStillAlpha > 0.35 && zeroFrictionAlpha < 0.25 ? (
                  <g>
                    <rect x={-160} y={-155} width={320} height={310} rx={16} fill="#081a38" fillOpacity={0.65} stroke={C.green} strokeWidth={3} strokeDasharray="10 8" />
                    <line x1={-36} y1={-150} x2={36} y2={150} stroke={C.gold} strokeWidth={5} />
                    <line x1={36} y1={150} x2={-36} y2={-150} stroke={C.cyan} strokeWidth={4} strokeDasharray="8 6" />
                    <circle
                      cx={-36 + ((Math.sin(frame * 0.25) + 1) * 36)}
                      cy={Math.sin(frame * 0.25) * 140}
                      r={20}
                      fill={Math.sin(frame * 0.25) > 0 ? C.gold : C.cyan}
                      stroke={C.white}
                      strokeWidth={3}
                      style={{ filter: svgGlow(C.gold, 14) }}
                    />
                    <BadgeBox x={0} y={115} text="V_net = 0 (SITS STILL!)" color={C.green} fontSize={22} alpha={1} />
                  </g>
                ) : (
                  <g>
                    <polyline
                      points="-540,140 -360,-140 -180,140 0,-140 180,140 360,-140 540,140"
                      fill="none"
                      stroke={C.gold}
                      strokeOpacity={0.78}
                      strokeWidth={4.5}
                      strokeLinejoin="round"
                    />
                    {(() => {
                      const seg = Math.floor(zigT);
                      const u = zigT - seg;
                      const pts = [
                        [-360, -140],
                        [-180, 140],
                        [0, -140],
                        [180, 140],
                        [360, -140],
                      ];
                      const p0 = pts[seg];
                      const p1 = pts[seg + 1];
                      const px = p0[0] + (p1[0] - p0[0]) * u;
                      const py = p0[1] + (p1[1] - p0[1]) * u;
                      const isRightHanded = seg % 2 === 1;
                      return (
                        <g transform={`translate(${px}, ${py})`}>
                          <circle
                            r={22}
                            fill={isRightHanded ? C.gold : C.cyan}
                            stroke={C.white}
                            strokeWidth={3}
                            style={{ filter: svgGlow(isRightHanded ? C.gold : C.cyan, 14) }}
                          />
                          <rect
                            x={-52}
                            y={-58}
                            width={104}
                            height={28}
                            rx={7}
                            fill="#06122c"
                            stroke={isRightHanded ? C.gold : C.cyan}
                            strokeWidth={1.5}
                          />
                          <text x={0} y={-38} textAnchor="middle" fontFamily={MONO} fontSize={19} fontWeight={900} fill={C.white}>
                            {isRightHanded ? "e_R (c)" : "e_L (c)"}
                          </text>
                        </g>
                      );
                    })()}
                  </g>
                )}
              </g>

              {/* Bottom Hero Card strictly hidden (0 -> 1) until fZeroFriction! */}
              {zeroFrictionAlpha > 0.02 && (
                <g transform="translate(960, 825)" opacity={zeroFrictionAlpha}>
                  <rect
                    x={-680}
                    y={-75}
                    width={1360}
                    height={160}
                    rx={20}
                    fill="#06122c"
                    stroke={einsteinAlpha > 0.35 ? C.gold : C.green}
                    strokeWidth={3.5}
                    style={{ filter: svgGlow(einsteinAlpha > 0.35 ? C.gold : C.green, 12) }}
                  />
                  {einsteinAlpha > 0.35 ? (
                    <g>
                      <text x={0} y={-12} textAnchor="middle" fontFamily={MONO} fontSize={40} fontWeight={900} fill={C.gold}>
                        m = E / c<tspan baselineShift="super" fontSize={24}>2</tspan>
                      </text>
                      <text x={0} y={48} textAnchor="middle" fontFamily={INTER} fontSize={26} fontWeight={700} fill={C.white}>
                        TRAPPED ZIG-ZAG ENERGY = ELECTRON REST MASS
                      </text>
                    </g>
                  ) : (
                    <g>
                      <text x={0} y={-10} textAnchor="middle" fontFamily={MONO} fontSize={28} fontWeight={900} fill={C.green}>
                        ZERO FRICTION -&gt; COASTS FOREVER!
                      </text>
                      <text x={0} y={42} textAnchor="middle" fontFamily={INTER} fontSize={25} fontWeight={700} fill={C.white}>
                        OBEYS NEWTON&apos;S FIRST LAW PERFECTLY
                      </text>
                    </g>
                  )}
                </g>
              )}
            </g>
          )}
        </svg>

        <MinimalLabel
          text={hallAlpha > 0.45 ? "THE COSMIC PINBALL HALLWAY" : "HIGGS OCEAN = WEAK-CHARGE BANK"}
          color={hallAlpha > 0.45 ? C.gold : C.cyan}
          x={960}
          y={48}
          size={36}
          delay={fSwitchOnHiggs}
        />
      </StageBeat>

      {/* ===================== BEAT 4: Coupling Spectrum (Strict 0 -> 1 Row Reveals) ===================== */}
      <StageBeat frame={frame} from={fCouplingSpectrum - 4} to={fWZBosons + 8} fade={10}>
        <svg width={1920} height={1080} viewBox="0 0 1920 1080">
          <g transform="translate(960, 535)">
            <rect
              x={-760}
              y={-300}
              width={1520}
              height={600}
              rx={24}
              fill="#06122c"
              stroke={C.gold}
              strokeWidth={3.5}
              style={{ filter: svgGlow(C.gold, 12) }}
            />
            <text x={-700} y={-238} textAnchor="start" fontFamily={MONO} fontSize={24} fontWeight={900} fill={C.gold}>
              YUKAWA COUPLING STRENGTH: HOW HARD EACH PARTICLE GRIPS HIGGS
            </text>

            {COUPLING_ROWS.map((row, idx) => {
              const y = -142 + idx * 106;
              const a = rowAlphas[idx];
              const waveX0 = -150;
              const waveLen = 360;
              const amp = row.freq === 0 ? 0 : 20;
              return (
                <g key={row.name} transform={`translate(0, ${y})`} opacity={a}>
                  <text x={-700} y={6} textAnchor="start" fontFamily={MONO} fontSize={23} fontWeight={900} fill={C.white}>
                    {row.name}
                  </text>
                  <text x={-700} y={36} textAnchor="start" fontFamily={MONO} fontSize={17} fontWeight={700} fill={row.color}>
                    {row.tag}
                  </text>

                  <rect x={waveX0 - 15} y={-28} width={waveLen + 30} height={58} rx={10} fill="#0a193b" stroke="#22457d" strokeWidth={1.5} />
                  <path
                    d={Array.from({ length: 36 })
                      .map((_, i) => {
                        const x = waveX0 + (i / 35) * waveLen;
                        const yWave = row.freq === 0 ? 0 : Math.sin(i * row.freq * 0.45 - frame * 0.28) * amp;
                        return `${i === 0 ? "M" : "L"} ${x.toFixed(1)},${yWave.toFixed(1)}`;
                      })
                      .join(" ")}
                    fill="none"
                    stroke={row.color}
                    strokeWidth={3.5}
                  />

                  <rect x={280} y={-24} width={410} height={52} rx={12} fill="#091a3e" stroke={row.color} strokeWidth={2} />
                  <text x={485} y={11} textAnchor="middle" fontFamily={MONO} fontSize={25} fontWeight={900} fill={row.color}>
                    {row.mass}
                  </text>
                </g>
              );
            })}
          </g>

          <BadgeBox
            x={960}
            y={920}
            text="HIGHER FLIP RATE -> MORE TRAPPED ENERGY -> MORE MASS"
            color={C.cyan}
            fontSize={24}
            alpha={rowAlphas[3]}
          />
        </svg>

        <MinimalLabel
          text="DIFFERENT COUPLINGS, DIFFERENT MASSES"
          color={C.gold}
          x={960}
          y={48}
          size={36}
          delay={fCouplingSpectrum}
        />
      </StageBeat>

      {/* ===================== BEAT 5: W & Z Centered Alone -> Slides Left as Superconductor Enters Right ===================== */}
      <StageBeat frame={frame} from={fWZBosons - 4} to={cue.len} fade={10}>
        <svg width={1920} height={1080} viewBox="0 0 1920 1080">
          {/* W & Z Bosons Card: centered at x=960 -> glides left cleanly to x=500 at fSuperconductor */}
          <g transform={`translate(${(960 - superSlide * 460).toFixed(1)}, 525)`}>
            <rect
              x={-360}
              y={-255}
              width={720}
              height={510}
              rx={22}
              fill="#06122c"
              stroke={C.gold}
              strokeWidth={3.5}
              style={{ filter: svgGlow(C.gold, 12) }}
            />
            <text x={0} y={-195} textAnchor="middle" fontFamily={MONO} fontSize={25} fontWeight={900} fill={C.gold}>
              W &amp; Z WEAK FORCE BOSONS
            </text>

            <g transform="translate(-140, -25)">
              <circle r={ripplePulse} fill="none" stroke={C.cyan} strokeOpacity={0.35} strokeWidth={2.5} />
              <circle r={66} fill="#0a244f" stroke={C.cyan} strokeWidth={4} style={{ filter: svgGlow(C.cyan, 12) }} />
              <text x={0} y={5} textAnchor="middle" fontFamily={MONO} fontSize={32} fontWeight={900} fill={C.white}>W</text>
              <text x={0} y={108} textAnchor="middle" fontFamily={MONO} fontSize={22} fontWeight={900} fill={C.cyan}>80.4 GeV</text>
            </g>

            <g transform="translate(140, -25)">
              <circle r={ripplePulse} fill="none" stroke={C.gold} strokeOpacity={0.35} strokeWidth={2.5} />
              <circle r={66} fill="#261909" stroke={C.gold} strokeWidth={4} style={{ filter: svgGlow(C.gold, 12) }} />
              <text x={0} y={5} textAnchor="middle" fontFamily={MONO} fontSize={32} fontWeight={900} fill={C.white}>Z</text>
              <text x={0} y={108} textAnchor="middle" fontFamily={MONO} fontSize={22} fontWeight={900} fill={C.gold}>91.2 GeV</text>
            </g>

            <text x={0} y={168} textAnchor="middle" fontFamily={INTER} fontSize={25} fontWeight={700} fill={C.white} opacity={soakAlpha}>
              SOAK UP HIGGS OCEAN RIPPLES DIRECTLY!
            </text>
          </g>

          {/* Cold Superconductor Card enters strictly 0 -> 1 at fSuperconductor */}
          {superAlpha > 0.02 && (
            <g transform={`translate(${(1520 - superSlide * 100).toFixed(1)}, 525)`} opacity={superAlpha}>
              <rect
                x={-360}
                y={-255}
                width={720}
                height={510}
                rx={22}
                fill="#06142e"
                stroke={C.cyan}
                strokeWidth={3.5}
                style={{ filter: svgGlow(C.cyan, 12) }}
              />
              <text x={0} y={-195} textAnchor="middle" fontFamily={MONO} fontSize={25} fontWeight={900} fill={C.cyan}>
                LIKE A COLD SUPERCONDUCTOR:
              </text>

              {[
                { dy: -66, cy: -195 },
                { dy: -32, cy: -168 },
                { dy: 32, cy: 168 },
                { dy: 66, cy: 195 },
              ].map((fl, idx) => (
                <path
                  key={idx}
                  d={`M -250,${-20 + fl.dy} Q 0,${-20 + fl.cy} 250,${-20 + fl.dy}`}
                  fill="none"
                  stroke={C.gold}
                  strokeOpacity={0.78}
                  strokeWidth={3}
                  strokeDasharray="10 8"
                />
              ))}

              <circle cx={0} cy={-20} r={84} fill="#0c2c59" stroke={C.cyan} strokeWidth={4} style={{ filter: svgGlow(C.cyan, 14) }} />
              <text x={0} y={-12} textAnchor="middle" fontFamily={MONO} fontSize={21} fontWeight={900} fill={C.white}>
                SUPER-
              </text>
              <text x={0} y={16} textAnchor="middle" fontFamily={MONO} fontSize={21} fontWeight={900} fill={C.white}>
                CONDUCTOR
              </text>

              <text x={0} y={168} textAnchor="middle" fontFamily={INTER} fontSize={25} fontWeight={700} fill={C.green}>
                WAVES SLOW DOWN &amp; GAIN MASS
              </text>
            </g>
          )}

          <FactModelPill kind="fact" x={235} y={165} alpha={1} />
        </svg>

        <MinimalLabel
          text="MASSIVE W & Z FORCE CARRIERS"
          color={C.cyan}
          x={960}
          y={48}
          size={36}
          delay={fWZBosons}
        />
      </StageBeat>
    </AbsoluteFill>
  );
};
