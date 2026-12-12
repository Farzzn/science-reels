import { FPS } from "./theme";

export interface StoryWord {
  w: string;
  k: string;
  ch: string;
  s: number;
  e: number;
}

export interface StoryChapterTiming {
  id: string;
  title: string;
  start: number;
  end: number;
}

export interface StoryTimings {
  total: number;
  chapters: StoryChapterTiming[];
}

const norm = (s: string): string =>
  s
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[’']/g, "'")
    .replace(/[^a-z0-9']/g, "");

export const storyChapterOf = (timings: StoryTimings, id: string): StoryChapterTiming => {
  const c = timings.chapters.find((x) => x.id === id);
  if (!c) throw new Error(`Unknown story chapter: ${id}`);
  return c;
};

export const storyPhraseTime = (
  words: StoryWord[],
  timings: StoryTimings,
  ch: string,
  phrase: string,
  nth = 0,
  edge: "start" | "end" = "start",
): number => {
  const target = norm(phrase);
  const list = words.filter((w) => w.ch === ch);
  let found = 0;
  for (let i = 0; i < list.length; i++) {
    let acc = "";
    for (let j = i; j < list.length && acc.length < target.length; j++) {
      acc += norm(list[j].w);
      if (acc === target) {
        if (found === nth) return edge === "start" ? list[i].s : list[j].e;
        found++;
        break;
      }
      if (!target.startsWith(acc)) break;
    }
  }
  return storyChapterOf(timings, ch).start;
};

export const makeStoryCue = (words: StoryWord[], timings: StoryTimings, ch: string) => {
  const chObj = storyChapterOf(timings, ch);
  const start = chObj.start;
  const cue = (phrase: string, offsetSec = 0, nth = 0): number =>
    Math.round((storyPhraseTime(words, timings, ch, phrase, nth, "start") - start + offsetSec) * FPS);
  cue.end = (phrase: string, offsetSec = 0, nth = 0): number =>
    Math.round((storyPhraseTime(words, timings, ch, phrase, nth, "end") - start + offsetSec) * FPS);
  cue.sec = (phrase: string, offsetSec = 0, nth = 0): number =>
    storyPhraseTime(words, timings, ch, phrase, nth, "start") - start + offsetSec;
  cue.len = Math.round((chObj.end - start) * FPS);
  return cue;
};
