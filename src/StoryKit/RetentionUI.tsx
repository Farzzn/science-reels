import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { DISPLAY, INTER, MONO, SC, clamp01, glow } from "./theme";

// MinimalLabel — always pass explicit `x` so centered positioning behaves identically everywhere
export const MinimalLabel: React.FC<{
  text: string;
  sub?: string;
  color?: string;
  x: number;
  y?: number;
  align?: "left" | "center" | "right";
  size?: number;
  delay?: number;
}> = ({
  text,
  sub,
  color = SC.bone,
  x,
  y = 64,
  align = "center",
  size = 42,
  delay = 0,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  if (frame < delay - 1) return null;

  const p = spring({
    frame: Math.max(0, frame - delay),
    fps,
    config: { damping: 18, stiffness: 125 },
  });
  const opacity = Math.min(1, p * 1.25);
  const dy = (1 - p) * 12;
  const tx = align === "center" ? "-50%" : align === "right" ? "-100%" : "0%";

  return (
    <div
      style={{
        position: "absolute",
        left: x,
        top: y,
        transform: `translate(${tx}, ${dy}px)`,
        opacity,
        textAlign: align,
        pointerEvents: "none",
        whiteSpace: "nowrap",
      }}
    >
      <div
        style={{
          fontFamily: DISPLAY,
          fontWeight: 900,
          fontSize: size,
          color,
          letterSpacing: 2.2,
          lineHeight: 1.04,
          textTransform: "uppercase",
          textShadow: `0 6px 24px rgba(0, 0, 0, 0.96), ${glow(color, 8)}`,
        }}
      >
        {text}
      </div>
      {sub && (
        <div
          style={{
            fontFamily: MONO,
            fontWeight: 700,
            fontSize: Math.max(15, Math.round(size * 0.42)),
            color: SC.slate,
            letterSpacing: 2.2,
            marginTop: 6,
            textShadow: "0 3px 14px rgba(0, 0, 0, 0.96)",
          }}
        >
          {sub}
        </div>
      )}
    </div>
  );
};

// StoryLikeToast — organic mid-video Like CTA
export const StoryLikeToast: React.FC<{
  at: number;
  dur?: number;
  label?: string;
}> = ({ at, dur = 155, label = "Hit Like If You Learned Something" }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  if (frame < at - 2 || frame > at + dur + 20) return null;

  const enterP = spring({
    frame: Math.max(0, frame - at),
    fps,
    config: { damping: 15, stiffness: 125 },
  });
  const exitO = interpolate(frame, [at + dur, at + dur + 18], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const clicked = frame >= at + 24;
  const clickPop = spring({
    frame: Math.max(0, frame - (at + 24)),
    fps,
    config: { damping: 11, stiffness: 180 },
  });
  const ringR = interpolate(frame, [at + 24, at + 50], [16, 44], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const ringO = interpolate(frame, [at + 24, at + 50], [0.85, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <div
      style={{
        position: "absolute",
        bottom: 52,
        right: 64,
        zIndex: 55,
        opacity: Math.min(1, enterP * 1.35) * exitO,
        transform: `translateY(${(1 - enterP) * 26}px)`,
        display: "inline-flex",
        alignItems: "center",
        gap: 16,
        padding: "13px 28px",
        borderRadius: 48,
        background: "rgba(5, 11, 18, 0.92)",
        border: `2px solid ${clicked ? SC.amber : SC.bone}`,
        boxShadow: `${glow(clicked ? SC.amber : SC.bone, 10)}, 0 12px 32px rgba(0, 0, 0, 0.84)`,
      }}
    >
      <svg width={40} height={40} viewBox="0 0 44 44" style={{ overflow: "visible" }}>
        {clicked && (
          <circle
            cx={22}
            cy={22}
            r={ringR}
            fill="none"
            stroke={SC.amber}
            strokeWidth={3}
            opacity={ringO}
          />
        )}
        <g transform={`translate(22, 22) scale(${clicked ? 0.92 + 0.15 * clickPop : 1}) translate(-22, -22)`}>
          <path
            d="M14 20 V33 H9 V20 Z M18 33 H29.5 C31 33 32.3 32 32.7 30.6 L35 22.8 C35.5 21 34.1 19.2 32.2 19.2 H25.5 L26.8 13.4 C27.1 12 26 10.6 24.5 10.6 H23.6 L18 19.5 Z"
            fill={clicked ? SC.amber : "none"}
            stroke={clicked ? SC.amber : SC.bone}
            strokeWidth={2.6}
            strokeLinejoin="round"
          />
        </g>
      </svg>
      <div
        style={{
          fontFamily: INTER,
          fontWeight: 800,
          fontSize: 23,
          color: clicked ? SC.amber : SC.bone,
          letterSpacing: 0.4,
        }}
      >
        {label}
      </div>
    </div>
  );
};

// SubscribeOutro — end-of-episode A/B prompt + Subscribe strip
export const SubscribeOutro: React.FC<{
  channelName: string;
  question: string;
  optionA: string;
  optionB: string;
  at: number;
  dur?: number;
}> = ({ channelName, question, optionA, optionB, at, dur = 260 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  if (frame < at - 2 || frame > at + dur + 20) return null;

  const p = spring({
    frame: Math.max(0, frame - at),
    fps,
    config: { damping: 16, stiffness: 115 },
  });
  const subClicked = frame >= at + 36;

  return (
    <div
      style={{
        position: "absolute",
        left: 140,
        right: 140,
        bottom: 64,
        zIndex: 55,
        opacity: Math.min(1, p * 1.3),
        transform: `translateY(${(1 - p) * 28}px)`,
        padding: "24px 34px",
        borderRadius: 20,
        background: "rgba(5, 11, 18, 0.94)",
        border: "2px solid rgba(255, 170, 34, 0.55)",
        boxShadow: "0 24px 64px rgba(0, 0, 0, 0.88)",
      }}
    >
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 24 }}>
        <div style={{ flex: 1 }}>
          <div style={{ fontFamily: MONO, fontSize: 16, fontWeight: 800, color: SC.amber, letterSpacing: 2 }}>
            NEXT STORY VOTE
          </div>
          <div style={{ fontFamily: INTER, fontSize: 25, fontWeight: 700, color: SC.bone, marginTop: 6 }}>
            {question}
          </div>
          <div style={{ display: "flex", gap: 18, marginTop: 14 }}>
            <div
              style={{
                padding: "9px 18px",
                borderRadius: 10,
                background: "rgba(255, 170, 34, 0.14)",
                border: "1.5px solid rgba(255, 170, 34, 0.5)",
                fontFamily: MONO,
                fontSize: 18,
                fontWeight: 700,
                color: SC.bone,
              }}
            >
              {`A: ${optionA}`}
            </div>
            <div
              style={{
                padding: "9px 18px",
                borderRadius: 10,
                background: "rgba(46, 196, 182, 0.14)",
                border: "1.5px solid rgba(46, 196, 182, 0.5)",
                fontFamily: MONO,
                fontSize: 18,
                fontWeight: 700,
                color: SC.bone,
              }}
            >
              {`B: ${optionB}`}
            </div>
          </div>
        </div>

        <div
          style={{
            padding: "16px 32px",
            borderRadius: 44,
            background: subClicked ? SC.crimson : SC.amber,
            color: SC.bg0,
            fontFamily: DISPLAY,
            fontSize: 34,
            fontWeight: 900,
            letterSpacing: 2,
            boxShadow: glow(subClicked ? SC.crimson : SC.amber, 14),
            textTransform: "uppercase",
            whiteSpace: "nowrap",
          }}
        >
          {subClicked ? `SUBSCRIBED · ${channelName}` : `SUBSCRIBE · ${channelName}`}
        </div>
      </div>
    </div>
  );
};

// ArchivalDossierCard — True incident case file card
export const ArchivalDossierCard: React.FC<{
  caseId: string;
  date: string;
  location: string;
  title: string;
  summary: string;
  source: string;
  width?: number;
  alpha?: number;
}> = ({ caseId, date, location, title, summary, source, width = 760, alpha = 1 }) => {
  if (alpha <= 0.01) return null;
  return (
    <div
      style={{
        width,
        padding: "24px 30px",
        borderRadius: 14,
        background: "linear-gradient(160deg, #f3eee3 0%, #e5decb 100%)",
        border: "2px solid #9e9176",
        boxShadow: "0 26px 68px rgba(0, 0, 0, 0.82)",
        color: "#1a1814",
        opacity: clamp01(alpha),
        boxSizing: "border-box",
      }}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          borderBottom: "2px solid #1a1814",
          paddingBottom: 8,
          marginBottom: 14,
          fontFamily: MONO,
          fontSize: 14,
          fontWeight: 800,
          letterSpacing: 1.5,
        }}
      >
        <span>{caseId}</span>
        <span>{date}</span>
        <span>{location}</span>
      </div>
      <div style={{ fontFamily: DISPLAY, fontSize: 38, fontWeight: 900, lineHeight: 1.08, marginBottom: 10 }}>
        {title}
      </div>
      <div style={{ fontFamily: INTER, fontSize: 20, lineHeight: 1.44, color: "#2b2721", marginBottom: 14 }}>
        {summary}
      </div>
      <div
        style={{
          fontFamily: MONO,
          fontSize: 13,
          fontWeight: 700,
          color: "#6b2025",
          borderTop: "1px solid rgba(26, 24, 20, 0.25)",
          paddingTop: 8,
        }}
      >
        {`RECORD: ${source}`}
      </div>
    </div>
  );
};
