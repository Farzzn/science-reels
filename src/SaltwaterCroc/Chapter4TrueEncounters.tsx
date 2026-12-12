import React from "react";
import { useCurrentFrame } from "remotion";
import { BiomeCanvas } from "../StoryKit/BiomeCanvas";
import { ExpeditionMap } from "../StoryKit/ExpeditionMap";
import { MinimalLabel } from "../StoryKit/RetentionUI";
import { StageBeat, StoryPlate } from "../StoryKit/StoryPlate";
import { DISPLAY, MONO, SC, easeInOutCubic, easeOutCubic, fadeWindow, ramp, svgGlow } from "../StoryKit/theme";
import { makeStoryCue } from "../StoryKit/timing";
import { TIMINGS, WORDS } from "./data";

// Lock native 1920x1080 StoryPlate point (ix, iy) cleanly to current zoom + pan transform
const lockPt = (ix: number, iy: number, scale: number, tx = 0, ty = 0): [number, number] => [
  960 + (ix - 960) * scale + tx,
  540 + (iy - 540) * scale + ty,
];

export const Chapter4TrueEncounters: React.FC = () => {
  const frame = useCurrentFrame();
  const cue = makeStoryCue(WORDS, TIMINGS, "ch4");

  // Synchronized word-level cues
  const powerF = cue("turns all that power");
  const sweetF = cue("meet Sweetheart");
  const finnissF = cue("Finniss River");
  const fiveMF = cue("five-meter");
  const surgeF = cue("surge up from the dark");
  const chewF = cue("chew right through");
  const propF = cue("outboard propellers");
  const neverAteF = cue("never ate a single person");
  const rumbleF = cue("low rumble of outboard");
  const bellowF = cue("territorial bellow");
  const trashF = cue("talking trash");
  const yr79F = cue("nineteen seventy-nine");
  const museumF = cue("Darwin's museum");
  const thinBoatF = cue("thin an aluminum boat");
  const sixYrsF = cue("Six years later");
  const valF = cue("Val Plumwood");
  const kakaduF = cue("Kakadu National Park");
  const timberF = cue("weathered piece of timber");
  const eyesF = cue("grew two amber eyes");
  const canoeF = cue("thin canoe");
  const branchF = cue("lowest branch");
  const midAirF = cue("caught her mid-air");
  const boilF = cue("boiling blackness");
  const roll1F = cue("one death roll");
  const roll2F = cue("second roll");
  const roll3F = cue("and a third");
  const gripF = cue("shifted its grip");
  const clawF = cue("claw up the slick");
  const rangerF = cue("ranger search team");
  const luckyF = cue("aren't that lucky");
  const over4mF = cue("over four meters");
  const pct73F = cue("seventy-three percent");
  const fatalF = cue("end fatally");

  // Beat windows
  const b1aStart = 0;
  const b1aEnd = sweetF + 4;

  const b1bStart = Math.max(12, sweetF - 8);
  const b1bEnd = surgeF - 4;

  const b2aStart = Math.max(b1bStart + 20, surgeF - 14);
  const b2aEnd = rumbleF - 42;

  const b2bStart = Math.max(b2aStart + 20, rumbleF - 52);
  const b2bEnd = yr79F - 34;

  const b3Start = Math.max(b2bStart + 20, yr79F - 44);
  const b3End = sixYrsF + 6;

  const b4aStart = Math.max(b3Start + 20, sixYrsF - 6);
  const b4aEnd = timberF - 42;

  const b4bStart = Math.max(b4aStart + 20, timberF - 52);
  const b4bEnd = branchF - 68;

  const b5aStart = Math.max(b4bStart + 20, branchF - 76);
  const b5aEnd = boilF + 10;

  const b5bStart = Math.max(b5aStart + 20, boilF - 4);
  const b5bEnd = gripF - 42;

  const b5cStart = Math.max(b5bStart + 20, gripF - 52);
  const b5cEnd = luckyF - 8;

  const b6Start = Math.max(b5cStart + 20, luckyF - 16);
  const b6End = cue.len;

  // ---- Beat 1A: Cold Turn Intro ----
  const b1aPulse = ((frame * 0.04) % 1);
  const b1aRiseY = 665 - 32 * easeOutCubic(ramp(frame, 8, powerF, 0, 1));
  const l1aQuesA = fadeWindow(frame, 8, 22, powerF - 10, powerF);
  const l1aPowerA = fadeWindow(frame, powerF - 8, powerF + 6, b1aEnd - 8, b1aEnd);

  // ---- Beat 1B: Finniss River NT Map ----
  const b1bProg = ramp(frame, b1bStart, b1bEnd, 0, 1);
  const b1bMapScale = 1.0 + 0.1 * easeInOutCubic(b1bProg);
  const l1bSweetA = fadeWindow(frame, b1bStart + 4, sweetF + 12, finnissF - 10, finnissF);
  const l1bFinA = fadeWindow(frame, finnissF - 8, finnissF + 6, fiveMF - 10, fiveMF);
  const l1bSizeA = fadeWindow(frame, fiveMF - 8, fiveMF + 6, b1bEnd - 8, b1bEnd);

  // ---- Beat 2A: Sweetheart Outboard Attack (clamp zone: 885, 605) ----
  const b2aProg = ramp(frame, b2aStart, b2aEnd, 0, 1);
  const b2aEase = easeInOutCubic(b2aProg);
  const b2aScale = 1.0 + 0.24 * b2aEase;
  const b2aPanX = -14 + 28 * b2aEase;
  const propClampPt = lockPt(885, 605, b2aScale, b2aPanX, 0);
  const propBurstA = fadeWindow(frame, chewF - 12, chewF + 4, neverAteF - 8, neverAteF + 4);
  const propBurstPhase = ((Math.max(0, frame - (chewF - 12))) * 0.055) % 1;

  const l2aSlamA = fadeWindow(frame, b2aStart + 4, b2aStart + 18, chewF - 10, chewF);
  const l2aChewA = fadeWindow(frame, chewF - 8, chewF + 6, propF - 10, propF);
  const l2aPropA = fadeWindow(frame, propF - 8, propF + 6, neverAteF - 10, neverAteF);
  const l2aNeverA = fadeWindow(frame, neverAteF - 8, neverAteF + 6, b2aEnd - 8, b2aEnd);

  // ---- Beat 2B: Outboard Engine Rumble vs Rival Bull Bellow (Synced Acoustic Waves) ----
  const rivalWaveA = fadeWindow(frame, bellowF - 18, bellowF + 6, b2bEnd - 8, b2bEnd);
  const waveSyncP = easeInOutCubic(ramp(frame, bellowF - 10, trashF - 6, 0, 1));
  const linkBarsA = fadeWindow(frame, trashF - 24, trashF - 4, b2bEnd - 8, b2bEnd);

  const outWavePts: string[] = [];
  const rivalWavePts: string[] = [];
  const waveSamples = 140;
  for (let i = 0; i <= waveSamples; i++) {
    const u = i / waveSamples;
    const x = 220 + u * 1480;
    const baseAngle = u * Math.PI * 6 - frame * 0.14;
    const yOut = 432 + Math.sin(baseAngle) * 58 + Math.sin(baseAngle * 2.0) * 14;
    const driftPhase = (1 - waveSyncP) * 1.9 + u * (1 - waveSyncP) * 2.2;
    const yRiv = 678 + Math.sin(baseAngle + driftPhase) * 60 + Math.sin((baseAngle + driftPhase) * 2.0) * 14;
    outWavePts.push(`${i === 0 ? "M" : "L"} ${x.toFixed(1)},${yOut.toFixed(1)}`);
    rivalWavePts.push(`${i === 0 ? "M" : "L"} ${x.toFixed(1)},${yRiv.toFixed(1)}`);
  }

  const l2bRumbleA = fadeWindow(frame, b2bStart + 4, rumbleF + 8, bellowF - 10, bellowF);
  const l2bRivalA = fadeWindow(frame, bellowF - 8, bellowF + 6, trashF - 10, trashF);
  const l2bTrashA = fadeWindow(frame, trashF - 8, trashF + 6, b2bEnd - 8, b2bEnd);

  // ---- Beat 3: Sweetheart Real MAGNT Museum Photo ----
  const b3Prog = ramp(frame, b3Start, b3End, 0, 1);
  const l3TrapA = fadeWindow(frame, b3Start + 6, yr79F + 14, museumF - 10, museumF);
  const l3MusA = fadeWindow(frame, museumF - 8, museumF + 6, thinBoatF - 10, thinBoatF);
  const l3ThinA = fadeWindow(frame, thinBoatF - 8, thinBoatF + 6, b3End - 8, b3End);

  // ---- Beat 4A: February 1985 Val Plumwood Kakadu Real Photo ----
  const b4aProg = ramp(frame, b4aStart, b4aEnd, 0, 1);
  const l4aFebA = fadeWindow(frame, b4aStart + 4, b4aStart + 18, valF - 10, valF);
  const l4aValA = fadeWindow(frame, valF - 8, valF + 6, kakaduF - 10, kakaduF);
  const l4aKakA = fadeWindow(frame, kakaduF - 8, kakaduF + 6, b4aEnd - 8, b4aEnd);

  // ---- Beat 4B: Floating Timber Grows Two Amber Eyes (eye1: 1343, 829; eye2: 1382, 808) ----
  const b4bProg = ramp(frame, b4bStart, b4bEnd, 0, 1);
  const b4bEase = easeInOutCubic(b4bProg);
  const b4bScale = 1.0 + 0.22 * b4bEase;
  const b4bPanX = -10 + 24 * b4bEase;
  const eye1Pt = lockPt(1343, 829, b4bScale, b4bPanX, 0);
  const eye2Pt = lockPt(1382, 808, b4bScale, b4bPanX, 0);
  const eyesGlow = ramp(frame, eyesF - 14, eyesF + 12, 0.15, 1);

  const l4bTimbA = fadeWindow(frame, b4bStart + 4, b4bStart + 16, eyesF - 10, eyesF);
  const l4bEyesA = fadeWindow(frame, eyesF - 8, eyesF + 4, canoeF - 10, canoeF);
  const l4bCanA = fadeWindow(frame, canoeF - 8, canoeF + 6, b4bEnd - 8, b4bEnd);

  // ---- Beat 5A: Paperbark Branch Leap -> Caught Mid-Air (strike: 975, 588) ----
  const b5aProg = ramp(frame, b5aStart, b5aEnd, 0, 1);
  const b5aEase = easeInOutCubic(b5aProg);
  const b5aScale = 1.0 + 0.24 * b5aEase;
  const b5aPanY = 14 - 28 * b5aEase;
  const strikePt = lockPt(975, 588, b5aScale, 0, b5aPanY);
  const strikeBurstP = easeOutCubic(ramp(frame, midAirF - 6, midAirF + 14, 0, 1));
  const strikeBurstA = fadeWindow(frame, midAirF - 8, midAirF + 4, b5aEnd - 8, b5aEnd);

  const l5aBrA = fadeWindow(frame, b5aStart + 4, branchF + 6, midAirF - 10, midAirF);
  const l5aMidA = fadeWindow(frame, midAirF - 8, midAirF + 6, boilF - 10, boilF);
  const l5aBoilA = fadeWindow(frame, boilF - 8, boilF + 4, b5aEnd - 8, b5aEnd);

  // ---- Beat 5B: 3 Death Rolls (Centrifuge of Boiling Blackness) ----
  const b5bProg = ramp(frame, b5bStart, b5bEnd, 0, 1);
  const b5bScale = 1.08 + 0.2 * easeInOutCubic(b5bProg);
  const b5bCore = lockPt(930, 520, b5bScale);
  const b5bRot = 12 * (frame - b5bStart) + 8 * Math.max(0, frame - roll2F);

  const l5bBoilA = fadeWindow(frame, b5bStart + 2, b5bStart + 10, roll1F - 10, roll1F);
  const l5bR1A = fadeWindow(frame, roll1F - 8, roll1F + 4, roll2F - 12, roll2F);
  const l5bR2A = fadeWindow(frame, roll2F - 10, roll2F + 2, roll3F - 4, roll3F + 4);
  const l5bR3A = fadeWindow(frame, roll3F - 2, roll3F + 8, b5bEnd - 8, b5bEnd);

  // ---- Beat 5C: Tear Loose & Crawl Up Mud Bank ----
  const b5cProg = ramp(frame, b5cStart, b5cEnd, 0, 1);
  const l5cGripA = fadeWindow(frame, b5cStart + 4, gripF + 8, clawF - 10, clawF);
  const l5cClawA = fadeWindow(frame, clawF - 8, clawF + 6, rangerF - 10, rangerF);
  const l5cSurvA = fadeWindow(frame, rangerF - 8, rangerF + 6, b5cEnd - 8, b5cEnd);

  // ---- Beat 6: 73% Fatal Over 4 Meters Ring Gauge ----
  const ringR = 205;
  const ringCirc = 2 * Math.PI * ringR;
  const ringP = easeOutCubic(ramp(frame, pct73F - 32, pct73F + 18, 0, 1)) * 0.73;
  const ringShownPct = Math.round(ringP * 100);

  const l6LuckyA = fadeWindow(frame, b6Start + 4, luckyF + 12, over4mF - 10, over4mF);
  const l6OverA = fadeWindow(frame, over4mF - 8, over4mF + 6, pct73F - 10, pct73F);
  const l6FatalA = fadeWindow(frame, pct73F - 8, pct73F + 4, fatalF + 18, b6End);

  return (
    <div style={{ position: "relative", width: 1920, height: 1080, overflow: "hidden", backgroundColor: SC.bg0 }}>
      <BiomeCanvas biome="historic-sea" seed={42} rayStrength={0.72} />

      {/* BEAT 1A: Cold Turn Intro */}
      <StageBeat frame={frame} from={b1aStart} to={b1aEnd} fade={8}>
        <svg
          width={1920}
          height={1080}
          viewBox="0 0 1920 1080"
          style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
        >
          <line x1={120} y1={680} x2={1800} y2={680} stroke={SC.slate} strokeOpacity={0.38} strokeWidth={2} />
          <ellipse
            cx={960}
            cy={680}
            rx={180 + b1aPulse * 460}
            ry={14 + b1aPulse * 38}
            fill="none"
            stroke={SC.crimson}
            strokeWidth={3}
            strokeOpacity={(1 - b1aPulse) * 0.72}
          />
          <g transform={`translate(960, ${b1aRiseY.toFixed(1)})`}>
            <path
              d="M -320,16 L -220,4 L -185,-10 L -155,3 L -120,-12 L -90,2 L -55,-14 L -24,0 L 15,-12 L 45,-6 C 85,-14 140,-10 215,0 L 305,16 Z"
              fill="#040a11"
              stroke={SC.crimson}
              strokeWidth={2.5}
              strokeLinejoin="round"
            />
          </g>
        </svg>

        {l1aQuesA > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: l1aQuesA, pointerEvents: "none" }}>
            <MinimalLabel text="AN OBVIOUS QUESTION" color={SC.bone} x={960} y={84} size={56} delay={0} />
          </div>
        )}
        {l1aPowerA > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: l1aPowerA, pointerEvents: "none" }}>
            <MinimalLabel text="POWER TURNED ON PEOPLE" color={SC.crimson} x={960} y={84} size={56} delay={0} />
          </div>
        )}
      </StageBeat>

      {/* BEAT 1B: Finniss River Northern Territory Map */}
      <StageBeat frame={frame} from={b1bStart} to={b1bEnd} fade={10}>
        <div
          style={{
            position: "absolute",
            inset: 0,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            paddingTop: 72,
            transform: `scale(${b1bMapScale.toFixed(4)})`,
          }}
        >
          <ExpeditionMap
            title="NT"
            center={[131.6, -12.7]}
            scale={3200}
            width={1180}
            height={660}
            progress={ramp(frame, b1bStart + 4, b1bStart + 44, 0, 1)}
            pins={[{ lon: 130.7, lat: -12.95, label: "FINNISS RIVER", color: SC.crimson, primary: true }]}
          />
        </div>

        {l1bSweetA > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: l1bSweetA, pointerEvents: "none" }}>
            <MinimalLabel text="MEET SWEETHEART" color={SC.amber} x={960} y={64} size={54} delay={0} />
          </div>
        )}
        {l1bFinA > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: l1bFinA, pointerEvents: "none" }}>
            <MinimalLabel text="1970S ATTACKS" color={SC.bone} x={960} y={64} size={54} delay={0} />
          </div>
        )}
        {l1bSizeA > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: l1bSizeA, pointerEvents: "none" }}>
            <MinimalLabel text="5M - 780 KG" color={SC.crimson} x={960} y={64} size={56} delay={0} />
          </div>
        )}
      </StageBeat>

      {/* BEAT 2A: Sweetheart Slamming Boats & Chewing Outboard Motors */}
      <StageBeat frame={frame} from={b2aStart} to={b2aEnd} fade={10}>
        <StoryPlate
          src="saltwatercroc/media/ch4-sweetheart-boat.jpg"
          progress={b2aProg}
          zoomFrom={1.0}
          zoomTo={1.24}
          panXFrom={-14}
          panXTo={14}
          tintOpacity={0.14}
        />
        <svg
          width={1920}
          height={1080}
          viewBox="0 0 1920 1080"
          style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
        >
          {propBurstA > 0.01 && (
            <g opacity={propBurstA}>
              {[0, 0.5].map((off, idx) => {
                const ph = (propBurstPhase + off) % 1;
                return (
                  <circle
                    key={idx}
                    cx={propClampPt[0]}
                    cy={propClampPt[1]}
                    r={(36 + ph * 115) * b2aScale}
                    fill="none"
                    stroke={idx === 0 ? SC.amber : SC.crimson}
                    strokeWidth={3}
                    strokeOpacity={(1 - ph) * 0.85}
                  />
                );
              })}
            </g>
          )}
        </svg>

        {l2aSlamA > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: l2aSlamA, pointerEvents: "none" }}>
            <MinimalLabel text="SLAMS ALUMINUM BOATS" color={SC.bone} x={960} y={76} size={54} delay={0} />
          </div>
        )}
        {l2aChewA > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: l2aChewA, pointerEvents: "none" }}>
            <MinimalLabel text="CHEWS THROUGH METAL" color={SC.amber} x={960} y={76} size={54} delay={0} />
          </div>
        )}
        {l2aPropA > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: l2aPropA, pointerEvents: "none" }}>
            <MinimalLabel text="BITES SPINNING PROPELLERS" color={SC.crimson} x={960} y={76} size={52} delay={0} />
          </div>
        )}
        {l2aNeverA > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: l2aNeverA, pointerEvents: "none" }}>
            <MinimalLabel text="NEVER ATE A PERSON" color={SC.teal} x={960} y={76} size={54} delay={0} />
          </div>
        )}
      </StageBeat>

      {/* BEAT 2B: Acoustic Match (Outboard Rumble vs Rival Bull Bellow) */}
      <StageBeat frame={frame} from={b2bStart} to={b2bEnd} fade={8}>
        <svg
          width={1920}
          height={1080}
          viewBox="0 0 1920 1080"
          style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
        >
          {/* Reference baselines */}
          <line x1={220} y1={432} x2={1700} y2={432} stroke={SC.slate} strokeOpacity={0.18} strokeWidth={1.5} />
          <line x1={220} y1={678} x2={1700} y2={678} stroke={SC.slate} strokeOpacity={0.18} strokeWidth={1.5} />

          {/* Resonance link bars connecting peaks once frequencies lock */}
          {linkBarsA > 0.01 &&
            [0.2, 0.5, 0.8].map((u, idx) => {
              const x = 220 + u * 1480;
              return (
                <line
                  key={idx}
                  x1={x}
                  y1={460}
                  x2={x}
                  y2={650}
                  stroke={SC.crimson}
                  strokeOpacity={linkBarsA * 0.55}
                  strokeWidth={2.5}
                  strokeDasharray="8 6"
                />
              );
            })}

          {/* Wave 1: Outboard Engine */}
          <path
            d={outWavePts.join(" ")}
            fill="none"
            stroke={SC.teal}
            strokeWidth={4.5}
            strokeLinecap="round"
            style={{ filter: svgGlow(SC.teal, 6) }}
          />
          <text x={220} y={352} fontFamily={MONO} fontSize={22} fontWeight={800} letterSpacing={2} fill={SC.teal}>
            OUTBOARD
          </text>

          {/* Wave 2: Rival Bull Bellow */}
          {rivalWaveA > 0.01 && (
            <g opacity={rivalWaveA}>
              <path
                d={rivalWavePts.join(" ")}
                fill="none"
                stroke={SC.amber}
                strokeWidth={4.5}
                strokeLinecap="round"
                style={{ filter: svgGlow(SC.amber, 6) }}
              />
              <text x={220} y={786} fontFamily={MONO} fontSize={22} fontWeight={800} letterSpacing={2} fill={SC.amber}>
                RIVAL
              </text>
            </g>
          )}
        </svg>

        {l2bRumbleA > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: l2bRumbleA, pointerEvents: "none" }}>
            <MinimalLabel text="OUTBOARD ENGINE RUMBLE" color={SC.teal} x={960} y={84} size={54} delay={0} />
          </div>
        )}
        {l2bRivalA > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: l2bRivalA, pointerEvents: "none" }}>
            <MinimalLabel text="SOUNDS LIKE A RIVAL" color={SC.amber} x={960} y={84} size={54} delay={0} />
          </div>
        )}
        {l2bTrashA > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: l2bTrashA, pointerEvents: "none" }}>
            <MinimalLabel text="TALKING TRASH" color={SC.crimson} x={960} y={84} size={58} delay={0} />
          </div>
        )}
      </StageBeat>

      {/* BEAT 3: 1979 Capture -> Real Darwin MAGNT Photo */}
      <StageBeat frame={frame} from={b3Start} to={b3End} fade={10}>
        <StoryPlate
          src="saltwatercroc/broll/sweetheart-magnt.jpg"
          progress={b3Prog}
          zoomFrom={1.0}
          zoomTo={1.22}
          panXFrom={-14}
          panXTo={18}
          tintOpacity={0.22}
        />

        {l3TrapA > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: l3TrapA, pointerEvents: "none" }}>
            <MinimalLabel text="TRAPPED IN 1979" color={SC.amber} x={960} y={72} size={56} delay={0} />
          </div>
        )}
        {l3MusA > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: l3MusA, pointerEvents: "none" }}>
            <MinimalLabel text="DARWIN MUSEUM TODAY" color={SC.bone} x={960} y={72} size={54} delay={0} />
          </div>
        )}
        {l3ThinA > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: l3ThinA, pointerEvents: "none" }}>
            <MinimalLabel text="THIN ALUMINUM HULL" color={SC.crimson} x={960} y={72} size={54} delay={0} />
          </div>
        )}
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
          Photo: DaHuzyBru / Wikimedia Commons
        </div>
      </StageBeat>

      {/* BEAT 4A: February 1985 Val Plumwood / Real Kakadu Wetland Photo */}
      <StageBeat frame={frame} from={b4aStart} to={b4aEnd} fade={10}>
        <StoryPlate
          src="saltwatercroc/broll/kakadu-water.jpg"
          progress={b4aProg}
          zoomFrom={1.02}
          zoomTo={1.2}
          panYFrom={-6}
          panYTo={10}
          tintOpacity={0.3}
        />

        {l4aFebA > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: l4aFebA, pointerEvents: "none" }}>
            <MinimalLabel text="FEBRUARY 1985" color={SC.amber} x={960} y={76} size={56} delay={0} />
          </div>
        )}
        {l4aValA > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: l4aValA, pointerEvents: "none" }}>
            <MinimalLabel text="VAL PLUMWOOD" color={SC.bone} x={960} y={76} size={58} delay={0} />
          </div>
        )}
        {l4aKakA > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: l4aKakA, pointerEvents: "none" }}>
            <MinimalLabel text="KAKADU NATIONAL PARK" color={SC.teal} x={960} y={76} size={54} delay={0} />
          </div>
        )}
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
          Photo: Dietmar Rabich / Wikimedia Commons
        </div>
      </StageBeat>

      {/* BEAT 4B: Weathered Timber Grows Two Amber Eyes (eye1: 1412,768; eye2: 1446,744) */}
      <StageBeat frame={frame} from={b4bStart} to={b4bEnd} fade={8}>
        <StoryPlate
          src="saltwatercroc/media/ch4-canoe-log.jpg"
          progress={b4bProg}
          zoomFrom={1.0}
          zoomTo={1.22}
          panXFrom={-10}
          panXTo={14}
          tintOpacity={0.14}
        />
        <svg
          width={1920}
          height={1080}
          viewBox="0 0 1920 1080"
          style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
        >
          <defs>
            <radialGradient id="ch4_eye1" gradientUnits="userSpaceOnUse" cx={eye1Pt[0]} cy={eye1Pt[1]} r={28 * b4bScale}>
              <stop offset="0%" stopColor={SC.amber} stopOpacity={0.95 * eyesGlow} />
              <stop offset="50%" stopColor={SC.crimson} stopOpacity={0.38 * eyesGlow} />
              <stop offset="100%" stopColor={SC.amber} stopOpacity={0} />
            </radialGradient>
            <radialGradient id="ch4_eye2" gradientUnits="userSpaceOnUse" cx={eye2Pt[0]} cy={eye2Pt[1]} r={16 * b4bScale}>
              <stop offset="0%" stopColor={SC.amber} stopOpacity={0.65 * eyesGlow} />
              <stop offset="100%" stopColor={SC.amber} stopOpacity={0} />
            </radialGradient>
          </defs>
          <circle cx={eye1Pt[0]} cy={eye1Pt[1]} r={28 * b4bScale} fill="url(#ch4_eye1)" />
          <circle cx={eye2Pt[0]} cy={eye2Pt[1]} r={16 * b4bScale} fill="url(#ch4_eye2)" />
        </svg>

        {l4bTimbA > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: l4bTimbA, pointerEvents: "none" }}>
            <MinimalLabel text="WEATHERED TIMBER" color={SC.bone} x={960} y={76} size={56} delay={0} />
          </div>
        )}
        {l4bEyesA > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: l4bEyesA, pointerEvents: "none" }}>
            <MinimalLabel text="TWO AMBER EYES" color={SC.amber} x={960} y={76} size={58} delay={0} />
          </div>
        )}
        {l4bCanA > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: l4bCanA, pointerEvents: "none" }}>
            <MinimalLabel text="RAMMING HER CANOE" color={SC.crimson} x={960} y={76} size={56} delay={0} />
          </div>
        )}
      </StageBeat>

      {/* BEAT 5A: Paperbark Branch Leap -> Caught Mid-Air (strike: 975, 588) */}
      <StageBeat frame={frame} from={b5aStart} to={b5aEnd} fade={8}>
        <StoryPlate
          src="saltwatercroc/media/ch4-paperbark-launch.jpg"
          progress={b5aProg}
          zoomFrom={1.0}
          zoomTo={1.24}
          panYFrom={14}
          panYTo={-14}
          tintOpacity={0.14}
        />
        <svg
          width={1920}
          height={1080}
          viewBox="0 0 1920 1080"
          style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
        >
          {strikeBurstA > 0.01 && (
            <circle
              cx={strikePt[0]}
              cy={strikePt[1]}
              r={(40 + strikeBurstP * 92) * b5aScale}
              fill="none"
              stroke={SC.crimson}
              strokeWidth={4}
              strokeOpacity={strikeBurstA * (1 - strikeBurstP * 0.45)}
              style={{ filter: svgGlow(SC.crimson, 8) }}
            />
          )}
        </svg>

        {l5aBrA > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: l5aBrA, pointerEvents: "none" }}>
            <MinimalLabel text="THE LOWEST BRANCH" color={SC.bone} x={960} y={72} size={54} delay={0} />
          </div>
        )}
        {l5aMidA > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: l5aMidA, pointerEvents: "none" }}>
            <MinimalLabel text="CAUGHT MID-AIR" color={SC.crimson} x={960} y={72} size={60} delay={0} />
          </div>
        )}
        {l5aBoilA > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: l5aBoilA, pointerEvents: "none" }}>
            <MinimalLabel text="BOILING BLACKNESS" color={SC.amber} x={960} y={72} size={58} delay={0} />
          </div>
        )}
      </StageBeat>

      {/* BEAT 5B: Centrifuge of Boiling Blackness (3 Death Rolls) */}
      <StageBeat frame={frame} from={b5bStart} to={b5bEnd} fade={8}>
        <StoryPlate
          src="saltwatercroc/media/ch2-death-roll.jpg"
          progress={b5bProg}
          zoomFrom={1.08}
          zoomTo={1.28}
          tintOpacity={0.28}
        />
        <svg
          width={1920}
          height={1080}
          viewBox="0 0 1920 1080"
          style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
        >
          <g transform={`translate(${b5bCore[0].toFixed(1)}, ${b5bCore[1].toFixed(1)}) scale(${b5bScale.toFixed(3)}) rotate(${b5bRot.toFixed(1)})`}>
            <circle
              cx={0}
              cy={0}
              r={186}
              fill="none"
              stroke={SC.crimson}
              strokeWidth={4.5}
              strokeDasharray="170 130 110 130"
              strokeLinecap="round"
              style={{ filter: svgGlow(SC.crimson, 7) }}
            />
            <circle
              cx={0}
              cy={0}
              r={234}
              fill="none"
              stroke={SC.amber}
              strokeWidth={3.2}
              strokeDasharray="130 190 95 190"
              strokeLinecap="round"
              style={{ filter: svgGlow(SC.amber, 6) }}
            />
          </g>
        </svg>

        {l5bBoilA > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: l5bBoilA, pointerEvents: "none" }}>
            <MinimalLabel text="BOILING BLACKNESS" color={SC.amber} x={960} y={66} size={58} delay={0} />
          </div>
        )}
        {l5bR1A > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: l5bR1A, pointerEvents: "none" }}>
            <MinimalLabel text="DEATH ROLL 1" color={SC.crimson} x={960} y={66} size={62} delay={0} />
          </div>
        )}
        {l5bR2A > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: l5bR2A, pointerEvents: "none" }}>
            <MinimalLabel text="ROLL 2" color={SC.crimson} x={960} y={66} size={66} delay={0} />
          </div>
        )}
        {l5bR3A > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: l5bR3A, pointerEvents: "none" }}>
            <MinimalLabel text="ROLL 3" color={SC.crimson} x={960} y={66} size={68} delay={0} />
          </div>
        )}
      </StageBeat>

      {/* BEAT 5C: Shifted Its Grip -> Clawed Up Mud Bank */}
      <StageBeat frame={frame} from={b5cStart} to={b5cEnd} fade={8}>
        <StoryPlate
          src="saltwatercroc/media/ch4-mud-escape.jpg"
          progress={b5cProg}
          zoomFrom={1.0}
          zoomTo={1.2}
          panYFrom={12}
          panYTo={-10}
          tintOpacity={0.16}
        />

        {l5cGripA > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: l5cGripA, pointerEvents: "none" }}>
            <MinimalLabel text="SHIFTED ITS GRIP" color={SC.amber} x={960} y={76} size={56} delay={0} />
          </div>
        )}
        {l5cClawA > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: l5cClawA, pointerEvents: "none" }}>
            <MinimalLabel text="CLAWED UP THE BANK" color={SC.bone} x={960} y={76} size={56} delay={0} />
          </div>
        )}
        {l5cSurvA > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: l5cSurvA, pointerEvents: "none" }}>
            <MinimalLabel text="SHE SURVIVED." color={SC.teal} x={960} y={76} size={62} delay={0} />
          </div>
        )}
      </StageBeat>

      {/* BEAT 6: 73% Fatal Over 4 Meters Ring Gauge */}
      <StageBeat frame={frame} from={b6Start} to={b6End} fade={8}>
        <BiomeCanvas biome="deep-ocean" seed={49} rayStrength={0.78} />
        <svg
          width={1920}
          height={1080}
          viewBox="0 0 1920 1080"
          style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
        >
          <circle
            cx={960}
            cy={585}
            r={ringR}
            fill="none"
            stroke="rgba(139, 160, 180, 0.16)"
            strokeWidth={26}
          />
          <circle
            cx={960}
            cy={585}
            r={ringR}
            fill="none"
            stroke={SC.crimson}
            strokeWidth={26}
            strokeLinecap="round"
            strokeDasharray={`${(ringCirc * ringP).toFixed(1)} ${ringCirc.toFixed(1)}`}
            transform="rotate(-90 960 585)"
            style={{ filter: svgGlow(SC.crimson, 9) }}
          />
          <text
            x={960}
            y={628}
            textAnchor="middle"
            fontFamily={DISPLAY}
            fontSize={132}
            fontWeight={900}
            fill={SC.crimson}
            style={{ filter: svgGlow(SC.crimson, 8) }}
          >
            {`${ringShownPct}%`}
          </text>
        </svg>

        {l6LuckyA > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: l6LuckyA, pointerEvents: "none" }}>
            <MinimalLabel text="NOT THAT LUCKY" color={SC.bone} x={960} y={84} size={56} delay={0} />
          </div>
        )}
        {l6OverA > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: l6OverA, pointerEvents: "none" }}>
            <MinimalLabel text="OVER 4 METERS" color={SC.amber} x={960} y={84} size={56} delay={0} />
          </div>
        )}
        {l6FatalA > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: l6FatalA, pointerEvents: "none" }}>
            <MinimalLabel text="73% FATAL" color={SC.crimson} x={960} y={84} size={64} delay={0} />
          </div>
        )}
      </StageBeat>
    </div>
  );
};
