// Standalone 9:16 Vertical 3D Aerospace Short: "Ingenuity Mars Helicopter" (~71.0s, 1080x1920 @ 30fps)
// Full Cinema PBR Pipeline via MarsStage3D (soft PCF shadows, PMREM Martian reflections, GLSL sky dome,
// weathered rocks, crinkled Kapton foil, coaxial carbon blades with radial blur discs & Flight 72 break).
import React, { useMemo } from "react";
import {
  AbsoluteFill,
  Audio,
  staticFile,
  useCurrentFrame,
} from "remotion";
import { Color, Vector3 } from "three";
import shortData from "../../public/ingenuitymars/short-words.json";
import { C, FPS, glow, INTER, MONO } from "../FiveHundredMileEmail/theme";
import { aim, orbit, rig, shake } from "../kit/motion/camera";
import { ChapterFade } from "../SandToThink/hud";
import { clamp01, easeInOut, easeOut, mix, seg } from "../SandToThink/pbr";
import { MarsStage3D } from "./MarsStage3D";
import { buildMarsWorld, terrainHeightAt } from "./marsTerrain";
import { buildIngenuityHelicopter } from "./ingenuityModel";
import {
  buildAirComparisonColumns,
  buildSignalDelayDiorama,
  buildTrackReticles,
} from "./marsProps";

type ShortWord = { w: string; k: string; s: number; e: number };
const SHORT_WORDS = shortData.words as ShortWord[];

// 68.86s voiceover + 2.14s clean finale hold = 71.00s (2,130 frames — dead center of 1:00-1:20!)
export const INGENUITY_MARS_SHORT_FRAMES = Math.ceil((shortData.duration + 2.14) * FPS);

const norm = (s: string) =>
  s
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[’']/g, "'")
    .replace(/[^a-z0-9']/g, "");

export const mcue = (phrase: string, occurrence = 0, offsetSec = 0): number => {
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

// Pure-SVG vector icons (zero missing-glyph tofu boxes on headless Linux / Kaggle)
const SvgArrowBoth: React.FC = () => (
  <svg
    width={28}
    height={18}
    viewBox="0 0 28 18"
    fill="none"
    stroke="currentColor"
    strokeLinecap="round"
    strokeLinejoin="round"
    style={{ display: "inline-block", flexShrink: 0 }}
  >
    <path d="M3 9h22M8 3.5L3 9l5 5.5M20 3.5L25 9l-5 5.5" strokeWidth={2.6} />
  </svg>
);

const SvgArrowRight: React.FC = () => (
  <svg
    width={24}
    height={18}
    viewBox="0 0 24 18"
    fill="none"
    stroke="currentColor"
    strokeLinecap="round"
    strokeLinejoin="round"
    style={{ display: "inline-block", flexShrink: 0 }}
  >
    <path d="M2 9h18M14 3l6 6-6 6" strokeWidth={2.8} />
  </svg>
);

// ===========================================================================
// 1. BORDERLESS WORD-SYNCED FLOATING CAPTIONS (NO BOX BACKGROUND!)
// ===========================================================================
const KEYWORD_SET = new Set([
  "mars",
  "impossible",
  "thinner",
  "everest",
  "kilograms",
  "carbonfiber",
  "blades",
  "rpm",
  "sound",
  "twenty",
  "minutes",
  "autonomously",
  "snapdragon",
  "camera",
  "optical",
  "mouse",
  "five",
  "flights",
  "minusninetydegree",
  "cosmic",
  "seventytwo",
  "thousand",
  "days",
  "ripples",
  "lock",
  "snapping",
  "grounded",
  "worlds",
]);

const MarsSubtitleLayer: React.FC = () => {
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
        paddingBottom: 225,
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
          columnGap: 22,
          rowGap: 10,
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
                transform: isCurrent ? "scale(1.04)" : "scale(1)",
                display: "inline-block",
                WebkitTextStroke: "3px rgba(6, 4, 8, 0.94)",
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

// ===========================================================================
// 2. LARGE BOLD 9:16 TELEMETRY HUD & CLEAN STANDALONE FINALE
// ===========================================================================
const MarsTopHud: React.FC<{
  tag: React.ReactNode;
  accent: string;
  badges?: {
    label: string;
    value: React.ReactNode;
    active: boolean;
    tone?: "cyan" | "gold" | "green" | "red";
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
          padding: "11px 28px",
          borderRadius: 999,
          backgroundColor: "rgba(10, 8, 12, 0.82)",
          border: `1.5px solid ${accent}88`,
          boxShadow: `0 10px 30px rgba(0, 0, 0, 0.65), ${glow(accent, 9)}`,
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
            display: "inline-flex",
            alignItems: "center",
            gap: 10,
            fontFamily: MONO,
            fontWeight: 800,
            fontSize: 28,
            letterSpacing: 2.4,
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
            borderRadius: 18,
            backgroundColor: "rgba(10, 8, 12, 0.84)",
            border: "1.5px solid rgba(255, 196, 66, 0.28)",
            boxShadow: "0 10px 30px rgba(0, 0, 0, 0.75)",
          }}
        >
          {badges.map((b, idx) => {
            const col =
              b.tone === "gold"
                ? C.gold
                : b.tone === "green"
                  ? "#36ff98"
                  : b.tone === "red"
                    ? "#ff4d63"
                    : C.cyan;
            return (
              <div key={idx} style={{ display: "flex", alignItems: "center", gap: 10 }}>
                <span
                  style={{
                    fontFamily: MONO,
                    fontWeight: 800,
                    fontSize: 22,
                    color: "#e6d8cc",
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
                    fontSize: b.big ? 40 : 32,
                    lineHeight: 1.08,
                    padding: b.big ? "7px 18px" : "6px 14px",
                    borderRadius: 10,
                    color: b.active ? "#060508" : C.white,
                    backgroundColor: b.active ? col : "rgba(255, 196, 66, 0.14)",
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

const FinaleStamp: React.FC<{ startFrame: number }> = ({ startFrame }) => {
  const frame = useCurrentFrame();
  const local = frame - startFrame;
  if (local < 0) return null;
  const op = easeOut(local / 18);
  return (
    <div
      style={{
        position: "absolute",
        top: 130,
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
          fontSize: 26,
          letterSpacing: 4,
          color: C.gold,
          textTransform: "uppercase",
        }}
      >
        NASA INGENUITY · MARS
      </div>
      <div
        style={{
          marginTop: 10,
          fontFamily: INTER,
          fontWeight: 900,
          fontSize: 60,
          lineHeight: 1.08,
          color: C.white,
          WebkitTextStroke: "2px rgba(6, 4, 8, 0.9)",
          paintOrder: "stroke fill",
          textShadow: `${glow(C.gold, 14)}, 0 10px 28px rgba(0, 0, 0, 0.94)`,
        }}
      >
        <span style={{ color: C.cyan }}>72 Flights</span> · 1,004 Days
      </div>
    </div>
  );
};

// ===========================================================================
// 3. MAIN 9:16 3D COMPOSITION: IngenuityMarsShort
// ===========================================================================
export const IngenuityMarsShort: React.FC = () => {
  const frame = useCurrentFrame();

  // Exact Whisper phrase cues
  const fThinner = mcue("one hundred times");
  const fEverest = mcue("Mount Everest");
  const fMass = mcue("one point eight");
  const fBlades = mcue("four carbon-fiber");
  const fSpin = mcue("spin opposite ways");
  const fRpm = mcue("twenty-five hundred");
  const fMach = mcue("seventy percent");
  const fRadio = mcue("Because radio signals");
  const fAutonomous = mcue("So Ingenuity flew");
  const fSnapdragon = mcue("Snapdragon chip");
  const fBelly = mcue("Its belly camera");
  const fMouse = mcue("optical mouse");
  const fDesigned = mcue("Designed for thirty");
  const fNight = mcue("minus-ninety-degree");
  const fDust = mcue("dust storms");
  const fSeventyTwo = mcue("seventy-two flights");
  const fDays = mcue("one thousand and four");
  const fFlight72 = mcue("Then on Flight");
  const fSandRipples = mcue("smooth sand ripples");
  const fLostLock = mcue("lost lock");
  const fSideways = mcue("landing sideways");
  const fSnap = mcue("snapping all four");
  const fGrounded = mcue("Grounded forever");
  const end = INGENUITY_MARS_SHORT_FRAMES;

  // Deterministic flight trajectory (shared by 3D scene AND live camera rig!)
  const getHeliZ = (fr: number): number => {
    if (fr < fRpm + 18) return 0;
    if (fr < fBelly) return mix(0, 1.35, easeInOut(seg(fr, fRpm + 18, fBelly)));
    if (fr < fDesigned) return mix(1.35, 5.2, easeInOut(seg(fr, fBelly, fDesigned)));
    if (fr < fFlight72) return mix(5.2, 7.1, easeInOut(seg(fr, fDesigned, fFlight72)));
    if (fr < fSideways) return mix(7.1, 16.9, easeInOut(seg(fr, fFlight72, fSideways)));
    return 16.9;
  };

  const getHeliAlt = (fr: number): number => {
    if (fr < fRpm + 6) return 0;
    if (fr < fMach) return mix(0, 1.32, easeOut(seg(fr, fRpm + 6, fMach)));
    if (fr < fDesigned) return 1.32 + Math.sin(fr * 0.13) * 0.045;
    if (fr < fFlight72) return 1.62 + Math.sin(fr * 0.13) * 0.045;
    if (fr < fLostLock) return 1.52 + Math.sin(fr * 0.12) * 0.04;
    if (fr < fSideways + 12) return mix(1.52, 0.02, easeInOut(seg(fr, fLostLock, fSideways + 12)));
    return 0.02;
  };

  const build = useMemo(() => {
    return (_gl: import("three").WebGLRenderer, envMap: import("three").Texture) => {
      const world = buildMarsWorld(envMap);
      const heli = buildIngenuityHelicopter(envMap);
      const airCols = buildAirComparisonColumns(envMap);
      const sigDiorama = buildSignalDelayDiorama();
      const reticles = buildTrackReticles(world.rockAnchors);

      world.group.add(
        heli.root,
        heli.fallenBladeTip,
        airCols.group,
        sigDiorama.group,
        reticles.group,
      );

      // Keep terrain anchored under landing pad y(0,0) = ~terrainHeightAt(0,0)
      const padY = terrainHeightAt(0, 0);
      airCols.group.position.set(0, padY, 0);

      // Continuous cinema camera rig covering every beat in 9:16 portrait
      const zBellyStart = getHeliZ(fBelly);
      const zDesStart = getHeliZ(fDesigned);
      const zF72Start = getHeliZ(fFlight72);
      const gBelly = terrainHeightAt(0, zBellyStart);
      const gDes = terrainHeightAt(0, zDesStart);
      const gF72 = terrainHeightAt(0, zF72Start);
      const gCrash = terrainHeightAt(0, 16.9);

      const camRig = rig([
        // Beat 0: Low epic Jezero Crater sweep -> Air 100% vs 1% reveal
        { at: 0, pos: new Vector3(2.4, padY + 1.5, 3.2), look: new Vector3(0, padY + 0.55, 0), mm: 34 },
        { at: fThinner - 10, pos: new Vector3(0.15, padY + 1.32, 3.95), look: new Vector3(0, padY + 0.88, -0.15), mm: 33 },
        { at: fMass - 8, pos: new Vector3(-0.18, padY + 1.25, 3.9), look: new Vector3(0, padY + 0.82, -0.15), mm: 33 },
        // Beat 1: Hero macro orbit around Ingenuity's Kapton body & Wright swatch -> coaxial liftoff
        { at: fMass + 16, pos: new Vector3(1.18, padY + 0.72, 1.35), look: new Vector3(0, padY + 0.38, 0), mm: 38 },
        { at: fBlades + 22, pos: new Vector3(-1.05, padY + 0.62, 1.45), look: new Vector3(0, padY + 0.44, 0), mm: 37 },
        { at: fSpin, pos: new Vector3(0.45, padY + 0.92, 2.25), look: new Vector3(0, padY + 0.46, 0), mm: 35 },
        { at: fMach + 18, pos: new Vector3(1.45, padY + 1.45, 2.6), look: new Vector3(0, padY + 1.35, 0.35), mm: 34 },
        // Beat 2A: Radio 20-Min Signal Delay Diorama in twilight sky above hovering Ingenuity
        { at: fRadio + 18, pos: new Vector3(0.2, padY + 1.95, 4.35), look: new Vector3(0, padY + 1.85, 0.75), mm: 31 },
        { at: fAutonomous - 10, pos: new Vector3(-0.2, padY + 1.95, 4.35), look: new Vector3(0, padY + 1.85, 0.95), mm: 31 },
        // Beat 2B: Push into X-Ray Fuselage revealing Qualcomm Snapdragon 801 chip
        { at: fAutonomous + 24, pos: new Vector3(0.85, gBelly + 1.72, zBellyStart + 1.15), look: new Vector3(0, gBelly + 1.56, zBellyStart), mm: 38 },
        { at: fBelly - 8, pos: new Vector3(-0.65, gBelly + 1.7, zBellyStart + 1.25), look: new Vector3(0, gBelly + 1.55, zBellyStart), mm: 38 },
        // Beat 2C: Dive alongside Optical-Mouse scan cone locking onto boulders
        { at: fBelly + 24, pos: new Vector3(1.85, gBelly + 1.65, zBellyStart + 1.6), look: new Vector3(0, gBelly + 0.65, zBellyStart + 1.4), mm: 33 },
        { at: fDesigned - 6, pos: new Vector3(-1.9, gDes + 1.55, zDesStart + 1.5), look: new Vector3(0, gDes + 0.65, zDesStart), mm: 33 },
        // Beat 3: -90C Night thermal glow + solar dust + 72 flights timelapse (keep Ingenuity centered!)
        { at: fNight + 14, pos: new Vector3(1.6, gF72 + 1.85, zF72Start + 2.45), look: new Vector3(0, gF72 + 1.65, zF72Start - 0.2), mm: 34 },
        { at: fSeventyTwo + 16, pos: new Vector3(-0.65, gF72 + 1.95, zF72Start + 2.75), look: new Vector3(0, gF72 + 1.65, zF72Start - 0.15), mm: 34 },
        { at: fFlight72 - 4, pos: new Vector3(-0.85, gF72 + 2.05, zF72Start + 2.8), look: new Vector3(0, gF72 + 1.65, zF72Start), mm: 34 },
        // Beat 4: Forward (+Z) across endless smooth featureless sand dunes — Ingenuity centered below HUD!
        { at: fSandRipples + 10, pos: new Vector3(1.5, gCrash + 2.45, 11.4), look: new Vector3(0.0, gCrash + 1.35, 15.8), mm: 32 },
        { at: fLostLock + 12, pos: new Vector3(1.55, gCrash + 2.35, 13.0), look: new Vector3(0.0, gCrash + 1.25, 16.5), mm: 31 },
        { at: fSideways + 24, pos: new Vector3(1.75, gCrash + 1.35, 14.3), look: new Vector3(0.28, gCrash + 0.35, 16.9), mm: 35 },
        { at: end, pos: orbit(new Vector3(0.25, gCrash + 0.35, 16.9), 2.85, 1.05, 158), look: new Vector3(0.28, gCrash + 0.32, 16.9), mm: 34 },
      ]);

      const dayFog = new Color("#73422b");
      const nightFog = new Color("#10172b");
      const tmpFog = new Color();

      const pose = (
        fr: number,
        camera: import("three").PerspectiveCamera,
        scene: import("three").Scene,
      ) => {
        const hz = getHeliZ(fr);
        const hx = Math.sin(fr * 0.08) * 0.04 * seg(fr, fMach, fSideways);
        const gnd = terrainHeightAt(hx, hz);
        const alt = getHeliAlt(fr);
        const hy = gnd + alt;

        heli.root.position.set(hx, hy, hz);

        // Realistic pitch & sideways Flight 72 dune crash tilt
        const isFlightFwd = seg(fr, fBelly, fDesigned) * (1 - seg(fr, fDesigned, fDesigned + 18));
        const crashTilt = easeInOut(seg(fr, fLostLock, fSideways + 14));
        const roll = mix(0, 0.36, crashTilt) + Math.sin(fr * 0.11) * 0.025 * seg(fr, fRpm, fLostLock);
        const pitch = 0.09 * isFlightFwd - 0.2 * crashTilt;
        heli.root.rotation.set(pitch, Math.sin(fr * 0.04) * 0.14 * seg(fr, fBelly, fFlight72), roll);

        // Rotor RPM ramp -> cruise -> abrupt stop after blade snap!
        const rpmUp = easeOut(seg(fr, fSpin, fRpm + 18));
        const rpmStop = 1 - easeOut(seg(fr, fSnap, fSnap + 16));
        const rpmNorm = rpmUp * rpmStop;
        heli.setRpm(rpmNorm, fr);

        // Martian Dust Vortex beneath Ingenuity on takeoff + Flight 72 landing burst
        const dustTakeoff = seg(fr, fRpm - 10, fMach) * (1 - seg(fr, fBelly, fDesigned)) * 0.9;
        const dustCruise = seg(fr, fFlight72, fSideways) * 0.48;
        const dustCrashBurst = seg(fr, fSideways - 4, fSideways + 8) * (1 - seg(fr, fSnap + 16, fSnap + 48)) * 1.15;
        world.updateDust(
          new Vector3(hx, gnd, hz),
          Math.max(dustTakeoff, dustCruise, dustCrashBurst),
          fr,
          dustCrashBurst > 0.35,
        );

        // Beat 0: Earth 100% vs Mars 1% Air Gas Columns
        const pAir = easeOut(seg(fr, fThinner - 10, fThinner + 12)) * (1 - easeInOut(seg(fr, fMass - 14, fMass - 2)));
        airCols.update(fr, pAir);

        // Beat 2A: Earth <-> Mars Radio Delay Diorama
        const pSig = easeOut(seg(fr, fRadio, fRadio + 16)) * (1 - easeInOut(seg(fr, fAutonomous - 12, fAutonomous + 4)));
        sigDiorama.group.position.set(hx, hy + 1.32, hz - 0.45);
        sigDiorama.update(fr, pSig);

        // Beat 2B: X-Ray Snapdragon PCB Cutaway + Beat 3 Translucent Night Heater Glow
        const pCut = easeInOut(seg(fr, fAutonomous + 6, fAutonomous + 24)) * (1 - easeInOut(seg(fr, fBelly - 8, fBelly + 10)));
        const pNight = easeInOut(seg(fr, fNight - 16, fNight + 14)) * (1 - easeInOut(seg(fr, fSeventyTwo - 8, fDays + 16)));
        heli.setCutaway(Math.max(pCut, pNight * 0.45));

        // Beat 2C + Beat 4: Optical-Mouse Scan Frustum + Rock Reticles
        const pScanRocks = easeOut(seg(fr, fBelly, fBelly + 14)) * (1 - easeInOut(seg(fr, fDesigned - 4, fDesigned + 14)));
        const pScanLost = easeOut(seg(fr, fSandRipples, fSandRipples + 12)) * (1 - easeInOut(seg(fr, fSnap, fSnap + 12)));
        const lockLost = fr >= fLostLock - 14;
        heli.setScan(Math.max(pScanRocks, pScanLost), lockLost, fr);
        reticles.update(new Vector3(hx, hy, hz), pScanRocks, fr);

        // Beat 2A dim + Beat 3 -90C Martian Night + Golden Finale Dusk + Dust on Solar Panel
        const skyDim = Math.max(pSig * 0.45, pNight * 0.95);
        const sunsetElev = mix(0.45, 0.14, easeInOut(seg(fr, fGrounded, end)));
        world.setDayNight(skyDim, sunsetElev);
        heli.setHeater(pNight);
        heli.setDust(seg(fr, fDust - 10, fSeventyTwo + 16));

        // Follow directional sun cleanly around Ingenuity so PCF shadows stay razor sharp anywhere along Z!
        world.sunLight.position.set(hx + 11, 14, hz - 9);
        world.sunLight.target.position.set(hx, gnd, hz);
        world.sunLight.target.updateMatrixWorld();

        if (scene.fog) {
          tmpFog.copy(dayFog).lerp(nightFog, skyDim);
          scene.fog.color.copy(tmpFog);
        }

        // Beat 4: Snap all 4 blades + settle detached fragment flush onto sand ripple!
        heli.setBrokenBlades(seg(fr, fSnap, fSnap + 16), terrainHeightAt);

        const sh = shake(fr, [
          { at: fMach, amp: 0.25, len: 10 },
          { at: fSideways + 2, amp: 0.65, len: 18 },
        ]);
        aim(camera, camRig(fr), sh);
      };

      return { root: world.group, pose };
    };
  }, [
    fThinner,
    fMass,
    fBlades,
    fSpin,
    fRpm,
    fMach,
    fRadio,
    fAutonomous,
    fBelly,
    fDesigned,
    fNight,
    fDust,
    fSeventyTwo,
    fDays,
    fFlight72,
    fSandRipples,
    fLostLock,
    fSideways,
    fSnap,
    fGrounded,
    end,
  ]);

  // Live telemetry values synced directly to audio timing
  const liveRpm = Math.round(mix(0, 2537, easeOut(seg(frame, fSpin, fRpm + 20))) * (1 - seg(frame, fSnap, fSnap + 12)));
  const liveMach = (liveRpm / 2537 * 0.7).toFixed(2);
  const liveTemp = Math.round(mix(-20, -90, easeOut(seg(frame, fNight - 12, fNight + 18))));
  const liveFlights = Math.round(mix(5, 72, easeInOut(seg(frame, fDesigned + 12, fSeventyTwo + 16))));
  const liveDays = Math.round(mix(30, 1004, easeInOut(seg(frame, fSeventyTwo, fDays + 8))));

  return (
    <AbsoluteFill style={{ backgroundColor: "#0a0709" }}>
      <MarsStage3D bgColor="#4a281c" fogDensity={0.015} exposure={0.92} build={build}>
        {/* Beat 0: Mars 1% Air Paradox */}
        <MarsTopHud
          tag="MARS · JEZERO CRATER"
          accent={C.gold}
          from={4}
          to={fMass - 4}
          badges={[
            { label: "AIR DENSITY", value: "1% EARTH", active: frame >= fThinner - 6, tone: "gold", big: true },
            {
              label: "ALTITUDE EQ",
              value: frame >= fEverest - 16 ? "3× EVEREST" : "30 KM",
              active: frame >= fEverest - 20,
              tone: "cyan",
              big: true,
            },
          ]}
        />

        {/* Beat 1: 1.8 kg Frame & 2,537 RPM Coaxial Rotors */}
        <MarsTopHud
          tag={
            <>
              <span>COAXIAL ROTORS</span>
              <SvgArrowRight />
              <span>1.2 M SPAN</span>
            </>
          }
          accent={C.cyan}
          from={fMass}
          to={fRadio - 2}
          badges={[
            {
              label: frame >= fSpin ? "RPM" : "MASS",
              value: frame >= fSpin ? `${liveRpm.toLocaleString("en-US")}` : "1.8 KG",
              active: true,
              tone: "gold",
              big: true,
            },
            {
              label: "BLADE TIP",
              value: frame >= fMach - 12 ? `MACH ${liveMach}` : frame >= fRpm - 10 ? "5× EARTH" : "CARBON",
              active: frame >= fRpm - 10,
              tone: "cyan",
              big: frame >= fMach - 12,
            },
          ]}
        />

        {/* Beat 2: 20-Min Radio Delay -> Snapdragon + Optical Mouse */}
        <MarsTopHud
          tag={
            frame < fAutonomous ? (
              <>
                <span>EARTH</span>
                <SvgArrowBoth />
                <span>MARS RADIO</span>
              </>
            ) : frame < fBelly ? (
              "AUTONOMOUS FLIGHT CHIP"
            ) : (
              "OPTICAL-MOUSE NAVIGATION"
            )
          }
          accent={frame < fBelly ? C.gold : "#36ff98"}
          from={fRadio}
          to={fDesigned - 2}
          badges={[
            frame < fAutonomous
              ? { label: "ONE-WAY DELAY", value: "20 MIN", active: true, tone: "gold", big: true }
              : {
                  label: "PROCESSOR",
                  value: frame >= fSnapdragon - 16 ? "SNAPDRAGON" : "AUTONOMOUS",
                  active: true,
                  tone: "cyan",
                },
            frame < fAutonomous
              ? { label: "STEERING", value: "NO LIVE RC", active: true, tone: "red" }
              : {
                  label: "BELLY CAM",
                  value: frame >= fMouse - 18 ? "30 FPS LOCK" : "SCANNING",
                  active: frame >= fBelly,
                  tone: "green",
                  big: frame >= fMouse - 18,
                },
          ]}
        />

        {/* Beat 3: -90C Martian Nights -> 72 Flights / 1,004 Days */}
        <MarsTopHud
          tag={
            frame >= fSeventyTwo - 8
              ? "MARS AERIAL SCOUT"
              : frame >= fNight
                ? "MARTIAN NIGHT SURVIVAL"
                : "BUILT FOR 30 DAYS"
          }
          accent={frame >= fNight && frame < fSeventyTwo ? C.cyan : C.gold}
          from={fDesigned}
          to={fFlight72 - 2}
          badges={[
            frame < fSeventyTwo - 8
              ? { label: "NIGHT TEMP", value: `${liveTemp}°C`, active: frame >= fNight, tone: "cyan", big: true }
              : { label: "FLIGHTS", value: `${liveFlights}`, active: true, tone: "gold", big: true },
            {
              label: frame >= fDays - 14 ? "SURVIVED" : "GOAL",
              value: frame >= fDays - 14 ? `${liveDays.toLocaleString("en-US")} DAYS` : frame >= fSeventyTwo ? `${liveFlights} / 5` : "5 FLIGHTS",
              active: frame >= fSeventyTwo,
              tone: frame >= fDays - 14 ? "green" : "cyan",
              big: frame >= fDays - 14,
            },
          ]}
        />

        {/* Beat 4: Flight 72 Smooth Sand Ripples -> Lock Lost & Broken Blades */}
        <MarsTopHud
          tag={frame >= fLostLock ? "NAVIGATION LOCK LOST" : "FLIGHT 72 · SAND DUNES"}
          accent="#ff4d63"
          from={fFlight72}
          to={fGrounded - 4}
          badges={[
            {
              label: "TERRAIN",
              value: frame >= fSandRipples ? "NO ROCKS" : "DUNES",
              active: frame >= fSandRipples,
              tone: "gold",
            },
            {
              label: "STATUS",
              value: frame >= fSnap ? "BLADES SNAPPED" : frame >= fLostLock ? "LOCK LOST" : "TRACKING",
              active: frame >= fLostLock,
              tone: "red",
              big: frame >= fLostLock,
            },
          ]}
        />

        {/* Standalone Clean Finale Stamp (Zero Channel Plug!) */}
        <FinaleStamp startFrame={fGrounded - 4} />

        {/* Borderless Word-Synced Captions */}
        <MarsSubtitleLayer />

        <ChapterFade durationInFrames={end} fadeIn={6} fadeOut={14} />
      </MarsStage3D>

      {/* Studio Voiceover + Synchronized 24 kHz Martian Aerospace SFX */}
      <Audio src={staticFile("ingenuitymars/short-voiceover.wav")} />
      <Audio src={staticFile("ingenuitymars/short-sfx.wav")} volume={0.42} />
    </AbsoluteFill>
  );
};
