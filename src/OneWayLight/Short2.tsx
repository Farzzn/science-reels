import React, { useMemo } from "react";
import {
  AbsoluteFill,
  Audio,
  Img,
  interpolate,
  Sequence,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import short2Data from "../../public/onewaylight/short2-words.json";
import { C, FPS, glow, INTER, MONO, svgGlow } from "../FiveHundredMileEmail/theme";
import {
  clamp01,
  easeInOutCubic,
  easeOutCubic,
  SpiralGalaxy,
} from "./visuals";

type ShortWord = { w: string; k: string; s: number; e: number };
const SHORT2_WORDS = short2Data.words as ShortWord[];
export const ONE_WAY_LIGHT_SHORT2_FRAMES = Math.ceil((short2Data.duration + 0.35) * FPS);

const norm = (s: string) =>
  s
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[’']/g, "'")
    .replace(/[^a-z0-9']/g, "");

const scue2 = (phrase: string, offsetSec = 0): number => {
  const target = norm(phrase);
  for (let i = 0; i < SHORT2_WORDS.length; i++) {
    let acc = "";
    for (let j = i; j < SHORT2_WORDS.length && acc.length < target.length; j++) {
      acc += norm(SHORT2_WORDS[j].w);
      if (acc === target) return Math.round((SHORT2_WORDS[i].s + offsetSec) * FPS);
      if (!target.startsWith(acc)) break;
    }
  }
  return 0;
};

// ===========================================================================
// 9:16 DEEP SPACE VERTICAL BACKGROUND
// ===========================================================================
const VerticalSpaceBg: React.FC = () => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const driftY = interpolate(frame, [0, Math.max(1, durationInFrames)], [0, -40]);

  const stars = useMemo(() => {
    const out: { x: number; y: number; r: number; o: number }[] = [];
    for (let i = 0; i < 74; i++) {
      const h1 = Math.sin(i * 173.3 + 29.1) * 43758.5453;
      const h2 = Math.sin(i * 311.7 + 53.9) * 43758.5453;
      const h3 = Math.sin(i * 491.1 + 17.3) * 43758.5453;
      const fx = h1 - Math.floor(h1);
      const fy = h2 - Math.floor(h2);
      const fr = h3 - Math.floor(h3);
      out.push({ x: fx * 1080, y: fy * 1980, r: 1.0 + fr * 2.1, o: 0.16 + fr * 0.44 });
    }
    return out;
  }, []);

  return (
    <AbsoluteFill
      style={{
        background:
          "radial-gradient(ellipse at 50% 36%, #111b3b 0%, #050a18 68%, #02050d 100%)",
      }}
    >
      <svg
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", inset: 0, width: 1080, height: 1920 }}
      >
        <g transform={`translate(0, ${driftY.toFixed(1)})`}>
          {stars.map((st, idx) => (
            <circle key={idx} cx={st.x} cy={st.y} r={st.r} fill="#dbeafe" opacity={st.o} />
          ))}
        </g>
      </svg>
      <AbsoluteFill
        style={{
          background:
            "radial-gradient(ellipse at 50% 44%, transparent 50%, rgba(0,0,0,0.74) 100%)",
          pointerEvents: "none",
        }}
      />
    </AbsoluteFill>
  );
};

// ===========================================================================
// CLEAN WORD-SYNCED BURNED-IN CAPTIONS (MOBILE SAFE ZONE + DIGIT FORMATTING)
// ===========================================================================
const KEYWORD_SET = new Set([
  "five",
  "eight",
  "days",
  "now",
  "universe",
  "glass",
  "train",
  "lightning",
  "platform",
  "together",
  "rushing",
  "front",
  "first",
  "motion",
  "tilts",
  "present",
  "twopointfive",
  "andromeda",
  "week",
  "fleet",
  "flight",
  "light",
  "cone",
  "outrun",
  "twelveminute",
  "onedirection",
  "direction",
  "channel",
]);

const DISPLAY_NUM: Record<string, string> = {
  five: "5",
  eight: "8",
  "two-point-five": "2.5",
  "twelve-minute": "12-minute",
};

const formatCapWord = (w: string): string => {
  const m = w.match(/^([^A-Za-z0-9]*)([A-Za-z0-9-]+)([^A-Za-z0-9]*)$/);
  if (!m) return w;
  const rep = DISPLAY_NUM[m[2].toLowerCase()];
  return rep ? `${m[1]}${rep}${m[3]}` : w;
};

const Short2SubtitleLayer: React.FC = () => {
  const frame = useCurrentFrame();
  const t = frame / FPS;

  const chunks = useMemo(() => {
    const out: { words: ShortWord[]; s: number; e: number }[] = [];
    let cur: ShortWord[] = [];
    for (let i = 0; i < SHORT2_WORDS.length; i++) {
      const w = SHORT2_WORDS[i];
      cur.push(w);
      const isEnd = /[.?!:"]$/.test(w.w) || cur.length >= 4;
      if (isEnd) {
        out.push({ words: cur, s: cur[0].s, e: cur[cur.length - 1].e });
        cur = [];
      }
    }
    if (cur.length) out.push({ words: cur, s: cur[0].s, e: cur[cur.length - 1].e });
    return out;
  }, []);

  const activeChunk = useMemo(() => {
    for (let i = 0; i < chunks.length; i++) {
      const nextS = i + 1 < chunks.length ? chunks[i + 1].s : 999;
      if (t >= chunks[i].s - 0.1 && t < nextS) return chunks[i];
    }
    return chunks[chunks.length - 1];
  }, [chunks, t]);

  if (!activeChunk || t > short2Data.duration + 0.3) return null;

  return (
    <AbsoluteFill
      style={{
        pointerEvents: "none",
        justifyContent: "flex-end",
        alignItems: "center",
        paddingBottom: 235,
        paddingLeft: 56,
        paddingRight: 56,
      }}
    >
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "center",
          alignItems: "center",
          columnGap: 16,
          rowGap: 6,
          background: "rgba(5, 10, 24, 0.86)",
          border: "1.5px solid rgba(62, 224, 255, 0.28)",
          borderRadius: 24,
          padding: "16px 32px",
          maxWidth: 940,
          textAlign: "center",
          boxShadow: "0 14px 42px rgba(0,0,0,0.82)",
        }}
      >
        {activeChunk.words.map((w, idx) => {
          const isCurrent = t >= w.s - 0.04 && t <= w.e + 0.06;
          const isKey = KEYWORD_SET.has(norm(w.w));
          const col = isCurrent ? C.gold : isKey ? "#ffe082" : C.white;
          return (
            <span
              key={`${w.s}-${idx}`}
              style={{
                fontFamily: INTER,
                fontWeight: 900,
                fontSize: 48,
                lineHeight: 1.24,
                color: col,
                letterSpacing: 0.5,
                transform: isCurrent ? "scale(1.06)" : "scale(1)",
                display: "inline-block",
                textShadow: isCurrent ? glow(C.gold, 12) : "0 4px 16px rgba(0,0,0,0.95)",
              }}
            >
              {formatCapWord(w.w)}
            </span>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};

// ===========================================================================
// SHARED BEAT WRAPPER & HEADER TAG
// ===========================================================================
const BeatWrap: React.FC<{
  from: number;
  to: number;
  fade?: number;
  children: React.ReactNode;
}> = ({ from, to, fade = 7, children }) => {
  const frame = useCurrentFrame();
  if (frame < from - 2 || frame > to + 2) return null;
  const inO =
    from <= 2
      ? 1
      : interpolate(frame, [from, from + fade], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        });
  const outO = interpolate(frame, [to - fade, to], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  return (
    <AbsoluteFill style={{ opacity: Math.min(inO, outO) }}>
      <Sequence from={from} durationInFrames={Math.max(20, to - from)}>
        {children}
      </Sequence>
    </AbsoluteFill>
  );
};

const TopTag: React.FC<{ text: string; sub?: string; color?: string }> = ({
  text,
  sub,
  color = C.cyan,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const sp = spring({ frame, fps, config: { damping: 16, stiffness: 135 } });
  return (
    <div
      style={{
        position: "absolute",
        top: 192,
        left: 48,
        right: 48,
        textAlign: "center",
        opacity: sp,
        transform: `translateY(${(1 - sp) * -16}px)`,
        pointerEvents: "none",
      }}
    >
      <div
        style={{
          fontFamily: MONO,
          fontWeight: 900,
          fontSize: 48,
          color,
          letterSpacing: 2.5,
          lineHeight: 1.12,
          textShadow: `0 6px 24px rgba(4,8,20,0.96), ${glow(color, 12)}`,
        }}
      >
        {text}
      </div>
      {sub && (
        <div
          style={{
            fontFamily: INTER,
            fontWeight: 700,
            fontSize: 24,
            color: C.dim,
            letterSpacing: 3.2,
            marginTop: 10,
            textTransform: "uppercase",
          }}
        >
          {sub}
        </div>
      )}
    </div>
  );
};

// ===========================================================================
// BEAT 0: WALKING AT 5 KM/H SPLITS "NOW" BY 8 FULL DAYS!
// ===========================================================================
const Beat0SidewalkHook: React.FC<{ eightAt: number; dur: number }> = ({
  eightAt,
  dur,
}) => {
  const frame = useCurrentFrame();
  const p = clamp01(frame / Math.max(30, dur));
  const walkSplit = easeInOutCubic(p);
  const gapP = easeOutCubic((frame - Math.max(15, eightAt - 18)) / Math.max(26, dur - eightAt + 18));

  const leftX = interpolate(walkSplit, [0, 1], [460, 225]);
  const rightX = interpolate(walkSplit, [0, 1], [620, 855]);
  const dayCount = (gapP * 8.0).toFixed(1);

  return (
    <AbsoluteFill>
      <TopTag
        text={gapP > 0.15 ? "8 DAYS APART?!" : "JUST 5 KM/H"}
        sub={gapP > 0.15 ? "OPPOSITE PRESENT REALITIES" : "TWO FRIENDS WALKING PAST EACH OTHER"}
        color={gapP > 0.15 ? C.gold : C.cyan}
      />

      <svg
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", inset: 0, width: 1080, height: 1920 }}
      >
        <defs>
          <linearGradient id="owl2Split" gradientUnits="userSpaceOnUse" x1={225} y1={940} x2={855} y2={940}>
            <stop offset="0%" stopColor={C.cyan} />
            <stop offset="50%" stopColor="#a855f7" />
            <stop offset="100%" stopColor={C.gold} />
          </linearGradient>
        </defs>

        {/* Curved Earth Sidewalk Track */}
        <path
          d="M 110,940 Q 540,860 970,940"
          fill="none"
          stroke={C.cyan}
          strokeWidth={4}
          opacity={0.55}
        />

        {/* Walker 1 (Cyan heading left) */}
        <g transform={`translate(${leftX}, 835)`}>
          <circle cx={0} cy={-55} r={18} fill="#ffffff" stroke={C.cyan} strokeWidth={4} style={{ filter: svgGlow(C.cyan, 12) }} />
          <rect x={-11} y={-32} width={22} height={48} rx={11} fill={C.cyan} style={{ filter: svgGlow(C.cyan, 10) }} />
          <line x1={-32} y1={-10} x2={-78} y2={-10} stroke={C.cyan} strokeWidth={4} strokeLinecap="round" />
          <polyline points="-60,-22 -80,-10 -60,2" fill="none" stroke={C.cyan} strokeWidth={4} strokeLinecap="round" strokeLinejoin="round" />
          <text x={0} y={54} textAnchor="middle" fill={C.cyan} fontFamily={MONO} fontWeight={900} fontSize={26}>
            ← 5 KM/H
          </text>
        </g>

        {/* Walker 2 (Gold heading right) */}
        <g transform={`translate(${rightX}, 835)`}>
          <circle cx={0} cy={-55} r={18} fill="#ffffff" stroke={C.gold} strokeWidth={4} style={{ filter: svgGlow(C.gold, 12) }} />
          <rect x={-11} y={-32} width={22} height={48} rx={11} fill={C.gold} style={{ filter: svgGlow(C.gold, 10) }} />
          <line x1={32} y1={-10} x2={78} y2={-10} stroke={C.gold} strokeWidth={4} strokeLinecap="round" />
          <polyline points="60,-22 80,-10 60,2" fill="none" stroke={C.gold} strokeWidth={4} strokeLinecap="round" strokeLinejoin="round" />
          <text x={0} y={54} textAnchor="middle" fill={C.gold} fontFamily={MONO} fontWeight={900} fontSize={26}>
            5 KM/H →
          </text>
        </g>

        {/* Diverging Reality Rift Bar + Live 8.0 Days Counter */}
        {gapP > 0.02 && (
          <g transform="translate(540, 1140)" opacity={gapP}>
            <rect
              x={-330}
              y={-95}
              width={660}
              height={190}
              rx={28}
              fill="#071024"
              stroke="url(#owl2Split)"
              strokeWidth={4.5}
              style={{ filter: svgGlow(C.gold, 16) }}
            />
            <text x={0} y={-28} textAnchor="middle" fill={C.dim} fontFamily={MONO} fontWeight={800} fontSize={26} letterSpacing={3}>
              DISAGREEMENT ACROSS SPACE
            </text>
            <text x={0} y={52} textAnchor="middle" fill={C.gold} fontFamily={MONO} fontWeight={900} fontSize={78} style={{ filter: svgGlow(C.gold, 14) }}>
              {`${dayCount} DAYS`}
            </text>
          </g>
        )}
      </svg>
    </AbsoluteFill>
  );
};

// ===========================================================================
// BEAT 1: VERTICAL KINETIC PUNCH — "WAIT... HOW?"
// ===========================================================================
const Beat1WaitHowPunch: React.FC<{ dur: number }> = ({ dur }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = clamp01(frame / Math.max(18, dur));
  const pop = spring({ frame, fps, config: { damping: 14, stiffness: 195 } });
  const sc = interpolate(pop, [0, 1], [0.82, 0.96]) + p * 0.1;

  return (
    <AbsoluteFill
      style={{
        background:
          "radial-gradient(ellipse at 50% 48%, rgba(62, 224, 255, 0.22) 0%, rgba(4, 8, 20, 0.96) 72%)",
      }}
    >
      <svg
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", inset: 0, width: 1080, height: 1920 }}
      >
        {[0, 1, 2, 3].map((k) => {
          const r = 160 + k * 92 + p * 185;
          return (
            <circle
              key={k}
              cx={540}
              cy={880}
              r={r}
              fill="none"
              stroke={k % 2 === 0 ? C.gold : C.cyan}
              strokeWidth={4 - k * 0.6}
              strokeDasharray={`${r * 0.85} ${r * 0.55}`}
              opacity={(0.5 - k * 0.08) * (1 - p * 0.35)}
              transform={`rotate(${k * 36 + p * 30} 540 880)`}
            />
          );
        })}
      </svg>
      <div
        style={{
          position: "absolute",
          top: 760,
          left: 48,
          right: 48,
          textAlign: "center",
          transform: `scale(${sc})`,
        }}
      >
        <div
          style={{
            fontFamily: INTER,
            fontWeight: 900,
            fontSize: 132,
            color: C.white,
            lineHeight: 0.98,
            letterSpacing: 3,
            textShadow: `0 12px 44px rgba(0,0,0,0.95), ${glow(C.cyan, 22)}`,
          }}
        >
          WAIT —
          <br />
          HOW?
        </div>
      </div>
    </AbsoluteFill>
  );
};

// ===========================================================================
// BEAT 2: EINSTEIN'S GLASS TRAIN & TWO LIGHTNING BOLTS (ALL-NEW FOR SHORTS!)
// ===========================================================================
const Beat2GlassTrainBolts: React.FC<{
  platformAt: number;
  passengerAt: number;
  dur: number;
}> = ({ platformAt, passengerAt, dur }) => {
  const frame = useCurrentFrame();
  const boltsFlash = easeOutCubic(frame / 18);
  const pMove = clamp01((frame - passengerAt) / Math.max(36, dur - passengerAt));

  // Platform view wavefronts (0 -> passengerAt) vs Moving Train wavefronts (passengerAt -> dur)
  const inTrainPhase = frame >= passengerAt;
  const platWaveR = easeInOutCubic((frame - Math.max(0, platformAt - 10)) / Math.max(32, passengerAt - platformAt + 8)) * 340;
  const trainWaveR = pMove * 380;
  const trainShift = inTrainPhase ? interpolate(pMove, [0, 1], [0, 138]) : interpolate(clamp01(frame / Math.max(20, passengerAt)), [0, 1], [-55, 0]);
  const frontHit = pMove > 0.48;

  return (
    <AbsoluteFill>
      <TopTag
        text={
          frontHit
            ? "FRONT HIT FIRST! ⚡"
            : inTrainPhase
              ? "INSIDE MOVING TRAIN"
              : "PLATFORM: SIMULTANEOUS"
        }
        sub={
          frontHit
            ? "REAR FLASH ARRIVES LATER"
            : inTrainPhase
              ? "RUSHING INTO FRONT BEAM →"
              : "BOTH LIGHTNING BOLTS EQUAL DISTANCE"
        }
        color={inTrainPhase ? C.gold : C.cyan}
      />

      <svg
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", inset: 0, width: 1080, height: 1920 }}
      >
        {/* TOP STRIP: Platform Observer Reference (stationary on tracks) */}
        <line x1={90} y1={1055} x2={990} y2={1055} stroke={C.cyan} strokeWidth={3} opacity={0.45} />
        <circle cx={540} cy={1125} r={18} fill={C.cyan} style={{ filter: svgGlow(C.cyan, 10) }} />
        <text x={540} y={1182} textAnchor="middle" fill={C.cyan} fontFamily={MONO} fontWeight={800} fontSize={24}>
          PLATFORM OBSERVER
        </text>

        {/* Strike Spots & Twin Lightning Bolts (Left Rear x=220, Right Front x=860) */}
        {[220, 860].map((bx, idx) => {
          const isFront = idx === 1;
          const r = inTrainPhase ? trainWaveR : platWaveR;
          const col = isFront ? C.gold : C.cyan;
          return (
            <g key={idx}>
              <polyline
                points={`${bx},560 ${bx - 18},655 ${bx + 16},670 ${bx - 10},775`}
                fill="none"
                stroke="#fef08a"
                strokeWidth={7}
                strokeLinecap="round"
                strokeLinejoin="round"
                opacity={boltsFlash}
                style={{ filter: svgGlow(C.gold, 14) }}
              />
              {r > 6 && (
                <circle
                  cx={bx}
                  cy={915}
                  r={r}
                  fill="none"
                  stroke={col}
                  strokeWidth={5}
                  opacity={Math.max(0.25, 1 - r / 420)}
                  style={{ filter: svgGlow(col, 10) }}
                />
              )}
              <text x={bx} y={530} textAnchor="middle" fill={col} fontFamily={MONO} fontWeight={900} fontSize={24}>
                {isFront ? "FRONT STRIKE" : "REAR STRIKE"}
              </text>
            </g>
          );
        })}

        {/* Sleek Glass Train Car gliding rightward */}
        <g transform={`translate(${540 + trainShift}, 915)`}>
          <rect
            x={-310}
            y={-85}
            width={620}
            height={170}
            rx={28}
            fill="#0c1f3f"
            fillOpacity={0.78}
            stroke={C.gold}
            strokeWidth={4}
            style={{ filter: svgGlow(C.gold, 10) }}
          />
          {[-210, -105, 0, 105, 210].map((wx) => (
            <rect
              key={wx}
              x={wx - 36}
              y={-52}
              width={72}
              height={76}
              rx={10}
              fill="#1e3a6e"
              fillOpacity={0.45}
              stroke={C.gold}
              strokeOpacity={0.35}
              strokeWidth={1.5}
            />
          ))}
          <circle
            cx={0}
            cy={12}
            r={20}
            fill={frontHit ? "#ffffff" : C.gold}
            style={{ filter: svgGlow(C.gold, 16) }}
          />
          <text x={0} y={-110} textAnchor="middle" fill={C.gold} fontFamily={MONO} fontWeight={900} fontSize={24}>
            {frontHit ? "1ST: FRONT HIT!" : "GLASS TRAIN →"}
          </text>
        </g>
      </svg>
    </AbsoluteFill>
  );
};

// ===========================================================================
// BEAT 3: MOTION TILTS "NOW" ACROSS 2.5 MILLION LIGHT-YEARS -> INVASION FLEET!
// ===========================================================================
const Beat3TiltedPresentAndromeda: React.FC<{ androAt: number; dur: number }> = ({
  androAt,
  dur,
}) => {
  const frame = useCurrentFrame();
  const p = clamp01(frame / Math.max(30, dur));
  const tiltDeg = interpolate(easeInOutCubic(p), [0, 1], [0, -24]);
  const fleetP = easeOutCubic((frame - Math.max(12, androAt - 6)) / Math.max(30, dur - androAt));

  return (
    <AbsoluteFill>
      <TopTag
        text={fleetP > 0.2 ? "FLEET IN FLIGHT!" : "MOTION TILTS \"NOW\""}
        sub="ACROSS 2.5 MILLION LIGHT-YEARS TO ANDROMEDA"
        color="#e879f9"
      />

      <svg
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", inset: 0, width: 1080, height: 1920 }}
      >
        {/* 2D Spacetime Diagram Axes */}
        <line x1={120} y1={1160} x2={960} y2={1160} stroke={C.white} strokeWidth={3} opacity={0.55} />
        <text x={950} y={1204} textAnchor="end" fill={C.white} fontFamily={MONO} fontWeight={800} fontSize={22}>
          SPACE (2.5M LY)
        </text>
        <line x1={230} y1={1240} x2={230} y2={580} stroke={C.white} strokeWidth={3} opacity={0.55} />
        <text x={252} y={606} fill={C.white} fontFamily={MONO} fontWeight={800} fontSize={22}>
          TIME
        </text>

        {/* Flat stationary "NOW" */}
        <line x1={160} y1={930} x2={930} y2={930} stroke={C.cyan} strokeWidth={4} strokeDasharray="10 10" opacity={0.58} />
        <text x={930} y={966} textAnchor="end" fill={C.cyan} fontFamily={MONO} fontWeight={800} fontSize={22}>
          STILL: BEFORE VOTE
        </text>

        {/* Moving Observer Tilting "NOW" Slice swinging upward into Andromeda's future! */}
        <g transform={`translate(230, 930) rotate(${tiltDeg})`}>
          <line
            x1={-75}
            y1={0}
            x2={740}
            y2={0}
            stroke={C.gold}
            strokeWidth={7}
            strokeLinecap="round"
            style={{ filter: svgGlow(C.gold, 14) }}
          />
          <text x={450} y={36} textAnchor="middle" fill={C.gold} fontFamily={MONO} fontWeight={900} fontSize={26}>
            WALKING &ldquo;NOW&rdquo; ↗
          </text>
        </g>

        {/* Andromeda Galaxy + Fleet Ships Launching at Upper-Right */}
        <SpiralGalaxy cx={850} cy={665} scale={1.15} rotation={-18 + p * 22} color="#e879f9" />
        {fleetP > 0.02 && (
          <g opacity={fleetP}>
            {[-28, 0, 28].map((dy, i) => {
              const fx = 830 - fleetP * (135 + i * 26);
              return (
                <g key={i} transform={`translate(${fx}, ${665 + dy})`}>
                  <line x1={12} y1={0} x2={46} y2={0} stroke={C.red} strokeWidth={4.5} strokeLinecap="round" />
                  <polygon points="-14,0 10,-8 5,0 10,8" fill="#fef08a" stroke={C.gold} strokeWidth={1.5} />
                </g>
              );
            })}
          </g>
        )}
      </svg>
    </AbsoluteFill>
  );
};

// ===========================================================================
// BEAT 4: 4D LIGHT CONES PROTECT CAUSALITY! (ALL-NEW FOR SHORTS!)
// ===========================================================================
const Beat4LightConeSafety: React.FC<{ coneAt: number; dur: number }> = ({
  coneAt,
  dur,
}) => {
  const frame = useCurrentFrame();
  const grow = easeOutCubic((frame - Math.max(0, coneAt - 18)) / 36);
  const p = clamp01(frame / Math.max(30, dur));
  const ry = interpolate(p, [0, 1], [34, 48]);
  const blockP = easeOutCubic((p - 0.35) / 0.45);

  return (
    <AbsoluteFill>
      <TopTag
        text="CAUSALITY PROTECTED ✓"
        sub="ANDROMEDA SITS OUTSIDE YOUR LIGHT CONE"
        color="#4ade80"
      />

      <svg
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", inset: 0, width: 1080, height: 1920 }}
      >
        <defs>
          <linearGradient id="owl2Fut" gradientUnits="userSpaceOnUse" x1={380} y1={930} x2={380} y2={620}>
            <stop offset="0%" stopColor={C.gold} stopOpacity={0.38} />
            <stop offset="100%" stopColor={C.cyan} stopOpacity={0.1} />
          </linearGradient>
          <linearGradient id="owl2Past" gradientUnits="userSpaceOnUse" x1={380} y1={930} x2={380} y2={1240}>
            <stop offset="0%" stopColor={C.cyan} stopOpacity={0.35} />
            <stop offset="100%" stopColor="#6366f1" stopOpacity={0.08} />
          </linearGradient>
        </defs>

        {/* Present Horizon */}
        <line x1={80} y1={930} x2={1000} y2={930} stroke={C.white} strokeWidth={2} opacity={0.22} />

        {/* Future + Past Light Cones centered at x=380 */}
        <g opacity={Math.max(0.2, grow)}>
          <polygon points={`380,930 ${380 - 250 * grow},${930 - 300 * grow} ${380 + 250 * grow},${930 - 300 * grow}`} fill="url(#owl2Fut)" />
          <ellipse cx={380} cy={930 - 300 * grow} rx={250 * grow} ry={ry} fill="none" stroke={C.gold} strokeWidth={4} style={{ filter: svgGlow(C.gold, 10) }} />
          <line x1={380} y1={930} x2={380 - 250 * grow} y2={930 - 300 * grow} stroke={C.gold} strokeWidth={4} />
          <line x1={380} y1={930} x2={380 + 250 * grow} y2={930 - 300 * grow} stroke={C.gold} strokeWidth={4} />
          <text x={380} y={715} textAnchor="middle" fill={C.gold} fontFamily={MONO} fontWeight={900} fontSize={26}>
            FUTURE CONE
          </text>

          <polygon points={`380,930 ${380 - 250 * grow},${930 + 300 * grow} ${380 + 250 * grow},${930 + 300 * grow}`} fill="url(#owl2Past)" />
          <ellipse cx={380} cy={930 + 300 * grow} rx={250 * grow} ry={ry} fill="none" stroke={C.cyan} strokeWidth={4} style={{ filter: svgGlow(C.cyan, 10) }} />
          <line x1={380} y1={930} x2={380 - 250 * grow} y2={930 + 300 * grow} stroke={C.cyan} strokeWidth={4} />
          <line x1={380} y1={930} x2={380 + 250 * grow} y2={930 + 300 * grow} stroke={C.cyan} strokeWidth={4} />
          <text x={380} y={1165} textAnchor="middle" fill={C.cyan} fontFamily={MONO} fontWeight={900} fontSize={26}>
            PAST CONE
          </text>
        </g>

        <circle cx={380} cy={930} r={13} fill="#ffffff" style={{ filter: svgGlow(C.gold, 14) }} />

        {/* ELSEWHERE Box + Andromeda Safely Outside Cone */}
        <rect
          x={680}
          y={775}
          width={330}
          height={310}
          rx={24}
          fill="#1e1b4b"
          fillOpacity={0.42}
          stroke="#818cf8"
          strokeWidth={2.5}
          strokeDasharray="10 10"
        />
        <text x={845} y={825} textAnchor="middle" fill="#a5b4fc" fontFamily={MONO} fontWeight={900} fontSize={26} letterSpacing={2}>
          ELSEWHERE
        </text>
        <SpiralGalaxy cx={845} cy={940} scale={0.9} rotation={-20 + p * 22} color="#e879f9" />
        <text x={845} y={1048} textAnchor="middle" fill="#f0abfc" fontFamily={MONO} fontWeight={800} fontSize={22}>
          NO CHEATING c ✕
        </text>

        {/* Blocked Red FTL Signal */}
        {blockP > 0.02 && (
          <line
            x1={765}
            y1={930}
            x2={765 - blockP * 145}
            y2={930}
            stroke={C.red}
            strokeWidth={6}
            strokeDasharray="12 10"
            style={{ filter: svgGlow(C.red, 10) }}
          />
        )}
      </svg>
    </AbsoluteFill>
  );
};

// ===========================================================================
// BEAT 5: SELF-GENERATED YOUTUBE VIDEO END-CARD (Carter Option 1 + Title 1!)
// ===========================================================================
const Beat5YouTubeCardCta: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  const pop = spring({ frame, fps, config: { damping: 16, stiffness: 115 } });
  const push = interpolate(frame, [0, Math.max(30, durationInFrames)], [0.96, 1.03], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill>
      <div
        style={{
          position: "absolute",
          top: 195,
          left: 56,
          right: 56,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          textAlign: "center",
          opacity: pop,
        }}
      >
        <div
          style={{
            fontFamily: MONO,
            fontWeight: 900,
            fontSize: 28,
            color: C.gold,
            letterSpacing: 4,
          }}
        >
          FULL 12:25 VISUAL BREAKDOWN
        </div>
        <div
          style={{
            fontFamily: INTER,
            fontWeight: 900,
            fontSize: 50,
            color: C.white,
            marginTop: 12,
            lineHeight: 1.14,
            maxWidth: 940,
          }}
        >
          Nobody Ever Measured
          <br />
          <span style={{ color: C.cyan }}>One-Way Light Speed</span>
        </div>

        {/* Clean Self-Generated YouTube Card (Carter Thumb 1 + Exact Title 1) */}
        <div
          style={{
            marginTop: 42,
            width: 920,
            borderRadius: 30,
            overflow: "hidden",
            background: "#ffffff",
            border: `4px solid ${C.gold}`,
            boxShadow: `${glow(C.gold, 22)}, 0 28px 72px rgba(0,0,0,0.92)`,
            transform: `scale(${(0.88 + 0.12 * pop) * push})`,
            textAlign: "left",
          }}
        >
          <div style={{ position: "relative", width: "100%", height: 516, background: "#000000" }}>
            <Img
              src={staticFile("onewaylight/thumbnail.png")}
              style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
            />
            <div
              style={{
                position: "absolute",
                right: 18,
                bottom: 18,
                padding: "7px 14px",
                borderRadius: 10,
                backgroundColor: "rgba(0, 0, 0, 0.86)",
                fontFamily: INTER,
                fontWeight: 800,
                fontSize: 26,
                color: "#ffffff",
                letterSpacing: 0.6,
              }}
            >
              12:25
            </div>
            <div
              style={{
                position: "absolute",
                left: 0,
                right: 0,
                bottom: 0,
                height: 6,
                backgroundColor: "rgba(255,255,255,0.28)",
              }}
            >
              <div style={{ width: "26%", height: "100%", backgroundColor: "#e62429" }} />
            </div>
          </div>

          <div
            style={{
              padding: "24px 28px 26px 28px",
              display: "flex",
              alignItems: "flex-start",
              justifyContent: "space-between",
              gap: 18,
              backgroundColor: "#ffffff",
            }}
          >
            <div style={{ flex: 1 }}>
              <div
                style={{
                  fontFamily: INTER,
                  fontWeight: 800,
                  fontSize: 31,
                  lineHeight: 1.24,
                  color: "#0f0f0f",
                  letterSpacing: -0.3,
                }}
              >
                Why &ldquo;Right Now&rdquo; Doesn&rsquo;t Exist Across Space (And Nobody Has Measured Light One-Way)
              </div>
              <div
                style={{
                  fontFamily: INTER,
                  fontWeight: 600,
                  fontSize: 22,
                  color: "#606060",
                  marginTop: 10,
                }}
              >
                Full Physics Breakdown · Watch Now
              </div>
            </div>
            <svg width={10} height={36} viewBox="0 0 10 36" style={{ marginTop: 6, flexShrink: 0 }}>
              <circle cx={5} cy={6} r={3.2} fill="#0f0f0f" />
              <circle cx={5} cy={18} r={3.2} fill="#0f0f0f" />
              <circle cx={5} cy={30} r={3.2} fill="#0f0f0f" />
            </svg>
          </div>
        </div>

        <div
          style={{
            marginTop: 40,
            padding: "22px 54px",
            borderRadius: 50,
            background: C.gold,
            boxShadow: glow(C.gold, 16),
            fontFamily: INTER,
            fontWeight: 900,
            fontSize: 32,
            color: "#050a18",
            letterSpacing: 1,
          }}
        >
          CHECK FULL VIDEO ON CHANNEL ↑
        </div>
      </div>
    </AbsoluteFill>
  );
};

// ===========================================================================
// MAIN 9:16 SHORT #2 COMPOSITION: OneWayLightShort2
// ===========================================================================
export const OneWayLightShort2: React.FC = () => {
  const b1 = scue2("Wait");
  const b2 = scue2("Picture a speeding");
  const b3 = scue2("Motion tilts");
  const b4 = scue2("So why doesn't");
  const b5 = scue2("Check out the full");
  const end = ONE_WAY_LIGHT_SHORT2_FRAMES;

  return (
    <AbsoluteFill>
      <VerticalSpaceBg />

      <BeatWrap from={0} to={b1}>
        <Beat0SidewalkHook
          eightAt={Math.max(24, scue2("eight full days"))}
          dur={Math.max(50, b1)}
        />
      </BeatWrap>

      <BeatWrap from={b1} to={b2} fade={5}>
        <Beat1WaitHowPunch dur={Math.max(28, b2 - b1)} />
      </BeatWrap>

      <BeatWrap from={b2} to={b3}>
        <Beat2GlassTrainBolts
          platformAt={Math.max(28, scue2("standing on the platform") - b2)}
          passengerAt={Math.max(50, scue2("passenger inside") - b2)}
          dur={Math.max(70, b3 - b2)}
        />
      </BeatWrap>

      <BeatWrap from={b3} to={b4}>
        <Beat3TiltedPresentAndromeda
          androAt={Math.max(28, scue2("to Andromeda") - b3)}
          dur={Math.max(60, b4 - b3)}
        />
      </BeatWrap>

      <BeatWrap from={b4} to={b5}>
        <Beat4LightConeSafety
          coneAt={Math.max(24, scue2("Light Cone") - b4)}
          dur={Math.max(55, b5 - b4)}
        />
      </BeatWrap>

      <BeatWrap from={b5} to={end}>
        <Beat5YouTubeCardCta />
      </BeatWrap>

      <Short2SubtitleLayer />
      <Audio src={staticFile("onewaylight/short2-voiceover.wav")} />
    </AbsoluteFill>
  );
};
