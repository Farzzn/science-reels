import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { C, INTER, MONO, svgGlow } from "../FiveHundredMileEmail/theme";
import { MinimalLabel } from "../CosmicSpeedLimit/ui";
import { makeOomCue } from "./timing";
import {
  BadgeBox,
  CalloutCard,
  FactModelPill,
  KineticIllustration,
  StageBeat,
  SvgArrow,
  SvgCross,
  clamp01,
  ramp,
} from "../SolarDarkMatter/visuals";

const cue = makeOomCue("ch0");

const SHARDS = [
  { dx: -260, dy: -180, rot: -48, pts: "-75,-75 10,-90 -15,-10" },
  { dx: 18, dy: -240, rot: 26, pts: "-15,-85 80,-75 20,-12" },
  { dx: 250, dy: -165, rot: 54, pts: "20,-85 85,-10 5,15" },
  { dx: -290, dy: 25, rot: -62, pts: "-88,-18 -10,-12 -72,72" },
  { dx: 295, dy: 30, rot: 45, pts: "12,-10 88,-18 76,68" },
  { dx: -220, dy: 210, rot: -34, pts: "-78,68 -8,14 14,88" },
  { dx: 220, dy: 205, rot: 39, pts: "10,12 82,66 -12,86" },
  { dx: -15, dy: 245, rot: -18, pts: "-40,22 38,18 4,90" },
];

const GLUON_SPARKS = [
  { ang0: 0, r: 165, speed: 2.3, col: C.cyan },
  { ang0: 62, r: 205, speed: -1.8, col: C.gold },
  { ang0: 128, r: 145, speed: 2.9, col: "#c084ff" },
  { ang0: 195, r: 225, speed: -2.1, col: C.cyan },
  { ang0: 255, r: 175, speed: 2.5, col: C.gold },
  { ang0: 312, r: 215, speed: -1.6, col: "#c084ff" },
];

export const Chapter0ParadoxHook: React.FC = () => {
  const frame = useCurrentFrame();

  // Strictly monotonic cue anchors mapped to ch0 words.json
  const fKg = Math.max(40, cue("seventy kilograms", -0.2));
  const fLb = Math.max(fKg + 40, cue("fifty-four pounds", -0.2));
  const fQuestion = Math.max(fLb + 45, cue("deceptively simple question", -0.2));
  const fMadeOf = Math.max(fQuestion + 45, cue("actually made of", -0.2));

  const fPopSci = Math.max(fMadeOf + 45, cue("pop-science video", -0.25));
  const fHiggsClaim = Math.max(fPopSci + 85, cue("Higgs field gives everything", -0.2));
  const fShock = Math.max(fHiggsClaim + 60, cue("shock that catches", -0.2));
  const fTextbook = Math.max(fShock + 65, cue("textbook modern physics", -0.2));

  const fReached = Math.max(fTextbook + 45, cue("reached inside every single atom", -0.2));
  const fBareMass = Math.max(fReached + 70, cue("bare, Higgs-given masses", -0.2));
  const fBarely = Math.max(fBareMass + 65, cue("barely one percent", -0.2));
  const fPerson = Math.max(fBarely + 65, cue("seventy-kilogram person", -0.2));
  const fWaterBottle = Math.max(fPerson + 75, cue("single bottle of water", -0.2));

  const fOther99 = Math.max(fWaterBottle + 55, cue("ninety-nine percent", -0.2));
  const fEnergy = Math.max(fOther99 + 75, cue("pure trapped energy", -0.2));
  const fZeroMass = Math.max(fEnergy + 65, cue("individually weigh strictly zero", -0.2));

  const fPause = Math.max(fZeroMass + 55, cue("pause right there", -0.2));
  const fZeroPlusZero = Math.max(fPause + 70, cue("zero plus zero", -0.2));
  const fWhySpend = Math.max(fZeroPlusZero + 60, cue("why did physicists spend", -0.2));
  const fBillions = Math.max(fWhySpend + 40, cue("billions of dollars", -0.2));

  const fRoadmap = Math.max(fBillions + 65, cue("walk through four clear steps", -0.35));
  const fStep1 = Math.max(fRoadmap + 45, cue("First, what mass", -0.2));
  const fStep2 = Math.max(fStep1 + 110, cue("Second, zooming inside", -0.2));
  const fStep3 = Math.max(fStep2 + 100, cue("Third, throwing away", -0.2));
  const fStep4 = Math.max(fStep3 + 115, cue("And fourth, the live", -0.2));

  // Beat 1 continuous animations
  const stepPulse = ramp(frame, 8, fKg, 0, 1);
  const kgVal = ramp(frame, fKg, fLb - 10, 0, 70.0);
  const lbAlpha = ramp(frame, fLb, fLb + 18, 0, 1);
  const scanAppear = ramp(frame, fQuestion, fQuestion + 22, 0, 1);
  const scanY = 325 + ((Math.sin((frame - fQuestion) * 0.1) + 1) * 0.5) * 405;
  const atomReveal = ramp(frame, fMadeOf, fMadeOf + 24, 0, 1);

  // Beat 2 continuous animations
  const playheadProg = ramp(frame, fPopSci, fShock, 0.08, 0.92);
  const claimAlpha = ramp(frame, fHiggsClaim, fHiggsClaim + 16, 0, 1);
  const shockProg = ramp(frame, fShock, fShock + 20, 0, 1);
  const textbookAlpha = ramp(frame, fTextbook, fTextbook + 18, 0, 1);

  // Beat 3 continuous animations
  const tier1 = ramp(frame, fReached, fReached + 20, 0, 1);
  const tier2 = ramp(frame, fReached + 24, fReached + 44, 0, 1);
  const tier3 = ramp(frame, fBareMass, fBareMass + 22, 0, 1);
  const barDrain = ramp(frame, fBarely, fBarely + 32, 0, 1);
  const higgsPct = Math.round(interpolate(barDrain, [0, 1], [100, 1]));
  const barGoldW = interpolate(barDrain, [0, 1], [1200, 18]);
  const bottleAppear = ramp(frame, fPerson, fPerson + 24, 0, 1);
  const waterFill = ramp(frame, fWaterBottle, fWaterBottle + 30, 0.05, 0.72);

  // Beat 4 continuous animations
  const shatterProg = ramp(frame, fOther99 + 18, fOther99 + 54, 0, 1);
  const stormAlpha = ramp(frame, fOther99 + 26, fEnergy + 10, 0, 1);
  const ringsAlpha = ramp(frame, fEnergy, fEnergy + 22, 0, 1);
  const zeroBadgeAlpha = ramp(frame, fZeroMass, fZeroMass + 18, 0, 1);

  // Beat 5 continuous animations
  const pauseDim = ramp(frame, fPause, fPause + 18, 0, 1);
  const eqAlpha = ramp(frame, fZeroPlusZero, fZeroPlusZero + 20, 0, 1);
  const cernFade = ramp(frame, fWhySpend, fWhySpend + 24, 0, 1);
  const billionsAlpha = ramp(frame, fBillions, fBillions + 20, 0, 1);

  // Beat 6 continuous animations
  const boardAlpha = ramp(frame, fRoadmap, fRoadmap + 20, 0, 1);
  const s1Alpha = ramp(frame, fStep1, fStep1 + 18, 0, 1);
  const s2Alpha = ramp(frame, fStep2, fStep2 + 18, 0, 1);
  const s3Alpha = ramp(frame, fStep3, fStep3 + 18, 0, 1);
  const s4Alpha = ramp(frame, fStep4, fStep4 + 18, 0, 1);
  const eqFlip = 0.5 + 0.5 * Math.sin(Math.max(0, frame - fStep1) * 0.06);

  return (
    <AbsoluteFill>
      {/* ===================== BEAT 1: Bathroom Scale -> 70 KG Wireframe Scan ===================== */}
      <StageBeat frame={frame} from={0} to={fPopSci + 8} fade={10}>
        <KineticIllustration
          src="originofmass/media/ch0-bathroom-scale.jpg"
          progress={ramp(frame, 0, fPopSci, 0, 1)}
          zoomFrom={1.0}
          zoomTo={1.12}
          panYFrom={14}
          panYTo={-10}
          tintOpacity={0.14}
        />
        <svg
          width={1920}
          height={1080}
          viewBox="0 0 1920 1080"
          style={{ position: "absolute", inset: 0 }}
        >
          <defs>
            <linearGradient
              id="ch0_scan_grad"
              gradientUnits="userSpaceOnUse"
              x1={760}
              y1={scanY - 40}
              x2={760}
              y2={scanY + 40}
            >
              <stop offset="0%" stopColor={C.cyan} stopOpacity={0} />
              <stop offset="50%" stopColor={C.cyan} stopOpacity={0.65} />
              <stop offset="100%" stopColor={C.cyan} stopOpacity={0} />
            </linearGradient>
            <radialGradient
              id="ch0_step_glow"
              gradientUnits="userSpaceOnUse"
              cx={960}
              cy={720}
              r={260}
            >
              <stop offset="0%" stopColor={C.cyan} stopOpacity={0.42} />
              <stop offset="100%" stopColor={C.cyan} stopOpacity={0} />
            </radialGradient>
          </defs>

          {/* Footstep pulse landing on scale platform */}
          <ellipse
            cx={960}
            cy={725}
            rx={190 + stepPulse * 70}
            ry={48 + stepPulse * 16}
            fill="url(#ch0_step_glow)"
            opacity={1 - scanAppear * 0.65}
          />
          {frame < fQuestion + 25 && (
            <g opacity={clamp01(stepPulse * 1.4) * (1 - scanAppear * 0.7)}>
              <ellipse
                cx={892}
                cy={718}
                rx={30}
                ry={54}
                transform="rotate(-14 892 718)"
                fill="none"
                stroke={C.cyan}
                strokeWidth={2.6}
                strokeDasharray="6 5"
              />
              <ellipse
                cx={1028}
                cy={714}
                rx={30}
                ry={54}
                transform="rotate(14 1028 714)"
                fill="none"
                stroke={C.cyan}
                strokeWidth={2.6}
                strokeDasharray="6 5"
              />
            </g>
          )}

          {/* Animated Digital Scale HUD Readout */}
          <g
            transform={`translate(960, ${235 - scanAppear * 22})`}
            opacity={ramp(frame, 18, fKg + 10, 0, 1)}
          >
            <rect
              x={-260}
              y={-64}
              width={520}
              height={128}
              rx={18}
              fill="#061026"
              fillOpacity={0.92}
              stroke={C.cyan}
              strokeWidth={2.5}
              style={{ filter: svgGlow(C.cyan, 8) }}
            />
            <text
              x={0}
              y={-22}
              textAnchor="middle"
              fontFamily={MONO}
              fontSize={18}
              fontWeight={700}
              letterSpacing={2.2}
              fill={C.dim}
            >
              BATHROOM SCALE READOUT
            </text>
            <text
              x={0}
              y={34}
              textAnchor="middle"
              fontFamily={MONO}
              fontSize={52}
              fontWeight={800}
              fill={C.white}
            >
              {kgVal.toFixed(1)} KG
            </text>
          </g>

          {/* 154 LB equivalence pill */}
          <BadgeBox
            x={1375}
            y={235 - scanAppear * 22}
            text="~ 154 LB"
            color={C.gold}
            fontSize={24}
            alpha={lbAlpha}
          />

          {/* Wireframe human silhouette + atomic rings revealed during X-ray scan */}
          {scanAppear > 0.02 && (
            <g opacity={scanAppear}>
              {/* Clean geometric wireframe person standing centered on scale */}
              <g
                fill="none"
                stroke={C.cyan}
                strokeOpacity={0.78}
                strokeWidth={2.6}
                style={{ filter: svgGlow(C.cyan, 6) }}
              >
                <circle cx={960} cy={368} r={35} />
                <path d="M 886,456 Q 960,420 1034,456 L 1018,610 L 902,610 Z" />
                <line x1={886} y1={456} x2={854} y2={595} strokeLinecap="round" />
                <line x1={1034} y1={456} x2={1066} y2={595} strokeLinecap="round" />
                <line x1={925} y1={610} x2={912} y2={758} strokeLinecap="round" />
                <line x1={995} y1={610} x2={1008} y2={758} strokeLinecap="round" />
              </g>

              {/* Glowing sweeping horizontal X-ray scan beam */}
              <rect
                x={760}
                y={scanY - 28}
                width={400}
                height={56}
                fill="url(#ch0_scan_grad)"
              />
              <line
                x1={760}
                y1={scanY}
                x2={1160}
                y2={scanY}
                stroke={C.white}
                strokeWidth={2.5}
              />

              {/* Concentric atomic orbitals glowing inside chest */}
              {atomReveal > 0.02 && (
                <g transform="translate(960, 520)" opacity={atomReveal}>
                  {[0, 60, 120].map((deg, idx) => (
                    <ellipse
                      key={idx}
                      cx={0}
                      cy={0}
                      rx={46}
                      ry={17}
                      transform={`rotate(${deg + frame * 1.4})`}
                      fill="none"
                      stroke={idx === 1 ? C.gold : C.cyan}
                      strokeWidth={2.2}
                    />
                  ))}
                  <circle
                    cx={0}
                    cy={0}
                    r={7 + Math.sin(frame * 0.16) * 2}
                    fill={C.gold}
                    style={{ filter: svgGlow(C.gold, 8) }}
                  />
                </g>
              )}
            </g>
          )}
        </svg>

        {frame >= fQuestion && (
          <MinimalLabel
            text="WHAT IS 70 KG ACTUALLY MADE OF?"
            sub="THE QUANTUM ANATOMY OF WEIGHT"
            color={C.cyan}
            x={960}
            y={38}
            size={34}
            delay={fQuestion}
          />
        )}
      </StageBeat>

      {/* ===================== BEAT 2: Pop-Science Myth vs. 1% Textbook Fact ===================== */}
      <StageBeat frame={frame} from={fPopSci - 4} to={fReached + 8} fade={10}>
        <KineticIllustration
          src="originofmass/media/ch0-higgs-myth.jpg"
          progress={ramp(frame, fPopSci, fReached, 0, 1)}
          zoomFrom={1.0}
          zoomTo={1.1}
          panXFrom={-16}
          panXTo={16}
          tintOpacity={0.22}
        />
        <svg
          width={1920}
          height={1080}
          viewBox="0 0 1920 1080"
          style={{ position: "absolute", inset: 0 }}
        >
          <FactModelPill kind="fact" x={960} y={54} alpha={shockProg} />

          {/* Mock pop-science video card */}
          <g
            transform={`translate(960, 445) rotate(${-shockProg * 2.4})`}
            opacity={1 - shockProg * 0.18}
          >
            <rect
              x={-450}
              y={-185}
              width={900}
              height={370}
              rx={22}
              fill="#060f26"
              fillOpacity={0.94}
              stroke={shockProg > 0.25 ? C.red : C.cyan}
              strokeWidth={3}
              style={{
                filter: svgGlow(shockProg > 0.25 ? C.red : C.cyan, 10),
              }}
            />
            <text
              x={-410}
              y={-132}
              fontFamily={MONO}
              fontSize={20}
              fontWeight={700}
              letterSpacing={2}
              fill={C.dim}
            >
              POP-SCIENCE CLAIM
            </text>

            {/* Play icon / subtle ripple ring inside card */}
            <circle
              cx={0}
              cy={-28}
              r={46 + Math.sin(frame * 0.12) * 3}
              fill="#11224d"
              stroke={C.gold}
              strokeWidth={2.5}
              opacity={1 - claimAlpha * 0.35}
            />
            <path
              d="M -12,-46 L 22,-28 L -12,-10 Z"
              fill={C.gold}
              opacity={1 - claimAlpha * 0.35}
            />

            {/* Higgs = 100% banner */}
            <g opacity={claimAlpha}>
              <text
                x={0}
                y={66}
                textAnchor="middle"
                fontFamily={INTER}
                fontSize={40}
                fontWeight={800}
                fill={C.gold}
              >
                THE HIGGS FIELD = 100% OF MASS?
              </text>
              {shockProg > 0.3 && (
                <line
                  x1={-335}
                  y1={53}
                  x2={-335 + 670 * clamp01((shockProg - 0.3) / 0.6)}
                  y2={53}
                  stroke={C.red}
                  strokeWidth={6}
                  strokeLinecap="round"
                />
              )}
            </g>

            {/* Video player progress bar at bottom of card */}
            <rect
              x={-400}
              y={132}
              width={800}
              height={10}
              rx={5}
              fill="#17284f"
            />
            <rect
              x={-400}
              y={132}
              width={800 * playheadProg}
              height={10}
              rx={5}
              fill={shockProg > 0.25 ? C.red : C.cyan}
            />
            <circle
              cx={-400 + 800 * playheadProg}
              cy={137}
              r={10}
              fill={C.white}
            />
          </g>

          {/* Crimson Cross positioned neatly at top-right corner of card (never obscuring text) */}
          <g transform="translate(1385, 275)" opacity={shockProg}>
            <circle
              r={36}
              fill="#1d0914"
              stroke={C.red}
              strokeWidth={3}
              style={{ filter: svgGlow(C.red, 10) }}
            />
            <SvgCross x={0} y={0} size={32} color={C.red} />
          </g>

          <BadgeBox
            x={960}
            y={765}
            text="CONFIRMED TEXTBOOK PHYSICS: ONLY ~1%!"
            color={C.green}
            fontSize={26}
            icon="check"
            alpha={textbookAlpha}
          />
        </svg>
      </StageBeat>

      {/* ===================== BEAT 3: Atom -> Quark Ledger & < 1 Water Bottle ===================== */}
      <StageBeat frame={frame} from={fReached - 4} to={fOther99 + 8} fade={10}>
        <svg
          width={1920}
          height={1080}
          viewBox="0 0 1920 1080"
          style={{ position: "absolute", inset: 0 }}
        >
          <defs>
            <linearGradient
              id="ch0_water_fill"
              gradientUnits="userSpaceOnUse"
              x1={1340}
              y1={660}
              x2={1340}
              y2={860}
            >
              <stop offset="0%" stopColor={C.gold} stopOpacity={0.95} />
              <stop offset="100%" stopColor="#d97706" stopOpacity={0.88} />
            </linearGradient>
          </defs>

          <FactModelPill kind="fact" x={960} y={54} alpha={1} />

          {/* Top 3-tier Zoom Chain: Body -> Atom -> Proton Quarks */}
          <g transform="translate(420, 235)" opacity={tier1}>
            <rect
              x={-165}
              y={-95}
              width={330}
              height={190}
              rx={18}
              fill="#07122b"
              fillOpacity={0.92}
              stroke={C.cyan}
              strokeWidth={2.2}
            />
            <circle cx={0} cy={-44} r={18} fill="none" stroke={C.cyan} strokeWidth={2.4} />
            <path d="M -32,20 Q 0,-12 32,20 L 22,58 L -22,58 Z" fill="none" stroke={C.cyan} strokeWidth={2.4} />
            <text x={0} y={84} textAnchor="middle" fontFamily={MONO} fontSize={19} fontWeight={700} fill={C.white}>
              70 KG BODY
            </text>
          </g>

          <SvgArrow x1={600} y1={235} x2={755} y2={235} color={C.cyan} alpha={tier2} />

          <g transform="translate(960, 235)" opacity={tier2}>
            <rect
              x={-175}
              y={-95}
              width={350}
              height={190}
              rx={18}
              fill="#07122b"
              fillOpacity={0.92}
              stroke={C.cyan}
              strokeWidth={2.2}
            />
            {[0, 60, 120].map((a, i) => (
              <ellipse
                key={i}
                cx={0}
                cy={-12}
                rx={52}
                ry={18}
                transform={`rotate(${a + frame * 1.3} 0 -12)`}
                fill="none"
                stroke={C.cyan}
                strokeWidth={2}
              />
            ))}
            <circle cx={0} cy={-12} r={8} fill={C.gold} />
            <text x={0} y={84} textAnchor="middle" fontFamily={MONO} fontSize={19} fontWeight={700} fill={C.white}>
              ATOMS &amp; ELECTRONS
            </text>
          </g>

          <SvgArrow x1={1150} y1={235} x2={1305} y2={235} color={C.gold} alpha={tier3} />

          <g transform="translate(1500, 235)" opacity={tier3}>
            <rect
              x={-175}
              y={-95}
              width={350}
              height={190}
              rx={18}
              fill="#07122b"
              fillOpacity={0.92}
              stroke={C.gold}
              strokeWidth={2.4}
            />
            <circle cx={0} cy={-14} r={48} fill="#101f44" stroke={C.gold} strokeWidth={2.2} strokeDasharray="6 5" />
            <circle cx={-16} cy={-26} r={7} fill={C.cyan} />
            <circle cx={18} cy={-24} r={7} fill={C.cyan} />
            <circle cx={2} cy={4} r={7} fill={C.gold} />
            <text x={0} y={84} textAnchor="middle" fontFamily={MONO} fontSize={18} fontWeight={700} fill={C.gold}>
              BARE QUARKS (u,u,d)
            </text>
          </g>

          {/* 1200px Horizontal Mass Budget Bar */}
          <g transform="translate(360, 430)" opacity={tier3}>
            <text x={0} y={-20} fontFamily={MONO} fontSize={21} fontWeight={800} fill={C.white}>
              BARE HIGGS PARTICLE MASSES OUT OF 70 KG:
            </text>
            <text x={1200} y={-20} textAnchor="end" fontFamily={MONO} fontSize={23} fontWeight={800} fill={C.gold}>
              {higgsPct}% (~{((higgsPct / 100) * 70).toFixed(1)} KG)
            </text>

            {/* Total 99% outline */}
            <rect
              x={0}
              y={0}
              width={1200}
              height={68}
              rx={12}
              fill="#06122c"
              stroke={C.cyan}
              strokeWidth={2.5}
              strokeDasharray="10 6"
            />
            {/* Gold draining Higgs bar */}
            <rect
              x={0}
              y={0}
              width={barGoldW}
              height={68}
              rx={9}
              fill={C.gold}
              style={{ filter: svgGlow(C.gold, 8) }}
            />
            {barDrain > 0.88 && (
              <text
                x={620}
                y={43}
                textAnchor="middle"
                fontFamily={MONO}
                fontSize={24}
                fontWeight={800}
                fill={C.cyan}
                opacity={clamp01((barDrain - 0.88) / 0.12)}
              >
                99% REMAINING (~69.3 KG) - NOT FROM BARE HIGGS MASS!
              </text>
            )}
          </g>

          {/* Side-by-Side Comparison: 70 KG Person vs < 1 Water Bottle */}
          {bottleAppear > 0.02 && (
            <g opacity={bottleAppear}>
              {/* Left Card: 70 KG Person */}
              <g transform="translate(590, 745)">
                <rect
                  x={-280}
                  y={-150}
                  width={560}
                  height={300}
                  rx={20}
                  fill="#061026"
                  fillOpacity={0.94}
                  stroke={C.cyan}
                  strokeWidth={2.5}
                />
                <circle cx={-120} cy={-62} r={22} fill="none" stroke={C.cyan} strokeWidth={2.6} />
                <path d="M -162,4 Q -120,-28 -78,4 L -90,92 L -150,92 Z" fill="none" stroke={C.cyan} strokeWidth={2.6} />
                <text x={75} y={-28} textAnchor="middle" fontFamily={MONO} fontSize={44} fontWeight={900} fill={C.white}>
                  70.0 KG
                </text>
                <text x={75} y={14} textAnchor="middle" fontFamily={INTER} fontSize={21} fontWeight={600} fill={C.cyan}>
                  TOTAL BODY WEIGHT
                </text>
                <text x={75} y={50} textAnchor="middle" fontFamily={MONO} fontSize={18} fontWeight={700} fill={C.dim}>
                  100% ON SCALE
                </text>
              </g>

              <text
                x={960}
                y={758}
                textAnchor="middle"
                fontFamily={MONO}
                fontSize={36}
                fontWeight={900}
                fill={C.dim}
              >
                VS
              </text>

              {/* Right Card: Single Bottle of Water (< 0.7 KG) */}
              <g transform="translate(1330, 745)">
                <rect
                  x={-280}
                  y={-150}
                  width={560}
                  height={300}
                  rx={20}
                  fill="#061026"
                  fillOpacity={0.94}
                  stroke={C.gold}
                  strokeWidth={2.8}
                />
                {/* Clean Vector Water Bottle Outline */}
                <g transform="translate(-145, 0)">
                  <rect x={-14} y={-108} width={28} height={18} rx={4} fill={C.gold} />
                  <path
                    d="M -14,-90 L -34,-54 L -34,98 Q -34,110 -22,110 L 22,110 Q 34,110 34,98 L 34,-54 L 14,-90 Z"
                    fill="#091736"
                    stroke={C.white}
                    strokeWidth={3}
                  />
                  {/* Animated gold liquid level */}
                  <rect
                    x={-29}
                    y={104 - waterFill * 145}
                    width={58}
                    height={waterFill * 145}
                    rx={6}
                    fill={C.gold}
                    fillOpacity={0.86}
                  />
                </g>
                <text x={75} y={-28} textAnchor="middle" fontFamily={MONO} fontSize={42} fontWeight={900} fill={C.gold}>
                  &lt; 0.7 KG
                </text>
                <text x={75} y={14} textAnchor="middle" fontFamily={INTER} fontSize={21} fontWeight={600} fill={C.white}>
                  ALL BARE QUARKS + e-
                </text>
                <text x={75} y={50} textAnchor="middle" fontFamily={MONO} fontSize={18} fontWeight={700} fill={C.gold}>
                  &lt; 1 WATER BOTTLE (~1%)
                </text>
              </g>
            </g>
          )}

          <BadgeBox
            x={960}
            y={990}
            text="BARELY 1% OF YOUR WEIGHT"
            color={C.gold}
            fontSize={24}
            alpha={bottleAppear}
          />
        </svg>
      </StageBeat>

      {/* ===================== BEAT 4: Solid Block Shatters -> 99% Proton Gluon Storm ===================== */}
      <StageBeat frame={frame} from={fOther99 - 4} to={fPause + 8} fade={10}>
        {stormAlpha > 0.02 && (
          <KineticIllustration
            src="originofmass/media/ch0-proton-storm.jpg"
            alpha={stormAlpha}
            progress={clamp01((frame - fOther99) / Math.max(1, fPause - fOther99))}
            zoomFrom={0.94}
            zoomTo={1.12}
            tintOpacity={0.18}
          />
        )}
        <svg
          width={1920}
          height={1080}
          viewBox="0 0 1920 1080"
          style={{ position: "absolute", inset: 0 }}
        >
          {/* Shattering "solid stuff" cube */}
          {shatterProg < 0.96 && (
            <g transform="translate(960, 490)" opacity={1 - shatterProg}>
              {shatterProg < 0.12 && (
                <g>
                  <rect
                    x={-115}
                    y={-115}
                    width={230}
                    height={230}
                    rx={14}
                    fill="#32415c"
                    stroke="#8da4cc"
                    strokeWidth={4}
                  />
                  <text
                    x={0}
                    y={10}
                    textAnchor="middle"
                    fontFamily={MONO}
                    fontSize={24}
                    fontWeight={800}
                    fill={C.white}
                  >
                    SOLID STUFF?
                  </text>
                </g>
              )}
              {SHARDS.map((sh, i) => (
                <polygon
                  key={i}
                  points={sh.pts}
                  fill="#43577a"
                  stroke={C.cyan}
                  strokeWidth={2}
                  transform={`translate(${sh.dx * shatterProg}, ${sh.dy * shatterProg}) rotate(${sh.rot * shatterProg})`}
                />
              ))}
            </g>
          )}

          {/* Swirling Gluon Rings + Massless m=0 Sparks */}
          {ringsAlpha > 0.02 && (
            <g transform="translate(960, 490)" opacity={ringsAlpha}>
              <circle
                r={215}
                fill="none"
                stroke={C.cyan}
                strokeWidth={2.4}
                strokeDasharray="16 10"
                transform={`rotate(${frame * 1.1})`}
                opacity={0.75}
              />
              <circle
                r={255}
                fill="none"
                stroke={C.gold}
                strokeWidth={2}
                strokeDasharray="10 14"
                transform={`rotate(${-frame * 0.85})`}
                opacity={0.62}
              />

              {GLUON_SPARKS.map((sp, i) => {
                const rad = ((sp.ang0 + frame * sp.speed) * Math.PI) / 180;
                const sx = Math.cos(rad) * sp.r;
                const sy = Math.sin(rad) * sp.r;
                return (
                  <g key={i} transform={`translate(${sx.toFixed(1)}, ${sy.toFixed(1)})`}>
                    <circle
                      r={10}
                      fill={sp.col}
                      style={{ filter: svgGlow(sp.col, 8) }}
                    />
                    {zeroBadgeAlpha > 0.1 && (
                      <g opacity={zeroBadgeAlpha}>
                        <rect
                          x={-34}
                          y={-36}
                          width={68}
                          height={24}
                          rx={12}
                          fill="#040814"
                          stroke={sp.col}
                          strokeWidth={1.6}
                        />
                        <text
                          x={0}
                          y={-20}
                          textAnchor="middle"
                          fontFamily={MONO}
                          fontSize={14}
                          fontWeight={800}
                          fill={sp.col}
                        >
                          m = 0
                        </text>
                      </g>
                    )}
                  </g>
                );
              })}
            </g>
          )}

          <BadgeBox
            x={960}
            y={54}
            text="99% = PURE TRAPPED ENERGY"
            color={C.cyan}
            fontSize={28}
            alpha={clamp01(Math.max(stormAlpha, ringsAlpha))}
          />
          <BadgeBox
            x={960}
            y={1016}
            text="INDIVIDUAL GLUON REST MASS = STRICTLY ZERO"
            color={C.gold}
            fontSize={23}
            alpha={zeroBadgeAlpha}
          />
        </svg>
      </StageBeat>

      {/* ===================== BEAT 5: Pause Skepticism (0+0=70?) -> CERN Collider ===================== */}
      <StageBeat frame={frame} from={fPause - 4} to={fRoadmap + 8} fade={10}>
        {cernFade > 0.02 && (
          <KineticIllustration
            src="originofmass/media/ch0-cern-collider.jpg"
            alpha={cernFade}
            progress={clamp01((frame - fWhySpend) / Math.max(1, fRoadmap - fWhySpend))}
            zoomFrom={1.0}
            zoomTo={1.12}
            panXFrom={10}
            panXTo={-14}
            tintOpacity={0.2}
          />
        )}

        <svg
          width={1920}
          height={1080}
          viewBox="0 0 1920 1080"
          style={{ position: "absolute", inset: 0 }}
        >
          {/* Sub-phase 5a: Pause freeze bars + 0 + 0 = 70 KG paradox */}
          {cernFade < 0.96 && (
            <g opacity={pauseDim * (1 - cernFade)}>
              {/* Twin vertical pause bars */}
              <rect
                x={924}
                y={220}
                width={26}
                height={96}
                rx={6}
                fill={C.gold}
                style={{ filter: svgGlow(C.gold, 8) }}
              />
              <rect
                x={970}
                y={220}
                width={26}
                height={96}
                rx={6}
                fill={C.gold}
                style={{ filter: svgGlow(C.gold, 8) }}
              />

              {/* Giant 0 + 0 = 70 KG?! equation */}
              <g transform="translate(960, 505)" opacity={eqAlpha}>
                <rect
                  x={-540}
                  y={-110}
                  width={1080}
                  height={220}
                  rx={24}
                  fill="#061026"
                  fillOpacity={0.94}
                  stroke={C.red}
                  strokeWidth={3}
                  style={{ filter: svgGlow(C.red, 10) }}
                />
                <text
                  x={0}
                  y={16}
                  textAnchor="middle"
                  fontFamily={MONO}
                  fontSize={64}
                  fontWeight={900}
                  fill={C.white}
                >
                  <tspan fill={C.cyan}>0</tspan> + <tspan fill={C.cyan}>0</tspan> +{" "}
                  <tspan fill={C.cyan}>0</tspan> + ... ={" "}
                  <tspan fill={C.gold}>70 KG ?!</tspan>
                </text>
                <text
                  x={0}
                  y={74}
                  textAnchor="middle"
                  fontFamily={INTER}
                  fontSize={22}
                  fontWeight={600}
                  fill={C.dim}
                >
                  HOW CAN MASSLESS PARTICLES ADD UP TO EVERYDAY WEIGHT?
                </text>
              </g>
            </g>
          )}

          {/* Sub-phase 5b: CERN Collider Telemetry Ring + Why Hunt Higgs? */}
          {cernFade > 0.05 && (
            <g opacity={cernFade}>
              <FactModelPill kind="experiment" x={960} y={54} alpha={cernFade} />

              {/* Left vector collider telemetry ring */}
              <g transform="translate(490, 515)">
                <circle
                  r={225}
                  fill="#050d22"
                  fillOpacity={0.78}
                  stroke={C.cyan}
                  strokeWidth={2.5}
                />
                <circle
                  r={195}
                  fill="none"
                  stroke="#204480"
                  strokeWidth={1.6}
                  strokeDasharray="8 8"
                />
                {/* Counter-rotating proton beams */}
                {[0, 1].map((beam) => {
                  const ang = (beam === 0 ? frame * 4.5 : -frame * 4.5) * (Math.PI / 180);
                  const bx = Math.cos(ang) * 210;
                  const by = Math.sin(ang) * 210;
                  return (
                    <circle
                      key={beam}
                      cx={bx}
                      cy={by}
                      r={9}
                      fill={beam === 0 ? C.cyan : C.gold}
                      style={{ filter: svgGlow(beam === 0 ? C.cyan : C.gold, 10) }}
                    />
                  );
                })}
                <text x={0} y={-20} textAnchor="middle" fontFamily={MONO} fontSize={40} fontWeight={900} fill={C.white}>
                  27 KM
                </text>
                <text x={0} y={18} textAnchor="middle" fontFamily={MONO} fontSize={19} fontWeight={700} fill={C.cyan}>
                  LARGE HADRON COLLIDER
                </text>
                <text x={0} y={52} textAnchor="middle" fontFamily={INTER} fontSize={18} fontWeight={600} fill={C.gold}>
                  125.25 GeV HIGGS BOSON
                </text>
              </g>

              <BadgeBox
                x={490}
                y={835}
                text="DECADES & BILLIONS OF DOLLARS"
                color={C.gold}
                fontSize={22}
                alpha={billionsAlpha}
              />
              <BadgeBox
                x={1240}
                y={835}
                text="WHY HUNT THE HIGGS FOR JUST 1%?"
                color={C.cyan}
                fontSize={24}
                alpha={billionsAlpha}
              />
            </g>
          )}
        </svg>

        {frame >= fPause && frame < fWhySpend + 12 && (
          <MinimalLabel
            text="WAIT - PAUSE RIGHT THERE"
            color={C.gold}
            x={960}
            y={94}
            size={34}
            delay={fPause}
          />
        )}
      </StageBeat>

      {/* ===================== BEAT 6: 4-Step Roadmap Board ===================== */}
      <StageBeat frame={frame} from={fRoadmap - 4} to={cue.len + 12} fade={10}>
        <svg
          width={1920}
          height={1080}
          viewBox="0 0 1920 1080"
          style={{ position: "absolute", inset: 0 }}
        >
          {/* Dual framing pills: Confirmed vs Open Mystery */}
          <FactModelPill kind="fact" x={660} y={152} alpha={boardAlpha} />
          <FactModelPill kind="limit" x={1260} y={152} alpha={boardAlpha} />

          {/* Connecting energy lines across 2x2 grid */}
          <g opacity={boardAlpha * 0.45}>
            <line
              x1={960}
              y1={270}
              x2={960}
              y2={935}
              stroke={C.cyan}
              strokeWidth={2}
              strokeDasharray="8 10"
            />
            <line
              x1={230}
              y1={600}
              x2={1690}
              y2={600}
              stroke={C.cyan}
              strokeWidth={2}
              strokeDasharray="8 10"
            />
          </g>

          {/* Mini live vector artwork inside each roadmap quadrant (layered cleanly with CalloutCards below) */}
        </svg>

        <MinimalLabel
          text="THE QUANTUM ORIGIN OF MASS"
          sub="FOUR STEPS FROM PARADOX TO FRONTIER"
          color={C.white}
          x={960}
          y={42}
          size={36}
          delay={fRoadmap}
        />

        {/* Step 1 Card */}
        <CalloutCard
          title="01 | MASS & EINSTEIN'S EQUATION"
          color={C.gold}
          width={720}
          alpha={s1Alpha}
          style={{ position: "absolute", left: 200, top: 215, height: 320 }}
        >
          <div style={{ fontFamily: INTER, fontSize: 22, color: C.white, lineHeight: 1.4, marginTop: 6 }}>
            Why mass is inertia - and why Einstein wrote{" "}
            <span style={{ fontFamily: MONO, fontWeight: 800, color: C.gold }}>
              m = E / c<sup>2</sup>
            </span>{" "}
            backwards from coffee mugs.
          </div>
          <svg width={670} height={145} viewBox="0 0 670 145" style={{ marginTop: 14 }}>
            <rect
              x={14}
              y={14}
              width={255}
              height={112}
              rx={12}
              fill="#0a193d"
              stroke={C.gold}
              strokeWidth={2}
            />
            <text x={141} y={60} textAnchor="middle" fontFamily={MONO} fontSize={26} fontWeight={800} fill={eqFlip > 0.5 ? C.gold : C.dim}>
              E = mc<tspan baselineShift="super" fontSize={16}>2</tspan>
            </text>
            <text x={141} y={102} textAnchor="middle" fontFamily={MONO} fontSize={26} fontWeight={800} fill={eqFlip <= 0.5 ? C.cyan : C.white}>
              m = E / c<tspan baselineShift="super" fontSize={16}>2</tspan>
            </text>
            {/* Tiny animated mirror box with bouncing light ray */}
            <rect x={340} y={16} width={160} height={108} rx={8} fill="#08132e" stroke={C.cyan} strokeWidth={2.6} />
            <polyline
              points={`352,110 ${415 + Math.sin(frame * 0.14) * 28},26 488,108 ${390 - Math.sin(frame * 0.14) * 24},26`}
              fill="none"
              stroke={C.gold}
              strokeWidth={2.8}
            />
            <text x={580} y={78} textAnchor="middle" fontFamily={MONO} fontSize={17} fontWeight={700} fill={C.cyan}>
              LIGHT BOX
            </text>
          </svg>
        </CalloutCard>

        {/* Step 2 Card */}
        <CalloutCard
          title="02 | THE 99% PROTON STORM"
          color={C.cyan}
          width={720}
          alpha={s2Alpha}
          style={{ position: "absolute", left: 1000, top: 215, height: 320 }}
        >
          <div style={{ fontFamily: INTER, fontSize: 22, color: C.white, lineHeight: 1.4, marginTop: 6 }}>
            Zooming inside one proton: 3 tiny quarks trapped inside a violent storm of massless gluons.
          </div>
          <svg width={670} height={145} viewBox="0 0 670 145" style={{ marginTop: 14 }}>
            <circle cx={140} cy={72} r={56} fill="#081738" stroke={C.cyan} strokeWidth={2.8} />
            <line
              x1={115 + Math.sin(frame * 0.2) * 5}
              y1={56}
              x2={165}
              y2={56 + Math.cos(frame * 0.2) * 5}
              stroke={C.gold}
              strokeWidth={3}
            />
            <line
              x1={115 + Math.sin(frame * 0.2) * 5}
              y1={56}
              x2={140}
              y2={98}
              stroke={C.cyan}
              strokeWidth={3}
            />
            <line
              x1={165}
              y1={56 + Math.cos(frame * 0.2) * 5}
              x2={140}
              y2={98}
              stroke="#c084ff"
              strokeWidth={3}
            />
            <circle cx={115 + Math.sin(frame * 0.2) * 5} cy={56} r={9} fill={C.cyan} />
            <circle cx={165} cy={56 + Math.cos(frame * 0.2) * 5} r={9} fill={C.cyan} />
            <circle cx={140} cy={98} r={9} fill={C.gold} />
            <text x={420} y={62} textAnchor="middle" fontFamily={MONO} fontSize={36} fontWeight={900} fill={C.cyan}>
              99% GLUONS
            </text>
            <text x={420} y={102} textAnchor="middle" fontFamily={MONO} fontSize={20} fontWeight={700} fill={C.gold}>
              QUARKS: ONLY ~1%
            </text>
          </svg>
        </CalloutCard>

        {/* Step 3 Card */}
        <CalloutCard
          title="03 | THE REAL HIGGS MECHANISM"
          color="#c09cff"
          width={720}
          alpha={s3Alpha}
          style={{ position: "absolute", left: 200, top: 615, height: 320 }}
        >
          <div style={{ fontFamily: INTER, fontSize: 22, color: C.white, lineHeight: 1.4, marginTop: 6 }}>
            Ditching cosmic molasses to reveal the real Higgs ocean - and what happens if you switch it off.
          </div>
          <svg width={670} height={145} viewBox="0 0 670 145" style={{ marginTop: 14 }}>
            <rect x={16} y={24} width={205} height={48} rx={10} fill="#1f0a17" stroke={C.red} strokeWidth={2} />
            <text x={118} y={55} textAnchor="middle" fontFamily={MONO} fontSize={20} fontWeight={800} fill={C.red}>
              MOLASSES MYTH
            </text>
            <line x1={28} y1={48} x2={208} y2={48} stroke={C.red} strokeWidth={4} />

            {/* Oscillating Higgs wave */}
            <path
              d={`M 255,95 Q 325,${52 + Math.sin(frame * 0.14) * 24} 395,95 T 535,95`}
              fill="none"
              stroke="#c09cff"
              strokeWidth={3.5}
            />
            {/* Switch Off knob */}
            <rect x={555} y={32} width={96} height={46} rx={23} fill="#26101b" stroke={C.red} strokeWidth={2.4} />
            <circle cx={580 + Math.sin(frame * 0.08) * 14 + 14} cy={55} r={16} fill={C.red} />
            <text x={603} y={108} textAnchor="middle" fontFamily={MONO} fontSize={16} fontWeight={800} fill={C.gold}>
              SWITCH OFF?
            </text>
          </svg>
        </CalloutCard>

        {/* Step 4 Card */}
        <CalloutCard
          title="04 | CONFIRMED VS. OPEN MYSTERIES"
          color={C.green}
          width={720}
          alpha={s4Alpha}
          style={{ position: "absolute", left: 1000, top: 615, height: 320 }}
        >
          <div style={{ fontFamily: INTER, fontSize: 22, color: C.white, lineHeight: 1.4, marginTop: 6 }}>
            Supercomputers and CERN prove the proton storm - yet neutrinos and particle weights stay wide open.
          </div>
          <svg width={670} height={145} viewBox="0 0 670 145" style={{ marginTop: 14 }}>
            {/* 4x4 mini Lattice QCD grid */}
            {[0, 1, 2, 3].map((gx) =>
              [0, 1, 2, 3].map((gy) => (
                <circle
                  key={`${gx}_${gy}`}
                  cx={44 + gx * 32}
                  cy={26 + gy * 28}
                  r={4.2}
                  fill={(gx + gy) % 2 === 0 ? C.green : C.cyan}
                />
              )),
            )}
            <text x={92} y={136} textAnchor="middle" fontFamily={MONO} fontSize={15} fontWeight={700} fill={C.green}>
              LATTICE QCD
            </text>

            {/* CERN mini ring */}
            <circle cx={310} cy={66} r={42} fill="none" stroke={C.cyan} strokeWidth={3} />
            <circle
              cx={310 + Math.cos(frame * 0.14) * 42}
              cy={66 + Math.sin(frame * 0.14) * 42}
              r={6}
              fill={C.gold}
            />
            <text x={310} y={136} textAnchor="middle" fontFamily={MONO} fontSize={15} fontWeight={700} fill={C.cyan}>
              HL-LHC 2030
            </text>

            {/* Open question badges */}
            <rect x={430} y={24} width={220} height={42} rx={10} fill="#160f30" stroke="#c09cff" strokeWidth={2} />
            <text x={540} y={51} textAnchor="middle" fontFamily={MONO} fontSize={17} fontWeight={800} fill="#c09cff">
              ? NEUTRINO MASS
            </text>
            <rect x={430} y={80} width={220} height={42} rx={10} fill="#160f30" stroke={C.gold} strokeWidth={2} />
            <text x={540} y={107} textAnchor="middle" fontFamily={MONO} fontSize={17} fontWeight={800} fill={C.gold}>
              ? 300,000x GAP
            </text>
          </svg>
        </CalloutCard>
      </StageBeat>
    </AbsoluteFill>
  );
};
