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
import shortData from "../../public/antimatter/short-words.json";
import { C, FPS, glow, INTER, MONO, svgGlow } from "../FiveHundredMileEmail/theme";
import { clamp01, easeInOutCubic, easeOutCubic } from "../OneWayLight/visuals";
import { GammaWave, ParticleOrb } from "./visuals";

type ShortWord = { w: string; k: string; s: number; e: number };
const SHORT_WORDS = shortData.words as ShortWord[];
export const ANTIMATTER_SHORT_FRAMES = Math.ceil((shortData.duration + 0.4) * FPS);

const norm = (s: string) =>
  s
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[’']/g, "'")
    .replace(/[^a-z0-9']/g, "");

export const amShortCue = (phrase: string, offsetSec = 0): number => {
  const target = norm(phrase);
  for (let i = 0; i < SHORT_WORDS.length; i++) {
    let acc = "";
    for (let j = i; j < SHORT_WORDS.length && acc.length < target.length; j++) {
      acc += norm(SHORT_WORDS[j].w);
      if (acc === target) return Math.round((SHORT_WORDS[i].s + offsetSec) * FPS);
      if (!target.startsWith(acc)) break;
    }
  }
  throw new Error(`AntimatterShort cue not found: "${phrase}"`);
};

// ===========================================================================
// 9:16 VERTICAL SPACE BACKGROUND
// ===========================================================================
const VerticalSpaceBg: React.FC = () => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const driftY = interpolate(frame, [0, Math.max(1, durationInFrames)], [0, -48], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const stars = useMemo(() => {
    const out: { x: number; y: number; r: number; o: number }[] = [];
    for (let i = 0; i < 76; i++) {
      const h1 = Math.sin(i * 193.7 + 41.3) * 43758.5453;
      const h2 = Math.sin(i * 337.9 + 67.1) * 43758.5453;
      const h3 = Math.sin(i * 521.3 + 19.7) * 43758.5453;
      const fx = h1 - Math.floor(h1);
      const fy = h2 - Math.floor(h2);
      const fr = h3 - Math.floor(h3);
      out.push({ x: fx * 1080, y: fy * 1990, r: 1.0 + fr * 2.1, o: 0.16 + fr * 0.44 });
    }
    return out;
  }, []);

  return (
    <AbsoluteFill
      style={{
        background:
          "radial-gradient(ellipse at 50% 38%, #111b3b 0%, #050a18 68%, #02050d 100%)",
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
// CLEAN WORD-SYNCED BURNED-IN CAPTIONS (MOBILE SAFE ZONE)
// ===========================================================================
const KEYWORD_SET = new Set([
  "antimatter",
  "annihilation",
  "annihilates",
  "cancer",
  "pet",
  "scan",
  "positron",
  "positrons",
  "radioactive",
  "sugar",
  "tumor",
  "millimeter",
  "momentum",
  "fivehundredelevenkiloelectronvolt",
  "gamma",
  "rays",
  "deadopposite",
  "opposite",
  "light",
  "detectors",
  "threed",
  "backward",
  "channel",
  "full",
]);

const DISPLAY_TOKEN: Record<string, string> = {
  "five-hundred-eleven-kiloelectron-volt": "511 keV",
  "three-d": "3D",
};

const formatCapWord = (w: string): string => {
  const m = w.match(/^([^A-Za-z0-9]*)([A-Za-z0-9-]+)([^A-Za-z0-9]*)$/);
  if (!m) return w;
  const rep = DISPLAY_TOKEN[m[2].toLowerCase()];
  return rep ? `${m[1]}${rep}${m[3]}` : w;
};

const ShortSubtitleLayer: React.FC = () => {
  const frame = useCurrentFrame();
  const t = frame / FPS;

  const chunks = useMemo(() => {
    const out: { words: ShortWord[]; s: number; e: number }[] = [];
    let cur: ShortWord[] = [];
    for (let i = 0; i < SHORT_WORDS.length; i++) {
      const w = SHORT_WORDS[i];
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

  if (!activeChunk || t > shortData.duration + 0.35) return null;

  return (
    <AbsoluteFill
      style={{
        pointerEvents: "none",
        justifyContent: "flex-end",
        alignItems: "center",
        paddingBottom: 245,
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
          columnGap: 22,
          rowGap: 6,
          maxWidth: 940,
          textAlign: "center",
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
                fontSize: 50,
                lineHeight: 1.24,
                color: col,
                letterSpacing: 0.4,
                transform: isCurrent ? "scale(1.07)" : "scale(1)",
                display: "inline-block",
                textShadow: isCurrent
                  ? `0 4px 18px rgba(0,0,0,0.98), ${glow(C.gold, 14)}`
                  : "0 4px 14px rgba(0,0,0,0.98), 0 0 8px rgba(4,8,20,0.9)",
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
// SHARED BEAT WRAPPER, HEADER TAG & 2D HUMAN BODY SILHOUETTE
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
      : interpolate(frame, [from, Math.max(from + 1, from + fade)], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        });
  const outO = interpolate(frame, [Math.max(0, to - fade), Math.max(1, to)], [1, 0], {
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
        top: 175,
        left: 48,
        right: 48,
        textAlign: "center",
        opacity: sp,
        transform: `translateY(${(1 - sp) * -14}px)`,
        pointerEvents: "none",
      }}
    >
      <div
        style={{
          fontFamily: MONO,
          fontWeight: 900,
          fontSize: 44,
          color,
          letterSpacing: 2.2,
          lineHeight: 1.15,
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
            fontSize: 23,
            color: C.dim,
            letterSpacing: 3.0,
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

// Reusable crisp 2D standing human body silhouette centered at origin (scale 1 = 440px tall)
const HumanBodySilhouette: React.FC<{ scale?: number; opacity?: number; accent?: string }> = ({
  scale = 1,
  opacity = 1,
  accent = C.cyan,
}) => (
  <g transform={`scale(${scale})`} opacity={opacity}>
    <ellipse cx={0} cy={-201} rx={24} ry={29} fill="rgba(62, 224, 255, 0.08)" stroke={accent} strokeWidth={2.5} />
    <path
      d="M -13,-170 L -14,-155 C -20,-148 -50,-144 -61,-130 C -70,-118 -80,-55 -86,6 C -89,22 -83,34 -75,34 C -68,34 -64,22 -60,-2 L -46,-94 C -43,-58 -42,-32 -46,4 C -49,28 -48,48 -42,75 L -36,222 C -36,232 -28,236 -19,234 C -13,232 -11,224 -10,212 L -5,76 Q 0,70 5,76 L 10,212 C 11,224 13,232 19,234 C 28,236 36,232 36,222 L 42,75 C 48,48 49,28 46,4 C 42,-32 43,-58 46,-94 L 60,-2 C 64,22 68,34 75,34 C 83,34 89,22 86,6 C 80,-55 70,-118 61,-130 C 50,-144 20,-148 14,-155 L 13,-170 Z"
      fill="rgba(62, 224, 255, 0.08)"
      stroke={accent}
      strokeWidth={2.5}
      strokeLinejoin="round"
      style={{ filter: svgGlow(accent, 4) }}
    />
    <g opacity={0.22} stroke={accent} strokeWidth={1.6} fill="none">
      <line x1={0} y1={-148} x2={0} y2={52} strokeDasharray="4 4" />
      <path d="M -34,-114 Q 0,-102 34,-114" />
      <path d="M -38,-90 Q 0,-76 38,-90" />
      <path d="M -36,-66 Q 0,-52 36,-66" />
      <path d="M -30,-42 Q 0,-30 30,-42" />
    </g>
  </g>
);

// ===========================================================================
// BEAT 0: HOOK — ANTIMATTER ANNIHILATION INSIDE THE BODY FOR CANCER
// ===========================================================================
const Beat0HookBody: React.FC<{
  annihAt: number;
  cancerAt: number;
  petAt: number;
  dur: number;
}> = ({ annihAt, cancerAt, petAt, dur }) => {
  const frame = useCurrentFrame();
  const ringReveal = easeOutCubic(frame / Math.max(24, annihAt));
  const annihP = clamp01((frame - annihAt) / 36);
  const cancerP = easeOutCubic((frame - cancerAt) / 22);
  const petP = easeOutCubic((frame - petAt) / 26);
  const scanDrift = interpolate(frame, [0, Math.max(30, dur)], [0.96, 1.03], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const cx = 540;
  const cy = 895;
  const ringR = 370;
  const tx = 568;
  const ty = 785;

  return (
    <AbsoluteFill>
      <TopTag
        text={
          frame >= petAt
            ? "HOSPITAL PET SCAN"
            : frame >= cancerAt
              ? "HUNTING CANCER CELLS"
              : "ANTIMATTER INSIDE YOU?"
        }
        sub={
          frame >= petAt
            ? "POSITRON EMISSION TOMOGRAPHY"
            : "MEDICAL PHYSICS EVERY SINGLE DAY"
        }
        color={frame >= petAt ? C.cyan : frame >= annihAt ? C.gold : C.red}
      />

      <svg
        viewBox="0 0 1080 1920"
        style={{
          position: "absolute",
          inset: 0,
          width: 1080,
          height: 1920,
          transform: `scale(${scanDrift.toFixed(4)})`,
          transformOrigin: "540px 890px",
        }}
      >
        {/* Outer PET gantry silhouette + 24 detector blocks */}
        <circle
          cx={cx}
          cy={cy}
          r={ringR + 30}
          fill="none"
          stroke="rgba(62, 224, 255, 0.18)"
          strokeWidth={2}
          strokeDasharray="10 8"
          opacity={ringReveal}
        />
        {Array.from({ length: 24 }).map((_, i) => {
          const ang = (i / 24) * Math.PI * 2;
          const dx = cx + Math.cos(ang) * ringR;
          const dy = cy + Math.sin(ang) * ringR;
          const lit = frame >= petAt && (i === 2 || i === 14 || i === 8 || i === 20);
          return (
            <rect
              key={i}
              x={dx - 18}
              y={dy - 10}
              width={36}
              height={20}
              rx={5}
              fill={lit ? C.gold : "#0d1a38"}
              stroke={C.cyan}
              strokeWidth={1.8}
              opacity={ringReveal * (lit ? 0.95 : 0.35 + 0.55 * petP)}
              transform={`rotate(${(ang * 180) / Math.PI + 90}, ${dx}, ${dy})`}
            />
          );
        })}

        {/* Crisp 2D Human Body inside PET ring */}
        <g transform={`translate(${cx}, ${cy})`}>
          <HumanBodySilhouette scale={1.32} />
        </g>

        {/* Glowing Tumor cluster in chest */}
        <circle
          cx={tx}
          cy={ty}
          r={24 + cancerP * 14}
          fill="rgba(255, 77, 94, 0.3)"
          stroke={C.red}
          strokeWidth={3.5}
          opacity={0.45 + 0.55 * cancerP}
          style={{ filter: svgGlow(C.red, 12) }}
        />

        {/* Hook annihilation burst + twin gamma waves */}
        {frame >= annihAt && (
          <g transform={`translate(${tx}, ${ty})`}>
            <circle
              r={18 + annihP * 240}
              fill="none"
              stroke={C.gold}
              strokeWidth={6 * (1 - annihP * 0.65)}
              opacity={Math.max(0.18, 1 - annihP * 0.72)}
              style={{ filter: svgGlow(C.gold, 10) }}
            />
            <circle r={16 * (1 - annihP * 0.4)} fill="#ffffff" opacity={Math.max(0.25, 1 - annihP * 0.75)} />
            <GammaWave x1={0} y1={0} x2={-285} y2={-165} progress={annihP} color={C.gold} amp={10} label="γ" />
            <GammaWave x1={0} y1={0} x2={285} y2={165} progress={annihP} color={C.cyan} amp={10} label="γ" />
          </g>
        )}

        {/* Callout pills */}
        {frame >= cancerAt && (
          <g opacity={cancerP}>
            <rect x={285} y={1320} width={510} height={64} rx={16} fill="rgba(42, 10, 22, 0.9)" stroke={C.red} strokeWidth={2.5} />
            <text x={540} y={1361} textAnchor="middle" fontFamily={MONO} fontSize={26} fontWeight={900} fill={C.red}>
              {frame >= petAt ? "PET SCAN DETECTS ANTIMATTER ✓" : "TARGETING CANCER TISSUE"}
            </text>
          </g>
        )}
      </svg>
    </AbsoluteFill>
  );
};

// ===========================================================================
// BEAT 1: RADIOACTIVE SUGAR POOLS FASTER INSIDE CANCER CELLS
// ===========================================================================
const Beat1SugarTrap: React.FC<{
  sugarAt: number;
  fasterAt: number;
  dur: number;
}> = ({ sugarAt, fasterAt, dur }) => {
  const frame = useCurrentFrame();
  const injectFlow = clamp01(frame / Math.max(30, sugarAt + 35));
  const sugarPop = easeOutCubic((frame - sugarAt) / 22);
  const floodP = easeInOutCubic((frame - fasterAt) / Math.max(35, dur - fasterAt - 8));
  const zoomP = interpolate(frame, [0, Math.max(30, dur)], [1.0, 1.05], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const cx = 540;
  const cy = 920;
  const tx = 602;
  const ty = 748;

  return (
    <AbsoluteFill>
      <TopTag
        text={frame >= fasterAt ? "TUMOR BURNS SUGAR FASTER" : "STEP 1: TAGGED SUGAR"}
        sub={frame >= fasterAt ? "CANCER CELLS SOAK UP ¹⁸F-FDG FUEL" : "SAFE RADIOACTIVE GLUCOSE INJECTION"}
        color={frame >= fasterAt ? C.red : C.green}
      />

      <svg
        viewBox="0 0 1080 1920"
        style={{
          position: "absolute",
          inset: 0,
          width: 1080,
          height: 1920,
          transform: `scale(${zoomP.toFixed(4)})`,
          transformOrigin: "540px 820px",
        }}
      >
        {/* Zoomed Upper Torso & Left Arm Silhouette */}
        <g transform={`translate(${cx}, ${cy})`}>
          <HumanBodySilhouette scale={2.05} />
        </g>

        {/* Left Side Healthy Tissue cluster (low uptake) + Clean External Leader Callout */}
        <g transform="translate(475, 765)">
          <circle r={34} fill="rgba(62, 224, 255, 0.12)" stroke={C.cyan} strokeWidth={2.5} strokeDasharray="6 5" />
          <line x1={-34} y1={-12} x2={-175} y2={-85} stroke={C.cyan} strokeWidth={2} strokeDasharray="5 5" opacity={0.75} />
          <rect x={-375} y={-122} width={225} height={68} rx={12} fill="rgba(6, 16, 36, 0.92)" stroke={C.cyan} strokeWidth={2} />
          <text x={-262} y={-92} textAnchor="middle" fontFamily={MONO} fontSize={19} fontWeight={800} fill={C.cyan}>
            HEALTHY CELLS
          </text>
          <text x={-262} y={-68} textAnchor="middle" fontFamily={MONO} fontSize={17} fontWeight={700} fill={C.dim}>
            1× NORMAL FUEL
          </text>
        </g>

        {/* Right Side Aggressive Cancer Cluster (high uptake!) + Clean External Leader Callout */}
        <g transform={`translate(${tx}, ${ty})`}>
          <circle
            r={42 + floodP * 20}
            fill="rgba(255, 77, 94, 0.28)"
            stroke={C.red}
            strokeWidth={3.5}
            style={{ filter: svgGlow(C.red, 8 + floodP * 10) }}
          />
          {Array.from({ length: 8 }).map((_, idx) => {
            const ang = (idx / 8) * Math.PI * 2 + frame * 0.025;
            const rad = 14 + (idx % 2) * 16;
            const vis = clamp01(floodP * 1.4 - idx * 0.06);
            return (
              <circle
                key={idx}
                cx={Math.cos(ang) * rad}
                cy={Math.sin(ang) * rad}
                r={7}
                fill={C.green}
                opacity={vis}
                style={{ filter: svgGlow(C.green, 6) }}
              />
            );
          })}
          <line x1={44} y1={-16} x2={152} y2={-74} stroke={C.red} strokeWidth={2} strokeDasharray="5 5" opacity={0.85} />
          <rect x={152} y={-110} width={225} height={68} rx={12} fill="rgba(40, 10, 22, 0.92)" stroke={C.red} strokeWidth={2.2} />
          <text x={264} y={-80} textAnchor="middle" fontFamily={MONO} fontSize={19} fontWeight={900} fill={C.red}>
            CANCER TUMOR
          </text>
          <text x={264} y={-56} textAnchor="middle" fontFamily={MONO} fontSize={17} fontWeight={800} fill={C.gold}>
            HYPER-METABOLIC
          </text>
        </g>

        {/* Left Arm IV Vein entry -> green ¹⁸F-glucose molecules streaming into chest tumor */}
        <line x1={185} y1={910} x2={375} y2={910} stroke={C.green} strokeWidth={2.5} strokeDasharray="7 6" opacity={0.65} />
        <rect x={85} y={845} width={225} height={54} rx={12} fill="rgba(8, 28, 28, 0.9)" stroke={C.green} strokeWidth={2} opacity={Math.max(0.35, sugarPop)} />
        <text x={197} y={879} textAnchor="middle" fontFamily={MONO} fontSize={20} fontWeight={800} fill={C.green}>
          ¹⁸F GLUCOSE IV
        </text>

        {Array.from({ length: 9 }).map((_, gIdx) => {
          const cycle = clamp01(((injectFlow + floodP * 1.2) - gIdx * 0.08) * 1.15);
          const x0 = 378;
          const y0 = 910;
          const x1 = 445;
          const y1 = 685;
          const gx = (1 - cycle) * (1 - cycle) * x0 + 2 * (1 - cycle) * cycle * x1 + cycle * cycle * tx;
          const gy = (1 - cycle) * (1 - cycle) * y0 + 2 * (1 - cycle) * cycle * y1 + cycle * cycle * ty;
          if (cycle <= 0.02 || cycle >= 0.99) return null;
          return (
            <g key={gIdx} transform={`translate(${gx}, ${gy})`}>
              <circle r={11} fill={C.green} style={{ filter: svgGlow(C.green, 7) }} />
              <text y={4} textAnchor="middle" fontFamily={MONO} fontSize={12} fontWeight={900} fill="#041016">
                G
              </text>
            </g>
          );
        })}

        {/* Comparison Meter Bar */}
        <g transform="translate(540, 1265)" opacity={Math.max(0.25, sugarPop)}>
          <rect x={-360} y={-44} width={720} height={88} rx={16} fill="rgba(8, 16, 38, 0.9)" stroke={floodP > 0.3 ? C.red : C.green} strokeWidth={2.5} />
          <text x={-325} y={-8} fontFamily={MONO} fontSize={20} fontWeight={800} fill={C.green}>
            TUMOR GLUCOSE ABSORPTION
          </text>
          <rect x={-325} y={10} width={650} height={18} rx={9} fill="rgba(255,255,255,0.08)" />
          <rect x={-325} y={10} width={Math.max(40, (0.2 + 0.8 * floodP) * 650)} height={18} rx={9} fill={floodP > 0.4 ? C.red : C.green} />
        </g>
      </svg>
    </AbsoluteFill>
  );
};

// ===========================================================================
// BEAT 2: POSITRON DECAY + < 1 MM COLLISION ANNIHILATION
// ===========================================================================
const Beat2CellularAnnihilation: React.FC<{
  positronsAt: number;
  mmAt: number;
  slamsAt: number;
  bangAt: number;
  dur: number;
}> = ({ positronsAt, mmAt, slamsAt, bangAt, dur }) => {
  const frame = useCurrentFrame();
  const emitP = easeOutCubic((frame - positronsAt) / Math.max(24, mmAt - positronsAt));
  const bracketP = easeOutCubic((frame - mmAt) / 20);
  const travelP = easeInOutCubic((frame - slamsAt) / Math.max(20, bangAt - slamsAt));
  const bangP = clamp01((frame - bangAt) / Math.max(26, dur - bangAt));

  const isotopeX = 185;
  const cy = 830;
  const electronX = 835;
  const posX =
    frame < slamsAt
      ? interpolate(emitP, [0, 1], [isotopeX + 60, 415], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })
      : interpolate(travelP, [0, 1], [415, electronX - 24], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  const shake = frame >= bangAt ? Math.sin((frame - bangAt) * 1.9) * Math.exp(-(frame - bangAt) / 9) * 8 : 0;

  return (
    <AbsoluteFill>
      <TopTag
        text={
          frame >= bangAt
            ? "MATTER + ANTIMATTER ANNIHILATE!"
            : frame >= mmAt
              ? "LESS THAN 1 MILLIMETER"
              : "STEP 2: REAL POSITRONS"
        }
        sub={
          frame >= bangAt
            ? "INSTANT CONVERSION TO PURE ENERGY"
            : "¹⁸F DECAYS INTO AN ANTIMATTER ELECTRON"
        }
        color={frame >= bangAt ? C.gold : C.red}
      />

      <svg
        viewBox="0 0 1080 1920"
        style={{
          position: "absolute",
          inset: 0,
          width: 1080,
          height: 1920,
          transform: `translate(${shake.toFixed(1)}px, ${(shake * 0.5).toFixed(1)}px)`,
        }}
      >
        {/* Subtle cellular membrane boundary */}
        <ellipse
          cx={540}
          cy={cy}
          rx={445}
          ry={320}
          fill="rgba(255, 77, 94, 0.04)"
          stroke="rgba(255, 77, 94, 0.25)"
          strokeWidth={2.5}
          strokeDasharray="12 8"
        />
        <text x={540} y={555} textAnchor="middle" fontFamily={MONO} fontSize={22} fontWeight={800} fill={C.dim}>
          MICROSCOPIC ZOOM INSIDE TUMOR
        </text>

        {/* ¹⁸F Isotope atom on left */}
        <g transform={`translate(${isotopeX}, ${cy})`}>
          <circle r={66} fill="rgba(61, 255, 160, 0.12)" stroke={C.green} strokeWidth={3} />
          <text y={8} textAnchor="middle" fontFamily={MONO} fontSize={30} fontWeight={900} fill={C.green}>
            ¹⁸F
          </text>
          <text y={98} textAnchor="middle" fontFamily={MONO} fontSize={19} fontWeight={800} fill={C.dim}>
            DECAYING ATOM
          </text>
        </g>

        {/* < 1 MM Range Bracket */}
        {frame >= mmAt && frame < bangAt + 14 && (
          <g opacity={bracketP * (1 - bangP * 0.85)}>
            <line x1={415} y1={cy + 98} x2={electronX} y2={cy + 98} stroke={C.gold} strokeWidth={3} />
            <line x1={415} y1={cy + 82} x2={415} y2={cy + 114} stroke={C.gold} strokeWidth={3} />
            <line x1={electronX} y1={cy + 82} x2={electronX} y2={cy + 114} stroke={C.gold} strokeWidth={3} />
            <rect x={470} y={cy + 118} width={310} height={44} rx={10} fill="rgba(8, 16, 38, 0.92)" stroke={C.gold} strokeWidth={2} />
            <text x={625} y={cy + 147} textAnchor="middle" fontFamily={MONO} fontSize={22} fontWeight={900} fill={C.gold}>
              &lt; 1.0 MM TRAVEL
            </text>
          </g>
        )}

        {/* Positron track + Electron target until collision */}
        {frame < bangAt + 8 && (
          <>
            {frame >= positronsAt && (
              <line
                x1={isotopeX + 66}
                y1={cy}
                x2={posX}
                y2={cy}
                stroke={C.red}
                strokeWidth={5}
                strokeDasharray="10 7"
                opacity={Math.max(0.2, 1 - bangP)}
              />
            )}
            <ParticleOrb
              x={posX}
              y={cy}
              r={32}
              kind="positron"
              label="POSITRON (e⁺)"
              alpha={emitP * Math.max(0, 1 - bangP * 1.4)}
            />
            <ParticleOrb
              x={electronX}
              y={cy}
              r={32}
              kind="electron"
              label="ELECTRON (e⁻)"
              alpha={Math.max(0, 1 - bangP * 1.4)}
            />
          </>
        )}

        {/* Cellular Annihilation Explosion right at bangAt! */}
        {frame >= bangAt && (
          <g transform={`translate(${electronX}, ${cy})`}>
            <circle
              r={26 + bangP * 380}
              fill="none"
              stroke={C.gold}
              strokeWidth={10 * (1 - bangP * 0.65)}
              opacity={1 - bangP * 0.72}
              style={{ filter: svgGlow(C.gold, 14) }}
            />
            <circle
              r={18 + bangP * 260}
              fill="none"
              stroke={C.red}
              strokeWidth={7 * (1 - bangP * 0.6)}
              opacity={1 - bangP * 0.7}
            />
            <circle r={Math.max(12, 95 * (1 - bangP * 0.68))} fill={C.gold} opacity={0.85 * (1 - bangP * 0.5)} />
            <circle r={Math.max(8, 52 * (1 - bangP * 0.72))} fill="#ffffff" opacity={0.95 * (1 - bangP * 0.6)} />
            <GammaWave x1={0} y1={0} x2={-380} y2={-170} progress={Math.min(1, bangP * 1.4)} color={C.gold} amp={12} label="511 keV" />
            <GammaWave x1={0} y1={0} x2={220} y2={260} progress={Math.min(1, bangP * 1.4)} color={C.cyan} amp={12} label="511 keV" />
          </g>
        )}

        {frame >= bangAt && (
          <g opacity={clamp01((frame - bangAt) / 14)}>
            <rect x={165} y={1260} width={750} height={74} rx={18} fill="rgba(42, 10, 22, 0.92)" stroke={C.gold} strokeWidth={3} />
            <text x={540} y={1307} textAnchor="middle" fontFamily={MONO} fontSize={28} fontWeight={900} fill={C.gold}>
              e⁺ + e⁻ → 100% PURE GAMMA FLASH
            </text>
          </g>
        )}
      </svg>
    </AbsoluteFill>
  );
};

// ===========================================================================
// BEAT 3: CONSERVATION OF MOMENTUM -> TWO 511 keV PHOTONS AT 180 DEGREES
// ===========================================================================
const Beat3MomentumRays: React.FC<{
  p100At: number;
  twinAt: number;
  oppAt: number;
  dur: number;
}> = ({ p100At, twinAt, oppAt, dur }) => {
  const frame = useCurrentFrame();
  const cardIn = easeOutCubic((frame - p100At) / 24);
  const raysP = easeOutCubic((frame - twinAt) / Math.max(28, oppAt - twinAt + 12));
  const lockP = easeOutCubic((frame - oppAt) / 22);
  const waveRing = easeOutCubic((frame - twinAt) / Math.max(30, dur - twinAt));

  return (
    <AbsoluteFill>
      <TopTag
        text={frame >= oppAt ? "180° DEAD-OPPOSITE" : "CONSERVATION OF MOMENTUM"}
        sub="WHY TWO IDENTICAL 511 keV RAYS ARE MANDATORY"
        color={frame >= oppAt ? C.green : C.gold}
      />

      <svg viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0, width: 1080, height: 1920 }}>
        {/* Subtle wavefront ring */}
        <circle
          cx={540}
          cy={830}
          r={45 + waveRing * 420}
          fill="none"
          stroke={C.gold}
          strokeWidth={3}
          opacity={Math.max(0, 0.45 - waveRing * 0.45)}
        />

        {/* Enclosed E=mc^2 Card */}
        <g transform="translate(540, 610)" opacity={Math.max(0.25, cardIn)}>
          <rect x={-370} y={-95} width={740} height={190} rx={22} fill="rgba(8, 16, 40, 0.92)" stroke={C.gold} strokeWidth={3} style={{ filter: svgGlow(C.gold, 8) }} />
          <text y={-14} textAnchor="middle" fontFamily="Georgia, serif" fontSize={54} fontWeight={700} fill={C.white}>
            100% E = mc²
          </text>
          <line x1={-250} y1={22} x2={250} y2={22} stroke="rgba(255, 194, 77, 0.35)" strokeWidth={2} />
          <text y={68} textAnchor="middle" fontFamily={MONO} fontSize={26} fontWeight={800} fill={C.gold}>
            511 keV + 511 keV · BACK-TO-BACK
          </text>
        </g>

        {/* Central emission point + twin horizontal dead-opposite gamma waves */}
        <circle cx={540} cy={935} r={18} fill={C.gold} style={{ filter: svgGlow(C.gold, 12) }} />
        <GammaWave x1={540} y1={935} x2={90} y2={935} progress={raysP} color={C.cyan} amp={18} label="511 keV ← −p" />
        <GammaWave x1={540} y1={935} x2={990} y2={935} progress={raysP} color={C.gold} amp={18} label="+p → 511 keV" />

        {/* Left & Right Velocity Labels */}
        <g opacity={raysP}>
          <rect x={95} y={1025} width={340} height={58} rx={14} fill="rgba(6, 26, 48, 0.9)" stroke={C.cyan} strokeWidth={2.5} />
          <text x={265} y={1063} textAnchor="middle" fontFamily={MONO} fontSize={24} fontWeight={900} fill={C.cyan}>
            ← SPEED OF LIGHT (c)
          </text>
          <rect x={645} y={1025} width={340} height={58} rx={14} fill="rgba(42, 28, 10, 0.9)" stroke={C.gold} strokeWidth={2.5} />
          <text x={815} y={1063} textAnchor="middle" fontFamily={MONO} fontSize={24} fontWeight={900} fill={C.gold}>
            SPEED OF LIGHT (c) →
          </text>
        </g>

        {/* Momentum Cancel Verdict Pill */}
        {frame >= oppAt && (
          <g transform="translate(540, 1245)" opacity={lockP}>
            <rect x={-390} y={-44} width={780} height={88} rx={18} fill="rgba(8, 32, 34, 0.92)" stroke={C.green} strokeWidth={3} />
            <text y={10} textAnchor="middle" fontFamily={MONO} fontSize={27} fontWeight={900} fill={C.green}>
              (← −p) + (+p →) = NET MOMENTUM 0 ✓
            </text>
          </g>
        )}
      </svg>
    </AbsoluteFill>
  );
};

// ===========================================================================
// BEAT 4: 24-DETECTOR RING TRIANGULATION -> 3D TUMOR RECONSTRUCTION
// ===========================================================================
const Beat4DetectorTriangulation: React.FC<{
  linesAt: number;
  revealsAt: number;
  dur: number;
}> = ({ linesAt, revealsAt, dur }) => {
  const frame = useCurrentFrame();
  const ringIn = easeOutCubic(frame / 28);
  const scanSpin = interpolate(frame, [0, Math.max(30, dur)], [0, 360], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const revealP = easeOutCubic((frame - revealsAt) / 24);

  const cx = 540;
  const cy = 890;
  const ringR = 375;
  const stopR = 360;
  const tx = 568;
  const ty = 780;

  const chordAngles = [0.28, 1.05, 1.88, 2.52];
  const rayToRing = (ux: number, uy: number) => {
    const dx = tx - cx;
    const dy = ty - cy;
    const b = dx * ux + dy * uy;
    const c = dx * dx + dy * dy - stopR * stopR;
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
    const startF = Math.round((idx / chordAngles.length) * Math.max(24, linesAt));
    const waveProg = easeOutCubic((frame - startF) / 24);
    const lineProg = easeOutCubic((frame - (linesAt + idx * 9)) / 22);
    const ux = Math.cos(ang);
    const uy = Math.sin(ang);
    const pA = rayToRing(ux, uy);
    const pB = rayToRing(-ux, -uy);
    return {
      waveProg,
      lineProg,
      pA,
      pB,
      hitA: nearestDetectorIdx(pA.x, pA.y),
      hitB: nearestDetectorIdx(pB.x, pB.y),
      col: idx % 2 === 0 ? C.gold : C.cyan,
    };
  });

  return (
    <AbsoluteFill>
      <TopTag
        text={frame >= revealsAt ? "HIDDEN TUMOR REVEALED IN 3D" : "COINCIDENCE DETECTOR RING"}
        sub="INTERSECTING GAMMA LINES PINPOINT CANCER"
        color={frame >= revealsAt ? C.green : C.cyan}
      />

      <svg viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0, width: 1080, height: 1920 }}>
        {/* 24 PET Detectors */}
        {Array.from({ length: 24 }).map((_, i) => {
          const ang = (i / 24) * Math.PI * 2;
          const dx = cx + Math.cos(ang) * ringR;
          const dy = cy + Math.sin(ang) * ringR;
          let hitCol = "#102045";
          for (const c of chords) {
            if (c.waveProg > 0.82 && (c.hitA === i || c.hitB === i)) hitCol = c.col;
          }
          return (
            <rect
              key={i}
              x={dx - 20}
              y={dy - 11}
              width={40}
              height={22}
              rx={5}
              fill={hitCol}
              stroke={C.cyan}
              strokeWidth={1.8}
              opacity={ringIn}
              transform={`rotate(${(ang * 180) / Math.PI + 90}, ${dx}, ${dy})`}
            />
          );
        })}

        {/* 2D Human Body Silhouette centered in ring */}
        <g transform={`translate(${cx}, ${cy})`}>
          <HumanBodySilhouette scale={1.32} />
        </g>

        {/* Back-to-back Gamma Waves + Reconstructed Straight Chords */}
        {chords.map((c, idx) => (
          <g key={idx}>
            {c.waveProg > 0.02 && (
              <>
                <GammaWave x1={tx} y1={ty} x2={c.pA.x} y2={c.pA.y} progress={c.waveProg} color={C.gold} amp={9} alpha={1 - revealP * 0.35} />
                <GammaWave x1={tx} y1={ty} x2={c.pB.x} y2={c.pB.y} progress={c.waveProg} color={C.gold} amp={9} alpha={1 - revealP * 0.35} />
              </>
            )}
            {c.lineProg > 0.02 && (
              <line
                x1={c.pA.x}
                y1={c.pA.y}
                x2={interpolate(c.lineProg, [0, 1], [c.pA.x, c.pB.x], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })}
                y2={interpolate(c.lineProg, [0, 1], [c.pA.y, c.pB.y], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })}
                stroke={C.cyan}
                strokeWidth={3}
                strokeDasharray="9 7"
                opacity={0.85}
              />
            )}
          </g>
        ))}

        {/* Rotating 3D target lock reticle over chest tumor */}
        <g transform={`translate(${tx}, ${ty})`}>
          <circle r={24 + revealP * 14} fill="rgba(255, 77, 94, 0.32)" stroke={C.red} strokeWidth={3.5} style={{ filter: svgGlow(C.red, 12) }} />
          <g transform={`rotate(${scanSpin})`} opacity={0.45 + 0.55 * revealP}>
            <circle r={52} fill="none" stroke={C.green} strokeWidth={2.5} strokeDasharray="16 14" />
            <line x1={-66} y1={0} x2={-40} y2={0} stroke={C.green} strokeWidth={3} />
            <line x1={40} y1={0} x2={66} y2={0} stroke={C.green} strokeWidth={3} />
            <line x1={0} y1={-66} x2={0} y2={-40} stroke={C.green} strokeWidth={3} />
            <line x1={0} y1={40} x2={0} y2={66} stroke={C.green} strokeWidth={3} />
          </g>
        </g>

        {frame >= revealsAt && (
          <g transform="translate(540, 1360)" opacity={revealP}>
            <rect x={-370} y={-40} width={740} height={80} rx={18} fill="rgba(8, 32, 34, 0.94)" stroke={C.green} strokeWidth={3} />
            <text y={10} textAnchor="middle" fontFamily={MONO} fontSize={27} fontWeight={900} fill={C.green}>
              3D CROSSING LINES → TUMOR PINPOINTED ✓
            </text>
          </g>
        )}
      </svg>
    </AbsoluteFill>
  );
};

// ===========================================================================
// BEAT 5: FULL VIDEO YOUTUBE TITLE CARD CTA (antimatter-thumb-carter-2.png)
// ===========================================================================
const Beat5YouTubeTitleCard: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const pop = spring({ frame, fps, config: { damping: 14, stiffness: 120 } });
  const pulse = 1 + 0.03 * Math.sin(frame * 0.2);

  return (
    <AbsoluteFill>
      <div
        style={{
          position: "absolute",
          top: 145,
          left: 0,
          right: 0,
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
            fontSize: 27,
            color: C.gold,
            letterSpacing: 3.6,
          }}
        >
          FULL 18:40 VISUAL BREAKDOWN
        </div>
        <div
          style={{
            fontFamily: INTER,
            fontWeight: 900,
            fontSize: 48,
            color: C.white,
            marginTop: 10,
            lineHeight: 1.14,
            maxWidth: 940,
          }}
        >
          Why Antimatter Must Exist —
          <br />
          <span style={{ color: C.cyan }}>The Full Story on My Channel</span>
        </div>

        {/* Authentic YouTube Preview Card (antimatter-thumb-carter-2.png + Requested Title) */}
        <div
          style={{
            marginTop: 34,
            width: 920,
            borderRadius: 28,
            overflow: "hidden",
            background: "#ffffff",
            border: `4px solid ${C.gold}`,
            boxShadow: `${glow(C.gold, 22)}, 0 28px 72px rgba(0,0,0,0.92)`,
            transform: `scale(${0.88 + 0.12 * pop})`,
            textAlign: "left",
          }}
        >
          <div style={{ position: "relative", width: "100%", height: 517, background: "#000000" }}>
            <Img
              src={staticFile("antimatter/thumbnail-short-cta.png")}
              style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
            />
            <div
              style={{
                position: "absolute",
                right: 18,
                bottom: 18,
                padding: "7px 14px",
                borderRadius: 10,
                backgroundColor: "rgba(0, 0, 0, 0.88)",
                fontFamily: INTER,
                fontWeight: 800,
                fontSize: 25,
                color: "#ffffff",
                letterSpacing: 0.6,
              }}
            >
              18:40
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
              <div style={{ width: "32%", height: "100%", backgroundColor: "#e62429" }} />
            </div>
          </div>

          <div
            style={{
              padding: "22px 28px 24px 28px",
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
                  fontSize: 32,
                  lineHeight: 1.24,
                  color: "#0f0f0f",
                  letterSpacing: -0.3,
                }}
              >
                The Real Reason Antimatter Exists (Nobody Explains This)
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
            marginTop: 38,
            padding: "22px 54px",
            borderRadius: 50,
            background: C.gold,
            boxShadow: glow(C.gold, 16),
            fontFamily: INTER,
            fontWeight: 900,
            fontSize: 32,
            color: "#050a18",
            letterSpacing: 1,
            transform: `scale(${pulse})`,
          }}
        >
          VISIT CHANNEL FOR FULL VIDEO ↑
        </div>
      </div>
    </AbsoluteFill>
  );
};

// ===========================================================================
// MAIN 9:16 SHORT COMPOSITION: AntimatterShort
// ===========================================================================
export const AntimatterShort: React.FC = () => {
  const b1 = amShortCue("First, doctors");
  const b2 = amShortCue("Moments later");
  const b3 = amShortCue("To conserve momentum");
  const b4 = amShortCue("A ring of");
  const b5 = amShortCue("Want to know");
  const end = ANTIMATTER_SHORT_FRAMES;

  return (
    <AbsoluteFill>
      <VerticalSpaceBg />

      <BeatWrap from={0} to={b1}>
        <Beat0HookBody
          annihAt={Math.max(18, amShortCue("antimatter annihilation"))}
          cancerAt={Math.max(60, amShortCue("cancer"))}
          petAt={Math.max(120, amShortCue("hospital PET scan"))}
          dur={Math.max(60, b1)}
        />
      </BeatWrap>

      <BeatWrap from={b1} to={b2}>
        <Beat1SugarTrap
          sugarAt={Math.max(20, amShortCue("radioactive sugar") - b1)}
          fasterAt={Math.max(60, amShortCue("soaking up") - b1)}
          dur={Math.max(60, b2 - b1)}
        />
      </BeatWrap>

      <BeatWrap from={b2} to={b3}>
        <Beat2CellularAnnihilation
          positronsAt={Math.max(20, amShortCue("real positrons") - b2)}
          mmAt={Math.max(55, amShortCue("less than a millimeter") - b2)}
          slamsAt={Math.max(75, amShortCue("slams straight into") - b2)}
          bangAt={Math.max(100, amShortCue("and annihilates") - b2)}
          dur={Math.max(80, b3 - b2)}
        />
      </BeatWrap>

      <BeatWrap from={b3} to={b4}>
        <Beat3MomentumRays
          p100At={Math.max(16, amShortCue("one hundred percent") - b3)}
          twinAt={Math.max(40, amShortCue("two identical") - b3)}
          oppAt={Math.max(80, amShortCue("dead-opposite directions") - b3)}
          dur={Math.max(60, b4 - b3)}
        />
      </BeatWrap>

      <BeatWrap from={b4} to={b5}>
        <Beat4DetectorTriangulation
          linesAt={Math.max(45, amShortCue("Draw straight lines") - b4)}
          revealsAt={Math.max(85, amShortCue("reveals the hidden tumor") - b4)}
          dur={Math.max(80, b5 - b4)}
        />
      </BeatWrap>

      <BeatWrap from={b5} to={end}>
        <Beat5YouTubeTitleCard />
      </BeatWrap>

      <ShortSubtitleLayer />
      <Audio src={staticFile("antimatter/short-voiceover.wav")} />
      <Audio src={staticFile("antimatter/short-sfx.flac")} />
    </AbsoluteFill>
  );
};
