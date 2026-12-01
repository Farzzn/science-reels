import React from "react";
import { C, MONO, svgGlow } from "../FiveHundredMileEmail/theme";
import { clamp01, easeOutCubic } from "../OneWayLight/visuals";

// ===========================================================================
// ParticleOrb — Electron (e⁻), Positron (e⁺), Hole-Bubble, Muon, or Neutrino
// ===========================================================================
export const ParticleOrb: React.FC<{
  x: number;
  y: number;
  r?: number;
  kind: "electron" | "positron" | "hole" | "proton" | "antiproton" | "muon" | "neutrino";
  label?: string;
  sub?: string;
  alpha?: number;
  ringRotDeg?: number;
  scale?: number;
}> = ({
  x,
  y,
  r = 26,
  kind,
  label,
  sub,
  alpha = 1,
  ringRotDeg = 0,
  scale = 1,
}) => {
  if (alpha <= 0.01) return null;

  const isMatter = kind === "electron" || kind === "proton" || kind === "muon";
  const isAnti = kind === "positron" || kind === "antiproton" || kind === "hole";
  const color =
    kind === "neutrino"
      ? C.green
      : kind === "muon"
        ? C.gold
        : isAnti
          ? C.red
          : C.cyan;
  const glyph =
    kind === "electron" || kind === "antiproton"
      ? "−"
      : kind === "positron" || kind === "proton" || kind === "hole"
        ? "+"
        : kind === "muon"
          ? "μ"
          : "ν";

  const isHollow = kind === "hole";

  return (
    <g
      transform={`translate(${x}, ${y}) scale(${scale})`}
      opacity={clamp01(alpha)}
    >
      {/* Ambient aura */}
      <circle
        r={r * 2.1}
        fill={color}
        opacity={isHollow ? 0.14 : isMatter ? 0.18 : 0.2}
      />
      {/* Rotating orbital ring */}
      <ellipse
        rx={r * 1.48}
        ry={r * 0.56}
        fill="none"
        stroke={color}
        strokeWidth={1.8}
        opacity={0.55}
        transform={`rotate(${ringRotDeg})`}
      />
      {/* Core body */}
      {isHollow ? (
        <>
          <circle
            r={r}
            fill="#040814"
            stroke={C.gold}
            strokeWidth={3.5}
            strokeDasharray="8 5"
          />
          <circle r={r * 0.68} fill={C.red} opacity={0.22} />
        </>
      ) : (
        <>
          <circle
            r={r}
            fill="#081229"
            stroke={color}
            strokeWidth={3.2}
          />
          <circle r={r * 0.72} fill={color} opacity={0.28} />
        </>
      )}
      <text
        y={r * 0.34}
        textAnchor="middle"
        fontFamily={MONO}
        fontSize={Math.round(r * 1.05)}
        fontWeight={800}
        fill={isHollow ? C.gold : C.white}
        style={{ filter: svgGlow(color, 6) }}
      >
        {glyph}
      </text>
      {label && (
        <text
          y={-r - 14}
          textAnchor="middle"
          fontFamily={MONO}
          fontSize={22}
          fontWeight={800}
          letterSpacing={1.4}
          fill={color}
          style={{ filter: svgGlow(color, 5) }}
        >
          {label}
        </text>
      )}
      {sub && (
        <text
          y={r + 28}
          textAnchor="middle"
          fontFamily={MONO}
          fontSize={18}
          fontWeight={700}
          letterSpacing={1.2}
          fill={C.dim}
        >
          {sub}
        </text>
      )}
    </g>
  );
};

// ===========================================================================
// NucleonSphere — Neutron (u d d) vs Antineutron (ū d̄ d̄) or Proton/Antiproton
// ===========================================================================
export const NucleonSphere: React.FC<{
  x: number;
  y: number;
  radius?: number;
  kind: "proton" | "antiproton" | "neutron" | "antineutron";
  quarksOpen?: number; // 0..1 zooms/reveals 3 internal quarks + fractional charges
  showSpinMag?: number; // 0..1 shows spin + inverted magnetic moment arrows
  alpha?: number;
  label?: string;
  chargeText?: string;
}> = ({
  x,
  y,
  radius = 96,
  kind,
  quarksOpen = 0,
  showSpinMag = 0,
  alpha = 1,
  label,
  chargeText,
}) => {
  if (alpha <= 0.01) return null;
  const isAnti = kind === "antiproton" || kind === "antineutron";
  const isNeutral = kind === "neutron" || kind === "antineutron";
  const ringColor = isAnti ? C.red : C.cyan;
  const qEase = easeOutCubic(clamp01(quarksOpen));
  const spinEase = easeOutCubic(clamp01(showSpinMag));

  const quarks =
    kind === "neutron"
      ? [
          { sym: "u", ch: "+⅔", dx: 0, dy: -42, col: C.cyan },
          { sym: "d", ch: "−⅓", dx: -44, dy: 30, col: "#7ec8ff" },
          { sym: "d", ch: "−⅓", dx: 44, dy: 30, col: "#7ec8ff" },
        ]
      : kind === "antineutron"
        ? [
            { sym: "ū", ch: "−⅔", dx: 0, dy: -42, col: C.red },
            { sym: "d̄", ch: "+⅓", dx: -44, dy: 30, col: C.gold },
            { sym: "d̄", ch: "+⅓", dx: 44, dy: 30, col: C.gold },
          ]
        : kind === "proton"
          ? [
              { sym: "u", ch: "+⅔", dx: -38, dy: -28, col: C.cyan },
              { sym: "u", ch: "+⅔", dx: 38, dy: -28, col: C.cyan },
              { sym: "d", ch: "−⅓", dx: 0, dy: 36, col: "#7ec8ff" },
            ]
          : [
              { sym: "ū", ch: "−⅔", dx: -38, dy: -28, col: C.red },
              { sym: "ū", ch: "−⅔", dx: 38, dy: -28, col: C.red },
              { sym: "d̄", ch: "+⅓", dx: 0, dy: 36, col: C.gold },
            ];

  const outerGlyph = isNeutral ? "0" : kind === "proton" ? "+" : "−";

  return (
    <g transform={`translate(${x}, ${y})`} opacity={clamp01(alpha)}>
      {/* Halo */}
      <circle
        r={radius * 1.42}
        fill={ringColor}
        opacity={0.1}
      />
      <circle
        r={radius}
        fill="#071024"
        stroke={ringColor}
        strokeWidth={4}
        strokeDasharray={isNeutral ? "12 6" : undefined}
        style={{ filter: svgGlow(ringColor, 8) }}
      />
      <circle
        r={radius - 10}
        fill={ringColor}
        opacity={0.12 + 0.1 * (1 - qEase)}
      />

      {/* Gluon triangle lines inside */}
      {qEase > 0.05 && (
        <g opacity={qEase * 0.65}>
          <line
            x1={quarks[0].dx * qEase}
            y1={quarks[0].dy * qEase}
            x2={quarks[1].dx * qEase}
            y2={quarks[1].dy * qEase}
            stroke={C.gold}
            strokeWidth={2.5}
            strokeDasharray="5 5"
          />
          <line
            x1={quarks[1].dx * qEase}
            y1={quarks[1].dy * qEase}
            x2={quarks[2].dx * qEase}
            y2={quarks[2].dy * qEase}
            stroke={C.gold}
            strokeWidth={2.5}
            strokeDasharray="5 5"
          />
          <line
            x1={quarks[2].dx * qEase}
            y1={quarks[2].dy * qEase}
            x2={quarks[0].dx * qEase}
            y2={quarks[0].dy * qEase}
            stroke={C.gold}
            strokeWidth={2.5}
            strokeDasharray="5 5"
          />
        </g>
      )}

      {/* Center macro charge glyph fading when quarks zoom open */}
      {qEase < 0.95 && (
        <text
          y={20}
          textAnchor="middle"
          fontFamily={MONO}
          fontSize={62}
          fontWeight={800}
          fill={isNeutral ? C.white : ringColor}
          opacity={1 - qEase}
          style={{ filter: svgGlow(ringColor, 8) }}
        >
          {outerGlyph}
        </text>
      )}

      {/* Internal 3 Quarks */}
      {qEase > 0.02 &&
        quarks.map((q, idx) => (
          <g
            key={idx}
            transform={`translate(${q.dx * (radius / 96) * qEase}, ${q.dy * (radius / 96) * qEase})`}
            opacity={qEase}
          >
            <circle
              r={26}
              fill="#040814"
              stroke={q.col}
              strokeWidth={2.8}
            />
            <text
              y={-1}
              textAnchor="middle"
              fontFamily={MONO}
              fontSize={22}
              fontWeight={800}
              fill={C.white}
            >
              {q.sym}
            </text>
            <text
              y={17}
              textAnchor="middle"
              fontFamily={MONO}
              fontSize={14}
              fontWeight={700}
              fill={q.col}
            >
              {q.ch}
            </text>
          </g>
        ))}

      {/* Spin & Magnetic Moment indicators beside the sphere */}
      {spinEase > 0.02 && (
        <g opacity={spinEase}>
          {/* Spin arrow right side — both ↑ or flipped if spinFlip */}
          <g transform={`translate(${radius + 36}, 0)`}>
            <line
              x1={0}
              y1={36}
              x2={0}
              y2={-36}
              stroke={C.white}
              strokeWidth={3}
              strokeLinecap="round"
            />
            <path d="M -7,-25 L 0,-39 L 7,-25" fill="none" stroke={C.white} strokeWidth={3} />
            <text
              y={56}
              textAnchor="middle"
              fontFamily={MONO}
              fontSize={16}
              fontWeight={700}
              fill={C.white}
            >
              SPIN
            </text>
          </g>
          {/* Magnetic moment vector — Neutron: ↓ (negative), Antineutron: ↑ (positive) */}
          <g transform={`translate(${-radius - 38}, 0)`}>
            {isAnti ? (
              <>
                <line x1={0} y1={36} x2={0} y2={-36} stroke={C.gold} strokeWidth={3.2} strokeLinecap="round" />
                <path d="M -7,-25 L 0,-39 L 7,-25" fill="none" stroke={C.gold} strokeWidth={3.2} />
              </>
            ) : (
              <>
                <line x1={0} y1={-36} x2={0} y2={36} stroke={C.gold} strokeWidth={3.2} strokeLinecap="round" />
                <path d="M -7,25 L 0,39 L 7,25" fill="none" stroke={C.gold} strokeWidth={3.2} />
              </>
            )}
            <text
              y={56}
              textAnchor="middle"
              fontFamily={MONO}
              fontSize={16}
              fontWeight={700}
              fill={C.gold}
            >
              B-FIELD
            </text>
          </g>
        </g>
      )}

      {label && (
        <text
          y={-radius - 26}
          textAnchor="middle"
          fontFamily={MONO}
          fontSize={25}
          fontWeight={800}
          letterSpacing={2}
          fill={ringColor}
          style={{ filter: svgGlow(ringColor, 6) }}
        >
          {label}
        </text>
      )}
      {chargeText && (
        <text
          y={radius + 42}
          textAnchor="middle"
          fontFamily={MONO}
          fontSize={23}
          fontWeight={700}
          letterSpacing={1.4}
          fill={C.white}
        >
          {chargeText}
        </text>
      )}
    </g>
  );
};

// ===========================================================================
// GammaWave — Propagating sinusoidal photon ray along (x1,y1)->(x2,y2)
// ===========================================================================
export const GammaWave: React.FC<{
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  progress: number; // 0..1 extends tip from 0 to 1
  color?: string;
  amp?: number;
  cycles?: number;
  alpha?: number;
  label?: string;
}> = ({
  x1,
  y1,
  x2,
  y2,
  progress,
  color = C.gold,
  amp = 13,
  cycles = 5,
  alpha = 1,
  label,
}) => {
  const p = clamp01(progress);
  if (p <= 0.01 || alpha <= 0.01) return null;

  const dx = x2 - x1;
  const dy = y2 - y1;
  const fullLen = Math.hypot(dx, dy);
  if (fullLen < 2) return null;
  const ux = dx / fullLen;
  const uy = dy / fullLen;
  const nx = -uy;
  const ny = ux;

  const drawLen = fullLen * p;
  const steps = 48;
  let d = "";
  for (let i = 0; i <= steps; i++) {
    const f = i / steps;
    const dist = drawLen * f;
    const env = Math.sin(Math.PI * Math.min(1, f * 1.1)) * Math.min(1, f * 4);
    const offset = Math.sin((dist / fullLen) * cycles * Math.PI * 2) * amp * env;
    const px = x1 + ux * dist + nx * offset;
    const py = y1 + uy * dist + ny * offset;
    d += i === 0 ? `M ${px.toFixed(1)},${py.toFixed(1)}` : ` L ${px.toFixed(1)},${py.toFixed(1)}`;
  }

  const tipX = x1 + ux * drawLen;
  const tipY = y1 + uy * drawLen;
  const midX = x1 + ux * drawLen * 0.55 + nx * (amp + 22);
  const midY = y1 + uy * drawLen * 0.55 + ny * (amp + 22);

  return (
    <g opacity={clamp01(alpha)}>
      <path
        d={d}
        fill="none"
        stroke={color}
        strokeWidth={4}
        strokeLinecap="round"
        style={{ filter: svgGlow(color, 8) }}
      />
      <circle cx={tipX} cy={tipY} r={10} fill={color} opacity={0.35} />
      <circle cx={tipX} cy={tipY} r={5} fill="#ffffff" />
      {label && p > 0.35 && (
        <text
          x={midX}
          y={midY}
          textAnchor="middle"
          fontFamily={MONO}
          fontSize={22}
          fontWeight={800}
          letterSpacing={1.4}
          fill={color}
          style={{ filter: svgGlow(color, 6) }}
        >
          {label}
        </text>
      )}
    </g>
  );
};

// ===========================================================================
// ArchivalPaperCard — Authentic Aged 1931 Royal Society Journal Page Excerpt
// ===========================================================================
export const ArchivalPaperCard: React.FC<{
  highlightProgress: number; // 0..1 sweeps vintage amber highlighter across quote
  alpha?: number;
}> = ({ highlightProgress, alpha = 1 }) => {
  if (alpha <= 0.01) return null;
  const hl = clamp01(highlightProgress);
  const serif = "Georgia, 'Times New Roman', serif";

  return (
    <div
      style={{
        position: "relative",
        width: 880,
        opacity: alpha,
        fontFamily: serif,
      }}
    >
      {/* Offset aged under-sheet from bound volume */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          transform: "translate(10px, 10px) rotate(0.9deg)",
          borderRadius: 4,
          background: "#bfa97a",
          border: "1px solid #9e8758",
          boxShadow: "0 28px 75px rgba(0, 0, 0, 0.78)",
        }}
      />

      {/* Top printed archival journal sheet */}
      <div
        style={{
          position: "relative",
          padding: "28px 52px 26px",
          borderRadius: 4,
          transform: "rotate(-0.8deg)",
          background:
            "repeating-linear-gradient(0deg, rgba(120,90,45,0.03) 0px, rgba(120,90,45,0.03) 1px, transparent 1px, transparent 4px), radial-gradient(circle at 50% 42%, #f4ebd4 0%, #e7d7b3 62%, #d5be8f 100%)",
          border: "1px solid #b69d6a",
          boxShadow:
            "inset 0 0 54px rgba(108, 76, 30, 0.28), 0 18px 46px rgba(0, 0, 0, 0.58)",
          color: "#1c1610",
          overflow: "hidden",
        }}
      >
        {/* Subtle aged foxing / coffee-tint corner patina */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            pointerEvents: "none",
            background:
              "radial-gradient(circle at 8% 12%, rgba(135, 92, 36, 0.14), transparent 28%), radial-gradient(circle at 92% 88%, rgba(120, 80, 28, 0.18), transparent 32%)",
          }}
        />

        {/* Classic 1931 running journal header & double hairline rule */}
        <div
          style={{
            position: "relative",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "baseline",
            fontSize: 13,
            letterSpacing: 1.8,
            color: "#3d2f1e",
            fontWeight: 700,
            textTransform: "uppercase",
            paddingBottom: 6,
            borderBottom: "1.5px solid #2b2116",
          }}
        >
          <span>60</span>
          <span>PROCEEDINGS OF THE ROYAL SOCIETY · SERIES A · VOL. 133</span>
          <span>May 1931</span>
        </div>
        <div
          style={{
            position: "relative",
            height: 2,
            borderBottom: "0.75px solid rgba(43, 33, 22, 0.65)",
            marginBottom: 16,
          }}
        />

        {/* Centered classic typeset title & author */}
        <div style={{ position: "relative", textAlign: "center", marginBottom: 14 }}>
          <div
            style={{
              fontSize: 30,
              fontWeight: 700,
              lineHeight: 1.2,
              color: "#17110b",
              letterSpacing: -0.2,
              marginBottom: 6,
            }}
          >
            Quantised Singularities in the Electromagnetic Field.
          </div>
          <div
            style={{
              fontSize: 18,
              fontStyle: "italic",
              color: "#2e2419",
              marginBottom: 3,
            }}
          >
            By P. A. M. DIRAC, F.R.S., St. John&apos;s College, Cambridge.
          </div>
          <div style={{ fontSize: 14, color: "#4e3f2d", fontStyle: "italic" }}>
            (Received May 29, 1931.)
          </div>
        </div>

        {/* Faded surrounding paragraph prose */}
        <div
          style={{
            position: "relative",
            fontSize: 15,
            lineHeight: 1.45,
            color: "rgba(28, 22, 16, 0.45)",
            textAlign: "justify",
            marginBottom: 10,
          }}
        >
          It has long been felt that the theoretical interpretation of the negative-energy states
          arising in the relativistic wave equation requires a hole rather than a proton...
        </div>

        {/* Highlighted historic excerpt with sweeping vintage amber marker */}
        <div
          style={{
            position: "relative",
            padding: "12px 18px",
            borderLeft: "3px solid #7d2518",
            background: "rgba(255, 250, 236, 0.4)",
            fontSize: 23,
            lineHeight: 1.44,
            color: "#1a140e",
            overflow: "hidden",
          }}
        >
          <div
            style={{
              position: "absolute",
              inset: 0,
              width: `${hl * 100}%`,
              background:
                "linear-gradient(90deg, rgba(246, 188, 42, 0.50) 0%, rgba(246, 188, 42, 0.36) 92%, rgba(246, 188, 42, 0.0) 100%)",
            }}
          />
          <span style={{ position: "relative" }}>
            &ldquo;...a new kind of particle, unknown to experimental physics, having the{" "}
            <strong style={{ color: "#0b4f6c", textDecoration: "underline" }}>same mass</strong> and{" "}
            <strong style={{ color: "#8c1d18", textDecoration: "underline" }}>opposite charge</strong>{" "}
            to an electron. We may call such a particle an{" "}
            <strong style={{ color: "#1a140e", background: "rgba(246,188,42,0.35)", padding: "0 4px" }}>
              anti-electron
            </strong>
            .&rdquo;
          </span>
        </div>

        {/* Trailing context & faded crimson archive stamp */}
        <div
          style={{
            position: "relative",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-end",
            marginTop: 10,
          }}
        >
          <div
            style={{
              fontSize: 15,
              lineHeight: 1.4,
              color: "rgba(28, 22, 16, 0.45)",
              maxWidth: 530,
            }}
          >
            An encounter between two such particles must be followed by mutual annihilation with
            the emission of radiation.
          </div>
          <div
            style={{
              fontFamily: MONO,
              fontSize: 11,
              fontWeight: 800,
              letterSpacing: 1.6,
              color: "rgba(138, 29, 24, 0.62)",
              border: "1.5px solid rgba(138, 29, 24, 0.48)",
              padding: "4px 9px",
              borderRadius: 3,
              transform: "rotate(-4deg)",
              whiteSpace: "nowrap",
            }}
          >
            ROYAL SOCIETY · 1931
          </div>
        </div>
      </div>
    </div>
  );
};
