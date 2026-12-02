// High-precision vector USA map intro highlighting Texas (exact lat/lon projection) with a
// dropping glowing map pin, expanding radar rings, coordinate callout, and smooth zoom straight
// into the pinned Texas drilling site before handing off seamlessly to the 3D Earth drill!
import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { C, glow, MONO } from "../FiveHundredMileEmail/theme";
import { clamp01, easeInOut, easeOut, mix } from "../SandToThink/pbr";

// Geographic lon/lat -> 1080x1920 portrait screen coordinates (Central TX lands near screen center!)
const proj = (lon: number, lat: number): [number, number] => {
  const x = 66 + ((lon - -125.0) / 58.2) * 948;
  const y = 520 + ((49.5 - lat) / 24.5) * 610;
  return [x, y];
};

const toPath = (pts: [number, number][], close = true): string => {
  const segs = pts.map(([lo, la], i) => {
    const [x, y] = proj(lo, la);
    return `${i === 0 ? "M" : "L"}${x.toFixed(1)},${y.toFixed(1)}`;
  });
  return close ? `${segs.join(" ")} Z` : segs.join(" ");
};

// Accurate contiguous United States outline (WA -> CA -> AZ -> NM -> TX -> LA -> FL -> East Coast -> ME -> Great Lakes -> MT -> WA)
const US_OUTLINE: [number, number][] = [
  [-124.7, 48.4], [-124.4, 46.2], [-124.5, 42.8], [-124.2, 40.4], [-122.5, 37.8],
  [-120.6, 34.5], [-117.1, 32.5], [-114.7, 32.7], [-111.1, 31.3], [-108.2, 31.3],
  [-106.5, 31.8], [-104.7, 30.6], [-103.3, 29.0], [-101.4, 29.8], [-99.5, 27.5],
  [-97.5, 25.9], [-97.1, 26.2], [-97.3, 27.8], [-95.2, 29.0], [-93.8, 29.7],
  [-91.4, 29.5], [-89.4, 29.1], [-89.0, 30.2], [-87.5, 30.3], [-85.0, 29.7],
  [-83.2, 29.2], [-82.6, 27.6], [-81.4, 25.8], [-80.2, 25.3], [-80.1, 27.0],
  [-80.6, 28.6], [-81.4, 30.7], [-80.8, 32.1], [-79.2, 33.4], [-77.9, 34.0],
  [-75.5, 35.2], [-76.0, 36.9], [-75.0, 38.5], [-74.0, 40.5], [-71.8, 41.3],
  [-70.0, 41.8], [-70.9, 42.9], [-67.0, 44.8], [-67.8, 47.2], [-69.2, 47.4],
  [-70.3, 45.3], [-71.5, 45.0], [-74.8, 45.0], [-76.3, 44.1], [-79.0, 43.2],
  [-82.4, 42.3], [-83.5, 45.8], [-84.8, 46.5], [-87.0, 45.2], [-87.6, 41.8],
  [-87.8, 43.8], [-87.0, 46.5], [-90.5, 46.8], [-92.1, 46.8], [-89.5, 48.0],
  [-95.1, 49.0], [-104.0, 49.0], [-116.0, 49.0], [-122.8, 49.0],
];

// Accurate iconic Texas state boundary polygon (Panhandle, Red River, Sabine, Gulf Coast, Rio Grande, El Paso, NM border)
const TEXAS_POLY: [number, number][] = [
  [-103.0, 36.5],
  [-100.0, 36.5],
  [-100.0, 34.5],
  [-98.5, 34.1],
  [-96.5, 33.9],
  [-94.4, 33.6],
  [-94.0, 32.0],
  [-93.7, 30.1],
  [-93.8, 29.7],
  [-95.2, 29.0],
  [-97.1, 27.8],
  [-97.1, 26.1],
  [-97.5, 25.9],
  [-99.5, 27.5],
  [-101.4, 29.8],
  [-103.3, 29.0],
  [-104.7, 30.6],
  [-106.5, 31.8],
  [-103.0, 32.0],
];

// Subtle major internal US state divider lines for instant cartographic authenticity
const STATE_LINES: [number, number][][] = [
  [[-120.0, 42.0], [-120.0, 39.0], [-114.6, 35.0]],
  [[-114.0, 42.0], [-114.0, 37.0], [-114.6, 35.0]],
  [[-109.0, 41.0], [-109.0, 31.3]],
  [[-104.0, 49.0], [-104.0, 41.0], [-102.0, 41.0], [-102.0, 37.0]],
  [[-103.0, 37.0], [-94.6, 37.0]],
  [[-96.5, 49.0], [-96.5, 43.0], [-95.0, 40.0], [-94.6, 36.5], [-94.4, 33.6]],
  [[-104.0, 45.0], [-96.5, 45.0]],
  [[-104.0, 43.0], [-96.5, 43.0]],
  [[-102.0, 40.0], [-95.3, 40.0]],
  [[-117.0, 49.0], [-117.0, 42.0]],
  [[-124.2, 42.0], [-111.0, 42.0]],
  [[-114.0, 37.0], [-102.0, 37.0]],
  [[-94.4, 33.0], [-91.0, 33.0]],
  [[-91.0, 36.5], [-91.0, 30.5]],
  [[-88.2, 35.0], [-88.2, 30.3]],
  [[-85.0, 35.0], [-85.0, 31.0]],
  [[-89.5, 36.5], [-81.7, 36.5]],
  [[-84.8, 41.7], [-84.8, 38.5]],
  [[-80.5, 42.0], [-80.5, 39.7], [-75.5, 39.7]],
  [[-79.8, 42.0], [-74.0, 42.0]],
];

const US_PATH = toPath(US_OUTLINE, true);
const TEXAS_PATH = toPath(TEXAS_POLY, true);
const STATE_PATHS = STATE_LINES.map((l) => toPath(l, false));
const [PIN_X, PIN_Y] = proj(-98.2, 30.8);

export const UsaTexasMap: React.FC<{
  zoomStart: number;
  handOffEnd: number;
}> = ({ zoomStart, handOffEnd }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  if (frame > handOffEnd + 2) return null;

  const mapIn = easeOut(frame / 14);
  const pinDrop = spring({
    frame: Math.max(0, frame - 24),
    fps,
    config: { damping: 12, stiffness: 190, mass: 0.7 },
  });
  const pinYOffset = (1 - pinDrop) * -190;
  const pinVisible = frame >= 24;

  const ring1 = clamp01((frame - 34) / 36);
  const ring2 = clamp01((frame - 56) / 36);

  const pZoom = easeInOut((frame - zoomStart) / Math.max(1, handOffEnd - zoomStart));
  const scale = mix(1.0, 2.75, pZoom);
  const tx = mix(0, 540 - PIN_X, pZoom);
  const ty = mix(0, 960 - PIN_Y, pZoom);

  const fadeOut = interpolate(
    frame,
    [Math.max(zoomStart + 10, handOffEnd - 22), handOffEnd],
    [1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );

  const drillLock = easeOut((frame - (zoomStart - 6)) / 18);

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#040a18",
        opacity: fadeOut,
        pointerEvents: "none",
        overflow: "hidden",
      }}
    >
      <svg
        width={1080}
        height={1920}
        viewBox="0 0 1080 1920"
        style={{
          position: "absolute",
          inset: 0,
          opacity: mapIn,
          transform: `translate(${tx.toFixed(1)}px, ${ty.toFixed(1)}px) scale(${scale.toFixed(4)})`,
          transformOrigin: `${PIN_X.toFixed(1)}px ${PIN_Y.toFixed(1)}px`,
        }}
      >
        <defs>
          <radialGradient
            id="mapBgGlow"
            cx="540"
            cy="920"
            r="640"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0%" stopColor="#0d264c" />
            <stop offset="58%" stopColor="#061229" />
            <stop offset="100%" stopColor="#030712" />
          </radialGradient>
          <linearGradient
            id="usFill"
            x1="80"
            y1="520"
            x2="980"
            y2="1120"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0%" stopColor="#163558" />
            <stop offset="100%" stopColor="#0f2440" />
          </linearGradient>
          <linearGradient
            id="txFill"
            x1="370"
            y1="850"
            x2="580"
            y2="1100"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0%" stopColor="#ffcf54" />
            <stop offset="100%" stopColor="#e5861e" />
          </linearGradient>
        </defs>

        <rect x={0} y={0} width={1080} height={1920} fill="url(#mapBgGlow)" />

        {/* Subtle latitude / longitude gridlines */}
        {[560, 680, 800, 920, 1040, 1160].map((y) => (
          <line
            key={`lat-${y}`}
            x1={0}
            y1={y}
            x2={1080}
            y2={y}
            stroke="rgba(70, 155, 235, 0.12)"
            strokeWidth={1.2}
          />
        ))}
        {[140, 300, 460, 620, 780, 940].map((x) => (
          <line
            key={`lon-${x}`}
            x1={x}
            y1={420}
            x2={x}
            y2={1320}
            stroke="rgba(70, 155, 235, 0.12)"
            strokeWidth={1.2}
          />
        ))}

        {/* Contiguous United States Silhouette */}
        <path
          d={US_PATH}
          fill="url(#usFill)"
          stroke="#49b6ff"
          strokeWidth={3.2}
          strokeLinejoin="round"
        />

        {/* Crisp Internal State Borders */}
        {STATE_PATHS.map((d, idx) => (
          <path
            key={idx}
            d={d}
            fill="none"
            stroke="rgba(120, 195, 255, 0.28)"
            strokeWidth={1.6}
          />
        ))}

        {/* Subtle UNITED STATES Cartographic Watermark */}
        <text
          x={520}
          y={732}
          textAnchor="middle"
          fill="rgba(165, 215, 255, 0.42)"
          fontFamily={MONO}
          fontWeight={800}
          fontSize={30}
          letterSpacing={10}
        >
          UNITED STATES
        </text>

        {/* Highlighted Glowing TEXAS State Silhouette */}
        <path
          d={TEXAS_PATH}
          fill="url(#txFill)"
          fillOpacity={0.92}
          stroke="#fff2c2"
          strokeWidth={4.2}
          strokeLinejoin="round"
        />

        {/* TEXAS Label cleanly centered inside the wide central/east bulge */}
        <text
          x={PIN_X + 6}
          y={PIN_Y + 44}
          textAnchor="middle"
          fill="#060c1a"
          fontFamily={MONO}
          fontWeight={900}
          fontSize={21}
          letterSpacing={2.8}
        >
          TEXAS
        </text>

        {/* Expanding Sonar Radar Target Rings on Pin Landing */}
        {ring1 > 0 && ring1 < 1 && (
          <circle
            cx={PIN_X}
            cy={PIN_Y}
            r={16 + easeOut(ring1) * 105}
            fill="none"
            stroke={C.gold}
            strokeWidth={3.5}
            opacity={(1 - ring1) * 0.85}
          />
        )}
        {ring2 > 0 && ring2 < 1 && (
          <circle
            cx={PIN_X}
            cy={PIN_Y}
            r={16 + easeOut(ring2) * 125}
            fill="none"
            stroke={C.cyan}
            strokeWidth={3}
            opacity={(1 - ring2) * 0.8}
          />
        )}

        {/* Drill Target Borehole Reticle activating right before 3D drill transition */}
        {drillLock > 0.02 && (
          <g opacity={drillLock}>
            <circle
              cx={PIN_X}
              cy={PIN_Y}
              r={26}
              fill="rgba(52, 236, 255, 0.18)"
              stroke={C.cyan}
              strokeWidth={2.5}
              strokeDasharray="10 6"
            />
            <circle cx={PIN_X} cy={PIN_Y} r={8} fill="#050914" stroke={C.cyan} strokeWidth={2.5} />
          </g>
        )}

        {/* Pure SVG Vector Teardrop Location Pin Dropping onto Central Texas */}
        {pinVisible && (
          <g
            transform={`translate(${PIN_X.toFixed(1)}, ${(PIN_Y + pinYOffset).toFixed(1)})`}
            opacity={clamp01(pinDrop * 1.4)}
          >
            <ellipse
              cx={0}
              cy={4 - pinYOffset * 0.08}
              rx={16 * clamp01(pinDrop)}
              ry={6 * clamp01(pinDrop)}
              fill="rgba(0, 0, 0, 0.55)"
            />
            <path
              d="M0,-4 C-14,-24 -26,-38 -26,-54 C-26,-68.4 -14.4,-80 0,-80 C14.4,-80 26,-68.4 26,-54 C26,-38 14,-24 0,-4 Z"
              fill="#ff3b5c"
              stroke="#fff4f6"
              strokeWidth={3.2}
            />
            <circle cx={0} cy={-54} r={10} fill="#ffffff" />
            <g transform="translate(0, -104)">
              <rect
                x={-136}
                y={-22}
                width={272}
                height={40}
                rx={10}
                fill="rgba(4, 10, 24, 0.9)"
                stroke={C.gold}
                strokeWidth={2}
              />
              <text
                x={0}
                y={5}
                textAnchor="middle"
                fill={C.white}
                fontFamily={MONO}
                fontWeight={800}
                fontSize={19}
                letterSpacing={1.5}
              >
                TEXAS · 30.3°N 98°W
              </text>
            </g>
          </g>
        )}
      </svg>

      <AbsoluteFill
        style={{
          background:
            "radial-gradient(ellipse 80% 65% at 50% 48%, rgba(0,0,0,0) 56%, rgba(3,7,18,0.68) 100%)",
          boxShadow: glow(C.cyan, 0),
        }}
      />
    </AbsoluteFill>
  );
};
