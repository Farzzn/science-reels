import React from "react";
import { useCurrentFrame } from "remotion";
import { BiomeCanvas } from "../StoryKit/BiomeCanvas";
import { MinimalLabel } from "../StoryKit/RetentionUI";
import { StageBeat, StoryPlate } from "../StoryKit/StoryPlate";
import {
  MONO,
  SC,
  clamp01,
  easeInOutCubic,
  easeOutCubic,
  fadeWindow,
  ramp,
  svgGlow,
} from "../StoryKit/theme";
import { makeStoryCue } from "../StoryKit/timing";
import { TIMINGS, WORDS } from "./data";

const safeWin = (f: number, a0: number, a1: number, b0: number, b1: number): number => {
  const s0 = a0;
  const s1 = Math.max(s0 + 1, a1);
  const e0 = Math.max(s1 + 1, b0);
  const e1 = Math.max(e0 + 1, b1);
  return fadeWindow(f, s0, s1, e0, e1);
};

const safeRamp = (f: number, a: number, b: number, v0: number, v1: number): number =>
  ramp(f, a, Math.max(a + 1, b), v0, v1);

export const Chapter3NightRulesFlip: React.FC = () => {
  const frame = useCurrentFrame();
  const cue = makeStoryCue(WORDS, TIMINGS, "ch3");

  // Verified synchronized ch3 word cues
  const bouldersF = cue("lazy gray boulders");
  const sunF = cue("Because of the sun");
  const noHairF = cue("almost no hair");
  const noSweatF = cue("zero true sweat glands");
  const cracksF = cue("cracks their skin fast");
  const hours16F = cue("sixteen hours a day");

  const sweatBloodF = cue("hippos sweat blood");
  const chemists2004F = cue("two thousand four");
  const notBloodF = cue("blood at all");
  const clearF = cue("completely clear");
  const crimsonF = cue("turns bright crimson");
  const rustyF = cue("finally rusty brown");
  const uvF = cue("built-in UV sunscreen");
  const antibioticF = cue("potent antibiotic armor");

  const sunDropsF = cue("sun drops below");
  const flipsF = cue("entire riverbank flips");
  const heaveF = cue("hippos heave themselves");
  const kilometersF = cue("several kilometers inland");
  const hippoPathsF = cue("called hippo paths");

  const fiveSixF = cue("five to six hours");
  const kg40F = cue("twenty-five to forty kilograms");
  const lbs88F = cue("eighty-eight pounds");

  const brainRunsF = cue("brain runs on one");
  const deepWaterF = cue("Deep water equals safety");
  const startlesF = cue("If anything startles");
  const flashlightF = cue("flashlight beam");
  const footstepsF = cue("footsteps");
  const figureOutF = cue("stop to figure out");
  const straightLineF = cue("shortest straight line");

  const bulldozesF = cue("bulldozes straight through");
  const fatalF = cue("almost every fatal encounter");
  const dryGroundF = cue("walking safely on dry ground");
  const emergencyExitF = cue("emergency exit");

  // Strict monotonic Beat 1..6 boundaries
  const b1Start = 0;
  const b1End = Math.max(240, sweatBloodF - 14);

  const b2Start = Math.max(b1Start + 20, b1End - 8);
  const b2End = Math.max(b2Start + 40, sunDropsF - 12);

  const b3Start = Math.max(b2Start + 20, b2End - 8);
  const b3End = Math.max(b3Start + 40, fiveSixF - 12);

  const b4Start = Math.max(b3Start + 20, b3End - 8);
  const b4End = Math.max(b4Start + 40, brainRunsF - 10);

  const b5Start = Math.max(b4Start + 20, b4End - 8);
  const b5End = Math.max(b5Start + 40, bulldozesF - 14);

  const b6Start = Math.max(b5Start + 20, b5End - 8);
  const b6End = Math.max(b6Start + 40, cue.len);

  // ---- Beat 1: Sunbaked Lagoon & 16 Hours Submerged ----
  const b1Prog = safeRamp(frame, b1Start, b1End, 0, 1);
  const heatCardP = easeOutCubic(safeRamp(frame, sunF - 8, noHairF + 12, 0, 1));
  const noHairX = easeOutCubic(safeRamp(frame, noHairF - 4, noHairF + 14, 0, 1));
  const noSweatX = easeOutCubic(safeRamp(frame, noSweatF - 4, noSweatF + 14, 0, 1));
  const clock16P = easeOutCubic(safeRamp(frame, cracksF, hours16F + 26, 0, 1));
  const clockRad = 82;
  const clockCirc = 2 * Math.PI * clockRad;

  const l1BouldA = safeWin(frame, 8, Math.max(28, bouldersF + 6), sunF - 10, sunF);
  const l1HeatA = safeWin(frame, sunF - 8, noSweatF + 8, cracksF - 10, cracksF);
  const l1HrsA = safeWin(frame, cracksF - 8, hours16F + 8, b1End - 6, b1End);

  // ---- Beat 2: 2004 Hipposudoric / Norhipposudoric Crimson Shield ----
  const b2Prog = safeRamp(frame, b2Start, b2End, 0, 1);
  const notBloodBadgeP = easeOutCubic(safeRamp(frame, chemists2004F - 8, notBloodF + 14, 0, 1));
  const stageClearP = easeOutCubic(safeRamp(frame, clearF - 8, clearF + 12, 0, 1));
  const stageCrimP = easeOutCubic(safeRamp(frame, crimsonF - 8, crimsonF + 12, 0, 1));
  const stageRustP = easeOutCubic(safeRamp(frame, rustyF - 8, rustyF + 14, 0, 1));
  const uvShieldP = easeOutCubic(safeRamp(frame, uvF - 10, uvF + 20, 0, 1));
  const abShieldP = easeOutCubic(safeRamp(frame, antibioticF - 10, b2End - 18, 0, 1));
  const shieldPulse = (Math.sin(Math.max(0, frame - b2Start) * 0.14) + 1) * 0.5;

  const l2SweatA = safeWin(frame, b2Start + 4, sweatBloodF + 8, chemists2004F - 10, chemists2004F);
  const l2NotA = safeWin(frame, chemists2004F - 8, notBloodF + 6, clearF - 10, clearF);
  const l2OxA = safeWin(frame, clearF - 8, rustyF + 8, uvF - 10, uvF);
  const l2UvA = safeWin(frame, uvF - 8, uvF + 8, antibioticF - 10, antibioticF);
  const l2AbA = safeWin(frame, antibioticF - 8, antibioticF + 8, b2End - 6, b2End);

  // ---- Beat 3: Sunset Flip & Hippo Paths ----
  const b3Prog = safeRamp(frame, b3Start, b3End, 0, 1);
  const flipWashP = easeInOutCubic(safeRamp(frame, sunDropsF - 8, flipsF + 16, 0, 1));
  const flipBadgeP = easeOutCubic(safeRamp(frame, flipsF - 10, heaveF + 8, 0, 1));
  const trailDrawP = easeOutCubic(safeRamp(frame, kilometersF - 10, hippoPathsF + 18, 0, 1));

  const l3FlipA = safeWin(frame, b3Start + 4, flipsF + 8, heaveF - 10, heaveF);
  const l3InlandA = safeWin(frame, heaveF - 8, kilometersF + 8, hippoPathsF - 10, hippoPathsF);
  const l3PathA = safeWin(frame, hippoPathsF - 8, hippoPathsF + 8, b3End - 6, b3End);

  // ---- Beat 4: 5-6 Hours Night Foraging -> 25-40 kg / 88 lbs ----
  const clock56P = easeOutCubic(safeRamp(frame, b4Start + 6, fiveSixF + 26, 0, 1));
  const forageBarP = easeOutCubic(safeRamp(frame, kg40F - 12, kg40F + 24, 0, 1));
  const lbsPillP = easeOutCubic(safeRamp(frame, lbs88F - 10, b4End - 14, 0, 1));
  const darkClockR = 122;
  const darkClockC = 2 * Math.PI * darkClockR;

  const l4HrsA = safeWin(frame, b4Start + 4, fiveSixF + 8, kg40F - 10, kg40F);
  const l4KgA = safeWin(frame, kg40F - 8, kg40F + 8, lbs88F - 10, lbs88F);
  const l4LbsA = safeWin(frame, lbs88F - 8, lbs88F + 8, b4End - 6, b4End);

  // ---- Beat 5: Night Bush-Trail Radar ("Deep Water Equals Safety") ----
  const deepWaterP = easeOutCubic(safeRamp(frame, deepWaterF - 12, startlesF - 6, 0, 1));
  const trigFlashP = easeOutCubic(safeRamp(frame, flashlightF - 8, flashlightF + 10, 0, 1));
  const trigFootP = easeOutCubic(safeRamp(frame, footstepsF - 8, footstepsF + 10, 0, 1));
  const trigHeadP = easeOutCubic(safeRamp(frame, footstepsF + 20, figureOutF - 8, 0, 1));
  const vectorArrowP = easeOutCubic(safeRamp(frame, straightLineF - 10, b5End - 12, 0, 1));
  const radarPulse = (Math.max(0, frame - b5Start) * 0.045) % 1;

  const l5BrainA = safeWin(frame, b5Start + 4, brainRunsF + 8, deepWaterF - 10, deepWaterF);
  const l5SafeA = safeWin(frame, deepWaterF - 8, deepWaterF + 8, startlesF - 10, startlesF);
  const l5TrigA = safeWin(frame, startlesF - 8, footstepsF + 8, figureOutF - 10, figureOutF);
  const l5LineA = safeWin(frame, figureOutF - 8, straightLineF + 10, b5End - 6, b5End);

  // ---- Beat 6: Bulldozing Emergency Exit ----
  const b6Prog = safeRamp(frame, b6Start, b6End, 0, 1);
  const bullShakeP = easeOutCubic(safeRamp(frame, b6Start + 4, fatalF - 10, 0, 1));
  const rumbleX = Math.sin(Math.max(0, frame - b6Start) * 0.9) * 5 * bullShakeP;
  const chevPulse = (Math.sin(Math.max(0, frame - b6Start) * 0.18) + 1) * 0.5;
  const exitBadgeP = easeOutCubic(safeRamp(frame, dryGroundF + 6, emergencyExitF + 14, 0, 1));

  const l6BullA = safeWin(frame, b6Start + 4, bulldozesF + 8, fatalF - 10, fatalF);
  const l6FatalA = safeWin(frame, fatalF - 8, fatalF + 8, dryGroundF - 10, dryGroundF);
  const l6DryA = safeWin(frame, dryGroundF - 8, dryGroundF + 8, emergencyExitF - 10, emergencyExitF);
  const l6ExitA = safeWin(frame, emergencyExitF - 8, b6End - 18, b6End - 2, b6End + 2);

  return (
    <div style={{ position: "relative", width: 1920, height: 1080, overflow: "hidden", backgroundColor: SC.bg0 }}>
      <BiomeCanvas biome="jungle-night" seed={34} rayStrength={0.62} />

      {/* BEAT 1: Sunbaked Lagoon & 16 Hours Submerged */}
      <StageBeat frame={frame} from={b1Start} to={b1End} fade={8}>
        <StoryPlate
          src="hippoatnight/media/ch3-sunbaked-lagoon.jpg"
          progress={b1Prog}
          zoomFrom={1.04}
          zoomTo={1.16}
          panYFrom={-10}
          panYTo={14}
          tintOpacity={0.14}
        />
        <svg
          width={1920}
          height={1080}
          viewBox="0 0 1920 1080"
          style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
        >
          {/* Upper-left Heat Defense Check Card */}
          {heatCardP > 0.02 && (
            <g transform={`translate(${75 - (1 - heatCardP) * 28}, 168)`} opacity={heatCardP}>
              <rect
                x={0}
                y={0}
                width={410}
                height={235}
                rx={16}
                fill="rgba(16, 12, 8, 0.88)"
                stroke="rgba(255, 170, 34, 0.35)"
                strokeWidth={2}
              />
              <text x={32} y={48} fontFamily={MONO} fontSize={19} fontWeight={800} fill={SC.amber} letterSpacing={2}>
                HEAT DEFENSE
              </text>
              <line x1={28} y1={66} x2={382} y2={66} stroke="rgba(255, 170, 34, 0.24)" strokeWidth={1.5} />

              {[
                { label: "HAIR", y: 128, xp: noHairX },
                { label: "SWEAT GLANDS", y: 196, xp: noSweatX },
              ].map((row) => (
                <g key={row.label}>
                  <text
                    x={34}
                    y={row.y}
                    fontFamily={MONO}
                    fontSize={24}
                    fontWeight={800}
                    fill={row.xp > 0.2 ? SC.slate : SC.bone}
                    opacity={row.xp > 0.2 ? 0.65 : 1}
                  >
                    {row.label}
                  </text>
                  {row.xp > 0.02 && (
                    <path
                      d={`M 332,${row.y - 22} L 364,${row.y + 10} M 364,${row.y - 22} L 332,${row.y + 10}`}
                      stroke={SC.crimson}
                      strokeWidth={5}
                      strokeLinecap="round"
                      opacity={row.xp}
                      style={{ filter: svgGlow(SC.crimson, 6) }}
                    />
                  )}
                </g>
              ))}
            </g>
          )}

          {/* Upper-right 24-Hour Dial -> 16 HRS / DAY */}
          {clock16P > 0.02 && (
            <g opacity={clamp01(clock16P * 3)}>
              <circle
                cx={1635}
                cy={255}
                r={clockRad}
                fill="rgba(8, 16, 24, 0.88)"
                stroke="rgba(46, 196, 182, 0.25)"
                strokeWidth={10}
              />
              <circle
                cx={1635}
                cy={255}
                r={clockRad}
                fill="none"
                stroke={SC.amber}
                strokeWidth={10}
                strokeDasharray={clockCirc}
                strokeDashoffset={clockCirc * (1 - (16 / 24) * clock16P)}
                strokeLinecap="round"
                transform="rotate(-90 1635 255)"
                style={{ filter: svgGlow(SC.amber, 6) }}
              />
              <text x={1635} y={266} textAnchor="middle" fontFamily={MONO} fontSize={30} fontWeight={800} fill={SC.bone}>
                {`${Math.round(16 * clock16P)} HRS`}
              </text>
              <rect
                x={1415}
                y={365}
                width={440}
                height={54}
                rx={12}
                fill="rgba(16, 12, 8, 0.9)"
                stroke={SC.amber}
                strokeWidth={2}
              />
              <text x={1635} y={400} textAnchor="middle" fontFamily={MONO} fontSize={21} fontWeight={800} fill={SC.amber}>
                16 HRS / DAY SUBMERGED
              </text>
            </g>
          )}
        </svg>

        {l1BouldA > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: l1BouldA, pointerEvents: "none" }}>
            <MinimalLabel text="LAZY GRAY BOULDERS?" color={SC.bone} x={960} y={54} size={56} delay={0} />
          </div>
        )}
        {l1HeatA > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: l1HeatA, pointerEvents: "none" }}>
            <MinimalLabel text="ZERO SWEAT GLANDS" color={SC.crimson} x={960} y={54} size={58} delay={0} />
          </div>
        )}
        {l1HrsA > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: l1HrsA, pointerEvents: "none" }}>
            <MinimalLabel text="16 HOURS SUBMERGED" color={SC.amber} x={960} y={54} size={58} delay={0} />
          </div>
        )}
      </StageBeat>

      {/* BEAT 2: 2004 Hipposudoric / Norhipposudoric Acid Shield */}
      <StageBeat frame={frame} from={b2Start} to={b2End} fade={8}>
        <StoryPlate
          src="hippoatnight/media/ch3-blood-sweat-macro.jpg"
          progress={b2Prog}
          zoomFrom={1.04}
          zoomTo={1.15}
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
          {/* Top 2004 Chemistry Proof Badge */}
          {notBloodBadgeP > 0.02 && (
            <g opacity={notBloodBadgeP}>
              <rect
                x={1200}
                y={166}
                width={440}
                height={56}
                rx={12}
                fill="rgba(16, 12, 8, 0.9)"
                stroke={SC.amber}
                strokeWidth={2}
              />
              <text x={1420} y={202} textAnchor="middle" fontFamily={MONO} fontSize={21} fontWeight={800} fill={SC.amber}>
                2004: NOT BLOOD AT ALL
              </text>
            </g>
          )}

          {/* 3-Stage Oxidation Row across clean right charcoal space */}
          <g transform="translate(0, 278)">
            <g opacity={0.25 + 0.75 * stageClearP}>
              <rect x={995} y={0} width={200} height={124} rx={14} fill="rgba(10, 18, 26, 0.9)" stroke={SC.bone} strokeWidth={2} />
              <circle cx={1095} cy={42} r={18} fill="rgba(240, 236, 226, 0.25)" stroke={SC.bone} strokeWidth={2.5} />
              <text x={1095} y={96} textAnchor="middle" fontFamily={MONO} fontSize={20} fontWeight={800} fill={SC.bone}>
                CLEAR
              </text>
            </g>

            {/* Arrow 1 */}
            <path
              d="M 1207,62 L 1244,62 M 1232,52 L 1244,62 L 1232,72"
              fill="none"
              stroke={SC.slate}
              strokeWidth={3.5}
              strokeLinecap="round"
              strokeLinejoin="round"
              opacity={0.35 + 0.65 * stageCrimP}
            />

            <g opacity={0.25 + 0.75 * stageCrimP}>
              <rect x={1256} y={0} width={250} height={124} rx={14} fill="rgba(22, 8, 12, 0.9)" stroke={SC.crimson} strokeWidth={2.5} />
              <circle
                cx={1381}
                cy={40}
                r={18}
                fill={SC.crimson}
                style={{ filter: stageCrimP > 0.5 ? svgGlow(SC.crimson, 6) : undefined }}
              />
              <text x={1381} y={84} textAnchor="middle" fontFamily={MONO} fontSize={19} fontWeight={800} fill={SC.crimson}>
                CRIMSON
              </text>
              <text x={1381} y={108} textAnchor="middle" fontFamily={MONO} fontSize={13} fontWeight={700} fill={SC.slate}>
                HIPPOSUDORIC
              </text>
            </g>

            {/* Arrow 2 */}
            <path
              d="M 1518,62 L 1555,62 M 1543,52 L 1555,62 L 1543,72"
              fill="none"
              stroke={SC.slate}
              strokeWidth={3.5}
              strokeLinecap="round"
              strokeLinejoin="round"
              opacity={0.35 + 0.65 * stageRustP}
            />

            <g opacity={0.25 + 0.75 * stageRustP}>
              <rect x={1567} y={0} width={280} height={124} rx={14} fill="rgba(18, 12, 8, 0.9)" stroke="#b45309" strokeWidth={2.5} />
              <circle cx={1707} cy={40} r={18} fill="#9a3412" stroke="#f59e0b" strokeWidth={2} />
              <text x={1707} y={84} textAnchor="middle" fontFamily={MONO} fontSize={19} fontWeight={800} fill={SC.amber}>
                RUST BROWN
              </text>
              <text x={1707} y={108} textAnchor="middle" fontFamily={MONO} fontSize={13} fontWeight={700} fill={SC.slate}>
                NORHIPPOSUDORIC
              </text>
            </g>
          </g>

          {/* Left Defensive Card: UV Sunscreen */}
          {uvShieldP > 0.02 && (
            <g opacity={uvShieldP}>
              <rect x={1000} y={482} width={410} height={338} rx={18} fill="rgba(16, 12, 8, 0.9)" stroke={SC.amber} strokeWidth={2.5} />
              <text x={1205} y={534} textAnchor="middle" fontFamily={MONO} fontSize={22} fontWeight={800} fill={SC.amber}>
                UV SUNSCREEN
              </text>
              {/* Shield dome */}
              <path
                d="M 1075,715 Q 1205,610 1335,715"
                fill="none"
                stroke={SC.amber}
                strokeWidth={8}
                strokeLinecap="round"
                style={{ filter: svgGlow(SC.amber, 4 + shieldPulse * 4) }}
              />
              {/* UV rays bouncing off dome */}
              {[1125, 1205, 1285].map((rx, idx) => (
                <g key={idx} opacity={0.6 + 0.4 * shieldPulse}>
                  <path
                    d={`M ${rx - 22},572 L ${rx},648 L ${rx + 28},588`}
                    fill="none"
                    stroke={SC.crimson}
                    strokeWidth={3.5}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </g>
              ))}
              <text x={1205} y={782} textAnchor="middle" fontFamily={MONO} fontSize={18} fontWeight={800} fill={SC.bone}>
                SOLAR UV BLOCKED
              </text>
            </g>
          )}

          {/* Right Defensive Card: Antibiotic Armor */}
          {abShieldP > 0.02 && (
            <g opacity={abShieldP}>
              <rect x={1440} y={482} width={410} height={338} rx={18} fill="rgba(6, 18, 14, 0.9)" stroke={SC.emerald} strokeWidth={2.5} />
              <text x={1645} y={534} textAnchor="middle" fontFamily={MONO} fontSize={22} fontWeight={800} fill={SC.emerald}>
                ANTIBIOTIC ARMOR
              </text>
              {/* Shield barrier line */}
              <path
                d="M 1515,715 Q 1645,610 1775,715"
                fill="none"
                stroke={SC.emerald}
                strokeWidth={8}
                strokeLinecap="round"
                style={{ filter: svgGlow(SC.emerald, 4 + shieldPulse * 4) }}
              />
              {/* Repelled bacteria spheres outside barrier */}
              {[
                { cx: 1555, cy: 600 },
                { cx: 1645, cy: 575 },
                { cx: 1735, cy: 602 },
              ].map((b, idx) => (
                <g key={idx}>
                  <circle cx={b.cx} cy={b.cy} r={11} fill="rgba(230, 57, 70, 0.35)" stroke={SC.crimson} strokeWidth={2.5} />
                  <path
                    d={`M ${b.cx - 5},${b.cy - 5} L ${b.cx + 5},${b.cy + 5} M ${b.cx + 5},${b.cy - 5} L ${b.cx - 5},${b.cy + 5}`}
                    stroke={SC.bone}
                    strokeWidth={2}
                    strokeLinecap="round"
                  />
                </g>
              ))}
              <text x={1645} y={782} textAnchor="middle" fontFamily={MONO} fontSize={18} fontWeight={800} fill={SC.emerald}>
                CUTS STAY STERILE
              </text>
            </g>
          )}
        </svg>

        {l2SweatA > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: l2SweatA, pointerEvents: "none" }}>
            <MinimalLabel text="SWEATING BLOOD?" color={SC.crimson} x={960} y={54} size={58} delay={0} />
          </div>
        )}
        {l2NotA > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: l2NotA, pointerEvents: "none" }}>
            <MinimalLabel text="2004: NOT BLOOD AT ALL" color={SC.amber} x={960} y={54} size={54} delay={0} />
          </div>
        )}
        {l2OxA > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: l2OxA, pointerEvents: "none" }}>
            <MinimalLabel text="CLEAR TO CRIMSON TO RUST" color={SC.crimson} x={960} y={54} size={54} delay={0} />
          </div>
        )}
        {l2UvA > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: l2UvA, pointerEvents: "none" }}>
            <MinimalLabel text="BUILT-IN UV SUNSCREEN" color={SC.amber} x={960} y={54} size={56} delay={0} />
          </div>
        )}
        {l2AbA > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: l2AbA, pointerEvents: "none" }}>
            <MinimalLabel text="ANTIBIOTIC MUD ARMOR" color={SC.emerald} x={960} y={54} size={56} delay={0} />
          </div>
        )}
      </StageBeat>

      {/* BEAT 3: Sunset Rules Flip & Hippo Paths */}
      <StageBeat frame={frame} from={b3Start} to={b3End} fade={8}>
        <StoryPlate
          src="hippoatnight/media/ch3-sunset-emergence.jpg"
          progress={b3Prog}
          zoomFrom={1.04}
          zoomTo={1.16}
          panYFrom={14}
          panYTo={-14}
          tintOpacity={0.14 + 0.14 * flipWashP}
        />
        <svg
          width={1920}
          height={1080}
          viewBox="0 0 1920 1080"
          style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
        >
          {/* Upper-left Flip Indicator Badge */}
          {flipBadgeP > 0.02 && (
            <g opacity={flipBadgeP}>
              <rect x={80} y={160} width={375} height={56} rx={12} fill="rgba(16, 12, 8, 0.9)" stroke={SC.amber} strokeWidth={2} />
              <text x={267} y={196} textAnchor="middle" fontFamily={MONO} fontSize={21} fontWeight={800} fill={SC.amber}>
                DAY TO NIGHT FLIP
              </text>
            </g>
          )}

          {/* Upper-right Inland Trail Vector Widget */}
          {trailDrawP > 0.02 && (
            <g opacity={trailDrawP}>
              <rect x={1330} y={145} width={510} height={154} rx={16} fill="rgba(6, 15, 24, 0.9)" stroke={SC.teal} strokeWidth={2} />
              <line
                x1={1390}
                y1={206}
                x2={1390 + 390 * trailDrawP}
                y2={206}
                stroke={SC.amber}
                strokeWidth={4}
                strokeDasharray="12 8"
                style={{ filter: svgGlow(SC.amber, 5) }}
              />
              <circle cx={1390} cy={206} r={9} fill={SC.teal} />
              <circle cx={1390 + 390 * trailDrawP} cy={206} r={9} fill={SC.amber} />
              <text x={1390} y={248} fontFamily={MONO} fontSize={17} fontWeight={800} fill={SC.teal}>
                RIVER
              </text>
              <text x={1780} y={248} textAnchor="end" fontFamily={MONO} fontSize={17} fontWeight={800} fill={SC.amber}>
                SEVERAL KM INLAND
              </text>
              <text x={1585} y={282} textAnchor="middle" fontFamily={MONO} fontSize={19} fontWeight={800} fill={SC.bone}>
                WORN HIPPO PATHS
              </text>
            </g>
          )}
        </svg>

        {l3FlipA > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: l3FlipA, pointerEvents: "none" }}>
            <MinimalLabel text="SUN DROPS. RULES FLIP." color={SC.amber} x={960} y={54} size={56} delay={0} />
          </div>
        )}
        {l3InlandA > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: l3InlandA, pointerEvents: "none" }}>
            <MinimalLabel text="KILOMETERS INLAND AT NIGHT" color={SC.bone} x={960} y={54} size={54} delay={0} />
          </div>
        )}
        {l3PathA > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: l3PathA, pointerEvents: "none" }}>
            <MinimalLabel text="WORN HIPPO PATHS" color={SC.amber} x={960} y={54} size={58} delay={0} />
          </div>
        )}
      </StageBeat>

      {/* BEAT 4: Night Grazing Telemetry (5-6 Hours -> 40 kg / 88 lbs) */}
      <StageBeat frame={frame} from={b4Start} to={b4End} fade={8}>
        <BiomeCanvas biome="jungle-night" seed={84} rayStrength={0.68} />
        <svg
          width={1920}
          height={1080}
          viewBox="0 0 1920 1080"
          style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
        >
          {/* Left Card: 5-6 Hour Nocturnal Window */}
          <rect x={135} y={220} width={740} height={660} rx={20} fill="rgba(6, 15, 22, 0.9)" stroke={SC.teal} strokeWidth={2.5} />
          <circle cx={505} cy={465} r={darkClockR} fill="rgba(5, 11, 18, 0.85)" stroke="rgba(46, 196, 182, 0.25)" strokeWidth={14} />
          <circle
            cx={505}
            cy={465}
            r={darkClockR}
            fill="none"
            stroke={SC.teal}
            strokeWidth={14}
            strokeDasharray={darkClockC}
            strokeDashoffset={darkClockC * (1 - 0.45 * clock56P)}
            strokeLinecap="round"
            transform="rotate(-90 505 465)"
            style={{ filter: svgGlow(SC.teal, 7) }}
          />
          {/* Pure-SVG crescent moon */}
          <path
            d="M 520,408 A 42,42 0 1,0 554,468 A 32,32 0 1,1 520,408 Z"
            fill={SC.amber}
            style={{ filter: svgGlow(SC.amber, 5) }}
          />
          <text x={505} y={536} textAnchor="middle" fontFamily={MONO} fontSize={22} fontWeight={800} fill={SC.bone}>
            DARK WINDOW
          </text>
          <rect x={295} y={726} width={420} height={58} rx={12} fill="rgba(6, 18, 24, 0.92)" stroke={SC.teal} strokeWidth={2} />
          <text x={505} y={763} textAnchor="middle" fontFamily={MONO} fontSize={21} fontWeight={800} fill={SC.teal}>
            5 - 6 HOURS DARKNESS
          </text>

          {/* Right Card: 25-40 KG / 88 LBS Grass Harvest */}
          <rect x={1045} y={220} width={740} height={660} rx={20} fill="rgba(8, 16, 12, 0.9)" stroke={SC.emerald} strokeWidth={2.5} />
          <text x={1415} y={358} textAnchor="middle" fontFamily={MONO} fontSize={86} fontWeight={800} fill={SC.emerald}>
            {`${Math.round(40 * forageBarP)} KG`}
          </text>
          <text x={1415} y={406} textAnchor="middle" fontFamily={MONO} fontSize={21} fontWeight={800} fill={SC.slate} letterSpacing={2}>
            25 TO 40 KG GRASS MOWED
          </text>

          <rect x={1185} y={472} width={460} height={52} rx={10} fill="rgba(16, 24, 20, 0.95)" stroke="rgba(56, 217, 150, 0.3)" strokeWidth={2} />
          <rect
            x={1191}
            y={478}
            width={Math.max(12, 448 * forageBarP)}
            height={40}
            rx={7}
            fill={SC.emerald}
            style={{ filter: svgGlow(SC.emerald, 6) }}
          />
          <text x={1415} y={580} textAnchor="middle" fontFamily={MONO} fontSize={20} fontWeight={800} fill={SC.bone}>
            1 NIGHT PER ADULT HIPPO
          </text>

          {lbsPillP > 0.02 && (
            <g opacity={lbsPillP}>
              <rect x={1205} y={726} width={420} height={58} rx={12} fill="rgba(18, 12, 8, 0.92)" stroke={SC.amber} strokeWidth={2} />
              <text x={1415} y={763} textAnchor="middle" fontFamily={MONO} fontSize={21} fontWeight={800} fill={SC.amber}>
                UP TO 88 LBS / NIGHT
              </text>
            </g>
          )}
        </svg>

        {l4HrsA > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: l4HrsA, pointerEvents: "none" }}>
            <MinimalLabel text="5 TO 6 HOURS OF DARKNESS" color={SC.teal} x={960} y={54} size={54} delay={0} />
          </div>
        )}
        {l4KgA > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: l4KgA, pointerEvents: "none" }}>
            <MinimalLabel text="25 TO 40 KG OF GRASS" color={SC.emerald} x={960} y={54} size={56} delay={0} />
          </div>
        )}
        {l4LbsA > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: l4LbsA, pointerEvents: "none" }}>
            <MinimalLabel text="88 POUNDS IN ONE NIGHT" color={SC.amber} x={960} y={54} size={56} delay={0} />
          </div>
        )}
      </StageBeat>

      {/* BEAT 5: Tactical Night Bush-Trail Radar */}
      <StageBeat frame={frame} from={b5Start} to={b5End} fade={8}>
        <BiomeCanvas biome="deep-ocean" seed={64} rayStrength={0.52} />
        <svg
          width={1920}
          height={1080}
          viewBox="0 0 1920 1080"
          style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
        >
          <defs>
            <linearGradient id="h3_river_zone" gradientUnits="userSpaceOnUse" x1={1435} y1={0} x2={1845} y2={0}>
              <stop offset="0%" stopColor="rgba(46, 196, 182, 0.28)" />
              <stop offset="100%" stopColor="rgba(5, 22, 34, 0.9)" />
            </linearGradient>
          </defs>

          {/* Right River Sanctuary Zone */}
          <rect
            x={1435}
            y={205}
            width={410}
            height={680}
            rx={18}
            fill="url(#h3_river_zone)"
            stroke={SC.teal}
            strokeWidth={deepWaterP > 0.3 ? 3 : 2}
          />
          {deepWaterP > 0.02 && (
            <g opacity={deepWaterP}>
              <rect x={1445} y={240} width={390} height={54} rx={12} fill="rgba(5, 16, 24, 0.92)" stroke={SC.teal} strokeWidth={2} />
              <text x={1640} y={275} textAnchor="middle" fontFamily={MONO} fontSize={20} fontWeight={800} fill={SC.teal}>
                DEEP WATER = SAFETY
              </text>
              {[0, 1, 2, 3].map((r) => (
                <path
                  key={r}
                  d={`M 1495,${370 + r * 115} Q 1640,${352 + r * 115 + Math.sin(frame * 0.08 + r) * 12} 1785,${370 + r * 115}`}
                  fill="none"
                  stroke={SC.teal}
                  strokeWidth={2.5}
                  opacity={0.45}
                />
              ))}
            </g>
          )}

          {/* Dirt Bush Trail Leading Back to River */}
          <rect x={115} y={500} width={1320} height={110} rx={10} fill="rgba(16, 14, 12, 0.85)" stroke="rgba(139, 160, 180, 0.28)" strokeWidth={2} />
          <line x1={135} y1={555} x2={1420} y2={555} stroke="rgba(255, 170, 34, 0.24)" strokeWidth={3} strokeDasharray="16 14" />

          {/* Startle Trigger Pills above path */}
          {[
            { label: "FLASHLIGHT BEAM", x: 120, w: 310, p: trigFlashP },
            { label: "FOOTSTEPS", x: 470, w: 240, p: trigFootP },
            { label: "CAR HEADLIGHT", x: 750, w: 290, p: trigHeadP },
          ].map((tr) =>
            tr.p > 0.02 ? (
              <g key={tr.label} opacity={tr.p}>
                <rect x={tr.x} y={235} width={tr.w} height={52} rx={12} fill="rgba(18, 12, 8, 0.92)" stroke={SC.amber} strokeWidth={2} />
                <text x={tr.x + tr.w * 0.5} y={269} textAnchor="middle" fontFamily={MONO} fontSize={19} fontWeight={800} fill={SC.amber}>
                  {tr.label}
                </text>
              </g>
            ) : null,
          )}

          {/* Beam cone from Hiker pointing toward Hippo when Flashlight triggers */}
          {trigFlashP > 0.05 && (
            <polygon
              points="895,555 340,475 340,635"
              fill="rgba(255, 220, 140, 0.14)"
              opacity={trigFlashP}
            />
          )}

          {/* Hippo Radar Blip (left) & Hiker Blip (center-middle) */}
          <circle cx={295} cy={555} r={22 + radarPulse * 36} fill="none" stroke={SC.crimson} strokeWidth={2.5} opacity={1 - radarPulse} />
          <circle cx={295} cy={555} r={24} fill={SC.crimson} style={{ filter: svgGlow(SC.crimson, 8) }} />
          <text x={295} y={655} textAnchor="middle" fontFamily={MONO} fontSize={20} fontWeight={800} fill={SC.crimson}>
            HIPPO (2,000 KG)
          </text>

          <circle cx={895} cy={555} r={20} fill={SC.amber} style={{ filter: svgGlow(SC.amber, 6) }} />
          <text x={895} y={655} textAnchor="middle" fontFamily={MONO} fontSize={20} fontWeight={800} fill={SC.bone}>
            YOU (ON TRAIL)
          </text>

          {/* Direct Straight-Line Crimson Escape Vector shooting right through YOU */}
          {vectorArrowP > 0.02 && (
            <g opacity={vectorArrowP}>
              <line
                x1={330}
                y1={555}
                x2={330 + 1075 * vectorArrowP}
                y2={555}
                stroke={SC.crimson}
                strokeWidth={8}
                style={{ filter: svgGlow(SC.crimson, 8) }}
              />
              {vectorArrowP > 0.85 && (
                <path
                  d="M 1380,530 L 1425,555 L 1380,580"
                  fill="none"
                  stroke={SC.crimson}
                  strokeWidth={8}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  style={{ filter: svgGlow(SC.crimson, 8) }}
                />
              )}
              <rect x={675} y={735} width={410} height={56} rx={12} fill="rgba(22, 8, 12, 0.94)" stroke={SC.crimson} strokeWidth={2} />
              <text x={880} y={771} textAnchor="middle" fontFamily={MONO} fontSize={21} fontWeight={800} fill={SC.crimson}>
                DIRECT ESCAPE VECTOR
              </text>
            </g>
          )}
        </svg>

        {l5BrainA > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: l5BrainA, pointerEvents: "none" }}>
            <MinimalLabel text="ONE OVERWHELMING REFLEX" color={SC.amber} x={960} y={54} size={54} delay={0} />
          </div>
        )}
        {l5SafeA > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: l5SafeA, pointerEvents: "none" }}>
            <MinimalLabel text="DEEP WATER = SAFETY" color={SC.teal} x={960} y={54} size={58} delay={0} />
          </div>
        )}
        {l5TrigA > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: l5TrigA, pointerEvents: "none" }}>
            <MinimalLabel text="ANY STARTLE TRIGGERS IT" color={SC.amber} x={960} y={54} size={54} delay={0} />
          </div>
        )}
        {l5LineA > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: l5LineA, pointerEvents: "none" }}>
            <MinimalLabel text="SHORTEST LINE TO RIVER" color={SC.crimson} x={960} y={54} size={56} delay={0} />
          </div>
        )}
      </StageBeat>

      {/* BEAT 6: Bulldozing Straight Through ("Emergency Exit") */}
      <StageBeat frame={frame} from={b6Start} to={b6End} fade={8}>
        <StoryPlate
          src="hippoatnight/media/ch3-emergency-exit-charge.jpg"
          progress={b6Prog}
          zoomFrom={1.04}
          zoomTo={1.24}
          panXFrom={rumbleX}
          panXTo={rumbleX}
          tintOpacity={0.14}
        />
        <svg
          width={1920}
          height={1080}
          viewBox="0 0 1920 1080"
          style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
        >
          {/* Pulsing Left/Right Margin Caution Chevrons pointing along charge corridor */}
          <g opacity={0.45 + 0.45 * chevPulse}>
            <path d="M 150,490 L 195,540 L 150,590" fill="none" stroke={SC.crimson} strokeWidth={7} strokeLinecap="round" strokeLinejoin="round" />
            <path d="M 205,490 L 250,540 L 205,590" fill="none" stroke={SC.crimson} strokeWidth={7} strokeLinecap="round" strokeLinejoin="round" opacity={0.6} />
            <path d="M 1770,490 L 1725,540 L 1770,590" fill="none" stroke={SC.crimson} strokeWidth={7} strokeLinecap="round" strokeLinejoin="round" />
            <path d="M 1715,490 L 1670,540 L 1715,590" fill="none" stroke={SC.crimson} strokeWidth={7} strokeLinecap="round" strokeLinejoin="round" opacity={0.6} />
          </g>

          {/* Bottom High-Contrast Exit Blockade Card */}
          {exitBadgeP > 0.02 && (
            <g opacity={exitBadgeP}>
              <rect
                x={720}
                y={916}
                width={480}
                height={58}
                rx={12}
                fill="rgba(18, 8, 10, 0.94)"
                stroke={SC.crimson}
                strokeWidth={2.5}
              />
              <text x={960} y={953} textAnchor="middle" fontFamily={MONO} fontSize={21} fontWeight={800} fill={SC.crimson}>
                EMERGENCY EXIT: BLOCKED
              </text>
            </g>
          )}
        </svg>

        {l6BullA > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: l6BullA, pointerEvents: "none" }}>
            <MinimalLabel text="BULLDOZES STRAIGHT THROUGH" color={SC.crimson} x={960} y={54} size={54} delay={0} />
          </div>
        )}
        {l6FatalA > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: l6FatalA, pointerEvents: "none" }}>
            <MinimalLabel text="FATAL ENCOUNTERS AT NIGHT" color={SC.crimson} x={960} y={54} size={54} delay={0} />
          </div>
        )}
        {l6DryA > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: l6DryA, pointerEvents: "none" }}>
            <MinimalLabel text="NOT SAFE DRY GROUND" color={SC.amber} x={960} y={54} size={56} delay={0} />
          </div>
        )}
        {l6ExitA > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: l6ExitA, pointerEvents: "none" }}>
            <MinimalLabel text="ITS EMERGENCY EXIT" color={SC.crimson} x={960} y={54} size={60} delay={0} />
          </div>
        )}
      </StageBeat>
    </div>
  );
};
