import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { C, INTER, MONO, svgGlow } from "../FiveHundredMileEmail/theme";
import { MinimalLabel } from "../CosmicSpeedLimit/ui";
import { makeOomCue } from "./timing";
import {
  ArchivalPhotoFrame,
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

const cue = makeOomCue("ch1");

const BRICK_POS = [
  { x: -34, y: -22 },
  { x: 0, y: -22 },
  { x: 34, y: -22 },
  { x: -34, y: -44 },
  { x: 0, y: -44 },
  { x: 34, y: -44 },
];

const PHOTON_BOUNCE = [
  { px: 855, py: 470, vx: 3.1, vy: 2.3 },
  { px: 1030, py: 540, vx: -2.7, vy: 2.9 },
  { px: 910, py: 665, vx: 2.5, vy: -3.1 },
  { px: 1055, py: 495, vx: -3.2, vy: -2.4 },
];

export const Chapter1MirrorBox: React.FC = () => {
  const frame = useCurrentFrame();

  // Strictly monotonic cue anchors mapped to ch1 words.json
  const fErase = Math.max(15, cue("erase one stubborn", -0.2));
  const fSolidStuff = Math.max(fErase + 60, cue("solid stuff", -0.2));
  const fActive = Math.max(fSolidStuff + 70, cue("much more active", -0.2));
  const fInertia = Math.max(fActive + 45, cue("call inertia", -0.2));

  const fCartEmpty = Math.max(fInertia + 50, cue("empty shopping cart", -0.25));
  const fFlick = Math.max(fCartEmpty + 55, cue("flick of your wrist", -0.2));
  const fBricks = Math.max(fFlick + 50, cue("heavy bricks", -0.25));
  const fFights = Math.max(fBricks + 35, cue("fights back", -0.2));
  const fMeasure = Math.max(fFights + 60, cue("resists being accelerated", -0.2));

  const fNov1905 = Math.max(fMeasure + 60, cue("nineteen oh-five", -0.3));
  const fRadicalQ = Math.max(fNov1905 + 90, cue("inertia of a body", -0.25));
  const fCrucial = Math.max(fRadicalQ + 80, cue("Notice something crucial", -0.25));
  const fOtherWay = Math.max(fCrucial + 85, cue("other way around", -0.2));
  const fRearrange = Math.max(fOtherWay + 90, cue("flips the whole meaning", -0.2));
  const fBomb = Math.max(fRearrange + 55, cue("nuclear bomb", -0.35));
  const fDeeper = Math.max(fBomb + 65, cue("far deeper", -0.2));
  const fConfined = Math.max(fDeeper + 85, cue("Confined energy literally", -0.2));

  const fForgetEq = Math.max(fConfined + 55, cue("Forget equations", -0.25));
  const fWeightless = Math.max(fForgetEq + 65, cue("weightless hollow box", -0.2));
  const fShineLight = Math.max(fWeightless + 75, cue("shine a bright beam", -0.2));
  const fSlamLid = Math.max(fShineLight + 45, cue("slam the lid shut", -0.15));
  const fPhotons = Math.max(fSlamLid + 40, cue("strictly zero mass", -0.25));
  const fObjection = Math.max(fPhotons + 65, cue("box weighs zero", -0.3));

  const fPushBox = Math.max(fObjection + 85, cue("push that box", -0.25));
  const fBackWall = Math.max(fPushBox + 65, cue("striking the back wall", -0.2));
  const fFrontWall = Math.max(fBackWall + 65, cue("advancing front wall", -0.2));
  const fPushBack = Math.max(fFrontWall + 55, cue("pushes back against", -0.2));
  const fSetScale = Math.max(fPushBack + 85, cue("scale tips downward", -0.35));
  const fDivided = Math.max(fSetScale + 70, cue("speed of light squared", -0.2));

  const fHeat = Math.max(fDivided + 60, cue("ordinary heat", -0.25));
  const fCoffee = Math.max(fHeat + 40, cue("hot cup of coffee", -0.2));
  const fRubberBand = Math.max(fCoffee + 90, cue("stretched rubber band", -0.2));
  const fNeverNotice = Math.max(fRubberBand + 80, cue("ninety quadrillion", -0.55));
  const fNatureCage = Math.max(fNeverNotice + 115, cue("unimaginably stronger", -0.4));

  // Beat 1 animations
  const eraseSwipe = ramp(frame, fErase, fSolidStuff + 30, 0, 1);
  const sphereIn = ramp(frame, fActive, fActive + 24, 0, 1);
  const inertiaBadge = ramp(frame, fInertia, fInertia + 20, 0, 1);
  const hitCycle = Math.max(0, frame - fActive) % 75;
  const arrowPushX = 480 + Math.min(1, hitCycle / 34) * 340;
  const sphereRecoil = hitCycle > 34 ? Math.sin(((hitCycle - 34) / 41) * Math.PI) * 16 : 0;

  // Beat 2 animations
  const cart1X = ramp(frame, fCartEmpty, fBricks - 12, 360, 1460);
  const bricksPlaced = Math.floor(ramp(frame, fBricks, fFights, 0, 6.2));
  const cart2X = ramp(frame, fFights, fMeasure + 10, 360, 560);
  const bricksIn = ramp(frame, fBricks - 8, fBricks + 14, 0, 1);
  const fightsAlpha = ramp(frame, fFights, fFights + 16, 0, 1);
  const measureAlpha = ramp(frame, fMeasure, fMeasure + 20, 0, 1);

  // Beat 3 animations
  const paperHighlight = ramp(frame, fRadicalQ, fRadicalQ + 42, 0, 1);
  const sub3b = ramp(frame, fCrucial, fCrucial + 20, 0, 1);
  const eqFlip = ramp(frame, fOtherWay, fOtherWay + 28, 0, 1);
  const rearrangeAlpha = ramp(frame, fRearrange, fRearrange + 18, 0, 1);
  const sub3c = ramp(frame, fBomb - 25, fBomb + 5, 0, 1);
  const confinedAlpha = ramp(frame, fConfined, fConfined + 22, 0, 1);
  const bombRing = ((Math.max(0, frame - fBomb) % 54) / 54);

  // Beat 4 animations (physical 3D lid slamming flush at fSlamLid)
  const boxHudAlpha = ramp(frame, fWeightless, fWeightless + 18, 0, 1);
  const boxHudFade = boxHudAlpha * (1 - ramp(frame, fSlamLid - 4, fSlamLid + 10, 0, 1));
  const beamIn = ramp(frame, fShineLight, fShineLight + 18, 0, 1);
  const beamCut = 1 - ramp(frame, fSlamLid + 4, fSlamLid + 10, 0, 1);
  const lidDrop = ramp(frame, fSlamLid - 2, fSlamLid + 10, 0, 1);
  const slamEase = Math.pow(lidDrop, 2.2);
  const lidY = (1 - slamEase) * -150;
  const sealFlash =
    frame >= fSlamLid + 8 && frame <= fSlamLid + 28
      ? ramp(frame, fSlamLid + 8, fSlamLid + 28, 1, 0)
      : 0;
  const photonsIn = ramp(frame, fShineLight + 12, Math.max(fShineLight + 14, fSlamLid + 8), 0, 1);
  const sealedPillAlpha =
    ramp(frame, fSlamLid + 8, fSlamLid + 18, 0, 1) *
    (1 - ramp(frame, Math.max(fSlamLid + 20, fObjection - 6), Math.max(fSlamLid + 30, fObjection + 6), 0, 1));
  const photonsAlpha = ramp(frame, fPhotons, fPhotons + 16, 0, 1);
  const zeroMassLabel =
    photonsAlpha *
    (1 - ramp(frame, Math.max(fPhotons + 18, fObjection - 6), Math.max(fPhotons + 28, fObjection + 6), 0, 1));
  const objectionAlpha = ramp(frame, fObjection, fObjection + 20, 0, 1);

  // Beat 5 animations
  const boxSlide = ramp(frame, fPushBox, fSetScale - 15, 0, 1);
  const boxX = 690 + boxSlide * 230;
  const backWallIn = ramp(frame, fBackWall, fBackWall + 18, 0, 1);
  const frontWallIn = ramp(frame, fFrontWall, fFrontWall + 18, 0, 1);
  const pushBackAlpha = ramp(frame, fPushBack, fPushBack + 18, 0, 1);
  const scalePhase = ramp(frame, fSetScale, fSetScale + 24, 0, 1);
  const scaleTip = ramp(frame, fSetScale + 10, fDivided + 12, 0, 1);
  const dividedAlpha = ramp(frame, fDivided, fDivided + 20, 0, 1);

  // Beat 6 animations
  const coffeeIn = ramp(frame, fCoffee, fCoffee + 20, 0, 1);
  const rubberIn = ramp(frame, fRubberBand, fRubberBand + 20, 0, 1);
  const bandStretch = 0.5 + 0.5 * Math.sin(Math.max(0, frame - fRubberBand) * 0.09);
  const quadIn = ramp(frame, fNeverNotice, fNeverNotice + 22, 0, 1);
  const cageIn = ramp(frame, fNatureCage, fNatureCage + 24, 0, 1);

  return (
    <AbsoluteFill>
      {/* ===================== BEAT 1: Solid Stuff Myth Erased -> Active Inertia ===================== */}
      <StageBeat frame={frame} from={0} to={fCartEmpty + 8} fade={10}>
        <svg
          width={1920}
          height={1080}
          viewBox="0 0 1920 1080"
          style={{ position: "absolute", inset: 0 }}
        >
          <defs>
            <linearGradient
              id="ch1_eraser_beam"
              gradientUnits="userSpaceOnUse"
              x1={760 + eraseSwipe * 390}
              y1={320}
              x2={830 + eraseSwipe * 390}
              y2={320}
            >
              <stop offset="0%" stopColor={C.cyan} stopOpacity={0} />
              <stop offset="50%" stopColor={C.cyan} stopOpacity={0.9} />
              <stop offset="100%" stopColor={C.cyan} stopOpacity={0} />
            </linearGradient>
            <radialGradient
              id="ch1_sphere_glow"
              gradientUnits="userSpaceOnUse"
              cx={960 + sphereRecoil}
              cy={500}
              r={130}
            >
              <stop offset="0%" stopColor={C.cyan} stopOpacity={0.45} />
              <stop offset="100%" stopColor={C.cyan} stopOpacity={0} />
            </radialGradient>
          </defs>

          {/* 1a: Solid Stuff Habit Cube erased by cyan beam */}
          {sphereIn < 0.96 && (
            <g opacity={(1 - sphereIn) * (1 - eraseSwipe * 0.35)}>
              <rect
                x={820}
                y={350}
                width={280}
                height={280}
                rx={18}
                fill="#293852"
                stroke="#7f93c4"
                strokeWidth={3.5}
              />
              <text
                x={960}
                y={474}
                textAnchor="middle"
                fontFamily={MONO}
                fontSize={24}
                fontWeight={800}
                fill={C.white}
              >
                OLD HABIT:
              </text>
              <text
                x={960}
                y={516}
                textAnchor="middle"
                fontFamily={MONO}
                fontSize={26}
                fontWeight={900}
                fill={C.gold}
              >
                "SOLID STUFF"
              </text>

              {/* Cyan vertical eraser laser */}
              {eraseSwipe > 0.02 && (
                <g>
                  <rect
                    x={790 + eraseSwipe * 340}
                    y={325}
                    width={64}
                    height={330}
                    fill="url(#ch1_eraser_beam)"
                  />
                  <line
                    x1={822 + eraseSwipe * 340}
                    y1={325}
                    x2={822 + eraseSwipe * 340}
                    y2={655}
                    stroke={C.white}
                    strokeWidth={3}
                  />
                </g>
              )}

              {/* Crimson Cross at top-right corner */}
              <g transform="translate(1110, 345)" opacity={clamp01(eraseSwipe * 2)}>
                <circle r={34} fill="#1d0914" stroke={C.red} strokeWidth={3} />
                <SvgCross x={0} y={0} size={30} color={C.red} />
              </g>
            </g>
          )}

          {/* 1b: Active Inertia Pushback Sphere */}
          {sphereIn > 0.02 && (
            <g opacity={sphereIn}>
              <circle
                cx={960 + sphereRecoil}
                cy={500}
                r={130}
                fill="url(#ch1_sphere_glow)"
              />
              <circle
                cx={960 + sphereRecoil}
                cy={500}
                r={92}
                fill="#071636"
                stroke={C.cyan}
                strokeWidth={3.5}
                style={{ filter: svgGlow(C.cyan, 10) }}
              />
              <text
                x={960 + sphereRecoil}
                y={494}
                textAnchor="middle"
                fontFamily={MONO}
                fontSize={25}
                fontWeight={900}
                fill={C.white}
              >
                MASS (m)
              </text>
              <text
                x={960 + sphereRecoil}
                y={526}
                textAnchor="middle"
                fontFamily={MONO}
                fontSize={16}
                fontWeight={700}
                fill={C.gold}
              >
                ACTIVE RESISTANCE
              </text>

              {/* Incoming force arrow */}
              <SvgArrow
                x1={arrowPushX - 180}
                y1={500}
                x2={arrowPushX}
                y2={500}
                color={C.cyan}
                width={5}
                head={14}
              />
              <text
                x={arrowPushX - 95}
                y={476}
                textAnchor="middle"
                fontFamily={MONO}
                fontSize={18}
                fontWeight={800}
                fill={C.cyan}
              >
                PUSH FORCE
              </text>

              {/* Recoil resistance wave */}
              {hitCycle > 34 && (
                <g opacity={1 - (hitCycle - 34) / 41}>
                  <path
                    d={`M 852,445 Q 815,500 852,555`}
                    fill="none"
                    stroke={C.gold}
                    strokeWidth={4}
                    strokeLinecap="round"
                  />
                  <text
                    x={1175}
                    y={494}
                    textAnchor="middle"
                    fontFamily={MONO}
                    fontSize={20}
                    fontWeight={800}
                    fill={C.gold}
                  >
                    &lt;- RESISTS ACCELERATION
                  </text>
                </g>
              )}

              <BadgeBox
                x={960}
                y={945}
                text="STUBBORNNESS TO MOTION = INERTIA"
                color={C.gold}
                fontSize={25}
                alpha={inertiaBadge}
              />
            </g>
          )}
        </svg>

        {frame >= fActive && (
          <MinimalLabel
            text="MASS = INERTIA"
            sub="HOW HARD AN OBJECT RESISTS ACCELERATION"
            color={C.cyan}
            x={960}
            y={52}
            size={36}
            delay={fActive}
          />
        )}
      </StageBeat>

      {/* ===================== BEAT 2: Empty Shopping Cart vs. Heavy Bricks ===================== */}
      <StageBeat frame={frame} from={fCartEmpty - 4} to={fNov1905 + 8} fade={10}>
        <KineticIllustration
          src="originofmass/media/ch1-inertia-floor.jpg"
          progress={ramp(frame, fCartEmpty, fNov1905, 0, 1)}
          zoomFrom={1.0}
          zoomTo={1.1}
          panYFrom={10}
          panYTo={-8}
          tintOpacity={0.2}
        />
        <svg
          width={1920}
          height={1080}
          viewBox="0 0 1920 1080"
          style={{ position: "absolute", inset: 0 }}
        >
          {/* Top Lane: Empty Shopping Cart Glides Effortlessly */}
          <line x1={180} y1={415} x2={1740} y2={415} stroke="#23497a" strokeWidth={2} strokeDasharray="10 8" />
          <BadgeBox x={315} y={205} text="EMPTY CART: LOW INERTIA" color={C.cyan} fontSize={21} alpha={1} />
          <BadgeBox x={1560} y={205} text="FLICK OF WRIST -> GLIDES FAST" color={C.green} fontSize={21} alpha={ramp(frame, fFlick, fFlick + 16, 0, 1)} />

          <g transform={`translate(${cart1X}, 355)`}>
            {/* Speed trail lines */}
            {cart1X > 420 && (
              <g opacity={0.65}>
                <line x1={-155} y1={-20} x2={-75} y2={-20} stroke={C.cyan} strokeWidth={3} strokeLinecap="round" />
                <line x1={-195} y1={8} x2={-90} y2={8} stroke={C.cyan} strokeWidth={2.5} strokeLinecap="round" />
              </g>
            )}
            {/* Cart basket wireframe */}
            <path d="M -55,-58 L 62,-58 L 48,18 L -42,18 Z" fill="#071a3c" fillOpacity={0.85} stroke={C.cyan} strokeWidth={3.2} />
            <line x1={-55} y1={-58} x2={-78} y2={-86} stroke={C.cyan} strokeWidth={3.5} strokeLinecap="round" />
            <line x1={-42} y1={18} x2={48} y2={18} stroke={C.cyan} strokeWidth={3.5} />
            <circle cx={-32} cy={42} r={14} fill="#08142e" stroke={C.white} strokeWidth={3} />
            <circle cx={38} cy={42} r={14} fill="#08142e" stroke={C.white} strokeWidth={3} />
          </g>
          {cart1X < 680 && (
            <SvgArrow x1={cart1X - 180} y1={325} x2={cart1X - 88} y2={325} color={C.green} width={4} head={12} />
          )}

          {/* Bottom Lane: Loaded with Bricks Fights Back */}
          {bricksIn > 0.02 && (
            <g opacity={bricksIn}>
              <line x1={180} y1={775} x2={1740} y2={775} stroke="#452736" strokeWidth={2} strokeDasharray="10 8" />
              <BadgeBox x={325} y={565} text="LOADED WITH BRICKS: HIGH INERTIA" color={C.gold} fontSize={21} alpha={bricksIn} />

              <g transform={`translate(${cart2X}, 715)`}>
                <path d="M -55,-58 L 62,-58 L 48,18 L -42,18 Z" fill="#171226" fillOpacity={0.9} stroke={C.gold} strokeWidth={3.2} />
                {BRICK_POS.slice(0, bricksPlaced).map((bp, idx) => (
                  <rect
                    key={idx}
                    x={bp.x - 14}
                    y={bp.y}
                    width={28}
                    height={16}
                    rx={3}
                    fill="#d97706"
                    stroke={C.gold}
                    strokeWidth={1.6}
                  />
                ))}
                <line x1={-55} y1={-58} x2={-78} y2={-86} stroke={C.gold} strokeWidth={3.5} strokeLinecap="round" />
                <circle cx={-32} cy={42} r={14} fill="#08142e" stroke={C.white} strokeWidth={3} />
                <circle cx={38} cy={42} r={14} fill="#08142e" stroke={C.white} strokeWidth={3} />
              </g>

              {fightsAlpha > 0.05 && (
                <g opacity={fightsAlpha}>
                  <SvgArrow x1={cart2X - 210} y1={688} x2={cart2X - 88} y2={688} color={C.gold} width={6} head={16} />
                  <SvgArrow x1={cart2X + 215} y1={688} x2={cart2X + 82} y2={688} color={C.red} width={6} head={16} />
                  <BadgeBox x={cart2X + 390} y={688} text="FIGHTS BACK!" color={C.red} fontSize={23} alpha={fightsAlpha} />
                </g>
              )}
            </g>
          )}

          <BadgeBox
            x={960}
            y={945}
            text="MASS = RESISTANCE TO ACCELERATION (a = F / m)"
            color={C.cyan}
            fontSize={24}
            alpha={measureAlpha}
          />
        </svg>
      </StageBeat>

      {/* ===================== BEAT 3: Nov 1905 Einstein -> m = E/c^2 Rearrangement ===================== */}
      <StageBeat frame={frame} from={fNov1905 - 4} to={fForgetEq + 8} fade={10}>
        {/* Sub-phase 3a: Archival Einstein + 1905 Paper */}
        {sub3b < 0.96 && (
          <div style={{ position: "absolute", inset: 0, opacity: 1 - sub3b }}>
            <div style={{ position: "absolute", left: 250, top: 205 }}>
              <ArchivalPhotoFrame
                src="originofmass/media/ch1-einstein.jpg"
                caption="ALBERT EINSTEIN"
                sub="Annalen der Physik - Nov 1905"
                width={400}
                height={495}
                borderColor={C.gold}
                zoom={1.0 + ramp(frame, fNov1905, fCrucial, 0, 0.06)}
              />
            </div>

            <CalloutCard
              title="ANNALEN DER PHYSIK - NOV 1905 (3 PAGES)"
              subtitle="Fourth Annus Mirabilis Paper"
              color={C.gold}
              width={860}
              alpha={1}
              style={{ position: "absolute", left: 740, top: 270, padding: "28px 34px" }}
            >
              <div
                style={{
                  marginTop: 22,
                  padding: "22px 24px",
                  borderRadius: 12,
                  background: "rgba(18, 30, 62, 0.88)",
                  border: `1px solid ${C.cyan}55`,
                  position: "relative",
                  overflow: "hidden",
                }}
              >
                <div
                  style={{
                    position: "absolute",
                    left: 0,
                    top: 0,
                    bottom: 0,
                    width: `${paperHighlight * 100}%`,
                    background: "rgba(255, 194, 77, 0.14)",
                    pointerEvents: "none",
                  }}
                />
                <div
                  style={{
                    fontFamily: INTER,
                    fontSize: 30,
                    fontWeight: 700,
                    lineHeight: 1.45,
                    color: C.white,
                    position: "relative",
                  }}
                >
                  "Does the inertia of a body depend upon its energy-content?"
                </div>
              </div>
              <div style={{ fontFamily: MONO, fontSize: 18, color: C.cyan, marginTop: 18 }}>
                RADICAL QUESTION: DOES CONFINED ENERGY CREATE INERTIA?
              </div>
            </CalloutCard>
          </div>
        )}

        {/* Sub-phase 3b: E = mc^2 -> m = E/c^2 Equation Flip */}
        {sub3b > 0.02 && sub3c < 0.96 && (
          <svg
            width={1920}
            height={1080}
            viewBox="0 0 1920 1080"
            style={{ position: "absolute", inset: 0, opacity: sub3b * (1 - sub3c) }}
          >
            <FactModelPill kind="fact" x={960} y={54} alpha={sub3b} />

            {/* Coffee mug version sliding upward & dimming */}
            <g transform={`translate(960, ${440 - eqFlip * 155})`} opacity={1 - eqFlip * 0.62}>
              <rect x={-340} y={-88} width={680} height={176} rx={18} fill="#08132e" stroke={C.gold} strokeWidth={2.5} />
              <text x={0} y={-40} textAnchor="middle" fontFamily={MONO} fontSize={18} fontWeight={700} fill={C.dim}>
                POPULAR COFFEE-MUG VERSION
              </text>
              <text x={0} y={32} textAnchor="middle" fontFamily={MONO} fontSize={72} fontWeight={900} fill={C.gold}>
                E = mc<tspan baselineShift="super" fontSize={40}>2</tspan>
              </text>
            </g>

            {/* Einstein's Original Rearrangement */}
            {eqFlip > 0.05 && (
              <g transform={`translate(960, ${670 - eqFlip * 105})`} opacity={eqFlip}>
                <rect
                  x={-420}
                  y={-125}
                  width={840}
                  height={250}
                  rx={22}
                  fill="#06122c"
                  stroke={C.cyan}
                  strokeWidth={3.5}
                  style={{ filter: svgGlow(C.cyan, 12) }}
                />
                <text x={0} y={-72} textAnchor="middle" fontFamily={MONO} fontSize={20} fontWeight={800} fill={C.cyan}>
                  EINSTEIN&apos;S ORIGINAL 1905 FORM
                </text>
                <text x={0} y={34} textAnchor="middle" fontFamily={MONO} fontSize={88} fontWeight={900} fill={C.white}>
                  <tspan fill={C.gold}>m</tspan> = E / c<tspan baselineShift="super" fontSize={48}>2</tspan>
                </text>
              </g>
            )}

            <BadgeBox
              x={960}
              y={845}
              text="REARRANGEMENT FLIPS THE ENTIRE MEANING"
              color={C.gold}
              fontSize={24}
              alpha={rearrangeAlpha}
            />
          </svg>
        )}

        {/* Sub-phase 3c: Nuclear Bomb Myth vs Confined Energy Has Mass */}
        {sub3c > 0.02 && (
          <svg
            width={1920}
            height={1080}
            viewBox="0 0 1920 1080"
            style={{ position: "absolute", inset: 0, opacity: sub3c }}
          >
            <FactModelPill kind="fact" x={960} y={54} alpha={sub3c} />

            {/* Left Card: Popular Explosion Interpretation */}
            <g transform="translate(560, 505)" opacity={0.78}>
              <rect x={-320} y={-230} width={640} height={460} rx={22} fill="#0c1021" stroke={C.red} strokeWidth={2.5} />
              <text x={0} y={-165} textAnchor="middle" fontFamily={MONO} fontSize={22} fontWeight={800} fill={C.red}>
                COMMON E = mc<tspan baselineShift="super" fontSize={14}>2</tspan> VIEW
              </text>
              <circle
                cx={0}
                cy={-20}
                r={26 + bombRing * 92}
                fill="none"
                stroke={C.red}
                strokeWidth={3}
                opacity={1 - bombRing}
              />
              <circle cx={0} cy={-20} r={22} fill={C.gold} />
              <text x={0} y={120} textAnchor="middle" fontFamily={INTER} fontSize={28} fontWeight={800} fill={C.white}>
                DESTROY MATTER -&gt; ENERGY
              </text>
              <text x={0} y={162} textAnchor="middle" fontFamily={MONO} fontSize={19} fontWeight={600} fill={C.dim}>
                (E.G., NUCLEAR BOMB)
              </text>
            </g>

            {/* Right Card: Einstein's Deeper Meaning */}
            <g transform="translate(1360, 505)">
              <rect
                x={-320}
                y={-230}
                width={640}
                height={460}
                rx={22}
                fill="#06122c"
                stroke={C.cyan}
                strokeWidth={3.2}
                style={{ filter: svgGlow(C.cyan, 10) }}
              />
              <text x={0} y={-165} textAnchor="middle" fontFamily={MONO} fontSize={22} fontWeight={800} fill={C.cyan}>
                EINSTEIN&apos;S m = E / c<tspan baselineShift="super" fontSize={14}>2</tspan> MEANING
              </text>
              {/* Containment sphere trapping waves */}
              <circle cx={0} cy={-20} r={88} fill="#0a1c42" stroke={C.gold} strokeWidth={3} />
              <path
                d={`M -64,-20 Q -32,${-60 + Math.sin(frame * 0.22) * 26} 0,-20 T 64,-20`}
                fill="none"
                stroke={C.cyan}
                strokeWidth={3.5}
              />
              <text x={0} y={120} textAnchor="middle" fontFamily={INTER} fontSize={28} fontWeight={800} fill={C.gold}>
                CONFINED ENERGY = MASS
              </text>
              <text x={0} y={162} textAnchor="middle" fontFamily={MONO} fontSize={19} fontWeight={600} fill={C.green}>
                MASS IS NOT A SEPARATE INGREDIENT
              </text>
            </g>

            <BadgeBox
              x={960}
              y={945}
              text="CONFINED ENERGY LITERALLY HAS MASS"
              color={C.green}
              fontSize={25}
              icon="check"
              alpha={confinedAlpha}
            />
          </svg>
        )}
      </StageBeat>

      {/* ===================== BEAT 4: Weightless Mirror Box + Physical Lid Slam + Zero-Mass Photons ===================== */}
      <StageBeat frame={frame} from={fForgetEq - 4} to={fPushBox + 8} fade={10}>
        <svg
          width={1920}
          height={1080}
          viewBox="0 0 1920 1080"
          style={{ position: "absolute", inset: 0 }}
        >
          <defs>
            <linearGradient
              id="ch1_mirror_inner_l"
              gradientUnits="userSpaceOnUse"
              x1={770}
              y1={350}
              x2={960}
              y2={645}
            >
              <stop offset="0%" stopColor="#1b437a" stopOpacity={0.95} />
              <stop offset="55%" stopColor="#0e264d" stopOpacity={0.95} />
              <stop offset="100%" stopColor="#07132c" stopOpacity={0.98} />
            </linearGradient>
            <linearGradient
              id="ch1_mirror_inner_r"
              gradientUnits="userSpaceOnUse"
              x1={960}
              y1={350}
              x2={1150}
              y2={645}
            >
              <stop offset="0%" stopColor="#12305c" stopOpacity={0.95} />
              <stop offset="60%" stopColor="#091a38" stopOpacity={0.96} />
              <stop offset="100%" stopColor="#050e24" stopOpacity={0.98} />
            </linearGradient>
            <linearGradient
              id="ch1_lid_grad"
              gradientUnits="userSpaceOnUse"
              x1={770}
              y1={350}
              x2={1150}
              y2={540}
            >
              <stop offset="0%" stopColor="#7ee8ff" stopOpacity={0.88} />
              <stop offset="50%" stopColor="#2866a8" stopOpacity={0.92} />
              <stop offset="100%" stopColor="#94f1ff" stopOpacity={0.85} />
            </linearGradient>
          </defs>

          <FactModelPill kind="fact" x={235} y={165} alpha={photonsAlpha} />

          {/* Clean side telemetry strictly while open-box intro plays, retiring smoothly at slam */}
          <BadgeBox x={335} y={470} text="BOX MASS = 0 KG" color={C.cyan} fontSize={22} alpha={boxHudFade} />
          <BadgeBox x={1585} y={470} text="FLAWLESS MIRRORS" color={C.cyan} fontSize={22} alpha={boxHudFade} />

          {/* Hollow 3D Mirror Box Back Walls & Floor */}
          <g opacity={Math.max(0.25, ramp(frame, fForgetEq, fForgetEq + 16, 0, 1))}>
            <polygon
              points="960,350 960,550 770,645 770,445"
              fill="url(#ch1_mirror_inner_l)"
              stroke="#2a68ad"
              strokeWidth={2}
            />
            <polygon
              points="960,350 1150,445 1150,645 960,550"
              fill="url(#ch1_mirror_inner_r)"
              stroke="#2a68ad"
              strokeWidth={2}
            />
            <polygon
              points="960,550 1150,645 960,740 770,645"
              fill="#0b1f44"
              stroke="#4692dc"
              strokeWidth={2}
            />
          </g>

          {/* External golden light beam shooting into open mouth before lid slams */}
          {beamIn * beamCut > 0.02 && (
            <g opacity={beamCut}>
              <line
                x1={470}
                y1={205}
                x2={470 + beamIn * 485}
                y2={205 + beamIn * 365}
                stroke={C.gold}
                strokeWidth={7}
                strokeLinecap="round"
                style={{ filter: svgGlow(C.gold, 14) }}
              />
              <circle
                cx={470 + beamIn * 485}
                cy={205 + beamIn * 365}
                r={10}
                fill={C.white}
                style={{ filter: svgGlow(C.gold, 10) }}
              />
            </g>
          )}

          {/* Bouncing trapped zero-mass photons inside mirrored interior */}
          {photonsIn > 0.02 && (
            <g opacity={photonsIn}>
              <polygon
                points="835,515 1075,480 1045,660 855,635"
                fill="none"
                stroke={C.gold}
                strokeOpacity={0.62}
                strokeWidth={2.5}
              />
              {PHOTON_BOUNCE.map((p, idx) => {
                const t = frame * 0.068 + idx * 1.57;
                const px = 960 + Math.cos(t + idx * 0.9) * (92 + idx * 7);
                const py = 575 + Math.sin(t * (p.vy > 0 ? 1.15 : -1.15) + idx * 1.3) * (66 + idx * 5);
                return (
                  <g key={idx} transform={`translate(${px.toFixed(1)}, ${py.toFixed(1)})`}>
                    <circle r={8.5} fill={C.gold} style={{ filter: svgGlow(C.gold, 9) }} />
                    {photonsAlpha > 0.05 && (
                      <text
                        x={0}
                        y={-14}
                        textAnchor="middle"
                        fontFamily={MONO}
                        fontSize={14}
                        fontWeight={800}
                        fill={C.white}
                        opacity={photonsAlpha}
                      >
                        m = 0
                      </text>
                    )}
                  </g>
                );
              })}
            </g>
          )}

          {/* Front Semi-Transparent Mirror Glass Faces (so photons visibly bounce inside!) */}
          <polygon
            points="770,445 960,540 960,740 770,645"
            fill="#0d2a55"
            fillOpacity={0.22}
            stroke={C.cyan}
            strokeWidth={3.2}
          />
          <polygon
            points="960,540 1150,445 1150,645 960,740"
            fill="#091d3e"
            fillOpacity={0.28}
            stroke={C.cyan}
            strokeWidth={3.2}
          />

          {/* Physical Animated Mirror Lid: floats open until fSlamLid, then slams shut flush at y = 0 */}
          <g transform={`translate(0, ${lidY.toFixed(1)})`}>
            {lidDrop < 0.75 && (
              <g opacity={(1 - lidDrop) * ramp(frame, fWeightless, fWeightless + 16, 0, 0.7)}>
                <line x1={770} y1={445} x2={770} y2={515} stroke={C.cyan} strokeOpacity={0.32} strokeDasharray="6 6" strokeWidth={2} />
                <line x1={1150} y1={445} x2={1150} y2={515} stroke={C.cyan} strokeOpacity={0.32} strokeDasharray="6 6" strokeWidth={2} />
              </g>
            )}
            <polygon
              points="960,350 1150,445 960,540 770,445"
              fill="url(#ch1_lid_grad)"
              stroke={lidDrop > 0.92 ? C.gold : C.cyan}
              strokeWidth={3.5}
              style={{ filter: svgGlow(lidDrop > 0.92 ? C.gold : C.cyan, 10) }}
            />
            <polygon
              points="770,445 960,540 960,554 770,459"
              fill="#3579bd"
              fillOpacity={0.9}
              stroke={lidDrop > 0.92 ? C.gold : C.cyan}
              strokeWidth={2.5}
            />
            <polygon
              points="960,540 1150,445 1150,459 960,554"
              fill="#1b467a"
              fillOpacity={0.92}
              stroke={lidDrop > 0.92 ? C.gold : C.cyan}
              strokeWidth={2.5}
            />
          </g>

          {/* Rim Seal Impact Flash when Lid Hits Flush */}
          {sealFlash > 0.02 && (
            <polygon
              points="960,342 1164,445 960,548 756,445"
              fill="none"
              stroke={C.gold}
              strokeWidth={5 * sealFlash + 1}
              opacity={sealFlash}
              style={{ filter: svgGlow(C.gold, 16) }}
            />
          )}

          {/* Sparse sequential bottom/top labels */}
          <BadgeBox x={960} y={145} text="LID SEALED" color={C.gold} fontSize={23} icon="lock" alpha={sealedPillAlpha} />
          <BadgeBox x={960} y={880} text="EVERY PHOTON: m = 0" color={C.cyan} fontSize={23} alpha={zeroMassLabel} />
          <BadgeBox
            x={960}
            y={910}
            text="BOX (0) + PHOTONS (0) = ZERO WEIGHT?"
            color={C.red}
            fontSize={24}
            alpha={objectionAlpha}
          />
        </svg>
      </StageBeat>

      {/* ===================== BEAT 5: Accelerating Box Doppler Recoil -> Scale Tips E/c^2 ===================== */}
      <StageBeat frame={frame} from={fPushBox - 4} to={fHeat + 8} fade={10}>
        <svg
          width={1920}
          height={1080}
          viewBox="0 0 1920 1080"
          style={{ position: "absolute", inset: 0 }}
        >
          {/* Sub-phase 5a: Cross-section Accelerating Mirror Box */}
          {scalePhase < 0.96 && (
            <g opacity={1 - scalePhase}>
              {/* Moving mirror box */}
              <g transform={`translate(${boxX}, 510)`}>
                <rect
                  x={-240}
                  y={-175}
                  width={480}
                  height={350}
                  rx={14}
                  fill="#07122b"
                  stroke={C.cyan}
                  strokeWidth={5}
                  style={{ filter: svgGlow(C.cyan, 8) }}
                />
                {/* Hand pushing box rightward */}
                <SvgArrow x1={-390} y1={0} x2={-262} y2={0} color={C.cyan} width={7} head={16} />
                <text x={-335} y={-24} textAnchor="middle" fontFamily={MONO} fontSize={19} fontWeight={800} fill={C.cyan}>
                  ACCELERATE -&gt;
                </text>

                {/* Ambient trapped light rays present before asymmetric Doppler split */}
                {backWallIn < 0.96 && (
                  <g opacity={(1 - backWallIn) * 0.85}>
                    <polygon
                      points="-190,-115 190,-45 140,120 -165,80"
                      fill="none"
                      stroke={C.gold}
                      strokeWidth={3}
                    />
                    <circle
                      cx={Math.sin(frame * 0.18) * 145}
                      cy={Math.cos(frame * 0.14) * 75}
                      r={9}
                      fill={C.gold}
                      style={{ filter: svgGlow(C.gold, 8) }}
                    />
                  </g>
                )}

                {/* Back wall (Redshifted / weaker push) */}
                {backWallIn > 0.02 && (
                  <g opacity={backWallIn}>
                    <path
                      d={`M -220,-65 Q -165,${-92 + Math.sin(frame * 0.25) * 18} -110,-65 T 0,-65`}
                      fill="none"
                      stroke="#fb923c"
                      strokeWidth={3.5}
                    />
                    <text x={-110} y={-105} textAnchor="middle" fontFamily={MONO} fontSize={17} fontWeight={800} fill="#fb923c">
                      WEAKER PUSH -&gt;
                    </text>
                  </g>
                )}

                {/* Advancing Front wall (Blueshifted / harder head-on slam) */}
                {frontWallIn > 0.02 && (
                  <g opacity={frontWallIn}>
                    <path
                      d={`M 20,65 Q 48,${30 + Math.sin(frame * 0.5) * 26} 76,65 T 132,65 T 188,65 T 222,65`}
                      fill="none"
                      stroke={C.cyan}
                      strokeWidth={4.5}
                      style={{ filter: svgGlow(C.cyan, 6) }}
                    />
                    <text x={112} y={118} textAnchor="middle" fontFamily={MONO} fontSize={18} fontWeight={900} fill={C.white}>
                      &lt;- HARDER SLAM!
                    </text>
                  </g>
                )}

                {/* Net inertia pushback arrow */}
                {pushBackAlpha > 0.02 && (
                  <g opacity={pushBackAlpha}>
                    <SvgArrow x1={140} y1={-15} x2={-155} y2={-15} color={C.red} width={7} head={18} />
                    <text x={0} y={-36} textAnchor="middle" fontFamily={MONO} fontSize={20} fontWeight={900} fill={C.gold}>
                      &lt;- NET LIGHT RECOIL
                    </text>
                  </g>
                )}
              </g>

              <BadgeBox
                x={960}
                y={945}
                text="TRAPPED LIGHT PUSHES BACK = GENUINE INERTIA!"
                color={C.gold}
                fontSize={24}
                alpha={pushBackAlpha}
              />
            </g>
          )}

          {/* Sub-phase 5b: Sealed Box Placed on Precision Scale */}
          {scalePhase > 0.04 && (
            <g opacity={scalePhase}>
              <FactModelPill kind="fact" x={960} y={54} alpha={scalePhase} />

              {/* Scale base & pan */}
              <rect x={710} y={760} width={500} height={110} rx={18} fill="#081636" stroke={C.cyan} strokeWidth={3.5} />
              <line x1={960} y1={655 + scaleTip * 28} x2={960} y2={760} stroke={C.cyan} strokeWidth={6} />
              <rect
                x={740}
                y={640 + scaleTip * 28}
                width={440}
                height={18}
                rx={9}
                fill={C.cyan}
              />

              {/* Sealed mirror box resting on lowered scale pan */}
              <g transform={`translate(960, ${508 + scaleTip * 28})`}>
                <rect x={-130} y={-130} width={260} height={260} rx={14} fill="#08183d" stroke={C.gold} strokeWidth={3.5} style={{ filter: svgGlow(C.gold, 8) }} />
                <polygon points="-85,-70 85,-40 60,85 -75,55" fill="none" stroke={C.gold} strokeWidth={2.5} />
                <text x={0} y={8} textAnchor="middle" fontFamily={MONO} fontSize={22} fontWeight={900} fill={C.white}>
                  TRAPPED LIGHT
                </text>
              </g>

              {/* Digital readout on scale */}
              <text x={960} y={830} textAnchor="middle" fontFamily={MONO} fontSize={40} fontWeight={900} fill={C.gold}>
                {scaleTip > 0.5 ? (
                  <>
                    + E / c<tspan baselineShift="super" fontSize={24}>2</tspan>
                  </>
                ) : (
                  "0.000 KG"
                )}
              </text>

              <BadgeBox
                x={960}
                y={945}
                text="TRAPPED PHOTON ENERGY LITERALLY TIPS THE SCALE"
                color={C.green}
                fontSize={24}
                icon="check"
                alpha={dividedAlpha}
              />
            </g>
          )}
        </svg>

        {frame >= fPushBox && frame < fSetScale && (
          <MinimalLabel
            text="ACCELERATING THE MIRROR BOX"
            sub="PHOTONS HIT THE FRONT WALL HARDER THAN THE BACK"
            color={C.cyan}
            x={960}
            y={50}
            size={34}
            delay={fPushBox}
          />
        )}
      </StageBeat>

      {/* ===================== BEAT 6: Coffee & Rubber Band -> 90 Quadrillion -> Strong-Force Cage ===================== */}
      <StageBeat frame={frame} from={fHeat - 4} to={cue.len + 10} fade={10}>
        {/* Sub-phase 6a: Hot vs Cold Coffee + Stretched Rubber Band */}
        {quadIn < 0.96 && (
          <div style={{ position: "absolute", inset: 0, opacity: 1 - quadIn }}>
            <KineticIllustration
              src="originofmass/media/ch1-hot-coffee.jpg"
              progress={ramp(frame, fHeat, fNeverNotice, 0, 1)}
              zoomFrom={1.0}
              zoomTo={1.08}
              tintOpacity={0.14}
            />
            <svg
              width={1920}
              height={1080}
              viewBox="0 0 1920 1080"
              style={{ position: "absolute", inset: 0 }}
            >
              <BadgeBox x={475} y={240} text="HOT COFFEE: SLIGHTLY HEAVIER" color={C.gold} fontSize={23} alpha={coffeeIn} />
              <BadgeBox x={1445} y={240} text="COLD COFFEE: SLIGHTLY LIGHTER" color={C.cyan} fontSize={23} alpha={coffeeIn} />

              {/* Stretched Rubber Band comparison strip */}
              {rubberIn > 0.02 && (
                <g transform="translate(960, 945)" opacity={rubberIn}>
                  <rect x={-460} y={-68} width={920} height={136} rx={18} fill="#061026" fillOpacity={0.94} stroke={C.gold} strokeWidth={2.5} />
                  <ellipse
                    cx={-180}
                    cy={0}
                    rx={85 + bandStretch * 105}
                    ry={24 - bandStretch * 8}
                    fill="none"
                    stroke={C.gold}
                    strokeWidth={6}
                  />
                  <text x={195} y={-8} textAnchor="middle" fontFamily={MONO} fontSize={23} fontWeight={800} fill={C.white}>
                    STRETCHED RUBBER BAND
                  </text>
                  <text x={195} y={26} textAnchor="middle" fontFamily={MONO} fontSize={19} fontWeight={700} fill={C.gold}>
                    + ELASTIC ENERGY = MORE MASS!
                  </text>
                </g>
              )}
            </svg>
            <MinimalLabel
              text="EVEN ORDINARY HEAT HAS WEIGHT"
              color={C.gold}
              x={960}
              y={54}
              size={34}
              delay={fHeat}
            />
          </div>
        )}

        {/* Sub-phase 6b: Divided by 90 Quadrillion -> Subatomic Cage Teaser */}
        {quadIn > 0.02 && (
          <svg
            width={1920}
            height={1080}
            viewBox="0 0 1920 1080"
            style={{ position: "absolute", inset: 0, opacity: quadIn }}
          >
            {cageIn < 0.96 && (
              <g opacity={1 - cageIn}>
                <g transform="translate(960, 440)">
                  <rect
                    x={-610}
                    y={-165}
                    width={1220}
                    height={330}
                    rx={24}
                    fill="#061026"
                    stroke={C.cyan}
                    strokeWidth={3}
                    style={{ filter: svgGlow(C.cyan, 10) }}
                  />
                  <text x={0} y={-95} textAnchor="middle" fontFamily={MONO} fontSize={22} fontWeight={800} fill={C.dim}>
                    WHY YOU NEVER FEEL IT ON A COFFEE MUG:
                  </text>
                  <text x={0} y={-10} textAnchor="middle" fontFamily={MONO} fontSize={52} fontWeight={900} fill={C.white}>
                    m = E / <tspan fill={C.gold}>90,000,000,000,000,000</tspan>
                  </text>
                  <text x={0} y={62} textAnchor="middle" fontFamily={MONO} fontSize={26} fontWeight={700} fill={C.cyan}>
                    c<tspan baselineShift="super" fontSize={17}>2</tspan> = 9 x 10<tspan baselineShift="super" fontSize={17}>16</tspan> m<tspan baselineShift="super" fontSize={17}>2</tspan>/s<tspan baselineShift="super" fontSize={17}>2</tspan> (90 QUADRILLION)
                  </text>
                  <text x={0} y={118} textAnchor="middle" fontFamily={INTER} fontSize={22} fontWeight={600} fill={C.gold}>
                    ORDINARY HEAT ADDS LESS THAN A TRILLIONTH OF A GRAM
                  </text>
                </g>
              </g>
            )}

            {/* Sub-phase 6c: Mirror Box -> Nature's Strong-Force Subatomic Cage */}
            {cageIn > 0.04 && (
              <g opacity={cageIn}>
                {/* Left: Tiny Mirror Box */}
                <g transform="translate(510, 500)">
                  <rect x={-160} y={-130} width={320} height={260} rx={16} fill="#08132e" stroke={C.dim} strokeWidth={2.5} />
                  <polygon points="-90,-60 95,-35 65,70 -80,45" fill="none" stroke={C.gold} strokeWidth={2} />
                  <text x={0} y={175} textAnchor="middle" fontFamily={MONO} fontSize={22} fontWeight={700} fill={C.dim}>
                    MIRROR BOX: TINY EFFECT
                  </text>
                </g>

                <SvgArrow x1={720} y1={500} x2={930} y2={500} color={C.cyan} width={6} head={16} />

                {/* Right: Blazing Strong-Force Proton Cage */}
                <g transform="translate(1290, 500)">
                  <circle
                    r={185}
                    fill="#08183d"
                    stroke={C.cyan}
                    strokeWidth={4}
                    style={{ filter: svgGlow(C.cyan, 14) }}
                  />
                  <circle
                    r={145}
                    fill="none"
                    stroke={C.gold}
                    strokeWidth={3}
                    strokeDasharray="14 10"
                    transform={`rotate(${frame * 1.6})`}
                  />
                  <circle cx={-38} cy={-26} r={12} fill={C.cyan} />
                  <circle cx={42} cy={-22} r={12} fill={C.cyan} />
                  <circle cx={2} cy={42} r={12} fill={C.gold} />
                  <text x={0} y={240} textAnchor="middle" fontFamily={MONO} fontSize={25} fontWeight={900} fill={C.cyan}>
                    NATURE&apos;S SUBATOMIC CAGE
                  </text>
                </g>

                <BadgeBox
                  x={960}
                  y={945}
                  text="NEXT: INSIDE THE 99% PROTON CAGE"
                  color={C.gold}
                  fontSize={25}
                  alpha={cageIn}
                />
              </g>
            )}
          </svg>
        )}
      </StageBeat>
    </AbsoluteFill>
  );
};
