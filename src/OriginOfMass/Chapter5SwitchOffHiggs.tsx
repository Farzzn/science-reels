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
  ramp,
} from "../SolarDarkMatter/visuals";

const cue = makeOomCue("ch5");

const DOMINOES = [
  { num: "1", title: "DOMINO 1", sub: "ELECTRONS", c: C.cyan },
  { num: "2", title: "DOMINO 2", sub: "PROTONS VS. NEUTRONS", c: C.gold },
  { num: "3", title: "DOMINO 3", sub: "W & Z BOSONS", c: C.red },
];

const easeOutCubic = (t: number) => 1 - Math.pow(1 - t, 3);

export const Chapter5SwitchOffHiggs: React.FC = () => {
  const frame = useCurrentFrame();

  // Strictly monotonic cue anchors mapped to ch5 words.json
  const fDimmer = Math.max(8, cue("cosmic dimmer switch", -0.25));
  const fDownToZero = Math.max(fDimmer + 90, cue("down to zero", 0.15));
  const fUntouched = Math.max(fDownToZero + 20, cue("strong nuclear force untouched", -0.25));
  const fProtonsNeutrons = Math.max(fUntouched + 40, cue("protons and neutrons", -0.35));
  const fKeepsProton = Math.max(fProtonsNeutrons + 120, cue("keeps every proton", -0.25));
  const fAbove90 = Math.max(fKeepsProton + 12, cue("above ninety percent", -0.25));
  const fScaleFine = Math.max(fAbove90 + 40, cue("bathroom scale", -0.35));

  const fNoTwist = Math.max(fScaleFine + 80, cue("No!", -0.2));
  const fEvaporate = Math.max(fNoTwist + 180, cue("yet your body", -0.25));
  const fThreeDominoes = Math.max(fEvaporate + 150, cue("three exact", -0.3));

  const fDomino1 = Math.max(fThreeDominoes + 90, cue("First:", -0.2));
  const fNoGluonBail = Math.max(fDomino1 + 60, cue("no internal gluon", -0.25));
  const fInverseSize = Math.max(fNoGluonBail + 120, cue("inversely proportional", -0.3));
  const fInflatesInf = Math.max(fInverseSize + 90, cue("inflates to infinity", -0.35));
  const fBondsSnap = Math.max(fInflatesInf + 100, cue("chemical bond snaps", -0.35));

  const fDomino2 = Math.max(fBondsSnap + 120, cue("Second:", -0.2));
  const fNeutronHeavier = Math.max(fDomino2 + 80, cue("slightly heavier", -0.3));
  const fElecRepulsion = Math.max(fNeutronHeavier + 160, cue("electric repulsion", -0.35));
  const fProtonHeavier = Math.max(fElecRepulsion + 75, cue("protons become heavier", -0.3));
  const fHydrogenFlip = Math.max(fProtonHeavier + 80, cue("flipping into neutrons", -0.35));

  const fDomino3 = Math.max(fHydrogenFlip + 55, cue("Third:", -0.2));
  const fStrippedWZ = Math.max(fDomino3 + 45, cue("stripped of their Higgs", -0.3));
  const fStretchesSpace = Math.max(fStrippedWZ + 120, cue("stretches across space", -0.3));
  const fStarsBurn = Math.max(fStretchesSpace + 90, cue("stars burn", -0.35));

  const fPartnership = Math.max(fStarsBurn + 35, cue("real partnership", -0.25));
  const fUnivWeight = Math.max(fPartnership + 80, cue("universe its weight", -0.3));
  const fUnivArch = Math.max(fUnivWeight + 70, cue("universe its architecture", -0.3));
  const fObservers = Math.max(fUnivArch + 120, cue("living observers", -0.45));

  // Beat 1 progress: Dimmer Switch centered -> glides up as Protons enters -> glides left as Scale enters right
  const dimmerFrac = ramp(frame, fDimmer, fDownToZero, 1, 0);
  const currentGeV = Math.round(dimmerFrac * 246);
  const untouchedAlpha = ramp(frame, fUntouched, fUntouched + 14, 0, 1);
  const dimmerLift = easeOutCubic(ramp(frame, fProtonsNeutrons, fProtonsNeutrons + 18, 0, 1));
  const protonCardAlpha = ramp(frame, fProtonsNeutrons, fProtonsNeutrons + 14, 0, 1);
  const keepsProtonAlpha = ramp(frame, fKeepsProton, fKeepsProton + 14, 0.35, 1);
  const scaleSlide = easeOutCubic(ramp(frame, fScaleFine, fScaleFine + 18, 0, 1));
  const scaleCardAlpha = ramp(frame, fScaleFine, fScaleFine + 14, 0, 1);

  // Beat 2 progress: "NO!" alone -> lifts as Evaporation appears -> swaps to 3 clean Dominoes
  const noLift = easeOutCubic(ramp(frame, fEvaporate - 4, fEvaporate + 16, 0, 1));
  const evapAlpha = ramp(frame, fEvaporate, fEvaporate + 16, 0, 1);
  const dominoLineAlpha = ramp(frame, fThreeDominoes - 4, fThreeDominoes + 12, 0, 1);
  const dominoTip = ramp(frame, fThreeDominoes + 20, Math.max(fThreeDominoes + 36, fDomino1), 0, 14);

  // Beat 3 progress: Strictly gated 0 -> 1 formula reveals
  const noGluonAlpha = ramp(frame, fNoGluonBail, fNoGluonBail + 14, 0, 1);
  const invSizeAlpha = ramp(frame, fInverseSize, fInverseSize + 14, 0, 1);
  const infBadgeAlpha = ramp(frame, fInflatesInf, fInflatesInf + 14, 0, 1);
  const orbitExpand = ramp(frame, fInflatesInf - 6, fInflatesInf + 34, 1, 3.1);
  const snapFlash = ramp(frame, fBondsSnap, fBondsSnap + 16, 0, 1);
  const sprayT = ((Math.max(0, frame - fInflatesInf) * 14) % 340);

  // Beat 4 progress: Seesaw flip + warning gated strictly on fHydrogenFlip
  const scaleFlip = ramp(frame, fElecRepulsion, fProtonHeavier + 18, 12, -14);
  const flipWarning = ramp(frame, fHydrogenFlip, fHydrogenFlip + 16, 0, 1);

  // Beat 5 progress: With Higgs centered -> glides left as Higgs=0 enters right -> stars burn highlight
  const domino3Slide = easeOutCubic(ramp(frame, fStretchesSpace - 6, fStretchesSpace + 14, 0, 1));
  const zeroWZAlpha = ramp(frame, fStretchesSpace - 6, fStretchesSpace + 12, 0, 1);
  const stretchP = ramp(frame, fStretchesSpace, fStarsBurn + 12, 0.25, 1);
  const starsBurnAlpha = ramp(frame, fStarsBurn, fStarsBurn + 14, 0, 1);
  const starPulse = 0.5 + 0.5 * Math.sin(frame * 0.25);

  // Beat 6 progress: Partnership intro -> 99% Weight centered -> glides left as 1% Architecture enters right
  const partIntroOut = 1 - ramp(frame, fUnivWeight - 8, fUnivWeight + 4, 0, 1);
  const weightAlpha = ramp(frame, fUnivWeight - 2, fUnivWeight + 12, 0, 1);
  const archSlide = easeOutCubic(ramp(frame, fUnivArch, fUnivArch + 18, 0, 1));
  const archAlpha = ramp(frame, fUnivArch, fUnivArch + 14, 0, 1);
  const observersAlpha = ramp(frame, fObservers, fObservers + 16, 0, 1);

  return (
    <AbsoluteFill>
      {/* ===================== BEAT 1: Centered Dimmer Switch -> Lifts for Protons -> Slides for Scale ===================== */}
      <StageBeat frame={frame} from={0} to={fNoTwist + 8} fade={10}>
        <KineticIllustration
          src="originofmass/media/ch0-bathroom-scale.jpg"
          progress={ramp(frame, 0, fNoTwist, 0, 1)}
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
          {/* Dimmer Switch starts centered at y=540, lifts cleanly to y=295 at fProtonsNeutrons */}
          <g transform={`translate(960, ${(540 - dimmerLift * 245).toFixed(1)}) scale(${(1 - dimmerLift * 0.12).toFixed(3)})`}>
            <rect
              x={-680}
              y={-125}
              width={1360}
              height={250}
              rx={22}
              fill="#06122c"
              fillOpacity={0.95}
              stroke={currentGeV === 0 ? C.red : C.gold}
              strokeWidth={3.5}
              style={{ filter: svgGlow(currentGeV === 0 ? C.red : C.gold, 12) }}
            />
            <text x={-620} y={-70} textAnchor="start" fontFamily={MONO} fontSize={23} fontWeight={900} fill={C.cyan}>
              COSMIC HIGGS OCEAN DIMMER SWITCH
            </text>
            <text x={620} y={-70} textAnchor="end" fontFamily={MONO} fontSize={28} fontWeight={900} fill={currentGeV === 0 ? C.red : C.gold}>
              HIGGS FIELD = {currentGeV} GeV
            </text>

            <rect x={-560} y={-12} width={1120} height={36} rx={18} fill="#0c1c3e" stroke="#284c8a" strokeWidth={2.5} />
            <rect
              x={-560}
              y={-12}
              width={Math.max(24, dimmerFrac * 1120)}
              height={36}
              rx={18}
              fill={currentGeV === 0 ? C.red : C.gold}
              fillOpacity={0.85}
            />
            <circle
              cx={-560 + dimmerFrac * 1120}
              cy={6}
              r={26}
              fill={C.white}
              stroke={currentGeV === 0 ? C.red : C.gold}
              strokeWidth={5}
            />

            <text x={0} y={84} textAnchor="middle" fontFamily={MONO} fontSize={22} fontWeight={900} fill={C.green} opacity={untouchedAlpha}>
              STRONG NUCLEAR FORCE (QCD GLUONS): 100% UNTOUCHED
            </text>
          </g>

          {/* Protons & Neutrons card enters centered (x=960, y=675), slides left to x=570 when Scale arrives */}
          {protonCardAlpha > 0.02 && (
            <g transform={`translate(${(960 - scaleSlide * 390).toFixed(1)}, 685)`} opacity={protonCardAlpha}>
              <rect
                x={-330}
                y={-130}
                width={660}
                height={260}
                rx={22}
                fill="#06122c"
                fillOpacity={0.95}
                stroke={C.cyan}
                strokeWidth={3.5}
                style={{ filter: svgGlow(C.cyan, 10) }}
              />
              <SvgCheck x={-235} y={-62} size={32} color={C.green} alpha={1} />
              <text x={25} y={-52} textAnchor="middle" fontFamily={MONO} fontSize={25} fontWeight={900} fill={C.cyan}>
                PROTONS &amp; NEUTRONS
              </text>
              <text x={0} y={14} textAnchor="middle" fontFamily={MONO} fontSize={38} fontWeight={900} fill={C.white} opacity={keepsProtonAlpha}>
                &gt; 90% WEIGHT KEPT
              </text>
              <text x={0} y={76} textAnchor="middle" fontFamily={INTER} fontSize={22} fontWeight={700} fill={C.green}>
                MASSLESS GLUON STORM UNFAZED
              </text>
            </g>
          )}

          {/* 70 kg Bathroom Scale card enters strictly at fScaleFine */}
          {scaleCardAlpha > 0.02 && (
            <g transform={`translate(${(1450 - scaleSlide * 100).toFixed(1)}, 685)`} opacity={scaleCardAlpha}>
              <rect
                x={-330}
                y={-130}
                width={660}
                height={260}
                rx={22}
                fill="#06122c"
                fillOpacity={0.95}
                stroke={C.gold}
                strokeWidth={3.5}
                style={{ filter: svgGlow(C.gold, 10) }}
              />
              <text x={0} y={-52} textAnchor="middle" fontFamily={MONO} fontSize={24} fontWeight={900} fill={C.gold}>
                70.0 kg PERSON SCALE:
              </text>
              <text x={0} y={14} textAnchor="middle" fontFamily={MONO} fontSize={40} fontWeight={900} fill={C.white}>
                ~69.3 kg REMAINS
              </text>
              <text x={0} y={76} textAnchor="middle" fontFamily={INTER} fontSize={23} fontWeight={700} fill={C.gold}>
                FEEL BASICALLY FINE, RIGHT?
              </text>
            </g>
          )}
        </svg>

        <MinimalLabel
          text={currentGeV === 0 ? "HIGGS DIALED STRICTLY TO ZERO" : "SWITCHING OFF THE HIGGS FIELD"}
          color={currentGeV === 0 ? C.gold : C.cyan}
          x={960}
          y={48}
          size={36}
          delay={6}
        />
      </StageBeat>

      {/* ===================== BEAT 2: "NO!" Alone -> Evaporation on Cue -> 3 Clean Dominoes ===================== */}
      <StageBeat frame={frame} from={fNoTwist - 4} to={fDomino1 + 8} fade={10}>
        <svg width={1920} height={1080} viewBox="0 0 1920 1080">
          {/* Sub-phase 2A/2B: Giant NO! centered alone first -> lifts as Evaporation burst appears */}
          {dominoLineAlpha < 0.96 && (
            <g opacity={1 - dominoLineAlpha}>
              <g transform={`translate(960, ${(520 - noLift * 205).toFixed(1)})`}>
                <rect
                  x={-540}
                  y={-125}
                  width={1080}
                  height={250}
                  rx={24}
                  fill="#160914"
                  stroke={C.red}
                  strokeWidth={4}
                  style={{ filter: svgGlow(C.red, 16) }}
                />
                <text x={0} y={10} textAnchor="middle" fontFamily={MONO} fontSize={96} fontWeight={900} fill={C.red}>
                  NO!
                </text>
                <text x={0} y={78} textAnchor="middle" fontFamily={INTER} fontSize={28} fontWeight={800} fill={C.white}>
                  WHY THAT 1% MATTERS MORE THAN ALMOST ANYTHING
                </text>
              </g>

              {evapAlpha > 0.02 && (
                <g transform="translate(960, 685)" opacity={evapAlpha}>
                  <rect x={-640} y={-135} width={1280} height={270} rx={24} fill="#0b0d1e" stroke={C.gold} strokeWidth={3.5} />
                  <circle cx={-460} cy={0} r={48} fill="none" stroke={C.red} strokeWidth={3.5} strokeDasharray="10 8" />
                  {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => {
                    const rad = (deg * Math.PI) / 180;
                    return (
                      <line
                        key={deg}
                        x1={-460 + Math.cos(rad) * 26}
                        y1={Math.sin(rad) * 26}
                        x2={-460 + Math.cos(rad) * (46 + evapAlpha * 20)}
                        y2={Math.sin(rad) * (46 + evapAlpha * 20)}
                        stroke={C.gold}
                        strokeWidth={3.5}
                        strokeLinecap="round"
                      />
                    );
                  })}

                  <text x={95} y={-14} textAnchor="middle" fontFamily={MONO} fontSize={30} fontWeight={900} fill={C.gold}>
                    BODY, EARTH &amp; ATOMS EVAPORATE!
                  </text>
                  <text x={95} y={42} textAnchor="middle" fontFamily={MONO} fontSize={24} fontWeight={800} fill={C.red}>
                    TIMESCALE: &lt; 10<tspan baselineShift="super" fontSize={16}>-9</tspan> SECONDS
                  </text>
                </g>
              )}

              <FactModelPill kind="fact" x={235} y={165} alpha={evapAlpha} />
            </g>
          )}

          {/* Sub-phase 2C: Three Clean Standard Model Dominoes without early sub-spoilers */}
          {dominoLineAlpha > 0.02 && (
            <g opacity={dominoLineAlpha} transform="translate(960, 540)">
              {DOMINOES.map((d, idx) => (
                <g
                  key={d.num}
                  transform={`translate(${(idx - 1) * 460}, 0) rotate(${idx === 0 ? dominoTip : idx === 1 ? dominoTip * 0.4 : 0})`}
                >
                  <rect
                    x={-185}
                    y={-215}
                    width={370}
                    height={430}
                    rx={22}
                    fill="#06122c"
                    stroke={d.c}
                    strokeWidth={3.5}
                    style={{ filter: svgGlow(d.c, 12) }}
                  />
                  <text x={0} y={-85} textAnchor="middle" fontFamily={MONO} fontSize={96} fontWeight={900} fill={d.c}>
                    {d.num}
                  </text>
                  <line x1={-120} y1={-15} x2={120} y2={-15} stroke={d.c} strokeOpacity={0.45} strokeWidth={3} />
                  <text x={0} y={56} textAnchor="middle" fontFamily={MONO} fontSize={26} fontWeight={900} fill={C.white}>
                    {d.title}
                  </text>
                  <text x={0} y={108} textAnchor="middle" fontFamily={MONO} fontSize={21} fontWeight={700} fill={d.c}>
                    {d.sub}
                  </text>
                </g>
              ))}
            </g>
          )}
        </svg>

        <MinimalLabel
          text={dominoLineAlpha > 0.45 ? "THREE STANDARD MODEL DOMINOES" : evapAlpha > 0.45 ? "EVERY ATOM EVAPORATES" : "THE JAW-DROPPING 1% TWIST"}
          color={C.red}
          x={960}
          y={48}
          size={36}
          delay={fNoTwist}
        />
      </StageBeat>

      {/* ===================== BEAT 3: Domino #1 - Massless Electrons (Strictly Gated 0 -> 1 Reveals) ===================== */}
      <StageBeat frame={frame} from={fDomino1 - 4} to={fDomino2 + 8} fade={10}>
        <svg width={1920} height={1080} viewBox="0 0 1920 1080">
          <g transform="translate(490, 520)">
            <rect
              x={-350}
              y={-255}
              width={700}
              height={510}
              rx={22}
              fill="#06122c"
              stroke={C.cyan}
              strokeWidth={3.5}
              style={{ filter: svgGlow(C.cyan, 10) }}
            />
            <text x={0} y={-190} textAnchor="middle" fontFamily={MONO} fontSize={26} fontWeight={900} fill={C.gold}>
              DOMINO #1: ELECTRONS
            </text>

            <g opacity={noGluonAlpha}>
              <text x={0} y={-120} textAnchor="middle" fontFamily={MONO} fontSize={30} fontWeight={900} fill={C.cyan}>
                100% HIGGS FIELD MASS
              </text>
              <text x={0} y={-72} textAnchor="middle" fontFamily={INTER} fontSize={23} fontWeight={700} fill={C.white}>
                NO INTERNAL GLUON STORM TO BAIL THEM OUT
              </text>
            </g>

            <g opacity={invSizeAlpha}>
              <rect x={-280} y={-15} width={560} height={145} rx={16} fill="#081c3f" stroke={C.gold} strokeWidth={2.5} />
              <text x={0} y={42} textAnchor="middle" fontFamily={MONO} fontSize={34} fontWeight={900} fill={C.white}>
                ORBIT SIZE ~ <tspan fill={C.gold}>1 / m_e</tspan>
              </text>
              <text x={0} y={96} textAnchor="middle" fontFamily={MONO} fontSize={24} fontWeight={900} fill={C.red} opacity={infBadgeAlpha}>
                IF m_e -&gt; 0 : SIZE -&gt; INFINITY!
              </text>
            </g>

            <text x={0} y={195} textAnchor="middle" fontFamily={MONO} fontSize={22} fontWeight={900} fill={C.red} opacity={snapFlash}>
              EVERY CHEMICAL BOND SNAPS
            </text>
          </g>

          <g transform="translate(1390, 520)">
            <rect
              x={-390}
              y={-255}
              width={780}
              height={510}
              rx={22}
              fill="#071128"
              stroke={snapFlash > 0.2 ? C.red : C.cyan}
              strokeWidth={3.5}
              style={{ filter: svgGlow(snapFlash > 0.2 ? C.red : C.cyan, 10) }}
            />

            <text x={0} y={-195} textAnchor="middle" fontFamily={MONO} fontSize={22} fontWeight={900} fill={C.gold}>
              ATOMIC ORBIT &amp; BARE NUCLEUS
            </text>
            <circle cx={0} cy={-20} r={18} fill={C.gold} style={{ filter: svgGlow(C.gold, 12) }} />

            {[42, 68].map((r0, idx) => (
              <circle
                key={idx}
                cx={0}
                cy={-20}
                r={Math.min(220, r0 * orbitExpand)}
                fill="none"
                stroke={C.cyan}
                strokeOpacity={Math.max(0.22, 0.9 - (orbitExpand - 1) * 0.25)}
                strokeWidth={2.5}
                strokeDasharray="10 8"
              />
            ))}

            {orbitExpand > 1.4 &&
              [25, 145, 215, 335].map((deg, idx) => {
                const rad = (deg * Math.PI) / 180;
                const d = 40 + sprayT * 0.65;
                return (
                  <g key={idx}>
                    <SvgArrow
                      x1={Math.cos(rad) * 35}
                      y1={-20 + Math.sin(rad) * 35}
                      x2={Math.cos(rad) * (d + 28)}
                      y2={-20 + Math.sin(rad) * (d + 28)}
                      color={C.cyan}
                      width={3}
                      head={10}
                    />
                    <circle
                      cx={Math.cos(rad) * d}
                      cy={-20 + Math.sin(rad) * d}
                      r={7}
                      fill={C.white}
                      style={{ filter: svgGlow(C.cyan, 10) }}
                    />
                  </g>
                );
              })}

            <BadgeBox
              x={0}
              y={185}
              text={snapFlash > 0.25 ? "SOLID MATTER -> BARE NUCLEI + e AT c" : "ORBITS INFLATE TO INFINITY!"}
              color={snapFlash > 0.25 ? C.red : C.cyan}
              fontSize={21}
              alpha={infBadgeAlpha}
            />
          </g>
        </svg>

        <MinimalLabel
          text="DOMINO #1: MASSLESS ELECTRONS"
          color={C.cyan}
          x={960}
          y={48}
          size={36}
          delay={fDomino1}
        />
      </StageBeat>

      {/* ===================== BEAT 4: Domino #2 - Protons > Neutrons (Warning Gated Strictly on fHydrogenFlip) ===================== */}
      <StageBeat frame={frame} from={fDomino2 - 4} to={fDomino3 + 8} fade={10}>
        <svg width={1920} height={1080} viewBox="0 0 1920 1080">
          <g transform="translate(960, 495)">
            <polygon points="-28,165 28,165 0,115" fill="#183260" stroke={C.cyan} strokeWidth={3} />

            <g transform={`rotate(${scaleFlip})`}>
              <line x1={-460} y1={115} x2={460} y2={115} stroke={C.white} strokeWidth={5} strokeLinecap="round" />

              <g transform="translate(-440, -10)">
                <rect
                  x={-220}
                  y={-140}
                  width={440}
                  height={210}
                  rx={20}
                  fill="#07183c"
                  stroke={scaleFlip < 0 ? C.red : C.cyan}
                  strokeWidth={3.5}
                  style={{ filter: svgGlow(scaleFlip < 0 ? C.red : C.cyan, 10) }}
                />
                <text x={0} y={-82} textAnchor="middle" fontFamily={MONO} fontSize={28} fontWeight={900} fill={C.cyan}>
                  PROTON (u u d)
                </text>
                <text x={0} y={-18} textAnchor="middle" fontFamily={MONO} fontSize={21} fontWeight={800} fill={C.white}>
                  CHARGE: +1 e
                </text>
                <text x={0} y={36} textAnchor="middle" fontFamily={MONO} fontSize={20} fontWeight={900} fill={scaleFlip < 0 ? C.red : C.dim}>
                  {scaleFlip < 0 ? "ELECTRIC REPULSION TIPS SCALE!" : "WITH HIGGS: SLIGHTLY LIGHTER"}
                </text>
              </g>

              <g transform="translate(440, -10)">
                <rect
                  x={-220}
                  y={-140}
                  width={440}
                  height={210}
                  rx={20}
                  fill="#0e142c"
                  stroke={C.gold}
                  strokeWidth={3.5}
                />
                <text x={0} y={-82} textAnchor="middle" fontFamily={MONO} fontSize={28} fontWeight={900} fill={C.gold}>
                  NEUTRON (u d d)
                </text>
                <text x={0} y={-18} textAnchor="middle" fontFamily={MONO} fontSize={21} fontWeight={800} fill={C.white}>
                  CHARGE: 0 (NEUTRAL)
                </text>
                <text x={0} y={36} textAnchor="middle" fontFamily={MONO} fontSize={20} fontWeight={900} fill={scaleFlip < 0 ? C.cyan : C.gold}>
                  {scaleFlip < 0 ? "QUARK MASSES DROP TO ZERO" : "DOWN QUARK (4.7) > UP (2.2)"}
                </text>
              </g>
            </g>
          </g>

          <BadgeBox
            x={960}
            y={890}
            text="PROTONS RISK FLIPPING INTO NEUTRONS (HYDROGEN AT RISK!)"
            color={C.red}
            fontSize={24}
            alpha={flipWarning}
          />
        </svg>

        <MinimalLabel
          text={scaleFlip < 0 ? "PROTONS BECOME HEAVIER THAN NEUTRONS" : "DOMINO #2: PROTONS VS. NEUTRONS"}
          color={scaleFlip < 0 ? C.red : C.gold}
          x={960}
          y={48}
          size={36}
          delay={fDomino2}
        />
      </StageBeat>

      {/* ===================== BEAT 5: Domino #3 - With Higgs Centered -> Slides Left for Long-Range W & Z ===================== */}
      <StageBeat frame={frame} from={fDomino3 - 4} to={fPartnership + 8} fade={10}>
        <svg width={1920} height={1080} viewBox="0 0 1920 1080">
          {/* Left Card starts centered (960), slides cleanly left to 500 at fStretchesSpace */}
          <g transform={`translate(${(960 - domino3Slide * 460).toFixed(1)}, 530)`}>
            <rect
              x={-355}
              y={-245}
              width={710}
              height={490}
              rx={22}
              fill="#06122c"
              stroke={C.cyan}
              strokeWidth={3.5}
            />
            <text x={0} y={-180} textAnchor="middle" fontFamily={MONO} fontSize={25} fontWeight={900} fill={C.cyan}>
              WITH HIGGS: MASSIVE W &amp; Z (80 / 91 GeV)
            </text>

            <circle cx={0} cy={-20} r={84} fill="none" stroke={C.cyan} strokeOpacity={0.65} strokeWidth={3} strokeDasharray="8 6" />
            <circle cx={0} cy={-20} r={18} fill={C.gold} />
            <text x={0} y={96} textAnchor="middle" fontFamily={MONO} fontSize={23} fontWeight={900} fill={C.white}>
              TRAPPED INSIDE NUCLEI (&lt; 10<tspan baselineShift="super" fontSize={15}>-18</tspan> m)
            </text>
            <text x={0} y={152} textAnchor="middle" fontFamily={INTER} fontSize={22} fontWeight={700} fill={C.green}>
              CONTROLLED SLOW SOLAR FUSION
            </text>
          </g>

          {/* Right Card enters strictly 0 -> 1 at fStretchesSpace */}
          {zeroWZAlpha > 0.02 && (
            <g transform={`translate(${(1520 - domino3Slide * 100).toFixed(1)}, 530)`} opacity={zeroWZAlpha}>
              <rect
                x={-355}
                y={-245}
                width={710}
                height={490}
                rx={22}
                fill="#190c14"
                stroke={C.red}
                strokeWidth={3.5}
                style={{ filter: svgGlow(C.red, 12) }}
              />
              <text x={0} y={-180} textAnchor="middle" fontFamily={MONO} fontSize={25} fontWeight={900} fill={C.red}>
                HIGGS = 0: MASSLESS W &amp; Z (m = 0)
              </text>

              {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => {
                const rad = (deg * Math.PI) / 180;
                return (
                  <SvgArrow
                    key={deg}
                    x1={Math.cos(rad) * 40}
                    y1={-28 + Math.sin(rad) * 40}
                    x2={Math.cos(rad) * (78 + stretchP * 38)}
                    y2={-28 + Math.sin(rad) * (78 + stretchP * 38)}
                    color={C.gold}
                    width={3.5}
                    head={11}
                  />
                );
              })}
              <circle cx={0} cy={-28} r={30 + starPulse * 7} fill={C.red} style={{ filter: svgGlow(C.red, 16) }} />

              <text x={0} y={145} textAnchor="middle" fontFamily={MONO} fontSize={24} fontWeight={900} fill={C.gold}>
                STRETCHES ACROSS SPACE LIKE ELECTRICITY!
              </text>
              <text x={0} y={190} textAnchor="middle" fontFamily={MONO} fontSize={22} fontWeight={900} fill={C.red} opacity={starsBurnAlpha}>
                SCRAMBLES HOW STARS BURN
              </text>
            </g>
          )}
        </svg>

        <MinimalLabel
          text="DOMINO #3: MASSLESS W & Z BOSONS"
          color={C.red}
          x={960}
          y={48}
          size={36}
          delay={fDomino3}
        />
      </StageBeat>

      {/* ===================== BEAT 6: Partnership Intro -> 99% Weight Centered -> Slides Left as 1% Architecture Enters ===================== */}
      <StageBeat frame={frame} from={fPartnership - 4} to={cue.len} fade={10}>
        <KineticIllustration
          src="originofmass/media/ch0-proton-storm.jpg"
          progress={ramp(frame, fPartnership, cue.len, 0, 1)}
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
          {/* Partnership opener before fUnivWeight */}
          {partIntroOut > 0.02 && (
            <g transform="translate(960, 540)" opacity={partIntroOut}>
              <rect x={-560} y={-115} width={1120} height={230} rx={24} fill="#06122c" fillOpacity={0.94} stroke={C.gold} strokeWidth={3.5} style={{ filter: svgGlow(C.gold, 12) }} />
              <text x={0} y={-14} textAnchor="middle" fontFamily={MONO} fontSize={36} fontWeight={900} fill={C.gold}>
                THE REAL PARTNERSHIP INSIDE MATTER
              </text>
              <text x={0} y={48} textAnchor="middle" fontFamily={INTER} fontSize={26} fontWeight={700} fill={C.white}>
                TWO DISTINCT FORCES WORKING SIDE BY SIDE
              </text>
            </g>
          )}

          {/* 99% Strong Force Weight Card: centered at x=960 -> glides smoothly left to 500 when Architecture enters */}
          {weightAlpha > 0.02 && (
            <g transform={`translate(${(960 - archSlide * 460).toFixed(1)}, 535)`} opacity={weightAlpha}>
              <rect
                x={-355}
                y={-235}
                width={710}
                height={470}
                rx={24}
                fill="#06122c"
                fillOpacity={0.94}
                stroke={C.cyan}
                strokeWidth={4}
                style={{ filter: svgGlow(C.cyan, 14) }}
              />
              <text x={0} y={-155} textAnchor="middle" fontFamily={MONO} fontSize={25} fontWeight={900} fill={C.cyan}>
                STRONG NUCLEAR FORCE (QCD)
              </text>
              <text x={0} y={-40} textAnchor="middle" fontFamily={MONO} fontSize={78} fontWeight={900} fill={C.white}>
                99%
              </text>
              <text x={0} y={45} textAnchor="middle" fontFamily={MONO} fontSize={31} fontWeight={900} fill={C.cyan}>
                GIVES THE UNIVERSE ITS WEIGHT
              </text>
              <text x={0} y={115} textAnchor="middle" fontFamily={INTER} fontSize={24} fontWeight={700} fill={C.dim}>
                LOCKED GLUON MOTION INSIDE PROTONS
              </text>
            </g>
          )}

          {/* 1% Higgs Field Architecture Card enters strictly 0 -> 1 at fUnivArch */}
          {archAlpha > 0.02 && (
            <g transform={`translate(${(1520 - archSlide * 100).toFixed(1)}, 535)`} opacity={archAlpha}>
              <rect
                x={-355}
                y={-235}
                width={710}
                height={470}
                rx={24}
                fill="#071128"
                fillOpacity={0.94}
                stroke={C.gold}
                strokeWidth={4}
                style={{ filter: svgGlow(C.gold, 14) }}
              />
              <text x={0} y={-155} textAnchor="middle" fontFamily={MONO} fontSize={25} fontWeight={900} fill={C.gold}>
                THE 246 GeV HIGGS FIELD
              </text>
              <text x={0} y={-40} textAnchor="middle" fontFamily={MONO} fontSize={78} fontWeight={900} fill={C.white}>
                1%
              </text>
              <text x={0} y={45} textAnchor="middle" fontFamily={MONO} fontSize={30} fontWeight={900} fill={C.gold}>
                GIVES THE UNIVERSE ITS ARCHITECTURE
              </text>
              <text x={0} y={115} textAnchor="middle" fontFamily={INTER} fontSize={23} fontWeight={700} fill={C.green} opacity={observersAlpha}>
                ATOMS, CHEMISTRY &amp; LIVING OBSERVERS
              </text>
            </g>
          )}
        </svg>

        <MinimalLabel
          text={archAlpha > 0.45 ? "WEIGHT + ARCHITECTURE" : "THE HIDDEN PARTNERSHIP"}
          color={C.gold}
          x={960}
          y={48}
          size={36}
          delay={fPartnership}
        />
      </StageBeat>
    </AbsoluteFill>
  );
};
