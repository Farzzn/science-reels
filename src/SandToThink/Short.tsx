// 9:16 Vertical 3D Science Short: "How We Made Sand Think" (51.5s, 1080x1920 @ 30fps)
// Single persistent realistic 3D <Stage3D> canvas for fast, stable CPU/GPU WebGL rendering:
//  - Stage 0: Quartz sand grain -> molten silicon -> spinning mirror crystal -> rainbow wafers -> EUV die
//  - Beat 1: Full-screen "HOW?" kinetic punch slam
//  - Stage 2: Portrait cutaway 3D MOSFET (0V blocked -> +1V golden field through sapphire glass -> glowing bridge -> rapid switching)
//  - Stage 3: Portrait-native vertical highway AND gate (series) morphing smoothly into parallel OR gate
//  - Stage 4: Grounded 3D Cross-Coupled Inverter SRAM Memory Loop locking a bit after input disconnects
//  - End-Card: Pixel-authentic YouTube Video Card linking to the full 8:46 3D explainer
import React, { useMemo } from "react";
import {
  AbsoluteFill,
  Audio,
  Img,
  Sequence,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import {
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
  PointLight,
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

// 47.67s voiceover + 3.83s end-card hold = 51.5s (1,545 frames — strictly < 60s!)
export const SAND_TO_THINK_SHORT_FRAMES = Math.ceil((shortData.duration + 3.833) * FPS);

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
  "series",
  "and",
  "parallel",
  "or",
  "inverters",
  "disconnect",
  "lock",
  "memory",
  "3d",
  "channel",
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
                fontSize: 48,
                lineHeight: 1.24,
                color: col,
                letterSpacing: 0.5,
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
// 2. COMPACT VERTICAL TOP LABEL & BINARY STATUS PILL (SAFE ZONE: TOP 130px)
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
        gap: 16,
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
          backgroundColor: "rgba(5, 10, 22, 0.8)",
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
            fontSize: 28,
            letterSpacing: 3,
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
            gap: 20,
            padding: "12px 26px",
            borderRadius: 16,
            backgroundColor: "rgba(5, 10, 22, 0.82)",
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
                  gap: 10,
                }}
              >
                <span
                  style={{
                    fontFamily: MONO,
                    fontWeight: 700,
                    fontSize: 22,
                    color: "#b8c7e8",
                    letterSpacing: 1.4,
                  }}
                >
                  {b.label}
                </span>
                <span
                  style={{
                    fontFamily: MONO,
                    fontWeight: 900,
                    fontSize: 26,
                    padding: "4px 14px",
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
// 2B. PORTRAIT-CENTERED 9:16 KINETIC PUNCH SLAM (1080x1920 SYMMETRICAL)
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
// 3. SELF-GENERATED PIXEL-AUTHENTIC YOUTUBE END-CARD (WATCH FULL 8:46 VIDEO)
// ===========================================================================
const ShortEndCard: React.FC<{ startFrame: number }> = ({ startFrame }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const local = frame - startFrame;
  if (local < 0) return null;

  const scrimOpacity = easeOut(local / 16);
  const pop = spring({
    frame: Math.max(0, local - 3),
    fps,
    config: { damping: 14, stiffness: 150, mass: 0.7 },
  });
  const gentlePush = 1 + clamp01(local / 180) * 0.035;

  return (
    <AbsoluteFill
      style={{
        backgroundColor: `rgba(4, 8, 18, ${(0.82 * scrimOpacity).toFixed(3)})`,
        justifyContent: "flex-start",
        alignItems: "center",
        paddingTop: 220,
        pointerEvents: "none",
      }}
    >
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          textAlign: "center",
          opacity: scrimOpacity,
          transform: `translateY(${(1 - pop) * 32}px)`,
        }}
      >
        <div
          style={{
            fontFamily: MONO,
            fontWeight: 800,
            fontSize: 25,
            letterSpacing: 4,
            color: C.gold,
            textTransform: "uppercase",
          }}
        >
          FULL 3D EXPLAINER · 8:46
        </div>

        <div
          style={{
            fontFamily: INTER,
            fontWeight: 900,
            fontSize: 54,
            color: C.white,
            marginTop: 12,
            lineHeight: 1.1,
            maxWidth: 920,
            textShadow: "0 6px 24px rgba(0, 0, 0, 0.9)",
          }}
        >
          How We Made <span style={{ color: C.cyan }}>Sand Think</span>
        </div>

        {/* Pixel-Authentic YouTube Video Card */}
        <div
          style={{
            marginTop: 34,
            width: 900,
            borderRadius: 28,
            overflow: "hidden",
            background: "#ffffff",
            border: `4px solid ${C.gold}`,
            boxShadow: `${glow(C.gold, 22)}, 0 28px 72px rgba(0, 0, 0, 0.92)`,
            transform: `scale(${((0.88 + 0.12 * pop) * gentlePush).toFixed(4)})`,
            textAlign: "left",
          }}
        >
          {/* 16:9 Carter Studio Thumbnail + Authentic YouTube Duration Badge */}
          <div style={{ position: "relative", width: "100%", height: 506, background: "#000000" }}>
            <Img
              src={staticFile("sandtothink/thumbnail.png")}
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
              8:46
            </div>
            <div
              style={{
                position: "absolute",
                left: 0,
                right: 0,
                bottom: 0,
                height: 6,
                backgroundColor: "rgba(255, 255, 255, 0.28)",
              }}
            >
              <div style={{ width: "26%", height: "100%", backgroundColor: "#e62429" }} />
            </div>
          </div>

          {/* Crisp YouTube Card White Footer */}
          <div
            style={{
              padding: "22px 26px 24px 26px",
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
                  fontSize: 33,
                  lineHeight: 1.22,
                  color: "#0f0f0f",
                  letterSpacing: -0.3,
                }}
              >
                How We Made Sand Think (In 3D)
              </div>
              <div
                style={{
                  fontFamily: INTER,
                  fontWeight: 600,
                  fontSize: 22,
                  color: "#606060",
                  marginTop: 8,
                }}
              >
                Sand → Silicon → Transistors → Logic → Memory
              </div>
            </div>
            <svg width={10} height={36} viewBox="0 0 10 36" style={{ marginTop: 6, flexShrink: 0 }}>
              <circle cx={5} cy={6} r={3.2} fill="#0f0f0f" />
              <circle cx={5} cy={18} r={3.2} fill="#0f0f0f" />
              <circle cx={5} cy={30} r={3.2} fill="#0f0f0f" />
            </svg>
          </div>
        </div>

        {/* High-Contrast CTA Pill (sits cleanly above captions!) */}
        <div
          style={{
            marginTop: 34,
            padding: "20px 50px",
            borderRadius: 50,
            background: C.gold,
            boxShadow: glow(C.gold, 16),
            fontFamily: INTER,
            fontWeight: 900,
            fontSize: 31,
            color: "#050a18",
            letterSpacing: 1,
          }}
        >
          WATCH FULL VIDEO ON CHANNEL ↑
        </div>
      </div>
    </AbsoluteFill>
  );
};

// ===========================================================================
// 4. MAIN 9:16 3D COMPOSITION: SandToThinkShort
// ===========================================================================
export const SandToThinkShort: React.FC = () => {
  const frame = useCurrentFrame();

  // Exact Whisper phrase-anchored beat timings
  const fMelt = scue("Melt it");
  const fCrystal = scue("flawless crystal");
  const fSlice = scue("slice it");
  const fCarve = scue("carve it");
  const fThink = scue("learns to think");
  const fHow = scue("How");
  const fInside = scue("Inside sit");
  const fZeroV = scue("Zero volts");
  const fAddCharge = scue("Add a tiny");
  const fField = scue("electric field");
  const fBridge = scue("opening a glowing bridge");
  const fDigOne = scue("digital one");
  const fZeroMoving = scue("Zero moving parts");
  const fWireTwo = scue("Wire two switches");
  const fBothOpen = scue("both must");
  const fAndGate = scue("an AND gate");
  const fSlidePar = scue("Slide them parallel");
  const fEither = scue("either works");
  const fOrGate = scue("an OR gate");
  const fLoopTwo = scue("Loop two inverters");
  const fNoseTail = scue("nose to tail");
  const fDisconnect = scue("disconnect the input");
  const fLock = scue("lock each other");
  const fWatch = scue("Watch the full");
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

      const heroLight = new PointLight(PAL.signalHigh, 2.2, 22, 1.7);
      heroLight.position.set(0, 3.8, 2.4);
      root.add(heroLight);

      // Helper: glowing 3D cylindrical indicator beacon pad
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

      // =====================================================================
      // STAGE 0: Quartz Sand Grain -> Molten -> Crystal Boule -> Wafers -> EUV Die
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

      // Quartz Sand Grain
      const grain = buildQuartzGrain(envMap, 19, 1.15);
      grain.group.position.set(0, 0.72, 0);
      stage0.add(grain.group);

      // Neighboring sand specks for real macro scale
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

      // Incandescent Molten Silicon Puddle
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

      // Monocrystalline Mirror Silicon Boule (tall vertical hero built for 9:16!)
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

      // 7 Iridescent Rainbow Sliced Wafers fanning cleanly in vertical 3D space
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

      // Violet 13.5nm EUV Optical Lens Emitter + Cone + Glowing Carved Silicon Die Slab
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
      // STAGE 2: Portrait Cutaway 3D MOSFET Transistor + Amber P-Type Holes
      // =====================================================================
      const stage2 = new Group();
      const heroMosfet = buildMosfetRig(envMap, metalTex.roughMap, {
        scale: 1.0,
        seed: 202,
        withLight: true,
        electronCount: 44,
      });
      stage2.add(heroMosfet.group);

      // Grounded copper Source & Drain lead rails + Gate supply bus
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
      stage2.add(mSrcRail.mesh, mDrnRail.mesh, mGateRail.mesh, mSrcDrop, mDrnDrop);

      // Visible amber P-type positive holes sitting right on the front cutaway face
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
      stage2.add(holes);
      stage2.visible = false;
      root.add(stage2);

      // =====================================================================
      // STAGE 3: Portrait-Native Vertical Highway AND (Series) -> OR (Parallel)
      // =====================================================================
      const stage3 = new Group();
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
      // Rotate -90 deg around Y so local -X (Source) -> -Z (top) and +X (Drain) -> +Z (bottom)!
      gateT1.group.rotation.y = -Math.PI / 2;
      gateT2.group.rotation.y = -Math.PI / 2;
      stage3.add(gateT1.group, gateT2.group);

      const beacon3 = makeBeacon([0, 0, 4.15], 0.62);
      const b3DropMat = makeCopperMaterial(envMap, metalTex.roughMap, true);
      const b3Drop = new Mesh(new CylinderGeometry(0.14, 0.16, 1.02, 16), b3DropMat);
      b3Drop.position.set(0, 0.54, 4.15);
      stage3.add(beacon3.group, b3Drop);

      // Series (AND) Vertical Tracks along Z
      const serGroup = new Group();
      const serIn = buildCopperTrace([0, 1.07, -4.3], [0, 1.07, -2.81], 0.26, 0.15, envMap, metalTex.roughMap);
      const serMid = buildCopperTrace([0, 1.07, -0.89], [0, 1.07, 0.89], 0.26, 0.15, envMap, metalTex.roughMap);
      const serOut = buildCopperTrace([0, 1.07, 2.81], [0, 1.07, 4.15], 0.26, 0.15, envMap, metalTex.roughMap);
      const serGA = buildCopperTrace([0.36, 1.35, -1.85], [2.15, 1.35, -1.85], 0.18, 0.13, envMap, metalTex.roughMap);
      const serGB = buildCopperTrace([0.36, 1.35, 1.85], [2.15, 1.35, 1.85], 0.18, 0.13, envMap, metalTex.roughMap);
      serGroup.add(serIn.mesh, serMid.mesh, serOut.mesh, serGA.mesh, serGB.mesh);
      stage3.add(serGroup);

      // Parallel (OR) Twin Vertical Lanes at x = -1.62 and x = +1.62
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
        parIn.mesh,
        parSplitL.mesh,
        parSplitR.mesh,
        parInL.mesh,
        parInR.mesh,
        parOutL.mesh,
        parOutR.mesh,
        parJoinL.mesh,
        parJoinR.mesh,
        parOut.mesh,
      );
      parGroup.visible = false;
      stage3.add(parGroup);
      stage3.visible = false;
      root.add(stage3);

      // =====================================================================
      // STAGE 4: Grounded 3D Cross-Coupled Inverter SRAM Memory Loop
      // =====================================================================
      const stage4 = new Group();
      const inv1 = buildMosfetRig(envMap, metalTex.roughMap, {
        scale: 0.6,
        seed: 421,
        withLight: true,
        electronCount: 24,
      });
      inv1.group.position.set(-1.85, 0, 0);
      inv1.group.rotation.y = Math.PI / 2;

      const inv2 = buildMosfetRig(envMap, metalTex.roughMap, {
        scale: 0.6,
        seed: 422,
        withLight: true,
        electronCount: 24,
      });
      inv2.group.position.set(1.85, 0, 0);
      inv2.group.rotation.y = -Math.PI / 2;
      stage4.add(inv1.group, inv2.group);

      // Overhead golden VDD gantry + solid vertical drop pillars & bridges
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
      stage4.add(vddRail.mesh, vddPostL, vddPostR, vddBrL.mesh, vddBrR.mesh);

      // Closed Yin-Yang Feedback Ring mechanically anchored by 4 solid vertical copper vias!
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
      qArc.rotation.z = Math.PI; // -Z (back half) matching qPill (z=-0.95) & extProbe (z=-1.85)
      qArc.position.set(0, 1.44, 0);
      qArc.castShadow = true;

      const qbArc = new Mesh(new TorusGeometry(1.85, 0.13, 16, 48, Math.PI), qbArcMat);
      qbArc.rotation.x = Math.PI / 2; // +Z (front half) matching qbPill (z=+0.95)
      qbArc.position.set(0, 1.44, 0);
      qbArc.castShadow = true;

      const viaRingGeo = new CylinderGeometry(0.1, 0.11, 0.64, 16);
      const viaQ1 = new Mesh(viaRingGeo, qArcMat);
      viaQ1.position.set(-1.78, 1.12, -0.5);
      const viaQ2 = new Mesh(viaRingGeo, qArcMat);
      viaQ2.position.set(1.78, 1.12, -0.5);
      const viaQb1 = new Mesh(viaRingGeo, qbArcMat);
      viaQb1.position.set(-1.78, 1.12, 0.5);
      const viaQb2 = new Mesh(viaRingGeo, qbArcMat);
      viaQb2.position.set(1.78, 1.12, 0.5);
      stage4.add(qArc, qbArc, viaQ1, viaQ2, viaQb1, viaQb2);

      // Centered Q (back) & Q-bar (front) status pillars
      const qPillMat = new MeshStandardMaterial({
        color: new Color("#1c283d"),
        emissive: new Color(PAL.signalHigh),
        emissiveIntensity: 0,
        roughness: 0.18,
      });
      const qbPillMat = new MeshStandardMaterial({
        color: new Color("#1c283d"),
        emissive: new Color(PAL.signalLow),
        emissiveIntensity: 0,
        roughness: 0.18,
      });
      const qPill = new Mesh(new CylinderGeometry(0.34, 0.4, 0.48, 28), qPillMat);
      qPill.position.set(0, 0.26, -0.95);
      const qbPill = new Mesh(new CylinderGeometry(0.34, 0.4, 0.48, 28), qbPillMat);
      qbPill.position.set(0, 0.26, 0.95);
      stage4.add(qPill, qbPill);

      // Retractable external Input Probe (pulses 1 into Node Q, then retracts UP & out!)
      const extProbe = new Group();
      const extShaft = new Mesh(
        new CylinderGeometry(0.11, 0.045, 2.4, 20),
        makeCopperMaterial(envMap, metalTex.roughMap, true),
      );
      extShaft.position.set(0, 2.7, -1.85);
      const extTipMat = new MeshStandardMaterial({
        color: new Color(PAL.signalHigh),
        emissive: new Color(PAL.signalHigh),
        emissiveIntensity: 3.2,
      });
      const extTip = new Mesh(new CylinderGeometry(0.13, 0.13, 0.22, 20), extTipMat);
      extTip.position.set(0, 1.5, -1.85);
      extProbe.add(extShaft, extTip);
      stage4.add(extProbe);

      stage4.visible = false;
      root.add(stage4);

      // =====================================================================
      // PORTRAIT 9:16 CINEMA CAMERA RIG (Hero always sits in upper-mid sweet spot!)
      // =====================================================================
      const cam0 = rig([
        { at: 0, pos: orbit(new Vector3(0, 0.35, 0), 4.8, 2.1, -18), look: new Vector3(0, 0.35, 0), mm: 34 },
        { at: fMelt, pos: orbit(new Vector3(0, 0.35, 0), 4.6, 2.5, 14), look: new Vector3(0, 0.3, 0), mm: 34 },
        { at: fCrystal + 14, pos: orbit(new Vector3(0, 1.5, 0), 6.4, 2.6, 46), look: new Vector3(0, 1.45, 0), mm: 32 },
        { at: fSlice + 14, pos: orbit(new Vector3(0, 1.1, 0), 6.2, 3.3, 84), look: new Vector3(0, 0.9, 0), mm: 31 },
        { at: fCarve + 10, pos: orbit(new Vector3(0, 0.9, 0), 6.9, 4.1, 118), look: new Vector3(0, 0.7, 0), mm: 30 },
        { at: fInside, pos: orbit(new Vector3(0, 0.85, 0), 6.5, 3.8, 146), look: new Vector3(0, 0.6, 0), mm: 30 },
      ]);

      const cam2 = rig([
        { at: fInside, pos: orbit(new Vector3(0, 0.55, 0), 8.2, 3.3, -18), look: new Vector3(0, 0.45, 0), mm: 31 },
        { at: fAddCharge, pos: orbit(new Vector3(0, 0.55, 0), 7.8, 3.0, -4), look: new Vector3(0, 0.45, 0), mm: 32 },
        { at: fDigOne, pos: orbit(new Vector3(0, 0.55, 0), 7.9, 3.1, 12), look: new Vector3(0, 0.45, 0), mm: 32 },
        { at: fWireTwo, pos: orbit(new Vector3(0, 0.55, 0), 8.4, 3.6, 22), look: new Vector3(0, 0.45, 0), mm: 31 },
      ]);

      const cam3 = rig([
        { at: fWireTwo, pos: orbit(new Vector3(0, 0.2, 0.3), 7.8, 7.6, -12), look: new Vector3(0, 0.1, 0.5), mm: 29 },
        { at: fSlidePar, pos: orbit(new Vector3(0, 0.2, 0.3), 7.8, 7.6, 4), look: new Vector3(0, 0.1, 0.5), mm: 29 },
        { at: fOrGate, pos: orbit(new Vector3(0, 0.2, 0.3), 8.4, 7.4, 14), look: new Vector3(0, 0.1, 0.4), mm: 29 },
        { at: fLoopTwo, pos: orbit(new Vector3(0, 0.2, 0.3), 8.6, 7.6, 22), look: new Vector3(0, 0.1, 0.4), mm: 29 },
      ]);

      const cam4 = rig([
        { at: fLoopTwo, pos: orbit(new Vector3(0, 0.65, 0), 8.2, 5.2, -16), look: new Vector3(0, 0.5, 0), mm: 30 },
        { at: fDisconnect, pos: orbit(new Vector3(0, 0.65, 0), 7.6, 4.7, 6), look: new Vector3(0, 0.5, 0), mm: 31 },
        { at: fWatch, pos: orbit(new Vector3(0, 0.65, 0), 8.0, 4.9, 26), look: new Vector3(0, 0.5, 0), mm: 30 },
        { at: end, pos: orbit(new Vector3(0, 0.65, 0), 8.6, 5.2, 42), look: new Vector3(0, 0.5, 0), mm: 30 },
      ]);

      const tmpM = new Matrix4();
      const tmpC = new Color();

      const pose = (t: number, camera: import("three").PerspectiveCamera) => {
        const s0 = t < fInside;
        const s2 = t >= fInside && t < fWireTwo;
        const s3 = t >= fWireTwo && t < fLoopTwo;
        const s4 = t >= fLoopTwo;

        stage0.visible = s0;
        stage2.visible = s2;
        stage3.visible = s3;
        stage4.visible = s4;

        // ---- STAGE 0: Sand -> Melt -> Crystal -> Wafers -> EUV Die ----
        if (s0) {
          const pMelt = easeInOut(seg(t, fMelt, fMelt + 26));
          const pGrow = easeOut(seg(t, fCrystal - 12, fCrystal + 26));
          const pSlice = easeInOut(seg(t, fSlice, fSlice + 28));
          const pCarve = easeInOut(seg(t, fCarve, fCarve + 26));
          const pThink = easeOut(seg(t, fThink - 8, fThink + 30));

          // Grain melts away
          grain.group.visible = pMelt < 0.96;
          grain.group.scale.setScalar(Math.max(0.01, 1 - pMelt * 0.92));
          grain.group.rotation.y = t * 0.015;
          grain.group.position.y = mix(0.72, 0.25, pMelt);

          // Molten pool glows through melt -> crystal growth, then recedes on slice
          const poolVis = pMelt * (1 - pSlice);
          moltenPool.visible = poolVis > 0.02;
          moltenPool.scale.set(0.25 + 0.75 * poolVis, 1, 0.25 + 0.75 * poolVis);
          moltenMat.emissiveIntensity = 1.6 + poolVis * 2.1;
          moltenTex.offset.set(t * 0.0025, t * 0.0018);

          // Tall gleaming crystal boule
          const ingVis = pGrow * (1 - pSlice);
          ingot.visible = ingVis > 0.02;
          ingot.scale.set(0.5 + 0.5 * ingVis, Math.max(0.01, ingVis), 0.5 + 0.5 * ingVis);
          ingot.rotation.y = t * 0.024;

          // Sliced rainbow wafers separate into a crisp vertical cascade (vanish 100% before EUV!)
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

          // Violet EUV cone + optical emitter sweeps & ignites glowing carved silicon die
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

        // ---- STAGE 2: Cutaway 3D MOSFET ----
        if (s2) {
          let gateLv = 0;
          if (t < fAddCharge) {
            gateLv = 0;
          } else if (t < fZeroMoving) {
            gateLv = easeInOut(seg(t, fAddCharge, fBridge + 8));
          } else {
            // Crisp deterministic silent switching (4 states) during "Zero moving parts."
            const u = Math.floor((t - fZeroMoving) / 10);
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

          // Repel amber P-type holes downward out of the channel when golden Gate field activates!
          for (let i = 0; i < holeCount; i++) {
            const hs = holeSeeds[i];
            const y = hs.yBase - gateLv * 0.42;
            tmpM.makeScale(1, 1, 1);
            tmpM.setPosition(hs.x, y, hs.z);
            holes.setMatrixAt(i, tmpM);
          }
          holes.instanceMatrix.needsUpdate = true;

          heroLight.color.set(gateLv > 0.35 ? PAL.signalHigh : "#6ca8ff");
          heroLight.intensity = 1.6 + gateLv * 1.4;
          aim(camera, cam2(t));
          return;
        }

        // ---- STAGE 3: Portrait Vertical Highway AND (Series) -> OR (Parallel) ----
        if (s3) {
          const morph = easeInOut(seg(t, fSlidePar, fSlidePar + 24));
          // Position morph: Series (z = -1.85 / +1.85) -> Parallel (x = -1.62 / +1.62)
          gateT1.group.position.set(mix(0, -1.62, morph), 0, mix(-1.85, 0, morph));
          gateT2.group.position.set(mix(0, 1.62, morph), 0, mix(1.85, 0, morph));

          serGroup.visible = morph < 0.85;
          serGroup.scale.setScalar(Math.max(0.01, 1 - morph));
          parGroup.visible = morph > 0.15;
          parGroup.scale.setScalar(Math.max(0.01, morph));

          let aOn = 0;
          let bOn = 0;
          if (t < fBothOpen) {
            // Series test 1: A = 1, B = 0 -> blocked halfway!
            aOn = easeOut(seg(t, fWireTwo + 8, fWireTwo + 22));
            bOn = 0;
          } else if (t < fSlidePar) {
            // Series test 2: Both A = 1 & B = 1 -> AND gate ignites!
            aOn = 1;
            bOn = easeOut(seg(t, fBothOpen, fAndGate + 4));
          } else if (t < fEither + 6) {
            // Parallel test 1: ONLY A = 1, B = 0 -> left lane conducts -> OUT = 1!
            aOn = 1;
            bOn = 0;
          } else {
            // Parallel test 2: Flip to A = 0, B = 1 -> right lane conducts -> OUT = 1!
            const flip = easeInOut(seg(t, fEither + 6, fOrGate + 4));
            aOn = 1 - flip;
            bOn = flip;
          }

          const outOn = morph < 0.5 ? aOn * bOn : Math.max(aOn, bOn);
          const flowPhase = Math.max(0, (t - fWireTwo) / 30);

          gateT1.update({ gateLevel: aOn, sourceLive: 1, flowPhase, showField: aOn });
          gateT2.update({
            gateLevel: bOn,
            sourceLive: morph < 0.5 ? aOn : 1,
            flowPhase,
            showField: bOn,
          });

          // Series traces
          serIn.setActive(0.9, PAL.signalHigh);
          serMid.setActive(aOn * 0.9, PAL.signalHigh);
          serOut.setActive(outOn * 0.95, PAL.signalHigh);
          serGA.setActive(aOn * 0.9, PAL.signalGate);
          serGB.setActive(bOn * 0.9, PAL.signalGate);

          // Parallel traces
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

          beacon3.setLit(outOn, PAL.signalHigh);
          b3DropMat.emissive.set(PAL.signalHigh);
          b3DropMat.emissiveIntensity = outOn * 0.68;

          heroLight.color.set(outOn > 0.3 ? PAL.signalHigh : PAL.signalGate);
          heroLight.intensity = 1.6 + outOn * 1.4;
          aim(camera, cam3(t));
          return;
        }

        // ---- STAGE 4: Grounded Cross-Coupled Inverter Memory Loop ----
        const pLatch = easeOut(seg(t, fNoseTail - 6, fNoseTail + 20));
        const pRetract = easeInOut(seg(t, fDisconnect, fDisconnect + 24));
        const flowPhase = Math.max(0, (t - fLoopTwo) / 30);

        // Node Q (back arc) latches HIGH (1, cyan), Node Q-bar (front arc) locks LOW (0, dark rose)
        const qVal = pLatch;
        const qbVal = 0.06;

        inv1.update({ gateLevel: qbVal, sourceLive: 1, flowPhase, showField: 0.15 });
        inv2.update({ gateLevel: qVal, sourceLive: 1, flowPhase, showField: qVal });

        qArcMat.color.set(qVal > 0.35 ? PAL.signalHigh : "#9a5c3a");
        qArcMat.emissive.set(PAL.signalHigh);
        qArcMat.emissiveIntensity = qVal * 0.92;

        qbArcMat.color.set("#8f4a40");
        qbArcMat.emissive.set(PAL.signalLow);
        qbArcMat.emissiveIntensity = pLatch * 0.25;

        qPillMat.emissiveIntensity = qVal * 1.35;
        qPillMat.color.set(qVal > 0.35 ? PAL.signalHigh : "#1c283d");
        qbPillMat.emissiveIntensity = pLatch * 0.28;

        // Input probe descends -> touches Q -> physically retracts straight UP out of sight!
        extProbe.visible = pRetract < 0.98;
        extProbe.position.y = mix(0, 5.2, pRetract);
        extTipMat.emissiveIntensity = (1 - pRetract) * 3.2;

        heroLight.color.set(PAL.signalHigh);
        heroLight.intensity = 2.0 + qVal * 0.9;
        const sh4 = shake(t, [{ at: fLock, amp: 0.4, len: 10 }]);
        aim(camera, cam4(t), sh4);
      };

      return { root, pose };
    };
  }, [
    fMelt,
    fCrystal,
    fSlice,
    fCarve,
    fThink,
    fHow,
    fInside,
    fAddCharge,
    fField,
    fBridge,
    fDigOne,
    fZeroMoving,
    fWireTwo,
    fBothOpen,
    fAndGate,
    fSlidePar,
    fEither,
    fOrGate,
    fLoopTwo,
    fNoseTail,
    fDisconnect,
    fLock,
    fWatch,
    end,
  ]);

  // Dynamic HUD state values matching 3D stage live!
  const mosfetOn =
    frame >= fAddCharge + 10 &&
    (frame < fZeroMoving || Math.floor((frame - fZeroMoving) / 10) % 2 === 1);
  const andBoth = frame >= fBothOpen + 12 && frame < fSlidePar;
  const orFlip = frame >= fEither + 12;
  const isDisconnected = frame >= fDisconnect + 12;

  return (
    <AbsoluteFill style={{ backgroundColor: PAL.bgLab }}>
      <Stage3D
        mood="lab"
        bgColor={PAL.bgLab}
        fogDensity={0.017}
        exposure={0.88}
        bloom={{ strength: 0.28, radius: 0.42, threshold: 1.42 }}
        build={build}
      >
        {/* Stage 0 Top Pills */}
        <ShortTopHud tag="QUARTZ · SiO₂" accent={C.gold} from={4} to={fMelt - 2} />
        <ShortTopHud tag="1,414°C MELT" accent="#ff7d26" from={fMelt} to={fCrystal - 12} />
        <ShortTopHud tag="SILICON CRYSTAL" accent={C.cyan} from={fCrystal - 10} to={fSlice - 2} />
        <ShortTopHud tag="SLICED WAFERS" accent={C.cyan} from={fSlice} to={fCarve - 2} />
        <ShortTopHud tag="EUV · 13.5 nm" accent="#b585ff" from={fCarve} to={fHow - 2} />

        {/* Beat 1: Full-screen Portrait-Symmetrical Kinetic Punch Slam "HOW?" */}
        <Sequence from={fHow} durationInFrames={Math.max(24, fInside - fHow)}>
          <ShortKineticPunch
            word="HOW?"
            sub="DEAD ROCK → THOUGHT"
            color={C.gold}
          />
        </Sequence>

        {/* Stage 2: Cutaway MOSFET Top HUD + Live Binary Pill */}
        <ShortTopHud
          tag="MOSFET TRANSISTOR"
          accent={mosfetOn ? C.cyan : C.gold}
          from={fInside + 4}
          to={fWireTwo - 4}
          badges={
            frame >= fZeroV
              ? [
                  {
                    label: "GATE",
                    value: mosfetOn ? "+1 V" : "0 V",
                    active: mosfetOn,
                    tone: "gold",
                  },
                  {
                    label: "OUT",
                    value: mosfetOn ? "1" : "0",
                    active: mosfetOn,
                    tone: "cyan",
                  },
                ]
              : undefined
          }
        />

        {/* Stage 3: AND Gate -> OR Gate Live HUD */}
        <ShortTopHud
          tag="AND GATE · SERIES"
          accent={andBoth ? C.cyan : C.gold}
          from={fWireTwo + 4}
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
          from={fSlidePar + 10}
          to={fLoopTwo - 4}
          badges={[
            { label: "A", value: orFlip ? "0" : "1", active: !orFlip, tone: "gold" },
            { label: "B", value: orFlip ? "1" : "0", active: orFlip, tone: "gold" },
            { label: "OUT", value: "1", active: true, tone: "cyan" },
          ]}
        />

        {/* Stage 4: Cross-Coupled SRAM Memory Loop Live HUD */}
        <ShortTopHud
          tag="SRAM MEMORY LOOP"
          accent={C.cyan}
          from={fLoopTwo + 4}
          to={fWatch - 4}
          badges={[
            {
              label: "INPUT",
              value: isDisconnected ? "OFF" : "PULSE 1",
              active: !isDisconnected,
              tone: isDisconnected ? "red" : "gold",
            },
            {
              label: "STORED",
              value: frame >= fNoseTail ? "1" : "0",
              active: frame >= fNoseTail,
              tone: "cyan",
            },
          ]}
        />

        {/* Self-Generated Pixel-Authentic YouTube End-Card */}
        <ShortEndCard startFrame={fWatch - 4} />

        {/* Burned-In Word-Synced Captions (Shorts & Reels Safe Zone) */}
        <ShortSubtitleLayer />

        <ChapterFade durationInFrames={end} fadeIn={6} fadeOut={10} />
      </Stage3D>

      {/* Studio Voiceover + Subtle Synchronized 3D SFX */}
      <Audio src={staticFile("sandtothink/short-voiceover.wav")} />
      <Audio src={staticFile("sandtothink/short-sfx.wav")} volume={0.34} />
    </AbsoluteFill>
  );
};
