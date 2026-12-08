import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import { FPS } from "../FiveHundredMileEmail/theme";
import { SpaceBackground } from "../CosmicSpeedLimit/ui";
import { Chapter0ParadoxHook } from "./Chapter0ParadoxHook";
import { Chapter1MirrorBox } from "./Chapter1MirrorBox";
import { Chapter2ProtonStorm } from "./Chapter2ProtonStorm";
import { Chapter3HiggsOcean } from "./Chapter3HiggsOcean";
import { Chapter4CosmicPinball } from "./Chapter4CosmicPinball";
import { Chapter5SwitchOffHiggs } from "./Chapter5SwitchOffHiggs";
import { Chapter6FrontierClose } from "./Chapter6FrontierClose";
import { OOM_TIMINGS, ORIGIN_OF_MASS_FRAMES } from "./timing";

export { ORIGIN_OF_MASS_FRAMES };

const SCENES: Record<string, React.FC> = {
  ch0: Chapter0ParadoxHook,
  ch1: Chapter1MirrorBox,
  ch2: Chapter2ProtonStorm,
  ch3: Chapter3HiggsOcean,
  ch4: Chapter4CosmicPinball,
  ch5: Chapter5SwitchOffHiggs,
  ch6: Chapter6FrontierClose,
};

export const OriginOfMassSFX: React.FC = () => {
  return (
    <AbsoluteFill>
      <SpaceBackground starSeed={217} />
      {OOM_TIMINGS.chapters.map((c, i) => {
        const Scene = SCENES[c.id];
        if (!Scene) return null;
        const from = Math.round(c.start * FPS);
        const next = OOM_TIMINGS.chapters[i + 1];
        const to = next ? Math.round(next.start * FPS) : ORIGIN_OF_MASS_FRAMES;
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
      <Audio src={staticFile("originofmass/voiceover.wav")} />
      <Audio src={staticFile("originofmass/sfx.flac")} />
    </AbsoluteFill>
  );
};
