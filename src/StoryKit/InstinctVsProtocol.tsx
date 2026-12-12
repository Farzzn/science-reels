import React from "react";
import { SvgCheck, SvgCross } from "./DataViz";
import { DISPLAY, INTER, MONO, SC, clamp01, easeOutCubic } from "./theme";

export interface DecisionBranch {
  action: string;
  detail: string;
  outcome: string;
}

export const InstinctVsProtocol: React.FC<{
  title: string;
  instinct: DecisionBranch;
  protocol: DecisionBranch;
  revealProgress: number; // 0..1 animates left card -> right card -> verdict badges
  width?: number;
  alpha?: number;
}> = ({ title, instinct, protocol, revealProgress, width = 1480, alpha = 1 }) => {
  if (alpha <= 0.01) return null;
  const p = clamp01(revealProgress);
  const leftP = easeOutCubic(clamp01(p * 2.2));
  const rightP = easeOutCubic(clamp01((p - 0.3) * 2.2));
  const verdictP = easeOutCubic(clamp01((p - 0.65) * 3.0));

  return (
    <div
      style={{
        width,
        opacity: clamp01(alpha),
        pointerEvents: "none",
      }}
    >
      <div
        style={{
          fontFamily: MONO,
          fontSize: 20,
          fontWeight: 800,
          letterSpacing: 2.6,
          color: SC.amber,
          textAlign: "center",
          marginBottom: 20,
        }}
      >
        {title}
      </div>

      <div style={{ display: "flex", gap: 36, justifyContent: "center" }}>
        {/* Left Card: Panicked Human Instinct (Hazard Crimson) */}
        <div
          style={{
            flex: 1,
            padding: "28px 34px",
            borderRadius: 20,
            background: "rgba(22, 10, 14, 0.92)",
            border: `2px solid ${SC.crimson}`,
            boxShadow: `0 0 34px ${SC.crimson}26, 0 22px 54px rgba(0,0,0,0.8)`,
            opacity: leftP,
            transform: `translateY(${(1 - leftP) * 22}px)`,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 14 }}>
            <span style={{ fontFamily: MONO, fontSize: 18, fontWeight: 800, letterSpacing: 2.4, color: SC.crimson }}>
              HUMAN INSTINCT
            </span>
            <svg width={26} height={26} viewBox="-12 -12 24 24">
              <SvgCross x={0} y={0} size={22} color={SC.crimson} />
            </svg>
          </div>

          <div
            style={{
              fontFamily: DISPLAY,
              fontSize: 48,
              fontWeight: 900,
              letterSpacing: 0.8,
              color: SC.bone,
              lineHeight: 1.05,
              marginBottom: 12,
            }}
          >
            {instinct.action}
          </div>

          <div
            style={{
              fontFamily: INTER,
              fontSize: 22,
              lineHeight: 1.42,
              color: "#d7d0c5",
              marginBottom: 20,
            }}
          >
            {instinct.detail}
          </div>

          <div
            style={{
              opacity: verdictP,
              padding: "12px 18px",
              borderRadius: 10,
              background: "rgba(230, 57, 70, 0.16)",
              borderLeft: `5px solid ${SC.crimson}`,
              fontFamily: MONO,
              fontSize: 18,
              fontWeight: 800,
              color: "#ff8c94",
              letterSpacing: 1.2,
            }}
          >
            {`RESULT: ${instinct.outcome}`}
          </div>
        </div>

        {/* Right Card: Verified Field Protocol (Emerald) */}
        <div
          style={{
            flex: 1,
            padding: "28px 34px",
            borderRadius: 20,
            background: "rgba(7, 22, 18, 0.92)",
            border: `2px solid ${SC.emerald}`,
            boxShadow: `0 0 34px ${SC.emerald}24, 0 22px 54px rgba(0,0,0,0.8)`,
            opacity: rightP,
            transform: `translateY(${(1 - rightP) * 22}px)`,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 14 }}>
            <span style={{ fontFamily: MONO, fontSize: 18, fontWeight: 800, letterSpacing: 2.4, color: SC.emerald }}>
              FIELD PROTOCOL
            </span>
            <svg width={26} height={26} viewBox="-12 -12 24 24">
              <SvgCheck x={0} y={0} size={22} color={SC.emerald} />
            </svg>
          </div>

          <div
            style={{
              fontFamily: DISPLAY,
              fontSize: 48,
              fontWeight: 900,
              letterSpacing: 0.8,
              color: SC.bone,
              lineHeight: 1.05,
              marginBottom: 12,
            }}
          >
            {protocol.action}
          </div>

          <div
            style={{
              fontFamily: INTER,
              fontSize: 22,
              lineHeight: 1.42,
              color: "#d7d0c5",
              marginBottom: 20,
            }}
          >
            {protocol.detail}
          </div>

          <div
            style={{
              opacity: verdictP,
              padding: "12px 18px",
              borderRadius: 10,
              background: "rgba(56, 217, 150, 0.16)",
              borderLeft: `5px solid ${SC.emerald}`,
              fontFamily: MONO,
              fontSize: 18,
              fontWeight: 800,
              color: SC.emerald,
              letterSpacing: 1.2,
            }}
          >
            {`RESULT: ${protocol.outcome}`}
          </div>
        </div>
      </div>
    </div>
  );
};
