import React from "react";
import { useCurrentFrame } from "remotion";
import { INTER, MONO, SC, clamp01 } from "./theme";

export interface TelemetryItem {
  label: string;
  value: string;
  unit?: string;
  accent?: string;
  alert?: boolean;
}

export const TelemetryHUD: React.FC<{
  title?: string;
  items: TelemetryItem[];
  alpha?: number;
  x?: number;
  y?: number;
}> = ({ title = "FIELD TELEMETRY", items, alpha = 1, x = 52, y = 40 }) => {
  const frame = useCurrentFrame();
  if (alpha <= 0.01 || items.length === 0) return null;

  const pulse = 0.55 + 0.45 * Math.sin(frame * 0.22);

  return (
    <div
      style={{
        position: "absolute",
        left: x,
        top: y,
        zIndex: 45,
        opacity: clamp01(alpha),
        borderRadius: 14,
        background: "rgba(5, 11, 18, 0.88)",
        border: "1.5px solid rgba(240, 236, 226, 0.22)",
        boxShadow: "0 16px 40px rgba(0, 0, 0, 0.72)",
        padding: "12px 18px 14px",
        minWidth: 280,
        pointerEvents: "none",
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 10,
          marginBottom: 10,
          borderBottom: "1px solid rgba(240, 236, 226, 0.14)",
          paddingBottom: 7,
        }}
      >
        <svg width={12} height={12} viewBox="0 0 12 12">
          <circle cx={6} cy={6} r={4.5} fill={SC.amber} opacity={pulse} />
        </svg>
        <span
          style={{
            fontFamily: MONO,
            fontSize: 13,
            fontWeight: 800,
            letterSpacing: 2.1,
            color: SC.amber,
          }}
        >
          {title}
        </span>
      </div>

      <div
        style={{
          display: "flex",
          gap: 24,
          alignItems: "flex-end",
        }}
      >
        {items.map((item, idx) => {
          const col = item.alert
            ? SC.crimson
            : item.accent
              ? item.accent
              : SC.bone;
          return (
            <div key={idx} style={{ minWidth: 96 }}>
              <div
                style={{
                  fontFamily: INTER,
                  fontSize: 12,
                  fontWeight: 700,
                  letterSpacing: 1.5,
                  color: SC.slate,
                  marginBottom: 3,
                }}
              >
                {item.label}
              </div>
              <div style={{ display: "flex", alignItems: "baseline", gap: 5 }}>
                <span
                  style={{
                    fontFamily: MONO,
                    fontSize: 28,
                    fontWeight: 800,
                    color: col,
                    lineHeight: 1.0,
                  }}
                >
                  {item.value}
                </span>
                {item.unit && (
                  <span
                    style={{
                      fontFamily: MONO,
                      fontSize: 14,
                      fontWeight: 700,
                      color: SC.slate,
                    }}
                  >
                    {item.unit}
                  </span>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
