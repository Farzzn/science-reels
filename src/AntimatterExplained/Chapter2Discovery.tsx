import React from "react";
import { AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame } from "remotion";
import { C, MONO, svgGlow } from "../FiveHundredMileEmail/theme";
import { CleanPortrait, CleanStage, MinimalLabel } from "../CosmicSpeedLimit/ui";
import { makeAmCue } from "./timing";
import { clamp01, easeInOutCubic, easeOutCubic, SpiralGalaxy } from "../OneWayLight/visuals";
import { ArchivalPaperCard, NucleonSphere, ParticleOrb } from "./visuals";

// ===========================================================================
// Chapter 2 — Dirac's Gamble & The 1932 Cloud Chamber Catch
// ===========================================================================
export const Chapter2Discovery: React.FC = () => {
  const frame = useCurrentFrame();
  const cue = makeAmCue("ch2");
  const len = cue.len;

  const tCrisis = cue("handed him a crisis");
  const tDeadWrong = cue("dead wrong");
  const tSomethingReal = cue("pointing to something real");
  const tFlinched = cue("even Dirac flinched");
  const t1929 = cue("nineteen twenty-nine");
  const tProtonGuess = cue("actually protons");
  const tWeyl = cue("Hermann Weyl");
  const tHeavier = cue("nearly two thousand times heavier");
  const tSameMass = cue("exact same mass");
  const tMay1931 = cue("May of nineteen thirty-one");
  const tUnseen = cue("brand-new, unseen particle");
  const tAug1932 = cue("August second, nineteen thirty-two");
  const tAnderson = cue("Carl Anderson");
  const tLeadPlate = cue("six-millimeter lead plate");
  const tTightly = cue("curve more tightly afterward");
  const tWrongWay = cue("bending the wrong way");
  const tPositron = cue("named it the positron");
  const tFourYears = cue("four years before anyone");

  // Stage 0 (4:10 - 4:15): Intact Universe — NOT COLLAPSED!
  const uniGrow = easeOutCubic(frame / Math.max(24, tCrisis));

  // Stage 1 (4:15 - 4:28): Dirac's Equation Crisis — Dead Wrong? vs Something Real Hiding
  const wrongP = easeOutCubic((frame - tDeadWrong) / 26);
  const realP = easeOutCubic((frame - tSomethingReal) / 28);

  // Stage 2 (4:28 - 5:07): 1929 Proton Guess -> Weyl/Oppenheimer Scale
  const protonGuessP = easeOutCubic((frame - tProtonGuess) / 28);
  const scaleMode = easeOutCubic((frame - tWeyl) / 26);
  const scaleMid = Math.max(tWeyl + 20, tHeavier);
  const scaleEnd = Math.max(scaleMid + 20, tSameMass);
  const scaleTilt = interpolate(
    frame,
    [tWeyl, scaleMid, scaleEnd],
    [0, -22, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );
  const rejectP = clamp01((frame - tHeavier) / 24);
  const matchP = clamp01((frame - tSameMass) / 28);

  // Stage 3 (5:07 - 5:31): May 1931 Royal Society Paper
  const hlP = clamp01((frame - tUnseen) / Math.max(40, tAug1932 - tUnseen - 12));
  const paperDrift = interpolate(
    frame,
    [tMay1931, Math.max(tMay1931 + 40, tAug1932)],
    [0.95, 1.04],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );

  // Stage 4 (5:31 - end): August 2, 1932 -> Carl Anderson -> Cloud Chamber -> NO KINETIC PUNCH!
  const chamberIn = easeOutCubic((frame - tAug1932) / 30);
  const andersonIn = easeOutCubic((frame - tAnderson) / 24);
  const plateHighlight = clamp01((frame - tLeadPlate) / 26);
  const entryTraceP = easeInOutCubic(
    (frame - (tLeadPlate + 12)) / Math.max(28, tTightly - tLeadPlate),
  );
  const exitTraceP = easeInOutCubic(
    (frame - tTightly) / Math.max(30, tWrongWay - tTightly + 8),
  );
  const wrongBadgeP = easeOutCubic((frame - tWrongWay) / 24);
  const triumphP = easeOutCubic((frame - tPositron) / 30);

  return (
    <AbsoluteFill>
      {/* STAGE 0 (4:10.5 - 4:15): Intact Universe — NOT COLLAPSED */}
      <CleanStage from={0} to={tCrisis + 10} fade={10}>
        <svg width={1920} height={1080} viewBox="0 0 1920 1080">
          <g transform="translate(960, 440)">
            <SpiralGalaxy
              cx={0}
              cy={0}
              scale={1.45 * (0.7 + 0.3 * uniGrow)}
              rotation={uniGrow * 26}
              opacity={0.95}
            />
            {/* Intact glowing atom orbiting in foreground */}
            {[0, 60, 120].map((deg) => (
              <ellipse
                key={deg}
                rx={160}
                ry={52}
                fill="none"
                stroke={C.cyan}
                strokeWidth={2.4}
                opacity={0.75}
                transform={`rotate(${deg + uniGrow * 20})`}
              />
            ))}
            <circle r={18} fill={C.green} style={{ filter: svgGlow(C.green, 12) }} />
          </g>

          <g transform="translate(960, 725)">
            <rect
              x={-280}
              y={-42}
              width={560}
              height={84}
              rx={16}
              fill="rgba(8, 28, 36, 0.9)"
              stroke={C.green}
              strokeWidth={3}
              style={{ filter: svgGlow(C.green, 10) }}
            />
            <text y={12} textAnchor="middle" fontFamily={MONO} fontSize={36} fontWeight={900} fill={C.green}>
              UNIVERSE: NOT COLLAPSED ✓
            </text>
          </g>
        </svg>
        <MinimalLabel
          text="OBVIOUSLY, WE ARE STILL HERE"
          sub="ATOMS STAYED ROCK SOLID"
          color={C.green}
          x={960}
          size={38}
          y={905}
        />
      </CleanStage>

      {/* STAGE 1 (4:15 - 4:28): Dirac's Equation Crisis — Dead Wrong? vs Something Real Hiding */}
      <CleanStage from={tCrisis} to={tFlinched + 12} fade={12}>
        <svg width={1920} height={1080} viewBox="0 0 1920 1080">
          {/* Center Dirac Equation Box */}
          <g transform="translate(960, 260)">
            <rect
              x={-300}
              y={-64}
              width={600}
              height={128}
              rx={18}
              fill="rgba(7, 14, 34, 0.94)"
              stroke={C.gold}
              strokeWidth={3}
              style={{ filter: svgGlow(C.gold, 10) }}
            />
            <text y={-24} textAnchor="middle" fontFamily={MONO} fontSize={18} fontWeight={800} fill={C.gold}>
              DIRAC&apos;S EQUATION · THE CRISIS
            </text>
            <text y={26} textAnchor="middle" fontFamily="Georgia, serif" fontSize={48} fontWeight={700} fill={C.white}>
              (iγ·∂ − m)ψ = 0
            </text>
          </g>

          {/* Left branch: Dead Wrong? X */}
          <line x1={820} y1={325} x2={540} y2={480} stroke={C.red} strokeWidth={3.5} opacity={0.35 + 0.65 * wrongP} />
          <g transform="translate(540, 595)" opacity={0.25 + 0.75 * wrongP}>
            <rect
              x={-245}
              y={-110}
              width={490}
              height={220}
              rx={20}
              fill="rgba(42, 10, 20, 0.9)"
              stroke={C.red}
              strokeWidth={3}
            />
            {wrongP > 0.1 && (
              <>
                <line x1={-60} y1={-65} x2={60} y2={15} stroke={C.red} strokeWidth={10} strokeLinecap="round" />
                <line x1={60} y1={-65} x2={-60} y2={15} stroke={C.red} strokeWidth={10} strokeLinecap="round" />
              </>
            )}
            <text y={68} textAnchor="middle" fontFamily={MONO} fontSize={30} fontWeight={900} fill={C.red}>
              THEORY DEAD WRONG?
            </text>
          </g>

          {/* Right branch: Hidden Real Particle in Nature */}
          <line x1={1100} y1={325} x2={1380} y2={480} stroke={C.gold} strokeWidth={3.5} opacity={0.25 + 0.75 * realP} />
          <g transform="translate(1380, 595)" opacity={0.2 + 0.8 * realP}>
            <rect
              x={-255}
              y={-110}
              width={510}
              height={220}
              rx={20}
              fill="rgba(10, 22, 52, 0.9)"
              stroke={C.gold}
              strokeWidth={3}
            />
            <circle
              cy={-28}
              r={42}
              fill="rgba(255, 194, 77, 0.14)"
              stroke={C.gold}
              strokeWidth={3}
              strokeDasharray="8 6"
            />
            <text y={-14} textAnchor="middle" fontFamily="Georgia, serif" fontSize={44} fontWeight={800} fill={C.gold}>
              ?
            </text>
            <text y={68} textAnchor="middle" fontFamily={MONO} fontSize={26} fontWeight={900} fill={C.gold}>
              SOMETHING REAL IN NATURE
            </text>
          </g>
        </svg>
        <MinimalLabel
          text={frame >= tSomethingReal ? "NEGATIVE ENERGY POINTED TO A REAL PARTICLE" : "DIRAC'S DILEMMA"}
          sub="EITHER WRONG — OR HIDING A NEW SIDE OF REALITY"
          color={frame >= tSomethingReal ? C.gold : C.red}
          x={960}
          size={38}
          y={905}
        />
      </CleanStage>

      {/* STAGE 2 (4:28 - 5:07): 1929 Proton Guess -> Weyl & Oppenheimer Scale */}
      <CleanStage from={tFlinched} to={tMay1931 + 14} fade={14}>
        <svg width={1920} height={1080} viewBox="0 0 1920 1080">
          {/* 1929 Known Particles Roster before Weyl tears it apart */}
          {scaleMode < 0.9 && (
            <g opacity={1 - scaleMode}>
              {frame >= t1929 - 6 && (
                <g opacity={clamp01((frame - (t1929 - 6)) / 18)}>
                  <rect x={650} y={120} width={620} height={68} rx={14} fill="rgba(12, 22, 52, 0.92)" stroke={C.gold} strokeWidth={2.5} />
                  <text x={960} y={165} textAnchor="middle" fontFamily={MONO} fontSize={30} fontWeight={900} fill={C.gold}>
                    1929 · ONLY KNOWN PARTICLES
                  </text>
                </g>
              )}

              <ParticleOrb x={620} y={470} r={42} kind="electron" label="ELECTRON (−)" sub="LIGHT · NEGATIVE" />
              <NucleonSphere x={1300} y={470} radius={95} kind="proton" label="PROTON (+)" chargeText="ONLY KNOWN POSITIVE PARTICLE" />

              {protonGuessP > 0.05 && (
                <g opacity={protonGuessP}>
                  <path
                    d="M 700,470 Q 960,330 1180,450"
                    fill="none"
                    stroke={C.gold}
                    strokeWidth={4}
                    strokeDasharray="10 8"
                  />
                  <rect x={800} y={320} width={320} height={54} rx={12} fill="#061026" stroke={C.gold} strokeWidth={2} />
                  <text x={960} y={355} textAnchor="middle" fontFamily={MONO} fontSize={22} fontWeight={800} fill={C.gold}>
                    DIRAC GUESSES PROTON?
                  </text>
                </g>
              )}
            </g>
          )}

          {/* Weyl & Oppenheimer Mass Balance Scale */}
          {scaleMode > 0.05 && (
            <g opacity={scaleMode}>
              <polygon points="960,640 915,745 1005,745" fill="rgba(62, 224, 255, 0.25)" stroke={C.cyan} strokeWidth={3} />
              <line x1={790} y1={745} x2={1130} y2={745} stroke={C.cyan} strokeWidth={4} />

              <g transform={`translate(960, 640) rotate(${scaleTilt})`}>
                <line x1={-440} y1={0} x2={440} y2={0} stroke={C.white} strokeWidth={6} strokeLinecap="round" />
                <circle r={12} fill={C.gold} />

                <g transform="translate(-410, -70)">
                  <ParticleOrb x={0} y={0} r={34} kind="electron" label="ELECTRON (1×)" />
                </g>

                <g transform="translate(410, -70)">
                  {matchP < 0.95 && (
                    <g opacity={1 - matchP}>
                      <circle r={108} fill="rgba(255, 77, 94, 0.2)" stroke={C.red} strokeWidth={4} />
                      <text y={14} textAnchor="middle" fontFamily={MONO} fontSize={40} fontWeight={800} fill={C.red}>
                        1,836×
                      </text>
                      <text y={-124} textAnchor="middle" fontFamily={MONO} fontSize={24} fontWeight={800} fill={C.red}>
                        PROTON?
                      </text>
                      {rejectP > 0.05 && (
                        <>
                          <line x1={-85} y1={-85} x2={85} y2={85} stroke={C.red} strokeWidth={9} opacity={rejectP} />
                          <line x1={85} y1={-85} x2={-85} y2={85} stroke={C.red} strokeWidth={9} opacity={rejectP} />
                        </>
                      )}
                    </g>
                  )}
                  {matchP > 0.05 && (
                    <ParticleOrb x={0} y={0} r={34} kind="positron" label="TWIN MASS (1×) ✓" alpha={matchP} />
                  )}
                </g>
              </g>

              <text x={960} y={205} textAnchor="middle" fontFamily={MONO} fontSize={26} fontWeight={800} letterSpacing={2.2} fill={C.gold}>
                HERMANN WEYL &amp; ROBERT OPPENHEIMER: MASS SYMMETRY IS AIRTIGHT
              </text>
            </g>
          )}
        </svg>
        <MinimalLabel
          text={
            matchP > 0.2
              ? "IDENTICAL MASS · OPPOSITE CHARGE"
              : frame >= tWeyl
                ? "PROTON IS 1,836× TOO HEAVY"
                : "DIRAC'S FIRST GUESS: COULD IT BE THE PROTON?"
          }
          sub={
            matchP > 0.2
              ? "ELECTRON'S EXACT MIRROR"
              : frame >= tWeyl
                ? "NOT A PROTON"
                : "1929 · BEFORE THE ANTI-ELECTRON"
          }
          color={matchP > 0.2 ? C.green : frame >= tWeyl ? C.red : C.gold}
          x={960}
          size={38}
          y={890}
        />
      </CleanStage>

      {/* STAGE 3 (5:07 - 5:31): May 1931 Bold Prediction */}
      <CleanStage from={tMay1931} to={tAug1932 + 12} fade={12}>
        <div
          style={{
            position: "absolute",
            inset: 0,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            paddingBottom: 68,
            transform: `scale(${paperDrift})`,
          }}
        >
          <div
            style={{
              padding: "8px 30px",
              borderRadius: 12,
              background: "rgba(12, 22, 52, 0.9)",
              border: `2px solid ${C.gold}`,
              fontFamily: MONO,
              fontSize: 28,
              fontWeight: 900,
              letterSpacing: 3,
              color: C.gold,
              marginBottom: 14,
            }}
          >
            MAY 1931 · ROYAL SOCIETY
          </div>
          <ArchivalPaperCard highlightProgress={hlP} />
          <svg width={900} height={125} viewBox="0 0 900 125" style={{ marginTop: 28 }}>
            <ParticleOrb x={280} y={66} r={26} kind="electron" label="ELECTRON (−)" />
            <text x={450} y={76} textAnchor="middle" fontFamily={MONO} fontSize={32} fontWeight={800} fill={C.gold}>
              ↔ m = m ✓
            </text>
            <ParticleOrb x={620} y={66} r={26} kind="positron" label="ANTI-ELECTRON (+)" alpha={0.35 + 0.65 * hlP} />
          </svg>
        </div>
        <MinimalLabel
          text="DIRAC'S 1931 PREDICTION"
          sub="PURE MATHEMATICS PREDICTED A BRAND-NEW PARTICLE"
          color={C.gold}
          x={960}
          size={38}
          y={915}
        />
      </CleanStage>

      {/* STAGE 4 (5:31 - end): Aug 2, 1932 -> Carl Anderson + Cloud Chamber (NO KineticPunch!) */}
      <CleanStage from={tAug1932} to={len} fade={14}>
        {/* Top Date Badge right on "August second, nineteen thirty-two" */}
        <div
          style={{
            position: "absolute",
            top: 46,
            left: 0,
            right: 0,
            display: "flex",
            justifyContent: "center",
            opacity: chamberIn,
          }}
        >
          <div
            style={{
              padding: "8px 28px",
              borderRadius: 12,
              background: "rgba(10, 20, 48, 0.92)",
              border: `2px solid ${C.cyan}`,
              fontFamily: MONO,
              fontSize: 26,
              fontWeight: 900,
              letterSpacing: 2.5,
              color: C.cyan,
            }}
          >
            AUGUST 2, 1932 · CALTECH
          </div>
        </div>

        {/* Carl Anderson portrait appears strictly on "Carl Anderson" */}
        {frame >= tAnderson - 8 && (
          <div
            style={{
              position: "absolute",
              left: 105,
              top: 205,
              opacity: andersonIn,
              transform: `translateY(${(1 - andersonIn) * 18}px)`,
            }}
          >
            <CleanPortrait
              src="antimatter/media/anderson.jpg"
              name="CARL ANDERSON"
              year="1932 · COSMIC RAYS"
              credit="Public Domain · Nobel Archive"
              accent={C.cyan}
              width={380}
              height={450}
              objectPosition="50% 14%"
            />
          </div>
        )}

        {/* Real 1932 Cloud Chamber Plate */}
        <div
          style={{
            position: "absolute",
            left: 690,
            top: 130,
            width: 720,
            height: 720,
            borderRadius: "50%",
            overflow: "hidden",
            border: `4px solid ${frame >= tWrongWay ? C.red : C.gold}`,
            boxShadow: `0 0 60px rgba(255, 194, 77, 0.22), 0 30px 90px rgba(0,0,0,0.8)`,
            background: "#000",
            opacity: chamberIn,
          }}
        >
          <Img
            src={staticFile("antimatter/media/positron-1932.jpg")}
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              filter: "contrast(1.18) brightness(0.95)",
            }}
          />
          <svg width={720} height={720} viewBox="0 0 720 720" style={{ position: "absolute", inset: 0 }}>
            {plateHighlight > 0.02 && (
              <g opacity={plateHighlight}>
                <rect x={10} y={346} width={700} height={44} fill="rgba(255, 194, 77, 0.18)" stroke={C.gold} strokeWidth={2.5} />
                <rect x={448} y={312} width={224} height={30} rx={6} fill="rgba(4, 8, 20, 0.88)" stroke={C.gold} strokeWidth={1.5} />
                <text x={560} y={333} textAnchor="middle" fontFamily={MONO} fontSize={19} fontWeight={800} fill={C.gold}>
                  6 MM LEAD PLATE
                </text>
              </g>
            )}

            {entryTraceP > 0.01 && (
              <path
                d="M 228,655 Q 294,520 326,392"
                fill="none"
                stroke={C.cyan}
                strokeWidth={6}
                strokeDasharray="320"
                strokeDashoffset={320 * (1 - entryTraceP)}
                strokeLinecap="round"
                style={{ filter: svgGlow(C.cyan, 10) }}
              />
            )}

            {exitTraceP > 0.01 && (
              <path
                d="M 337,346 Q 332,228 268,122"
                fill="none"
                stroke={C.red}
                strokeWidth={7}
                strokeDasharray="280"
                strokeDashoffset={280 * (1 - exitTraceP)}
                strokeLinecap="round"
                style={{ filter: svgGlow(C.red, 12) }}
              />
            )}

            {exitTraceP > 0.45 && (
              <g>
                <rect x={366} y={184} width={248} height={34} rx={6} fill="rgba(4, 8, 20, 0.88)" stroke={C.red} strokeWidth={1.5} />
                <text x={490} y={207} textAnchor="middle" fontFamily={MONO} fontSize={19} fontWeight={800} fill={C.red}>
                  TIGHTER CURVE (+e⁺)
                </text>
              </g>
            )}
          </svg>
        </div>

        {/* Unobstructed right callouts synced to "bending the wrong way" & "positron / four years" */}
        {wrongBadgeP > 0.05 && (
          <div
            style={{
              position: "absolute",
              right: 85,
              top: 250,
              width: 340,
              padding: "20px 24px",
              borderRadius: 14,
              background: "rgba(38, 10, 22, 0.9)",
              border: `2px solid ${C.red}`,
              opacity: wrongBadgeP,
              fontFamily: MONO,
              color: C.white,
            }}
          >
            <div style={{ fontSize: 20, color: C.red, fontWeight: 900, marginBottom: 6 }}>
              BENDING WRONG WAY
            </div>
            <div style={{ fontSize: 18, color: C.dim, lineHeight: 1.45 }}>
              ELECTRON MASS · POSITIVE CHARGE (+e⁺)
            </div>
          </div>
        )}

        {triumphP > 0.05 && (
          <div
            style={{
              position: "absolute",
              right: 85,
              top: 415,
              width: 340,
              padding: "22px 26px",
              borderRadius: 14,
              background: "rgba(8, 22, 38, 0.92)",
              border: `2px solid ${C.green}`,
              opacity: triumphP,
              fontFamily: MONO,
              color: C.white,
            }}
          >
            <div style={{ fontSize: 20, color: C.green, fontWeight: 900, marginBottom: 8 }}>
              POSITRON CAUGHT ✓
            </div>
            <div style={{ fontSize: 18, color: C.dim, lineHeight: 1.5 }}>
              1928: MATH PREDICTION
              <br />
              1932: ON FILM {frame >= tFourYears ? "(4 YRS!)" : ""}
            </div>
          </div>
        )}

        <MinimalLabel
          text={
            frame >= tPositron
              ? "POSITRON (e⁺) · FOUR YEARS AFTER DIRAC"
              : frame >= tWrongWay
                ? "BENDING THE WRONG WAY → POSITIVE ELECTRON"
                : frame >= tTightly
                  ? "LOSES ENERGY → BENDS TIGHTER"
                  : "MAGNETIC CLOUD CHAMBER · AUGUST 2, 1932"
          }
          sub={frame >= tPositron ? "PURE MATH PREDICTED REALITY" : "REAL PHOTOGRAPH BY CARL ANDERSON"}
          color={frame >= tPositron ? C.green : frame >= tWrongWay ? C.red : C.gold}
          x={960}
          size={38}
          y={915}
        />
      </CleanStage>
    </AbsoluteFill>
  );
};
