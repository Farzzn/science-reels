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

const cue = makeOomCue("ch3");

const NORMAL_FIELDS = [
  { label: "ELECTRIC FIELD", val: "0.0", color: C.cyan },
  { label: "QUARK FIELD", val: "0.0", color: C.green },
  { label: "ELECTRON FIELD", val: "0.0", color: C.dim },
];

const THEORISTS_1964 = [
  "ROBERT BROUT",
  "FRANCOIS ENGLERT",
  "PETER HIGGS",
  "+ GURALNIK, HAGEN, KIBBLE",
];

const easeOutCubic = (t: number) => 1 - Math.pow(1 - t, 3);

export const Chapter3HiggsOcean: React.FC = () => {
  const frame = useCurrentFrame();

  // Strictly monotonic cue anchors mapped to ch3 words.json
  const fGiantQ = Math.max(8, cue("giant question", -0.25));
  const fCelebrate = Math.max(fGiantQ + 90, cue("celebrate", -0.25));
  const fJuly2012 = Math.max(fCelebrate + 45, cue("July of two thousand twelve", -0.2));
  const fQ1 = Math.max(fJuly2012 + 80, cue("What is the Higgs boson", -0.25));
  const fQ2 = Math.max(fQ1 + 35, cue("how does the Higgs field", -0.25));

  const fThrowOut = Math.max(fQ2 + 80, cue("throw out", -0.25));
  const fMolasses = Math.max(fThrowOut + 65, cue("cosmic molasses", -0.3));
  const fWince = Math.max(fMolasses + 180, cue("why physicists wince", -0.25));
  const fSyrupDrag = Math.max(fWince + 40, cue("Syrup creates friction", -0.2));
  const fHockeyPuck = Math.max(fSyrupDrag + 40, cue("hockey puck", -0.2));
  const fNewton1 = Math.max(fHockeyPuck + 70, cue("real empty space", -0.25));
  const fCoastsForever = Math.max(fNewton1 + 120, cue("coasts forever", -0.25));
  const fNotDrag = Math.max(fCoastsForever + 120, cue("cannot be sticky drag", -0.25));

  const fSeparateTwo = Math.max(fNotDrag + 45, cue("separate two things", -0.25));
  const fAndBoson = Math.max(fSeparateTwo + 90, cue("and the Higgs boson", -0.25));
  const fQFT = Math.max(fAndBoson + 40, cue("quantum field theory", -0.25));
  const fStrictZero = Math.max(fQFT + 180, cue("Empty space normally", -0.25));
  const fLoneRebel = Math.max(fStrictZero + 120, cue("lone cosmic rebel", -0.25));
  const fBigBangCool = Math.max(fLoneRebel + 70, cue("after the Big Bang", -0.25));
  const fNonZeroVal = Math.max(fBigBangCool + 70, cue("snapped into a permanent", -0.25));
  const fGeV246 = Math.max(fNonZeroVal + 45, cue("roughly two hundred", -0.25));

  const fCalmOcean = Math.max(fGeV246 + 90, cue("perfectly calm ocean", -0.3));
  const fGalaxies = Math.max(fCalmOcean + 120, cue("distant galaxies", -0.2));
  const fThisRoom = Math.max(fGalaxies + 30, cue("this room", -0.2));
  const fYourAtoms = Math.max(fThisRoom + 25, cue("your atoms", -0.2));
  const fWhatThen = Math.max(fYourAtoms + 80, cue("What, then", -0.2));
  const fNotMarble = Math.max(fWhatThen + 40, cue("microscopic marble", -0.25));
  const fViolentSplash = Math.max(fNotMarble + 80, cue("violent splash", -0.3));
  const fTheorists1964 = Math.max(fViolentSplash + 80, cue("nineteen sixty-four", -0.25));

  const fCERN27 = Math.max(fTheorists1964 + 180, cue("Large Hadron Collider", -0.35));
  const fSmashHeadOn = Math.max(fCERN27 + 90, cue("smash head-on", -0.25));
  const fSpeed99 = Math.max(fSmashHeadOn + 35, cue("of light speed", -1.1));
  const fKnockRipple = Math.max(fSpeed99 + 60, cue("knock a ripple loose", -0.25));
  const fJulyFourth = Math.max(fKnockRipple + 45, cue("July fourth", -0.25));
  const fAtlasCms = Math.max(fJulyFourth + 50, cue("ATLAS and CMS", -0.25));
  const fMass125 = Math.max(fAtlasCms + 50, cue("one hundred twenty-five", -0.25));
  const fNobel = Math.max(fMass125 + 90, cue("Nobel Prize", -0.3));

  const fDissolves = Math.max(fNobel + 35, cue("ripple dissolves", -0.25));
  const fHardProof = Math.max(fDissolves + 110, cue("hard experimental proof", -0.3));

  // Beat 1 progress: Giant ? -> Higgs Boson Found (retires cleanly) -> Q1 fullscreen -> Q1 + Q2
  const qIntroOut = 1 - ramp(frame, fCelebrate - 8, fCelebrate + 4, 0, 1);
  const foundIn = ramp(frame, fCelebrate - 2, fCelebrate + 12, 0, 1);
  const foundOut = 1 - ramp(frame, fQ1 - 6, fQ1 + 4, 0, 1);
  const foundAlpha = foundIn * foundOut;
  const julySubAlpha = ramp(frame, fJuly2012, fJuly2012 + 16, 0, 1);
  const pulseRing = 48 + ((frame * 2.4) % 96);
  const q1Alpha = ramp(frame, fQ1 - 2, fQ1 + 10, 0, 1);
  const q2Shift = easeOutCubic(ramp(frame, fQ2, fQ2 + 16, 0, 1));
  const q2Alpha = ramp(frame, fQ2, fQ2 + 14, 0, 1);

  // Beat 2 progress: Molasses track alone -> Wince / Puck at 10:39 -> Newton glides in below
  const throwHeadAlpha = ramp(frame, fThrowOut, fThrowOut + 14, 0, 1);
  const molassesIn = ramp(frame, fMolasses - 4, fMolasses + 10, 0, 1);
  const newtonShift = easeOutCubic(ramp(frame, fNewton1, fNewton1 + 18, 0, 1));
  const winceIn = ramp(frame, fWince - 2, fWince + 12, 0, 1);
  const winceAlpha = winceIn * (1 - ramp(frame, fNewton1 - 8, fNewton1 + 4, 0, 1));
  const frictionAlpha = ramp(frame, fSyrupDrag - 2, fSyrupDrag + 12, 0, 1);
  const puckIn = ramp(frame, fHockeyPuck - 2, fHockeyPuck + 8, 0, 1);
  const puckMove = easeOutCubic(ramp(frame, fHockeyPuck, fHockeyPuck + 50, 0, 1));
  const puckX = -480 + puckMove * 640;
  const syrupDrift = ((Math.max(0, frame - fMolasses) * 2.5) % 880) - 440;
  const newtonAlpha = ramp(frame, fNewton1, fNewton1 + 16, 0, 1);
  const coastsAlpha = ramp(frame, fCoastsForever, fCoastsForever + 16, 0, 1);
  const asteroidX = -520 + ((Math.max(0, frame - fNewton1) * 9.5) % 1040);
  const notDragAlpha = ramp(frame, fNotDrag, fNotDrag + 16, 0, 1);

  // Beat 3 progress: 3A (Field slides left -> Boson enters right) -> 3B (Zero meters) -> 3C (246 GeV W-curve)
  const stage3aOut = 1 - ramp(frame, fStrictZero - 8, fStrictZero + 6, 0, 1);
  const splitFields = easeOutCubic(ramp(frame, fAndBoson, fAndBoson + 18, 0, 1));
  const bosonAlpha = ramp(frame, fAndBoson, fAndBoson + 14, 0, 1);
  const qftRippleAlpha = ramp(frame, fQFT, fQFT + 16, 0, 1);
  const stage3bIn = ramp(frame, fStrictZero - 2, fStrictZero + 12, 0, 1);
  const stage3bOut = 1 - ramp(frame, fLoneRebel - 8, fLoneRebel + 6, 0, 1);
  const stage3bAlpha = stage3bIn * stage3bOut;
  const stage3cIn = ramp(frame, fLoneRebel - 2, fLoneRebel + 14, 0, 1);
  const bigBangAlpha = ramp(frame, fBigBangCool, fBigBangCool + 16, 0, 1);
  const rollP = easeOutCubic(ramp(frame, fNonZeroVal, Math.max(fNonZeroVal + 20, fGeV246 + 10), 0, 1));
  const gevLocked = ramp(frame, fGeV246, fGeV246 + 16, 0, 1);

  // Beat 4 progress: Calm ocean + sequential scope pills -> Not Marble -> Violent Splash -> 1964 Theorists
  const waveShift = frame * 0.09;
  const locFadeOut = 1 - ramp(frame, fWhatThen - 8, fWhatThen + 6, 0, 1);
  const locAlphas = [
    ramp(frame, fGalaxies, fGalaxies + 12, 0, 1) * locFadeOut,
    ramp(frame, fThisRoom, fThisRoom + 12, 0, 1) * locFadeOut,
    ramp(frame, fYourAtoms, fYourAtoms + 12, 0, 1) * locFadeOut,
  ];
  const notMarbleIn = ramp(frame, fNotMarble - 2, fNotMarble + 12, 0, 1);
  const notMarbleOut = 1 - ramp(frame, fViolentSplash - 8, fViolentSplash + 4, 0, 1);
  const notMarbleAlpha = notMarbleIn * notMarbleOut;
  const splashAlpha = ramp(frame, fViolentSplash - 2, fViolentSplash + 14, 0, 1);
  const splashRingR = 30 + ((Math.max(0, frame - fViolentSplash) * 4.5) % 165);
  const theoristsAlpha = ramp(frame, fTheorists1964 - 2, fTheorists1964 + 14, 0, 1);

  // Beat 5 progress: 27-km LHC -> 125.25 GeV Bump -> Nobel
  const beamAngle = frame * 4.8;
  const speed99Alpha = ramp(frame, fSpeed99, fSpeed99 + 14, 0, 1);
  const impactGlow = ramp(frame, fSmashHeadOn, fKnockRipple + 14, 0, 1);
  const rippleBurstR = 16 + ((Math.max(0, frame - fKnockRipple) * 5.2) % 135);
  const spectrumAlpha = ramp(frame, fJulyFourth - 4, fJulyFourth + 12, 0, 1);
  const atlasCurveAlpha = ramp(frame, fAtlasCms, fAtlasCms + 14, 0, 1);
  const peakRaise = easeOutCubic(ramp(frame, fMass125 - 6, fMass125 + 16, 0, 1));
  const gev125Alpha = ramp(frame, fMass125, fMass125 + 14, 0, 1);
  const nobelAlpha = ramp(frame, fNobel, fNobel + 16, 0, 1);

  // Beat 6 progress: 10^-22 s dissolve -> Hard Proof
  const decayExpand = ramp(frame, fDissolves, fDissolves + 55, 0, 1);
  const proofAlpha = ramp(frame, fHardProof - 2, fHardProof + 14, 0, 1);

  return (
    <AbsoluteFill>
      {/* ===================== BEAT 1: Giant Question -> Higgs Found (retires) -> Q1 & Q2 Sequential ===================== */}
      <StageBeat frame={frame} from={0} to={fThrowOut + 8} fade={10}>
        <KineticIllustration
          src="originofmass/media/ch0-cern-collider.jpg"
          progress={ramp(frame, 0, fThrowOut, 0, 1)}
          zoomFrom={1.03}
          zoomTo={1.12}
          tintOpacity={0.68}
        />
        <svg
          width={1920}
          height={1080}
          viewBox="0 0 1920 1080"
          style={{ position: "absolute", inset: 0 }}
        >
          {/* Intro beacon (retires cleanly when World Cup celebration begins) */}
          {qIntroOut > 0.02 && (
            <g transform="translate(960, 520)" opacity={qIntroOut}>
              <circle r={115} fill="#06122c" fillOpacity={0.9} stroke={C.gold} strokeWidth={3.5} style={{ filter: svgGlow(C.gold, 14) }} />
              <text x={0} y={32} textAnchor="middle" fontFamily={MONO} fontSize={96} fontWeight={900} fill={C.gold}>
                ?
              </text>
              <BadgeBox x={0} y={185} text="THE GIANT QUESTION" color={C.cyan} fontSize={26} alpha={1} />
            </g>
          )}

          {/* HIGGS BOSON FOUND! centered celebration card -> completely invisible once fQ1 starts */}
          {foundAlpha > 0.02 && (
            <g transform="translate(960, 535)" opacity={foundAlpha}>
              <circle cx={0} cy={0} r={pulseRing * 2.8} fill="none" stroke={C.gold} strokeOpacity={0.18} strokeWidth={3} />
              <rect
                x={-480}
                y={-155}
                width={960}
                height={310}
                rx={26}
                fill="#061128"
                fillOpacity={0.95}
                stroke={C.gold}
                strokeWidth={4}
                style={{ filter: svgGlow(C.gold, 16) }}
              />
              <text x={0} y={-55} textAnchor="middle" fontFamily={MONO} fontSize={25} fontWeight={900} fill={C.gold} opacity={julySubAlpha}>
                JULY 4, 2012 - CERN ANNOUNCEMENT
              </text>
              <text x={0} y={24} textAnchor="middle" fontFamily={MONO} fontSize={54} fontWeight={900} fill={C.white}>
                HIGGS BOSON FOUND!
              </text>
              <text x={0} y={96} textAnchor="middle" fontFamily={INTER} fontSize={26} fontWeight={700} fill={C.cyan}>
                WHY DID 1% CAUSE SUCH A CELEBRATION?
              </text>
            </g>
          )}

          {/* Question 1 enters fullscreen at y=540, then smoothly glides up to y=385 as Question 2 enters below */}
          {q1Alpha > 0.02 && (
            <g
              transform={`translate(960, ${(540 - q2Shift * 155).toFixed(1)}) scale(${(0.95 + q1Alpha * 0.05).toFixed(3)})`}
              opacity={q1Alpha}
            >
              <rect
                x={-680}
                y={-115}
                width={1360}
                height={230}
                rx={24}
                fill="#06122c"
                fillOpacity={0.95}
                stroke={C.gold}
                strokeWidth={4}
                style={{ filter: svgGlow(C.gold, 14) }}
              />
              <text x={0} y={-34} textAnchor="middle" fontFamily={MONO} fontSize={27} fontWeight={900} fill={C.gold}>
                QUESTION 1
              </text>
              <text x={0} y={40} textAnchor="middle" fontFamily={INTER} fontSize={44} fontWeight={900} fill={C.white}>
                WHAT IS THE HIGGS BOSON?
              </text>
            </g>
          )}

          {/* Question 2 glides smoothly into place cleanly below Question 1 */}
          {q2Alpha > 0.02 && (
            <g
              transform={`translate(960, ${(745 - q2Shift * 70).toFixed(1)})`}
              opacity={q2Alpha}
            >
              <rect
                x={-680}
                y={-115}
                width={1360}
                height={230}
                rx={24}
                fill="#06122c"
                fillOpacity={0.95}
                stroke={C.cyan}
                strokeWidth={4}
                style={{ filter: svgGlow(C.cyan, 14) }}
              />
              <text x={0} y={-34} textAnchor="middle" fontFamily={MONO} fontSize={27} fontWeight={900} fill={C.cyan}>
                QUESTION 2
              </text>
              <text x={0} y={40} textAnchor="middle" fontFamily={INTER} fontSize={44} fontWeight={900} fill={C.white}>
                HOW DOES THE FIELD MAKE MASS?
              </text>
            </g>
          )}
        </svg>
      </StageBeat>

      {/* ===================== BEAT 2: Molasses Myth -> Wince on Cue -> Empty Space Coasting ===================== */}
      <StageBeat frame={frame} from={fThrowOut - 4} to={fSeparateTwo + 8} fade={10}>
        <svg width={1920} height={1080} viewBox="0 0 1920 1080">
          <defs>
            <linearGradient
              id="ch3_molasses_grad"
              gradientUnits="userSpaceOnUse"
              x1={-640}
              y1={0}
              x2={540}
              y2={0}
            >
              <stop offset="0%" stopColor="#6b3808" stopOpacity={0.85} />
              <stop offset="50%" stopColor="#9e540a" stopOpacity={0.94} />
              <stop offset="100%" stopColor="#522604" stopOpacity={0.85} />
            </linearGradient>
          </defs>

          {/* Cosmic Molasses Lane: centered at y=540 before Newton, glides smoothly up to y=345 at fNewton1 */}
          <g
            transform={`translate(960, ${(540 - newtonShift * 195).toFixed(1)})`}
            opacity={molassesIn * (1 - newtonShift * 0.56)}
          >
            <rect
              x={-720}
              y={-130}
              width={1440}
              height={255}
              rx={22}
              fill="#190c14"
              stroke={C.red}
              strokeWidth={3.5}
              style={{ filter: svgGlow(C.red, 10) }}
            />
            <text x={-670} y={-78} textAnchor="start" fontFamily={MONO} fontSize={24} fontWeight={900} fill={C.red}>
              POP-SCIENCE MYTH: &quot;COSMIC MOLASSES / STICKY SYRUP&quot;
            </text>

            <rect x={-640} y={-28} width={1180} height={82} rx={18} fill="url(#ch3_molasses_grad)" stroke="#d97706" strokeWidth={2.5} />

            {/* Before Hockey Puck spoken: quiet syrup droplets floating inside goo */}
            {puckIn < 0.5 && (
              <circle
                cx={syrupDrift}
                cy={13}
                r={14}
                fill="#fbbf24"
                fillOpacity={0.75}
                style={{ filter: svgGlow(C.gold, 8) }}
              />
            )}

            {/* Hockey puck deceleration appears strictly at fHockeyPuck */}
            {puckIn > 0.02 && (
              <g transform={`translate(${puckX.toFixed(1)}, 13)`} opacity={puckIn}>
                <SvgArrow x1={-65} y1={0} x2={-145} y2={0} color={C.red} width={4.5} head={12} />
                <ellipse cx={0} cy={0} rx={42} ry={22} fill="#182238" stroke={C.white} strokeWidth={3} />
                <ellipse cx={0} cy={-5} rx={42} ry={16} fill="#28385a" stroke={C.cyan} strokeWidth={2} />
              </g>
            )}

            {/* Friction caption strictly at fSyrupDrag (never before!) */}
            <text
              x={-40}
              y={94}
              textAnchor="middle"
              fontFamily={MONO}
              fontSize={22}
              fontWeight={900}
              fill={C.gold}
              opacity={frictionAlpha}
            >
              SYRUP CREATES FRICTION -&gt; PUCK SLOWS DOWN &amp; STOPS
            </text>

            <SvgCross x={630} y={13} size={42} color={C.red} alpha={puckIn} />
          </g>

          {/* WHY PHYSICISTS WINCE callout: strictly invisible until fWince (10:37.9), retires cleanly before fNewton1 */}
          {winceAlpha > 0.02 && (
            <g transform="translate(960, 775)" opacity={winceAlpha}>
              <rect x={-640} y={-74} width={1280} height={148} rx={22} fill="#081229" stroke={C.gold} strokeWidth={3.5} style={{ filter: svgGlow(C.gold, 10) }} />
              <text x={0} y={-12} textAnchor="middle" fontFamily={MONO} fontSize={28} fontWeight={900} fill={C.gold}>
                WHY PHYSICISTS WINCE AT THAT ANALOGY:
              </text>
              <text x={0} y={36} textAnchor="middle" fontFamily={INTER} fontSize={26} fontWeight={700} fill={C.white}>
                {frictionAlpha > 0.4 ? "STICKY SYRUP SLOWS EVERYTHING TO A HALT" : "MOVING OBJECTS WOULD CONSTANTLY GRIND TO A STOP"}
              </text>
            </g>
          )}

          {/* Real Empty Space (Newton's First Law) enters strictly at fNewton1 below Molasses */}
          {newtonAlpha > 0.02 && (
            <g transform={`translate(960, ${(740 - newtonShift * 65).toFixed(1)})`} opacity={newtonAlpha}>
              <rect
                x={-720}
                y={-130}
                width={1440}
                height={255}
                rx={22}
                fill="#06162a"
                stroke={C.green}
                strokeWidth={3.5}
                style={{ filter: svgGlow(C.green, 10) }}
              />
              <text x={-670} y={-78} textAnchor="start" fontFamily={MONO} fontSize={24} fontWeight={900} fill={C.green}>
                REAL EMPTY SPACE (NEWTON&apos;S FIRST LAW)
              </text>

              <rect x={-640} y={-28} width={1180} height={82} rx={18} fill="#081a3c" stroke="#225291" strokeWidth={2} />
              <line x1={-600} y1={13} x2={500} y2={13} stroke={C.cyan} strokeOpacity={0.35} strokeWidth={2} strokeDasharray="10 10" />

              <g transform={`translate(${asteroidX.toFixed(1)}, 13)`}>
                <line x1={-125} y1={-12} x2={-40} y2={-12} stroke={C.cyan} strokeOpacity={0.75} strokeWidth={3} strokeLinecap="round" />
                <line x1={-155} y1={12} x2={-40} y2={12} stroke={C.green} strokeOpacity={0.75} strokeWidth={3} strokeLinecap="round" />
                <circle r={24} fill="#0e305e" stroke={C.cyan} strokeWidth={4} style={{ filter: svgGlow(C.cyan, 10) }} />
                <circle r={8} fill={C.white} />
              </g>

              <text x={-40} y={94} textAnchor="middle" fontFamily={MONO} fontSize={22} fontWeight={900} fill={C.green} opacity={coastsAlpha}>
                ASTEROIDS &amp; ELECTRONS COAST AT CONSTANT SPEED FOREVER!
              </text>

              <SvgCheck x={630} y={13} size={42} color={C.green} alpha={1} />
            </g>
          )}

          <BadgeBox
            x={960}
            y={915}
            text="HIGGS FIELD IS NOT STICKY DRAG"
            color={C.green}
            fontSize={25}
            alpha={notDragAlpha}
          />
        </svg>

        <MinimalLabel
          text={newtonAlpha > 0.4 ? "SPACE HAS ZERO FRICTION" : "THROW OUT COSMIC MOLASSES"}
          color={newtonAlpha > 0.4 ? C.green : C.red}
          x={960}
          y={48}
          size={36}
          delay={fThrowOut}
        />
        <span style={{ opacity: throwHeadAlpha, position: "absolute", width: 0, height: 0 }} />
      </StageBeat>

      {/* ===================== BEAT 3: Field -> + Boson -> Zero Meters -> 246 GeV Mexican-Hat Rebel ===================== */}
      <StageBeat frame={frame} from={fSeparateTwo - 4} to={fCalmOcean + 8} fade={10}>
        <svg width={1920} height={1080} viewBox="0 0 1920 1080">
          {/* Sub-phase 3A: Higgs Field centered first -> slides left cleanly as Boson enters right */}
          {stage3aOut > 0.02 && (
            <g opacity={stage3aOut}>
              <g transform={`translate(${(960 - splitFields * 460).toFixed(1)}, 535)`}>
                <rect x={-360} y={-195} width={720} height={390} rx={24} fill="#06122c" stroke={C.cyan} strokeWidth={3.5} style={{ filter: svgGlow(C.cyan, 12) }} />
                <text x={0} y={-128} textAnchor="middle" fontFamily={MONO} fontSize={27} fontWeight={900} fill={C.cyan}>
                  1. THE HIGGS FIELD
                </text>
                {[-200, -100, 0, 100, 200].map((gx, i) => (
                  <line key={i} x1={gx} y1={-60} x2={gx + 25} y2={65} stroke={C.cyan} strokeOpacity={0.35} strokeWidth={2} />
                ))}
                {[-30, 0, 30].map((gy, i) => (
                  <line key={i} x1={-240} y1={gy} x2={240} y2={gy} stroke={C.cyan} strokeOpacity={0.35} strokeWidth={2} />
                ))}
                <text x={0} y={135} textAnchor="middle" fontFamily={INTER} fontSize={25} fontWeight={700} fill={C.white}>
                  FILLS EVERY MILLIMETER OF SPACE
                </text>
              </g>

              {bosonAlpha > 0.02 && (
                <g transform={`translate(${(1520 - splitFields * 100).toFixed(1)}, 535)`} opacity={bosonAlpha}>
                  <rect x={-360} y={-195} width={720} height={390} rx={24} fill="#06122c" stroke={C.gold} strokeWidth={3.5} style={{ filter: svgGlow(C.gold, 12) }} />
                  <text x={0} y={-128} textAnchor="middle" fontFamily={MONO} fontSize={27} fontWeight={900} fill={C.gold}>
                    2. THE HIGGS BOSON
                  </text>
                  <path
                    d={`M -250,15 ${Array.from({ length: 48 })
                      .map((_, i) => {
                        const x = -250 + i * 10.6;
                        const env = Math.exp(-((x * x) / 3800));
                        const y = 15 - Math.sin(i * 0.65 - frame * 0.25) * 68 * env;
                        return `L ${x.toFixed(1)},${y.toFixed(1)}`;
                      })
                      .join(" ")}`}
                    fill="none"
                    stroke={C.gold}
                    strokeWidth={4.5}
                    style={{ filter: svgGlow(C.gold, 10) }}
                  />
                  <text x={0} y={135} textAnchor="middle" fontFamily={INTER} fontSize={25} fontWeight={700} fill={C.white} opacity={qftRippleAlpha}>
                    A LOCALIZED RIPPLE IN THAT FIELD
                  </text>
                </g>
              )}
            </g>
          )}

          {/* Sub-phase 3B: All Ordinary Fields Relaxed Strictly at 0.0 */}
          {stage3bAlpha > 0.02 && (
            <g transform="translate(960, 535)" opacity={stage3bAlpha}>
              <text x={0} y={-165} textAnchor="middle" fontFamily={MONO} fontSize={26} fontWeight={900} fill={C.cyan}>
                ORDINARY FIELDS IN EMPTY SPACE:
              </text>
              {NORMAL_FIELDS.map((nf, idx) => {
                const a = ramp(frame, fStrictZero + idx * 10, fStrictZero + idx * 10 + 14, 0, 1);
                return (
                  <g key={nf.label} transform={`translate(${(idx - 1) * 480}, 0)`} opacity={a}>
                    <rect x={-210} y={-85} width={420} height={175} rx={20} fill="#07122b" stroke={nf.color} strokeWidth={3} />
                    <text x={0} y={-24} textAnchor="middle" fontFamily={MONO} fontSize={22} fontWeight={800} fill={nf.color}>
                      {nf.label}
                    </text>
                    <text x={0} y={38} textAnchor="middle" fontFamily={MONO} fontSize={40} fontWeight={900} fill={C.white}>
                      VACUUM = {nf.val}
                    </text>
                  </g>
                );
              })}
            </g>
          )}

          {/* Sub-phase 3C: Centered Lone Cosmic Rebel W-Curve (0.0 unstable -> 246 GeV valley) */}
          {stage3cIn > 0.02 && (
            <g opacity={stage3cIn} transform="translate(960, 540)">
              <rect
                x={-540}
                y={-265}
                width={1080}
                height={530}
                rx={26}
                fill="#07122b"
                stroke={C.gold}
                strokeWidth={4}
                style={{ filter: svgGlow(C.gold, 14) }}
              />
              <text x={0} y={-198} textAnchor="middle" fontFamily={MONO} fontSize={27} fontWeight={900} fill={C.gold}>
                THE LONE COSMIC REBEL: HIGGS POTENTIAL
              </text>

              <path
                d="M -320,-110 C -265,95 -200,110 -150,110 C -75,110 -42,-18 0,-18 C 42,-18 75,110 150,110 C 200,110 265,95 320,-110"
                fill="none"
                stroke={C.gold}
                strokeWidth={5.5}
                style={{ filter: svgGlow(C.gold, 10) }}
              />

              <line x1={0} y1={-45} x2={0} y2={145} stroke={C.red} strokeOpacity={0.55} strokeWidth={2.5} strokeDasharray="6 6" />
              <text x={0} y={-64} textAnchor="middle" fontFamily={MONO} fontSize={20} fontWeight={800} fill={C.red}>
                UNSTABLE (0.0)
              </text>

              {(() => {
                const rx = rollP * 150;
                const ry = -18 + 128 * (rollP * rollP);
                return (
                  <circle
                    cx={rx}
                    cy={ry - 18}
                    r={22}
                    fill={C.gold}
                    stroke={C.white}
                    strokeWidth={3.5}
                    style={{ filter: svgGlow(C.gold, 16) }}
                  />
                );
              })()}

              <text x={0} y={-135} textAnchor="middle" fontFamily={MONO} fontSize={21} fontWeight={800} fill={C.cyan} opacity={bigBangAlpha}>
                &lt; 10<tspan baselineShift="super" fontSize={14}>-12</tspan> s AFTER BIG BANG: COOLED
              </text>

              <text x={175} y={175} textAnchor="middle" fontFamily={MONO} fontSize={32} fontWeight={900} fill={C.green} opacity={gevLocked}>
                PERMANENT = 246 GeV
              </text>
            </g>
          )}
        </svg>

        <MinimalLabel
          text={stage3cIn > 0.45 ? "THE 246 GeV COSMIC REBEL" : stage3bIn > 0.45 ? "EVERY OTHER FIELD IS ZERO" : "FIELD VS. BOSON"}
          color={stage3cIn > 0.45 ? C.gold : C.cyan}
          x={960}
          y={48}
          size={36}
          delay={fSeparateTwo}
        />
      </StageBeat>

      {/* ===================== BEAT 4: Calm Cosmic Ocean -> Not a Marble -> Splash -> 1964 Theorists ===================== */}
      <StageBeat frame={frame} from={fCalmOcean - 4} to={fCERN27 + 8} fade={10}>
        <KineticIllustration
          src="originofmass/media/ch0-higgs-myth.jpg"
          progress={ramp(frame, fCalmOcean, fCERN27, 0, 1)}
          zoomFrom={1.03}
          zoomTo={1.14}
          tintOpacity={0.58}
        />
        <svg
          width={1920}
          height={1080}
          viewBox="0 0 1920 1080"
          style={{ position: "absolute", inset: 0 }}
        >
          <defs>
            <linearGradient
              id="ch3_ocean_grad"
              gradientUnits="userSpaceOnUse"
              x1={120}
              y1={560}
              x2={1800}
              y2={560}
            >
              <stop offset="0%" stopColor={C.cyan} stopOpacity={0.1} />
              <stop offset="50%" stopColor={C.cyan} stopOpacity={0.85} />
              <stop offset="100%" stopColor={C.cyan} stopOpacity={0.1} />
            </linearGradient>
          </defs>

          {/* Sequential location badges strictly as named, retiring cleanly before fWhatThen */}
          <g transform="translate(960, 235)">
            {[
              { x: -480, label: "DISTANT GALAXIES", a: locAlphas[0] },
              { x: 0, label: "THIS ROOM", a: locAlphas[1] },
              { x: 480, label: "INSIDE YOUR ATOMS", a: locAlphas[2] },
            ].map((loc) => (
              <BadgeBox key={loc.label} x={loc.x} y={0} text={loc.label} color={C.cyan} fontSize={22} alpha={loc.a} />
            ))}
          </g>

          {/* Calm Animated Higgs Field Ocean Waves */}
          <g opacity={theoristsAlpha > 0.1 ? 1 - theoristsAlpha * 0.6 : 1}>
            {[585, 635, 685].map((baseY, idx) => (
              <path
                key={idx}
                d={`M 140,${baseY} ${Array.from({ length: 65 })
                  .map((_, i) => {
                    const x = 140 + i * 25.6;
                    const y = baseY + Math.sin(i * 0.25 + waveShift + idx * 1.1) * (10 + idx * 3);
                    return `L ${x.toFixed(1)},${y.toFixed(1)}`;
                  })
                  .join(" ")}`}
                fill="none"
                stroke="url(#ch3_ocean_grad)"
                strokeWidth={idx === 0 ? 4.5 : 2.5}
                style={{ filter: idx === 0 ? svgGlow(C.cyan, 10) : undefined }}
              />
            ))}
          </g>

          {/* Sub-phase 4a: Not a Weight-Handing Marble (retires before Splash) */}
          {notMarbleAlpha > 0.02 && (
            <g opacity={notMarbleAlpha} transform="translate(960, 405)">
              <rect x={-520} y={-95} width={1040} height={185} rx={22} fill="#140914" fillOpacity={0.94} stroke={C.red} strokeWidth={3.5} />
              <SvgCross x={-445} y={-2} size={38} color={C.red} alpha={1} />
              <text x={30} y={-14} textAnchor="middle" fontFamily={MONO} fontSize={28} fontWeight={900} fill={C.red}>
                NOT A MARBLE HANDING OUT WEIGHTS!
              </text>
              <text x={30} y={36} textAnchor="middle" fontFamily={INTER} fontSize={24} fontWeight={700} fill={C.white}>
                THE BOSON IS AN EXCITATION OF THE OCEAN
              </text>
            </g>
          )}

          {/* Sub-phase 4b: Violent Splash Erupting Out of the Ocean */}
          {splashAlpha > 0.02 && (
            <g opacity={splashAlpha * (1 - theoristsAlpha * 0.62)} transform="translate(960, 585)">
              <ellipse cx={0} cy={0} rx={splashRingR * 1.9} ry={splashRingR * 0.45} fill="none" stroke={C.gold} strokeWidth={3} strokeOpacity={0.75} />
              <ellipse cx={0} cy={0} rx={splashRingR * 1.1} ry={splashRingR * 0.26} fill="none" stroke={C.white} strokeWidth={2.5} strokeOpacity={0.85} />

              {[-68, -28, 0, 32, 74].map((dx, i) => (
                <g key={i}>
                  <line x1={dx * 0.3} y1={0} x2={dx} y2={-110 - (i === 2 ? 60 : (i % 2) * 35)} stroke={C.gold} strokeWidth={3.5} strokeLinecap="round" />
                  <circle cx={dx} cy={-118 - (i === 2 ? 60 : (i % 2) * 35)} r={9} fill={C.gold} style={{ filter: svgGlow(C.gold, 12) }} />
                </g>
              ))}

              <BadgeBox x={0} y={-240} text="HIGGS BOSON = VIOLENT SPLASH!" color={C.gold} fontSize={26} alpha={1} />
            </g>
          )}

          {/* 1964 Theorists Card centers over dimmed ocean when spoken */}
          {theoristsAlpha > 0.02 && (
            <g opacity={theoristsAlpha} transform="translate(960, 540)">
              <rect x={-690} y={-105} width={1380} height={210} rx={24} fill="#06122c" fillOpacity={0.95} stroke={C.gold} strokeWidth={3.5} style={{ filter: svgGlow(C.gold, 14) }} />
              <text x={0} y={-32} textAnchor="middle" fontFamily={MONO} fontSize={25} fontWeight={900} fill={C.gold}>
                PROPOSED IN 1964 (COLOSSAL ENERGY REQUIRED):
              </text>
              <text x={0} y={32} textAnchor="middle" fontFamily={MONO} fontSize={26} fontWeight={800} fill={C.white}>
                {THEORISTS_1964.join("  |  ")}
              </text>
            </g>
          )}
        </svg>

        <MinimalLabel
          text={splashAlpha > 0.45 ? "HIGGS BOSON = VIOLENT SPLASH" : "THE INVISIBLE COSMIC OCEAN"}
          color={splashAlpha > 0.45 ? C.gold : C.cyan}
          x={960}
          y={48}
          size={36}
          delay={fCalmOcean}
        />
      </StageBeat>

      {/* ===================== BEAT 5: CERN 27-km LHC & ATLAS/CMS 125.25 GeV Proof ===================== */}
      <StageBeat frame={frame} from={fCERN27 - 4} to={fDissolves + 8} fade={10}>
        <KineticIllustration
          src="originofmass/media/ch0-cern-collider.jpg"
          progress={ramp(frame, fCERN27, fDissolves, 0, 1)}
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
          {/* Sub-phase 5a: 27-km LHC Ring */}
          {spectrumAlpha < 0.96 && (
            <g opacity={1 - spectrumAlpha}>
              <g transform="translate(960, 540)">
                <circle r={260} fill="#05112a" fillOpacity={0.86} stroke={C.cyan} strokeWidth={4} style={{ filter: svgGlow(C.cyan, 14) }} />
                <circle r={225} fill="none" stroke={C.gold} strokeOpacity={0.5} strokeWidth={2.5} strokeDasharray="12 10" />

                {[-1, 1].map((dir) => {
                  const rad = ((beamAngle * dir) * Math.PI) / 180;
                  const bx = Math.cos(rad) * 242;
                  const by = Math.sin(rad) * 242;
                  return (
                    <circle
                      key={dir}
                      cx={bx}
                      cy={by}
                      r={11}
                      fill={dir === 1 ? C.cyan : C.gold}
                      style={{ filter: svgGlow(dir === 1 ? C.cyan : C.gold, 14) }}
                    />
                  );
                })}

                <g transform="translate(0, -242)">
                  {frame >= fKnockRipple && (
                    <circle
                      r={rippleBurstR}
                      fill="none"
                      stroke={C.gold}
                      strokeOpacity={Math.max(0.1, 1 - rippleBurstR / 150)}
                      strokeWidth={3}
                    />
                  )}
                  <circle r={22 + impactGlow * 26} fill={C.gold} fillOpacity={0.25 + impactGlow * 0.55} style={{ filter: svgGlow(C.gold, 16) }} />
                  <circle r={11} fill={C.white} />
                </g>

                <text x={0} y={-40} textAnchor="middle" fontFamily={MONO} fontSize={30} fontWeight={900} fill={C.white}>
                  27 km UNDERGROUND RING
                </text>
                <text x={0} y={10} textAnchor="middle" fontFamily={MONO} fontSize={23} fontWeight={800} fill={C.gold}>
                  SWITZERLAND &amp; FRANCE BORDER
                </text>
                <text x={0} y={64} textAnchor="middle" fontFamily={MONO} fontSize={26} fontWeight={900} fill={C.cyan} opacity={speed99Alpha}>
                  99.999991% OF LIGHT SPEED
                </text>
              </g>
            </g>
          )}

          {/* Sub-phase 5b: ATLAS & CMS 125.25 GeV Bump & 2013 Nobel Prize */}
          {spectrumAlpha > 0.04 && (
            <g opacity={spectrumAlpha}>
              <g transform="translate(960, 520)">
                <rect
                  x={-680}
                  y={-275}
                  width={1360}
                  height={530}
                  rx={24}
                  fill="#06122c"
                  fillOpacity={0.94}
                  stroke={C.gold}
                  strokeWidth={3.5}
                  style={{ filter: svgGlow(C.gold, 12) }}
                />
                <text x={-620} y={-215} textAnchor="start" fontFamily={MONO} fontSize={24} fontWeight={900} fill={C.cyan}>
                  JULY 4, 2012 - ATLAS &amp; CMS: INVARIANT MASS SPECTRUM
                </text>

                <line x1={-560} y1={145} x2={560} y2={145} stroke={C.dim} strokeWidth={3} />
                <line x1={-560} y1={-150} x2={-560} y2={145} stroke={C.dim} strokeWidth={3} />

                <path
                  d={`M -540,-115 Q -150,40 540,122`}
                  fill="none"
                  stroke={C.cyan}
                  strokeOpacity={0.55}
                  strokeWidth={3.5}
                  strokeDasharray="10 8"
                />
                <path
                  d={`M -540,-115 Q -210,12 10,66 C 60,74 75,${(68 - 175 * peakRaise).toFixed(1)} 95,${(68 - 175 * peakRaise).toFixed(1)} C 115,${(68 - 175 * peakRaise).toFixed(1)} 130,86 185,95 Q 360,112 540,122`}
                  fill="none"
                  stroke={C.gold}
                  strokeWidth={5}
                  opacity={atlasCurveAlpha}
                  style={{ filter: svgGlow(C.gold, 12) }}
                />

                <g opacity={gev125Alpha}>
                  <line x1={95} y1={-105} x2={95} y2={145} stroke={C.green} strokeWidth={2.5} strokeDasharray="6 6" />
                  <text x={95} y={-125} textAnchor="middle" fontFamily={MONO} fontSize={32} fontWeight={900} fill={C.green}>
                    125.25 GeV SPLASH!
                  </text>
                  <text x={95} y={188} textAnchor="middle" fontFamily={MONO} fontSize={22} fontWeight={900} fill={C.gold}>
                    125.25 GeV
                  </text>
                </g>

                <text x={-560} y={188} textAnchor="start" fontFamily={MONO} fontSize={20} fontWeight={700} fill={C.dim}>
                  100 GeV
                </text>
                <text x={560} y={188} textAnchor="end" fontFamily={MONO} fontSize={20} fontWeight={700} fill={C.dim}>
                  160 GeV
                </text>
              </g>

              <BadgeBox
                x={960}
                y={905}
                text="2013 NOBEL PRIZE IN PHYSICS: ENGLERT & HIGGS"
                color={C.gold}
                fontSize={25}
                alpha={nobelAlpha}
              />
            </g>
          )}

          <FactModelPill kind="experiment" x={235} y={165} alpha={1} />
        </svg>

        <MinimalLabel
          text={gev125Alpha > 0.45 ? "125.25 GeV CONFIRMED!" : spectrumAlpha > 0.45 ? "JULY 4, 2012: ATLAS & CMS" : "SMASHING PROTONS AT CERN"}
          color={gev125Alpha > 0.45 ? C.green : C.gold}
          x={960}
          y={48}
          size={36}
          delay={fCERN27}
        />
      </StageBeat>

      {/* ===================== BEAT 6: 10^-22 s Dissolve -> Proof ===================== */}
      <StageBeat frame={frame} from={fDissolves - 4} to={cue.len} fade={10}>
        <svg width={1920} height={1080} viewBox="0 0 1920 1080">
          <path
            d={`M 160,830 ${Array.from({ length: 65 })
              .map((_, i) => {
                const x = 160 + i * 25;
                const y = 830 + Math.sin(i * 0.24 + waveShift) * 12;
                return `L ${x.toFixed(1)},${y.toFixed(1)}`;
              })
              .join(" ")}`}
            fill="none"
            stroke={C.cyan}
            strokeOpacity={0.55}
            strokeWidth={4}
          />

          {proofAlpha < 0.7 ? (
            <g opacity={1 - proofAlpha * 0.85} transform="translate(960, 455)">
              <circle
                r={125 + decayExpand * 65}
                fill="#071636"
                fillOpacity={0.65 - decayExpand * 0.35}
                stroke={C.gold}
                strokeOpacity={Math.max(0.25, 1 - decayExpand * 0.65)}
                strokeWidth={4}
                strokeDasharray="10 8"
              />
              {[32, 148, 215, 328].map((deg, idx) => {
                const rad = (deg * Math.PI) / 180;
                const len = 85 + decayExpand * 205;
                return (
                  <SvgArrow
                    key={idx}
                    x1={Math.cos(rad) * 38}
                    y1={Math.sin(rad) * 38}
                    x2={Math.cos(rad) * len}
                    y2={Math.sin(rad) * len}
                    color={idx % 2 === 0 ? C.cyan : C.gold}
                    width={4}
                    head={12}
                  />
                );
              })}
              <circle r={36} fill="#081633" stroke={C.gold} strokeWidth={3.5} style={{ filter: svgGlow(C.gold, 10) }} />
              <text x={0} y={10} textAnchor="middle" fontFamily={MONO} fontSize={28} fontWeight={900} fill={C.white}>
                H<tspan baselineShift="super" fontSize={18}>0</tspan>
              </text>

              <text x={0} y={245} textAnchor="middle" fontFamily={MONO} fontSize={28} fontWeight={900} fill={C.gold}>
                DISSOLVES IN ~10<tspan baselineShift="super" fontSize={19}>-22</tspan> SECONDS
              </text>
            </g>
          ) : (
            <g opacity={proofAlpha} transform="translate(960, 495)">
              <rect
                x={-620}
                y={-180}
                width={1240}
                height={360}
                rx={24}
                fill="#06122c"
                stroke={C.green}
                strokeWidth={4}
                style={{ filter: svgGlow(C.green, 14) }}
              />
              <SvgCheck x={0} y={-95} size={42} color={C.green} alpha={1} />
              <text x={0} y={-10} textAnchor="middle" fontFamily={MONO} fontSize={25} fontWeight={900} fill={C.gold}>
                HARD EXPERIMENTAL PROOF:
              </text>
              <text x={0} y={62} textAnchor="middle" fontFamily={MONO} fontSize={44} fontWeight={900} fill={C.white}>
                THE <tspan fill={C.cyan}>246 GeV HIGGS OCEAN</tspan> EXISTS
              </text>
            </g>
          )}
        </svg>

        <MinimalLabel
          text={proofAlpha > 0.45 ? "THE INVISIBLE OCEAN IS REAL" : "A TENTH OF A SEXTILLIONTH OF A SECOND"}
          color={proofAlpha > 0.45 ? C.green : C.gold}
          x={960}
          y={48}
          size={36}
          delay={fDissolves}
        />
      </StageBeat>
    </AbsoluteFill>
  );
};
