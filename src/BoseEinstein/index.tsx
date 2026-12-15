import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import { FPS } from "../FiveHundredMileEmail/theme";
import { SpaceBackground } from "../CosmicSpeedLimit/ui";
import { Chapter0Hook } from "./Chapter0Hook";
import { Chapter1Waves } from "./Chapter1Waves";
import { Chapter2Tribes } from "./Chapter2Tribes";
import { Chapter3LaserCooling } from "./Chapter3LaserCooling";
import { Chapter4Evaporative } from "./Chapter4Evaporative";
import { Chapter5GiantWave } from "./Chapter5GiantWave";
import { Chapter6SpaceFrontier } from "./Chapter6SpaceFrontier";
import { BEC_FRAMES, BEC_TIMINGS } from "./timing";

export { BEC_FRAMES };

const SCENES: Record<string, React.FC> = {
  ch0: Chapter0Hook,
  ch1: Chapter1Waves,
  ch2: Chapter2Tribes,
  ch3: Chapter3LaserCooling,
  ch4: Chapter4Evaporative,
  ch5: Chapter5GiantWave,
  ch6: Chapter6SpaceFrontier,
};

export const BoseEinsteinSFX: React.FC = () => {
  return (
    <AbsoluteFill>
      <SpaceBackground starSeed={505} />
      {BEC_TIMINGS.chapters.map((c, i) => {
        const Scene = SCENES[c.id];
        if (!Scene) return null;
        const from = Math.round(c.start * FPS);
        const next = BEC_TIMINGS.chapters[i + 1];
        const to = next ? Math.round(next.start * FPS) : BEC_FRAMES;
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
      <Audio src={staticFile("boseeinstein/voiceover.wav")} />
      <Audio src={staticFile("boseeinstein/sfx.flac")} />
    </AbsoluteFill>
  );
};
