import { geoGraticule10, geoNaturalEarth1, geoPath } from "d3-geo";
import React, { useMemo } from "react";
import { useCurrentFrame } from "remotion";
import { feature } from "topojson-client";
import worldTopo from "world-atlas/countries-110m.json";
import { INTER, MONO, SC, clamp01, easeOutCubic, svgGlow } from "./theme";

/* eslint-disable @typescript-eslint/no-explicit-any */
const WORLD_GEO = feature(worldTopo as any, (worldTopo as any).objects.countries) as any;

export interface MapPin {
  lon: number;
  lat: number;
  label: string;
  sub?: string;
  color?: string;
  primary?: boolean;
}

export const ExpeditionMap: React.FC<{
  title?: string;
  center: [number, number];
  scale?: number;
  pins: MapPin[];
  route?: [number, number][];
  progress?: number;
  width?: number;
  height?: number;
  alpha?: number;
}> = ({
  title = "EXPEDITION COORDINATES",
  center,
  scale = 760,
  pins,
  route,
  progress = 1,
  width = 860,
  height = 540,
  alpha = 1,
}) => {
  const frame = useCurrentFrame();

  const mapData = useMemo(() => {
    const proj = geoNaturalEarth1()
      .center(center)
      .scale(scale)
      .translate([width * 0.5, height * 0.54]);
    const pathGen = geoPath(proj);
    const landD = pathGen(WORLD_GEO) || "";
    const gratD = pathGen(geoGraticule10()) || "";
    const routePts = (route || [])
      .map((ll) => proj(ll))
      .filter((pt): pt is [number, number] => Boolean(pt));
    const projectedPins = pins
      .map((p) => {
        const xy = proj([p.lon, p.lat]);
        return xy ? { ...p, x: xy[0], y: xy[1] } : null;
      })
      .filter((p): p is MapPin & { x: number; y: number } => Boolean(p));
    return { landD, gratD, routePts, projectedPins };
  }, [center, scale, width, height, pins, route]);

  if (alpha <= 0.01) return null;

  const p = easeOutCubic(progress);
  const pulseR = 10 + ((frame % 48) / 48) * 28;
  const pulseOp = 0.72 * (1 - (frame % 48) / 48);

  const routeD =
    mapData.routePts.length >= 2
      ? mapData.routePts.map((pt, i) => `${i === 0 ? "M" : "L"} ${pt[0].toFixed(1)},${pt[1].toFixed(1)}`).join(" ")
      : "";

  return (
    <div
      style={{
        width,
        height,
        borderRadius: 18,
        background: "rgba(5, 11, 18, 0.92)",
        border: "1.5px solid rgba(240, 236, 226, 0.2)",
        boxShadow: "0 24px 56px rgba(0, 0, 0, 0.8)",
        overflow: "hidden",
        opacity: clamp01(alpha),
        position: "relative",
      }}
    >
      <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`} style={{ display: "block" }}>
        <rect x={0} y={0} width={width} height={height} fill="#040a11" />
        <path d={mapData.gratD} fill="none" stroke="rgba(139, 160, 180, 0.10)" strokeWidth={1} />
        <path d={mapData.landD} fill="#102233" stroke="#2d4c69" strokeWidth={1.1} />

        {routeD && (
          <path
            d={routeD}
            fill="none"
            stroke={SC.amber}
            strokeWidth={3.2}
            strokeDasharray="1200"
            strokeDashoffset={1200 * (1 - p)}
            strokeLinecap="round"
            style={{ filter: svgGlow(SC.amber, 5) }}
          />
        )}

        {mapData.projectedPins.map((pin, idx) => {
          const col = pin.color || (pin.primary ? SC.crimson : SC.amber);
          const showP = clamp01(p * 1.4 - idx * 0.15);
          if (showP <= 0.02) return null;
          return (
            <g key={idx} opacity={showP}>
              {pin.primary && (
                <circle
                  cx={pin.x}
                  cy={pin.y}
                  r={pulseR}
                  fill="none"
                  stroke={col}
                  strokeWidth={2.2}
                  opacity={pulseOp}
                />
              )}
              <circle
                cx={pin.x}
                cy={pin.y}
                r={pin.primary ? 7.5 : 5.5}
                fill={col}
                stroke={SC.bone}
                strokeWidth={2}
                style={{ filter: svgGlow(col, 6) }}
              />
              <rect
                x={pin.x + 12}
                y={pin.y - 16}
                width={Math.max(118, Math.ceil(pin.label.length * 10.5) + 32)}
                height={pin.sub ? 44 : 28}
                rx={6}
                fill="rgba(5, 11, 18, 0.90)"
                stroke={col}
                strokeOpacity={0.6}
                strokeWidth={1.2}
              />
              <text x={pin.x + 22} y={pin.y + 3} fontFamily={MONO} fontSize={14} fontWeight={800} fill={SC.bone}>
                {pin.label}
              </text>
              {pin.sub && (
                <text x={pin.x + 22} y={pin.y + 20} fontFamily={INTER} fontSize={12} fill={SC.slate}>
                  {pin.sub}
                </text>
              )}
            </g>
          );
        })}

        {/* Top header bar */}
        <rect x={0} y={0} width={width} height={48} fill="rgba(5, 11, 18, 0.88)" />
        <line x1={0} y1={48} x2={width} y2={48} stroke="rgba(240, 236, 226, 0.14)" strokeWidth={1} />
        <text x={24} y={31} fontFamily={MONO} fontSize={16} fontWeight={800} letterSpacing={2} fill={SC.amber}>
          {title}
        </text>
      </svg>
    </div>
  );
};
