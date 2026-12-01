import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { C, MONO, svgGlow } from "../FiveHundredMileEmail/theme";
import { CleanStage, MinimalLabel } from "../CosmicSpeedLimit/ui";
import { makeAmCue } from "./timing";
import { clamp01, easeInOutCubic, easeOutCubic } from "../OneWayLight/visuals";
import { GammaWave, NucleonSphere, ParticleOrb } from "./visuals";

// ===========================================================================
// Chapter 5 — What Really Happens During Annihilation (Strict Sync, No Punches)
// ===========================================================================
export const Chapter5Annihilation: React.FC = () => {
  const frame = useCurrentFrame();
  const cue = makeAmCue("ch5");
  const len = cue.len;

  const tRealPhys = cue("Real physics");
  const tFollowSlow = cue("Follow an ordinary slow electron");
  const tOrbit = cue("fleeting miniature orbit");
  const tPs = cue("twenty-five picoseconds");
  const tPureLight = cue("rest mass converts straight");
  const tFiveEleven = cue("five hundred eleven");
  const tTotal1022 = cue("one thousand twenty-two");
  const tOneGiant = cue("one giant gamma-ray photon");
  const tMomentum = cue("conservation of momentum");
  const tRestZero = cue("combined momentum sitting at rest is zero");
  const tSinglePhoton = cue("single photon racing away");
  const tTwoIdentical = cue("two identical");
  const tDeadOpp = cue("dead-opposite directions");
  const tProtonAnti = cue("proton and an antiproton");
  const tPions = cue("unstable particles called pions");
  const tNeutrinos = cue("muons, and ghostly neutrinos");
  const tSolidRock = cue("solid rock");
  const tNearlyHalf = cue("nearly half");

  // Stage 1: Sci-Fi myth -> Crossed out -> Slow approach -> Positronium orbit -> 1,022 keV
  const mythBang = easeOutCubic(frame / Math.max(24, tRealPhys));
  const mythCross = easeOutCubic((frame - tRealPhys) / 22);
  const approach = easeInOutCubic((frame - tFollowSlow) / Math.max(30, tOrbit - tFollowSlow));
  const orbitP = easeInOutCubic((frame - tOrbit) / Math.max(60, tPureLight - tOrbit));
  const theta = interpolate(orbitP, [0, 1], [0, Math.PI * 5]);
  const radius =
    frame < tOrbit
      ? interpolate(approach, [0, 1], [460, 260])
      : interpolate(orbitP, [0, 0.65, 1], [260, 150, 8]);
  const flashP = clamp01((frame - tPureLight) / 36);

  // Stage 2: Unobstructed Momentum Violation Check -> Two Dead-Opposite 511 keV Photons
  const singleShot = easeOutCubic((frame - tOneGiant) / 30);
  const restBadgeP = easeOutCubic((frame - tRestZero) / 20);
  const violateP = easeOutCubic((frame - tSinglePhoton) / 22);
  const oppShot = easeOutCubic((frame - tTwoIdentical) / Math.max(40, tProtonAnti - tTwoIdentical - 14));

  // Stage 3: Proton + Antiproton Messy Quark Fireworks
  const pCollide = easeInOutCubic((frame - tProtonAnti) / Math.max(30, tPions - tProtonAnti));
  const pionBurst = easeOutCubic((frame - tPions) / 40);
  const neutrinoEscape = easeOutCubic((frame - tNeutrinos) / 45);
  const rockIn = easeOutCubic((frame - tSolidRock) / 22);

  return (
    <AbsoluteFill>
      {/* STAGE 1: Sci-Fi Myth -> Slow Twins -> Positronium -> 511 + 511 = 1,022 keV */}
      <CleanStage from={0} to={tOneGiant + 14} fade={14}>
        <svg width={1920} height={1080} viewBox="0 0 1920 1080">
          {/* Sci-Fi Cliché Nothingness Flash before "Follow an ordinary slow electron" */}
          {frame < tFollowSlow + 12 && (
            <g opacity={1 - clamp01((frame - tFollowSlow) / 14)}>
              <circle cx={960} cy={460} r={40 + mythBang * 180} fill={C.white} opacity={0.14} />
              <text x={960} y={445} textAnchor="middle" fontFamily={MONO} fontSize={36} fontWeight={900} fill={C.dim}>
                SCI-FI: &ldquo;POOF INTO NOTHINGNESS&rdquo;
              </text>
              {mythCross > 0.04 && (
                <g opacity={mythCross}>
                  <line x1={620} y1={432} x2={620 + 680 * mythCross} y2={432} stroke={C.red} strokeWidth={8} />
                  <text x={960} y={510} textAnchor="middle" fontFamily={MONO} fontSize={28} fontWeight={900} fill={C.red}>
                    ACTUALLY RULE-BOUND PHYSICS ✓
                  </text>
                </g>
              )}
            </g>
          )}

          {/* Real slow electron + positron entering from tFollowSlow */}
          {frame >= tFollowSlow - 8 && flashP < 0.7 && (
            <g opacity={clamp01((frame - (tFollowSlow - 8)) / 18)}>
              {frame >= tOrbit && (
                <circle
                  cx={960}
                  cy={470}
                  r={Math.max(12, radius)}
                  fill="none"
                  stroke="rgba(255, 194, 77, 0.35)"
                  strokeWidth={2.5}
                  strokeDasharray="10 8"
                />
              )}
              <ParticleOrb
                x={960 - Math.cos(theta) * radius}
                y={470 - Math.sin(theta) * radius * 0.68}
                r={28}
                kind="electron"
                alpha={1 - flashP}
                label={orbitP < 0.3 ? "e⁻" : undefined}
              />
              <ParticleOrb
                x={960 + Math.cos(theta) * radius}
                y={470 + Math.sin(theta) * radius * 0.68}
                r={28}
                kind="positron"
                alpha={1 - flashP}
                label={orbitP < 0.3 ? "e⁺" : undefined}
              />
            </g>
          )}

          {/* Labels synced strictly */}
          {frame >= tOrbit && flashP < 0.8 && (
            <text x={960} y={175} textAnchor="middle" fontFamily={MONO} fontSize={34} fontWeight={800} letterSpacing={2.5} fill={C.gold}>
              POSITRONIUM ATOM · NO NUCLEUS
            </text>
          )}
          {frame >= tPs && flashP < 0.8 && (
            <text x={960} y={218} textAnchor="middle" fontFamily={MONO} fontSize={24} fontWeight={700} fill={C.cyan}>
              LIFETIME ≈ 125 PICOSECONDS
            </text>
          )}

          {flashP > 0.05 && (
            <g transform="translate(960, 455)" opacity={flashP}>
              {/* Expanding outer annihilation shockwave clear of the readout card */}
              <circle
                r={36 + flashP * 380}
                fill="none"
                stroke={C.gold}
                strokeWidth={5}
                opacity={Math.max(0, 1 - flashP * 0.85) * 0.65}
              />
              {/* Enclosed E=mc^2 & 1,022 keV Readout Card with generous side padding */}
              <rect
                x={-430}
                y={-108}
                width={860}
                height={236}
                rx={22}
                fill="rgba(8, 16, 40, 0.92)"
                stroke={C.gold}
                strokeWidth={3}
                style={{ filter: svgGlow(C.gold, 10) }}
              />
              <text
                y={-18}
                textAnchor="middle"
                fontFamily="Georgia, serif"
                fontSize={58}
                fontWeight={700}
                fill={C.white}
                style={{ filter: svgGlow(C.gold, 8) }}
              >
                100% E = mc²
              </text>
              <line
                x1={-320}
                y1={24}
                x2={320}
                y2={24}
                stroke="rgba(255, 194, 77, 0.35)"
                strokeWidth={2}
              />
              {frame >= tFiveEleven && (
                <text
                  y={80}
                  textAnchor="middle"
                  fontFamily={MONO}
                  fontSize={30}
                  fontWeight={800}
                  fill={C.gold}
                >
                  {frame >= tTotal1022
                    ? "511 keV + 511 keV = 1,022 keV TOTAL"
                    : "511 keV PER ELECTRON"}
                </text>
              )}
            </g>
          )}
        </svg>
        <MinimalLabel
          text={
            frame >= tPureLight
              ? "100% REST MASS BECOMES PURE RADIATION"
              : frame >= tOrbit
                ? "POSITRONIUM EXOTIC ORBIT"
                : frame >= tRealPhys
                  ? "FOLLOW REAL SLOW ANTIMATTER PHYSICS"
                  : "THE SCI-FI ANNIHILATION MYTH"
          }
          sub={
            frame >= tTotal1022
              ? "1,022 keV GAMMA RADIATION"
              : frame >= tOrbit
                ? "TWO EQUAL TWINS DANCING AROUND EMPTY SPACE"
                : "NOT VANISHING INTO NOTHINGNESS"
          }
          color={C.gold}
          x={960}
          size={38}
          y={900}
        />
      </CleanStage>

      {/* STAGE 2: Momentum Rule — NO KineticPunch, Clean Violation Gauge -> Two 511 keV Photons */}
      <CleanStage from={tOneGiant} to={tProtonAnti + 14} fade={14}>
        <svg width={1920} height={1080} viewBox="0 0 1920 1080">
          <circle cx={960} cy={460} r={16} fill={C.gold} style={{ filter: svgGlow(C.gold, 12) }} />

          {frame < tTwoIdentical ? (
            <>
              <GammaWave x1={960} y1={460} x2={1560} y2={460} progress={singleShot} color={C.red} amp={18} label="1 × 1,022 keV" />
              <text x={960} y={220} textAnchor="middle" fontFamily={MONO} fontSize={34} fontWeight={800} fill={frame >= tMomentum ? C.gold : C.white}>
                {frame >= tMomentum ? "CONSERVATION OF MOMENTUM" : "WHY NOT JUST ONE GIANT PHOTON?"}
              </text>
              {frame >= tRestZero && (
                <text x={960} y={625} textAnchor="middle" fontFamily={MONO} fontSize={28} fontWeight={800} fill={C.cyan} opacity={restBadgeP}>
                  INITIAL MOMENTUM AT REST: p = 0
                </text>
              )}
              {frame >= tSinglePhoton && (
                <g opacity={violateP}>
                  <rect x={580} y={670} width={760} height={70} rx={14} fill="rgba(42, 10, 22, 0.92)" stroke={C.red} strokeWidth={3} />
                  <text x={960} y={715} textAnchor="middle" fontFamily={MONO} fontSize={28} fontWeight={900} fill={C.red}>
                    ONE PHOTON HAS p ≠ 0 → FORBIDDEN ✕
                  </text>
                </g>
              )}
            </>
          ) : (
            <>
              <GammaWave x1={960} y1={460} x2={320} y2={460} progress={oppShot} color={C.cyan} amp={16} label="511 keV ← p" />
              <GammaWave x1={960} y1={460} x2={1600} y2={460} progress={oppShot} color={C.gold} amp={16} label="p → 511 keV" />
              <text x={960} y={240} textAnchor="middle" fontFamily={MONO} fontSize={34} fontWeight={800} fill={C.green}>
                180° DEAD-OPPOSITE EMISSION · MOMENTUM LOCKED AT ZERO ✓
              </text>
              <text x={960} y={660} textAnchor="middle" fontFamily={MONO} fontSize={28} fontWeight={800} fill={C.white}>
                (← −p) + (+p →) = NET MOMENTUM 0
              </text>
            </>
          )}
        </svg>
        <MinimalLabel
          text={frame >= tDeadOpp ? "TWO OPPOSITE 511 keV PHOTONS" : "CONSERVATION OF MOMENTUM"}
          sub={frame >= tDeadOpp ? "CANCELING EACH OTHER'S KICK TO PERFECTION" : "ONE PHOTON ALONE BREAKS PHYSICS"}
          color={frame >= tDeadOpp ? C.green : C.red}
          x={960}
          size={38}
          y={900}
        />
      </CleanStage>

      {/* STAGE 3: Proton + Antiproton -> Pions -> Muons & Neutrinos through Solid Rock */}
      <CleanStage from={tProtonAnti} to={len} fade={14}>
        <svg width={1920} height={1080} viewBox="0 0 1920 1080">
          <NucleonSphere x={interpolate(pCollide, [0, 1], [480, 740])} y={470} radius={82} kind="proton" quarksOpen={0.9} alpha={1 - pionBurst * 0.7} label="PROTON" />
          <NucleonSphere x={interpolate(pCollide, [0, 1], [1160, 900])} y={470} radius={82} kind="antiproton" quarksOpen={0.9} alpha={1 - pionBurst * 0.7} label="ANTIPROTON" />

          {pionBurst > 0.05 && (
            <g transform="translate(820, 470)" opacity={pionBurst}>
              {[
                { angle: -1.1, label: "π⁺ PION", col: C.red },
                { angle: -0.45, label: "π⁰ → γ γ", col: C.gold },
                { angle: 0.25, label: "π⁻ PION", col: C.cyan },
                { angle: 0.95, label: "QUARK JET", col: C.red },
              ].map((ray, i) => {
                const dist = pionBurst * 290;
                const ex = Math.cos(ray.angle) * dist;
                const ey = Math.sin(ray.angle) * dist;
                return (
                  <g key={i}>
                    <line x1={0} y1={0} x2={ex} y2={ey} stroke={ray.col} strokeWidth={5} strokeLinecap="round" />
                    <circle cx={ex} cy={ey} r={14} fill={ray.col} />
                    <text x={ex + 18} y={ey + 6} fontFamily={MONO} fontSize={20} fontWeight={800} fill={ray.col}>
                      {ray.label}
                    </text>
                  </g>
                );
              })}
            </g>
          )}

          {neutrinoEscape > 0.04 && (
            <g opacity={neutrinoEscape}>
              {frame >= tSolidRock - 8 && (
                <g opacity={rockIn}>
                  <rect x={1450} y={190} width={90} height={560} rx={10} fill="rgba(127, 147, 196, 0.2)" stroke={C.dim} strokeWidth={3} />
                  <text x={1495} y={170} textAnchor="middle" fontFamily={MONO} fontSize={19} fontWeight={800} fill={C.dim}>
                    SOLID ROCK
                  </text>
                </g>
              )}

              {[320, 470, 620].map((ny, i) => (
                <g key={i}>
                  <line x1={820} y1={470} x2={820 + neutrinoEscape * 745} y2={ny} stroke={C.green} strokeWidth={3.5} strokeDasharray="12 8" />
                  {neutrinoEscape > 0.65 && (
                    <text x={1582} y={ny + 7} fontFamily={MONO} fontSize={20} fontWeight={800} fill={C.green}>
                      ν NEUTRINO (ESCAPES!)
                    </text>
                  )}
                </g>
              ))}
            </g>
          )}
        </svg>
        <MinimalLabel
          text={frame >= tNeutrinos ? "PIONS → MUONS + GHOSTLY NEUTRINOS" : "MESSY PROTON ANNIHILATION"}
          sub={frame >= tNearlyHalf ? "NEARLY HALF THE ENERGY ESCAPES SILENTLY" : "BOILING BAGS OF QUARKS & GLUONS"}
          color={frame >= tNeutrinos ? C.green : C.gold}
          x={960}
          size={38}
          y={905}
        />
      </CleanStage>
    </AbsoluteFill>
  );
};
