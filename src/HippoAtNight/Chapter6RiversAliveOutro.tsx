import React from "react";
import { useCurrentFrame } from "remotion";
import { BiomeCanvas } from "../StoryKit/BiomeCanvas";
import { MinimalLabel } from "../StoryKit/RetentionUI";
import { StageBeat, StoryPlate } from "../StoryKit/StoryPlate";
import { DISPLAY, MONO, SC, clamp01, easeOutCubic, fadeWindow, ramp, svgGlow } from "../StoryKit/theme";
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
      strokeWidth={4}
      strokeLinecap="round"
      style={{ filter: svgGlow(color, 5) }}
    />
  );
};

const SvgWarnTri: React.FC<{ x: number; y: number; size?: number; color?: string }> = ({
  x,
  y,
  size = 20,
  color = SC.amber,
}) => {
  const h = size * 0.55;
  return (
    <g>
      <path
        d={`M ${x},${y - h} L ${x + h * 1.1},${y + h * 0.9} L ${x - h * 1.1},${y + h * 0.9} Z`}
        fill="none"
        stroke={color}
        strokeWidth={3}
        strokeLinejoin="round"
        style={{ filter: svgGlow(color, 5) }}
      />
      <line
        x1={x}
        y1={y - h * 0.28}
        x2={x}
        y2={y + h * 0.3}
        stroke={color}
        strokeWidth={3}
        strokeLinecap="round"
      />
      <circle cx={x} cy={y + h * 0.62} r={2} fill={color} />
    </g>
  );
};

export const Chapter6RiversAliveOutro: React.FC<{ totalFrames: number }> = ({ totalFrames }) => {
  const frame = useCurrentFrame();
  const cue = makeStoryCue(WORDS, TIMINGS, "ch6");

  // Synchronized word-level cues (all verified against words.json ch === "ch6")
  const tusksF = cue("twenty-inch tusks");
  const rageF = cue("mindless rage");
  const twistF = cue("twist almost nobody expects");
  const collapseF = cue("African rivers would start");

  const mara2019F = cue("In two thousand nineteen");
  const siPumpF = cue("animal silicon pump");
  const grazeF = cue("walk inland to graze");
  const glassF = cue("particles of natural glass");
  const marchRiverF = cue("march back into the river");
  const dungF = cue("unload tons of dung");

  const pct76F = cue("seventy-six percent");
  const diatomsF = cue("algae called diatoms");
  const skeletonsF = cue("glassy skeletons");
  const fishBirdsF = cue("insects, fish, waterbirds");
  const crocsPoolF = cue("crocodiles sharing the pool");
  const unplugF = cue("unplug the conveyor belt");

  const nightPathsF = cue("brutal nighttime paths");
  const floodplainsF = cue("swamps and floodplains");
  const drySeasonsF = cue("brutal dry seasons");

  const otherWayF = cue("swinging the other way");
  const habLossF = cue("Habitat loss, shrinking rivers");
  const poachF = cue("illegal poaching for meat");
  const vulnF = cue("IUCN Vulnerable");
  const pop115F = cue("one hundred fifteen thousand");
  const pop130F = cue("one hundred thirty thousand");

  const eatGrassF = cue("animal eats grass");
  const thinWaterF = cue("one thin strip of water");
  const stayOffF = cue("Stay off the dark paths");
  const noBlockF = cue("never block the door back");
  const deadliestF = cue("deadliest plant-eater");

  const thanksF = cue("thanks for watching this one");
  const extremeEarthF = cue("extreme corner of Earth");
  const commentsF = cue("let me know in the comments");
  const readThemF = cue("I do actually read them");

  // Strict monotonic Beat 1..7 boundaries
  const b1Start = 0;
  const b1End = Math.max(240, mara2019F - 12);

  const b2Start = Math.max(b1Start + 20, b1End - 8);
  const b2End = Math.max(b2Start + 40, pct76F - 12);

  const b3Start = Math.max(b2Start + 20, b2End - 8);
  const b3End = Math.max(b3Start + 40, nightPathsF - 12);

  const b4Start = Math.max(b3Start + 20, b3End - 8);
  const b4End = Math.max(b4Start + 40, otherWayF - 12);

  const b5Start = Math.max(b4Start + 20, b4End - 8);
  const b5End = Math.max(b5Start + 40, eatGrassF - 12);

  const b6Start = Math.max(b5Start + 20, b5End - 8);
  const b6End = Math.max(b6Start + 40, thanksF - 10);

  const b7Start = Math.max(b6Start + 20, b6End - 8);
  const b7End = Math.max(b7Start + 40, totalFrames);

  // ---- Beat 1: Twist - Without Hippos Rivers Collapse ----
  const b1Prog = safeRamp(frame, b1Start, b1End, 0, 1);
  const b1BadgeP = easeOutCubic(safeRamp(frame, tusksF - 6, tusksF + 16, 0, 1));
  const b1RageP = easeOutCubic(safeRamp(frame, rageF - 8, rageF + 14, 0, 1));
  const b1FlipP = easeOutCubic(safeRamp(frame, twistF - 6, twistF + 16, 0, 1));
  const b1RiverCollapseP = easeOutCubic(safeRamp(frame, collapseF - 6, b1End - 8, 0, 1));
  const b1WarnPillP = easeOutCubic(safeRamp(frame, collapseF - 6, collapseF + 14, 0, 1));

  const l1RageA = safeWin(frame, 8, Math.max(26, tusksF + 6), twistF - 10, twistF);
  const l1TwistA = safeWin(frame, twistF - 8, twistF + 8, collapseF - 10, collapseF);
  const l1ColA = safeWin(frame, collapseF - 8, collapseF + 8, b1End - 6, b1End);

  // ---- Beat 2: Mara River 2019 - Animal Silicon Pump ----
  const b2Prog = safeRamp(frame, b2Start, b2End, 0, 1);
  const b2StudyP = easeOutCubic(safeRamp(frame, mara2019F - 6, mara2019F + 16, 0, 1));
  const b2PumpBadgeP = easeOutCubic(safeRamp(frame, siPumpF - 6, siPumpF + 16, 0, 1));
  const b2Step1P = easeOutCubic(safeRamp(frame, grazeF - 8, grazeF + 16, 0, 1));
  const b2GlassP = easeOutCubic(safeRamp(frame, glassF - 8, glassF + 16, 0, 1));
  const b2Step2P = easeOutCubic(safeRamp(frame, marchRiverF - 8, marchRiverF + 16, 0, 1));
  const b2Step3P = easeOutCubic(safeRamp(frame, dungF - 6, dungF + 18, 0, 1));
  const b2FlowT = (Math.max(0, frame - b2Start) * 0.018) % 1;

  const l2MaraA = safeWin(frame, b2Start + 4, mara2019F + 12, siPumpF - 10, siPumpF);
  const l2PumpA = safeWin(frame, siPumpF - 8, siPumpF + 8, glassF - 10, glassF);
  const l2GlassA = safeWin(frame, glassF - 8, glassF + 8, marchRiverF - 10, marchRiverF);
  const l2DungA = safeWin(frame, marchRiverF - 8, dungF + 8, b2End - 6, b2End);

  // ---- Beat 3: 76% Silicon & Diatom Food Web ----
  const b3Prog = safeRamp(frame, b3Start, b3End, 0, 1);
  const ringFill = easeOutCubic(safeRamp(frame, pct76F - 6, pct76F + 28, 0, 1)) * 0.76;
  const pctCounter = Math.round(easeOutCubic(safeRamp(frame, pct76F - 6, pct76F + 24, 0, 1)) * 76);
  const diaNodeP = easeOutCubic(safeRamp(frame, diatomsF - 8, diatomsF + 14, 0, 1));
  const skelGlowP = easeOutCubic(safeRamp(frame, skeletonsF - 8, skeletonsF + 14, 0, 1));
  const insNodeP = easeOutCubic(safeRamp(frame, fishBirdsF - 8, fishBirdsF + 10, 0, 1));
  const fishNodeP = easeOutCubic(safeRamp(frame, fishBirdsF + 10, fishBirdsF + 28, 0, 1));
  const crocNodeP = easeOutCubic(safeRamp(frame, crocsPoolF - 8, crocsPoolF + 16, 0, 1));
  const unplugBreakP = easeOutCubic(safeRamp(frame, unplugF - 6, unplugF + 18, 0, 1));
  const webDimAfterUnplug = 1 - unplugBreakP * 0.65;

  const l3PctA = safeWin(frame, b3Start + 4, pct76F + 12, diatomsF - 10, diatomsF);
  const l3DiaA = safeWin(frame, diatomsF - 8, skeletonsF + 6, fishBirdsF - 10, fishBirdsF);
  const l3WebA = safeWin(frame, fishBirdsF - 8, crocsPoolF + 8, unplugF - 10, unplugF);
  const l3UnpA = safeWin(frame, unplugF - 8, unplugF + 8, b3End - 6, b3End);

  // ---- Beat 4: Floodplain Channels & Dry-Season Refuges ----
  const b4Prog = safeRamp(frame, b4Start, b4End, 0, 1);
  const chanLeftP = easeOutCubic(safeRamp(frame, nightPathsF - 6, floodplainsF + 10, 0, 1));
  const dryRightP = easeOutCubic(safeRamp(frame, drySeasonsF - 8, drySeasonsF + 16, 0, 1));
  const chanDrawP = easeOutCubic(safeRamp(frame, b4Start + 4, drySeasonsF + 8, 0, 1));

  const l4PathA = safeWin(frame, b4Start + 4, floodplainsF + 6, drySeasonsF - 10, drySeasonsF);
  const l4DryA = safeWin(frame, drySeasonsF - 8, drySeasonsF + 8, b4End - 6, b4End);

  // ---- Beat 5: Threat Flip - IUCN Vulnerable & 115k-130k ----
  const b5Prog = safeRamp(frame, b5Start, b5End, 0, 1);
  const thr1P = easeOutCubic(safeRamp(frame, habLossF - 8, habLossF + 10, 0, 1));
  const thr2P = easeOutCubic(safeRamp(frame, habLossF + 12, habLossF + 30, 0, 1));
  const thr3P = easeOutCubic(safeRamp(frame, poachF - 8, poachF + 14, 0, 1));
  const iucnP = easeOutCubic(safeRamp(frame, vulnF - 8, vulnF + 16, 0, 1));
  const popValP = easeOutCubic(safeRamp(frame, pop115F - 6, pop130F + 14, 0, 1));
  const popDisplay = Math.round(115 + 15 * easeOutCubic(safeRamp(frame, pop115F, pop130F + 12, 0, 1)));

  const l5SwA = safeWin(frame, b5Start + 4, otherWayF + 10, habLossF - 8, habLossF);
  const l5ThrA = safeWin(frame, habLossF - 6, poachF + 8, vulnF - 10, vulnF);
  const l5VlnA = safeWin(frame, vulnF - 8, pop115F + 6, b5End - 6, b5End);

  // ---- Beat 6: Dawn Hippo & Final Two Rules ----
  const b6Prog = safeRamp(frame, b6Start, b6End, 0, 1);
  const rule1CardP = easeOutCubic(safeRamp(frame, stayOffF - 8, stayOffF + 14, 0, 1));
  const rule2CardP = easeOutCubic(safeRamp(frame, noBlockF - 8, noBlockF + 14, 0, 1));
  const deadliestP = easeOutCubic(safeRamp(frame, deadliestF - 8, deadliestF + 14, 0, 1));

  const l6GrsA = safeWin(frame, b6Start + 4, eatGrassF + 12, thinWaterF - 10, thinWaterF);
  const l6WatA = safeWin(frame, thinWaterF - 8, thinWaterF + 8, stayOffF - 10, stayOffF);
  const l6RulA = safeWin(frame, stayOffF - 8, noBlockF + 8, deadliestF - 10, deadliestF);
  const l6DdlA = safeWin(frame, deadliestF - 8, deadliestF + 8, b6End - 6, b6End);

  // ---- Beat 7: Hostile Earth Outro & Smooth Black Fade ----
  const b7Prog = safeRamp(frame, b7Start, b7End, 0, 1);
  const outroIn = easeOutCubic(safeRamp(frame, b7Start, b7Start + 18, 0, 1));
  const subPromptIn = easeOutCubic(safeRamp(frame, extremeEarthF - 8, commentsF + 14, 0, 1));
  const readNoteIn = easeOutCubic(safeRamp(frame, readThemF - 8, readThemF + 14, 0, 1));
  const outroFadeOut = clamp01(safeRamp(frame, totalFrames - 36, totalFrames - 2, 1, 0));

  const ringCirc = 2 * Math.PI * 145;

  return (
    <div style={{ position: "absolute", inset: 0, backgroundColor: "#04080e", overflow: "hidden" }}>
      {/* BEAT 1: Monster Myth vs Ecological Collapse */}
      <StageBeat frame={frame} from={b1Start} to={b1End} fade={10}>
        <StoryPlate
          src="hippoatnight/media/ch0-wall-of-muscle.jpg"
          progress={b1Prog}
          zoomFrom={1.06}
          zoomTo={1.16}
          panXFrom={-10}
          panXTo={8}
          tintOpacity={0.58}
        />
        <svg
          width={1920}
          height={1080}
          viewBox="0 0 1920 1080"
          style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
        >
          <defs>
            <linearGradient id="h6_col_river" gradientUnits="userSpaceOnUse" x1="220" y1="80" x2="1700" y2="80">
              <stop offset="0%" stopColor={SC.teal} stopOpacity={0.85} />
              <stop offset="55%" stopColor={SC.amber} stopOpacity={0.8} />
              <stop offset="100%" stopColor={SC.crimson} stopOpacity={0.9} />
            </linearGradient>
          </defs>

          {/* Top-mid myth summary chips */}
          <g transform={`translate(220, ${165 + (1 - b1BadgeP) * 20})`} opacity={b1BadgeP}>
            <rect width={440} height={66} rx={12} fill="#0c121d" fillOpacity={0.9} stroke={SC.crimson} strokeWidth={2.5} />
            <text x={220} y={42} textAnchor="middle" fill={SC.crimson} fontFamily={MONO} fontSize={22} fontWeight={700} letterSpacing={2}>
              20-INCH TUSKS - 500/YR
            </text>
          </g>

          <g transform={`translate(710, ${165 + (1 - b1RageP) * 20})`} opacity={b1RageP}>
            <rect
              width={500}
              height={66}
              rx={12}
              fill="#0c121d"
              fillOpacity={0.9}
              stroke={b1FlipP > 0.5 ? SC.slate : SC.crimson}
              strokeWidth={2.5}
            />
            <text
              x={250}
              y={42}
              textAnchor="middle"
              fill={b1FlipP > 0.5 ? SC.slate : SC.bone}
              fontFamily={MONO}
              fontSize={22}
              fontWeight={700}
              letterSpacing={2}
            >
              PURE MINDLESS RAGE?
            </text>
            {b1FlipP > 0.05 && (
              <line
                x1={56}
                y1={35}
                x2={56 + 388 * b1FlipP}
                y2={35}
                stroke={SC.crimson}
                strokeWidth={5}
                strokeLinecap="round"
              />
            )}
          </g>

          <g transform={`translate(1260, ${165 + (1 - b1FlipP) * 20})`} opacity={b1FlipP}>
            <rect width={440} height={66} rx={12} fill="#0b1819" fillOpacity={0.92} stroke={SC.emerald} strokeWidth={2.5} />
            <text x={220} y={42} textAnchor="middle" fill={SC.emerald} fontFamily={MONO} fontSize={22} fontWeight={700} letterSpacing={2}>
              RIVER KEYSTONE SPECIES
            </text>
          </g>

          {/* Animated river lifeline collapsing across lower frame */}
          <g transform="translate(0, 770)" opacity={0.35 + 0.65 * b1RiverCollapseP}>
            <path
              d="M 180,90 C 480,30 760,150 1040,85 C 1290,25 1510,120 1740,75"
              fill="none"
              stroke="url(#h6_col_river)"
              strokeWidth={14 - b1RiverCollapseP * 7}
              strokeLinecap="round"
              style={{ filter: svgGlow(SC.teal, 6) }}
            />
            {[0, 1, 2, 3, 4].map((idx) => {
              const t = ((frame * 0.014 + idx * 0.2) % 1) * (1 - b1RiverCollapseP * 0.45);
              const px = 180 + t * 1560;
              const py = 85 + Math.sin(t * Math.PI * 2.5) * 32;
              return (
                <circle
                  key={idx}
                  cx={px}
                  cy={py}
                  r={7}
                  fill={b1RiverCollapseP > 0.4 ? SC.crimson : SC.teal}
                  fillOpacity={1 - b1RiverCollapseP * 0.4}
                />
              );
            })}
            <g opacity={b1WarnPillP} transform="translate(650, 148)">
              <rect width={620} height={54} rx={10} fill="#180a0d" fillOpacity={0.94} stroke={SC.crimson} strokeWidth={2.5} />
              <SvgWarnTri x={42} y={27} size={18} color={SC.crimson} />
              <text x={330} y={35} textAnchor="middle" fill={SC.crimson} fontFamily={MONO} fontSize={22} fontWeight={700} letterSpacing={2}>
                WITHOUT HIPPOS: RIVERS COLLAPSE
              </text>
            </g>
          </g>
        </svg>

        {l1RageA > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: l1RageA, pointerEvents: "none" }}>
            <MinimalLabel text="PURE MINDLESS RAGE?" color={SC.crimson} x={960} y={68} size={58} delay={0} />
          </div>
        )}
        {l1TwistA > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: l1TwistA, pointerEvents: "none" }}>
            <MinimalLabel text="THE TWIST NOBODY EXPECTS" color={SC.amber} x={960} y={68} size={54} delay={0} />
          </div>
        )}
        {l1ColA > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: l1ColA, pointerEvents: "none" }}>
            <MinimalLabel text="RIVERS WOULD COLLAPSE" color={SC.teal} x={960} y={68} size={56} delay={0} />
          </div>
        )}
      </StageBeat>

      {/* BEAT 2: Mara River 2019 - The Animal Silicon Pump */}
      <StageBeat frame={frame} from={b2Start} to={b2End} fade={10}>
        <StoryPlate
          src="hippoatnight/media/ch6-mara-silicon-pump.jpg"
          progress={b2Prog}
          zoomFrom={1.04}
          zoomTo={1.14}
          panXFrom={-12}
          panXTo={12}
          tintOpacity={0.44}
        />
        <svg
          width={1920}
          height={1080}
          viewBox="0 0 1920 1080"
          style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
        >
          <defs>
            <linearGradient id="h6_pump_arc" gradientUnits="userSpaceOnUse" x1="360" y1="290" x2="1560" y2="290">
              <stop offset="0%" stopColor={SC.amber} />
              <stop offset="50%" stopColor={SC.teal} />
              <stop offset="100%" stopColor={SC.emerald} />
            </linearGradient>
          </defs>

          {/* Upper sky badges */}
          <g transform={`translate(110, ${150 + (1 - b2StudyP) * 16})`} opacity={b2StudyP}>
            <rect width={490} height={54} rx={10} fill="#0a1019" fillOpacity={0.9} stroke={SC.amber} strokeWidth={2} />
            <text x={245} y={35} textAnchor="middle" fill={SC.amber} fontFamily={MONO} fontSize={22} fontWeight={700} letterSpacing={2}>
              MARA RIVER, KENYA - 2019
            </text>
          </g>

          <g transform={`translate(1390, ${150 + (1 - b2PumpBadgeP) * 16})`} opacity={b2PumpBadgeP}>
            <rect width={420} height={54} rx={10} fill="#0a1619" fillOpacity={0.9} stroke={SC.teal} strokeWidth={2} />
            <text x={210} y={35} textAnchor="middle" fill={SC.teal} fontFamily={MONO} fontSize={22} fontWeight={700} letterSpacing={2}>
              ANIMAL SILICON PUMP
            </text>
          </g>

          {/* 3-stage nutrient transport curve inside dark upper sky (y=240..410) */}
          <path
            d="M 410,315 C 620,250 760,250 960,315 C 1160,380 1300,380 1510,315"
            fill="none"
            stroke="url(#h6_pump_arc)"
            strokeWidth={4}
            strokeDasharray="10 10"
            strokeOpacity={0.35 + 0.55 * b2Step1P}
          />
          {b2Step1P > 0.2 &&
            [0, 1, 2, 3].map((i) => {
              const p = (b2FlowT + i * 0.25) % 1;
              const px = 410 + p * 1100;
              const py = 315 - Math.sin(p * Math.PI * 2) * 34;
              return (
                <circle
                  key={i}
                  cx={px}
                  cy={py}
                  r={6.5}
                  fill={p > 0.65 ? SC.emerald : SC.amber}
                  style={{ filter: svgGlow(SC.amber, 6) }}
                />
              );
            })}

          {/* Step 1: Graze Silica Grass */}
          <g transform={`translate(160, ${255 + (1 - b2Step1P) * 18})`} opacity={b2Step1P}>
            <rect width={460} height={120} rx={14} fill="#0c121b" fillOpacity={0.92} stroke={SC.amber} strokeWidth={2.5} />
            <text x={28} y={40} fill={SC.amber} fontFamily={MONO} fontSize={20} fontWeight={700} letterSpacing={2}>
              01 - NIGHT GRAZE
            </text>
            <text x={28} y={76} fill={SC.bone} fontFamily={DISPLAY} fontSize={32} fontWeight={700}>
              SAVANNA SILICA GRASS
            </text>
            <text x={28} y={104} fill={SC.slate} fontFamily={MONO} fontSize={18} opacity={b2GlassP}>
              NATURAL GLASS (SiO2) LOCKED INSIDE
            </text>
          </g>

          {/* Step 2: Dawn Return March */}
          <g transform={`translate(730, ${255 + (1 - b2Step2P) * 18})`} opacity={b2Step2P}>
            <rect width={460} height={120} rx={14} fill="#0c151b" fillOpacity={0.92} stroke={SC.teal} strokeWidth={2.5} />
            <text x={28} y={40} fill={SC.teal} fontFamily={MONO} fontSize={20} fontWeight={700} letterSpacing={2}>
              02 - DAWN RETURN
            </text>
            <text x={28} y={76} fill={SC.bone} fontFamily={DISPLAY} fontSize={32} fontWeight={700}>
              MARCH TO THE RIVER
            </text>
            <text x={28} y={104} fill={SC.slate} fontFamily={MONO} fontSize={18}>
              CONVEYING LAND SILICA DOWNSTREAM
            </text>
          </g>

          {/* Step 3: Current Deposit */}
          <g transform={`translate(1300, ${255 + (1 - b2Step3P) * 18})`} opacity={b2Step3P}>
            <rect width={460} height={120} rx={14} fill="#0b1814" fillOpacity={0.92} stroke={SC.emerald} strokeWidth={2.5} />
            <text x={28} y={40} fill={SC.emerald} fontFamily={MONO} fontSize={20} fontWeight={700} letterSpacing={2}>
              03 - WATER RELEASE
            </text>
            <text x={28} y={76} fill={SC.bone} fontFamily={DISPLAY} fontSize={32} fontWeight={700}>
              TONS OF DUNG DAILY
            </text>
            <text x={28} y={104} fill={SC.emerald} fontFamily={MONO} fontSize={18}>
              SILICON ENTERS RIVER CURRENT
            </text>
          </g>

          {/* Subtle golden-teal dissolved silica motes streaming along lower-right river */}
          {b2Step3P > 0.05 &&
            [0, 1, 2, 3, 4, 5, 6].map((i) => {
              const t = (b2FlowT + i * 0.14) % 1;
              const mx = 1040 + t * 840;
              const my = 760 + Math.sin(t * 7 + i) * 28 + t * 80;
              return (
                <circle
                  key={i}
                  cx={mx}
                  cy={my}
                  r={4.5 + (i % 3)}
                  fill={i % 2 === 0 ? SC.amber : SC.teal}
                  fillOpacity={0.75 * b2Step3P}
                  style={{ filter: svgGlow(SC.amber, 5) }}
                />
              );
            })}
        </svg>

        {l2MaraA > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: l2MaraA, pointerEvents: "none" }}>
            <MinimalLabel text="KENYA'S MARA RIVER (2019)" color={SC.amber} x={960} y={64} size={52} delay={0} />
          </div>
        )}
        {l2PumpA > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: l2PumpA, pointerEvents: "none" }}>
            <MinimalLabel text="THE ANIMAL SILICON PUMP" color={SC.teal} x={960} y={64} size={54} delay={0} />
          </div>
        )}
        {l2GlassA > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: l2GlassA, pointerEvents: "none" }}>
            <MinimalLabel text="MICROSCOPIC PLANT GLASS" color={SC.amber} x={960} y={64} size={54} delay={0} />
          </div>
        )}
        {l2DungA > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: l2DungA, pointerEvents: "none" }}>
            <MinimalLabel text="UNLOADED INTO THE CURRENT" color={SC.emerald} x={960} y={64} size={54} delay={0} />
          </div>
        )}
      </StageBeat>

      {/* BEAT 3: 76% Silicon & Diatom Food Web Cascade */}
      <StageBeat frame={frame} from={b3Start} to={b3End} fade={10}>
        <BiomeCanvas biome="deep-ocean" seed={42} rayStrength={0.68} />
        <StoryPlate
          src="hippoatnight/media/ch6-wetland-channels.jpg"
          alpha={0.26}
          progress={b3Prog}
          zoomFrom={1.06}
          zoomTo={1.12}
          tintOpacity={0.72}
        />
        <svg
          width={1920}
          height={1080}
          viewBox="0 0 1920 1080"
          style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
        >
          {/* Floating microscopic diatoms in deep background */}
          {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => {
            const dx = (140 + i * 240 + frame * (0.35 + (i % 3) * 0.15)) % 1920;
            const dy = 210 + (i % 4) * 195 + Math.sin(frame * 0.03 + i) * 16;
            return (
              <polygon
                key={i}
                points={`${dx},${dy - 10} ${dx + 14},${dy} ${dx},${dy + 10} ${dx - 14},${dy}`}
                fill="none"
                stroke={SC.teal}
                strokeOpacity={0.22}
                strokeWidth={1.6}
              />
            );
          })}

          {/* LEFT PANEL: 76% Silicon Gauge + Diatom Glass Shell */}
          <g transform="translate(420, 415)">
            <circle cx={0} cy={0} r={145} fill="#08121a" fillOpacity={0.82} stroke="#1a2f3e" strokeWidth={18} />
            <circle
              cx={0}
              cy={0}
              r={145}
              fill="none"
              stroke={SC.teal}
              strokeWidth={18}
              strokeLinecap="round"
              strokeDasharray={`${ringCirc * ringFill} ${ringCirc}`}
              transform="rotate(-90)"
              style={{ filter: svgGlow(SC.teal, 8) }}
            />
            <text x={0} y={14} textAnchor="middle" fill={SC.bone} fontFamily={DISPLAY} fontSize={88} fontWeight={800}>
              {pctCounter}%
            </text>
            <text x={0} y={56} textAnchor="middle" fill={SC.teal} fontFamily={MONO} fontSize={20} fontWeight={700} letterSpacing={2}>
              DISSOLVED SILICON
            </text>
          </g>

          {/* Geometric Silica Skeleton / Diatom Card below ring */}
          <g transform={`translate(170, ${635 + (1 - diaNodeP) * 18})`} opacity={diaNodeP}>
            <rect
              width={500}
              height={165}
              rx={16}
              fill="#09151d"
              fillOpacity={0.92}
              stroke={unplugBreakP > 0.5 ? SC.crimson : SC.teal}
              strokeWidth={2.5}
            />
            {/* Microscopic hex frustule vector icon */}
            <g transform="translate(86, 82)">
              <polygon
                points="0,-42 36,-21 36,21 0,42 -36,21 -36,-21"
                fill="none"
                stroke={SC.amber}
                strokeWidth={3}
                style={{ filter: svgGlow(SC.amber, 4 + 6 * skelGlowP) }}
              />
              <polygon
                points="0,-24 20,-12 20,12 0,24 -20,12 -20,-12"
                fill={SC.teal}
                fillOpacity={0.2 + 0.35 * skelGlowP}
                stroke={SC.teal}
                strokeWidth={2}
              />
              <circle cx={0} cy={0} r={5} fill={SC.amber} />
            </g>
            <text x={156} y={62} fill={SC.amber} fontFamily={MONO} fontSize={20} fontWeight={700} letterSpacing={2}>
              ALGAE FOUNDATION
            </text>
            <text x={156} y={102} fill={SC.bone} fontFamily={DISPLAY} fontSize={36} fontWeight={800}>
              DIATOMS
            </text>
            <text x={156} y={134} fill="#cbd5e1" fontFamily={MONO} fontSize={19} opacity={0.55 + 0.45 * skelGlowP}>
              GLASSY SILICA SKELETONS
            </text>
          </g>

          {/* Connector Bridge from Left Foundation to Right Food Chain */}
          <path
            d="M 670,715 C 760,715 760,750 860,750"
            fill="none"
            stroke={unplugBreakP > 0.35 ? SC.crimson : SC.teal}
            strokeWidth={5}
            strokeDasharray={unplugBreakP > 0.35 ? "12 10" : "none"}
            opacity={diaNodeP}
          />
          {unplugBreakP > 0.08 && (
            <g transform="translate(765, 732)" opacity={unplugBreakP}>
              <circle cx={0} cy={0} r={24} fill="#1d090d" stroke={SC.crimson} strokeWidth={3} />
              <SvgCrossMark x={0} y={0} size={18} color={SC.crimson} />
            </g>
          )}

          {/* RIGHT FOOD CHAIN CONVEYOR STACK (Bottom -> Top) */}
          {/* Rung 4 (Bottom Base): Diatoms */}
          <g transform={`translate(860, ${695 + (1 - diaNodeP) * 16})`} opacity={diaNodeP * webDimAfterUnplug}>
            <rect width={840} height={106} rx={14} fill="#09161b" fillOpacity={0.9} stroke={SC.teal} strokeWidth={2.5} />
            <text x={32} y={44} fill={SC.teal} fontFamily={MONO} fontSize={20} fontWeight={700} letterSpacing={2}>
              LEVEL 01 - FOOD CHAIN BASE
            </text>
            <text x={32} y={84} fill={SC.bone} fontFamily={DISPLAY} fontSize={36} fontWeight={800}>
              MICROSCOPIC DIATOM ALGAE
            </text>
          </g>

          {/* Rung 3: Insects */}
          <g transform={`translate(860, ${550 + (1 - insNodeP) * 16})`} opacity={insNodeP * webDimAfterUnplug}>
            <rect width={840} height={106} rx={14} fill="#09161b" fillOpacity={0.9} stroke={SC.teal} strokeWidth={2.5} />
            <text x={32} y={44} fill={SC.teal} fontFamily={MONO} fontSize={20} fontWeight={700} letterSpacing={2}>
              LEVEL 02 - GRAZERS
            </text>
            <text x={32} y={84} fill={SC.bone} fontFamily={DISPLAY} fontSize={36} fontWeight={800}>
              AQUATIC INSECTS & LARVAE
            </text>
          </g>

          {/* Rung 2: Fish & Waterbirds */}
          <g transform={`translate(860, ${405 + (1 - fishNodeP) * 16})`} opacity={fishNodeP * webDimAfterUnplug}>
            <rect width={840} height={106} rx={14} fill="#0e1419" fillOpacity={0.9} stroke={SC.amber} strokeWidth={2.5} />
            <text x={32} y={44} fill={SC.amber} fontFamily={MONO} fontSize={20} fontWeight={700} letterSpacing={2}>
              LEVEL 03 - RIVER CONSUMERS
            </text>
            <text x={32} y={84} fill={SC.bone} fontFamily={DISPLAY} fontSize={36} fontWeight={800}>
              RIVER FISH & WATERBIRDS
            </text>
          </g>

          {/* Rung 1 (Top Apex): Crocodiles */}
          <g transform={`translate(860, ${260 + (1 - crocNodeP) * 16})`} opacity={crocNodeP * webDimAfterUnplug}>
            <rect width={840} height={106} rx={14} fill="#0c1813" fillOpacity={0.9} stroke={SC.emerald} strokeWidth={2.5} />
            <text x={32} y={44} fill={SC.emerald} fontFamily={MONO} fontSize={20} fontWeight={700} letterSpacing={2}>
              LEVEL 04 - POOL APEX
            </text>
            <text x={32} y={84} fill={SC.bone} fontFamily={DISPLAY} fontSize={36} fontWeight={800}>
              CROCODILES SHARING THE POOL
            </text>
          </g>

          {/* Vertical Conveyor Flow Arrows between rungs */}
          {[695, 550, 405].map((yPos, idx) => {
            const act = idx === 0 ? insNodeP : idx === 1 ? fishNodeP : crocNodeP;
            const pulseY = yPos - 10 - ((frame * 0.9 + idx * 9) % 28);
            return (
              <g key={yPos} opacity={act * (1 - unplugBreakP * 0.8)}>
                <line x1={1280} y1={yPos - 4} x2={1280} y2={yPos - 36} stroke={SC.teal} strokeWidth={3} strokeOpacity={0.45} />
                <circle cx={1280} cy={pulseY} r={5} fill={SC.amber} />
              </g>
            );
          })}

          {/* Unplug Warning Banner across lower third */}
          {unplugBreakP > 0.05 && (
            <g transform={`translate(520, ${860 + (1 - unplugBreakP) * 20})`} opacity={unplugBreakP}>
              <rect width={880} height={74} rx={14} fill="#1b090c" fillOpacity={0.94} stroke={SC.crimson} strokeWidth={3} />
              <SvgCrossMark x={54} y={37} size={22} color={SC.crimson} />
              <text x={460} y={46} textAnchor="middle" fill={SC.crimson} fontFamily={DISPLAY} fontSize={34} fontWeight={800} letterSpacing={1.5}>
                REMOVE HIPPOS = CONVEYOR BELT UNPLUGGED
              </text>
            </g>
          )}
        </svg>

        {l3PctA > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: l3PctA, pointerEvents: "none" }}>
            <MinimalLabel text="76% OF DISSOLVED SILICON" color={SC.teal} x={960} y={64} size={54} delay={0} />
          </div>
        )}
        {l3DiaA > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: l3DiaA, pointerEvents: "none" }}>
            <MinimalLabel text="DIATOMS BUILD GLASS SKELETONS" color={SC.amber} x={960} y={64} size={52} delay={0} />
          </div>
        )}
        {l3WebA > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: l3WebA, pointerEvents: "none" }}>
            <MinimalLabel text="FEEDING THE ENTIRE RIVER" color={SC.emerald} x={960} y={64} size={54} delay={0} />
          </div>
        )}
        {l3UnpA > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: l3UnpA, pointerEvents: "none" }}>
            <MinimalLabel text="UNPLUG THE CONVEYOR BELT" color={SC.crimson} x={960} y={64} size={54} delay={0} />
          </div>
        )}
      </StageBeat>

      {/* BEAT 4: Night Paths Carve Wetland Channels & Dry-Season Refuges */}
      <StageBeat frame={frame} from={b4Start} to={b4End} fade={10}>
        <StoryPlate
          src="hippoatnight/media/ch6-wetland-channels.jpg"
          progress={b4Prog}
          zoomFrom={1.03}
          zoomTo={1.13}
          panXFrom={-10}
          panXTo={12}
          tintOpacity={0.38}
        />
        <svg
          width={1920}
          height={1080}
          viewBox="0 0 1920 1080"
          style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
        >
          {/* Upper Left & Upper Right Sky Callouts leaving middle aerial channels wide open */}
          <g transform={`translate(110, ${175 + (1 - chanLeftP) * 18})`} opacity={chanLeftP}>
            <rect width={540} height={116} rx={14} fill="#09131c" fillOpacity={0.9} stroke={SC.teal} strokeWidth={2.5} />
            <text x={28} y={40} fill={SC.teal} fontFamily={MONO} fontSize={20} fontWeight={700} letterSpacing={2}>
              ECOSYSTEM ENGINEERING
            </text>
            <text x={28} y={84} fill={SC.bone} fontFamily={DISPLAY} fontSize={36} fontWeight={800}>
              CARVED WATER CHANNELS
            </text>
          </g>

          <g transform={`translate(1270, ${175 + (1 - dryRightP) * 18})`} opacity={dryRightP}>
            <rect width={540} height={116} rx={14} fill="#14110b" fillOpacity={0.9} stroke={SC.amber} strokeWidth={2.5} />
            <text x={28} y={40} fill={SC.amber} fontFamily={MONO} fontSize={20} fontWeight={700} letterSpacing={2}>
              BRUTAL DRY SEASONS
            </text>
            <text x={28} y={84} fill={SC.bone} fontFamily={DISPLAY} fontSize={36} fontWeight={800}>
              LAGOON LIFELINES SURVIVE
            </text>
          </g>

          {/* Subtle luminous water-channel flow trace over aerial wetland braids */}
          <path
            d="M 380,940 C 640,800 840,700 960,620 C 1080,540 1290,480 1560,445"
            fill="none"
            stroke={SC.teal}
            strokeWidth={4}
            strokeDasharray="16 14"
            strokeDashoffset={-frame * 1.4}
            strokeOpacity={0.58 * chanDrawP}
            style={{ filter: svgGlow(SC.teal, 6) }}
          />
          <path
            d="M 880,660 C 960,720 1120,760 1420,790"
            fill="none"
            stroke={SC.amber}
            strokeWidth={3.5}
            strokeDasharray="12 12"
            strokeDashoffset={-frame * 1.1}
            strokeOpacity={0.55 * dryRightP}
          />
        </svg>

        {l4PathA > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: l4PathA, pointerEvents: "none" }}>
            <MinimalLabel text="PATHS CARVE FLOODPLAIN CHANNELS" color={SC.teal} x={960} y={64} size={50} delay={0} />
          </div>
        )}
        {l4DryA > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: l4DryA, pointerEvents: "none" }}>
            <MinimalLabel text="LIFELINES THROUGH DRY SEASONS" color={SC.amber} x={960} y={64} size={52} delay={0} />
          </div>
        )}
      </StageBeat>

      {/* BEAT 5: Danger Swings The Other Way - IUCN Vulnerable */}
      <StageBeat frame={frame} from={b5Start} to={b5End} fade={10}>
        <BiomeCanvas biome="deep-ocean" seed={64} rayStrength={0.48} />
        <StoryPlate
          src="hippoatnight/media/ch6-calm-dawn-hippo.jpg"
          alpha={0.22}
          progress={b5Prog}
          zoomFrom={1.08}
          zoomTo={1.15}
          tintOpacity={0.76}
        />
        <svg
          width={1920}
          height={1080}
          viewBox="0 0 1920 1080"
          style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
        >
          <defs>
            <linearGradient id="h6_pop_bar" gradientUnits="userSpaceOnUse" x1="940" y1="0" x2="1720" y2="0">
              <stop offset="0%" stopColor={SC.crimson} />
              <stop offset="100%" stopColor={SC.amber} />
            </linearGradient>
          </defs>

          {/* Left Column: 3 Sequential Threat Drivers */}
          {[
            { y: 270, label: "01 - PRESSURE", title: "HABITAT LOSS", p: thr1P, color: SC.crimson },
            { y: 445, label: "02 - WATER", title: "SHRINKING RIVERS", p: thr2P, color: SC.crimson },
            { y: 620, label: "03 - POACHING", title: "MEAT & IVORY TUSKS", p: thr3P, color: SC.amber },
          ].map((item) => (
            <g key={item.title} transform={`translate(140, ${item.y + (1 - item.p) * 18})`} opacity={item.p}>
              <rect width={660} height={138} rx={16} fill="#140b10" fillOpacity={0.92} stroke={item.color} strokeWidth={2.5} />
              <SvgWarnTri x={58} y={69} size={26} color={item.color} />
              <text x={106} y={50} fill={item.color} fontFamily={MONO} fontSize={20} fontWeight={700} letterSpacing={2}>
                {item.label}
              </text>
              <text x={106} y={98} fill={SC.bone} fontFamily={DISPLAY} fontSize={40} fontWeight={800}>
                {item.title}
              </text>
            </g>
          ))}

          {/* Right Panel: IUCN Red List Vulnerable + Population Gauge */}
          <g transform={`translate(880, ${270 + (1 - iucnP) * 18})`} opacity={iucnP}>
            <rect width={900} height={488} rx={20} fill="#0e1018" fillOpacity={0.93} stroke={SC.amber} strokeWidth={3} />

            {/* IUCN Badge */}
            <g transform="translate(60, 48)">
              <rect width={510} height={58} rx={12} fill="#211408" stroke={SC.amber} strokeWidth={2.5} />
              <text x={255} y={37} textAnchor="middle" fill={SC.amber} fontFamily={MONO} fontSize={22} fontWeight={700} letterSpacing={2.5}>
                IUCN RED LIST: VULNERABLE
              </text>
            </g>

            {/* Giant Animated Count Readout */}
            <g opacity={0.15 + 0.85 * popValP}>
              <text x={60} y={230} fill={SC.bone} fontFamily={DISPLAY} fontSize={92} fontWeight={800}>
                115K - {popDisplay}K
              </text>
              <text x={60} y={282} fill={SC.slate} fontFamily={MONO} fontSize={24} fontWeight={700} letterSpacing={3}>
                COMMON HIPPOS LEFT IN AFRICA
              </text>
            </g>

            {/* Scale Bar Track */}
            <g transform="translate(60, 340)">
              <rect x={0} y={0} width={780} height={36} rx={10} fill="#18202c" stroke="#2c3a4c" strokeWidth={2} />
              <rect
                x={4}
                y={4}
                width={Math.max(18, 250 * popValP)}
                height={28}
                rx={8}
                fill="url(#h6_pop_bar)"
                style={{ filter: svgGlow(SC.amber, 6) }}
              />
              {/* Pulsing current-status marker */}
              <circle
                cx={4 + 250 * popValP}
                cy={18}
                r={10 + Math.sin(frame * 0.14) * 2}
                fill={SC.bone}
                opacity={popValP}
              />
              <text x={0} y={76} fill={SC.amber} fontFamily={MONO} fontSize={20} fontWeight={700}>
                WILD SURVIVORS
              </text>
              <text x={780} y={76} textAnchor="end" fill={SC.crimson} fontFamily={MONO} fontSize={20} fontWeight={700}>
                HISTORICAL RANGE LOST
              </text>
            </g>
          </g>
        </svg>

        {l5SwA > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: l5SwA, pointerEvents: "none" }}>
            <MinimalLabel text="DANGER SWINGS THE OTHER WAY" color={SC.crimson} x={960} y={64} size={52} delay={0} />
          </div>
        )}
        {l5ThrA > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: l5ThrA, pointerEvents: "none" }}>
            <MinimalLabel text="HABITAT LOSS & POACHING" color={SC.amber} x={960} y={64} size={54} delay={0} />
          </div>
        )}
        {l5VlnA > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: l5VlnA, pointerEvents: "none" }}>
            <MinimalLabel text="115,000 TO 130,000 LEFT" color={SC.bone} x={960} y={64} size={56} delay={0} />
          </div>
        )}
      </StageBeat>

      {/* BEAT 6: Calm Dawn Reflection & Final Two Survival Rules */}
      <StageBeat frame={frame} from={b6Start} to={b6End} fade={12}>
        <StoryPlate
          src="hippoatnight/media/ch6-calm-dawn-hippo.jpg"
          progress={b6Prog}
          zoomFrom={1.04}
          zoomTo={1.12}
          panXFrom={-6}
          panXTo={8}
          tintOpacity={0.38}
        />
        <svg
          width={1920}
          height={1080}
          viewBox="0 0 1920 1080"
          style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
        >
          {/* Gentle ambient river shimmer motes */}
          {[0, 1, 2, 3, 4].map((i) => {
            const mx = (240 + i * 330 + frame * 0.4) % 1920;
            const my = 470 + (i % 3) * 70 + Math.sin(frame * 0.03 + i) * 10;
            return <ellipse key={i} cx={mx} cy={my} rx={110} ry={14} fill={SC.bone} fillOpacity={0.04} />;
          })}

          {/* Concentric calm pulse rings around motionless hippo waterline */}
          <ellipse
            cx={940}
            cy={745}
            rx={360 + Math.sin(frame * 0.05) * 18}
            ry={32 + Math.sin(frame * 0.05) * 4}
            fill="none"
            stroke={SC.teal}
            strokeOpacity={0.16}
            strokeWidth={2}
          />

          {/* Two Sky Reminder Pills (y=195, dark uncluttered upper sky) */}
          <g transform={`translate(210, ${190 + (1 - rule1CardP) * 16})`} opacity={rule1CardP}>
            <rect width={560} height={74} rx={12} fill="#14110b" fillOpacity={0.9} stroke={SC.amber} strokeWidth={2.5} />
            <text x={280} y={46} textAnchor="middle" fill={SC.amber} fontFamily={MONO} fontSize={22} fontWeight={700} letterSpacing={2}>
              01 - STAY OFF DARK PATHS
            </text>
          </g>

          <g transform={`translate(1150, ${190 + (1 - rule2CardP) * 16})`} opacity={rule2CardP}>
            <rect width={560} height={74} rx={12} fill="#190a0d" fillOpacity={0.9} stroke={SC.crimson} strokeWidth={2.5} />
            <text x={280} y={46} textAnchor="middle" fill={SC.crimson} fontFamily={MONO} fontSize={22} fontWeight={700} letterSpacing={2}>
              02 - NEVER BLOCK THE RIVER
            </text>
          </g>

          {/* Bottom anchor pill on deadliest plant-eater */}
          <g transform={`translate(620, ${915 + (1 - deadliestP) * 16})`} opacity={deadliestP}>
            <rect width={680} height={64} rx={12} fill="#14080b" fillOpacity={0.92} stroke={SC.crimson} strokeWidth={2.5} />
            <text x={340} y={40} textAnchor="middle" fill={SC.bone} fontFamily={MONO} fontSize={22} fontWeight={700} letterSpacing={2.5}>
              DEADLIEST PLANT-EATER ON EARTH
            </text>
          </g>
        </svg>

        {l6GrsA > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: l6GrsA, pointerEvents: "none" }}>
            <MinimalLabel text="HERBIVORE NOT HARMLESS" color={SC.amber} x={960} y={64} size={56} delay={0} />
          </div>
        )}
        {l6WatA > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: l6WatA, pointerEvents: "none" }}>
            <MinimalLabel text="ONE THIN STRIP OF WATER" color={SC.teal} x={960} y={64} size={54} delay={0} />
          </div>
        )}
        {l6RulA > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: l6RulA, pointerEvents: "none" }}>
            <MinimalLabel text="KEEP THE RIVER DOOR OPEN" color={SC.bone} x={960} y={64} size={52} delay={0} />
          </div>
        )}
        {l6DdlA > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: l6DdlA, pointerEvents: "none" }}>
            <MinimalLabel text="DEADLIEST PLANT-EATER ON EARTH" color={SC.crimson} x={960} y={64} size={50} delay={0} />
          </div>
        )}
      </StageBeat>

      {/* BEAT 7: Clean Centered Channel Outro & Smooth Black Fade */}
      <StageBeat frame={frame} from={b7Start} to={b7End} fade={12}>
        <div style={{ position: "absolute", inset: 0, opacity: outroFadeOut, pointerEvents: "none" }}>
          <StoryPlate
            src="hippoatnight/media/ch6-calm-dawn-hippo.jpg"
            progress={b7Prog}
            zoomFrom={1.12}
            zoomTo={1.2}
            panXFrom={8}
            panXTo={-4}
            tintOpacity={0.72}
          />
          <svg
            width={1920}
            height={1080}
            viewBox="0 0 1920 1080"
            style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
          >
            <defs>
              <linearGradient id="h6_outro_div" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="320" y2="0">
                <stop offset="0%" stopColor={SC.crimson} />
                <stop offset="100%" stopColor={SC.amber} />
              </linearGradient>
            </defs>

            <g transform="translate(960, 480)" opacity={outroIn}>
              <rect
                x={-410}
                y={-210}
                width={820}
                height={420}
                rx={24}
                fill="#070a10"
                fillOpacity={0.86}
                stroke={SC.crimson}
                strokeWidth={2}
                strokeOpacity={0.4}
              />

              <text
                x={0}
                y={-82}
                textAnchor="middle"
                fill={SC.bone}
                fontFamily={DISPLAY}
                fontSize={82}
                fontWeight={800}
                letterSpacing={10}
                style={{ filter: svgGlow(SC.amber, 10) }}
              >
                HOSTILE EARTH
              </text>

              <rect x={-160} y={-40} width={320} height={4} rx={2} fill="url(#h6_outro_div)" />

              <g opacity={0.35 + 0.65 * subPromptIn}>
                <text
                  x={0}
                  y={42}
                  textAnchor="middle"
                  fill={SC.amber}
                  fontFamily={DISPLAY}
                  fontSize={42}
                  fontWeight={700}
                  letterSpacing={4}
                >
                  WHO NEXT? COMMENT BELOW
                </text>
              </g>

              <g transform={`translate(0, 126) scale(${0.92 + 0.08 * subPromptIn})`}>
                <rect
                  x={-150}
                  y={-28}
                  width={300}
                  height={56}
                  rx={28}
                  fill="#19080b"
                  stroke={SC.crimson}
                  strokeWidth={2.5}
                  style={{ filter: svgGlow(SC.crimson, 8) }}
                />
                <text
                  x={0}
                  y={8}
                  textAnchor="middle"
                  fill={SC.bone}
                  fontFamily={MONO}
                  fontSize={22}
                  fontWeight={700}
                  letterSpacing={4}
                >
                  SUBSCRIBE
                </text>
              </g>

              {readNoteIn > 0.05 && (
                <text
                  x={0}
                  y={254}
                  textAnchor="middle"
                  fill={SC.slate}
                  fontFamily={MONO}
                  fontSize={20}
                  letterSpacing={2.5}
                  opacity={readNoteIn}
                >
                  I ACTUALLY READ EVERY COMMENT
                </text>
              )}
            </g>
          </svg>
        </div>
      </StageBeat>
    </div>
  );
};
