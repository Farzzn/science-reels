import React from "react";
import { AbsoluteFill, Img, staticFile, useCurrentFrame } from "remotion";
import { C, INTER, MONO, svgGlow } from "../FiveHundredMileEmail/theme";
import { MinimalLabel } from "../CosmicSpeedLimit/ui";
import { makeSdmCue } from "./timing";
import {
  ArchivalPhotoFrame,
  BadgeBox,
  IceCubeDetectorBox,
  KineticIllustration,
  StageBeat,
  SunCutaway,
  SvgArrow,
  SvgCross,
  clamp01,
  fadeWindow,
  ramp,
} from "./visuals";

const cue = makeSdmCue("ch0");

// Safe integer formatter with comma grouping (ES2015-safe, no String.padStart)
const formatBillions = (t01: number): string => {
  const b = clamp01(t01) * 65;
  if (b >= 64.95) return "65,000,000,000 / SEC";
  const m = Math.round(b * 1000);
  if (m >= 1000) {
    const bil = Math.floor(m / 1000);
    const mil = m % 1000;
    const milStr = mil < 10 ? `00${mil}` : mil < 100 ? `0${mil}` : `${mil}`;
    return `${bil},${milStr},000,000 / SEC`;
  }
  return `${m},000,000 / SEC`;
};

const XE_ATOMS = [
  { x: 755, y: 550, ph: 0.2 },
  { x: 805, y: 515, ph: 1.1 },
  { x: 848, y: 602, ph: 2.3 },
  { x: 888, y: 538, ph: 0.8 },
  { x: 925, y: 590, ph: 3.1 },
  { x: 965, y: 518, ph: 1.9 },
  { x: 1008, y: 575, ph: 2.7 },
  { x: 1045, y: 532, ph: 0.4 },
  { x: 1082, y: 595, ph: 3.8 },
  { x: 782, y: 625, ph: 1.6 },
  { x: 865, y: 642, ph: 2.9 },
  { x: 952, y: 645, ph: 4.1 },
  { x: 1025, y: 632, ph: 1.3 },
  { x: 1105, y: 548, ph: 2.1 },
];

export const Chapter0NobelHook: React.FC = () => {
  const frame = useCurrentFrame();

  // Strictly monotonic sentence & clause timestamps anchored to spliced ch0 words.json
  const fCavern = Math.max(110, cue("dig a cavern", -0.25));
  const fVat = Math.max(fCavern + 50, cue("fill a titanium vat", -0.25));
  const fQuiet = Math.max(fVat + 75, cue("sit quietly in the dark", -0.25));
  const fWaiting = Math.max(fQuiet + 35, cue("one single invisible particle", -0.2));
  const fBump = Math.max(fWaiting + 40, cue("bump into an atom", -0.15));
  const fEng = Math.max(fBump + 50, cue("most sensitive engineering", -0.3));

  const fNobel = Math.max(fEng + 60, cue("connected to the story", -0.2));
  const fBackwards = Math.max(fNobel + 70, cue("wildly different idea", -0.25));
  const fFlip = Math.max(fBackwards + 45, cue("almost backwards", -0.2));

  const fFact = Math.max(fFlip + 55, cue("established fact", -0.3));
  const fHalzen = Math.max(fFact + 80, cue("Francis Halzen", -0.3));
  const fIceCube = Math.max(fHalzen + 55, cue("IceCube", -0.25));
  const fBuried = Math.max(fIceCube + 30, cue("buried inside", -0.2));
  const fGhost = Math.max(fBuried + 85, cue("ghost particles called neutrinos", -0.3));

  const fNotOnly = Math.max(fGhost + 70, cue("isn't only staring out", -0.2));
  const fPointSun = Math.max(fNotOnly + 65, cue("point it at the biggest", -0.3));
  const fTrapYears = Math.max(fPointSun + 90, cue("acting like a giant dark matter trap", -0.3));

  const fPause = Math.max(fTrapYears + 70, cue("pause right there", -0.25));
  const f65B = Math.max(fPause + 65, cue("real experiments on Earth", -0.3));
  const fSqCm = Math.max(f65B + 75, cue("square centimeter", -0.2));

  const fStare = Math.max(fSqCm + 50, cue("Pointing a neutrino telescope", -0.2));
  const fFloodlight = Math.max(fStare + 55, cue("stadium floodlight", -0.25));
  const fFirefly = Math.max(fFloodlight + 40, cue("single firefly", -0.2));

  const fAntarcticEyes = Math.max(fFirefly + 45, cue("buried Antarctic eyes", -0.3));
  const fBlack = Math.max(fAntarcticEyes + 55, cue("turns completely pitch-black", -0.3));

  const fRoadmap = Math.max(fBlack + 70, cue("walk through four clear steps", -0.4));
  const fStep1 = Math.max(fRoadmap + 35, cue("First, how a giant ball", -0.25));
  const fStep2 = Math.max(fStep1 + 100, cue("Second, why sixty-five billion", -0.25));
  const fStep3 = Math.max(fStep2 + 90, cue("Third, how physicists use", -0.25));
  const fStep4 = Math.max(fStep3 + 95, cue("And fourth, why finding nothing", -0.25));
  const fCand2026 = Math.max(fStep4 + 90, cue("brand-new twenty twenty-six", -0.25));

  // Continuous kinetic progress helpers (never static)
  const mountainZoom = ramp(frame, 0, fCavern, 0, 1);
  const plungeProg = ramp(frame, fCavern, fVat + 14, 0, 1);
  const vatZoom = ramp(frame, fVat, fEng, 0, 1);
  const yearCounter = Math.round(ramp(frame, 8, fCavern - 12, 1986, 2026));
  const depthMeters = Math.round(ramp(frame, fCavern, fVat + 10, 0, 1600));
  const xenonFill = ramp(frame, fVat - 6, fQuiet - 10, 0.06, 1);

  return (
    <AbsoluteFill>
      {/* ===================== 1a: 40 Years Surface Peak -> 1b: 1-Mile Plunge -> Cavern ===================== */}
      <StageBeat frame={frame} from={0} to={fVat + 14}>
        {/* Top Mountain Surface peeling away downward */}
        {plungeProg < 0.96 && (
          <div
            style={{
              position: "absolute",
              inset: 0,
              opacity: 1 - clamp01((plungeProg - 0.55) / 0.4),
              overflow: "hidden",
            }}
          >
            <Img
              src={staticFile("solardarkmatter/media/ch0-mountain-surface.jpg")}
              style={{
                width: "100%",
                height: "100%",
                objectFit: "cover",
                transform: `translateY(${-plungeProg * 280}px) scale(${1.0 + mountainZoom * 0.1 + plungeProg * 0.48})`,
              }}
            />
            <div
              style={{
                position: "absolute",
                inset: 0,
                background:
                  "radial-gradient(ellipse 84% 80% at 50% 48%, rgba(4,8,20,0.12) 0%, rgba(4,8,20,0.78) 100%)",
              }}
            />
          </div>
        )}

        {/* Underground Xenon Cavern rising up smoothly as camera plunges 1 mile beneath peak */}
        {plungeProg > 0.18 && (
          <KineticIllustration
            src="solardarkmatter/media/analogy-xenon-cavern.jpg"
            alpha={clamp01((plungeProg - 0.18) / 0.55)}
            progress={clamp01(plungeProg)}
            zoomFrom={0.94}
            zoomTo={1.12}
            panYFrom={95}
            panYTo={0}
            tintOpacity={0.14}
          />
        )}

        <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{ position: "absolute", inset: 0 }}>
          {/* Drifting ambient WIMP particles on 1a */}
          {frame < fCavern + 30 &&
            [0, 1, 2, 3, 4].map((i) => (
              <circle
                key={i}
                cx={((frame * (7.5 + i * 1.1) + i * 360) % 2040) - 60}
                cy={220 + i * 115 + Math.sin(frame * 0.05 + i) * 18}
                r={5.5}
                fill="#cfaeff"
                opacity={0.75 * (1 - plungeProg)}
                style={{ filter: svgGlow("#9d5cff", 8) }}
              />
            ))}

          <BadgeBox
            x={960}
            y={94}
            text={
              frame < fCavern - 10
                ? "40 YEARS · THE SAME UNDERGROUND PLAYBOOK"
                : "DIGGING A CAVERN ONE MILE BENEATH THE ROCK"
            }
            color={frame < fCavern - 10 ? C.cyan : C.gold}
            fontSize={24}
          />

          {/* 1a Bottom 1986 -> 2026 timeline sweep */}
          {frame < fCavern + 18 && (
            <g opacity={fadeWindow(frame, 6, 22, fCavern - 6, fCavern + 16)}>
              <rect x={460} y={850} width={1000} height={116} rx={22} fill="#040814" fillOpacity={0.9} stroke={C.cyan} strokeWidth={2.5} />
              <text x={535} y={916} fontFamily={MONO} fontSize={36} fontWeight={900} fill={C.cyan}>
                {yearCounter}
              </text>
              <line x1={670} y1={906} x2={1395} y2={906} stroke="#1a2c4f" strokeWidth={8} strokeLinecap="round" />
              <line
                x1={670}
                y1={906}
                x2={670 + clamp01(ramp(frame, 8, fCavern - 12)) * 725}
                y2={906}
                stroke={C.gold}
                strokeWidth={8}
                strokeLinecap="round"
              />
              <circle
                cx={670 + clamp01(ramp(frame, 8, fCavern - 12)) * 725}
                cy={906}
                r={12}
                fill="#ffffff"
                style={{ filter: svgGlow(C.gold, 8) }}
              />
            </g>
          )}

          {/* 1b Right-side animated depth shaft gauge during subterranean plunge */}
          {frame >= fCavern - 12 && (
            <g opacity={ramp(frame, fCavern - 12, fCavern + 10)}>
              <rect x={1560} y={240} width={260} height={580} rx={22} fill="#040814" fillOpacity={0.9} stroke={C.gold} strokeWidth={2.5} />
              <text x={1690} y={295} textAnchor="middle" fontFamily={MONO} fontSize={20} fontWeight={800} fill={C.white}>
                DEPTH BELOW PEAK
              </text>
              <line x1={1620} y1={340} x2={1620} y2={700} stroke="#1c2f54" strokeWidth={8} strokeLinecap="round" />
              <line
                x1={1620}
                y1={340}
                x2={1620}
                y2={340 + plungeProg * 360}
                stroke={C.gold}
                strokeWidth={8}
                strokeLinecap="round"
              />
              <circle
                cx={1620}
                cy={340 + plungeProg * 360}
                r={11}
                fill={C.cyan}
                style={{ filter: svgGlow(C.cyan, 10) }}
              />
              <text x={1720} y={530} textAnchor="middle" fontFamily={MONO} fontSize={36} fontWeight={900} fill={C.gold}>
                {depthMeters} m
              </text>
              <text x={1720} y={570} textAnchor="middle" fontFamily={MONO} fontSize={18} fontWeight={700} fill={C.cyan}>
                ~1 MILE DEEP
              </text>
            </g>
          )}
        </svg>
      </StageBeat>

      {/* ===================== 1c: Liquid Xenon Filling & Xe Atoms -> 1d: Dark Wait & Atom Bump -> 2: Blueprint ===================== */}
      <StageBeat frame={frame} from={fVat - 6} to={fNobel + 6}>
        <KineticIllustration
          src="solardarkmatter/media/analogy-xenon-cavern.jpg"
          progress={vatZoom}
          zoomFrom={1.12}
          zoomTo={frame < fEng - 6 ? 1.44 : 1.08}
          panXFrom={0}
          panXTo={frame < fEng - 6 ? 25 : 0}
          panYFrom={0}
          panYTo={frame < fEng - 6 ? -35 : 0}
          tintOpacity={frame >= fQuiet && frame < fEng ? 0.56 : 0.16}
        />

        {(() => {
          const inBumpMacro = frame >= fWaiting - 8 && frame < fEng + 8;
          const bumpOp = inBumpMacro
            ? fadeWindow(frame, fWaiting - 8, fWaiting + 14, fEng - 12, fEng + 8)
            : 0;
          const wimpInX = ramp(frame, fWaiting - 6, fBump, 460, 882);
          const hasCollided = frame >= fBump;
          const postT = clamp01(ramp(frame, fBump, fEng - 6));
          const recoilX = hasCollided ? postT * 135 : 0;
          const wimpDeflectX = hasCollided ? 882 + postT * 540 : wimpInX;
          const wimpDeflectY = hasCollided ? 545 - postT * 210 : 545;
          const engScanX = ramp(frame, fEng - 6, fNobel - 4, 240, 1680);

          return (
            <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{ position: "absolute", inset: 0 }}>
              <defs>
                <linearGradient id="ch0v3_scan" gradientUnits="userSpaceOnUse" x1={engScanX - 90} y1={0} x2={engScanX + 90} y2={0}>
                  <stop offset="0%" stopColor={C.cyan} stopOpacity={0} />
                  <stop offset="50%" stopColor={C.cyan} stopOpacity={0.35} />
                  <stop offset="100%" stopColor={C.cyan} stopOpacity={0} />
                </linearGradient>
                <clipPath id="ch0v3_vatclip">
                  <rect x={715} y={675 - xenonFill * 215} width={440} height={xenonFill * 215} rx={16} />
                </clipPath>
              </defs>

              <BadgeBox
                x={960}
                y={94}
                text={
                  frame < fQuiet - 6
                    ? "TONS OF ULTRA-PURE LIQUID XENON (Xe) FILLING TITANIUM VAT"
                    : frame < fWaiting - 6
                      ? "SITTING QUIETLY IN COMPLETE UNDERGROUND DARKNESS"
                      : frame < fEng - 8
                        ? hasCollided
                          ? "DIRECT BUMP! NUCLEAR RECOIL FLASH"
                          : "WAITING FOR ONE INVISIBLE PARTICLE TO BUMP AN ATOM"
                        : "MOST SENSITIVE ENGINEERING EVER BUILT"
                }
                color={hasCollided && frame < fEng - 8 ? C.gold : C.cyan}
                fontSize={23}
              />

              {/* Liquid fill meniscus + floating Xe molecules around titanium vat (1c -> quiet) */}
              {frame < fEng - 4 && (
                <g opacity={1 - bumpOp * 0.72}>
                  <rect
                    x={715}
                    y={460}
                    width={440}
                    height={215}
                    rx={22}
                    fill="#3ee0ff"
                    fillOpacity={0.2}
                    stroke={C.cyan}
                    strokeWidth={2.2}
                    strokeOpacity={0.55}
                    clipPath="url(#ch0v3_vatclip)"
                  />
                  {/* Liquid rise surface line */}
                  {xenonFill < 0.98 && (
                    <line
                      x1={720}
                      y1={675 - xenonFill * 215}
                      x2={1150}
                      y2={675 - xenonFill * 215}
                      stroke="#9cf3ff"
                      strokeWidth={3.5}
                      style={{ filter: svgGlow(C.cyan, 8) }}
                    />
                  )}

                  {/* 14 hovering labeled Xe molecules inside & around the vat */}
                  {XE_ATOMS.map((a, idx) => {
                    const reveal = clamp01(ramp(frame, fVat - 4 + idx * 3, fVat + 14 + idx * 3));
                    const bobX = Math.sin(frame * 0.055 + a.ph) * 14;
                    const bobY = Math.cos(frame * 0.048 + a.ph * 1.4) * 11;
                    return (
                      <g key={idx} transform={`translate(${a.x + bobX}, ${a.y + bobY})`} opacity={reveal}>
                        <circle r={16} fill="#0b284d" fillOpacity={0.88} stroke={C.cyan} strokeWidth={2.2} />
                        <text x={0} y={5} textAnchor="middle" fontFamily={MONO} fontSize={14} fontWeight={800} fill={C.white}>
                          Xe
                        </text>
                      </g>
                    );
                  })}
                </g>
              )}

              {/* 1d Macro Atom Collision Stage */}
              {bumpOp > 0.02 && (
                <g opacity={bumpOp}>
                  <circle cx={960} cy={545} r={220} fill="#040814" fillOpacity={0.86} stroke={C.cyan} strokeWidth={3} strokeDasharray="10 8" />
                  <text x={960} y={300} textAnchor="middle" fontFamily={MONO} fontSize={20} fontWeight={800} fill={C.cyan}>
                    SINGLE LIQUID XENON ATOM
                  </text>

                  {/* Incoming -> Deflected violet WIMP */}
                  <line
                    x1={460}
                    y1={545}
                    x2={wimpInX}
                    y2={545}
                    stroke="#cfaeff"
                    strokeWidth={4}
                    strokeDasharray="10 6"
                  />
                  {hasCollided && (
                    <line
                      x1={882}
                      y1={545}
                      x2={wimpDeflectX}
                      y2={wimpDeflectY}
                      stroke="#cfaeff"
                      strokeWidth={4}
                      strokeDasharray="10 6"
                    />
                  )}
                  <circle
                    cx={wimpDeflectX}
                    cy={wimpDeflectY}
                    r={17}
                    fill="#9d5cff"
                    stroke="#ffffff"
                    strokeWidth={2.5}
                    style={{ filter: svgGlow("#9d5cff", 14) }}
                  />

                  {/* Central Xe atom physically kicked rightward on fBump */}
                  <g transform={`translate(${960 + recoilX}, 545)`}>
                    <circle r={56} fill="none" stroke={C.cyan} strokeWidth={2} strokeOpacity={0.45} />
                    <circle r={42} fill="#10396e" stroke={C.cyan} strokeWidth={3.5} style={{ filter: svgGlow(C.cyan, 10) }} />
                    <text x={0} y={10} textAnchor="middle" fontFamily={MONO} fontSize={30} fontWeight={900} fill={C.white}>
                      Xe
                    </text>
                  </g>

                  {/* Golden impact shockwave & scintillation flash */}
                  {hasCollided && (
                    <g>
                      <circle
                        cx={910}
                        cy={545}
                        r={24 + postT * 145}
                        fill="none"
                        stroke={C.gold}
                        strokeWidth={5}
                        opacity={1 - postT}
                      />
                      <BadgeBox x={960} y={715} text="TINY RECOIL SIGNAL DETECTED" color={C.gold} fontSize={21} icon="check" />
                    </g>
                  )}
                </g>
              )}

              {/* 2: Blueprint engineering scan */}
              {frame >= fEng - 6 && (
                <g opacity={ramp(frame, fEng - 6, fEng + 12)}>
                  <rect x={engScanX - 90} y={175} width={180} height={730} fill="url(#ch0v3_scan)" />
                  <line x1={engScanX} y1={175} x2={engScanX} y2={905} stroke={C.cyan} strokeWidth={2.5} />
                  <BadgeBox x={960} y={910} text="SUB-NANOMETER ENGINEERING · TITANIUM SHIELDING" color={C.cyan} fontSize={22} icon="check" />
                </g>
              )}
            </svg>
          );
        })()}
      </StageBeat>

      {/* ===================== 3a: 2026 Nobel Medal -> 3b: Wildly Backwards Idea Flip ===================== */}
      <StageBeat frame={frame} from={fNobel - 6} to={fFact + 6}>
        <KineticIllustration
          src="solardarkmatter/media/ch0-nobel-medal.jpg"
          progress={ramp(frame, fNobel, fFact, 0, 1)}
          zoomFrom={1.0}
          zoomTo={1.15}
          panXFrom={-16}
          panXTo={18}
          tintOpacity={frame >= fBackwards ? 0.62 : 0.14}
        />

        {(() => {
          const glintX = ramp(frame, fNobel, fBackwards, 150, 1780);
          const flipAngle = clamp01(ramp(frame, fFlip - 6, fFact - 8)) * 180;
          return (
            <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{ position: "absolute", inset: 0 }}>
              <defs>
                <linearGradient id="ch0v3_glint" gradientUnits="userSpaceOnUse" x1={glintX - 140} y1={0} x2={glintX + 140} y2={1080}>
                  <stop offset="0%" stopColor={C.gold} stopOpacity={0} />
                  <stop offset="50%" stopColor="#fff4c4" stopOpacity={0.22} />
                  <stop offset="100%" stopColor={C.gold} stopOpacity={0} />
                </linearGradient>
              </defs>

              {frame < fBackwards + 10 && (
                <g opacity={1 - clamp01(ramp(frame, fBackwards - 4, fBackwards + 10))}>
                  <polygon points={`${glintX - 180},0 ${glintX},0 ${glintX + 260},1080 ${glintX + 80},1080`} fill="url(#ch0v3_glint)" />
                  <BadgeBox x={960} y={96} text="2026 NOBEL PRIZE IN PHYSICS" color={C.gold} fontSize={28} />
                  <BadgeBox x={960} y={920} text="CONNECTED TO A WILDLY DIFFERENT IDEA" color={C.cyan} fontSize={24} />
                </g>
              )}

              {/* 3b: Old Playbook vs Backwards Flip Strategy */}
              {frame >= fBackwards - 6 && (
                <g opacity={ramp(frame, fBackwards - 6, fBackwards + 14)}>
                  <BadgeBox
                    x={960}
                    y={96}
                    text={frame >= fFlip - 4 ? "IT SOUNDS ALMOST BACKWARDS!" : "FLIPPING THE 40-YEAR PLAYBOOK"}
                    color={C.gold}
                    fontSize={26}
                  />

                  {/* Left Card: Wait Underground */}
                  <rect x={175} y={335} width={600} height={380} rx={26} fill="#071129" fillOpacity={0.94} stroke={C.dim} strokeWidth={3} />
                  <text x={475} y={425} textAnchor="middle" fontFamily={MONO} fontSize={26} fontWeight={800} fill={C.dim}>
                    OLD PLAYBOOK
                  </text>
                  <text x={475} y={530} textAnchor="middle" fontFamily={INTER} fontSize={44} fontWeight={900} fill={C.white}>
                    WAIT IN A CAVE
                  </text>
                  <text x={475} y={595} textAnchor="middle" fontFamily={MONO} fontSize={22} fontWeight={700} fill={C.dim}>
                    PASSIVE · TONS OF XENON
                  </text>

                  {/* Center Rotating 180-deg Reversal Icon */}
                  <g transform={`translate(960, 525) rotate(${flipAngle})`}>
                    <circle r={72} fill="#091836" stroke={C.gold} strokeWidth={4} style={{ filter: svgGlow(C.gold, 12) }} />
                    <SvgArrow x1={-34} y1={-16} x2={34} y2={-16} color={C.gold} width={5} head={13} />
                    <SvgArrow x1={34} y1={16} x2={-34} y2={16} color={C.cyan} width={5} head={13} />
                  </g>

                  {/* Right Card: Use the Sun */}
                  <rect x={1145} y={335} width={600} height={380} rx={26} fill="#071430" fillOpacity={0.95} stroke={C.gold} strokeWidth={3.5} style={{ filter: svgGlow(C.gold, 10) }} />
                  <text x={1445} y={425} textAnchor="middle" fontFamily={MONO} fontSize={26} fontWeight={800} fill={C.gold}>
                    THE REVERSAL
                  </text>
                  <text x={1445} y={530} textAnchor="middle" fontFamily={INTER} fontSize={44} fontWeight={900} fill={C.gold}>
                    TURN SUN INTO TRAP
                  </text>
                  <text x={1445} y={595} textAnchor="middle" fontFamily={MONO} fontSize={22} fontWeight={700} fill={C.cyan}>
                    ACTIVE · SOLAR CORE
                  </text>
                </g>
              )}
            </svg>
          );
        })()}
      </StageBeat>

      {/* ===================== 4a: Established Fact (Medal + Oct 2026) -> 4b: Halzen -> 4c: Antarctica Dive -> 4d: Deep Space Neutrinos ===================== */}
      <StageBeat frame={frame} from={fFact - 6} to={fNotOnly + 6}>
        {frame < fIceCube + 8 && (
          <KineticIllustration
            src="solardarkmatter/media/ch0-nobel-medal.jpg"
            alpha={1 - clamp01(ramp(frame, fHalzen - 6, fHalzen + 14)) * 0.72}
            progress={ramp(frame, fFact, fIceCube, 0, 1)}
            zoomFrom={1.08}
            zoomTo={1.22}
            panXFrom={40}
            panXTo={-30}
            tintOpacity={0.44}
          />
        )}

        {/* 4b Francis Halzen Archival Photo */}
        {frame >= fHalzen - 8 && frame < fBuried + 6 && (
          <div
            style={{
              position: "absolute",
              left: 225,
              top: 230,
              opacity: fadeWindow(frame, fHalzen - 8, fHalzen + 10, fBuried - 10, fBuried + 6),
            }}
          >
            <ArchivalPhotoFrame
              src="solardarkmatter/media/halzen.jpg"
              caption="FRANCIS HALZEN"
              sub="Sole Laureate · 2026 Physics Nobel"
              width={490}
              height={500}
              borderColor={C.gold}
              zoom={1.02 + ramp(frame, fHalzen, fBuried, 0, 0.08)}
            />
          </div>
        )}

        {/* 4c IceCube Surface Lab panning up as camera plunges deep under Antarctic Ice */}
        {frame >= fIceCube - 8 && frame < fGhost + 6 && (() => {
          const dive = ramp(frame, fBuried - 4, fGhost, 0, 1);
          return (
            <div
              style={{
                position: "absolute",
                inset: 0,
                opacity: fadeWindow(frame, fIceCube - 8, fIceCube + 12, fGhost - 8, fGhost + 6) * (1 - dive * 0.85),
                overflow: "hidden",
              }}
            >
              <Img
                src={staticFile("solardarkmatter/media/icecube-lab.jpg")}
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                  transform: `translateY(${-dive * 460}px) scale(${1.02 + ramp(frame, fIceCube, fGhost, 0, 0.1)})`,
                }}
              />
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  background: "radial-gradient(ellipse 85% 80% at 50% 50%, rgba(4,8,20,0.34) 0%, rgba(4,8,20,0.88) 100%)",
                }}
              />
            </div>
          );
        })()}

        <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{ position: "absolute", inset: 0 }}>
          <BadgeBox x={960} y={76} text="ESTABLISHED FACT · 2026 NOBEL PRIZE" color={C.green} fontSize={22} icon="check" />

          {/* 4a Right Date Plaque */}
          {frame < fHalzen + 8 && (
            <g opacity={1 - clamp01(ramp(frame, fHalzen - 6, fHalzen + 8))}>
              <rect x={540} y={325} width={840} height={360} rx={28} fill="#07122b" fillOpacity={0.94} stroke={C.gold} strokeWidth={3.5} style={{ filter: svgGlow(C.gold, 12) }} />
              <text x={960} y={420} textAnchor="middle" fontFamily={MONO} fontSize={28} fontWeight={800} fill={C.green}>
                OFFICIAL ANNOUNCEMENT
              </text>
              <text x={960} y={535} textAnchor="middle" fontFamily={INTER} fontSize={78} fontWeight={900} fill={C.gold}>
                OCTOBER 2026
              </text>
              <text x={960} y={625} textAnchor="middle" fontFamily={MONO} fontSize={28} fontWeight={800} fill={C.white}>
                SOLE LAUREATE · NOBEL PRIZE IN PHYSICS
              </text>
            </g>
          )}

          {/* 4b Halzen -> IceCube arrow & beacon */}
          {frame >= fHalzen - 6 && frame < fBuried + 6 && (
            <g opacity={fadeWindow(frame, fHalzen - 6, fHalzen + 12, fBuried - 10, fBuried + 6)}>
              <SvgArrow x1={760} y1={485} x2={995} y2={485} color={C.cyan} width={5} head={16} />
              <rect x={1045} y={325} width={660} height={330} rx={26} fill="#071430" fillOpacity={0.95} stroke={C.cyan} strokeWidth={3.5} />
              <text x={1375} y={425} textAnchor="middle" fontFamily={MONO} fontSize={26} fontWeight={800} fill={C.cyan}>
                BUILT THE LARGEST EYE ON EARTH
              </text>
              <text x={1375} y={525} textAnchor="middle" fontFamily={INTER} fontSize={72} fontWeight={900} fill={C.white}>
                ICECUBE
              </text>
              <text x={1375} y={595} textAnchor="middle" fontFamily={MONO} fontSize={22} fontWeight={700} fill={C.gold}>
                SOUTH POLE · ANTARCTICA
              </text>
            </g>
          )}

          {/* 4c Buried 1 km³ IceCube Cube Deploying + 4d Deep Space Ghost Neutrinos Striking Array */}
          {frame >= fBuried - 6 && (() => {
            const dep = ramp(frame, fBuried - 4, fGhost - 6, 0.08, 1);
            const muonT = frame >= fGhost - 6 ? ((((frame - fGhost) % 58) + 58) % 58) / 58 : 0;
            const ghostA = ramp(frame, fGhost - 6, fGhost + 14);
            return (
              <g opacity={ramp(frame, fBuried - 6, fBuried + 12)}>
                {/* Ice horizon line */}
                {frame < fGhost + 12 && (
                  <line
                    x1={120}
                    y1={240}
                    x2={1800}
                    y2={240}
                    stroke={C.cyan}
                    strokeWidth={3}
                    strokeDasharray="16 10"
                    opacity={0.7 * (1 - ghostA)}
                  />
                )}

                <IceCubeDetectorBox
                  cx={960}
                  cy={565}
                  size={440}
                  deployProgress={dep}
                  muonProgress={muonT}
                />

                {/* Incoming Deep Space Neutrino Streams */}
                {ghostA > 0.05 &&
                  [-1, 0, 1].map((idx) => {
                    const phase = ((((frame * 0.025 + (idx + 1) * 0.33) % 1) + 1) % 1);
                    const bx = 960 + idx * 145;
                    const by = 140 + phase * 520;
                    return (
                      <g key={idx} opacity={ghostA}>
                        <line x1={bx} y1={140} x2={bx} y2={660} stroke={C.cyan} strokeWidth={2.5} strokeDasharray="14 10" opacity={0.4} />
                        <circle cx={bx} cy={by} r={10} fill={C.cyan} stroke="#ffffff" strokeWidth={2.5} style={{ filter: svgGlow(C.cyan, 12) }} />
                      </g>
                    );
                  })}

                <BadgeBox
                  x={960}
                  y={945}
                  text={
                    frame < fGhost - 6
                      ? "1 FULL CUBIC KILOMETER BURIED IN SOLID ANTARCTIC ICE"
                      : "HIGH-ENERGY GHOST NEUTRINOS FROM DEEP SPACE"
                  }
                  color={C.cyan}
                  fontSize={23}
                  icon="check"
                />
              </g>
            );
          })()}
        </svg>
      </StageBeat>

      {/* ===================== 5: Re-Aim Reticle -> 6a: Photorealistic Earth & Real NASA SDO Sun -> 6b: 4.6B Yr Trap ===================== */}
      <StageBeat frame={frame} from={fNotOnly - 6} to={fPause + 6}>
        {(() => {
          const isRealPair = frame >= fPointSun - 8;
          const isTrapZoom = frame >= fTrapYears - 8;
          const sunX = isTrapZoom ? ramp(frame, fTrapYears - 8, fTrapYears + 24, 500, 960) : 500;
          const sunR = isTrapZoom ? ramp(frame, fTrapYears - 8, fTrapYears + 24, 210, 290) : 210;
          const earthOp = isTrapZoom ? 1 - clamp01(ramp(frame, fTrapYears - 8, fTrapYears + 16)) : isRealPair ? 1 : 0;
          const retX = ramp(frame, fNotOnly, fPointSun - 6, 1380, 500);
          const yrs = ramp(frame, fTrapYears, fPause - 4, 0.1, 4.6);

          return (
            <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{ position: "absolute", inset: 0 }}>
              <defs>
                <clipPath id="ch0v3_sunclip">
                  <circle cx={sunX} cy={545} r={sunR} />
                </clipPath>
                <clipPath id="ch0v3_earthclip">
                  <circle cx={1420} cy={545} r={145} />
                </clipPath>
              </defs>

              <BadgeBox
                x={960}
                y={94}
                text={
                  !isRealPair
                    ? "NOT ONLY DISTANT GALAXIES · SWINGING THE TARGET CLOSER TO HOME"
                    : !isTrapZoom
                      ? "POINTING ICECUBE STRAIGHT AT OUR NEIGHBOR — THE SUN"
                      : "COULD OUR STAR BE A GIANT DARK MATTER TRAP?"
                }
                color={isRealPair ? C.gold : C.cyan}
                fontSize={23}
              />

              {/* 5: Distant Galaxies fading vs rotating reticle slewing left */}
              {!isRealPair && (
                <g opacity={fadeWindow(frame, fNotOnly - 6, fNotOnly + 10, fPointSun - 10, fPointSun + 4)}>
                  {[0, 1, 2, 3].map((i) => (
                    <g key={i} transform={`translate(${1220 + i * 135}, ${290 + (i % 2) * 165})`}>
                      <ellipse rx={44} ry={16} transform="rotate(-24)" fill="none" stroke="#8aa8e8" strokeWidth={2.5} opacity={0.65} />
                      <circle r={6} fill={C.gold} />
                    </g>
                  ))}
                  <g transform={`translate(${retX}, 545) rotate(${frame * 2.5})`}>
                    <circle r={96} fill="none" stroke={C.gold} strokeWidth={3.5} strokeDasharray="24 14" />
                    <line x1={-120} y1={0} x2={-65} y2={0} stroke={C.gold} strokeWidth={3.5} />
                    <line x1={65} y1={0} x2={120} y2={0} stroke={C.gold} strokeWidth={3.5} />
                    <line x1={0} y1={-120} x2={0} y2={-65} stroke={C.gold} strokeWidth={3.5} />
                    <line x1={0} y1={65} x2={0} y2={120} stroke={C.gold} strokeWidth={3.5} />
                  </g>
                </g>
              )}

              {/* 6a/6b Real NASA SDO Sun */}
              {isRealPair && (
                <g>
                  <circle cx={sunX} cy={545} r={sunR + 18} fill="none" stroke="#ff9d2e" strokeWidth={4} opacity={0.55} style={{ filter: svgGlow("#ff8800", 18) }} />
                  <image
                    href={staticFile("solardarkmatter/media/sun-sdo.jpg")}
                    x={sunX - sunR * 1.12}
                    y={545 - sunR * 1.12}
                    width={sunR * 2.24}
                    height={sunR * 2.24}
                    preserveAspectRatio="xMidYMid slice"
                    clipPath="url(#ch0v3_sunclip)"
                  />
                  {!isTrapZoom && (
                    <text x={sunX} y={815} textAnchor="middle" fontFamily={MONO} fontSize={26} fontWeight={900} fill={C.gold}>
                      THE SUN (1,400,000 km)
                    </text>
                  )}

                  {/* Cutaway core dark-matter vortex overlay during 6b */}
                  {isTrapZoom && (
                    <g opacity={ramp(frame, fTrapYears - 4, fTrapYears + 18)}>
                      <SunCutaway cx={sunX} cy={545} r={sunR * 0.96} uid="ch0v3_cut" dmDensity={0.95} cutaway={1} flarePhase={frame} alpha={0.86} />
                      {[0, 1, 2, 3, 4].map((idx) => {
                        const a = (frame * 0.08 + idx * 1.25);
                        const dist = Math.max(18, sunR * (1.25 - (((frame * 0.02 + idx * 0.2) % 1))));
                        return (
                          <circle
                            key={idx}
                            cx={sunX + Math.cos(a) * dist}
                            cy={545 + Math.sin(a) * dist}
                            r={7}
                            fill="#d0b0ff"
                            style={{ filter: svgGlow("#9d5cff", 10) }}
                          />
                        );
                      })}
                      <BadgeBox x={960} y={915} text={`ACCUMULATING FOR ${yrs.toFixed(1)} BILLION YEARS?`} color="#cfaeff" fontSize={24} />
                    </g>
                  )}
                </g>
              )}

              {/* 6a Photorealistic Earth + Sighting Laser from South Pole */}
              {earthOp > 0.02 && (
                <g opacity={earthOp}>
                  <line
                    x1={1420}
                    y1={665}
                    x2={720}
                    y2={545}
                    stroke={C.cyan}
                    strokeWidth={4}
                    strokeDasharray="16 10"
                    strokeDashoffset={-frame * 9}
                    style={{ filter: svgGlow(C.cyan, 10) }}
                  />
                  <image
                    href={staticFile("solardarkmatter/media/ch0-earth-space.jpg")}
                    x={1420 - 190}
                    y={545 - 190}
                    width={380}
                    height={380}
                    preserveAspectRatio="xMidYMid slice"
                    clipPath="url(#ch0v3_earthclip)"
                  />
                  <circle cx={1420} cy={545} r={145} fill="none" stroke={C.cyan} strokeWidth={3} style={{ filter: svgGlow(C.cyan, 10) }} />
                  {/* Glowing South Pole beacon */}
                  <circle cx={1420} cy={665} r={10 + 4 * Math.sin(frame * 0.2)} fill={C.cyan} stroke="#ffffff" strokeWidth={2.5} style={{ filter: svgGlow(C.cyan, 14) }} />
                  <text x={1420} y={745} textAnchor="middle" fontFamily={MONO} fontSize={24} fontWeight={900} fill={C.white}>
                    EARTH · ICECUBE (SOUTH POLE)
                  </text>
                </g>
              )}
            </svg>
          );
        })()}
      </StageBeat>

      {/* ===================== 7: PAUSE RIGHT THERE -> 8: 65B Through Your Fingertip (1 cm²) ===================== */}
      <StageBeat frame={frame} from={fPause - 6} to={fStare + 6}>
        {(() => {
          const isPaused = frame < f65B - 6;
          const isHand = frame >= fSqCm - 8;
          const counterTxt = formatBillions(ramp(frame, f65B - 4, fStare - 12));
          return (
            <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{ position: "absolute", inset: 0 }}>
              <defs>
                <clipPath id="ch0v3_pausesun">
                  <circle cx={isPaused ? 960 : 410} cy={545} r={isPaused ? 220 : 185} />
                </clipPath>
              </defs>

              {/* Background Sun (dimmed when paused, roaring gold during 65B beat) */}
              <image
                href={staticFile("solardarkmatter/media/sun-sdo.jpg")}
                x={(isPaused ? 960 : 410) - 245}
                y={545 - 245}
                width={490}
                height={490}
                preserveAspectRatio="xMidYMid slice"
                clipPath="url(#ch0v3_pausesun)"
                opacity={isPaused ? 0.28 : 0.96}
              />

              {/* 7: Bold Freeze-Frame || PAUSE */}
              {isPaused && (
                <g>
                  <rect x={140} y={140} width={1640} height={800} rx={36} fill="none" stroke={C.red} strokeWidth={5 + 2.5 * Math.sin(frame * 0.22)} />
                  <BadgeBox x={960} y={96} text="HOLD ON · PAUSE RIGHT THERE!" color={C.red} fontSize={26} icon="cross" />
                  <rect x={900} y={460} width={44} height={170} rx={10} fill={C.red} style={{ filter: svgGlow(C.red, 16) }} />
                  <rect x={976} y={460} width={44} height={170} rx={10} fill={C.red} style={{ filter: svgGlow(C.red, 16) }} />
                  <BadgeBox x={960} y={845} text="SOUNDS LIKE A TERRIBLE MISTAKE!" color={C.gold} fontSize={25} />
                </g>
              )}

              {/* 8: 65B Neutrino River hitting Human Thumb 1 cm² Box */}
              {!isPaused && (
                <g opacity={ramp(frame, f65B - 6, f65B + 12)}>
                  <BadgeBox x={960} y={84} text="ESTABLISHED FACT · SOLAR FUSION TORRENT" color={C.green} fontSize={23} icon="check" />

                  {/* Roaring horizontal golden solar neutrino flood rays */}
                  {Array.from({ length: 18 }).map((_, idx) => {
                    const offset = ((((frame * 18 + idx * 95) % 1060) + 1060) % 1060);
                    const yPos = 395 + (idx - 8.5) * 18;
                    return (
                      <line
                        key={idx}
                        x1={560 + offset * 0.65}
                        y1={yPos}
                        x2={640 + offset * 0.65}
                        y2={yPos}
                        stroke={C.gold}
                        strokeWidth={3}
                        opacity={0.78}
                      />
                    );
                  })}

                  {/* Human Hand / Fingertip Silhouette + 1 cm x 1 cm Box */}
                  <g transform="translate(1375, 550)" opacity={isHand ? 1 : 0.45}>
                    <path
                      d="M -65,220 L -65,15 C -65,-85 65,-85 65,15 L 65,220"
                      fill="#12274d"
                      stroke={C.cyan}
                      strokeWidth={4}
                    />
                    {/* Nail curve */}
                    <path d="M -38,10 Q 0,-42 38,10 Q 0,32 -38,10 Z" fill="#1e427a" stroke={C.cyan} strokeWidth={2.2} />
                    {/* 1 cm² glowing square target */}
                    <rect
                      x={-34}
                      y={32}
                      width={68}
                      height={68}
                      rx={8}
                      fill={C.gold}
                      fillOpacity={0.28}
                      stroke={C.gold}
                      strokeWidth={4}
                      style={{ filter: svgGlow(C.gold, 12) }}
                    />
                    <text x={0} y={138} textAnchor="middle" fontFamily={MONO} fontSize={24} fontWeight={900} fill={C.gold}>
                      1 cm²
                    </text>
                    <text x={0} y={196} textAnchor="middle" fontFamily={MONO} fontSize={18} fontWeight={800} fill={C.cyan}>
                      THUMB
                    </text>
                  </g>

                  {/* Huge Live Rocket Counter */}
                  <rect x={540} y={830} width={840} height={110} rx={24} fill="#050d22" fillOpacity={0.95} stroke={C.gold} strokeWidth={3} />
                  <text x={960} y={898} textAnchor="middle" fontFamily={MONO} fontSize={44} fontWeight={900} fill={C.gold}>
                    {counterTxt}
                  </text>
                </g>
              )}
            </svg>
          );
        })()}
      </StageBeat>

      {/* ===================== 9: Stadium Floodlight Glare & Animated Firefly ===================== */}
      <StageBeat frame={frame} from={fStare - 6} to={fAntarcticEyes + 6}>
        <KineticIllustration
          src="solardarkmatter/media/ch0-stadium-floodlight.jpg"
          alpha={clamp01(ramp(frame, fStare - 4, fFloodlight + 8))}
          progress={ramp(frame, fFloodlight - 10, fAntarcticEyes, 0, 1)}
          zoomFrom={1.0}
          zoomTo={1.34}
          panYFrom={25}
          panYTo={-20}
          tintOpacity={0.08}
        />

        {(() => {
          const fireflyProg = ramp(frame, fFirefly - 6, fAntarcticEyes - 4, 0, 1);
          const wingAngle = Math.sin(frame * 1.45) * 32;
          const tailGlow = 0.55 + 0.45 * Math.sin(frame * 0.35);
          const fx = 1285 + Math.sin(frame * 0.08) * 18;
          const fy = 605 + Math.cos(frame * 0.11) * 14;

          return (
            <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{ position: "absolute", inset: 0 }}>
              <defs>
                <radialGradient id="ch0v3_glare" gradientUnits="userSpaceOnUse" cx={960} cy={470} r={540}>
                  <stop offset="0%" stopColor="#fff7d6" stopOpacity={0.34} />
                  <stop offset="55%" stopColor="#ffba42" stopOpacity={0.14} />
                  <stop offset="100%" stopColor="#040814" stopOpacity={0} />
                </radialGradient>
              </defs>

              <circle cx={960} cy={470} r={520 + Math.sin(frame * 0.2) * 28} fill="url(#ch0v3_glare)" />

              <BadgeBox
                x={960}
                y={94}
                text={
                  frame < fFloodlight - 6
                    ? "POINTING ICECUBE STRAIGHT AT THE SUN..."
                    : frame < fFirefly - 4
                      ? "LIKE STARING INTO A BLINDING STADIUM FLOODLIGHT"
                      : "...TO HUNT FOR ONE SINGLE FIREFLY!"
                }
                color={C.gold}
                fontSize={24}
              />

              {/* Animated Tiny Glowing Firefly in Reticle */}
              {frame >= fFirefly - 10 && (
                <g opacity={clamp01(ramp(frame, fFirefly - 10, fFirefly + 6))}>
                  <circle cx={fx} cy={fy} r={86 - fireflyProg * 14} fill="#040814" fillOpacity={0.62} stroke={C.green} strokeWidth={3.5} strokeDasharray="10 8" />
                  <g transform={`translate(${fx}, ${fy})`}>
                    {/* Tiny animated wings */}
                    <ellipse cx={-13} cy={-12} rx={17} ry={8} transform={`rotate(${-35 + wingAngle})`} fill="#d8f5ff" fillOpacity={0.72} />
                    <ellipse cx={13} cy={-12} rx={17} ry={8} transform={`rotate(${35 - wingAngle})`} fill="#d8f5ff" fillOpacity={0.72} />
                    {/* Dark thorax */}
                    <ellipse cx={0} cy={-3} rx={7.5} ry={12} fill="#182238" stroke="#a6c8ff" strokeWidth={1.8} />
                    {/* Bright glowing lime lantern abdomen */}
                    <circle cx={0} cy={13} r={10 + tailGlow * 5} fill="#9dff2e" stroke="#ffffff" strokeWidth={1.8} opacity={0.96} style={{ filter: svgGlow("#9dff2e", 20) }} />
                  </g>
                  <BadgeBox x={fx} y={fy + 132} text="1 TINY FIREFLY IN THE GLARE" color={C.green} fontSize={20} icon="cross" />
                </g>
              )}
            </svg>
          );
        })()}
      </StageBeat>

      {/* ===================== 10: IceCube Lens Wipe Turns Sun Pitch-Black ===================== */}
      <StageBeat frame={frame} from={fAntarcticEyes - 6} to={fRoadmap + 6}>
        {(() => {
          const wipeX = ramp(frame, fBlack - 12, fBlack + 28, 1340, 560);
          const wipeProg = ramp(frame, fBlack - 10, fBlack + 28, 0, 1);
          return (
            <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{ position: "absolute", inset: 0 }}>
              <defs>
                <clipPath id="ch0v3_sunleft">
                  <circle cx={960} cy={545} r={240} />
                </clipPath>
                <clipPath id="ch0v3_lenszone">
                  <rect x={wipeX} y={240} width={1400} height={620} />
                </clipPath>
              </defs>

              <BadgeBox
                x={960}
                y={94}
                text={wipeProg > 0.45 ? "TO ICECUBE'S EYES: THE SUN TURNS PITCH-BLACK" : "YET THROUGH BURIED ANTARCTIC EYES..."}
                color={wipeProg > 0.45 ? C.cyan : C.gold}
                fontSize={25}
                icon={wipeProg > 0.45 ? "check" : undefined}
              />

              {/* Blazing Sun Layer */}
              <circle cx={960} cy={545} r={255} fill="none" stroke="#ff9d2e" strokeWidth={4} opacity={0.55 * (1 - wipeProg * 0.85)} style={{ filter: svgGlow("#ff8800", 16) }} />
              <image
                href={staticFile("solardarkmatter/media/sun-sdo.jpg")}
                x={960 - 270}
                y={545 - 270}
                width={540}
                height={540}
                preserveAspectRatio="xMidYMid slice"
                clipPath="url(#ch0v3_sunleft)"
              />

              {/* Pitch-Black Filter Lens Wiping Over the Sun */}
              <g clipPath="url(#ch0v3_lenszone)">
                <rect x={540} y={255} width={840} height={580} rx={36} fill="#030712" fillOpacity={0.96} />
                {/* Darkened Sun silhouette + single sharp high-energy cyan core beam */}
                <circle cx={960} cy={545} r={240} fill="#040814" stroke={C.cyan} strokeWidth={3} strokeOpacity={0.65} />
                <circle cx={960} cy={545} r={16} fill={C.cyan} style={{ filter: svgGlow(C.cyan, 16) }} />
                <line
                  x1={960}
                  y1={545}
                  x2={1750}
                  y2={545}
                  stroke={C.cyan}
                  strokeWidth={5}
                  strokeDasharray="18 10"
                  strokeDashoffset={-frame * 10}
                  style={{ filter: svgGlow(C.cyan, 12) }}
                />
              </g>

              {/* Glowing vertical lens frame bar */}
              <line x1={wipeX} y1={255} x2={wipeX} y2={835} stroke={C.cyan} strokeWidth={5} style={{ filter: svgGlow(C.cyan, 12) }} />
              <text x={wipeX} y={235} textAnchor="middle" fontFamily={MONO} fontSize={20} fontWeight={800} fill={C.cyan}>
                ICECUBE HIGH-ENERGY FILTER
              </text>

              {wipeProg > 0.55 && (
                <BadgeBox x={960} y={910} text="65 BILLION NORMAL NEUTRINOS VANISH COMPLETELY" color={C.cyan} fontSize={22} icon="check" alpha={clamp01((wipeProg - 0.55) / 0.45)} />
              )}
            </svg>
          );
        })()}
      </StageBeat>

      {/* ===================== 11: Intro Strip -> 12..15: Focused Per-Step Visuals (ZERO tiny text!) ===================== */}
      <StageBeat frame={frame} from={fRoadmap - 6} to={cue.len}>
        {(() => {
          const activeStep =
            frame < fStep1 - 6
              ? 0
              : frame < fStep2 - 6
                ? 1
                : frame < fStep3 - 6
                  ? 2
                  : frame < fStep4 - 6
                    ? 3
                    : 4;

          const stepTitles = [
            "HOW THIS WORKS · FOUR CLEAR STEPS",
            "01 · HOW HOT GAS TRAPS AN INVISIBLE GHOST",
            "02 · WHY 65 BILLION NEUTRINOS VANISH",
            "03 · EARTH AS A 12,700 km COSMIC SHIELD",
            "04 · WHY FINDING ZERO KILLED A FAMOUS THEORY",
          ];
          const stepCols = [C.cyan, "#c09cff", C.gold, C.cyan, C.green];

          const pLeadX = 280 + clamp01(ramp(frame, fStep1, fStep1 + 48)) * 560;
          const pTrapT = ramp(frame, fStep1 + 36, fStep2 - 12, 0, 1);
          const swT = (((frame * 0.03) % 1) + 1) % 1;
          const slashProg = clamp01(ramp(frame, fStep4 + 22, fCand2026 - 10));
          const cand2026Op = ramp(frame, fCand2026 - 8, fCand2026 + 14);

          return (
            <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{ position: "absolute", inset: 0 }}>
              <defs>
                <clipPath id="ch0v3_step1sun">
                  <circle cx={1360} cy={585} r={195} />
                </clipPath>
                <clipPath id="ch0v3_step3earth">
                  <circle cx={960} cy={575} r={190} />
                </clipPath>
              </defs>

              {/* Top Clean Stepper Header */}
              {[1, 2, 3, 4].map((num) => {
                const isOn = activeStep === num || (activeStep === 0 && frame >= fRoadmap + (num - 1) * 8);
                const bx = 735 + (num - 1) * 150;
                const col = stepCols[num];
                return (
                  <g key={num} opacity={isOn ? 1 : 0.32}>
                    <rect
                      x={bx - 52}
                      y={42}
                      width={104}
                      height={48}
                      rx={14}
                      fill={isOn ? `${col}28` : "#07122b"}
                      stroke={col}
                      strokeWidth={isOn ? 3 : 2}
                    />
                    <text x={bx} y={74} textAnchor="middle" fontFamily={MONO} fontSize={23} fontWeight={900} fill={col}>
                      0{num}
                    </text>
                  </g>
                );
              })}

              <text x={960} y={168} textAnchor="middle" fontFamily={INTER} fontSize={44} fontWeight={900} fill={stepCols[activeStep]}>
                {stepTitles[activeStep]}
              </text>

              {/* Step 0: Big 4-Tile Launch Grid */}
              {activeStep === 0 && (
                <g opacity={ramp(frame, fRoadmap - 6, fRoadmap + 12)}>
                  {[
                    { n: "01", lbl: "SOLAR TRAP", col: "#c09cff" },
                    { n: "02", lbl: "PITCH-BLACK SUN", col: C.gold },
                    { n: "03", lbl: "EARTH SHIELD", col: C.cyan },
                    { n: "04", lbl: "ZERO -> DISCOVERY", col: C.green },
                  ].map((t, i) => {
                    const cx = 360 + i * 400;
                    const pop = ramp(frame, fRoadmap + i * 7, fRoadmap + i * 7 + 16);
                    return (
                      <g key={i} transform={`translate(${cx}, 560) scale(${0.85 + 0.15 * pop})`} opacity={pop}>
                        <rect x={-165} y={-175} width={330} height={350} rx={28} fill="#07122b" stroke={t.col} strokeWidth={3.5} style={{ filter: svgGlow(t.col, 10) }} />
                        <text x={0} y={-25} textAnchor="middle" fontFamily={MONO} fontSize={92} fontWeight={900} fill={t.col}>
                          {t.n}
                        </text>
                        <text x={0} y={75} textAnchor="middle" fontFamily={MONO} fontSize={26} fontWeight={800} fill={C.white}>
                          {t.lbl}
                        </text>
                      </g>
                    );
                  })}
                </g>
              )}

              {/* Step 1: Glides Through Solid Lead -> Trapped Inside Sun */}
              {activeStep === 1 && (
                <g opacity={ramp(frame, fStep1 - 6, fStep1 + 12)}>
                  {/* Lead slab on left */}
                  <rect x={520} y={365} width={150} height={420} rx={16} fill="#253552" stroke="#9eb6de" strokeWidth={3.5} />
                  <text x={595} y={840} textAnchor="middle" fontFamily={MONO} fontSize={26} fontWeight={900} fill="#9eb6de">
                    SOLID LEAD
                  </text>
                  <line x1={280} y1={585} x2={pLeadX} y2={585} stroke="#cfaeff" strokeWidth={5} strokeDasharray="12 8" />
                  <circle cx={pLeadX} cy={585} r={18} fill="#9d5cff" stroke="#ffffff" strokeWidth={2.5} style={{ filter: svgGlow("#9d5cff", 12) }} />
                  <SvgArrow x1={890} y1={585} x2={1065} y2={585} color={C.gold} width={5} head={16} />

                  {/* Real NASA Sun catching spiral particle */}
                  <image
                    href={staticFile("solardarkmatter/media/sun-sdo.jpg")}
                    x={1360 - 215}
                    y={585 - 215}
                    width={430}
                    height={430}
                    preserveAspectRatio="xMidYMid slice"
                    clipPath="url(#ch0v3_step1sun)"
                  />
                  <SunCutaway cx={1360} cy={585} r={195} uid="ch0v3_s1sun" dmDensity={0.9} cutaway={1} flarePhase={frame} alpha={0.85} />
                  <circle
                    cx={1360 + Math.cos(pTrapT * 10) * (170 * (1 - pTrapT * 0.85))}
                    cy={585 + Math.sin(pTrapT * 10) * (170 * (1 - pTrapT * 0.85))}
                    r={14}
                    fill={C.gold}
                    style={{ filter: svgGlow(C.gold, 12) }}
                  />
                  <text x={1360} y={840} textAnchor="middle" fontFamily={MONO} fontSize={26} fontWeight={900} fill={C.gold}>
                    CAUGHT INSIDE HOT GAS
                  </text>
                </g>
              )}

              {/* Step 2: 65B Golden Neutrinos Vanish at IceCube Filter */}
              {activeStep === 2 && (
                <g opacity={ramp(frame, fStep2 - 6, fStep2 + 12)}>
                  <text x={450} y={320} textAnchor="middle" fontFamily={MONO} fontSize={30} fontWeight={900} fill={C.gold}>
                    65 BILLION / cm² / s
                  </text>
                  {Array.from({ length: 16 }).map((_, i) => {
                    const px = 210 + ((swT + i * 0.13) % 1) * 725;
                    const py = 390 + (i % 4) * 96 + Math.sin(frame * 0.15 + i) * 14;
                    return (
                      <circle
                        key={i}
                        cx={px}
                        cy={py}
                        r={10}
                        fill={C.gold}
                        opacity={px > 880 ? Math.max(0, (935 - px) / 55) : 0.9}
                      />
                    );
                  })}
                  <rect x={935} y={300} width={50} height={520} rx={25} fill="#081b38" stroke={C.cyan} strokeWidth={4} style={{ filter: svgGlow(C.cyan, 14) }} />
                  <text x={960} y={885} textAnchor="middle" fontFamily={MONO} fontSize={25} fontWeight={900} fill={C.cyan}>
                    ICECUBE ENERGY THRESHOLD
                  </text>
                  <text x={1440} y={595} textAnchor="middle" fontFamily={INTER} fontSize={74} fontWeight={900} fill={C.dim}>
                    PITCH-BLACK
                  </text>
                </g>
              )}

              {/* Step 3: Realistic Earth Blocks Cosmic Rain Below South Pole */}
              {activeStep === 3 && (
                <g opacity={ramp(frame, fStep3 - 6, fStep3 + 12)}>
                  {/* Blocked Red Cosmic Rays from above */}
                  {[0, 1, 2, 3, 4, 5].map((i) => {
                    const rx = 740 + i * 88;
                    const drop = Math.min(340, 220 + ((frame * 11 + i * 45) % 160));
                    return (
                      <g key={i}>
                        <line x1={rx} y1={220} x2={rx} y2={drop} stroke={C.red} strokeWidth={3.5} opacity={0.75} />
                        <SvgCross x={rx} y={355} size={18} color={C.red} />
                      </g>
                    );
                  })}
                  <image
                    href={staticFile("solardarkmatter/media/ch0-earth-space.jpg")}
                    x={960 - 245}
                    y={575 - 245}
                    width={490}
                    height={490}
                    preserveAspectRatio="xMidYMid slice"
                    clipPath="url(#ch0v3_step3earth)"
                  />
                  <circle cx={960} cy={575} r={190} fill="none" stroke={C.cyan} strokeWidth={3.5} style={{ filter: svgGlow(C.cyan, 10) }} />
                  {/* Clean upward cyan neutrino arrow straight through Earth */}
                  <line
                    x1={960}
                    y1={960}
                    x2={960}
                    y2={745}
                    stroke={C.cyan}
                    strokeWidth={6}
                    strokeDasharray="16 10"
                    strokeDashoffset={-frame * 10}
                    style={{ filter: svgGlow(C.cyan, 14) }}
                  />
                  <BadgeBox x={960} y={965} text="12,700 km ROCK SHIELD" color={C.cyan} fontSize={24} icon="check" />
                </g>
              )}

              {/* Step 4: Giant 0 Slashes WIMP MIRACLE -> 2026 Candidate On Trial */}
              {activeStep === 4 && (
                <g opacity={ramp(frame, fStep4 - 6, fStep4 + 12)}>
                  {/* Left: ZERO slashes famous WIMP Miracle */}
                  <rect x={210} y={310} width={690} height={470} rx={28} fill="#140914" stroke={C.red} strokeWidth={3.5} />
                  <text x={555} y={475} textAnchor="middle" fontFamily={INTER} fontSize={62} fontWeight={900} fill={C.white}>
                    WIMP MIRACLE
                  </text>
                  <line
                    x1={295}
                    y1={455}
                    x2={295 + slashProg * 520}
                    y2={455}
                    stroke={C.red}
                    strokeWidth={12}
                    strokeLinecap="round"
                    style={{ filter: svgGlow(C.red, 12) }}
                  />
                  <text x={555} y={640} textAnchor="middle" fontFamily={MONO} fontSize={92} fontWeight={900} fill={C.red}>
                    0 HITS
                  </text>
                  <BadgeBox x={555} y={845} text="FAMOUS THEORY RULED OUT" color={C.red} fontSize={22} icon="cross" />

                  {/* Right: 2026 Candidate on Trial */}
                  <g opacity={Math.max(0.2, cand2026Op)}>
                    <rect
                      x={1020}
                      y={310}
                      width={690}
                      height={470}
                      rx={28}
                      fill="#071430"
                      stroke={C.cyan}
                      strokeWidth={4}
                      style={{ filter: svgGlow(C.cyan, 14) }}
                    />
                    <g transform={`translate(1365, 505) rotate(${frame * 1.8})`}>
                      <circle r={96} fill="none" stroke={C.gold} strokeWidth={3.5} strokeDasharray="22 14" />
                    </g>
                    <text x={1365} y={525} textAnchor="middle" fontFamily={INTER} fontSize={66} fontWeight={900} fill={C.gold}>
                      2026
                    </text>
                    <text x={1365} y={685} textAnchor="middle" fontFamily={MONO} fontSize={28} fontWeight={900} fill={C.white}>
                      NEW CANDIDATE ON TRIAL
                    </text>
                    <BadgeBox x={1365} y={845} text="PUT TO THE TEST NEXT" color={C.gold} fontSize={22} />
                  </g>
                </g>
              )}
            </svg>
          );
        })()}
      </StageBeat>

      {/* Smooth Bottom Persistent Subtle Label on Silent Beats */}
      <MinimalLabel x={960} y={1020} text="" color={C.dim} size={18} align="center" />
    </AbsoluteFill>
  );
};
