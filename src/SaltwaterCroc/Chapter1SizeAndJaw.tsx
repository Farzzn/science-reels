import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { BiomeCanvas } from "../StoryKit/BiomeCanvas";
import { ExpeditionMap } from "../StoryKit/ExpeditionMap";
import { MinimalLabel } from "../StoryKit/RetentionUI";
import { StageBeat, StoryPlate } from "../StoryKit/StoryPlate";
import { DISPLAY, MONO, SC, clamp01, easeInOutCubic, easeOutCubic, fadeWindow, ramp, svgGlow } from "../StoryKit/theme";
import { makeStoryCue } from "../StoryKit/timing";
import { TIMINGS, WORDS } from "./data";

// Reusable Graphic-Novel Noir crocodile side silhouette (nose at x=0, tail extending left to -100; 100 units = croc length)
const CrocProfile: React.FC<{
  x: number;
  y: number;
  lengthPx: number;
  accent?: string;
  alpha?: number;
}> = ({ x, y, lengthPx, accent = SC.amber, alpha = 1 }) => {
  if (alpha <= 0.01) return null;
  const sc = lengthPx / 100;
  return (
    <g transform={`translate(${x.toFixed(1)}, ${y.toFixed(1)}) scale(${sc.toFixed(4)})`} opacity={clamp01(alpha)}>
      {/* Main armored saltwater crocodile silhouette facing right (nose tip at x=0, tail tip at -100) */}
      <path
        d="M -100,-2.5 C -82,-5.5 -64,-8 -49,-9.5 L -46,-11.8 L -42.5,-9.6 L -39,-12.2 L -35,-9.6 L -31,-12.4 L -27,-9.6 L -23.5,-12 L -19.5,-9.8 L -16.5,-11.8 C -14.2,-12.8 -12.2,-12.6 -10.8,-10.2 C -7.5,-9.2 -3.2,-7.6 0,-5.4 C -0.4,-4.0 -2.4,-3.1 -5.8,-2.7 L -2.2,-1.9 C -5.5,-0.5 -10.5,-0.4 -14.8,0 L -19.5,2.2 L -17.2,9.2 L -23.2,9.2 L -27.2,2.2 L -46.5,2.2 L -51.5,10 L -57.5,10 L -56,1 C -72,1 -88,0 -100,-2.5 Z"
        fill="#040a11"
        stroke={SC.bone}
        strokeOpacity={0.65}
        strokeWidth={0.45}
        strokeLinejoin="round"
      />
      {/* Dorsal osteoderm & eye-ridge amber rim highlight */}
      <path
        d="M -98,-2.7 C -81,-5.5 -64,-8 -49,-9.5 L -46,-11.8 L -42.5,-9.6 L -39,-12.2 L -35,-9.6 L -31,-12.4 L -27,-9.6 L -23.5,-12 L -19.5,-9.8 L -16.5,-11.8 C -14.2,-12.8 -12.2,-12.6 -10.8,-10.2 C -7.5,-9.2 -3.2,-7.6 -0.2,-5.5"
        fill="none"
        stroke={accent}
        strokeOpacity={0.88}
        strokeWidth={0.55}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </g>
  );
};

export const Chapter1SizeAndJaw: React.FC = () => {
  const frame = useCurrentFrame();
  const cue = makeStoryCue(WORDS, TIMINGS, "ch1");

  const femaleF = cue("three meters");
  const maleF = cue("five meters");
  const pickupF = cue("pickup truck");
  const bigF = cue("biggest ones");
  const southPhilF = cue("southern Philippines");
  const lolongF = cue("Lolong");
  const dragF = cue("hundred people");
  const tapeF = cue("tape measure");
  const len617F = cue("six point one seven");
  const mass1075F = cue("one thousand seventy-five");
  const truckF = cue("delivery truck");
  const carF = cue("small car");
  const looksF = cue("looks like this");
  const fifthF = cue("Almost a fifth");
  const sharkF = cue("shark slices");
  const lionF = cue("lion clamps");
  const noChewF = cue("doesn't chew");
  const hydroF = cue("hydraulic press");
  const testedF = cue("When researchers tested");
  const bite3700F = cue("three thousand seven hundred");
  const hyenaF = cue("spotted hyena");
  const harderF = cue("four times harder");
  const raisesF = cue("Which raises");
  const darkWaterF = cue("pitch-black muddy water");
  const strikeF = cue("exact millisecond");

  // Beat windows
  const b1Start = 0;
  const b1End = bigF + 8;

  const b2aStart = Math.max(1, bigF - 8);
  const b2aEnd = dragF + 6;

  const b2bStart = Math.max(b2aStart + 10, dragF - 8);
  const b2bEnd = tapeF + 6;

  const b3aStart = Math.max(b2bStart + 10, tapeF - 6);
  const b3aEnd = looksF + 6;

  const b3bStart = Math.max(b3aStart + 10, looksF - 8);
  const b3bEnd = fifthF + 6;

  const b4aStart = Math.max(b3bStart + 10, fifthF - 6);
  const b4aEnd = sharkF + 4;

  const b4b1Start = Math.max(b4aStart + 10, sharkF - 4);
  const b4b1End = lionF + 4;

  const b4b2Start = Math.max(b4b1Start + 10, lionF - 4);
  const b4b2End = noChewF + 4;

  const b4cStart = Math.max(b4b2Start + 10, noChewF - 4);
  const b4cEnd = testedF + 8;

  const b5Start = Math.max(b4cStart + 10, testedF - 8);
  const b5End = raisesF + 6;

  const b6Start = Math.max(b5Start + 10, raisesF - 6);
  const b6End = cue.len;

  // ---- Beat 1 animations (Human vs 3m Female vs 5m Bull + Pickup Truck) ----
  const b1GridX = 430;
  const b1PxPerMeter = 215; // 6 m = 1290 px -> spans x=430..1720
  const b1BaseY = 792;
  const crocMeters = interpolate(
    frame,
    [0, Math.max(10, femaleF - 4), Math.max(femaleF + 10, maleF), Math.max(maleF + 12, maleF + 34)],
    [0.05, 3.0, 3.2, 5.1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );
  const croc1LenPx = crocMeters * b1PxPerMeter;
  const truckWireA = fadeWindow(frame, pickupF - 10, pickupF + 8, b1End - 10, b1End);

  const l1IntroA = fadeWindow(frame, 8, 22, femaleF - 8, femaleF);
  const l1FemA = fadeWindow(frame, femaleF - 2, femaleF + 8, maleF - 8, maleF);
  const l1MaleA = fadeWindow(frame, maleF - 2, maleF + 10, pickupF - 8, pickupF);
  const l1PickupA = fadeWindow(frame, pickupF - 4, pickupF + 8, b1End - 10, b1End);

  // ---- Beat 2A/2B animations ----
  const b2aProg = ramp(frame, b2aStart, b2aEnd, 0, 1);
  const b2aMapScale = 1.0 + 0.08 * easeInOutCubic(b2aProg);
  const b2aLabel = frame >= lolongF ? "LOLONG - 2011" : "SOUTHERN PHILIPPINES";
  const b2aLabelA = fadeWindow(frame, Math.min(southPhilF, b2aStart + 8), Math.min(southPhilF, b2aStart + 8) + 12, b2aEnd - 8, b2aEnd);

  const b2bProg = ramp(frame, b2bStart, b2bEnd, 0, 1);

  // ---- Beat 3A (6.17m Steel Tape & Delivery Truck) / Beat 3B (Real Lolong photo) ----
  const tapeMeters = interpolate(
    frame,
    [b3aStart + 10, Math.max(b3aStart + 28, len617F + 24)],
    [0.4, 6.17],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );
  const tapePx = (tapeMeters / 6.17) * 1420;
  const truck3A = fadeWindow(frame, truckF - 8, truckF + 8, b3aEnd - 10, b3aEnd);

  const l3LenA = fadeWindow(frame, len617F - 6, len617F + 8, mass1075F - 8, mass1075F);
  const l3MassA = fadeWindow(frame, mass1075F - 4, mass1075F + 8, truckF - 8, truckF);
  const l3CarA = fadeWindow(frame, carF - 14, carF + 6, b3aEnd - 8, b3aEnd);

  const b3bProg = ramp(frame, b3bStart, b3bEnd, 0, 1);

  // ---- Beat 4 (Skull -> Shark -> Lion -> Open Jaw Hydraulic Press) ----
  const b4aProg = ramp(frame, b4aStart, b4aEnd, 0, 1);
  const slashProg = ramp(frame, b4b1Start + 4, b4b1Start + 22, 0, 1);
  const clampProg = ramp(frame, b4b2Start + 4, Math.max(b4b2Start + 18, b4b2End - 14), 0, 1);
  const clampGap = (1 - easeOutCubic(clampProg)) * 78;

  const b4cProg = ramp(frame, b4cStart, b4cEnd, 0, 1);
  const hydroPressProg = ramp(frame, hydroF - 14, hydroF + 8, 0, 1);
  const pistonOffset = (1 - easeOutCubic(hydroPressProg)) * 120;

  // ---- Beat 5 (Bite Force Bar Duel: 3,700 vs ~1,000) ----
  const crocBarProg = easeOutCubic(ramp(frame, bite3700F - 14, bite3700F + 14, 0, 1));
  const lionBarProg = easeOutCubic(ramp(frame, hyenaF - 14, hyenaF + 10, 0, 1));
  const x4A = fadeWindow(frame, harderF - 8, harderF + 6, b5End - 8, b5End);
  const b5TopHdrA = fadeWindow(frame, b5Start + 6, b5Start + 16, harderF - 10, harderF);
  const b5HarderHdrA = fadeWindow(frame, harderF - 6, harderF + 6, b5End - 8, b5End);

  // ---- Beat 6 (Dark Water Hook + Sensory Dots) ----
  const b6Prog = ramp(frame, b6Start, b6End, 0, 1);
  const b6Scale = 1.0 + 0.22 * easeInOutCubic(b6Prog);
  const dotsA = ramp(frame, darkWaterF + 6, Math.max(darkWaterF + 20, strikeF), 0, 1);
  const darkLabelA = fadeWindow(frame, b6Start + 8, b6Start + 20, strikeF - 12, strikeF);
  const knowLabelA = fadeWindow(frame, strikeF - 8, strikeF + 8, b6End - 10, b6End);

  const snoutSensoryDots = [
    [1035, 558],
    [1092, 578],
    [1156, 594],
    [1224, 608],
    [1296, 616],
    [1368, 628],
    [1448, 636],
    [1524, 644],
    [1602, 650],
    [1678, 660],
  ];

  return (
    <div style={{ position: "relative", width: 1920, height: 1080, overflow: "hidden", backgroundColor: SC.bg0 }}>
      <BiomeCanvas biome="jungle-night" seed={19} rayStrength={0.75} />

      {/* BEAT 1: Scale Comparison (Human vs 3m Female vs 5m Bull + Pickup Truck) */}
      <StageBeat frame={frame} from={b1Start} to={b1End} fade={10}>
        <svg
          width={1920}
          height={1080}
          viewBox="0 0 1920 1080"
          style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
        >
          {/* Baseline scale grid 0..6 m */}
          <line x1={220} y1={b1BaseY} x2={1760} y2={b1BaseY} stroke={SC.slate} strokeOpacity={0.45} strokeWidth={2.5} />
          {[0, 1, 2, 3, 4, 5, 6].map((m) => {
            const tx = b1GridX + m * b1PxPerMeter;
            return (
              <g key={m}>
                <line x1={tx} y1={b1BaseY - 12} x2={tx} y2={b1BaseY + 12} stroke={SC.bone} strokeOpacity={0.5} strokeWidth={2} />
                <text x={tx} y={b1BaseY + 42} textAnchor="middle" fontFamily={MONO} fontSize={20} fontWeight={700} fill={SC.slate}>
                  {`${m}M`}
                </text>
              </g>
            );
          })}

          {/* Standing 1.75 m human silhouette facing right at x=300 */}
          <g transform={`translate(300, ${b1BaseY})`}>
            <circle cx={0} cy={-346} r={22} fill="#040a11" stroke={SC.bone} strokeOpacity={0.72} strokeWidth={2} />
            <path
              d="M -26,-314 Q 0,-322 26,-314 L 34,-210 L 18,-210 L 16,-145 L 22,0 L 4,0 L 0,-132 L -4,0 L -22,0 L -16,-145 L -18,-210 L -34,-210 Z"
              fill="#040a11"
              stroke={SC.bone}
              strokeOpacity={0.72}
              strokeWidth={2}
              strokeLinejoin="round"
            />
          </g>

          {/* Faint dashed full-size pickup truck silhouette (~5.0 m = 1075 px) behind crocodile */}
          {truckWireA > 0.01 && (
            <g transform={`translate(${b1GridX}, ${b1BaseY - 12})`} opacity={truckWireA * 0.65}>
              <path
                d="M 35,-62 L 48,-245 L 360,-245 L 445,-362 L 775,-362 L 820,-245 L 1038,-222 L 1052,-62 Z"
                fill="rgba(139, 160, 180, 0.07)"
                stroke={SC.slate}
                strokeWidth={2.4}
                strokeDasharray="10 8"
              />
              <circle cx={215} cy={-56} r={54} fill="#050b12" stroke={SC.slate} strokeWidth={2.4} strokeDasharray="8 6" />
              <circle cx={875} cy={-56} r={54} fill="#050b12" stroke={SC.slate} strokeWidth={2.4} strokeDasharray="8 6" />
            </g>
          )}

          {/* Growing crocodile silhouette starting left at b1GridX and extending right */}
          <CrocProfile
            x={b1GridX + croc1LenPx}
            y={b1BaseY - 110}
            lengthPx={croc1LenPx}
            accent={crocMeters > 3.8 ? SC.amber : SC.teal}
          />
        </svg>

        {l1IntroA > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: l1IntroA, pointerEvents: "none" }}>
            <MinimalLabel text="FIRST, THE SIZE" color={SC.bone} x={960} y={88} size={54} delay={0} />
          </div>
        )}
        {l1FemA > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: l1FemA, pointerEvents: "none" }}>
            <MinimalLabel text="3 METERS" color={SC.teal} x={960} y={88} size={54} delay={0} />
          </div>
        )}
        {l1MaleA > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: l1MaleA, pointerEvents: "none" }}>
            <MinimalLabel text="5 METERS" color={SC.amber} x={960} y={88} size={54} delay={0} />
          </div>
        )}
        {l1PickupA > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: l1PickupA, pointerEvents: "none" }}>
            <MinimalLabel text="LONGER THAN A PICKUP" color={SC.amber} x={960} y={88} size={52} delay={0} />
          </div>
        )}
      </StageBeat>

      {/* BEAT 2A: Bunawan, Southern Philippines Map Pin (Zoom In) */}
      <StageBeat frame={frame} from={b2aStart} to={b2aEnd} fade={10}>
        <div
          style={{
            position: "absolute",
            inset: 0,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            paddingTop: 72,
            transform: `scale(${b2aMapScale.toFixed(4)})`,
          }}
        >
          <ExpeditionMap
            title="SEPTEMBER 2011"
            center={[124, 9]}
            scale={1750}
            width={1180}
            height={660}
            progress={ramp(frame, b2aStart + 4, b2aStart + 44, 0, 1)}
            pins={[{ lon: 125.99, lat: 8.17, label: "BUNAWAN", color: SC.crimson, primary: true }]}
          />
        </div>
        {b2aLabelA > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: b2aLabelA, pointerEvents: "none" }}>
            <MinimalLabel text={b2aLabel} color={SC.bone} x={960} y={64} size={48} delay={0} />
          </div>
        )}
      </StageBeat>

      {/* BEAT 2B: 100 People Pulling Lolong From The Creek (Zoom In) */}
      <StageBeat frame={frame} from={b2bStart} to={b2bEnd} fade={10}>
        <StoryPlate
          src="saltwatercroc/media/ch1-lolong-haul.jpg"
          progress={b2bProg}
          zoomFrom={1.0}
          zoomTo={1.2}
          panXFrom={-12}
          panXTo={14}
          tintOpacity={0.18}
        />
        <MinimalLabel text="100 PEOPLE TO DRAG" color={SC.amber} x={960} y={76} size={54} delay={6} />
      </StageBeat>

      {/* BEAT 3A: Steel Tape Measure 6.17m + 1,075 kg Delivery Truck Scale */}
      <StageBeat frame={frame} from={b3aStart} to={b3aEnd} fade={8}>
        <svg
          width={1920}
          height={1080}
          viewBox="0 0 1920 1080"
          style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
        >
          {/* Faint dashed city delivery truck silhouette */}
          {truck3A > 0.01 && (
            <g transform="translate(260, 740)" opacity={truck3A * 0.55}>
              <path
                d="M 0,-70 L 0,-360 L 1060,-360 L 1090,-260 L 1280,-240 L 1300,-70 Z"
                fill="rgba(139, 160, 180, 0.06)"
                stroke={SC.slate}
                strokeWidth={2.5}
                strokeDasharray="12 8"
              />
              <circle cx={210} cy={-56} r={56} fill="#050b12" stroke={SC.slate} strokeWidth={2.4} strokeDasharray="8 6" />
              <circle cx={1080} cy={-56} r={56} fill="#050b12" stroke={SC.slate} strokeWidth={2.4} strokeDasharray="8 6" />
            </g>
          )}

          {/* Colossal 6.17 m Lolong silhouette clipped dynamically to tape reveal */}
          <defs>
            <clipPath id="ch1_lolong_tape_clip">
              <rect x={250} y={320} width={Math.max(40, tapePx)} height={520} />
            </clipPath>
          </defs>
          <g clipPath="url(#ch1_lolong_tape_clip)">
            <CrocProfile x={1670} y={640} lengthPx={1420} accent={SC.amber} />
          </g>

          {/* Amber surveyor measuring tape bar */}
          <rect x={250} y={770} width={tapePx} height={24} rx={4} fill={SC.amber} style={{ filter: svgGlow(SC.amber, 5) }} />
          {Array.from({ length: 13 }, (_, idx) => {
            const tx = 250 + (idx / 12) * 1420;
            if (tx > 250 + tapePx) return null;
            return <line key={idx} x1={tx} y1={770} x2={tx} y2={786} stroke={SC.bg0} strokeWidth={2.5} />;
          })}
          <text
            x={250 + tapePx}
            y={848}
            textAnchor="middle"
            fontFamily={MONO}
            fontSize={36}
            fontWeight={800}
            fill={SC.amber}
          >
            {`${tapeMeters.toFixed(2)} M`}
          </text>
        </svg>

        {l3LenA > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: l3LenA, pointerEvents: "none" }}>
            <MinimalLabel text="6.17 METERS" color={SC.amber} x={960} y={88} size={58} delay={0} />
          </div>
        )}
        {l3MassA > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: l3MassA, pointerEvents: "none" }}>
            <MinimalLabel text="1,075 KILOGRAMS" color={SC.bone} x={960} y={88} size={58} delay={0} />
          </div>
        )}
        {l3CarA > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: l3CarA, pointerEvents: "none" }}>
            <MinimalLabel text="HEAVIER THAN A CAR" color={SC.crimson} x={960} y={88} size={54} delay={0} />
          </div>
        )}
      </StageBeat>

      {/* BEAT 3B: Real Photograph of Lolong (Zoom In) */}
      <StageBeat frame={frame} from={b3bStart} to={b3bEnd} fade={8}>
        <StoryPlate
          src="saltwatercroc/broll/lolong-croc.jpg"
          progress={b3bProg}
          zoomFrom={1.02}
          zoomTo={1.18}
          panYFrom={6}
          panYTo={-10}
          tintOpacity={0.22}
        />
        <MinimalLabel text="LOLONG - 6.17 M" color={SC.amber} x={960} y={82} size={54} delay={4} />
        <div
          style={{
            position: "absolute",
            left: 44,
            bottom: 34,
            padding: "8px 16px",
            borderRadius: 8,
            background: "rgba(5, 11, 18, 0.84)",
            border: "1px solid rgba(240, 236, 226, 0.22)",
            fontFamily: MONO,
            fontSize: 16,
            fontWeight: 700,
            color: SC.bone,
            letterSpacing: 0.8,
            pointerEvents: "none",
          }}
        >
          Photo: Lara Mesoga / Wikimedia Commons
        </div>
      </StageBeat>

      {/* BEAT 4A: 20% Skull & Jaw Muscle (Zoom In) */}
      <StageBeat frame={frame} from={b4aStart} to={b4aEnd} fade={8}>
        <StoryPlate
          src="saltwatercroc/media/ch1-skull-muscle.jpg"
          progress={b4aProg}
          zoomFrom={1.0}
          zoomTo={1.2}
          tintOpacity={0.14}
        />
        <MinimalLabel text="20% SKULL & JAW" color={SC.bone} x={960} y={78} size={52} delay={4} />
      </StageBeat>

      {/* BEAT 4B-1: Micro Cut - Shark Slices */}
      <StageBeat frame={frame} from={b4b1Start} to={b4b1End} fade={5}>
        <svg
          width={1920}
          height={1080}
          viewBox="0 0 1920 1080"
          style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
        >
          {/* Animated cyan diagonal slice streak + serrated shark tooth */}
          <line
            x1={660}
            y1={360}
            x2={660 + 600 * easeOutCubic(slashProg)}
            y2={360 + 380 * easeOutCubic(slashProg)}
            stroke={SC.teal}
            strokeWidth={7}
            strokeLinecap="round"
            style={{ filter: svgGlow(SC.teal, 8) }}
          />
          <g transform={`translate(${940 + easeOutCubic(slashProg) * 50}, ${510 + easeOutCubic(slashProg) * 35}) rotate(-28)`}>
            <path
              d="M -68,-74 L 0,104 L 68,-74 Q 0,-56 -68,-74 Z"
              fill="#050d16"
              stroke={SC.bone}
              strokeWidth={3}
              strokeLinejoin="round"
            />
          </g>
        </svg>
        <MinimalLabel text="SHARK: SLICES" color={SC.teal} x={960} y={142} size={62} delay={0} />
      </StageBeat>

      {/* BEAT 4B-2: Micro Cut - Lion Clamps */}
      <StageBeat frame={frame} from={b4b2Start} to={b4b2End} fade={5}>
        <svg
          width={1920}
          height={1080}
          viewBox="0 0 1920 1080"
          style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
        >
          {/* Upper & lower lion canine jaws clamping vertically */}
          <g transform={`translate(960, ${460 - clampGap})`}>
            <path d="M -140,-40 L -95,95 L -55,-40 M 55,-40 L 95,95 L 140,-40" fill="#050d16" stroke={SC.amber} strokeWidth={3.5} strokeLinejoin="round" />
          </g>
          <g transform={`translate(960, ${620 + clampGap})`}>
            <path d="M -125,40 L -85,-82 L -45,40 M 45,40 L 85,-82 L 125,40" fill="#050d16" stroke={SC.amber} strokeWidth={3.5} strokeLinejoin="round" />
          </g>
        </svg>
        <MinimalLabel text="LION: CLAMPS" color={SC.amber} x={960} y={142} size={62} delay={0} />
      </StageBeat>

      {/* BEAT 4C: Saltwater Crocodile - Hydraulic Press Open Jaws (Zoom In) */}
      <StageBeat frame={frame} from={b4cStart} to={b4cEnd} fade={8}>
        <StoryPlate
          src="saltwatercroc/media/ch0-open-jaw.jpg"
          progress={b4cProg}
          zoomFrom={1.06}
          zoomTo={1.26}
          tintOpacity={0.16}
        />
        <svg
          width={1920}
          height={1080}
          viewBox="0 0 1920 1080"
          style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
        >
          {/* Heavy hydraulic press compression arrows slamming vertically onto the jaws */}
          <g opacity={clamp01(hydroPressProg * 1.4)}>
            <path
              d={`M 590,${250 - pistonOffset} L 590,${375 - pistonOffset} M 558,${342 - pistonOffset} L 590,${380 - pistonOffset} L 622,${342 - pistonOffset}`}
              fill="none"
              stroke={SC.crimson}
              strokeWidth={7}
              strokeLinecap="round"
              strokeLinejoin="round"
              style={{ filter: svgGlow(SC.crimson, 8) }}
            />
            <path
              d={`M 590,${935 + pistonOffset} L 590,${810 + pistonOffset} M 558,${843 + pistonOffset} L 590,${805 + pistonOffset} L 622,${843 + pistonOffset}`}
              fill="none"
              stroke={SC.crimson}
              strokeWidth={7}
              strokeLinecap="round"
              strokeLinejoin="round"
              style={{ filter: svgGlow(SC.crimson, 8) }}
            />
          </g>
        </svg>
        <MinimalLabel text="HYDRAULIC PRESS" color={SC.amber} x={960} y={76} size={58} delay={4} />
      </StageBeat>

      {/* BEAT 5: 3,700 LBS vs ~1,000 LBS Bite Force Bar Duel */}
      <StageBeat frame={frame} from={b5Start} to={b5End} fade={8}>
        <svg
          width={1920}
          height={1080}
          viewBox="0 0 1920 1080"
          style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
        >
          <defs>
            <linearGradient id="ch1_croc_bar" gradientUnits="userSpaceOnUse" x1={220} y1={0} x2={1440} y2={0}>
              <stop offset="0%" stopColor={SC.crimson} />
              <stop offset="100%" stopColor={SC.amber} />
            </linearGradient>
          </defs>

          {/* Subtle clean dark scale axis */}
          <line x1={220} y1={780} x2={1560} y2={780} stroke={SC.slate} strokeOpacity={0.25} strokeWidth={2} />

          {/* Bar 1: Saltwater Crocodile 3,700 lbs */}
          <text x={220} y={396} fontFamily={DISPLAY} fontSize={36} fontWeight={900} letterSpacing={2} fill={SC.bone}>
            SALTWATER CROC
          </text>
          <rect x={220} y={420} width={1220} height={74} rx={12} fill="rgba(139, 160, 180, 0.08)" />
          <rect
            x={220}
            y={420}
            width={Math.max(12, 1220 * crocBarProg)}
            height={74}
            rx={12}
            fill="url(#ch1_croc_bar)"
            style={{ filter: svgGlow(SC.crimson, 8) }}
          />
          <text
            x={252 + 1220 * crocBarProg}
            y={470}
            fontFamily={MONO}
            fontSize={38}
            fontWeight={800}
            fill={SC.amber}
          >
            {`${Math.round(3700 * crocBarProg).toLocaleString()} LBS`}
          </text>

          {/* Bar 2: Lion / Hyena ~1,000 lbs */}
          <text x={220} y={606} fontFamily={DISPLAY} fontSize={36} fontWeight={900} letterSpacing={2} fill={SC.slate}>
            LION / HYENA
          </text>
          <rect x={220} y={630} width={1220} height={74} rx={12} fill="rgba(139, 160, 180, 0.08)" />
          <rect
            x={220}
            y={630}
            width={Math.max(8, 330 * lionBarProg)}
            height={74}
            rx={12}
            fill={SC.slate}
          />
          <text
            x={252 + 330 * lionBarProg}
            y={680}
            fontFamily={MONO}
            fontSize={34}
            fontWeight={800}
            fill={SC.slate}
          >
            {`~${Math.round(1000 * lionBarProg).toLocaleString()} LBS`}
          </text>

          {/* 4X callout badge on the right */}
          {x4A > 0.01 && (
            <g opacity={x4A} transform="translate(1580, 560)">
              <rect
                x={-96}
                y={-58}
                width={192}
                height={116}
                rx={16}
                fill={SC.bg0}
                stroke={SC.crimson}
                strokeWidth={2.8}
                style={{ filter: svgGlow(SC.crimson, 6) }}
              />
              <text x={0} y={18} textAnchor="middle" fontFamily={DISPLAY} fontSize={72} fontWeight={900} fill={SC.crimson}>
                4X
              </text>
            </g>
          )}
        </svg>

        {b5TopHdrA > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: b5TopHdrA, pointerEvents: "none" }}>
            <MinimalLabel text="BITE FORCE" color={SC.bone} x={960} y={96} size={58} delay={0} />
          </div>
        )}
        {b5HarderHdrA > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: b5HarderHdrA, pointerEvents: "none" }}>
            <MinimalLabel text="NEARLY 4X HARDER" color={SC.crimson} x={960} y={96} size={58} delay={0} />
          </div>
        )}
      </StageBeat>

      {/* BEAT 6: Pitch-Black Water Cliffhanger (Zoom In + Sensory Glints) */}
      <StageBeat frame={frame} from={b6Start} to={b6End} fade={10}>
        <StoryPlate
          src="saltwatercroc/media/ch1-dark-water-hook.jpg"
          progress={b6Prog}
          zoomFrom={1.0}
          zoomTo={1.22}
          tintOpacity={0.18}
        />
        <svg
          width={1920}
          height={1080}
          viewBox="0 0 1920 1080"
          style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
        >
          {dotsA > 0.02 &&
            snoutSensoryDots.map((pt, idx) => {
              const px = 960 + (pt[0] - 960) * b6Scale;
              const py = 540 + (pt[1] - 540) * b6Scale;
              const pulse = 0.55 + 0.45 * Math.sin(frame * 0.24 - idx * 0.65);
              return (
                <circle
                  key={idx}
                  cx={px}
                  cy={py}
                  r={4.2 + pulse * 2.2}
                  fill={SC.amber}
                  fillOpacity={dotsA * (0.45 + 0.5 * pulse)}
                  style={{ filter: svgGlow(SC.amber, 6) }}
                />
              );
            })}
        </svg>

        {darkLabelA > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: darkLabelA, pointerEvents: "none" }}>
            <MinimalLabel text="TOTAL DARKNESS" color={SC.bone} x={960} y={96} size={56} delay={0} />
          </div>
        )}
        {knowLabelA > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: knowLabelA, pointerEvents: "none" }}>
            <MinimalLabel text="HOW DOES IT KNOW?" color={SC.crimson} x={960} y={96} size={58} delay={0} />
          </div>
        )}
      </StageBeat>
    </div>
  );
};
