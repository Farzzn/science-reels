import React from "react";
import { interpolate } from "remotion";
import { DISPLAY, INTER, MONO, SC, clamp01, easeOutCubic, svgGlow } from "./theme";

// Pure SVG Vector Icons (NEVER use Unicode dingbat glyphs on headless Linux)
export const SvgCheck: React.FC<{
  x?: number;
  y?: number;
  size?: number;
  color?: string;
  alpha?: number;
}> = ({ x = 0, y = 0, size = 18, color = SC.emerald, alpha = 1 }) => {
  if (alpha <= 0.01) return null;
  const s = size / 18;
  return (
    <g transform={`translate(${x}, ${y}) scale(${s})`} opacity={clamp01(alpha)}>
      <path
        d="M -7,0 L -2,5 L 8,-6"
        fill="none"
        stroke={color}
        strokeWidth={3.1}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </g>
  );
};

export const SvgCross: React.FC<{
  x?: number;
  y?: number;
  size?: number;
  color?: string;
  alpha?: number;
}> = ({ x = 0, y = 0, size = 18, color = SC.crimson, alpha = 1 }) => {
  if (alpha <= 0.01) return null;
  const s = size / 18;
  return (
    <g transform={`translate(${x}, ${y}) scale(${s})`} opacity={clamp01(alpha)}>
      <path
        d="M -6,-6 L 6,6 M 6,-6 L -6,6"
        fill="none"
        stroke={color}
        strokeWidth={3.1}
        strokeLinecap="round"
      />
    </g>
  );
};

export const SvgWarning: React.FC<{
  x?: number;
  y?: number;
  size?: number;
  color?: string;
  alpha?: number;
}> = ({ x = 0, y = 0, size = 20, color = SC.amber, alpha = 1 }) => {
  if (alpha <= 0.01) return null;
  const s = size / 20;
  return (
    <g transform={`translate(${x}, ${y}) scale(${s})`} opacity={clamp01(alpha)}>
      <path
        d="M 0,-9 L 9,7 L -9,7 Z"
        fill="none"
        stroke={color}
        strokeWidth={2.2}
        strokeLinejoin="round"
      />
      <line x1={0} y1={-3} x2={0} y2={2.2} stroke={color} strokeWidth={2.2} strokeLinecap="round" />
      <circle cx={0} cy={4.8} r={1.2} fill={color} />
    </g>
  );
};

export const SvgArrow: React.FC<{
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  color?: string;
  width?: number;
  head?: number;
  alpha?: number;
  dashed?: string;
}> = ({
  x1,
  y1,
  x2,
  y2,
  color = SC.amber,
  width = 3,
  head = 11,
  alpha = 1,
  dashed,
}) => {
  if (alpha <= 0.01) return null;
  const dx = x2 - x1;
  const dy = y2 - y1;
  const len = Math.hypot(dx, dy);
  if (len < 4) return null;
  const ux = dx / len;
  const uy = dy / len;
  const px = -uy;
  const py = ux;
  const bx = x2 - ux * head;
  const by = y2 - uy * head;
  return (
    <g opacity={clamp01(alpha)}>
      <line
        x1={x1}
        y1={y1}
        x2={bx}
        y2={by}
        stroke={color}
        strokeWidth={width}
        strokeDasharray={dashed}
        strokeLinecap="round"
      />
      <path
        d={`M ${x2.toFixed(1)},${y2.toFixed(1)} L ${(bx + px * head * 0.55).toFixed(1)},${(by + py * head * 0.55).toFixed(1)} L ${(bx - px * head * 0.55).toFixed(1)},${(by - py * head * 0.55).toFixed(1)} Z`}
        fill={color}
      />
    </g>
  );
};

// Generously padded monospace badge (width >= Math.ceil(chars * fontSize * 0.64) + 120)
export const BadgeBox: React.FC<{
  x: number;
  y: number;
  text: string;
  color?: string;
  fontSize?: number;
  icon?: "check" | "cross" | "warn";
  alpha?: number;
}> = ({ x, y, text, color = SC.amber, fontSize = 22, icon, alpha = 1 }) => {
  if (alpha <= 0.01) return null;
  const padIcon = icon ? 34 : 0;
  const w = Math.ceil(text.length * fontSize * 0.64) + 120 + padIcon;
  const h = Math.round(fontSize * 1.9 + 14);
  const textX = icon ? 18 : 0;

  return (
    <g transform={`translate(${x}, ${y})`} opacity={clamp01(alpha)}>
      <rect
        x={-w / 2}
        y={-h / 2}
        width={w}
        height={h}
        rx={h / 2}
        fill={SC.bg0}
        fillOpacity={0.94}
        stroke={color}
        strokeWidth={2.4}
        style={{ filter: svgGlow(color, 6) }}
      />
      {icon === "check" && <SvgCheck x={-w / 2 + 34} y={0} size={fontSize * 0.85} color={color} />}
      {icon === "cross" && <SvgCross x={-w / 2 + 34} y={0} size={fontSize * 0.85} color={color} />}
      {icon === "warn" && <SvgWarning x={-w / 2 + 34} y={0} size={fontSize * 0.85} color={color} />}
      <text
        x={textX}
        y={fontSize * 0.34}
        textAnchor="middle"
        fontFamily={MONO}
        fontSize={fontSize}
        fontWeight={800}
        letterSpacing={1.4}
        fill={color}
      >
        {text}
      </text>
    </g>
  );
};

export const CalloutCard: React.FC<{
  title: string;
  subtitle?: string;
  color?: string;
  width?: number;
  alpha?: number;
  children?: React.ReactNode;
  style?: React.CSSProperties;
}> = ({ title, subtitle, color = SC.amber, width = 460, alpha = 1, children, style }) => {
  if (alpha <= 0.01) return null;
  return (
    <div
      style={{
        width,
        padding: "18px 24px",
        borderRadius: 14,
        background: SC.panel,
        border: `1.5px solid ${color}88`,
        boxShadow: `0 0 24px ${color}22, 0 18px 42px rgba(0,0,0,0.72)`,
        opacity: clamp01(alpha),
        boxSizing: "border-box",
        ...style,
      }}
    >
      <div
        style={{
          fontFamily: MONO,
          fontSize: 20,
          fontWeight: 800,
          letterSpacing: 1.5,
          color,
          marginBottom: subtitle || children ? 8 : 0,
        }}
      >
        {title}
      </div>
      {subtitle && (
        <div
          style={{
            fontFamily: INTER,
            fontSize: 19,
            fontWeight: 500,
            lineHeight: 1.4,
            color: SC.bone,
          }}
        >
          {subtitle}
        </div>
      )}
      {children}
    </div>
  );
};

// Vertical Depth / Altitude Profile Cutaway with animated dive path + zones
export interface DepthZone {
  label: string;
  fromM: number;
  toM: number;
  color: string;
}

export const DepthProfile: React.FC<{
  title?: string;
  maxDepthM: number;
  currentDepthM: number;
  zones: DepthZone[];
  landmarkLabel?: string;
  landmarkMeters?: number;
  progress: number;
  width?: number;
  height?: number;
  alpha?: number;
}> = ({
  title = "DEPTH PROFILE",
  maxDepthM,
  currentDepthM,
  zones,
  landmarkLabel,
  landmarkMeters,
  progress,
  width = 860,
  height = 680,
  alpha = 1,
}) => {
  if (alpha <= 0.01) return null;
  const p = easeOutCubic(progress);
  const padL = 110;
  const padR = 230;
  const padT = 68;
  const padB = 46;
  const innerW = width - padL - padR;
  const innerH = height - padT - padB;
  const yOf = (m: number) => padT + (clamp01(m / maxDepthM)) * innerH;
  const activeDepth = Math.round(currentDepthM * p);
  const activeY = yOf(activeDepth);
  const traceX = padL + innerW * (0.28 + 0.34 * p);

  return (
    <div
      style={{
        width,
        height,
        borderRadius: 18,
        background: "rgba(5, 11, 18, 0.90)",
        border: "1.5px solid rgba(240, 236, 226, 0.18)",
        boxShadow: "0 24px 56px rgba(0,0,0,0.78)",
        opacity: clamp01(alpha),
        position: "relative",
        overflow: "hidden",
      }}
    >
      <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`} style={{ display: "block" }}>
        <defs>
          <linearGradient
            id="depth_water_fill"
            gradientUnits="userSpaceOnUse"
            x1={padL}
            y1={padT}
            x2={padL}
            y2={padT + innerH}
          >
            <stop offset="0%" stopColor="#124e66" stopOpacity={0.52} />
            <stop offset="45%" stopColor="#082436" stopOpacity={0.78} />
            <stop offset="100%" stopColor="#02060b" stopOpacity={0.96} />
          </linearGradient>
        </defs>

        <text
          x={padL}
          y={40}
          fontFamily={MONO}
          fontSize={20}
          fontWeight={800}
          letterSpacing={2}
          fill={SC.amber}
        >
          {title}
        </text>

        <rect x={padL} y={padT} width={innerW} height={innerH} rx={8} fill="url(#depth_water_fill)" />

        {zones.map((z, idx) => {
          const y0 = yOf(z.fromM);
          const y1 = yOf(Math.min(maxDepthM, z.toM));
          return (
            <g key={idx}>
              <line
                x1={padL}
                y1={y0}
                x2={padL + innerW}
                y2={y0}
                stroke={z.color}
                strokeOpacity={0.45}
                strokeDasharray="6 6"
                strokeWidth={1.6}
              />
              <text
                x={padL - 14}
                y={y0 + 6}
                textAnchor="end"
                fontFamily={MONO}
                fontSize={16}
                fontWeight={700}
                fill={SC.slate}
              >
                {`${z.fromM} M`}
              </text>
              <text
                x={padL + innerW + 18}
                y={(y0 + y1) / 2 - 2}
                fontFamily={MONO}
                fontSize={16}
                fontWeight={800}
                fill={z.color}
              >
                {z.label}
              </text>
              <text
                x={padL + innerW + 18}
                y={(y0 + y1) / 2 + 18}
                fontFamily={MONO}
                fontSize={14}
                fill={SC.slate}
              >
                {`${z.fromM}-${z.toM} M`}
              </text>
            </g>
          );
        })}

        {/* Optional physical scale landmark bar */}
        {landmarkMeters && landmarkLabel && (
          <g>
            <rect
              x={padL + innerW - 64}
              y={padT}
              width={26}
              height={Math.max(8, (yOf(landmarkMeters) - padT) * p)}
              rx={4}
              fill={SC.amber}
              fillOpacity={0.34}
              stroke={SC.amber}
              strokeWidth={2}
            />
            <text
              x={padL + innerW - 76}
              y={padT + Math.max(24, (yOf(landmarkMeters) - padT) * 0.55 * p)}
              textAnchor="end"
              fontFamily={MONO}
              fontSize={15}
              fontWeight={700}
              fill={SC.amber}
            >
              {landmarkLabel}
            </text>
          </g>
        )}

        {/* Animated dive trace */}
        <path
          d={`M ${padL + innerW * 0.28},${padT + 8} Q ${padL + innerW * 0.36},${(padT + activeY) * 0.5} ${traceX},${activeY}`}
          fill="none"
          stroke={SC.amber}
          strokeWidth={4}
          strokeLinecap="round"
        />
        <circle cx={traceX} cy={activeY} r={9} fill={SC.crimson} stroke={SC.bone} strokeWidth={2.5} />
        <rect
          x={traceX + 16}
          y={activeY - 19}
          width={134}
          height={36}
          rx={8}
          fill={SC.bg0}
          stroke={SC.crimson}
          strokeWidth={2}
        />
        <text
          x={traceX + 83}
          y={activeY + 5}
          textAnchor="middle"
          fontFamily={MONO}
          fontSize={18}
          fontWeight={800}
          fill={SC.bone}
        >
          {`${activeDepth} M`}
        </text>
      </svg>
    </div>
  );
};

// Physical Scale Stack (e.g., 3x Eiffel Tower vs 1,200 M Dive, or Diver vs Predator)
export const ScaleStack: React.FC<{
  title: string;
  leftLabel: string;
  leftUnits: number;
  leftMetersEach: number;
  rightLabel: string;
  rightMeters: number;
  progress: number;
  width?: number;
  height?: number;
  alpha?: number;
}> = ({
  title,
  leftLabel,
  leftUnits,
  leftMetersEach,
  rightLabel,
  rightMeters,
  progress,
  width = 720,
  height = 560,
  alpha = 1,
}) => {
  if (alpha <= 0.01) return null;
  const p = easeOutCubic(progress);
  const maxM = Math.max(rightMeters, leftUnits * leftMetersEach) * 1.1;
  const baseY = height - 86;
  const usableH = height - 180;
  const leftTotal = leftUnits * leftMetersEach;

  return (
    <div
      style={{
        width,
        height,
        borderRadius: 18,
        background: SC.panel,
        border: `1.5px solid ${SC.panelBorder}`,
        boxShadow: "0 22px 52px rgba(0,0,0,0.75)",
        opacity: clamp01(alpha),
      }}
    >
      <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`}>
        <text x={38} y={48} fontFamily={MONO} fontSize={20} fontWeight={800} letterSpacing={2} fill={SC.amber}>
          {title}
        </text>

        <line x1={38} y1={baseY} x2={width - 38} y2={baseY} stroke={SC.slate} strokeWidth={2} strokeOpacity={0.5} />

        {/* Stacked reference blocks */}
        {Array.from({ length: leftUnits }).map((_, i) => {
          const segP = clamp01((p * leftUnits) - i);
          const segH = (leftMetersEach / maxM) * usableH * segP;
          const yBot = baseY - i * ((leftMetersEach / maxM) * usableH) - 4 * i;
          return (
            <rect
              key={i}
              x={130}
              y={yBot - segH}
              width={130}
              height={Math.max(0, segH)}
              rx={6}
              fill={SC.teal}
              fillOpacity={0.28}
              stroke={SC.teal}
              strokeWidth={2.2}
            />
          );
        })}
        <text x={195} y={baseY + 34} textAnchor="middle" fontFamily={INTER} fontSize={19} fontWeight={700} fill={SC.bone}>
          {leftLabel}
        </text>
        <text x={195} y={baseY + 58} textAnchor="middle" fontFamily={MONO} fontSize={17} fontWeight={700} fill={SC.teal}>
          {`${Math.round(leftTotal * p)} M`}
        </text>

        {/* Target monolith bar */}
        {(() => {
          const h = (rightMeters / maxM) * usableH * p;
          return (
            <g>
              <rect
                x={width - 270}
                y={baseY - h}
                width={130}
                height={Math.max(0, h)}
                rx={6}
                fill={SC.crimson}
                fillOpacity={0.3}
                stroke={SC.crimson}
                strokeWidth={2.5}
              />
              <text
                x={width - 205}
                y={baseY - h - 14}
                textAnchor="middle"
                fontFamily={DISPLAY}
                fontSize={38}
                fontWeight={900}
                fill={SC.crimson}
              >
                {`${Math.round(rightMeters * p)} M`}
              </text>
            </g>
          );
        })()}
        <text x={width - 205} y={baseY + 34} textAnchor="middle" fontFamily={INTER} fontSize={19} fontWeight={700} fill={SC.bone}>
          {rightLabel}
        </text>
        <text x={width - 205} y={baseY + 58} textAnchor="middle" fontFamily={MONO} fontSize={17} fontWeight={700} fill={SC.crimson}>
          {`${rightMeters} M MAX`}
        </text>
      </svg>
    </div>
  );
};

// Metric Comparison Bars (e.g., Oxygen Use, Bite Force, Speed)
export interface MetricBarItem {
  label: string;
  valueText: string;
  fraction: number; // 0..1
  color?: string;
}

export const MetricBars: React.FC<{
  title: string;
  subtitle?: string;
  items: MetricBarItem[];
  progress: number;
  width?: number;
  alpha?: number;
}> = ({ title, subtitle, items, progress, width = 760, alpha = 1 }) => {
  if (alpha <= 0.01) return null;
  const p = easeOutCubic(progress);

  return (
    <div
      style={{
        width,
        padding: "24px 30px 26px",
        borderRadius: 18,
        background: SC.panel,
        border: `1.5px solid ${SC.panelBorder}`,
        boxShadow: "0 22px 52px rgba(0,0,0,0.75)",
        opacity: clamp01(alpha),
        boxSizing: "border-box",
      }}
    >
      <div style={{ fontFamily: MONO, fontSize: 19, fontWeight: 800, letterSpacing: 2, color: SC.amber }}>
        {title}
      </div>
      {subtitle && (
        <div style={{ fontFamily: INTER, fontSize: 17, color: SC.slate, marginTop: 4, marginBottom: 18 }}>
          {subtitle}
        </div>
      )}
      <div style={{ display: "flex", flexDirection: "column", gap: 16, marginTop: subtitle ? 0 : 16 }}>
        {items.map((it, idx) => {
          const fillPct = interpolate(clamp01(p * 1.15 - idx * 0.1), [0, 1], [0, it.fraction * 100], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          });
          const col = it.color || SC.teal;
          return (
            <div key={idx}>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6 }}>
                <span style={{ fontFamily: INTER, fontSize: 20, fontWeight: 700, color: SC.bone }}>{it.label}</span>
                <span style={{ fontFamily: MONO, fontSize: 20, fontWeight: 800, color: col }}>{it.valueText}</span>
              </div>
              <div
                style={{
                  width: "100%",
                  height: 22,
                  borderRadius: 11,
                  background: "rgba(240, 236, 226, 0.08)",
                  overflow: "hidden",
                }}
              >
                <div
                  style={{
                    width: `${fillPct}%`,
                    height: "100%",
                    borderRadius: 11,
                    background: col,
                    boxShadow: `0 0 18px ${col}55`,
                  }}
                />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
