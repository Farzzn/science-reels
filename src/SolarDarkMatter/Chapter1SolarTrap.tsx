import React from "react";
import { AbsoluteFill, Img, staticFile, useCurrentFrame } from "remotion";
import { C, INTER, MONO, svgGlow } from "../FiveHundredMileEmail/theme";
import { MinimalLabel } from "../CosmicSpeedLimit/ui";
import { makeSdmCue } from "./timing";
import {
  BadgeBox,
  FactModelPill,
  KineticIllustration,
  StageBeat,
  SunCutaway,
  SvgArrow,
  SvgCheck,
  SvgCross,
  SvgLock,
  clamp01,
  fadeWindow,
  ramp,
} from "./visuals";

const cue = makeSdmCue("ch1");

export const Chapter1SolarTrap: React.FC = () => {
  const frame = useCurrentFrame();

  // Strictly monotonic sentence & clause cues anchored to ch1 words.json
  const fAstronFact = Math.max(20, cue("established astronomical fact", -0.3));
  const fSpinFast = Math.max(fAstronFact + 35, cue("spinning far too fast", -0.3));
  const fInvis = Math.max(fSpinFast + 35, cue("Something invisible", -0.3));
  const fFiveToOne = Math.max(fInvis + 35, cue("five to one", -0.4));
  const fDarkMatter = Math.max(fFiveToOne + 18, cue("call it dark matter", -0.3));

  const fOpenQ = Math.max(fDarkMatter + 25, cue("open question", -0.3));
  const fWimpModel = Math.max(fOpenQ + 35, cue("leading theoretical model", -0.3));
  const fWimpLetters = Math.max(fWimpModel + 35, cue("Weakly Interacting Massive Particles", -0.3));
  const fHypoth = Math.max(fWimpLetters + 35, cue("WIMP is a hypothesis", -0.3));
  const fBrutalTest = Math.max(fHypoth + 35, cue("put that hypothesis", -0.3));

  const fOrbit220 = Math.max(fBrutalTest + 35, cue("entire Solar System", -0.3));
  const fSpeed220 = Math.max(fOrbit220 + 25, cue("two hundred twenty kilometers", -0.3));
  const fUSA = Math.max(fSpeed220 + 30, cue("entire United States", -0.3));

  const fPlow = Math.max(fUSA + 35, cue("plow headfirst", -0.3));
  const fRoom = Math.max(fPlow + 35, cue("through your room", -0.3));
  const fFlySun = Math.max(fRoom + 25, cue("straight through the Sun", -0.3));

  const fObj = Math.max(fFlySun + 30, cue("obvious objection", -0.3));
  const fLead = Math.max(fObj + 30, cue("solid lead walls", -0.3));

  const fBowl = Math.max(fLead + 35, cue("glass marble", -0.3));
  const fNoBottom = Math.max(fBowl + 30, cue("nothing sits at the bottom", -0.3));
  const fFliesOut = Math.max(fNoBottom + 40, cue("flies out the other side", -0.3));
  const fNoTrap = Math.max(fFliesOut + 20, cue("No trap.", -0.3));
  const fBumper = Math.max(fNoTrap + 18, cue("rubber pinball bumper", -0.3));

  const fWeakModel = Math.max(fBumper + 35, cue("In the WIMP model", -0.3));
  const fWeakForce = Math.max(fWeakModel + 35, cue("weak nuclear force", -0.3));
  const fClips = Math.max(fWeakForce + 35, cue("clips an ordinary atomic", -0.3));
  const fGrazeBumper = Math.max(fClips + 30, cue("grazing that bumper", -0.3));
  const fChangesAll = Math.max(fGrazeBumper + 25, cue("single bump changes everything", -0.3));

  const fFallsGrav = Math.max(fChangesAll + 30, cue("Sun's immense gravity", -0.3));
  const fSurf618 = Math.max(fFallsGrav + 35, cue("six hundred eighteen", -0.3));
  const fCore1300 = Math.max(fSurf618 + 30, cue("one thousand three hundred", -0.3));
  const fGrazeH = Math.max(fCore1300 + 30, cue("grazes just one hydrogen", -0.3));
  const fSnapShut = Math.max(fGrazeH + 40, cue("snaps shut into a trap", -0.3));

  const fSlowMarble = Math.max(fSnapShut + 25, cue("slowed marble", -0.3));
  const fWideLoop = Math.max(fSlowMarble + 35, cue("wide loop", -0.3));
  const fCenter = Math.max(fWideLoop + 35, cue("settles right at the dead center", -0.3));
  const fStray = Math.max(fCenter + 25, cue("One stray bounce", -0.3));
  const f46B = Math.max(fStray + 35, cue("four-point-six billion years", -0.3));
  const fIfRight = Math.max(f46B + 25, cue("If the WIMP model is right", -0.3));

  return (
    <AbsoluteFill>
      {/* ===================== BEAT 1: Fact vs Theoretical Model Split ===================== */}
      <StageBeat frame={frame} from={0} to={fAstronFact + 6}>
        {(() => {
          const splitH = ramp(frame, 8, Math.max(30, fAstronFact - 35), 0, 620);
          const slideX = (1 - ramp(frame, 6, Math.max(36, fAstronFact - 40))) * 46;
          return (
            <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{ position: "absolute", inset: 0 }}>
              <BadgeBox x={960} y={96} text="BEFORE LOOKING AT THE SUN · DRAW ONE CLEAR LINE" color={C.cyan} fontSize={23} />

              <line
                x1={960}
                y1={230}
                x2={960}
                y2={230 + splitH}
                stroke={C.white}
                strokeWidth={4}
                strokeOpacity={0.55}
              />

              {/* Left: Established Fact */}
              <g transform={`translate(${-slideX}, 0)`}>
                <rect x={165} y={245} width={690} height={585} rx={28} fill="#061b1c" fillOpacity={0.93} stroke={C.green} strokeWidth={3.5} style={{ filter: svgGlow(C.green, 12) }} />
                <SvgCheck x={510} y={380} size={64} color={C.green} />
                <text x={510} y={505} textAnchor="middle" fontFamily={INTER} fontSize={50} fontWeight={900} fill={C.green}>
                  ESTABLISHED FACT
                </text>
                <text x={510} y={585} textAnchor="middle" fontFamily={MONO} fontSize={24} fontWeight={800} fill={C.white}>
                  MEASURED GRAVITY IN GALAXIES
                </text>
                <BadgeBox x={510} y={715} text="PROVEN BY OBSERVATION" color={C.green} fontSize={20} icon="check" />
              </g>

              {/* Right: Theoretical Model */}
              <g transform={`translate(${slideX}, 0)`}>
                <rect x={1065} y={245} width={690} height={585} rx={28} fill="#140c2b" fillOpacity={0.93} stroke="#b687ff" strokeWidth={3.5} style={{ filter: svgGlow("#9d5cff", 12) }} />
                <circle cx={1410} cy={380} r={42} fill="none" stroke="#c09cff" strokeWidth={3.5} strokeDasharray="10 8" />
                <text x={1410} y={393} textAnchor="middle" fontFamily={MONO} fontSize={42} fontWeight={900} fill="#c09cff">?</text>
                <text x={1410} y={505} textAnchor="middle" fontFamily={INTER} fontSize={50} fontWeight={900} fill="#cfaeff">
                  THEORETICAL MODEL
                </text>
                <text x={1410} y={585} textAnchor="middle" fontFamily={MONO} fontSize={24} fontWeight={800} fill={C.white}>
                  HYPOTHESIS · UNPROVEN PARTICLE
                </text>
                <BadgeBox x={1410} y={715} text="STILL BEING TESTED" color="#cfaeff" fontSize={20} />
              </g>
            </svg>
          );
        })()}
      </StageBeat>

      {/* ===================== BEAT 2-5: Photorealistic Milky Way · Fly-Apart vs 5:1 Halo ===================== */}
      <StageBeat frame={frame} from={fAstronFact - 6} to={fOpenQ + 6}>
        {(() => {
          const galShift = ramp(frame, fFiveToOne - 12, fFiveToOne + 14, 0, -255);
          const galRot = ramp(frame, fAstronFact, fOpenQ, 0, 26);
          const escapeProg = ramp(frame, fSpinFast - 4, fInvis + 12, 0, 1);
          const haloIn = ramp(frame, fInvis - 6, fDarkMatter + 8, 0, 1);
          const pullBack = haloIn;

          return (
            <div style={{ position: "absolute", inset: 0 }}>
              {/* Real Generated Milky Way Galaxy slowly rotating and sliding left for 5:1 card */}
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  overflow: "hidden",
                }}
              >
                <Img
                  src={staticFile("solardarkmatter/media/ch1-milky-way.jpg")}
                  style={{
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                    transform: `translateX(${galShift * 0.55}px) scale(${1.32 + ramp(frame, fAstronFact, fOpenQ, 0, 0.12)}) rotate(${galRot * 0.18}deg)`,
                  }}
                />
                <div
                  style={{
                    position: "absolute",
                    inset: 0,
                    background: "radial-gradient(ellipse 84% 78% at 50% 50%, rgba(4,8,20,0.08) 0%, rgba(4,8,20,0.88) 100%)",
                  }}
                />
              </div>

              <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{ position: "absolute", inset: 0 }}>
                <defs>
                  <radialGradient id="ch1v3_halo" gradientUnits="userSpaceOnUse" cx={960 + galShift} cy={545} r={540}>
                    <stop offset="0%" stopColor="#9d5cff" stopOpacity={0} />
                    <stop offset="55%" stopColor="#8545ff" stopOpacity={0.28} />
                    <stop offset="85%" stopColor="#6c2de8" stopOpacity={0.18} />
                    <stop offset="100%" stopColor="#040814" stopOpacity={0} />
                  </radialGradient>
                </defs>

                <FactModelPill kind="fact" x={960} y={44} />
                <BadgeBox
                  x={960}
                  y={108}
                  text={
                    frame < fSpinFast - 8
                      ? "MILKY WAY GALAXY · MEASURING OUTER STAR ORBITS"
                      : frame < fInvis - 6
                        ? "STARS SPINNING TOO FAST FOR VISIBLE MATTER ALONE!"
                        : frame < fDarkMatter - 4
                          ? "INVISIBLE GRAVITY OUTWEIGHS ORDINARY ATOMS ~5 TO 1"
                          : "DARK MATTER · ESTABLISHED BY GRAVITY"
                  }
                  color={frame < fSpinFast - 8 ? C.cyan : frame < fInvis - 6 ? C.red : C.green}
                  fontSize={23}
                  icon={frame >= fInvis - 6 ? "check" : undefined}
                />

                {/* Invisible Dark Matter Halo binding the galaxy */}
                {haloIn > 0.02 && (
                  <g opacity={haloIn}>
                    <ellipse
                      cx={960 + galShift}
                      cy={545}
                      rx={520 * (0.65 + 0.35 * haloIn)}
                      ry={355 * (0.65 + 0.35 * haloIn)}
                      fill="url(#ch1v3_halo)"
                      stroke="#a67aff"
                      strokeWidth={3.5}
                      strokeDasharray="16 10"
                      style={{ filter: svgGlow("#9d5cff", 14) }}
                    />
                  </g>
                )}

                {/* Orbiting outer star tracers — fling outward red when too fast, lock gold when halo grabs them */}
                {[0, 1, 2, 3, 4, 5].map((i) => {
                  const baseAng = (i * 60 * Math.PI) / 180 + galRot * 0.06;
                  const driftOut = escapeProg * (1 - pullBack * 0.92) * 145;
                  const rx = 460 + driftOut;
                  const ry = 250 + driftOut * 0.55;
                  const sx = 960 + galShift + Math.cos(baseAng) * rx;
                  const sy = 545 + Math.sin(baseAng) * ry;
                  const col = escapeProg > 0.2 && pullBack < 0.5 ? C.red : C.gold;
                  return (
                    <g key={i}>
                      <circle cx={sx} cy={sy} r={9} fill={col} stroke="#ffffff" strokeWidth={2} style={{ filter: svgGlow(col, 10) }} />
                      {escapeProg > 0.25 && pullBack < 0.45 && (
                        <SvgArrow
                          x1={sx}
                          y1={sy}
                          x2={sx + Math.cos(baseAng) * 58}
                          y2={sy + Math.sin(baseAng) * 38}
                          color={C.red}
                          width={3}
                          head={10}
                        />
                      )}
                    </g>
                  );
                })}

                {/* 5:1 Invisible Mass Comparison Card on Right */}
                {frame >= fFiveToOne - 12 && (
                  <g opacity={ramp(frame, fFiveToOne - 12, fFiveToOne + 10)}>
                    <rect x={1220} y={285} width={560} height={470} rx={26} fill="#061026" fillOpacity={0.94} stroke={C.green} strokeWidth={3.2} />
                    <text x={1500} y={350} textAnchor="middle" fontFamily={MONO} fontSize={23} fontWeight={800} fill={C.green}>
                      GALAXY MASS RATIO
                    </text>

                    {/* Visible 1x bar */}
                    <text x={1275} y={425} fontFamily={MONO} fontSize={20} fontWeight={700} fill={C.cyan}>VISIBLE ATOMS · 1×</text>
                    <rect x={1275} y={445} width={450} height={32} rx={12} fill="#122140" />
                    <rect x={1275} y={445} width={90} height={32} rx={12} fill={C.cyan} />

                    {/* Dark Matter 5x bar */}
                    <text x={1275} y={540} fontFamily={MONO} fontSize={20} fontWeight={800} fill="#cfaeff">DARK MATTER · ~5×</text>
                    <rect x={1275} y={560} width={450} height={38} rx={12} fill="#122140" />
                    <rect
                      x={1275}
                      y={560}
                      width={ramp(frame, fFiveToOne - 8, fDarkMatter + 8, 90, 440)}
                      height={38}
                      rx={12}
                      fill="#9d5cff"
                      style={{ filter: svgGlow("#9d5cff", 10) }}
                    />

                    {frame >= fDarkMatter - 4 && (
                      <BadgeBox x={1500} y={680} text="DARK MATTER CONFIRMED" color={C.green} fontSize={22} icon="check" alpha={ramp(frame, fDarkMatter - 4, fDarkMatter + 10)} />
                    )}
                  </g>
                )}
              </svg>
            </div>
          );
        })()}
      </StageBeat>

      {/* ===================== BEAT 6-9: Open Question -> WIMP Acronym -> Hypothesis -> Solar Test ===================== */}
      <StageBeat frame={frame} from={fOpenQ - 6} to={fOrbit220 + 6}>
        {(() => {
          const isWimp = frame >= fWimpModel - 6;
          const isHypoth = frame >= fHypoth - 6;
          const isSunTest = frame >= fBrutalTest - 6;
          const sunTestZoom = ramp(frame, fBrutalTest - 6, fOrbit220, 0.72, 1.08);
          return (
            <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{ position: "absolute", inset: 0 }}>
              <defs>
                <clipPath id="ch1v3_testsun">
                  <circle cx={960} cy={565} r={220 * sunTestZoom} />
                </clipPath>
              </defs>

              <FactModelPill kind="model" x={960} y={44} />
              <BadgeBox
                x={960}
                y={108}
                text={
                  !isWimp
                    ? "THE OPEN QUESTION · WHAT IS DARK MATTER MADE OF?"
                    : isSunTest
                      ? "CAN THE SUN PUT THIS HYPOTHESIS TO A BRUTAL TEST?"
                      : isHypoth
                        ? "REMEMBER: A WIMP IS A HYPOTHESIS — NOT PROVEN!"
                        : "LEADING MODEL · WIMPs"
                }
                color={isSunTest ? C.gold : isHypoth ? C.gold : "#cfaeff"}
                fontSize={23}
              />

              {/* 6: Open Question Mystery Scan */}
              {!isWimp && (
                <g>
                  {[0, 1, 2].map((i) => {
                    const cx = 560 + i * 400;
                    const pulse = 0.7 + 0.3 * Math.sin(frame * 0.14 + i);
                    return (
                      <g key={i} transform={`translate(${cx}, 530)`} opacity={pulse}>
                        <circle r={125} fill="#0e1233" stroke="#9d5cff" strokeWidth={3} strokeDasharray="14 10" />
                        <text x={0} y={32} textAnchor="middle" fontFamily={INTER} fontSize={112} fontWeight={900} fill="#cfaeff">
                          ?
                        </text>
                      </g>
                    );
                  })}
                  <BadgeBox x={960} y={845} text="COMPLETELY UNKNOWN IDENTITY" color="#cfaeff" fontSize={24} />
                </g>
              )}

              {/* 7-8: W-I-M-P 4 Kinetic Letter Tiles + Swarm & Hypothesis Stamp */}
              {isWimp && !isSunTest && (
                <g opacity={ramp(frame, fWimpModel - 6, fWimpModel + 12)}>
                  {[
                    { ch: "W", full: "WEAKLY", col: C.cyan },
                    { ch: "I", full: "INTERACTING", col: "#cfaeff" },
                    { ch: "M", full: "MASSIVE", col: C.gold },
                    { ch: "P", full: "PARTICLES", col: C.green },
                  ].map((item, idx) => {
                    const tOn = clamp01(ramp(frame, fWimpLetters - 6 + idx * 8, fWimpLetters + 10 + idx * 8));
                    const active = isHypoth ? 0.55 : tOn;
                    const cx = 375 + idx * 390;
                    return (
                      <g key={item.ch} transform={`translate(${cx}, 500) scale(${0.86 + 0.14 * Math.max(0.4, tOn)})`} opacity={Math.max(0.25, active)}>
                        <rect x={-160} y={-195} width={320} height={390} rx={28} fill="#07122b" stroke={item.col} strokeWidth={3.5} style={{ filter: svgGlow(item.col, 10) }} />
                        <text x={0} y={-20} textAnchor="middle" fontFamily={INTER} fontSize={118} fontWeight={900} fill={item.col}>
                          {item.ch}
                        </text>
                        <text x={0} y={95} textAnchor="middle" fontFamily={MONO} fontSize={28} fontWeight={900} fill={C.white}>
                          {item.full}
                        </text>
                      </g>
                    );
                  })}

                  {isHypoth && (
                    <g opacity={ramp(frame, fHypoth - 6, fHypoth + 10)}>
                      <rect x={440} y={415} width={1040} height={170} rx={26} fill="#1f1204" fillOpacity={0.95} stroke={C.gold} strokeWidth={4} style={{ filter: svgGlow(C.gold, 16) }} />
                      <text x={960} y={518} textAnchor="middle" fontFamily={INTER} fontSize={54} fontWeight={900} fill={C.gold}>
                        HYPOTHESIS · NOT PROVEN PARTICLE
                      </text>
                    </g>
                  )}
                </g>
              )}

              {/* 9: Sun + Golden Test Crosshairs */}
              {isSunTest && (
                <g opacity={ramp(frame, fBrutalTest - 6, fBrutalTest + 12)}>
                  <image
                    href={staticFile("solardarkmatter/media/sun-sdo.jpg")}
                    x={960 - 250 * sunTestZoom}
                    y={565 - 250 * sunTestZoom}
                    width={500 * sunTestZoom}
                    height={500 * sunTestZoom}
                    preserveAspectRatio="xMidYMid slice"
                    clipPath="url(#ch1v3_testsun)"
                  />
                  <circle cx={960} cy={565} r={240 * sunTestZoom} fill="none" stroke={C.gold} strokeWidth={3.5} strokeDasharray="24 14" />
                  <BadgeBox x={960} y={910} text="PUTTING WIMPs THROUGH A SOLAR TEST" color={C.gold} fontSize={24} />
                </g>
              )}
            </svg>
          );
        })()}
      </StageBeat>

      {/* ===================== BEAT 10-11: Milky Way 220 km/s Orbit -> NASA Night USA < 20s Sprint ===================== */}
      <StageBeat frame={frame} from={fOrbit220 - 6} to={fPlow + 6}>
        {(() => {
          const onUSA = frame >= fUSA - 8;
          const sprintT = clamp01(ramp(frame, fUSA - 4, fPlow - 6));
          const dashPosX = 250 + sprintT * 1355;
          const dashPosY = 505 - sprintT * 78;
          const secTick = sprintT * 19.6;
          const kmTick = Math.round(ramp(frame, fOrbit220, fSpeed220 + 25, 0, 220));
          const orbX = ramp(frame, fOrbit220, fUSA, 440, 1340);
          const orbY = 540 - Math.sin(((orbX - 440) / 900) * Math.PI) * 165;

          return (
            <div style={{ position: "absolute", inset: 0 }}>
              {/* Background switch: Milky Way -> NASA USA Night Lights */}
              {!onUSA ? (
                <KineticIllustration
                  src="solardarkmatter/media/ch1-milky-way.jpg"
                  progress={ramp(frame, fOrbit220, fUSA, 0, 1)}
                  zoomFrom={1.0}
                  zoomTo={1.16}
                  tintOpacity={0.22}
                />
              ) : (
                <KineticIllustration
                  src="solardarkmatter/media/ch1-usa-night-map.jpg"
                  progress={sprintT}
                  zoomFrom={1.0}
                  zoomTo={1.08}
                  panXFrom={-14}
                  panXTo={14}
                  tintOpacity={0.14}
                />
              )}

              <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{ position: "absolute", inset: 0 }}>
                <BadgeBox
                  x={960}
                  y={92}
                  text={
                    !onUSA
                      ? `SOLAR SYSTEM ORBIT · ${kmTick} km/s`
                      : "220 km/s · COAST-TO-COAST ACROSS THE USA IN < 20s"
                  }
                  color={C.gold}
                  fontSize={24}
                />

                {!onUSA ? (
                  <g>
                    <path d="M 440,540 Q 890,260 1340,540" fill="none" stroke={C.cyan} strokeWidth={4} strokeDasharray="14 10" />
                    <circle cx={orbX} cy={orbY} r={24} fill={C.gold} stroke="#ffffff" strokeWidth={3} style={{ filter: svgGlow(C.gold, 16) }} />
                    <BadgeBox x={960} y={895} text={`${kmTick} KILOMETERS PER SECOND`} color={C.cyan} fontSize={28} />
                  </g>
                ) : (
                  <g>
                    {/* Glowing flight path West Coast (CA) -> East Coast (NYC) */}
                    <line x1={250} y1={505} x2={dashPosX} y2={dashPosY} stroke={C.gold} strokeWidth={8} strokeLinecap="round" style={{ filter: svgGlow(C.gold, 14) }} />
                    <circle cx={250} cy={505} r={12} fill={C.cyan} />
                    <circle cx={1605} cy={427} r={12} fill={C.green} />
                    <circle cx={dashPosX} cy={dashPosY} r={20} fill="#ffffff" stroke={C.gold} strokeWidth={4} style={{ filter: svgGlow(C.gold, 18) }} />

                    {/* Live Stopwatch Pill */}
                    <rect x={630} y={840} width={660} height={104} rx={24} fill="#040814" fillOpacity={0.94} stroke={C.gold} strokeWidth={3} />
                    <text x={960} y={905} textAnchor="middle" fontFamily={MONO} fontSize={36} fontWeight={900} fill={C.gold}>
                      {secTick.toFixed(1)}s · ~4,500 km
                    </text>
                  </g>
                )}
              </svg>
            </div>
          );
        })()}
      </StageBeat>

      {/* ===================== BEAT 12-14: Halo Rain -> Dark Room Pass-Through -> Fly Through Sun ===================== */}
      <StageBeat frame={frame} from={fPlow - 6} to={fObj + 6}>
        {(() => {
          const isRoom = frame >= fRoom - 8 && frame < fFlySun + 6;
          const isThroughSun = frame >= fFlySun - 8;

          return (
            <div style={{ position: "absolute", inset: 0 }}>
              {isRoom && (
                <KineticIllustration
                  src="solardarkmatter/media/ch1-dark-room-rain.jpg"
                  progress={ramp(frame, fRoom - 8, fFlySun, 0, 1)}
                  zoomFrom={1.0}
                  zoomTo={1.12}
                  tintOpacity={0.18}
                />
              )}

              <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{ position: "absolute", inset: 0 }}>
                <defs>
                  <clipPath id="ch1v3_passsun">
                    <circle cx={960} cy={555} r={215} />
                  </clipPath>
                  <clipPath id="ch1v3_plowsunclip">
                    <circle cx={560} cy={560} r={195} />
                  </clipPath>
                </defs>

                <BadgeBox
                  x={960}
                  y={92}
                  text={
                    !isRoom && !isThroughSun
                      ? "PLOWING HEADFIRST THROUGH STEADY DARK MATTER RAIN"
                      : isRoom && !isThroughSun
                        ? "MILLIONS STREAM SILENTLY THROUGH YOUR ROOM EVERY SECOND"
                        : "MOST PASS STRAIGHT THROUGH THE SUN UNTOUCHED"
                  }
                  color="#cfaeff"
                  fontSize={23}
                />

                {/* 12: Plowing Sun into diagonal violet rain */}
                {!isRoom && !isThroughSun && (
                  <g>
                    <circle cx={560} cy={560} r={206} fill="none" stroke="#ff9d2e" strokeWidth={4} opacity={0.6} style={{ filter: svgGlow("#ff8800", 16) }} />
                    <image
                      href={staticFile("solardarkmatter/media/sun-sdo.jpg")}
                      x={560 - 205}
                      y={560 - 205}
                      width={410}
                      height={410}
                      preserveAspectRatio="xMidYMid slice"
                      clipPath="url(#ch1v3_plowsunclip)"
                    />
                    {Array.from({ length: 24 }).map((_, idx) => {
                      const drift = ((((frame * 15 + idx * 80) % 1920) + 1920) % 1920);
                      const px = 1920 - drift;
                      const py = 210 + ((idx * 97) % 690);
                      return (
                        <line
                          key={idx}
                          x1={px}
                          y1={py}
                          x2={px + 48}
                          y2={py + 12}
                          stroke="#cfaeff"
                          strokeWidth={3.5}
                          opacity={0.82}
                        />
                      );
                    })}
                    <BadgeBox x={1350} y={850} text="RACING INTO THE HALO" color={C.cyan} fontSize={22} />
                  </g>
                )}

                {/* 13: Dark Room vertical/slanted streaming WIMP rain */}
                {isRoom && !isThroughSun && (
                  <g>
                    {Array.from({ length: 22 }).map((_, idx) => {
                      const px = 220 + idx * 72;
                      const py = 140 + ((((frame * 16 + idx * 313 + (idx % 3) * 197) % 820) + 820) % 820);
                      return (
                        <g key={idx}>
                          <line x1={px} y1={py} x2={px + 12} y2={py + 46} stroke="#cfaeff" strokeWidth={3} opacity={0.75} />
                          <circle cx={px + 12} cy={py + 46} r={5} fill="#d7beff" style={{ filter: svgGlow("#9d5cff", 8) }} />
                        </g>
                      );
                    })}
                    <BadgeBox x={960} y={925} text="NO COLLISION · COMPLETELY INVISIBLE" color="#cfaeff" fontSize={22} />
                  </g>
                )}

                {/* 14: Rays passing straight through real SDO Sun untouched */}
                {isThroughSun && (
                  <g opacity={ramp(frame, fFlySun - 8, fFlySun + 10)}>
                    <image
                      href={staticFile("solardarkmatter/media/sun-sdo.jpg")}
                      x={960 - 245}
                      y={555 - 245}
                      width={490}
                      height={490}
                      preserveAspectRatio="xMidYMid slice"
                      clipPath="url(#ch1v3_passsun)"
                    />
                    {[-130, -65, 0, 65, 130].map((dy, idx) => {
                      const dotX = 280 + ((((frame * 22 + idx * 230) % 1360) + 1360) % 1360);
                      return (
                        <g key={idx}>
                          <line x1={280} y1={555 + dy} x2={1640} y2={555 + dy} stroke="#9d5cff" strokeWidth={3} strokeDasharray="14 10" opacity={0.55} />
                          <circle cx={dotX} cy={555 + dy} r={9} fill="#cfaeff" style={{ filter: svgGlow("#9d5cff", 10) }} />
                        </g>
                      );
                    })}
                    <BadgeBox x={960} y={880} text="WITHOUT TOUCHING A SINGLE THING" color={C.cyan} fontSize={22} />
                  </g>
                )}
              </svg>
            </div>
          );
        })()}
      </StageBeat>

      {/* ===================== BEAT 15: Obvious Objection — Lead Wall vs Ball of Hot Gas ===================== */}
      <StageBeat frame={frame} from={fObj - 6} to={fBowl + 6}>
        {(() => {
          const arrowX = 250 + ((((frame * 20) % 620) + 620) % 620);
          return (
            <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{ position: "absolute", inset: 0 }}>
              <defs>
                <clipPath id="ch1v3_gassun">
                  <circle cx={1390} cy={555} r={175} />
                </clipPath>
              </defs>

              <BadgeBox x={960} y={92} text="THE OBVIOUS OBJECTION" color={C.red} fontSize={26} icon="cross" />

              {/* Left Card: Glides Straight Through Solid Lead */}
              <rect x={165} y={245} width={730} height={600} rx={26} fill="#07122b" stroke="#9eb6de" strokeWidth={3} />
              <text x={530} y={315} textAnchor="middle" fontFamily={MONO} fontSize={24} fontWeight={900} fill="#9eb6de">
                GLIDES THROUGH SOLID LEAD
              </text>
              <rect x={470} y={390} width={120} height={310} rx={12} fill="#2b3d5c" stroke="#9eb6de" strokeWidth={3.5} />
              <line x1={250} y1={545} x2={830} y2={545} stroke="#cfaeff" strokeWidth={4.5} strokeDasharray="14 10" />
              <circle cx={arrowX} cy={545} r={14} fill="#9d5cff" style={{ filter: svgGlow("#9d5cff", 10) }} />
              <BadgeBox x={530} y={775} text="ZERO STOPPING BY LEAD" color="#cfaeff" fontSize={20} icon="cross" />

              {/* Right Card: So How Could Hot Gas Catch It?! */}
              <g opacity={ramp(frame, fLead - 10, fLead + 12)}>
                <rect x={1025} y={245} width={730} height={600} rx={26} fill="#140c18" stroke={C.gold} strokeWidth={3} />
                <text x={1390} y={315} textAnchor="middle" fontFamily={MONO} fontSize={24} fontWeight={900} fill={C.gold}>
                  SO HOW CAN HOT GAS CATCH IT?!
                </text>
                <image
                  href={staticFile("solardarkmatter/media/sun-sdo.jpg")}
                  x={1390 - 200}
                  y={555 - 200}
                  width={400}
                  height={400}
                  preserveAspectRatio="xMidYMid slice"
                  clipPath="url(#ch1v3_gassun)"
                />
                <BadgeBox x={1390} y={775} text="BALL OF HOT GAS" color={C.gold} fontSize={20} />
              </g>
            </svg>
          );
        })()}
      </StageBeat>

      {/* ===================== BEAT 16-18: Empty Glass Bowl Escape -> Drop Bumper -> Weak Force Bumper Trap ===================== */}
      <StageBeat frame={frame} from={fBowl - 6} to={fFallsGrav + 6}>
        {(() => {
          const bumperFade = ramp(frame, fBumper - 6, fBumper + 18, 0, 1);
          const bumperDropY = ramp(frame, fBumper - 6, fBumper + 18, 250, 565);

          // Phase A: Marble accelerates across truly EMPTY glass bowl and exits opposite rim!
          const escT = clamp01(ramp(frame, fBowl + 6, fFliesOut + 12));
          const mxA = 360 + escT * 1200;
          const myA = (1 - escT) * (1 - escT) * 295 + 2 * (1 - escT) * escT * 1165 + escT * escT * 295;
          const flyAway = clamp01(ramp(frame, fFliesOut - 4, fNoTrap + 8));
          const curAx = frame >= fFliesOut - 4 ? 1560 + flyAway * 210 : mxA;
          const curAy = frame >= fFliesOut - 4 ? 295 - flyAway * 135 : myA;

          // Matrix overlay on Weak Force step
          const inMatrix = frame >= fWeakModel - 8 && frame < fClips - 6;
          const matrixOp = inMatrix ? fadeWindow(frame, fWeakModel - 8, fWeakModel + 12, fClips - 16, fClips - 6) : 0;

          // Phase B: Marble falls down, grazes bottom bumper right at fGrazeBumper, slows, oscillates trapped!
          const trapT = clamp01(ramp(frame, fClips - 10, fFallsGrav - 6));
          const hitAt = 0.34;
          let curBx = 420;
          let curBy = 340;
          if (trapT < hitAt) {
            const k = trapT / hitAt;
            curBx = 420 + k * 540;
            curBy = 340 + Math.sin(k * Math.PI * 0.5) * 340;
          } else {
            const rem = (trapT - hitAt) / (1 - hitAt);
            const amp = (1 - rem * 0.72) * 260;
            curBx = 960 + Math.sin(rem * Math.PI * 3.0) * amp;
            curBy = 680 - Math.abs(Math.sin(rem * Math.PI * 3.0)) * amp * 0.44;
          }
          const grazeRingOp = fadeWindow(frame, fGrazeBumper - 6, fGrazeBumper + 8, fGrazeBumper + 36, fGrazeBumper + 64);

          return (
            <div style={{ position: "absolute", inset: 0 }}>
              {/* Cross-dissolve from TRUE EMPTY bowl -> bumper bowl seamlessly on fBumper */}
              {bumperFade < 0.99 && (
                <KineticIllustration
                  src="solardarkmatter/media/ch1-empty-glass-bowl.jpg"
                  alpha={1 - bumperFade}
                  progress={ramp(frame, fBowl, fBumper, 0, 1)}
                  zoomFrom={1.0}
                  zoomTo={1.06}
                  tintOpacity={0.12}
                />
              )}
              {bumperFade > 0.01 && (
                <KineticIllustration
                  src="solardarkmatter/media/analogy-marble-bowl.jpg"
                  alpha={bumperFade}
                  progress={ramp(frame, fBumper, fFallsGrav, 0, 1)}
                  zoomFrom={1.0}
                  zoomTo={1.08}
                  tintOpacity={matrixOp > 0.1 ? 0.58 : 0.14}
                />
              )}

              <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{ position: "absolute", inset: 0 }}>
                <BadgeBox
                  x={960}
                  y={94}
                  text={
                    frame < fNoTrap - 6
                      ? "SMOOTH EMPTY GLASS BOWL · FLIES OUT OPPOSITE RIM"
                      : frame < fBumper - 4
                        ? "NO BUMPER AT THE BOTTOM = NO TRAP!"
                        : frame < fWeakModel - 6
                          ? "DROP ONE RUBBER PINBALL BUMPER IN THE BOTTOM"
                          : frame < fClips - 6
                            ? "WIMP MODEL · ALLOWED TO CLIP VIA WEAK NUCLEAR FORCE"
                            : frame < fChangesAll - 6
                              ? "MARBLE GRAZES THE BUMPER — LOSES SPEED!"
                              : "ONE SINGLE BUMP CHANGES EVERYTHING!"
                  }
                  color={frame < fBumper - 4 ? C.red : frame >= fGrazeBumper - 6 ? C.gold : C.cyan}
                  fontSize={23}
                  icon={frame < fBumper - 4 ? "cross" : "check"}
                />

                {/* Animated dropping golden bumper ring icon during fBumper -> crossfade */}
                {frame >= fBumper - 6 && bumperFade < 0.95 && (
                  <g transform={`translate(960, ${bumperDropY})`} opacity={1 - bumperFade * 0.7}>
                    <ellipse cx={0} cy={0} rx={115} ry={44} fill={C.gold} fillOpacity={0.45} stroke={C.gold} strokeWidth={5} style={{ filter: svgGlow(C.gold, 16) }} />
                  </g>
                )}

                {/* Phase A Marble across Empty Glass Bowl */}
                {frame < fBumper + 4 && (
                  <g opacity={1 - clamp01(ramp(frame, fBumper - 8, fBumper + 4))}>
                    <path d="M 360,295 Q 960,1165 1560,295" fill="none" stroke={C.cyan} strokeWidth={4} strokeDasharray="12 8" opacity={0.7} />
                    <circle cx={curAx} cy={curAy} r={22} fill={C.cyan} stroke="#ffffff" strokeWidth={3} style={{ filter: svgGlow(C.cyan, 14) }} />
                    {frame >= fFliesOut - 6 && (
                      <BadgeBox x={1440} y={245} text="NO TRAP · ESCAPES!" color={C.red} fontSize={21} icon="cross" />
                    )}
                  </g>
                )}

                {/* Weak Force Allowed Card Matrix */}
                {matrixOp > 0.02 && (
                  <g opacity={matrixOp}>
                    <FactModelPill kind="model" x={960} y={168} />
                    {[
                      { name: "LIGHT / ELECTRICITY", sub: "IGNORED", ok: false },
                      { name: "STRONG FORCE", sub: "IGNORED", ok: false },
                      { name: "WEAK NUCLEAR FORCE", sub: frame >= fWeakForce - 8 ? "RARE CLIP ALLOWED" : "...", ok: frame >= fWeakForce - 8 },
                    ].map((row, idx) => {
                      const cx = 420 + idx * 540;
                      const col = row.ok ? C.cyan : C.red;
                      return (
                        <g key={row.name} transform={`translate(${cx}, 530)`}>
                          <rect x={-230} y={-145} width={460} height={290} rx={24} fill="#060f24" fillOpacity={0.95} stroke={col} strokeWidth={3} />
                          {row.ok ? <SvgCheck x={0} y={-55} size={46} color={C.cyan} /> : <SvgCross x={0} y={-55} size={42} color={C.red} />}
                          <text x={0} y={22} textAnchor="middle" fontFamily={MONO} fontSize={24} fontWeight={900} fill={C.white}>
                            {row.name}
                          </text>
                          <text x={0} y={76} textAnchor="middle" fontFamily={MONO} fontSize={20} fontWeight={800} fill={col}>
                            {row.sub}
                          </text>
                        </g>
                      );
                    })}
                  </g>
                )}

                {/* Phase B Marble grazing bumper and trapping */}
                {frame >= fClips - 10 && (
                  <g opacity={ramp(frame, fClips - 10, fClips + 8)}>
                    {grazeRingOp > 0.02 && (
                      <circle cx={960} cy={675} r={55 + grazeRingOp * 95} fill="none" stroke={C.gold} strokeWidth={5} opacity={grazeRingOp} />
                    )}
                    <circle cx={curBx} cy={curBy} r={24} fill="#c09cff" stroke="#ffffff" strokeWidth={3} style={{ filter: svgGlow("#9d5cff", 16) }} />
                    {frame >= fChangesAll - 10 && (
                      <BadgeBox x={960} y={880} text="TRAPPED · CANNOT CLIMB BACK OVER RIM!" color={C.green} fontSize={22} icon="lock" />
                    )}
                  </g>
                )}
              </svg>
            </div>
          );
        })()}
      </StageBeat>

      {/* ===================== BEAT 21-24: Gravity Acceleration -> 618 / 1,300 km/s Escape Speeds -> Trap Snaps Shut ===================== */}
      <StageBeat frame={frame} from={fFallsGrav - 6} to={fSlowMarble + 6}>
        {(() => {
          const isGrazeH = frame >= fGrazeH - 8;
          const isLocked = frame >= fSnapShut - 8;
          const particleDrop = ramp(frame, fFallsGrav - 6, fGrazeH, 230, 565);
          const curSpeed = isLocked ? 510 : Math.round(ramp(frame, fFallsGrav, fCore1300 + 25, 340, 1380));
          const escThreshold = frame >= fCore1300 - 6 ? 1300 : 618;
          const meterPct = Math.min(1, curSpeed / 1500);
          const thresholdPct = escThreshold / 1500;

          return (
            <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{ position: "absolute", inset: 0 }}>
              <defs>
                <clipPath id="ch1v3_gravsun">
                  <circle cx={820} cy={565} r={245} />
                </clipPath>
              </defs>

              <FactModelPill kind="model" x={960} y={44} />
              <BadgeBox
                x={960}
                y={108}
                text={
                  isLocked
                    ? "FALLS BELOW ESCAPE SPEED — BOWL SNAPS SHUT INTO A TRAP!"
                    : isGrazeH
                      ? "GRAZES ONE HYDROGEN NUCLEUS AT THE CORE!"
                      : frame >= fCore1300 - 6
                        ? "CORE ESCAPE SPEED: OVER 1,300 km/s!"
                        : frame >= fSurf618 - 6
                          ? "SURFACE ESCAPE SPEED: 618 km/s!"
                          : "IMMENSE SOLAR GRAVITY ACCELERATES INCOMING WIMP"
                }
                color={isLocked ? C.red : C.gold}
                fontSize={23}
                icon={isLocked ? "lock" : undefined}
              />

              {/* Curved gravity well funnels */}
              <path d="M 380,255 Q 820,410 1260,255" fill="none" stroke="#4c6ca8" strokeWidth={2.5} strokeDasharray="10 8" opacity={0.6} />
              <path d="M 320,860 Q 820,695 1320,860" fill="none" stroke="#4c6ca8" strokeWidth={2.5} strokeDasharray="10 8" opacity={0.6} />

              {/* Real NASA SDO Sun Centerpiece */}
              <image
                href={staticFile("solardarkmatter/media/sun-sdo.jpg")}
                x={820 - 275}
                y={565 - 275}
                width={550}
                height={550}
                preserveAspectRatio="xMidYMid slice"
                clipPath="url(#ch1v3_gravsun)"
              />
              <circle cx={820} cy={565} r={245} fill="none" stroke={frame >= fSurf618 - 6 ? C.gold : "#ff9d2e"} strokeWidth={frame >= fSurf618 - 6 ? 6 : 3} />

              {/* Core hydrogen target & lock ring */}
              <circle cx={820} cy={565} r={58} fill="#140b30" fillOpacity={0.82} stroke={C.cyan} strokeWidth={3} />
              <text x={820} y={574} textAnchor="middle" fontFamily={MONO} fontSize={26} fontWeight={900} fill={C.white}>p+</text>

              {/* Plunging WIMP particle grazing hydrogen proton */}
              <circle
                cx={isGrazeH ? 820 + Math.cos(frame * 0.16) * 86 : 820 + (565 - particleDrop) * 0.85}
                cy={isGrazeH ? 565 + Math.sin(frame * 0.16) * 86 : particleDrop}
                r={15}
                fill="#d0b0ff"
                stroke="#ffffff"
                strokeWidth={2.5}
                style={{ filter: svgGlow("#9d5cff", 14) }}
              />

              {isLocked && (
                <g opacity={ramp(frame, fSnapShut - 8, fSnapShut + 10)}>
                  <circle cx={820} cy={565} r={282} fill="none" stroke={C.red} strokeWidth={5} strokeDasharray="16 8" style={{ filter: svgGlow(C.red, 14) }} />
                  <SvgLock x={820} y={248} size={48} color={C.red} />
                </g>
              )}

              {/* Right Escape Velocity Meter */}
              <rect x={1310} y={245} width={450} height={600} rx={26} fill="#07122b" fillOpacity={0.94} stroke={isLocked ? C.red : C.gold} strokeWidth={3} />
              <text x={1535} y={305} textAnchor="middle" fontFamily={MONO} fontSize={22} fontWeight={900} fill={C.white}>
                SPEED VS ESCAPE BAR
              </text>

              {/* Vertical Bar Track */}
              <rect x={1415} y={355} width={64} height={410} rx={14} fill="#111d3a" />
              <rect
                x={1415}
                y={355 + 410 * (1 - meterPct)}
                width={64}
                height={410 * meterPct}
                rx={14}
                fill={isLocked ? C.red : C.gold}
                style={{ filter: svgGlow(isLocked ? C.red : C.gold, 10) }}
              />
              {/* Red Escape Threshold Line */}
              <line
                x1={1390}
                y1={355 + 410 * (1 - thresholdPct)}
                x2={1710}
                y2={355 + 410 * (1 - thresholdPct)}
                stroke={C.cyan}
                strokeWidth={3.5}
                strokeDasharray="10 6"
              />
              <text x={1612} y={336 + 410 * (1 - thresholdPct)} textAnchor="middle" fontFamily={MONO} fontSize={18} fontWeight={900} fill={C.cyan}>
                ESCAPE: {escThreshold} km/s
              </text>
              <text x={1612} y={715} textAnchor="middle" fontFamily={MONO} fontSize={28} fontWeight={900} fill={isLocked ? C.red : C.gold}>
                {curSpeed} km/s
              </text>
              <text x={1612} y={752} textAnchor="middle" fontFamily={MONO} fontSize={18} fontWeight={800} fill={isLocked ? C.red : C.green}>
                {isLocked ? "TRAPPED!" : "NEEDS TO OUTRUN"}
              </text>
            </svg>
          );
        })()}
      </StageBeat>

      {/* ===================== BEAT 25-26: Wide Rosette Loop -> Dead Center -> 4.6B Years Trapped Core Cloud ===================== */}
      <StageBeat frame={frame} from={fSlowMarble - 6} to={cue.len}>
        {(() => {
          const isEpoch = frame >= fStray - 8;
          const years46 = ramp(frame, fStray, fIfRight + 22, 0.01, 4.6);
          const loopP = ramp(frame, fSlowMarble, fStray, 0, 1);
          const amp = (1 - loopP * 0.88) * 390;
          const ox = 960 + Math.cos(loopP * Math.PI * 5.2) * amp;
          const oy = 560 + Math.sin(loopP * Math.PI * 5.2) * amp * 0.65;

          return (
            <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{ position: "absolute", inset: 0 }}>
              <defs>
                <clipPath id="ch1v3_epochs">
                  <circle cx={960} cy={565} r={245} />
                </clipPath>
              </defs>

              <FactModelPill kind="model" x={960} y={44} />
              <BadgeBox
                x={960}
                y={108}
                text={
                  !isEpoch
                    ? frame >= fCenter - 8
                      ? "GRADUALLY SETTLES RIGHT AT THE DEAD CENTER"
                      : "SWINGS OUT -> FALLS BACK -> CLIPS ANOTHER NUCLEUS"
                    : frame >= fIfRight - 6
                      ? "IF WIMP MODEL IS RIGHT: DENSE INVISIBLE CLOUD INSIDE SUN!"
                      : `${years46.toFixed(1)} BILLION YEARS SWEEPING THROUGH THE MILKY WAY`
                }
                color={isEpoch ? C.gold : "#cfaeff"}
                fontSize={23}
              />

              {/* Real NASA SDO Sun + Core Cutaway */}
              <image
                href={staticFile("solardarkmatter/media/sun-sdo.jpg")}
                x={960 - 275}
                y={565 - 275}
                width={550}
                height={550}
                preserveAspectRatio="xMidYMid slice"
                clipPath="url(#ch1v3_epochs)"
              />
              <SunCutaway
                cx={960}
                cy={565}
                r={245}
                uid="ch1v3_final"
                dmDensity={isEpoch ? ramp(frame, fStray, cue.len - 20, 0.25, 1.0) : 0.35}
                cutaway={1}
                flarePhase={frame}
                alpha={0.86}
              />

              {/* Beat 25: Wide decaying rosette orbit settling dead center */}
              {!isEpoch && (
                <g>
                  <ellipse cx={960} cy={565} rx={420} ry={255} transform="rotate(-14 960 565)" fill="none" stroke="#9d5cff" strokeWidth={2.5} strokeDasharray="10 8" opacity={0.45} />
                  <ellipse cx={960} cy={565} rx={300} ry={175} transform="rotate(18 960 565)" fill="none" stroke="#cfaeff" strokeWidth={2.5} strokeDasharray="10 8" opacity={0.65} />
                  <circle cx={ox} cy={oy} r={16} fill="#ffffff" stroke="#9d5cff" strokeWidth={4} style={{ filter: svgGlow("#9d5cff", 16) }} />
                  {frame >= fCenter - 8 && (
                    <BadgeBox x={960} y={890} text="SINKS TO THE SOLAR CORE" color="#cfaeff" fontSize={23} icon="check" />
                  )}
                </g>
              )}

              {/* Beat 26: 4.6B Year Cosmic Trickle Counter */}
              {isEpoch && (
                <g opacity={ramp(frame, fStray - 8, fStray + 12)}>
                  {[0, 1, 2, 3, 4, 5].map((i) => {
                    const phase = ((((frame * 0.03 + i * 0.16) % 1) + 1) % 1);
                    return (
                      <circle
                        key={i}
                        cx={360 + phase * 600}
                        cy={565 + Math.sin(phase * Math.PI * 2 + i) * 75 * (1 - phase)}
                        r={8}
                        fill="#cfaeff"
                        opacity={1 - phase * 0.4}
                        style={{ filter: svgGlow("#9d5cff", 10) }}
                      />
                    );
                  })}
                  <rect x={490} y={860} width={940} height={106} rx={24} fill="#050d22" fillOpacity={0.95} stroke={C.gold} strokeWidth={3} />
                  <text x={960} y={928} textAnchor="middle" fontFamily={MONO} fontSize={40} fontWeight={900} fill={C.gold}>
                    {years46.toFixed(1)} / 4.6 BILLION YEARS
                  </text>
                </g>
              )}
            </svg>
          );
        })()}
      </StageBeat>

      <MinimalLabel x={960} y={1020} text="" color={C.dim} size={18} align="center" />
    </AbsoluteFill>
  );
};
