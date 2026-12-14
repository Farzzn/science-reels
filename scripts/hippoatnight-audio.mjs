// Builds the 3-stem adaptive soundscape (CC0 biome ambience + speech-ducked music beds + synced CC0 SFX)
// for Hostile Earth Ep. 2 (`hippoatnight`, Depth Theory fGcgWaswMns pacing).
// Expand chapter-by-chapter as each chapter finishes Phase 4 animation.
import fs from 'node:fs';
import path from 'node:path';
import { createPhraseResolver, mixSoundscape } from './mix-soundscape.mjs';

const slug = 'hippoatnight';
const root = path.resolve('public', slug);
const timings = JSON.parse(fs.readFileSync(path.join(root, 'timings.json'), 'utf8'));
const words = JSON.parse(fs.readFileSync(path.join(root, 'words.json'), 'utf8'));
const { chStart, chEnd, phraseTime } = createPhraseResolver(timings, words);

const ch0End = chEnd('ch0');
const ch1Start = chStart('ch1');
const ch1End = chEnd('ch1');
const ch2Start = chStart('ch2');
const ch2End = chEnd('ch2');
const ch3Start = chStart('ch3');
const ch3End = chEnd('ch3');
const ch4Start = chStart('ch4');
const ch4End = chEnd('ch4');
const ch5Start = chStart('ch5');
const ch5End = chEnd('ch5');
const ch6Start = chStart('ch6');
const ch6End = chEnd('ch6');
const episodeEndSec = timings.total - 0.15;

// ---- Stem 1: Looped CC0 Biome Ambience ----
const hearItSec = phraseTime('ch0', 'Then you hear');
const sleepySec = phraseTime('ch0', 'sleepy cartoon');
const fiveHundredSec = phraseTime('ch0', 'five hundred people');
const ch1HingeSec = phraseTime('ch1', 'hinge on the front');
const ch1BiteSec = phraseTime('ch1', 'bite force');
const ch2DryGroundSec = phraseTime('ch2', 'on dry ground');
const ch2TopSpeedSec = phraseTime('ch2', 'hippo hits top');
const ch2RibsSec = phraseTime('ch2', 'feel it in your ribs');
const ch3SunDropsSec = phraseTime('ch3', 'sun drops below');
const ch3BrainRunsSec = phraseTime('ch3', 'brain runs on one');
const ch4March96Sec = phraseTime('ch4', 'March ninth');
const ch4RippleSec = phraseTime('ch4', 'Without a ripple');
const ch4WildBullSec = phraseTime('ch4', 'wild bull protecting');
const ch4GrewUpSec = phraseTime('ch4', 'Then Humphrey grew up');
const ch4Nov2011Sec = phraseTime('ch4', 'November twenty eleven');
const ch5SecondWaterSec = phraseTime('ch5', 'Second, you could jump');
const ch5VerdictSec = phraseTime('ch5', 'honest verdict');
const ch5OnWaterSec = phraseTime('ch5', 'And on water');
const ch6MaraSec = phraseTime('ch6', 'In two thousand nineteen');
const ch6OtherWaySec = phraseTime('ch6', 'swinging the other way');
const ch6EatGrassSec = phraseTime('ch6', 'animal eats grass');

const ambienceCues = [
  {
    file: 'underwater-deep.flac',
    startSec: 0,
    endSec: episodeEndSec,
    gainDb: -26,
    fadeInSec: 1.2,
    fadeOutSec: 2.0,
  },
  {
    file: 'ocean-surface.flac',
    startSec: 0,
    endSec: 3.2,
    gainDb: -32,
    fadeInSec: 0.6,
    fadeOutSec: 1.0,
  },
  {
    file: 'ocean-surface.flac',
    startSec: ch2Start,
    endSec: ch2Start + 3.2,
    gainDb: -32,
    fadeInSec: 0.6,
    fadeOutSec: 1.0,
  },
  {
    file: 'ocean-surface.flac',
    startSec: ch2RibsSec,
    endSec: ch2RibsSec + 3.2,
    gainDb: -32,
    fadeInSec: 0.6,
    fadeOutSec: 1.0,
  },
  {
    file: 'ocean-surface.flac',
    startSec: ch3Start,
    endSec: ch3Start + 3.2,
    gainDb: -32,
    fadeInSec: 0.6,
    fadeOutSec: 1.0,
  },
  {
    file: 'ocean-surface.flac',
    startSec: ch3SunDropsSec,
    endSec: ch3SunDropsSec + 3.2,
    gainDb: -32,
    fadeInSec: 0.6,
    fadeOutSec: 1.0,
  },
  {
    file: 'ocean-surface.flac',
    startSec: ch4March96Sec,
    endSec: ch4March96Sec + 3.2,
    gainDb: -32,
    fadeInSec: 0.6,
    fadeOutSec: 1.0,
  },
  {
    file: 'ocean-surface.flac',
    startSec: ch4Nov2011Sec,
    endSec: ch4Nov2011Sec + 3.2,
    gainDb: -32,
    fadeInSec: 0.6,
    fadeOutSec: 1.0,
  },
  {
    file: 'ocean-surface.flac',
    startSec: ch5SecondWaterSec,
    endSec: ch5SecondWaterSec + 3.2,
    gainDb: -32,
    fadeInSec: 0.6,
    fadeOutSec: 1.0,
  },
  {
    file: 'ocean-surface.flac',
    startSec: ch5OnWaterSec,
    endSec: ch5OnWaterSec + 3.2,
    gainDb: -32,
    fadeInSec: 0.6,
    fadeOutSec: 1.0,
  },
  {
    file: 'ocean-surface.flac',
    startSec: ch6MaraSec,
    endSec: ch6MaraSec + 3.2,
    gainDb: -32,
    fadeInSec: 0.6,
    fadeOutSec: 1.0,
  },
  {
    file: 'ocean-surface.flac',
    startSec: ch6EatGrassSec,
    endSec: ch6EatGrassSec + 3.2,
    gainDb: -32,
    fadeInSec: 0.6,
    fadeOutSec: 1.0,
  },
];

// ---- Stem 2: Act-Adaptive Dark Ambient Music Beds (auto-ducked by voice RMS) ----
const musicCues = [
  {
    file: 'tension-drone.flac',
    startSec: 0.4,
    endSec: hearItSec + 0.2,
    gainDb: -19,
    fadeInSec: 1.2,
    fadeOutSec: 1.2,
  },
  {
    file: 'dread-heartbeat.flac',
    startSec: hearItSec - 0.3,
    endSec: sleepySec + 0.3,
    gainDb: -18,
    fadeInSec: 0.8,
    fadeOutSec: 1.2,
  },
  {
    file: 'investigation-pulse.flac',
    startSec: fiveHundredSec - 0.3,
    endSec: ch0End + 0.4,
    gainDb: -18.5,
    fadeInSec: 1.0,
    fadeOutSec: 1.2,
  },
  {
    file: 'investigation-pulse.flac',
    startSec: ch1Start - 0.2,
    endSec: ch1HingeSec + 0.2,
    gainDb: -19,
    fadeInSec: 1.0,
    fadeOutSec: 1.2,
  },
  {
    file: 'tension-drone.flac',
    startSec: ch1HingeSec - 0.4,
    endSec: ch1BiteSec + 0.2,
    gainDb: -18.5,
    fadeInSec: 1.0,
    fadeOutSec: 1.2,
  },
  {
    file: 'dread-heartbeat.flac',
    startSec: ch1BiteSec - 0.4,
    endSec: ch1End + 0.4,
    gainDb: -18,
    fadeInSec: 1.2,
    fadeOutSec: 1.2,
  },
  {
    file: 'tension-drone.flac',
    startSec: ch2Start - 0.2,
    endSec: ch2DryGroundSec + 0.2,
    gainDb: -19,
    fadeInSec: 1.0,
    fadeOutSec: 1.2,
  },
  {
    file: 'investigation-pulse.flac',
    startSec: ch2DryGroundSec - 0.3,
    endSec: ch2TopSpeedSec + 0.2,
    gainDb: -18.5,
    fadeInSec: 1.0,
    fadeOutSec: 1.2,
  },
  {
    file: 'dread-heartbeat.flac',
    startSec: ch2TopSpeedSec - 0.4,
    endSec: ch2RibsSec + 0.2,
    gainDb: -18,
    fadeInSec: 1.0,
    fadeOutSec: 1.2,
  },
  {
    file: 'tension-drone.flac',
    startSec: ch2RibsSec - 0.4,
    endSec: ch2End + 0.4,
    gainDb: -18.5,
    fadeInSec: 1.0,
    fadeOutSec: 1.2,
  },
  {
    file: 'investigation-pulse.flac',
    startSec: ch3Start - 0.2,
    endSec: ch3SunDropsSec + 0.2,
    gainDb: -19,
    fadeInSec: 1.0,
    fadeOutSec: 1.2,
  },
  {
    file: 'tension-drone.flac',
    startSec: ch3SunDropsSec - 0.4,
    endSec: ch3BrainRunsSec + 0.2,
    gainDb: -18.5,
    fadeInSec: 1.0,
    fadeOutSec: 1.2,
  },
  {
    file: 'dread-heartbeat.flac',
    startSec: ch3BrainRunsSec - 0.4,
    endSec: ch3End + 0.4,
    gainDb: -18,
    fadeInSec: 1.0,
    fadeOutSec: 1.2,
  },
  {
    file: 'investigation-pulse.flac',
    startSec: ch4Start - 0.2,
    endSec: ch4RippleSec + 0.2,
    gainDb: -19,
    fadeInSec: 1.0,
    fadeOutSec: 1.2,
  },
  {
    file: 'dread-heartbeat.flac',
    startSec: ch4RippleSec - 0.3,
    endSec: ch4WildBullSec + 0.2,
    gainDb: -18,
    fadeInSec: 1.0,
    fadeOutSec: 1.2,
  },
  {
    file: 'tension-drone.flac',
    startSec: ch4WildBullSec - 0.3,
    endSec: ch4GrewUpSec + 0.2,
    gainDb: -19.5,
    fadeInSec: 1.0,
    fadeOutSec: 1.2,
  },
  {
    file: 'dread-heartbeat.flac',
    startSec: ch4GrewUpSec - 0.4,
    endSec: ch4End + 0.4,
    gainDb: -18,
    fadeInSec: 1.0,
    fadeOutSec: 1.2,
  },
  {
    file: 'tension-drone.flac',
    startSec: ch5Start - 0.2,
    endSec: ch5VerdictSec + 0.2,
    gainDb: -18.5,
    fadeInSec: 1.0,
    fadeOutSec: 1.2,
  },
  {
    file: 'investigation-pulse.flac',
    startSec: ch5VerdictSec - 0.3,
    endSec: ch5OnWaterSec + 0.2,
    gainDb: -18.5,
    fadeInSec: 1.0,
    fadeOutSec: 1.2,
  },
  {
    file: 'dread-heartbeat.flac',
    startSec: ch5OnWaterSec - 0.3,
    endSec: ch5End + 1.0,
    gainDb: -19,
    fadeInSec: 1.0,
    fadeOutSec: 1.6,
  },
  {
    file: 'investigation-pulse.flac',
    startSec: ch6Start - 0.2,
    endSec: ch6OtherWaySec + 0.2,
    gainDb: -18.5,
    fadeInSec: 1.0,
    fadeOutSec: 1.2,
  },
  {
    file: 'tension-drone.flac',
    startSec: ch6OtherWaySec - 0.3,
    endSec: ch6EatGrassSec + 0.2,
    gainDb: -19,
    fadeInSec: 1.0,
    fadeOutSec: 1.2,
  },
  {
    file: 'epilogue-pad.flac',
    startSec: ch6EatGrassSec - 0.4,
    endSec: episodeEndSec,
    gainDb: -17.5,
    fadeInSec: 1.4,
    fadeOutSec: 2.2,
  },
];

// ---- Stem 3: Phrase-Anchored CC0 SFX (synchronized to words.json) ----
const sfxCues = [
  {
    atSec: phraseTime('ch0', 'headlamp swept', -0.1),
    file: 'relay-click.flac',
    gainDb: -12,
    pan: -0.2,
    note: 'ch0 headlamp switch over water',
  },
  {
    atSec: phraseTime('ch0', 'Then you hear', -0.05),
    file: 'impact-deep.flac',
    gainDb: -11.5,
    note: 'ch0 twist sting behind you in tall grass',
  },
  {
    atSec: phraseTime('ch0', 'ripping through brush'),
    file: 'whoosh-deep.flac',
    gainDb: -13,
    durSec: 0.75,
    note: 'ch0 grass tearing movement',
  },
  {
    atSec: phraseTime('ch0', 'swing your beam'),
    file: 'whoosh-fast.flac',
    gainDb: -14,
    durSec: 0.5,
    note: 'ch0 swinging headlamp inland',
  },
  {
    atSec: phraseTime('ch0', 'Two tons'),
    file: 'impact-deep.flac',
    gainDb: -12,
    durSec: 0.9,
    note: 'ch0 two tons of bone reveal impact',
  },
  {
    atSec: phraseTime('ch0', 'cold realization'),
    file: 'sonar-ping.flac',
    gainDb: -15,
    pan: 0.15,
    note: 'ch0 tactical river exit trap realization',
  },
  {
    atSec: phraseTime('ch0', 'five hundred people'),
    file: 'impact-deep.flac',
    gainDb: -11.5,
    durSec: 1.0,
    note: 'ch0 500 fatalities headline impact',
  },
  {
    atSec: phraseTime('ch0', 'More than lions'),
    file: 'tile-clicks.flac',
    gainDb: -13.5,
    durSec: 0.35,
    note: 'ch0 lion bar reveal tick',
  },
  {
    atSec: phraseTime('ch0', 'More than leopards'),
    file: 'tile-clicks.flac',
    gainDb: -14,
    durSec: 0.35,
    note: 'ch0 leopard bar reveal tick',
  },
  {
    atSec: phraseTime('ch0', 'great white sharks'),
    file: 'tile-clicks.flac',
    gainDb: -14.5,
    durSec: 0.35,
    note: 'ch0 shark bar reveal tick',
  },
  {
    atSec: phraseTime('ch0', 'want to eat you'),
    file: 'blade-slice.flac',
    gainDb: -13,
    note: 'ch0 territorial paradox sting',
  },

  // ---- Chapter 1 ----
  {
    atSec: phraseTime('ch1', 'two full metric tons'),
    file: 'impact-deep.flac',
    gainDb: -12,
    durSec: 0.9,
    note: 'ch1 two metric tons impact',
  },
  {
    atSec: phraseTime('ch1', 'living Kevlar'),
    file: 'rubber-stamp.flac',
    gainDb: -12.5,
    note: 'ch1 5cm living kevlar deflection lock',
  },
  {
    atSec: phraseTime('ch1', 'one hundred fifty'),
    file: 'servo-arm.flac',
    gainDb: -13.5,
    durSec: 0.9,
    note: 'ch1 150-degree jaw hinge opening',
  },
  {
    atSec: phraseTime('ch1', 'grown human torso'),
    file: 'whoosh-fast.flac',
    gainDb: -14,
    durSec: 0.5,
    note: 'ch1 human torso scale overlay swoosh',
  },
  {
    atSec: phraseTime('ch1', 'curved ivory canines'),
    file: 'blade-slice.flac',
    gainDb: -14,
    pan: 0.15,
    note: 'ch1 lower tusk reveal gleam',
  },
  {
    atSec: phraseTime('ch1', 'grind against the upper teeth'),
    file: 'blade-slice.flac',
    gainDb: -13,
    pan: -0.15,
    note: 'ch1 self-sharpening tusk bevel grind',
  },
  {
    atSec: phraseTime('ch1', 'exactly one purpose'),
    file: 'impact-deep.flac',
    gainDb: -11,
    durSec: 1.1,
    note: 'ch1 bull combat clash impact',
  },
  {
    atSec: phraseTime('ch1', 'one thousand eight hundred pounds'),
    file: 'impact-deep.flac',
    gainDb: -12,
    durSec: 0.9,
    note: 'ch1 1800 PSI bite force slam',
  },
  {
    atSec: phraseTime('ch1', 'full-grown African lion'),
    file: 'tile-clicks.flac',
    gainDb: -14,
    durSec: 0.35,
    note: 'ch1 African lion bite comparison tick',
  },
  {
    atSec: phraseTime('ch1', 'sensor near their jaws'),
    file: 'sonar-ping.flac',
    gainDb: -14.5,
    pan: 0.15,
    note: 'ch1 dominant male untested warning ping',
  },
  {
    atSec: phraseTime('ch1', 'armored barrel'),
    file: 'whoosh-deep.flac',
    gainDb: -13,
    durSec: 0.85,
    note: 'ch1 teaser bridge to movement chapter',
  },

  // ---- Chapter 2 ----
  {
    atSec: phraseTime('ch2', 'Start in the water'),
    file: 'water-plunge.flac',
    gainDb: -13,
    note: 'ch2 submerged anchor entry',
  },
  {
    atSec: phraseTime('ch2', 'two-ton anchor'),
    file: 'impact-deep.flac',
    gainDb: -11.5,
    durSec: 0.9,
    note: 'ch2 heavy sink anchor hit',
  },
  {
    atSec: phraseTime('ch2', 'seals its nostrils'),
    file: 'padlock-close.flac',
    gainDb: -12.5,
    note: 'ch2 waterproof valves seal',
  },
  {
    atSec: phraseTime('ch2', 'slow-motion leaps'),
    file: 'bubbles-burst.flac',
    gainDb: -13,
    note: 'ch2 riverbed moon-walk pushoff',
  },
  {
    atSec: phraseTime('ch2', 'bob to the surface'),
    file: 'whoosh-fast.flac',
    gainDb: -14,
    durSec: 0.6,
    note: 'ch2 surface auto-breathe rise',
  },
  {
    atSec: phraseTime('ch2', 'gulp air'),
    file: 'bubbles-burst.flac',
    gainDb: -13.5,
    durSec: 1.4,
    fadeOutSec: 0.25,
    pan: -0.15,
    note: 'ch2 subconscious O2 surface gulp',
  },
  {
    atSec: phraseTime('ch2', 'Royal Veterinary College'),
    file: 'dslr-shutter.flac',
    gainDb: -12.5,
    note: 'ch2 2024 RVC high-speed study capture',
  },
  {
    atSec: phraseTime('ch2', 'thirty-two hippos'),
    file: 'tile-clicks.flac',
    gainDb: -14,
    durSec: 0.35,
    note: 'ch2 32 hippos counter tick',
  },
  {
    atSec: phraseTime('ch2', 'sixty-nine movement cycles'),
    file: 'tile-clicks.flac',
    gainDb: -14,
    durSec: 0.35,
    pan: 0.15,
    note: 'ch2 169 stride cycles tick',
  },
  {
    atSec: phraseTime('ch2', 'rapid diagonal trot'),
    file: 'clock-tick.flac',
    gainDb: -13,
    durSec: 0.8,
    note: 'ch2 diagonal gait cadence tick',
  },
  {
    atSec: phraseTime('ch2', 'thirty kilometers an hour'),
    file: 'whoosh-deep.flac',
    gainDb: -12.5,
    durSec: 0.85,
    note: 'ch2 30 km/h sprint whoosh',
  },
  {
    atSec: phraseTime('ch2', 'lift clean off the ground'),
    file: 'impact-deep.flac',
    gainDb: -11.5,
    durSec: 0.9,
    note: 'ch2 all four feet airborne shock',
  },
  {
    atSec: phraseTime('ch2', 'one hundred fifteen decibels'),
    file: 'ship-horn-distant.flac',
    gainDb: -12,
    durSec: 1.4,
    note: 'ch2 115 dB airborne wheeze-honk resonance',
  },
  {
    atSec: phraseTime('ch2', 'jawbone simultaneously sends'),
    file: 'sonar-ping.flac',
    gainDb: -13.5,
    pan: 0.2,
    note: 'ch2 underwater jawbone sonar clicks',
  },

  // ---- Chapter 3 ----
  {
    atSec: phraseTime('ch3', 'Because of the sun'),
    file: 'whoosh-fast.flac',
    gainDb: -14,
    durSec: 0.6,
    note: 'ch3 sunbaked lagoon heat shift',
  },
  {
    atSec: phraseTime('ch3', 'sixteen hours a day'),
    file: 'clock-tick.flac',
    gainDb: -13,
    durSec: 0.9,
    note: 'ch3 16-hour dial sweep',
  },
  {
    atSec: phraseTime('ch3', 'two thousand four'),
    file: 'glass-ting.flac',
    gainDb: -13.5,
    note: 'ch3 2004 Japanese chemists isolation',
  },
  {
    atSec: phraseTime('ch3', 'turns bright crimson'),
    file: 'pop-soft.flac',
    gainDb: -13,
    note: 'ch3 clear to crimson pigment shift',
  },
  {
    atSec: phraseTime('ch3', 'finally rusty brown'),
    file: 'pop-soft.flac',
    gainDb: -13.5,
    pan: 0.15,
    note: 'ch3 oxidation to norhipposudoric rust',
  },
  {
    atSec: phraseTime('ch3', 'built-in UV sunscreen'),
    file: 'padlock-close.flac',
    gainDb: -12.5,
    note: 'ch3 UV sunscreen shield lock',
  },
  {
    atSec: phraseTime('ch3', 'potent antibiotic armor'),
    file: 'rubber-stamp.flac',
    gainDb: -12.5,
    note: 'ch3 sterile antibiotic seal',
  },
  {
    atSec: phraseTime('ch3', 'sun drops below'),
    file: 'whoosh-deep.flac',
    gainDb: -12.5,
    durSec: 0.9,
    note: 'ch3 sunset riverbank rules flip',
  },
  {
    atSec: phraseTime('ch3', 'called hippo paths'),
    file: 'tile-clicks.flac',
    gainDb: -13.5,
    durSec: 0.35,
    note: 'ch3 inland hippo trail trace',
  },
  {
    atSec: phraseTime('ch3', 'twenty-five to forty kilograms'),
    file: 'impact-deep.flac',
    gainDb: -12.5,
    durSec: 0.85,
    note: 'ch3 40 kg grass harvest lock',
  },
  {
    atSec: phraseTime('ch3', 'Deep water equals safety'),
    file: 'sonar-ping.flac',
    gainDb: -13,
    note: 'ch3 deep water safety reflex ping',
  },
  {
    atSec: phraseTime('ch3', 'flashlight beam'),
    file: 'relay-click.flac',
    gainDb: -12,
    pan: -0.2,
    note: 'ch3 night trail startle beam click',
  },
  {
    atSec: phraseTime('ch3', 'bulldozes straight through'),
    file: 'impact-deep.flac',
    gainDb: -11,
    durSec: 1.0,
    note: 'ch3 emergency exit charge impact',
  },

  // ---- Chapter 4 ----
  {
    atSec: phraseTime('ch4', 'March ninth'),
    file: 'dslr-shutter.flac',
    gainDb: -13,
    note: 'ch4 case 01 zambezi dossier',
  },
  {
    atSec: phraseTime('ch4', 'notorious rogue bull'),
    file: 'sonar-ping.flac',
    gainDb: -13.5,
    note: 'ch4 rogue bull territory ping',
  },
  {
    atSec: phraseTime('ch4', 'Evans Namasango'),
    file: 'water-plunge.flac',
    gainDb: -11.5,
    note: 'ch4 evans launched from kayak',
  },
  {
    atSec: phraseTime('ch4', 'water erupted under'),
    file: 'impact-deep.flac',
    gainDb: -10.5,
    durSec: 1.0,
    note: 'ch4 templer boat eruption hit',
  },
  {
    atSec: phraseTime('ch4', 'world turned pitch-black'),
    file: 'whoosh-deep.flac',
    gainDb: -12,
    durSec: 0.9,
    note: 'ch4 trapped inside jaws darkness',
  },
  {
    atSec: phraseTime('ch4', 'locked inside'),
    file: 'padlock-close.flac',
    gainDb: -12,
    note: 'ch4 headfirst to waist jaws lock',
  },
  {
    atSec: phraseTime('ch4', 'dragging him under'),
    file: 'bubbles-burst.flac',
    gainDb: -12.5,
    note: 'ch4 tossed and dragged underwater',
  },
  {
    atSec: phraseTime('ch4', 'forty puncture and slash'),
    file: 'impact-deep.flac',
    gainDb: -12,
    durSec: 0.85,
    note: 'ch4 40 trauma wounds count',
  },
  {
    atSec: phraseTime('ch4', 'clamped itself shut'),
    file: 'padlock-close.flac',
    gainDb: -12.5,
    pan: -0.15,
    note: 'ch4 axillary artery self-clamp',
  },
  {
    atSec: phraseTime('ch4', 'snack wrappers'),
    file: 'card-riffle.flac',
    gainDb: -13,
    note: 'ch4 field chest seal with snack wrappers',
  },
  {
    atSec: phraseTime('ch4', 'never resurfaced'),
    file: 'ship-horn-distant.flac',
    gainDb: -13,
    durSec: 1.4,
    note: 'ch4 evans somber loss toll',
  },
  {
    atSec: phraseTime('ch4', 'Meet Marius Els'),
    file: 'tile-clicks.flac',
    gainDb: -13.5,
    durSec: 0.35,
    note: 'ch4 case 02 vaal river dossier',
  },
  {
    atSec: phraseTime('ch4', 'hand-feeding him apples'),
    file: 'pop-soft.flac',
    gainDb: -14,
    note: 'ch4 humphrey pet illusion apple',
  },
  {
    atSec: phraseTime('ch4', 'Then Humphrey grew up'),
    file: 'whoosh-deep.flac',
    gainDb: -12.5,
    durSec: 0.9,
    note: 'ch4 age 5 1.2 ton escalation',
  },
  {
    atSec: phraseTime('ch4', 'killed calves on a neighboring'),
    file: 'impact-deep.flac',
    gainDb: -12,
    durSec: 0.9,
    note: 'ch4 livestock escalation strike',
  },
  {
    atSec: phraseTime('ch4', 'mauled him to death'),
    file: 'blade-slice.flac',
    gainDb: -12.5,
    note: 'ch4 november 2011 vaal river reckoning',
  },

  // ---- Chapter 5 ----
  {
    atSec: phraseTime('ch5', 'headlamp locks onto'),
    file: 'relay-click.flac',
    gainDb: -12,
    pan: -0.2,
    note: 'ch5 11 pm headlamp lock',
  },
  {
    atSec: phraseTime('ch5', 'ears start flicking fast'),
    file: 'sonar-ping.flac',
    gainDb: -14,
    note: 'ch5 ear flick radar ping',
  },
  {
    atSec: phraseTime('ch5', 'Bad call'),
    file: 'rubber-stamp.flac',
    gainDb: -12,
    note: 'ch5 mistake 01 sprint straight stamp',
  },
  {
    atSec: phraseTime('ch5', 'Second, you could jump'),
    file: 'water-plunge.flac',
    gainDb: -12,
    note: 'ch5 mistake 02 river jump plunge',
  },
  {
    atSec: phraseTime('ch5', 'right underneath your boat'),
    file: 'bubbles-burst.flac',
    gainDb: -12.5,
    note: 'ch5 bull bounding under canoe',
  },
  {
    atSec: phraseTime('ch5', 'challenging him'),
    file: 'impact-deep.flac',
    gainDb: -12,
    durSec: 0.8,
    note: 'ch5 mistake 03 shout challenge sting',
  },
  {
    atSec: phraseTime('ch5', 'final warning before'),
    file: 'whoosh-deep.flac',
    gainDb: -12.5,
    durSec: 0.9,
    note: 'ch5 150 deg yawn pre-charge warning',
  },
  {
    atSec: phraseTime('ch5', 'playing dead'),
    file: 'rubber-stamp.flac',
    gainDb: -12.5,
    note: 'ch5 mistake 04 play dead fails',
  },
  {
    atSec: phraseTime('ch5', 'honest verdict'),
    file: 'glass-ting.flac',
    gainDb: -13,
    note: 'ch5 survival protocol verdict',
  },
  {
    atSec: phraseTime('ch5', 'sharply sideways off'),
    file: 'whoosh-fast.flac',
    gainDb: -13,
    durSec: 0.55,
    note: 'ch5 break 90 deg sideways evade',
  },
  {
    atSec: phraseTime('ch5', 'dense termite mound'),
    file: 'tile-clicks.flac',
    gainDb: -13.5,
    durSec: 0.35,
    note: 'ch5 solid cover checklist ticks',
  },
  {
    atSec: phraseTime('ch5', 'cannot climb and hate'),
    file: 'padlock-close.flac',
    gainDb: -13,
    note: 'ch5 obstacles block bulldozer',
  },
  {
    atSec: phraseTime('ch5', 'back out immediately'),
    file: 'sonar-ping.flac',
    gainDb: -14,
    pan: 0.15,
    note: 'ch5 water pod back out warning',
  },
  {
    atSec: phraseTime('ch6', 'twist almost nobody expects'),
    file: 'glass-ting.flac',
    gainDb: -13,
    note: 'ch6 opening ecological twist sting',
  },
  {
    atSec: phraseTime('ch6', 'In two thousand nineteen'),
    file: 'sonar-ping.flac',
    gainDb: -14,
    pan: -0.15,
    note: 'ch6 mara river study beacon',
  },
  {
    atSec: phraseTime('ch6', 'particles of natural glass'),
    file: 'pop-soft.flac',
    gainDb: -13.5,
    note: 'ch6 silica plant glass reveal',
  },
  {
    atSec: phraseTime('ch6', 'unload tons of dung'),
    file: 'bubbles-burst.flac',
    gainDb: -13,
    pan: 0.15,
    note: 'ch6 river silicon current release',
  },
  {
    atSec: phraseTime('ch6', 'seventy-six percent'),
    file: 'glass-ting.flac',
    gainDb: -12.5,
    note: 'ch6 76 percent dissolved silicon lock',
  },
  {
    atSec: phraseTime('ch6', 'unplug the conveyor belt'),
    file: 'impact-deep.flac',
    gainDb: -12,
    note: 'ch6 conveyor belt unplugged drop',
  },
  {
    atSec: phraseTime('ch6', 'swamps and floodplains'),
    file: 'whoosh-deep.flac',
    gainDb: -13.5,
    durSec: 0.7,
    note: 'ch6 carved floodplain channels sweep',
  },
  {
    atSec: phraseTime('ch6', 'Habitat loss, shrinking rivers'),
    file: 'tile-clicks.flac',
    gainDb: -13.5,
    durSec: 0.4,
    note: 'ch6 conservation threat checklist ticks',
  },
  {
    atSec: phraseTime('ch6', 'IUCN Vulnerable'),
    file: 'rubber-stamp.flac',
    gainDb: -12.5,
    note: 'ch6 iucn vulnerable status stamp',
  },
  {
    atSec: phraseTime('ch6', 'Stay off the dark paths'),
    file: 'padlock-open.flac',
    gainDb: -13,
    note: 'ch6 final survival takeaway lock',
  },
  {
    atSec: phraseTime('ch6', 'let me know in the comments'),
    file: 'whoosh-fast.flac',
    gainDb: -14,
    durSec: 0.55,
    note: 'ch6 outro comment prompt shimmer',
  },
];

// Reference ch6End so unused helper warning never triggers even across refactors
void ch6End;

mixSoundscape({
  slug,
  ambienceCues,
  musicCues,
  sfxCues,
});
