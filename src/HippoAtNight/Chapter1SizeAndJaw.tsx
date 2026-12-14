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

export const Chapter1SizeAndJaw: React.FC = () => {
  const frame = useCurrentFrame();
  const cue = makeStoryCue(WORDS, TIMINGS, "ch1");

  // Synchronized word-level cues
  const vehicleF = cue("next to a vehicle");
  const maleWeightF = cue("adult male hippo");
  const twoTonsF = cue("two full metric tons");
  const suvF = cue("full-size SUV");
  const skin5cmF = cue("five centimeters thick");
  const kevlarF = cue("living Kevlar");

  const hingeF = cue("hinge on the front");
  const gape150F = cue("one hundred fifty");
  const meterWideF = cue("more than a meter");
  const torsoF = cue("grown human torso");

  const cowTeethF = cue("flat cow teeth");
  const ivoryCanF = cue("curved ivory canines");
  const cm50F = cue("forty to fifty centimeters");
  const inch20F = cue("twenty inches of solid");
  const grindF = cue("grind against the upper teeth");

  const neverUsesF = cue("never uses those tusks");
  const trimGrassF = cue("trims short grass");
  const combatF = cue("exactly one purpose");

  const biteForceF = cue("bite force");
  const psi1800F = cue("one thousand eight hundred pounds");
  const newtonsF = cue("eight thousand Newtons");
  const lionF = cue("full-grown African lion");
  const bullMaleF = cue("dominant male's full bite");
  const sensorJawF = cue("sensor near their jaws");

  const strangeQ_F = cue("strange question");
  const barrelF = cue("armored barrel");
  const awkwardF = cue("awkward in the water");

  // Monotonic beat boundaries
  const b1Start = 0;
  const b1End = Math.max(200, suvF - 14);

  const b2Start = Math.max(b1Start + 20, b1End - 8);
  const b2End = Math.max(b2Start + 40, hingeF - 8);

  const b3Start = Math.max(b2Start + 20, b2End - 8);
  const b3End = Math.max(b3Start + 40, cowTeethF - 10);

  const b4aStart = Math.max(b3Start + 20, b3End - 8);
  const b4aEnd = Math.max(b4aStart + 40, neverUsesF - 10);

  const b4bStart = Math.max(b4aStart + 20, b4aEnd - 8);
  const b4bEnd = Math.max(b4bStart + 40, biteForceF - 12);

  const b5Start = Math.max(b4bStart + 20, b4bEnd - 8);
  const b5End = Math.max(b5Start + 40, strangeQ_F - 10);

  const b6Start = Math.max(b5Start + 20, b5End - 8);
  const b6End = Math.max(b6Start + 40, cue.len);

  // ---- Beat 1: Hippo vs SUV Scale ----
  const b1Prog = safeRamp(frame, b1Start, b1End, 0, 1);
  const b1Ease = easeInOutCubic(b1Prog);
  const b1Scale = 1.04 + 0.16 * b1Ease;
  const b1PanX = -10 + 20 * b1Ease;
  const b1BrkL = lockPt(1010, 390, b1Scale, b1PanX, 0);
  const b1BrkR = lockPt(1700, 390, b1Scale, b1PanX, 0);
  const b1TonsP = easeOutCubic(safeRamp(frame, twoTonsF - 24, twoTonsF + 14, 0, 1));

  const l1VehA = safeWin(frame, 8, Math.max(28, vehicleF - 6), maleWeightF - 10, maleWeightF);
  const l1WtA = safeWin(frame, maleWeightF - 8, maleWeightF + 8, twoTonsF - 10, twoTonsF);
  const l1TonA = safeWin(frame, twoTonsF - 8, twoTonsF + 6, b1End - 6, b1End);

  // ---- Beat 2: 5 CM Living Kevlar Skin Armor Gauge ----
  const armorRiseP = easeOutCubic(safeRamp(frame, b2Start + 8, skin5cmF + 16, 0, 1));
  const kevlarPulseP = easeOutCubic(safeRamp(frame, kevlarF - 16, kevlarF + 14, 0, 1));
  const l2SuvA = safeWin(frame, b2Start + 4, suvF + 8, skin5cmF - 10, skin5cmF);
  const l2SkinA = safeWin(frame, skin5cmF - 8, skin5cmF + 6, kevlarF - 10, kevlarF);
  const l2KevA = safeWin(frame, kevlarF - 8, kevlarF + 6, b2End - 6, b2End);

  // ---- Beat 3: 150-Degree Jaw Gape + > 1M + Human Torso Scale ----
  const b3Prog = safeRamp(frame, b3Start, b3End, 0, 1);
  const gapeArcP = easeOutCubic(safeRamp(frame, gape150F - 16, gape150F + 22, 0, 1));
  const meterCalP = easeOutCubic(safeRamp(frame, meterWideF - 14, meterWideF + 18, 0, 1));
  const torsoA = safeWin(frame, torsoF - 16, torsoF + 8, b3End - 12, b3End);

  const l3HingeA = safeWin(frame, b3Start + 4, hingeF + 8, gape150F - 10, gape150F);
  const l3GapeA = safeWin(frame, gape150F - 8, gape150F + 6, meterWideF - 10, meterWideF);
  const l3MeterA = safeWin(frame, meterWideF - 8, meterWideF + 6, torsoF - 10, torsoF);
  const l3TorsoA = safeWin(frame, torsoF - 8, torsoF + 6, b3End - 6, b3End);

  // Protractor arc math (-75 deg to +75 deg around right-void pivot cx=1385, cy=560, R=148)
  const gapeDegSpan = 150 * gapeArcP;
  const aTopRad = (-75 * Math.PI) / 180;
  const aCurRad = ((-75 + gapeDegSpan) * Math.PI) / 180;
  const arcR = 148;
  const arcCx = 1385;
  const arcCy = 560;
  const arcX1 = arcCx + Math.cos(aTopRad) * arcR;
  const arcY1 = arcCy + Math.sin(aTopRad) * arcR;
  const arcX2 = arcCx + Math.cos(aCurRad) * arcR;
  const arcY2 = arcCy + Math.sin(aCurRad) * arcR;

  // ---- Beat 4A: 20-Inch Self-Sharpening Lower Canines ----
  const b4aProg = safeRamp(frame, b4aStart, b4aEnd, 0, 1);
  const b4aEase = easeInOutCubic(b4aProg);
  const b4aScale = 1.04 + 0.18 * b4aEase;
  const b4aPanX = -8 + 16 * b4aEase;
  const tuskTipPt = lockPt(965, 340, b4aScale, b4aPanX, 0);
  const tuskBasePt = lockPt(1070, 755, b4aScale, b4aPanX, 0);
  const tuskCalX = Math.max(tuskTipPt[0], tuskBasePt[0]) + 150;
  const tuskCalP = easeOutCubic(safeRamp(frame, cm50F - 18, inch20F + 14, 0, 1));
  const shearSparkA = safeWin(frame, grindF - 14, grindF + 6, b4aEnd - 10, b4aEnd);
  const shearShift = ((Math.max(0, frame - (grindF - 14))) * 4.5) % 160;

  const l4aCowA = safeWin(frame, b4aStart + 4, cowTeethF + 8, ivoryCanF - 10, ivoryCanF);
  const l4aGrowA = safeWin(frame, ivoryCanF - 8, ivoryCanF + 6, cm50F - 10, cm50F);
  const l4a50cmA = safeWin(frame, cm50F - 8, cm50F + 6, grindF - 10, grindF);
  const l4aHoneA = safeWin(frame, grindF - 8, grindF + 6, b4aEnd - 6, b4aEnd);

  // ---- Beat 4B: Built for Combat (Tusks Never Used for Eating) ----
  const b4bProg = safeRamp(frame, b4bStart, b4bEnd, 0, 1);
  const b4bEase = easeInOutCubic(b4bProg);
  const b4bScale = 1.04 + 0.2 * b4bEase;
  const b4bPanX = 10 - 20 * b4bEase;
  const clashPt = lockPt(960, 480, b4bScale, b4bPanX, 0);
  const clashPhase = ((Math.max(0, frame - (combatF - 20))) * 0.05) % 1;
  const clashA = safeRamp(frame, combatF - 16, combatF + 8, 0, 1);

  const l4bNeverA = safeWin(frame, b4bStart + 4, neverUsesF + 8, trimGrassF - 10, trimGrassF);
  const l4bGrassA = safeWin(frame, trimGrassF - 8, trimGrassF + 6, combatF - 10, combatF);
  const l4bCombA = safeWin(frame, combatF - 8, combatF + 6, b4bEnd - 6, b4bEnd);

  // ---- Beat 5: Bite Force Comparison Bars (1,800 PSI vs Lion vs Untested Bull) ----
  const barHippoP = easeOutCubic(safeRamp(frame, psi1800F - 16, psi1800F + 22, 0, 1));
  const newtonShowP = easeOutCubic(safeRamp(frame, newtonsF - 10, newtonsF + 16, 0, 1));
  const barLionP = easeOutCubic(safeRamp(frame, lionF - 12, lionF + 18, 0, 1));
  const barBullP = easeOutCubic(safeRamp(frame, bullMaleF - 10, sensorJawF + 12, 0, 1));

  const l5PsiA = safeWin(frame, b5Start + 4, psi1800F + 6, newtonsF - 10, newtonsF);
  const l5NewtA = safeWin(frame, newtonsF - 8, newtonsF + 6, lionF - 10, lionF);
  const l5LionA = safeWin(frame, lionF - 8, lionF + 6, bullMaleF - 10, bullMaleF);
  const l5BullA = safeWin(frame, bullMaleF - 8, bullMaleF + 6, b5End - 6, b5End);

  // ---- Beat 6: Slow & Clumsy Question Bridge ----
  const b6Prog = safeRamp(frame, b6Start, b6End, 0, 1);
  const l6QuestA = safeWin(frame, b6Start + 4, strangeQ_F + 6, barrelF - 10, barrelF);
  const l6ClumA = safeWin(frame, barrelF - 8, barrelF + 6, awkwardF - 8, awkwardF);
  const l6RightA = safeWin(frame, awkwardF - 4, cue.len - 18, cue.len - 2, cue.len + 2);

  return (
    <div style={{ position: "relative", width: 1920, height: 1080, overflow: "hidden", backgroundColor: SC.bg0 }}>
      <BiomeCanvas biome="jungle-night" seed={14} rayStrength={0.75} />

      {/* BEAT 1: Scale Next to a Safari SUV */}
      <StageBeat frame={frame} from={b1Start} to={b1End} fade={10}>
        <StoryPlate
          src="hippoatnight/media/ch1-hippo-suv-scale.jpg"
          progress={b1Prog}
          zoomFrom={1.04}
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
          {b1TonsP > 0.02 && (
            <g opacity={b1TonsP}>
              <line
                x1={b1BrkL[0]}
                y1={b1BrkL[1]}
                x2={b1BrkL[0] + (b1BrkR[0] - b1BrkL[0]) * b1TonsP}
                y2={b1BrkR[1]}
                stroke={SC.crimson}
                strokeWidth={4}
                strokeDasharray="12 8"
                style={{ filter: svgGlow(SC.crimson, 6) }}
              />
              <line x1={b1BrkL[0]} y1={b1BrkL[1] - 14} x2={b1BrkL[0]} y2={b1BrkL[1] + 14} stroke={SC.crimson} strokeWidth={4} />
              {b1TonsP > 0.9 && (
                <line x1={b1BrkR[0]} y1={b1BrkR[1] - 14} x2={b1BrkR[0]} y2={b1BrkR[1] + 14} stroke={SC.crimson} strokeWidth={4} />
              )}
              <g transform={`translate(${(b1BrkL[0] + b1BrkR[0]) * 0.5 - 140}, ${b1BrkL[1] - 74})`}>
                <rect x={0} y={0} width={280} height={54} rx={12} fill="rgba(16, 8, 12, 0.9)" stroke={SC.crimson} strokeWidth={2} />
                <text x={140} y={36} textAnchor="middle" fontFamily={MONO} fontSize={25} fontWeight={800} fill={SC.crimson}>
                  2,000+ KG
                </text>
              </g>
            </g>
          )}
        </svg>

        {l1VehA > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: l1VehA, pointerEvents: "none" }}>
            <MinimalLabel text="NEXT TO A VEHICLE" color={SC.bone} x={960} y={66} size={56} delay={0} />
          </div>
        )}
        {l1WtA > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: l1WtA, pointerEvents: "none" }}>
            <MinimalLabel text="1,500 TO 1,800 KG" color={SC.amber} x={960} y={66} size={56} delay={0} />
          </div>
        )}
        {l1TonA > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: l1TonA, pointerEvents: "none" }}>
            <MinimalLabel text="OVER 2 METRIC TONS" color={SC.crimson} x={960} y={66} size={58} delay={0} />
          </div>
        )}
      </StageBeat>

      {/* BEAT 2: Living Kevlar 5 cm Skin Armor */}
      <StageBeat frame={frame} from={b2Start} to={b2End} fade={8}>
        <svg
          width={1920}
          height={1080}
          viewBox="0 0 1920 1080"
          style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
        >
          <defs>
            <linearGradient id="h1_armor_slab" gradientUnits="userSpaceOnUse" x1={820} y1={0} x2={1380} y2={0}>
              <stop offset="0%" stopColor="#353f4b" />
              <stop offset="50%" stopColor="#525d6b" />
              <stop offset="100%" stopColor="#28303b" />
            </linearGradient>
          </defs>

          {/* Left: Human skin 2mm sliver */}
          <rect x={440} y={290} width={16} height={470 * armorRiseP} rx={6} fill={SC.teal} style={{ filter: svgGlow(SC.teal, 5) }} />
          <g transform="translate(278, 792)" opacity={clamp01(armorRiseP * 2)}>
            <rect x={0} y={0} width={340} height={54} rx={12} fill="rgba(8, 16, 22, 0.9)" stroke={SC.teal} strokeWidth={2} />
            <text x={170} y={36} textAnchor="middle" fontFamily={MONO} fontSize={22} fontWeight={800} fill={SC.teal}>
              2 MM: HUMAN SKIN
            </text>
          </g>

          {/* Right: 50 mm (5 cm) Layered Hippo Hide Block */}
          <rect
            x={820}
            y={760 - 470 * armorRiseP}
            width={560}
            height={470 * armorRiseP}
            rx={14}
            fill="url(#h1_armor_slab)"
            stroke={kevlarPulseP > 0.3 ? SC.crimson : SC.amber}
            strokeWidth={3.5}
            style={{ filter: svgGlow(kevlarPulseP > 0.3 ? SC.crimson : SC.amber, 7) }}
          />
          {armorRiseP > 0.4 &&
            [0.32, 0.64].map((frac, idx) => (
              <line
                key={idx}
                x1={845}
                y1={760 - 470 * armorRiseP * frac}
                x2={1355}
                y2={760 - 470 * armorRiseP * frac}
                stroke="rgba(226, 232, 240, 0.24)"
                strokeWidth={2}
                strokeDasharray="10 8"
              />
            ))}

          {/* Top-armor kevlar shock deflection arcs */}
          {kevlarPulseP > 0.05 && (
            <g opacity={kevlarPulseP}>
              {[0, 1].map((idx) => (
                <path
                  key={idx}
                  d={`M ${960 - 110 * (idx + 1)},${272 - idx * 18} Q 1100,${236 - idx * 20} ${1240 + 110 * (idx + 1)},${272 - idx * 18}`}
                  fill="none"
                  stroke={SC.crimson}
                  strokeWidth={3}
                  strokeOpacity={0.8 - idx * 0.3}
                />
              ))}
            </g>
          )}

          {/* Horizontal width caliper on Hippo hide block */}
          {armorRiseP > 0.7 && (
            <g opacity={clamp01((armorRiseP - 0.7) * 4)}>
              <line x1={820} y1={796} x2={1380} y2={796} stroke={SC.amber} strokeWidth={3} />
              <line x1={820} y1={782} x2={820} y2={810} stroke={SC.amber} strokeWidth={3} />
              <line x1={1380} y1={782} x2={1380} y2={810} stroke={SC.amber} strokeWidth={3} />
              <rect x={920} y={818} width={360} height={56} rx={12} fill="rgba(16, 10, 8, 0.9)" stroke={SC.amber} strokeWidth={2} />
              <text x={1100} y={855} textAnchor="middle" fontFamily={MONO} fontSize={23} fontWeight={800} fill={SC.amber}>
                50 MM (2 IN) KEVLAR
              </text>
            </g>
          )}
        </svg>

        {l2SuvA > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: l2SuvA, pointerEvents: "none" }}>
            <MinimalLabel text="WEIGHT OF AN SUV" color={SC.bone} x={960} y={68} size={56} delay={0} />
          </div>
        )}
        {l2SkinA > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: l2SkinA, pointerEvents: "none" }}>
            <MinimalLabel text="SKIN 5 CM THICK" color={SC.amber} x={960} y={68} size={58} delay={0} />
          </div>
        )}
        {l2KevA > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: l2KevA, pointerEvents: "none" }}>
            <MinimalLabel text="2 INCHES OF LIVING KEVLAR" color={SC.crimson} x={960} y={68} size={54} delay={0} />
          </div>
        )}
      </StageBeat>

      {/* BEAT 3: 150-Degree Hinge + > 1 Meter + Fits Human Torso */}
      <StageBeat frame={frame} from={b3Start} to={b3End} fade={8}>
        <StoryPlate
          src="hippoatnight/media/ch1-jaw-150-gape.jpg"
          progress={b3Prog}
          zoomFrom={1.08}
          zoomTo={1.2}
          panYFrom={24}
          panYTo={48}
          tintOpacity={0.14}
        />
        <svg
          width={1920}
          height={1080}
          viewBox="0 0 1920 1080"
          style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
        >
          {/* Protractor 150-degree hinge widget in dark right void */}
          {gapeArcP > 0.02 && (
            <g opacity={clamp01(gapeArcP * 3)}>
              <line
                x1={arcCx}
                y1={arcCy}
                x2={arcX1}
                y2={arcY1}
                stroke={SC.amber}
                strokeWidth={3}
                strokeDasharray="8 6"
              />
              <line
                x1={arcCx}
                y1={arcCy}
                x2={arcX2}
                y2={arcY2}
                stroke={SC.crimson}
                strokeWidth={3.5}
              />
              {gapeDegSpan > 2 && (
                <path
                  d={`M ${arcX1.toFixed(1)},${arcY1.toFixed(1)} A ${arcR},${arcR} 0 0,1 ${arcX2.toFixed(1)},${arcY2.toFixed(1)}`}
                  fill="none"
                  stroke={SC.crimson}
                  strokeWidth={6}
                  strokeLinecap="round"
                  style={{ filter: svgGlow(SC.crimson, 8) }}
                />
              )}
              <circle cx={arcCx} cy={arcCy} r={8} fill={SC.amber} />

              <rect x={1395} y={305} width={240} height={54} rx={12} fill="rgba(16, 8, 12, 0.9)" stroke={SC.crimson} strokeWidth={2} />
              <text x={1515} y={341} textAnchor="middle" fontFamily={MONO} fontSize={26} fontWeight={800} fill={SC.crimson}>
                150 DEG
              </text>
            </g>
          )}

          {/* Vertical > 1 Meter caliper on far right */}
          {meterCalP > 0.02 && (
            <g opacity={meterCalP}>
              <line
                x1={1790}
                y1={330}
                x2={1790}
                y2={330 + 440 * meterCalP}
                stroke={SC.teal}
                strokeWidth={4}
                style={{ filter: svgGlow(SC.teal, 6) }}
              />
              <line x1={1770} y1={330} x2={1810} y2={330} stroke={SC.teal} strokeWidth={4} />
              <line x1={1770} y1={330 + 440 * meterCalP} x2={1810} y2={330 + 440 * meterCalP} stroke={SC.teal} strokeWidth={4} />
              <rect x={1616} y={806} width={288} height={54} rx={12} fill="rgba(8, 16, 22, 0.9)" stroke={SC.teal} strokeWidth={2} />
              <text x={1760} y={842} textAnchor="middle" fontFamily={MONO} fontSize={23} fontWeight={800} fill={SC.teal}>
                {"> 1.0 METER"}
              </text>
            </g>
          )}

          {/* Clean pure-SVG human head/torso silhouette standing inside scale span */}
          {torsoA > 0.02 && (
            <g transform="translate(1570, 420)" opacity={torsoA * 0.92}>
              <circle cx={55} cy={38} r={28} fill="rgba(240, 236, 226, 0.14)" stroke={SC.bone} strokeWidth={3} />
              <path
                d="M 10,82 C 10,66 100,66 100,82 L 94,250 C 94,264 16,264 16,250 Z"
                fill="rgba(240, 236, 226, 0.12)"
                stroke={SC.amber}
                strokeWidth={3}
              />
              <text x={55} y={306} textAnchor="middle" fontFamily={MONO} fontSize={18} fontWeight={800} fill={SC.bone}>
                HUMAN TORSO
              </text>
            </g>
          )}
        </svg>

        {l3HingeA > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: l3HingeA, pointerEvents: "none" }}>
            <MinimalLabel text="THE HINGE IN FRONT" color={SC.amber} x={960} y={48} size={52} delay={0} />
          </div>
        )}
        {l3GapeA > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: l3GapeA, pointerEvents: "none" }}>
            <MinimalLabel text="150 DEGREE JAW GAPE" color={SC.crimson} x={960} y={48} size={52} delay={0} />
          </div>
        )}
        {l3MeterA > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: l3MeterA, pointerEvents: "none" }}>
            <MinimalLabel text="OVER 1 METER WIDE" color={SC.teal} x={960} y={48} size={54} delay={0} />
          </div>
        )}
        {l3TorsoA > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: l3TorsoA, pointerEvents: "none" }}>
            <MinimalLabel text="FITS A HUMAN TORSO" color={SC.crimson} x={960} y={48} size={54} delay={0} />
          </div>
        )}
      </StageBeat>

      {/* BEAT 4A: 20-Inch Curved Lower Canines + Honed Glint */}
      <StageBeat frame={frame} from={b4aStart} to={b4aEnd} fade={8}>
        <StoryPlate
          src="hippoatnight/media/ch1-twenty-inch-tusks.jpg"
          progress={b4aProg}
          zoomFrom={1.04}
          zoomTo={1.22}
          panXFrom={-8}
          panXTo={8}
          tintOpacity={0.14}
        />
        <svg
          width={1920}
          height={1080}
          viewBox="0 0 1920 1080"
          style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
        >
          {/* Animated tusk length caliper (Tip: 965,340 -> Base: 1070,755) */}
          {tuskCalP > 0.02 && (
            <g opacity={tuskCalP}>
              <line
                x1={tuskTipPt[0] + 18}
                y1={tuskTipPt[1]}
                x2={tuskCalX}
                y2={tuskTipPt[1]}
                stroke={SC.amber}
                strokeOpacity={0.55}
                strokeWidth={2}
                strokeDasharray="6 6"
              />
              <line
                x1={tuskBasePt[0] + 18}
                y1={tuskBasePt[1]}
                x2={tuskCalX}
                y2={tuskBasePt[1]}
                stroke={SC.amber}
                strokeOpacity={0.55}
                strokeWidth={2}
                strokeDasharray="6 6"
              />
              <line
                x1={tuskCalX}
                y1={tuskBasePt[1]}
                x2={tuskCalX}
                y2={tuskBasePt[1] - (tuskBasePt[1] - tuskTipPt[1]) * tuskCalP}
                stroke={SC.amber}
                strokeWidth={4.5}
                style={{ filter: svgGlow(SC.amber, 7) }}
              />
              <line x1={tuskCalX - 16} y1={tuskBasePt[1]} x2={tuskCalX + 16} y2={tuskBasePt[1]} stroke={SC.amber} strokeWidth={4} />
              {tuskCalP > 0.9 && (
                <line x1={tuskCalX - 16} y1={tuskTipPt[1]} x2={tuskCalX + 16} y2={tuskTipPt[1]} stroke={SC.amber} strokeWidth={4} />
              )}

              <g transform={`translate(${tuskCalX + 34}, ${(tuskTipPt[1] + tuskBasePt[1]) * 0.5 - 30})`}>
                <rect x={0} y={0} width={380} height={60} rx={12} fill="rgba(16, 10, 8, 0.9)" stroke={SC.amber} strokeWidth={2.5} />
                <text x={190} y={39} textAnchor="middle" fontFamily={MONO} fontSize={24} fontWeight={800} fill={SC.amber}>
                  40-50 CM (~20 IN)
                </text>
              </g>
            </g>
          )}

          {/* Bevel self-sharpening glint sweep */}
          {shearSparkA > 0.02 && (
            <line
              x1={tuskTipPt[0] + 10}
              y1={tuskTipPt[1] + 20 + shearShift * b4aScale}
              x2={tuskTipPt[0] + 24}
              y2={tuskTipPt[1] + 62 + shearShift * b4aScale}
              stroke={SC.bone}
              strokeOpacity={shearSparkA * 0.9}
              strokeWidth={4}
              strokeLinecap="round"
              style={{ filter: svgGlow(SC.amber, 9) }}
            />
          )}
        </svg>

        {l4aCowA > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: l4aCowA, pointerEvents: "none" }}>
            <MinimalLabel text="NOT FLAT COW TEETH" color={SC.bone} x={960} y={66} size={56} delay={0} />
          </div>
        )}
        {l4aGrowA > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: l4aGrowA, pointerEvents: "none" }}>
            <MinimalLabel text="NEVER STOP GROWING" color={SC.amber} x={960} y={66} size={56} delay={0} />
          </div>
        )}
        {l4a50cmA > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: l4a50cmA, pointerEvents: "none" }}>
            <MinimalLabel text="40 TO 50 CM TUSKS" color={SC.crimson} x={960} y={66} size={58} delay={0} />
          </div>
        )}
        {l4aHoneA > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: l4aHoneA, pointerEvents: "none" }}>
            <MinimalLabel text="SELF-SHARPENING IVORY" color={SC.amber} x={960} y={66} size={56} delay={0} />
          </div>
        )}
      </StageBeat>

      {/* BEAT 4B: Bull Combat Clash (Built Strictly for Combat) */}
      <StageBeat frame={frame} from={b4bStart} to={b4bEnd} fade={8}>
        <StoryPlate
          src="hippoatnight/media/ch1-bull-combat-clash.jpg"
          progress={b4bProg}
          zoomFrom={1.04}
          zoomTo={1.22}
          panXFrom={10}
          panXTo={-10}
          tintOpacity={0.14}
        />
        <svg
          width={1920}
          height={1080}
          viewBox="0 0 1920 1080"
          style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
        >
          {clashA > 0.02 &&
            [0, 1].map((idx) => {
              const ph = (clashPhase + idx * 0.5) % 1;
              return (
                <circle
                  key={idx}
                  cx={clashPt[0]}
                  cy={clashPt[1]}
                  r={(70 + 185 * ph) * b4bScale}
                  fill="none"
                  stroke={SC.crimson}
                  strokeOpacity={clashA * (1 - ph) * 0.72}
                  strokeWidth={3.5}
                />
              );
            })}
        </svg>

        {l4bNeverA > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: l4bNeverA, pointerEvents: "none" }}>
            <MinimalLabel text="NEVER USED TO EAT" color={SC.teal} x={960} y={66} size={56} delay={0} />
          </div>
        )}
        {l4bGrassA > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: l4bGrassA, pointerEvents: "none" }}>
            <MinimalLabel text="LIPS TRIM THE GRASS" color={SC.emerald} x={960} y={66} size={54} delay={0} />
          </div>
        )}
        {l4bCombA > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: l4bCombA, pointerEvents: "none" }}>
            <MinimalLabel text="BUILT FOR COMBAT" color={SC.crimson} x={960} y={66} size={60} delay={0} />
          </div>
        )}
      </StageBeat>

      {/* BEAT 5: Bite Force Comparison Bars */}
      <StageBeat frame={frame} from={b5Start} to={b5End} fade={8}>
        <svg
          width={1920}
          height={1080}
          viewBox="0 0 1920 1080"
          style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
        >
          <defs>
            <linearGradient id="h1_bite_hippo" gradientUnits="userSpaceOnUse" x1={500} y1={0} x2={1220} y2={0}>
              <stop offset="0%" stopColor="#9d1b28" />
              <stop offset="100%" stopColor={SC.crimson} />
            </linearGradient>
            <linearGradient id="h1_bite_lion" gradientUnits="userSpaceOnUse" x1={500} y1={0} x2={900} y2={0}>
              <stop offset="0%" stopColor="#b06b26" />
              <stop offset="100%" stopColor={SC.amber} />
            </linearGradient>
          </defs>

          <line x1={500} y1={250} x2={500} y2={820} stroke="rgba(226, 232, 240, 0.28)" strokeWidth={2.5} />

          {/* Row 1: HIPPO (FEMALE) 1,800 PSI / 8,000 N */}
          <g opacity={clamp01(barHippoP * 3)}>
            <text x={470} y={348} textAnchor="end" fontFamily={MONO} fontSize={26} fontWeight={800} fill={SC.bone}>
              HIPPO (FEMALE)
            </text>
            <rect
              x={500}
              y={308}
              width={Math.max(4, 720 * barHippoP)}
              height={62}
              rx={10}
              fill="url(#h1_bite_hippo)"
              style={{ filter: svgGlow(SC.crimson, 8) }}
            />
            {barHippoP > 0.35 && (
              <g transform={`translate(${500 + 720 * barHippoP + 24}, 311)`} opacity={clamp01((barHippoP - 0.35) * 3)}>
                <rect x={0} y={0} width={270} height={56} rx={12} fill="rgba(16, 8, 12, 0.9)" stroke={SC.crimson} strokeWidth={2} />
                <text x={135} y={37} textAnchor="middle" fontFamily={MONO} fontSize={24} fontWeight={800} fill={SC.crimson}>
                  1,800 PSI
                </text>
              </g>
            )}
            {newtonShowP > 0.05 && (
              <g transform={`translate(${500 + 720 + 314}, 311)`} opacity={newtonShowP}>
                <rect x={0} y={0} width={240} height={56} rx={12} fill="rgba(16, 12, 8, 0.9)" stroke={SC.amber} strokeWidth={2} />
                <text x={120} y={37} textAnchor="middle" fontFamily={MONO} fontSize={24} fontWeight={800} fill={SC.amber}>
                  8,000 N
                </text>
              </g>
            )}
          </g>

          {/* Row 2: AFRICAN LION (~1,000 PSI) */}
          <g opacity={clamp01(barLionP * 3)}>
            <text x={470} y={538} textAnchor="end" fontFamily={MONO} fontSize={26} fontWeight={800} fill={SC.bone}>
              AFRICAN LION
            </text>
            <rect x={500} y={498} width={Math.max(4, 400 * barLionP)} height={62} rx={10} fill="url(#h1_bite_lion)" />
            {barLionP > 0.4 && (
              <g transform={`translate(${500 + 400 * barLionP + 24}, 501)`} opacity={clamp01((barLionP - 0.4) * 3)}>
                <rect x={0} y={0} width={270} height={56} rx={12} fill="rgba(16, 12, 8, 0.9)" stroke={SC.amber} strokeWidth={2} />
                <text x={135} y={37} textAnchor="middle" fontFamily={MONO} fontSize={24} fontWeight={800} fill={SC.amber}>
                  ~1,000 PSI
                </text>
              </g>
            )}
          </g>

          {/* Row 3: DOMINANT BULL MALE (TOO VIOLENT TO TEST) */}
          <g opacity={clamp01(barBullP * 3)}>
            <text x={470} y={728} textAnchor="end" fontFamily={MONO} fontSize={26} fontWeight={800} fill={SC.crimson}>
              BULL MALE
            </text>
            <rect
              x={500}
              y={688}
              width={Math.max(4, 860 * barBullP)}
              height={62}
              rx={10}
              fill="rgba(230, 57, 70, 0.16)"
              stroke={SC.crimson}
              strokeWidth={3.5}
              strokeDasharray="12 8"
            />
            {barBullP > 0.45 && (
              <g transform={`translate(${500 + 860 * barBullP + 24}, 691)`} opacity={clamp01((barBullP - 0.45) * 3)}>
                <rect x={0} y={0} width={450} height={56} rx={12} fill="rgba(16, 8, 12, 0.92)" stroke={SC.crimson} strokeWidth={2} />
                <text x={225} y={37} textAnchor="middle" fontFamily={MONO} fontSize={22} fontWeight={800} fill={SC.crimson}>
                  TOO VIOLENT TO TEST
                </text>
              </g>
            )}
          </g>
        </svg>

        {l5PsiA > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: l5PsiA, pointerEvents: "none" }}>
            <MinimalLabel text="1,800 PSI CRUSHING FORCE" color={SC.crimson} x={960} y={68} size={54} delay={0} />
          </div>
        )}
        {l5NewtA > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: l5NewtA, pointerEvents: "none" }}>
            <MinimalLabel text="8,000 NEWTONS" color={SC.amber} x={960} y={68} size={58} delay={0} />
          </div>
        )}
        {l5LionA > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: l5LionA, pointerEvents: "none" }}>
            <MinimalLabel text="NEARLY 2X A LION'S BITE" color={SC.crimson} x={960} y={68} size={54} delay={0} />
          </div>
        )}
        {l5BullA > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: l5BullA, pointerEvents: "none" }}>
            <MinimalLabel text="BULL MALES: UNTESTED" color={SC.amber} x={960} y={68} size={58} delay={0} />
          </div>
        )}
      </StageBeat>

      {/* BEAT 6: Question Teaser Bridge */}
      <StageBeat frame={frame} from={b6Start} to={b6End} fade={8}>
        <StoryPlate
          src="hippoatnight/media/ch0-wall-of-muscle.jpg"
          progress={b6Prog}
          zoomFrom={1.1}
          zoomTo={1.24}
          tintOpacity={0.22}
        />

        {l6QuestA > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: l6QuestA, pointerEvents: "none" }}>
            <MinimalLabel text="A STRANGE QUESTION" color={SC.amber} x={960} y={66} size={56} delay={0} />
          </div>
        )}
        {l6ClumA > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: l6ClumA, pointerEvents: "none" }}>
            <MinimalLabel text="SLOW & CLUMSY?" color={SC.bone} x={960} y={66} size={58} delay={0} />
          </div>
        )}
        {l6RightA > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: l6RightA, pointerEvents: "none" }}>
            <MinimalLabel text="RIGHT?" color={SC.crimson} x={960} y={66} size={62} delay={0} />
          </div>
        )}
      </StageBeat>
    </div>
  );
};
