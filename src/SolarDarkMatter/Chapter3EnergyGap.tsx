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

const cue = makeSdmCue("ch3");

export const Chapter3EnergyGap: React.FC = () => {
  const frame = useCurrentFrame();

  // Strictly monotonic sentence & clause cues anchored to ch3 words.json (50 cues)
  const fParadox = Math.max(40, cue("giant paradox", -0.3));
  const fNoDmNeeded = Math.max(fParadox + 30, cue("don't need dark matter", -0.3));
  const fConfirmed = Math.max(fNoDmNeeded + 30, cue("confirmed experiments", -0.3));
  const fFusion = Math.max(fConfirmed + 30, cue("ordinary nuclear fusion", -0.3));
  const fHtoHe = Math.max(fFusion + 30, cue("crushing hydrogen into helium", -0.3));
  const fFloods = Math.max(fHtoHe + 30, cue("floods our planet", -0.3));

  const fThumbnail = Math.max(fFloods + 30, cue("Hold up your thumbnail", -0.3));
  const f65B = Math.max(fThumbnail + 30, cue("sixty-five billion fusion neutrinos", -0.3));
  const fLastSec = Math.max(f65B + 30, cue("in the last second", -0.3));

  const fSkeptic = Math.max(fLastSec + 30, cue("voice the skepticism out loud", -0.3));
  const fScreaming = Math.max(fSkeptic + 30, cue("Sun is screaming", -0.3));
  const fTinySig = Math.max(fScreaming + 30, cue("tiny dark matter signal", -0.3));

  const fFilter = Math.max(fTinySig + 30, cue("cleanest natural filters", -0.3));
  const fNoEq = Math.max(fFilter + 30, cue("single equation", -0.3));

  const fBellHang = Math.max(fNoEq + 30, cue("bronze alarm bell", -0.3));
  const fSnowstorm = Math.max(fBellHang + 25, cue("heavy snowstorm", -0.3));
  const fSnowStrike = Math.max(fSnowstorm + 30, cue("tiny snowflakes strike", -0.3));
  const fHowLoud = Math.max(fSnowStrike + 30, cue("How loud does the bell ring", -0.3));

  const fDeadSilent = Math.max(fHowLoud + 25, cue("Dead silent.", -0.25));
  const fNoRing = Math.max(fDeadSilent + 20, cue("doesn't ring at all", -0.25));
  const fNoPunch = Math.max(fNoRing + 30, cue("don't have the punch", -0.3));

  const fDropBall = Math.max(fNoPunch + 30, cue("single heavy bowling ball", -0.3));
  const fInstantly = Math.max(fDropBall + 25, cue("Instantly", -0.25));
  const fValley = Math.max(fInstantly + 25, cue("across the valley", -0.3));

  const fFusionSnow = Math.max(fValley + 25, cue("nuclear fusion neutrinos are the snowflakes", -0.3));
  const fBinding = Math.max(fFusionSnow + 30, cue("atomic binding forces", -0.3));
  const fMeV = Math.max(fBinding + 25, cue("mega-electron-volts", -0.3));

  const f042MeV = Math.max(fMeV + 30, cue("zero-point-four-two MeV", -0.3));
  const fHardCeil = Math.max(f042MeV + 30, cue("hard ceiling", -0.3));
  const fBelow20 = Math.max(fHardCeil + 25, cue("below twenty MeV", -0.3));
  const fNoHeavier = Math.max(fBelow20 + 25, cue("cannot throw a heavier punch", -0.3));

  const fDmBowling = Math.max(fNoHeavier + 25, cue("Dark matter neutrinos", -0.3));
  const fWimpBall = Math.max(fDmBowling + 25, cue("would be the bowling balls", -0.3));
  const fMassProton = Math.max(fWimpBall + 30, cue("more than a proton", -0.3));

  const fHeavyAnnih = Math.max(fMassProton + 25, cue("two of those heavyweights", -0.3));
  const fEmc2 = Math.max(fHeavyAnnih + 25, cue("E equals m c squared", -0.3));
  const fDecayProd = Math.max(fEmc2 + 25, cue("into their decay products", -0.3));

  const fGeV = Math.max(fDecayProd + 30, cue("giga-electron-volts", -0.3));
  const fMillion = Math.max(fGeV + 30, cue("million times more energy", -0.3));

  const fIcBell = Math.max(fMillion + 30, cue("IceCube is engineered", -0.3));
  const fSpacedFar = Math.max(fIcBell + 30, cue("spaced so far apart", -0.3));
  const fMicroSpark = Math.max(fSpacedFar + 30, cue("faint microscopic spark", -0.3));
  const fDiesOut = Math.max(fMicroSpark + 30, cue("dies out unseen", -0.3));
  const fTrigger = Math.max(fDiesOut + 25, cue("ever trigger the array", -0.3));

  const fAll65B = Math.max(fTrigger + 30, cue("All sixty-five billion", -0.3));
  const fVanish = Math.max(fAll65B + 30, cue("vanish completely", -0.3));
  const fLenses = Math.max(fVanish + 30, cue("high-energy lenses", -0.3));
  const fMiddaySun = Math.max(fLenses + 25, cue("roaring midday Sun", -0.3));
  const fPitchBlack = Math.max(fMiddaySun + 25, cue("pitch-black darkness", -0.3));
  const fWindow = Math.max(fPitchBlack + 25, cue("spotless, silent window", -0.3));

  return (
    <AbsoluteFill>
      {/* ===================== BEAT 1: Hold On — Back to the Giant Paradox ===================== */}
      <StageBeat frame={frame} from={0} to={fNoDmNeeded + 6}>
        {(() => {
          const parPop = ramp(frame, fParadox - 8, fParadox + 12);
          const scanWave = Math.sin(frame * 0.28) * 14;
          return (
            <div style={{ position: "absolute", inset: 0 }}>
              <KineticIllustration
                src="solardarkmatter/media/ch0-stadium-floodlight.jpg"
                progress={ramp(frame, 0, fNoDmNeeded + 6, 0, 1)}
                zoomFrom={1.06}
                zoomTo={1.2}
                tintOpacity={0.36}
              />
              <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{ position: "absolute", inset: 0 }}>
                <BadgeBox
                  x={960}
                  y={96}
                  text={
                    frame < fParadox - 6
                      ? "HOLD ON · STEP BACK FOR A MOMENT"
                      : "STRAIGHT BACK TO THE GIANT PARADOX"
                  }
                  color={C.gold}
                  fontSize={24}
                />

                {/* Contrast Split: Blinding Solar Flood vs Tiny Dark Matter Pulse */}
                <g opacity={0.45 + parPop * 0.55}>
                  <rect x={165} y={625} width={675} height={240} rx={24} fill="#160f06" fillOpacity={0.93} stroke={C.gold} strokeWidth={3} />
                  <text x={502} y={690} textAnchor="middle" fontFamily={MONO} fontSize={22} fontWeight={900} fill={C.gold}>
                    NORMAL SOLAR FUSION GLARE
                  </text>
                  <rect x={225} y={732} width={555} height={36} rx={18} fill="#2d1e08" />
                  <rect x={225} y={732} width={540} height={36} rx={18} fill={C.gold} style={{ filter: svgGlow(C.gold, 8) }} />
                  <text x={502} y={818} textAnchor="middle" fontFamily={MONO} fontSize={19} fontWeight={800} fill={C.white}>
                    BLINDING SOLAR FLOOD
                  </text>

                  <rect x={1080} y={625} width={675} height={240} rx={24} fill="#061426" fillOpacity={0.93} stroke={C.cyan} strokeWidth={3} />
                  <text x={1417} y={690} textAnchor="middle" fontFamily={MONO} fontSize={22} fontWeight={900} fill={C.cyan}>
                    DARK MATTER CORE SIGNAL?
                  </text>
                  <circle cx={1417} cy={755} r={22 + scanWave * 0.35} fill={C.cyan} fillOpacity={0.35} stroke={C.cyan} strokeWidth={3} />
                  <text x={1417} y={818} textAnchor="middle" fontFamily={MONO} fontSize={19} fontWeight={800} fill={C.white}>
                    HOW CAN ONE STAND OUT?
                  </text>
                </g>
              </svg>
            </div>
          );
        })()}
      </StageBeat>

      {/* ===================== BEAT 2: Confirmed Nuclear Fusion H -> He Floods Earth ===================== */}
      <StageBeat frame={frame} from={fNoDmNeeded - 4} to={fThumbnail + 6}>
        {(() => {
          const earthFade = ramp(frame, fFloods - 10, fFloods + 14, 0, 1);
          const crush = ramp(frame, fHtoHe - 8, fHtoHe + 20, 0, 1);
          const pDist = (1 - crush) * 145 + 26;
          return (
            <div style={{ position: "absolute", inset: 0 }}>
              <KineticIllustration
                src="solardarkmatter/media/ch2-solar-core-furnace.jpg"
                alpha={1 - earthFade * 0.72}
                progress={ramp(frame, fNoDmNeeded - 4, fThumbnail + 6, 0, 1)}
                zoomFrom={1.06}
                zoomTo={1.22}
                tintOpacity={0.38}
              />
              <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{ position: "absolute", inset: 0 }}>
                <defs>
                  <clipPath id="ch3v2_sun_flood">
                    <circle cx={380} cy={540} r={195} />
                  </clipPath>
                  <clipPath id="ch3v2_earth_flood">
                    <circle cx={1560} cy={540} r={108} />
                  </clipPath>
                </defs>

                <FactModelPill kind="fact" x={960} y={44} />
                <BadgeBox
                  x={960}
                  y={108}
                  text={
                    frame < fConfirmed - 8
                      ? "NO DARK MATTER NEEDED TO MAKE SOLAR NEUTRINOS"
                      : frame < fFloods - 8
                        ? "CONFIRMED EXPERIMENTS · HYDROGEN FUSING INTO HELIUM"
                        : "SOLAR FUSION FLOODS EARTH WITH NEUTRINOS EVERY INSTANT"
                  }
                  color={C.green}
                  fontSize={22}
                  icon="check"
                />

                {/* Phase A: 4 Hydrogen Nuclei crushing -> Helium Core + fusion neutrino release */}
                {earthFade < 0.99 && (
                  <g opacity={1 - earthFade}>
                    {crush < 0.85 &&
                      [0, 1, 2, 3].map((i) => {
                        const a = (i * Math.PI) / 2 + 0.785;
                        const hOp = 1 - clamp01((crush - 0.35) * 2.2);
                        return (
                          <g key={i} opacity={hOp}>
                            <circle
                              cx={960 + Math.cos(a) * pDist}
                              cy={545 + Math.sin(a) * pDist}
                              r={28}
                              fill="#ff6b35"
                              stroke="#ffffff"
                              strokeWidth={2.5}
                            />
                            <text
                              x={960 + Math.cos(a) * pDist}
                              y={553 + Math.sin(a) * pDist}
                              textAnchor="middle"
                              fontFamily={MONO}
                              fontSize={22}
                              fontWeight={900}
                              fill={C.white}
                            >
                              H
                            </text>
                          </g>
                        );
                      })}
                    {crush > 0.4 && (
                      <g opacity={clamp01((crush - 0.4) * 2.2)}>
                        {[0, 1, 2, 3].map((j) => {
                          const ang = j * 1.57 + 0.45;
                          const dist = 75 + ((frame * 7 + j * 35) % 175);
                          return (
                            <circle
                              key={j}
                              cx={960 + Math.cos(ang) * dist}
                              cy={545 + Math.sin(ang) * dist}
                              r={7}
                              fill="#ffe680"
                              opacity={1 - (dist - 75) / 185}
                            />
                          );
                        })}
                        <circle cx={960} cy={545} r={58} fill={C.gold} fillOpacity={0.35} stroke={C.gold} strokeWidth={4} style={{ filter: svgGlow(C.gold, 14) }} />
                        <text x={960} y={557} textAnchor="middle" fontFamily={INTER} fontSize={36} fontWeight={900} fill={C.white}>
                          He
                        </text>
                      </g>
                    )}
                    <BadgeBox x={960} y={845} text="CRUSHING HYDROGEN INTO HELIUM RELEASES NEUTRINOS" color={C.gold} fontSize={22} />
                  </g>
                )}

                {/* Phase B: Sun Flooding Earth Continuously */}
                {earthFade > 0.01 && (
                  <g opacity={earthFade}>
                    <image
                      href={staticFile("solardarkmatter/media/sun-sdo.jpg")}
                      x={380 - 218}
                      y={540 - 218}
                      width={436}
                      height={436}
                      preserveAspectRatio="xMidYMid slice"
                      clipPath="url(#ch3v2_sun_flood)"
                    />
                    <circle cx={380} cy={540} r={198} fill="none" stroke={C.gold} strokeWidth={3} />

                    {Array.from({ length: 18 }).map((_, idx) => {
                      const rx = 610 + ((frame * 16 + idx * 92) % 860);
                      const ry = 370 + (idx % 6) * 68;
                      return (
                        <g key={idx}>
                          <line x1={rx - 36} y1={ry} x2={rx} y2={ry} stroke={C.gold} strokeWidth={3} strokeOpacity={0.75} />
                          <circle cx={rx} cy={ry} r={5} fill="#ffe999" />
                        </g>
                      );
                    })}

                    <image
                      href={staticFile("solardarkmatter/media/ch0-earth-space.jpg")}
                      x={1560 - 108}
                      y={540 - 108}
                      width={216}
                      height={216}
                      preserveAspectRatio="xMidYMid slice"
                      clipPath="url(#ch3v2_earth_flood)"
                    />
                    <circle cx={1560} cy={540} r={110} fill="none" stroke={C.gold} strokeWidth={3.5} style={{ filter: svgGlow(C.gold, 8) }} />
                    <text x={1560} y={402} textAnchor="middle" fontFamily={MONO} fontSize={22} fontWeight={900} fill={C.white}>
                      EARTH
                    </text>
                    <BadgeBox x={960} y={870} text="PLANETARY FLOOD OF LOW-ENERGY FUSION NEUTRINOS" color={C.gold} fontSize={22} />
                  </g>
                )}
              </svg>
            </div>
          );
        })()}
      </StageBeat>

      {/* ===================== BEAT 3: Your Thumbnail -> 65,000,000,000 / sec ===================== */}
      <StageBeat frame={frame} from={fThumbnail - 4} to={fSkeptic + 6}>
        {(() => {
          const countPct = clamp01(ramp(frame, f65B - 8, fLastSec + 10));
          const billionsVal = Math.max(1, Math.round(countPct * 65));
          return (
            <div style={{ position: "absolute", inset: 0 }}>
              <KineticIllustration
                src="solardarkmatter/media/ch3-human-thumb-sun.jpg"
                progress={ramp(frame, fThumbnail - 4, fSkeptic + 6, 0, 1)}
                zoomFrom={1.04}
                zoomTo={1.18}
                tintOpacity={0.18}
              />
              <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{ position: "absolute", inset: 0 }}>
                <FactModelPill kind="fact" x={960} y={44} />
                <BadgeBox x={960} y={108} text="HOLD UP YOUR THUMBNAIL (~1 SQUARE CENTIMETER)" color={C.gold} fontSize={23} />

                {/* 1 cm2 glowing square reticle squarely over thumbnail in photo */}
                <rect
                  x={868}
                  y={235}
                  width={184}
                  height={184}
                  rx={16}
                  fill={C.gold}
                  fillOpacity={0.08}
                  stroke={C.gold}
                  strokeWidth={3.5}
                  strokeDasharray="10 6"
                  style={{ filter: svgGlow(C.gold, 8) }}
                />
                <text x={960} y={214} textAnchor="middle" fontFamily={MONO} fontSize={22} fontWeight={900} fill={C.gold}>
                  1 cm<tspan dy="-6" fontSize={14}>2</tspan> TARGET AREA
                </text>

                {/* Dense streaming fusion neutrinos piercing straight across the thumb */}
                {Array.from({ length: 22 }).map((_, i) => {
                  const sx = 160 + ((frame * 22 + i * 112) % 1620);
                  const sy = 250 + (i % 7) * 58;
                  return (
                    <g key={i}>
                      <line x1={sx - 55} y1={sy} x2={sx} y2={sy} stroke={C.gold} strokeWidth={3.2} strokeOpacity={0.78} />
                      <circle cx={sx} cy={sy} r={5.5} fill="#fff2b3" />
                    </g>
                  );
                })}

                {/* Bottom 65 Billion / sec counter card */}
                <g opacity={ramp(frame, f65B - 10, f65B + 10)}>
                  <rect x={440} y={815} width={1040} height={165} rx={24} fill="#081224" fillOpacity={0.94} stroke={C.gold} strokeWidth={3.5} />
                  <text x={960} y={888} textAnchor="middle" fontFamily={INTER} fontSize={54} fontWeight={900} fill={C.gold}>
                    {billionsVal},000,000,000 / SEC
                  </text>
                  <text x={960} y={942} textAnchor="middle" fontFamily={MONO} fontSize={22} fontWeight={800} fill={C.white}>
                    FUSION NEUTRINOS JUST PASSED STRAIGHT THROUGH IT
                  </text>
                </g>
              </svg>
            </div>
          );
        })()}
      </StageBeat>

      {/* ===================== BEAT 4: Voice the Skepticism — 65B Roar vs Tiny Whisper ===================== */}
      <StageBeat frame={frame} from={fSkeptic - 4} to={fFilter + 6}>
        {(() => {
          const sigPop = ramp(frame, fTinySig - 10, fTinySig + 12);
          return (
            <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{ position: "absolute", inset: 0 }}>
              <BadgeBox x={960} y={96} text="VOICE THE SKEPTICISM OUT LOUD" color={C.red} fontSize={23} />

              {/* Left Giant Solar Fusion Noise Wave Wall */}
              <rect x={140} y={195} width={1140} height={540} rx={26} fill="#140e07" fillOpacity={0.92} stroke={C.gold} strokeWidth={3} />
              <text x={710} y={258} textAnchor="middle" fontFamily={MONO} fontSize={24} fontWeight={900} fill={C.gold}>
                SOLAR FUSION ROAR · 65,000,000,000 / cm<tspan dy="-6" fontSize={15}>2</tspan><tspan dy="6"> / s</tspan>
              </text>
              {Array.from({ length: 24 }).map((_, i) => {
                const bh = 165 + Math.abs(Math.sin(frame * 0.25 + i * 0.65)) * 220;
                return (
                  <rect
                    key={i}
                    x={195 + i * 44}
                    y={690 - bh}
                    width={28}
                    height={bh}
                    rx={8}
                    fill={C.gold}
                    fillOpacity={0.82}
                  />
                );
              })}

              {/* Right Tiny Dark Matter Whisper Needle */}
              <g opacity={0.25 + sigPop * 0.75}>
                <rect x={1325} y={195} width={455} height={540} rx={26} fill="#061426" fillOpacity={0.94} stroke={C.cyan} strokeWidth={3} />
                <text x={1552} y={258} textAnchor="middle" fontFamily={MONO} fontSize={22} fontWeight={900} fill={C.cyan}>
                  DARK MATTER WHISPER?
                </text>
                <rect x={1534} y={642} width={36} height={48} rx={8} fill={C.cyan} style={{ filter: svgGlow(C.cyan, 10) }} />
                <circle cx={1552} cy={615} r={16 + Math.sin(frame * 0.25) * 4} fill="none" stroke={C.cyan} strokeWidth={2.5} />
                <text x={1552} y={718} textAnchor="middle" fontFamily={MONO} fontSize={18} fontWeight={700} fill={C.dim}>
                  BURIED IN NOISE?
                </text>
              </g>

              <BadgeBox x={960} y={865} text="HOW COULD ANY DETECTOR SEPARATE THIS WHISPER FROM THAT ROAR?" color={C.red} fontSize={22} />
            </svg>
          );
        })()}
      </StageBeat>

      {/* ===================== BEAT 5: Cleanest Natural Filter (Zero Equations Needed) ===================== */}
      <StageBeat frame={frame} from={fFilter - 4} to={fBellHang + 6}>
        {(() => {
          const noEqOp = ramp(frame, fNoEq - 10, fNoEq + 10);
          const sieveProg = (frame * 0.024) % 1;
          return (
            <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{ position: "absolute", inset: 0 }}>
              <BadgeBox x={960} y={96} text="ONE OF THE CLEANEST NATURAL FILTERS IN PHYSICS" color={C.cyan} fontSize={24} icon="check" />

              {/* Left Card: No Complex Equations */}
              <g opacity={0.45 + noEqOp * 0.55}>
                <rect x={165} y={235} width={630} height={520} rx={26} fill="#140a1a" fillOpacity={0.93} stroke={C.red} strokeWidth={3} />
                <text x={480} y={325} textAnchor="middle" fontFamily={MONO} fontSize={26} fontWeight={900} fill={C.dim}>
                  DENSE MATH BARRIERS
                </text>
                <text x={480} y={425} textAnchor="middle" fontFamily={MONO} fontSize={32} fontWeight={700} fill="#5e729e">
                  dN / dE = F(m, t, x)
                </text>
                <text x={480} y={490} textAnchor="middle" fontFamily={MONO} fontSize={26} fontWeight={700} fill="#5e729e">
                  INT( P · E · cos A ) dV
                </text>
                <SvgCross x={480} y={455} size={155} color={C.red} />
                <BadgeBox x={480} y={670} text="NO EQUATION REQUIRED TO PICTURE IT" color={C.red} fontSize={19} icon="cross" />
              </g>

              {/* Right Card: Natural Threshold Gate */}
              <rect x={855} y={235} width={900} height={520} rx={26} fill="#061428" fillOpacity={0.94} stroke={C.cyan} strokeWidth={3.5} />
              <text x={1305} y={305} textAnchor="middle" fontFamily={MONO} fontSize={24} fontWeight={900} fill={C.cyan}>
                NATURAL PHYSICAL THRESHOLD GATE
              </text>

              {/* Horizontal threshold gate slats */}
              {[0, 1, 2, 3].map((s) => (
                <rect key={s} x={955 + s * 195} y={495} width={115} height={24} rx={8} fill={C.cyan} fillOpacity={0.35} stroke={C.cyan} strokeWidth={2.5} />
              ))}

              {/* Tiny specks passing through gaps silently */}
              {[0, 1, 2].map((g) => (
                <circle
                  key={g}
                  cx={1110 + g * 195}
                  cy={350 + ((sieveProg + g * 0.33) % 1) * 320}
                  r={7}
                  fill={C.gold}
                  opacity={0.85}
                />
              ))}

              {/* Giant cyan ball striking sensor gate bar loudly */}
              <circle
                cx={1012}
                cy={452 - Math.abs(Math.sin(frame * 0.14)) * 70}
                r={36}
                fill={C.cyan}
                stroke="#ffffff"
                strokeWidth={3}
                style={{ filter: svgGlow(C.cyan, 14) }}
              />
              <BadgeBox x={1305} y={670} text="TINY NOISE PASSES · ONLY HEAVYWEIGHTS TRIGGER" color={C.green} fontSize={20} icon="check" />
            </svg>
          );
        })()}
      </StageBeat>

      {/* ===================== BEAT 6: Massive Bronze Alarm Bell in Heavy Snowstorm ===================== */}
      <StageBeat frame={frame} from={fBellHang - 4} to={fDeadSilent + 6}>
        {(() => {
          const strikeOp = ramp(frame, fSnowStrike - 10, fSnowStrike + 10);
          return (
            <div style={{ position: "absolute", inset: 0 }}>
              <KineticIllustration
                src="solardarkmatter/media/analogy-bronze-bell.jpg"
                progress={ramp(frame, fBellHang - 4, fDeadSilent + 6, 0, 1)}
                zoomFrom={1.04}
                zoomTo={1.16}
                panYFrom={10}
                panYTo={-10}
                tintOpacity={0.14}
              />
              <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{ position: "absolute", inset: 0 }}>
                <BadgeBox
                  x={960}
                  y={96}
                  text={
                    frame < fSnowStrike - 8
                      ? "MASSIVE BRONZE ALARM BELL IN A HEAVY SNOWSTORM"
                      : frame < fHowLoud - 8
                        ? "65,000,000,000 TINY SNOWFLAKES STRIKE IT EVERY SECOND"
                        : "HOW LOUD DOES THAT SOLID BRONZE BELL RING?"
                  }
                  color={C.white}
                  fontSize={23}
                />

                {/* Animated snowfall striking bell */}
                {frame >= fSnowstorm - 10 &&
                  Array.from({ length: 28 }).map((_, i) => {
                    const fx = 280 + ((frame * (6 + (i % 4) * 2) + i * 131) % 1360);
                    const fy = 165 + ((frame * (4 + (i % 3)) + i * 79) % 690);
                    return (
                      <circle
                        key={i}
                        cx={fx}
                        cy={fy}
                        r={3.5 + (i % 3) * 1.4}
                        fill="#e8f6ff"
                        opacity={0.45 + 0.4 * strikeOp}
                      />
                    );
                  })}

                {/* Flat Sound / Vibration Meter Card */}
                <g opacity={0.6 + strikeOp * 0.4}>
                  <rect x={545} y={880} width={830} height={105} rx={22} fill="#061024" fillOpacity={0.94} stroke={C.dim} strokeWidth={2.5} />
                  <text x={715} y={942} textAnchor="middle" fontFamily={MONO} fontSize={21} fontWeight={900} fill={C.white}>
                    BELL ACOUSTICS:
                  </text>
                  <line x1={835} y1={934} x2={1085} y2={934} stroke={C.dim} strokeWidth={4} strokeLinecap="round" />
                  <BadgeBox x={1225} y={934} text={frame >= fHowLoud - 8 ? "? dB" : "0.0 dB"} color={C.gold} fontSize={19} />
                </g>
              </svg>
            </div>
          );
        })()}
      </StageBeat>

      {/* ===================== BEAT 7: Dead Silent — Billions Lack the Punch ===================== */}
      <StageBeat frame={frame} from={fDeadSilent - 4} to={fDropBall + 6}>
        {(() => {
          const punchOp = ramp(frame, fNoPunch - 10, fNoPunch + 10);
          return (
            <div style={{ position: "absolute", inset: 0 }}>
              <KineticIllustration
                src="solardarkmatter/media/analogy-bronze-bell.jpg"
                progress={ramp(frame, fDeadSilent - 4, fDropBall + 6, 0, 1)}
                zoomFrom={1.16}
                zoomTo={1.28}
                tintOpacity={0.46}
              />
              <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{ position: "absolute", inset: 0 }}>
                <BadgeBox x={960} y={96} text="BILLIONS OF SNOWFLAKES AT ONCE -> ZERO RING" color={C.red} fontSize={23} icon="cross" />

                <text
                  x={960}
                  y={360}
                  textAnchor="middle"
                  fontFamily={INTER}
                  fontSize={106}
                  fontWeight={900}
                  letterSpacing={5}
                  fill={C.white}
                  style={{ filter: svgGlow(C.cyan, 10) }}
                >
                  DEAD SILENT.
                </text>
                <BadgeBox x={960} y={455} text="0.0 DECIBELS · DOES NOT MOVE SOLID BRONZE" color={C.dim} fontSize={22} icon="cross" />

                {frame >= fNoPunch - 10 && (
                  <g opacity={punchOp}>
                    <rect x={445} y={660} width={1030} height={205} rx={24} fill="#140919" fillOpacity={0.94} stroke={C.red} strokeWidth={3} />
                    <text x={960} y={736} textAnchor="middle" fontFamily={INTER} fontSize={38} fontWeight={900} fill={C.red}>
                      TOO LIGHT TO OVERCOME THRESHOLD
                    </text>
                    <text x={960} y={796} textAnchor="middle" fontFamily={MONO} fontSize={21} fontWeight={800} fill={C.white}>
                      TINY SNOWFLAKE IMPULSE CANNOT BUDGE A HEAVY ALARM BELL
                    </text>
                  </g>
                )}
              </svg>
            </div>
          );
        })()}
      </StageBeat>

      {/* ===================== BEAT 8: Single Heavy Bowling Ball -> Rings Across the Valley ===================== */}
      <StageBeat frame={frame} from={fDropBall - 4} to={fFusionSnow + 6}>
        {(() => {
          const hitT = ramp(frame, fInstantly - 6, fInstantly + 14, 0, 1);
          const valleyFade = ramp(frame, fValley - 10, fValley + 14, 0, 1);
          const ringPulse = (frame - fInstantly) * 6;
          return (
            <div style={{ position: "absolute", inset: 0 }}>
              {valleyFade < 0.99 && (
                <KineticIllustration
                  src="solardarkmatter/media/ch3-bowling-ball-bell.jpg"
                  alpha={1 - valleyFade}
                  progress={ramp(frame, fDropBall - 4, fValley + 8, 0, 1)}
                  zoomFrom={1.04}
                  zoomTo={1.18}
                  tintOpacity={0.14}
                />
              )}
              {valleyFade > 0.01 && (
                <KineticIllustration
                  src="solardarkmatter/media/ch3-snowstorm-valley-bell.jpg"
                  alpha={valleyFade}
                  progress={ramp(frame, fValley - 10, fFusionSnow + 6, 0, 1)}
                  zoomFrom={1.04}
                  zoomTo={1.15}
                  tintOpacity={0.16}
                />
              )}
              <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{ position: "absolute", inset: 0 }}>
                <BadgeBox
                  x={960}
                  y={96}
                  text={
                    frame < fInstantly - 6
                      ? "NOW DROP ONE SINGLE HEAVY BOWLING BALL"
                      : frame < fValley - 8
                        ? "INSTANTLY RINGS SOLID BRONZE!"
                        : "HEARD ECHOING ACROSS THE ENTIRE VALLEY!"
                  }
                  color={C.cyan}
                  fontSize={24}
                  icon="check"
                />

                {/* Flanking downward velocity arrows beside falling bowling ball */}
                {valleyFade < 0.85 && (
                  <g opacity={1 - valleyFade}>
                    <SvgArrow x1={715} y1={210} x2={715} y2={445} color={C.cyan} width={5.5} head={15} />
                    <SvgArrow x1={1205} y1={210} x2={1205} y2={445} color={C.cyan} width={5.5} head={15} />
                  </g>
                )}

                {/* Expanding acoustic soundwave rings from bell */}
                {frame >= fInstantly - 6 &&
                  [0, 1, 2, 3].map((rIdx) => {
                    const rad = 110 + ((ringPulse + rIdx * 160) % 660);
                    const op = (1 - rad / 770) * hitT;
                    return (
                      <circle
                        key={rIdx}
                        cx={960}
                        cy={valleyFade < 0.5 ? 690 : 545}
                        r={rad}
                        fill="none"
                        stroke={rIdx % 2 === 0 ? C.cyan : C.gold}
                        strokeWidth={4.5}
                        opacity={Math.max(0, op)}
                      />
                    );
                  })}

                {/* Decibel Surge Meter */}
                <rect x={560} y={880} width={800} height={104} rx={22} fill="#061426" fillOpacity={0.94} stroke={C.cyan} strokeWidth={3} />
                <text x={715} y={942} textAnchor="middle" fontFamily={MONO} fontSize={21} fontWeight={900} fill={C.cyan}>
                  BELL RESPONSE:
                </text>
                <rect x={855} y={918} width={455} height={32} rx={16} fill="#0b2042" />
                <rect x={855} y={918} width={Math.max(24, hitT * 455)} height={32} rx={16} fill={C.cyan} style={{ filter: svgGlow(C.cyan, 10) }} />
                {hitT > 0.5 && (
                  <text x={1082} y={942} textAnchor="middle" fontFamily={MONO} fontSize={20} fontWeight={900} fill="#04101f">
                    120 dB · LOUD RING!
                  </text>
                )}
              </svg>
            </div>
          );
        })()}
      </StageBeat>

      {/* ===================== BEAT 9: Fusion Neutrinos = Snowflakes (MeV Atomic Binding) ===================== */}
      <StageBeat frame={frame} from={fFusionSnow - 4} to={f042MeV + 6}>
        {(() => {
          const bindOp = ramp(frame, fBinding - 10, fBinding + 10);
          const mevOp = ramp(frame, fMeV - 10, fMeV + 10);
          const vib = Math.sin(frame * 0.3) * 6;
          return (
            <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{ position: "absolute", inset: 0 }}>
              <FactModelPill kind="fact" x={960} y={44} />
              <BadgeBox x={960} y={108} text="INSIDE THE SUN · FUSION NEUTRINOS ARE THE SNOWFLAKES" color={C.gold} fontSize={23} />

              {/* Left Card: Snowflake -> Fusion Neutrino */}
              <rect x={165} y={225} width={740} height={585} rx={26} fill="#141008" fillOpacity={0.94} stroke={C.gold} strokeWidth={3.5} />
              <text x={535} y={296} textAnchor="middle" fontFamily={MONO} fontSize={25} fontWeight={900} fill={C.gold}>
                LOW-ENERGY SNOWFLAKE ANALOGY
              </text>
              {/* Pure SVG vector 6-point snowflake */}
              <g transform="translate(360, 505)" stroke="#bfe8ff" strokeWidth={5} strokeLinecap="round">
                {[0, 60, 120].map((deg) => (
                  <line key={deg} x1={0} y1={-75} x2={0} y2={75} transform={`rotate(${deg})`} />
                ))}
              </g>
              <SvgArrow x1={465} y1={505} x2={595} y2={505} color={C.gold} width={5} head={14} />
              <circle cx={690} cy={505} r={34} fill={C.gold} style={{ filter: svgGlow(C.gold, 12) }} />
              <text x={690} y={513} textAnchor="middle" fontFamily={MONO} fontSize={18} fontWeight={900} fill="#0c0802">MeV</text>
              <BadgeBox x={535} y={715} text="LIGHTWEIGHT FUSION PRODUCT" color={C.gold} fontSize={19} />

              {/* Right Card: Atomic Binding Scale = MeV */}
              <g opacity={0.3 + bindOp * 0.7}>
                <rect x={985} y={225} width={770} height={585} rx={26} fill="#081228" fillOpacity={0.94} stroke={C.cyan} strokeWidth={3.5} />
                <text x={1370} y={296} textAnchor="middle" fontFamily={MONO} fontSize={25} fontWeight={900} fill={C.cyan}>
                  ATOMIC BINDING FORCES
                </text>
                <circle cx={1295 - vib} cy={475} r={32} fill="#ff7b47" stroke="#ffffff" strokeWidth={2.5} />
                <circle cx={1445 + vib} cy={475} r={32} fill="#6ea6ff" stroke="#ffffff" strokeWidth={2.5} />
                <path
                  d={`M ${1327 - vib},475 L 1350,455 L 1372,495 L 1396,455 L ${1413 + vib},475`}
                  fill="none"
                  stroke={C.gold}
                  strokeWidth={4}
                />
                <g opacity={mevOp}>
                  <text x={1370} y={625} textAnchor="middle" fontFamily={INTER} fontSize={74} fontWeight={900} fill={C.white}>
                    MeV SCALE
                  </text>
                  <BadgeBox x={1370} y={715} text="MEGA-ELECTRON-VOLTS" color={C.cyan} fontSize={20} />
                </g>
              </g>
            </svg>
          );
        })()}
      </StageBeat>

      {/* ===================== BEAT 10: < 0.42 MeV Bulk Fusion -> 20 MeV Hard Ceiling ===================== */}
      <StageBeat frame={frame} from={f042MeV - 4} to={fDmBowling + 6}>
        {(() => {
          const wallOp = ramp(frame, fHardCeil - 10, fHardCeil + 12);
          const lockOp = ramp(frame, fBelow20 - 8, fBelow20 + 10);
          const punchOp = ramp(frame, fNoHeavier - 10, fNoHeavier + 10);
          return (
            <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{ position: "absolute", inset: 0 }}>
              <BadgeBox x={960} y={96} text="SOLAR FUSION ENERGY SPECTRUM · HARD CEILING BELOW 20 MeV" color={C.gold} fontSize={23} />

              {/* Chart Axes */}
              <line x1={220} y1={720} x2={1660} y2={720} stroke="#5d7cb8" strokeWidth={4} />
              {[
                { x: 240, t: "0 MeV" },
                { x: 430, t: "0.42 MeV PEAK", col: C.gold },
                { x: 960, t: "10 MeV" },
                { x: 1320, t: "20 MeV CEILING", col: C.red },
                { x: 1580, t: "25 MeV" },
              ].map((tk, i) => (
                <g key={i}>
                  <line x1={tk.x} y1={704} x2={tk.x} y2={736} stroke={tk.col || C.white} strokeWidth={3} />
                  <text x={tk.x} y={774} textAnchor="middle" fontFamily={MONO} fontSize={20} fontWeight={900} fill={tk.col || C.white}>
                    {tk.t}
                  </text>
                </g>
              ))}

              {/* Giant peak below 0.42 MeV + rare boron-8 tail dropping to zero before 20 MeV */}
              <path
                d="M 240,718 L 285,260 Q 345,235 430,445 Q 690,680 1280,715 L 1280,718 Z"
                fill={C.gold}
                fillOpacity={0.34}
                stroke={C.gold}
                strokeWidth={4}
              />
              <BadgeBox x={560} y={325} text="BULK FUSION < 0.42 MeV" color={C.gold} fontSize={21} />

              {/* Red Hard Fusion Ceiling Wall at 20 MeV */}
              {frame >= fHardCeil - 10 && (
                <g opacity={wallOp}>
                  <line x1={1320} y1={215} x2={1320} y2={720} stroke={C.red} strokeWidth={6} strokeDasharray="14 8" style={{ filter: svgGlow(C.red, 10) }} />
                  <SvgLock x={1320} y={285} size={52} color={C.red} />
                  <BadgeBox x={1320} y={400} text="HARD CEILING < 20 MeV" color={C.red} fontSize={20} alpha={lockOp} />
                </g>
              )}

              {frame >= fNoHeavier - 10 && (
                <BadgeBox
                  x={960}
                  y={905}
                  text="NORMAL SOLAR FUSION SIMPLY CANNOT THROW A HEAVIER PUNCH"
                  color={C.red}
                  fontSize={22}
                  icon="cross"
                  alpha={punchOp}
                />
              )}
            </svg>
          );
        })()}
      </StageBeat>

      {/* ===================== BEAT 11: Dark Matter Bowling Ball Mass Scale (10x to 1000x Proton) ===================== */}
      <StageBeat frame={frame} from={fDmBowling - 4} to={fHeavyAnnih + 6}>
        {(() => {
          const ballOp = ramp(frame, fWimpBall - 10, fWimpBall + 10);
          const tilt = ramp(frame, fMassProton - 10, fMassProton + 22, 0, 14);
          return (
            <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{ position: "absolute", inset: 0 }}>
              <FactModelPill kind="model" x={960} y={44} />
              <BadgeBox
                x={960}
                y={108}
                text={
                  frame < fMassProton - 8
                    ? "IF HEAVY WIMPs EXIST · THEIR NEUTRINOS ARE THE BOWLING BALLS"
                    : "A TYPICAL WIMP WEIGHS 10× TO 1,000× MORE THAN A PROTON"
                }
                color="#cfaeff"
                fontSize={22}
              />

              {/* Tilted Mass Fulcrum */}
              <polygon points="960,640 912,755 1008,755" fill="#18274d" stroke={C.gold} strokeWidth={3} />
              <g transform={`translate(960, 625) rotate(${tilt})`}>
                <line x1={-460} y1={0} x2={460} y2={0} stroke="#88a8e8" strokeWidth={8} strokeLinecap="round" />

                {/* Left light pan: 1x Proton */}
                <g transform="translate(-430, -85)">
                  <rect x={-170} y={-85} width={340} height={155} rx={20} fill="#141008" stroke={C.gold} strokeWidth={2.5} />
                  <circle cx={0} cy={-26} r={16} fill={C.gold} />
                  <text x={0} y={32} textAnchor="middle" fontFamily={MONO} fontSize={22} fontWeight={900} fill={C.gold}>
                    1× PROTON MASS
                  </text>
                </g>

                {/* Right massive pan: Heavy WIMP Bowling Ball */}
                <g transform="translate(430, -145)" opacity={0.35 + ballOp * 0.65}>
                  <rect x={-215} y={-140} width={430} height={275} rx={24} fill="#0e0924" stroke="#b88cff" strokeWidth={4} style={{ filter: svgGlow("#9d5cff", 12) }} />
                  <circle cx={0} cy={-38} r={62} fill="#1b123d" stroke={C.cyan} strokeWidth={3.5} />
                  {/* Iconic 3 bowling ball finger holes */}
                  <circle cx={-12} cy={-56} r={6.5} fill={C.cyan} />
                  <circle cx={12} cy={-56} r={6.5} fill={C.cyan} />
                  <circle cx={0} cy={-34} r={6.5} fill={C.cyan} />
                  <text x={0} y={76} textAnchor="middle" fontFamily={INTER} fontSize={30} fontWeight={900} fill={C.white}>
                    10× – 1,000× WIMP
                  </text>
                </g>
              </g>

              <BadgeBox x={960} y={885} text="MASSIVE REST-MASS BUDGET LOCKED INSIDE EACH WIMP" color={C.cyan} fontSize={22} />
            </svg>
          );
        })()}
      </StageBeat>

      {/* ===================== BEAT 12: E = mc2 Heavyweight Annihilation -> Decay Funnel ===================== */}
      <StageBeat frame={frame} from={fHeavyAnnih - 4} to={fGeV + 6}>
        {(() => {
          const hitFrac = clamp01(ramp(frame, fHeavyAnnih - 4, fEmc2 + 8));
          const sep = (1 - hitFrac) * 340;
          const emcOp = ramp(frame, fEmc2 - 8, fEmc2 + 12);
          const launchT = clamp01(ramp(frame, fDecayProd - 10, fGeV));
          return (
            <div style={{ position: "absolute", inset: 0 }}>
              <KineticIllustration
                src="solardarkmatter/media/ch2-solar-core-furnace.jpg"
                progress={ramp(frame, fHeavyAnnih - 4, fGeV + 6, 0, 1)}
                zoomFrom={1.08}
                zoomTo={1.26}
                tintOpacity={0.4}
              />
              <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{ position: "absolute", inset: 0 }}>
                <FactModelPill kind="model" x={960} y={44} />
                <BadgeBox
                  x={960}
                  y={108}
                  text="TWO HEAVYWEIGHTS ANNIHILATE · E = mc² POURS MASS INTO DECAY PRODUCTS"
                  color={C.gold}
                  fontSize={22}
                />

                {/* Incoming Heavy WIMP Bowling Balls */}
                {hitFrac < 0.99 && (
                  <g>
                    <circle cx={960 - sep} cy={380} r={44} fill="#1f1347" stroke="#c09cff" strokeWidth={3.5} style={{ filter: svgGlow("#9d5cff", 12) }} />
                    <circle cx={960 + sep} cy={380} r={44} fill="#1f1347" stroke="#c09cff" strokeWidth={3.5} style={{ filter: svgGlow("#9d5cff", 12) }} />
                  </g>
                )}

                {/* Center E = mc2 Explosion Funnel */}
                {frame >= fEmc2 - 10 && (
                  <g opacity={emcOp}>
                    <circle cx={960} cy={380} r={88} fill={C.gold} fillOpacity={0.28} stroke={C.gold} strokeWidth={4} style={{ filter: svgGlow(C.gold, 16) }} />
                    <text x={960} y={396} textAnchor="middle" fontFamily={INTER} fontSize={44} fontWeight={900} fill={C.white}>
                      E = mc<tspan dy="-12" fontSize={26}>2</tspan>
                    </text>

                    {/* Luminous Funnel pouring downward into High-Energy Neutrino rockets */}
                    <path
                      d="M 885,485 L 1035,485 L 1005,640 L 915,640 Z"
                      fill={C.cyan}
                      fillOpacity={0.28}
                      stroke={C.cyan}
                      strokeWidth={3}
                    />
                    <SvgArrow x1={960} y1={500} x2={960} y2={625} color={C.gold} width={6} head={16} />
                  </g>
                )}

                {frame >= fDecayProd - 10 && (
                  <g opacity={ramp(frame, fDecayProd - 10, fDecayProd + 10)}>
                    <SvgArrow x1={910} y1={720} x2={910 - launchT * 420} y2={720} color={C.cyan} width={6} head={16} />
                    <SvgArrow x1={1010} y1={720} x2={1010 + launchT * 420} y2={720} color={C.cyan} width={6} head={16} />
                    <circle cx={910 - launchT * 420} cy={720} r={22} fill="#ffffff" stroke={C.cyan} strokeWidth={4} style={{ filter: svgGlow(C.cyan, 14) }} />
                    <circle cx={1010 + launchT * 420} cy={720} r={22} fill="#ffffff" stroke={C.cyan} strokeWidth={4} style={{ filter: svgGlow(C.cyan, 14) }} />
                    <BadgeBox x={960} y={870} text="ENORMOUS REST MASS POURED DIRECTLY INTO DECAY NEUTRINOS" color={C.cyan} fontSize={22} />
                  </g>
                )}
              </svg>
            </div>
          );
        })()}
      </StageBeat>

      {/* ===================== BEAT 13: Logarithmic Energy Chasm (GeV vs MeV -> 1,000,000x!) ===================== */}
      <StageBeat frame={frame} from={fGeV - 4} to={fIcBell + 6}>
        {(() => {
          const barGrow = clamp01(ramp(frame, fGeV - 8, fMillion + 8));
          const spanOp = ramp(frame, fMillion - 10, fMillion + 12);
          return (
            <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{ position: "absolute", inset: 0 }}>
              <BadgeBox x={960} y={92} text="SNOWFLAKES (MeV) vs. BOWLING BALLS (GeV)" color={C.cyan} fontSize={24} />

              <line x1={180} y1={735} x2={1740} y2={735} stroke="#4e70ad" strokeWidth={4} />
              {[
                { x: 220, lbl: "0.1 MeV", sub: "LOW pp" },
                { x: 450, lbl: "0.42 MeV", sub: "SNOWFLAKES", col: C.gold },
                { x: 710, lbl: "20 MeV", sub: "FUSION WALL", col: C.red },
                { x: 1030, lbl: "1 GeV", sub: "THRESHOLD" },
                { x: 1380, lbl: "100 GeV", sub: "BOWLING BALLS", col: C.cyan },
                { x: 1660, lbl: "1 TeV+", sub: "HEAVY WIMPs", col: "#cfaeff" },
              ].map((tk, i) => (
                <g key={i}>
                  <line x1={tk.x} y1={720} x2={tk.x} y2={752} stroke={tk.col || C.white} strokeWidth={3} />
                  <text x={tk.x} y={788} textAnchor="middle" fontFamily={MONO} fontSize={20} fontWeight={900} fill={tk.col || C.white}>{tk.lbl}</text>
                  <text x={tk.x} y={818} textAnchor="middle" fontFamily={MONO} fontSize={15} fontWeight={700} fill={C.dim}>{tk.sub}</text>
                </g>
              ))}

              {/* Left tiny fusion bar capped at 20 MeV wall */}
              <rect x={225} y={485} width={225} height={246} rx={12} fill={C.gold} fillOpacity={0.32} stroke={C.gold} strokeWidth={3} />
              <text x={338} y={462} textAnchor="middle" fontFamily={MONO} fontSize={18} fontWeight={900} fill={C.gold}>FUSION SNOWFLAKES</text>
              <line x1={710} y1={355} x2={710} y2={735} stroke={C.red} strokeWidth={4} strokeDasharray="10 8" />
              <BadgeBox x={640} y={316} text="HARD CAP &lt; 20 MeV" color={C.red} fontSize={19} icon="lock" />

              {/* Right soaring GeV bowling-ball pillar */}
              <rect
                x={1210}
                y={735 - 415 * barGrow}
                width={340}
                height={Math.max(12, 415 * barGrow)}
                rx={16}
                fill={C.cyan}
                fillOpacity={0.25}
                stroke={C.cyan}
                strokeWidth={3.5}
                style={{ filter: svgGlow(C.cyan, 10) }}
              />
              <text x={1380} y={295} textAnchor="middle" fontFamily={MONO} fontSize={23} fontWeight={900} fill={C.cyan}>
                10 – 1,000 GeV NEUTRINOS
              </text>

              {frame >= fMillion - 10 && (
                <g opacity={spanOp}>
                  <path d="M 450,218 L 450,188 L 1380,188 L 1380,218" fill="none" stroke={C.green} strokeWidth={3.5} />
                  <BadgeBox x={915} y={188} text="UP TO 1,000,000× MORE ENERGY!" color={C.green} fontSize={22} icon="check" />
                </g>
              )}
            </svg>
          );
        })()}
      </StageBeat>

      {/* ===================== BEAT 14: IceCube Deep Ice Wide Grid (Microscopic Spark Dies Unseen) ===================== */}
      <StageBeat frame={frame} from={fIcBell - 4} to={fAll65B + 6}>
        {(() => {
          const gapCal = ramp(frame, fSpacedFar - 10, fSpacedFar + 10);
          const sparkProg = clamp01(ramp(frame, fMicroSpark - 8, fTrigger + 45));
          const sparkFade = sparkProg < 0.35 ? sparkProg / 0.35 : Math.max(0.28, 1 - (sparkProg - 0.35) * 1.1);
          const trigOp = ramp(frame, fTrigger - 10, fTrigger + 10);
          return (
            <div style={{ position: "absolute", inset: 0 }}>
              <KineticIllustration
                src="solardarkmatter/media/ch3-icecube-deep-grid.jpg"
                progress={ramp(frame, fIcBell - 4, fAll65B + 6, 0, 1)}
                zoomFrom={1.04}
                zoomTo={1.18}
                tintOpacity={0.2}
              />
              <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{ position: "absolute", inset: 0 }}>
                <BadgeBox
                  x={960}
                  y={96}
                  text={
                    frame < fMicroSpark - 8
                      ? "ICECUBE ENGINEERED LIKE THAT BELL · WIDELY SPACED SENSORS"
                      : "LOW-ENERGY FUSION SPARK DIES OUT UNSEEN BETWEEN SENSORS"
                  }
                  color={C.cyan}
                  fontSize={22}
                />

                {/* Sensor spacing distance caliper between middle strings */}
                {frame >= fSpacedFar - 10 && (
                  <g opacity={gapCal}>
                    <line x1={765} y1={315} x2={1155} y2={315} stroke={C.cyan} strokeWidth={3.5} />
                    <line x1={765} y1={296} x2={765} y2={334} stroke={C.cyan} strokeWidth={3.5} />
                    <line x1={1155} y1={296} x2={1155} y2={334} stroke={C.cyan} strokeWidth={3.5} />
                    <BadgeBox x={960} y={258} text="125 m BETWEEN STRINGS · WIDE GAPS" color={C.cyan} fontSize={20} />
                  </g>
                )}

                {/* Tiny microscopic golden MeV spark dying midway in dark empty gap */}
                {frame >= fMicroSpark - 8 && (
                  <g opacity={sparkFade}>
                    <circle cx={960} cy={555} r={8 + sparkProg * 36} fill="none" stroke={C.gold} strokeWidth={3} strokeDasharray="6 6" />
                    <circle cx={960} cy={555} r={8} fill={C.gold} style={{ filter: svgGlow(C.gold, 10) }} />
                    <text x={960} y={632} textAnchor="middle" fontFamily={MONO} fontSize={20} fontWeight={900} fill={C.gold}>
                      FAINT MeV SPARK · DIES UNSEEN
                    </text>
                  </g>
                )}

                {frame >= fTrigger - 10 && (
                  <BadgeBox
                    x={960}
                    y={895}
                    text="ARRAY TRIGGER: 0.0 · NEVER REACHES OPTICAL SENSORS"
                    color={C.red}
                    fontSize={22}
                    icon="cross"
                    alpha={trigOp}
                  />
                )}
              </svg>
            </div>
          );
        })()}
      </StageBeat>

      {/* ===================== BEAT 15: 65B Vanish -> High-Energy Lenses Turn Sun Pitch-Black -> Spotless Core Window ===================== */}
      <StageBeat frame={frame} from={fAll65B - 4} to={cue.len + 40}>
        {(() => {
          const vanishFade = 1 - clamp01(ramp(frame, fVanish - 8, fLenses + 10));
          const lensOp = ramp(frame, fLenses - 10, fLenses + 10);
          const blackout = clamp01(ramp(frame, fMiddaySun - 6, fPitchBlack + 14));
          const windowOp = ramp(frame, fWindow - 10, fWindow + 14);
          return (
            <div style={{ position: "absolute", inset: 0 }}>
              <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{ position: "absolute", inset: 0 }}>
                <defs>
                  <clipPath id="ch3v2_sun_final">
                    <circle cx={960} cy={510} r={265} />
                  </clipPath>
                </defs>

                <BadgeBox
                  x={960}
                  y={94}
                  text={
                    frame < fVanish - 6
                      ? "ALL 65 BILLION / cm² FUSION NEUTRINOS PER SECOND"
                      : frame < fLenses - 6
                        ? "ALL 65 BILLION FUSION NEUTRINOS VANISH COMPLETELY"
                        : frame < fPitchBlack - 6
                          ? "THROUGH HIGH-ENERGY LENSES · THE MIDDAY SUN FADES"
                          : "COMPLETE PITCH-BLACK DARKNESS -> SPOTLESS WINDOW TO CORE"
                  }
                  color={frame < fVanish - 6 ? C.gold : C.cyan}
                  fontSize={22}
                  icon="check"
                />

                {/* 24 golden fusion streaks vanishing smoothly */}
                {vanishFade > 0.02 &&
                  Array.from({ length: 24 }).map((_, i) => {
                    const a = (i / 24) * Math.PI * 2;
                    const r0 = 285;
                    const r1 = 285 + ((frame * 14 + i * 28) % 210);
                    return (
                      <line
                        key={i}
                        x1={960 + Math.cos(a) * r0}
                        y1={510 + Math.sin(a) * r0}
                        x2={960 + Math.cos(a) * r1}
                        y2={510 + Math.sin(a) * r1}
                        stroke={C.gold}
                        strokeWidth={3}
                        opacity={0.78 * vanishFade}
                      />
                    );
                  })}

                {/* Centered Solar Disc Fading to Complete Pitch-Black Darkness */}
                <circle cx={960} cy={510} r={265} fill="#02050d" />
                {1 - blackout > 0.01 && (
                  <image
                    href={staticFile("solardarkmatter/media/sun-sdo.jpg")}
                    x={960 - 297}
                    y={510 - 297}
                    width={594}
                    height={594}
                    preserveAspectRatio="xMidYMid slice"
                    clipPath="url(#ch3v2_sun_final)"
                    opacity={1 - blackout}
                  />
                )}
                <circle
                  cx={960}
                  cy={510}
                  r={268}
                  fill="none"
                  stroke={frame >= fLenses - 8 ? C.cyan : C.gold}
                  strokeWidth={3.5}
                  strokeDasharray={frame >= fLenses - 8 ? "16 10" : undefined}
                />

                {/* High-Energy Optical Lens Crosshair */}
                {frame >= fLenses - 10 && (
                  <g opacity={lensOp}>
                    <line x1={620} y1={510} x2={750} y2={510} stroke={C.cyan} strokeWidth={3} />
                    <line x1={1170} y1={510} x2={1300} y2={510} stroke={C.cyan} strokeWidth={3} />
                    <line x1={960} y1={185} x2={960} y2={300} stroke={C.cyan} strokeWidth={3} />
                    <line x1={960} y1={720} x2={960} y2={792} stroke={C.cyan} strokeWidth={3} />
                  </g>
                )}

                {/* Spotless Core Window opening at dead center */}
                {frame >= fWindow - 10 && (
                  <g opacity={windowOp}>
                    <circle cx={960} cy={510} r={78} fill="#062238" stroke={C.cyan} strokeWidth={4} style={{ filter: svgGlow(C.cyan, 16) }} />
                    <circle cx={960} cy={510} r={20} fill="#ffffff" stroke={C.cyan} strokeWidth={4} style={{ filter: svgGlow(C.cyan, 18) }} />
                    <BadgeBox x={960} y={832} text="ONLY GeV–TeV CORE EXPLOSIONS LIGHT UP THIS WINDOW" color={C.cyan} fontSize={21} icon="check" />
                  </g>
                )}
              </svg>
              <MinimalLabel
                x={960}
                y={925}
                text="A SPOTLESS, SILENT WINDOW STRAIGHT INTO THE SOLAR CORE"
                color={C.white}
                size={27}
                align="center"
                delay={fPitchBlack}
              />
            </div>
          );
        })()}
      </StageBeat>
    </AbsoluteFill>
  );
};
