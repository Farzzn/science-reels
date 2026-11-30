// Standalone 9:16 Vertical 3D Science Explainer: "How We Made Sand Think" (~2:49, 1080x1920 @ 30fps)
// Single persistent realistic 3D <Stage3D> canvas for fast, stable WebGL rendering across all 8 Acts:
//  - Act 0: Quartz sand grain -> molten silicon -> crystal boule -> etched wafers -> EUV lens + die -> "HOW?"
//  - Act 1: Portrait cutaway 3D MOSFET (0V blocked -> +1V golden field through sapphire glass -> glowing bridge -> rapid switching)
//  - Act 2: All 4 major logic gates: NOT (inverter), AND (series), OR (parallel morph), XOR (disagreement core)
//  - Act 3: Combining gates -> 3D Half Adder (1+1=10 Carry & Sum) -> 8-bit stacked ALU core
//  - Act 4: Volatile amnesia -> Cross-Coupled SRAM Memory Loop (locked after disconnect) -> Addressed 8x8 RAM grid
//  - Act 5: Program (01 LOAD / 02 ADD / 03 STORE inside RAM) + Control Unit + vibrating Quartz Clock
//  - Act 6: Live 3D CPU Execution Cycle — FETCH -> DECODE -> EXECUTE -> STORE -> High-speed repeat
//  - Act 7: Return to the grain of sand + clean cinema title finale (standalone, zero channel plug)
import React, { useMemo } from "react";
import {
  AbsoluteFill,
  Audio,
  Sequence,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import {
  CanvasTexture,
  Color,
  ConeGeometry,
  CylinderGeometry,
  Group,
  InstancedMesh,
  LatheGeometry,
  Matrix4,
  Mesh,
  MeshBasicMaterial,
  MeshPhysicalMaterial,
  MeshStandardMaterial,
  OctahedronGeometry,
  PointLight,
  SRGBColorSpace,
  SphereGeometry,
  TorusGeometry,
  Vector2,
  Vector3,
} from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import shortData from "../../public/sandtothink/short-words.json";
import { C, FPS, glow, INTER, MONO } from "../FiveHundredMileEmail/theme";
import { aim, orbit, rig, shake } from "../kit/motion/camera";
import { Stage3D } from "./Stage3D";
import { ChapterFade } from "./hud";
import { buildMosfetRig } from "./mosfet";
import {
  PAL,
  buildCopperTrace,
  buildGroundedStage,
  buildQuartzGrain,
  clamp01,
  easeInOut,
  easeOut,
  makeBrushedMetalTextures,
  makeCopperMaterial,
  makeMoltenTexture,
  makeSiliconMirrorMaterial,
  makeWaferDieGridTextures,
  mix,
  mulberry32,
  seg,
} from "./pbr";

type ShortWord = { w: string; k: string; s: number; e: number };
const SHORT_WORDS = shortData.words as ShortWord[];

// 166.49s voiceover + 2.5s visual finale hold = ~169.0s (~2:49, strictly < 3:00 Shorts/Reels cap!)
export const SAND_TO_THINK_SHORT_FRAMES = Math.ceil((shortData.duration + 2.5) * FPS);

const norm = (s: string) =>
  s
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[’']/g, "'")
    .replace(/[^a-z0-9']/g, "");

export const scue = (phrase: string, offsetSec = 0): number => {
  const target = norm(phrase);
  for (let i = 0; i < SHORT_WORDS.length; i++) {
    let acc = "";
    for (let j = i; j < SHORT_WORDS.length && acc.length < target.length; j++) {
      acc += norm(SHORT_WORDS[j].w);
      if (acc === target) return Math.round((SHORT_WORDS[i].s + offsetSec) * FPS);
      if (!target.startsWith(acc)) break;
    }
  }
  return -1;
};

// Crisp deterministic microchip laser-silkscreen texture painted directly onto 3D IC top plates!
const makeSilkscreenTex = (
  title: string,
  sub: string,
  accentHex: string,
  lines?: string[],
): CanvasTexture => {
  const c = document.createElement("canvas");
  c.width = 512;
  c.height = 512;
  const ctx = c.getContext("2d")!;

  ctx.fillStyle = "#101a2e";
  ctx.fillRect(0, 0, 512, 512);

  // Subtle etched border frame
  ctx.strokeStyle = accentHex;
  ctx.lineWidth = 8;
  ctx.strokeRect(20, 20, 472, 472);

  // Corner pin-1 orientation dot
  ctx.fillStyle = accentHex;
  ctx.beginPath();
  ctx.arc(54, 54, 12, 0, Math.PI * 2);
  ctx.fill();

  ctx.textAlign = "center";
  ctx.textBaseline = "middle";

  if (lines && lines.length > 0) {
    ctx.fillStyle = accentHex;
    ctx.font = "900 46px monospace";
    ctx.fillText(title, 256, 98);

    ctx.font = "800 38px monospace";
    for (let i = 0; i < lines.length; i++) {
      const y = 196 + i * 90;
      ctx.fillStyle = "rgba(52, 236, 255, 0.12)";
      ctx.fillRect(54, y - 32, 404, 64);
      ctx.strokeStyle = "rgba(52, 236, 255, 0.45)";
      ctx.lineWidth = 3;
      ctx.strokeRect(54, y - 32, 404, 64);
      ctx.fillStyle = "#eef6ff";
      ctx.fillText(lines[i], 256, y);
    }
  } else {
    ctx.fillStyle = "#f4f8ff";
    ctx.font = title.length > 8 ? "900 58px monospace" : "900 92px monospace";
    ctx.fillText(title, 256, sub ? 218 : 256);

    if (sub) {
      ctx.fillStyle = accentHex;
      ctx.font = "800 40px monospace";
      ctx.fillText(sub, 256, 320);
    }
  }

  const tex = new CanvasTexture(c);
  tex.colorSpace = SRGBColorSpace;
  return tex;
};

// ===========================================================================
// 1. WORD-SYNCED BURNED-IN CAPTIONS (9:16 SHORTS & REELS SAFE ZONE)
// ===========================================================================
const KEYWORD_SET = new Set([
  "sand",
  "melt",
  "crystal",
  "invisible",
  "light",
  "think",
  "how",
  "billions",
  "transistors",
  "zero",
  "electrons",
  "electric",
  "field",
  "glass",
  "bridge",
  "one",
  "logic",
  "gates",
  "not",
  "and",
  "or",
  "xor",
  "disagree",
  "math",
  "half",
  "adder",
  "carry",
  "two",
  "alu",
  "memory",
  "lock",
  "ram",
  "program",
  "instructions",
  "load",
  "add",
  "store",
  "control",
  "unit",
  "quartz",
  "fetch",
  "decode",
  "execute",
  "registers",
  "ai",
]);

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
    if (cur.length) {
      out.push({ words: cur, s: cur[0].s, e: cur[cur.length - 1].e });
    }
    return out;
  }, []);

  const activeChunk = useMemo(() => {
    for (let i = 0; i < chunks.length; i++) {
      const nextS = i + 1 < chunks.length ? chunks[i + 1].s : 999;
      if (t >= chunks[i].s - 0.08 && t < nextS) return chunks[i];
    }
    return chunks[chunks.length - 1];
  }, [chunks, t]);

  if (!activeChunk || t > shortData.duration + 0.35) return null;

  const tailFade =
    t > shortData.duration
      ? clamp01(1 - (t - shortData.duration) / 0.35)
      : 1;

  return (
    <AbsoluteFill
      style={{
        pointerEvents: "none",
        justifyContent: "flex-end",
        alignItems: "center",
        paddingBottom: 235,
        paddingLeft: 56,
        paddingRight: 56,
        opacity: tailFade,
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
          background: "rgba(5, 10, 24, 0.84)",
          border: "1.5px solid rgba(62, 224, 255, 0.28)",
          borderRadius: 24,
          padding: "16px 32px",
          maxWidth: 940,
          textAlign: "center",
          boxShadow: "0 14px 42px rgba(0, 0, 0, 0.82)",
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
                fontSize: 46,
                lineHeight: 1.24,
                color: col,
                letterSpacing: 0.4,
                transform: isCurrent ? "scale(1.06)" : "scale(1)",
                display: "inline-block",
                textShadow: isCurrent
                  ? glow(C.gold, 12)
                  : "0 4px 16px rgba(0, 0, 0, 0.95)",
              }}
            >
              {w.w}
            </span>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};

// ===========================================================================
// 2. COMPACT VERTICAL TOP LABEL & BINARY STATUS PILL (SAFE ZONE: TOP 132px)
// ===========================================================================
const ShortTopHud: React.FC<{
  tag: string;
  accent: string;
  badges?: { label: string; value: string; active: boolean; tone?: "cyan" | "gold" | "red" }[];
  from: number;
  to: number;
}> = ({ tag, accent, badges, from, to }) => {
  const frame = useCurrentFrame();
  if (frame < from || frame > to) return null;
  const fadeIn = easeOut((frame - from) / 10);
  const fadeOut = clamp01((to - frame) / 10);
  const opacity = Math.min(fadeIn, fadeOut);

  return (
    <div
      style={{
        position: "absolute",
        top: 132,
        left: 0,
        right: 0,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: 14,
        pointerEvents: "none",
        opacity,
        transform: `translateY(${(1 - fadeIn) * 14}px)`,
      }}
    >
      <div
        style={{
          display: "inline-flex",
          alignItems: "center",
          gap: 14,
          padding: "12px 28px",
          borderRadius: 999,
          backgroundColor: "rgba(5, 10, 22, 0.82)",
          border: `1.5px solid ${accent}88`,
          boxShadow: `0 12px 32px rgba(0, 0, 0, 0.65), ${glow(accent, 10)}`,
        }}
      >
        <div
          style={{
            width: 11,
            height: 11,
            borderRadius: "50%",
            backgroundColor: accent,
            boxShadow: glow(accent, 8),
          }}
        />
        <span
          style={{
            fontFamily: MONO,
            fontWeight: 800,
            fontSize: 27,
            letterSpacing: 2.8,
            color: C.white,
            textTransform: "uppercase",
          }}
        >
          {tag}
        </span>
      </div>

      {badges && badges.length > 0 && (
        <div
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 18,
            padding: "11px 24px",
            borderRadius: 16,
            backgroundColor: "rgba(5, 10, 22, 0.84)",
            border: "1.5px solid rgba(110, 165, 255, 0.3)",
            boxShadow: "0 12px 34px rgba(0, 0, 0, 0.72)",
          }}
        >
          {badges.map((b, idx) => {
            const toneCol =
              b.tone === "gold"
                ? C.gold
                : b.tone === "red"
                  ? C.red
                  : C.cyan;
            return (
              <div
                key={idx}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 9,
                }}
              >
                <span
                  style={{
                    fontFamily: MONO,
                    fontWeight: 700,
                    fontSize: 21,
                    color: "#b8c7e8",
                    letterSpacing: 1.2,
                  }}
                >
                  {b.label}
                </span>
                <span
                  style={{
                    fontFamily: MONO,
                    fontWeight: 900,
                    fontSize: 25,
                    padding: "4px 13px",
                    borderRadius: 8,
                    color: b.active ? "#040814" : C.white,
                    backgroundColor: b.active
                      ? toneCol
                      : "rgba(255, 77, 94, 0.22)",
                    border: `1.5px solid ${b.active ? toneCol : C.red}`,
                    boxShadow: b.active ? glow(toneCol, 10) : "none",
                  }}
                >
                  {b.value}
                </span>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

// ===========================================================================
// 3. PORTRAIT-CENTERED 9:16 KINETIC PUNCH SLAM (1080x1920 SYMMETRICAL)
// ===========================================================================
const ShortKineticPunch: React.FC<{ word: string; sub: string; color: string }> = ({
  word,
  sub,
  color,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const pop = spring({
    frame,
    fps,
    config: { damping: 12, stiffness: 220, mass: 0.6 },
  });
  const ringR = 140 + easeOut(frame / 18) * 320;
  const ringOp = clamp01(1 - frame / 22) * 0.55;

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "rgba(4, 8, 18, 0.74)",
        justifyContent: "center",
        alignItems: "center",
        pointerEvents: "none",
      }}
    >
      <svg
        width={1080}
        height={1920}
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", inset: 0 }}
      >
        <circle
          cx={540}
          cy={960}
          r={ringR}
          fill="none"
          stroke={color}
          strokeWidth={3}
          opacity={ringOp}
        />
        <line
          x1={110}
          y1={960}
          x2={970}
          y2={960}
          stroke={color}
          strokeWidth={1.5}
          opacity={ringOp * 0.6}
        />
      </svg>
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          transform: `scale(${(0.7 + 0.3 * pop).toFixed(4)})`,
        }}
      >
        <div
          style={{
            fontFamily: INTER,
            fontWeight: 900,
            fontSize: 178,
            letterSpacing: -3,
            color: C.white,
            lineHeight: 1,
            textShadow: `${glow(color, 26)}, 0 12px 36px rgba(0, 0, 0, 0.92)`,
          }}
        >
          {word}
        </div>
        <div
          style={{
            marginTop: 22,
            display: "flex",
            alignItems: "center",
            gap: 20,
          }}
        >
          <div style={{ width: 54, height: 2, backgroundColor: color, opacity: 0.75 }} />
          <div
            style={{
              fontFamily: MONO,
              fontWeight: 800,
              fontSize: 28,
              letterSpacing: 6,
              color,
              textTransform: "uppercase",
            }}
          >
            {sub}
          </div>
          <div style={{ width: 54, height: 2, backgroundColor: color, opacity: 0.75 }} />
        </div>
      </div>
    </AbsoluteFill>
  );
};

// ===========================================================================
// 4. STANDALONE CINEMA FINALE STAMP (CLEAN, ZERO CHANNEL PLUG!)
// ===========================================================================
const ShortFinaleTitle: React.FC<{ startFrame: number }> = ({ startFrame }) => {
  const frame = useCurrentFrame();
  const local = frame - startFrame;
  if (local < 0) return null;
  const op = easeOut(local / 22);
  const slide = (1 - op) * 20;

  return (
    <div
      style={{
        position: "absolute",
        top: 178,
        left: 0,
        right: 0,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        textAlign: "center",
        pointerEvents: "none",
        opacity: op,
        transform: `translateY(${slide.toFixed(1)}px)`,
      }}
    >
      <div
        style={{
          fontFamily: MONO,
          fontWeight: 800,
          fontSize: 22,
          letterSpacing: 4.5,
          color: C.gold,
          textTransform: "uppercase",
        }}
      >
        SAND · SILICON · LOGIC · MEMORY · CPU
      </div>
      <div
        style={{
          marginTop: 14,
          fontFamily: INTER,
          fontWeight: 900,
          fontSize: 62,
          lineHeight: 1.08,
          color: C.white,
          textShadow: `${glow(C.cyan, 16)}, 0 10px 30px rgba(0, 0, 0, 0.94)`,
        }}
      >
        How We Made <span style={{ color: C.cyan }}>Sand Think</span>
      </div>
      <div
        style={{
          marginTop: 16,
          width: 220,
          height: 4,
          borderRadius: 4,
          background: `linear-gradient(90deg, transparent, ${C.gold}, transparent)`,
        }}
      />
    </div>
  );
};

// ===========================================================================
// 5. MAIN 9:16 STANDALONE 3D EXPLAINER COMPOSITION: SandToThinkShort
// ===========================================================================
export const SandToThinkShort: React.FC = () => {
  const frame = useCurrentFrame();

  // Exact Whisper phrase-anchored beat timings across all 8 Acts
  // Act 0: Sand -> Silicon -> EUV -> HOW?
  const fMelt = scue("Melt it");
  const fCrystal = scue("flawless crystal");
  const fSlice = scue("slice it");
  const fCarve = scue("carve it");
  const fThink = scue("learns to think");
  const fHow = scue("How");

  // Act 1: MOSFET Transistor
  const fInside = scue("Inside sit");
  const fZeroV = scue("Zero volts");
  const fAddCharge = scue("Add a tiny");
  const fField = scue("electric field");
  const fBridge = scue("opening a glowing bridge");
  const fDigOne = scue("digital one");
  const fZeroMoving = scue("Zero moving parts");

  // Act 2: All Major Logic Gates (NOT, AND, OR, XOR)
  const fWireGates = scue("Now wire transistors");
  const fNotZero = scue("zero becomes one");
  const fNotOne = scue("one becomes zero");
  const fAndStart = scue("Wire two in series");
  const fBothOpen = scue("both must");
  const fAndGate = scue("an AND gate");
  const fSlidePar = scue("Slide them parallel");
  const fEither = scue("either works");
  const fOrGate = scue("an OR gate");
  const fXorStart = scue("Combine them to reject");
  const fXorGate = scue("an XOR gate");
  const fDisagree = scue("inputs disagree");

  // Act 3: Half Adder -> 8-Bit ALU
  const fHalfAdder = scue("Now combine just");
  const fFeedOne = scue("Feed in one plus");
  const fCarryBit = scue("carry bit of one");
  const fChainAlu = scue("Chain dozens together");
  const fAluWord = scue("the ALU");

  // Act 4: Memory (Amnesia -> SRAM Loop -> RAM Grid)
  const fForgets = scue("But math is useless");
  const fDropVolt = scue("instant voltage drops");
  const fLoopTwo = scue("So loop two");
  const fPulseOne = scue("Pulse a one");
  const fDisconnect = scue("disconnect the input");
  const fLock = scue("lock each other");
  const fStackRam = scue("Stack millions");
  const fAddrRam = scue("address in RAM");

  // Act 5 & Act 6: Program -> Control Unit + Quartz Clock -> FETCH / DECODE / EXECUTE / STORE
  const fProgram = scue("Now store a list");
  const fLoadNum = scue("load a number");
  const fAddAnoth = scue("add another");
  const fStoreRes = scue("store the result");
  const fControlUnit = scue("What runs that program");
  const fQuartzClk = scue("vibrating quartz crystal");
  const fWatchCycle = scue("Watch one heartbeat");
  const fFetch = scue("First, FETCH");
  const fDecode = scue("Second, DECODE");
  const fExecute = scue("Third, EXECUTE");
  const fCompute = scue("computes the answer");
  const fWriteBack = scue("writes it back");
  const fRepeat = scue("Repeat that cycle");

  // Act 7: Return to Sand Finale
  const fHumbleSand = scue("humble grain of sand");
  const fFinalLine = scue("That is how");
  const end = SAND_TO_THINK_SHORT_FRAMES;

  const build = useMemo(() => {
    return (_gl: unknown, envMap: import("three").Texture) => {
      const root = new Group();
      const stage = buildGroundedStage(envMap, "die", 0);
      root.add(stage.group);

      const metalTex = makeBrushedMetalTextures(910);
      const moltenTex = makeMoltenTexture(912);
      const waferTex = makeWaferDieGridTextures(914);
      const rand = mulberry32(917);

      const heroLight = new PointLight(PAL.signalHigh, 2.2, 24, 1.7);
      heroLight.position.set(0, 4.0, 2.4);
      root.add(heroLight);

      // Shared glowing 3D cylindrical indicator beacon pad
      const makeBeacon = (pos: [number, number, number], r = 0.56) => {
        const g = new Group();
        g.position.set(pos[0], pos[1], pos[2]);
        const ring = new Mesh(
          new CylinderGeometry(r + 0.1, r + 0.14, 0.24, 32),
          new MeshPhysicalMaterial({
            color: new Color("#1c2538"),
            metalness: 0.82,
            roughness: 0.24,
            envMap,
          }),
        );
        ring.position.y = 0.12;
        const lensMat = new MeshStandardMaterial({
          color: new Color("#202d44"),
          emissive: new Color(PAL.signalHigh),
          emissiveIntensity: 0,
          roughness: 0.16,
          metalness: 0.2,
        });
        const lens = new Mesh(new CylinderGeometry(r, r, 0.28, 32), lensMat);
        lens.position.y = 0.16;
        g.add(ring, lens);
        const setLit = (v: number, hex = PAL.signalHigh) => {
          lensMat.emissive.set(hex);
          lensMat.emissiveIntensity = v * 1.15;
          lensMat.color.set(v > 0.35 ? hex : "#1b2436");
        };
        return { group: g, setLit };
      };

      // Shared helper for a sleek 3D silkscreened microchip module block
      const makeIcBlock = (
        w: number,
        h: number,
        d: number,
        title: string,
        sub: string,
        accentHex: string,
        lines?: string[],
      ) => {
        const g = new Group();
        const bodyMat = new MeshPhysicalMaterial({
          color: new Color("#142038"),
          roughness: 0.3,
          metalness: 0.52,
          roughnessMap: metalTex.roughMap,
          clearcoat: 0.45,
          envMap,
          envMapIntensity: 1.15,
        });
        const body = new Mesh(new RoundedBoxGeometry(w, h, d, 3, 0.05), bodyMat);
        body.position.y = h * 0.5;
        body.castShadow = true;
        body.receiveShadow = true;
        g.add(body);

        const trimMat = new MeshStandardMaterial({
          color: new Color(accentHex),
          emissive: new Color(accentHex),
          emissiveIntensity: 0.25,
          roughness: 0.25,
          metalness: 0.7,
        });
        const trim = new Mesh(
          new RoundedBoxGeometry(w + 0.06, 0.06, d + 0.06, 2, 0.015),
          trimMat,
        );
        trim.position.y = h - 0.04;
        g.add(trim);

        const tex = makeSilkscreenTex(title, sub, accentHex, lines);
        const capMat = new MeshStandardMaterial({
          map: tex,
          emissiveMap: tex,
          emissive: new Color("#ffffff"),
          emissiveIntensity: 0.42,
          roughness: 0.28,
          metalness: 0.15,
        });
        const cap = new Mesh(new RoundedBoxGeometry(w * 0.9, 0.03, d * 0.9, 1, 0.005), capMat);
        cap.position.y = h + 0.01;
        g.add(cap);

        const setGlow = (v: number, hex = accentHex) => {
          const k = clamp01(v);
          trimMat.emissive.set(hex);
          trimMat.emissiveIntensity = 0.22 + k * 1.15;
          capMat.emissiveIntensity = 0.38 + k * 0.52;
        };
        return { group: g, setGlow, bodyMat };
      };

      // =====================================================================
      // STAGE 0 (Act 0 & Act 7 Finale): Sand Grain -> Molten -> Crystal -> Wafers -> EUV Die
      // =====================================================================
      const stage0 = new Group();
      const plinth = new Mesh(
        new RoundedBoxGeometry(4.4, 0.24, 4.4, 3, 0.04),
        new MeshPhysicalMaterial({
          color: new Color("#111726"),
          roughness: 0.36,
          metalness: 0.35,
          roughnessMap: metalTex.roughMap,
          clearcoat: 0.35,
          clearcoatRoughness: 0.28,
          envMap,
          envMapIntensity: 0.9,
        }),
      );
      plinth.position.set(0, 0.12, 0);
      plinth.receiveShadow = true;
      plinth.castShadow = true;
      stage0.add(plinth);

      const stageRing = new Mesh(
        new TorusGeometry(1.75, 0.032, 12, 64).rotateX(Math.PI / 2),
        makeCopperMaterial(envMap, metalTex.roughMap, false),
      );
      stageRing.position.set(0, 0.245, 0);
      stage0.add(stageRing);

      const grain = buildQuartzGrain(envMap, 19, 1.15);
      grain.group.position.set(0, 0.72, 0);
      stage0.add(grain.group);

      const speckGeo = new SphereGeometry(0.036, 8, 6);
      const speckMat = new MeshPhysicalMaterial({
        color: new Color("#d9b47e"),
        roughness: 0.35,
        metalness: 0.05,
        envMap,
      });
      const specks = new InstancedMesh(speckGeo, speckMat, 55);
      const m4 = new Matrix4();
      for (let i = 0; i < 55; i++) {
        const ang = rand() * Math.PI * 2;
        const rad = 0.72 + rand() * 1.15;
        const sc = 0.4 + rand() * 1.05;
        m4.makeScale(sc * 1.2, sc * 0.65, sc);
        m4.setPosition(Math.cos(ang) * rad, 0.255, Math.sin(ang) * rad);
        specks.setMatrixAt(i, m4);
      }
      specks.instanceMatrix.needsUpdate = true;
      stage0.add(specks);

      const moltenMat = new MeshStandardMaterial({
        color: new Color("#ff5b0f"),
        emissive: new Color("#ff7b1c"),
        emissiveMap: moltenTex,
        emissiveIntensity: 3.1,
        roughness: 0.14,
        metalness: 0.25,
      });
      const moltenPool = new Mesh(new CylinderGeometry(1.12, 1.26, 0.16, 48), moltenMat);
      moltenPool.position.set(0, 0.26, 0);
      moltenPool.visible = false;
      stage0.add(moltenPool);

      const ingotProfile: Vector2[] = [
        new Vector2(0.01, 0),
        new Vector2(0.62, 0.08),
        new Vector2(0.68, 0.28),
        new Vector2(0.68, 2.35),
        new Vector2(0.56, 2.65),
        new Vector2(0.18, 2.95),
        new Vector2(0.045, 3.15),
        new Vector2(0.045, 3.85),
      ];
      const ingot = new Mesh(
        new LatheGeometry(ingotProfile, 64),
        makeSiliconMirrorMaterial(envMap, metalTex.roughMap),
      );
      ingot.position.set(0, 0.28, 0);
      ingot.castShadow = true;
      ingot.receiveShadow = true;
      ingot.visible = false;
      stage0.add(ingot);

      const waferGroup = new Group();
      const waferMat = new MeshPhysicalMaterial({
        color: new Color("#b8d0f2"),
        map: waferTex.map,
        emissive: new Color("#3c78b8"),
        emissiveMap: waferTex.map,
        emissiveIntensity: 0.55,
        bumpMap: waferTex.bumpMap,
        bumpScale: 0.012,
        metalness: 0.72,
        roughness: 0.16,
        clearcoat: 1.0,
        clearcoatRoughness: 0.06,
        iridescence: 0.95,
        iridescenceIOR: 1.85,
        iridescenceThicknessMinimum: 180,
        iridescenceThicknessMaximum: 560,
        envMap,
        envMapIntensity: 2.1,
      });
      const wafers: Mesh[] = [];
      for (let i = 0; i < 7; i++) {
        const w = new Mesh(new CylinderGeometry(1.12, 1.12, 0.045, 64), waferMat);
        w.castShadow = true;
        w.receiveShadow = true;
        waferGroup.add(w);
        wafers.push(w);
      }
      waferGroup.visible = false;
      stage0.add(waferGroup);

      const euvGroup = new Group();
      const euvMat = new MeshBasicMaterial({
        color: new Color("#a673ff"),
        transparent: true,
        opacity: 0.34,
        side: 2,
        depthWrite: false,
      });
      const euvCone = new Mesh(new ConeGeometry(1.18, 3.3, 40, 1, true), euvMat);
      euvCone.position.set(0, 2.02, 0);
      const euvLensBody = new Mesh(
        new CylinderGeometry(0.46, 0.34, 0.38, 32),
        new MeshPhysicalMaterial({
          color: new Color("#1a2234"),
          metalness: 0.88,
          roughness: 0.24,
          envMap,
        }),
      );
      euvLensBody.position.set(0, 3.74, 0);
      const euvLensGlow = new Mesh(
        new CylinderGeometry(0.24, 0.24, 0.08, 24),
        new MeshStandardMaterial({
          color: new Color("#d8c2ff"),
          emissive: new Color("#a673ff"),
          emissiveIntensity: 2.2,
          roughness: 0.15,
        }),
      );
      euvLensGlow.position.set(0, 3.54, 0);
      euvGroup.add(euvCone, euvLensBody, euvLensGlow);
      euvGroup.visible = false;
      stage0.add(euvGroup);

      const cityGroup = new Group();
      cityGroup.position.set(0, 0.32, 0);
      const dieSlab = new Mesh(
        new RoundedBoxGeometry(3.4, 0.16, 3.4, 3, 0.03),
        new MeshPhysicalMaterial({
          color: new Color("#111b30"),
          roughness: 0.22,
          metalness: 0.72,
          clearcoat: 0.85,
          envMap,
          envMapIntensity: 1.4,
        }),
      );
      dieSlab.receiveShadow = true;
      cityGroup.add(dieSlab);

      const gridN = 12;
      const totalCells = gridN * gridN;
      const cellGeo = new RoundedBoxGeometry(0.18, 0.14, 0.18, 2, 0.02);
      const cellMat = new MeshStandardMaterial({
        color: new Color("#ffffff"),
        emissive: new Color("#000000"),
        roughness: 0.22,
        metalness: 0.18,
      });
      const cityCells = new InstancedMesh(cellGeo, cellMat, totalCells);
      const cellCols = [
        new Color("#34ecff"),
        new Color("#ffc442"),
        new Color("#ff4d63"),
        new Color("#36ff98"),
        new Color("#4c8dff"),
      ];
      const darkCellCol = new Color("#121c30");
      cityGroup.add(cityCells);
      cityGroup.visible = false;
      stage0.add(cityGroup);
      root.add(stage0);

      // =====================================================================
      // STAGE 1 (Act 1): Portrait Cutaway 3D MOSFET Transistor + Amber Holes
      // =====================================================================
      const stage1 = new Group();
      const heroMosfet = buildMosfetRig(envMap, metalTex.roughMap, {
        scale: 1.0,
        seed: 202,
        withLight: true,
        electronCount: 44,
      });
      stage1.add(heroMosfet.group);

      const mSrcRail = buildCopperTrace([-4.2, 1.48, 0], [-1.55, 1.48, 0], 0.26, 0.16, envMap, metalTex.roughMap);
      const mDrnRail = buildCopperTrace([1.55, 1.48, 0], [4.2, 1.48, 0], 0.26, 0.16, envMap, metalTex.roughMap);
      const mGateRail = buildCopperTrace([0, 2.15, -3.2], [0, 2.15, -0.58], 0.22, 0.14, envMap, metalTex.roughMap);
      const mSrcDrop = new Mesh(
        new CylinderGeometry(0.14, 0.16, 1.48, 16),
        makeCopperMaterial(envMap, metalTex.roughMap, false),
      );
      mSrcDrop.position.set(-4.2, 0.74, 0);
      const mDrnDrop = new Mesh(
        new CylinderGeometry(0.14, 0.16, 1.48, 16),
        makeCopperMaterial(envMap, metalTex.roughMap, false),
      );
      mDrnDrop.position.set(4.2, 0.74, 0);
      stage1.add(mSrcRail.mesh, mDrnRail.mesh, mGateRail.mesh, mSrcDrop, mDrnDrop);

      const holeCount = 22;
      const holeMat = new MeshStandardMaterial({
        color: new Color(PAL.holeAmber),
        emissive: new Color(PAL.holeAmber),
        emissiveIntensity: 1.15,
        roughness: 0.25,
      });
      const holes = new InstancedMesh(new SphereGeometry(0.068, 10, 8), holeMat, holeCount);
      holes.renderOrder = 3;
      const holeSeeds = Array.from({ length: holeCount }, () => ({
        x: (rand() - 0.5) * 1.45,
        yBase: 0.78 + (rand() - 0.5) * 0.26,
        z: 1.09 + (rand() - 0.5) * 0.06,
      }));
      stage1.add(holes);
      stage1.visible = false;
      root.add(stage1);

      // =====================================================================
      // STAGE 2 (Act 2): ALL 4 MAJOR LOGIC GATES (2A NOT, 2B/2C AND->OR, 2D XOR)
      // =====================================================================
      const stage2 = new Group();

      // ---- 2A: Vertical 3D NOT Gate (Inverter) ----
      const subNot = new Group();
      const notMosfet = buildMosfetRig(envMap, metalTex.roughMap, {
        scale: 0.72,
        seed: 303,
        withLight: true,
        electronCount: 28,
      });
      notMosfet.group.rotation.y = -Math.PI / 2;
      notMosfet.group.position.set(0, 0, 0.72);
      subNot.add(notMosfet.group);

      const notVdd = buildCopperTrace([-2.2, 1.24, -2.55], [2.2, 1.24, -2.55], 0.3, 0.18, envMap, metalTex.roughMap);
      const notPullUp = buildCopperTrace([0, 1.24, -2.5], [0, 1.24, -0.4], 0.13, 0.12, envMap, metalTex.roughMap);
      const notResBody = new Mesh(
        new RoundedBoxGeometry(0.34, 0.26, 0.72, 2, 0.04),
        new MeshPhysicalMaterial({ color: new Color("#3a4b68"), roughness: 0.35, metalness: 0.45, envMap }),
      );
      notResBody.position.set(0, 1.26, -1.48);
      const notOutArm = buildCopperTrace([0, 1.24, -0.4], [2.35, 1.24, -0.4], 0.26, 0.15, envMap, metalTex.roughMap);
      const notGateIn = buildCopperTrace([-2.6, 1.56, 0.72], [0.42, 1.56, 0.72], 0.2, 0.13, envMap, metalTex.roughMap);
      const notGndDrain = buildCopperTrace([0, 1.24, 1.84], [0, 0.28, 3.0], 0.32, 0.16, envMap, metalTex.roughMap);
      const notGndSink = new Mesh(
        new CylinderGeometry(0.82, 0.94, 0.2, 32),
        new MeshStandardMaterial({ color: new Color("#090b12"), roughness: 0.7, metalness: 0.3 }),
      );
      notGndSink.position.set(0, 0.1, 3.12);
      const notBeacon = makeBeacon([2.35, 0, -0.4], 0.56);
      const notOutDropMat = makeCopperMaterial(envMap, metalTex.roughMap, true);
      const notOutDrop = new Mesh(new CylinderGeometry(0.13, 0.15, 1.08, 16), notOutDropMat);
      notOutDrop.position.set(2.35, 0.7, -0.4);
      subNot.add(
        notVdd.mesh,
        notPullUp.mesh,
        notResBody,
        notOutArm.mesh,
        notOutDrop,
        notGateIn.mesh,
        notGndDrain.mesh,
        notGndSink,
        notBeacon.group,
      );
      stage2.add(subNot);

      // ---- 2B & 2C: Portrait Vertical Highway AND (Series) -> OR (Parallel) ----
      const subAndOr = new Group();
      const gateT1 = buildMosfetRig(envMap, metalTex.roughMap, {
        scale: 0.62,
        seed: 304,
        withLight: true,
        electronCount: 28,
      });
      const gateT2 = buildMosfetRig(envMap, metalTex.roughMap, {
        scale: 0.62,
        seed: 305,
        withLight: true,
        electronCount: 28,
      });
      gateT1.group.rotation.y = -Math.PI / 2;
      gateT2.group.rotation.y = -Math.PI / 2;
      subAndOr.add(gateT1.group, gateT2.group);

      const beaconAndOr = makeBeacon([0, 0, 4.15], 0.62);
      const bAndOrDropMat = makeCopperMaterial(envMap, metalTex.roughMap, true);
      const bAndOrDrop = new Mesh(new CylinderGeometry(0.14, 0.16, 1.02, 16), bAndOrDropMat);
      bAndOrDrop.position.set(0, 0.54, 4.15);
      subAndOr.add(beaconAndOr.group, bAndOrDrop);

      const serGroup = new Group();
      const serIn = buildCopperTrace([0, 1.07, -4.3], [0, 1.07, -2.81], 0.26, 0.15, envMap, metalTex.roughMap);
      const serMid = buildCopperTrace([0, 1.07, -0.89], [0, 1.07, 0.89], 0.26, 0.15, envMap, metalTex.roughMap);
      const serOut = buildCopperTrace([0, 1.07, 2.81], [0, 1.07, 4.15], 0.26, 0.15, envMap, metalTex.roughMap);
      const serGA = buildCopperTrace([0.36, 1.35, -1.85], [2.15, 1.35, -1.85], 0.18, 0.13, envMap, metalTex.roughMap);
      const serGB = buildCopperTrace([0.36, 1.35, 1.85], [2.15, 1.35, 1.85], 0.18, 0.13, envMap, metalTex.roughMap);
      serGroup.add(serIn.mesh, serMid.mesh, serOut.mesh, serGA.mesh, serGB.mesh);
      subAndOr.add(serGroup);

      const parGroup = new Group();
      const parIn = buildCopperTrace([0, 1.07, -4.3], [0, 1.07, -2.55], 0.26, 0.15, envMap, metalTex.roughMap);
      const parSplitL = buildCopperTrace([0, 1.07, -2.55], [-1.62, 1.07, -2.55], 0.24, 0.15, envMap, metalTex.roughMap);
      const parSplitR = buildCopperTrace([0, 1.07, -2.55], [1.62, 1.07, -2.55], 0.24, 0.15, envMap, metalTex.roughMap);
      const parInL = buildCopperTrace([-1.62, 1.07, -2.55], [-1.62, 1.07, -0.96], 0.24, 0.15, envMap, metalTex.roughMap);
      const parInR = buildCopperTrace([1.62, 1.07, -2.55], [1.62, 1.07, -0.96], 0.24, 0.15, envMap, metalTex.roughMap);
      const parOutL = buildCopperTrace([-1.62, 1.07, 0.96], [-1.62, 1.07, 2.55], 0.24, 0.15, envMap, metalTex.roughMap);
      const parOutR = buildCopperTrace([1.62, 1.07, 0.96], [1.62, 1.07, 2.55], 0.24, 0.15, envMap, metalTex.roughMap);
      const parJoinL = buildCopperTrace([-1.62, 1.07, 2.55], [0, 1.07, 2.55], 0.24, 0.15, envMap, metalTex.roughMap);
      const parJoinR = buildCopperTrace([1.62, 1.07, 2.55], [0, 1.07, 2.55], 0.24, 0.15, envMap, metalTex.roughMap);
      const parOut = buildCopperTrace([0, 1.07, 2.55], [0, 1.07, 4.15], 0.26, 0.15, envMap, metalTex.roughMap);
      parGroup.add(
        parIn.mesh, parSplitL.mesh, parSplitR.mesh, parInL.mesh, parInR.mesh,
        parOutL.mesh, parOutR.mesh, parJoinL.mesh, parJoinR.mesh, parOut.mesh,
      );
      parGroup.visible = false;
      subAndOr.add(parGroup);
      subAndOr.visible = false;
      stage2.add(subAndOr);

      // ---- 2D: Grounded 3D XOR Gate (Disagreement Comparator Core) ----
      const subXor = new Group();
      const xorBlock = makeIcBlock(3.2, 0.95, 2.35, "XOR", "A ≠ B", PAL.signalHigh);
      xorBlock.group.position.set(0, 0, 0);
      subXor.add(xorBlock.group);

      const xorInA = buildCopperTrace([-1.0, 0.45, -3.5], [-1.0, 0.45, -1.1], 0.3, 0.16, envMap, metalTex.roughMap);
      const xorInB = buildCopperTrace([1.0, 0.45, -3.5], [1.0, 0.45, -1.1], 0.3, 0.16, envMap, metalTex.roughMap);
      const xorOutTr = buildCopperTrace([0, 0.45, 1.1], [0, 0.45, 3.05], 0.32, 0.16, envMap, metalTex.roughMap);
      const xorBeacon = makeBeacon([0, 0, 3.25], 0.65);

      // Glowing crystalline rejection ring that flares crimson-gold when A==B==1!
      const xorClashMat = new MeshStandardMaterial({
        color: new Color(PAL.signalLow),
        emissive: new Color(PAL.signalLow),
        emissiveIntensity: 0,
        transparent: true,
        opacity: 0,
      });
      const xorClashRing = new Mesh(new TorusGeometry(1.15, 0.08, 12, 48).rotateX(Math.PI / 2), xorClashMat);
      xorClashRing.position.set(0, 1.12, 0);
      subXor.add(xorInA.mesh, xorInB.mesh, xorOutTr.mesh, xorBeacon.group, xorClashRing);
      subXor.visible = false;
      stage2.add(subXor);

      stage2.visible = false;
      root.add(stage2);

      // =====================================================================
      // STAGE 3 (Act 3): HALF ADDER (1 + 1 = 10) -> 8-BIT STACKED ALU CORE
      // =====================================================================
      const stage3 = new Group();

      // ---- 3A: 3D Half Adder Circuit Board ----
      const subHalfAdder = new Group();
      const haBoard = new Mesh(
        new RoundedBoxGeometry(5.6, 0.24, 5.8, 3, 0.05),
        new MeshPhysicalMaterial({
          color: new Color("#0f192d"),
          roughness: 0.38,
          metalness: 0.42,
          roughnessMap: metalTex.roughMap,
          envMap,
        }),
      );
      haBoard.position.set(0, 0.12, 0.15);
      haBoard.receiveShadow = true;
      subHalfAdder.add(haBoard);

      // Left: AND (Carry = 1, Gold) | Right: XOR (Sum = 0, Cyan)
      const haAnd = makeIcBlock(2.05, 0.78, 1.75, "AND", "CARRY", PAL.signalGate);
      haAnd.group.position.set(-1.38, 0.24, 0.1);
      const haXor = makeIcBlock(2.05, 0.78, 1.75, "XOR", "SUM", PAL.signalHigh);
      haXor.group.position.set(1.38, 0.24, 0.1);
      subHalfAdder.add(haAnd.group, haXor.group);

      // Twin input trunks A (left) and B (right) branching cleanly to BOTH AND & XOR
      const haInA = buildCopperTrace([-1.38, 0.42, -3.2], [-1.38, 0.42, -0.78], 0.26, 0.14, envMap, metalTex.roughMap);
      const haInB = buildCopperTrace([1.38, 0.42, -3.2], [1.38, 0.42, -0.78], 0.26, 0.14, envMap, metalTex.roughMap);
      const haCrossA = buildCopperTrace([-1.38, 0.42, -1.65], [0.85, 0.42, -1.65], 0.2, 0.12, envMap, metalTex.roughMap);
      const haCrossA2 = buildCopperTrace([0.85, 0.42, -1.65], [0.85, 0.42, -0.78], 0.2, 0.12, envMap, metalTex.roughMap);
      const haCrossB = buildCopperTrace([1.38, 0.56, -2.25], [-0.85, 0.56, -2.25], 0.2, 0.12, envMap, metalTex.roughMap);
      const haCrossB2 = buildCopperTrace([-0.85, 0.56, -2.25], [-0.85, 0.42, -0.78], 0.2, 0.12, envMap, metalTex.roughMap);

      const haCarryOut = buildCopperTrace([-1.38, 0.42, 0.98], [-1.38, 0.42, 2.5], 0.3, 0.15, envMap, metalTex.roughMap);
      const haSumOut = buildCopperTrace([1.38, 0.42, 0.98], [1.38, 0.42, 2.5], 0.3, 0.15, envMap, metalTex.roughMap);

      const haCarryBeacon = makeBeacon([-1.38, 0.24, 2.55], 0.62);
      const haSumBeacon = makeBeacon([1.38, 0.24, 2.55], 0.62);
      subHalfAdder.add(
        haInA.mesh, haInB.mesh, haCrossA.mesh, haCrossA2.mesh, haCrossB.mesh, haCrossB2.mesh,
        haCarryOut.mesh, haSumOut.mesh, haCarryBeacon.group, haSumBeacon.group,
      );
      stage3.add(subHalfAdder);

      // ---- 3B: 8-Bit Stacked Silicon ALU Rack (Adders + Subtractors + Shifters) ----
      const subAlu = new Group();
      const aluBase = makeIcBlock(3.8, 0.35, 3.2, "ALU", "8-BIT CORE", PAL.signalHigh);
      aluBase.group.position.set(0, 0, 0);
      subAlu.add(aluBase.group);

      const aluSlices: { mesh: Mesh; mat: MeshStandardMaterial }[] = [];
      for (let i = 0; i < 8; i++) {
        const smat = new MeshStandardMaterial({
          color: new Color("#1c3258"),
          emissive: new Color(PAL.signalHigh),
          emissiveIntensity: 0.25,
          roughness: 0.24,
          metalness: 0.68,
        });
        const slice = new Mesh(new RoundedBoxGeometry(2.85, 0.18, 2.15, 2, 0.03), smat);
        slice.position.set(0, 0.56 + i * 0.36, 0);
        slice.castShadow = true;
        subAlu.add(slice);
        aluSlices.push({ mesh: slice, mat: smat });
      }
      // 3 flanking golden mode selector pillars (ADD / SUB / SHIFT) + vertical carry ripple bus
      const modeMats: MeshStandardMaterial[] = [];
      for (let m = 0; m < 3; m++) {
        const mm = new MeshStandardMaterial({
          color: new Color(PAL.signalGate),
          emissive: new Color(PAL.signalGate),
          emissiveIntensity: 0.4,
          roughness: 0.22,
          metalness: 0.78,
        });
        const blade = new Mesh(new RoundedBoxGeometry(0.24, 2.85, 0.36, 2, 0.03), mm);
        blade.position.set(-1.95, 1.82, -0.82 + m * 0.82);
        subAlu.add(blade);
        modeMats.push(mm);
      }
      const carrySpineMat = new MeshStandardMaterial({
        color: new Color(PAL.signalGate),
        emissive: new Color(PAL.signalGate),
        emissiveIntensity: 0.9,
        roughness: 0.2,
      });
      const carrySpine = new Mesh(new CylinderGeometry(0.11, 0.11, 2.9, 16), carrySpineMat);
      carrySpine.position.set(1.68, 1.82, 0);
      subAlu.add(carrySpine);
      subAlu.visible = false;
      stage3.add(subAlu);

      stage3.visible = false;
      root.add(stage3);

      // =====================================================================
      // STAGE 4 (Act 4): AMNESIA -> SRAM BIT LOOP -> ADDRESSED 8x8 RAM GRID
      // =====================================================================
      const stage4 = new Group();

      // ---- 4A: Amnesia — Voltage Probes Lift Off Half Adder -> Goes Cold Dark ----
      const subAmnesia = new Group();
      const amBase = new Mesh(
        new RoundedBoxGeometry(4.6, 0.38, 2.8, 3, 0.05),
        new MeshPhysicalMaterial({ color: new Color("#15233e"), roughness: 0.3, metalness: 0.45, envMap }),
      );
      amBase.position.set(0, 0.19, 0);
      const amTrL = buildCopperTrace([-1.35, 0.44, -1.2], [-1.35, 0.44, 1.8], 0.28, 0.14, envMap, metalTex.roughMap);
      const amTrR = buildCopperTrace([1.35, 0.44, -1.2], [1.35, 0.44, 1.8], 0.28, 0.14, envMap, metalTex.roughMap);
      const amBeaconL = makeBeacon([-1.35, 0, 2.05], 0.56);
      const amBeaconR = makeBeacon([1.35, 0, 2.05], 0.56);
      const amProbeMat = makeCopperMaterial(envMap, metalTex.roughMap, true);
      const amProbeL = new Mesh(new CylinderGeometry(0.1, 0.04, 1.5, 18), amProbeMat);
      const amProbeR = new Mesh(new CylinderGeometry(0.1, 0.04, 1.5, 18), amProbeMat);
      subAmnesia.add(amBase, amTrL.mesh, amTrR.mesh, amBeaconL.group, amBeaconR.group, amProbeL, amProbeR);
      stage4.add(subAmnesia);

      // ---- 4B: Grounded 3D Cross-Coupled Inverter SRAM Memory Loop ----
      const subSram = new Group();
      const inv1 = buildMosfetRig(envMap, metalTex.roughMap, { scale: 0.6, seed: 421, withLight: true, electronCount: 24 });
      inv1.group.position.set(-1.85, 0, 0);
      inv1.group.rotation.y = Math.PI / 2;
      const inv2 = buildMosfetRig(envMap, metalTex.roughMap, { scale: 0.6, seed: 422, withLight: true, electronCount: 24 });
      inv2.group.position.set(1.85, 0, 0);
      inv2.group.rotation.y = -Math.PI / 2;
      subSram.add(inv1.group, inv2.group);

      const vddRail = buildCopperTrace([-3.0, 2.25, -1.65], [3.0, 2.25, -1.65], 0.24, 0.16, envMap, metalTex.roughMap);
      vddRail.setActive(0.78, PAL.signalGate);
      const vddPostMat = makeCopperMaterial(envMap, metalTex.roughMap, true);
      vddPostMat.emissive = new Color(PAL.signalGate);
      vddPostMat.emissiveIntensity = 0.55;
      const vddPostL = new Mesh(new CylinderGeometry(0.1, 0.1, 1.32, 16), vddPostMat);
      vddPostL.position.set(-1.85, 1.58, -1.65);
      const vddPostR = new Mesh(new CylinderGeometry(0.1, 0.1, 1.32, 16), vddPostMat);
      vddPostR.position.set(1.85, 1.58, -1.65);
      const vddBrL = buildCopperTrace([-1.85, 0.96, -1.65], [-1.85, 0.96, -0.9], 0.16, 0.13, envMap, metalTex.roughMap);
      const vddBrR = buildCopperTrace([1.85, 0.96, -1.65], [1.85, 0.96, -0.9], 0.16, 0.13, envMap, metalTex.roughMap);
      vddBrL.setActive(0.78, PAL.signalGate);
      vddBrR.setActive(0.78, PAL.signalGate);
      subSram.add(vddRail.mesh, vddPostL, vddPostR, vddBrL.mesh, vddBrR.mesh);

      const qArcMat = new MeshPhysicalMaterial({
        color: new Color("#9a5c3a"),
        emissive: new Color(PAL.signalHigh),
        emissiveIntensity: 0,
        metalness: 0.85,
        roughness: 0.2,
        envMap,
      });
      const qbArcMat = qArcMat.clone();
      const qArc = new Mesh(new TorusGeometry(1.85, 0.13, 16, 48, Math.PI), qArcMat);
      qArc.rotation.x = Math.PI / 2;
      qArc.rotation.z = Math.PI;
      qArc.position.set(0, 1.44, 0);
      const qbArc = new Mesh(new TorusGeometry(1.85, 0.13, 16, 48, Math.PI), qbArcMat);
      qbArc.rotation.x = Math.PI / 2;
      qbArc.position.set(0, 1.44, 0);

      const viaRingGeo = new CylinderGeometry(0.1, 0.11, 0.64, 16);
      const viaQ1 = new Mesh(viaRingGeo, qArcMat);
      viaQ1.position.set(-1.78, 1.12, -0.5);
      const viaQ2 = new Mesh(viaRingGeo, qArcMat);
      viaQ2.position.set(1.78, 1.12, -0.5);
      const viaQb1 = new Mesh(viaRingGeo, qbArcMat);
      viaQb1.position.set(-1.78, 1.12, 0.5);
      const viaQb2 = new Mesh(viaRingGeo, qbArcMat);
      viaQb2.position.set(1.78, 1.12, 0.5);
      subSram.add(qArc, qbArc, viaQ1, viaQ2, viaQb1, viaQb2);

      const qPillMat = new MeshStandardMaterial({ color: "#1c283d", emissive: PAL.signalHigh, emissiveIntensity: 0, roughness: 0.18 });
      const qbPillMat = new MeshStandardMaterial({ color: "#1c283d", emissive: PAL.signalLow, emissiveIntensity: 0, roughness: 0.18 });
      const qPill = new Mesh(new CylinderGeometry(0.34, 0.4, 0.48, 28), qPillMat);
      qPill.position.set(0, 0.26, -0.95);
      const qbPill = new Mesh(new CylinderGeometry(0.34, 0.4, 0.48, 28), qbPillMat);
      qbPill.position.set(0, 0.26, 0.95);
      subSram.add(qPill, qbPill);

      const extProbe = new Group();
      const extShaft = new Mesh(new CylinderGeometry(0.11, 0.045, 2.4, 20), makeCopperMaterial(envMap, metalTex.roughMap, true));
      extShaft.position.set(0, 2.7, -1.85);
      const extTipMat = new MeshStandardMaterial({ color: PAL.signalHigh, emissive: PAL.signalHigh, emissiveIntensity: 3.2 });
      const extTip = new Mesh(new CylinderGeometry(0.13, 0.13, 0.22, 20), extTipMat);
      extTip.position.set(0, 1.5, -1.85);
      extProbe.add(extShaft, extTip);
      subSram.add(extProbe);
      subSram.visible = false;
      stage4.add(subSram);

      // ---- 4C: Addressed 8x8 3D RAM Silicon Grid + Golden Row/Col Address Decoders ----
      const subRam = new Group();
      const ramN = 8;
      const ramCount = ramN * ramN;
      const ramCellMat = new MeshPhysicalMaterial({
        color: new Color("#ffffff"),
        emissive: new Color("#000000"),
        roughness: 0.22,
        metalness: 0.25,
        clearcoat: 0.7,
        envMap,
        envMapIntensity: 0.9,
      });
      const ramGrid = new InstancedMesh(new RoundedBoxGeometry(0.54, 0.24, 0.54, 2, 0.04), ramCellMat, ramCount);
      ramGrid.receiveShadow = true;
      const ramBits = Array.from({ length: ramCount }, () => (rand() > 0.46 ? 1 : 0));
      subRam.add(ramGrid);

      // Golden Row & Column address laser bars sweeping cleanly across the 8x8 RAM grid!
      const addrBarMat = new MeshStandardMaterial({
        color: new Color(PAL.signalGate),
        emissive: new Color(PAL.signalGate),
        emissiveIntensity: 1.65,
        transparent: true,
        opacity: 0.78,
      });
      const rowBeam = new Mesh(new RoundedBoxGeometry(5.3, 0.08, 0.14, 1, 0.02), addrBarMat);
      const colBeam = new Mesh(new RoundedBoxGeometry(0.14, 0.08, 5.3, 1, 0.02), addrBarMat);
      rowBeam.position.set(0, 0.36, 0);
      colBeam.position.set(0, 0.36, 0);
      subRam.add(rowBeam, colBeam);
      subRam.visible = false;
      stage4.add(subRam);

      stage4.visible = false;
      root.add(stage4);

      // =====================================================================
      // STAGE 5 (Acts 5 & 6): UNIFIED 3D PORTRAIT CPU ARCHITECTURE FLOOR
      //   TOP: PROGRAM RAM (01 LOAD / 02 ADD / 03 STORE)
      //   MID: CONTROL UNIT + VIBRATING QUARTZ CLOCK
      //   BOT-LEFT: REGISTERS (R1, R2) | BOT-RIGHT: ALU
      //   LIVE ANIMATED PACKETS: FETCH -> DECODE -> EXECUTE -> STORE!
      // =====================================================================
      const stage5 = new Group();

      // 1. PROGRAM RAM TOWER (z = -3.1)
      const cpuRam = makeIcBlock(
        3.6,
        0.92,
        1.75,
        "PROGRAM RAM",
        "",
        PAL.signalHigh,
        ["01 LOAD R1, 3", "02 ADD  R2, 5", "03 STORE MEM"],
      );
      cpuRam.group.position.set(0, 0, -3.1);
      stage5.add(cpuRam.group);

      // 3 glowing front LED status strips on RAM matching 01 LOAD, 02 ADD, 03 STORE
      const ramLedMats: MeshStandardMaterial[] = [];
      for (let i = 0; i < 3; i++) {
        const lm = new MeshStandardMaterial({
          color: new Color(PAL.signalHigh),
          emissive: new Color(PAL.signalHigh),
          emissiveIntensity: 0.2,
          roughness: 0.2,
        });
        const led = new Mesh(new RoundedBoxGeometry(0.88, 0.14, 0.08, 2, 0.02), lm);
        led.position.set(-1.05 + i * 1.05, 0.45, -2.21);
        stage5.add(led);
        ramLedMats.push(lm);
      }

      // 2. CONTROL UNIT CONDUCTOR HUB (center, z = -0.35, x = -0.35)
      const cpuCu = makeIcBlock(2.25, 1.15, 1.65, "CONTROL", "UNIT", PAL.signalGate);
      cpuCu.group.position.set(-0.35, 0, -0.35);
      stage5.add(cpuCu.group);

      // Vibrating Crystalline Quartz Clock Oscillator mounted right beside Control Unit (x = +1.8, z = -0.35)
      const clkGroup = new Group();
      clkGroup.position.set(1.85, 0, -0.35);
      const clkBase = new Mesh(
        new CylinderGeometry(0.58, 0.66, 0.24, 28),
        new MeshPhysicalMaterial({ color: new Color("#1c2438"), metalness: 0.85, roughness: 0.25, envMap }),
      );
      clkBase.position.y = 0.12;
      const clkCrystalMat = new MeshPhysicalMaterial({
        color: new Color("#d8f4ff"),
        emissive: new Color(PAL.signalGate),
        emissiveIntensity: 0.55,
        roughness: 0.1,
        metalness: 0.1,
        clearcoat: 1.0,
        envMap,
      });
      const clkCrystal = new Mesh(new OctahedronGeometry(0.42, 0), clkCrystalMat);
      clkCrystal.scale.set(0.75, 1.35, 0.75);
      clkCrystal.position.y = 0.82;
      const clkRingMat = new MeshStandardMaterial({
        color: new Color(PAL.signalGate),
        emissive: new Color(PAL.signalGate),
        emissiveIntensity: 1.6,
        transparent: true,
        opacity: 0,
      });
      const clkRing = new Mesh(new TorusGeometry(0.8, 0.045, 10, 48).rotateX(Math.PI / 2), clkRingMat);
      clkRing.position.y = 0.35;
      clkGroup.add(clkBase, clkCrystal, clkRing);
      stage5.add(clkGroup);

      // 3. REGISTERS (Bottom-Left: x = -1.65, z = +2.45)
      const cpuReg = makeIcBlock(1.95, 0.82, 1.55, "REGISTERS", "R1 · R2", PAL.signalHigh);
      cpuReg.group.position.set(-1.65, 0, 2.45);
      stage5.add(cpuReg.group);

      // 4. ALU CORE (Bottom-Right: x = +1.65, z = +2.45)
      const cpuAlu = makeIcBlock(1.95, 0.98, 1.55, "ALU", "3 + 5 = 8", PAL.signalGate);
      cpuAlu.group.position.set(1.65, 0, 2.45);
      stage5.add(cpuAlu.group);

      // 5. GROUNDED COPPER CPU BUSES (Zero Floating Wires!)
      const busFetch = buildCopperTrace([-0.35, 0.24, -2.22], [-0.35, 0.24, -1.16], 0.28, 0.14, envMap, metalTex.roughMap);
      const busClk = buildCopperTrace([0.78, 0.32, -0.35], [1.32, 0.32, -0.35], 0.18, 0.12, envMap, metalTex.roughMap);
      const busDecReg1 = buildCopperTrace([-0.85, 0.24, 0.48], [-1.65, 0.24, 0.48], 0.2, 0.12, envMap, metalTex.roughMap);
      const busDecReg2 = buildCopperTrace([-1.65, 0.24, 0.48], [-1.65, 0.24, 1.68], 0.2, 0.12, envMap, metalTex.roughMap);
      const busDecAlu1 = buildCopperTrace([0.2, 0.24, 0.48], [1.65, 0.24, 0.48], 0.2, 0.12, envMap, metalTex.roughMap);
      const busDecAlu2 = buildCopperTrace([1.65, 0.24, 0.48], [1.65, 0.24, 1.68], 0.2, 0.12, envMap, metalTex.roughMap);
      const busExec = buildCopperTrace([-0.68, 0.28, 2.45], [0.68, 0.28, 2.45], 0.3, 0.15, envMap, metalTex.roughMap);
      // Sweeping right-side Write-Back Bus: ALU -> right edge -> up -> RAM!
      const busWb1 = buildCopperTrace([2.62, 0.24, 2.45], [2.95, 0.24, 2.45], 0.22, 0.14, envMap, metalTex.roughMap);
      const busWb2 = buildCopperTrace([2.95, 0.24, 2.45], [2.95, 0.24, -3.1], 0.22, 0.14, envMap, metalTex.roughMap);
      const busWb3 = buildCopperTrace([2.95, 0.24, -3.1], [1.8, 0.24, -3.1], 0.22, 0.14, envMap, metalTex.roughMap);
      stage5.add(
        busFetch.mesh, busClk.mesh, busDecReg1.mesh, busDecReg2.mesh,
        busDecAlu1.mesh, busDecAlu2.mesh, busExec.mesh, busWb1.mesh, busWb2.mesh, busWb3.mesh,
      );

      // 6. LIVE GLOWING 3D SIGNAL PACKETS (Fetch / Decode / Execute / Store)
      const makePacket = (hex: string, r = 0.22) => {
        const mat = new MeshStandardMaterial({
          color: new Color(hex),
          emissive: new Color(hex),
          emissiveIntensity: 2.6,
          roughness: 0.12,
        });
        const m = new Mesh(new SphereGeometry(r, 16, 12), mat);
        m.visible = false;
        stage5.add(m);
        return m;
      };
      const pktFetch = makePacket(PAL.signalHigh, 0.24);
      const pktDecL = makePacket(PAL.signalGate, 0.19);
      const pktDecR = makePacket(PAL.signalGate, 0.19);
      const pktExec1 = makePacket(PAL.signalHigh, 0.22);
      const pktExec2 = makePacket(PAL.signalHigh, 0.19);
      const pktStore = makePacket("#36ff98", 0.24);

      stage5.visible = false;
      root.add(stage5);

      // =====================================================================
      // PORTRAIT 9:16 CINEMA CAMERA RIGS (Every act cleanly framed above captions!)
      // =====================================================================
      const cam0 = rig([
        { at: 0, pos: orbit(new Vector3(0, 0.35, 0), 4.8, 2.1, -18), look: new Vector3(0, 0.35, 0), mm: 34 },
        { at: fMelt, pos: orbit(new Vector3(0, 0.35, 0), 4.6, 2.5, 14), look: new Vector3(0, 0.3, 0), mm: 34 },
        { at: fCrystal + 14, pos: orbit(new Vector3(0, 1.5, 0), 6.4, 2.6, 46), look: new Vector3(0, 1.45, 0), mm: 32 },
        { at: fSlice + 14, pos: orbit(new Vector3(0, 1.1, 0), 6.2, 3.3, 84), look: new Vector3(0, 0.9, 0), mm: 31 },
        { at: fCarve + 10, pos: orbit(new Vector3(0, 0.9, 0), 6.9, 4.1, 118), look: new Vector3(0, 0.7, 0), mm: 30 },
        { at: fInside, pos: orbit(new Vector3(0, 0.85, 0), 6.5, 3.8, 146), look: new Vector3(0, 0.6, 0), mm: 30 },
      ]);

      const cam1 = rig([
        { at: fInside, pos: orbit(new Vector3(0, 0.55, 0), 8.2, 3.3, -18), look: new Vector3(0, 0.45, 0), mm: 31 },
        { at: fAddCharge, pos: orbit(new Vector3(0, 0.55, 0), 7.8, 3.0, -4), look: new Vector3(0, 0.45, 0), mm: 32 },
        { at: fDigOne, pos: orbit(new Vector3(0, 0.55, 0), 7.9, 3.1, 12), look: new Vector3(0, 0.45, 0), mm: 32 },
        { at: fWireGates, pos: orbit(new Vector3(0, 0.55, 0), 8.4, 3.6, 22), look: new Vector3(0, 0.45, 0), mm: 31 },
      ]);

      const cam2 = rig([
        { at: fWireGates, pos: orbit(new Vector3(0.2, 0.4, 0.2), 7.4, 6.2, -16), look: new Vector3(0.2, 0.25, 0.2), mm: 30 },
        { at: fAndStart - 2, pos: orbit(new Vector3(0.2, 0.4, 0.2), 7.6, 6.4, 10), look: new Vector3(0.2, 0.25, 0.2), mm: 30 },
        { at: fAndStart, pos: orbit(new Vector3(0, 0.2, 0.3), 7.8, 7.6, -10), look: new Vector3(0, 0.1, 0.5), mm: 29 },
        { at: fSlidePar, pos: orbit(new Vector3(0, 0.2, 0.3), 8.0, 7.6, 8), look: new Vector3(0, 0.1, 0.5), mm: 29 },
        { at: fXorStart - 2, pos: orbit(new Vector3(0, 0.2, 0.3), 8.5, 7.6, 18), look: new Vector3(0, 0.1, 0.4), mm: 29 },
        { at: fXorStart, pos: orbit(new Vector3(0, 0.3, 0.1), 6.8, 6.2, -14), look: new Vector3(0, 0.2, 0.2), mm: 31 },
        { at: fHalfAdder, pos: orbit(new Vector3(0, 0.3, 0.1), 7.2, 6.0, 14), look: new Vector3(0, 0.2, 0.2), mm: 31 },
      ]);

      const cam3 = rig([
        { at: fHalfAdder, pos: orbit(new Vector3(0, 0.3, 0.2), 7.6, 6.8, -14), look: new Vector3(0, 0.2, 0.2), mm: 30 },
        { at: fChainAlu - 2, pos: orbit(new Vector3(0, 0.3, 0.2), 7.8, 6.6, 12), look: new Vector3(0, 0.2, 0.2), mm: 30 },
        { at: fChainAlu, pos: orbit(new Vector3(0, 1.5, 0), 7.8, 4.2, -26), look: new Vector3(0, 1.45, 0), mm: 31 },
        { at: fForgets, pos: orbit(new Vector3(0, 1.5, 0), 8.2, 4.4, 24), look: new Vector3(0, 1.45, 0), mm: 31 },
      ]);

      const cam4 = rig([
        { at: fForgets, pos: orbit(new Vector3(0, 0.4, 0.4), 7.4, 5.2, -12), look: new Vector3(0, 0.3, 0.4), mm: 31 },
        { at: fLoopTwo - 2, pos: orbit(new Vector3(0, 0.4, 0.4), 7.6, 5.4, 12), look: new Vector3(0, 0.3, 0.4), mm: 31 },
        { at: fLoopTwo, pos: orbit(new Vector3(0, 0.65, 0), 8.2, 5.2, -16), look: new Vector3(0, 0.5, 0), mm: 30 },
        { at: fDisconnect, pos: orbit(new Vector3(0, 0.65, 0), 7.6, 4.7, 10), look: new Vector3(0, 0.5, 0), mm: 31 },
        { at: fStackRam - 2, pos: orbit(new Vector3(0, 0.65, 0), 8.0, 4.9, 22), look: new Vector3(0, 0.5, 0), mm: 30 },
        { at: fStackRam, pos: orbit(new Vector3(0, 0.2, 0), 7.4, 7.6, -16), look: new Vector3(0, 0.1, 0), mm: 30 },
        { at: fProgram, pos: orbit(new Vector3(0, 0.2, 0), 8.6, 8.2, 16), look: new Vector3(0, 0.1, 0), mm: 29 },
      ]);

      const cam5 = rig([
        { at: fProgram, pos: orbit(new Vector3(0, 0.35, -3.1), 4.9, 5.2, -6), look: new Vector3(0, 0.3, -3.1), mm: 33 },
        { at: fControlUnit - 8, pos: orbit(new Vector3(0, 0.35, -3.1), 5.2, 5.4, 8), look: new Vector3(0, 0.3, -3.1), mm: 32 },
        { at: fControlUnit + 14, pos: orbit(new Vector3(0.35, 0.4, -0.35), 6.2, 5.8, -10), look: new Vector3(0.35, 0.3, -0.35), mm: 31 },
        { at: fWatchCycle - 10, pos: orbit(new Vector3(0.35, 0.4, -0.35), 6.5, 6.2, 10), look: new Vector3(0.35, 0.3, -0.35), mm: 30 },
        { at: fFetch, pos: orbit(new Vector3(0.15, 0.2, 0.0), 6.6, 9.2, -10), look: new Vector3(0.15, 0.0, 0.1), mm: 28 },
        { at: fExecute, pos: orbit(new Vector3(0.15, 0.2, 0.0), 6.4, 8.8, 6), look: new Vector3(0.15, 0.0, 0.1), mm: 28 },
        { at: fHumbleSand, pos: orbit(new Vector3(0.15, 0.2, 0.0), 7.6, 9.8, 20), look: new Vector3(0.15, 0.0, 0.1), mm: 28 },
      ]);

      const camFinale = rig([
        { at: fHumbleSand, pos: orbit(new Vector3(0, 0.4, 0), 5.6, 2.3, -24), look: new Vector3(0, 0.35, 0), mm: 34 },
        { at: end, pos: orbit(new Vector3(0, 0.4, 0), 4.7, 1.9, 18), look: new Vector3(0, 0.35, 0), mm: 36 },
      ]);

      const tmpM = new Matrix4();
      const tmpC = new Color();
      const ramLitCol = new Color(PAL.signalHigh);
      const ramHotCol = new Color(PAL.signalGate);
      const ramOffCol = new Color("#111b2e");

      const pose = (t: number, camera: import("three").PerspectiveCamera) => {
        const isAct0 = t < fInside;
        const isAct1 = t >= fInside && t < fWireGates;
        const isAct2 = t >= fWireGates && t < fHalfAdder;
        const isAct3 = t >= fHalfAdder && t < fForgets;
        const isAct4 = t >= fForgets && t < fProgram;
        const isAct56 = t >= fProgram && t < fHumbleSand;
        const isAct7 = t >= fHumbleSand;

        stage0.visible = isAct0 || isAct7;
        stage1.visible = isAct1;
        stage2.visible = isAct2;
        stage3.visible = isAct3;
        stage4.visible = isAct4;
        stage5.visible = isAct56;

        // ---- ACT 0 & ACT 7 (Return to Sand Finale) ----
        if (isAct0 || isAct7) {
          if (isAct7) {
            grain.group.visible = true;
            grain.group.scale.setScalar(1.0);
            grain.group.position.set(0, 0.72, 0);
            grain.group.rotation.y = (t - fHumbleSand) * 0.012;
            moltenPool.visible = false;
            ingot.visible = false;
            waferGroup.visible = false;
            euvGroup.visible = false;
            cityGroup.visible = false;
            heroLight.color.set(PAL.signalHigh);
            heroLight.intensity = 2.0;
            aim(camera, camFinale(t));
            return;
          }

          const pMelt = easeInOut(seg(t, fMelt, fMelt + 26));
          const pGrow = easeOut(seg(t, fCrystal - 12, fCrystal + 26));
          const pSlice = easeInOut(seg(t, fSlice, fSlice + 28));
          const pCarve = easeInOut(seg(t, fCarve, fCarve + 26));
          const pThink = easeOut(seg(t, fThink - 8, fThink + 30));

          grain.group.visible = pMelt < 0.96;
          grain.group.scale.setScalar(Math.max(0.01, 1 - pMelt * 0.92));
          grain.group.rotation.y = t * 0.015;
          grain.group.position.y = mix(0.72, 0.25, pMelt);

          const poolVis = pMelt * (1 - pSlice);
          moltenPool.visible = poolVis > 0.02;
          moltenPool.scale.set(0.25 + 0.75 * poolVis, 1, 0.25 + 0.75 * poolVis);
          moltenMat.emissiveIntensity = 1.6 + poolVis * 2.1;
          moltenTex.offset.set(t * 0.0025, t * 0.0018);

          const ingVis = pGrow * (1 - pSlice);
          ingot.visible = ingVis > 0.02;
          ingot.scale.set(0.5 + 0.5 * ingVis, Math.max(0.01, ingVis), 0.5 + 0.5 * ingVis);
          ingot.rotation.y = t * 0.024;

          const wafFadeOut = clamp01((t - (fCarve - 4)) / 14);
          const wafVis = pSlice * (1 - wafFadeOut);
          waferGroup.visible = wafVis > 0.02;
          for (let i = 0; i < wafers.length; i++) {
            const w = wafers[i];
            const k = i - 3;
            w.position.set(
              Math.sin(i * 0.85) * 0.22 * pSlice,
              1.48 + k * 0.36 * pSlice,
              Math.cos(i * 0.85) * 0.16 * pSlice,
            );
            w.rotation.set(0.14 * pSlice, t * 0.022 + i * 0.4, 0.12 * pSlice);
            w.scale.setScalar(Math.max(0.01, wafVis));
          }

          const euvVis = pCarve * (1 - clamp01((t - fHow) / 14) * 0.55);
          euvGroup.visible = euvVis > 0.02;
          euvMat.opacity = euvVis * 0.34;
          euvCone.rotation.y = t * 0.032;

          cityGroup.visible = pCarve > 0.08;
          cityGroup.scale.setScalar(Math.max(0.01, easeOut(pCarve)));
          if (cityGroup.visible) {
            for (let gx = 0; gx < gridN; gx++) {
              for (let gz = 0; gz < gridN; gz++) {
                const idx = gx * gridN + gz;
                const d = Math.hypot(gx - (gridN - 1) / 2, gz - (gridN - 1) / 2) / (gridN * 0.72);
                const lit = clamp01((pCarve * 0.7 + pThink * 0.9 - d * 0.65) * 2.2);
                const h = 0.2 + lit * (1.2 + ((idx * 37) % 10) * 0.24);
                tmpM.makeScale(1, h, 1);
                tmpM.setPosition(
                  (gx - (gridN - 1) / 2) * 0.245,
                  0.09 + h * 0.07,
                  (gz - (gridN - 1) / 2) * 0.245,
                );
                cityCells.setMatrixAt(idx, tmpM);
                tmpC.copy(lit > 0.28 ? cellCols[idx % cellCols.length] : darkCellCol);
                cityCells.setColorAt(idx, tmpC);
              }
            }
            cityCells.instanceMatrix.needsUpdate = true;
            if (cityCells.instanceColor) cityCells.instanceColor.needsUpdate = true;
          }

          if (pCarve > 0.1) {
            heroLight.color.set(pThink > 0.35 ? PAL.signalHigh : PAL.euvViolet);
            heroLight.intensity = 2.5;
          } else if (poolVis > 0.1) {
            heroLight.color.set("#ff7d26");
            heroLight.intensity = 2.8 * poolVis + 0.8;
          } else {
            heroLight.color.set("#ffe4b8");
            heroLight.intensity = 1.9;
          }

          const sh = shake(t, [
            { at: fCarve + 2, amp: 0.32, len: 12 },
            { at: fHow, amp: 0.85, len: 14 },
          ]);
          aim(camera, cam0(t), sh);
          return;
        }

        // ---- ACT 1: Cutaway 3D MOSFET ----
        if (isAct1) {
          let gateLv = 0;
          if (t < fAddCharge) {
            gateLv = 0;
          } else if (t < fZeroMoving) {
            gateLv = easeInOut(seg(t, fAddCharge, fBridge + 8));
          } else {
            const u = Math.floor((t - fZeroMoving) / 11);
            gateLv = u % 2 === 0 ? 0.02 : 1.0;
          }
          const flowPhase = Math.max(0, (t - fInside) / 30);
          heroMosfet.update({
            gateLevel: gateLv,
            sourceLive: 1,
            flowPhase,
            showField: gateLv > 0.08 ? easeOut(seg(t, fAddCharge, fField + 12)) : 0,
          });
          mSrcRail.setActive(0.85, PAL.signalHigh);
          mDrnRail.setActive(gateLv * 0.92, PAL.signalHigh);
          mGateRail.setActive(gateLv * 0.95, PAL.signalGate);

          for (let i = 0; i < holeCount; i++) {
            const hs = holeSeeds[i];
            tmpM.makeScale(1, 1, 1);
            tmpM.setPosition(hs.x, hs.yBase - gateLv * 0.42, hs.z);
            holes.setMatrixAt(i, tmpM);
          }
          holes.instanceMatrix.needsUpdate = true;
          heroLight.color.set(gateLv > 0.35 ? PAL.signalHigh : "#6ca8ff");
          heroLight.intensity = 1.6 + gateLv * 1.4;
          aim(camera, cam1(t));
          return;
        }

        // ---- ACT 2: ALL 4 MAJOR LOGIC GATES (NOT, AND, OR, XOR) ----
        if (isAct2) {
          const isNot = t < fAndStart;
          const isAndOr = t >= fAndStart && t < fXorStart;
          const isXor = t >= fXorStart;
          subNot.visible = isNot;
          subAndOr.visible = isAndOr;
          subXor.visible = isXor;

          if (isNot) {
            const inHigh = easeInOut(seg(t, fNotOne - 4, fNotOne + 12));
            const outHigh = 1 - inHigh;
            notMosfet.update({
              gateLevel: inHigh,
              sourceLive: 1,
              flowPhase: Math.max(0, (t - fWireGates) / 30),
              showField: inHigh,
            });
            notVdd.setActive(0.85, PAL.signalGate);
            notPullUp.setActive(0.75, PAL.signalHigh);
            notGateIn.setActive(inHigh * 0.95, PAL.signalGate);
            notOutArm.setActive(outHigh * 0.95, PAL.signalHigh);
            notOutDropMat.emissive.set(PAL.signalHigh);
            notOutDropMat.emissiveIntensity = outHigh * 0.68;
            notGndDrain.setActive(inHigh * 0.5, PAL.signalLow);
            notBeacon.setLit(outHigh, PAL.signalHigh);
            heroLight.color.set(outHigh > 0.4 ? PAL.signalHigh : PAL.signalGate);
            heroLight.intensity = 1.8 + outHigh * 1.0;
          } else if (isAndOr) {
            const morph = easeInOut(seg(t, fSlidePar, fSlidePar + 22));
            gateT1.group.position.set(mix(0, -1.62, morph), 0, mix(-1.85, 0, morph));
            gateT2.group.position.set(mix(0, 1.62, morph), 0, mix(1.85, 0, morph));
            serGroup.visible = morph < 0.85;
            serGroup.scale.setScalar(Math.max(0.01, 1 - morph));
            parGroup.visible = morph > 0.15;
            parGroup.scale.setScalar(Math.max(0.01, morph));

            let aOn = 0;
            let bOn = 0;
            if (t < fBothOpen) {
              aOn = easeOut(seg(t, fAndStart + 4, fAndStart + 18));
              bOn = 0;
            } else if (t < fSlidePar) {
              aOn = 1;
              bOn = easeOut(seg(t, fBothOpen, fAndGate + 4));
            } else if (t < fEither + 6) {
              aOn = 1;
              bOn = 0;
            } else {
              const flip = easeInOut(seg(t, fEither + 6, fOrGate + 4));
              aOn = 1 - flip;
              bOn = flip;
            }
            const outOn = morph < 0.5 ? aOn * bOn : Math.max(aOn, bOn);
            const fp = Math.max(0, (t - fAndStart) / 30);
            gateT1.update({ gateLevel: aOn, sourceLive: 1, flowPhase: fp, showField: aOn });
            gateT2.update({ gateLevel: bOn, sourceLive: morph < 0.5 ? aOn : 1, flowPhase: fp, showField: bOn });
            serIn.setActive(0.9, PAL.signalHigh);
            serMid.setActive(aOn * 0.9, PAL.signalHigh);
            serOut.setActive(outOn * 0.95, PAL.signalHigh);
            serGA.setActive(aOn * 0.9, PAL.signalGate);
            serGB.setActive(bOn * 0.9, PAL.signalGate);
            parIn.setActive(0.9, PAL.signalHigh);
            parSplitL.setActive(0.9, PAL.signalHigh);
            parSplitR.setActive(0.9, PAL.signalHigh);
            parInL.setActive(0.9, PAL.signalHigh);
            parInR.setActive(0.9, PAL.signalHigh);
            parOutL.setActive(aOn * 0.95, PAL.signalHigh);
            parOutR.setActive(bOn * 0.95, PAL.signalHigh);
            parJoinL.setActive(aOn * 0.95, PAL.signalHigh);
            parJoinR.setActive(bOn * 0.95, PAL.signalHigh);
            parOut.setActive(outOn * 0.95, PAL.signalHigh);
            beaconAndOr.setLit(outOn, PAL.signalHigh);
            bAndOrDropMat.emissive.set(PAL.signalHigh);
            bAndOrDropMat.emissiveIntensity = outOn * 0.68;
            heroLight.color.set(outOn > 0.3 ? PAL.signalHigh : PAL.signalGate);
            heroLight.intensity = 1.6 + outOn * 1.4;
          } else if (isXor) {
            // Phase 1: A=1, B=1 -> CLASH / REJECTED (OUT=0) on "reject ties"
            // Phase 2: A=1, B=0 -> OUT=1 on "an XOR gate"
            // Phase 3: A=0, B=1 -> OUT=1 on "inputs disagree"
            let xA = 1;
            let xB = 1;
            if (t >= fXorGate && t < fDisagree) {
              xA = 1;
              xB = 0;
            } else if (t >= fDisagree) {
              xA = 0;
              xB = 1;
            }
            const xOut = xA !== xB ? 1 : 0;
            const clash = xA === 1 && xB === 1 ? 1 : 0;
            xorInA.setActive(xA * 0.95, PAL.signalHigh);
            xorInB.setActive(xB * 0.95, PAL.signalHigh);
            xorOutTr.setActive(xOut * 0.95, PAL.signalHigh);
            xorBeacon.setLit(xOut, PAL.signalHigh);
            xorBlock.setGlow(xOut > 0 ? 0.9 : 0.35, clash ? PAL.signalLow : PAL.signalHigh);
            xorClashRing.visible = clash > 0.1;
            xorClashMat.opacity = clash * 0.82;
            xorClashMat.emissiveIntensity = clash * 1.6;
            heroLight.color.set(clash ? PAL.signalLow : PAL.signalHigh);
            heroLight.intensity = 2.0;
          }

          aim(camera, cam2(t));
          return;
        }

        // ---- ACT 3: HALF ADDER (1+1=10) -> 8-BIT ALU ----
        if (isAct3) {
          const isAlu = t >= fChainAlu;
          subHalfAdder.visible = !isAlu;
          subAlu.visible = isAlu;

          if (!isAlu) {
            const pFeed = easeOut(seg(t, fFeedOne, fFeedOne + 20));
            const pCarry = easeOut(seg(t, fCarryBit - 8, fCarryBit + 14));
            haInA.setActive(pFeed * 0.92, PAL.signalHigh);
            haInB.setActive(pFeed * 0.92, PAL.signalHigh);
            haCrossA.setActive(pFeed * 0.85, PAL.signalHigh);
            haCrossA2.setActive(pFeed * 0.85, PAL.signalHigh);
            haCrossB.setActive(pFeed * 0.85, PAL.signalHigh);
            haCrossB2.setActive(pFeed * 0.85, PAL.signalHigh);

            haAnd.setGlow(pCarry * 0.95, PAL.signalGate);
            haXor.setGlow(pFeed * 0.25, PAL.signalLow);
            haCarryOut.setActive(pCarry * 0.95, PAL.signalGate);
            haSumOut.setActive(0.05, PAL.signalHigh);
            haCarryBeacon.setLit(pCarry, PAL.signalGate);
            haSumBeacon.setLit(0, PAL.signalHigh);

            heroLight.color.set(pCarry > 0.3 ? PAL.signalGate : PAL.signalHigh);
            heroLight.intensity = 1.9 + pCarry * 1.0;
          } else {
            const pBuild = easeOut(seg(t, fChainAlu, fChainAlu + 34));
            const ripplePos = ((t - fChainAlu) / 28) % 1;
            for (let i = 0; i < aluSlices.length; i++) {
              const s = aluSlices[i];
              const appear = clamp01(pBuild * 8 - i * 0.65);
              s.mesh.scale.setScalar(Math.max(0.01, appear));
              const dist = Math.abs(i / 7 - ripplePos);
              const lit = clamp01(1 - dist * 3.8);
              s.mat.emissive.set(lit > 0.5 ? PAL.signalGate : PAL.signalHigh);
              s.mat.emissiveIntensity = 0.2 + lit * 1.15;
            }
            const activeMode = Math.floor(((t - fChainAlu) / 36) % 3);
            for (let m = 0; m < modeMats.length; m++) {
              modeMats[m].emissiveIntensity = m === activeMode ? 1.65 : 0.25;
            }
            aluBase.setGlow(0.8, PAL.signalHigh);
            heroLight.color.set(PAL.signalHigh);
            heroLight.intensity = 2.4;
          }

          aim(camera, cam3(t));
          return;
        }

        // ---- ACT 4: AMNESIA -> SRAM BIT LOOP -> ADDRESSED 8x8 RAM GRID ----
        if (isAct4) {
          const isAmnesia = t < fLoopTwo;
          const isSram = t >= fLoopTwo && t < fStackRam;
          const isRam = t >= fStackRam;
          subAmnesia.visible = isAmnesia;
          subSram.visible = isSram;
          subRam.visible = isRam;

          if (isAmnesia) {
            const pDrop = easeInOut(seg(t, fDropVolt - 10, fDropVolt + 22));
            const alive = 1 - pDrop;
            amProbeL.position.set(-1.35, mix(1.22, 2.38, pDrop), -1.15);
            amProbeR.position.set(1.35, mix(1.22, 2.38, pDrop), -1.15);
            amProbeL.scale.setScalar(Math.max(0.01, 1 - pDrop * 0.45));
            amProbeR.scale.setScalar(Math.max(0.01, 1 - pDrop * 0.45));
            amTrL.setActive(alive * 0.9, PAL.signalGate);
            amTrR.setActive(alive * 0.4, PAL.signalHigh);
            amBeaconL.setLit(alive, PAL.signalGate);
            amBeaconR.setLit(0, PAL.signalHigh);
            heroLight.color.set(PAL.signalGate);
            heroLight.intensity = 0.7 + alive * 1.8;
          } else if (isSram) {
            const pLatch = easeOut(seg(t, fPulseOne - 4, fPulseOne + 20));
            const pRetract = easeInOut(seg(t, fDisconnect, fDisconnect + 24));
            const fp = Math.max(0, (t - fLoopTwo) / 30);
            inv1.update({ gateLevel: 0.06, sourceLive: 1, flowPhase: fp, showField: 0.15 });
            inv2.update({ gateLevel: pLatch, sourceLive: 1, flowPhase: fp, showField: pLatch });
            qArcMat.color.set(pLatch > 0.35 ? PAL.signalHigh : "#9a5c3a");
            qArcMat.emissive.set(PAL.signalHigh);
            qArcMat.emissiveIntensity = pLatch * 0.92;
            qbArcMat.color.set("#8f4a40");
            qbArcMat.emissive.set(PAL.signalLow);
            qbArcMat.emissiveIntensity = pLatch * 0.25;
            qPillMat.emissiveIntensity = pLatch * 1.35;
            qPillMat.color.set(pLatch > 0.35 ? PAL.signalHigh : "#1c283d");
            qbPillMat.emissiveIntensity = pLatch * 0.28;
            extProbe.visible = pRetract < 0.98;
            extProbe.position.y = mix(0, 5.2, pRetract);
            extTipMat.emissiveIntensity = (1 - pRetract) * 3.2;
            heroLight.color.set(PAL.signalHigh);
            heroLight.intensity = 2.0 + pLatch * 0.9;
          } else if (isRam) {
            const pSweep = clamp01((t - fStackRam) / Math.max(1, fProgram - fStackRam));
            const selRow = Math.min(ramN - 1, Math.floor(pSweep * 6) % ramN);
            const selCol = Math.min(ramN - 1, Math.floor(pSweep * 9 + 2) % ramN);
            const sp = 0.68;
            const half = (ramN - 1) * 0.5;
            for (let r = 0; r < ramN; r++) {
              for (let c = 0; c < ramN; c++) {
                const idx = r * ramN + c;
                const isTarget = r === selRow && c === selCol;
                const bit = ramBits[idx];
                const h = isTarget ? 1.85 : bit ? 1.25 : 0.65;
                tmpM.makeScale(1, h, 1);
                tmpM.setPosition((c - half) * sp, 0.12 * h, (r - half) * sp);
                ramGrid.setMatrixAt(idx, tmpM);
                tmpC.copy(isTarget ? ramHotCol : bit ? ramLitCol : ramOffCol);
                ramGrid.setColorAt(idx, tmpC);
              }
            }
            ramGrid.instanceMatrix.needsUpdate = true;
            if (ramGrid.instanceColor) ramGrid.instanceColor.needsUpdate = true;
            rowBeam.position.z = (selRow - half) * sp;
            colBeam.position.x = (selCol - half) * sp;
            heroLight.color.set(PAL.signalHigh);
            heroLight.intensity = 2.2;
          }

          const sh4 = shake(t, [{ at: fLock, amp: 0.38, len: 10 }]);
          aim(camera, cam4(t), sh4);
          return;
        }

        // ---- ACTS 5 & 6: UNIFIED 3D CPU CITY — PROGRAM, CONTROL UNIT, FETCH/DECODE/EXECUTE/STORE ----
        // Reset packets off before setting active stage
        pktFetch.visible = false;
        pktDecL.visible = false;
        pktDecR.visible = false;
        pktExec1.visible = false;
        pktExec2.visible = false;
        pktStore.visible = false;

        // Default calm idle state for buses & blocks
        busFetch.setActive(0.18, PAL.signalHigh);
        busClk.setActive(0.45, PAL.signalGate);
        busDecReg1.setActive(0.14, PAL.signalGate);
        busDecReg2.setActive(0.14, PAL.signalGate);
        busDecAlu1.setActive(0.14, PAL.signalGate);
        busDecAlu2.setActive(0.14, PAL.signalGate);
        busExec.setActive(0.16, PAL.signalHigh);
        busWb1.setActive(0.14, "#36ff98");
        busWb2.setActive(0.14, "#36ff98");
        busWb3.setActive(0.14, "#36ff98");

        cpuRam.setGlow(0.35, PAL.signalHigh);
        cpuCu.setGlow(0.35, PAL.signalGate);
        cpuReg.setGlow(0.3, PAL.signalHigh);
        cpuAlu.setGlow(0.3, PAL.signalGate);

        // Vibrating Quartz Clock pulse (accelerates subtly during Repeat!)
        const clkPeriod = t >= fRepeat ? 12 : 20;
        const clkU = ((t - fProgram) % clkPeriod) / clkPeriod;
        clkCrystal.rotation.y = (t - fProgram) * (t >= fRepeat ? 0.08 : 0.03);
        const clkPulse = t >= fQuartzClk - 8 ? 1 : 0.25;
        clkRing.visible = clkPulse > 0.3;
        clkRing.scale.setScalar(0.55 + clkU * 2.1);
        clkRingMat.opacity = (1 - clkU) * 0.72 * clkPulse;
        clkCrystalMat.emissiveIntensity = 0.45 + (1 - clkU) * 1.45 * clkPulse;

        // Act 5A: Program Instructions lighting up in RAM (01 LOAD -> 02 ADD -> 03 STORE)
        ramLedMats[0].emissiveIntensity = t >= fLoadNum ? 1.85 : 0.18;
        ramLedMats[1].emissiveIntensity = t >= fAddAnoth ? 1.85 : 0.18;
        ramLedMats[2].emissiveIntensity = t >= fStoreRes ? 1.85 : 0.18;
        if (t < fControlUnit) {
          cpuRam.setGlow(0.95, PAL.signalHigh);
        } else if (t < fFetch) {
          cpuCu.setGlow(0.95, PAL.signalGate);
          busClk.setActive(0.95, PAL.signalGate);
        }

        // Helper to animate ONE clean 4-phase CPU cycle [0..1]
        const driveCycle = (u: number) => {
          if (u < 0.25) {
            // PHASE 1: FETCH (RAM -> Control Unit)
            const p = u / 0.25;
            cpuRam.setGlow(0.95, PAL.signalHigh);
            cpuCu.setGlow(0.55 + p * 0.45, PAL.signalHigh);
            busFetch.setActive(0.95, PAL.signalHigh);
            pktFetch.visible = true;
            pktFetch.position.set(-0.35, 0.46, mix(-2.22, -1.16, easeInOut(p)));
          } else if (u < 0.5) {
            // PHASE 2: DECODE (Control Unit -> Registers + ALU)
            const p = (u - 0.25) / 0.25;
            cpuCu.setGlow(1.0, PAL.signalGate);
            busDecReg1.setActive(0.95, PAL.signalGate);
            busDecReg2.setActive(0.95, PAL.signalGate);
            busDecAlu1.setActive(0.95, PAL.signalGate);
            busDecAlu2.setActive(0.95, PAL.signalGate);
            pktDecL.visible = true;
            pktDecR.visible = true;
            if (p < 0.42) {
              const s = p / 0.42;
              pktDecL.position.set(mix(-0.85, -1.65, s), 0.44, 0.48);
              pktDecR.position.set(mix(0.2, 1.65, s), 0.44, 0.48);
            } else {
              const s = (p - 0.42) / 0.58;
              pktDecL.position.set(-1.65, 0.44, mix(0.48, 1.68, s));
              pktDecR.position.set(1.65, 0.44, mix(0.48, 1.68, s));
            }
            cpuReg.setGlow(0.35 + p * 0.6, PAL.signalGate);
            cpuAlu.setGlow(0.35 + p * 0.6, PAL.signalGate);
          } else if (u < 0.75) {
            // PHASE 3: EXECUTE (Registers -> ALU compute!)
            const p = (u - 0.5) / 0.25;
            cpuReg.setGlow(0.9, PAL.signalHigh);
            cpuAlu.setGlow(0.65 + p * 0.45, PAL.signalGate);
            busExec.setActive(0.98, PAL.signalHigh);
            pktExec1.visible = true;
            pktExec2.visible = true;
            pktExec1.position.set(mix(-0.68, 0.68, easeInOut(p)), 0.48, 2.36);
            pktExec2.position.set(mix(-0.68, 0.68, easeInOut(clamp01(p * 1.15 - 0.12))), 0.48, 2.58);
          } else {
            // PHASE 4: STORE / WRITE-BACK (ALU -> sweeping right bus -> RAM!)
            const p = (u - 0.75) / 0.25;
            cpuAlu.setGlow(0.9, "#36ff98");
            cpuRam.setGlow(0.5 + p * 0.5, "#36ff98");
            busWb1.setActive(0.95, "#36ff98");
            busWb2.setActive(0.95, "#36ff98");
            busWb3.setActive(0.95, "#36ff98");
            pktStore.visible = true;
            if (p < 0.12) {
              pktStore.position.set(mix(2.62, 2.95, p / 0.12), 0.46, 2.45);
            } else if (p < 0.82) {
              pktStore.position.set(2.95, 0.46, mix(2.45, -3.1, (p - 0.12) / 0.7));
            } else {
              pktStore.position.set(mix(2.95, 1.8, (p - 0.82) / 0.18), 0.46, -3.1);
            }
          }
        };

        if (t >= fFetch && t < fRepeat) {
          // Narration-locked slow-motion teaching cycle!
          if (t < fDecode) {
            driveCycle(seg(t, fFetch, fDecode) * 0.249);
          } else if (t < fExecute) {
            driveCycle(0.25 + seg(t, fDecode, fExecute) * 0.249);
          } else if (t < fWriteBack) {
            driveCycle(0.5 + seg(t, fExecute, fWriteBack) * 0.249);
          } else {
            driveCycle(0.75 + seg(t, fWriteBack, fRepeat) * 0.249);
          }
        } else if (t >= fRepeat) {
          // Rapid accelerating cycles ("Repeat that cycle billions of times every second...")
          const fastU = ((t - fRepeat) / 42) % 1;
          driveCycle(fastU);
        }

        heroLight.color.set(t >= fDecode && t < fExecute ? PAL.signalGate : PAL.signalHigh);
        heroLight.intensity = 2.3;
        aim(camera, cam5(t));
      };

      return { root, pose };
    };
  }, [
    fMelt, fCrystal, fSlice, fCarve, fThink, fHow, fInside, fAddCharge, fField,
    fBridge, fDigOne, fZeroMoving, fWireGates, fNotOne, fAndStart, fBothOpen,
    fAndGate, fSlidePar, fEither, fOrGate, fXorStart, fXorGate, fDisagree,
    fHalfAdder, fFeedOne, fCarryBit, fChainAlu, fForgets, fDropVolt, fLoopTwo,
    fPulseOne, fDisconnect, fLock, fStackRam, fProgram, fLoadNum, fAddAnoth,
    fStoreRes, fControlUnit, fQuartzClk, fWatchCycle, fFetch, fDecode, fExecute,
    fWriteBack, fRepeat, fHumbleSand, end,
  ]);

  // Dynamic top HUD binary badge state matching 3D stage frame-for-frame!
  const mosfetOn =
    frame >= fAddCharge + 10 &&
    (frame < fZeroMoving || Math.floor((frame - fZeroMoving) / 11) % 2 === 1);
  const notInOne = frame >= fNotOne;
  const andBoth = frame >= fBothOpen + 12 && frame < fSlidePar;
  const orFlip = frame >= fEither + 12;
  const xorMode = frame < fXorGate ? "tie" : frame < fDisagree ? "a1" : "b1";
  const isDisconnected = frame >= fDisconnect + 12;
  const cpuPhase =
    frame < fDecode
      ? { tag: "1 · FETCH", sub: "RAM → CU", col: C.cyan }
      : frame < fExecute
        ? { tag: "2 · DECODE", sub: "CU → GATES", col: C.gold }
        : frame < fWriteBack
          ? { tag: "3 · EXECUTE", sub: "REG → ALU", col: C.cyan }
          : frame < fRepeat
            ? { tag: "4 · STORE", sub: "ALU → RAM", col: "#36ff98" }
            : { tag: "CPU CYCLE", sub: "BILLIONS / SEC", col: C.gold };

  return (
    <AbsoluteFill style={{ backgroundColor: PAL.bgLab }}>
      <Stage3D
        mood="lab"
        bgColor={PAL.bgLab}
        fogDensity={0.016}
        exposure={0.88}
        bloom={{ strength: 0.28, radius: 0.42, threshold: 1.42 }}
        build={build}
      >
        {/* Act 0 Top Pills */}
        <ShortTopHud tag="QUARTZ · SiO₂" accent={C.gold} from={4} to={fMelt - 2} />
        <ShortTopHud tag="1,414°C MELT" accent="#ff7d26" from={fMelt} to={fCrystal - 12} />
        <ShortTopHud tag="SILICON CRYSTAL" accent={C.cyan} from={fCrystal - 10} to={fSlice - 2} />
        <ShortTopHud tag="SLICED WAFERS" accent={C.cyan} from={fSlice} to={fCarve - 2} />
        <ShortTopHud tag="EUV · 13.5 nm" accent="#b585ff" from={fCarve} to={fHow - 2} />

        {/* "HOW?" Kinetic Punch */}
        <Sequence from={fHow} durationInFrames={Math.max(24, fInside - fHow)}>
          <ShortKineticPunch word="HOW?" sub="DEAD ROCK → THOUGHT" color={C.gold} />
        </Sequence>

        {/* Act 1: MOSFET Transistor */}
        <ShortTopHud
          tag="MOSFET TRANSISTOR"
          accent={mosfetOn ? C.cyan : C.gold}
          from={fInside + 4}
          to={fWireGates - 4}
          badges={
            frame >= fZeroV
              ? [
                  { label: "GATE", value: mosfetOn ? "+1 V" : "0 V", active: mosfetOn, tone: "gold" },
                  { label: "OUT", value: mosfetOn ? "1" : "0", active: mosfetOn, tone: "cyan" },
                ]
              : undefined
          }
        />

        {/* Act 2: All 4 Major Logic Gates */}
        <ShortTopHud
          tag="NOT GATE · INVERTER"
          accent={notInOne ? C.gold : C.cyan}
          from={fWireGates + 4}
          to={fAndStart - 2}
          badges={
            frame >= fNotZero - 8
              ? [
                  { label: "IN", value: notInOne ? "1" : "0", active: notInOne, tone: "gold" },
                  { label: "OUT", value: notInOne ? "0" : "1", active: !notInOne, tone: "cyan" },
                ]
              : undefined
          }
        />
        <ShortTopHud
          tag="AND GATE · SERIES"
          accent={andBoth ? C.cyan : C.gold}
          from={fAndStart + 2}
          to={fSlidePar - 2}
          badges={[
            { label: "A", value: "1", active: true, tone: "gold" },
            { label: "B", value: andBoth ? "1" : "0", active: andBoth, tone: "gold" },
            { label: "OUT", value: andBoth ? "1" : "0", active: andBoth, tone: "cyan" },
          ]}
        />
        <ShortTopHud
          tag="OR GATE · PARALLEL"
          accent={C.cyan}
          from={fSlidePar + 8}
          to={fXorStart - 2}
          badges={[
            { label: "A", value: orFlip ? "0" : "1", active: !orFlip, tone: "gold" },
            { label: "B", value: orFlip ? "1" : "0", active: orFlip, tone: "gold" },
            { label: "OUT", value: "1", active: true, tone: "cyan" },
          ]}
        />
        <ShortTopHud
          tag="XOR GATE · EXCLUSIVE OR"
          accent={xorMode === "tie" ? C.red : C.cyan}
          from={fXorStart + 2}
          to={fHalfAdder - 2}
          badges={[
            { label: "A", value: xorMode === "b1" ? "0" : "1", active: xorMode !== "b1", tone: "gold" },
            { label: "B", value: xorMode === "a1" ? "0" : "1", active: xorMode !== "a1", tone: "gold" },
            { label: "OUT", value: xorMode === "tie" ? "0" : "1", active: xorMode !== "tie", tone: "cyan" },
          ]}
        />

        {/* Act 3: Half Adder -> ALU */}
        <ShortTopHud
          tag="HALF ADDER · 1 + 1 = 10"
          accent={C.gold}
          from={fHalfAdder + 4}
          to={fChainAlu - 2}
          badges={
            frame >= fFeedOne
              ? [
                  { label: "CARRY", value: frame >= fCarryBit - 6 ? "1" : "0", active: frame >= fCarryBit - 6, tone: "gold" },
                  { label: "SUM", value: "0", active: false, tone: "cyan" },
                ]
              : undefined
          }
        />
        <ShortTopHud
          tag="ARITHMETIC LOGIC UNIT"
          accent={C.cyan}
          from={fChainAlu + 4}
          to={fForgets - 4}
          badges={[
            { label: "CORE", value: frame >= fAluWord - 6 ? "ALU" : "8-BIT", active: true, tone: "cyan" },
            { label: "OPS", value: "ADD·SUB·SHIFT", active: true, tone: "gold" },
          ]}
        />

        {/* Act 4: Amnesia -> SRAM Loop -> RAM Grid */}
        <ShortTopHud
          tag="NO MEMORY · VOLATILE"
          accent={C.red}
          from={fForgets + 4}
          to={fLoopTwo - 2}
          badges={[
            { label: "POWER", value: frame >= fDropVolt ? "OFF" : "ON", active: frame < fDropVolt, tone: "gold" },
            { label: "DATA", value: frame >= fDropVolt + 8 ? "LOST" : "1 0", active: frame < fDropVolt + 8, tone: "red" },
          ]}
        />
        <ShortTopHud
          tag="SRAM MEMORY LOOP"
          accent={C.cyan}
          from={fLoopTwo + 4}
          to={fStackRam - 2}
          badges={[
            {
              label: "INPUT",
              value: isDisconnected ? "OFF" : "PULSE 1",
              active: !isDisconnected,
              tone: isDisconnected ? "red" : "gold",
            },
            { label: "STORED", value: frame >= fPulseOne ? "1" : "0", active: frame >= fPulseOne, tone: "cyan" },
          ]}
        />
        <ShortTopHud
          tag="SILICON RAM GRID"
          accent={C.cyan}
          from={fStackRam + 4}
          to={fProgram - 4}
          badges={[
            { label: "CELLS", value: "MILLIONS", active: true, tone: "cyan" },
            { label: "ADDR", value: frame >= fAddrRam - 8 ? "INDEXED" : "ROW·COL", active: true, tone: "gold" },
          ]}
        />

        {/* Act 5 & Act 6: Program -> Control Unit -> Fetch / Decode / Execute / Store */}
        <ShortTopHud
          tag="PROGRAM · BINARY LIST"
          accent={C.cyan}
          from={fProgram + 4}
          to={fControlUnit - 4}
          badges={[
            { label: "01", value: "LOAD", active: frame >= fLoadNum, tone: "cyan" },
            { label: "02", value: "ADD", active: frame >= fAddAnoth, tone: "gold" },
            { label: "03", value: "STORE", active: frame >= fStoreRes, tone: "cyan" },
          ]}
        />
        <ShortTopHud
          tag="CONTROL UNIT · CLOCK"
          accent={C.gold}
          from={fControlUnit + 4}
          to={fFetch - 4}
          badges={[
            { label: "CONDUCTOR", value: "CU", active: true, tone: "gold" },
            { label: "QUARTZ", value: frame >= fQuartzClk ? "GHz TICK" : "SYNC", active: true, tone: "cyan" },
          ]}
        />
        <ShortTopHud
          tag={cpuPhase.tag}
          accent={cpuPhase.col}
          from={fFetch}
          to={fHumbleSand - 4}
          badges={[
            { label: "BUS", value: cpuPhase.sub, active: true, tone: cpuPhase.col === C.gold ? "gold" : "cyan" },
            {
              label: "ALU",
              value: frame >= fCompute ? "3 + 5 = 8" : "READY",
              active: frame >= fCompute,
              tone: "gold",
            },
          ]}
        />

        {/* Act 7: Standalone Return-to-Sand Finale Stamp */}
        <ShortFinaleTitle startFrame={fFinalLine - 18} />

        {/* Word-Synced Burned-In Captions (Shorts & Reels Safe Zone) */}
        <ShortSubtitleLayer />

        <ChapterFade durationInFrames={end} fadeIn={6} fadeOut={18} />
      </Stage3D>

      {/* Studio Voiceover + Subtle Synchronized 3D SFX */}
      <Audio src={staticFile("sandtothink/short-voiceover.wav")} />
      <Audio src={staticFile("sandtothink/short-sfx.wav")} volume={0.34} />
    </AbsoluteFill>
  );
};
