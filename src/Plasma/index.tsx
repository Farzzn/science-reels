import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import { FPS } from "../FiveHundredMileEmail/theme";
import { SpaceBackground } from "../CosmicSpeedLimit/ui";
import { Chapter0Hook } from "./Chapter0Hook";
import { Chapter1Break } from "./Chapter1Break";
import { Chapter2Swarm } from "./Chapter2Swarm";
import { Chapter3Earth } from "./Chapter3Earth";
import { Chapter4Cosmic } from "./Chapter4Cosmic";
import { Chapter5Fusion } from "./Chapter5Fusion";
import { PLASMA_FRAMES, PLASMA_TIMINGS } from "./timing";

export { PLASMA_FRAMES };

const SCENES: Record<string, React.FC> = {
  ch0: Chapter0Hook,
  ch1: Chapter1Break,
  ch2: Chapter2Swarm,
  ch3: Chapter3Earth,
  ch4: Chapter4Cosmic,
  ch5: Chapter5Fusion,
};

export const PlasmaSFX: React.FC = () => {
  return (
    <AbsoluteFill
      style={{
        translate: "-359px -966.2px"
      }}
    >
      <SpaceBackground starSeed={314} />
      {PLASMA_TIMINGS.chapters.map((c, i) => {
        const Scene = SCENES[c.id];
        if (!Scene) return null;
        const from = Math.round(c.start * FPS);
        const next = PLASMA_TIMINGS.chapters[i + 1];
        const to = next ? Math.round(next.start * FPS) : PLASMA_FRAMES;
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
      <Audio src={staticFile("plasma/voiceover.wav")} />
      <Audio src={staticFile("plasma/sfx.flac")} />
    </AbsoluteFill>
  );
};
