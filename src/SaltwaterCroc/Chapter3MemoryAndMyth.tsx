import React from "react";
import { useCurrentFrame } from "remotion";
import { BiomeCanvas } from "../StoryKit/BiomeCanvas";
import { ExpeditionMap } from "../StoryKit/ExpeditionMap";
import { MinimalLabel } from "../StoryKit/RetentionUI";
import { StageBeat, StoryPlate } from "../StoryKit/StoryPlate";
import { DISPLAY, MONO, SC, clamp01, easeInOutCubic, easeOutCubic, fadeWindow, ramp, svgGlow } from "../StoryKit/theme";
import { makeStoryCue } from "../StoryKit/timing";
import { TIMINGS, WORDS } from "./data";

// Lock native 1920x1080 StoryPlate point (ix, iy) cleanly to current zoom + pan transform
const lockPt = (ix: number, iy: number, scale: number, tx = 0, ty = 0): [number, number] => [
  960 + (ix - 960) * scale + tx,
  540 + (iy - 540) * scale + ty,
];

export const Chapter3MemoryAndMyth: React.FC = () => {
  const frame = useCurrentFrame();
  const cue = makeStoryCue(WORDS, TIMINGS, "ch3");

  // Synchronized word-level cues
  const patientF = cue("big and patient");
  const routinesF = cue("remember routines");
  const backwardF = cue("completely backward");
  const ramreeF = cue("Ramree Island");
  const soldiersF = cue("thousand Japanese soldiers");
  const swampF = cue("ten-mile mangrove swamp");
  const guinnessF = cue("Guinness World Records");
  const wipedF = cue("wiped almost all");
  const sciF = cue("When scientists finally");
  const logsF = cue("military logs");
  const mythFellF = cue("myth fell apart");
  const noReportsF = cue("no contemporary reports");
  const notHoldF = cue("couldn't even hold");
  const dehydF = cue("Dehydration");
  const gunfireF = cue("British gunfire");
  const toll15F = cue("ten to fifteen");
  const deletedF = cue("quietly deleted");
  const hollyF = cue("Hollywood loves");
  const swarmF = cue("mindless swarm");
  const scarierF = cue("actually scarier");
  const milesF = cue("stakes out miles");
  const watchesF = cue("watches the shoreline");
  const schedF = cue("learns schedules");
  const wallabyF = cue("wallaby that drinks");
  const dogF = cue("dog that runs");
  const fisherF = cue("fisherman who cleans");
  const sameRockF = cue("same rock every evening");
  const not1000F = cue("You don't need a thousand");
  const onlyOneF = cue("only need one");
  const notesF = cue("taking notes");

  // Beat boundaries
  const b1Start = 0;
  const b1End = Math.max(240, ramreeF - 56);

  const b2aStart = Math.max(12, b1End - 12);
  const b2aEnd = Math.max(b2aStart + 40, swampF - 4);

  const b2bStart = Math.max(b2aStart + 20, swampF - 12);
  const b2bEnd = sciF + 6;

  const b3aStart = Math.max(b2bStart + 20, sciF - 8);
  const b3aEnd = dehydF + 6;

  const b3bStart = Math.max(b3aStart + 20, dehydF - 8);
  const b3bEnd = hollyF + 6;

  const b4Start = Math.max(b3bStart + 20, hollyF - 8);
  const b4End = Math.max(b4Start + 36, milesF - 20);

  const b5aStart = Math.max(b4Start + 20, milesF - 30);
  const b5aEnd = fisherF + 6;

  const b5bStart = Math.max(b5aStart + 20, fisherF - 8);
  const b5bEnd = not1000F + 6;

  const b6Start = Math.max(b5bStart + 16, not1000F - 8);
  const b6End = cue.len;

  // ---- Beat 1: Lone Watcher & Routines (native eye: 1008, 690; jetty: 1585, 538) ----
  const b1Prog = ramp(frame, b1Start, b1End, 0, 1);
  const b1Ease = easeInOutCubic(b1Prog);
  const b1Scale = 1.0 + 0.22 * b1Ease;
  const b1PanX = -14 + 30 * b1Ease;
  const b1EyePt = lockPt(1008, 690, b1Scale, b1PanX, 0);
  const b1JettyPt = lockPt(1585, 538, b1Scale, b1PanX, 0);
  const b1FocusA = fadeWindow(frame, routinesF - 14, routinesF + 8, b1End - 8, b1End);
  const b1RingPulse = 0.65 + 0.35 * Math.sin(frame * 0.22);
  const b1BackwardA = fadeWindow(frame, backwardF - 10, backwardF + 4, b1End - 8, b1End);

  const l1PatientA = fadeWindow(frame, Math.max(12, patientF - 120), Math.max(24, patientF - 104), routinesF - 10, routinesF);
  const l1RoutA = fadeWindow(frame, routinesF - 8, routinesF + 4, backwardF - 10, backwardF);
  const l1BackA = fadeWindow(frame, backwardF - 8, backwardF + 4, b1End - 8, b1End);

  // ---- Beat 2A: Ramree Island 1945 Map ----
  const b2aProg = ramp(frame, b2aStart, b2aEnd, 0, 1);
  const b2aMapScale = 1.0 + 0.1 * easeInOutCubic(b2aProg);
  const l2aRamA = fadeWindow(frame, b2aStart + 4, ramreeF + 8, soldiersF - 10, soldiersF);
  const l2aSolA = fadeWindow(frame, soldiersF - 8, soldiersF + 4, b2aEnd - 8, b2aEnd);

  // ---- Beat 2B: 1945 Flooded Mangroves & Guinness Claim ----
  const b2bProg = ramp(frame, b2bStart, b2bEnd, 0, 1);
  const l2bSwampA = fadeWindow(frame, b2bStart + 4, b2bStart + 16, guinnessF - 10, guinnessF);
  const l2bGuinA = fadeWindow(frame, guinnessF - 8, guinnessF + 4, wipedF - 10, wipedF);
  const l2bMythA = fadeWindow(frame, wipedF - 8, wipedF + 6, b2bEnd - 8, b2bEnd);

  // ---- Beat 3A: 1945 Archival Photo + Military Logs Myth Debunk ----
  const b3aProg = ramp(frame, b3aStart, b3aEnd, 0, 1);
  const b3aCrossA = fadeWindow(frame, mythFellF - 10, mythFellF + 8, b3aEnd - 10, b3aEnd);
  const b3aSlashP = easeOutCubic(ramp(frame, mythFellF - 4, mythFellF + 14, 0, 1));

  const l3aLogsA = fadeWindow(frame, b3aStart + 4, logsF + 4, mythFellF - 10, mythFellF);
  const l3aFellA = fadeWindow(frame, mythFellF - 8, mythFellF + 4, noReportsF - 10, noReportsF);
  const l3aNoRepA = fadeWindow(frame, noReportsF - 8, noReportsF + 4, notHoldF - 10, notHoldF);
  const l3aNotHoldA = fadeWindow(frame, notHoldF - 8, notHoldF + 4, b3aEnd - 8, b3aEnd);

  // ---- Beat 3B: Real Causes -> Claim (~1,000) vs Reality (10-15) ----
  const b3bCausesA = fadeWindow(frame, b3bStart + 4, b3bStart + 12, toll15F - 10, toll15F);
  const b3bBarDuelA = fadeWindow(frame, toll15F - 8, toll15F + 6, b3bEnd - 8, b3bEnd);

  const d1P = easeOutCubic(ramp(frame, dehydF - 4, dehydF + 18, 0, 1));
  const d2P = easeOutCubic(ramp(frame, dehydF + 22, dehydF + 42, 0, 1));
  const d3P = easeOutCubic(ramp(frame, dehydF + 46, gunfireF - 6, 0, 1));
  const d4P = easeOutCubic(ramp(frame, gunfireF - 4, gunfireF + 22, 0, 1));

  const claimBarP = easeOutCubic(ramp(frame, toll15F - 10, toll15F + 12, 0, 1));
  const delSlashP = easeOutCubic(ramp(frame, deletedF - 4, deletedF + 14, 0, 1));

  const l3bCausesA = fadeWindow(frame, b3bStart + 4, b3bStart + 14, toll15F - 10, toll15F);
  const l3bTollA = fadeWindow(frame, toll15F - 8, toll15F + 6, deletedF - 10, deletedF);
  const l3bDelA = fadeWindow(frame, deletedF - 8, deletedF + 6, b3bEnd - 8, b3bEnd);

  // ---- Beat 4: Hollywood Swarm Myth -> Crimson Cross ----
  const b4Prog = ramp(frame, b4Start, b4End, 0, 1);
  const b4SlashP = easeOutCubic(ramp(frame, scarierF - 10, scarierF + 10, 0, 1));
  const l4HollyA = fadeWindow(frame, b4Start + 4, swarmF + 6, scarierF - 10, scarierF);
  const l4ScarierA = fadeWindow(frame, scarierF - 8, scarierF + 6, b4End - 8, b4End);

  // ---- Beat 5A: Solitary River Corridor & Learned Schedules ----
  const b5aCrocT = ramp(frame, b5aStart, b5aEnd, 0.14, 0.86);
  const crocCorridorX = 240 + 1320 * b5aCrocT;
  const crocCorridorY = 580 + Math.sin(b5aCrocT * Math.PI * 1.4) * 58;
  const scanConeA = fadeWindow(frame, watchesF - 14, watchesF + 6, b5aEnd - 10, b5aEnd);
  const scanSwing = Math.sin(frame * 0.08) * 14;
  const nodeDuskA = fadeWindow(frame, wallabyF - 18, wallabyF + 4, b5aEnd - 10, b5aEnd);
  const nodeJettyA = fadeWindow(frame, dogF - 18, dogF + 4, b5aEnd - 10, b5aEnd);

  const l5aMilesA = fadeWindow(frame, b5aStart + 6, milesF + 10, watchesF - 10, watchesF);
  const l5aWatchA = fadeWindow(frame, watchesF - 8, watchesF + 6, schedF - 10, schedF);
  const l5aSchedA = fadeWindow(frame, schedF - 8, schedF + 4, wallabyF - 10, wallabyF);
  const l5aWallabyA = fadeWindow(frame, wallabyF - 8, wallabyF + 4, dogF - 10, dogF);
  const l5aDogA = fadeWindow(frame, dogF - 8, dogF + 4, b5aEnd - 8, b5aEnd);

  // ---- Beat 5B: Evening Fisherman On The Same Rock (crocEye: 1546, 700; rockLantern: 754, 726) ----
  const b5bProg = ramp(frame, b5bStart, b5bEnd, 0, 1);
  const b5bEase = easeInOutCubic(b5bProg);
  const b5bScale = 1.0 + 0.2 * b5bEase;
  const b5bPanX = -10 + 24 * b5bEase;
  const b5bEyePt = lockPt(1546, 700, b5bScale, b5bPanX, 0);
  const b5bRockPt = lockPt(754, 726, b5bScale, b5bPanX, 0);
  const b5bLineA = fadeWindow(frame, b5bStart + 6, b5bStart + 20, b5bEnd - 8, b5bEnd);

  const l5bFishA = fadeWindow(frame, b5bStart + 4, b5bStart + 16, sameRockF - 10, sameRockF);
  const l5bRockA = fadeWindow(frame, sameRockF - 8, sameRockF + 4, b5bEnd - 8, b5bEnd);

  // ---- Beat 6: Only One Croc Taking Notes (tight push into lone watcher eye (1008, 690)) ----
  const b6Prog = ramp(frame, b6Start, b6End, 0, 1);
  const b6Ease = easeInOutCubic(b6Prog);
  const b6Scale = 1.12 + 0.2 * b6Ease;
  const b6EyePt = lockPt(1008, 690, b6Scale);
  const b6IrisFlare = ramp(frame, onlyOneF - 10, onlyOneF + 14, 0.2, 1);

  const l6Not1000A = fadeWindow(frame, b6Start + 4, b6Start + 16, onlyOneF - 10, onlyOneF);
  const l6OnlyOneA = fadeWindow(frame, onlyOneF - 8, onlyOneF + 4, notesF - 10, notesF);
  const l6NotesA = fadeWindow(frame, notesF - 8, notesF + 4, b6End - 2, b6End + 2);

  return (
    <div style={{ position: "relative", width: 1920, height: 1080, overflow: "hidden", backgroundColor: SC.bg0 }}>
      <BiomeCanvas biome="jungle-night" seed={33} rayStrength={0.75} />

      {/* BEAT 1: Lone Watcher & Routines (Zoom In + Eye Sightline Lock) */}
      <StageBeat frame={frame} from={b1Start} to={b1End} fade={10}>
        <StoryPlate
          src="saltwatercroc/media/ch3-lone-watcher.jpg"
          progress={b1Prog}
          zoomFrom={1.0}
          zoomTo={1.22}
          panXFrom={-14}
          panXTo={16}
          tintOpacity={0.16}
        />
        <svg
          width={1920}
          height={1080}
          viewBox="0 0 1920 1080"
          style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
        >
          {b1FocusA > 0.01 && (
            <g opacity={b1FocusA}>
              <line
                x1={b1EyePt[0]}
                y1={b1EyePt[1]}
                x2={b1JettyPt[0]}
                y2={b1JettyPt[1]}
                stroke={b1BackwardA > 0.4 ? SC.crimson : SC.amber}
                strokeOpacity={0.55}
                strokeWidth={2.5}
                strokeDasharray="12 10"
                strokeDashoffset={-frame * 3.2}
              />
              <circle
                cx={b1EyePt[0]}
                cy={b1EyePt[1]}
                r={(28 + b1RingPulse * 14) * b1Scale}
                fill="none"
                stroke={b1BackwardA > 0.4 ? SC.crimson : SC.amber}
                strokeWidth={2.6}
                strokeOpacity={0.78}
                style={{ filter: svgGlow(b1BackwardA > 0.4 ? SC.crimson : SC.amber, 6) }}
              />
            </g>
          )}
        </svg>

        {l1PatientA > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: l1PatientA, pointerEvents: "none" }}>
            <MinimalLabel text="BIG AND PATIENT" color={SC.bone} x={960} y={76} size={56} delay={0} />
          </div>
        )}
        {l1RoutA > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: l1RoutA, pointerEvents: "none" }}>
            <MinimalLabel text="THEY REMEMBER ROUTINES" color={SC.amber} x={960} y={76} size={56} delay={0} />
          </div>
        )}
        {l1BackA > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: l1BackA, pointerEvents: "none" }}>
            <MinimalLabel text="COMPLETELY BACKWARD" color={SC.crimson} x={960} y={76} size={56} delay={0} />
          </div>
        )}
      </StageBeat>

      {/* BEAT 2A: Ramree Island 1945 Map */}
      <StageBeat frame={frame} from={b2aStart} to={b2aEnd} fade={10}>
        <BiomeCanvas biome="historic-sea" seed={38} rayStrength={0.65} />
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
            title="BURMA COAST"
            center={[94.5, 19.0]}
            scale={2100}
            width={1180}
            height={660}
            progress={ramp(frame, b2aStart + 4, b2aStart + 42, 0, 1)}
            pins={[{ lon: 93.75, lat: 19.1, label: "RAMREE", color: SC.crimson, primary: true }]}
          />
        </div>

        {l2aRamA > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: l2aRamA, pointerEvents: "none" }}>
            <MinimalLabel text="RAMREE ISLAND, 1945" color={SC.amber} x={960} y={64} size={52} delay={0} />
          </div>
        )}
        {l2aSolA > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: l2aSolA, pointerEvents: "none" }}>
            <MinimalLabel text="~1,000 SOLDIERS" color={SC.crimson} x={960} y={64} size={56} delay={0} />
          </div>
        )}
      </StageBeat>

      {/* BEAT 2B: 1945 Flooded Burmese Mangroves & Guinness Legend */}
      <StageBeat frame={frame} from={b2bStart} to={b2bEnd} fade={10}>
        <StoryPlate
          src="saltwatercroc/media/ch3-ramree-mangroves.jpg"
          progress={b2bProg}
          zoomFrom={1.0}
          zoomTo={1.22}
          panYFrom={6}
          panYTo={-10}
          tintOpacity={0.16}
        />

        {l2bSwampA > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: l2bSwampA, pointerEvents: "none" }}>
            <MinimalLabel text="10-MILE MANGROVE SWAMP" color={SC.bone} x={960} y={76} size={52} delay={0} />
          </div>
        )}
        {l2bGuinA > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: l2bGuinA, pointerEvents: "none" }}>
            <MinimalLabel text="GUINNESS WORLD RECORDS" color={SC.amber} x={960} y={76} size={52} delay={0} />
          </div>
        )}
        {l2bMythA > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: l2bMythA, pointerEvents: "none" }}>
            <MinimalLabel text="THE MYTH: ~1,000 KILLED" color={SC.crimson} x={960} y={76} size={54} delay={0} />
          </div>
        )}
      </StageBeat>

      {/* BEAT 3A: Real 1945 Archival Photo + Myth Debunk Cross */}
      <StageBeat frame={frame} from={b3aStart} to={b3aEnd} fade={10}>
        <StoryPlate
          src="saltwatercroc/broll/ramree-1945.jpg"
          progress={b3aProg}
          zoomFrom={1.02}
          zoomTo={1.2}
          panXFrom={-10}
          panXTo={12}
          tintOpacity={0.28}
        />
        <svg
          width={1920}
          height={1080}
          viewBox="0 0 1920 1080"
          style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
        >
          {b3aCrossA > 0.01 && (
            <g transform="translate(960, 565)" opacity={b3aCrossA}>
              <circle
                cx={0}
                cy={0}
                r={155}
                fill="rgba(5, 11, 18, 0.84)"
                stroke={SC.crimson}
                strokeWidth={3.5}
                strokeDasharray="12 8"
              />
              <text
                x={0}
                y={22}
                textAnchor="middle"
                fontFamily={DISPLAY}
                fontSize={86}
                fontWeight={900}
                fill={SC.slate}
              >
                ~1,000
              </text>
              <g opacity={b3aSlashP}>
                <line
                  x1={-88}
                  y1={-88}
                  x2={-88 + 176 * b3aSlashP}
                  y2={-88 + 176 * b3aSlashP}
                  stroke={SC.crimson}
                  strokeOpacity={0.88}
                  strokeWidth={11}
                  strokeLinecap="round"
                  style={{ filter: svgGlow(SC.crimson, 6) }}
                />
                <line
                  x1={88}
                  y1={-88}
                  x2={88 - 176 * b3aSlashP}
                  y2={-88 + 176 * b3aSlashP}
                  stroke={SC.crimson}
                  strokeOpacity={0.88}
                  strokeWidth={11}
                  strokeLinecap="round"
                  style={{ filter: svgGlow(SC.crimson, 6) }}
                />
              </g>
            </g>
          )}
        </svg>

        {l3aLogsA > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: l3aLogsA, pointerEvents: "none" }}>
            <MinimalLabel text="1945 MILITARY LOGS" color={SC.amber} x={960} y={72} size={54} delay={0} />
          </div>
        )}
        {l3aFellA > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: l3aFellA, pointerEvents: "none" }}>
            <MinimalLabel text="THE MYTH FELL APART" color={SC.crimson} x={960} y={72} size={54} delay={0} />
          </div>
        )}
        {l3aNoRepA > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: l3aNoRepA, pointerEvents: "none" }}>
            <MinimalLabel text="NO MASS SLAUGHTER" color={SC.bone} x={960} y={72} size={54} delay={0} />
          </div>
        )}
        {l3aNotHoldA > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: l3aNotHoldA, pointerEvents: "none" }}>
            <MinimalLabel text="NOT ENOUGH CROCS" color={SC.amber} x={960} y={72} size={54} delay={0} />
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
          Photo: Cassowary Colorizations / Wikimedia Commons
        </div>
      </StageBeat>

      {/* BEAT 3B: Real Causes Breakdown -> Claim (~1,000) vs Reality (10-15) */}
      <StageBeat frame={frame} from={b3bStart} to={b3bEnd} fade={8}>
        <svg
          width={1920}
          height={1080}
          viewBox="0 0 1920 1080"
          style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
        >
          <defs>
            <linearGradient id="ch3_claim_bar" gradientUnits="userSpaceOnUse" x1={260} y1={0} x2={1500} y2={0}>
              <stop offset="0%" stopColor={SC.crimson} stopOpacity={0.7} />
              <stop offset="100%" stopColor={SC.slate} stopOpacity={0.55} />
            </linearGradient>
          </defs>

          {/* Sub-part A: 4 real causes in 1-word segments */}
          {b3bCausesA > 0.01 && (
            <g opacity={b3bCausesA}>
              {[
                { x: 240, w: 340, p: d1P, col: SC.amber, lbl: "DEHYDRATION" },
                { x: 600, w: 340, p: d2P, col: SC.teal, lbl: "DISEASE" },
                { x: 960, w: 340, p: d3P, col: SC.slate, lbl: "MUD" },
                { x: 1320, w: 340, p: d4P, col: SC.crimson, lbl: "GUNFIRE" },
              ].map((seg, idx) => (
                <g key={idx}>
                  <rect x={seg.x} y={490} width={seg.w} height={82} rx={12} fill="rgba(139, 160, 180, 0.08)" />
                  <rect
                    x={seg.x}
                    y={490}
                    width={Math.max(0, seg.w * seg.p)}
                    height={82}
                    rx={12}
                    fill={seg.col}
                    fillOpacity={0.28}
                    stroke={seg.col}
                    strokeWidth={2.5}
                    opacity={seg.p > 0.02 ? 1 : 0}
                  />
                  {seg.p > 0.25 && (
                    <text
                      x={seg.x + seg.w / 2}
                      y={540}
                      textAnchor="middle"
                      fontFamily={MONO}
                      fontSize={24}
                      fontWeight={800}
                      fill={SC.bone}
                      opacity={clamp01((seg.p - 0.25) * 2)}
                    >
                      {seg.lbl}
                    </text>
                  )}
                </g>
              ))}
            </g>
          )}

          {/* Sub-part B: Claim ~1,000 slashed vs 10-15 real bar */}
          {b3bBarDuelA > 0.01 && (
            <g opacity={b3bBarDuelA}>
              <text x={260} y={404} fontFamily={DISPLAY} fontSize={36} fontWeight={900} letterSpacing={2} fill={SC.slate}>
                CLAIM
              </text>
              <rect x={260} y={428} width={1240} height={74} rx={12} fill="rgba(139, 160, 180, 0.08)" />
              <rect
                x={260}
                y={428}
                width={1240 * claimBarP}
                height={74}
                rx={12}
                fill="url(#ch3_claim_bar)"
              />
              <text x={1534} y={478} fontFamily={MONO} fontSize={36} fontWeight={800} fill={SC.slate}>
                ~1,000
              </text>
              {delSlashP > 0.01 && (
                <line
                  x1={246}
                  y1={465}
                  x2={246 + 1430 * delSlashP}
                  y2={465}
                  stroke={SC.crimson}
                  strokeWidth={7}
                  strokeLinecap="round"
                  style={{ filter: svgGlow(SC.crimson, 7) }}
                />
              )}

              <text x={260} y={608} fontFamily={DISPLAY} fontSize={36} fontWeight={900} letterSpacing={2} fill={SC.amber}>
                REALITY
              </text>
              <rect x={260} y={632} width={1240} height={74} rx={12} fill="rgba(139, 160, 180, 0.08)" />
              <rect
                x={260}
                y={632}
                width={Math.max(18, 28 * claimBarP)}
                height={74}
                rx={8}
                fill={SC.amber}
                style={{ filter: svgGlow(SC.amber, 7) }}
              />
              <text x={312} y={682} fontFamily={MONO} fontSize={36} fontWeight={800} fill={SC.amber}>
                10-15
              </text>
            </g>
          )}
        </svg>

        {l3bCausesA > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: l3bCausesA, pointerEvents: "none" }}>
            <MinimalLabel text="REAL CAUSES" color={SC.bone} x={960} y={96} size={58} delay={0} />
          </div>
        )}
        {l3bTollA > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: l3bTollA, pointerEvents: "none" }}>
            <MinimalLabel text="THE REAL TOLL" color={SC.amber} x={960} y={96} size={58} delay={0} />
          </div>
        )}
        {l3bDelA > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: l3bDelA, pointerEvents: "none" }}>
            <MinimalLabel text="QUIETLY DELETED" color={SC.crimson} x={960} y={96} size={58} delay={0} />
          </div>
        )}
      </StageBeat>

      {/* BEAT 4: Hollywood Swarm Myth -> Crimson Cross */}
      <StageBeat frame={frame} from={b4Start} to={b4End} fade={8}>
        <StoryPlate
          src="saltwatercroc/media/ch3-swarm-myth.jpg"
          progress={b4Prog}
          zoomFrom={1.0}
          zoomTo={1.24}
          tintOpacity={0.14}
        />
        <svg
          width={1920}
          height={1080}
          viewBox="0 0 1920 1080"
          style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
        >
          {b4SlashP > 0.02 && (
            <g opacity={0.9}>
              <line
                x1={420}
                y1={280}
                x2={420 + 1080 * b4SlashP}
                y2={280 + 580 * b4SlashP}
                stroke={SC.crimson}
                strokeWidth={14}
                strokeLinecap="round"
                style={{ filter: svgGlow(SC.crimson, 10) }}
              />
              <line
                x1={1500}
                y1={280}
                x2={1500 - 1080 * b4SlashP}
                y2={280 + 580 * b4SlashP}
                stroke={SC.crimson}
                strokeWidth={14}
                strokeLinecap="round"
                style={{ filter: svgGlow(SC.crimson, 10) }}
              />
            </g>
          )}
        </svg>

        {l4HollyA > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: l4HollyA, pointerEvents: "none" }}>
            <MinimalLabel text="THE HOLLYWOOD SWARM" color={SC.amber} x={960} y={76} size={56} delay={0} />
          </div>
        )}
        {l4ScarierA > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: l4ScarierA, pointerEvents: "none" }}>
            <MinimalLabel text="REALITY IS SCARIER" color={SC.crimson} x={960} y={76} size={60} delay={0} />
          </div>
        )}
      </StageBeat>

      {/* BEAT 5A: Solitary River Corridor & Learned Daily Schedules (Pure Vector) */}
      <StageBeat frame={frame} from={b5aStart} to={b5aEnd} fade={8}>
        <svg
          width={1920}
          height={1080}
          viewBox="0 0 1920 1080"
          style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
        >
          <defs>
            <linearGradient id="ch3_river_band" gradientUnits="userSpaceOnUse" x1={0} y1={340} x2={0} y2={860}>
              <stop offset="0%" stopColor="#082436" stopOpacity={0.42} />
              <stop offset="50%" stopColor="#0c344a" stopOpacity={0.78} />
              <stop offset="100%" stopColor="#04101a" stopOpacity={0.46} />
            </linearGradient>
          </defs>

          {/* Winding dark tropical river channel */}
          <path
            d="M -60,490 Q 460,410 960,495 T 1980,470 L 1980,760 Q 1460,810 960,720 T -60,750 Z"
            fill="url(#ch3_river_band)"
          />
          <path
            d="M -60,490 Q 460,410 960,495 T 1980,470"
            fill="none"
            stroke={SC.teal}
            strokeOpacity={0.48}
            strokeWidth={3}
          />
          <path
            d="M -60,750 Q 460,690 960,720 T 1980,760"
            fill="none"
            stroke={SC.teal}
            strokeOpacity={0.36}
            strokeWidth={2.5}
          />

          {/* Territory watch scan cone from lone patrolling crocodile */}
          {scanConeA > 0.01 && (
            <path
              d={`M ${crocCorridorX},${crocCorridorY} L ${(crocCorridorX + 180 + scanSwing * 3).toFixed(1)},390 L ${(crocCorridorX + 380 + scanSwing * 3).toFixed(1)},420 Z`}
              fill={SC.amber}
              fillOpacity={0.14 * scanConeA}
              stroke={SC.amber}
              strokeOpacity={0.35 * scanConeA}
              strokeWidth={1.6}
            />
          )}

          {/* Node 1: Wallaby Drinking Spot at Dusk */}
          {nodeDuskA > 0.01 && (
            <g transform="translate(860, 420)" opacity={nodeDuskA}>
              <circle cx={0} cy={0} r={22} fill={SC.bg0} stroke={SC.amber} strokeWidth={2.8} style={{ filter: svgGlow(SC.amber, 6) }} />
              {/* SVG Crescent Moon */}
              <path d="M 4,-9 A 9,9 0 1 0 9,4 A 7,7 0 1 1 4,-9 Z" fill={SC.amber} />
              <text x={0} y={-36} textAnchor="middle" fontFamily={MONO} fontSize={22} fontWeight={800} letterSpacing={2} fill={SC.amber}>
                DUSK
              </text>
            </g>
          )}

          {/* Node 2: Jetty Routine Spot */}
          {nodeJettyA > 0.01 && (
            <g transform="translate(1420, 435)" opacity={nodeJettyA}>
              <circle cx={0} cy={0} r={22} fill={SC.bg0} stroke={SC.crimson} strokeWidth={2.8} style={{ filter: svgGlow(SC.crimson, 6) }} />
              {/* Minimal SVG Wooden Jetty T-pier */}
              <path d="M -9,-4 L 9,-4 M -6,-4 L -6,8 M 6,-4 L 6,8 M 0,-9 L 0,8" fill="none" stroke={SC.crimson} strokeWidth={2.6} strokeLinecap="round" />
              <text x={0} y={-36} textAnchor="middle" fontFamily={MONO} fontSize={22} fontWeight={800} letterSpacing={2} fill={SC.crimson}>
                JETTY
              </text>
            </g>
          )}

          {/* Top-down gliding solitary crocodile silhouette */}
          <g transform={`translate(${crocCorridorX.toFixed(1)}, ${crocCorridorY.toFixed(1)})`}>
            <path
              d="M -170,0 C -115,-12 -72,-16 -38,-14 L -26,-28 L -18,-14 C 15,-16 48,-14 78,-10 L 92,-24 L 98,-8 C 134,-6 168,-4 190,0 C 168,4 134,6 98,8 L 92,24 L 78,10 C 48,14 15,16 -18,14 L -26,28 L -38,14 C -72,16 -115,12 -170,0 Z"
              fill="#040b12"
              stroke={SC.amber}
              strokeWidth={2.4}
              style={{ filter: svgGlow(SC.amber, 6) }}
            />
            <circle cx={142} cy={-4} r={2.8} fill={SC.crimson} />
            <circle cx={142} cy={4} r={2.8} fill={SC.crimson} />
          </g>
        </svg>

        {l5aMilesA > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: l5aMilesA, pointerEvents: "none" }}>
            <MinimalLabel text="MILES OF RIVER ALONE" color={SC.bone} x={960} y={84} size={54} delay={0} />
          </div>
        )}
        {l5aWatchA > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: l5aWatchA, pointerEvents: "none" }}>
            <MinimalLabel text="WATCHES DAY AFTER DAY" color={SC.amber} x={960} y={84} size={54} delay={0} />
          </div>
        )}
        {l5aSchedA > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: l5aSchedA, pointerEvents: "none" }}>
            <MinimalLabel text="LEARNS YOUR SCHEDULE" color={SC.amber} x={960} y={84} size={54} delay={0} />
          </div>
        )}
        {l5aWallabyA > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: l5aWallabyA, pointerEvents: "none" }}>
            <MinimalLabel text="WALLABY AT DUSK" color={SC.amber} x={960} y={84} size={54} delay={0} />
          </div>
        )}
        {l5aDogA > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: l5aDogA, pointerEvents: "none" }}>
            <MinimalLabel text="DOG ON JETTY" color={SC.crimson} x={960} y={84} size={56} delay={0} />
          </div>
        )}
      </StageBeat>

      {/* BEAT 5B: Evening Fisherman On Same Rock (crocEye: 1524, 696 -> rock: 762, 678) */}
      <StageBeat frame={frame} from={b5bStart} to={b5bEnd} fade={8}>
        <StoryPlate
          src="saltwatercroc/media/ch3-fisherman-rock.jpg"
          progress={b5bProg}
          zoomFrom={1.0}
          zoomTo={1.2}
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
          {b5bLineA > 0.01 && (
            <g opacity={b5bLineA}>
              <line
                x1={b5bEyePt[0]}
                y1={b5bEyePt[1]}
                x2={b5bRockPt[0]}
                y2={b5bRockPt[1]}
                stroke={SC.crimson}
                strokeWidth={2.8}
                strokeDasharray="14 10"
                strokeDashoffset={frame * 3.5}
                style={{ filter: svgGlow(SC.crimson, 5) }}
              />
              <circle
                cx={b5bEyePt[0]}
                cy={b5bEyePt[1]}
                r={18 * b5bScale}
                fill="none"
                stroke={SC.crimson}
                strokeWidth={2.5}
              />
              <circle
                cx={b5bRockPt[0]}
                cy={b5bRockPt[1]}
                r={(28 + Math.sin(frame * 0.2) * 5) * b5bScale}
                fill="none"
                stroke={SC.amber}
                strokeWidth={2.5}
                strokeDasharray="8 6"
              />
            </g>
          )}
        </svg>

        {l5bFishA > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: l5bFishA, pointerEvents: "none" }}>
            <MinimalLabel text="THE EVENING FISHERMAN" color={SC.bone} x={960} y={76} size={54} delay={0} />
          </div>
        )}
        {l5bRockA > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: l5bRockA, pointerEvents: "none" }}>
            <MinimalLabel text="SAME ROCK. EVERY NIGHT." color={SC.crimson} x={960} y={76} size={56} delay={0} />
          </div>
        )}
      </StageBeat>

      {/* BEAT 6: Closing Punch - Only One Taking Notes */}
      <StageBeat frame={frame} from={b6Start} to={b6End} fade={8}>
        <StoryPlate
          src="saltwatercroc/media/ch3-lone-watcher.jpg"
          progress={b6Prog}
          zoomFrom={1.12}
          zoomTo={1.32}
          tintOpacity={0.18}
        />
        <svg
          width={1920}
          height={1080}
          viewBox="0 0 1920 1080"
          style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
        >
          <defs>
            <radialGradient
              id="ch3_eye_flare"
              gradientUnits="userSpaceOnUse"
              cx={b6EyePt[0]}
              cy={b6EyePt[1]}
              r={46 * b6Scale}
            >
              <stop offset="0%" stopColor={SC.crimson} stopOpacity={0.85 * b6IrisFlare} />
              <stop offset="45%" stopColor={SC.amber} stopOpacity={0.42 * b6IrisFlare} />
              <stop offset="100%" stopColor={SC.crimson} stopOpacity={0} />
            </radialGradient>
          </defs>
          <circle cx={b6EyePt[0]} cy={b6EyePt[1]} r={46 * b6Scale} fill="url(#ch3_eye_flare)" />
        </svg>

        {l6Not1000A > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: l6Not1000A, pointerEvents: "none" }}>
            <MinimalLabel text="NOT A THOUSAND CROCS" color={SC.bone} x={960} y={76} size={54} delay={0} />
          </div>
        )}
        {l6OnlyOneA > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: l6OnlyOneA, pointerEvents: "none" }}>
            <MinimalLabel text="ONLY ONE." color={SC.crimson} x={960} y={76} size={74} delay={0} />
          </div>
        )}
        {l6NotesA > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: l6NotesA, pointerEvents: "none" }}>
            <MinimalLabel text="TAKING NOTES." color={SC.amber} x={960} y={76} size={70} delay={0} />
          </div>
        )}
      </StageBeat>
    </div>
  );
};
