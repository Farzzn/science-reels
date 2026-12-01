import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { C, MONO, svgGlow } from "../FiveHundredMileEmail/theme";
import { CleanStage, MinimalLabel } from "../CosmicSpeedLimit/ui";
import { makeAmCue } from "./timing";
import { clamp01, easeInOutCubic, easeOutCubic } from "../OneWayLight/visuals";
import { GammaWave, ParticleOrb } from "./visuals";

// ===========================================================================
// Chapter 6 — PET Scans & CERN's 2023 Gravity Drop (Strict Sync, No Punches)
// ===========================================================================
export const Chapter6RealWorld: React.FC = () => {
  const frame = useCurrentFrame();
  const cue = makeAmCue("ch6");
  const len = cue.len;

  const tHospitals = cue("inside hospitals");
  const tPet = cue("PET scan");
  const tGlucose = cue("radioactive glucose");
  const tAbsorbSugar = cue("absorb that sugar faster");
  const tPositronEmit = cue("release real positrons");
  const tBackToBack = cue("two back-to-back");
  const tDetectorRing = cue("ring of detectors");
  const tTumor = cue("hidden tumor");
  const tCern = cue("physicists at CERN");
  const tFallDownQ = cue("fall down in gravity");
  const tAntigravUpQ = cue("antigravity and fall up");
  const tExplodes = cue("antimatter explodes");
  const tWalls = cue("touches container walls");
  const tSept2023 = cue("September of twenty twenty-three");
  const tAlphaG = cue("ALPHA-g collaboration");
  const tLower = cue("lowered the magnetic fields");
  const tFallsDown = cue("fell straight downward");
  const tMirror = cue("exact relativistic mirror");

  // Stage 1: Hospital transition -> PET ring -> 2D Human Body -> Glucose -> Positrons -> 2gamma chords
  const ringBuild = easeOutCubic((frame - tHospitals) / Math.max(40, tPet - tHospitals + 16));
  const petIn = easeOutCubic((frame - tPet) / 26);
  const glucoseFlow = easeInOutCubic((frame - tGlucose) / Math.max(40, tPositronEmit - tGlucose));
  const tumorGlow = clamp01((frame - tAbsorbSugar) / 28);
  const positronOut = easeOutCubic((frame - tPositronEmit) / 26);
  const chord1 = easeOutCubic((frame - tBackToBack) / 28);
  const chord2 = easeOutCubic((frame - tDetectorRing) / 28);
  const chord3 = easeOutCubic((frame - (tDetectorRing + 16)) / 28);
  const tumorLock = clamp01((frame - tTumor) / 24);

  const cx = 960;
  const cy = 470;
  const ringR = 290;
  const rayStopR = 278;
  const tx = 982;
  const ty = 388;
  const chordAngles = [0.35, 1.25, 2.2];

  const rayToRing = (ux: number, uy: number) => {
    const dx = tx - cx;
    const dy = ty - cy;
    const b = dx * ux + dy * uy;
    const c = dx * dx + dy * dy - rayStopR * rayStopR;
    const t = -b + Math.sqrt(Math.max(0, b * b - c));
    return { x: tx + ux * t, y: ty + uy * t };
  };

  const nearestDetectorIdx = (px: number, py: number) => {
    const targetAng = (Math.atan2(py - cy, px - cx) + Math.PI * 2) % (Math.PI * 2);
    let bestIdx = 0;
    let bestDist = Infinity;
    for (let i = 0; i < 24; i++) {
      const a = (i / 24) * Math.PI * 2;
      const diff = Math.abs(a - targetAng);
      const d = diff > Math.PI ? Math.PI * 2 - diff : diff;
      if (d < bestDist) {
        bestDist = d;
        bestIdx = i;
      }
    }
    return bestIdx;
  };

  const chords = chordAngles.map((ang, idx) => {
    const prog = idx === 0 ? chord1 : idx === 1 ? chord2 : chord3;
    const ux = Math.cos(ang);
    const uy = Math.sin(ang);
    const pA = rayToRing(ux, uy);
    const pB = rayToRing(-ux, -uy);
    return {
      prog,
      pA,
      pB,
      hitA: nearestDetectorIdx(pA.x, pA.y),
      hitB: nearestDetectorIdx(pB.x, pB.y),
      col: idx === 0 ? C.gold : idx === 1 ? C.cyan : C.green,
    };
  });

  // Stage 2: Voice-synced Down/Up Question -> Wall Contact Explosion -> Sept 2023 Bottle -> Falls DOWN
  const fDownStart = Math.max(tCern + 20, tFallDownQ);
  const fDownEnd = fDownStart + 36;
  const fUpStart = Math.max(fDownEnd + 10, tAntigravUpQ);
  const fUpEnd = fUpStart + 38;
  const fExplodeStart = Math.max(fUpEnd + 10, tExplodes);
  const fImpact = Math.max(fExplodeStart + 26, Math.min(tSept2023 - 18, tWalls + 2));

  const downFade = easeOutCubic((frame - fDownStart) / 16);
  const upFade = easeOutCubic((frame - fUpStart) / 16);
  const orbMoveDown = easeInOutCubic((frame - fDownStart) / Math.max(12, fDownEnd - fDownStart));
  const orbMoveUp = easeInOutCubic((frame - fUpStart) / Math.max(12, fUpEnd - fUpStart));
  const quizFadeOut = 1 - clamp01((frame - fExplodeStart) / 14);
  const wallChamberIn = easeOutCubic((frame - fExplodeStart) / 16);
  const flyWallP = easeInOutCubic((frame - fExplodeStart) / Math.max(12, fImpact - fExplodeStart));
  const explodeP = clamp01((frame - fImpact) / 56);
  const impactWallX = 1246;
  const impactWallY = 480;

  const yQuiz = 485 + 100 * orbMoveDown - 210 * orbMoveUp;
  const orbX = frame >= fExplodeStart ? interpolate(flyWallP, [0, 1], [960, impactWallX], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }) : 960;
  const orbY = frame >= fExplodeStart ? interpolate(flyWallP, [0, 1], [yQuiz, impactWallY], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }) : yQuiz;
  const shakeDecay = frame >= fImpact ? Math.exp(-(frame - fImpact) / 10) : 0;
  const shakeX = Math.sin((frame - fImpact) * 1.9) * shakeDecay * 6;
  const shakeY = Math.cos((frame - fImpact) * 2.3) * shakeDecay * 4;

  const bottleEnter = easeOutCubic((frame - tSept2023) / 30);
  const fieldDrop = clamp01((frame - tLower) / Math.max(40, tFallsDown - tLower));
  const fallP = easeInOutCubic((frame - tFallsDown) / Math.max(55, tMirror - tFallsDown));
  const verdictIn = easeOutCubic((frame - tFallsDown) / 28);

  return (
    <AbsoluteFill>
      {/* STAGE 1: Hospital -> PET Scan Ring -> 2D Human Body -> Sugar Tracing -> Dual 511 keV Photons */}
      <CleanStage from={0} to={tCern + 14} fade={14}>
        <svg width={1920} height={1080} viewBox="0 0 1920 1080">
          {/* Header badge revealed strictly at tPet */}
          {frame >= tPet - 6 && (
            <text x={960} y={115} textAnchor="middle" fontFamily={MONO} fontSize={30} fontWeight={900} fill={C.cyan} opacity={petIn}>
              PET SCAN · POSITRON EMISSION TOMOGRAPHY
            </text>
          )}

          {/* Opening collider photon rule morphing smoothly into detector ring */}
          {frame < tHospitals + 16 && (
            <g opacity={1 - clamp01((frame - tHospitals) / 16)}>
              <GammaWave x1={960} y1={470} x2={520} y2={470} progress={clamp01(frame / 45)} color={C.cyan} label="511 keV" />
              <GammaWave x1={960} y1={470} x2={1400} y2={470} progress={clamp01(frame / 45)} color={C.gold} label="511 keV" />
            </g>
          )}

          {/* 24 Detector blocks assembling from tHospitals onward */}
          {frame >= tHospitals - 8 &&
            Array.from({ length: 24 }).map((_, i) => {
              const ang = (i / 24) * Math.PI * 2;
              const visibleBlock = clamp01(ringBuild * 24 - i * 0.65);
              const dx = cx + Math.cos(ang) * ringR;
              const dy = cy + Math.sin(ang) * ringR;
              let hit = "#102045";
              for (const c of chords) {
                if (c.prog > 0.85 && (c.hitA === i || c.hitB === i)) {
                  hit = c.col;
                }
              }
              return (
                <rect
                  key={i}
                  x={dx - 16}
                  y={dy - 10}
                  width={32}
                  height={20}
                  rx={4}
                  fill={hit}
                  stroke={C.cyan}
                  strokeWidth={1.6}
                  opacity={visibleBlock}
                  transform={`rotate(${(ang * 180) / Math.PI + 90}, ${dx}, ${dy})`}
                />
              );
            })}

          {frame >= tPet - 8 && (
            <g opacity={petIn}>
              {/* 2D Human Body Silhouette inside PET detector ring */}
              <ellipse
                cx={960}
                cy={269}
                rx={24}
                ry={29}
                fill="rgba(62, 224, 255, 0.08)"
                stroke={C.cyan}
                strokeWidth={2.5}
              />
              <path
                d="M 947,300 L 946,315 C 940,322 910,326 899,340 C 890,352 880,415 874,476 C 871,492 877,504 885,504 C 892,504 896,492 900,468 L 914,376 C 917,412 918,438 914,474 C 911,498 912,518 918,545 L 924,692 C 924,702 932,706 941,704 C 947,702 949,694 950,682 L 955,546 Q 960,540 965,546 L 970,682 C 971,694 973,702 979,704 C 988,706 996,702 996,692 L 1002,545 C 1008,518 1009,498 1006,474 C 1002,438 1003,412 1006,376 L 1020,468 C 1024,492 1028,504 1035,504 C 1043,504 1049,492 1046,476 C 1040,415 1030,352 1021,340 C 1010,326 980,322 974,315 L 973,300 Z"
                fill="rgba(62, 224, 255, 0.08)"
                stroke={C.cyan}
                strokeWidth={2.5}
                strokeLinejoin="round"
                style={{ filter: svgGlow(C.cyan, 4) }}
              />
              {/* Subtle medical ribcage & spine guides inside silhouette */}
              <g opacity={0.22} stroke={C.cyan} strokeWidth={1.6} fill="none">
                <line x1={960} y1={322} x2={960} y2={522} strokeDasharray="4 4" />
                <path d="M 926,356 Q 960,368 994,356" />
                <path d="M 922,380 Q 960,394 998,380" />
                <path d="M 924,404 Q 960,418 996,404" />
                <path d="M 930,428 Q 960,440 990,428" />
              </g>

              {/* Tumor target inside upper right chest */}
              <circle
                cx={tx}
                cy={ty}
                r={18 + tumorGlow * 10}
                fill="rgba(255, 77, 94, 0.28)"
                stroke={C.red}
                strokeWidth={3}
                opacity={0.35 + 0.65 * tumorGlow}
                style={{ filter: svgGlow(C.red, 10) }}
              />
            </g>
          )}

          {/* Radioactive glucose tracers flowing cleanly up left arm vein into tumor */}
          {frame >= tGlucose && frame < tPositronEmit + 18 && (
            <g opacity={1 - clamp01((frame - tPositronEmit) / 18)}>
              <line x1={625} y1={465} x2={876} y2={465} stroke={C.green} strokeWidth={2} strokeDasharray="6 6" opacity={0.6} />
              <text x={450} y={472} textAnchor="middle" fontFamily={MONO} fontSize={20} fontWeight={800} fill={C.green}>
                TRACE GLUCOSE → TUMOR
              </text>
              {[0, 1, 2, 3, 4].map((gIdx) => {
                const tG = clamp01(glucoseFlow * 1.15 - gIdx * 0.06);
                const x0 = 885;
                const y0 = 472;
                const x1 = 918;
                const y1 = 358;
                const gx = (1 - tG) * (1 - tG) * x0 + 2 * (1 - tG) * tG * x1 + tG * tG * tx;
                const gy = (1 - tG) * (1 - tG) * y0 + 2 * (1 - tG) * tG * y1 + tG * tG * ty;
                return <circle key={gIdx} cx={gx} cy={gy} r={7.5} fill={C.green} style={{ filter: svgGlow(C.green, 5) }} />;
              })}
            </g>
          )}

          {frame >= tPositronEmit && <ParticleOrb x={tx} y={ty} r={13} kind="positron" alpha={positronOut} />}

          {chords.map((c, idx) => {
            if (c.prog <= 0.02) return null;
            return (
              <g key={idx}>
                <GammaWave x1={tx} y1={ty} x2={c.pA.x} y2={c.pA.y} progress={c.prog} color={C.gold} amp={9} />
                <GammaWave x1={tx} y1={ty} x2={c.pB.x} y2={c.pB.y} progress={c.prog} color={C.gold} amp={9} />
                {c.prog > 0.7 && (
                  <line x1={c.pA.x} y1={c.pA.y} x2={c.pB.x} y2={c.pB.y} stroke={C.cyan} strokeWidth={2.5} strokeDasharray="8 6" />
                )}
              </g>
            );
          })}

          {tumorLock > 0.1 && (
            <g opacity={tumorLock}>
              <line x1={tx + 28} y1={ty} x2={1315} y2={380} stroke={C.red} strokeWidth={2.2} strokeDasharray="6 5" />
              <rect x={1320} y={352} width={315} height={52} rx={10} fill="rgba(8,16,38,0.9)" stroke={C.red} strokeWidth={2} />
              <text x={1477} y={386} textAnchor="middle" fontFamily={MONO} fontSize={21} fontWeight={800} fill={C.red}>
                PINPOINTED TARGET ✓
              </text>
            </g>
          )}
        </svg>
        <MinimalLabel
          text={
            frame >= tTumor
              ? "ANTIMATTER LOCATES HIDDEN TUMORS"
              : frame >= tPositronEmit
                ? "REAL POSITRONS RELEASED INSIDE THE BODY"
                : "PET SCAN · 511 keV HOSPITAL IMAGING"
          }
          sub="POSITRON EMISSION TOMOGRAPHY"
          color={frame >= tTumor ? C.green : C.cyan}
          x={960}
          size={38}
          y={905}
        />
      </CleanStage>

      {/* STAGE 2: Voice-synced CERN Antigravity Question -> Wall Explosion -> Sept 2023 Drop */}
      <CleanStage from={tCern} to={len} fade={14}>
        <svg width={1920} height={1080} viewBox="0 0 1920 1080">
          {/* Pre-ALPHA-g Question before tSept2023 */}
          {frame < tSept2023 + 12 && (
            <g opacity={1 - clamp01((frame - tSept2023) / 14)}>
              <text x={960} y={165} textAnchor="middle" fontFamily={MONO} fontSize={36} fontWeight={900} fill={C.gold}>
                {frame >= fExplodeStart
                  ? "WHY NOBODY COULD DROP ANTIMATTER CLEANLY"
                  : "CERN QUESTION: WHICH WAY DOES ANTIMATTER FALL?"}
              </text>

              {/* Gravity (Down) & Antigravity (Up) prompts revealed strictly when spoken */}
              {quizFadeOut > 0.02 && (
                <g opacity={quizFadeOut}>
                  {frame >= fUpStart && (
                    <g opacity={upFade}>
                      <rect x={715} y={214} width={490} height={56} rx={12} fill="rgba(46, 10, 22, 0.88)" stroke={C.red} strokeWidth={2.5} />
                      <text x={960} y={251} textAnchor="middle" fontFamily={MONO} fontSize={30} fontWeight={800} fill={C.red}>
                        ↑ ANTIGRAVITY (UP)?
                      </text>
                    </g>
                  )}

                  {frame >= fDownStart && (
                    <g opacity={downFade}>
                      <rect x={675} y={662} width={570} height={56} rx={12} fill="rgba(8, 34, 30, 0.88)" stroke={C.green} strokeWidth={2.5} />
                      <text x={960} y={699} textAnchor="middle" fontFamily={MONO} fontSize={30} fontWeight={800} fill={C.green}>
                        ↓ NORMAL GRAVITY (DOWN)?
                      </text>
                    </g>
                  )}

                  {/* Downward trajectory trail while "fall down in gravity" is spoken */}
                  {frame >= fDownStart && frame < fUpStart && orbMoveDown > 0.04 && (
                    <g opacity={clamp01((frame - fDownStart) / 10)}>
                      <line
                        x1={960}
                        y1={485}
                        x2={960}
                        y2={yQuiz}
                        stroke={C.green}
                        strokeWidth={4}
                        strokeDasharray="8 6"
                      />
                      <path
                        d={`M 946,${yQuiz - 14} L 960,${yQuiz + 4} L 974,${yQuiz - 14}`}
                        fill="none"
                        stroke={C.green}
                        strokeWidth={4}
                        strokeLinecap="round"
                      />
                    </g>
                  )}

                  {/* Upward trajectory trail while "antigravity and fall up" is spoken */}
                  {frame >= fUpStart && orbMoveUp > 0.04 && (
                    <g opacity={clamp01((frame - fUpStart) / 10)}>
                      <line
                        x1={960}
                        y1={585}
                        x2={960}
                        y2={yQuiz}
                        stroke={C.red}
                        strokeWidth={4}
                        strokeDasharray="8 6"
                      />
                      <path
                        d={`M 946,${yQuiz + 14} L 960,${yQuiz - 4} L 974,${yQuiz + 14}`}
                        fill="none"
                        stroke={C.red}
                        strokeWidth={4}
                        strokeLinecap="round"
                      />
                    </g>
                  )}
                </g>
              )}

              {/* Metallic Matter Container Wall revealed when "antimatter explodes" begins */}
              {frame >= fExplodeStart && (
                <g opacity={wallChamberIn} transform={`translate(${shakeX}, ${shakeY})`}>
                  <rect
                    x={650}
                    y={305}
                    width={620}
                    height={350}
                    rx={18}
                    fill="rgba(8, 16, 38, 0.72)"
                    stroke={frame >= fImpact ? C.red : C.cyan}
                    strokeWidth={4}
                  />
                  {/* Thick Ordinary Matter Wall barrier on right side */}
                  <rect
                    x={1256}
                    y={312}
                    width={26}
                    height={336}
                    rx={4}
                    fill={frame >= fImpact ? "rgba(255, 77, 94, 0.55)" : "rgba(127, 147, 196, 0.45)"}
                    stroke={frame >= fImpact ? C.red : C.dim}
                    strokeWidth={2}
                  />
                  <text
                    x={1269}
                    y={288}
                    textAnchor="middle"
                    fontFamily={MONO}
                    fontSize={21}
                    fontWeight={800}
                    fill={frame >= fImpact ? C.red : C.dim}
                  >
                    MATTER WALL
                  </text>
                </g>
              )}

              {/* Live Antihydrogen orb until wall collision */}
              {frame < fImpact && (
                <ParticleOrb
                  x={orbX}
                  y={orbY}
                  r={34}
                  kind="positron"
                  label={frame >= fDownStart && frame < fUpStart ? undefined : "ANTIHYDROGEN (H̄)"}
                />
              )}

              {/* Antimatter Wall-Impact Annihilation Explosion */}
              {frame >= fImpact && (
                <g transform={`translate(${impactWallX + shakeX}, ${impactWallY + shakeY})`}>
                  {/* Dual expanding shockwave rings */}
                  <circle
                    r={22 + explodeP * 320}
                    fill="none"
                    stroke={C.gold}
                    strokeWidth={8 * (1 - explodeP * 0.65)}
                    opacity={1 - explodeP * 0.8}
                    style={{ filter: svgGlow(C.gold, 14) }}
                  />
                  <circle
                    r={14 + explodeP * 220}
                    fill="none"
                    stroke={C.red}
                    strokeWidth={6 * (1 - explodeP * 0.6)}
                    opacity={1 - explodeP * 0.75}
                    style={{ filter: svgGlow(C.red, 12) }}
                  />
                  {/* Fiery core blast fading gradually into glowing crater */}
                  <circle r={Math.max(20, 110 * (1 - explodeP * 0.72))} fill={C.red} opacity={0.45 * (1 - explodeP * 0.5)} />
                  <circle r={Math.max(12, 68 * (1 - explodeP * 0.75))} fill={C.gold} opacity={0.75 * (1 - explodeP * 0.55)} />
                  <circle r={Math.max(6, 36 * (1 - explodeP * 0.8))} fill={C.white} opacity={0.9 * (1 - explodeP * 0.65)} />

                  {/* Radial debris sparks */}
                  {Array.from({ length: 10 }).map((_, sIdx) => {
                    const ang = (sIdx / 10) * Math.PI * 2 + 0.2;
                    const dist = 28 + explodeP * 250;
                    const sx = Math.cos(ang) * dist;
                    const sy = Math.sin(ang) * dist;
                    return (
                      <line
                        key={sIdx}
                        x1={Math.cos(ang) * Math.max(10, dist - 55)}
                        y1={Math.sin(ang) * Math.max(10, dist - 55)}
                        x2={sx}
                        y2={sy}
                        stroke={sIdx % 2 === 0 ? C.gold : C.red}
                        strokeWidth={4}
                        strokeLinecap="round"
                        opacity={1 - explodeP * 0.85}
                      />
                    );
                  })}

                  {/* Outward gamma annihilation waves */}
                  <GammaWave x1={0} y1={0} x2={-280} y2={-150} progress={Math.min(1, explodeP * 1.4)} color={C.gold} />
                  <GammaWave x1={0} y1={0} x2={-290} y2={150} progress={Math.min(1, explodeP * 1.4)} color={C.red} />
                  <GammaWave x1={0} y1={0} x2={220} y2={-165} progress={Math.min(1, explodeP * 1.4)} color={C.gold} />
                  <GammaWave x1={0} y1={0} x2={220} y2={165} progress={Math.min(1, explodeP * 1.4)} color={C.red} />
                </g>
              )}

              {/* Padded Wall-Contact Warning Pill */}
              {frame >= fImpact && (
                <g opacity={clamp01((frame - fImpact) / 14)}>
                  <rect x={530} y={705} width={860} height={58} rx={14} fill="rgba(42, 10, 22, 0.92)" stroke={C.red} strokeWidth={3} />
                  <text x={960} y={743} textAnchor="middle" fontFamily={MONO} fontSize={26} fontWeight={900} fill={C.red}>
                    WALL CONTACT = INSTANT ANNIHILATION EXPLOSION ✕
                  </text>
                </g>
              )}
            </g>
          )}

          {/* CERN ALPHA-g Sept 2023 Bottle revealed strictly at tSept2023 */}
          {frame >= tSept2023 - 6 && (
            <g opacity={bottleEnter}>
              <rect x={760} y={180} width={400} height={610} rx={20} fill="rgba(8, 18, 42, 0.78)" stroke={C.cyan} strokeWidth={3.5} />
              <text x={960} y={145} textAnchor="middle" fontFamily={MONO} fontSize={28} fontWeight={800} fill={C.gold}>
                CERN ALPHA-g · SEPT 2023 (NATURE)
              </text>

              <rect x={735} y={220} width={450} height={22} rx={6} fill={C.gold} opacity={1 - fieldDrop * 0.72} />
              <rect x={735} y={720} width={450} height={22} rx={6} fill={C.gold} opacity={1 - fieldDrop * 0.88} />
              <text x={1210} y={237} fontFamily={MONO} fontSize={20} fontWeight={800} fill={C.gold}>
                TOP COIL {Math.round((1 - fieldDrop * 0.72) * 100)}%
              </text>
              <text x={1210} y={737} fontFamily={MONO} fontSize={20} fontWeight={800} fill={C.gold}>
                BOTTOM COIL {Math.round((1 - fieldDrop * 0.88) * 100)}%
              </text>

              <g transform="translate(460, 440)">
                <text x={0} y={-80} textAnchor="middle" fontFamily={MONO} fontSize={24} fontWeight={800} fill={C.dim}>
                  DOES ANTIMATTER...
                </text>
                <text x={0} y={-20} textAnchor="middle" fontFamily={MONO} fontSize={28} fontWeight={800} fill={frame >= tFallsDown ? C.dim : C.red}>
                  FALL UP? ↑ {frame >= tFallsDown ? "✕" : "?"}
                </text>
                <text x={0} y={40} textAnchor="middle" fontFamily={MONO} fontSize={28} fontWeight={800} fill={frame >= tFallsDown ? C.green : C.white}>
                  FALL DOWN? ↓ {frame >= tFallsDown ? "✓ ḡ ≈ +1g" : "?"}
                </text>
              </g>

              {[-110, -55, 0, 55, 110].map((dx, i) => {
                const startY = 470 + (i % 3) * 28 - 28;
                const dropY = startY + fallP * fallP * 285;
                return (
                  <ParticleOrb
                    key={i}
                    x={960 + dx}
                    y={dropY}
                    r={18}
                    kind="positron"
                    label={i === 2 && frame < tLower ? "H̄" : undefined}
                  />
                );
              })}

              {frame >= tFallsDown && (
                <g opacity={verdictIn}>
                  <rect x={580} y={802} width={760} height={54} rx={12} fill="rgba(8, 30, 36, 0.92)" stroke={C.green} strokeWidth={2.5} />
                  <text x={960} y={837} textAnchor="middle" fontFamily={MONO} fontSize={24} fontWeight={900} fill={C.green}>
                    VERDICT: FALLS DOWNWARD · OBEYS GRAVITY ✓
                  </text>
                </g>
              )}
            </g>
          )}
        </svg>
        <MinimalLabel
          text={
            frame >= tFallsDown
              ? "ANTIMATTER FALLS STRAIGHT DOWNWARD"
              : frame >= tAlphaG
                ? "RELEASING NEUTRAL ANTIHYDROGEN IN A MAGNETIC BOTTLE"
                : "DOES ANTIMATTER HAVE ANTIGRAVITY?"
          }
          sub={
            frame >= tMirror
              ? "NATURE'S EXACT RELATIVISTIC MIRROR"
              : "CERN ALPHA-g EXPERIMENT · SEPTEMBER 2023"
          }
          color={frame >= tFallsDown ? C.green : C.cyan}
          x={960}
          size={38}
          y={915}
        />
      </CleanStage>
    </AbsoluteFill>
  );
};
