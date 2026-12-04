import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import { FPS } from "../FiveHundredMileEmail/theme";
import { SpaceBackground } from "../CosmicSpeedLimit/ui";
import { Chapter0NobelHook } from "./Chapter0NobelHook";
import { Chapter1SolarTrap } from "./Chapter1SolarTrap";
import { Chapter2AnnihilationEscape } from "./Chapter2AnnihilationEscape";
import { Chapter3EnergyGap } from "./Chapter3EnergyGap";
import { Chapter4IceCubeEarthShield } from "./Chapter4IceCubeEarthShield";
import { Chapter5WimpMiracle } from "./Chapter5WimpMiracle";
import { Chapter6Higgsino2026 } from "./Chapter6Higgsino2026";
import { SDM_TIMINGS, SOLAR_DARK_MATTER_FRAMES } from "./timing";

export { SOLAR_DARK_MATTER_FRAMES };

const SCENES: Record<string, React.FC> = {
  ch0: Chapter0NobelHook,
  ch1: Chapter1SolarTrap,
  ch2: Chapter2AnnihilationEscape,
  ch3: Chapter3EnergyGap,
  ch4: Chapter4IceCubeEarthShield,
  ch5: Chapter5WimpMiracle,
  ch6: Chapter6Higgsino2026,
};

const SolarDarkMatterBase: React.FC<{ withSfx: boolean }> = ({ withSfx }) => {
  return (
    <AbsoluteFill>
      <SpaceBackground starSeed={109} />
      {SDM_TIMINGS.chapters.map((c, i) => {
        const Scene = SCENES[c.id];
        if (!Scene) return null;
        const from = Math.round(c.start * FPS);
        const next = SDM_TIMINGS.chapters[i + 1];
        const to = next ? Math.round(next.start * FPS) : SOLAR_DARK_MATTER_FRAMES;
        return (
          <Sequence
            key={c.id}
            from={from}
            durationInFrames={Math.max(30, to - from)}
            name={c.title}
          >
            <Scene />
          </Sequence>
        );
      })}
      <Audio src={staticFile("solardarkmatter/voiceover.wav")} />
      {withSfx && <Audio src={staticFile("solardarkmatter/sfx.flac")} />}
    </AbsoluteFill>
  );
};

export const SolarDarkMatter: React.FC = () => (
  <SolarDarkMatterBase withSfx={false} />
);

export const SolarDarkMatterSFX: React.FC = () => (
  <SolarDarkMatterBase withSfx />
);
