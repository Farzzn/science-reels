// Standalone 9:16 Vertical 3D Physics Short: "Drill a Hole Through Earth" (~81.5s, 1080x1920 @ 30fps)
// Built on FastStage3D (single-pass ACESFilmic PBR + native GLSL Rayleigh atmosphere, zero 10-pass
// CPU bloom overhead -> 3-4x faster on Kaggle CPU --gl=swangle & silky smooth in Remotion Studio!).
//
// Beats:
//  0. Full 3D Earth (Texas at top -> Indian Ocean antipode at bottom): laser vacuum tunnel drills straight through
//  1. Cutaway reveals crust, crimson mantle, molten outer core & white-hot iron inner core; capsule plunges past 28,000 km/h
//  2. Shell Theorem in 3D: outer rock shell cancels out -> shrinking glowing inner sphere pulls linearly (F = -kr)
//  3. Core flythrough: gravity hits 0.0 m/s^2 at peak speed -> flips upward -> gentle stop at Indian Ocean in 42:00
//  4. Periodic Simple Harmonic Motion: 84-min (~90-min) round trip locked horizontally with a 3D Low-Earth Orbit Satellite!
//  5. Chord Twist: 3 straight tunnels (Texas-Indian Ocean, Texas-Tokyo, New York-London) all arrive simultaneously in 42:00!
import React, { useMemo } from "react";
import {
  AbsoluteFill,
  Audio,
  staticFile,
  useCurrentFrame,
} from "remotion";
import {
  AdditiveBlending,
  BufferGeometry,
  CircleGeometry,
  Color,
  ConeGeometry,
  CylinderGeometry,
  DirectionalLight,
  DoubleSide,
  Float32BufferAttribute,
  Group,
  HemisphereLight,
  InstancedMesh,
  Matrix4,
  Mesh,
  MeshBasicMaterial,
  MeshStandardMaterial,
  Plane,
  PointLight,
  Points,
  PointsMaterial,
  Quaternion,
  RingGeometry,
  SphereGeometry,
  TorusGeometry,
  Vector3,
} from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import shortData from "../../public/earthtunnel/short-words.json";
import { C, FPS, glow, INTER, MONO } from "../FiveHundredMileEmail/theme";
import { aim, orbit, rig, shake } from "../kit/motion/camera";
import { ChapterFade } from "../SandToThink/hud";
import { clamp01, easeInOut, easeOut, mix, mulberry32, seg } from "../SandToThink/pbr";
import { FastStage3D } from "./FastStage3D";
import { UsaTexasMap } from "./UsaTexasMap";
import {
  latLonToVec3,
  makeAtmosphereMaterial,
  makeEarthInteriorTexture,
  makeEarthTextures,
} from "./earthTextures";

type ShortWord = { w: string; k: string; s: number; e: number };
const SHORT_WORDS = shortData.words as ShortWord[];

// 79.35s voiceover + 2.15s clean finale hold = 81.5s (2,445 frames — dead center of 1:00-1:30!)
export const EARTH_TUNNEL_SHORT_FRAMES = Math.ceil((shortData.duration + 2.15) * FPS);

const norm = (s: string) =>
  s
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[’']/g, "'")
    .replace(/[^a-z0-9']/g, "");

export const ecue = (phrase: string, occurrence = 0, offsetSec = 0): number => {
  const target = norm(phrase);
  let seen = 0;
  for (let i = 0; i < SHORT_WORDS.length; i++) {
    let acc = "";
    for (let j = i; j < SHORT_WORDS.length && acc.length < target.length; j++) {
      acc += norm(SHORT_WORDS[j].w);
      if (acc === target) {
        if (seen === occurrence) return Math.round((SHORT_WORDS[i].s + offsetSec) * FPS);
        seen++;
        break;
      }
      if (!target.startsWith(acc)) break;
    }
  }
  return -1;
};

const fmtMinSec = (minutes: number): string => {
  const totalSec = Math.max(0, Math.round(minutes * 60));
  const m = Math.floor(totalSec / 60);
  const s = totalSec % 60;
  const mStr = m < 10 ? `0${m}` : `${m}`;
  const sStr = s < 10 ? `0${s}` : `${s}`;
  return `${mStr}:${sStr}`;
};

// ===========================================================================
// 1. BORDERLESS WORD-SYNCED FLOATING CAPTIONS (NO BOX BACKGROUND!)
// ===========================================================================
const KEYWORD_SET = new Set([
  "tunnel",
  "earth",
  "texas",
  "indian",
  "ocean",
  "vacuum",
  "gravity",
  "mantle",
  "twentyeight",
  "thousand",
  "cancels",
  "shrinking",
  "sphere",
  "iron",
  "core",
  "zero",
  "peaks",
  "fortytwo",
  "minutes",
  "oscillating",
  "spring",
  "eightyfour",
  "ninety",
  "satellite",
  "orbit",
  "twist",
  "cities",
  "new",
  "york",
  "london",
  "tokyo",
  "slope",
  "anywhere",
]);

const EarthSubtitleLayer: React.FC = () => {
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
          columnGap: 18,
          rowGap: 8,
          maxWidth: 960,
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
                WebkitTextStroke: "3px rgba(3, 7, 18, 0.94)",
                paintOrder: "stroke fill",
                textShadow: isCurrent
                  ? `0 5px 18px rgba(0, 0, 0, 0.98), ${glow(C.gold, 10)}`
                  : "0 5px 18px rgba(0, 0, 0, 0.98), 0 0 28px rgba(0, 0, 0, 0.88)",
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

// Pure SVG inline vector icons (zero missing-glyph tofu boxes on Linux / Kaggle containers!)
const SvgArrowRight: React.FC = () => (
  <svg
    width={26}
    height={18}
    viewBox="0 0 26 18"
    fill="none"
    stroke="currentColor"
    strokeLinecap="round"
    strokeLinejoin="round"
    style={{ display: "inline-block", flexShrink: 0 }}
  >
    <path d="M2 9h20M16 3l6 6-6 6" strokeWidth={2.8} />
  </svg>
);

const SvgArrowBoth: React.FC = () => (
  <svg
    width={30}
    height={18}
    viewBox="0 0 30 18"
    fill="none"
    stroke="currentColor"
    strokeLinecap="round"
    strokeLinejoin="round"
    style={{ display: "inline-block", flexShrink: 0 }}
  >
    <path d="M3 9h24M8.5 3.5L3 9l5.5 5.5M21.5 3.5L27 9l-5.5 5.5" strokeWidth={2.6} />
  </svg>
);

const SvgApprox: React.FC = () => (
  <svg
    width={26}
    height={22}
    viewBox="0 0 26 22"
    fill="none"
    stroke="currentColor"
    strokeLinecap="round"
    strokeLinejoin="round"
    style={{ display: "inline-block", flexShrink: 0 }}
  >
    <path d="M2 7.5 Q7.5 3 13 7.5 T24 7.5 M2 15 Q7.5 10.5 13 15 T24 15" strokeWidth={3.2} />
  </svg>
);

// ===========================================================================
// 2. COMPACT VERTICAL TELEMETRY TOP HUD (SAFE ZONE: TOP 122px)
// ===========================================================================
const EarthTopHud: React.FC<{
  tag: React.ReactNode;
  accent: string;
  badges?: {
    label: string;
    value: React.ReactNode;
    active: boolean;
    tone?: "cyan" | "gold" | "green";
    big?: boolean;
  }[];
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
        top: 122,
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
          padding: "12px 30px",
          borderRadius: 999,
          backgroundColor: "rgba(4, 10, 24, 0.82)",
          border: `1.5px solid ${accent}88`,
          boxShadow: `0 10px 30px rgba(0, 0, 0, 0.65), ${glow(accent, 9)}`,
        }}
      >
        <div
          style={{
            width: 12,
            height: 12,
            borderRadius: "50%",
            backgroundColor: accent,
            boxShadow: glow(accent, 8),
          }}
        />
        <span
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 10,
            fontFamily: MONO,
            fontWeight: 800,
            fontSize: 30,
            letterSpacing: 2.6,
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
            borderRadius: 18,
            backgroundColor: "rgba(4, 10, 24, 0.84)",
            border: "1.5px solid rgba(90, 175, 255, 0.3)",
            boxShadow: "0 10px 30px rgba(0, 0, 0, 0.74)",
          }}
        >
          {badges.map((b, idx) => {
            const col =
              b.tone === "gold"
                ? C.gold
                : b.tone === "green"
                  ? "#36ff98"
                  : C.cyan;
            return (
              <div key={idx} style={{ display: "flex", alignItems: "center", gap: 10 }}>
                <span
                  style={{
                    fontFamily: MONO,
                    fontWeight: 800,
                    fontSize: 23,
                    color: "#c6d6f5",
                    letterSpacing: 1.0,
                  }}
                >
                  {b.label}
                </span>
                <span
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 8,
                    fontFamily: MONO,
                    fontWeight: 900,
                    fontSize: b.big ? 42 : 34,
                    lineHeight: 1.08,
                    padding: b.big ? "7px 20px" : "6px 16px",
                    borderRadius: 10,
                    color: b.active ? "#040814" : C.white,
                    backgroundColor: b.active ? col : "rgba(52, 236, 255, 0.14)",
                    border: `2px solid ${col}`,
                    boxShadow: b.active ? glow(col, 9) : "none",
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

// Minimal crisp world-anchor pills ("TEXAS" at top rim, "INDIAN OCEAN" at bottom rim, chord legend)
const PinBadge: React.FC<{
  text: React.ReactNode;
  color: string;
  top?: number;
  bottom?: number;
  left?: number;
  right?: number;
  from: number;
  to: number;
}> = ({ text, color, top, bottom, left, right, from, to }) => {
  const frame = useCurrentFrame();
  if (frame < from || frame > to) return null;
  const op = Math.min(easeOut((frame - from) / 10), clamp01((to - frame) / 10));
  return (
    <div
      style={{
        position: "absolute",
        top,
        bottom,
        left,
        right,
        display: "flex",
        justifyContent: left === undefined && right === undefined ? "center" : undefined,
        width: left === undefined && right === undefined ? "100%" : undefined,
        pointerEvents: "none",
        opacity: op,
      }}
    >
      <div
        style={{
          display: "inline-flex",
          alignItems: "center",
          gap: 11,
          padding: "9px 22px",
          borderRadius: 999,
          backgroundColor: "rgba(3, 8, 20, 0.82)",
          border: `1.5px solid ${color}aa`,
          fontFamily: MONO,
          fontWeight: 900,
          fontSize: 30,
          letterSpacing: 1.8,
          color,
          textTransform: "uppercase",
          boxShadow: "0 8px 24px rgba(0, 0, 0, 0.75)",
        }}
      >
        <div style={{ width: 10, height: 10, borderRadius: "50%", backgroundColor: color }} />
        {text}
      </div>
    </div>
  );
};

// Clean standalone finale title stamp (zero channel plug!)
const FinaleStamp: React.FC<{ startFrame: number }> = ({ startFrame }) => {
  const frame = useCurrentFrame();
  const local = frame - startFrame;
  if (local < 0) return null;
  const op = easeOut(local / 18);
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
        textAlign: "center",
        pointerEvents: "none",
        opacity: op,
        transform: `translateY(${((1 - op) * 18).toFixed(1)}px)`,
      }}
    >
      <div
        style={{
          fontFamily: MONO,
          fontWeight: 800,
          fontSize: 28,
          letterSpacing: 4,
          color: C.gold,
          textTransform: "uppercase",
        }}
      >
        THE GRAVITY TRAIN
      </div>
      <div
        style={{
          marginTop: 10,
          fontFamily: INTER,
          fontWeight: 900,
          fontSize: 64,
          lineHeight: 1.08,
          color: C.white,
          WebkitTextStroke: "2px rgba(3, 7, 18, 0.9)",
          paintOrder: "stroke fill",
          textShadow: `${glow(C.cyan, 14)}, 0 10px 28px rgba(0, 0, 0, 0.94)`,
        }}
      >
        Anywhere on Earth ·{" "}
        <span style={{ color: C.cyan, fontSize: 76 }}>42 Min</span>
      </div>
    </div>
  );
};

// ===========================================================================
// 3. MAIN 9:16 3D COMPOSITION: EarthTunnelShort
// ===========================================================================
export const EarthTunnelShort: React.FC = () => {
  const frame = useCurrentFrame();

  // Exact Whisper phrase cues
  const fTexas = ecue("starting in Texas");
  const fIndian0 = ecue("Indian Ocean", 0);
  const fLetGo = ecue("let go");
  const fSurface = ecue("At the surface");
  const fPlunge = ecue("You plunge past");
  const fSpeed28 = ecue("twenty-eight thousand");
  const fDeeper = ecue("As you fall deeper");
  const fCancels = ecue("cancels out");
  const fShrinking = ecue("shrinking sphere");
  const fCore = ecue("Right at the iron core");
  const fSpeedPeaks = ecue("yet your speed");
  const fRocket = ecue("You rocket straight");
  const fStop42 = ecue("forty-two minutes", 0);
  const fOscStart = ecue("Don't grab the edge");
  const fSpring = ecue("giant spring");
  const fMin84 = ecue("eighty-four minutes");
  const fAlmost90 = ecue("almost ninety");
  const fSat = ecue("satellite skimming");
  const fTwist = ecue("Now the craziest twist");
  const fNyLon = ecue("New York to London");
  const fTexTok = ecue("Texas to Tokyo");
  const fDropAll = ecue("Drop anywhere");
  const fFinal42 = ecue("forty-two minutes", 1);
  const end = EARTH_TUNNEL_SHORT_FRAMES;

  const R = 2.95;
  const tCrustEnd = fPlunge + 68;            // ~507 ("crust and glowing mantle")
  const tCoreArrive = fCore + 11;            // ~957 ("at the iron core")
  const tCoreSettleStart = tCoreArrive - 60; // ~897
  const tCoreResume = fSpeedPeaks + 6;       // ~1064 ("yet your speed peaks")

  // Compute live exact physics phase theta(frame) so 3D capsule AND top telemetry HUD stay 100% locked!
  const getDropTheta = (fr: number): number => {
    if (fr < fLetGo) return 0;
    if (fr < tCoreArrive) {
      let rNorm: number;
      if (fr < tCrustEnd) {
        // Drops visibly inside the crust & glowing crimson mantle during "plunge past the crust and glowing mantle"!
        const u1 = seg(fr, fLetGo, tCrustEnd);
        rNorm = 1.0 - 0.25 * Math.pow(u1, 1.42);
      } else if (fr < tCoreSettleStart) {
        // Smooth C1 descent through outer core during Shell Theorem
        const u2 = seg(fr, tCrustEnd, tCoreSettleStart);
        rNorm = 0.75 - 0.696 * u2;
      } else {
        // Gently settles right onto dead-center iron core (rNorm = 0)
        const b = seg(fr, tCoreSettleStart, tCoreArrive);
        rNorm = 0.054 * (1 - b) * (1 - b);
      }
      return Math.acos(clamp01(rNorm));
    }
    if (fr < tCoreResume) {
      // Holds dead-center at iron core (gravity = 0.0 m/s^2) until "yet your speed peaks"!
      return Math.PI * 0.5;
    }
    if (fr < fOscStart) {
      // Rockets briskly on "yet your speed peaks" -> decelerates smoothly to Indian Ocean in 42:00!
      return Math.PI * 0.5 + easeOut(seg(fr, tCoreResume, fStop42 + 12)) * (Math.PI * 0.5);
    }
    // Harmonic oscillation synced with LEO satellite (1.4 full oscillations from fOscStart to fTwist!)
    const u = seg(fr, fOscStart, fTwist);
    return Math.PI + u * Math.PI * 2.8;
  };

  const build = useMemo(() => {
    return () => {
      const root = new Group();
      const rand = mulberry32(4211);

      // ---- 1. Deep Space Starfield Dome ----
      const starN = 420;
      const starPos = new Float32Array(starN * 3);
      for (let i = 0; i < starN; i++) {
        const theta = rand() * Math.PI * 2;
        const phi = Math.acos(2 * rand() - 1);
        const rad = 28 + rand() * 34;
        starPos[i * 3] = rad * Math.sin(phi) * Math.cos(theta);
        starPos[i * 3 + 1] = rad * Math.cos(phi);
        starPos[i * 3 + 2] = rad * Math.sin(phi) * Math.sin(theta);
      }
      const starGeo = new BufferGeometry();
      starGeo.setAttribute("position", new Float32BufferAttribute(starPos, 3));
      const stars = new Points(
        starGeo,
        new PointsMaterial({ color: "#d6e8ff", size: 0.14, transparent: true, opacity: 0.78 }),
      );
      root.add(stars);

      // ---- 2. Physical Orbital Sunlight + Core Warm Bounce (Zero Shadow Map Overhead!) ----
      root.add(new HemisphereLight("#9ecbff", "#0b1528", 0.72));
      const sun = new DirectionalLight("#fff7ea", 2.45);
      sun.position.set(10, 7, 12);
      root.add(sun);
      const rimBlue = new DirectionalLight("#38b6ff", 1.15);
      rimBlue.position.set(-10, -4, -9);
      root.add(rimBlue);
      const coreLight = new PointLight("#ff9838", 1.8, 12, 1.8);
      coreLight.position.set(0, 0, 1.2);
      root.add(coreLight);

      // ---- 3. Photorealistic 3D Earth with Surgical Z=0 Cutaway Clipping Planes ----
      const earthTex = makeEarthTextures();
      const interiorTex = makeEarthInteriorTexture();

      // Rotate Earth so Texas (30N, 98W) sits EXACTLY at top (0, +R, 0) and Indian Ocean (30S, 82E) at bottom (0, -R, 0),
      // then spin around Y so North America & the highlighted golden Texas patch face the close-up camera!
      const vTexas = latLonToVec3(30, -98, 1).normalize();
      const baseTilt = new Quaternion().setFromUnitVectors(vTexas, new Vector3(0, 1, 0));
      const spinY = new Quaternion().setFromAxisAngle(new Vector3(0, 1, 0), -0.55);
      const earthTiltQ = spinY.multiply(baseTilt);

      const clipBack = new Plane(new Vector3(0, 0, -1), 0.005); // keeps z <= 0
      const clipFront = new Plane(new Vector3(0, 0, 1), 0.005); // keeps z >= 0

      const earthGroup = new Group();
      const sphereGeo = new SphereGeometry(R, 64, 48);

      // Back Hemisphere (always solid until Chord Twist hologram!)
      const backEarthMat = new MeshStandardMaterial({
        map: earthTex.map,
        roughnessMap: earthTex.roughMap,
        roughness: 0.75,
        metalness: 0.08,
        clippingPlanes: [clipBack],
        transparent: true,
        opacity: 1,
      });
      const backEarth = new Mesh(sphereGeo, backEarthMat);
      backEarth.quaternion.copy(earthTiltQ);
      earthGroup.add(backEarth);

      // Front Hemisphere (starts solid full blue marble -> fades open cleanly into surgical cutaway!)
      const frontEarthMat = new MeshStandardMaterial({
        map: earthTex.map,
        roughnessMap: earthTex.roughMap,
        roughness: 0.75,
        metalness: 0.08,
        clippingPlanes: [clipFront],
        transparent: true,
        opacity: 1,
      });
      const frontEarth = new Mesh(sphereGeo, frontEarthMat);
      frontEarth.quaternion.copy(earthTiltQ);
      earthGroup.add(frontEarth);

      // Subtle cloud layer (fades with front hemisphere!)
      const cloudMat = new MeshStandardMaterial({
        map: earthTex.cloudMap,
        transparent: true,
        opacity: 0.45,
        depthWrite: false,
        roughness: 0.9,
      });
      const clouds = new Mesh(new SphereGeometry(R * 1.012, 48, 36), cloudMat);
      clouds.quaternion.copy(earthTiltQ);
      earthGroup.add(clouds);

      // Native single-pass Rayleigh blue atmospheric Fresnel limb glow
      const atmoMat = makeAtmosphereMaterial("#3bbcff", 1.15);
      const atmo = new Mesh(new SphereGeometry(R * 1.075, 48, 36), atmoMat);
      earthGroup.add(atmo);

      // Flat Geological Interior Cross-Section Disc (Crust -> Mantle -> Outer Core -> Iron Inner Core)
      const interiorMat = new MeshBasicMaterial({
        map: interiorTex,
        transparent: true,
        opacity: 0,
        depthWrite: false,
        side: DoubleSide,
      });
      const interiorDisc = new Mesh(new CircleGeometry(R * 0.996, 64), interiorMat);
      interiorDisc.position.set(0, 0, 0.01);
      earthGroup.add(interiorDisc);

      // Subtle translucent glass wireframe shell for Chord Twist hologram mode
      const holoMat = new MeshBasicMaterial({
        color: new Color("#34ecff"),
        wireframe: true,
        transparent: true,
        depthWrite: false,
        opacity: 0,
      });
      const holoShell = new Mesh(new SphereGeometry(R * 1.004, 24, 18), holoMat);
      earthGroup.add(holoShell);
      root.add(earthGroup);

      // ---- 4. Texas (Top) & Indian Ocean (Bottom) Glowing Surface Ports + Vacuum Tunnel Shaft ----
      const makePortRing = (pos: Vector3, normal: Vector3, hex: string) => {
        const g = new Group();
        const mat = new MeshBasicMaterial({ color: new Color(hex) });
        const ring = new Mesh(new TorusGeometry(0.24, 0.04, 12, 32), mat);
        ring.quaternion.setFromUnitVectors(new Vector3(0, 0, 1), normal.clone().normalize());
        g.position.copy(pos);
        g.add(ring);
        return { group: g, mat };
      };
      const portTexas = makePortRing(new Vector3(0, R + 0.02, 0), new Vector3(0, 1, 0), "#ffc442");
      const portIndian = makePortRing(new Vector3(0, -R - 0.02, 0), new Vector3(0, -1, 0), "#34ecff");
      root.add(portTexas.group, portIndian.group);

      // 3D Surface Map Pin at Texas (hands off cleanly from 2D USA Map -> 3D close-up!)
      const pin3dGroup = new Group();
      pin3dGroup.position.set(0, R + 0.025, 0);
      const pinBaseRing = new Mesh(
        new TorusGeometry(0.095, 0.016, 10, 28).rotateX(Math.PI / 2),
        new MeshBasicMaterial({ color: new Color("#ffc442") }),
      );
      const pinStem = new Mesh(
        new CylinderGeometry(0.014, 0.008, 0.25, 12),
        new MeshBasicMaterial({ color: new Color("#f3f7ff") }),
      );
      pinStem.position.y = 0.12;
      const pinHead = new Mesh(
        new SphereGeometry(0.072, 16, 14),
        new MeshStandardMaterial({
          color: new Color("#ff3b5c"),
          emissive: new Color("#ff2244"),
          emissiveIntensity: 0.45,
          roughness: 0.25,
        }),
      );
      pinHead.position.y = 0.26;
      pin3dGroup.add(pinBaseRing, pinStem, pinHead);
      pin3dGroup.visible = false;
      root.add(pin3dGroup);

      // Rotating 3D Surface Boring Drill Rig + Sleek Glowing Crater Collar at Texas
      const drillRigGroup = new Group();
      drillRigGroup.position.set(0, R + 0.03, 0);
      const craterMat = new MeshStandardMaterial({
        color: new Color("#ff9824"),
        emissive: new Color("#ff7214"),
        emissiveIntensity: 1.25,
        roughness: 0.3,
      });
      const craterRing = new Mesh(
        new TorusGeometry(0.11, 0.028, 12, 32).rotateX(Math.PI / 2),
        craterMat,
      );
      const drillCollar = new Mesh(
        new CylinderGeometry(0.062, 0.018, 0.56, 8),
        new MeshStandardMaterial({
          color: new Color("#ffd466"),
          emissive: new Color("#ff9f2e"),
          emissiveIntensity: 0.45,
          metalness: 0.88,
          roughness: 0.22,
        }),
      );
      drillCollar.position.y = 0.26;
      const drillLaserCore = new Mesh(
        new CylinderGeometry(0.024, 0.024, 0.95, 12),
        new MeshBasicMaterial({ color: new Color("#88f5ff"), transparent: true, opacity: 0.85 }),
      );
      drillLaserCore.position.y = 0.1;
      drillRigGroup.add(craterRing, drillCollar, drillLaserCore);
      drillRigGroup.visible = false;
      root.add(drillRigGroup);

      // 32 Instanced Glowing Molten / Cyan Spark Particles erupting from Texas drill crater
      const sparkCount = 32;
      const sparkMat = new MeshBasicMaterial({ color: new Color("#ffd266") });
      const sparksMesh = new InstancedMesh(
        new SphereGeometry(0.038, 8, 6),
        sparkMat,
        sparkCount,
      );
      const sparkRand = mulberry32(4299);
      const sparkSeeds = Array.from({ length: sparkCount }, () => {
        const ang = sparkRand() * Math.PI * 2;
        const vr = 0.45 + sparkRand() * 0.85;
        return {
          vx: Math.cos(ang) * vr,
          vz: Math.sin(ang) * vr,
          vy: 1.15 + sparkRand() * 1.1,
          phase: sparkRand(),
          sc: 0.65 + sparkRand() * 0.75,
        };
      });
      sparksMesh.visible = false;
      root.add(sparksMesh);

      // Primary Vertical Vacuum Tunnel Shaft (drills cleanly from Texas y=+R down to Indian Ocean y=-R!)
      const shaftGroup = new Group();
      const shaftMat = new MeshStandardMaterial({
        color: new Color("#1c3852"),
        emissive: new Color("#34ecff"),
        emissiveIntensity: 0.45,
        transparent: true,
        opacity: 0.52,
        roughness: 0.25,
        metalness: 0.6,
      });
      const shaftTube = new Mesh(new CylinderGeometry(0.16, 0.16, R * 2, 20, 1, true), shaftMat);
      shaftTube.position.set(0, 0, 0.08);
      shaftGroup.add(shaftTube);

      // 10 Vacuum Containment Rings snapping sequentially along the tunnel shaft during sealing
      const vacRingsGroup = new Group();
      const vacRingMat = new MeshStandardMaterial({
        color: new Color("#56e8ff"),
        emissive: new Color("#34ecff"),
        emissiveIntensity: 0.75,
        metalness: 0.7,
        roughness: 0.2,
      });
      const vacRingGeo = new TorusGeometry(0.19, 0.024, 8, 24).rotateX(Math.PI / 2);
      const vacRings: Mesh[] = [];
      for (let i = 0; i < 10; i++) {
        const vr = new Mesh(vacRingGeo, vacRingMat);
        const yPos = mix(R * 0.88, -R * 0.88, i / 9);
        vr.position.set(0, yPos, 0.08);
        vr.scale.setScalar(0.001);
        vacRingsGroup.add(vr);
        vacRings.push(vr);
      }
      vacRingsGroup.visible = false;
      shaftGroup.add(vacRingsGroup);

      // Glowing laser drill head that punches down from Texas -> Indian Ocean!
      const drillHeadMat = new MeshBasicMaterial({ color: new Color("#fff2b2") });
      const drillHead = new Mesh(new ConeGeometry(0.2, 0.55, 16), drillHeadMat);
      drillHead.rotation.x = Math.PI;
      drillHead.position.set(0, R, 0.08);
      shaftGroup.add(drillHead);

      // Bottom Indian Ocean Exit Burst Ring when drill breaks through antipode
      const exitSplashMat = new MeshBasicMaterial({
        color: new Color("#34ecff"),
        transparent: true,
        opacity: 0,
        side: DoubleSide,
      });
      const exitSplash = new Mesh(new RingGeometry(0.18, 0.3, 32), exitSplashMat);
      exitSplash.position.set(0, -R - 0.02, 0.14);
      exitSplash.visible = false;
      shaftGroup.add(exitSplash);
      root.add(shaftGroup);

      // ---- 5. Shell Theorem Visuals (Canceling Outer Shell + Shrinking Inner Pulling Sphere!) ----
      const shellGroup = new Group();
      const innerSphereMat = new MeshBasicMaterial({
        color: new Color("#ffc442"),
        transparent: true,
        opacity: 0.28,
        depthWrite: false,
      });
      const innerSphere = new Mesh(new SphereGeometry(1, 32, 24), innerSphereMat);
      innerSphere.position.set(0, 0, 0.04);
      const innerRingMat = new MeshBasicMaterial({
        color: new Color("#ffe07a"),
        transparent: true,
        opacity: 0.85,
        side: DoubleSide,
      });
      const innerRing = new Mesh(new RingGeometry(0.97, 1.01, 64), innerRingMat);
      innerRing.position.set(0, 0, 0.12);

      // Coral outer-shell boundary ring highlighting the surrounding rock shell
      const outerShellMat = new MeshBasicMaterial({
        color: new Color("#ff6b81"),
        transparent: true,
        opacity: 0.45,
        side: DoubleSide,
        depthWrite: false,
      });
      const outerShellRing = new Mesh(new RingGeometry(R * 0.94, R * 0.985, 72), outerShellMat);
      outerShellRing.position.set(0, 0, 0.13);

      // 8 crisp 3D Pulling Arrows radiating outward from the capsule into the outer rock in every direction!
      const outerCancelGroup = new Group();
      const cancelMat = new MeshBasicMaterial({
        color: new Color("#ff6b81"),
        transparent: true,
        opacity: 0.92,
      });
      const pullShaftGeo = new CylinderGeometry(0.036, 0.036, 0.48, 12).rotateZ(-Math.PI / 2);
      const pullHeadGeo = new ConeGeometry(0.115, 0.27, 14).rotateZ(-Math.PI / 2);
      for (let i = 0; i < 8; i++) {
        const a = (i / 8) * Math.PI * 2 + Math.PI / 8;
        const arr = new Group();
        const shaft = new Mesh(pullShaftGeo, cancelMat);
        shaft.position.x = 0.68;
        const head = new Mesh(pullHeadGeo, cancelMat);
        head.position.x = 1.04;
        arr.add(shaft, head);
        arr.rotation.z = a;
        outerCancelGroup.add(arr);
      }
      shellGroup.add(innerSphere, innerRing, outerShellRing, outerCancelGroup);
      shellGroup.visible = false;
      root.add(shellGroup);

      // ---- 6. Hero Falling Traveler Capsule + Dynamic Gravity Vector Arrow (g proportional to r!) ----
      const capsuleGroup = new Group();
      const capCore = new Mesh(
        new SphereGeometry(0.19, 20, 16),
        new MeshStandardMaterial({
          color: new Color("#ffffff"),
          emissive: new Color("#34ecff"),
          emissiveIntensity: 1.25,
          roughness: 0.15,
        }),
      );
      const capHalo = new Mesh(
        new SphereGeometry(0.32, 16, 12),
        new MeshBasicMaterial({
          color: new Color("#34ecff"),
          transparent: true,
          opacity: 0.32,
          blending: AdditiveBlending,
          depthWrite: false,
        }),
      );
      capsuleGroup.add(capCore, capHalo);

      // Dynamic golden Gravity Vector Arrow attached to capsule (points toward center & shrinks to 0 at core!)
      const gravArrow = new Group();
      const arrowMat = new MeshBasicMaterial({ color: new Color("#ffc442") });
      const arrowStem = new Mesh(new CylinderGeometry(0.045, 0.045, 1.0, 12), arrowMat);
      arrowStem.position.y = -0.5;
      const arrowTip = new Mesh(new ConeGeometry(0.13, 0.3, 14), arrowMat);
      arrowTip.rotation.x = Math.PI;
      arrowTip.position.y = -1.1;
      gravArrow.add(arrowStem, arrowTip);
      gravArrow.position.set(0.38, 0, 0.18);
      capsuleGroup.add(gravArrow);
      capsuleGroup.position.set(0, R + 0.1, 0.16);
      root.add(capsuleGroup);

      // Subtle animated 3D Zero-G Pulse Ring shown at the Iron Core while capsule pauses!
      const coreZeroMat = new MeshBasicMaterial({
        color: new Color("#ffc442"),
        transparent: true,
        opacity: 0,
        side: DoubleSide,
        depthWrite: false,
      });
      const coreZeroRing = new Mesh(new RingGeometry(0.32, 0.39, 48), coreZeroMat);
      coreZeroRing.position.set(0, 0, 0.2);
      coreZeroRing.visible = false;
      root.add(coreZeroRing);

      // ---- 7. Low-Earth Orbit Satellite + Orbit Ring + Horizontal Projection Sync Bar (Beat 4!) ----
      const orbGroup = new Group();
      const R_ORB = R + 0.82;
      const orbRingMat = new MeshBasicMaterial({
        color: new Color("#34ecff"),
        transparent: true,
        opacity: 0.55,
      });
      const orbRing = new Mesh(new TorusGeometry(R_ORB, 0.032, 12, 96), orbRingMat);
      orbGroup.add(orbRing);

      // Scaled 3D Low-Earth Orbit Satellite with golden truss, solar arrays & Earth beacon
      const sat = new Group();
      const satBody = new Mesh(
        new RoundedBoxGeometry(0.46, 0.46, 0.46, 2, 0.05),
        new MeshStandardMaterial({
          color: "#eef4ff",
          emissive: "#284878",
          emissiveIntensity: 0.3,
          metalness: 0.82,
          roughness: 0.22,
        }),
      );
      const satTrimMat = new MeshStandardMaterial({
        color: "#ffca4b",
        emissive: "#ffa822",
        emissiveIntensity: 0.35,
        metalness: 0.85,
        roughness: 0.2,
      });
      const satTrim = new Mesh(new RoundedBoxGeometry(0.5, 0.14, 0.5, 2, 0.03), satTrimMat);
      const satStrut = new Mesh(new RoundedBoxGeometry(2.38, 0.05, 0.06, 1, 0.01), satTrimMat);
      const wingMat = new MeshStandardMaterial({
        color: "#1a64c8",
        emissive: "#34a8ff",
        emissiveIntensity: 0.45,
        metalness: 0.65,
        roughness: 0.2,
      });
      const wingL = new Mesh(new RoundedBoxGeometry(0.92, 0.34, 0.05, 1, 0.015), wingMat);
      wingL.position.x = -0.74;
      const wingR = new Mesh(new RoundedBoxGeometry(0.92, 0.34, 0.05, 1, 0.015), wingMat);
      wingR.position.x = 0.74;
      const satDish = new Mesh(
        new ConeGeometry(0.14, 0.18, 16),
        new MeshStandardMaterial({
          color: "#34ecff",
          emissive: "#34ecff",
          emissiveIntensity: 0.8,
        }),
      );
      satDish.position.y = -0.32;
      sat.add(satBody, satTrim, satStrut, wingL, wingR, satDish);
      orbGroup.add(sat);

      // Glowing horizontal projection bar linking Satellite y <-> Capsule y in lockstep!
      const syncBarMat = new MeshBasicMaterial({
        color: new Color("#ffc442"),
        transparent: true,
        opacity: 0.8,
      });
      const syncBar = new Mesh(new RoundedBoxGeometry(1, 0.04, 0.04, 1, 0.01), syncBarMat);
      orbGroup.add(syncBar);
      orbGroup.visible = false;
      root.add(orbGroup);

      // ---- 8. Beat 5: THE 3-CHORD SYNCHRONIZED DROP (Texas-Indian Ocean, Texas-Tokyo, NY-London!) ----
      const chordGroup = new Group();
      const chordDefs = [
        {
          // Chord 1: Texas -> Indian Ocean (Diameter, 12,742 km, Cyan)
          a: new Vector3(0, R, 0.14),
          b: new Vector3(0, -R, 0.14),
          color: "#34ecff",
        },
        {
          // Chord 2: Texas -> Tokyo (Deep Chord, 8,800 km, Gold)
          a: new Vector3(0, R, 0.14),
          b: new Vector3(R * 0.935, -R * 0.354, 0.14),
          color: "#ffc442",
        },
        {
          // Chord 3: New York -> London (Upper Chord, 5,500 km, Emerald)
          a: new Vector3(-R * 0.8, R * 0.6, 0.14),
          b: new Vector3(R * 0.8, R * 0.6, 0.14),
          color: "#36ff98",
        },
      ];

      const chordObjs = chordDefs.map((cd) => {
        const dir = cd.b.clone().sub(cd.a);
        const len = dir.length();
        const mid = cd.a.clone().add(cd.b).multiplyScalar(0.5);
        const dirNorm = dir.clone().normalize();
        const tubeMat = new MeshBasicMaterial({
          color: new Color(cd.color),
          transparent: true,
          opacity: 0.82,
          depthWrite: false,
        });
        const tube = new Mesh(new CylinderGeometry(0.075, 0.075, len, 14), tubeMat);
        tube.position.copy(mid);
        // Handle exact anti-parallel (0, -1, 0) cleanly without quaternion singularity!
        if (dirNorm.y < -0.999) {
          tube.rotation.z = Math.PI;
        } else {
          tube.quaternion.setFromUnitVectors(new Vector3(0, 1, 0), dirNorm);
        }
        tube.renderOrder = 6;

        // Crisp glowing start & end port rings on Earth's rim
        const portMat = new MeshBasicMaterial({ color: new Color(cd.color), depthWrite: false });
        const portA = new Mesh(new RingGeometry(0.14, 0.22, 24), portMat);
        portA.position.copy(cd.a).add(new Vector3(0, 0, 0.06));
        portA.renderOrder = 7;
        const portB = new Mesh(new RingGeometry(0.14, 0.22, 24), portMat);
        portB.position.copy(cd.b).add(new Vector3(0, 0, 0.06));
        portB.renderOrder = 7;

        const cap = new Mesh(
          new SphereGeometry(0.2, 16, 12),
          new MeshBasicMaterial({ color: new Color("#ffffff") }),
        );
        cap.renderOrder = 8;
        const halo = new Mesh(
          new SphereGeometry(0.36, 14, 10),
          new MeshBasicMaterial({
            color: new Color(cd.color),
            transparent: true,
            opacity: 0.5,
            blending: AdditiveBlending,
            depthWrite: false,
          }),
        );
        halo.renderOrder = 8;
        cap.add(halo);
        cap.position.copy(cd.a);

        // Arrival pulse ring at destination B
        const pulseMat = new MeshBasicMaterial({
          color: new Color(cd.color),
          transparent: true,
          opacity: 0,
          depthWrite: false,
          side: DoubleSide,
        });
        const pulse = new Mesh(new RingGeometry(0.24, 0.36, 32), pulseMat);
        pulse.position.copy(cd.b).add(new Vector3(0, 0, 0.1));
        pulse.renderOrder = 9;

        chordGroup.add(tube, portA, portB, cap, pulse);
        return { ...cd, tube, tubeMat, portA, portB, cap, pulse, pulseMat };
      });
      chordGroup.visible = false;
      root.add(chordGroup);

      // ---- 9. Portrait 9:16 Cinema Camera Rig (Texas close-up drill -> pullback to Earth cross-section!) ----
      const camRig = rig([
        { at: 0, pos: new Vector3(0.0, R + 2.55, 4.15), look: new Vector3(0, R - 0.35, 0), mm: 35 },
        { at: 152, pos: new Vector3(0.55, R + 2.35, 4.25), look: new Vector3(0, R - 0.4, 0), mm: 34 },
        { at: 222, pos: orbit(new Vector3(0, -0.15, 0), 10.2, 0.5, 6), look: new Vector3(0, -0.25, 0), mm: 33 },
        { at: fLetGo, pos: orbit(new Vector3(0, -0.15, 0), 10.0, 0.4, -4), look: new Vector3(0, -0.25, 0), mm: 33 },
        { at: fPlunge + 18, pos: orbit(new Vector3(0, -0.1, 0), 9.6, 0.2, -6), look: new Vector3(0, -0.2, 0), mm: 34 },
        { at: fCore, pos: orbit(new Vector3(0, -0.1, 0), 8.8, 0.0, 4), look: new Vector3(0, -0.2, 0), mm: 35 },
        { at: fStop42, pos: orbit(new Vector3(0, -0.2, 0), 10.0, -0.4, -4), look: new Vector3(0, -0.25, 0), mm: 33 },
        { at: fOscStart + 20, pos: orbit(new Vector3(0, -0.15, 0), 10.6, 0.3, 6), look: new Vector3(0, -0.25, 0), mm: 32 },
        { at: fSat - 30, pos: orbit(new Vector3(0, -0.15, 0), 10.8, 0.3, -2), look: new Vector3(0, -0.25, 0), mm: 32 },
        { at: fSat + 6, pos: orbit(new Vector3(0, -0.15, 0), 13.0, 0.3, -5), look: new Vector3(0, -0.25, 0), mm: 29 },
        { at: fTwist - 4, pos: orbit(new Vector3(0, -0.15, 0), 13.0, 0.3, -10), look: new Vector3(0, -0.25, 0), mm: 29 },
        { at: fTwist + 20, pos: orbit(new Vector3(0, -0.15, 0), 10.4, 0.3, 6), look: new Vector3(0, -0.25, 0), mm: 32 },
        { at: end, pos: orbit(new Vector3(0, -0.15, 0), 10.8, 0.6, -12), look: new Vector3(0, -0.25, 0), mm: 32 },
      ]);

      const sparkM4 = new Matrix4();

      const pose = (fr: number, camera: import("three").PerspectiveCamera) => {
        // Gentle cloud drift
        clouds.rotation.y = fr * 0.0012;

        // Cutaway transition: slices open smoothly during camera pullback (fr 162..212) -> hologram in Beat 5
        const pCutaway = easeInOut(seg(fr, 162, 212));
        const pChord = easeInOut(seg(fr, fTwist, fTwist + 24));

        // Front hemisphere fades completely open during cutaway, then subtle glass hologram in Beat 5
        frontEarthMat.opacity = mix(1 - pCutaway, 0.14, pChord);
        frontEarthMat.depthWrite = frontEarthMat.opacity > 0.85;
        frontEarth.visible = frontEarthMat.opacity > 0.01;
        cloudMat.opacity = 0.45 * (1 - pCutaway) * (1 - pChord);
        clouds.visible = cloudMat.opacity > 0.01;

        backEarthMat.opacity = mix(1, 0.36, pChord);
        backEarthMat.depthWrite = backEarthMat.opacity > 0.85;
        interiorMat.opacity = pCutaway * mix(1, 0.28, pChord);
        interiorDisc.visible = interiorMat.opacity > 0.01;
        holoMat.opacity = pChord * 0.16;
        holoShell.visible = pChord > 0.02;

        // 3D Surface Pin at Texas (fr 100..126), lifting away right as drill engages
        const pinLift = easeInOut(seg(fr, 118, 126));
        pin3dGroup.visible = fr >= 100 && fr <= 126;
        pin3dGroup.position.set(0, R + 0.03 + pinLift * 0.65, 0);
        pin3dGroup.scale.setScalar(Math.max(0.01, 1 - pinLift));

        // 3D Surface Drill Rig & Molten/Cyan Sparks at Texas crater (fr 114..185)
        const rigIn = easeOut(seg(fr, 114, 124));
        const rigOut = 1 - easeInOut(seg(fr, 174, 185));
        const rigVis = rigIn * rigOut;
        drillRigGroup.visible = rigVis > 0.02;
        if (drillRigGroup.visible) {
          drillCollar.rotation.y = (fr - 114) * 0.26;
          drillRigGroup.scale.setScalar(Math.max(0.01, rigVis));
        }

        sparksMesh.visible = rigVis > 0.04;
        if (sparksMesh.visible) {
          for (let i = 0; i < sparkCount; i++) {
            const sp = sparkSeeds[i];
            const u = ((fr - 114) / 22 + sp.phase) % 1;
            const px = sp.vx * u;
            const pz = sp.vz * u;
            const py = R + 0.05 + sp.vy * u - 1.8 * u * u;
            const s = sp.sc * (1 - u) * rigVis;
            sparkM4.makeScale(s, s, s);
            sparkM4.setPosition(px, py, pz);
            sparksMesh.setMatrixAt(i, sparkM4);
          }
          sparksMesh.instanceMatrix.needsUpdate = true;
        }

        // Beat 0: Drilling the shaft top-to-bottom (starts at Texas close-up fr 118 -> bursts out at Indian Ocean!)
        const pDrill = easeInOut(seg(fr, 118, fIndian0 + 18));
        shaftGroup.visible = pDrill > 0.01 && pChord < 0.7;
        shaftTube.scale.y = Math.max(0.001, pDrill);
        shaftTube.position.y = R - R * pDrill;
        drillHead.visible = pDrill > 0.02 && pDrill < 0.98;
        drillHead.position.y = R - R * 2 * pDrill;
        portTexas.group.visible = pChord < 0.6;
        portIndian.group.visible = pDrill > 0.85 && pChord < 0.6;

        // 10 Vacuum Containment Rings snapping into place sequentially during "Seal it as a vacuum" (fr 234..295)
        vacRingsGroup.visible = fr >= 232 && pChord < 0.5;
        if (vacRingsGroup.visible) {
          for (let i = 0; i < vacRings.length; i++) {
            const rp = easeOut(seg(fr, 234 + i * 5, 246 + i * 5));
            vacRings[i].scale.setScalar(Math.max(0.001, rp));
          }
        }

        // Bottom Indian Ocean exit burst ring (fr 202..232)
        const splashU = seg(fr, 202, 232);
        exitSplash.visible = fr >= 202 && fr <= 232;
        if (exitSplash.visible) {
          exitSplash.scale.setScalar(0.5 + easeOut(splashU) * 2.6);
          exitSplashMat.opacity = (1 - splashU) * 0.9;
        }

        // Beats 1-4: Hero Capsule + Gravity Vector Arrow + Shell Theorem + LEO Satellite Sync
        const inChord = fr >= fTwist + 10;
        capsuleGroup.visible = !inChord && fr >= 245;

        const theta = getDropTheta(fr);
        const capY = R * Math.cos(theta);
        capsuleGroup.position.set(0, capY, 0.22);

        // Gravity Vector Arrow: g(y) = -9.81 * (y / R) -> points toward center, shrinks linearly to 0 at core!
        const normY = capY / R; // +1 at Texas, 0 at core, -1 at Indian Ocean
        const gMag = Math.abs(normY);
        const showGrav = !inChord && fr >= fSurface && fr < fOscStart + 10 && gMag > 0.04;
        gravArrow.visible = showGrav;
        if (showGrav) {
          gravArrow.scale.set(1, Math.max(0.08, gMag * 1.15), 1);
          // Point DOWN (-Y) in northern hemisphere (y > 0), flip UP (+Y) in southern hemisphere (y < 0)!
          gravArrow.rotation.z = normY >= 0 ? 0 : Math.PI;
        }

        // Animated Zero-G Pulse Ring while capsule holds right at the Iron Core!
        const zeroWindow = !inChord && fr >= tCoreArrive - 4 && fr <= tCoreResume + 14;
        coreZeroRing.visible = zeroWindow;
        if (zeroWindow) {
          const zIn = easeOut(seg(fr, tCoreArrive - 4, tCoreArrive + 8));
          const zOut = 1 - easeInOut(seg(fr, tCoreResume - 2, tCoreResume + 14));
          const pulse = ((fr - (tCoreArrive - 4)) / 24) % 1;
          coreZeroRing.scale.setScalar(1 + pulse * 1.45);
          coreZeroMat.opacity = 0.85 * (1 - pulse) * zIn * zOut;
        }

        // Beat 2: Shell Theorem glowing shrinking inner sphere + 3D outward rock pulling arrows!
        const pShellIn = easeOut(seg(fr, fDeeper, fDeeper + 18));
        const pShellOut = 1 - easeInOut(seg(fr, fCore - 6, fCore + 10));
        const shellVis = pShellIn * pShellOut;
        shellGroup.visible = !inChord && shellVis > 0.02;
        if (shellGroup.visible) {
          const innerR = Math.max(0.18, Math.abs(capY));
          innerSphere.scale.setScalar(innerR);
          innerRing.scale.setScalar(innerR);
          innerSphereMat.opacity = 0.24 * shellVis;
          innerRingMat.opacity = 0.85 * shellVis;

          const cancelFade = 1 - easeInOut(seg(fr, fCancels, fShrinking));
          const tug = 1 + 0.12 * Math.sin(fr * 0.24);
          outerCancelGroup.position.set(0, capY, 0.2);
          outerCancelGroup.scale.setScalar(Math.max(0.001, tug * cancelFade));
          cancelMat.opacity = 0.92 * shellVis * cancelFade;
          outerShellMat.opacity = 0.48 * shellVis * cancelFade;
        }

        // Beat 4: Low-Earth Orbit Satellite appears ONLY when mentioned + wider orbit + bigger satellite!
        const pOrbIn = easeOut(seg(fr, fSat - 8, fSat + 10));
        const pOrbOut = 1 - easeInOut(seg(fr, fTwist - 4, fTwist + 10));
        const orbVis = pOrbIn * pOrbOut;
        orbGroup.visible = orbVis > 0.02;
        if (orbGroup.visible) {
          const satX = R_ORB * Math.sin(theta);
          const satY = R_ORB * Math.cos(theta);
          sat.position.set(satX, satY, 0.22);
          sat.rotation.z = -theta;
          sat.scale.setScalar(mix(0.35, 1.0, orbVis));
          orbRingMat.opacity = 0.55 * orbVis;
          // Connect capsule (0, capY) cleanly to larger-radius satellite (satX, satY)!
          const dx = satX;
          const dy = satY - capY;
          const barLen = Math.max(0.05, Math.hypot(dx, dy));
          syncBar.scale.set(barLen, 1, 1);
          syncBar.position.set(satX * 0.5, (capY + satY) * 0.5, 0.2);
          syncBar.rotation.z = Math.atan2(dy, dx);
          syncBarMat.opacity = 0.82 * orbVis;
        }

        // Beat 5: 3-Chord Synchronized Drop (All 3 arrive at exact same 42:00 tick!)
        chordGroup.visible = pChord > 0.05;
        if (chordGroup.visible) {
          const rev0 = easeOut(seg(fr, fTwist + 8, fTwist + 24));
          const rev1 = easeOut(seg(fr, fTexTok - 6, fTexTok + 14));
          const rev2 = easeOut(seg(fr, fNyLon - 6, fNyLon + 14));
          const revs = [rev0, rev1, rev2];

          // Synchronized harmonic release across ALL 3 chords right on "Drop anywhere on Earth"!
          const dropU = clamp01(seg(fr, fDropAll, fFinal42 + 6));
          // Exact Simple Harmonic Motion along every straight chord: s(u) = (1 - cos(pi * u)) / 2
          const shmFrac = 0.5 * (1 - Math.cos(Math.PI * dropU));
          const arrivePulse = easeOut(seg(fr, fFinal42 + 4, fFinal42 + 28));

          for (let i = 0; i < chordObjs.length; i++) {
            const co = chordObjs[i];
            const rv = revs[i];
            co.tube.visible = rv > 0.02;
            co.tubeMat.opacity = 0.82 * rv;
            co.portA.visible = rv > 0.05;
            co.portB.visible = rv > 0.05;
            co.cap.visible = rv > 0.2;
            co.cap.position.lerpVectors(co.a, co.b, shmFrac);

            co.pulse.visible = arrivePulse > 0.01 && arrivePulse < 0.99;
            co.pulse.scale.setScalar(0.5 + arrivePulse * 2.2);
            co.pulseMat.opacity = (1 - arrivePulse) * 0.88;
          }
        }

        const sh = shake(fr, [
          { at: 120, amp: 0.42, len: 18 },
          { at: fIndian0, amp: 0.32, len: 12 },
          { at: fCore, amp: 0.45, len: 12 },
          { at: fTwist, amp: 0.42, len: 12 },
        ]);
        aim(camera, camRig(fr), sh);
      };

      return { root, pose };
    };
  }, [
    fTexas,
    fIndian0,
    fLetGo,
    fSurface,
    fPlunge,
    fDeeper,
    fCancels,
    fShrinking,
    fCore,
    fSpeedPeaks,
    fStop42,
    fOscStart,
    fSat,
    fTwist,
    fNyLon,
    fTexTok,
    fDropAll,
    fFinal42,
    tCrustEnd,
    tCoreSettleStart,
    tCoreArrive,
    tCoreResume,
    end,
  ]);

  // Live telemetry values computed strictly from the same exact physics theta(frame)!
  const thetaNow = getDropTheta(frame);
  const gNow = Math.abs(9.81 * Math.cos(thetaNow));
  const speedNow = Math.round(28440 * Math.abs(Math.sin(thetaNow)));
  const tripMin = Math.min(42, (thetaNow / Math.PI) * 42);
  const chordDropMin = clamp01(seg(frame, fDropAll, fFinal42 + 6)) * 42;

  return (
    <AbsoluteFill style={{ backgroundColor: "#030712" }}>
      <FastStage3D bgColor="#030712" exposure={0.95} build={build}>
        {/* Smooth USA Map with highlighted pinned Texas zooming straight into 3D surface drill */}
        <UsaTexasMap zoomStart={88} handOffEnd={126} />

        {/* Beat 0A: Pinned United States -> Texas Surface Site */}
        <EarthTopHud
          tag="UNITED STATES · TEXAS"
          accent={C.gold}
          from={4}
          to={118}
          badges={[
            { label: "SITE", value: "30.3°N 98°W", active: true, tone: "gold" },
            { label: "TARGET", value: "EARTH CORE", active: frame >= 54, tone: "cyan" },
          ]}
        />

        {/* Beat 0B: Active Drilling & Vacuum Containment Seal (Texas -> Indian Ocean) */}
        <EarthTopHud
          tag={
            <>
              <span>TEXAS</span>
              <SvgArrowRight />
              <span>INDIAN OCEAN</span>
            </>
          }
          accent={C.gold}
          from={120}
          to={fSurface - 2}
          badges={[
            {
              label: "DEPTH",
              value: `${Math.round(clamp01(seg(frame, 118, fIndian0 + 18)) * 12742).toLocaleString("en-US")} km`,
              active: true,
              tone: "cyan",
            },
            { label: "AIR", value: "VACUUM", active: frame >= 234, tone: "gold" },
          ]}
        />

        {/* Beat 1: Free Fall Acceleration */}
        <EarthTopHud
          tag="GRAVITY FREE-FALL"
          accent={C.cyan}
          from={fSurface}
          to={fDeeper - 2}
          badges={[
            { label: "GRAVITY", value: `${gNow.toFixed(1)} m/s²`, active: true, tone: "gold" },
            {
              label: "SPEED",
              value: `${(frame >= fSpeed28 ? Math.max(speedNow, 21000) : speedNow).toLocaleString("en-US")} km/h`,
              active: true,
              tone: "cyan",
            },
          ]}
        />

        {/* Beat 2: Shell Theorem */}
        <EarthTopHud
          tag="SHELL THEOREM · F = -kr"
          accent={C.gold}
          from={fDeeper}
          to={fCore - 2}
          badges={[
            { label: "OUTER ROCK", value: "CANCELS", active: frame >= fCancels, tone: "cyan" },
            { label: "GRAVITY", value: `${gNow.toFixed(1)} m/s²`, active: true, tone: "gold" },
          ]}
        />

        {/* Beat 3: Iron Core (g=0, Peak Speed) -> 42:00 Stop at Indian Ocean */}
        <EarthTopHud
          tag={
            frame < fSpeedPeaks
              ? "IRON CORE · ZERO G"
              : frame < fRocket + 16
                ? "PEAK SPEED · CORE"
                : "SYMMETRIC BRAKING"
          }
          accent={frame < fRocket ? C.gold : C.cyan}
          from={fCore}
          to={fOscStart - 2}
          badges={[
            { label: "GRAVITY", value: `${gNow.toFixed(1)} m/s²`, active: gNow < 1.2, tone: "gold" },
            frame >= fSpeedPeaks && frame < fRocket + 24
              ? { label: "SPEED", value: "28,440 km/h", active: true, tone: "cyan" }
              : {
                  label: "TIME",
                  value: frame >= fStop42 - 4 ? "42 MIN" : fmtMinSec(tripMin),
                  active: frame >= fStop42 - 8,
                  tone: "cyan",
                  big: frame >= fStop42 - 8,
                },
          ]}
        />

        {/* Beat 4: Periodic Harmonic Motion + 84/90 Min LEO Satellite Sync */}
        <EarthTopHud
          tag={frame >= fSat - 8 ? "ORBITAL HARMONIC SYNC" : "SIMPLE HARMONIC MOTION"}
          accent={C.cyan}
          from={fOscStart}
          to={fTwist - 2}
          badges={[
            {
              label: "ROUND TRIP",
              value: frame >= fMin84 - 4 ? "84 MIN" : "PERIODIC",
              active: true,
              tone: "gold",
              big: frame >= fMin84 - 4,
            },
            {
              label: frame >= fSat - 8 ? "LEO ORBIT" : frame >= fAlmost90 - 4 ? "PERIOD" : "MOTION",
              value:
                frame >= fAlmost90 - 4 ? (
                  <>
                    <SvgApprox />
                    <span>90 MIN</span>
                  </>
                ) : frame >= fSpring ? (
                  "SPRING"
                ) : (
                  "HARMONIC"
                ),
              active: frame >= fSpring,
              tone: "cyan",
              big: frame >= fAlmost90 - 4,
            },
          ]}
        />

        {/* Beat 5: Any Two Cities Straight Chord Twist */}
        <EarthTopHud
          tag="ANY TWO CITIES ON EARTH"
          accent="#36ff98"
          from={fTwist}
          to={fFinal42 - 2}
          badges={[
            {
              label: "TIMER",
              value: fmtMinSec(chordDropMin),
              active: frame >= fDropAll,
              tone: "gold",
              big: true,
            },
            {
              label: "ALL 3 ARRIVE",
              value: "42 MIN",
              active: frame >= fFinal42 - 6,
              tone: "green",
              big: true,
            },
          ]}
        />

        {/* Clean Surface Endpoint Labels (never collide with top HUD or bottom captions!) */}
        <PinBadge text="TEXAS" color={C.gold} top={356} from={178} to={fTwist - 4} />
        <PinBadge text="INDIAN OCEAN" color={C.cyan} bottom={440} from={fIndian0} to={fTwist - 4} />

        {/* Chord Color Legend cleanly positioned above captions during Beat 5 */}
        <PinBadge
          text={
            <>
              <span>NY</span>
              <SvgArrowBoth />
              <span>LONDON · 42 MIN</span>
            </>
          }
          color="#36ff98"
          top={356}
          from={fNyLon}
          to={fFinal42 - 2}
        />
        <PinBadge
          text={
            <>
              <span>TEXAS</span>
              <SvgArrowBoth />
              <span>TOKYO · 42 MIN</span>
            </>
          }
          color={C.gold}
          bottom={440}
          from={fTexTok}
          to={fFinal42 - 2}
        />

        {/* Standalone Clean Finale Stamp (Zero Channel Plug!) */}
        <FinaleStamp startFrame={fFinal42 - 4} />

        {/* Borderless Word-Synced Captions */}
        <EarthSubtitleLayer />

        <ChapterFade durationInFrames={end} fadeIn={6} fadeOut={14} />
      </FastStage3D>

      {/* Studio Voiceover + Synchronized Subtle 3D SFX */}
      <Audio src={staticFile("earthtunnel/short-voiceover.wav")} />
      <Audio src={staticFile("earthtunnel/short-sfx.wav")} volume={0.34} />
    </AbsoluteFill>
  );
};
