import React from "react";
import { Img, staticFile } from "remotion";
import { SC, clamp01, easeInOutCubic, fadeWindow, ramp } from "./theme";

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

export const StoryPlate: React.FC<{
  src: string;
  alpha?: number;
  progress: number;
  zoomFrom?: number;
  zoomTo?: number;
  panXFrom?: number;
  panXTo?: number;
  panYFrom?: number;
  panYTo?: number;
  tintOpacity?: number;
  beam?: {
    x: number;
    y: number;
    angleDeg: number;
    spreadDeg?: number;
    length?: number;
    color?: string;
    alpha?: number;
  };
}> = ({
  src,
  alpha = 1,
  progress,
  zoomFrom = 1.0,
  zoomTo = 1.09,
  panXFrom = 0,
  panXTo = 0,
  panYFrom = 0,
  panYTo = 0,
  tintOpacity = 0.2,
  beam,
}) => {
  if (alpha <= 0.01) return null;
  const p = easeInOutCubic(progress);
  const scale = zoomFrom + (zoomTo - zoomFrom) * p;
  const tx = panXFrom + (panXTo - panXFrom) * p;
  const ty = panYFrom + (panYTo - panYFrom) * p;

  const rad = beam ? (beam.angleDeg * Math.PI) / 180 : 0;
  const spread = beam ? ((beam.spreadDeg ?? 24) * Math.PI) / 180 : 0.4;
  const bLen = beam?.length ?? 920;
  const bx1 = beam ? beam.x + Math.cos(rad - spread / 2) * bLen : 0;
  const by1 = beam ? beam.y + Math.sin(rad - spread / 2) * bLen : 0;
  const bx2 = beam ? beam.x + Math.cos(rad + spread / 2) * bLen : 0;
  const by2 = beam ? beam.y + Math.sin(rad + spread / 2) * bLen : 0;
  const bColor = beam?.color ?? SC.bone;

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
          background: `radial-gradient(ellipse 84% 80% at 50% 50%, rgba(5,11,18,${tintOpacity}) 0%, rgba(3,7,12,0.86) 100%)`,
        }}
      />
      {beam && (beam.alpha ?? 1) > 0.02 && (
        <svg
          width={1920}
          height={1080}
          viewBox="0 0 1920 1080"
          style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
        >
          <defs>
            <linearGradient
              id="storyplate_beam_grad"
              gradientUnits="userSpaceOnUse"
              x1={beam.x}
              y1={beam.y}
              x2={beam.x + Math.cos(rad) * bLen}
              y2={beam.y + Math.sin(rad) * bLen}
            >
              <stop offset="0%" stopColor={bColor} stopOpacity={0.44 * clamp01(beam.alpha ?? 1)} />
              <stop offset="55%" stopColor={bColor} stopOpacity={0.14 * clamp01(beam.alpha ?? 1)} />
              <stop offset="100%" stopColor={bColor} stopOpacity={0} />
            </linearGradient>
          </defs>
          <polygon
            points={`${beam.x},${beam.y} ${bx1.toFixed(1)},${by1.toFixed(1)} ${bx2.toFixed(1)},${by2.toFixed(1)}`}
            fill="url(#storyplate_beam_grad)"
          />
          <circle
            cx={beam.x}
            cy={beam.y}
            r={6}
            fill={bColor}
            opacity={0.88 * clamp01(beam.alpha ?? 1)}
          />
        </svg>
      )}
    </div>
  );
};
