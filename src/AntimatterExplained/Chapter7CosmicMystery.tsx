import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { C, MONO } from "../FiveHundredMileEmail/theme";
import { CleanStage, MinimalLabel } from "../CosmicSpeedLimit/ui";
import { makeAmCue } from "./timing";
import { clamp01, easeInOutCubic, easeOutCubic, SpiralGalaxy } from "../OneWayLight/visuals";
import { GammaWave, ParticleOrb } from "./visuals";

// ===========================================================================
// Chapter 7 — The Unsolved Cosmic Murder Mystery (Strict Voice Sync, No Punches)
// ===========================================================================
export const Chapter7CosmicMystery: React.FC = () => {
  const frame = useCurrentFrame();
  const cue = makeAmCue("ch7");
  const len = cue.len;

  const tSymm = cue("perfectly symmetrical");
  const tOneElecPos = cue("one electron for every positron");
  const tOneQuarkAnti = cue("one quark for every antiquark");
  const tRewind = cue("rewind the clock");
  const tPlasma = cue("scorching primordial plasma");
  const tSplit50 = cue("exact fifty-fifty split");
  const tAnnihBack = cue("annihilated completely back into light");
  const tFirstSec = cue("first second");
  const tEmptyCosmos = cue("cold, empty cosmos");
  const tHereWeAre = cue("here we are");
  const t1967 = cue("nineteen sixty-seven");
  const tCpViolation = cue("CP violation");
  const tQuarksDecay = cue("exotic quarks decay");
  const tBillionWeak = cue("billion times too weak");
  const tPlanck = cue("Planck satellite");
  const tRatio = cue("one-point-six billion leftover photons");
  const tFourHundred = cue("four hundred");
  const tOneMore = cue("one billion and one matter particles");
  const tPairsAnnih = cue("billion pairs annihilated");
  const tEveryGalaxy = cue("Every galaxy");
  const tOutro = cue("hit subscribe");

  // Stage 1 (0 -> t1967): Symmetry pairs -> Rewind clock 13.8B yrs -> 50/50 Plasma -> Empty -> "Yet here we are"
  const symmIn = easeOutCubic((frame - tSymm) / 28);
  const rewindP = easeInOutCubic((frame - tRewind) / Math.max(30, tPlasma - tRewind));
  const bangGrow = easeOutCubic((frame - tPlasma) / Math.max(30, tSplit50 - tPlasma));
  const annihilateP = easeInOutCubic((frame - tAnnihBack) / Math.max(40, tEmptyCosmos - tAnnihBack));
  const coldFade = clamp01((frame - tEmptyCosmos) / 30);
  const herePop = easeOutCubic((frame - tHereWeAre) / 20);

  const pairCoords = [
    { x: 560, y: 310 },
    { x: 760, y: 240 },
    { x: 1160, y: 240 },
    { x: 1360, y: 310 },
    { x: 520, y: 580 },
    { x: 740, y: 650 },
    { x: 1180, y: 650 },
    { x: 1400, y: 580 },
  ];

  // Stage 2 (t1967 -> tPlanck): Sakharov 1967 -> CP violation -> Quark decay crack -> 10^9x too weak
  const pillarsP = easeOutCubic((frame - t1967) / 42);
  const decayCrackP = easeOutCubic((frame - tQuarksDecay) / 28);
  const weakGaugeP = easeInOutCubic((frame - tBillionWeak) / 36);

  // Stage 3 (tPlanck -> tOutro): Planck ratio -> 1B+1 vs 1B tally -> +1 Survivor -> Every galaxy blooms cleanly!
  const planckIn = easeOutCubic((frame - tPlanck) / 28);
  const cmbSeaP = easeOutCubic((frame - tRatio) / 45);
  const oneMoreIn = easeOutCubic((frame - tOneMore) / 26);
  const pairsCancel = easeOutCubic((frame - tPairsAnnih) / 32);
  const survivorBoom = easeOutCubic((frame - tEveryGalaxy) / Math.max(40, tOutro - tEveryGalaxy - 12));

  // Stage 4: Outro
  const outroIn = easeOutCubic((frame - tOutro) / 32);

  return (
    <AbsoluteFill>
      {/* STAGE 1: Symmetrical Equation -> Rewind Clock 13.8B yrs -> 50/50 Big Bang -> Yet Here We Are */}
      <CleanStage from={0} to={t1967 + 14} fade={14}>
        <svg width={1920} height={1080} viewBox="0 0 1920 1080">
          {/* Beat 1A: Equation symmetry & e-/e+ & q/qbar cleanly fading out as clock arrives */}
          {frame < tPlasma && (
            <g opacity={1 - clamp01((frame - (tRewind - 4)) / 18)}>
              <text x={960} y={200} textAnchor="middle" fontFamily="Georgia, serif" fontSize={44} fontWeight={700} fill={C.white}>
                (iγ·∂ − m)ψ = 0 · SYMMETRY
              </text>
              {frame >= tOneElecPos - 6 && (
                <g opacity={symmIn}>
                  <ParticleOrb x={640} y={470} r={30} kind="electron" label="1 ELECTRON" />
                  <ParticleOrb x={830} y={470} r={30} kind="positron" label="1 POSITRON" />
                </g>
              )}
              {frame >= tOneQuarkAnti - 6 && (
                <g opacity={clamp01((frame - (tOneQuarkAnti - 6)) / 20)}>
                  <ParticleOrb x={1100} y={470} r={30} kind="proton" label="1 QUARK" />
                  <ParticleOrb x={1290} y={470} r={30} kind="antiproton" label="1 ANTIQUARK" />
                </g>
              )}
            </g>
          )}

          {/* Beat 1B: Clock Rewind 13.8 Billion Years (cleanly centered at y=420 after Beat 1A fades) */}
          {frame >= tRewind - 2 && frame < tSplit50 && (
            <g transform="translate(960, 420)" opacity={clamp01((frame - (tRewind - 2)) / 18) * (1 - clamp01((frame - tPlasma) / 28))}>
              <circle r={56} fill="rgba(10, 22, 52, 0.92)" stroke={C.gold} strokeWidth={3.5} />
              <line x1={0} y1={0} x2={Math.cos(-rewindP * Math.PI * 4) * 38} y2={Math.sin(-rewindP * Math.PI * 4) * 38} stroke={C.gold} strokeWidth={4.5} strokeLinecap="round" />
              <text y={108} textAnchor="middle" fontFamily={MONO} fontSize={32} fontWeight={900} fill={C.gold}>
                REWINDING {(rewindP * 13.8).toFixed(1)} BILLION YEARS → BIG BANG
              </text>
            </g>
          )}

          {/* Beat 1C: Primordial Plasma -> 50/50 pairs -> Annihilation -> "Yet here we are" */}
          {frame >= tPlasma - 8 && (
            <>
              <circle cx={960} cy={460} r={30 + bangGrow * 110 + coldFade * 180} fill={C.gold} opacity={0.35 * (1 - coldFade * 0.88)} />
              <text x={960} y={145} textAnchor="middle" fontFamily={MONO} fontSize={32} fontWeight={800} fill={coldFade > 0.4 ? C.red : C.gold}>
                {frame >= tFirstSec
                  ? "T = 1 SECOND: 0 ATOMS SHOULD SURVIVE"
                  : frame >= tSplit50
                    ? "BIG BANG PLASMA · EXACT 50 / 50 SPLIT"
                    : "SCORCHING PRIMORDIAL PLASMA"}
              </text>

              {pairCoords.map((pt, i) => {
                const spawn = clamp01(bangGrow * 2.2 - i * 0.14);
                const targetX = interpolate(spawn, [0, 1], [960, pt.x]);
                const targetY = interpolate(spawn, [0, 1], [460, pt.y]);
                const mx = interpolate(annihilateP, [0, 1], [targetX - 42 * spawn, pt.x]);
                const ax = interpolate(annihilateP, [0, 1], [targetX + 42 * spawn, pt.x]);
                const gone = annihilateP > 0.85;
                return (
                  <g key={i}>
                    {!gone && spawn > 0.05 && (
                      <>
                        <ParticleOrb x={mx} y={targetY} r={20} kind="electron" alpha={spawn * (1 - annihilateP * 0.9)} />
                        <ParticleOrb x={ax} y={targetY} r={20} kind="positron" alpha={spawn * (1 - annihilateP * 0.9)} />
                      </>
                    )}
                    {annihilateP > 0.4 && (
                      <GammaWave x1={pt.x} y1={pt.y} x2={pt.x + (i % 2 === 0 ? -150 : 150)} y2={pt.y + (i < 4 ? -90 : 90)} progress={clamp01((annihilateP - 0.4) * 1.8)} color={C.gold} amp={8} alpha={1 - coldFade * 0.65} />
                    )}
                  </g>
                );
              })}
            </>
          )}

          {frame >= tHereWeAre - 4 && (
            <g transform="translate(960, 470)" opacity={herePop}>
              <rect x={-260} y={-52} width={520} height={104} rx={16} fill="rgba(8, 22, 46, 0.92)" stroke={C.cyan} strokeWidth={3} />
              <text y={14} textAnchor="middle" fontFamily={MONO} fontSize={42} fontWeight={900} fill={C.cyan}>
                YET HERE WE ARE.
              </text>
            </g>
          )}
        </svg>
        <MinimalLabel
          text={
            frame >= tHereWeAre
              ? "HOW DID ANYTHING SURVIVE?"
              : frame >= tEmptyCosmos
                ? "THE UNIVERSE SHOULD BE EMPTY LIGHT"
                : frame >= tPlasma
                  ? "EQUAL MATTER + EQUAL ANTIMATTER"
                  : "PAIR CREATION IS DEAD EVEN"
          }
          sub={frame >= tEmptyCosmos ? "COSMIC MURDER MYSTERY" : "PERFECT SYMMETRY IN THE EARLY UNIVERSE"}
          color={frame >= tHereWeAre ? C.cyan : frame >= tEmptyCosmos ? C.red : C.gold}
          x={960}
          size={38}
          y={905}
        />
      </CleanStage>

      {/* STAGE 2: 1967 Andrei Sakharov + CP Violation + 10^9x Too Weak */}
      <CleanStage from={t1967} to={tPlanck + 14} fade={14}>
        <svg width={1920} height={1080} viewBox="0 0 1920 1080">
          <text x={960} y={175} textAnchor="middle" fontFamily={MONO} fontSize={32} fontWeight={800} fill={C.gold}>
            1967 · ANDREI SAKHAROV · 3 CONDITIONS TO SURVIVE
          </text>

          {[
            { num: "01", title: "BARYON VIOLATION", sub: "QUARK COUNT CAN CHANGE", x: 460 },
            { num: "02", title: "C & CP VIOLATION", sub: "SUBTLE TWIN ASYMMETRY", x: 960 },
            { num: "03", title: "OUT OF EQUILIBRIUM", sub: "RAPID COSMIC COOLING", x: 1460 },
          ].map((pil, idx) => {
            const p = clamp01(pillarsP * 3 - idx * 0.6);
            const activeCol = idx === 1 && frame >= tCpViolation ? C.gold : C.cyan;
            return (
              <g key={idx} transform={`translate(${pil.x}, ${410 + (1 - p) * 35})`} opacity={p}>
                <rect x={-210} y={-125} width={420} height={230} rx={18} fill="rgba(8, 18, 44, 0.88)" stroke={activeCol} strokeWidth={idx === 1 ? 3.5 : 2.5} />
                <text y={-58} textAnchor="middle" fontFamily={MONO} fontSize={22} fontWeight={800} fill={activeCol}>
                  CONDITION {pil.num}
                </text>
                <text y={0} textAnchor="middle" fontFamily={MONO} fontSize={26} fontWeight={800} fill={C.white}>
                  {pil.title}
                </text>
                <text y={52} textAnchor="middle" fontFamily={MONO} fontSize={18} fontWeight={700} fill={C.dim}>
                  {pil.sub}
                </text>
              </g>
            );
          })}

          {frame >= tQuarksDecay && frame < tBillionWeak && (
            <text x={960} y={665} textAnchor="middle" fontFamily={MONO} fontSize={26} fontWeight={800} fill={C.gold} opacity={decayCrackP}>
              EXOTIC QUARKS vs ANTIQUARKS: TINY DECAY CRACK OBSERVED
            </text>
          )}

          {frame >= tBillionWeak && (
            <g transform="translate(960, 695)" opacity={weakGaugeP}>
              <rect x={-520} y={-56} width={1040} height={112} rx={16} fill="rgba(38, 10, 20, 0.9)" stroke={C.red} strokeWidth={3} />
              <text y={-10} textAnchor="middle" fontFamily={MONO} fontSize={26} fontWeight={800} fill={C.white}>
                KNOWN QUARK CP VIOLATION IN COLLIDERS:
              </text>
              <text y={30} textAnchor="middle" fontFamily={MONO} fontSize={28} fontWeight={800} fill={C.red}>
                1,000,000,000× TOO WEAK TO BUILD OUR UNIVERSE ✕
              </text>
            </g>
          )}
        </svg>
        <MinimalLabel
          text={frame >= tBillionWeak ? "STANDARD MODEL CANNOT EXPLAIN SURVIVAL" : "SAKHAROV'S CP VIOLATION"}
          sub="WHAT ELSE TIPPED THE COSMIC SCALE?"
          color={frame >= tBillionWeak ? C.red : C.gold}
          x={960}
          size={38}
          y={905}
        />
      </CleanStage>

      {/* STAGE 3: Planck CMB Sea -> 1B+1 vs 1B Tally -> +1 Survivor -> Galaxy Bloom ONLY at "Every galaxy" */}
      <CleanStage from={tPlanck} to={tOutro + 14} fade={14}>
        <svg width={1920} height={1080} viewBox="0 0 1920 1080">
          {/* Cosmic Microwave Background photon sea revealed from tRatio */}
          {frame >= tRatio - 6 &&
            Array.from({ length: 48 }).map((_, i) => {
              const ang = (i * 2.39996) % (Math.PI * 2);
              const baseDist = 180 + (i % 12) * 58;
              const px = 960 + Math.cos(ang) * (baseDist + cmbSeaP * 90);
              const py = 460 + Math.sin(ang) * (baseDist * 0.52 + cmbSeaP * 40);
              return <circle key={i} cx={px} cy={py} r={5} fill={C.gold} opacity={(0.25 + 0.55 * cmbSeaP) * planckIn} />;
            })}

          <text x={960} y={145} textAnchor="middle" fontFamily={MONO} fontSize={32} fontWeight={800} fill={C.gold} opacity={planckIn}>
            PLANCK SATELLITE · CRIME-SCENE RATIO
          </text>
          {frame >= tRatio && (
            <text x={960} y={195} textAnchor="middle" fontFamily={MONO} fontSize={28} fontWeight={800} fill={C.white}>
              {frame >= tFourHundred
                ? "1,600,000,000 CMB PHOTONS : 1 PROTON (400+ / cm³ AROUND YOU)"
                : "1,600,000,000 LEFTOVER PHOTONS : 1 SURVIVING PROTON"}
            </text>
          )}

          {/* 1,000,000,001 Matter vs 1,000,000,000 Antimatter tally revealed strictly at tOneMore */}
          {frame >= tOneMore - 4 && (
            <g transform="translate(960, 290)" opacity={oneMoreIn}>
              <text x={-290} y={0} textAnchor="middle" fontFamily={MONO} fontSize={30} fontWeight={800} fill={C.cyan}>
                1,000,000,001 MATTER
              </text>
              <text x={0} y={0} textAnchor="middle" fontFamily={MONO} fontSize={30} fontWeight={800} fill={C.white}>
                vs
              </text>
              <text x={290} y={0} textAnchor="middle" fontFamily={MONO} fontSize={30} fontWeight={800} fill={C.red} opacity={1 - pairsCancel * 0.55}>
                1,000,000,000 ANTIMATTER
              </text>
              {pairsCancel > 0.2 && (
                <text x={0} y={48} textAnchor="middle" fontFamily={MONO} fontSize={24} fontWeight={900} fill={C.gold} opacity={pairsCancel}>
                  BILLION PAIRS ANNIHILATED → 1 IN A BILLION LEFT OVER
                </text>
              )}
            </g>
          )}

          {/* +1 Survivor Orb enters cleanly at tPairsAnnih; SpiralGalaxy blooms strictly at tEveryGalaxy! */}
          <g transform="translate(960, 545)">
            {frame >= tEveryGalaxy && (
              <SpiralGalaxy
                cx={0}
                cy={0}
                scale={1.85 * Math.max(0.28, Math.pow(survivorBoom, 0.55))}
                rotation={survivorBoom * 38}
                opacity={survivorBoom}
              />
            )}
            {frame >= tPairsAnnih && (
              <ParticleOrb
                x={0}
                y={0}
                r={34}
                kind="proton"
                label={frame < tEveryGalaxy + 12 ? "THE +1 SURVIVOR" : undefined}
                alpha={clamp01((frame - tPairsAnnih) / 20) * (1 - survivorBoom * 0.4)}
              />
            )}
          </g>
        </svg>
        <MinimalLabel
          text={
            frame >= tEveryGalaxy
              ? "EVERY GALAXY & ATOM IS 1-IN-A-BILLION ASH"
              : frame >= tOneMore
                ? "ONE BILLION AND ONE vs ONE BILLION"
                : "RELIC LIGHT FROM THE GREAT ANNIHILATION"
          }
          sub="STILL MISSING: WHAT TIPPED THE FIRST SECOND?"
          color={C.cyan}
          x={960}
          size={38}
          y={905}
        />
      </CleanStage>

      {/* STAGE 4: Clean Subscribe Outro */}
      <CleanStage from={tOutro} to={len} fade={14}>
        <div
          style={{
            position: "absolute",
            inset: 0,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            opacity: outroIn,
            transform: `scale(${0.94 + 0.06 * outroIn})`,
          }}
        >
          <div style={{ display: "flex", gap: 48, marginBottom: 44 }}>
            <div style={{ width: 390, padding: "28px 30px", borderRadius: 18, background: "rgba(8, 18, 44, 0.9)", border: `2.5px solid ${C.cyan}`, textAlign: "center" }}>
              <div style={{ fontFamily: MONO, fontSize: 20, fontWeight: 800, color: C.cyan, marginBottom: 10 }}>
                PICTURE 1
              </div>
              <div style={{ fontFamily: MONO, fontSize: 28, fontWeight: 800, color: C.white }}>
                DIRAC SEA BUBBLE
              </div>
            </div>
            <div style={{ width: 390, padding: "28px 30px", borderRadius: 18, background: "rgba(8, 18, 44, 0.9)", border: `2.5px solid ${C.gold}`, textAlign: "center" }}>
              <div style={{ fontFamily: MONO, fontSize: 20, fontWeight: 800, color: C.gold, marginBottom: 10 }}>
                PICTURE 2
              </div>
              <div style={{ fontFamily: MONO, fontSize: 28, fontWeight: 800, color: C.white }}>
                BACKWARD IN TIME
              </div>
            </div>
          </div>

          <div
            style={{
              padding: "22px 62px",
              borderRadius: 60,
              background: "linear-gradient(90deg, #ff4d5e 0%, #e62429 100%)",
              boxShadow: "0 0 45px rgba(255, 77, 94, 0.55)",
              fontFamily: MONO,
              fontSize: 36,
              fontWeight: 900,
              letterSpacing: 3,
              color: "#ffffff",
              marginBottom: 24,
            }}
          >
            SUBSCRIBE FOR MORE PHYSICS
          </div>
          <div style={{ fontFamily: MONO, fontSize: 22, color: C.dim, letterSpacing: 1.8 }}>
            WHICH PICTURE BROKE YOUR BRAIN MORE? COMMENT BELOW
          </div>
        </div>
      </CleanStage>
    </AbsoluteFill>
  );
};
