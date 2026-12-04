import React from "react";
import { Img, interpolate, staticFile } from "remotion";
import { C, INTER, MONO, svgGlow } from "../FiveHundredMileEmail/theme";

// ES2015-safe helpers (never use String.prototype.padStart or Array/String.includes)
export const clamp01 = (v: number): number => Math.max(0, Math.min(1, v));

export const easeOutCubic = (t: number): number => {
  const u = 1 - clamp01(t);
  return 1 - u * u * u;
};

export const easeInOutCubic = (t: number): number => {
  const x = clamp01(t);
  return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
};

export const pad2 = (n: number): string => {
  const v = Math.floor(Math.abs(n));
  return v < 10 ? `0${v}` : `${v}`;
};

export const hasSubstr = (text: string, sub: string): boolean =>
  text.indexOf(sub) !== -1;

// Clamped monotonic wrapper helpers
export const fadeWindow = (
  frame: number,
  inStart: number,
  inEnd: number,
  outStart?: number,
  outEnd?: number,
): number => {
  const a = Math.max(inStart + 1, inEnd);
  const enter = interpolate(frame, [inStart, a], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  if (outStart == null || outEnd == null) return enter;
  const o0 = Math.max(a + 1, outStart);
  const o1 = Math.max(o0 + 1, outEnd);
  const leave = interpolate(frame, [o0, o1], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  return Math.min(enter, leave);
};

export const ramp = (
  frame: number,
  start: number,
  end: number,
  fromVal = 0,
  toVal = 1,
): number => {
  const hi = Math.max(start + 1, end);
  return interpolate(frame, [start, hi], [fromVal, toVal], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
};

// ===========================================================================
// Pure SVG Vector Icons (NEVER use Unicode dingbat glyphs on headless Linux)
// ===========================================================================
export const SvgCheck: React.FC<{
  x?: number;
  y?: number;
  size?: number;
  color?: string;
  alpha?: number;
}> = ({ x = 0, y = 0, size = 18, color = C.green, alpha = 1 }) => {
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
}> = ({ x = 0, y = 0, size = 18, color = C.red, alpha = 1 }) => {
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

export const SvgLock: React.FC<{
  x?: number;
  y?: number;
  size?: number;
  color?: string;
  alpha?: number;
}> = ({ x = 0, y = 0, size = 22, color = C.gold, alpha = 1 }) => {
  if (alpha <= 0.01) return null;
  const s = size / 22;
  return (
    <g transform={`translate(${x}, ${y}) scale(${s})`} opacity={clamp01(alpha)}>
      <path
        d="M -5,-2 L -5,-7 A 5,5 0 0 1 5,-7 L 5,-2"
        fill="none"
        stroke={color}
        strokeWidth={2.5}
        strokeLinecap="round"
      />
      <rect
        x={-8}
        y={-2}
        width={16}
        height={12}
        rx={3}
        fill="#081229"
        stroke={color}
        strokeWidth={2.4}
      />
      <circle cx={0} cy={4} r={2} fill={color} />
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
  color = C.cyan,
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

// ===========================================================================
// Generously Padded Monospace Badge & Enclosed Multi-Line Callout Card
// ===========================================================================
export const BadgeBox: React.FC<{
  x: number;
  y: number;
  text: string;
  color?: string;
  fontSize?: number;
  icon?: "check" | "cross" | "lock";
  alpha?: number;
}> = ({ x, y, text, color = C.gold, fontSize = 24, icon, alpha = 1 }) => {
  if (alpha <= 0.01) return null;
  const padIcon = icon ? 34 : 0;
  // Strictly obey AGENTS.md width >= ceil(chars * fontSize * 0.64) + 120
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
        fill="#061026"
        fillOpacity={0.94}
        stroke={color}
        strokeWidth={2.5}
        style={{ filter: svgGlow(color, 7) }}
      />
      {icon === "check" && (
        <SvgCheck x={-w / 2 + 34} y={0} size={fontSize * 0.85} color={color} />
      )}
      {icon === "cross" && (
        <SvgCross x={-w / 2 + 34} y={0} size={fontSize * 0.85} color={color} />
      )}
      {icon === "lock" && (
        <SvgLock x={-w / 2 + 34} y={0} size={fontSize * 0.85} color={color} />
      )}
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
}> = ({
  title,
  subtitle,
  color = C.cyan,
  width = 480,
  alpha = 1,
  children,
  style,
}) => {
  if (alpha <= 0.01) return null;
  return (
    <div
      style={{
        width,
        padding: "18px 24px",
        borderRadius: 16,
        background: "rgba(6, 14, 34, 0.90)",
        border: `2px solid ${color}88`,
        boxShadow: `0 0 28px ${color}25, 0 18px 42px rgba(0,0,0,0.68)`,
        opacity: clamp01(alpha),
        boxSizing: "border-box",
        ...style,
      }}
    >
      <div
        style={{
          fontFamily: MONO,
          fontSize: 21,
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
            lineHeight: 1.38,
            color: C.white,
          }}
        >
          {subtitle}
        </div>
      )}
      {children}
    </div>
  );
};

// ===========================================================================
// SunCutaway — Glowing Plasma Star with Swirling Dark Matter Core + Blackout Mode
// All gradients strictly set gradientUnits="userSpaceOnUse"
// ===========================================================================
export const SunCutaway: React.FC<{
  cx: number;
  cy: number;
  r: number;
  uid?: string;
  dmDensity?: number; // 0..1 dark violet core brightness & density
  darkMask?: number; // 0..1 fades outer solar plasma to pitch-black (IceCube view!)
  cutaway?: number; // 0..1 wedge opening
  flarePhase?: number; // animates corona & swirling vortex
  alpha?: number;
}> = ({
  cx,
  cy,
  r,
  uid = "sun",
  dmDensity = 0.6,
  darkMask = 0,
  cutaway = 1,
  flarePhase = 0,
  alpha = 1,
}) => {
  if (alpha <= 0.01) return null;
  const bright = 1 - clamp01(darkMask);
  const dm = clamp01(dmDensity);
  const rot = flarePhase * 1.6;
  const gCorona = `${uid}_corona`;
  const gShell = `${uid}_shell`;
  const gCore = `${uid}_core`;

  return (
    <g opacity={clamp01(alpha)}>
      <defs>
        <radialGradient
          id={gCorona}
          gradientUnits="userSpaceOnUse"
          cx={cx}
          cy={cy}
          r={r * 1.65}
        >
          <stop offset="0%" stopColor="#ffaa22" stopOpacity={0.55 * bright} />
          <stop offset="58%" stopColor="#ff6a00" stopOpacity={0.28 * bright} />
          <stop offset="100%" stopColor="#ff4500" stopOpacity={0} />
        </radialGradient>
        <radialGradient
          id={gShell}
          gradientUnits="userSpaceOnUse"
          cx={cx - r * 0.2}
          cy={cy - r * 0.2}
          r={r * 1.15}
        >
          <stop offset="0%" stopColor="#fff0a6" />
          <stop offset="42%" stopColor="#ff9f1c" />
          <stop offset="82%" stopColor="#e84b0c" />
          <stop offset="100%" stopColor="#8c1f05" />
        </radialGradient>
        <radialGradient
          id={gCore}
          gradientUnits="userSpaceOnUse"
          cx={cx}
          cy={cy}
          r={r * 0.42}
        >
          <stop offset="0%" stopColor="#72f2ff" stopOpacity={0.95} />
          <stop offset="32%" stopColor="#7b3fe4" stopOpacity={0.92} />
          <stop offset="72%" stopColor="#2b1066" stopOpacity={0.88} />
          <stop offset="100%" stopColor="#09071a" stopOpacity={0.95} />
        </radialGradient>
      </defs>

      {/* Outer solar corona */}
      {bright > 0.02 && (
        <circle cx={cx} cy={cy} r={r * 1.65} fill={`url(#${gCorona})`} />
      )}

      {/* Animated corona prominence loops */}
      {bright > 0.05 && (
        <g opacity={bright * 0.65} transform={`translate(${cx}, ${cy}) rotate(${rot * 0.3})`}>
          {[0, 62, 128, 195, 255, 315].map((ang, idx) => (
            <path
              key={idx}
              d={`M ${(Math.cos((ang * Math.PI) / 180) * (r * 0.96)).toFixed(1)},${(Math.sin((ang * Math.PI) / 180) * (r * 0.96)).toFixed(1)} Q ${(Math.cos(((ang + 16) * Math.PI) / 180) * (r * 1.24)).toFixed(1)},${(Math.sin(((ang + 16) * Math.PI) / 180) * (r * 1.24)).toFixed(1)} ${(Math.cos(((ang + 32) * Math.PI) / 180) * (r * 0.96)).toFixed(1)},${(Math.sin(((ang + 32) * Math.PI) / 180) * (r * 0.96)).toFixed(1)}`}
              fill="none"
              stroke="#ffaa33"
              strokeWidth={3}
              opacity={0.4 + 0.3 * Math.sin(flarePhase * 0.08 + idx)}
            />
          ))}
        </g>
      )}

      {/* Main glowing solar sphere */}
      <circle
        cx={cx}
        cy={cy}
        r={r}
        fill="#040814"
        stroke={darkMask > 0.5 ? "#3ee0ff" : "#ffb347"}
        strokeOpacity={darkMask > 0.5 ? 0.52 : 0.75}
        strokeWidth={darkMask > 0.5 ? 3 : 2}
      />
      <circle cx={cx} cy={cy} r={r} fill={`url(#${gShell})`} opacity={bright} />

      {/* Equatorial plasma shimmer */}
      {bright > 0.05 && (
        <g opacity={bright * 0.35}>
          <ellipse
            cx={cx}
            cy={cy - r * 0.25}
            rx={r * 0.86}
            ry={r * 0.2}
            fill="none"
            stroke="#ffe8a3"
            strokeWidth={2}
          />
          <ellipse
            cx={cx}
            cy={cy + r * 0.32}
            rx={r * 0.82}
            ry={r * 0.16}
            fill="none"
            stroke="#ffe8a3"
            strokeWidth={1.6}
          />
        </g>
      )}

      {/* Optional cutaway cone revealing core interior */}
      {cutaway > 0.05 && (
        <g opacity={clamp01(cutaway)}>
          <path
            d={`M ${cx},${cy} L ${(cx - r * 0.52).toFixed(1)},${(cy - r * 0.82).toFixed(1)} A ${r},${r} 0 0 1 ${(cx + r * 0.74).toFixed(1)},${(cy - r * 0.64).toFixed(1)} Z`}
            fill="#070a1d"
            fillOpacity={0.92}
            stroke={bright > 0.2 ? "#ffbe55" : "#2e5488"}
            strokeWidth={3}
          />
          <path
            d={`M ${cx},${cy} L ${(cx - r * 0.52).toFixed(1)},${(cy - r * 0.82).toFixed(1)}`}
            stroke={bright > 0.2 ? "#ffd57e" : "#3ee0ff"}
            strokeWidth={2.5}
          />
          <path
            d={`M ${cx},${cy} L ${(cx + r * 0.74).toFixed(1)},${(cy - r * 0.64).toFixed(1)}`}
            stroke={bright > 0.2 ? "#ffd57e" : "#3ee0ff"}
            strokeWidth={2.5}
          />
        </g>
      )}

      {/* Inner fusion shell ring */}
      <circle
        cx={cx}
        cy={cy}
        r={r * 0.38}
        fill={bright > 0.15 ? "#ff6b1a" : "#070c22"}
        fillOpacity={bright > 0.15 ? 0.35 * bright : 0.85}
        stroke={bright > 0.15 ? "#ffcc66" : "#3ee0ff"}
        strokeOpacity={0.4 + 0.3 * bright}
        strokeWidth={2}
      />

      {/* Trapped Violet-Cyan Dark Matter Core */}
      {dm > 0.02 && (
        <g opacity={dm}>
          <circle
            cx={cx}
            cy={cy}
            r={r * (0.2 + 0.14 * dm)}
            fill={`url(#${gCore})`}
            style={{ filter: svgGlow("#9d5cff", 12) }}
          />
          <g transform={`translate(${cx}, ${cy}) rotate(${rot * 2.2})`}>
            {[0, 72, 144, 216, 288].map((a, idx) => (
              <path
                key={idx}
                d={`M 0,0 Q ${(Math.cos((a * Math.PI) / 180) * r * 0.15).toFixed(1)},${(Math.sin((a * Math.PI) / 180) * r * 0.15).toFixed(1)} ${(Math.cos(((a + 40) * Math.PI) / 180) * r * 0.24).toFixed(1)},${(Math.sin(((a + 40) * Math.PI) / 180) * r * 0.24).toFixed(1)}`}
                fill="none"
                stroke={idx % 2 === 0 ? "#b88cff" : C.cyan}
                strokeWidth={2}
                opacity={0.78}
              />
            ))}
          </g>
          <circle
            cx={cx}
            cy={cy}
            r={Math.max(5, r * 0.055)}
            fill="#d9f9ff"
            style={{ filter: svgGlow(C.cyan, 8) }}
          />
        </g>
      )}
    </g>
  );
};

// ===========================================================================
// IceCubeDetectorBox — 3D Isometric Antarctic Ice Cube Array (86 strings / DeepCore / Upgrade)
// ===========================================================================
export const IceCubeDetectorBox: React.FC<{
  cx: number;
  cy: number;
  size?: number;
  deployProgress?: number; // 0..1 lowers vertical strings down into ice
  ic22Lit?: number; // 0..1 highlights 22-string 2007 prototype subset
  deepCoreLit?: number; // 0..1 highlights dense inner DeepCore below 2100m
  upgradeLit?: number; // 0..1 highlights 2025/2026 Upgrade mDOM/D-Egg center strings
  muonProgress?: number; // 0..1 sends muon + 41deg blue Cherenkov cone upward through cube
  alpha?: number;
}> = ({
  cx,
  cy,
  size = 320,
  deployProgress = 1,
  ic22Lit = 0,
  deepCoreLit = 0,
  upgradeLit = 0,
  muonProgress = 0,
  alpha = 1,
}) => {
  if (alpha <= 0.01) return null;
  const dep = clamp01(deployProgress);
  const w = size;
  const h = size * 0.92;
  const sx = size * 0.34;
  const sy = size * 0.18;

  // Center box vertices
  const topY = cy - h * 0.48;
  const botY = cy + h * 0.48;
  const leftX = cx - w * 0.52;
  const rightX = cx + w * 0.34;

  // Deterministic string columns (represented cleanly as 6x4 isometric lattice = 24 representative of 86)
  const cols: { x0: number; y0: number; in22: boolean; isDc: boolean }[] = [];
  for (let gx = 0; gx < 6; gx++) {
    for (let gz = 0; gz < 4; gz++) {
      const fx = gx / 5;
      const fz = gz / 3;
      const x0 = leftX + fx * (rightX - leftX) + fz * sx;
      const y0 = topY + fz * sy;
      const in22 = gx <= 2 && gz <= 1;
      const isDc = gx >= 2 && gx <= 3 && gz >= 1 && gz <= 2;
      cols.push({ x0, y0, in22, isDc });
    }
  }

  // Upward relativistic muon piercing through cube center
  const mp = clamp01(muonProgress);
  const mStartX = cx - 44;
  const mStartY = botY + sy * 0.55 + 26;
  const mEndX = cx + 62;
  const mEndY = topY + sy * 0.35 - 32;
  const curMX = mStartX + (mEndX - mStartX) * mp;
  const curMY = mStartY + (mEndY - mStartY) * mp;
  const mDx = mEndX - mStartX;
  const mDy = mEndY - mStartY;
  const mLen = Math.hypot(mDx, mDy);
  const ux = mDx / mLen;
  const uy = mDy / mLen;
  const px = -uy;
  const py = ux;

  return (
    <g opacity={clamp01(alpha)}>
      {/* Ice block isometric volume */}
      <polygon
        points={`${leftX},${topY} ${rightX},${topY} ${rightX + sx},${topY + sy} ${leftX + sx},${topY + sy}`}
        fill="#a8dcff"
        fillOpacity={0.14}
        stroke="#7bd3ff"
        strokeWidth={1.8}
      />
      <polygon
        points={`${leftX},${topY} ${leftX + sx},${topY + sy} ${leftX + sx},${botY + sy} ${leftX},${botY}`}
        fill="#163e72"
        fillOpacity={0.28}
        stroke="#4ea6e8"
        strokeWidth={1.6}
      />
      <polygon
        points={`${leftX + sx},${topY + sy} ${rightX + sx},${topY + sy} ${rightX + sx},${botY + sy} ${leftX + sx},${botY + sy}`}
        fill="#0d264d"
        fillOpacity={0.34}
        stroke="#4ea6e8"
        strokeWidth={1.6}
      />
      <line x1={rightX} y1={topY} x2={rightX} y2={botY} stroke="#3877ad" strokeWidth={1.2} strokeDasharray="5 5" />
      <line x1={leftX} y1={botY} x2={rightX} y2={botY} stroke="#3877ad" strokeWidth={1.2} strokeDasharray="5 5" />
      <line x1={rightX} y1={botY} x2={rightX + sx} y2={botY + sy} stroke="#3877ad" strokeWidth={1.2} strokeDasharray="5 5" />

      {/* Tiny IceCube Surface Laboratory on top snow plateau */}
      <g transform={`translate(${cx + 12}, ${topY + sy * 0.45})`}>
        <rect x={-22} y={-14} width={44} height={14} rx={2} fill="#e8f4ff" stroke={C.cyan} strokeWidth={1.4} />
        <rect x={-30} y={-18} width={6} height={18} fill="#bfd8f2" />
        <rect x={24} y={-18} width={6} height={18} fill="#bfd8f2" />
      </g>

      {/* Main 86-string DOM lattice (deep cyan/gold spheres) */}
      {cols.map((col, idx) => {
        const len = (botY - topY) * 0.88 * dep;
        const yTop = col.y0 + 18;
        const isHighIc22 = ic22Lit > 0.05 && col.in22;
        const stringCol = isHighIc22 ? C.gold : "#59c3ff";
        const stringOp =
          ic22Lit > 0.05
            ? col.in22
              ? 0.9
              : 0.22
            : col.isDc && deepCoreLit > 0.05
              ? 0.95
              : 0.55;

        return (
          <g key={idx} opacity={stringOp}>
            <line
              x1={col.x0}
              y1={yTop}
              x2={col.x0}
              y2={yTop + len}
              stroke={stringCol}
              strokeWidth={isHighIc22 ? 2 : 1.2}
            />
            {[0.18, 0.36, 0.54, 0.72, 0.9].map((frac, di) => {
              const dy = yTop + len * frac;
              const isLower = frac > 0.55;
              const distMuon =
                mp > 0.05
                  ? Math.hypot(col.x0 - curMX, dy - curMY)
                  : 999;
              const litByMuon = mp > 0.05 && distMuon < 75 ? 1 - distMuon / 75 : 0;
              return (
                <circle
                  key={di}
                  cx={col.x0}
                  cy={dy}
                  r={litByMuon > 0.2 ? 5.5 : isHighIc22 ? 4 : 2.8}
                  fill={
                    litByMuon > 0.2
                      ? C.cyan
                      : col.isDc && isLower && deepCoreLit > 0.2
                        ? C.green
                        : isHighIc22
                          ? C.gold
                          : "#a8e6ff"
                  }
                />
              );
            })}
          </g>
        );
      })}

      {/* DeepCore dense infill box */}
      {deepCoreLit > 0.05 && (
        <g opacity={clamp01(deepCoreLit)}>
          <rect
            x={cx - 46}
            y={cy + 34}
            width={118}
            height={102}
            rx={8}
            fill={C.green}
            fillOpacity={0.14}
            stroke={C.green}
            strokeWidth={2.4}
            style={{ filter: svgGlow(C.green, 7) }}
          />
          {[-26, -6, 14, 34, 52].map((dx, i) => (
            <g key={i}>
              <line
                x1={cx + dx}
                y1={cy + 38}
                x2={cx + dx}
                y2={cy + 130}
                stroke={C.green}
                strokeWidth={1.6}
              />
              {[0, 1, 2, 3, 4].map((j) => (
                <circle
                  key={j}
                  cx={cx + dx}
                  cy={cy + 48 + j * 19}
                  r={3.2}
                  fill={C.green}
                />
              ))}
            </g>
          ))}
        </g>
      )}

      {/* 2025/2026 IceCube Upgrade Multi-PMT mDOM / D-Egg ultra-dense strings */}
      {upgradeLit > 0.05 && (
        <g opacity={clamp01(upgradeLit)}>
          {[-18, 0, 18, 36].map((dx, idx) => (
            <g key={idx}>
              <line
                x1={cx + dx}
                y1={cy + 20}
                x2={cx + dx}
                y2={cy + 136}
                stroke={C.cyan}
                strokeWidth={2.4}
                style={{ filter: svgGlow(C.cyan, 6) }}
              />
              {[0, 1, 2, 3, 4, 5].map((j) => (
                <g key={j} transform={`translate(${cx + dx}, ${cy + 32 + j * 18})`}>
                  <circle r={4.6} fill="#081229" stroke="#ffffff" strokeWidth={1.6} />
                  <circle cx={-1.8} cy={0} r={1.2} fill={C.cyan} />
                  <circle cx={1.8} cy={0} r={1.2} fill={C.cyan} />
                  <circle cx={0} cy={-1.8} r={1.2} fill={C.gold} />
                </g>
              ))}
            </g>
          ))}
        </g>
      )}

      {/* Upward muon + 41 degree blue Cherenkov optical sonic boom */}
      {mp > 0.03 && (
        <g opacity={clamp01(mp * 1.4)}>
          {/* Trailing Cherenkov light cone (~41 deg half-angle) */}
          <polygon
            points={`${curMX.toFixed(1)},${curMY.toFixed(1)} ${(curMX - ux * 115 + px * 88).toFixed(1)},${(curMY - uy * 115 + py * 88).toFixed(1)} ${(curMX - ux * 115 - px * 88).toFixed(1)},${(curMY - uy * 115 - py * 88).toFixed(1)}`}
            fill={C.cyan}
            fillOpacity={0.28}
            stroke={C.cyan}
            strokeWidth={2}
            style={{ filter: svgGlow(C.cyan, 8) }}
          />
          <line
            x1={mStartX}
            y1={mStartY}
            x2={curMX}
            y2={curMY}
            stroke="#ffffff"
            strokeWidth={3.5}
            style={{ filter: svgGlow(C.cyan, 10) }}
          />
          <circle cx={curMX} cy={curMY} r={7} fill="#ffffff" style={{ filter: svgGlow(C.cyan, 12) }} />
        </g>
      )}
    </g>
  );
};

// ===========================================================================
// VintagePRLCard — 2009 Physical Review Letters IC-22 Landmark Paper
// ===========================================================================
export const VintagePRLCard: React.FC<{
  highlightProgress: number; // 0..1 sweeps highlighter across result sentence
  alpha?: number;
}> = ({ highlightProgress, alpha = 1 }) => {
  if (alpha <= 0.01) return null;
  const hl = clamp01(highlightProgress);
  const serif = "Georgia, 'Times New Roman', serif";

  return (
    <div
      style={{
        position: "relative",
        width: 900,
        opacity: clamp01(alpha),
        fontFamily: serif,
      }}
    >
      {/* Offset stack sheet */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          transform: "translate(10px, 10px) rotate(0.8deg)",
          borderRadius: 5,
          background: "#b7c2d1",
          border: "1px solid #8a99ad",
          boxShadow: "0 28px 75px rgba(0,0,0,0.8)",
        }}
      />
      {/* Top archival PRL print sheet */}
      <div
        style={{
          position: "relative",
          padding: "26px 48px 24px",
          borderRadius: 5,
          transform: "rotate(-0.6deg)",
          background:
            "repeating-linear-gradient(0deg, rgba(30,50,90,0.025) 0px, rgba(30,50,90,0.025) 1px, transparent 1px, transparent 4px), radial-gradient(circle at 50% 42%, #f8f9fc 0%, #eaedf4 68%, #dce2ed 100%)",
          border: "1px solid #9aa8bd",
          boxShadow: "inset 0 0 42px rgba(25,40,70,0.12), 0 18px 46px rgba(0,0,0,0.58)",
          color: "#111622",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "baseline",
            fontSize: 13,
            letterSpacing: 1.5,
            fontWeight: 700,
            color: "#1b325c",
            textTransform: "uppercase",
            paddingBottom: 6,
            borderBottom: "2px solid #1b325c",
          }}
        >
          <span>PRL 102, 201302 (2009)</span>
          <span>PHYSICAL REVIEW LETTERS</span>
          <span>22 MAY 2009</span>
        </div>
        <div
          style={{
            height: 2,
            borderBottom: "0.75px solid rgba(27,50,92,0.55)",
            marginBottom: 14,
          }}
        />

        <div style={{ textAlign: "center", marginBottom: 14 }}>
          <div
            style={{
              fontSize: 27,
              fontWeight: 700,
              lineHeight: 1.22,
              color: "#0b101b",
              marginBottom: 6,
            }}
          >
            Limits on a Muon Flux from Neutralino Annihilations in the Sun
            with the IceCube 22-String Detector
          </div>
          <div style={{ fontSize: 16, fontStyle: "italic", color: "#2c364d" }}>
            R. Abbasi et al. (IceCube Collaboration) · Principal Investigator: Francis Halzen
          </div>
        </div>

        {/* Highlighted key finding */}
        <div
          style={{
            position: "relative",
            padding: "12px 18px",
            borderLeft: "4px solid #a81c24",
            background: "rgba(255, 255, 255, 0.72)",
            fontSize: 21,
            lineHeight: 1.44,
            color: "#111622",
            overflow: "hidden",
          }}
        >
          <div
            style={{
              position: "absolute",
              inset: 0,
              width: `${hl * 100}%`,
              background:
                "linear-gradient(90deg, rgba(62, 224, 255, 0.28) 0%, rgba(255, 194, 77, 0.34) 92%, rgba(255, 194, 77, 0) 100%)",
            }}
          />
          <span style={{ position: "relative" }}>
            &ldquo;Using <strong>104.3 days</strong> of austral winter data from{" "}
            <strong>22 strings</strong> (2007), no significant neutrino excess over the atmospheric
            background is found — setting the world&rsquo;s{" "}
            <strong style={{ color: "#9e141b", textDecoration: "underline" }}>
              strictest limits on spin-dependent WIMP-proton scattering
            </strong>
            .&rdquo;
          </span>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginTop: 12,
          }}
        >
          <div style={{ fontSize: 14, color: "rgba(17,22,34,0.62)", maxWidth: 560 }}>
            Published May 2009 · Prior to full 86-string completion (Dec 2010)
          </div>
          <div
            style={{
              fontFamily: MONO,
              fontSize: 12,
              fontWeight: 800,
              letterSpacing: 1.5,
              color: "rgba(168, 28, 36, 0.85)",
              border: "2px solid rgba(168, 28, 36, 0.72)",
              padding: "4px 10px",
              borderRadius: 4,
              transform: "rotate(-3.5deg)",
              whiteSpace: "nowrap",
            }}
          >
            IC-22 · PRL 2009
          </div>
        </div>
      </div>
    </div>
  );
};

// ===========================================================================
// ArchivalPhotoFrame — Clean framed documentary image w/ subtle Ken Burns
// ===========================================================================
export const ArchivalPhotoFrame: React.FC<{
  src: string;
  caption: string;
  sub?: string;
  width?: number;
  height?: number;
  borderColor?: string;
  alpha?: number;
  zoom?: number;
  cropBottomPx?: number;
}> = ({
  src,
  caption,
  sub,
  width = 480,
  height = 360,
  borderColor = C.cyan,
  alpha = 1,
  zoom = 1.04,
  cropBottomPx = 0,
}) => {
  if (alpha <= 0.01) return null;
  return (
    <div
      style={{
        width,
        borderRadius: 18,
        overflow: "hidden",
        background: "#071024",
        border: `2px solid ${borderColor}99`,
        boxShadow: `0 0 36px ${borderColor}2c, 0 22px 54px rgba(0,0,0,0.72)`,
        opacity: clamp01(alpha),
      }}
    >
      <div style={{ width, height, overflow: "hidden", position: "relative" }}>
        <Img
          src={staticFile(src)}
          style={{
            width: "100%",
            height: cropBottomPx > 0 ? `calc(100% + ${cropBottomPx}px)` : "100%",
            objectFit: "cover",
            objectPosition: "center top",
            transform: `scale(${zoom})`,
            display: "block",
          }}
        />
      </div>
      <div
        style={{
          padding: "12px 18px",
          background: "rgba(5, 11, 28, 0.96)",
          borderTop: `1px solid ${borderColor}44`,
        }}
      >
        <div
          style={{
            fontFamily: MONO,
            fontSize: 18,
            fontWeight: 800,
            letterSpacing: 1.2,
            color: borderColor,
          }}
        >
          {caption}
        </div>
        {sub && (
          <div
            style={{
              fontFamily: INTER,
              fontSize: 15,
              color: C.dim,
              marginTop: 3,
            }}
          >
            {sub}
          </div>
        )}
      </div>
    </div>
  );
};

// ===========================================================================
// KineticIllustration — Smooth pan/zoom generated analogy scene w/ dark vignette
// ===========================================================================
export const KineticIllustration: React.FC<{
  src: string;
  alpha?: number;
  zoomFrom?: number;
  zoomTo?: number;
  panXFrom?: number;
  panXTo?: number;
  panYFrom?: number;
  panYTo?: number;
  progress: number; // 0..1 continuous motion progress across beat
  tintOpacity?: number;
}> = ({
  src,
  alpha = 1,
  zoomFrom = 1.0,
  zoomTo = 1.1,
  panXFrom = 0,
  panXTo = 0,
  panYFrom = 0,
  panYTo = 0,
  progress,
  tintOpacity = 0.22,
}) => {
  if (alpha <= 0.01) return null;
  const p = easeInOutCubic(progress);
  const scale = zoomFrom + (zoomTo - zoomFrom) * p;
  const tx = panXFrom + (panXTo - panXFrom) * p;
  const ty = panYFrom + (panYTo - panYFrom) * p;

  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        overflow: "hidden",
        opacity: clamp01(alpha),
        pointerEvents: "none",
      }}
    >
      <Img
        src={staticFile(src)}
        style={{
          width: "100%",
          height: "100%",
          objectFit: "cover",
          transform: `translate(${tx}px, ${ty}px) scale(${scale})`,
          display: "block",
        }}
      />
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: `radial-gradient(ellipse 84% 80% at 50% 52%, rgba(4,8,20,${tintOpacity}) 0%, rgba(4,8,20,0.86) 100%)`,
        }}
      />
    </div>
  );
};

// ===========================================================================
// FactModelPill — Separates Established Fact vs Theoretical Model vs Honest Limit
// ===========================================================================
export const FactModelPill: React.FC<{
  kind: "fact" | "model" | "experiment" | "limit";
  x?: number;
  y?: number;
  alpha?: number;
}> = ({ kind, x = 960, y = 46, alpha = 1 }) => {
  if (alpha <= 0.01) return null;
  const cfg =
    kind === "fact"
      ? { label: "ESTABLISHED FACT", color: C.green }
      : kind === "model"
        ? { label: "THEORETICAL MODEL (UNPROVEN)", color: "#c09cff" }
        : kind === "experiment"
          ? { label: "EXPERIMENTAL TEST", color: C.cyan }
          : { label: "HONEST EXPERIMENTAL LIMIT", color: C.gold };
  const fontSize = 15;
  const w = Math.ceil(cfg.label.length * fontSize * 0.64) + 120;
  return (
    <g transform={`translate(${x}, ${y})`} opacity={clamp01(alpha)}>
      <rect
        x={-w / 2}
        y={-18}
        width={w}
        height={36}
        rx={18}
        fill="#040814"
        fillOpacity={0.92}
        stroke={cfg.color}
        strokeWidth={2}
      />
      <circle cx={-w / 2 + 28} cy={0} r={4.5} fill={cfg.color} />
      <text
        x={8}
        y={5}
        textAnchor="middle"
        fontFamily={MONO}
        fontSize={fontSize}
        fontWeight={800}
        letterSpacing={1.4}
        fill={cfg.color}
      >
        {cfg.label}
      </text>
    </g>
  );
};

// ===========================================================================
// StageBeat — Wrapper with smooth crossfade + subtle camera push for micro-beats
// ===========================================================================
export const StageBeat: React.FC<{
  frame: number;
  from: number;
  to: number;
  fade?: number;
  children: React.ReactNode;
}> = ({ frame, from, to, fade = 12, children }) => {
  const op = fadeWindow(frame, from, from + fade, to - fade, to);
  if (op <= 0.01) return null;
  const push = ramp(frame, from, to, 0.994, 1.012);
  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        opacity: op,
        transform: `scale(${push})`,
      }}
    >
      {children}
    </div>
  );
};

