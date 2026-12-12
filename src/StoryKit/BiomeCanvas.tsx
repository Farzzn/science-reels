import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { BIOMES, BiomeId, clamp01 } from "./theme";

function mulberry32(seed: number): () => number {
  let a = seed | 0;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

interface ParticleDef {
  x: number;
  y: number;
  r: number;
  alpha: number;
  vx: number;
  vy: number;
  phase: number;
}

const PARTICLE_CACHE: Record<string, ParticleDef[]> = {};

function getParticles(seed: number, mode: string): ParticleDef[] {
  const key = `${seed}_${mode}`;
  if (PARTICLE_CACHE[key]) return PARTICLE_CACHE[key];
  const rand = mulberry32(seed);
  const list: ParticleDef[] = [];
  for (let i = 0; i < 110; i++) {
    const baseSpeed = 0.25 + rand() * 0.75;
    list.push({
      x: rand() * 1920,
      y: rand() * 1080,
      r: mode === "snow" ? 1.2 + rand() * 2.4 : 0.9 + rand() * 2.0,
      alpha: 0.14 + rand() * 0.42,
      vx: mode === "snow" ? -1.4 - rand() * 1.4 : mode === "rain" ? -0.9 : (rand() - 0.5) * 0.28,
      vy: mode === "snow" ? 0.65 + rand() * 1.1 : mode === "rain" ? 2.4 + rand() * 1.8 : -0.18 * baseSpeed,
      phase: rand() * Math.PI * 2,
    });
  }
  PARTICLE_CACHE[key] = list;
  return list;
}

export const BiomeCanvas: React.FC<{
  biome?: BiomeId;
  seed?: number;
  rayStrength?: number;
}> = ({ biome = "deep-ocean", seed = 109, rayStrength = 0.32 }) => {
  const frame = useCurrentFrame();
  const cfg = BIOMES[biome];
  const particles = getParticles(seed, cfg.particleMode);
  const rayShift = Math.sin(frame * 0.015) * 24;

  return (
    <AbsoluteFill
      style={{
        backgroundColor: cfg.bgBot,
        backgroundImage: `linear-gradient(180deg, ${cfg.bgTop} 0%, ${cfg.bgMid} 48%, ${cfg.bgBot} 100%)`,
        overflow: "hidden",
      }}
    >
      <svg
        width={1920}
        height={1080}
        viewBox="0 0 1920 1080"
        style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
      >
        <defs>
          <linearGradient
            id={`biome_ray_${biome}`}
            gradientUnits="userSpaceOnUse"
            x1={960}
            y1={0}
            x2={960}
            y2={960}
          >
            <stop offset="0%" stopColor={cfg.rayColor} stopOpacity={clamp01(rayStrength * 0.55)} />
            <stop offset="55%" stopColor={cfg.rayColor} stopOpacity={clamp01(rayStrength * 0.16)} />
            <stop offset="100%" stopColor={cfg.rayColor} stopOpacity={0} />
          </linearGradient>
        </defs>

        {/* Subtle overhead volumetric light shafts */}
        {rayStrength > 0.02 && (
          <g>
            <polygon
              points={`${220 + rayShift},0 ${460 + rayShift},0 ${720 + rayShift},1080 ${320 + rayShift},1080`}
              fill={`url(#biome_ray_${biome})`}
            />
            <polygon
              points={`${860 - rayShift * 0.6},0 ${1140 - rayShift * 0.6},0 ${1410 - rayShift * 0.6},1080 ${980 - rayShift * 0.6},1080`}
              fill={`url(#biome_ray_${biome})`}
            />
            <polygon
              points={`${1440 + rayShift * 0.4},0 ${1660 + rayShift * 0.4},0 ${1860 + rayShift * 0.4},1080 ${1520 + rayShift * 0.4},1080`}
              fill={`url(#biome_ray_${biome})`}
            />
          </g>
        )}

        {/* Deterministic drifting atmospheric particulates (marine snow / blizzard / dust / spores) */}
        {particles.map((p, idx) => {
          const sway = Math.sin(frame * 0.03 + p.phase) * 14;
          const x = ((p.x + frame * p.vx + sway) % 1920 + 1920) % 1920;
          const y = ((p.y + frame * p.vy) % 1080 + 1080) % 1080;
          const pulse = cfg.particleMode === "spores" ? 0.45 + 0.55 * Math.sin(frame * 0.05 + p.phase) : 1;
          if (cfg.particleMode === "rain") {
            return (
              <line
                key={idx}
                x1={x}
                y1={y}
                x2={x + p.vx * 5}
                y2={y + p.vy * 4}
                stroke={cfg.particleColor}
                strokeWidth={1.2}
                opacity={p.alpha * 0.65}
              />
            );
          }
          return (
            <circle
              key={idx}
              cx={x}
              cy={y}
              r={p.r}
              fill={cfg.particleColor}
              opacity={p.alpha * pulse}
            />
          );
        })}
      </svg>

      {/* Atmospheric vignette */}
      <AbsoluteFill
        style={{
          background:
            "radial-gradient(ellipse 84% 78% at 50% 48%, rgba(5,11,18,0) 45%, rgba(2,6,11,0.78) 100%)",
          pointerEvents: "none",
        }}
      />
    </AbsoluteFill>
  );
};
