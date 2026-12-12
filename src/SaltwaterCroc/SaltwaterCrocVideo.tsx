import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import { SC } from "../StoryKit/theme";
import { Chapter0ColdOpen } from "./Chapter0ColdOpen";
import { Chapter1SizeAndJaw } from "./Chapter1SizeAndJaw";
import { Chapter2SensorsAndSubmarine } from "./Chapter2SensorsAndSubmarine";
import { Chapter3MemoryAndMyth } from "./Chapter3MemoryAndMyth";
import { Chapter4TrueEncounters } from "./Chapter4TrueEncounters";
import { Chapter5WhatWouldYouDo } from "./Chapter5WhatWouldYouDo";
import { Chapter6TheTwistAndOutro } from "./Chapter6TheTwistAndOutro";
import { EPISODE_FRAMES, chapterRange } from "./data";

export const SaltwaterCrocSFX: React.FC = () => {
  const ch0 = chapterRange("ch0");
  const ch1 = chapterRange("ch1");
  const ch2 = chapterRange("ch2");
  const ch3 = chapterRange("ch3");
  const ch4 = chapterRange("ch4");
  const ch5 = chapterRange("ch5");
  const ch6 = chapterRange("ch6");
  const ch6FullFrames = Math.max(ch6.durationInFrames, EPISODE_FRAMES - ch6.from);

  return (
    <AbsoluteFill style={{ backgroundColor: SC.bg0 }}>
      <Audio src={staticFile("saltwatercroc/voiceover.wav")} />
      <Audio src={staticFile("saltwatercroc/soundscape.flac")} />

      <Sequence from={ch0.from} durationInFrames={ch0.durationInFrames}>
        <Chapter0ColdOpen />
      </Sequence>

      <Sequence from={ch1.from} durationInFrames={ch1.durationInFrames}>
        <Chapter1SizeAndJaw />
      </Sequence>

      <Sequence from={ch2.from} durationInFrames={ch2.durationInFrames}>
        <Chapter2SensorsAndSubmarine />
      </Sequence>

      <Sequence from={ch3.from} durationInFrames={ch3.durationInFrames}>
        <Chapter3MemoryAndMyth />
      </Sequence>

      <Sequence from={ch4.from} durationInFrames={ch4.durationInFrames}>
        <Chapter4TrueEncounters />
      </Sequence>

      <Sequence from={ch5.from} durationInFrames={ch5.durationInFrames}>
        <Chapter5WhatWouldYouDo />
      </Sequence>

      <Sequence from={ch6.from} durationInFrames={ch6FullFrames}>
        <Chapter6TheTwistAndOutro totalFrames={ch6FullFrames} />
      </Sequence>
    </AbsoluteFill>
  );
};
