import React from "react";
import { useCurrentFrame } from "remotion";
import { BiomeCanvas } from "../StoryKit/BiomeCanvas";
import { MinimalLabel } from "../StoryKit/RetentionUI";
import { StageBeat, StoryPlate } from "../StoryKit/StoryPlate";
import { MONO, SC, clamp01, easeInOutCubic, easeOutCubic, fadeWindow, ramp, svgGlow } from "../StoryKit/theme";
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

const SvgCheckMark: React.FC<{ x: number; y: number; size?: number; color?: string }> = ({
  x,
  y,
  size = 18,
  color = SC.emerald,
}) => {
  const h = size * 0.5;
  return (
    <path
      d={`M ${x - h},${y + 1} L ${x - h * 0.25},${y + h * 0.75} L ${x + h},${y - h * 0.65}`}
      fill="none"
      stroke={color}
      strokeWidth={4}
      strokeLinecap="round"
      strokeLinejoin="round"
      style={{ filter: svgGlow(color, 5) }}
    />
  );
};

const SvgCrossMark: React.FC<{ x: number; y: number; size?: number; color?: string }> = ({
  x,
  y,
  size = 18,
  color = SC.crimson,
}) => {
  const h = size * 0.5;
  return (
    <path
      d={`M ${x - h},${y - h} L ${x + h},${y + h} M ${x + h},${y - h} L ${x - h},${y + h}`}
      fill="none"
      stroke={color}
      strokeWidth={4.5}
      strokeLinecap="round"
      style={{ filter: svgGlow(color, 5) }}
    />
  );
};

export const Chapter5SurvivalProtocol: React.FC = () => {
  const frame = useCurrentFrame();
  const cue = makeStoryCue(WORDS, TIMINGS, "ch5");

  // Synchronized word-level cues (all verified against words.json ch === "ch5")
  const elevenNightF = cue("eleven at night");
  const earsFlickF = cue("ears start flicking fast");
  const whatDoF = cue("What would you actually do");

  const firstSprintF = cue("First, you could sprint");
  const badCallF = cue("Bad call");
  const airborne4F = cue("all four feet airborne");
  const escapeLaneF = cue("own escape lane");

  const secondWaterF = cue("Second, you could jump");
  const livingRoomF = cue("stepping straight into its living");
  const swim3kmF = cue("swimming at three kilometers");
  const underBoatF = cue("right underneath your boat");

  const thirdStandF = cue("Third, you could stand");
  const blackBearsF = cue("black bears");
  const challengingF = cue("challenging him");
  const mouth150F = cue("one-hundred-fifty-degree mouth");
  const finalWarnF = cue("final warning before");
  const playDeadF = cue("playing dead");
  const crushesF = cue("crushes and slashes threats");

  const verdictF = cue("honest verdict");
  const beforeDarkF = cue("before you ever step");
  const afterSunsetF = cue("worn hippo paths after sunset");
  const betweenWaterF = cue("between a grazing hippo");

  const startsChargingF = cue("If one starts charging");
  const sidewaysF = cue("sharply sideways off");
  const solidCoverF = cue("solid cover between");
  const treeTrunkF = cue("thick tree trunk");
  const concreteWallF = cue("concrete wall");
  const termiteMoundF = cue("dense termite mound");
  const climbTreeF = cue("sturdy tree");
  const cannotClimbF = cue("cannot climb and hate");

  const onWaterF = cue("And on water");
  const wideSpaceF = cue("give pods wide");
  const earsWarnF = cue("see ears flicking");
  const nostrilsF = cue("nostrils flaring");
  const giantYawnF = cue("giant yawn");
  const backOutF = cue("back out immediately");

  // Strict monotonic Beat 1..7 boundaries
  const b1Start = 0;
  const b1End = Math.max(240, firstSprintF - 10);

  const b2Start = Math.max(b1Start + 20, b1End - 8);
  const b2End = Math.max(b2Start + 40, secondWaterF - 12);

  const b3Start = Math.max(b2Start + 20, b2End - 8);
  const b3End = Math.max(b3Start + 40, thirdStandF - 12);

  const b4Start = Math.max(b3Start + 20, b3End - 8);
  const b4End = Math.max(b4Start + 40, verdictF - 12);

  const b5Start = Math.max(b4Start + 20, b4End - 8);
  const b5End = Math.max(b5Start + 40, startsChargingF - 12);

  const b6Start = Math.max(b5Start + 20, b5End - 8);
  const b6End = Math.max(b6Start + 40, onWaterF - 12);

  const b7Start = Math.max(b6Start + 20, b6End - 8);
  const b7End = Math.max(b7Start + 40, cue.len);

  // ---- Beat 1: 11 PM Bush Trail Callback ----
  const b1Prog = safeRamp(frame, b1Start, b1End, 0, 1);
  const trailBadgeP = easeOutCubic(safeRamp(frame, 8, elevenNightF + 12, 0, 1));
  const earWarnP = easeOutCubic(safeRamp(frame, earsFlickF - 10, earsFlickF + 16, 0, 1));
  const radarSweep = (Math.max(0, frame - b1Start) * 0.05) % 1;

  const l1BackA = safeWin(frame, 8, Math.max(26, elevenNightF + 4), earsFlickF - 10, earsFlickF);
  const l1EarsA = safeWin(frame, earsFlickF - 8, earsFlickF + 8, whatDoF - 10, whatDoF);
  const l1WhatA = safeWin(frame, whatDoF - 8, whatDoF + 8, b1End - 6, b1End);

  // ---- Beat 2: Mistake 01 (Sprint Straight Down Trail) ----
  const sprintBadgeP = easeOutCubic(safeRamp(frame, b2Start + 4, badCallF - 4, 0, 1));
  const badX_P = easeOutCubic(safeRamp(frame, badCallF - 6, badCallF + 12, 0, 1));
  const laneWarnP = easeOutCubic(safeRamp(frame, escapeLaneF - 14, b2End - 10, 0, 1));
  const chaseT = clamp01(safeRamp(frame, firstSprintF, b2End - 12, 0, 1));
  const humanX = 680 + 520 * easeInOutCubic(chaseT);
  const hippoChX = 240 + 910 * easeInOutCubic(clamp01((chaseT - 0.12) / 0.88));

  const l2SprA = safeWin(frame, b2Start + 4, firstSprintF + 10, badCallF - 10, badCallF);
  const l2BadA = safeWin(frame, badCallF - 8, airborne4F + 8, escapeLaneF - 12, escapeLaneF);
  const l2EscA = safeWin(frame, escapeLaneF - 10, escapeLaneF + 8, b2End - 6, b2End);

  // ---- Beat 3: Mistake 02 (Jump Into River) ----
  const waterX_P = easeOutCubic(safeRamp(frame, livingRoomF - 8, swim3kmF - 4, 0, 1));
  const strikeUpP = easeOutCubic(safeRamp(frame, swim3kmF - 8, underBoatF + 16, 0, 1));

  const l3JmpA = safeWin(frame, b3Start + 4, secondWaterF + 10, livingRoomF - 10, livingRoomF);
  const l3LivA = safeWin(frame, livingRoomF - 8, livingRoomF + 8, swim3kmF - 10, swim3kmF);
  const l3SwmA = safeWin(frame, swim3kmF - 8, underBoatF + 8, b3End - 6, b3End);

  // ---- Beat 4: Mistakes 03 & 04 (Shout + Play Dead) ----
  const b4Prog = safeRamp(frame, b4Start, b4End, 0, 1);
  const shoutCardP = easeOutCubic(safeRamp(frame, thirdStandF - 8, thirdStandF + 14, 0, 1));
  const bearRowP = easeOutCubic(safeRamp(frame, blackBearsF - 8, blackBearsF + 12, 0, 1));
  const challRowP = easeOutCubic(safeRamp(frame, challengingF - 8, challengingF + 12, 0, 1));
  const rightYawnP = easeOutCubic(safeRamp(frame, mouth150F - 10, finalWarnF + 8, 0, 1));
  const deadRowP = easeOutCubic(safeRamp(frame, playDeadF - 10, crushesF + 14, 0, 1));

  const l4ShA = safeWin(frame, b4Start + 4, thirdStandF + 10, challengingF - 10, challengingF);
  const l4ChA = safeWin(frame, challengingF - 8, challengingF + 8, mouth150F - 10, mouth150F);
  const l4YwA = safeWin(frame, mouth150F - 8, finalWarnF + 8, playDeadF - 10, playDeadF);
  const l4PdA = safeWin(frame, playDeadF - 8, crushesF + 8, b4End - 6, b4End);

  // ---- Beat 5: Honest Verdict Prevention Rules ----
  const rule1P = easeOutCubic(safeRamp(frame, beforeDarkF - 10, afterSunsetF + 12, 0, 1));
  const rule2P = easeOutCubic(safeRamp(frame, betweenWaterF - 12, b5End - 12, 0, 1));

  const l5VerA = safeWin(frame, b5Start + 4, verdictF + 8, afterSunsetF - 10, afterSunsetF);
  const l5SunA = safeWin(frame, afterSunsetF - 8, afterSunsetF + 8, betweenWaterF - 10, betweenWaterF);
  const l5BetA = safeWin(frame, betweenWaterF - 8, betweenWaterF + 8, b5End - 6, b5End);

  // ---- Beat 6: Break Sharply Sideways & Solid Cover ----
  const b6Prog = safeRamp(frame, b6Start, b6End, 0, 1);
  const sidePillP = easeOutCubic(safeRamp(frame, sidewaysF - 10, sidewaysF + 14, 0, 1));
  const coverBoxP = easeOutCubic(safeRamp(frame, solidCoverF - 10, treeTrunkF + 10, 0, 1));
  const rTreeP = easeOutCubic(safeRamp(frame, treeTrunkF - 6, treeTrunkF + 10, 0, 1));
  const rWallP = easeOutCubic(safeRamp(frame, concreteWallF - 6, concreteWallF + 10, 0, 1));
  const rMoundP = easeOutCubic(safeRamp(frame, termiteMoundF - 6, termiteMoundF + 10, 0, 1));
  const rClimbP = easeOutCubic(safeRamp(frame, climbTreeF - 6, cannotClimbF + 12, 0, 1));

  const l6NoStrA = safeWin(frame, b6Start + 4, startsChargingF + 8, sidewaysF - 10, sidewaysF);
  const l6SideA = safeWin(frame, sidewaysF - 8, sidewaysF + 8, solidCoverF - 10, solidCoverF);
  const l6CovA = safeWin(frame, solidCoverF - 8, termiteMoundF + 8, cannotClimbF - 10, cannotClimbF);
  const l6CntA = safeWin(frame, cannotClimbF - 8, cannotClimbF + 8, b6End - 6, b6End);

  // ---- Beat 7: River Pod Warning Signs & Back Out ----
  const b7Prog = safeRamp(frame, b7Start, b7End, 0, 1);
  const wEarsP = easeOutCubic(safeRamp(frame, earsWarnF - 8, earsWarnF + 10, 0, 1));
  const wNosP = easeOutCubic(safeRamp(frame, nostrilsF - 8, nostrilsF + 10, 0, 1));
  const wYawnP = easeOutCubic(safeRamp(frame, giantYawnF - 8, giantYawnF + 10, 0, 1));
  const backPillP = easeOutCubic(safeRamp(frame, backOutF - 10, b7End - 12, 0, 1));

  const l7SpaceA = safeWin(frame, b7Start + 4, wideSpaceF + 8, earsWarnF - 10, earsWarnF);
  const l7SignsA = safeWin(frame, earsWarnF - 8, giantYawnF + 8, backOutF - 10, backOutF);
  const l7BackA = safeWin(frame, backOutF - 8, b7End - 18, b7End - 2, b7End + 2);

  return (
    <div style={{ position: "relative", width: 1920, height: 1080, overflow: "hidden", backgroundColor: SC.bg0 }}>
      <BiomeCanvas biome="jungle-night" seed={55} rayStrength={0.62} />

      {/* BEAT 1: 11 PM Bush Trail Callback */}
      <StageBeat frame={frame} from={b1Start} to={b1End} fade={8}>
        <StoryPlate
          src="hippoatnight/media/ch0-wall-of-muscle.jpg"
          progress={b1Prog}
          zoomFrom={1.04}
          zoomTo={1.15}
          tintOpacity={0.14}
        />
        <svg
          width={1920}
          height={1080}
          viewBox="0 0 1920 1080"
          style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
        >
          {trailBadgeP > 0.02 && (
            <g opacity={trailBadgeP}>
              <rect x={75} y={160} width={420} height={56} rx={12} fill="rgba(16, 12, 8, 0.9)" stroke={SC.amber} strokeWidth={2} />
              <text x={285} y={196} textAnchor="middle" fontFamily={MONO} fontSize={21} fontWeight={800} fill={SC.amber}>
                11:00 PM - BUSH TRAIL
              </text>
            </g>
          )}
          {earWarnP > 0.02 && (
            <g opacity={earWarnP}>
              <circle
                cx={825}
                cy={362}
                r={24 + radarSweep * 32}
                fill="none"
                stroke={SC.crimson}
                strokeWidth={2.5}
                opacity={1 - radarSweep}
              />
              <circle
                cx={1095}
                cy={358}
                r={24 + radarSweep * 32}
                fill="none"
                stroke={SC.crimson}
                strokeWidth={2.5}
                opacity={1 - radarSweep}
              />
              <rect x={1405} y={160} width={440} height={56} rx={12} fill="rgba(22, 8, 12, 0.92)" stroke={SC.crimson} strokeWidth={2.5} />
              <text x={1625} y={196} textAnchor="middle" fontFamily={MONO} fontSize={21} fontWeight={800} fill={SC.crimson}>
                EARS FLICKING FAST
              </text>
            </g>
          )}
        </svg>

        {l1BackA > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: l1BackA, pointerEvents: "none" }}>
            <MinimalLabel text="BACK ON THE 11 PM TRAIL" color={SC.amber} x={960} y={54} size={56} delay={0} />
          </div>
        )}
        {l1EarsA > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: l1EarsA, pointerEvents: "none" }}>
            <MinimalLabel text="EARS FLICKING FAST" color={SC.crimson} x={960} y={54} size={58} delay={0} />
          </div>
        )}
        {l1WhatA > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: l1WhatA, pointerEvents: "none" }}>
            <MinimalLabel text="WHAT WOULD YOU DO?" color={SC.bone} x={960} y={54} size={58} delay={0} />
          </div>
        )}
      </StageBeat>

      {/* BEAT 2: Mistake 01 - Sprint Straight Down Trail */}
      <StageBeat frame={frame} from={b2Start} to={b2End} fade={8}>
        <BiomeCanvas biome="jungle-night" seed={105} rayStrength={0.62} />
        <svg
          width={1920}
          height={1080}
          viewBox="0 0 1920 1080"
          style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
        >
          {/* Top Mistake Header + Cross */}
          {sprintBadgeP > 0.02 && (
            <g opacity={sprintBadgeP}>
              <rect x={710} y={168} width={500} height={58} rx={12} fill="rgba(22, 8, 12, 0.92)" stroke={SC.crimson} strokeWidth={2.5} />
              <text x={960} y={205} textAnchor="middle" fontFamily={MONO} fontSize={21} fontWeight={800} fill={SC.crimson}>
                MISTAKE 01: SPRINT STRAIGHT
              </text>
            </g>
          )}

          {/* River Zone Right */}
          <rect x={1445} y={280} width={380} height={540} rx={18} fill="rgba(6, 22, 32, 0.85)" stroke={SC.teal} strokeWidth={2} />
          <text x={1635} y={562} textAnchor="middle" fontFamily={MONO} fontSize={28} fontWeight={800} fill={SC.teal}>
            RIVER
          </text>

          {/* Trail Corridor */}
          <rect x={135} y={485} width={1310} height={130} rx={12} fill="rgba(16, 14, 12, 0.88)" stroke="rgba(139, 160, 180, 0.25)" strokeWidth={2} />
          <line x1={155} y1={550} x2={1425} y2={550} stroke="rgba(255, 170, 34, 0.3)" strokeWidth={3} strokeDasharray="14 12" />

          {/* Moving Human vs Faster Hippo */}
          <circle cx={humanX} cy={550} r={18} fill={SC.bone} />
          <text x={humanX} y={660} textAnchor="middle" fontFamily={MONO} fontSize={19} fontWeight={800} fill={SC.bone}>
            YOU (~22 KM/H)
          </text>

          <circle cx={hippoChX} cy={550} r={28} fill={SC.crimson} style={{ filter: svgGlow(SC.crimson, 8) }} />
          <text x={hippoChX} y={445} textAnchor="middle" fontFamily={MONO} fontSize={19} fontWeight={800} fill={SC.crimson}>
            HIPPO (30 KM/H)
          </text>

          {badX_P > 0.02 && (
            <g opacity={badX_P}>
              <SvgCrossMark x={1355} y={550} size={58} color={SC.crimson} />
            </g>
          )}

          {laneWarnP > 0.02 && (
            <g opacity={laneWarnP}>
              <rect x={735} y={760} width={450} height={58} rx={12} fill="rgba(24, 8, 12, 0.94)" stroke={SC.crimson} strokeWidth={2.5} />
              <text x={960} y={797} textAnchor="middle" fontFamily={MONO} fontSize={21} fontWeight={800} fill={SC.crimson}>
                TRAPPED IN ESCAPE LANE
              </text>
            </g>
          )}
        </svg>

        {l2SprA > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: l2SprA, pointerEvents: "none" }}>
            <MinimalLabel text="INSTINCT 1: SPRINT AWAY" color={SC.bone} x={960} y={54} size={56} delay={0} />
          </div>
        )}
        {l2BadA > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: l2BadA, pointerEvents: "none" }}>
            <MinimalLabel text="BAD CALL: 30 KM/H AIRBORNE" color={SC.crimson} x={960} y={54} size={54} delay={0} />
          </div>
        )}
        {l2EscA > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: l2EscA, pointerEvents: "none" }}>
            <MinimalLabel text="INSIDE ITS ESCAPE LANE" color={SC.crimson} x={960} y={54} size={56} delay={0} />
          </div>
        )}
      </StageBeat>

      {/* BEAT 3: Mistake 02 - Jump Into Water */}
      <StageBeat frame={frame} from={b3Start} to={b3End} fade={8}>
        <BiomeCanvas biome="deep-ocean" seed={75} rayStrength={0.55} />
        <svg
          width={1920}
          height={1080}
          viewBox="0 0 1920 1080"
          style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
        >
          <defs>
            <linearGradient id="h5_water_cross" gradientUnits="userSpaceOnUse" x1={0} y1={340} x2={0} y2={840}>
              <stop offset="0%" stopColor="rgba(46, 196, 182, 0.16)" />
              <stop offset="100%" stopColor="rgba(5, 11, 18, 0.9)" />
            </linearGradient>
          </defs>

          <rect x={170} y={340} width={1580} height={510} rx={18} fill="url(#h5_water_cross)" stroke="rgba(46, 196, 182, 0.28)" strokeWidth={2} />
          <path
            d={`M 170,340 Q 565,${340 + Math.sin(frame * 0.09) * 10} 960,340 T 1750,340`}
            fill="none"
            stroke={SC.teal}
            strokeWidth={4}
            style={{ filter: svgGlow(SC.teal, 5) }}
          />

          {/* Top-center Swimmer Badge + X */}
          <rect x={760} y={248} width={400} height={56} rx={12} fill="rgba(16, 12, 16, 0.9)" stroke={SC.slate} strokeWidth={2} />
          <text x={960} y={284} textAnchor="middle" fontFamily={MONO} fontSize={21} fontWeight={800} fill={SC.bone}>
            HUMAN SWIM: 3 KM/H
          </text>
          {waterX_P > 0.02 && <SvgCrossMark x={960} y={340} size={46} color={SC.crimson} />}

          {/* Submerged Riverbed Bull Bounding Upward */}
          <line x1={210} y1={795} x2={1710} y2={795} stroke="rgba(255, 170, 34, 0.35)" strokeWidth={3} strokeDasharray="10 8" />
          {strikeUpP > 0.02 && (
            <g opacity={strikeUpP}>
              <path
                d={`M 620,765 Q 840,${620 - 150 * strikeUpP} 960,${415 + (1 - strikeUpP) * 280}`}
                fill="none"
                stroke={SC.crimson}
                strokeWidth={6}
                strokeDasharray="12 8"
                style={{ filter: svgGlow(SC.crimson, 7) }}
              />
              <circle cx={620} cy={765} r={22} fill={SC.crimson} style={{ filter: svgGlow(SC.crimson, 8) }} />
              <rect x={735} y={712} width={450} height={56} rx={12} fill="rgba(22, 8, 12, 0.94)" stroke={SC.crimson} strokeWidth={2.5} />
              <text x={960} y={748} textAnchor="middle" fontFamily={MONO} fontSize={21} fontWeight={800} fill={SC.crimson}>
                TERRITORIAL BULL BELOW
              </text>
            </g>
          )}
        </svg>

        {l3JmpA > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: l3JmpA, pointerEvents: "none" }}>
            <MinimalLabel text="INSTINCT 2: JUMP IN WATER" color={SC.teal} x={960} y={54} size={56} delay={0} />
          </div>
        )}
        {l3LivA > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: l3LivA, pointerEvents: "none" }}>
            <MinimalLabel text="STEPPING INTO ITS LIVING ROOM" color={SC.crimson} x={960} y={54} size={52} delay={0} />
          </div>
        )}
        {l3SwmA > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: l3SwmA, pointerEvents: "none" }}>
            <MinimalLabel text="3 KM/H VS RIVERBED BULL" color={SC.crimson} x={960} y={54} size={56} delay={0} />
          </div>
        )}
      </StageBeat>

      {/* BEAT 4: Mistakes 03 & 04 - Wave/Shout & Play Dead */}
      <StageBeat frame={frame} from={b4Start} to={b4End} fade={8}>
        <StoryPlate
          src="hippoatnight/media/ch5-warning-yawn-charge.jpg"
          progress={b4Prog}
          zoomFrom={1.04}
          zoomTo={1.17}
          tintOpacity={0.14}
        />
        <svg
          width={1920}
          height={1080}
          viewBox="0 0 1920 1080"
          style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
        >
          {/* Left Outer Third: Mistake 03 (Wave & Shout) */}
          {shoutCardP > 0.02 && (
            <g opacity={shoutCardP}>
              <rect x={60} y={240} width={420} height={310} rx={16} fill="rgba(16, 8, 12, 0.92)" stroke={SC.crimson} strokeWidth={2.5} />
              <text x={95} y={304} fontFamily={MONO} fontSize={21} fontWeight={800} fill={SC.crimson}>
                MISTAKE 03: SHOUT
              </text>
              <SvgCrossMark x={425} y={296} size={22} color={SC.crimson} />
              <line x1={92} y1={330} x2={448} y2={330} stroke="rgba(230, 57, 70, 0.25)" strokeWidth={1.5} />
              <text x={95} y={400} fontFamily={MONO} fontSize={21} fontWeight={800} fill={SC.slate} opacity={bearRowP}>
                BLACK BEAR TACTIC FAILS
              </text>
              <text x={95} y={480} fontFamily={MONO} fontSize={21} fontWeight={800} fill={SC.crimson} opacity={challRowP}>
                READ AS A CHALLENGE
              </text>
            </g>
          )}

          {/* Right Outer Third: 150-Deg Warning Yawn + Mistake 04 (Play Dead) */}
          {rightYawnP > 0.02 && (
            <g opacity={rightYawnP}>
              <rect x={1440} y={240} width={420} height={360} rx={16} fill="rgba(16, 8, 12, 0.92)" stroke={SC.amber} strokeWidth={2.5} />
              <text x={1650} y={304} textAnchor="middle" fontFamily={MONO} fontSize={21} fontWeight={800} fill={SC.amber}>
                150 DEG WARNING YAWN
              </text>
              <text x={1650} y={356} textAnchor="middle" fontFamily={MONO} fontSize={18} fontWeight={800} fill={SC.bone}>
                FINAL PRE-CHARGE SIGN
              </text>
              <line x1={1472} y1={392} x2={1828} y2={392} stroke="rgba(255, 170, 34, 0.25)" strokeWidth={1.5} />
              {deadRowP > 0.02 && (
                <g opacity={deadRowP}>
                  <text x={1475} y={462} fontFamily={MONO} fontSize={21} fontWeight={800} fill={SC.crimson}>
                    MISTAKE 04: PLAY DEAD
                  </text>
                  <SvgCrossMark x={1815} y={454} size={22} color={SC.crimson} />
                  <text x={1650} y={534} textAnchor="middle" fontFamily={MONO} fontSize={20} fontWeight={800} fill={SC.bone}>
                    CRUSHES & SLASHES
                  </text>
                </g>
              )}
            </g>
          )}
        </svg>

        {l4ShA > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: l4ShA, pointerEvents: "none" }}>
            <MinimalLabel text="INSTINCT 3: WAVE & SHOUT" color={SC.amber} x={960} y={54} size={56} delay={0} />
          </div>
        )}
        {l4ChA > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: l4ChA, pointerEvents: "none" }}>
            <MinimalLabel text="READ AS A CHALLENGE" color={SC.crimson} x={960} y={54} size={58} delay={0} />
          </div>
        )}
        {l4YwA > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: l4YwA, pointerEvents: "none" }}>
            <MinimalLabel text="NOT A SLEEPY YAWN" color={SC.amber} x={960} y={54} size={58} delay={0} />
          </div>
        )}
        {l4PdA > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: l4PdA, pointerEvents: "none" }}>
            <MinimalLabel text="PLAYING DEAD FAILS" color={SC.crimson} x={960} y={54} size={58} delay={0} />
          </div>
        )}
      </StageBeat>

      {/* BEAT 5: Honest Verdict - Prevention Rules */}
      <StageBeat frame={frame} from={b5Start} to={b5End} fade={8}>
        <BiomeCanvas biome="jungle-night" seed={115} rayStrength={0.62} />
        <svg
          width={1920}
          height={1080}
          viewBox="0 0 1920 1080"
          style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
        >
          {[
            {
              x: 125,
              tag: "PROTOCOL 01",
              big1: "OFF PATHS",
              big2: "AFTER SUNSET",
              sub: "AVOID RIVERBANKS & HIPPO TRAILS IN DARK",
              p: rule1P,
            },
            {
              x: 1005,
              tag: "PROTOCOL 02",
              big1: "NEVER BLOCK",
              big2: "THE WATER",
              sub: "ALWAYS LEAVE THE RIVER EXIT OPEN",
              p: rule2P,
            },
          ].map((c) => (
            <g key={c.tag} opacity={0.18 + 0.82 * c.p}>
              <rect x={c.x} y={230} width={790} height={625} rx={20} fill="rgba(6, 18, 14, 0.92)" stroke={SC.emerald} strokeWidth={2.5} />
              <circle cx={c.x + 88} cy={312} r={28} fill="rgba(56, 217, 150, 0.16)" stroke={SC.emerald} strokeWidth={2.5} />
              <SvgCheckMark x={c.x + 88} y={312} size={24} color={SC.emerald} />
              <text x={c.x + 140} y={322} fontFamily={MONO} fontSize={22} fontWeight={800} fill={SC.emerald} letterSpacing={2}>
                {c.tag}
              </text>
              <line x1={c.x + 52} y1={370} x2={c.x + 738} y2={370} stroke="rgba(56, 217, 150, 0.25)" strokeWidth={2} />
              <text x={c.x + 395} y={492} textAnchor="middle" fontFamily={MONO} fontSize={54} fontWeight={800} fill={SC.bone}>
                {c.big1}
              </text>
              <text x={c.x + 395} y={566} textAnchor="middle" fontFamily={MONO} fontSize={54} fontWeight={800} fill={SC.emerald}>
                {c.big2}
              </text>
              <text x={c.x + 395} y={716} textAnchor="middle" fontFamily={MONO} fontSize={21} fontWeight={800} fill={SC.slate}>
                {c.sub}
              </text>
            </g>
          ))}
        </svg>

        {l5VerA > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: l5VerA, pointerEvents: "none" }}>
            <MinimalLabel text="THE HONEST VERDICT" color={SC.emerald} x={960} y={54} size={58} delay={0} />
          </div>
        )}
        {l5SunA > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: l5SunA, pointerEvents: "none" }}>
            <MinimalLabel text="OFF RIVER PATHS AT NIGHT" color={SC.emerald} x={960} y={54} size={56} delay={0} />
          </div>
        )}
        {l5BetA > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: l5BetA, pointerEvents: "none" }}>
            <MinimalLabel text="NEVER BLOCK THE WATER" color={SC.emerald} x={960} y={54} size={58} delay={0} />
          </div>
        )}
      </StageBeat>

      {/* BEAT 6: Break Sharply Sideways & Solid Cover */}
      <StageBeat frame={frame} from={b6Start} to={b6End} fade={8}>
        <StoryPlate
          src="hippoatnight/media/ch5-sideways-cover-escape.jpg"
          progress={b6Prog}
          zoomFrom={1.04}
          zoomTo={1.15}
          tintOpacity={0.14}
        />
        <svg
          width={1920}
          height={1080}
          viewBox="0 0 1920 1080"
          style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
        >
          {sidePillP > 0.02 && (
            <g opacity={sidePillP}>
              <rect x={70} y={154} width={440} height={60} rx={12} fill="rgba(6, 18, 14, 0.92)" stroke={SC.emerald} strokeWidth={2.5} />
              <path
                d="M 105,198 L 105,174 L 132,174 M 122,165 L 132,174 L 122,183"
                fill="none"
                stroke={SC.emerald}
                strokeWidth={3.5}
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <text x={312} y={192} textAnchor="middle" fontFamily={MONO} fontSize={21} fontWeight={800} fill={SC.emerald}>
                BREAK 90 DEG SIDEWAYS
              </text>
            </g>
          )}

          {coverBoxP > 0.02 && (
            <g opacity={coverBoxP}>
              <rect x={1385} y={145} width={470} height={365} rx={16} fill="rgba(6, 18, 14, 0.92)" stroke={SC.emerald} strokeWidth={2.5} />
              <text x={1418} y={196} fontFamily={MONO} fontSize={20} fontWeight={800} fill={SC.amber} letterSpacing={1.8}>
                SOLID COVER OPTIONS
              </text>
              <line x1={1415} y1={216} x2={1825} y2={216} stroke="rgba(56, 217, 150, 0.25)" strokeWidth={1.5} />

              {[
                { label: "THICK TREE TRUNK", y: 266, p: rTreeP },
                { label: "CONCRETE WALL", y: 326, p: rWallP },
                { label: "DENSE TERMITE MOUND", y: 386, p: rMoundP },
                { label: "CLIMB STURDY TREE", y: 446, p: rClimbP },
              ].map((row) => (
                <g key={row.label} opacity={0.18 + 0.82 * row.p}>
                  <SvgCheckMark x={1435} y={row.y - 7} size={17} color={SC.emerald} />
                  <text x={1470} y={row.y} fontFamily={MONO} fontSize={20} fontWeight={800} fill={SC.bone}>
                    {row.label}
                  </text>
                </g>
              ))}
              <text x={1620} y={492} textAnchor="middle" fontFamily={MONO} fontSize={17} fontWeight={800} fill={SC.emerald} opacity={rClimbP}>
                HIPPOS CANNOT CLIMB
              </text>
            </g>
          )}
        </svg>

        {l6NoStrA > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: l6NoStrA, pointerEvents: "none" }}>
            <MinimalLabel text="DO NOT RUN STRAIGHT" color={SC.crimson} x={960} y={54} size={58} delay={0} />
          </div>
        )}
        {l6SideA > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: l6SideA, pointerEvents: "none" }}>
            <MinimalLabel text="BREAK SHARPLY SIDEWAYS" color={SC.emerald} x={960} y={54} size={56} delay={0} />
          </div>
        )}
        {l6CovA > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: l6CovA, pointerEvents: "none" }}>
            <MinimalLabel text="PUT SOLID COVER BETWEEN" color={SC.emerald} x={960} y={54} size={54} delay={0} />
          </div>
        )}
        {l6CntA > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: l6CntA, pointerEvents: "none" }}>
            <MinimalLabel text="THEY CANNOT CLIMB" color={SC.emerald} x={960} y={54} size={58} delay={0} />
          </div>
        )}
      </StageBeat>

      {/* BEAT 7: River Pod Warning Signs & Back Out */}
      <StageBeat frame={frame} from={b7Start} to={b7End} fade={8}>
        <StoryPlate
          src="hippoatnight/media/ch5-river-pod-warning.jpg"
          progress={b7Prog}
          zoomFrom={1.14}
          zoomTo={1.03}
          tintOpacity={0.14}
        />
        <svg
          width={1920}
          height={1080}
          viewBox="0 0 1920 1080"
          style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
        >
          {backPillP > 0.02 && (
            <g opacity={backPillP}>
              <rect x={1395} y={160} width={455} height={58} rx={12} fill="rgba(6, 18, 14, 0.92)" stroke={SC.emerald} strokeWidth={2.5} />
              <text x={1622} y={197} textAnchor="middle" fontFamily={MONO} fontSize={21} fontWeight={800} fill={SC.emerald}>
                BACK OUT IMMEDIATELY
              </text>
            </g>
          )}

          {/* Bottom-right river water warning pills (clear of canoe bow on lower-left) */}
          {[
            { label: "1. EARS FLICKING", x: 615, w: 345, p: wEarsP },
            { label: "2. NOSTRILS FLARING", x: 990, w: 385, p: wNosP },
            { label: "3. GIANT YAWN", x: 1405, w: 320, p: wYawnP },
          ].map((pill) =>
            pill.p > 0.02 ? (
              <g key={pill.label} opacity={pill.p}>
                <rect x={pill.x} y={910} width={pill.w} height={54} rx={12} fill="rgba(18, 10, 12, 0.92)" stroke={SC.amber} strokeWidth={2} />
                <text x={pill.x + pill.w * 0.5} y={945} textAnchor="middle" fontFamily={MONO} fontSize={19} fontWeight={800} fill={SC.amber}>
                  {pill.label}
                </text>
              </g>
            ) : null,
          )}
        </svg>

        {l7SpaceA > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: l7SpaceA, pointerEvents: "none" }}>
            <MinimalLabel text="GIVE PODS WIDE SPACE" color={SC.teal} x={960} y={54} size={56} delay={0} />
          </div>
        )}
        {l7SignsA > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: l7SignsA, pointerEvents: "none" }}>
            <MinimalLabel text="3 FINAL WARNING SIGNS" color={SC.amber} x={960} y={54} size={56} delay={0} />
          </div>
        )}
        {l7BackA > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: l7BackA, pointerEvents: "none" }}>
            <MinimalLabel text="BACK OUT IMMEDIATELY" color={SC.emerald} x={960} y={54} size={58} delay={0} />
          </div>
        )}
      </StageBeat>
    </div>
  );
};
