import React from "react";
import { useCurrentFrame } from "remotion";
import { C, INTER, MONO, svgGlow } from "../FiveHundredMileEmail/theme";
import { MinimalLabel } from "../CosmicSpeedLimit/ui";
import { makeBecCue } from "./timing";
import {
  BadgeBox,
  FactModelPill,
  KineticIllustration,
  StageBeat,
  SvgArrow,
  SvgCheck,
  SvgCross,
  SvgLock,
  clamp01,
  easeInOutCubic,
  easeOutCubic,
  ramp,
} from "../SolarDarkMatter/visuals";

const cue = makeBecCue("ch2");

// Smooth Gaussian-modulated photon wavepacket polyline (steps=90 for round curves)
function buildPhotonPulse(
  cx: number,
  cy: number,
  halfW: number,
  amp: number,
  waves: number,
  phase: number,
): string {
  const steps = 90;
  let d = "";
  for (let i = 0; i <= steps; i++) {
    const u = i / steps;
    const x = cx - halfW + u * halfW * 2;
    const normX = (u - 0.5) * 2;
    const env = Math.exp(-normX * normX * 4.2);
    const y = cy + Math.sin(u * waves * Math.PI * 2 + phase) * amp * env;
    d += i === 0 ? `M ${x.toFixed(1)},${y.toFixed(1)}` : ` L ${x.toFixed(1)},${y.toFixed(1)}`;
  }
  return d;
}

// Smooth standing/traveling cosine wave across an energy rung
function buildRailWave(
  x0: number,
  x1: number,
  cy: number,
  amp: number,
  cycles: number,
  phase: number,
): string {
  const steps = 140;
  let d = "";
  for (let i = 0; i <= steps; i++) {
    const u = i / steps;
    const x = x0 + u * (x1 - x0);
    const env = Math.sin(u * Math.PI);
    const y = cy + Math.sin(u * cycles * Math.PI * 2 - phase) * amp * env;
    d += i === 0 ? `M ${x.toFixed(1)},${y.toFixed(1)}` : ` L ${x.toFixed(1)},${y.toFixed(1)}`;
  }
  return d;
}

const PHOTON_TRACKS = [
  { xBase: 470, y: 340, speed: 6.2, phase0: 0.0, tag: "#1" },
  { xBase: 860, y: 405, speed: 5.5, phase0: 1.4, tag: "#2" },
  { xBase: 1210, y: 470, speed: 6.8, phase0: 2.7, tag: "#3" },
  { xBase: 590, y: 540, speed: 5.9, phase0: 0.9, tag: "" },
  { xBase: 1020, y: 610, speed: 6.4, phase0: 3.3, tag: "" },
  { xBase: 1360, y: 675, speed: 5.7, phase0: 2.1, tag: "" },
];

const CASCADE_ATOMS = Array.from({ length: 12 }, (_, i) => ({
  idx: i,
  xStart: 420 + (i % 6) * 205 + (Math.floor(i / 6) === 1 ? 55 : 0),
  yStart: i < 4 ? 310 : i < 8 ? 440 : 570,
  xEnd: 460 + i * 90,
  yEnd: i < 10 ? 715 : i === 10 ? 570 : 440,
  delay: (i % 5) * 6,
}));

const VIP_BOSONS = Array.from({ length: 16 }, (_, i) => {
  const row = i < 8 ? 0 : 1;
  const side = i % 2 === 0 ? -1 : 1;
  const col = Math.floor(i / 2) % 4;
  return {
    idx: i,
    sx: side < 0 ? 410 + col * 115 : 1510 - col * 115,
    sy: row === 0 ? 295 + col * 24 : 415 + (col % 2) * 35,
    arcLift: 65 + (i % 3) * 34,
    stagger: i * 4.5,
  };
});

export const Chapter2Tribes: React.FC = () => {
  const frame = useCurrentFrame();

  // ---------------- Strictly monotonic ch2 cue anchors ----------------
  const fRewind1924 = Math.max(20, cue("wind the clock back to nineteen twenty-four", -0.18));
  const fDhaka = Math.max(fRewind1924 + 80, cue("In Dhaka", -0.18));
  const fBoseName = Math.max(fDhaka + 80, cue("Satyendra Nath Bose", -0.18));
  const fFourPage = Math.max(fBoseName + 45, cue("four-page paper", -0.18));
  const fEinstein1 = Math.max(fFourPage + 35, cue("Albert Einstein", -0.18));
  const fPhotons = Math.max(fEinstein1 + 55, cue("particles of light", -0.18));
  const fIndist = Math.max(fPhotons + 60, cue("truly indistinguishable", -0.18));
  const fNoLabel = Math.max(fIndist + 60, cue("cannot label one photon", -0.18));
  const fTranslated = Math.max(fNoLabel + 90, cue("Einstein translated the paper", -0.18));
  const fPushed = Math.max(fTranslated + 60, cue("pushed the idea further", -0.18));
  const fTwentyFive = Math.max(fPushed + 80, cue("twenty-five", -0.18));
  const fOrdAtoms = Math.max(fTwentyFive + 70, cue("ordinary atoms", -0.18));
  const fCoolGas = Math.max(fOrdAtoms + 40, cue("Cool the right gas low enough", -0.18));
  const fLowestState = Math.max(fCoolGas + 110, cue("shared lowest-energy state", -0.18));

  const fNoticeCatch = Math.max(fLowestState + 70, cue("Notice the catch", -0.18));
  const fRightAtom = Math.max(fNoticeCatch + 35, cue("only the right kind of atom", -0.18));
  const fTwoTribes = Math.max(fRightAtom + 120, cue("two tribes", -0.18));
  const fFermBos = Math.max(fTwoTribes + 35, cue("fermions and bosons", -0.18));
  const fTheater = Math.max(fFermBos + 50, cue("Picture a concert theater", -0.18));

  const fPauli = Math.max(fTheater + 60, cue("Fermions obey Wolfgang Pauli's", -0.18));
  const fAssigned = Math.max(fPauli + 95, cue("assigned-seating theater", -0.18));
  const fOneParticle = Math.max(fAssigned + 40, cue("Only one particle gets", -0.18));
  const fElecProtNeut = Math.max(
    fOneParticle + 85,
    cue("Electrons, protons, and neutrons are all fermions. That rule", -0.18),
  );
  const fStacksShells = Math.max(fElecProtNeut + 120, cue("stacks electrons into shells", -0.18));
  const fNoCollapse = Math.max(fStacksShells + 90, cue("solid matter from collapsing", -0.18));

  const fBosonOpp = Math.max(fNoCollapse + 55, cue("Bosons follow the opposite rule", -0.18));
  const fVipRow = Math.max(fBosonOpp + 120, cue("pile-in VIP front row", -0.18));
  const fUnlimPack = Math.max(fVipRow + 60, cue("Unlimited bosons can pack", -0.18));
  const fPreferOcc = Math.max(fUnlimPack + 130, cue("prefer joining an already occupied", -0.18));

  const fHoldOn = Math.max(fPreferOcc + 90, cue("Hold on", -0.18));
  const fIfFermions = Math.max(
    fHoldOn + 30,
    cue("If electrons, protons, and neutrons are all fermions", -0.18),
  );
  const fWholeAtom = Math.max(fIfFermions + 100, cue("how can a whole atom act like a boson", -0.18));
  const fCountFerm = Math.max(fWholeAtom + 90, cue("count the total fermions inside", -0.18));
  const fRb87 = Math.max(fCountFerm + 80, cue("rubidium eighty-seven", -0.18));
  const fRb37p = Math.max(fRb87 + 45, cue("thirty-seven protons", -0.18));
  const fRb50n = Math.max(fRb37p + 24, cue("fifty neutrons", -0.18));
  const fRb37e = Math.max(fRb50n + 40, cue("thirty-seven electrons", -0.18));
  const fRb124 = Math.max(fRb37e + 75, cue("one hundred twenty-four", -0.18));
  const fRbEven = Math.max(fRb124 + 32, cue("an even number", -0.18));
  const fWholeInt = Math.max(fRbEven + 85, cue("whole integer", -0.18));
  const fCompBoson = Math.max(fWholeInt + 75, cue("composite boson", -0.18));
  const fNa23 = Math.max(fCompBoson + 45, cue("Sodium twenty-three", -0.18));
  const fNa11p = Math.max(fNa23 + 55, cue("eleven protons", -0.18));
  const fNa12n = Math.max(fNa11p + 30, cue("twelve neutrons", -0.18));
  const fNa11e = Math.max(fNa12n + 22, cue("eleven electrons", -0.18));
  const fNa34 = Math.max(fNa11e + 35, cue("thirty-four total", -0.18));

  const fOddFerm = Math.max(fNa34 + 38, cue("Odd-numbered fermion atoms", -0.18));
  const fRefuseAlone = Math.max(fOddFerm + 65, cue("refuse to condense alone", -0.18));
  const fPairTwo = Math.max(fRefuseAlone + 75, cue("pair two fermions tightly", -0.18));
  const fEvenDuo = Math.max(fPairTwo + 65, cue("even duo can condense", -0.18));

  const fEinsteinDoubt = Math.max(fEvenDuo + 85, cue("Einstein doubted anyone", -0.18));
  const fReachNk = Math.max(fEinsteinDoubt + 100, cue("Reaching nanokelvins", -0.18));
  const fBackwards = Math.max(fReachNk + 65, cue("sounds completely backwards", -0.18));

  // ===================== BEAT 1 ALPHAS =====================
  const b1BgAlpha = ramp(frame, 8, 28, 0, 0.30);
  const b1FactAlpha = ramp(frame, fDhaka, fDhaka + 18, 0, 1);

  const b1Lbl1 = ramp(frame, 4, 18, 0, 1) * ramp(frame, fBoseName - 10, fBoseName, 1, 0);
  const b1Lbl2 =
    ramp(frame, fBoseName, fBoseName + 16, 0, 1) *
    ramp(frame, fTranslated - 10, fTranslated, 1, 0);
  const b1Lbl3 =
    ramp(frame, fTranslated, fTranslated + 16, 0, 1) *
    ramp(frame, fNoticeCatch - 12, fNoticeCatch - 2, 1, 0);

  // Sub-stage 1A: Chronometer 2026 -> 1924
  const s1A = easeOutCubic(ramp(frame, 4, 20, 0, 1)) * ramp(frame, fDhaka - 12, fDhaka - 2, 1, 0);
  const yearProg = easeInOutCubic(ramp(frame, fRewind1924, fDhaka - 20, 0, 1));
  const yearDisplay = Math.round(2026 - yearProg * 102);

  // Sub-stage 1B: Dhaka -> Berlin 4-Page Paper
  const s1B =
    easeOutCubic(ramp(frame, fDhaka, fDhaka + 18, 0, 1)) *
    ramp(frame, fPhotons - 12, fPhotons - 2, 1, 0);
  const berlinNodeIn = easeOutCubic(ramp(frame, fDhaka + 16, fDhaka + 36, 0, 1));
  const boseCardIn = easeOutCubic(ramp(frame, fBoseName, fBoseName + 18, 0, 1));
  const paperTravel = easeInOutCubic(ramp(frame, fFourPage, fEinstein1 + 8, 0, 1));
  const paperBadgeIn = easeOutCubic(ramp(frame, fFourPage, fFourPage + 18, 0, 1));
  const einsteinCardIn = easeOutCubic(ramp(frame, fEinstein1, fEinstein1 + 18, 0, 1));

  // Sub-stage 1C: Indistinguishable Photons
  const s1C =
    easeOutCubic(ramp(frame, fPhotons, fPhotons + 18, 0, 1)) *
    ramp(frame, fTranslated - 12, fTranslated - 2, 1, 0);
  const indistBlend = easeInOutCubic(ramp(frame, fIndist, fIndist + 32, 0, 1));
  const tagAppear =
    easeOutCubic(ramp(frame, fNoLabel - 6, fNoLabel + 6, 0, 1)) *
    ramp(frame, fNoLabel + 36, fNoLabel + 54, 1, 0);
  const tagCross = easeOutCubic(ramp(frame, fNoLabel + 8, fNoLabel + 20, 0, 1));
  const noSerialBadge = easeOutCubic(ramp(frame, fNoLabel + 14, fNoLabel + 32, 0, 1));

  // Sub-stage 1D: Bose Math -> Einstein Extension to Ordinary Atoms
  const s1D =
    easeOutCubic(ramp(frame, fTranslated, fTranslated + 18, 0, 1)) *
    ramp(frame, fCoolGas - 12, fCoolGas - 2, 1, 0);
  const card1Slide = easeInOutCubic(ramp(frame, fTwentyFive - 18, fTwentyFive, 0, 1));
  const card1Cx = 960 - card1Slide * 450;
  const arrow1DIn = clamp01(ramp(frame, fTwentyFive, fTwentyFive + 16, 0, 1));
  const card2In = easeOutCubic(ramp(frame, fTwentyFive, fTwentyFive + 20, 0, 1));
  const ordAtomsIn = easeOutCubic(ramp(frame, fOrdAtoms, fOrdAtoms + 22, 0, 1));

  // Sub-stage 1E: Quantum Energy-Level Cascade
  const s1E = easeOutCubic(ramp(frame, fCoolGas, fCoolGas + 18, 0, 1));
  const coolDrop = easeInOutCubic(ramp(frame, fCoolGas + 14, fLowestState + 10, 0, 1));
  const groundWaveIn = easeOutCubic(ramp(frame, fLowestState, fLowestState + 24, 0, 1));

  // ===================== BEAT 2 ALPHAS =====================
  const b2TheaterBgAlpha = ramp(frame, fTheater - 4, fTheater + 22, 0, 0.34);
  const b2Lbl1 =
    ramp(frame, fNoticeCatch, fNoticeCatch + 16, 0, 1) *
    ramp(frame, fTwoTribes - 10, fTwoTribes, 1, 0);
  const b2Lbl2 =
    ramp(frame, fTwoTribes, fTwoTribes + 16, 0, 1) *
    ramp(frame, fPauli - 10, fPauli - 2, 1, 0);

  // Sub-stage 2A: Right Kind of Atom Gate
  const s2A =
    easeOutCubic(ramp(frame, fNoticeCatch, fNoticeCatch + 16, 0, 1)) *
    ramp(frame, fTwoTribes - 12, fTwoTribes - 2, 1, 0);
  const gateApproach = easeInOutCubic(ramp(frame, fNoticeCatch + 14, fRightAtom + 12, 0, 1));
  const gateVerdict = easeOutCubic(ramp(frame, fRightAtom, fRightAtom + 22, 0, 1));

  // Sub-stage 2B: Two Tribes (Fermions vs Bosons)
  const s2B =
    easeOutCubic(ramp(frame, fTwoTribes, fTwoTribes + 18, 0, 1)) *
    ramp(frame, fTheater - 12, fTheater - 2, 1, 0);
  const tribeShift = easeInOutCubic(ramp(frame, fFermBos, fFermBos + 18, 0, 1));
  const fermCardCx = 960 - tribeShift * 360;
  const bosonCardIn = easeOutCubic(ramp(frame, fFermBos + 14, fFermBos + 32, 0, 1));

  // Sub-stage 2C: Architectural Concert Theater
  const s2C = easeOutCubic(ramp(frame, fTheater, fTheater + 20, 0, 1));
  const arcDraw = easeOutCubic(ramp(frame, fTheater + 8, fTheater + 38, 0, 1));

  // ===================== BEAT 3 ALPHAS =====================
  const b3Lbl1 =
    ramp(frame, fPauli, fPauli + 16, 0, 1) * ramp(frame, fAssigned - 10, fAssigned, 1, 0);
  const b3Lbl2 =
    ramp(frame, fAssigned, fAssigned + 16, 0, 1) * ramp(frame, fBosonOpp - 10, fBosonOpp, 1, 0);
  const b3Lbl3 =
    ramp(frame, fBosonOpp, fBosonOpp + 16, 0, 1) * ramp(frame, fVipRow - 10, fVipRow, 1, 0);
  const b3Lbl4 =
    ramp(frame, fVipRow, fVipRow + 16, 0, 1) * ramp(frame, fHoldOn - 10, fHoldOn - 2, 1, 0);

  // Sub-stage 3A: Assigned-Seating Theater Grid & Pauli Bounce
  const s3A =
    easeOutCubic(ramp(frame, fPauli, fPauli + 18, 0, 1)) *
    ramp(frame, fElecProtNeut - 12, fElecProtNeut - 2, 1, 0);
  const row1Fill = easeInOutCubic(ramp(frame, fAssigned - 8, fOneParticle - 4, 0, 1));
  const bounceProg = easeInOutCubic(ramp(frame, fOneParticle, fOneParticle + 58, 0, 1));
  const pauliFlash =
    ramp(frame, fOneParticle + 18, fOneParticle + 26, 0, 1) *
    ramp(frame, fOneParticle + 34, fOneParticle + 50, 1, 0);
  const lockBadgeIn = easeOutCubic(ramp(frame, fOneParticle + 14, fOneParticle + 32, 0, 1));

  // Sub-stage 3B: Electrons, Protons, Neutrons + Electron Shells + No Collapse
  const s3B =
    easeOutCubic(ramp(frame, fElecProtNeut, fElecProtNeut + 18, 0, 1)) *
    ramp(frame, fBosonOpp - 12, fBosonOpp - 2, 1, 0);
  const badgesRise = easeInOutCubic(ramp(frame, fStacksShells, fStacksShells + 20, 0, 1));
  const rowBadgeY = 475 - badgesRise * 215;
  const shellsAtomIn = easeOutCubic(ramp(frame, fStacksShells + 16, fStacksShells + 36, 0, 1));
  const shell3In = easeOutCubic(ramp(frame, fStacksShells + 30, fStacksShells + 54, 0, 1));
  const pressureRingIn = easeOutCubic(ramp(frame, fNoCollapse, fNoCollapse + 20, 0, 1));

  // Sub-stage 3C: Bosons Pile-In VIP Front Row
  const s3C = easeOutCubic(ramp(frame, fBosonOpp, fBosonOpp + 18, 0, 1));
  const vipSanctuaryIn = easeOutCubic(ramp(frame, fVipRow, fVipRow + 22, 0, 1));
  const preferPullIn = easeOutCubic(ramp(frame, fPreferOcc, fPreferOcc + 22, 0, 1));

  // ===================== BEAT 4 ALPHAS =====================
  const b4BgAlpha = ramp(frame, fHoldOn - 4, fHoldOn + 22, 0, 0.28);
  const b4Lbl1 =
    ramp(frame, fHoldOn, fHoldOn + 12, 0, 1) * ramp(frame, fIfFermions - 6, fIfFermions, 1, 0);
  const b4Lbl2 =
    ramp(frame, fIfFermions, fIfFermions + 16, 0, 1) *
    ramp(frame, fCountFerm - 10, fCountFerm, 1, 0);
  const b4Lbl3 =
    ramp(frame, fCountFerm, fCountFerm + 16, 0, 1) * ramp(frame, fOddFerm - 10, fOddFerm, 1, 0);
  const b4Lbl4a =
    ramp(frame, fOddFerm, fOddFerm + 16, 0, 1) * ramp(frame, fPairTwo - 10, fPairTwo, 1, 0);
  const b4Lbl4b =
    ramp(frame, fPairTwo, fPairTwo + 16, 0, 1) *
    ramp(frame, fEinsteinDoubt - 10, fEinsteinDoubt - 2, 1, 0);

  // Sub-stage 4A: Viewer Objection Card
  const s4A =
    easeOutCubic(ramp(frame, fHoldOn, fHoldOn + 14, 0, 1)) *
    ramp(frame, fCountFerm - 12, fCountFerm - 2, 1, 0);
  const fermGroupIn = easeOutCubic(ramp(frame, fIfFermions - 8, fIfFermions + 10, 0, 1));
  const objSlide = easeInOutCubic(ramp(frame, fWholeAtom - 26, fWholeAtom - 4, 0, 1));
  const objLeftCx = 960 - objSlide * 420;
  const qArrowIn = easeOutCubic(ramp(frame, fWholeAtom - 2, fWholeAtom + 16, 0, 1));
  const wholeBosonIn = easeOutCubic(ramp(frame, fWholeAtom, fWholeAtom + 20, 0, 1));

  // Sub-stage 4B: Rubidium-87 Tally
  const s4B =
    easeOutCubic(ramp(frame, fCountFerm, fCountFerm + 18, 0, 1)) *
    ramp(frame, fNa23 - 12, fNa23 - 2, 1, 0);
  const rbShift = easeInOutCubic(ramp(frame, fRb87 - 16, fRb87 + 2, 0, 1));
  const rbAtomCx = 960 - rbShift * 460;
  const rbGenericFade = clamp01((fRb87 - frame) / 8);
  const rbReveal = easeOutCubic(ramp(frame, fRb87, fRb87 + 10, 0, 1));
  const rbCardIn = easeOutCubic(ramp(frame, fRb87, fRb87 + 16, 0, 1));
  const rbPCount = Math.round(easeOutCubic(ramp(frame, fRb37p, fRb37p + 20, 0, 1)) * 37);
  const rbNCount = Math.round(easeOutCubic(ramp(frame, fRb50n, fRb50n + 22, 0, 1)) * 50);
  const rbECount = Math.round(easeOutCubic(ramp(frame, fRb37e, fRb37e + 22, 0, 1)) * 37);
  const rbPIn = easeOutCubic(ramp(frame, fRb37p, fRb37p + 14, 0, 1));
  const rbNIn = easeOutCubic(ramp(frame, fRb50n, fRb50n + 14, 0, 1));
  const rbEIn = easeOutCubic(ramp(frame, fRb37e, fRb37e + 14, 0, 1));
  const rbTotalIn = easeOutCubic(ramp(frame, fRb124, fRb124 + 18, 0, 1));
  const rbEvenIn = easeOutCubic(ramp(frame, fRbEven, fRbEven + 18, 0, 1));
  const rbSpinIn = easeOutCubic(ramp(frame, fWholeInt, fWholeInt + 20, 0, 1));
  const rbMorph = easeInOutCubic(ramp(frame, fCompBoson, fCompBoson + 28, 0, 1));

  // Sub-stage 4C: Sodium-23 Confirmation
  const s4C =
    easeOutCubic(ramp(frame, fNa23, fNa23 + 18, 0, 1)) *
    ramp(frame, fOddFerm - 12, fOddFerm - 2, 1, 0);
  const naPCount = Math.round(easeOutCubic(ramp(frame, fNa11p, fNa11p + 16, 0, 1)) * 11);
  const naNCount = Math.round(easeOutCubic(ramp(frame, fNa12n, fNa12n + 16, 0, 1)) * 12);
  const naECount = Math.round(easeOutCubic(ramp(frame, fNa11e, fNa11e + 16, 0, 1)) * 11);
  const naPIn = easeOutCubic(ramp(frame, fNa11p, fNa11p + 12, 0, 1));
  const naNIn = easeOutCubic(ramp(frame, fNa12n, fNa12n + 12, 0, 1));
  const naEIn = easeOutCubic(ramp(frame, fNa11e, fNa11e + 12, 0, 1));
  const naTotalIn = easeOutCubic(ramp(frame, fNa34, fNa34 + 18, 0, 1));

  // Sub-stage 4D: Odd Fermion Refusal vs Paired Fermion Duo
  const s4D = easeOutCubic(ramp(frame, fOddFerm, fOddFerm + 18, 0, 1));
  const oddSlide = easeInOutCubic(ramp(frame, fPairTwo - 16, fPairTwo + 4, 0, 1));
  const oddCardCx = 960 - oddSlide * 385;
  const oddRebound = easeInOutCubic(ramp(frame, fRefuseAlone, fRefuseAlone + 36, 0, 1));
  const oddRefuseBadge = easeOutCubic(ramp(frame, fRefuseAlone + 8, fRefuseAlone + 24, 0, 1));
  const pairCardIn = easeOutCubic(ramp(frame, fPairTwo + 2, fPairTwo + 22, 0, 1));
  const pairLock = easeInOutCubic(ramp(frame, fPairTwo + 12, fPairTwo + 44, 0, 1));
  const pairPass = easeInOutCubic(ramp(frame, fEvenDuo, fEvenDuo + 34, 0, 1));

  // ===================== BEAT 5 ALPHAS =====================
  const b5BgAlpha = ramp(frame, fEinsteinDoubt - 4, fEinsteinDoubt + 20, 0, 0.26);
  const b5LblAlpha = ramp(frame, fEinsteinDoubt, fEinsteinDoubt + 16, 0, 1);
  const doubtCardIn = easeOutCubic(ramp(frame, fEinsteinDoubt, fEinsteinDoubt + 18, 0, 1));
  const chasmLockIn = easeOutCubic(ramp(frame, fEinsteinDoubt + 28, fEinsteinDoubt + 48, 0, 1));
  const doubtSlide = easeInOutCubic(ramp(frame, fReachNk - 16, fReachNk + 4, 0, 1));
  const doubtCx = 960 - doubtSlide * 430;
  const mysteryCardIn = easeOutCubic(ramp(frame, fReachNk + 4, fReachNk + 24, 0, 1));
  const backwardsBadgeIn = easeOutCubic(ramp(frame, fBackwards, fBackwards + 20, 0, 1));

  return (
    <div style={{ position: "absolute", inset: 0 }}>
      {/* ===================== BEAT 1: 1924 BOSE -> EINSTEIN ===================== */}
      <StageBeat frame={frame} from={0} to={fNoticeCatch - 4} fade={10}>
        {b1BgAlpha > 0.01 && (
          <KineticIllustration
            src="boseeinstein/media/ch2-1924-manuscript.jpg"
            alpha={b1BgAlpha}
            progress={clamp01(frame / Math.max(1, fNoticeCatch))}
            zoomFrom={1.0}
            zoomTo={1.08}
            tintOpacity={0.3}
          />
        )}

        <svg
          width={1920}
          height={1080}
          viewBox="0 0 1920 1080"
          style={{ position: "absolute", inset: 0 }}
        >
          <defs>
            <linearGradient
              id="ch2_route_grad"
              gradientUnits="userSpaceOnUse"
              x1={450}
              y1={465}
              x2={1470}
              y2={465}
            >
              <stop offset="0%" stopColor={C.gold} />
              <stop offset="50%" stopColor={C.white} />
              <stop offset="100%" stopColor={C.cyan} />
            </linearGradient>
            <linearGradient
              id="ch2_cool_grad"
              gradientUnits="userSpaceOnUse"
              x1={250}
              y1={280}
              x2={250}
              y2={730}
            >
              <stop offset="0%" stopColor={C.gold} />
              <stop offset="55%" stopColor="#65b8ff" />
              <stop offset="100%" stopColor={C.cyan} />
            </linearGradient>
          </defs>

          <FactModelPill kind="fact" x={960} y={158} alpha={b1FactAlpha} />

          {/* Sub-stage 1A: Chronometer Rewind 2026 -> 1924 */}
          {s1A > 0.01 && (
            <g opacity={s1A}>
              <circle
                cx={960}
                cy={545}
                r={225}
                fill="#071229"
                fillOpacity={0.92}
                stroke="#2a4c84"
                strokeWidth={3}
              />
              <circle
                cx={960}
                cy={545}
                r={195}
                fill="none"
                stroke={C.gold}
                strokeWidth={5}
                strokeDasharray="16 20"
                transform={`rotate(${-yearProg * 180} 960 545)`}
                opacity={0.75}
              />
              <circle
                cx={960}
                cy={545}
                r={174}
                fill="none"
                stroke={C.cyan}
                strokeWidth={2}
                opacity={0.45}
              />
              <text
                x={960}
                y={472}
                textAnchor="middle"
                fontFamily={MONO}
                fontSize={17}
                fontWeight={700}
                letterSpacing={2}
                fill={C.dim}
              >
                REWINDING TIMELINE
              </text>
              <text
                x={960}
                y={578}
                textAnchor="middle"
                fontFamily={MONO}
                fontSize={106}
                fontWeight={900}
                fill={yearProg > 0.85 ? C.gold : C.white}
                style={{ filter: svgGlow(yearProg > 0.85 ? C.gold : C.cyan, 8) }}
              >
                {yearDisplay}
              </text>
              <rect
                x={630}
                y={785}
                width={660}
                height={50}
                rx={25}
                fill="#061026"
                fillOpacity={0.92}
                stroke={yearProg > 0.8 ? C.cyan : "#2a4c84"}
                strokeWidth={2}
              />
              <text
                x={960}
                y={818}
                textAnchor="middle"
                fontFamily={INTER}
                fontSize={24}
                fontWeight={600}
                fill={C.cyan}
                opacity={yearProg > 0.8 ? 1 : 0.88}
              >
                A single letter rewrites quantum counting
              </text>
            </g>
          )}

          {/* Sub-stage 1B: Dhaka -> Berlin 4-Page Paper */}
          {s1B > 0.01 && (
            <g opacity={s1B}>
              <rect
                x={200}
                y={220}
                width={1520}
                height={575}
                rx={28}
                fill="#061026"
                fillOpacity={0.9}
                stroke="#294c86"
                strokeWidth={2.5}
              />

              {/* Curved transmission arc */}
              <path
                d="M 450,465 Q 960,260 1470,465"
                fill="none"
                stroke="url(#ch2_route_grad)"
                strokeWidth={3.5}
                strokeDasharray="10 10"
                opacity={0.35 + 0.55 * paperTravel}
              />

              {/* Dhaka node */}
              <circle cx={450} cy={465} r={24} fill={C.gold} style={{ filter: svgGlow(C.gold, 8) }} />
              <circle cx={450} cy={465} r={38} fill="none" stroke={C.gold} strokeWidth={2} opacity={0.5} />
              <text x={450} y={405} textAnchor="middle" fontFamily={MONO} fontSize={26} fontWeight={800} fill={C.gold}>
                DHAKA, INDIA
              </text>

              {/* Bose card appears at fBoseName */}
              {boseCardIn > 0.01 && (
                <g opacity={boseCardIn}>
                  <rect
                    x={235}
                    y={540}
                    width={430}
                    height={165}
                    rx={18}
                    fill="#0a1838"
                    stroke={C.gold}
                    strokeWidth={2.5}
                  />
                  {/* Folded 4-page manuscript SVG */}
                  <g transform="translate(292, 622)">
                    <rect x={-18} y={-24} width={36} height={46} rx={4} fill="#142954" stroke={C.gold} strokeWidth={2.2} />
                    <line x1={-10} y1={-10} x2={10} y2={-10} stroke={C.gold} strokeWidth={2} />
                    <line x1={-10} y1={0} x2={10} y2={0} stroke={C.gold} strokeWidth={2} />
                    <line x1={-10} y1={10} x2={6} y2={10} stroke={C.gold} strokeWidth={2} />
                  </g>
                  <text x={476} y={602} textAnchor="middle" fontFamily={MONO} fontSize={21} fontWeight={800} fill={C.gold}>
                    SATYENDRA NATH BOSE
                  </text>
                  <text x={476} y={638} textAnchor="middle" fontFamily={INTER} fontSize={19} fill={C.white}>
                    Young physicist (1924)
                  </text>
                  <text x={476} y={668} textAnchor="middle" fontFamily={INTER} fontSize={18} fill={C.dim}>
                    Challenged how light is counted
                  </text>
                </g>
              )}

              {/* Berlin node (unlabeled until Einstein is spoken!) */}
              {berlinNodeIn > 0.01 && (
                <g opacity={berlinNodeIn}>
                  <circle cx={1470} cy={465} r={24} fill={C.cyan} style={{ filter: svgGlow(C.cyan, 8) }} />
                  <circle
                    cx={1470}
                    cy={465}
                    r={38 + einsteinCardIn * 10}
                    fill="none"
                    stroke={C.cyan}
                    strokeWidth={2}
                    opacity={0.55}
                  />
                  <text x={1470} y={405} textAnchor="middle" fontFamily={MONO} fontSize={26} fontWeight={800} fill={C.cyan}>
                    BERLIN, GERMANY
                  </text>
                </g>
              )}

              {/* Flying 4-page paper packet */}
              {paperBadgeIn > 0.01 && (
                <g opacity={paperBadgeIn}>
                  {(() => {
                    const t = paperTravel;
                    const omt = 1 - t;
                    const px = omt * omt * 450 + 2 * omt * t * 960 + t * t * 1470;
                    const py = omt * omt * 465 + 2 * omt * t * 260 + t * t * 465;
                    return (
                      <g transform={`translate(${px}, ${py})`}>
                        <rect
                          x={-26}
                          y={-32}
                          width={52}
                          height={64}
                          rx={6}
                          fill="#122752"
                          stroke={C.gold}
                          strokeWidth={3}
                          style={{ filter: svgGlow(C.gold, 8) }}
                        />
                        <line x1={-15} y1={-14} x2={15} y2={-14} stroke={C.white} strokeWidth={2.5} />
                        <line x1={-15} y1={-2} x2={15} y2={-2} stroke={C.cyan} strokeWidth={2.5} />
                        <line x1={-15} y1={10} x2={10} y2={10} stroke={C.gold} strokeWidth={2.5} />
                      </g>
                    );
                  })()}
                  <BadgeBox
                    x={960}
                    y={465}
                    text="4-PAGE QUANTUM PAPER"
                    color={C.gold}
                    fontSize={24}
                    alpha={paperBadgeIn}
                  />
                </g>
              )}

              {/* Albert Einstein medallion strictly at fEinstein1 */}
              {einsteinCardIn > 0.01 && (
                <g opacity={einsteinCardIn}>
                  <rect
                    x={1275}
                    y={540}
                    width={390}
                    height={165}
                    rx={18}
                    fill="#0a1838"
                    stroke={C.cyan}
                    strokeWidth={2.5}
                  />
                  <text x={1470} y={602} textAnchor="middle" fontFamily={MONO} fontSize={23} fontWeight={800} fill={C.cyan}>
                    ALBERT EINSTEIN
                  </text>
                  <text x={1470} y={638} textAnchor="middle" fontFamily={INTER} fontSize={19} fill={C.white}>
                    Recognized the breakthrough
                  </text>
                  <text x={1470} y={668} textAnchor="middle" fontFamily={INTER} fontSize={18} fill={C.dim}>
                    {frame >= fTranslated ? "Translated & endorsed paper" : "Berlin, Germany"}
                  </text>
                </g>
              )}
            </g>
          )}

          {/* Sub-stage 1C: Indistinguishable Photons (No Labels Allowed) */}
          {s1C > 0.01 && (
            <g opacity={s1C}>
              <rect
                x={230}
                y={220}
                width={1460}
                height={560}
                rx={28}
                fill="#061026"
                fillOpacity={0.92}
                stroke="#2e528c"
                strokeWidth={2.5}
              />
              <text x={960} y={272} textAnchor="middle" fontFamily={MONO} fontSize={24} fontWeight={800} fill={C.cyan}>
                PARTICLES OF LIGHT (PHOTONS)
              </text>

              {PHOTON_TRACKS.map((p, idx) => {
                const span = 1120;
                const rawX = p.xBase - 360 + frame * p.speed;
                const cx = 390 + (((rawX % span) + span) % span);
                const edgeFade = clamp01(Math.min(cx - 390, 1510 - cx) / 110);
                const col = indistBlend > 0.5 ? C.gold : idx % 2 === 0 ? C.gold : C.cyan;
                return (
                  <g key={idx}>
                    <line
                      x1={300}
                      y1={p.y}
                      x2={1620}
                      y2={p.y}
                      stroke="#1b3260"
                      strokeWidth={1.5}
                      strokeDasharray="6 10"
                    />
                    <g opacity={edgeFade}>
                      <path
                        d={buildPhotonPulse(cx, p.y, 115, 22, 4, frame * 0.25 + p.phase0)}
                        fill="none"
                        stroke={col}
                        strokeWidth={4}
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        style={{ filter: svgGlow(col, 6) }}
                      />
                      <circle cx={cx} cy={p.y} r={8 + indistBlend * 3} fill={C.white} />
                      {indistBlend > 0.05 && (
                        <circle
                          cx={cx}
                          cy={p.y}
                          r={20 + indistBlend * 8}
                          fill="none"
                          stroke={C.cyan}
                          strokeWidth={2}
                          opacity={indistBlend * 0.65}
                        />
                      )}

                      {/* Temporary serial tags rejected by red cross */}
                      {p.tag && tagAppear > 0.01 && (
                        <g opacity={tagAppear}>
                          <rect
                            x={cx - 32}
                            y={p.y - 60}
                            width={64}
                            height={32}
                            rx={8}
                            fill="#121e3e"
                            stroke={C.red}
                            strokeWidth={2}
                          />
                          <text
                            x={cx}
                            y={p.y - 38}
                            textAnchor="middle"
                            fontFamily={MONO}
                            fontSize={18}
                            fontWeight={800}
                            fill={C.white}
                          >
                            {p.tag}
                          </text>
                          <SvgCross x={cx} y={p.y - 44} size={28} color={C.red} alpha={tagCross} />
                        </g>
                      )}
                    </g>
                  </g>
                );
              })}

              <BadgeBox
                x={960}
                y={888}
                text="TRULY INDISTINGUISHABLE - NO LABELS"
                color={C.gold}
                fontSize={26}
                icon="check"
                alpha={noSerialBadge}
              />
            </g>
          )}

          {/* Sub-stage 1D: Bose Photon Math -> Einstein Atomic Extension */}
          {s1D > 0.01 && (
            <g opacity={s1D}>
              {/* Left card (enters centered, glides left cleanly) */}
              <g transform={`translate(${card1Cx}, 500)`}>
                <rect
                  x={-280}
                  y={-210}
                  width={560}
                  height={420}
                  rx={24}
                  fill="#07122a"
                  fillOpacity={0.94}
                  stroke={C.gold}
                  strokeWidth={3}
                />
                <text x={0} y={-148} textAnchor="middle" fontFamily={MONO} fontSize={23} fontWeight={800} fill={C.gold}>
                  BOSE'S DISCOVERY (1924)
                </text>
                <path
                  d={buildPhotonPulse(0, -15, 165, 34, 4, frame * 0.22)}
                  fill="none"
                  stroke={C.gold}
                  strokeWidth={5}
                  strokeLinecap="round"
                  style={{ filter: svgGlow(C.gold, 8) }}
                />
                <text x={0} y={95} textAnchor="middle" fontFamily={INTER} fontSize={26} fontWeight={700} fill={C.white}>
                  Massless Particles of Light
                </text>
                <text x={0} y={136} textAnchor="middle" fontFamily={MONO} fontSize={20} fill={C.dim}>
                  PHOTONS // SHARED QUANTUM MATH
                </text>
              </g>

              {/* Connecting Arrow */}
              <SvgArrow
                x1={815}
                y1={500}
                x2={815 + arrow1DIn * 280}
                y2={500}
                color={C.cyan}
                width={5}
                head={16}
                alpha={arrow1DIn}
              />

              {/* Right card (Einstein 1924-25 Extension to Ordinary Atoms) */}
              {card2In > 0.01 && (
                <g opacity={card2In} transform="translate(1410, 500)">
                  <rect
                    x={-280}
                    y={-210}
                    width={560}
                    height={420}
                    rx={24}
                    fill="#07122a"
                    fillOpacity={0.94}
                    stroke={C.cyan}
                    strokeWidth={3}
                  />
                  <text x={0} y={-148} textAnchor="middle" fontFamily={MONO} fontSize={22} fontWeight={800} fill={C.cyan}>
                    EINSTEIN'S EXTENSION (1924-25)
                  </text>
                  {[
                    { cx: -78, cy: -38 },
                    { cx: 52, cy: -52 },
                    { cx: -18, cy: 18 },
                    { cx: 88, cy: 20 },
                  ].map((pt, k) => {
                    const px = pt.cx + Math.cos(frame * 0.055 + k * 1.6) * 8;
                    const py = pt.cy + Math.sin(frame * 0.065 + k * 1.6) * 7;
                    return (
                      <g key={k}>
                        <circle
                          cx={px}
                          cy={py}
                          r={26}
                          fill="none"
                          stroke={C.cyan}
                          strokeWidth={2}
                          opacity={0.28 + 0.37 * ordAtomsIn}
                        />
                        <circle
                          cx={px}
                          cy={py}
                          r={11}
                          fill={C.cyan}
                          style={{ filter: svgGlow(C.cyan, 6) }}
                        />
                      </g>
                    );
                  })}
                  {ordAtomsIn < 0.45 && (
                    <g opacity={clamp01((0.45 - ordAtomsIn) / 0.45)}>
                      <text x={0} y={95} textAnchor="middle" fontFamily={INTER} fontSize={25} fontWeight={700} fill={C.white}>
                        Same Quantum Counting Math
                      </text>
                      <text x={0} y={136} textAnchor="middle" fontFamily={MONO} fontSize={20} fill={C.dim}>
                        EXTENDED BEYOND PHOTONS
                      </text>
                    </g>
                  )}
                  {ordAtomsIn > 0.55 && (
                    <g opacity={clamp01((ordAtomsIn - 0.55) / 0.45)}>
                      <text x={0} y={95} textAnchor="middle" fontFamily={INTER} fontSize={26} fontWeight={700} fill={C.white}>
                        Applied to Ordinary Atoms
                      </text>
                      <text x={0} y={136} textAnchor="middle" fontFamily={MONO} fontSize={20} fill={C.cyan}>
                        WITH REAL MASS // COLD GAS
                      </text>
                    </g>
                  )}
                </g>
              )}
            </g>
          )}

          {/* Sub-stage 1E: Quantum Energy-Level Cascade -> Shared Ground State E0 */}
          {s1E > 0.01 && (
            <g opacity={s1E}>
              <rect
                x={200}
                y={220}
                width={1520}
                height={585}
                rx={28}
                fill="#061026"
                fillOpacity={0.93}
                stroke="#2b4f8c"
                strokeWidth={2.5}
              />

              {/* Left Temperature Gauge */}
              <text x={285} y={262} textAnchor="middle" fontFamily={MONO} fontSize={19} fontWeight={800} fill={C.cyan}>
                TEMP
              </text>
              <rect x={269} y={280} width={32} height={450} rx={16} fill="#0c1c3f" stroke="#365c9c" strokeWidth={2} />
              <rect
                x={273}
                y={284 + coolDrop * 370}
                width={24}
                height={442 - coolDrop * 370}
                rx={12}
                fill="url(#ch2_cool_grad)"
              />
              <text x={285} y={766} textAnchor="middle" fontFamily={MONO} fontSize={18} fontWeight={800} fill={C.gold}>
                {coolDrop > 0.7 ? "nK" : "COLD"}
              </text>

              {/* Horizontal Energy Rungs */}
              {[
                { y: 310, label: "E3 (HIGH ENERGY)", col: "#5b79b0", w: 2 },
                { y: 440, label: "E2", col: "#668ec8", w: 2 },
                { y: 570, label: "E1", col: "#5caee8", w: 2 },
                { y: 715, label: "E0 (LOWEST GROUND STATE)", col: C.cyan, w: 4 },
              ].map((rung, idx) => (
                <g key={idx}>
                  <line
                    x1={360}
                    y1={rung.y}
                    x2={1640}
                    y2={rung.y}
                    stroke={rung.col}
                    strokeWidth={rung.w}
                    strokeDasharray={idx < 3 ? "10 8" : undefined}
                    opacity={idx < 3 ? 0.55 : 0.92}
                  />
                  <text
                    x={1625}
                    y={idx === 3 ? 768 : rung.y - 12}
                    textAnchor="end"
                    fontFamily={MONO}
                    fontSize={idx === 3 ? 21 : 18}
                    fontWeight={800}
                    fill={rung.col}
                  >
                    {rung.label}
                  </text>
                </g>
              ))}

              {/* Synchronized shared ground-state wave envelope */}
              {groundWaveIn > 0.01 && (
                <g opacity={groundWaveIn}>
                  <path
                    d={buildRailWave(410, 1590, 715, 28, 5, frame * 0.14)}
                    fill="none"
                    stroke={C.cyan}
                    strokeWidth={4.5}
                    strokeLinecap="round"
                    style={{ filter: svgGlow(C.cyan, 10) }}
                  />
                </g>
              )}

              {/* Cascading atoms */}
              {CASCADE_ATOMS.map((a) => {
                const localT = easeInOutCubic(
                  clamp01((frame - (fCoolGas + 14 + a.delay)) / Math.max(1, fLowestState + 8 - (fCoolGas + 14))),
                );
                const cx = a.xStart + (a.xEnd - a.xStart) * localT + Math.sin(frame * 0.08 + a.idx) * (1 - localT) * 14;
                const cy = a.yStart + (a.yEnd - a.yStart) * localT;
                const onGround = a.idx < 10 && localT > 0.85;
                return (
                  <g key={a.idx}>
                    <circle
                      cx={cx}
                      cy={cy}
                      r={onGround ? 14 : 11}
                      fill={onGround ? C.cyan : C.gold}
                      style={{ filter: svgGlow(onGround ? C.cyan : C.gold, 7) }}
                    />
                    <circle cx={cx} cy={cy} r={22} fill="none" stroke={onGround ? C.cyan : C.gold} strokeWidth={1.6} opacity={0.45} />
                  </g>
                );
              })}

              <BadgeBox
                x={960}
                y={895}
                text="ONE SHARED LOWEST-ENERGY STATE"
                color={C.cyan}
                fontSize={27}
                icon="check"
                alpha={groundWaveIn}
              />
            </g>
          )}
        </svg>

        {b1Lbl1 > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: b1Lbl1, pointerEvents: "none" }}>
            <MinimalLabel x={960} y={80} text="WHO GETS INVITED?" color={C.gold} size={36} />
          </div>
        )}
        {b1Lbl2 > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: b1Lbl2, pointerEvents: "none" }}>
            <MinimalLabel x={960} y={80} text="1924: SATYENDRA NATH BOSE" color={C.cyan} size={36} />
          </div>
        )}
        {b1Lbl3 > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: b1Lbl3, pointerEvents: "none" }}>
            <MinimalLabel x={960} y={80} text="EINSTEIN'S ATOMIC LEAP" color={C.cyan} size={36} />
          </div>
        )}
      </StageBeat>

      {/* ===================== BEAT 2: THE CATCH & TWO TRIBES ===================== */}
      <StageBeat frame={frame} from={fNoticeCatch - 4} to={fPauli - 4} fade={10}>
        {b2TheaterBgAlpha > 0.01 && (
          <KineticIllustration
            src="boseeinstein/media/ch2-concert-theater.jpg"
            alpha={b2TheaterBgAlpha}
            progress={clamp01((frame - fTheater) / Math.max(1, fPauli - fTheater))}
            zoomFrom={1.0}
            zoomTo={1.07}
            tintOpacity={0.28}
          />
        )}

        <svg
          width={1920}
          height={1080}
          viewBox="0 0 1920 1080"
          style={{ position: "absolute", inset: 0 }}
        >
          <FactModelPill kind="fact" x={960} y={158} alpha={1} />

          {/* Sub-stage 2A: Only the Right Kind of Atom */}
          {s2A > 0.01 && (
            <g opacity={s2A}>
              <rect
                x={300}
                y={225}
                width={1320}
                height={545}
                rx={28}
                fill="#061026"
                fillOpacity={0.92}
                stroke="#2e528c"
                strokeWidth={2.5}
              />

              {/* Vertical Quantum Selection Filter Gate */}
              <rect x={944} y={260} width={32} height={475} rx={16} fill="#0e2049" stroke={C.gold} strokeWidth={3} />
              <text x={960} y={248} textAnchor="middle" fontFamily={MONO} fontSize={20} fontWeight={800} fill={C.gold}>
                CONDENSATION GATE
              </text>

              {/* Top Allowed Atom */}
              {(() => {
                const ax = 430 + gateApproach * 920;
                return (
                  <g>
                    <line x1={380} y1={390} x2={1520} y2={390} stroke="#1d4460" strokeWidth={2} strokeDasharray="8 8" />
                    <circle cx={ax} cy={390} r={26} fill={C.cyan} style={{ filter: svgGlow(C.cyan, 8) }} />
                    <circle cx={ax} cy={390} r={42} fill="none" stroke={C.green} strokeWidth={2.5} opacity={0.65} />
                    <SvgCheck x={1470} y={390} size={34} color={C.green} alpha={gateVerdict} />
                    <text
                      x={1350}
                      y={330}
                      textAnchor="middle"
                      fontFamily={MONO}
                      fontSize={20}
                      fontWeight={800}
                      fill={C.green}
                      opacity={gateVerdict}
                    >
                      ELIGIBLE ATOM
                    </text>
                  </g>
                );
              })()}

              {/* Bottom Blocked Atom */}
              {(() => {
                const hit = gateApproach < 0.55 ? 430 + gateApproach * 860 : 903 - (gateApproach - 0.55) * 420;
                return (
                  <g>
                    <line x1={380} y1={590} x2={938} y2={590} stroke="#502232" strokeWidth={2} strokeDasharray="8 8" />
                    <circle cx={hit} cy={590} r={26} fill={C.red} style={{ filter: svgGlow(C.red, 8) }} />
                    <circle cx={hit} cy={590} r={42} fill="none" stroke={C.red} strokeWidth={2.5} opacity={0.6} />
                    <SvgCross x={1020} y={590} size={34} color={C.red} alpha={gateVerdict} />
                    <text
                      x={1165}
                      y={598}
                      textAnchor="middle"
                      fontFamily={MONO}
                      fontSize={20}
                      fontWeight={800}
                      fill={C.red}
                      opacity={gateVerdict}
                    >
                      BLOCKED SOLO
                    </text>
                  </g>
                );
              })()}

              <BadgeBox
                x={960}
                y={888}
                text="ONLY THE RIGHT KIND OF ATOM CONDENSES"
                color={C.gold}
                fontSize={26}
                alpha={gateVerdict}
              />
            </g>
          )}

          {/* Sub-stage 2B: Two Particle Tribes (Fermions vs Bosons, zero spoiler) */}
          {s2B > 0.01 && (
            <g opacity={s2B}>
              {/* Tribe 1: Fermions */}
              <g transform={`translate(${fermCardCx}, 515)`}>
                <rect
                  x={-295}
                  y={-225}
                  width={590}
                  height={450}
                  rx={26}
                  fill="#07122a"
                  fillOpacity={0.94}
                  stroke="#ff5c72"
                  strokeWidth={3.5}
                />
                <text x={0} y={-155} textAnchor="middle" fontFamily={MONO} fontSize={34} fontWeight={900} fill="#ff6e80">
                  FERMIONS
                </text>
                <text x={0} y={-114} textAnchor="middle" fontFamily={INTER} fontSize={22} fill={C.dim}>
                  Strict solitary tribe
                </text>

                {/* 3 separate solitary slots */}
                {[-155, 0, 155].map((bx, k) => (
                  <g key={k} transform={`translate(${bx}, 35)`}>
                    <rect
                      x={-55}
                      y={-55}
                      width={110}
                      height={110}
                      rx={16}
                      fill="#121836"
                      stroke="#ff6e80"
                      strokeWidth={2.5}
                    />
                    <circle
                      cx={0}
                      cy={Math.sin(frame * 0.1 + k * 2) * 8}
                      r={20}
                      fill="#ff6e80"
                      style={{ filter: svgGlow("#ff6e80", 7) }}
                    />
                  </g>
                ))}
                <text x={0} y={158} textAnchor="middle" fontFamily={MONO} fontSize={20} fontWeight={800} fill="#ff8f9d">
                  SEPARATE SLOTS ONLY
                </text>
              </g>

              {/* Tribe 2: Bosons */}
              {bosonCardIn > 0.01 && (
                <g opacity={bosonCardIn} transform="translate(1320, 515)">
                  <rect
                    x={-295}
                    y={-225}
                    width={590}
                    height={450}
                    rx={26}
                    fill="#07122a"
                    fillOpacity={0.94}
                    stroke={C.cyan}
                    strokeWidth={3.5}
                  />
                  <text x={0} y={-155} textAnchor="middle" fontFamily={MONO} fontSize={34} fontWeight={900} fill={C.cyan}>
                    BOSONS
                  </text>
                  <text x={0} y={-114} textAnchor="middle" fontFamily={INTER} fontSize={22} fill={C.dim}>
                    Social wave-sharing tribe
                  </text>

                  {/* 1 luminous shared container holding 5 together */}
                  <rect
                    x={-165}
                    y={-35}
                    width={330}
                    height={130}
                    rx={24}
                    fill="#0a2044"
                    stroke={C.cyan}
                    strokeWidth={3}
                  />
                  {[-48, -24, 0, 24, 48].map((ox, k) => (
                    <circle
                      key={k}
                      cx={ox * 0.7}
                      cy={30 + Math.cos(frame * 0.12 + k) * 9}
                      r={22}
                      fill={C.cyan}
                      fillOpacity={0.78}
                      stroke={C.white}
                      strokeWidth={1.5}
                      style={{ filter: svgGlow(C.cyan, 8) }}
                    />
                  ))}
                  <text x={0} y={158} textAnchor="middle" fontFamily={MONO} fontSize={20} fontWeight={800} fill={C.cyan}>
                    ONE SHARED QUANTUM SPACE
                  </text>
                </g>
              )}
            </g>
          )}

          {/* Sub-stage 2C: Picture a Concert Theater */}
          {s2C > 0.01 && (
            <g opacity={s2C}>
              <rect
                x={220}
                y={220}
                width={1480}
                height={620}
                rx={30}
                fill="#050d22"
                fillOpacity={0.88}
                stroke="#2e528c"
                strokeWidth={2.5}
              />
              {/* Curved amphitheater rows */}
              {[
                { cy: 405, rx: 560, ry: 118, label: "ROW 3 // UPPER TIER (E2)" },
                { cy: 528, rx: 470, ry: 102, label: "ROW 2 // MIDDLE TIER (E1)" },
                { cy: 650, rx: 380, ry: 85, label: "ROW 1 // FRONT ROW (E0)" },
              ].map((row, rIdx) => {
                const crestY = row.cy - row.ry;
                return (
                  <g key={rIdx} opacity={clamp01((arcDraw - rIdx * 0.15) * 1.4)}>
                    <path
                      d={`M ${960 - row.rx},${row.cy} A ${row.rx},${row.ry} 0 0 1 ${960 + row.rx},${row.cy}`}
                      fill="none"
                      stroke={rIdx === 2 ? C.gold : "#4670b8"}
                      strokeWidth={rIdx === 2 ? 4 : 2.5}
                    />
                    {[-3.25, -2.5, -1.75, 1.75, 2.5, 3.25].map((s) => {
                      const ang = Math.PI + ((s + 4) / 8) * Math.PI;
                      const sx = 960 + Math.cos(ang) * row.rx;
                      const sy = row.cy + Math.sin(ang) * row.ry;
                      return (
                        <rect
                          key={s}
                          x={sx - 18}
                          y={sy - 14}
                          width={36}
                          height={28}
                          rx={6}
                          fill="#0e1e44"
                          stroke={rIdx === 2 ? C.gold : "#5b86ce"}
                          strokeWidth={2}
                        />
                      );
                    })}
                    <rect
                      x={775}
                      y={crestY - 16}
                      width={370}
                      height={32}
                      rx={10}
                      fill="#050d22"
                      stroke={rIdx === 2 ? C.gold : "#355894"}
                      strokeWidth={1.5}
                    />
                    <text
                      x={960}
                      y={crestY + 7}
                      textAnchor="middle"
                      fontFamily={MONO}
                      fontSize={19}
                      fontWeight={800}
                      fill={rIdx === 2 ? C.gold : C.dim}
                    >
                      {row.label}
                    </text>
                  </g>
                );
              })}

              {/* Bottom Quantum Stage */}
              <path
                d="M 600,804 Q 960,695 1320,804 Z"
                fill="#0b1f48"
                stroke={C.cyan}
                strokeWidth={3}
                style={{ filter: svgGlow(C.cyan, 8) }}
              />
              <text x={960} y={782} textAnchor="middle" fontFamily={MONO} fontSize={22} fontWeight={900} fill={C.cyan}>
                QUANTUM ENERGY STAGE
              </text>
            </g>
          )}
        </svg>

        {b2Lbl1 > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: b2Lbl1, pointerEvents: "none" }}>
            <MinimalLabel x={960} y={80} text="THE QUANTUM CATCH" color={C.gold} size={36} />
          </div>
        )}
        {b2Lbl2 > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: b2Lbl2, pointerEvents: "none" }}>
            <MinimalLabel x={960} y={80} text="TWO TRIBES OF REALITY" color={C.cyan} size={36} />
          </div>
        )}
      </StageBeat>

      {/* ===================== BEAT 3: FERMIONS VS BOSONS IN THE THEATER ===================== */}
      <StageBeat frame={frame} from={fPauli - 4} to={fHoldOn - 4} fade={10}>
        <KineticIllustration
          src="boseeinstein/media/ch2-concert-theater.jpg"
          alpha={0.28}
          progress={clamp01((frame - fPauli) / Math.max(1, fHoldOn - fPauli))}
          zoomFrom={1.06}
          zoomTo={1.0}
          tintOpacity={0.34}
        />

        <svg
          width={1920}
          height={1080}
          viewBox="0 0 1920 1080"
          style={{ position: "absolute", inset: 0 }}
        >
          <FactModelPill kind="fact" x={960} y={158} alpha={1} />

          {/* Sub-stage 3A: Assigned-Seating Grid & Pauli Bounce */}
          {s3A > 0.01 && (
            <g opacity={s3A}>
              <rect
                x={220}
                y={215}
                width={1480}
                height={575}
                rx={28}
                fill="#060f26"
                fillOpacity={0.92}
                stroke="#ff5c72"
                strokeOpacity={0.65}
                strokeWidth={2.5}
              />

              {/* 3 rows (Row 3 top -> Row 1 bottom) x 4 seats */}
              {[
                { rowName: "ROW 3 (E2)", y: 270, colPrefix: "C" },
                { rowName: "ROW 2 (E1)", y: 435, colPrefix: "B" },
                { rowName: "ROW 1 (E0)", y: 600, colPrefix: "A" },
              ].map((rw, rIdx) => (
                <g key={rIdx}>
                  <text x={330} y={rw.y + 68} textAnchor="middle" fontFamily={MONO} fontSize={21} fontWeight={800} fill={rIdx === 2 ? C.gold : C.dim}>
                    {rw.rowName}
                  </text>
                  {[0, 1, 2, 3].map((col) => {
                    const sx = 460 + col * 285;
                    const seatLabel = `${rw.colPrefix}${col + 1}`;
                    const isLockedRow1 = rIdx === 2;
                    return (
                      <g key={col}>
                        <rect
                          x={sx}
                          y={rw.y}
                          width={240}
                          height={122}
                          rx={18}
                          fill={isLockedRow1 && row1Fill > 0.5 ? "#261224" : "#0b1838"}
                          stroke={isLockedRow1 ? "#ff6e80" : "#3a60a2"}
                          strokeWidth={2.5}
                        />
                        <text
                          x={sx + 24}
                          y={rw.y + 32}
                          fontFamily={MONO}
                          fontSize={17}
                          fontWeight={700}
                          fill={isLockedRow1 ? "#ff8f9d" : C.dim}
                        >
                          {seatLabel}
                        </text>
                      </g>
                    );
                  })}
                </g>
              ))}

              {/* 4 Fermions seated cleanly in Row 1 (A1..A4) */}
              {[0, 1, 2, 3].map((col) => {
                const startX = 280 + col * 360;
                const startY = 235;
                const endX = 580 + col * 285;
                const endY = 661;
                const x = startX + (endX - startX) * row1Fill;
                const y = startY + (endY - startY) * row1Fill;
                return (
                  <g key={col} opacity={clamp01(row1Fill * 2)}>
                    <circle cx={x} cy={y} r={24} fill="#ff6e80" style={{ filter: svgGlow("#ff6e80", 7) }} />
                    <text x={x} y={y + 7} textAnchor="middle" fontFamily={MONO} fontSize={18} fontWeight={900} fill="#ffffff">
                      F
                    </text>
                  </g>
                );
              })}

              {/* 5th Fermion tries A1 -> hits exclusion barrier -> deflects up into B1 */}
              {bounceProg > 0.01 && (
                <g opacity={clamp01(bounceProg * 4)}>
                  {(() => {
                    let fx = 390;
                    let fy = 710;
                    if (bounceProg < 0.4) {
                      const t = bounceProg / 0.4;
                      fx = 360 + t * 200;
                      fy = 710 - t * 48;
                    } else {
                      const t = (bounceProg - 0.4) / 0.6;
                      fx = 560 + t * 20;
                      fy = 662 - t * 166;
                    }
                    return (
                      <g>
                        <circle cx={fx} cy={fy} r={24} fill={C.gold} style={{ filter: svgGlow(C.gold, 8) }} />
                        <text x={fx} y={fy + 7} textAnchor="middle" fontFamily={MONO} fontSize={18} fontWeight={900} fill="#040814">
                          F5
                        </text>
                      </g>
                    );
                  })()}
                  {pauliFlash > 0.01 && (
                    <g opacity={pauliFlash}>
                      <circle cx={580} cy={661} r={54} fill="none" stroke={C.red} strokeWidth={5} />
                      <SvgCross x={580} y={605} size={36} color={C.red} alpha={1} />
                    </g>
                  )}
                </g>
              )}

              <BadgeBox
                x={960}
                y={892}
                text="MAX 1 FERMION PER QUANTUM SEAT"
                color={C.red}
                fontSize={27}
                icon="lock"
                alpha={lockBadgeIn}
              />
            </g>
          )}

          {/* Sub-stage 3B: Electrons, Protons, Neutrons -> Multi-Shell Atom & Solid Matter */}
          {s3B > 0.01 && (
            <g opacity={s3B}>
              {/* 3 Fundamental Fermion Medallions (centered row -> rise to top row) */}
              {[
                { sym: "e-", name: "ELECTRON", col: C.cyan, x: 560 },
                { sym: "p+", name: "PROTON", col: "#ff6e80", x: 960 },
                { sym: "n0", name: "NEUTRON", col: C.gold, x: 1360 },
              ].map((m, idx) => (
                <g key={idx} transform={`translate(${m.x}, ${rowBadgeY})`}>
                  <rect
                    x={-165}
                    y={-52}
                    width={330}
                    height={104}
                    rx={20}
                    fill="#07122a"
                    fillOpacity={0.94}
                    stroke={m.col}
                    strokeWidth={3}
                  />
                  <circle cx={-105} cy={0} r={28} fill={m.col} style={{ filter: svgGlow(m.col, 6) }} />
                  <text x={-105} y={8} textAnchor="middle" fontFamily={MONO} fontSize={22} fontWeight={900} fill="#040814">
                    {m.sym}
                  </text>
                  <text x={32} y={8} textAnchor="middle" fontFamily={MONO} fontSize={25} fontWeight={800} fill={C.white}>
                    {m.name}
                  </text>
                </g>
              ))}

              {/* Multi-Shell Atom stacking electrons cleanly below */}
              {shellsAtomIn > 0.01 && (
                <g opacity={shellsAtomIn}>
                  <rect
                    x={250}
                    y={340}
                    width={1420}
                    height={495}
                    rx={28}
                    fill="#061026"
                    fillOpacity={0.9}
                    stroke="#325c9e"
                    strokeWidth={2.5}
                  />

                  {/* Nucleus */}
                  <circle cx={780} cy={585} r={26} fill={C.gold} style={{ filter: svgGlow(C.gold, 8) }} />
                  <text x={780} y={592} textAnchor="middle" fontFamily={MONO} fontSize={16} fontWeight={900} fill="#040814">
                    p+ n0
                  </text>

                  {/* n=1 shell (2 electrons) */}
                  <circle cx={780} cy={585} r={82} fill="none" stroke={C.cyan} strokeWidth={2.5} opacity={0.75} />
                  {[0, Math.PI].map((ang, i) => {
                    const a = ang + frame * 0.045;
                    return (
                      <circle
                        key={i}
                        cx={780 + Math.cos(a) * 82}
                        cy={585 + Math.sin(a) * 82}
                        r={9}
                        fill={C.cyan}
                        style={{ filter: svgGlow(C.cyan, 5) }}
                      />
                    );
                  })}

                  {/* n=2 shell (8 electrons) */}
                  <circle cx={780} cy={585} r={146} fill="none" stroke="#5da8ff" strokeWidth={2.5} opacity={0.72} />
                  {Array.from({ length: 8 }, (_, i) => {
                    const a = (i * Math.PI) / 4 - frame * 0.028;
                    return (
                      <circle
                        key={i}
                        cx={780 + Math.cos(a) * 146}
                        cy={585 + Math.sin(a) * 146}
                        r={8}
                        fill="#78c8ff"
                      />
                    );
                  })}

                  {/* n=3 outer shell (4 electrons) */}
                  {shell3In > 0.01 && (
                    <g opacity={shell3In}>
                      <circle cx={780} cy={585} r={208} fill="none" stroke={C.green} strokeWidth={2.5} opacity={0.78} />
                      {Array.from({ length: 4 }, (_, i) => {
                        const a = (i * Math.PI) / 2 + frame * 0.018;
                        return (
                          <circle
                            key={i}
                            cx={780 + Math.cos(a) * 208}
                            cy={585 + Math.sin(a) * 208}
                            r={9}
                            fill={C.green}
                            style={{ filter: svgGlow(C.green, 5) }}
                          />
                        );
                      })}
                    </g>
                  )}

                  {/* Shell annotations card on right */}
                  <rect x={1115} y={385} width={485} height={405} rx={20} fill="#0a1838" stroke="#3c6ab0" strokeWidth={2} />
                  <text x={1357} y={435} textAnchor="middle" fontFamily={MONO} fontSize={22} fontWeight={800} fill={C.cyan}>
                    WHY CHEMISTRY EXISTS
                  </text>
                  <text x={1155} y={490} fontFamily={MONO} fontSize={20} fontWeight={700} fill={C.cyan}>
                    n = 1 SHELL: MAX 2 ELECTRONS
                  </text>
                  <text x={1155} y={542} fontFamily={MONO} fontSize={20} fontWeight={700} fill="#78c8ff">
                    n = 2 SHELL: MAX 8 ELECTRONS
                  </text>
                  <text x={1155} y={594} fontFamily={MONO} fontSize={20} fontWeight={700} fill={C.green} opacity={shell3In}>
                    n = 3 SHELL: OUTER BONDS
                  </text>
                  <line x1={1155} y1={630} x2={1560} y2={630} stroke="#2a4e88" strokeWidth={2} />
                  <text x={1357} y={680} textAnchor="middle" fontFamily={INTER} fontSize={21} fill={C.white} opacity={pressureRingIn}>
                    Outward electron shell pressure
                  </text>
                  <text x={1357} y={714} textAnchor="middle" fontFamily={INTER} fontSize={21} fill={C.white} opacity={pressureRingIn}>
                    stops solid atoms from collapsing.
                  </text>

                  {/* Outward anti-collapse shield ring & arrows */}
                  {pressureRingIn > 0.01 && (
                    <g opacity={pressureRingIn}>
                      <circle
                        cx={780}
                        cy={585}
                        r={228}
                        fill="none"
                        stroke={C.green}
                        strokeWidth={4}
                        strokeDasharray="14 8"
                        style={{ filter: svgGlow(C.green, 6) }}
                      />
                      <SvgArrow x1={525} y1={585} x2={460} y2={585} color={C.green} width={4} head={12} />
                      <SvgArrow x1={1035} y1={585} x2={1085} y2={585} color={C.green} width={4} head={12} />
                      <BadgeBox
                        x={960}
                        y={905}
                        text="PAULI PRESSURE KEEPS MATTER SOLID"
                        color={C.green}
                        fontSize={26}
                        icon="check"
                        alpha={pressureRingIn}
                      />
                    </g>
                  )}
                </g>
              )}
            </g>
          )}

          {/* Sub-stage 3C: Bosons Pile-In VIP Front Row */}
          {s3C > 0.01 && (
            <g opacity={s3C}>
              <rect
                x={220}
                y={215}
                width={1480}
                height={575}
                rx={28}
                fill="#061026"
                fillOpacity={0.92}
                stroke={C.cyan}
                strokeWidth={3}
              />

              {/* Empty Upper Rows (dimmed backdrop seats) */}
              {[275, 395].map((ry, rIdx) => (
                <g key={rIdx} opacity={0.68}>
                  <text x={325} y={ry + 44} textAnchor="middle" fontFamily={MONO} fontSize={19} fontWeight={700} fill={C.dim}>
                    {rIdx === 0 ? "ROW 3 (E2)" : "ROW 2 (E1)"}
                  </text>
                  {[0, 1, 2, 3].map((c) => (
                    <rect
                      key={c}
                      x={465 + c * 285}
                      y={ry}
                      width={220}
                      height={74}
                      rx={14}
                      fill="#0b1a3b"
                      stroke="#3b63a8"
                      strokeWidth={2}
                    />
                  ))}
                </g>
              ))}

              {/* Dimmed Front Row (E0) with waiting bosons cleanly at fBosonOpp */}
              <g opacity={1 - vipSanctuaryIn * 0.85}>
                <rect
                  x={315}
                  y={505}
                  width={1290}
                  height={256}
                  rx={32}
                  fill="#071530"
                  fillOpacity={0.78}
                  stroke="#32649c"
                  strokeWidth={2.5}
                  strokeDasharray="10 8"
                />
                {vipSanctuaryIn < 0.45 && (
                  <text
                    x={960}
                    y={538}
                    textAnchor="middle"
                    fontFamily={MONO}
                    fontSize={23}
                    fontWeight={800}
                    fill={C.dim}
                    opacity={clamp01((0.45 - vipSanctuaryIn) / 0.45)}
                  >
                    ROW 1 // FRONT ROW (E0)
                  </text>
                )}
              </g>
              {[-130, -48, 48, 130].map((ox, k) => {
                const gather = vipSanctuaryIn;
                const bx = 960 + ox * (1 - gather);
                const by = 632 + Math.sin(frame * 0.09 + k * 1.4) * 7 * (1 - gather);
                const op = (0.65 + 0.35 * vipSanctuaryIn) * clamp01((0.95 - gather) / 0.15);
                if (op <= 0.01) return null;
                return (
                  <circle
                    key={k}
                    cx={bx}
                    cy={by}
                    r={13}
                    fill={C.cyan}
                    opacity={op}
                    style={{ filter: svgGlow(C.cyan, 6) }}
                  />
                );
              })}

              {/* Expansive VIP Front Row (E0) Sanctuary */}
              {vipSanctuaryIn > 0.01 && (
                <g opacity={vipSanctuaryIn}>
                  <rect
                    x={315}
                    y={505}
                    width={1290}
                    height={256}
                    rx={32}
                    fill="#081f46"
                    stroke={C.cyan}
                    strokeWidth={4}
                    style={{ filter: svgGlow(C.cyan, 10) }}
                  />
                  {vipSanctuaryIn > 0.55 && (
                    <text
                      x={960}
                      y={538}
                      textAnchor="middle"
                      fontFamily={MONO}
                      fontSize={26}
                      fontWeight={900}
                      fill={C.gold}
                      opacity={clamp01((vipSanctuaryIn - 0.55) / 0.45)}
                    >
                      VIP FRONT ROW // GROUND SEAT (E0)
                    </text>
                  )}

                  {/* Growing Collective Super-Wave Core */}
                  {(() => {
                    const arrived = clamp01((frame - (fUnlimPack + 10)) / 95);
                    const coreR = 26 + arrived * 24;
                    return (
                      <g>
                        <circle
                          cx={960}
                          cy={632}
                          r={coreR + 18}
                          fill={C.cyan}
                          fillOpacity={0.14 + arrived * 0.18}
                        />
                        <circle
                          cx={960}
                          cy={632}
                          r={coreR}
                          fill={C.cyan}
                          fillOpacity={0.62}
                          stroke={C.white}
                          strokeWidth={3}
                          style={{ filter: svgGlow(C.cyan, 12) }}
                        />
                        <text
                          x={960}
                          y={742}
                          textAnchor="middle"
                          fontFamily={MONO}
                          fontSize={22}
                          fontWeight={900}
                          fill={C.cyan}
                        >
                          NO LIMIT - PACK TOGETHER
                        </text>
                      </g>
                    );
                  })()}

                  {/* Prefer-occupied Bose Enhancement arrows */}
                  {preferPullIn > 0.01 && (
                    <g opacity={preferPullIn}>
                      <SvgArrow x1={520} y1={638} x2={845} y2={638} color={C.green} width={5} head={14} />
                      <SvgArrow x1={1400} y1={638} x2={1075} y2={638} color={C.green} width={5} head={14} />
                      <SvgArrow x1={560} y1={568} x2={865} y2={612} color={C.green} width={4} head={12} />
                      <SvgArrow x1={1360} y1={568} x2={1055} y2={612} color={C.green} width={4} head={12} />
                    </g>
                  )}
                </g>
              )}

              {/* 16 Bosons waiting in upper aisles then gliding along arcs into E0 */}
              {VIP_BOSONS.map((b) => {
                const t = easeInOutCubic(
                  clamp01((frame - (fUnlimPack + b.stagger)) / 42),
                );
                if (t >= 0.99) return null;
                const idleBob = Math.sin(frame * 0.08 + b.idx) * 5 * (1 - t);
                const x = b.sx + (960 - b.sx) * t;
                const y = b.sy + idleBob + (632 - b.sy) * t - Math.sin(t * Math.PI) * b.arcLift;
                return (
                  <circle
                    key={b.idx}
                    cx={x}
                    cy={y}
                    r={12}
                    fill={C.cyan}
                    opacity={0.62 + 0.38 * vipSanctuaryIn}
                    style={{ filter: svgGlow(C.cyan, 6) }}
                  />
                );
              })}

              <BadgeBox
                x={960}
                y={892}
                text="OCCUPIED SEATS ATTRACT MORE BOSONS"
                color={C.cyan}
                fontSize={26}
                icon="check"
                alpha={preferPullIn}
              />
            </g>
          )}
        </svg>

        {b3Lbl1 > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: b3Lbl1, pointerEvents: "none" }}>
            <MinimalLabel x={960} y={80} text="PAULI EXCLUSION PRINCIPLE" color="#ff6e80" size={36} />
          </div>
        )}
        {b3Lbl2 > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: b3Lbl2, pointerEvents: "none" }}>
            <MinimalLabel x={960} y={80} text="FERMIONS: ASSIGNED SEATING" color="#ff6e80" size={36} />
          </div>
        )}
        {b3Lbl3 > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: b3Lbl3, pointerEvents: "none" }}>
            <MinimalLabel x={960} y={80} text="BOSONS: THE OPPOSITE RULE" color={C.cyan} size={36} />
          </div>
        )}
        {b3Lbl4 > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: b3Lbl4, pointerEvents: "none" }}>
            <MinimalLabel x={960} y={80} text="BOSONS: PILE-IN VIP ROW" color={C.cyan} size={36} />
          </div>
        )}
      </StageBeat>

      {/* ===================== BEAT 4: COMPOSITE BOSON COUNTING ===================== */}
      <StageBeat frame={frame} from={fHoldOn - 4} to={fEinsteinDoubt - 4} fade={10}>
        {b4BgAlpha > 0.01 && (
          <KineticIllustration
            src="boseeinstein/media/ch2-quantum-shells.jpg"
            alpha={b4BgAlpha}
            progress={clamp01((frame - fHoldOn) / Math.max(1, fEinsteinDoubt - fHoldOn))}
            zoomFrom={1.0}
            zoomTo={1.08}
            tintOpacity={0.3}
          />
        )}

        <svg
          width={1920}
          height={1080}
          viewBox="0 0 1920 1080"
          style={{ position: "absolute", inset: 0 }}
        >
          <FactModelPill kind="fact" x={960} y={158} alpha={1} />

          {/* Sub-stage 4A: Viewer Objection Card */}
          {s4A > 0.01 && (
            <g opacity={s4A}>
              <rect
                x={270}
                y={225}
                width={1380}
                height={560}
                rx={30}
                fill="#07122a"
                fillOpacity={0.94}
                stroke={C.gold}
                strokeWidth={3}
              />

              {/* Vector '?' Emblem (ASCII-safe SVG path) */}
              <circle cx={960} cy={295} r={34} fill="#14234a" stroke={C.gold} strokeWidth={3} />
              <path
                d="M 950,285 A 11,11 0 1 1 967,295 C 967,301 960,302 960,309"
                fill="none"
                stroke={C.gold}
                strokeWidth={4}
                strokeLinecap="round"
              />
              <circle cx={960} cy={318} r={2.8} fill={C.gold} />

              {/* Left: Building blocks are ALL Fermions (centered -> glides left) */}
              {fermGroupIn > 0.01 && (
                <g opacity={fermGroupIn} transform={`translate(${objLeftCx}, 520)`}>
                  <rect x={-210} y={-145} width={420} height={290} rx={22} fill="#131630" stroke="#ff6e80" strokeWidth={2.5} />
                  <text x={0} y={-92} textAnchor="middle" fontFamily={MONO} fontSize={23} fontWeight={800} fill="#ff6e80">
                    EVERY PART IS A FERMION
                  </text>
                  {[
                    { sym: "p+", x: -110, col: "#ff6e80" },
                    { sym: "n0", x: 0, col: C.gold },
                    { sym: "e-", x: 110, col: C.cyan },
                  ].map((it, i) => (
                    <g key={i} transform={`translate(${it.x}, -5)`}>
                      <circle cx={0} cy={0} r={34} fill="#0a1632" stroke={it.col} strokeWidth={3} />
                      <text x={0} y={8} textAnchor="middle" fontFamily={MONO} fontSize={24} fontWeight={900} fill={it.col}>
                        {it.sym}
                      </text>
                    </g>
                  ))}
                  <text x={0} y={96} textAnchor="middle" fontFamily={INTER} fontSize={21} fill={C.white}>
                    Electrons + protons + neutrons
                  </text>
                </g>
              )}

              <SvgArrow
                x1={780}
                y1={520}
                x2={780 + qArrowIn * 335}
                y2={520}
                color={C.gold}
                width={5}
                head={15}
                alpha={qArrowIn}
              />

              {/* Right: Whole Atom acting like a Boson */}
              {wholeBosonIn > 0.01 && (
                <g opacity={wholeBosonIn} transform="translate(1380, 520)">
                  <rect x={-210} y={-145} width={420} height={290} rx={22} fill="#091f40" stroke={C.cyan} strokeWidth={3} />
                  <text x={0} y={-92} textAnchor="middle" fontFamily={MONO} fontSize={23} fontWeight={800} fill={C.cyan}>
                    WHOLE ATOM = BOSON?
                  </text>
                  <circle cx={0} cy={-5} r={58} fill="none" stroke={C.cyan} strokeWidth={3} opacity={0.55} />
                  <circle cx={0} cy={-5} r={22} fill={C.gold} />
                  <circle cx={58} cy={-5} r={9} fill={C.cyan} />
                  <circle cx={-58} cy={-5} r={9} fill={C.cyan} />
                  <text x={0} y={96} textAnchor="middle" fontFamily={INTER} fontSize={21} fill={C.white}>
                    How can team rules flip?
                  </text>
                </g>
              )}
            </g>
          )}

          {/* Sub-stage 4B: Rubidium-87 Fermion Tally */}
          {s4B > 0.01 && (
            <g opacity={s4B}>
              <rect
                x={200}
                y={215}
                width={1520}
                height={595}
                rx={28}
                fill="#061026"
                fillOpacity={0.94}
                stroke={rbMorph > 0.5 ? C.cyan : "#335ca0"}
                strokeWidth={3}
              />

              {/* Left Atom -> Boson Halo Morph (centered generic atom -> shifts left at fRb87) */}
              <g transform={`translate(${rbAtomCx}, 470)`}>
                <circle
                  cx={0}
                  cy={0}
                  r={155 + rbMorph * 20}
                  fill={C.cyan}
                  fillOpacity={0.14 * rbMorph}
                  stroke={rbMorph > 0.4 ? C.cyan : "#3c68b2"}
                  strokeWidth={2 + rbMorph * 3}
                  style={{ filter: rbMorph > 0.4 ? svgGlow(C.cyan, 10) : undefined }}
                />
                <circle cx={0} cy={0} r={108} fill="none" stroke="#5da8ff" strokeWidth={2} opacity={0.55} />
                {[0, 2.1, 4.2].map((ang, i) => {
                  const a = ang + frame * 0.035;
                  return (
                    <circle
                      key={`o-${i}`}
                      cx={Math.cos(a) * 155}
                      cy={Math.sin(a) * 155}
                      r={6.5}
                      fill="#5da8ff"
                    />
                  );
                })}
                {[0.7, 3.84].map((ang, i) => {
                  const a = ang - frame * 0.05;
                  return (
                    <circle
                      key={`i-${i}`}
                      cx={Math.cos(a) * 108}
                      cy={Math.sin(a) * 108}
                      r={7}
                      fill={C.cyan}
                    />
                  );
                })}
                <circle cx={0} cy={0} r={42} fill="#182a54" stroke={C.gold} strokeWidth={3} />
                {rbGenericFade > 0.01 && (
                  <text
                    x={0}
                    y={7}
                    textAnchor="middle"
                    fontFamily={MONO}
                    fontSize={22}
                    fontWeight={900}
                    fill={C.white}
                    opacity={rbGenericFade}
                  >
                    ATOM
                  </text>
                )}
                {rbReveal > 0.01 && (
                  <text
                    x={0}
                    y={7}
                    textAnchor="middle"
                    fontFamily={MONO}
                    fontSize={22}
                    fontWeight={900}
                    fill={C.white}
                    opacity={rbReveal}
                  >
                    Rb-87
                  </text>
                )}

                {rbGenericFade > 0.01 && (
                  <g opacity={rbGenericFade} transform="translate(0, 225)">
                    <rect x={-250} y={-32} width={500} height={64} rx={16} fill="#0c1c3e" stroke="#3c68b2" strokeWidth={2} />
                    <text x={0} y={7} textAnchor="middle" fontFamily={MONO} fontSize={20} fontWeight={800} fill={C.cyan}>
                      COUNT TOTAL FERMIONS INSIDE
                    </text>
                  </g>
                )}

                {/* Spin Pairing Indicator */}
                {rbSpinIn > 0.01 && (
                  <g opacity={rbSpinIn} transform="translate(0, 225)">
                    <rect x={-215} y={-36} width={430} height={72} rx={16} fill="#0c1c3e" stroke={C.green} strokeWidth={2.5} />
                    <SvgArrow x1={-165} y1={14} x2={-165} y2={-16} color={C.cyan} width={3.5} head={9} />
                    <SvgArrow x1={-135} y1={-16} x2={-135} y2={14} color={C.gold} width={3.5} head={9} />
                    <text x={35} y={7} textAnchor="middle" fontFamily={MONO} fontSize={19} fontWeight={800} fill={C.green}>
                      SPINS SUM TO WHOLE INTEGER
                    </text>
                  </g>
                )}
              </g>

              {/* Right Tally Sheet */}
              {rbCardIn > 0.01 && (
                <g opacity={rbCardIn}>
                  <text x={830} y={288} fontFamily={MONO} fontSize={32} fontWeight={900} fill={C.white}>
                    RUBIDIUM-87  (Rb-87)
                  </text>
                  <line x1={830} y1={314} x2={1645} y2={314} stroke="#2a4b88" strokeWidth={2} />

                  {/* Row 1: Protons */}
                  {rbPIn > 0.01 && (
                    <g opacity={rbPIn}>
                      <circle cx={855} cy={368} r={11} fill="#ff6e80" />
                      <text x={885} y={376} fontFamily={MONO} fontSize={25} fontWeight={700} fill="#ff8f9d">
                        PROTONS (p+)
                      </text>
                      <text x={1635} y={378} textAnchor="end" fontFamily={MONO} fontSize={34} fontWeight={900} fill={C.white}>
                        {rbPCount}
                      </text>
                    </g>
                  )}

                  {/* Row 2: Neutrons */}
                  {rbNIn > 0.01 && (
                    <g opacity={rbNIn}>
                      <circle cx={855} cy={438} r={11} fill={C.gold} />
                      <text x={885} y={446} fontFamily={MONO} fontSize={25} fontWeight={700} fill={C.gold}>
                        NEUTRONS (n0)
                      </text>
                      <text x={1635} y={448} textAnchor="end" fontFamily={MONO} fontSize={34} fontWeight={900} fill={C.white}>
                        {rbNCount}
                      </text>
                    </g>
                  )}

                  {/* Row 3: Electrons */}
                  {rbEIn > 0.01 && (
                    <g opacity={rbEIn}>
                      <circle cx={855} cy={508} r={11} fill={C.cyan} />
                      <text x={885} y={516} fontFamily={MONO} fontSize={25} fontWeight={700} fill={C.cyan}>
                        ELECTRONS (e-)
                      </text>
                      <text x={1635} y={518} textAnchor="end" fontFamily={MONO} fontSize={34} fontWeight={900} fill={C.white}>
                        {rbECount}
                      </text>
                    </g>
                  )}

                  {/* Divider + Total 124 */}
                  {rbTotalIn > 0.01 && (
                    <g opacity={rbTotalIn}>
                      <line x1={830} y1={556} x2={1645} y2={556} stroke={C.cyan} strokeWidth={3} />
                      <text x={840} y={622} fontFamily={MONO} fontSize={28} fontWeight={900} fill={C.cyan}>
                        TOTAL FERMIONS
                      </text>
                      <text x={1635} y={626} textAnchor="end" fontFamily={MONO} fontSize={54} fontWeight={900} fill={C.gold}>
                        124
                      </text>
                    </g>
                  )}

                  {/* EVEN badge */}
                  {rbEvenIn > 0.01 && (
                    <g opacity={rbEvenIn}>
                      <rect x={830} y={666} width={815} height={74} rx={18} fill="#0c263e" stroke={C.green} strokeWidth={3} />
                      <SvgCheck x={872} y={703} size={28} color={C.green} />
                      <text x={1250} y={713} textAnchor="middle" fontFamily={MONO} fontSize={26} fontWeight={900} fill={C.green}>
                        124 IS EVEN - ACTS AS A BOSON
                      </text>
                    </g>
                  )}
                </g>
              )}

              <BadgeBox
                x={960}
                y={898}
                text="EVEN TOTAL → COMPOSITE BOSON"
                color={C.cyan}
                fontSize={27}
                icon="check"
                alpha={rbMorph}
              />
            </g>
          )}

          {/* Sub-stage 4C: Sodium-23 Confirmation */}
          {s4C > 0.01 && (
            <g opacity={s4C}>
              {/* Left Completed Rb-87 Summary Card */}
              <rect
                x={200}
                y={235}
                width={410}
                height={545}
                rx={24}
                fill="#07132c"
                fillOpacity={0.9}
                stroke={C.green}
                strokeWidth={2.5}
              />
              <SvgCheck x={405} y={305} size={42} color={C.green} />
              <text x={405} y={372} textAnchor="middle" fontFamily={MONO} fontSize={26} fontWeight={900} fill={C.green}>
                VERIFIED: Rb-87
              </text>
              <text x={405} y={445} textAnchor="middle" fontFamily={MONO} fontSize={24} fill={C.white}>
                37p + 50n + 37e
              </text>
              <line x1={270} y1={485} x2={540} y2={485} stroke="#2a528a" strokeWidth={2} />
              <text x={405} y={555} textAnchor="middle" fontFamily={MONO} fontSize={52} fontWeight={900} fill={C.gold}>
                124
              </text>
              <text x={405} y={615} textAnchor="middle" fontFamily={MONO} fontSize={22} fontWeight={800} fill={C.cyan}>
                EVEN // COMPOSITE BOSON
              </text>

              {/* Right Active Sodium-23 Tally Card */}
              <rect
                x={655}
                y={220}
                width={1065}
                height={575}
                rx={28}
                fill="#061026"
                fillOpacity={0.95}
                stroke={C.cyan}
                strokeWidth={3}
              />
              <text x={715} y={292} fontFamily={MONO} fontSize={32} fontWeight={900} fill={C.cyan}>
                SODIUM-23  (Na-23)
              </text>
              <line x1={715} y1={318} x2={1660} y2={318} stroke="#2b4f8c" strokeWidth={2} />

              {naPIn > 0.01 && (
                <g opacity={naPIn}>
                  <circle cx={740} cy={375} r={11} fill="#ff6e80" />
                  <text x={772} y={383} fontFamily={MONO} fontSize={25} fontWeight={700} fill="#ff8f9d">
                    PROTONS (p+)
                  </text>
                  <text x={1645} y={386} textAnchor="end" fontFamily={MONO} fontSize={36} fontWeight={900} fill={C.white}>
                    {naPCount}
                  </text>
                </g>
              )}

              {naNIn > 0.01 && (
                <g opacity={naNIn}>
                  <circle cx={740} cy={445} r={11} fill={C.gold} />
                  <text x={772} y={453} fontFamily={MONO} fontSize={25} fontWeight={700} fill={C.gold}>
                    NEUTRONS (n0)
                  </text>
                  <text x={1645} y={456} textAnchor="end" fontFamily={MONO} fontSize={36} fontWeight={900} fill={C.white}>
                    {naNCount}
                  </text>
                </g>
              )}

              {naEIn > 0.01 && (
                <g opacity={naEIn}>
                  <circle cx={740} cy={515} r={11} fill={C.cyan} />
                  <text x={772} y={523} fontFamily={MONO} fontSize={25} fontWeight={700} fill={C.cyan}>
                    ELECTRONS (e-)
                  </text>
                  <text x={1645} y={526} textAnchor="end" fontFamily={MONO} fontSize={36} fontWeight={900} fill={C.white}>
                    {naECount}
                  </text>
                </g>
              )}

              {naTotalIn > 0.01 && (
                <g opacity={naTotalIn}>
                  <line x1={715} y1={566} x2={1660} y2={566} stroke={C.cyan} strokeWidth={3} />
                  <text x={720} y={632} fontFamily={MONO} fontSize={28} fontWeight={900} fill={C.cyan}>
                    TOTAL FERMIONS
                  </text>
                  <text x={1645} y={638} textAnchor="end" fontFamily={MONO} fontSize={54} fontWeight={900} fill={C.gold}>
                    34
                  </text>
                  <rect x={715} y={678} width={945} height={74} rx={18} fill="#0c263e" stroke={C.green} strokeWidth={3} />
                  <SvgCheck x={760} y={715} size={28} color={C.green} />
                  <text x={1200} y={724} textAnchor="middle" fontFamily={MONO} fontSize={26} fontWeight={900} fill={C.green}>
                    34 IS EVEN AGAIN - COMPOSITE BOSON
                  </text>
                </g>
              )}
            </g>
          )}

          {/* Sub-stage 4D: Odd Fermion Solo Refusal vs Paired Fermion Duo */}
          {s4D > 0.01 && (
            <g opacity={s4D}>
              {/* Card 1: Odd Fermion Refuses Alone */}
              <g transform={`translate(${oddCardCx}, 510)`}>
                <rect
                  x={-330}
                  y={-260}
                  width={660}
                  height={520}
                  rx={26}
                  fill="#07122a"
                  fillOpacity={0.94}
                  stroke="#ff5c72"
                  strokeWidth={3.5}
                />
                <text x={0} y={-196} textAnchor="middle" fontFamily={MONO} fontSize={27} fontWeight={900} fill="#ff6e80">
                  ODD FERMION ATOM
                </text>
                <text x={0} y={-158} textAnchor="middle" fontFamily={INTER} fontSize={21} fill={C.dim}>
                  Odd total particle count
                </text>

                {/* Vertical BEC Gate on right side of interior */}
                <line x1={120} y1={-90} x2={120} y2={85} stroke="#ff6e80" strokeWidth={6} strokeLinecap="round" />

                {/* Atom approaches and rebounds left */}
                {(() => {
                  const ax = oddRebound < 0.45 ? -180 + (oddRebound / 0.45) * 245 : 65 - ((oddRebound - 0.45) / 0.55) * 185;
                  return (
                    <g>
                      <circle cx={ax} cy={-5} r={32} fill="#ff6e80" style={{ filter: svgGlow("#ff6e80", 8) }} />
                      <text x={ax} y={4} textAnchor="middle" fontFamily={MONO} fontSize={20} fontWeight={900} fill="#ffffff">
                        ODD
                      </text>
                    </g>
                  );
                })()}
                <SvgCross x={168} y={-5} size={36} color={C.red} alpha={oddRefuseBadge} />

                {oddRefuseBadge > 0.01 && (
                  <g opacity={oddRefuseBadge}>
                    <rect x={-280} y={138} width={560} height={64} rx={18} fill="#251126" stroke={C.red} strokeWidth={2.5} />
                    <text x={0} y={178} textAnchor="middle" fontFamily={MONO} fontSize={21} fontWeight={900} fill={C.red}>
                      REFUSES TO CONDENSE ALONE
                    </text>
                  </g>
                )}
              </g>

              {/* Card 2: Paired Fermion Duo */}
              {pairCardIn > 0.01 && (
                <g opacity={pairCardIn} transform="translate(1345, 510)">
                  <rect
                    x={-330}
                    y={-260}
                    width={660}
                    height={520}
                    rx={26}
                    fill="#07122a"
                    fillOpacity={0.94}
                    stroke={C.green}
                    strokeWidth={3.5}
                  />
                  <text x={0} y={-196} textAnchor="middle" fontFamily={MONO} fontSize={27} fontWeight={900} fill={C.green}>
                    PAIRED FERMION DUO
                  </text>
                  <text x={0} y={-158} textAnchor="middle" fontFamily={INTER} fontSize={21} fill={C.dim}>
                    Two fermions bound together
                  </text>

                  {/* BEC Gate opens in cyan/green */}
                  <line
                    x1={20}
                    y1={-90}
                    x2={20}
                    y2={85}
                    stroke={C.cyan}
                    strokeWidth={4}
                    strokeDasharray="10 8"
                    opacity={0.7}
                  />

                  {/* Two orbs pairing & passing gate */}
                  {(() => {
                    const sep = 115 - pairLock * 63;
                    const gx = -125 + pairPass * 265;
                    const halo = clamp01((pairLock - 0.5) * 2);
                    return (
                      <g transform={`translate(${gx}, -5)`}>
                        {halo > 0.01 && (
                          <circle
                            cx={0}
                            cy={0}
                            r={64}
                            fill={C.cyan}
                            fillOpacity={0.18 * halo}
                            stroke={C.cyan}
                            strokeWidth={3}
                            opacity={halo}
                            style={{ filter: svgGlow(C.cyan, 9) }}
                          />
                        )}
                        <line x1={-sep / 2} y1={0} x2={sep / 2} y2={0} stroke={C.gold} strokeWidth={5} opacity={pairLock} />
                        <circle cx={-sep / 2} cy={0} r={22} fill="#ff6e80" />
                        <circle cx={sep / 2} cy={0} r={22} fill="#ff6e80" />
                      </g>
                    );
                  })()}
                  <SvgCheck x={248} y={-5} size={36} color={C.green} alpha={clamp01(pairPass * 2)} />

                  {pairPass > 0.2 && (
                    <g opacity={clamp01((pairPass - 0.2) * 2.5)}>
                      <rect x={-290} y={138} width={580} height={64} rx={18} fill="#0c263e" stroke={C.green} strokeWidth={2.5} />
                      <text x={0} y={178} textAnchor="middle" fontFamily={MONO} fontSize={21} fontWeight={900} fill={C.green}>
                        ODD + ODD = EVEN - CONDENSES AS TEAM
                      </text>
                    </g>
                  )}
                </g>
              )}
            </g>
          )}
        </svg>

        {b4Lbl1 > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: b4Lbl1, pointerEvents: "none" }}>
            <MinimalLabel x={960} y={80} text="HOLD ON..." color={C.gold} size={36} />
          </div>
        )}
        {b4Lbl2 > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: b4Lbl2, pointerEvents: "none" }}>
            <MinimalLabel x={960} y={80} text="THE COMPOSITE ATOM PARADOX" color={C.gold} size={36} />
          </div>
        )}
        {b4Lbl3 > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: b4Lbl3, pointerEvents: "none" }}>
            <MinimalLabel x={960} y={80} text="COUNTING THE FERMIONS INSIDE" color={C.cyan} size={36} />
          </div>
        )}
        {b4Lbl4a > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: b4Lbl4a, pointerEvents: "none" }}>
            <MinimalLabel x={960} y={80} text="ODD-NUMBERED FERMION ATOMS" color="#ff6e80" size={36} />
          </div>
        )}
        {b4Lbl4b > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: b4Lbl4b, pointerEvents: "none" }}>
            <MinimalLabel x={960} y={80} text="ODD VS. PAIRED FERMIONS" color={C.cyan} size={36} />
          </div>
        )}
      </StageBeat>

      {/* ===================== BEAT 5: EINSTEIN'S DOUBT & CLIFFHANGER ===================== */}
      <StageBeat frame={frame} from={fEinsteinDoubt - 4} to={cue.len + 36} fade={10}>
        {b5BgAlpha > 0.01 && (
          <KineticIllustration
            src="boseeinstein/media/ch2-quantum-shells.jpg"
            alpha={b5BgAlpha}
            progress={clamp01((frame - fEinsteinDoubt) / Math.max(1, cue.len - fEinsteinDoubt))}
            zoomFrom={1.08}
            zoomTo={1.0}
            tintOpacity={0.32}
          />
        )}

        <svg
          width={1920}
          height={1080}
          viewBox="0 0 1920 1080"
          style={{ position: "absolute", inset: 0 }}
        >
          <defs>
            <linearGradient
              id="ch2_abyss_grad"
              gradientUnits="userSpaceOnUse"
              x1={337}
              y1={373}
              x2={337}
              y2={712}
            >
              <stop offset="0%" stopColor={C.gold} />
              <stop offset="100%" stopColor={C.cyan} />
            </linearGradient>
          </defs>

          <FactModelPill kind="fact" x={960} y={158} alpha={1} />

          {/* Left Card: Einstein's 1925 Doubt (enters centered, glides smoothly left) */}
          {doubtCardIn > 0.01 && (
            <g opacity={doubtCardIn} transform={`translate(${doubtCx - 530}, 0)`}>
              <rect
                x={200}
                y={235}
                width={660}
                height={555}
                rx={26}
                fill="#07122a"
                fillOpacity={0.94}
                stroke={C.gold}
                strokeWidth={3}
              />
              <text x={530} y={298} textAnchor="middle" fontFamily={MONO} fontSize={28} fontWeight={900} fill={C.gold}>
                EINSTEIN'S DOUBT (1925)
              </text>

              {/* Cryo chasm bar */}
              <rect x={315} y={365} width={44} height={355} rx={22} fill="#0e1e42" stroke="#365c9c" strokeWidth={2} />
              <rect x={323} y={373} width={28} height={339} rx={14} fill="url(#ch2_abyss_grad)" />
              <line x1={370} y1={386} x2={384} y2={386} stroke={C.gold} strokeWidth={2.5} />
              <line x1={370} y1={706} x2={384} y2={706} stroke={C.cyan} strokeWidth={2.5} />
              <text x={392} y={394} fontFamily={MONO} fontSize={22} fontWeight={800} fill={C.gold}>
                ~1 KELVIN (1920s LIMIT)
              </text>
              <text x={392} y={714} fontFamily={MONO} fontSize={22} fontWeight={800} fill={C.cyan}>
                NANOKELVINS (0.000000001 K)
              </text>

              <g opacity={chasmLockIn}>
                <SvgLock x={590} y={512} size={46} color={C.gold} />
                <text x={590} y={588} textAnchor="middle" fontFamily={INTER} fontSize={21} fontWeight={600} fill={C.white}>
                  Seemed too cold for
                </text>
                <text x={590} y={620} textAnchor="middle" fontFamily={INTER} fontSize={21} fontWeight={600} fill={C.white}>
                  any earthly lab to reach
                </text>
              </g>
            </g>
          )}

          {/* Connecting Arrow */}
          <SvgArrow
            x1={880}
            y1={512}
            x2={1040}
            y2={512}
            color={C.cyan}
            width={5}
            head={16}
            alpha={mysteryCardIn}
          />

          {/* Right Card: Abstract Mystery Cooling Silhouette (No Chapter 3 spoiler!) */}
          {mysteryCardIn > 0.01 && (
            <g opacity={mysteryCardIn}>
              <rect
                x={1060}
                y={235}
                width={660}
                height={555}
                rx={26}
                fill="#07122a"
                fillOpacity={0.94}
                stroke={C.cyan}
                strokeWidth={3}
              />
              <text x={1390} y={298} textAnchor="middle" fontFamily={MONO} fontSize={27} fontWeight={900} fill={C.cyan}>
                NANOKELVIN BREAKTHROUGH
              </text>

              {/* Opposing abstract glowing beams aimed at central atom */}
              <polygon points="1135,455 1350,492 1350,532 1135,570" fill={C.red} fillOpacity={0.28} />
              <polygon points="1645,455 1430,492 1430,532 1645,570" fill={C.red} fillOpacity={0.28} />
              <SvgArrow x1={1145} y1={512} x2={1325} y2={512} color="#ff7a59" width={5} head={14} />
              <SvgArrow x1={1635} y1={512} x2={1455} y2={512} color="#ff7a59" width={5} head={14} />

              <circle
                cx={1390}
                cy={512}
                r={36 + Math.sin(frame * 0.14) * 4}
                fill={C.cyan}
                fillOpacity={0.32}
                stroke={C.cyan}
                strokeWidth={3}
                style={{ filter: svgGlow(C.cyan, 10) }}
              />
              <circle cx={1390} cy={512} r={14} fill={C.white} />

              <text x={1390} y={672} textAnchor="middle" fontFamily={INTER} fontSize={23} fontWeight={700} fill={C.white}>
                A counterintuitive physical brake
              </text>
              <text x={1390} y={710} textAnchor="middle" fontFamily={MONO} fontSize={20} fill={C.gold}>
                USING ENERGY TO REMOVE HEAT
              </text>
            </g>
          )}

          <BadgeBox
            x={960}
            y={895}
            text="NEXT: A COOLING TOOL THAT SOUNDS BACKWARDS"
            color={C.gold}
            fontSize={27}
            alpha={backwardsBadgeIn}
          />
        </svg>

        {b5LblAlpha > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: b5LblAlpha, pointerEvents: "none" }}>
            <MinimalLabel x={960} y={80} text="THE IMPOSSIBLE TEMPERATURE BARRIER" color={C.gold} size={36} />
          </div>
        )}
      </StageBeat>
    </div>
  );
};
