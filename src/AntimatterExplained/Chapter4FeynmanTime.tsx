import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { C, MONO, svgGlow } from "../FiveHundredMileEmail/theme";
import {
  CleanPortrait,
  CleanStage,
  LikePromptToast,
  MinimalLabel,
} from "../CosmicSpeedLimit/ui";
import { makeAmCue } from "./timing";
import { clamp01, easeInOutCubic, easeOutCubic } from "../OneWayLight/visuals";
import { GammaWave, ParticleOrb } from "./visuals";

// ===========================================================================
// Chapter 4 — Picture 2: Moving Backward in Time (Strict Voice Sync, No Punches)
// ===========================================================================
export const Chapter4FeynmanTime: React.FC = () => {
  const frame = useCurrentFrame();
  const cue = makeAmCue("ch4");
  const len = cue.len;

  const t1940s = cue("nineteen forties");
  const tFeynman = cue("Richard Feynman");
  const tElecForward = cue("negatively charged electron traveling forward");
  const tFlipTime = cue("flip the flow of time");
  const tPosForward = cue("positively charged positron moving forward");
  const tWatchStory = cue("Watch what that does");
  const tFromLeft = cue("electron flying along from the left");
  const tSplits = cue("high-energy photon suddenly splits");
  const tPair = cue("pair creation");
  const tSlams = cue("slams into our original electron");
  const tAnnih = cue("flash of light");
  const tThree = cue("three separate particles");
  const tStopSlicing = cue("stop slicing time frame by frame");
  const tBouncesBack = cue("bounces backward in time");
  const tZigzag = cue("unbroken zigzag worldline");
  const tPhoneCall = cue("late-night phone calls");
  const tSpring1940 = cue("spring of nineteen forty");
  const tSameElec = cue("same electron");
  const tAsMany = cue("as many positrons");
  const tLike = cue("hit the like button");

  // Stage 1: Minkowski empty map -> 1940s Stueckelberg/Feynman -> e- forward -> flipped backward -> e+ forward
  const axesP = easeOutCubic(frame / Math.max(25, t1940s));
  const feynmanIn = easeOutCubic((frame - t1940s) / 26);
  const elecLineP = easeOutCubic((frame - tElecForward) / 34);
  const flipP = easeInOutCubic((frame - tFlipTime) / 36);

  // Stage 2: Strict Progressive Zigzag Build (starts right at tWatchStory!)
  const leg1P = easeOutCubic((frame - tFromLeft) / 30);
  const leg2SplitP = easeOutCubic((frame - tSplits) / 34);
  const leg3SlamP = easeOutCubic((frame - tSlams) / 30);
  const sliceIn = easeOutCubic((frame - tAnnih) / 24);
  const sliceY = interpolate(
    frame,
    [tAnnih + 6, Math.max(tAnnih + 45, tStopSlicing)],
    [770, 210],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );
  const stopSliceFade = 1 - clamp01((frame - tStopSlicing) / 26);
  const zigzagTrace = easeInOutCubic(
    (frame - tStopSlicing) / Math.max(60, tZigzag - tStopSlicing + 22),
  );
  const backwardBannerP = easeOutCubic((frame - tBouncesBack) / 20);

  // Parametric point along N-zigzag: P0(540,770) -> C1(860,300) -> C2(1140,660) -> P3(1440,210)
  const pSeg1 = clamp01(zigzagTrace * 3);
  const pSeg2 = clamp01((zigzagTrace - 1 / 3) * 3);
  const pSeg3 = clamp01((zigzagTrace - 2 / 3) * 3);
  let tracerX = 540;
  let tracerY = 770;
  let tracerIsPositron = false;
  if (zigzagTrace < 1 / 3) {
    tracerX = interpolate(pSeg1, [0, 1], [540, 860]);
    tracerY = interpolate(pSeg1, [0, 1], [770, 300]);
  } else if (zigzagTrace < 2 / 3) {
    tracerIsPositron = true;
    tracerX = interpolate(pSeg2, [0, 1], [860, 1140]);
    tracerY = interpolate(pSeg2, [0, 1], [300, 660]);
  } else {
    tracerX = interpolate(pSeg3, [0, 1], [1140, 1440]);
    tracerY = interpolate(pSeg3, [0, 1], [660, 210]);
  }

  // Stage 3: Late-night phone call -> Spring 1940 -> One-Electron Universe -> 50/50 catch -> Like Toast
  const yr1940In = easeOutCubic((frame - tSpring1940) / 22);
  const webExpand = easeOutCubic((frame - tSameElec) / Math.max(45, tAsMany - tSameElec));
  const equalRatioP = clamp01((frame - tAsMany) / 30);

  return (
    <AbsoluteFill>
      {/* STAGE 1: Spacetime Axes first -> 1940s & Feynman -> e- forward -> flipped e+ */}
      <CleanStage from={0} to={tWatchStory + 12} fade={14}>
        {frame >= t1940s - 6 && (
          <div
            style={{
              position: "absolute",
              top: 52,
              left: 0,
              right: 0,
              display: "flex",
              justifyContent: "center",
              opacity: feynmanIn,
            }}
          >
            <div
              style={{
                padding: "8px 28px",
                borderRadius: 12,
                background: "rgba(12, 22, 52, 0.92)",
                border: `2px solid ${C.gold}`,
                fontFamily: MONO,
                fontSize: 26,
                fontWeight: 900,
                letterSpacing: 2.5,
                color: C.gold,
              }}
            >
              1940s · ERNST STUECKELBERG &amp; RICHARD FEYNMAN
            </div>
          </div>
        )}

        {frame >= tFeynman - 10 && (
          <div
            style={{
              position: "absolute",
              left: 115,
              top: 225,
              opacity: clamp01((frame - (tFeynman - 10)) / 22),
            }}
          >
            <CleanPortrait
              src="antimatter/media/feynman.jpg"
              name="RICHARD FEYNMAN"
              year="1940s · SPACETIME VIEW"
              credit="Public Domain · Wikimedia"
              accent={C.gold}
              width={385}
              height={460}
              objectPosition="50% 18%"
            />
          </div>
        )}

        <svg width={1920} height={1080} viewBox="0 0 1920 1080">
          <g transform="translate(1210, 495)">
            {/* Empty spacetime axes */}
            <line x1={-320} y1={240} x2={340} y2={240} stroke={C.white} strokeWidth={3} opacity={axesP} />
            <line x1={-320} y1={240} x2={-320} y2={-270} stroke={C.white} strokeWidth={3} opacity={axesP} />
            <text x={320} y={278} textAnchor="end" fontFamily={MONO} fontSize={22} fontWeight={800} fill={C.dim}>
              SPACE (x) →
            </text>
            <text x={-328} y={-288} fontFamily={MONO} fontSize={22} fontWeight={800} fill={C.white}>
              ↑ TIME (t)
            </text>

            {/* Electron worldline drawn ONLY starting at tElecForward */}
            {frame >= tElecForward - 4 && (
              <g opacity={elecLineP}>
                <line
                  x1={-135}
                  y1={200}
                  x2={interpolate(elecLineP, [0, 1], [-135, -45])}
                  y2={interpolate(elecLineP, [0, 1], [200, -210])}
                  stroke={C.cyan}
                  strokeWidth={7}
                  strokeLinecap="round"
                  style={{ filter: svgGlow(C.cyan, 8) }}
                />
                {elecLineP > 0.7 && <polygon points="-45,-210 -69,-182 -35,-176" fill={C.cyan} />}
                <ParticleOrb
                  x={interpolate(clamp01((frame - tElecForward) / Math.max(30, tFlipTime - tElecForward)), [0, 1], [-135, -45])}
                  y={interpolate(clamp01((frame - tElecForward) / Math.max(30, tFlipTime - tElecForward)), [0, 1], [200, -210])}
                  r={22}
                  kind="electron"
                />
                <text x={-85} y={-232} textAnchor="middle" fontFamily={MONO} fontSize={22} fontWeight={800} fill={C.cyan}>
                  e⁻ FORWARD (+t)
                </text>
              </g>
            )}

            {/* Backward mirror drawn ONLY at tFlipTime */}
            {flipP > 0.04 && (
              <g opacity={flipP}>
                <text x={15} y={10} textAnchor="middle" fontFamily={MONO} fontSize={36} fontWeight={800} fill={C.gold}>
                  ≡
                </text>
                <line
                  x1={105}
                  y1={-210}
                  x2={interpolate(flipP, [0, 1], [105, 205])}
                  y2={interpolate(flipP, [0, 1], [-210, 200])}
                  stroke={C.red}
                  strokeWidth={7}
                  strokeLinecap="round"
                  style={{ filter: svgGlow(C.red, 8) }}
                />
                <polygon points="158,0 130,-20 164,-28" fill={C.red} />
                <text x={175} y={-230} textAnchor="middle" fontFamily={MONO} fontSize={22} fontWeight={800} fill={C.red}>
                  {frame >= tPosForward ? "e⁺ FORWARD (+t)!" : "e⁻ BACKWARD (−t)"}
                </text>
              </g>
            )}
          </g>
        </svg>
        <MinimalLabel
          text={
            frame >= tPosForward
              ? "e⁻ BACKWARD IN TIME ≡ e⁺ FORWARD"
              : frame >= tFlipTime
                ? "REVERSE THE FLOW OF TIME (−t)"
                : frame >= t1940s
                  ? "STUECKELBERG & FEYNMAN · 1940s"
                  : "PICTURE 2 · MINKOWSKI SPACETIME MAP"
          }
          sub={frame >= tFlipTime ? "IDENTICAL MATHEMATICS" : "SPACE SIDEWAYS · TIME UPWARD"}
          color={frame >= tFlipTime ? C.gold : C.cyan}
          x={960}
          size={38}
          y={910}
        />
      </CleanStage>

      {/* STAGE 2: Progressive Zigzag Build (No KineticPunch!) */}
      <CleanStage from={tWatchStory} to={tPhoneCall + 12} fade={14}>
        {/* Unobstructed top banner when bouncing backward in time */}
        {frame >= tBouncesBack - 4 && (
          <div
            style={{
              position: "absolute",
              top: 52,
              left: 0,
              right: 0,
              display: "flex",
              justifyContent: "center",
              opacity: backwardBannerP,
            }}
          >
            <div
              style={{
                padding: "10px 32px",
                borderRadius: 12,
                background: "rgba(38, 10, 22, 0.92)",
                border: `2.5px solid ${C.red}`,
                fontFamily: MONO,
                fontSize: 28,
                fontWeight: 900,
                letterSpacing: 2.5,
                color: C.red,
              }}
            >
              BOUNCING BACKWARD IN TIME (−t) → APPEARS AS POSITRON
            </div>
          </div>
        )}

        <svg width={1920} height={1080} viewBox="0 0 1920 1080">
          <line x1={380} y1={810} x2={1560} y2={810} stroke="rgba(127, 147, 196, 0.45)" strokeWidth={2.5} />
          <line x1={380} y1={810} x2={380} y2={160} stroke="rgba(127, 147, 196, 0.45)" strokeWidth={2.5} />
          <text x={396} y={182} fontFamily={MONO} fontSize={22} fontWeight={800} fill={C.white}>
            ↑ TIME
          </text>
          <text x={1550} y={845} textAnchor="end" fontFamily={MONO} fontSize={22} fontWeight={800} fill={C.dim}>
            SPACE →
          </text>

          {/* Leg 1: Incoming electron from left drawn progressively */}
          {frame >= tFromLeft - 6 && (
            <line
              x1={540}
              y1={770}
              x2={interpolate(leg1P, [0, 1], [540, 860])}
              y2={interpolate(leg1P, [0, 1], [770, 300])}
              stroke={C.cyan}
              strokeWidth={7}
              style={{ filter: svgGlow(C.cyan, 8) }}
            />
          )}

          {/* Leg 2 & 3: Gamma IN -> splits into e+ (to C1) & e- (up-right) on tSplits / tSlams */}
          {frame >= tSplits - 6 && (
            <>
              <GammaWave x1={1020} y1={805} x2={1140} y2={660} progress={leg2SplitP} color={C.gold} label="γ IN" />
              <line
                x1={1140}
                y1={660}
                x2={interpolate(leg2SplitP, [0, 1], [1140, 1440])}
                y2={interpolate(leg2SplitP, [0, 1], [660, 210])}
                stroke={C.cyan}
                strokeWidth={7}
                style={{ filter: svgGlow(C.cyan, 8) }}
              />
              <line
                x1={1140}
                y1={660}
                x2={interpolate(Math.max(leg2SplitP * 0.55, leg3SlamP), [0, 1], [1140, 860])}
                y2={interpolate(Math.max(leg2SplitP * 0.55, leg3SlamP), [0, 1], [660, 300])}
                stroke={C.red}
                strokeWidth={7}
                style={{ filter: svgGlow(C.red, 8) }}
              />
              {frame >= tPair - 4 && (
                <>
                  <circle cx={1140} cy={660} r={10} fill={C.gold} />
                  <text x={1210} y={670} fontFamily={MONO} fontSize={20} fontWeight={800} fill={C.gold}>
                    PAIR CREATION
                  </text>
                </>
              )}
            </>
          )}

          {/* Annihilation vertex & γ OUT revealed cleanly at tAnnih */}
          {frame >= tAnnih - 4 && (
            <>
              <GammaWave x1={860} y1={300} x2={980} y2={150} progress={clamp01((frame - tAnnih) / 28)} color={C.gold} label="γ OUT" />
              <circle cx={860} cy={300} r={10} fill={C.gold} />
              <text x={715} y={285} textAnchor="end" fontFamily={MONO} fontSize={20} fontWeight={800} fill={C.gold}>
                ANNIHILATION
              </text>
            </>
          )}

          {/* Rising Frame-by-Frame Scanner Bar & 3 Intersection Dots */}
          {frame >= tAnnih && stopSliceFade > 0.02 && (
            <g opacity={sliceIn * stopSliceFade}>
              <line x1={420} y1={sliceY} x2={1500} y2={sliceY} stroke={C.gold} strokeWidth={3} strokeDasharray="10 8" />
              <text x={1515} y={sliceY + 7} fontFamily={MONO} fontSize={20} fontWeight={800} fill={C.gold}>
                {frame >= tThree ? "3 PARTICLES" : "NOW SLICE"}
              </text>
              {sliceY >= 300 && sliceY <= 660 && (
                <>
                  <circle cx={interpolate(sliceY, [300, 770], [860, 540], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })} cy={sliceY} r={12} fill={C.cyan} />
                  <circle cx={interpolate(sliceY, [300, 660], [860, 1140], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })} cy={sliceY} r={12} fill={C.red} />
                  <circle cx={interpolate(sliceY, [210, 660], [1440, 1140], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })} cy={sliceY} r={12} fill={C.cyan} />
                </>
              )}
            </g>
          )}

          {/* Continuous Tracer Along Unbroken Zigzag */}
          {frame >= tStopSlicing && (
            <ParticleOrb
              x={tracerX}
              y={tracerY}
              r={26}
              kind={tracerIsPositron ? "positron" : "electron"}
              label={tracerIsPositron ? undefined : "1 ELECTRON"}
              sub={tracerIsPositron ? "e⁺ (BACKWARD)" : undefined}
            />
          )}
        </svg>
        <MinimalLabel
          text={
            frame >= tZigzag
              ? "ONE CONTINUOUS ZIGZAG WORLDLINE"
              : frame >= tThree
                ? "FRAME-BY-FRAME LOOKS LIKE 3 PARTICLES"
                : "PAIR CREATION & ANNIHILATION IN SPACETIME"
          }
          sub={
            frame >= tStopSlicing
              ? "ONE PARTICLE TURNING CORNERS IN TIME"
              : "SLICING TIME HIDES THE TRUE PATH"
          }
          color={frame >= tStopSlicing ? C.gold : C.cyan}
          x={960}
          size={38}
          y={915}
        />
      </CleanStage>

      {/* STAGE 3: Late-Night Phone Call -> Spring 1940 -> John Wheeler Web -> 50/50 Catch -> Like */}
      <CleanStage from={tPhoneCall} to={len} fade={14}>
        <svg width={1920} height={1080} viewBox="0 0 1920 1080">
          {frame >= tSpring1940 - 6 && (
            <g opacity={yr1940In}>
              <rect x={570} y={110} width={780} height={68} rx={14} fill="rgba(12, 22, 52, 0.92)" stroke={C.gold} strokeWidth={2.5} />
              <text x={960} y={154} textAnchor="middle" fontFamily={MONO} fontSize={28} fontWeight={900} fill={C.gold}>
                SPRING 1940 · PRINCETON · JOHN WHEELER
              </text>
            </g>
          )}

          {/* Giant repeating zigzag cosmos web revealed cleanly when "same electron" is spoken */}
          {frame >= tSameElec - 8 &&
            [0, 1, 2, 3, 4].map((idx) => {
              const bx = 340 + idx * 290;
              const visible = clamp01(webExpand * 5 - idx * 0.7);
              return (
                <g key={idx} opacity={visible * 0.9}>
                  <line x1={bx} y1={720} x2={bx + 145} y2={240} stroke={C.cyan} strokeWidth={5} />
                  <line x1={bx + 145} y1={240} x2={bx + 290} y2={720} stroke={C.red} strokeWidth={5} />
                </g>
              );
            })}

          {frame < tSameElec && (
            <text x={960} y={465} textAnchor="middle" fontFamily={MONO} fontSize={36} fontWeight={800} fill={C.cyan}>
              &ldquo;FEYNMAN, I KNOW WHY EVERY ELECTRON IS IDENTICAL...&rdquo;
            </text>
          )}

          {equalRatioP > 0.05 && (
            <g transform="translate(960, 480)" opacity={equalRatioP}>
              <rect x={-470} y={-92} width={940} height={184} rx={20} fill="rgba(6, 12, 30, 0.94)" stroke={C.red} strokeWidth={3} />
              <text y={-18} textAnchor="middle" fontFamily={MONO} fontSize={30} fontWeight={800} fill={C.white}>
                FEYNMAN&apos;S CATCH: SHOULD BE 50% e⁻ / 50% e⁺
              </text>
              <text y={36} textAnchor="middle" fontFamily={MONO} fontSize={26} fontWeight={800} fill={C.red}>
                WHERE ARE ALL THE POSITRONS?!
              </text>
            </g>
          )}
        </svg>
        <MinimalLabel
          text={equalRatioP > 0.2 ? "THE GREATEST MYSTERY IN COSMOLOGY" : "ONE ELECTRON ZIGZAGGING THROUGH TIME?"}
          sub="ONLY ONE QUESTION LEFT: WHY SO LITTLE ANTIMATTER?"
          color={equalRatioP > 0.2 ? C.red : C.cyan}
          x={960}
          size={38}
          y={890}
        />
        <LikePromptToast
          at={tLike}
          dur={Math.max(100, len - tLike - 18)}
          label="HIT LIKE IF THAT REWIRED ANTIMATTER"
        />
      </CleanStage>
    </AbsoluteFill>
  );
};
