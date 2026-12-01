import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { C, MONO, svgGlow } from "../FiveHundredMileEmail/theme";
import { CleanPortrait, CleanStage, MinimalLabel } from "../CosmicSpeedLimit/ui";
import { makeAmCue } from "./timing";
import { clamp01, easeInOutCubic, easeOutCubic } from "../OneWayLight/visuals";
import { GammaWave, ParticleOrb } from "./visuals";

// ===========================================================================
// Chapter 1 — The 1928 Square-Root Accident
// ===========================================================================
export const Chapter1DiracEq: React.FC = () => {
  const frame = useCurrentFrame();
  const cue = makeAmCue("ch1");
  const len = cue.len;

  const tMoving = cue("particle starts moving");
  const tFullEq = cue("E squared equals");
  const tSqrt = cue("take a square root");
  const tTwoAns = cue("plus E, and minus E");
  const tTwentyYrs = cue("more than twenty years");
  const tCrossed = cue("crossed out the negative root");
  const t1928 = cue("nineteen twenty-eight");
  const tDirac = cue("Paul Dirac");
  const tMerging = cue("merging quantum mechanics");
  const tDiracEq = cue("breathtaking new equation");
  const tSpin = cue("spin and magnetism");
  const tCatch = cue("one terrifying catch");
  const tRefused = cue("refused to let him throw away");
  const tJump = cue("jump between allowed energy levels");
  const tPlunge = cue("plunge downward into negative energy");
  const tCollapse = cue("collapsing all of matter");

  // Stage 1: E = mc² -> E² = p²c² + m²c⁴ -> ±√ branches
  const s1Drift = interpolate(frame, [0, Math.max(80, tTwentyYrs)], [0.95, 1.07], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const moveX = easeInOutCubic((frame - tMoving) / Math.max(30, tFullEq - tMoving + 20));
  const fullP = easeOutCubic((frame - tFullEq) / 30);
  const splitP = easeOutCubic((frame - tSqrt) / Math.max(35, tTwoAns - tSqrt + 20));

  // Stage 2: 20+ years discarded (tTwentyYrs -> t1928)
  const crossP = easeOutCubic((frame - tCrossed) / 36);
  const ballClimb = easeInOutCubic((frame - tTwentyYrs) / Math.max(60, t1928 - tTwentyYrs));

  // Stage 3: 1928 + Paul Dirac + Merging Quantum & Relativity (t1928 -> tCatch)
  const yr1928In = easeOutCubic((frame - t1928) / 22);
  const diracPortIn = easeOutCubic((frame - tDirac) / 24);
  const mergeP = easeInOutCubic((frame - tMerging) / Math.max(45, tDiracEq - tMerging + 15));
  const spinP = easeOutCubic((frame - tSpin) / 32);

  // Stage 4: Unobstructed Quantum Ladder Plunge (NO KineticPunch!) -> Implosion ONLY at tCollapse
  const negIllum = easeOutCubic((frame - tRefused) / 26);
  const plungeP = easeInOutCubic((frame - tJump) / Math.max(60, tCollapse - tJump));
  const implosion = easeOutCubic(
    (frame - tCollapse) / Math.max(24, len - tCollapse - 8),
  );

  return (
    <AbsoluteFill>
      {/* STAGE 1: E=mc² expanding into E² = p²c² + m²c⁴ and splitting ±E */}
      <CleanStage from={0} to={tTwentyYrs + 14} fade={14}>
        <svg
          width={1920}
          height={1080}
          viewBox="0 0 1920 1080"
          style={{
            transform: `scale(${s1Drift})`,
            transformOrigin: "center center",
          }}
        >
          <line
            x1={380}
            y1={240}
            x2={1540}
            y2={240}
            stroke="rgba(127, 147, 196, 0.25)"
            strokeWidth={3}
          />
          <ParticleOrb
            x={520 + moveX * 820}
            y={240}
            r={28}
            kind="electron"
            label={moveX > 0.15 ? "MOMENTUM p > 0" : "RESTING (p = 0)"}
            ringRotDeg={moveX * 140}
          />

          <g transform="translate(960, 470)">
            <rect
              x={-520}
              y={-95}
              width={1040}
              height={190}
              rx={20}
              fill="rgba(7, 14, 34, 0.9)"
              stroke={splitP > 0.1 ? C.gold : C.cyan}
              strokeWidth={3}
            />
            {fullP < 0.95 && (
              <text
                y={24}
                textAnchor="middle"
                fontFamily="Georgia, serif"
                fontSize={88}
                fontWeight={700}
                fill={C.white}
                opacity={1 - fullP}
                style={{ filter: svgGlow(C.cyan, 8) }}
              >
                E = mc²
              </text>
            )}
            {fullP > 0.05 && (
              <text
                y={22}
                textAnchor="middle"
                fontFamily="Georgia, serif"
                fontSize={72}
                fontWeight={700}
                fill={C.white}
                opacity={fullP * (1 - clamp01(splitP * 3))}
              >
                <tspan fill={C.gold}>E²</tspan> = p²c² + m²c⁴
              </text>
            )}
            {splitP > 0.05 && (
              <text
                y={20}
                textAnchor="middle"
                fontFamily="Georgia, serif"
                fontSize={62}
                fontWeight={700}
                fill={C.white}
                opacity={splitP}
              >
                E = <tspan fill={C.cyan}>+</tspan>
                <tspan fill={C.red}>/</tspan>
                <tspan fill={C.red}>−</tspan> √(p²c² + m²c⁴)
              </text>
            )}
          </g>

          {splitP > 0.1 && (
            <g opacity={splitP}>
              <g transform={`translate(${960 - 290 * splitP}, 730)`}>
                <rect
                  x={-165}
                  y={-52}
                  width={330}
                  height={104}
                  rx={16}
                  fill="rgba(6, 28, 52, 0.9)"
                  stroke={C.cyan}
                  strokeWidth={3}
                />
                <text
                  y={16}
                  textAnchor="middle"
                  fontFamily="Georgia, serif"
                  fontSize={58}
                  fontWeight={700}
                  fill={C.cyan}
                  style={{ filter: svgGlow(C.cyan, 8) }}
                >
                  +E
                </text>
              </g>
              <g transform={`translate(${960 + 290 * splitP}, 730)`}>
                <rect
                  x={-165}
                  y={-52}
                  width={330}
                  height={104}
                  rx={16}
                  fill="rgba(46, 10, 24, 0.9)"
                  stroke={C.red}
                  strokeWidth={3}
                />
                <text
                  y={16}
                  textAnchor="middle"
                  fontFamily="Georgia, serif"
                  fontSize={58}
                  fontWeight={700}
                  fill={C.red}
                  style={{ filter: svgGlow(C.red, 8) }}
                >
                  −E
                </text>
              </g>
            </g>
          )}
        </svg>
        <MinimalLabel
          text={splitP > 0.2 ? "TWO ROOTS FROM ONE EQUATION" : "FULL RELATIVITY EQUATION"}
          sub={splitP > 0.2 ? "+E AND −E" : "SPEED CHANGES ENERGY"}
          color={splitP > 0.2 ? C.gold : C.cyan}
          x={960}
          size={38}
          y={910}
        />
      </CleanStage>

      {/* STAGE 2: 20+ Years Ignored — Classical physics crosses out -E */}
      <CleanStage from={tTwentyYrs} to={t1928 + 12} fade={14}>
        <svg width={1920} height={1080} viewBox="0 0 1920 1080">
          {/* 20+ Years Header Pill */}
          <rect
            x={610}
            y={95}
            width={700}
            height={68}
            rx={14}
            fill="rgba(14, 24, 52, 0.9)"
            stroke={C.gold}
            strokeWidth={2.5}
          />
          <text x={960} y={139} textAnchor="middle" fontFamily={MONO} fontSize={30} fontWeight={900} fill={C.gold}>
            20+ YEARS · MINUS SIGN IGNORED
          </text>

          <line
            x1={320}
            y1={560}
            x2={1600}
            y2={560}
            stroke={C.white}
            strokeWidth={3}
            strokeDasharray="10 8"
          />
          <text
            x={290}
            y={568}
            textAnchor="end"
            fontFamily={MONO}
            fontSize={24}
            fontWeight={800}
            fill={C.white}
          >
            E = 0
          </text>

          <path
            d="M 420,560 Q 760,550 1120,240"
            fill="none"
            stroke={C.cyan}
            strokeWidth={5}
            style={{ filter: svgGlow(C.cyan, 8) }}
          />
          <circle
            cx={interpolate(ballClimb, [0, 1], [440, 1040])}
            cy={interpolate(ballClimb, [0, 0.5, 1], [534, 430, 250])}
            r={26}
            fill={C.cyan}
            style={{ filter: svgGlow(C.cyan, 10) }}
          />
          <text
            x={820}
            y={220}
            fontFamily={MONO}
            fontSize={26}
            fontWeight={800}
            fill={C.cyan}
          >
            CLASSICAL: E ≥ 0 ONLY
          </text>

          <g transform="translate(1150, 740)">
            <rect
              x={-260}
              y={-75}
              width={520}
              height={150}
              rx={18}
              fill="rgba(40, 10, 20, 0.85)"
              stroke={C.red}
              strokeWidth={3}
              opacity={1 - crossP * 0.45}
            />
            <text
              y={14}
              textAnchor="middle"
              fontFamily="Georgia, serif"
              fontSize={52}
              fontWeight={700}
              fill={C.red}
              opacity={1 - crossP * 0.45}
            >
              −√(p²c² + m²c⁴)
            </text>
            {crossP > 0.02 && (
              <>
                <line
                  x1={-230}
                  y1={-55}
                  x2={-230 + 460 * crossP}
                  y2={-55 + 110 * crossP}
                  stroke={C.red}
                  strokeWidth={9}
                  strokeLinecap="round"
                />
                <line
                  x1={230}
                  y1={-55}
                  x2={230 - 460 * crossP}
                  y2={-55 + 110 * crossP}
                  stroke={C.red}
                  strokeWidth={9}
                  strokeLinecap="round"
                />
              </>
            )}
          </g>
        </svg>
        <MinimalLabel
          text="THROWN IN THE TRASH"
          sub="CLASSICAL PHYSICS IGNORED NEGATIVE ENERGY"
          color={C.red}
          x={960}
          size={38}
          y={910}
        />
      </CleanStage>

      {/* STAGE 3: 1928 + Paul Dirac Portrait + Merging Quantum & Relativity */}
      <CleanStage from={t1928} to={tCatch + 12} fade={14}>
        {/* 1928 Header Pill synced right on "nineteen twenty-eight" */}
        <div
          style={{
            position: "absolute",
            top: 72,
            left: 0,
            right: 0,
            display: "flex",
            justifyContent: "center",
            opacity: yr1928In,
          }}
        >
          <div
            style={{
              padding: "10px 36px",
              borderRadius: 14,
              background: "rgba(12, 22, 52, 0.9)",
              border: `2.5px solid ${C.gold}`,
              fontFamily: MONO,
              fontSize: 32,
              fontWeight: 900,
              letterSpacing: 3,
              color: C.gold,
            }}
          >
            1928 · CAMBRIDGE
          </div>
        </div>

        {/* Dirac portrait enters strictly on "Paul Dirac" */}
        {frame >= tDirac - 8 && (
          <div
            style={{
              position: "absolute",
              left: 145,
              top: 235,
              opacity: diracPortIn,
              transform: `translateY(${(1 - diracPortIn) * 20}px)`,
            }}
          >
            <CleanPortrait
              src="antimatter/media/dirac.jpg"
              name="PAUL DIRAC"
              year="1928 · AGE 25"
              credit="Public Domain · Nobel Archive"
              accent={C.gold}
              width={400}
              height={480}
              objectPosition="50% 20%"
            />
          </div>
        )}

        <svg width={1920} height={1080} viewBox="0 0 1920 1080">
          <g transform="translate(1260, 490)">
            <circle
              cx={interpolate(mergeP, [0, 1], [-220, -45])}
              cy={0}
              r={195}
              fill="rgba(62, 224, 255, 0.07)"
              stroke={C.cyan}
              strokeWidth={3.5}
            />
            <text
              x={interpolate(mergeP, [0, 1], [-265, -105])}
              y={-215}
              textAnchor="middle"
              fontFamily={MONO}
              fontSize={22}
              fontWeight={800}
              fill={C.cyan}
            >
              QUANTUM
            </text>

            <circle
              cx={interpolate(mergeP, [0, 1], [220, 45])}
              cy={0}
              r={195}
              fill="rgba(255, 194, 77, 0.07)"
              stroke={C.gold}
              strokeWidth={3.5}
            />
            <text
              x={interpolate(mergeP, [0, 1], [265, 105])}
              y={-215}
              textAnchor="middle"
              fontFamily={MONO}
              fontSize={22}
              fontWeight={800}
              fill={C.gold}
            >
              RELATIVITY
            </text>

            {mergeP > 0.45 && (
              <g opacity={clamp01((mergeP - 0.45) / 0.45)}>
                <rect
                  x={-230}
                  y={-58}
                  width={460}
                  height={116}
                  rx={16}
                  fill="#050b1b"
                  stroke={C.white}
                  strokeWidth={2.5}
                  style={{ filter: svgGlow(C.cyan, 10) }}
                />
                <text
                  y={12}
                  textAnchor="middle"
                  fontFamily="Georgia, serif"
                  fontSize={44}
                  fontWeight={700}
                  fill={C.white}
                >
                  (iγ·∂ − m)ψ = 0
                </text>
              </g>
            )}

            {spinP > 0.05 && (
              <g opacity={spinP}>
                <g transform="translate(-145, 220)">
                  <rect
                    x={-110}
                    y={-28}
                    width={220}
                    height={56}
                    rx={12}
                    fill="rgba(61, 255, 160, 0.14)"
                    stroke={C.green}
                    strokeWidth={2}
                  />
                  <text y={8} textAnchor="middle" fontFamily={MONO} fontSize={22} fontWeight={800} fill={C.green}>
                    SPIN ½ ✓
                  </text>
                </g>
                <g transform="translate(145, 220)">
                  <rect
                    x={-135}
                    y={-28}
                    width={270}
                    height={56}
                    rx={12}
                    fill="rgba(61, 255, 160, 0.14)"
                    stroke={C.green}
                    strokeWidth={2}
                  />
                  <text y={8} textAnchor="middle" fontFamily={MONO} fontSize={22} fontWeight={800} fill={C.green}>
                    MAGNETISM ✓
                  </text>
                </g>
              </g>
            )}
          </g>
        </svg>
        <MinimalLabel
          text={spinP > 0.2 ? "SPIN POPPED OUT FOR FREE" : "THE DIRAC EQUATION · 1928"}
          sub="UNIFYING WAVES AND LIGHT SPEED"
          color={spinP > 0.2 ? C.green : C.gold}
          x={960}
          size={38}
          y={910}
        />
      </CleanStage>

      {/* STAGE 4: Unobstructed Quantum Ladder Plunge (NO MINUS ENERGY Punch!) -> Implosion ONLY at tCollapse */}
      <CleanStage from={tCatch} to={len} fade={14}>
        <svg width={1920} height={1080} viewBox="0 0 1920 1080">
          <line
            x1={380}
            y1={420}
            x2={1060}
            y2={420}
            stroke={C.white}
            strokeWidth={3}
            strokeDasharray="12 8"
          />
          <text x={350} y={428} textAnchor="end" fontFamily={MONO} fontSize={24} fontWeight={800} fill={C.white}>
            E = 0
          </text>

          <line x1={480} y1={240} x2={960} y2={240} stroke={C.cyan} strokeWidth={4} />
          <text x={985} y={248} fontFamily={MONO} fontSize={22} fontWeight={700} fill={C.cyan}>
            +mc² (NORMAL MATTER)
          </text>

          {/* Negative energy rungs stay dim until "refused to let him throw away" */}
          {[540, 640, 740, 840].map((ry, i) => (
            <g key={ry} opacity={0.14 + 0.86 * negIllum}>
              <line x1={480} y1={ry} x2={960} y2={ry} stroke={C.red} strokeWidth={3} />
              <text x={460} y={ry + 7} textAnchor="end" fontFamily={MONO} fontSize={20} fontWeight={700} fill={C.red}>
                {i === 0 ? "−mc²" : `−${i + 1} E`}
              </text>
            </g>
          ))}

          {/* Plunging electron */}
          <ParticleOrb
            x={720}
            y={interpolate(plungeP, [0, 0.25, 0.55, 0.8, 1], [240, 540, 640, 740, 865])}
            r={28}
            kind="electron"
            label={plungeP > 0.25 ? "ENDLESS DROP" : undefined}
          />

          <GammaWave x1={750} y1={540} x2={1040} y2={490} progress={clamp01((plungeP - 0.15) * 4)} color={C.gold} label="γ" />
          <GammaWave x1={750} y1={640} x2={1080} y2={610} progress={clamp01((plungeP - 0.42) * 4)} color={C.gold} label="γ" />
          <GammaWave x1={750} y1={740} x2={1050} y2={740} progress={clamp01((plungeP - 0.68) * 4)} color={C.red} label="γ" />

          {/* Atom right side — stays intact until tCollapse, ONLY THEN implodes & reveals collapse text */}
          <g transform="translate(1480, 490)">
            {[1, 2, 3].map((idx) => (
              <ellipse
                key={idx}
                rx={185 - implosion * 145}
                ry={72 - implosion * 52}
                fill="none"
                stroke={implosion > 0.35 ? C.red : C.cyan}
                strokeWidth={3}
                transform={`rotate(${idx * 60 + (frame - tCatch) * 0.45})`}
                opacity={1 - implosion * 0.45}
              />
            ))}
            <circle
              r={18 + implosion * 34}
              fill={implosion > 0.35 ? C.red : C.gold}
              opacity={0.85}
              style={{ filter: svgGlow(implosion > 0.35 ? C.red : C.gold, 12) }}
            />
            {frame >= tCollapse - 4 && (
              <text
                y={240}
                textAnchor="middle"
                fontFamily={MONO}
                fontSize={24}
                fontWeight={800}
                fill={C.red}
                opacity={clamp01((frame - (tCollapse - 4)) / 18)}
              >
                ATOM COLLAPSE &lt; 10⁻⁹ s
              </text>
            )}
          </g>
        </svg>
        <MinimalLabel
          text={
            frame >= tCollapse
              ? "COLLAPSING IN LESS THAN A BILLIONTH OF A SECOND"
              : frame >= tPlunge
                ? "PLUNGING INTO NEGATIVE ENERGY"
                : "ONE TERRIFYING CATCH: MINUS ENERGY REFUSES TO LEAVE"
          }
          sub={
            frame >= tJump
              ? "QUANTUM JUMPS ALLOW FALLING PAST ZERO"
              : "DIRAC'S EQUATION LOCKED NEGATIVE STATES IN"
          }
          color={frame >= tRefused ? C.red : C.gold}
          x={960}
          size={38}
          y={940}
        />
      </CleanStage>
    </AbsoluteFill>
  );
};
