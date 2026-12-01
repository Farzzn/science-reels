import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { C, MONO, svgGlow } from "../FiveHundredMileEmail/theme";
import { CleanStage, MinimalLabel } from "../CosmicSpeedLimit/ui";
import { makeAmCue } from "./timing";
import { clamp01, easeInOutCubic, easeOutCubic } from "../OneWayLight/visuals";
import { GammaWave, ParticleOrb } from "./visuals";

// ===========================================================================
// Chapter 3 — Picture 1: The Dirac Sea (Re-using Ch1 Ladder + Voice-Synced Hole!)
// ===========================================================================
export const Chapter3DiracSea: React.FC = () => {
  const frame = useCurrentFrame();
  const cue = makeAmCue("ch3");
  const len = cue.len;

  const tTwoPics = cue("two radically different");
  const tDiracSea = cue("known as the Dirac Sea");
  const tRemember = cue("Remember why atoms were supposed to collapse");
  const tFlipped = cue("flipped the whole premise upside down");
  const tNotEmpty = cue("aren't empty at all");
  const tOcean = cue("bottomless ocean");
  const tPauli = cue("Pauli exclusion principle");
  const tCannotFall = cue("cannot fall down");
  const tGamma = cue("high-energy gamma ray");
  const tKnocks = cue("knocks one hidden negative-energy electron");
  const tNewElec = cue("brand-new ordinary electron");
  const tHole = cue("left behind an empty hole");
  const tBubblePos = cue("positive charge");
  const tDrops = cue("drops back down to fill");
  const tBursts = cue("bursts out as pure gamma rays");
  const tBosons = cue("particles called bosons");
  const tSecondPic = cue("wilder second picture");

  // Stage 1 (0 -> tRemember): Two mystery pictures -> spotlight Picture 1
  const introOpen = easeOutCubic(frame / Math.max(45, tTwoPics));
  const picSplit = easeOutCubic((frame - tTwoPics) / 36);
  const focusP1 = clamp01((frame - tDiracSea) / 28);

  // Stage 1b (tRemember -> tOcean): Recall exact Ch1 Collapsing Ladder -> Fill all 18 seats
  const ladderPlunge = easeInOutCubic(
    (frame - tRemember) / Math.max(35, tFlipped - tRemember),
  );
  const seaFill = easeOutCubic(
    (frame - tFlipped) / Math.max(40, tOcean - tFlipped),
  );

  // Stage 2 (tOcean -> tBosons): Interactive Dirac Sea with STRICT hole highlight sync
  const pauliTry = easeInOutCubic(
    (frame - tPauli) / Math.max(36, tCannotFall - tPauli + 10),
  );
  const blockReveal = easeOutCubic((frame - tCannotFall) / 18);
  const gammaArrive = easeInOutCubic(
    (frame - tGamma) / Math.max(24, tKnocks - tGamma + 10),
  );
  const knockUp = easeOutCubic(
    (frame - tKnocks) / Math.max(34, tNewElec - tKnocks + 8),
  );
  // STRICT SYNC: Hole highlight & buoyancy ONLY begin at "left behind an empty hole" (tHole)!
  const holeHighlight = easeOutCubic((frame - tHole) / 26);
  const dropBack = easeInOutCubic((frame - tDrops) / Math.max(36, tBursts - tDrops));
  const burstFlash = clamp01((frame - tBursts) / 32);

  // Sea grid coordinates: 6 cols x 3 rows below E = 450
  const cols = [510, 690, 870, 1050, 1230, 1410];
  const rows = [570, 680, 790];
  const holeCol = 3;
  const holeRow = 0;

  const activeSeatCleared = knockUp > 0.12 && dropBack < 0.88;
  const annihilated = dropBack >= 0.92;

  // Stage 3 (tBosons -> len)
  const bosonDrop = easeInOutCubic((frame - tBosons) / Math.max(40, tSecondPic - tBosons));
  const qftShift = clamp01((frame - tSecondPic) / 30);

  return (
    <AbsoluteFill>
      {/* STAGE 1 (0 -> 7:01): Two ways to visualize -> highlight Picture 1, CUT right at tRemember */}
      <CleanStage from={0} to={tRemember + 10} fade={12}>
        <svg width={1920} height={1080} viewBox="0 0 1920 1080">
          {picSplit < 0.98 && (
            <g
              transform={`translate(960, 490) scale(${0.92 + 0.1 * introOpen})`}
              opacity={(1 - picSplit) * Math.min(1, frame / 18 + 0.15)}
            >
              <circle
                r={135 + introOpen * 45}
                fill="none"
                stroke={C.cyan}
                strokeWidth={3}
                strokeDasharray="10 8"
                opacity={0.55}
              />
              <ParticleOrb x={-160 + introOpen * 70} y={0} r={30} kind="electron" label="MATTER (−)" />
              <text y={14} textAnchor="middle" fontFamily="Georgia, serif" fontSize={78} fontWeight={700} fill={C.gold}>
                ?
              </text>
              <ParticleOrb x={160 - introOpen * 70} y={0} r={30} kind="positron" label="ANTIMATTER (+)" />
            </g>
          )}

          {/* Card 1: Dirac Sea */}
          <g
            transform={`translate(${620 - 110 * (1 - picSplit)}, 490) scale(${1 + 0.08 * focusP1})`}
            opacity={picSplit}
          >
            <rect
              x={-260}
              y={-185}
              width={520}
              height={370}
              rx={22}
              fill="rgba(7, 16, 40, 0.9)"
              stroke={C.cyan}
              strokeWidth={focusP1 > 0.2 ? 4 : 2.5}
              style={focusP1 > 0.2 ? { filter: svgGlow(C.cyan, 10) } : undefined}
            />
            <text y={-110} textAnchor="middle" fontFamily={MONO} fontSize={24} fontWeight={800} fill={C.cyan}>
              PICTURE 1
            </text>
            <text y={-62} textAnchor="middle" fontFamily={MONO} fontSize={36} fontWeight={800} fill={C.white}>
              THE DIRAC SEA
            </text>
            <line x1={-190} y1={10} x2={190} y2={10} stroke={C.cyan} strokeWidth={3} strokeDasharray="8 6" />
            <circle cx={-60} cy={-35} r={16} fill={C.cyan} />
            <circle cx={60} cy={70} r={18} fill="#040814" stroke={C.gold} strokeWidth={3} strokeDasharray="5 4" />
            <text y={138} textAnchor="middle" fontFamily={MONO} fontSize={20} fill={C.dim}>
              BUBBLES IN AN INVISIBLE OCEAN
            </text>
          </g>

          {/* Card 2: Backward in Time */}
          <g
            transform={`translate(${1300 + 110 * (1 - picSplit)}, 490)`}
            opacity={picSplit * (1 - focusP1 * 0.65)}
          >
            <rect x={-260} y={-185} width={520} height={370} rx={22} fill="rgba(7, 16, 40, 0.9)" stroke={C.gold} strokeWidth={2.5} />
            <text y={-110} textAnchor="middle" fontFamily={MONO} fontSize={24} fontWeight={800} fill={C.gold}>
              PICTURE 2
            </text>
            <text y={-62} textAnchor="middle" fontFamily={MONO} fontSize={36} fontWeight={800} fill={C.white}>
              BACKWARD TIME
            </text>
            <polyline points="-110,120 -35,20 45,95 120,-10" fill="none" stroke={C.gold} strokeWidth={5} strokeLinecap="round" strokeLinejoin="round" />
            <text y={138} textAnchor="middle" fontFamily={MONO} fontSize={20} fill={C.dim}>
              FEYNMAN SPACETIME ZIGZAG
            </text>
          </g>
        </svg>
        <MinimalLabel
          text={frame >= tDiracSea ? "PICTURE 1 · THE DIRAC SEA" : "TWO WAYS TO PICTURE ANTIMATTER"}
          sub="RESCUING THE COLLAPSING-UNIVERSE CRISIS"
          color={C.cyan}
          x={960}
          size={38}
          y={900}
        />
      </CleanStage>

      {/* STAGE 1b (7:01 -> tOcean): Recall exact Ch1 Collapsing Ladder -> Fill Negative Sea! */}
      <CleanStage from={tRemember} to={tOcean + 12} fade={12}>
        <svg width={1920} height={1080} viewBox="0 0 1920 1080">
          <line x1={380} y1={420} x2={1540} y2={420} stroke={C.white} strokeWidth={3} strokeDasharray="12 8" />
          <text x={355} y={428} textAnchor="end" fontFamily={MONO} fontSize={24} fontWeight={800} fill={C.white}>
            E = 0
          </text>
          <line x1={480} y1={240} x2={1440} y2={240} stroke={C.cyan} strokeWidth={4} />
          <text x={1460} y={248} fontFamily={MONO} fontSize={22} fontWeight={700} fill={C.cyan}>
            +mc²
          </text>

          {/* Negative energy levels (empty red -> packed cyan seats!) */}
          {[540, 640, 740].map((ry, i) => (
            <g key={ry}>
              <line x1={480} y1={ry} x2={1440} y2={ry} stroke={seaFill > 0.2 ? C.cyan : C.red} strokeWidth={2.5} opacity={0.45} />
              <text x={455} y={ry + 7} textAnchor="end" fontFamily={MONO} fontSize={20} fontWeight={700} fill={seaFill > 0.2 ? C.cyan : C.red}>
                {i === 0 ? "−mc²" : `−${i + 1} E`}
              </text>
            </g>
          ))}

          {/* Before seaFill: plunging electron dropping endlessly emitting gamma flashes */}
          {seaFill < 0.7 && (
            <g opacity={1 - seaFill}>
              <ParticleOrb
                x={720}
                y={interpolate(ladderPlunge, [0, 0.35, 0.7, 1], [240, 540, 640, 760])}
                r={26}
                kind="electron"
                label="ENDLESS FALL?"
              />
              <GammaWave x1={750} y1={540} x2={1060} y2={495} progress={clamp01((ladderPlunge - 0.18) * 3)} color={C.gold} label="γ" />
              <GammaWave x1={750} y1={640} x2={1090} y2={615} progress={clamp01((ladderPlunge - 0.5) * 3)} color={C.red} label="γ" />
            </g>
          )}

          {/* At "flipped upside down" -> "aren't empty at all": seats fill from bottom row up! */}
          {seaFill > 0.02 &&
            [740, 640, 540].map((ry, rIdx) =>
              cols.map((cx, cIdx) => {
                const slotP = clamp01(seaFill * 3.2 - rIdx * 0.65 - cIdx * 0.05);
                return (
                  <ParticleOrb
                    key={`fill-${rIdx}-${cIdx}`}
                    x={cx}
                    y={ry}
                    r={22}
                    kind="electron"
                    alpha={slotP * 0.85}
                  />
                );
              }),
            )}
        </svg>
        <MinimalLabel
          text={frame >= tNotEmpty ? "NEGATIVE STATES AREN'T EMPTY AT ALL" : "REMEMBER WHY ATOMS COLLAPSED?"}
          sub={frame >= tFlipped ? "DIRAC FLIPPED THE PREMISE UPSIDE DOWN" : "ELECTRONS FELL ENDLESSLY BELOW ZERO"}
          color={frame >= tNotEmpty ? C.cyan : C.red}
          x={960}
          size={38}
          y={905}
        />
      </CleanStage>

      {/* STAGE 2: Interactive Dirac Sea — Strict Voice Sync on Empty Hole! */}
      <CleanStage from={tOcean} to={tBosons + 12} fade={14}>
        <svg width={1920} height={1080} viewBox="0 0 1920 1080">
          <defs>
            <linearGradient id="seaWaterGrad" gradientUnits="userSpaceOnUse" x1={960} y1={450} x2={960} y2={865}>
              <stop offset="0%" stopColor="rgba(62, 224, 255, 0.16)" />
              <stop offset="100%" stopColor="rgba(10, 22, 60, 0.35)" />
            </linearGradient>
          </defs>

          <rect x={410} y={450} width={1100} height={415} rx={16} fill="url(#seaWaterGrad)" stroke="rgba(62, 224, 255, 0.3)" strokeWidth={2} />
          <line x1={380} y1={450} x2={1540} y2={450} stroke={C.white} strokeWidth={3.5} />
          <text x={360} y={458} textAnchor="end" fontFamily={MONO} fontSize={24} fontWeight={800} fill={C.white}>
            E = 0
          </text>
          <text x={1565} y={320} fontFamily={MONO} fontSize={21} fontWeight={700} fill={C.cyan}>
            +mc² ABOVE
          </text>
          <text x={1565} y={620} fontFamily={MONO} fontSize={21} fontWeight={700} fill={C.dim}>
            PACKED SEA
            <tspan x={1565} dy={28}>BELOW ZERO</tspan>
          </text>

          {/* 18 Packed Electron Seats below zero */}
          {rows.map((ry, rIdx) =>
            cols.map((cx, cIdx) => {
              const isTargetHole = rIdx === holeRow && cIdx === holeCol;
              if (isTargetHole && activeSeatCleared && !annihilated) {
                // Before tHole: ONLY a quiet unlabelled dim vacancy!
                if (frame < tHole) {
                  return (
                    <circle
                      key={`${rIdx}-${cIdx}`}
                      cx={cx}
                      cy={ry}
                      r={22}
                      fill="rgba(4, 8, 20, 0.72)"
                      stroke="rgba(127, 147, 196, 0.25)"
                      strokeWidth={1.6}
                    />
                  );
                }
                // ONLY from tHole onward: glowing rising bubble + label!
                return (
                  <ParticleOrb
                    key={`${rIdx}-${cIdx}`}
                    x={cx}
                    y={ry - holeHighlight * 36 + dropBack * 20}
                    r={24}
                    kind="hole"
                    label={frame >= tBubblePos ? "HOLE = POSITRON (+)" : "EMPTY HOLE"}
                    alpha={holeHighlight * (1 - dropBack * 0.85)}
                  />
                );
              }
              return <ParticleOrb key={`${rIdx}-${cIdx}`} x={cx} y={ry} r={22} kind="electron" alpha={0.82} />;
            }),
          )}

          {/* Normal electron deflected by Pauli Exclusion */}
          {frame >= tPauli && frame < tGamma + 18 && (
            <ParticleOrb
              x={interpolate(pauliTry, [0, 1], [620, 760])}
              y={interpolate(pauliTry, [0, 0.48, 1], [230, 412, 240])}
              r={24}
              kind="electron"
              label={blockReveal > 0.2 ? "PAULI BLOCKED ✓" : undefined}
              alpha={1 - clamp01((frame - tGamma) / 18)}
            />
          )}

          {/* Gamma ray knocking electron out */}
          {frame >= tGamma && knockUp < 0.7 && (
            <GammaWave
              x1={760}
              y1={140}
              x2={cols[holeCol]}
              y2={rows[holeRow]}
              progress={gammaArrive}
              color={C.gold}
              label="GAMMA RAY"
              alpha={1 - clamp01((knockUp - 0.2) * 2)}
            />
          )}

          {/* Knocked-out Electron above surface (label shown at tNewElec!) */}
          {knockUp > 0.05 && frame < tDrops + 12 && (
            <ParticleOrb
              x={cols[holeCol] - knockUp * 110}
              y={interpolate(knockUp, [0, 1], [rows[holeRow], 250])}
              r={26}
              kind="electron"
              label={frame >= tNewElec - 4 ? "NEW ELECTRON (−)" : undefined}
            />
          )}

          {/* Electron returns to fill the hole & bursts into dual gamma rays */}
          {frame >= tDrops && (
            <>
              <ParticleOrb
                x={interpolate(dropBack, [0, 0.55, 1], [720, cols[holeCol], cols[holeCol]])}
                y={interpolate(dropBack, [0, 0.55, 1], [250, 260, rows[holeRow] - 18])}
                r={26}
                kind="electron"
                alpha={1 - dropBack * 0.9}
              />
              {burstFlash > 0.02 && (
                <g transform={`translate(${cols[holeCol]}, ${rows[holeRow] - 20})`}>
                  <circle r={20 + burstFlash * 170} fill="none" stroke={C.gold} strokeWidth={6} opacity={1 - burstFlash * 0.8} />
                  <GammaWave x1={0} y1={0} x2={-380} y2={-160} progress={burstFlash} color={C.gold} label="γ" />
                  <GammaWave x1={0} y1={0} x2={380} y2={-160} progress={burstFlash} color={C.gold} label="γ" />
                </g>
              )}
            </>
          )}
        </svg>
        <MinimalLabel
          text={
            frame >= tDrops
              ? "ELECTRON FILLS THE HOLE → PURE GAMMA FLASH"
              : frame >= tBubblePos
                ? "MISSING NEGATIVE SEAT = POSITIVE POSITRON"
                : frame >= tHole
                  ? "AN EMPTY HOLE INSIDE THE NEGATIVE SEA"
                  : frame >= tNewElec
                    ? "BRAND-NEW ELECTRON KNOCKED ABOVE ZERO"
                    : frame >= tCannotFall
                      ? "EVERY SEAT BELOW ZERO IS ALREADY TAKEN"
                      : "BOTTOMLESS OCEAN OF NEGATIVE ELECTRONS"
          }
          sub={
            frame >= tDrops
              ? "HOLE VANISHES BACK INTO THE SEA"
              : frame >= tHole
                ? "RISES LIKE AN AIR BUBBLE IN WATER"
                : "PAULI EXCLUSION PRINCIPLE SAVES ATOMS"
          }
          color={frame >= tDrops || frame >= tHole ? C.gold : C.cyan}
          x={960}
          size={38}
          y={915}
        />
      </CleanStage>

      {/* STAGE 3: Bosons break Dirac Sea -> Picture 2 */}
      <CleanStage from={tBosons} to={len} fade={14}>
        <svg width={1920} height={1080} viewBox="0 0 1920 1080">
          <line x1={380} y1={520} x2={1540} y2={520} stroke={C.white} strokeWidth={3} />
          {[0, 1, 2].map((bIdx) => (
            <g key={bIdx} transform={`translate(960, ${interpolate(bosonDrop, [0, 1], [210 - bIdx * 65, 650])})`}>
              <circle r={34} fill="rgba(255, 77, 94, 0.25)" stroke={C.red} strokeWidth={3.2} />
              <text y={10} textAnchor="middle" fontFamily={MONO} fontSize={26} fontWeight={800} fill={C.white}>
                W⁻
              </text>
            </g>
          ))}
          <text x={960} y={735} textAnchor="middle" fontFamily={MONO} fontSize={24} fontWeight={800} fill={C.red}>
            BOSONS CRAM INTO ONE STATE · NO PAULI RULE
          </text>

          {qftShift > 0.05 && (
            <g transform="translate(960, 290)" opacity={qftShift}>
              <rect x={-350} y={-58} width={700} height={116} rx={18} fill="rgba(8, 16, 40, 0.92)" stroke={C.gold} strokeWidth={3} />
              <text y={12} textAnchor="middle" fontFamily={MONO} fontSize={32} fontWeight={800} fill={C.gold}>
                TIME FOR PICTURE 2 →
              </text>
            </g>
          )}
        </svg>
        <MinimalLabel
          text="BOSONS STILL HAVE ANTIPARTICLES"
          sub="QUANTUM FIELDS · NEED A DEEPER PICTURE"
          color={C.gold}
          x={960}
          size={38}
          y={900}
        />
      </CleanStage>
    </AbsoluteFill>
  );
};
