import React from "react";
import { useCurrentFrame } from "remotion";
import { BiomeCanvas } from "../StoryKit/BiomeCanvas";
import { ExpeditionMap, MapPin } from "../StoryKit/ExpeditionMap";
import { MinimalLabel } from "../StoryKit/RetentionUI";
import { StageBeat, StoryPlate } from "../StoryKit/StoryPlate";
import { MONO, SC, easeOutCubic, fadeWindow, ramp, svgGlow } from "../StoryKit/theme";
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

const ZAMBEZI_CENTER: [number, number] = [27.0, -19.0];
const ZAMBEZI_PINS: MapPin[] = [
  { lon: 25.85, lat: -17.92, label: "VICTORIA FALLS", sub: "MARCH 9, 1996", color: SC.crimson, primary: true },
  { lon: 28.58, lat: -20.15, label: "BULAWAYO", sub: "EVAC HOSPITAL", color: SC.amber },
];
const ZAMBEZI_ROUTE: [number, number][] = [
  [25.85, -17.92],
  [28.58, -20.15],
];

const VAAL_CENTER: [number, number] = [24.2, -29.4];
const VAAL_PINS: MapPin[] = [
  { lon: 26.66, lat: -26.87, label: "VAAL RIVER", sub: "KLERKSDORP FARM", color: SC.amber, primary: true },
  { lon: 18.42, lat: -33.92, label: "CAPE TOWN", sub: "SOUTH AFRICA", color: SC.slate },
];

export const Chapter4TrueEncounters: React.FC = () => {
  const frame = useCurrentFrame();
  const cue = makeStoryCue(WORDS, TIMINGS, "ch4");

  // Synchronized word-level cues (all verified against words.json ch === "ch4")
  const mythTamedF = cue("ever be tamed");
  const march96F = cue("March ninth");
  const vicFallsF = cue("Victoria Falls on the Zambezi");
  const templerF = cue("Paul Templer was leading");
  const motherCalfF = cue("mother hippo with a calf");
  const rogueBullF = cue("notorious rogue bull");

  const rippleF = cue("Without a ripple");
  const evansF = cue("Evans Namasango");
  const paddledF = cue("Templer paddled backward");
  const inchesF = cue("Inches before their fingers");
  const eruptedBoatF = cue("water erupted under");

  const pitchBlackF = cue("world turned pitch-black");
  const sulfurF = cue("rotten sulfur");
  const lockedInsideF = cue("locked inside");
  const wedgedDeepF = cue("wedged so deep");
  const spatOutF = cue("spat him out");
  const draggingUnderF = cue("dragging him under");

  const sandbankF = cue("pull Templer onto a sandbank");
  const wounds40F = cue("forty puncture and slash");
  const leftArmF = cue("left arm was shredded");
  const arteryF = cue("sliced straight through his axillary");
  const clampedF = cue("clamped itself shut");
  const puncturedLungF = cue("exposed his punctured lung");
  const snackWrappersF = cue("snack wrappers");
  const eightHourF = cue("eight-hour emergency evacuation");
  const bulawayoF = cue("to Bulawayo");
  const survivedF = cue("Paul Templer survived");
  const neverResurfacedF = cue("never resurfaced");

  const wildBullF = cue("wild bull protecting");
  const mariusF = cue("Meet Marius Els");
  const fiveMonthF = cue("five-month-old hippo");
  const vaalRiverF = cue("flood on the Vaal River");
  const humphreyF = cue("named him Humphrey");
  const privateLakeF = cue("private lake on his farm");

  const camerasF = cue("cameras filmed Els");
  const applesF = cue("hand-feeding him apples");
  const likeASonF = cue("like a son");

  const grewUpF = cue("Then Humphrey grew up");
  const ageFiveF = cue("By age five");
  const tons12F = cue("one point two");
  const chasedTreeF = cue("up a tree for two hours");
  const killedCalvesF = cue("killed calves on a neighboring");

  const nov2011F = cue("November twenty eleven");
  const draggedRiverF = cue("dragged Marius Els into");
  const mauledF = cue("mauled him to death");
  const instinctF = cue("how many apples you feed");

  // Strict monotonic Beat 1..8 boundaries
  const b1Start = 0;
  const b1End = Math.max(240, rippleF - 10);

  const b2Start = Math.max(b1Start + 20, b1End - 8);
  const b2End = Math.max(b2Start + 40, pitchBlackF - 12);

  const b3Start = Math.max(b2Start + 20, b2End - 8);
  const b3End = Math.max(b3Start + 40, sandbankF - 12);

  const b4Start = Math.max(b3Start + 20, b3End - 8);
  const b4End = Math.max(b4Start + 40, wildBullF - 14);

  const b5Start = Math.max(b4Start + 20, b4End - 8);
  const b5End = Math.max(b5Start + 40, camerasF - 12);

  const b6Start = Math.max(b5Start + 20, b5End - 8);
  const b6End = Math.max(b6Start + 40, grewUpF - 10);

  const b7Start = Math.max(b6Start + 20, b6End - 8);
  const b7End = Math.max(b7Start + 40, nov2011F - 12);

  const b8Start = Math.max(b7Start + 20, b7End - 8);
  const b8End = Math.max(b8Start + 40, cue.len);

  // ---- Beat 1: Zambezi Map & Case 01 Dossier ----
  const map1P = easeOutCubic(safeRamp(frame, march96F - 18, vicFallsF + 24, 0, 1));
  const dos1RiverP = easeOutCubic(safeRamp(frame, vicFallsF - 10, vicFallsF + 12, 0, 1));
  const dos1GuideP = easeOutCubic(safeRamp(frame, templerF - 10, templerF + 12, 0, 1));
  const dos1DetourP = easeOutCubic(safeRamp(frame, motherCalfF - 10, motherCalfF + 12, 0, 1));
  const roguePillP = easeOutCubic(safeRamp(frame, rogueBullF - 10, rogueBullF + 14, 0, 1));

  const l1TwoA = safeWin(frame, 8, Math.max(26, mythTamedF - 8), march96F - 10, march96F);
  const l1MarA = safeWin(frame, march96F - 8, vicFallsF + 6, motherCalfF - 10, motherCalfF);
  const l1DetA = safeWin(frame, motherCalfF - 8, motherCalfF + 8, rogueBullF - 10, rogueBullF);
  const l1RogA = safeWin(frame, rogueBullF - 8, rogueBullF + 8, b1End - 6, b1End);

  // ---- Beat 2: River Eruption ----
  const b2Prog = safeRamp(frame, b2Start, b2End, 0, 1);
  const evansAlertP = easeOutCubic(safeRamp(frame, evansF - 10, evansF + 14, 0, 1));
  const strike2AlertP = easeOutCubic(safeRamp(frame, eruptedBoatF - 10, b2End - 14, 0, 1));
  const shake1 = evansAlertP > 0 && evansAlertP < 0.9 ? Math.sin(frame * 1.4) * 6 * (1 - evansAlertP) : 0;

  const l2RipA = safeWin(frame, b2Start + 4, rippleF + 8, evansF - 10, evansF);
  const l2EvaA = safeWin(frame, evansF - 8, paddledF + 4, inchesF - 10, inchesF);
  const l2IncA = safeWin(frame, inchesF - 8, inchesF + 8, eruptedBoatF - 10, eruptedBoatF);
  const l2EruA = safeWin(frame, eruptedBoatF - 8, eruptedBoatF + 8, b2End - 6, b2End);

  // ---- Beat 3: Inside the Jaws ----
  const b3Prog = safeRamp(frame, b3Start, b3End, 0, 1);
  const cardPitchP = easeOutCubic(safeRamp(frame, pitchBlackF - 8, pitchBlackF + 14, 0, 1));
  const rowSulfurP = easeOutCubic(safeRamp(frame, sulfurF - 8, sulfurF + 12, 0, 1));
  const rowWaistP = easeOutCubic(safeRamp(frame, lockedInsideF - 10, lockedInsideF + 14, 0, 1));
  const rightCardP = easeOutCubic(safeRamp(frame, wedgedDeepF - 10, wedgedDeepF + 14, 0, 1));
  const rowDragP = easeOutCubic(safeRamp(frame, draggingUnderF - 10, b3End - 14, 0, 1));

  const l3BlkA = safeWin(frame, b3Start + 4, sulfurF + 6, lockedInsideF - 10, lockedInsideF);
  const l3WstA = safeWin(frame, lockedInsideF - 8, lockedInsideF + 8, wedgedDeepF - 10, wedgedDeepF);
  const l3WedA = safeWin(frame, wedgedDeepF - 8, spatOutF + 8, draggingUnderF - 10, draggingUnderF);
  const l3DrgA = safeWin(frame, draggingUnderF - 8, draggingUnderF + 8, b3End - 6, b3End);

  // ---- Beat 4: Trauma & 8-Hour Evacuation ----
  const wounds40P = easeOutCubic(safeRamp(frame, wounds40F - 12, wounds40F + 22, 0, 1));
  const armP = easeOutCubic(safeRamp(frame, leftArmF - 10, leftArmF + 14, 0, 1));
  const arteryP = easeOutCubic(safeRamp(frame, clampedF - 12, arteryF + 22, 0, 1));
  const lungP = easeOutCubic(safeRamp(frame, puncturedLungF - 12, puncturedLungF + 16, 0, 1));
  const sealP = easeOutCubic(safeRamp(frame, snackWrappersF - 12, snackWrappersF + 18, 0, 1));
  const evacProgP = easeOutCubic(safeRamp(frame, eightHourF - 12, bulawayoF + 18, 0, 1));
  const survBadgeP = easeOutCubic(safeRamp(frame, survivedF - 10, survivedF + 14, 0, 1));
  const lostBadgeP = easeOutCubic(safeRamp(frame, neverResurfacedF - 10, b4End - 12, 0, 1));

  const l4WndA = safeWin(frame, b4Start + 4, wounds40F + 8, arteryF - 10, arteryF);
  const l4ArtA = safeWin(frame, arteryF - 8, clampedF + 8, snackWrappersF - 10, snackWrappersF);
  const l4WrpA = safeWin(frame, snackWrappersF - 8, snackWrappersF + 8, eightHourF - 10, eightHourF);
  const l4EvaA = safeWin(frame, eightHourF - 8, bulawayoF + 8, neverResurfacedF - 10, neverResurfacedF);
  const l4EvaLostA = safeWin(frame, neverResurfacedF - 8, neverResurfacedF + 8, b4End - 6, b4End);

  // ---- Beat 5: Vaal River Map & Case 02 Dossier ----
  const map2P = easeOutCubic(safeRamp(frame, mariusF - 12, vaalRiverF + 22, 0, 1));
  const dos2CalfP = easeOutCubic(safeRamp(frame, fiveMonthF - 10, fiveMonthF + 14, 0, 1));
  const dos2FloodP = easeOutCubic(safeRamp(frame, vaalRiverF - 10, vaalRiverF + 14, 0, 1));
  const dos2LakeP = easeOutCubic(safeRamp(frame, humphreyF - 10, privateLakeF + 16, 0, 1));

  const l5InfA = safeWin(frame, b5Start + 4, wildBullF + 10, mariusF - 10, mariusF);
  const l5MarA = safeWin(frame, mariusF - 8, mariusF + 8, fiveMonthF - 10, fiveMonthF);
  const l5MonA = safeWin(frame, fiveMonthF - 8, vaalRiverF + 8, privateLakeF - 10, privateLakeF);
  const l5LakA = safeWin(frame, privateLakeF - 8, privateLakeF + 8, b5End - 6, b5End);

  // ---- Beat 6: Humphrey "Pet" Illusion ----
  const b6Prog = safeRamp(frame, b6Start, b6End, 0, 1);
  const applePillP = easeOutCubic(safeRamp(frame, applesF - 12, applesF + 16, 0, 1));
  const sonPillP = easeOutCubic(safeRamp(frame, likeASonF - 12, b6End - 12, 0, 1));

  const l6CamA = safeWin(frame, b6Start + 4, applesF + 8, likeASonF - 10, likeASonF);
  const l6SonA = safeWin(frame, likeASonF - 8, likeASonF + 8, b6End - 6, b6End);

  // ---- Beat 7: Age 5 Escalation Board ----
  const cardAge5P = easeOutCubic(safeRamp(frame, ageFiveF - 12, tons12F + 18, 0, 1));
  const cardTreeP = easeOutCubic(safeRamp(frame, chasedTreeF - 14, chasedTreeF + 16, 0, 1));
  const cardCalfP = easeOutCubic(safeRamp(frame, killedCalvesF - 12, b7End - 12, 0, 1));

  const l7GrewA = safeWin(frame, b7Start + 4, grewUpF + 8, tons12F - 10, tons12F);
  const l7TonA = safeWin(frame, tons12F - 8, tons12F + 8, chasedTreeF - 10, chasedTreeF);
  const l7EscA = safeWin(frame, chasedTreeF - 8, killedCalvesF + 8, b7End - 6, b7End);

  // ---- Beat 8: November 2011 Vaal River Reckoning ----
  const b8Prog = safeRamp(frame, b8Start, b8End, 0, 1);
  const novBadgeP = easeOutCubic(safeRamp(frame, nov2011F - 8, nov2011F + 16, 0, 1));
  const instPillP = easeOutCubic(safeRamp(frame, instinctF - 14, b8End - 18, 0, 1));

  const l8NovA = safeWin(frame, b8Start + 4, nov2011F + 8, draggedRiverF - 10, draggedRiverF);
  const l8MauA = safeWin(frame, draggedRiverF - 8, mauledF + 8, instinctF - 10, instinctF);
  const l8InsA = safeWin(frame, instinctF - 8, b8End - 18, b8End - 2, b8End + 2);

  return (
    <div style={{ position: "relative", width: 1920, height: 1080, overflow: "hidden", backgroundColor: SC.bg0 }}>
      <BiomeCanvas biome="historic-sea" seed={44} rayStrength={0.55} />

      {/* BEAT 1: Case 01 Zambezi River Map & Dossier */}
      <StageBeat frame={frame} from={b1Start} to={b1End} fade={8}>
        <div style={{ position: "absolute", left: 95, top: 215 }}>
          <ExpeditionMap
            title="CASE 01: ZAMBEZI RIVER"
            center={ZAMBEZI_CENTER}
            scale={1650}
            pins={ZAMBEZI_PINS}
            route={ZAMBEZI_ROUTE}
            progress={map1P}
            width={840}
            height={660}
          />
        </div>

        <svg
          width={1920}
          height={1080}
          viewBox="0 0 1920 1080"
          style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
        >
          <rect
            x={995}
            y={215}
            width={830}
            height={660}
            rx={18}
            fill="rgba(6, 15, 24, 0.92)"
            stroke="rgba(255, 170, 34, 0.35)"
            strokeWidth={2}
          />
          <text x={1035} y={272} fontFamily={MONO} fontSize={22} fontWeight={800} fill={SC.amber} letterSpacing={2}>
            CASE 01 - MARCH 9, 1996
          </text>
          <line x1={1035} y1={296} x2={1785} y2={296} stroke="rgba(255, 170, 34, 0.22)" strokeWidth={1.5} />

          {[
            { label: "LOCATION: 0.5 MI ABOVE VICTORIA FALLS", y: 365, p: dos1RiverP, col: SC.bone },
            { label: "GUIDE: PAUL TEMPLER (AGE 27)", y: 445, p: dos1GuideP, col: SC.bone },
            { label: "FLEET: 3 CANOES + 1 KAYAK", y: 525, p: dos1GuideP, col: SC.slate },
            { label: "DETOUR: MOTHER & CALF IN CHANNEL", y: 605, p: dos1DetourP, col: SC.amber },
          ].map((item) => (
            <text
              key={item.label}
              x={1035}
              y={item.y}
              fontFamily={MONO}
              fontSize={22}
              fontWeight={800}
              fill={item.col}
              opacity={item.p}
            >
              {item.label}
            </text>
          ))}

          {roguePillP > 0.02 && (
            <g opacity={roguePillP}>
              <rect
                x={1190}
                y={732}
                width={440}
                height={58}
                rx={12}
                fill="rgba(24, 8, 12, 0.94)"
                stroke={SC.crimson}
                strokeWidth={2.5}
              />
              <text x={1410} y={769} textAnchor="middle" fontFamily={MONO} fontSize={21} fontWeight={800} fill={SC.crimson}>
                ROGUE BULL TERRITORY
              </text>
            </g>
          )}
        </svg>

        {l1TwoA > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: l1TwoA, pointerEvents: "none" }}>
            <MinimalLabel text="TWO TRUE ENCOUNTERS" color={SC.bone} x={960} y={54} size={56} delay={0} />
          </div>
        )}
        {l1MarA > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: l1MarA, pointerEvents: "none" }}>
            <MinimalLabel text="MARCH 9, 1996 - ZAMBEZI" color={SC.amber} x={960} y={54} size={56} delay={0} />
          </div>
        )}
        {l1DetA > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: l1DetA, pointerEvents: "none" }}>
            <MinimalLabel text="DETOUR INTO SIDE CHANNEL" color={SC.amber} x={960} y={54} size={54} delay={0} />
          </div>
        )}
        {l1RogA > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: l1RogA, pointerEvents: "none" }}>
            <MinimalLabel text="ROGUE BULL TERRITORY" color={SC.crimson} x={960} y={54} size={58} delay={0} />
          </div>
        )}
      </StageBeat>

      {/* BEAT 2: Zambezi River Eruption */}
      <StageBeat frame={frame} from={b2Start} to={b2End} fade={8}>
        <StoryPlate
          src="hippoatnight/media/ch4-zambezi-eruption.jpg"
          progress={b2Prog}
          zoomFrom={1.04}
          zoomTo={1.19}
          panXFrom={shake1}
          panXTo={0}
          tintOpacity={0.14}
        />
        <svg
          width={1920}
          height={1080}
          viewBox="0 0 1920 1080"
          style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
        >
          {evansAlertP > 0.02 && (
            <g opacity={evansAlertP}>
              <rect
                x={75}
                y={160}
                width={410}
                height={56}
                rx={12}
                fill="rgba(22, 8, 12, 0.92)"
                stroke={SC.crimson}
                strokeWidth={2.5}
              />
              <text x={280} y={196} textAnchor="middle" fontFamily={MONO} fontSize={21} fontWeight={800} fill={SC.crimson}>
                EVANS LAUNCHED OUT
              </text>
            </g>
          )}
          {strike2AlertP > 0.02 && (
            <g opacity={strike2AlertP}>
              <rect
                x={1415}
                y={160}
                width={430}
                height={56}
                rx={12}
                fill="rgba(22, 8, 12, 0.92)"
                stroke={SC.crimson}
                strokeWidth={2.5}
              />
              <text x={1630} y={196} textAnchor="middle" fontFamily={MONO} fontSize={21} fontWeight={800} fill={SC.crimson}>
                2ND STRIKE: TEMPLER
              </text>
            </g>
          )}
        </svg>

        {l2RipA > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: l2RipA, pointerEvents: "none" }}>
            <MinimalLabel text="NO WARNING RIPPLE" color={SC.amber} x={960} y={54} size={58} delay={0} />
          </div>
        )}
        {l2EvaA > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: l2EvaA, pointerEvents: "none" }}>
            <MinimalLabel text="EVANS LAUNCHED FROM KAYAK" color={SC.crimson} x={960} y={54} size={54} delay={0} />
          </div>
        )}
        {l2IncA > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: l2IncA, pointerEvents: "none" }}>
            <MinimalLabel text="INCHES FROM THEIR HANDS" color={SC.amber} x={960} y={54} size={54} delay={0} />
          </div>
        )}
        {l2EruA > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: l2EruA, pointerEvents: "none" }}>
            <MinimalLabel text="ERUPTED BENEATH HIS BOAT" color={SC.crimson} x={960} y={54} size={54} delay={0} />
          </div>
        )}
      </StageBeat>

      {/* BEAT 3: Inside the Jaws */}
      <StageBeat frame={frame} from={b3Start} to={b3End} fade={8}>
        <StoryPlate
          src="hippoatnight/media/ch4-inside-the-jaws.jpg"
          progress={b3Prog}
          zoomFrom={1.04}
          zoomTo={1.18}
          tintOpacity={0.14}
        />
        <svg
          width={1920}
          height={1080}
          viewBox="0 0 1920 1080"
          style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
        >
          {cardPitchP > 0.02 && (
            <g opacity={cardPitchP}>
              <rect x={65} y={250} width={415} height={290} rx={16} fill="rgba(16, 8, 12, 0.9)" stroke={SC.crimson} strokeWidth={2} />
              <text x={98} y={322} fontFamily={MONO} fontSize={22} fontWeight={800} fill={SC.bone}>
                PITCH-BLACK
              </text>
              <text x={98} y={400} fontFamily={MONO} fontSize={22} fontWeight={800} fill={SC.amber} opacity={rowSulfurP}>
                ROTTEN SULFUR
              </text>
              <text x={98} y={478} fontFamily={MONO} fontSize={22} fontWeight={800} fill={SC.crimson} opacity={rowWaistP}>
                HEADFIRST TO WAIST
              </text>
            </g>
          )}

          {rightCardP > 0.02 && (
            <g opacity={rightCardP}>
              <rect x={1435} y={430} width={420} height={225} rx={16} fill="rgba(16, 8, 12, 0.9)" stroke={SC.crimson} strokeWidth={2} />
              <text x={1645} y={508} textAnchor="middle" fontFamily={MONO} fontSize={22} fontWeight={800} fill={SC.crimson}>
                JAWS WEDGED OPEN
              </text>
              <text
                x={1645}
                y={588}
                textAnchor="middle"
                fontFamily={MONO}
                fontSize={21}
                fontWeight={800}
                fill={SC.bone}
                opacity={rowDragP}
              >
                DRAGGED UNDER AGAIN
              </text>
            </g>
          )}
        </svg>

        {l3BlkA > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: l3BlkA, pointerEvents: "none" }}>
            <MinimalLabel text="WORLD TURNED PITCH-BLACK" color={SC.bone} x={960} y={54} size={56} delay={0} />
          </div>
        )}
        {l3WstA > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: l3WstA, pointerEvents: "none" }}>
            <MinimalLabel text="LOCKED HEADFIRST TO WAIST" color={SC.crimson} x={960} y={54} size={54} delay={0} />
          </div>
        )}
        {l3WedA > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: l3WedA, pointerEvents: "none" }}>
            <MinimalLabel text="JAWS WEDGED TOO DEEP" color={SC.amber} x={960} y={54} size={56} delay={0} />
          </div>
        )}
        {l3DrgA > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: l3DrgA, pointerEvents: "none" }}>
            <MinimalLabel text="DRAGGED UNDER AGAIN" color={SC.crimson} x={960} y={54} size={58} delay={0} />
          </div>
        )}
      </StageBeat>

      {/* BEAT 4: Sandbank Trauma & 8-Hour Bulawayo Evacuation */}
      <StageBeat frame={frame} from={b4Start} to={b4End} fade={8}>
        <BiomeCanvas biome="cave-abyss" seed={94} rayStrength={0.62} />
        <svg
          width={1920}
          height={1080}
          viewBox="0 0 1920 1080"
          style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
        >
          {/* Left Card: Trauma Readout */}
          <rect x={95} y={200} width={810} height={700} rx={18} fill="rgba(14, 10, 10, 0.9)" stroke={SC.crimson} strokeWidth={2.5} />

          {/* Clean stylized pure-SVG upper torso silhouette */}
          <g transform="translate(155, 360)">
            <circle cx={90} cy={46} r={34} fill="rgba(240, 236, 226, 0.14)" stroke={SC.bone} strokeWidth={3} />
            <path
              d="M 30,104 C 30,86 150,86 150,104 L 142,320 C 142,336 38,336 38,320 Z"
              fill="rgba(240, 236, 226, 0.12)"
              stroke={SC.bone}
              strokeWidth={3}
            />
            {/* Highlighted axillary/shoulder trauma point */}
            {arteryP > 0.05 && (
              <circle cx={42} cy={145} r={14} fill={SC.crimson} opacity={arteryP} style={{ filter: svgGlow(SC.crimson, 8) }} />
            )}
            {/* Lung seal reticle */}
            {lungP > 0.05 && (
              <circle cx={112} cy={180} r={18} fill="none" stroke={SC.amber} strokeWidth={3} opacity={lungP} />
            )}
          </g>

          <text x={645} y={325} textAnchor="middle" fontFamily={MONO} fontSize={84} fontWeight={800} fill={SC.crimson}>
            {`~${Math.round(40 * wounds40P)}`}
          </text>
          <text x={645} y={372} textAnchor="middle" fontFamily={MONO} fontSize={21} fontWeight={800} fill={SC.bone}>
            PUNCTURE & SLASH WOUNDS
          </text>

          {[
            { label: "LEFT ARM SHREDDED", y: 455, p: armP, col: SC.crimson },
            { label: "ARTERY CLAMPED SHUT", y: 555, p: arteryP, col: SC.amber },
            { label: "PUNCTURED LUNG", y: 655, p: lungP, col: SC.crimson },
          ].map((item) => (
            <g key={item.label} opacity={0.18 + 0.82 * item.p}>
              <rect x={445} y={item.y} width={410} height={60} rx={12} fill="rgba(20, 10, 12, 0.92)" stroke={item.col} strokeWidth={2} />
              <text x={650} y={item.y + 38} textAnchor="middle" fontFamily={MONO} fontSize={20} fontWeight={800} fill={item.col}>
                {item.label}
              </text>
            </g>
          ))}

          {/* Right Card: Snack Wrapper Field Seal + 8h Evacuation + Outcomes */}
          <rect x={955} y={200} width={865} height={700} rx={18} fill="rgba(8, 14, 20, 0.9)" stroke={SC.amber} strokeWidth={2.5} />

          {sealP > 0.02 && (
            <g opacity={sealP}>
              <rect x={1125} y={258} width={525} height={62} rx={12} fill="rgba(20, 14, 8, 0.94)" stroke={SC.amber} strokeWidth={2} />
              <text x={1387} y={297} textAnchor="middle" fontFamily={MONO} fontSize={21} fontWeight={800} fill={SC.amber}>
                FIELD SEAL: SNACK WRAPPERS
              </text>
            </g>
          )}

          {/* Evacuation Progress Line */}
          <text x={1015} y={405} fontFamily={MONO} fontSize={20} fontWeight={800} fill={SC.teal}>
            ZAMBEZI SAND BANK
          </text>
          <text x={1760} y={405} textAnchor="end" fontFamily={MONO} fontSize={20} fontWeight={800} fill={SC.amber}>
            BULAWAYO (8 HRS)
          </text>
          <line x1={1015} y1={452} x2={1760} y2={452} stroke="rgba(139, 160, 180, 0.25)" strokeWidth={8} strokeLinecap="round" />
          <line
            x1={1015}
            y1={452}
            x2={1015 + 745 * evacProgP}
            y2={452}
            stroke={SC.amber}
            strokeWidth={8}
            strokeLinecap="round"
            style={{ filter: svgGlow(SC.amber, 6) }}
          />
          <circle cx={1015 + 745 * evacProgP} cy={452} r={11} fill={SC.bone} />

          {survBadgeP > 0.02 && (
            <g opacity={survBadgeP}>
              <rect x={1075} y={570} width={625} height={78} rx={14} fill="rgba(8, 22, 16, 0.92)" stroke={SC.emerald} strokeWidth={2.5} />
              <text x={1387} y={618} textAnchor="middle" fontFamily={MONO} fontSize={24} fontWeight={800} fill={SC.emerald}>
                PAUL TEMPLER: SURVIVED (AMPUTATION)
              </text>
            </g>
          )}

          {lostBadgeP > 0.02 && (
            <g opacity={lostBadgeP}>
              <rect x={1075} y={692} width={625} height={78} rx={14} fill="rgba(22, 8, 12, 0.92)" stroke={SC.crimson} strokeWidth={2.5} />
              <text x={1387} y={740} textAnchor="middle" fontFamily={MONO} fontSize={24} fontWeight={800} fill={SC.crimson}>
                EVANS NAMASANGO: NEVER RESURFACED
              </text>
            </g>
          )}
        </svg>

        {l4WndA > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: l4WndA, pointerEvents: "none" }}>
            <MinimalLabel text="NEARLY 40 WOUNDS" color={SC.crimson} x={960} y={54} size={58} delay={0} />
          </div>
        )}
        {l4ArtA > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: l4ArtA, pointerEvents: "none" }}>
            <MinimalLabel text="ARTERY CLAMPED SHUT" color={SC.amber} x={960} y={54} size={56} delay={0} />
          </div>
        )}
        {l4WrpA > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: l4WrpA, pointerEvents: "none" }}>
            <MinimalLabel text="SEALED WITH SNACK WRAPPERS" color={SC.amber} x={960} y={54} size={52} delay={0} />
          </div>
        )}
        {l4EvaA > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: l4EvaA, pointerEvents: "none" }}>
            <MinimalLabel text="8-HOUR EVACUATION: SURVIVED" color={SC.emerald} x={960} y={54} size={52} delay={0} />
          </div>
        )}
        {l4EvaLostA > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: l4EvaLostA, pointerEvents: "none" }}>
            <MinimalLabel text="EVANS NEVER RESURFACED" color={SC.crimson} x={960} y={54} size={56} delay={0} />
          </div>
        )}
      </StageBeat>

      {/* BEAT 5: Case 02 Vaal River Map & Humphrey Rescue Dossier */}
      <StageBeat frame={frame} from={b5Start} to={b5End} fade={8}>
        <div style={{ position: "absolute", left: 95, top: 215 }}>
          <ExpeditionMap
            title="CASE 02: VAAL RIVER, SOUTH AFRICA"
            center={VAAL_CENTER}
            scale={1150}
            pins={VAAL_PINS}
            progress={map2P}
            width={840}
            height={660}
          />
        </div>

        <svg
          width={1920}
          height={1080}
          viewBox="0 0 1920 1080"
          style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
        >
          <rect
            x={995}
            y={215}
            width={830}
            height={660}
            rx={18}
            fill="rgba(6, 15, 24, 0.92)"
            stroke="rgba(255, 170, 34, 0.35)"
            strokeWidth={2}
          />
          <text x={1035} y={272} fontFamily={MONO} fontSize={22} fontWeight={800} fill={SC.amber} letterSpacing={2}>
            CASE 02 - SOUTH AFRICA
          </text>
          <line x1={1035} y1={296} x2={1785} y2={296} stroke="rgba(255, 170, 34, 0.22)" strokeWidth={1.5} />

          {[
            { label: "OWNER: MARIUS ELS", y: 375, p: map2P, col: SC.bone },
            { label: "CALF AGE: 5 MONTHS OLD", y: 465, p: dos2CalfP, col: SC.amber },
            { label: "ORIGIN: VAAL RIVER FLOOD RESCUE", y: 555, p: dos2FloodP, col: SC.teal },
            { label: "HABITAT: PRIVATE FARM LAKE (HUMPHREY)", y: 645, p: dos2LakeP, col: SC.bone },
          ].map((item) => (
            <text
              key={item.label}
              x={1035}
              y={item.y}
              fontFamily={MONO}
              fontSize={22}
              fontWeight={800}
              fill={item.col}
              opacity={item.p}
            >
              {item.label}
            </text>
          ))}
        </svg>

        {l5InfA > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: l5InfA, pointerEvents: "none" }}>
            <MinimalLabel text="RAISED FROM INFANCY?" color={SC.amber} x={960} y={54} size={58} delay={0} />
          </div>
        )}
        {l5MarA > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: l5MarA, pointerEvents: "none" }}>
            <MinimalLabel text="MEET MARIUS ELS" color={SC.bone} x={960} y={54} size={58} delay={0} />
          </div>
        )}
        {l5MonA > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: l5MonA, pointerEvents: "none" }}>
            <MinimalLabel text="RESCUED AT 5 MONTHS OLD" color={SC.teal} x={960} y={54} size={54} delay={0} />
          </div>
        )}
        {l5LakA > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: l5LakA, pointerEvents: "none" }}>
            <MinimalLabel text="NAMED HUMPHREY: PRIVATE LAKE" color={SC.amber} x={960} y={54} size={52} delay={0} />
          </div>
        )}
      </StageBeat>

      {/* BEAT 6: The Pet Illusion */}
      <StageBeat frame={frame} from={b6Start} to={b6End} fade={8}>
        <StoryPlate
          src="hippoatnight/media/ch4-humphrey-illusion.jpg"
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
          {applePillP > 0.02 && (
            <g opacity={applePillP}>
              <rect x={75} y={160} width={385} height={56} rx={12} fill="rgba(16, 12, 8, 0.9)" stroke={SC.amber} strokeWidth={2} />
              <text x={267} y={196} textAnchor="middle" fontFamily={MONO} fontSize={21} fontWeight={800} fill={SC.amber}>
                HAND-FED APPLES
              </text>
            </g>
          )}
          {sonPillP > 0.02 && (
            <g opacity={sonPillP}>
              <rect x={1365} y={885} width={480} height={56} rx={12} fill="rgba(12, 14, 18, 0.92)" stroke={SC.bone} strokeWidth={2} />
              <text x={1605} y={921} textAnchor="middle" fontFamily={MONO} fontSize={21} fontWeight={800} fill={SC.bone}>
                "LIKE A SON" - NEWS CLIPS
              </text>
            </g>
          )}
        </svg>

        {l6CamA > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: l6CamA, pointerEvents: "none" }}>
            <MinimalLabel text="SWIMMING & HAND-FEEDING" color={SC.amber} x={960} y={54} size={56} delay={0} />
          </div>
        )}
        {l6SonA > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: l6SonA, pointerEvents: "none" }}>
            <MinimalLabel text="CALLED HIM LIKE A SON" color={SC.bone} x={960} y={54} size={56} delay={0} />
          </div>
        )}
      </StageBeat>

      {/* BEAT 7: Age 5 Maturity & Escalating Incidents */}
      <StageBeat frame={frame} from={b7Start} to={b7End} fade={8}>
        <BiomeCanvas biome="jungle-night" seed={58} rayStrength={0.6} />
        <svg
          width={1920}
          height={1080}
          viewBox="0 0 1920 1080"
          style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
        >
          {[
            {
              x: 115,
              tag: "AGE 5",
              big: "1.2 TONS",
              sub: "FULL ADULT BULL WEIGHT",
              p: cardAge5P,
              col: SC.amber,
            },
            {
              x: 698,
              tag: "INCIDENT 1",
              big: "2 HOURS",
              sub: "MAN & 7-YR-OLD UP A TREE",
              p: cardTreeP,
              col: SC.crimson,
            },
            {
              x: 1280,
              tag: "INCIDENT 2",
              big: "LIVESTOCK",
              sub: "KILLED CALVES NEXT DOOR",
              p: cardCalfP,
              col: SC.crimson,
            },
          ].map((c) => (
            <g key={c.tag} opacity={0.18 + 0.82 * c.p}>
              <rect x={c.x} y={245} width={525} height={515} rx={18} fill="rgba(12, 12, 16, 0.9)" stroke={c.col} strokeWidth={2.5} />
              <text x={c.x + 262} y={320} textAnchor="middle" fontFamily={MONO} fontSize={22} fontWeight={800} fill={c.col} letterSpacing={2}>
                {c.tag}
              </text>
              <line x1={c.x + 48} y1={350} x2={c.x + 477} y2={350} stroke={`${c.col}44`} strokeWidth={2} />
              <text x={c.x + 262} y={495} textAnchor="middle" fontFamily={MONO} fontSize={58} fontWeight={800} fill={SC.bone}>
                {c.big}
              </text>
              <text x={c.x + 262} y={625} textAnchor="middle" fontFamily={MONO} fontSize={21} fontWeight={800} fill={SC.slate}>
                {c.sub}
              </text>
            </g>
          ))}

          {/* Bottom Escalation Bar */}
          <rect x={115} y={825} width={1690} height={24} rx={8} fill="rgba(14, 16, 22, 0.9)" stroke="rgba(139, 160, 180, 0.25)" strokeWidth={1.5} />
          <rect
            x={119}
            y={829}
            width={1682 * ((cardAge5P + cardTreeP + cardCalfP) / 3)}
            height={16}
            rx={6}
            fill={SC.crimson}
            style={{ filter: svgGlow(SC.crimson, 6) }}
          />
        </svg>

        {l7GrewA > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: l7GrewA, pointerEvents: "none" }}>
            <MinimalLabel text="THEN HUMPHREY GREW UP" color={SC.amber} x={960} y={54} size={58} delay={0} />
          </div>
        )}
        {l7TonA > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: l7TonA, pointerEvents: "none" }}>
            <MinimalLabel text="1.2 METRIC TONS AT AGE 5" color={SC.amber} x={960} y={54} size={56} delay={0} />
          </div>
        )}
        {l7EscA > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: l7EscA, pointerEvents: "none" }}>
            <MinimalLabel text="ESCALATING WARNING SIGNS" color={SC.crimson} x={960} y={54} size={56} delay={0} />
          </div>
        )}
      </StageBeat>

      {/* BEAT 8: November 2011 Vaal River Reckoning */}
      <StageBeat frame={frame} from={b8Start} to={b8End} fade={8}>
        <StoryPlate
          src="hippoatnight/media/ch4-vaal-river-reckoning.jpg"
          progress={b8Prog}
          zoomFrom={1.04}
          zoomTo={1.16}
          tintOpacity={0.14}
        />
        <svg
          width={1920}
          height={1080}
          viewBox="0 0 1920 1080"
          style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
        >
          {novBadgeP > 0.02 && (
            <g opacity={novBadgeP}>
              <rect x={75} y={160} width={360} height={56} rx={12} fill="rgba(18, 8, 12, 0.92)" stroke={SC.crimson} strokeWidth={2.5} />
              <text x={255} y={196} textAnchor="middle" fontFamily={MONO} fontSize={21} fontWeight={800} fill={SC.crimson}>
                NOVEMBER 2011
              </text>
            </g>
          )}
          {instPillP > 0.02 && (
            <g opacity={instPillP}>
              <rect x={630} y={912} width={660} height={58} rx={12} fill="rgba(18, 8, 12, 0.94)" stroke={SC.crimson} strokeWidth={2.5} />
              <text x={960} y={949} textAnchor="middle" fontFamily={MONO} fontSize={22} fontWeight={800} fill={SC.crimson}>
                INSTINCT CANNOT BE TAMED
              </text>
            </g>
          )}
        </svg>

        {l8NovA > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: l8NovA, pointerEvents: "none" }}>
            <MinimalLabel text="NOVEMBER 2011 - VAAL RIVER" color={SC.crimson} x={960} y={54} size={54} delay={0} />
          </div>
        )}
        {l8MauA > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: l8MauA, pointerEvents: "none" }}>
            <MinimalLabel text="MAULED IN THE SAME RIVER" color={SC.crimson} x={960} y={54} size={54} delay={0} />
          </div>
        )}
        {l8InsA > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: l8InsA, pointerEvents: "none" }}>
            <MinimalLabel text="INSTINCT NEVER FORGETS" color={SC.crimson} x={960} y={54} size={58} delay={0} />
          </div>
        )}
      </StageBeat>
    </div>
  );
};
