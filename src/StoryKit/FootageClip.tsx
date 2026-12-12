import React from "react";
import { OffthreadVideo, staticFile } from "remotion";
import { BIOMES, BiomeId, MONO, SC, clamp01 } from "./theme";

export const FootageClip: React.FC<{
  src: string;
  creator: string;
  source: string;
  biome?: BiomeId;
  startFromFrames?: number;
  playbackRate?: number;
  alpha?: number;
  washOpacity?: number;
  showCredit?: boolean;
}> = ({
  src,
  creator,
  source,
  biome = "deep-ocean",
  startFromFrames = 0,
  playbackRate = 1,
  alpha = 1,
  washOpacity = 0.22,
  showCredit = true,
}) => {
  if (alpha <= 0.01) return null;
  const cfg = BIOMES[biome];
  const creditText = `Footage: ${creator} / ${source}`;

  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        overflow: "hidden",
        opacity: clamp01(alpha),
        backgroundColor: SC.bg0,
      }}
    >
      <OffthreadVideo
        muted
        src={staticFile(src)}
        startFrom={startFromFrames}
        playbackRate={playbackRate}
        style={{
          width: "100%",
          height: "100%",
          objectFit: "cover",
        }}
      />
      {/* Subtle biome grade so live B-roll matches illustrated plates seamlessly */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundColor: cfg.wash,
          opacity: clamp01(washOpacity * 3.2),
          pointerEvents: "none",
        }}
      />
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(ellipse 88% 84% at 50% 50%, rgba(5,11,18,0) 48%, rgba(3,7,12,0.78) 100%)",
          pointerEvents: "none",
        }}
      />
      {showCredit && (
        <div
          style={{
            position: "absolute",
            left: 44,
            bottom: 34,
            padding: "8px 16px",
            borderRadius: 8,
            background: "rgba(5, 11, 18, 0.82)",
            border: "1px solid rgba(240, 236, 226, 0.2)",
            fontFamily: MONO,
            fontSize: 16,
            fontWeight: 700,
            color: SC.bone,
            letterSpacing: 0.8,
            pointerEvents: "none",
          }}
        >
          {creditText}
        </div>
      )}
    </div>
  );
};
