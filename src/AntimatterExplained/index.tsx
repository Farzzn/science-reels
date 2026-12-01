import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import { FPS } from "../FiveHundredMileEmail/theme";
import { Chapter0Hook } from "./Chapter0Hook";
import { Chapter1DiracEq } from "./Chapter1DiracEq";
import { Chapter2Discovery } from "./Chapter2Discovery";
import { Chapter3DiracSea } from "./Chapter3DiracSea";
import { Chapter4FeynmanTime } from "./Chapter4FeynmanTime";
import { Chapter5Annihilation } from "./Chapter5Annihilation";
import { Chapter6RealWorld } from "./Chapter6RealWorld";
import { Chapter7CosmicMystery } from "./Chapter7CosmicMystery";
import { AM_TIMINGS, ANTIMATTER_FRAMES } from "./timing";
import { SpaceBackground } from "../CosmicSpeedLimit/ui";

export { ANTIMATTER_FRAMES };

const SCENES: Record<string, React.FC> = {
  ch0: Chapter0Hook,
  ch1: Chapter1DiracEq,
  ch2: Chapter2Discovery,
  ch3: Chapter3DiracSea,
  ch4: Chapter4FeynmanTime,
  ch5: Chapter5Annihilation,
  ch6: Chapter6RealWorld,
  ch7: Chapter7CosmicMystery,
};

const AntimatterBase: React.FC<{ withSfx: boolean }> = ({ withSfx }) => {
  return (
    <AbsoluteFill>
      <SpaceBackground starSeed={79} />
      {AM_TIMINGS.chapters.map((c, i) => {
        const Scene = SCENES[c.id];
        if (!Scene) return null;
        const from = Math.round(c.start * FPS);
        const next = AM_TIMINGS.chapters[i + 1];
        const to = next ? Math.round(next.start * FPS) : ANTIMATTER_FRAMES;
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
      <Audio src={staticFile("antimatter/voiceover.wav")} />
      {withSfx && <Audio src={staticFile("antimatter/sfx.flac")} />}
    </AbsoluteFill>
  );
};

export const AntimatterExplained: React.FC = () => (
  <AntimatterBase withSfx={false} />
);

export const AntimatterExplainedSFX: React.FC = () => (
  <AntimatterBase withSfx />
);
