// Root Remotion Composition for "How We Made Sand Think" (1920x1080 @ 30fps, realistic 3D)
import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import { FPS } from "../FiveHundredMileEmail/theme";
import { Ch0Hook } from "./Ch0Hook";
import { Ch1SandToSilicon } from "./Ch1SandToSilicon";
import { Ch2Transistor } from "./Ch2Transistor";
import { Ch3LogicGates } from "./Ch3LogicGates";
import { Ch4Memory } from "./Ch4Memory";
import { Ch5ScaleAndOutro } from "./Ch5ScaleAndOutro";
import { SAND_TO_THINK_FRAMES, STT_TIMINGS } from "./timing";

export { SAND_TO_THINK_FRAMES };

const CHAPTER_COMPONENTS: Record<string, React.FC> = {
  ch0: Ch0Hook,
  ch1: Ch1SandToSilicon,
  ch2: Ch2Transistor,
  ch3: Ch3LogicGates,
  ch4: Ch4Memory,
  ch5: Ch5ScaleAndOutro,
};

export const SandToThink: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: "#040814" }}>
      {STT_TIMINGS.chapters.map((ch, idx) => {
        const Comp = CHAPTER_COMPONENTS[ch.id];
        if (!Comp) return null;
        const from = idx === 0 ? 0 : Math.round(ch.start * FPS);
        const next = STT_TIMINGS.chapters[idx + 1];
        const end = next
          ? Math.round(next.start * FPS)
          : SAND_TO_THINK_FRAMES;
        const durationInFrames = Math.max(1, end - from);
        return (
          <Sequence
            key={ch.id}
            from={from}
            durationInFrames={durationInFrames}
            name={ch.title}
          >
            <Comp />
          </Sequence>
        );
      })}
      <Audio src={staticFile("sandtothink/voiceover.wav")} />
      <Audio src={staticFile("sandtothink/sfx.wav")} volume={0.34} />
    </AbsoluteFill>
  );
};
