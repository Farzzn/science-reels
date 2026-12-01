import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { C, INTER, MONO, svgGlow } from "../FiveHundredMileEmail/theme";
import { CleanStage, MinimalLabel } from "../CosmicSpeedLimit/ui";
import { makeAmCue } from "./timing";
import { clamp01, easeInOutCubic, easeOutCubic } from "../OneWayLight/visuals";
import { GammaWave, NucleonSphere, ParticleOrb } from "./visuals";

// ===========================================================================
// Chapter 0 — The Textbook Lie: Why Neutral Particles Have Evil Twins
// ===========================================================================
export const Chapter0Hook: React.FC = () => {
  const frame = useCurrentFrame();
  const cue = makeAmCue("ch0");
  const len = cue.len;

  const tAntiElec = cue("antielectron is just a positive electron");
  const tAntiProt = cue("antiproton is just a negative proton");
  const tFlip = cue("Flip the electric charge");
  const tClean = cue("It sounds clean");
  const tTidy = cue("It sounds tidy");
  const tMystery = cue("misses the real mystery");
  const tNeutron = cue("look at a neutron");
  const tZero = cue("electric charge of zero");
  const tFlipZero = cue("Flip zero");
  const tRule = cue("By the textbook rule");
  const t1956 = cue("nineteen fifty-six");
  const tBerkeley = cue("discovered the antineutron");
  const tAnnihilate = cue("violently annihilate");
  const tQuarks = cue("three smaller building blocks called quarks");
  const tAntiQuarks = cue("three antiquarks");
  const tMagField = cue("magnetic field pointing opposite to its spin");
  const tQuestion = cue("why is the universe forced");
  const tQuestionEnd = cue("every single matter particle");
  const tSqrt = cue("square root");
  const t1928 = cue("nineteen twenty-eight");

  // Stage 1 (0 -> tNeutron): Rebuilt sleek Textbook Mirror Prism -> Polarity Switch -> Fracture
  const cardIn = easeOutCubic(frame / Math.max(24, tAntiElec));
  const row1Shoot = easeInOutCubic(
    (frame - tAntiElec) / Math.max(28, tAntiProt - tAntiElec - 4),
  );
  const row2Shoot = easeInOutCubic(
    (frame - tAntiProt) / Math.max(28, tFlip - tAntiProt - 4),
  );
  const switchFlip = easeOutCubic((frame - tFlip) / 24);
  const cleanPop = easeOutCubic((frame - tClean) / 14);
  const tidyPop = easeOutCubic((frame - tTidy) / 14);
  const crackP = easeOutCubic((frame - tMystery) / 20);

  // Stage 2 (tNeutron -> tQuarks): 1956 Berkeley Neutron (0) vs Antineutron (0)
  const nEnter = easeOutCubic((frame - tNeutron) / 36);
  const yr1956Pop = easeOutCubic((frame - t1956) / 22);
  const antiEnter = easeOutCubic((frame - tBerkeley) / 36);
  const collideP = easeInOutCubic(
    (frame - tAnnihilate) / Math.max(30, tQuarks - tAnnihilate - 18),
  );
  const impactRing = clamp01((frame - (tAnnihilate + 22)) / 42);

  // Stage 3 (tQuarks -> tQuestion): Internal Quarks & Inverted B-Field
  const quarksOpen = clamp01(
    (frame - (tQuarks + 8)) / Math.max(40, tAntiQuarks - tQuarks + 16),
  );
  const spinMag = clamp01((frame - tMagField) / 36);
  const quarkDrift = interpolate(
    frame,
    [tQuarks, Math.max(tQuarks + 60, tQuestion)],
    [0.95, 1.05],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );

  // Stage 4 (tQuestion -> len): Word-by-word top headline + mirror split -> 1928 Square Root
  const mirrorSplit = easeOutCubic(
    (frame - tQuestion) / Math.max(45, tSqrt - tQuestion),
  );
  const qWords = ["WHY", "MUST", "THE", "TWIN", "EXIST?"];
  const qSpan = Math.max(50, tQuestionEnd - tQuestion);
  const sqrtReveal = easeOutCubic(
    (frame - tSqrt) / Math.max(24, len - tSqrt - 14),
  );
  const yr1928Pop = easeOutCubic((frame - t1928) / 18);

  return (
    <AbsoluteFill>
      {/* STAGE 1 (0:00 - 0:28): Sleek Mirror Prism Textbook Card */}
      <CleanStage from={0} to={tNeutron + 12} fade={14}>
        <svg width={1920} height={1080} viewBox="0 0 1920 1080">
          <defs>
            <linearGradient
              id="ch0PrismBeam"
              gradientUnits="userSpaceOnUse"
              x1={420}
              y1={460}
              x2={1500}
              y2={460}
            >
              <stop offset="0%" stopColor={C.cyan} stopOpacity={0.85} />
              <stop offset="50%" stopColor="#ffffff" stopOpacity={0.95} />
              <stop offset="100%" stopColor={C.red} stopOpacity={0.85} />
            </linearGradient>
            <linearGradient
              id="ch0LensGlow"
              gradientUnits="userSpaceOnUse"
              x1={960}
              y1={230}
              x2={960}
              y2={690}
            >
              <stop offset="0%" stopColor={C.gold} stopOpacity={0} />
              <stop offset="25%" stopColor={C.gold} stopOpacity={0.85} />
              <stop offset="75%" stopColor={C.cyan} stopOpacity={0.85} />
              <stop offset="100%" stopColor={C.cyan} stopOpacity={0} />
            </linearGradient>
          </defs>

          {/* Architectural Dark-Glass Textbook Frame drawing in smoothly */}
          <g
            opacity={cardIn}
            transform={`translate(960, 465) scale(${0.94 + 0.06 * cardIn}) translate(-960, -465)`}
          >
            <rect
              x={290}
              y={175}
              width={1340}
              height={580}
              rx={24}
              fill="rgba(7, 14, 34, 0.88)"
              stroke={crackP > 0.1 ? C.red : "rgba(62, 224, 255, 0.42)"}
              strokeWidth={3}
            />
            {/* Top header bar */}
            <rect
              x={290}
              y={175}
              width={1340}
              height={68}
              rx={24}
              fill="rgba(14, 28, 66, 0.85)"
            />
            <text
              x={960}
              y={219}
              textAnchor="middle"
              fontFamily={MONO}
              fontSize={26}
              fontWeight={800}
              letterSpacing={3}
              fill={switchFlip > 0.2 ? C.gold : C.cyan}
            >
              {switchFlip > 0.2
                ? "TEXTBOOK CLICHÉ: FLIP THE ELECTRIC CHARGE (+ ↔ −)"
                : "PHYSICS 101 · ANTIMATTER RULE"}
            </text>

            {/* Matter vs Antimatter Column Headers */}
            <text
              x={520}
              y={278}
              textAnchor="middle"
              fontFamily={MONO}
              fontSize={22}
              fontWeight={800}
              fill={C.cyan}
            >
              MATTER
            </text>
            <text
              x={1400}
              y={278}
              textAnchor="middle"
              fontFamily={MONO}
              fontSize={22}
              fontWeight={800}
              fill={C.red}
            >
              ANTIMATTER
            </text>

            {/* Central Vertical Polarity Mirror Lens */}
            <line
              x1={960}
              y1={255}
              x2={960}
              y2={715}
              stroke="url(#ch0LensGlow)"
              strokeWidth={5}
            />
            <rect
              x={892}
              y={434}
              width={136}
              height={50}
              rx={12}
              fill="#061026"
              stroke={C.gold}
              strokeWidth={2.5}
            />
            <text
              x={960}
              y={467}
              textAnchor="middle"
              fontFamily={MONO}
              fontSize={22}
              fontWeight={900}
              fill={C.gold}
            >
              × (−1)
            </text>

            {/* Row 1: Electron (-) -> Mirror -> Antielectron (+) */}
            {frame >= tAntiElec - 10 && (
              <g opacity={clamp01((frame - (tAntiElec - 10)) / 18)}>
                <line
                  x1={520}
                  y1={368}
                  x2={520 + 880 * row1Shoot}
                  y2={368}
                  stroke="url(#ch0PrismBeam)"
                  strokeWidth={4}
                  strokeDasharray="10 8"
                />
                <ParticleOrb
                  x={520}
                  y={368}
                  r={32}
                  kind="electron"
                  label="ELECTRON (−)"
                />
                {row1Shoot > 0.35 && (
                  <ParticleOrb
                    x={interpolate(
                      clamp01((row1Shoot - 0.35) / 0.65),
                      [0, 1],
                      [960, 1400],
                    )}
                    y={368}
                    r={32}
                    kind="positron"
                    label="ANTIELECTRON (+)"
                    alpha={clamp01((row1Shoot - 0.35) * 3)}
                  />
                )}
              </g>
            )}

            {/* Row 2: Proton (+) -> Mirror -> Antiproton (-) */}
            {frame >= tAntiProt - 10 && (
              <g opacity={clamp01((frame - (tAntiProt - 10)) / 18)}>
                <line
                  x1={520}
                  y1={608}
                  x2={520 + 880 * row2Shoot}
                  y2={608}
                  stroke="url(#ch0PrismBeam)"
                  strokeWidth={4}
                  strokeDasharray="10 8"
                />
                <NucleonSphere
                  x={520}
                  y={608}
                  radius={54}
                  kind="proton"
                  label="PROTON (+)"
                />
                {row2Shoot > 0.35 && (
                  <NucleonSphere
                    x={interpolate(
                      clamp01((row2Shoot - 0.35) / 0.65),
                      [0, 1],
                      [960, 1400],
                    )}
                    y={608}
                    radius={54}
                    kind="antiproton"
                    label="ANTIPROTON (−)"
                    alpha={clamp01((row2Shoot - 0.35) * 3)}
                  />
                )}
              </g>
            )}

            {/* "CLEAN ✓" and "TIDY ✓" Stamps */}
            {cleanPop > 0.05 && (
              <g transform={`translate(450, 705) scale(${0.85 + 0.15 * cleanPop})`} opacity={cleanPop}>
                <rect x={-105} y={-26} width={210} height={52} rx={12} fill="rgba(61,255,160,0.14)" stroke={C.green} strokeWidth={2.5} />
                <text y={8} textAnchor="middle" fontFamily={MONO} fontSize={24} fontWeight={800} fill={C.green}>
                  CLEAN ✓
                </text>
              </g>
            )}
            {tidyPop > 0.05 && (
              <g transform={`translate(1470, 705) scale(${0.85 + 0.15 * tidyPop})`} opacity={tidyPop}>
                <rect x={-105} y={-26} width={210} height={52} rx={12} fill="rgba(61,255,160,0.14)" stroke={C.green} strokeWidth={2.5} />
                <text y={8} textAnchor="middle" fontFamily={MONO} fontSize={24} fontWeight={800} fill={C.green}>
                  TIDY ✓
                </text>
              </g>
            )}

            {/* Crimson Fault Cracks at "misses the real mystery" */}
            {crackP > 0.02 && (
              <g opacity={crackP} style={{ filter: svgGlow(C.red, 10) }}>
                <polyline
                  points="960,465 820,380 650,395 440,260"
                  fill="none"
                  stroke={C.red}
                  strokeWidth={6}
                  strokeLinecap="round"
                />
                <polyline
                  points="960,465 1120,360 1280,390 1510,275"
                  fill="none"
                  stroke={C.red}
                  strokeWidth={6}
                  strokeLinecap="round"
                />
                <polyline
                  points="960,465 810,560 640,590 420,700"
                  fill="none"
                  stroke={C.red}
                  strokeWidth={6}
                  strokeLinecap="round"
                />
                <polyline
                  points="960,465 1110,570 1310,605 1520,715"
                  fill="none"
                  stroke={C.red}
                  strokeWidth={6}
                  strokeLinecap="round"
                />
              </g>
            )}
          </g>
        </svg>
        <MinimalLabel
          text={
            frame >= tFlip
              ? "JUST FLIP THE ELECTRIC CHARGE?"
              : "WHAT SCHOOL TEXTBOOKS TEACH"
          }
          sub={
            frame >= tClean
              ? "CLEAN · TIDY · AND COMPLETELY WRONG"
              : "PLUS BECOMES MINUS · MINUS BECOMES PLUS"
          }
          color={frame >= tFlip ? C.gold : C.cyan}
          x={960}
          size={38}
          y={890}
        />
      </CleanStage>

      {/* STAGE 2: Neutron (0) vs Antineutron (0) + 1956 Berkeley Badge */}
      <CleanStage from={tNeutron} to={tQuarks + 14} fade={14}>
        <svg width={1920} height={1080} viewBox="0 0 1920 1080">
          {/* Prominent 1956 Year Badge synced strictly to "nineteen fifty-six" */}
          {frame >= t1956 - 4 && (
            <g
              transform={`translate(960, 145) scale(${0.86 + 0.14 * yr1956Pop})`}
              opacity={yr1956Pop}
            >
              <rect
                x={-230}
                y={-40}
                width={460}
                height={80}
                rx={16}
                fill="rgba(16, 26, 56, 0.92)"
                stroke={C.gold}
                strokeWidth={3}
                style={{ filter: svgGlow(C.gold, 10) }}
              />
              <text
                y={12}
                textAnchor="middle"
                fontFamily={MONO}
                fontSize={36}
                fontWeight={900}
                letterSpacing={3}
                fill={C.gold}
              >
                1956 · UC BERKELEY
              </text>
            </g>
          )}

          {/* Incoming Neutron */}
          <NucleonSphere
            x={interpolate(nEnter, [0, 1], [380, 620]) + collideP * 305}
            y={490}
            radius={108}
            kind="neutron"
            label="NEUTRON"
            chargeText={frame >= tZero ? "CHARGE = 0" : undefined}
            alpha={1 - impactRing * 0.85}
          />

          {/* Zero flip paradox equation */}
          {frame >= tFlipZero && frame < tBerkeley + 18 && (
            <g
              transform="translate(960, 275)"
              opacity={
                clamp01((frame - tFlipZero) / 16) *
                (1 - clamp01((frame - tBerkeley) / 22))
              }
            >
              <rect
                x={-240}
                y={-42}
                width={480}
                height={84}
                rx={12}
                fill="rgba(10, 20, 48, 0.85)"
                stroke={C.cyan}
                strokeWidth={2}
              />
              <text
                y={10}
                textAnchor="middle"
                fontFamily={MONO}
                fontSize={34}
                fontWeight={800}
                fill={C.white}
              >
                −( 0 ) = 0 ???
              </text>
            </g>
          )}

          {/* Incoming Antineutron (1956 Berkeley) */}
          {frame >= tBerkeley - 8 && (
            <NucleonSphere
              x={interpolate(antiEnter, [0, 1], [1540, 1300]) - collideP * 305}
              y={490}
              radius={108}
              kind="antineutron"
              label="ANTINEUTRON"
              chargeText="CHARGE = 0 · 1956"
              alpha={antiEnter * (1 - impactRing * 0.85)}
            />
          )}

          {/* Annihilation energy burst */}
          {impactRing > 0.02 && (
            <g transform="translate(960, 490)">
              <circle
                r={36 + impactRing * 390}
                fill="none"
                stroke={C.gold}
                strokeWidth={7 * (1 - impactRing * 0.5)}
                opacity={1 - impactRing * 0.7}
                style={{ filter: svgGlow(C.gold, 14) }}
              />
              <circle
                r={18 + impactRing * 240}
                fill={C.red}
                opacity={(1 - impactRing) * 0.45}
              />
              <GammaWave
                x1={0}
                y1={0}
                x2={-460}
                y2={-180}
                progress={impactRing}
                color={C.gold}
              />
              <GammaWave
                x1={0}
                y1={0}
                x2={460}
                y2={180}
                progress={impactRing}
                color={C.gold}
              />
              <GammaWave
                x1={0}
                y1={0}
                x2={420}
                y2={-210}
                progress={impactRing}
                color={C.red}
              />
              <GammaWave
                x1={0}
                y1={0}
                x2={-420}
                y2={210}
                progress={impactRing}
                color={C.red}
              />
            </g>
          )}
        </svg>
        <MinimalLabel
          text={
            frame >= tAnnihilate
              ? "VIOLENT ANNIHILATION · ZERO CHARGE"
              : frame >= tRule
                ? "ZERO HAS NO OPPOSITE"
                : "CHARGE = 0"
          }
          sub={
            frame >= t1956
              ? "DISCOVERED AT BERKELEY · 1956"
              : "NEUTRON PARADOX"
          }
          color={frame >= tAnnihilate ? C.gold : C.cyan}
          x={960}
          size={38}
          y={880}
        />
      </CleanStage>

      {/* STAGE 3 (1:17 praised section): Internal Quarks (u d d vs ū d̄ d̄) + Inverted B-Field */}
      <CleanStage from={tQuarks} to={tQuestion + 12} fade={14}>
        <svg
          width={1920}
          height={1080}
          viewBox="0 0 1920 1080"
          style={{
            transform: `scale(${quarkDrift})`,
            transformOrigin: "center center",
          }}
        >
          <defs>
            <linearGradient
              id="ch0MirrorGrad"
              gradientUnits="userSpaceOnUse"
              x1={600}
              y1={490}
              x2={1320}
              y2={490}
            >
              <stop offset="0%" stopColor={C.cyan} />
              <stop offset="50%" stopColor={C.gold} />
              <stop offset="100%" stopColor={C.red} />
            </linearGradient>
          </defs>

          <line
            x1={960}
            y1={200}
            x2={960}
            y2={790}
            stroke="rgba(255, 194, 77, 0.35)"
            strokeWidth={2}
            strokeDasharray="10 10"
          />

          <line
            x1={735}
            y1={490}
            x2={1185}
            y2={490}
            stroke="url(#ch0MirrorGrad)"
            strokeWidth={3}
            strokeDasharray="8 8"
            opacity={quarksOpen}
          />

          <NucleonSphere
            x={590}
            y={490}
            radius={156}
            kind="neutron"
            quarksOpen={quarksOpen}
            showSpinMag={spinMag}
            label="NEUTRON (u d d)"
            chargeText="+⅔ −⅓ −⅓ = 0 · BARYON +1"
          />

          {frame >= tAntiQuarks - 10 && (
            <NucleonSphere
              x={1330}
              y={490}
              radius={156}
              kind="antineutron"
              quarksOpen={quarksOpen}
              showSpinMag={spinMag}
              alpha={clamp01((frame - (tAntiQuarks - 10)) / 22)}
              label="ANTINEUTRON (ū d̄ d̄)"
              chargeText="−⅔ +⅓ +⅓ = 0 · BARYON −1"
            />
          )}
        </svg>
        <MinimalLabel
          text={
            frame >= tMagField
              ? "EVERY QUANTUM NUMBER FLIPPED"
              : "QUARKS vs ANTIQUARKS"
          }
          sub={
            frame >= tMagField
              ? "BARYON NUMBER · INTERNAL CHARGE · MAGNETIC MOMENT"
              : "FRACTIONAL CHARGES CANCEL TO ZERO"
          }
          color={frame >= tMagField ? C.gold : C.cyan}
          x={960}
          size={38}
          y={910}
        />
      </CleanStage>

      {/* STAGE 4: TOP WORD-BY-WORD "WHY MUST THE TWIN EXIST?" -> 1928 Square Root */}
      <CleanStage from={tQuestion} to={len} fade={14}>
        {/* Large Top-Edge Word-by-Word Title */}
        <div
          style={{
            position: "absolute",
            top: 66,
            left: 0,
            right: 0,
            display: "flex",
            justifyContent: "center",
            gap: 24,
            fontFamily: INTER,
            fontSize: 64,
            fontWeight: 900,
            letterSpacing: 3,
            opacity: 1 - clamp01((frame - (tSqrt - 12)) / 20),
          }}
        >
          {qWords.map((word, idx) => {
            const wStart = tQuestion + (idx / qWords.length) * qSpan * 0.72;
            const wp = easeOutCubic((frame - wStart) / 14);
            const isTWIN = word === "TWIN";
            return (
              <span
                key={word}
                style={{
                  color: isTWIN ? C.red : C.white,
                  opacity: wp,
                  transform: `translateY(${(1 - wp) * 18}px)`,
                  textShadow: `0 0 22px ${isTWIN ? C.red : C.cyan}66`,
                }}
              >
                {word}
              </span>
            );
          })}
        </div>

        <svg width={1920} height={1080} viewBox="0 0 1920 1080">
          {/* Symmetric mirrored particle tracks */}
          <path
            d={`M ${960 - 420 * mirrorSplit},640 Q ${960 - 200 * mirrorSplit},390 960,520`}
            fill="none"
            stroke={C.cyan}
            strokeWidth={6}
            style={{ filter: svgGlow(C.cyan, 10) }}
          />
          <path
            d={`M ${960 + 420 * mirrorSplit},640 Q ${960 + 200 * mirrorSplit},390 960,520`}
            fill="none"
            stroke={C.red}
            strokeWidth={6}
            style={{ filter: svgGlow(C.red, 10) }}
          />
          <ParticleOrb
            x={960 - 380 * mirrorSplit}
            y={625}
            r={30}
            kind="electron"
            label="MATTER"
            alpha={mirrorSplit}
          />
          <ParticleOrb
            x={960 + 380 * mirrorSplit}
            y={625}
            r={30}
            kind="positron"
            label="MIRROR TWIN"
            alpha={mirrorSplit}
          />

          {/* 1928 Square Root reveal */}
          {sqrtReveal > 0.02 && (
            <g
              transform={`translate(960, ${interpolate(sqrtReveal, [0, 1], [540, 460])}) scale(${0.86 + 0.14 * sqrtReveal})`}
              opacity={sqrtReveal}
            >
              <rect
                x={-370}
                y={-125}
                width={740}
                height={250}
                rx={22}
                fill="rgba(5, 11, 28, 0.94)"
                stroke={C.gold}
                strokeWidth={3}
                style={{ filter: svgGlow(C.gold, 10) }}
              />
              <text
                x={-285}
                y={22}
                fontFamily="Georgia, serif"
                fontSize={126}
                fontWeight={700}
                fill={C.gold}
                style={{ filter: svgGlow(C.gold, 10) }}
              >
                √
              </text>
              <line
                x1={-215}
                y1={-76}
                x2={315}
                y2={-76}
                stroke={C.gold}
                strokeWidth={5}
              />
              <text
                x={55}
                y={2}
                textAnchor="middle"
                fontFamily={MONO}
                fontSize={44}
                fontWeight={800}
                fill={C.white}
              >
                p²c² + m²c⁴
              </text>
              {yr1928Pop > 0.05 && (
                <text
                  x={0}
                  y={84}
                  textAnchor="middle"
                  fontFamily={MONO}
                  fontSize={30}
                  fontWeight={900}
                  letterSpacing={4}
                  fill={C.cyan}
                  opacity={yr1928Pop}
                >
                  1928 · THE SQUARE ROOT
                </text>
              )}
            </g>
          )}
        </svg>

        {frame >= tSqrt && (
          <MinimalLabel
            text="IT FELL OUT OF A SQUARE ROOT"
            sub={frame >= t1928 ? "NINETEEN TWENTY-EIGHT" : "EXACT SYMMETRY IN MATTER"}
            color={C.gold}
            x={960}
            size={38}
            y={890}
          />
        )}
      </CleanStage>
    </AbsoluteFill>
  );
};
