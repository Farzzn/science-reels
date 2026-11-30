// Minimal, ultra-crisp cinema HUD overlays for "How We Made Sand Think":
// - 1–4 word anchor callouts (never walls of text!)
// - Clean binary I/O truth indicator pills for Ch3/Ch4
// - Reuses channel KineticPunch & LikePromptToast cleanly above the 3D canvas
import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { C, glow, INTER, MONO } from "../FiveHundredMileEmail/theme";
import { KineticPunch, LikePromptToast } from "../CosmicSpeedLimit/ui";
import { clamp01, easeOut } from "./pbr";

export { KineticPunch, LikePromptToast };

// Minimal 1-4 word cinema label anchored cleanly in a corner or top-center
export const CinemaLabel: React.FC<{
  text: string;
  sub?: string;
  color?: string;
  from: number;
  to: number;
  position?: "top-left" | "top-center" | "bottom-left" | "bottom-center";
}> = ({
  text,
  sub,
  color = C.cyan,
  from,
  to,
  position = "top-left",
}) => {
  const frame = useCurrentFrame();
  if (frame < from || frame > to) return null;

  const fadeIn = easeOut((frame - from) / 14);
  const fadeOut = clamp01((to - frame) / 14);
  const opacity = Math.min(fadeIn, fadeOut);
  const slideY = (1 - fadeIn) * 14;

  const posStyle: React.CSSProperties =
    position === "top-left"
      ? { top: 56, left: 68, alignItems: "flex-start" }
      : position === "top-center"
        ? { top: 52, left: 0, right: 0, alignItems: "center" }
        : position === "bottom-left"
          ? { bottom: 64, left: 68, alignItems: "flex-start" }
          : { bottom: 64, left: 0, right: 0, alignItems: "center" };

  return (
    <div
      style={{
        position: "absolute",
        display: "flex",
        flexDirection: "column",
        pointerEvents: "none",
        opacity,
        transform: `translateY(${slideY}px)`,
        ...posStyle,
      }}
    >
      <div
        style={{
          display: "inline-flex",
          alignItems: "center",
          gap: 14,
          padding: "12px 24px",
          borderRadius: 10,
          backgroundColor: "rgba(5, 10, 22, 0.72)",
          border: `1.5px solid ${color}66`,
          backdropFilter: "blur(8px)",
          boxShadow: `0 12px 34px rgba(0, 0, 0, 0.6), ${glow(color, 10)}`,
        }}
      >
        <div
          style={{
            width: 10,
            height: 10,
            borderRadius: "50%",
            backgroundColor: color,
            boxShadow: glow(color, 8),
          }}
        />
        <span
          style={{
            fontFamily: MONO,
            fontWeight: 700,
            fontSize: 28,
            letterSpacing: 3,
            color: C.white,
            textTransform: "uppercase",
          }}
        >
          {text}
        </span>
      </div>
      {sub && (
        <div
          style={{
            marginTop: 8,
            paddingLeft: position.indexOf("left") >= 0 ? 6 : 0,
            fontFamily: INTER,
            fontWeight: 600,
            fontSize: 21,
            letterSpacing: 1.5,
            color,
            textTransform: "uppercase",
            textShadow: "0 4px 16px rgba(0,0,0,0.92)",
          }}
        >
          {sub}
        </div>
      )}
    </div>
  );
};

// Crisp binary state HUD pill for logic gates & memory (e.g. A: 1 | B: 1 -> OUT: 1)
export const BitStatusBar: React.FC<{
  title: string;
  items: { label: string; value: "0" | "1" | "OFF" | "ON"; highlight?: boolean }[];
  from: number;
  to: number;
}> = ({ title, items, from, to }) => {
  const frame = useCurrentFrame();
  if (frame < from || frame > to) return null;

  const fadeIn = easeOut((frame - from) / 12);
  const fadeOut = clamp01((to - frame) / 12);
  const opacity = Math.min(fadeIn, fadeOut);

  return (
    <div
      style={{
        position: "absolute",
        bottom: 58,
        left: 0,
        right: 0,
        display: "flex",
        justifyContent: "center",
        pointerEvents: "none",
        opacity,
        transform: `translateY(${(1 - fadeIn) * 18}px)`,
      }}
    >
      <div
        style={{
          display: "inline-flex",
          alignItems: "center",
          gap: 28,
          padding: "16px 34px",
          borderRadius: 14,
          backgroundColor: "rgba(5, 10, 22, 0.8)",
          border: "1.5px solid rgba(110, 165, 255, 0.32)",
          boxShadow: "0 16px 42px rgba(0, 0, 0, 0.72)",
        }}
      >
        <div
          style={{
            fontFamily: MONO,
            fontWeight: 700,
            fontSize: 24,
            letterSpacing: 3,
            color: C.dim,
            textTransform: "uppercase",
            paddingRight: 18,
            borderRight: "1px solid rgba(127, 147, 196, 0.3)",
          }}
        >
          {title}
        </div>
        {items.map((it, idx) => {
          const isOne = it.value === "1" || it.value === "ON";
          const col = it.highlight
            ? isOne
              ? C.cyan
              : C.red
            : isOne
              ? C.gold
              : C.dim;
          return (
            <div
              key={idx}
              style={{
                display: "flex",
                alignItems: "center",
                gap: 12,
              }}
            >
              <span
                style={{
                  fontFamily: MONO,
                  fontWeight: 600,
                  fontSize: 22,
                  color: "#b8c7e8",
                  letterSpacing: 1.5,
                }}
              >
                {it.label}
              </span>
              <span
                style={{
                  fontFamily: MONO,
                  fontWeight: 800,
                  fontSize: 30,
                  padding: "4px 16px",
                  borderRadius: 8,
                  color: isOne ? "#040814" : C.white,
                  backgroundColor: isOne ? col : "rgba(255, 77, 94, 0.22)",
                  border: `1.5px solid ${col}`,
                  boxShadow: isOne ? glow(col, 10) : "none",
                }}
              >
                {it.value}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
};

// Smooth chapter entrance/exit fade mask so WebGL canvas mounts cleanly without harsh flash
export const ChapterFade: React.FC<{
  durationInFrames: number;
  fadeIn?: number;
  fadeOut?: number;
}> = ({ durationInFrames, fadeIn = 12, fadeOut = 12 }) => {
  const frame = useCurrentFrame();
  const inAlpha =
    fadeIn > 0
      ? interpolate(frame, [0, fadeIn], [1, 0], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        })
      : 0;
  const outAlpha =
    fadeOut > 0
      ? interpolate(frame, [durationInFrames - fadeOut, durationInFrames], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        })
      : 0;
  const alpha = Math.max(inAlpha, outAlpha);
  if (alpha <= 0.004) return null;
  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#040814",
        opacity: alpha,
        pointerEvents: "none",
      }}
    />
  );
};
