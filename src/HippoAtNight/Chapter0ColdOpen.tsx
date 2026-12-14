import React from "react";
import { useCurrentFrame } from "remotion";
import { BiomeCanvas } from "../StoryKit/BiomeCanvas";
import { MinimalLabel } from "../StoryKit/RetentionUI";
import { StageBeat, StoryPlate } from "../StoryKit/StoryPlate";
import { MONO, SC, clamp01, easeInOutCubic, easeOutCubic, fadeWindow, ramp, svgGlow } from "../StoryKit/theme";
import { makeStoryCue } from "../StoryKit/timing";
import { TIMINGS, WORDS } from "./data";

// Lock native 1920x1080 StoryPlate point (ix, iy) cleanly to current zoom + pan transform
const lockPt = (ix: number, iy: number, scale: number, tx = 0, ty = 0): [number, number] => [
  960 + (ix - 960) * scale + tx,
  540 + (iy - 540) * scale + ty,
];

const safeWin = (f: number, a0: number, a1: number, b0: number, b1: number): number => {
  const s0 = a0;
  const s1 = Math.max(s0 + 1, a1);
  const e0 = Math.max(s1 + 1, b0);
  const e1 = Math.max(e0 + 1, b1);
  return fadeWindow(f, s0, s1, e0, e1);
};

const safeRamp = (f: number, a: number, b: number, v0: number, v1: number): number =>
  ramp(f, a, Math.max(a + 1, b), v0, v1);

export const Chapter0ColdOpen: React.FC = () => {
  const frame = useCurrentFrame();
  const cue = makeStoryCue(WORDS, TIMINGS, "ch0");

  // Synchronized word-level cues
  const night11F = cue("eleven at night");
  const noSwimF = cue("No swimming");
  const sweptF = cue("headlamp swept");
  const eyeshineF = cue("crocodile eyeshine");
  const flatGlassF = cue("Flat glass");

  const hearItF = cue("Then you hear");
  const fiftyFtF = cue("fifty feet behind you");
  const tearingF = cue("heavy tearing sound");
  const rippingF = cue("ripping through brush");

  const swingBeamF = cue("swing your beam");
  const wallMuscleF = cue("wall of muscle");
  const twoTonsF = cue("Two tons");
  const earsFlickF = cue("tiny ears flicking");

  const coldRealF = cue("cold realization");
  const betweenF = cue("between a hippopotamus and the river");

  const sleepyF = cue("sleepy cartoon");
  const chubbyF = cue("chubby plant-eater");

  const fiveHundredF = cue("five hundred people");
  const lionsF = cue("More than lions");
  const leopardsF = cue("More than leopards");
  const sharksF = cue("great white sharks");

  const weirdestF = cue("weirdest part");
  const eatYouF = cue("want to eat you");
  const meetNightF = cue("meet one at night");

  // Strict monotonic beat boundaries
  const b1Start = 0;
  const b1End = Math.max(240, hearItF - 6);

  const b2Start = Math.max(24, hearItF - 12);
  const b2End = Math.max(b2Start + 40, swingBeamF - 6);

  const b3aStart = Math.max(b2Start + 20, b2End - 8);
  const b3aEnd = Math.max(b3aStart + 40, coldRealF - 6);

  const b3bStart = Math.max(b3aStart + 20, b3aEnd - 8);
  const b3bEnd = Math.max(b3bStart + 40, sleepyF - 8);

  const b4Start = Math.max(b3bStart + 20, b3bEnd - 8);
  const b4End = Math.max(b4Start + 40, fiveHundredF - 8);

  const b5Start = Math.max(b4Start + 20, b4End - 8);
  const b5End = Math.max(b5Start + 40, weirdestF - 8);

  const b6Start = Math.max(b5Start + 20, b5End - 8);
  const b6End = Math.max(b6Start + 40, cue.len);

  // ---- Beat 1: Bush Trail Beside Dead-Calm River ----
  const b1Prog = safeRamp(frame, b1Start, b1End, 0, 1);
  const waterSweepA = safeWin(frame, sweptF - 10, eyeshineF + 8, flatGlassF - 14, flatGlassF + 4);
  const l1TimeA = safeWin(frame, 8, Math.max(26, night11F - 8), noSwimF - 10, noSwimF);
  const l1DryA = safeWin(frame, noSwimF - 8, noSwimF + 6, sweptF - 10, sweptF);
  const l1WatchA = safeWin(frame, sweptF - 8, eyeshineF + 6, flatGlassF - 12, flatGlassF);
  const l1FlatA = safeWin(frame, flatGlassF - 8, flatGlassF + 6, b1End - 6, b1End);

  // ---- Beat 2: 50 Feet Behind You in Tall Grass (Shoulder silhouette: 660, 580) ----
  const b2Prog = safeRamp(frame, b2Start, b2End, 0, 1);
  const b2Ease = easeInOutCubic(b2Prog);
  const b2Scale = 1.05 + 0.17 * b2Ease;
  const grassSrcPt = lockPt(660, 580, b2Scale);
  const soundWavePhase = ((Math.max(0, frame - b2Start)) * 0.055) % 1;
  const soundWaveA = safeRamp(frame, fiftyFtF - 14, tearingF + 6, 0, 1);

  const l2BehindA = safeWin(frame, b2Start + 4, fiftyFtF + 6, tearingF - 10, tearingF);
  const l2TearA = safeWin(frame, tearingF - 8, tearingF + 6, rippingF - 10, rippingF);
  const l2RipA = safeWin(frame, rippingF - 8, rippingF + 6, b2End - 6, b2End);

  // ---- Beat 3A: Wall of Muscle + Tiny Ears Flicking (L Ear: 838, 368; R Ear: 1070, 368) ----
  const b3aProg = safeRamp(frame, b3aStart, b3aEnd, 0, 1);
  const b3aEase = easeInOutCubic(b3aProg);
  const b3aScale = 1.08 + 0.16 * b3aEase;
  const b3aPanX = -6 + 14 * b3aEase;
  const earLPt = lockPt(838, 388, b3aScale, b3aPanX, 0);
  const earRPt = lockPt(1070, 388, b3aScale, b3aPanX, 0);
  const earPulseA = safeRamp(frame, earsFlickF - 16, earsFlickF + 10, 0, 1);
  const earOsc = 1 + 0.15 * Math.sin(frame * 0.42);

  const l3aWallA = safeWin(frame, b3aStart + 4, wallMuscleF + 8, twoTonsF - 10, twoTonsF);
  const l3aTonsA = safeWin(frame, twoTonsF - 8, twoTonsF + 6, earsFlickF - 10, earsFlickF);
  const l3aEarsA = safeWin(frame, earsFlickF - 8, earsFlickF + 6, b3aEnd - 6, b3aEnd);

  // ---- Beat 3B: Tactical River Exit Map ----
  const trapArrowP = easeOutCubic(safeRamp(frame, betweenF - 24, betweenF + 26, 0, 1));
  const l3bColdA = safeWin(frame, b3bStart + 4, coldRealF + 8, betweenF - 18, betweenF - 6);
  const l3bBlockA = safeWin(frame, betweenF - 10, betweenF + 6, b3bEnd - 6, b3bEnd);

  // ---- Beat 4: Sunlit Pond Cartoon Illusion & Crimson X ----
  const b4Prog = safeRamp(frame, b4Start, b4End, 0, 1);
  const b4SlashP = easeOutCubic(safeRamp(frame, b4End - 34, b4End - 12, 0, 1));
  const l4SleepA = safeWin(frame, b4Start + 4, sleepyF + 8, chubbyF - 10, chubbyF);
  const l4PlantA = safeWin(frame, chubbyF - 8, chubbyF + 6, b4End - 6, b4End);

  // ---- Beat 5: Annual Fatalities Comparison Bars ----
  const barHippoP = easeOutCubic(safeRamp(frame, fiveHundredF - 14, fiveHundredF + 24, 0, 1));
  const barLionP = easeOutCubic(safeRamp(frame, lionsF - 8, lionsF + 16, 0, 1));
  const barLeopP = easeOutCubic(safeRamp(frame, leopardsF - 8, leopardsF + 16, 0, 1));
  const barSharkP = easeOutCubic(safeRamp(frame, sharksF - 12, sharksF + 14, 0, 1));

  const l5KillsA = safeWin(frame, b5Start + 4, fiveHundredF + 8, lionsF - 10, lionsF);
  const l5CompA = safeWin(frame, lionsF - 8, lionsF + 6, b5End - 6, b5End);

  // ---- Beat 6: Thumbnail Callback & Closing Paradox ----
  const b6Prog = safeRamp(frame, b6Start, b6End, 0, 1);
  const l6WeirdA = safeWin(frame, b6Start + 4, weirdestF + 6, eatYouF - 14, eatYouF - 4);
  const l6EatA = safeWin(frame, eatYouF - 8, eatYouF + 4, meetNightF - 12, meetNightF - 2);
  const l6MeetA = safeWin(frame, meetNightF - 6, meetNightF + 8, b6End - 2, b6End + 2);

  return (
    <div style={{ position: "relative", width: 1920, height: 1080, overflow: "hidden", backgroundColor: SC.bg0 }}>
      <BiomeCanvas biome="jungle-night" seed={2} rayStrength={0.75} />

      {/* BEAT 1: 11:00 PM Bush Trail & Flat Glass River */}
      <StageBeat frame={frame} from={b1Start} to={b1End} fade={10}>
        <StoryPlate
          src="hippoatnight/media/ch0-bush-trail-river.jpg"
          progress={b1Prog}
          zoomFrom={1.0}
          zoomTo={1.2}
          panXFrom={-10}
          panXTo={10}
          tintOpacity={0.14}
        />
        <svg
          width={1920}
          height={1080}
          viewBox="0 0 1920 1080"
          style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
        >
          {/* Floating savanna night dust motes */}
          {[0, 1, 2, 3, 4, 5].map((i) => {
            const dx = (380 + i * 240 + frame * 0.45) % 1840;
            const dy = 290 + (i % 3) * 145 + Math.sin(frame * 0.04 + i) * 16;
            return <circle key={i} cx={dx} cy={dy} r={2.2} fill={SC.bone} fillOpacity={0.22} />;
          })}

          {/* Faint scanning beam shimmer across right water */}
          {waterSweepA > 0.02 && (
            <ellipse
              cx={1340 + Math.sin(frame * 0.07) * 90}
              cy={670}
              rx={180}
              ry={26}
              fill={SC.amber}
              fillOpacity={waterSweepA * 0.14}
              stroke={SC.teal}
              strokeOpacity={waterSweepA * 0.35}
              strokeWidth={1.8}
            />
          )}
        </svg>

        {l1TimeA > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: l1TimeA, pointerEvents: "none" }}>
            <MinimalLabel text="11:00 PM ON THE TRAIL" color={SC.bone} x={960} y={68} size={56} delay={0} />
          </div>
        )}
        {l1DryA > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: l1DryA, pointerEvents: "none" }}>
            <MinimalLabel text="NO SWIMMING. DRY PATH." color={SC.teal} x={960} y={68} size={56} delay={0} />
          </div>
        )}
        {l1WatchA > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: l1WatchA, pointerEvents: "none" }}>
            <MinimalLabel text="WATCHING THE BLACK WATER" color={SC.amber} x={960} y={68} size={54} delay={0} />
          </div>
        )}
        {l1FlatA > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: l1FlatA, pointerEvents: "none" }}>
            <MinimalLabel text="FLAT BLACK GLASS" color={SC.slate} x={960} y={68} size={56} delay={0} />
          </div>
        )}
      </StageBeat>

      {/* BEAT 2: Tall Grass Rustle 50 Feet Behind You */}
      <StageBeat frame={frame} from={b2Start} to={b2End} fade={8}>
        <StoryPlate
          src="hippoatnight/media/ch0-tall-grass-rustle.jpg"
          progress={b2Prog}
          zoomFrom={1.05}
          zoomTo={1.22}
          tintOpacity={0.14}
        />
        <svg
          width={1920}
          height={1080}
          viewBox="0 0 1920 1080"
          style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
        >
          {/* Expanding crimson acoustic waves radiating from hidden grass silhouette */}
          {soundWaveA > 0.02 &&
            [0, 1, 2].map((idx) => {
              const ph = (soundWavePhase + idx * 0.33) % 1;
              return (
                <circle
                  key={idx}
                  cx={grassSrcPt[0]}
                  cy={grassSrcPt[1]}
                  r={(55 + 210 * ph) * b2Scale}
                  fill="none"
                  stroke={SC.crimson}
                  strokeOpacity={soundWaveA * (1 - ph) * 0.72}
                  strokeWidth={3.5}
                />
              );
            })}
        </svg>

        {l2BehindA > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: l2BehindA, pointerEvents: "none" }}>
            <MinimalLabel text="50 FEET BEHIND YOU" color={SC.crimson} x={960} y={68} size={56} delay={0} />
          </div>
        )}
        {l2TearA > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: l2TearA, pointerEvents: "none" }}>
            <MinimalLabel text="WET TEARING SOUND" color={SC.amber} x={960} y={68} size={56} delay={0} />
          </div>
        )}
        {l2RipA > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: l2RipA, pointerEvents: "none" }}>
            <MinimalLabel text="RIPPING THROUGH BRUSH" color={SC.crimson} x={960} y={68} size={56} delay={0} />
          </div>
        )}
      </StageBeat>

      {/* BEAT 3A: Wall of Muscle + Tiny Ears Flicking */}
      <StageBeat frame={frame} from={b3aStart} to={b3aEnd} fade={8}>
        <StoryPlate
          src="hippoatnight/media/ch0-wall-of-muscle.jpg"
          progress={b3aProg}
          zoomFrom={1.08}
          zoomTo={1.24}
          panXFrom={-6}
          panXTo={8}
          tintOpacity={0.14}
        />
        <svg
          width={1920}
          height={1080}
          viewBox="0 0 1920 1080"
          style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
        >
          {/* Ear-flick highlight rings locked cleanly to both small round ears */}
          {earPulseA > 0.02 &&
            [earLPt, earRPt].map((pt, idx) => (
              <g key={idx} opacity={earPulseA}>
                <circle
                  cx={pt[0]}
                  cy={pt[1]}
                  r={26 * earOsc * b3aScale}
                  fill="none"
                  stroke={SC.amber}
                  strokeWidth={3}
                  strokeDasharray="10 7"
                  style={{ filter: svgGlow(SC.amber, 6) }}
                />
              </g>
            ))}
        </svg>

        {l3aWallA > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: l3aWallA, pointerEvents: "none" }}>
            <MinimalLabel text="WALL OF MUSCLE" color={SC.bone} x={960} y={64} size={58} delay={0} />
          </div>
        )}
        {l3aTonsA > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: l3aTonsA, pointerEvents: "none" }}>
            <MinimalLabel text="TWO TONS OF BONE" color={SC.amber} x={960} y={64} size={56} delay={0} />
          </div>
        )}
        {l3aEarsA > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: l3aEarsA, pointerEvents: "none" }}>
            <MinimalLabel text="TINY EARS FLICKING" color={SC.crimson} x={960} y={64} size={58} delay={0} />
          </div>
        )}
      </StageBeat>

      {/* BEAT 3B: Tactical Top-Down Map - Trapped Between Hippo & River */}
      <StageBeat frame={frame} from={b3bStart} to={b3bEnd} fade={8}>
        <svg
          width={1920}
          height={1080}
          viewBox="0 0 1920 1080"
          style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
        >
          <defs>
            <linearGradient id="h0_grass_zone" gradientUnits="userSpaceOnUse" x1={0} y1={0} x2={440} y2={0}>
              <stop offset="0%" stopColor="#14291d" stopOpacity={0.95} />
              <stop offset="100%" stopColor="#1c3827" stopOpacity={0.45} />
            </linearGradient>
            <linearGradient id="h0_river_zone" gradientUnits="userSpaceOnUse" x1={1460} y1={0} x2={1920} y2={0}>
              <stop offset="0%" stopColor="#0b3044" stopOpacity={0.62} />
              <stop offset="100%" stopColor="#072233" stopOpacity={0.95} />
            </linearGradient>
          </defs>

          {/* Left Tall Grass zone */}
          <rect x={0} y={200} width={420} height={720} fill="url(#h0_grass_zone)" />
          <line x1={420} y1={200} x2={420} y2={920} stroke={SC.emerald} strokeOpacity={0.45} strokeWidth={2.5} />
          <text x={210} y={260} textAnchor="middle" fontFamily={MONO} fontSize={22} fontWeight={800} letterSpacing={2} fill={SC.emerald}>
            TALL GRASS
          </text>

          {/* Dirt trail lane */}
          <rect x={420} y={200} width={1040} height={720} fill="rgba(255, 170, 34, 0.04)" />
          <line x1={920} y1={220} x2={920} y2={900} stroke="rgba(226, 232, 240, 0.16)" strokeWidth={2} strokeDasharray="12 10" />

          {/* Right Black River zone */}
          <rect x={1460} y={200} width={460} height={720} fill="url(#h0_river_zone)" />
          <line x1={1460} y1={200} x2={1460} y2={920} stroke={SC.teal} strokeOpacity={0.65} strokeWidth={3} />
          <text x={1690} y={260} textAnchor="middle" fontFamily={MONO} fontSize={22} fontWeight={800} letterSpacing={2} fill={SC.teal}>
            RIVER
          </text>

          {/* Shortest straight-line charge arrow driving from Hippo through YOU to River */}
          {trapArrowP > 0.02 && (
            <g>
              <line
                x1={320}
                y1={560}
                x2={320 + 1210 * trapArrowP}
                y2={560}
                stroke={SC.crimson}
                strokeWidth={11}
                strokeLinecap="round"
                style={{ filter: svgGlow(SC.crimson, 9) }}
              />
              {trapArrowP > 0.12 && (
                <polygon
                  points={`${320 + 1210 * trapArrowP + 18},560 ${320 + 1210 * trapArrowP - 22},538 ${320 + 1210 * trapArrowP - 22},582`}
                  fill={SC.crimson}
                  style={{ filter: svgGlow(SC.crimson, 8) }}
                />
              )}
            </g>
          )}

          {/* Hippo dot */}
          <circle cx={320} cy={560} r={26} fill={SC.crimson} style={{ filter: svgGlow(SC.crimson, 10) }} />
          <rect x={175} y={612} width={290} height={52} rx={10} fill="rgba(16, 8, 12, 0.9)" stroke={SC.crimson} strokeWidth={2} />
          <text x={320} y={646} textAnchor="middle" fontFamily={MONO} fontSize={21} fontWeight={800} fill={SC.crimson}>
            2-TON HIPPO
          </text>

          {/* YOU dot on trail */}
          <circle cx={920} cy={560} r={20} fill={SC.amber} style={{ filter: svgGlow(SC.amber, 10) }} />
          <circle cx={920} cy={560} r={34} fill="none" stroke={SC.amber} strokeOpacity={0.55} strokeWidth={2.5} />
          <rect x={800} y={454} width={240} height={50} rx={10} fill="rgba(8, 12, 18, 0.9)" stroke={SC.amber} strokeWidth={2} />
          <text x={920} y={487} textAnchor="middle" fontFamily={MONO} fontSize={22} fontWeight={800} fill={SC.amber}>
            YOU
          </text>
        </svg>

        {l3bColdA > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: l3bColdA, pointerEvents: "none" }}>
            <MinimalLabel text="COLD REALIZATION" color={SC.amber} x={960} y={70} size={56} delay={0} />
          </div>
        )}
        {l3bBlockA > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: l3bBlockA, pointerEvents: "none" }}>
            <MinimalLabel text="BLOCKING THE RIVER EXIT" color={SC.crimson} x={960} y={70} size={56} delay={0} />
          </div>
        )}
      </StageBeat>

      {/* BEAT 4: Sunlit Zoo Pond Cartoon Myth + Crimson X Slash */}
      <StageBeat frame={frame} from={b4Start} to={b4End} fade={8}>
        <StoryPlate
          src="hippoatnight/media/ch0-pond-illusion.jpg"
          progress={b4Prog}
          zoomFrom={1.0}
          zoomTo={1.18}
          tintOpacity={0.16}
        />
        <svg
          width={1920}
          height={1080}
          viewBox="0 0 1920 1080"
          style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
        >
          <defs>
            <linearGradient id="h0_pond_top_scrim" gradientUnits="userSpaceOnUse" x1={0} y1={0} x2={0} y2={230}>
              <stop offset="0%" stopColor="#05080c" stopOpacity={0.86} />
              <stop offset="100%" stopColor="#05080c" stopOpacity={0} />
            </linearGradient>
          </defs>
          <rect x={0} y={0} width={1920} height={230} fill="url(#h0_pond_top_scrim)" />

          {b4SlashP > 0.02 && (
            <g opacity={0.88}>
              <line
                x1={480}
                y1={270}
                x2={480 + 960 * b4SlashP}
                y2={270 + 560 * b4SlashP}
                stroke={SC.crimson}
                strokeWidth={14}
                strokeLinecap="round"
                style={{ filter: svgGlow(SC.crimson, 8) }}
              />
              <line
                x1={1440}
                y1={270}
                x2={1440 - 960 * b4SlashP}
                y2={270 + 560 * b4SlashP}
                stroke={SC.crimson}
                strokeWidth={14}
                strokeLinecap="round"
                style={{ filter: svgGlow(SC.crimson, 8) }}
              />
            </g>
          )}
        </svg>

        {l4SleepA > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: l4SleepA, pointerEvents: "none" }}>
            <MinimalLabel text="THE SLEEPY CARTOON" color={SC.bone} x={960} y={68} size={56} delay={0} />
          </div>
        )}
        {l4PlantA > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: l4PlantA, pointerEvents: "none" }}>
            <MinimalLabel text="CHUBBY PLANT-EATER?" color={SC.amber} x={960} y={68} size={58} delay={0} />
          </div>
        )}
      </StageBeat>

      {/* BEAT 5: Annual Fatalities Comparison Bars */}
      <StageBeat frame={frame} from={b5Start} to={b5End} fade={8}>
        <svg
          width={1920}
          height={1080}
          viewBox="0 0 1920 1080"
          style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
        >
          <defs>
            <linearGradient id="h0_hippo_bar" gradientUnits="userSpaceOnUse" x1={460} y1={0} x2={1380} y2={0}>
              <stop offset="0%" stopColor="#9d1b28" />
              <stop offset="100%" stopColor={SC.crimson} />
            </linearGradient>
            <linearGradient id="h0_amber_bar" gradientUnits="userSpaceOnUse" x1={460} y1={0} x2={840} y2={0}>
              <stop offset="0%" stopColor="#b06b26" />
              <stop offset="100%" stopColor={SC.amber} />
            </linearGradient>
          </defs>

          {/* Baseline vertical rule */}
          <line x1={460} y1={250} x2={460} y2={840} stroke="rgba(226, 232, 240, 0.28)" strokeWidth={2.5} />

          {/* Row 1: HIPPOS (~500/yr) */}
          <g opacity={clamp01(barHippoP * 3)}>
            {/* Pure SVG hippo profile silhouette */}
            <path
              d="M 150,334 C 150,312 172,300 198,300 L 214,300 L 222,292 L 226,304 C 234,308 238,318 236,332 L 234,344 L 220,344 L 220,334 L 204,334 L 204,344 L 166,344 L 166,334 Z"
              fill={SC.crimson}
            />
            <text x={432} y={332} textAnchor="end" fontFamily={MONO} fontSize={28} fontWeight={800} fill={SC.bone}>
              HIPPOS
            </text>
            <rect x={460} y={292} width={Math.max(4, 920 * barHippoP)} height={58} rx={10} fill="url(#h0_hippo_bar)" style={{ filter: svgGlow(SC.crimson, 8) }} />
            {barHippoP > 0.35 && (
              <g transform={`translate(${460 + 920 * barHippoP + 26}, 294)`} opacity={clamp01((barHippoP - 0.35) * 3)}>
                <rect x={0} y={0} width={270} height={54} rx={12} fill="rgba(16, 8, 12, 0.9)" stroke={SC.crimson} strokeWidth={2} />
                <text x={135} y={36} textAnchor="middle" fontFamily={MONO} fontSize={24} fontWeight={800} fill={SC.crimson}>
                  ~500 / YR
                </text>
              </g>
            )}
          </g>

          {/* Row 2: LIONS */}
          <g opacity={clamp01(barLionP * 3)}>
            {/* Pure SVG lion mane badge silhouette */}
            <circle cx={194} cy={472} r={22} fill="none" stroke={SC.amber} strokeWidth={4} />
            <circle cx={194} cy={472} r={11} fill={SC.amber} />
            <text x={432} y={482} textAnchor="end" fontFamily={MONO} fontSize={28} fontWeight={800} fill={SC.bone}>
              LIONS
            </text>
            <rect x={460} y={442} width={Math.max(4, 300 * barLionP)} height={56} rx={10} fill="url(#h0_amber_bar)" />
            {barLionP > 0.4 && (
              <text x={460 + 300 * barLionP + 26} y={479} fontFamily={MONO} fontSize={24} fontWeight={800} fill={SC.amber}>
                ~100-200 / YR
              </text>
            )}
          </g>

          {/* Row 3: LEOPARDS */}
          <g opacity={clamp01(barLeopP * 3)}>
            {/* Pure SVG feline pointed ears silhouette */}
            <path d="M 176,632 L 180,608 L 194,616 L 208,608 L 212,632 Z" fill={SC.amber} fillOpacity={0.85} />
            <text x={432} y={632} textAnchor="end" fontFamily={MONO} fontSize={28} fontWeight={800} fill={SC.bone}>
              LEOPARDS
            </text>
            <rect x={460} y={592} width={Math.max(4, 120 * barLeopP)} height={56} rx={10} fill="url(#h0_amber_bar)" fillOpacity={0.82} />
            {barLeopP > 0.4 && (
              <text x={460 + 120 * barLeopP + 26} y={629} fontFamily={MONO} fontSize={24} fontWeight={800} fill={SC.amber}>
                ~20-30 / YR
              </text>
            )}
          </g>

          {/* Row 4: GREAT WHITE SHARKS */}
          <g opacity={clamp01(barSharkP * 3)}>
            {/* Pure SVG shark dorsal fin */}
            <path d="M 172,786 Q 188,754 202,750 Q 198,772 214,786 Z" fill={SC.teal} />
            <text x={432} y={782} textAnchor="end" fontFamily={MONO} fontSize={26} fontWeight={800} fill={SC.teal}>
              SHARKS
            </text>
            <rect x={460} y={742} width={Math.max(4, 42 * barSharkP)} height={56} rx={10} fill={SC.teal} />
            {barSharkP > 0.4 && (
              <text x={460 + 42 * barSharkP + 26} y={779} fontFamily={MONO} fontSize={24} fontWeight={800} fill={SC.teal}>
                {"< 10 / YR"}
              </text>
            )}
          </g>
        </svg>

        {l5KillsA > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: l5KillsA, pointerEvents: "none" }}>
            <MinimalLabel text="500 DEATHS EVERY YEAR" color={SC.crimson} x={960} y={68} size={58} delay={0} />
          </div>
        )}
        {l5CompA > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: l5CompA, pointerEvents: "none" }}>
            <MinimalLabel text="MORE THAN LIONS OR SHARKS" color={SC.amber} x={960} y={68} size={54} delay={0} />
          </div>
        )}
      </StageBeat>

      {/* BEAT 6: Weirdest Part & Episode Hook */}
      <StageBeat frame={frame} from={b6Start} to={b6End} fade={8}>
        <StoryPlate
          src="hippoatnight/media/ch0-night-stalker.jpg"
          progress={b6Prog}
          zoomFrom={1.06}
          zoomTo={1.22}
          tintOpacity={0.14}
        />

        {l6WeirdA > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: l6WeirdA, pointerEvents: "none" }}>
            <MinimalLabel text="THE WEIRDEST PART?" color={SC.amber} x={960} y={68} size={56} delay={0} />
          </div>
        )}
        {l6EatA > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: l6EatA, pointerEvents: "none" }}>
            <MinimalLabel text="IT WON'T EVEN EAT YOU" color={SC.crimson} x={960} y={68} size={56} delay={0} />
          </div>
        )}
        {l6MeetA > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: l6MeetA, pointerEvents: "none" }}>
            <MinimalLabel text="NEVER MEET ONE AT NIGHT" color={SC.bone} x={960} y={68} size={56} delay={0} />
          </div>
        )}
      </StageBeat>
    </div>
  );
};
