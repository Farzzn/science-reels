import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { C, INTER, MONO, svgGlow } from "../FiveHundredMileEmail/theme";
import { LikePromptToast, MinimalLabel } from "../CosmicSpeedLimit/ui";
import { makeOomCue } from "./timing";
import {
  BadgeBox,
  FactModelPill,
  KineticIllustration,
  StageBeat,
  SvgArrow,
  SvgCheck,
  SvgCross,
  clamp01,
  ramp,
} from "../SolarDarkMatter/visuals";

const cue = makeOomCue("ch2");

const QUARK_BOUNCE = [
  { bx: 0, by: -68, vx: 4.3, vy: 2.8, label: "u", color: C.cyan },
  { bx: 62, by: 46, vx: -3.4, vy: 4.1, label: "u", color: C.cyan },
  { bx: -60, by: 42, vx: 2.9, vy: -4.4, label: "d", color: C.gold },
];

const RECEIPT_ROWS = [
  { label: "QUARK KINETIC MOTION", pct: 32, color: C.cyan, tag: "v ~ c INSIDE CAGE" },
  { label: "GLUON FIELD ENERGY", pct: 37, color: C.green, tag: "MASSLESS FORCE CARRIERS" },
  { label: "VACUUM TRACE ANOMALY", pct: 23, color: C.gold, tag: "QUANTUM SCALE BREAKING" },
  { label: "QUARK MASSES (HIGGS)", pct: 9, color: C.red, tag: "VALENCE + SEA PAIRS (~9%)" },
];

export const Chapter2ProtonStorm: React.FC = () => {
  const frame = useCurrentFrame();

  // Strictly monotonic cue anchors mapped to ch2 words.json
  const fCageAtom = Math.max(10, cue("Nature built that cage", -0.15));
  const fScaleStraight = Math.max(fCageAtom + 70, cue("get the scale straight", -0.25));
  const fNucleusElec = Math.max(fScaleStraight + 35, cue("central nucleus", -0.25));
  const fFeather = Math.max(fNucleusElec + 75, cue("extreme featherweights", -0.3));
  const fThreeHundredths = Math.max(fFeather + 120, cue("barely three-hundredths", -0.3));
  const fEveryGram = Math.max(fThreeHundredths + 65, cue("Almost every gram", -0.25));

  const fZoomProton = Math.max(fEveryGram + 95, cue("zoom into a single proton", -0.25));
  const fFemtometers = Math.max(fZoomProton + 45, cue("zero-point-eight-four", -0.25));
  const fStadium = Math.max(fFemtometers + 90, cue("giant sports stadium", -0.35));
  const fMarble = Math.max(fStadium + 25, cue("heart would be", -0.4));
  const fScattering = Math.max(fMarble + 70, cue("High-energy scattering", -0.2));
  const fValence = Math.max(fScattering + 100, cue("three fundamental building blocks", -0.25));
  const fPointLike = Math.max(fValence + 95, cue("point-like", -0.25));

  const fMassLedger = Math.max(fPointLike + 75, cue("mass ledger", -0.35));
  const fMeVUnit = Math.max(fMassLedger + 55, cue("energy units", -0.25));
  const fWholeProton = Math.max(fMeVUnit + 25, cue("energy units", 0.35));
  const fQuarkMasses = Math.max(fWholeProton + 90, cue("bare masses", -0.25));
  const fUpDownVals = Math.max(fQuarkMasses + 45, cue("two-point-two", -0.25));
  const fDownVal = Math.max(fUpDownVals + 30, cue("four-point-seven", -0.25));
  const fAddTogether = Math.max(fDownVal + 30, cue("Add two ups", -0.25));
  const fSumQuarks = Math.max(fAddTogether + 60, cue("nine-point-one MeV", -0.3));
  const fWaitRead = Math.max(fSumQuarks + 30, cue("Wait read that again", -0.2));
  const fJustOnePct = Math.max(fWaitRead + 60, cue("just one percent", -0.25));
  const fMissing929 = Math.max(fJustOnePct + 30, cue("missing nine hundred", -0.3));

  const fWelcomeQCD = Math.max(fMissing929 + 50, cue("Quantum Chromodynamics", -0.5));
  const fGluonsZero = Math.max(fWelcomeQCD + 130, cue("exchanging particles", -0.25));
  const fPullMagnets = Math.max(fGluonsZero + 135, cue("two magnets apart", -0.25));
  const fBungee = Math.max(fPullMagnets + 80, cue("cosmic bungee cord", -0.25));
  const fFifteenTons = Math.max(fBungee + 55, cue("tugging back", -0.3));
  const fCordSnap = Math.max(fFifteenTons + 210, cue("snaps into a brand-new", -0.35));

  const fTrapThree = Math.max(fCordSnap + 110, cue("Now trap three", -0.25));
  const fUncertainty = Math.max(fTrapThree + 95, cue("uncertainty principle", -0.3));
  const fBoilingStorm = Math.max(fUncertainty + 160, cue("boiling storm", -0.3));
  const fLikeMirrorBox = Math.max(fBoilingStorm + 110, cue("mirror box of trapped light", -0.45));

  const fNotHandWaving = Math.max(fLikeMirrorBox + 140, cue("verified by massive", -0.25));
  const fBMW2008 = Math.max(fNotHandWaving + 45, cue("BMW collaboration", -0.3));
  const fExact938 = Math.max(fBMW2008 + 180, cue("exact nine-hundred-thirty-eight", -0.3));
  const fReceipt2018 = Math.max(fExact938 + 90, cue("itemized the proton's", -0.35));
  const fQuarkMotion32 = Math.max(fReceipt2018 + 45, cue("thirty-two percent", -0.25));
  const fGluon37 = Math.max(fQuarkMotion32 + 45, cue("thirty-seven percent", -0.25));
  const fTrace23 = Math.max(fGluon37 + 65, cue("twenty-three percent", -0.25));
  const fQuarkSea9 = Math.max(fTrace23 + 95, cue("only about nine percent", -0.3));
  const fDialZero = Math.max(fQuarkSea9 + 140, cue("dialed strictly to zero", -0.55));

  const fPause = Math.max(fDialZero + 95, cue("Pause for a second", -0.2));
  const fFrozenMotion = Math.max(fPause + 90, cue("chair beneath you", -0.3));
  const fHitLike = Math.max(fFrozenMotion + 220, cue("hit the like button", -0.35));

  // Beat 1 progress
  const atomSpin = frame * 1.15;
  const beat1bAlpha = ramp(frame, fFeather - 8, fFeather + 14, 0, 1);
  const scaleTilt = ramp(frame, fFeather + 6, fFeather + 34, 0, 1);
  const weightBarAlpha = ramp(frame, fThreeHundredths, fThreeHundredths + 18, 0, 1);
  const gramAlpha = ramp(frame, fEveryGram, fEveryGram + 16, 0, 1);

  // Beat 2 progress
  const zoomP = ramp(frame, fZoomProton, fStadium, 0, 1);
  const stadiumAlpha = ramp(frame, fStadium - 8, fStadium + 16, 0, 1);
  const marbleGlow = ramp(frame, fMarble, fMarble + 18, 0, 1);
  const scatterAlpha = ramp(frame, fScattering - 8, fScattering + 14, 0, 1);
  const beamX = ((Math.max(0, frame - fScattering) * 16) % 720) + 180;
  const quarkAlpha = ramp(frame, fValence, fValence + 20, 0, 1);
  const pointAlpha = ramp(frame, fPointLike, fPointLike + 16, 0, 1);

  // Beat 3 progress (strict 3-stage sequential reveal: Whole Proton -> Bare Quarks Sum -> 1% vs 99% Shock)
  const mevNoteAlpha = ramp(frame, fMeVUnit, fMeVUnit + 16, 0, 1);
  const ledgerBar938 = ramp(frame, fWholeProton, fWholeProton + 28, 0, 1);
  const stage3aOut = 1 - ramp(frame, Math.max(fWholeProton + 20, fQuarkMasses - 10), Math.max(fWholeProton + 34, fQuarkMasses + 4), 0, 1);
  const stage3bIn = ramp(frame, fQuarkMasses - 2, fQuarkMasses + 12, 0, 1);
  const stage3bOut = 1 - ramp(frame, Math.max(fQuarkMasses + 16, fWaitRead - 8), Math.max(fQuarkMasses + 28, fWaitRead + 4), 0, 1);
  const stage3bAlpha = stage3bIn * stage3bOut;
  const u1Alpha = ramp(frame, fUpDownVals, fUpDownVals + 14, 0, 1);
  const u2Alpha = ramp(frame, fUpDownVals + 8, fUpDownVals + 22, 0, 1);
  const d1Alpha = ramp(frame, fDownVal, fDownVal + 14, 0, 1);
  const addEqAlpha = ramp(frame, fAddTogether, fAddTogether + 14, 0, 1);
  const sumResultAlpha = ramp(frame, fSumQuarks - 4, fSumQuarks + 10, 0, 1);
  const stage3cIn = ramp(frame, fWaitRead - 2, fWaitRead + 12, 0, 1);
  const missingFill = ramp(frame, fWaitRead + 10, Math.max(fWaitRead + 36, fJustOnePct), 0, 1);
  const onePctAlpha = ramp(frame, fJustOnePct, fJustOnePct + 14, 0, 1);
  const missingAlpha = ramp(frame, fMissing929, fMissing929 + 14, 0, 1);

  // Beat 4 progress
  const qcdSwapAlpha = ramp(frame, fGluonsZero, fGluonsZero + 18, 0, 1);
  const gluonWaveShift = (frame * 5.2) % 36;
  const splitMagnetsAlpha = ramp(frame, fPullMagnets - 8, fPullMagnets + 14, 0, 1);
  const stretchDist = ramp(frame, fPullMagnets + 10, fFifteenTons + 24, 90, 310);
  const tonsAlpha = ramp(frame, fFifteenTons, fFifteenTons + 18, 0, 1);
  const snapP = ramp(frame, fCordSnap, fCordSnap + 26, 0, 1);

  // Beat 5 progress
  const trapPulse = 0.5 + 0.5 * Math.sin(frame * 0.16);
  const stormIntensity = ramp(frame, fBoilingStorm, fBoilingStorm + 28, 0.25, 1);
  const mirrorCompAlpha = ramp(frame, fLikeMirrorBox, fLikeMirrorBox + 22, 0, 1);

  // Beat 6 progress
  const gridRot = frame * 0.35;
  const exactMatchAlpha = ramp(frame, fExact938, fExact938 + 20, 0, 1);
  const receiptIn = ramp(frame, fReceipt2018 - 6, fReceipt2018 + 14, 0, 1);
  const rowAlphas = [
    ramp(frame, fQuarkMotion32, fQuarkMotion32 + 16, 0, 1),
    ramp(frame, fGluon37, fGluon37 + 16, 0, 1),
    ramp(frame, fTrace23, fTrace23 + 16, 0, 1),
    ramp(frame, fQuarkSea9, fQuarkSea9 + 16, 0, 1),
  ];
  const zeroLimitP = ramp(frame, fDialZero, fDialZero + 28, 0, 1);

  // Beat 7 progress
  const frozenAlpha = ramp(frame, fFrozenMotion, fFrozenMotion + 20, 0, 1);
  const heartBeat = 1 + 0.08 * Math.pow(Math.max(0, Math.sin(frame * 0.19)), 6);

  return (
    <AbsoluteFill>
      {/* ===================== BEAT 1: Atom Scale & Electron Featherweights (0s..33s) ===================== */}
      <StageBeat frame={frame} from={0} to={fZoomProton + 8} fade={10}>
        <svg width={1920} height={1080} viewBox="0 0 1920 1080">
          <defs>
            <radialGradient
              id="ch2_atom_glow"
              gradientUnits="userSpaceOnUse"
              cx={960}
              cy={515}
              r={360}
            >
              <stop offset="0%" stopColor={C.cyan} stopOpacity={0.22} />
              <stop offset="65%" stopColor="#143570" stopOpacity={0.08} />
              <stop offset="100%" stopColor="#050b1c" stopOpacity={0} />
            </radialGradient>
            <radialGradient
              id="ch2_proton_heavy"
              gradientUnits="userSpaceOnUse"
              cx={480}
              cy={515}
              r={140}
            >
              <stop offset="0%" stopColor="#80f4ff" stopOpacity={0.95} />
              <stop offset="55%" stopColor={C.cyan} stopOpacity={0.8} />
              <stop offset="100%" stopColor="#0a2558" stopOpacity={0.1} />
            </radialGradient>
          </defs>

          {/* Sub-phase 1a: Atom & Central Nucleus */}
          {beat1bAlpha < 0.96 && (
            <g opacity={1 - beat1bAlpha}>
              <circle cx={960} cy={515} r={340} fill="url(#ch2_atom_glow)" />

              {/* Electron orbital rings */}
              {[0, 58, -58].map((deg, idx) => {
                const rad = ((atomSpin * (idx === 1 ? -1.2 : 1.35) + idx * 115) * Math.PI) / 180;
                const ex = Math.cos(rad) * 320;
                const ey = Math.sin(rad) * 118;
                return (
                  <g key={idx} transform={`translate(960, 515) rotate(${deg})`}>
                    <ellipse
                      cx={0}
                      cy={0}
                      rx={320}
                      ry={118}
                      fill="none"
                      stroke={C.cyan}
                      strokeOpacity={0.42}
                      strokeWidth={2.5}
                      strokeDasharray={idx === 2 ? "10 8" : undefined}
                    />
                    <circle
                      cx={ex}
                      cy={ey}
                      r={9}
                      fill={C.white}
                      stroke={C.cyan}
                      strokeWidth={3}
                      style={{ filter: svgGlow(C.cyan, 10) }}
                    />
                  </g>
                );
              })}

              {/* Central clustered nucleus */}
              <g transform="translate(960, 515)">
                <circle
                  r={48}
                  fill="none"
                  stroke={C.gold}
                  strokeWidth={2.5}
                  strokeDasharray="8 6"
                  opacity={ramp(frame, fScaleStraight, fNucleusElec + 12, 0, 0.9)}
                  transform={`rotate(${-frame * 1.4})`}
                />
                {[
                  { dx: -14, dy: -11, c: C.cyan },
                  { dx: 15, dy: -10, c: C.dim },
                  { dx: -12, dy: 14, c: C.dim },
                  { dx: 14, dy: 12, c: C.cyan },
                  { dx: 0, dy: 0, c: C.gold },
                ].map((n, j) => (
                  <circle
                    key={j}
                    cx={n.dx}
                    cy={n.dy}
                    r={13}
                    fill={n.c}
                    stroke="#040b1a"
                    strokeWidth={2}
                    style={{ filter: svgGlow(n.c, 8) }}
                  />
                ))}
              </g>

              {frame >= fNucleusElec && (
                <g opacity={ramp(frame, fNucleusElec, fNucleusElec + 16, 0, 1)}>
                  <SvgArrow x1={710} y1={350} x2={896} y2={480} color={C.gold} width={3.5} head={11} />
                  <BadgeBox x={515} y={325} text="TINY CENTRAL NUCLEUS" color={C.gold} fontSize={22} alpha={1} />
                  <BadgeBox x={1415} y={695} text="ORBITING ELECTRONS" color={C.cyan} fontSize={22} alpha={1} />
                </g>
              )}

              <BadgeBox
                x={960}
                y={935}
                text="INSIDE EVERY ATOM OF YOUR BODY"
                color={C.cyan}
                fontSize={24}
                alpha={ramp(frame, 4, 24, 0, 1)}
              />
            </g>
          )}

          {/* Sub-phase 1b: 1,836x Proton vs Electron Featherweight & 99.97% Body Mass */}
          {beat1bAlpha > 0.04 && (
            <g opacity={beat1bAlpha}>
              {/* Balance Beam */}
              <g transform="translate(960, 440)">
                <polygon points="-26,185 26,185 0,135" fill="#183260" stroke={C.cyan} strokeWidth={3} />
                <g transform={`rotate(${-14 * scaleTilt})`}>
                  <line x1={-460} y1={135} x2={460} y2={135} stroke={C.white} strokeWidth={5} strokeLinecap="round" />

                  {/* Left heavy proton counterweight */}
                  <g transform="translate(-460, 0)">
                    <line x1={0} y1={135} x2={0} y2={28} stroke={C.cyan} strokeWidth={2.5} />
                    <circle
                      cx={0}
                      cy={-45}
                      r={104}
                      fill="#071a3e"
                      stroke={C.cyan}
                      strokeWidth={4}
                      style={{ filter: svgGlow(C.cyan, 14) }}
                    />
                    <text x={0} y={-50} textAnchor="middle" fontFamily={MONO} fontSize={36} fontWeight={900} fill={C.cyan}>
                      1 PROTON
                    </text>
                    <text x={0} y={-14} textAnchor="middle" fontFamily={MONO} fontSize={22} fontWeight={800} fill={C.white}>
                      938.3 MeV
                    </text>
                  </g>

                  {/* Right tiny electron */}
                  <g transform="translate(460, 0)">
                    <line x1={0} y1={135} x2={0} y2={28} stroke={C.gold} strokeWidth={2.5} />
                    <circle
                      cx={0}
                      cy={12}
                      r={14}
                      fill={C.gold}
                      style={{ filter: svgGlow(C.gold, 10) }}
                    />
                    <text x={0} y={-58} textAnchor="middle" fontFamily={MONO} fontSize={28} fontWeight={900} fill={C.gold}>
                      1 ELECTRON
                    </text>
                    <text x={0} y={-24} textAnchor="middle" fontFamily={MONO} fontSize={20} fontWeight={700} fill={C.dim}>
                      0.511 MeV
                    </text>
                  </g>
                </g>

                <BadgeBox
                  x={0}
                  y={-210}
                  text="1 PROTON = 1,836 ELECTRONS"
                  color={C.gold}
                  fontSize={28}
                  alpha={1}
                />
              </g>

              {/* Bottom Body Mass Distribution Bar */}
              {weightBarAlpha > 0.02 && (
                <g opacity={weightBarAlpha} transform="translate(960, 845)">
                  <rect
                    x={-680}
                    y={-85}
                    width={1360}
                    height={195}
                    rx={20}
                    fill="#06112b"
                    stroke={C.cyan}
                    strokeWidth={2.5}
                  />
                  <text x={0} y={-40} textAnchor="middle" fontFamily={MONO} fontSize={23} fontWeight={800} fill={C.dim}>
                    YOUR TOTAL BODY WEIGHT AUDIT
                  </text>

                  {/* Bar track */}
                  <rect x={-580} y={-8} width={1160} height={46} rx={10} fill="#0c1c3d" stroke="#24457c" strokeWidth={2} />
                  <rect
                    x={-580}
                    y={-8}
                    width={Math.max(10, 1148 * ramp(frame, fEveryGram, fEveryGram + 20, 0.25, 0.994))}
                    height={46}
                    rx={10}
                    fill={C.cyan}
                    fillOpacity={0.85}
                  />
                  <rect x={568} y={-8} width={12} height={46} rx={4} fill={C.gold} />

                  <text x={-565} y={76} textAnchor="start" fontFamily={MONO} fontSize={23} fontWeight={900} fill={C.green} opacity={Math.max(0.25, gramAlpha)}>
                    PROTONS + NEUTRONS: 99.97% OF YOUR GRAM WEIGHT
                  </text>
                  <text x={580} y={76} textAnchor="end" fontFamily={MONO} fontSize={21} fontWeight={800} fill={C.gold}>
                    ELECTRONS: 0.03%
                  </text>
                </g>
              )}
            </g>
          )}
        </svg>

        <MinimalLabel
          text={beat1bAlpha > 0.5 ? "ELECTRONS ARE FEATHERWEIGHTS" : "GETTING THE SCALE STRAIGHT"}
          sub={beat1bAlpha > 0.5 ? "1,836x LIGHTER THAN A PROTON" : "ATOMS: VAST SPACE AROUND A DENSE NUCLEUS"}
          color={beat1bAlpha > 0.5 ? C.gold : C.cyan}
          x={960}
          y={48}
          size={36}
          delay={6}
        />
      </StageBeat>

      {/* ===================== BEAT 2: Zoom Proton -> Stadium Marble -> 3 Valence Quarks (33s..71s) ===================== */}
      <StageBeat frame={frame} from={fZoomProton - 4} to={fMassLedger + 8} fade={10}>
        <svg width={1920} height={1080} viewBox="0 0 1920 1080">
          <defs>
            <radialGradient
              id="ch2_marble_glow"
              gradientUnits="userSpaceOnUse"
              cx={960}
              cy={585}
              r={120}
            >
              <stop offset="0%" stopColor={C.white} stopOpacity={1} />
              <stop offset="35%" stopColor={C.cyan} stopOpacity={0.95} />
              <stop offset="100%" stopColor={C.cyan} stopOpacity={0} />
            </radialGradient>
            <linearGradient
              id="ch2_stadium_rim"
              gradientUnits="userSpaceOnUse"
              x1={320}
              y1={420}
              x2={1600}
              y2={760}
            >
              <stop offset="0%" stopColor="#1b4d8c" />
              <stop offset="50%" stopColor={C.cyan} />
              <stop offset="100%" stopColor="#1b4d8c" />
            </linearGradient>
          </defs>

          {/* Sub-phase 2a: 0.84 fm Proton Micrometer Zoom */}
          {stadiumAlpha < 0.96 && (
            <g opacity={1 - stadiumAlpha}>
              <g transform={`translate(960, 520) scale(${1 + zoomP * 0.25})`}>
                {[280, 210, 145].map((r, idx) => (
                  <circle
                    key={idx}
                    r={r}
                    fill="none"
                    stroke={idx === 1 ? C.gold : C.cyan}
                    strokeOpacity={0.35 + idx * 0.16}
                    strokeWidth={idx === 2 ? 4 : 2.5}
                    strokeDasharray={idx === 0 ? "12 10" : undefined}
                    transform={`rotate(${frame * (idx % 2 === 0 ? 0.9 : -1.2)})`}
                  />
                ))}
                <circle r={115} fill="#081a44" stroke={C.cyan} strokeWidth={4} style={{ filter: svgGlow(C.cyan, 16) }} />
                {/* Radius caliper line */}
                <line x1={0} y1={0} x2={115} y2={0} stroke={C.gold} strokeWidth={4} />
                <circle cx={0} cy={0} r={6} fill={C.gold} />
                <line x1={115} y1={-16} x2={115} y2={16} stroke={C.gold} strokeWidth={3} />
              </g>

              {frame >= fFemtometers && (
                <g opacity={ramp(frame, fFemtometers, fFemtometers + 16, 0, 1)}>
                  <BadgeBox
                    x={960}
                    y={810}
                    text="r ~ 0.84 FEMTOMETERS (fm)"
                    color={C.gold}
                    fontSize={28}
                    alpha={1}
                  />
                  <BadgeBox
                    x={960}
                    y={905}
                    text="LESS THAN A TRILLIONTH OF A MILLIMETER"
                    color={C.cyan}
                    fontSize={22}
                    alpha={1}
                  />
                </g>
              )}
            </g>
          )}

          {/* Sub-phase 2b: Atom = Sports Stadium, Proton = Glass Marble */}
          {stadiumAlpha > 0.04 && scatterAlpha < 0.96 && (
            <g opacity={stadiumAlpha * (1 - scatterAlpha)}>
              {/* Outer Stadium Bowl */}
              <g transform="translate(960, 585)">
                <ellipse cx={0} cy={-25} rx={680} ry={275} fill="#051029" stroke="url(#ch2_stadium_rim)" strokeWidth={4.5} />
                <ellipse cx={0} cy={-15} rx={610} ry={238} fill="#071636" stroke="#225291" strokeWidth={2} />
                <ellipse cx={0} cy={0} rx={520} ry={192} fill="#062230" stroke={C.green} strokeOpacity={0.7} strokeWidth={3} />
                {/* Turf yard lines */}
                {[-320, -200, -90, 0, 90, 200, 320].map((lx, idx) => (
                  <line
                    key={idx}
                    x1={lx}
                    y1={-Math.sqrt(Math.max(0, 1 - (lx / 520) * (lx / 520))) * 185}
                    x2={lx}
                    y2={Math.sqrt(Math.max(0, 1 - (lx / 520) * (lx / 520))) * 185}
                    stroke={lx === 0 ? C.gold : C.green}
                    strokeOpacity={lx === 0 ? 0.85 : 0.35}
                    strokeWidth={lx === 0 ? 3.5 : 2}
                  />
                ))}
                {/* 50-yard line highlight + tiny glowing glass marble */}
                <circle cx={0} cy={0} r={42 * marbleGlow} fill="url(#ch2_marble_glow)" opacity={marbleGlow} />
                <circle
                  cx={0}
                  cy={0}
                  r={10}
                  fill={C.white}
                  stroke={C.cyan}
                  strokeWidth={3}
                  opacity={Math.max(0.45, marbleGlow)}
                  style={{ filter: svgGlow(C.cyan, 10) }}
                />
              </g>

              {/* Left vs Right Callout Cards */}
              <BadgeBox x={365} y={245} text="WHOLE ATOM = GIANT STADIUM" color={C.cyan} fontSize={23} alpha={1} />
              <SvgArrow x1={380} y1={285} x2={465} y2={395} color={C.cyan} width={3.5} head={11} />

              <BadgeBox x={1485} y={245} text="PROTON = ONE GLASS MARBLE" color={C.gold} fontSize={23} alpha={Math.max(0.35, marbleGlow)} />
              <SvgArrow x1={1415} y1={285} x2={985} y2={565} color={C.gold} width={3.5} head={11} />

              <BadgeBox x={960} y={945} text="ON THE 50-YARD LINE: 99.97% OF ALL MASS" color={C.green} fontSize={24} alpha={Math.max(0.3, marbleGlow)} />
            </g>
          )}

          {/* Sub-phase 2c: Deep Inelastic Scattering -> 2 Up + 1 Down Quarks */}
          {scatterAlpha > 0.04 && (
            <g opacity={scatterAlpha}>
              {/* Incoming high-energy electron beam probes */}
              {[430, 540, 650].map((by, idx) => (
                <g key={idx}>
                  <line x1={180} y1={by} x2={870} y2={by} stroke={C.cyan} strokeOpacity={0.28} strokeWidth={2} strokeDasharray="8 8" />
                  <circle
                    cx={beamX}
                    cy={by + (beamX > 890 ? (idx - 1) * (beamX - 890) * 0.45 : 0)}
                    r={6.5}
                    fill={C.cyan}
                    style={{ filter: svgGlow(C.cyan, 8) }}
                  />
                </g>
              ))}

              {/* Proton marble cutaway + 3 pinpoint quarks */}
              <g transform="translate(960, 540)">
                <circle
                  r={225}
                  fill="#071636"
                  fillOpacity={0.85}
                  stroke={C.cyan}
                  strokeWidth={4}
                  style={{ filter: svgGlow(C.cyan, 14) }}
                />
                <circle
                  r={190}
                  fill="none"
                  stroke={C.gold}
                  strokeOpacity={0.45}
                  strokeWidth={2}
                  strokeDasharray="10 8"
                  transform={`rotate(${frame * 0.9})`}
                />

                {/* 3 Valence quarks */}
                {[
                  { x: -75, y: -58, lbl: "UP QUARK", sub: "u (+2/3 e)", c: C.cyan },
                  { x: 82, y: -52, lbl: "UP QUARK", sub: "u (+2/3 e)", c: C.cyan },
                  { x: 4, y: 78, lbl: "DOWN QUARK", sub: "d (-1/3 e)", c: C.gold },
                ].map((q, idx) => (
                  <g key={idx} transform={`translate(${q.x}, ${q.y})`} opacity={quarkAlpha}>
                    <circle r={24} fill="none" stroke={q.c} strokeOpacity={0.45} strokeWidth={2} />
                    <circle r={8} fill={q.c} style={{ filter: svgGlow(q.c, 12) }} />
                    <text x={0} y={-34} textAnchor="middle" fontFamily={MONO} fontSize={20} fontWeight={900} fill={q.c}>
                      {q.lbl}
                    </text>
                    <text x={0} y={44} textAnchor="middle" fontFamily={MONO} fontSize={17} fontWeight={700} fill={C.white}>
                      {q.sub}
                    </text>
                  </g>
                ))}
              </g>

              <FactModelPill kind="experiment" x={235} y={180} alpha={scatterAlpha} />
              <BadgeBox x={315} y={265} text="SLAC SCATTERING PROBES" color={C.cyan} fontSize={21} alpha={1} />
              <BadgeBox
                x={1495}
                y={505}
                text="2 UP + 1 DOWN QUARKS"
                color={C.gold}
                fontSize={24}
                alpha={quarkAlpha}
              />
              <BadgeBox
                x={960}
                y={935}
                text="POINT-LIKE: > 2,000x SMALLER THAN THE PROTON"
                color={C.green}
                fontSize={23}
                alpha={pointAlpha}
              />
            </g>
          )}
        </svg>

        <MinimalLabel
          text={scatterAlpha > 0.5 ? "THREE VALENCE QUARKS INSIDE" : stadiumAlpha > 0.5 ? "STADIUM TO A GLASS MARBLE" : "ZOOM INTO A SINGLE PROTON"}
          sub={scatterAlpha > 0.5 ? "POINT-LIKE BUILDING BLOCKS (< 1/2000 PROTON)" : "0.84 FEMTOMETER RADIUS"}
          color={scatterAlpha > 0.5 ? C.gold : C.cyan}
          x={960}
          y={48}
          size={36}
          delay={fZoomProton}
        />
      </StageBeat>

      {/* ===================== BEAT 3: Sequential Proton Mass Ledger (3 Clean Uncluttered Stages) ===================== */}
      <StageBeat frame={frame} from={fMassLedger - 4} to={fWelcomeQCD + 8} fade={10}>
        <svg width={1920} height={1080} viewBox="0 0 1920 1080">
          {/* Stage 3A: Whole Proton Weight (938.3 MeV) */}
          {stage3aOut > 0.02 && (
            <g opacity={stage3aOut}>
              <g transform="translate(960, 345)">
                <circle r={76} fill="#081d46" stroke={C.cyan} strokeWidth={4} style={{ filter: svgGlow(C.cyan, 14) }} />
                <text x={0} y={9} textAnchor="middle" fontFamily={MONO} fontSize={26} fontWeight={900} fill={C.white}>
                  PROTON
                </text>
              </g>

              <g transform="translate(960, 565)">
                <rect x={-580} y={-75} width={1160} height={150} rx={22} fill="#081633" stroke={C.cyan} strokeWidth={3.5} style={{ filter: svgGlow(C.cyan, 10) }} />
                <rect
                  x={-560}
                  y={-55}
                  width={1120 * Math.max(0.05, ledgerBar938)}
                  height={110}
                  rx={14}
                  fill={C.cyan}
                  fillOpacity={0.85}
                />
                <text
                  x={0}
                  y={16}
                  textAnchor="middle"
                  fontFamily={MONO}
                  fontSize={52}
                  fontWeight={900}
                  fill={ledgerBar938 > 0.6 ? "#041022" : C.white}
                  opacity={ramp(frame, fWholeProton + 2, fWholeProton + 18, 0, 1)}
                >
                  938.3 MeV
                </text>
              </g>

              <text
                x={960}
                y={720}
                textAnchor="middle"
                fontFamily={MONO}
                fontSize={22}
                fontWeight={800}
                fill={C.dim}
                opacity={mevNoteAlpha}
              >
                MeV = MEGA-ELECTRON-VOLTS (PARTICLE ENERGY UNITS)
              </text>
            </g>
          )}

          {/* Stage 3B: Bare Higgs Quark Masses Only (2.2 + 2.2 + 4.7 = 9.1 MeV) */}
          {stage3bAlpha > 0.02 && (
            <g opacity={stage3bAlpha}>
              <text x={960} y={245} textAnchor="middle" fontFamily={MONO} fontSize={26} fontWeight={900} fill={C.gold}>
                HIGGS FIELD BARE QUARK MASSES
              </text>

              {[
                { x: 580, sym: "u", name: "UP QUARK", mass: "2.2 MeV", c: C.cyan, a: u1Alpha },
                { x: 960, sym: "u", name: "UP QUARK", mass: "2.2 MeV", c: C.cyan, a: u2Alpha },
                { x: 1340, sym: "d", name: "DOWN QUARK", mass: "4.7 MeV", c: C.gold, a: d1Alpha },
              ].map((q, idx) => (
                <g key={idx} transform={`translate(${q.x}, 445)`} opacity={q.a}>
                  <circle r={72} fill="#07183c" stroke={q.c} strokeWidth={4} style={{ filter: svgGlow(q.c, 12) }} />
                  <text x={0} y={14} textAnchor="middle" fontFamily={MONO} fontSize={44} fontWeight={900} fill={q.c}>
                    {q.sym}
                  </text>
                  <text x={0} y={118} textAnchor="middle" fontFamily={MONO} fontSize={21} fontWeight={800} fill={C.dim}>
                    {q.name}
                  </text>
                  <text x={0} y={160} textAnchor="middle" fontFamily={MONO} fontSize={34} fontWeight={900} fill={C.white}>
                    {q.mass}
                  </text>
                </g>
              ))}

              {/* Clean Addition Bar appearing only when spoken */}
              <g transform="translate(960, 755)" opacity={addEqAlpha}>
                <rect x={-480} y={-62} width={960} height={124} rx={22} fill="#06122c" stroke={sumResultAlpha > 0.4 ? C.gold : C.cyan} strokeWidth={3.5} style={{ filter: svgGlow(sumResultAlpha > 0.4 ? C.gold : C.cyan, 10) }} />
                <text x={-125 * sumResultAlpha} y={14} textAnchor="middle" fontFamily={MONO} fontSize={42} fontWeight={900} fill={C.white}>
                  2.2  +  2.2  +  4.7
                </text>
                <text
                  x={245}
                  y={14}
                  textAnchor="middle"
                  fontFamily={MONO}
                  fontSize={46}
                  fontWeight={900}
                  fill={C.gold}
                  opacity={sumResultAlpha}
                >
                  = 9.1 MeV
                </text>
              </g>
            </g>
          )}

          {/* Stage 3C: Dramatic 1% Gold Sliver vs 99% Missing Void */}
          {stage3cIn > 0.02 && (
            <g opacity={stage3cIn}>
              <text x={1640} y={405} textAnchor="end" fontFamily={MONO} fontSize={24} fontWeight={900} fill={C.cyan}>
                WHOLE PROTON: 938.3 MeV (100%)
              </text>

              {/* 1% Sliver Pointer above bar */}
              <g transform="translate(289, 435)">
                <line x1={0} y1={-48} x2={0} y2={6} stroke={C.gold} strokeWidth={3} />
                <BadgeBox
                  x={195}
                  y={-76}
                  text={onePctAlpha > 0.35 ? "3 QUARKS: 9.1 MeV (JUST 1%)" : "3 QUARKS: 9.1 MeV"}
                  color={C.gold}
                  fontSize={24}
                  alpha={1}
                />
              </g>

              <g transform="translate(960, 525)">
                <rect x={-680} y={-72} width={1360} height={144} rx={18} fill="#140b18" stroke={C.red} strokeWidth={3.5} />
                {/* 1% Gold Sliver */}
                <rect x={-680} y={-72} width={18} height={144} rx={8} fill={C.gold} style={{ filter: svgGlow(C.gold, 10) }} />
                {/* 99% Crimson Missing Span */}
                <rect
                  x={-656}
                  y={-66}
                  width={1330 * missingFill}
                  height={132}
                  rx={12}
                  fill={C.red}
                  fillOpacity={0.26}
                />
                <text
                  x={15}
                  y={16}
                  textAnchor="middle"
                  fontFamily={MONO}
                  fontSize={44}
                  fontWeight={900}
                  fill={C.red}
                  opacity={missingAlpha}
                >
                  MISSING: 929.2 MeV (99%)
                </text>
              </g>
            </g>
          )}

          <FactModelPill kind="fact" x={235} y={165} alpha={1} />
        </svg>

        <MinimalLabel
          text={stage3cIn > 0.5 ? "ONLY 1% FROM THE HIGGS FIELD" : "THE PROTON MASS LEDGER"}
          color={stage3cIn > 0.5 ? C.red : C.cyan}
          x={960}
          y={48}
          size={36}
          delay={fMassLedger}
        />
      </StageBeat>

      {/* ===================== BEAT 4: QCD, Gluons, 15-Ton Bungee Cord & Pair Snap (123s..178s) ===================== */}
      <StageBeat frame={frame} from={fWelcomeQCD - 4} to={fTrapThree + 8} fade={10}>
        <svg width={1920} height={1080} viewBox="0 0 1920 1080">
          <defs>
            <linearGradient
              id="ch2_flux_cord"
              gradientUnits="userSpaceOnUse"
              x1={760}
              y1={645}
              x2={1220}
              y2={645}
            >
              <stop offset="0%" stopColor={C.cyan} />
              <stop offset="50%" stopColor={C.gold} />
              <stop offset="100%" stopColor={C.red} />
            </linearGradient>
          </defs>

          {/* Sub-phase 4a: Intro QCD & Massless Gluon Exchange */}
          {splitMagnetsAlpha < 0.96 && (
            <g opacity={1 - splitMagnetsAlpha}>
              <g transform="translate(960, 515)">
                <rect
                  x={-520}
                  y={-220}
                  width={1040}
                  height={440}
                  rx={24}
                  fill="#06122c"
                  stroke={C.green}
                  strokeWidth={3.5}
                  style={{ filter: svgGlow(C.green, 12) }}
                />
                {/* Two quarks trading spring-like gluon wave */}
                <circle cx={-280} cy={-25} r={42} fill="#08244f" stroke={C.cyan} strokeWidth={4} style={{ filter: svgGlow(C.cyan, 10) }} />
                <text x={-280} y={-15} textAnchor="middle" fontFamily={MONO} fontSize={28} fontWeight={900} fill={C.cyan}>u</text>

                <circle cx={280} cy={-25} r={42} fill="#291a08" stroke={C.gold} strokeWidth={4} style={{ filter: svgGlow(C.gold, 10) }} />
                <text x={280} y={-15} textAnchor="middle" fontFamily={MONO} fontSize={28} fontWeight={900} fill={C.gold}>d</text>

                {/* Animated helical gluon path */}
                <path
                  d={`M -230,-25 ${Array.from({ length: 12 })
                    .map((_, i) => {
                      const x = -230 + (i + 1) * 38;
                      const amp = i % 2 === 0 ? -36 : 36;
                      return `Q ${x - 19},${-25 + amp + Math.sin(frame * 0.2 + i) * 8} ${x},-25`;
                    })
                    .join(" ")}`}
                  fill="none"
                  stroke={C.green}
                  strokeWidth={5}
                  strokeDasharray="16 8"
                  strokeDashoffset={-gluonWaveShift}
                  style={{ filter: svgGlow(C.green, 8) }}
                />
                <BadgeBox
                  x={0}
                  y={95}
                  text={qcdSwapAlpha > 0.2 ? "GLUONS: STRICTLY ZERO REST MASS (m = 0)" : "QUANTUM CHROMODYNAMICS (QCD)"}
                  color={C.green}
                  fontSize={25}
                  alpha={1}
                />
              </g>
              <BadgeBox x={960} y={890} text="EXACTLY LIKE PHOTONS OF LIGHT: m = 0" color={C.cyan} fontSize={24} alpha={qcdSwapAlpha} />
            </g>
          )}

          {/* Sub-phase 4b: Top = Magnets Weaken (1/r^2), Bottom = 15-Ton Quark Flux Tube & Snap */}
          {splitMagnetsAlpha > 0.04 && (
            <g opacity={splitMagnetsAlpha}>
              {/* Top Panel: Magnets weaken as pulled apart */}
              <g transform="translate(960, 295)">
                <rect x={-720} y={-105} width={1440} height={210} rx={20} fill="#07122b" stroke={C.dim} strokeWidth={2.5} />
                <text x={-680} y={-58} textAnchor="start" fontFamily={MONO} fontSize={22} fontWeight={800} fill={C.dim}>
                  ORDINARY MAGNETS / ELECTRICITY: PULL APART -&gt; FORCE DROPS WEAKER
                </text>
                <rect x={-320 - stretchDist * 0.5} y={-10} width={88} height={52} rx={8} fill="#143264" stroke={C.cyan} strokeWidth={3} />
                <text x={-276 - stretchDist * 0.5} y={24} textAnchor="middle" fontFamily={MONO} fontSize={22} fontWeight={900} fill={C.white}>N</text>

                <rect x={230 + stretchDist * 0.5} y={-10} width={88} height={52} rx={8} fill="#3d1420" stroke={C.red} strokeWidth={3} />
                <text x={274 + stretchDist * 0.5} y={24} textAnchor="middle" fontFamily={MONO} fontSize={22} fontWeight={900} fill={C.white}>S</text>

                {/* Spreading weak dashed field lines */}
                {[-28, 0, 28].map((dy, i) => (
                  <path
                    key={i}
                    d={`M ${-225 - stretchDist * 0.5},${16 + dy * 0.4} Q 0,${16 + dy * 2.1} ${225 + stretchDist * 0.5},${16 + dy * 0.4}`}
                    fill="none"
                    stroke={C.cyan}
                    strokeOpacity={Math.max(0.18, 0.7 - stretchDist * 0.0018)}
                    strokeWidth={2}
                    strokeDasharray="6 8"
                  />
                ))}
                <SvgCross x={625} y={18} size={32} color={C.dim} alpha={1} />
              </g>

              {/* Bottom Panel: Tight Cosmic Bungee Cord (15 Metric Tons!) & Pair Snap */}
              <g transform="translate(960, 640)">
                <rect
                  x={-720}
                  y={-185}
                  width={1440}
                  height={375}
                  rx={22}
                  fill="#06122c"
                  stroke={snapP > 0.15 ? C.gold : C.green}
                  strokeWidth={3.5}
                  style={{ filter: svgGlow(snapP > 0.15 ? C.gold : C.green, 10) }}
                />
                <text x={-680} y={-135} textAnchor="start" fontFamily={MONO} fontSize={23} fontWeight={900} fill={C.green}>
                  QCD STRONG FORCE: TIGHT COSMIC BUNGEE CORD (CONSTANT TENSION!)
                </text>

                {snapP < 0.25 ? (
                  <g>
                    {/* Stretched flux tube glowing cylinder */}
                    <rect
                      x={-stretchDist}
                      y={-22}
                      width={stretchDist * 2}
                      height={44}
                      rx={22}
                      fill="url(#ch2_flux_cord)"
                      fillOpacity={0.82}
                      style={{ filter: svgGlow(C.gold, 14) }}
                    />
                    <circle cx={-stretchDist} cy={0} r={32} fill="#06224e" stroke={C.cyan} strokeWidth={4} />
                    <text x={-stretchDist} y={9} textAnchor="middle" fontFamily={MONO} fontSize={24} fontWeight={900} fill={C.cyan}>q</text>

                    <circle cx={stretchDist} cy={0} r={32} fill="#2e1808" stroke={C.gold} strokeWidth={4} />
                    <text x={stretchDist} y={9} textAnchor="middle" fontFamily={MONO} fontSize={24} fontWeight={900} fill={C.gold}>q</text>

                    {/* 15 Metric Tons Callout (~ 2 Elephants) */}
                    {tonsAlpha > 0.05 && (
                      <g opacity={tonsAlpha}>
                        <BadgeBox
                          x={0}
                          y={112}
                          text="TENSION: ~15 METRIC TONS (LIKE 2 ELEPHANTS ON 1 SPECK)"
                          color={C.gold}
                          fontSize={23}
                          alpha={1}
                        />
                      </g>
                    )}
                  </g>
                ) : (
                  /* Snapped cord creates a brand-new Quark-Antiquark pair! */
                  <g opacity={clamp01((snapP - 0.15) * 2.5)}>
                    {/* Left newly bound pair */}
                    <rect x={-520} y={-18} width={330} height={36} rx={18} fill={C.cyan} fillOpacity={0.65} />
                    <circle cx={-520} cy={0} r={42} fill="#06224e" stroke={C.cyan} strokeWidth={4} />
                    <text x={-520} y={8} textAnchor="middle" fontFamily={MONO} fontSize={24} fontWeight={900} fill={C.cyan}>q</text>
                    <circle cx={-190} cy={0} r={42} fill="#29123a" stroke={C.red} strokeWidth={4} />
                    <text x={-190} y={7} textAnchor="middle" fontFamily={MONO} fontSize={19} fontWeight={900} fill={C.red}>q-bar</text>

                    {/* Center energy snap flash */}
                    <circle cx={0} cy={0} r={42} fill={C.gold} fillOpacity={0.28} stroke={C.gold} strokeWidth={3} strokeDasharray="6 6" />
                    <text x={0} y={-58} textAnchor="middle" fontFamily={MONO} fontSize={22} fontWeight={900} fill={C.gold}>
                      E = m c<tspan baselineShift="super" fontSize={15}>2</tspan> SNAP!
                    </text>

                    {/* Right newly bound pair */}
                    <rect x={190} y={-18} width={330} height={36} rx={18} fill={C.gold} fillOpacity={0.65} />
                    <circle cx={190} cy={0} r={42} fill="#06224e" stroke={C.green} strokeWidth={4} />
                    <text x={190} y={7} textAnchor="middle" fontFamily={MONO} fontSize={19} fontWeight={900} fill={C.green}>new q</text>
                    <circle cx={520} cy={0} r={42} fill="#2e1808" stroke={C.gold} strokeWidth={4} />
                    <text x={520} y={8} textAnchor="middle" fontFamily={MONO} fontSize={24} fontWeight={900} fill={C.gold}>q</text>

                    <BadgeBox
                      x={0}
                      y={112}
                      text="SNAPS INTO A NEW QUARK-ANTIQUARK PAIR"
                      color={C.red}
                      fontSize={24}
                      alpha={1}
                    />
                  </g>
                )}
              </g>

              <BadgeBox
                x={960}
                y={940}
                text={snapP > 0.25 ? "NO QUARK CAN EVER ESCAPE ALONE (CONFINEMENT)" : "PULL HARDER -> STORED ENERGY RISES UNTIL IT SNAPS"}
                color={snapP > 0.25 ? C.gold : C.cyan}
                fontSize={24}
                icon={snapP > 0.25 ? "lock" : undefined}
                alpha={1}
              />
            </g>
          )}
        </svg>

        <MinimalLabel
          text={snapP > 0.25 ? "COLOR CONFINEMENT" : tonsAlpha > 0.2 ? "15 METRIC TONS OF TENSION" : "THE STRONG NUCLEAR FORCE"}
          sub={snapP > 0.25 ? "SNAP A GLUON CORD -> CREATE NEW QUARKS" : "MASSLESS GLUONS ACT LIKE A COSMIC BUNGEE CORD"}
          color={snapP > 0.25 ? C.red : C.green}
          x={960}
          y={48}
          size={36}
          delay={fWelcomeQCD}
        />
      </StageBeat>

      {/* ===================== BEAT 5: Uncertainty Cage, Gluon Storm & Mirror Box Match (178s..209s) ===================== */}
      <StageBeat frame={frame} from={fTrapThree - 4} to={fNotHandWaving + 8} fade={10}>
        <KineticIllustration
          src="originofmass/media/ch2-proton-cutaway.jpg"
          progress={ramp(frame, fTrapThree, fNotHandWaving, 0, 1)}
          zoomFrom={1.03}
          zoomTo={1.15}
          panXFrom={-10}
          panXTo={10}
          tintOpacity={0.38 + mirrorCompAlpha * 0.34}
        />
        <svg
          width={1920}
          height={1080}
          viewBox="0 0 1920 1080"
          style={{ position: "absolute", inset: 0 }}
        >
          {/* Active Proton Cage Centerpiece */}
          <g transform={`translate(${mirrorCompAlpha > 0.15 ? 1270 : 960}, 505)`}>
            <circle
              r={215 + trapPulse * 8}
              fill="#05112a"
              fillOpacity={0.78}
              stroke={C.cyan}
              strokeWidth={4.5}
              style={{ filter: svgGlow(C.cyan, 14) }}
            />
            <circle
              r={182}
              fill="none"
              stroke={C.gold}
              strokeWidth={2.5}
              strokeDasharray="12 10"
              transform={`rotate(${frame * 1.8})`}
            />

            {/* Swirling massless gluons + virtual pair storm */}
            {Array.from({ length: 10 }).map((_, i) => {
              const ang = ((frame * (2.6 + (i % 3) * 0.9) + i * 36) * Math.PI) / 180;
              const rad = 55 + ((i * 29) % 98);
              const px = Math.cos(ang) * rad;
              const py = Math.sin(ang) * rad;
              return (
                <circle
                  key={i}
                  cx={px}
                  cy={py}
                  r={5 + (i % 3) * 2.5}
                  fill={i % 2 === 0 ? C.green : C.gold}
                  fillOpacity={0.45 + 0.5 * stormIntensity}
                  style={{ filter: svgGlow(i % 2 === 0 ? C.green : C.gold, 8) }}
                />
              );
            })}

            {/* Whipping Near-Light-Speed Quarks */}
            {QUARK_BOUNCE.map((qb, idx) => {
              const qx = Math.sin(frame * 0.11 * qb.vx + idx) * 118;
              const qy = Math.cos(frame * 0.12 * qb.vy + idx) * 105;
              return (
                <g key={idx} transform={`translate(${qx}, ${qy})`}>
                  <line x1={-qx * 0.4} y1={-qy * 0.4} x2={0} y2={0} stroke={qb.color} strokeOpacity={0.55} strokeWidth={3} />
                  <circle r={17} fill={qb.color} style={{ filter: svgGlow(qb.color, 12) }} />
                  <text x={0} y={6} textAnchor="middle" fontFamily={MONO} fontSize={18} fontWeight={900} fill="#041022">
                    {qb.label}
                  </text>
                </g>
              );
            })}

            <BadgeBox x={0} y={265} text="CONFINED QUARK + GLUON STORM" color={C.cyan} fontSize={21} alpha={1} />
          </g>

          {/* Left Uncertainty Card -> transitions to Mirror Box Match */}
          {mirrorCompAlpha < 0.85 ? (
            <g opacity={1 - mirrorCompAlpha} transform="translate(360, 515)">
              <rect x={-270} y={-195} width={540} height={390} rx={20} fill="#06122c" fillOpacity={0.92} stroke={C.gold} strokeWidth={3} />
              <text x={0} y={-135} textAnchor="middle" fontFamily={MONO} fontSize={22} fontWeight={900} fill={C.gold}>
                HEISENBERG UNCERTAINTY
              </text>
              <text x={0} y={-60} textAnchor="middle" fontFamily={MONO} fontSize={32} fontWeight={900} fill={C.white}>
                Dx Dp &gt;= h / 4pi
              </text>
              <text x={0} y={10} textAnchor="middle" fontFamily={INTER} fontSize={24} fontWeight={700} fill={C.cyan}>
                TINY CAGE (&lt; 10<tspan baselineShift="super" fontSize={16}>-15</tspan> m)
              </text>
              <SvgArrow x1={0} y1={35} x2={0} y2={78} color={C.gold} width={4} head={12} />
              <text x={0} y={120} textAnchor="middle" fontFamily={MONO} fontSize={24} fontWeight={900} fill={C.red}>
                FORBIDS STANDING STILL!
              </text>
              <text x={0} y={158} textAnchor="middle" fontFamily={MONO} fontSize={20} fontWeight={700} fill={C.dim}>
                QUARKS WHIP AT v ~ c
              </text>
            </g>
          ) : (
            <g opacity={mirrorCompAlpha}>
              <g transform="translate(520, 505)">
                <rect x={-230} y={-180} width={460} height={360} rx={20} fill="#06122c" fillOpacity={0.94} stroke={C.gold} strokeWidth={3.5} />
                <polygon points="-140,-85 130,-45 95,110 -125,85" fill="none" stroke={C.cyan} strokeWidth={2.5} />
                <line x1={-125} y1={85} x2={130} y2={-45} stroke={C.gold} strokeWidth={2} />
                <BadgeBox x={0} y={245} text="EINSTEIN MIRROR BOX" color={C.gold} fontSize={21} alpha={1} />
              </g>
              <g transform="translate(895, 505)">
                <circle r={42} fill="#06122c" stroke={C.green} strokeWidth={3.5} style={{ filter: svgGlow(C.green, 10) }} />
                <text x={0} y={16} textAnchor="middle" fontFamily={MONO} fontSize={48} fontWeight={900} fill={C.green}>
                  =
                </text>
              </g>
            </g>
          )}

          <BadgeBox
            x={960}
            y={940}
            text={mirrorCompAlpha > 0.35 ? "LOCKED LIGHT-SPEED ENERGY -> 99% OF PROTON MASS" : "BOILING STORM OF GLUONS & VIRTUAL QUARK PAIRS"}
            color={C.gold}
            fontSize={24}
            alpha={ramp(frame, fUncertainty, fUncertainty + 18, 0.35, 1)}
          />
        </svg>

        <MinimalLabel
          text={mirrorCompAlpha > 0.45 ? "SAME PRINCIPLE AS THE MIRROR BOX" : "TRAPPED AT NEAR LIGHT SPEED"}
          sub={mirrorCompAlpha > 0.45 ? "STRONG FORCE LOCKS ENERGY INSIDE EVERY PROTON" : "UNCERTAINTY PRINCIPLE + BOILING GLUON STORM"}
          color={C.cyan}
          x={960}
          y={48}
          size={36}
          delay={fTrapThree}
        />
      </StageBeat>

      {/* ===================== BEAT 6: Lattice QCD Proof (2008 BMW & 2018 Proton Receipt) (209s..267s) ===================== */}
      <StageBeat frame={frame} from={fNotHandWaving - 4} to={fPause + 8} fade={10}>
        <svg width={1920} height={1080} viewBox="0 0 1920 1080">
          {/* Sub-phase 6a: 2008 BMW 4D Spacetime Lattice QCD Supercomputer Proof */}
          {receiptIn < 0.96 && (
            <g opacity={1 - receiptIn}>
              {/* 3D/4D Projected Wireframe Spacetime Cube */}
              <g transform={`translate(560, 520) rotate(${Math.sin(gridRot * 0.04) * 5})`}>
                {[-180, -90, 0, 90, 180].map((gx, i) => (
                  <g key={i}>
                    <line x1={gx} y1={-180} x2={gx + 75} y2={180} stroke={C.cyan} strokeOpacity={0.45} strokeWidth={2} />
                    <line x1={-180} y1={gx} x2={220} y2={gx - 35} stroke={C.green} strokeOpacity={0.38} strokeWidth={2} />
                  </g>
                ))}
                {/* Glowing lattice nodes */}
                {[-90, 0, 90].map((nx) =>
                  [-90, 0, 90].map((ny) => (
                    <circle
                      key={`${nx}_${ny}`}
                      cx={nx + ny * 0.18}
                      cy={ny - nx * 0.08}
                      r={8}
                      fill={C.cyan}
                      style={{ filter: svgGlow(C.cyan, 8) }}
                    />
                  )),
                )}
                <text x={20} y={245} textAnchor="middle" fontFamily={MONO} fontSize={23} fontWeight={900} fill={C.cyan}>
                  4D SPACETIME LATTICE GRID
                </text>
              </g>

              {/* Right Proof Result Card */}
              <g transform="translate(1320, 515)">
                <rect
                  x={-410}
                  y={-230}
                  width={820}
                  height={460}
                  rx={22}
                  fill="#06122c"
                  stroke={C.green}
                  strokeWidth={3.5}
                  style={{ filter: svgGlow(C.green, 10) }}
                />
                <text x={0} y={-165} textAnchor="middle" fontFamily={MONO} fontSize={23} fontWeight={900} fill={C.gold}>
                  2008 BMW COLLABORATION (LATTICE QCD)
                </text>
                <text x={0} y={-95} textAnchor="middle" fontFamily={INTER} fontSize={25} fontWeight={700} fill={C.white}>
                  SOLVED QCD EQUATIONS FROM SCRATCH
                </text>

                <g opacity={exactMatchAlpha}>
                  <rect x={-320} y={-35} width={640} height={155} rx={16} fill="#081e3f" stroke={C.cyan} strokeWidth={2.5} />
                  <text x={0} y={22} textAnchor="middle" fontFamily={MONO} fontSize={44} fontWeight={900} fill={C.green}>
                    OUTPUT: 938 MeV
                  </text>
                  <text x={0} y={76} textAnchor="middle" fontFamily={MONO} fontSize={24} fontWeight={800} fill={C.cyan}>
                    MATCHES REAL PROTON MASS TO ~2%
                  </text>
                </g>

                <g transform="translate(0, 175)" opacity={exactMatchAlpha}>
                  <SvgCheck x={-268} y={-8} size={26} color={C.green} alpha={1} />
                  <text x={22} y={0} textAnchor="middle" fontFamily={MONO} fontSize={22} fontWeight={800} fill={C.green}>
                    VERIFIED FIRST-PRINCIPLES CALCULATION
                  </text>
                </g>
              </g>

              <FactModelPill kind="experiment" x={235} y={175} alpha={1} />
            </g>
          )}

          {/* Sub-phase 6b: 2018 Lattice QCD Itemized Proton Receipt + Chiral Limit m_q -> 0 */}
          {receiptIn > 0.04 && (
            <g opacity={receiptIn}>
              <g transform="translate(960, 505)">
                <rect
                  x={-720}
                  y={-285}
                  width={1440}
                  height={575}
                  rx={24}
                  fill="#06122c"
                  stroke={zeroLimitP > 0.2 ? C.gold : C.cyan}
                  strokeWidth={3.5}
                  style={{ filter: svgGlow(zeroLimitP > 0.2 ? C.gold : C.cyan, 10) }}
                />
                <text x={-660} y={-222} textAnchor="start" fontFamily={MONO} fontSize={25} fontWeight={900} fill={C.gold}>
                  2018 LATTICE QCD RECEIPT: WHAT MAKES UP 1 PROTON?
                </text>

                {RECEIPT_ROWS.map((row, idx) => {
                  const y = -135 + idx * 102;
                  const a = rowAlphas[idx];
                  const barMaxW = 540;
                  const dialedPct = idx === 3 && zeroLimitP > 0.05 ? Math.max(0, row.pct * (1 - zeroLimitP)) : row.pct;
                  return (
                    <g key={row.label} transform={`translate(0, ${y})`} opacity={a}>
                      <text x={-660} y={8} textAnchor="start" fontFamily={MONO} fontSize={23} fontWeight={800} fill={C.white}>
                        {row.label}
                      </text>
                      <text x={-660} y={36} textAnchor="start" fontFamily={MONO} fontSize={17} fontWeight={700} fill={C.dim}>
                        {row.tag}
                      </text>

                      {/* Progress track */}
                      <rect x={-105} y={-14} width={barMaxW} height={36} rx={8} fill="#0c1d42" stroke="#244785" strokeWidth={1.5} />
                      <rect
                        x={-105}
                        y={-14}
                        width={a > 0.02 ? Math.max(4, (dialedPct / 40) * barMaxW * a) : 0}
                        height={36}
                        rx={8}
                        fill={row.color}
                      />

                      <text x={475} y={12} textAnchor="start" fontFamily={MONO} fontSize={30} fontWeight={900} fill={row.color}>
                        {idx === 3 && zeroLimitP > 0.5 ? "0%" : `${row.pct}%`}
                      </text>
                    </g>
                  );
                })}
              </g>

              {/* Bottom Highlight Banner appears strictly at fDialZero */}
              <BadgeBox
                x={960}
                y={925}
                text="CHIRAL LIMIT (m_q = 0): PROTON STILL KEEPS > 90% OF ITS MASS"
                color={C.green}
                fontSize={24}
                alpha={zeroLimitP}
              />
            </g>
          )}
        </svg>

        <MinimalLabel
          text={receiptIn > 0.5 ? "THE PROTON'S ITEMIZED RECEIPT" : "LATTICE QCD SUPERCOMPUTER PROOF"}
          sub={zeroLimitP > 0.35 ? "SET QUARK MASSES TO ZERO -> > 90% WEIGHT REMAINS" : "2008 BMW MASS + 2018 ENERGY DECOMPOSITION"}
          color={receiptIn > 0.5 ? C.gold : C.green}
          x={960}
          y={48}
          size={36}
          delay={fNotHandWaving}
        />
      </StageBeat>

      {/* ===================== BEAT 7: Frozen Motion Everyday Matter + Mid-Video Like CTA (267s..end) ===================== */}
      <StageBeat frame={frame} from={fPause - 4} to={cue.len} fade={10}>
        <KineticIllustration
          src="originofmass/media/ch0-proton-storm.jpg"
          progress={ramp(frame, fPause, cue.len, 0, 1)}
          zoomFrom={1.04}
          zoomTo={1.16}
          tintOpacity={0.42}
        />
        <svg
          width={1920}
          height={1080}
          viewBox="0 0 1920 1080"
          style={{ position: "absolute", inset: 0 }}
        >
          {/* Three Everyday Matter Cards: Chair, Ground, Beating Heart */}
          {[
            { x: 380, title: "YOUR CHAIR", sub: "99% CONFINED GLUONS" },
            { x: 960, title: "SOLID GROUND", sub: "FROZEN LIGHT-SPEED MOTION" },
            { x: 1540, title: "BEATING HEART", sub: "SUBATOMIC ENERGY CAGES" },
          ].map((card, idx) => (
            <g key={card.title} transform={`translate(${card.x}, 360)`} opacity={ramp(frame, fPause + idx * 30, fPause + idx * 30 + 18, 0, 1)}>
              <rect
                x={-225}
                y={-95}
                width={450}
                height={190}
                rx={20}
                fill="#06122c"
                fillOpacity={0.88}
                stroke={idx === 2 ? C.red : C.cyan}
                strokeWidth={3}
                style={{ filter: svgGlow(idx === 2 ? C.red : C.cyan, 10) }}
              />
              {idx === 0 && (
                <path d="M -24,-64 L -24,-22 L 24,-22 M 24,-22 L 24,6 M -24,-22 L -24,6" fill="none" stroke={C.cyan} strokeWidth={5} strokeLinecap="round" />
              )}
              {idx === 1 && (
                <g>
                  <circle cx={0} cy={-28} r={24} fill="none" stroke={C.green} strokeWidth={4} />
                  <line x1={-40} y1={6} x2={40} y2={6} stroke={C.gold} strokeWidth={4} strokeLinecap="round" />
                </g>
              )}
              {idx === 2 && (
                <g transform={`translate(0, -10) scale(${heartBeat})`}>
                  <path
                    d="M 0,14 L -26,-14 C -40,-28 -20,-50 0,-30 C 20,-50 40,-28 26,-14 Z"
                    fill={C.red}
                    fillOpacity={0.85}
                    stroke={C.gold}
                    strokeWidth={3}
                  />
                </g>
              )}
              <text x={0} y={42} textAnchor="middle" fontFamily={MONO} fontSize={23} fontWeight={900} fill={C.white}>
                {card.title}
              </text>
              <text x={0} y={74} textAnchor="middle" fontFamily={MONO} fontSize={17} fontWeight={700} fill={C.gold}>
                {card.sub}
              </text>
            </g>
          ))}

          {/* Central Hero Revelation Card */}
          <g transform="translate(960, 685)" opacity={frozenAlpha}>
            <rect
              x={-580}
              y={-105}
              width={1160}
              height={210}
              rx={24}
              fill="#050e24"
              fillOpacity={0.94}
              stroke={C.gold}
              strokeWidth={4}
              style={{ filter: svgGlow(C.gold, 14) }}
            />
            <text x={0} y={-22} textAnchor="middle" fontFamily={MONO} fontSize={44} fontWeight={900} fill={C.white}>
              SOLID MATTER = <tspan fill={C.gold}>FROZEN MOTION</tspan>
            </text>
            <text x={0} y={42} textAnchor="middle" fontFamily={INTER} fontSize={27} fontWeight={700} fill={C.cyan}>
              99% OF YOUR MASS IS MASSLESS ENERGY LOCKED IN SUBATOMIC CAGES
            </text>
          </g>
        </svg>

        <MinimalLabel
          text="SOLID MATTER IS FROZEN MOTION"
          sub="MASSLESS ENERGY LOCKED AT THE SPEED OF LIGHT"
          color={C.gold}
          x={960}
          y={48}
          size={36}
          delay={fPause}
        />

        <LikePromptToast at={fHitLike} dur={240} label="Hit Like!" />
      </StageBeat>
    </AbsoluteFill>
  );
};
