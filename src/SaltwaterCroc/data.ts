import timingsJson from "../../public/saltwatercroc/timings.json";
import wordsJson from "../../public/saltwatercroc/words.json";
import { FPS } from "../StoryKit/theme";
import type { StoryChapterTiming, StoryTimings, StoryWord } from "../StoryKit/timing";

export const TIMINGS: StoryTimings = timingsJson as StoryTimings;
export const WORDS: StoryWord[] = wordsJson as StoryWord[];

export const EPISODE_SLUG = "saltwatercroc";
export const EPISODE_FPS = FPS;
export const EPISODE_FRAMES = Math.ceil(TIMINGS.total * FPS) + 60;

export const chapterById = (id: string): StoryChapterTiming => {
  const found = TIMINGS.chapters.find((c) => c.id === id);
  if (!found) {
    throw new Error(`Missing chapter timing for ${id}`);
  }
  return found;
};

export const chapterRange = (id: string): { from: number; durationInFrames: number } => {
  const ch = chapterById(id);
  const from = Math.round(ch.start * FPS);
  const end = Math.round(ch.end * FPS);
  return {
    from,
    durationInFrames: Math.max(1, end - from),
  };
};
