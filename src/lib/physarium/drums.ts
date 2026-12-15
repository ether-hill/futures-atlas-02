/**
 * Physarium's drum machine: an 808 and a 909 kit and a few Juno-style synth
 * parts, on the metronome's clock.
 *
 * Nothing here is a sample. Every voice is built from Web Audio nodes
 * (oscillators, filtered noise, envelopes) on whatever context it is handed,
 * so the SAME code plays live on the page's AudioContext and renders offline,
 * faster than real time, into the MP4's soundtrack (an OfflineAudioContext),
 * as the soundscape does (../sma-config/biomeOffline.ts says why offline).
 * The voices follow the published circuits of the originals, rebuilt from
 * oscillators, not sampled: the 808's bridged-T kick (a sine near 56 Hz with
 * a small pitch drop and a long tail), its two-resonator snare with high-passed
 * "snappy" noise, its six square oscillators (205.3 … 800 Hz) through two
 * band-passes for the hats, the two-square cowbell (540 + 800 Hz), claves,
 * rim, congas and toms; the 909's swept kick with its attack click, its
 * noisier snare and claps; the Juno's DCO (saw, pulse with PWM, sub-octave
 * square) through a four-pole low-pass, and its BBD chorus I / II. They are
 * close in character, not bit-exact: the 909's hats and cymbals were 6-bit
 * samples on the original, and here they are synthesised metal and noise.
 *
 * Timing is the metronome's: a step is a 16th note at its bpm, a bar is its
 * bar length (beats × 4 steps), and bar 0 starts at run time 0, so bar 1 of
 * the beat lands with the remix of bar 1. What plays on each step is a PURE
 * function of (state, seed, step): the per-bar variations and the chords are
 * seeded, never Math.random(), so the export renders exactly what played live.
 */
import { rng } from "./genome";

export type Kit = "808" | "909" | "robo";
export type ChordPatch = "off" | "choir" | "pad" | "strings" | "brass" | "stabs" | "sine" | "organ" | "epiano" | "square" | "supersaw";
export type LeadPatch = "off" | "whistle" | "pulse" | "saw" | "sine" | "square" | "triangle" | "fm" | "organ";
export type BassPatch = "off" | "juno" | "sub" | "acid" | "square" | "reese" | "fm" | "808";
export type ArpPatch = "off" | "pulse" | "saw" | "sine" | "square" | "pluck" | "bell";
export type ArpMode = "pattern" | "up" | "down" | "upDown" | "random";
export type PercSound = "kit" | "cowbell" | "rim" | "clave" | "conga" | "shaker" | "blip";
export type Scale = "minor" | "dorian" | "major" | "phrygian";

export interface DrumState {
  /** The drums, on or off. */
  on: boolean;
  /** The synth (bass, chords, melody, arpeggio), on or off: independent of the drums. */
  synthOn: boolean;
  kit: Kit;
  pattern: string;
  /** Delay on the off 16ths, 0 straight .. 0.6 heavy shuffle. */
  swing: number;
  /** 0 = the pattern as written; higher, more seeded variations and fills per bar. */
  fills: number;
  volume: number;
  kick: number;
  snare: number;
  hats: number;
  toms: number;
  perc: number;
  /** The perc voice: the kit's own (808 cowbell, 909 rim, robo blip) or another. */
  percSound: PercSound;
  /** A low-pass over the whole drum bus, 0 dark .. 1 open. */
  drumCutoff: number;
  drumReso: number;
  // ---- the synth
  bass: BassPatch;
  bassVol: number;
  chords: ChordPatch;
  chordVol: number;
  /** The lead melody, and its sound. */
  melody: LeadPatch;
  leadVol: number;
  arp: ArpPatch;
  arpMode: ArpMode;
  /** Steps per arp note: 1 = 16ths, 2 = 8ths, 4 = quarters. */
  arpRate: number;
  arpOctaves: number;
  arpVol: number;
  /** Bass octave: -1, 0 or +1 (acid lines were often pitched up one). */
  bassOct: number;
  /** How much the music changes as it goes: 0 loops one four-bar phrase, 1 is restless. */
  variety: number;
  /** Bars per section: progression, bass line, motifs and acid line are drawn again at each section. */
  section: number;
  /** A slow filter sweep over the synth, deterministic on the run clock: depth 0..1, and its period in bars. */
  sweep: number;
  sweepBars: number;
  /** Root note, 0 = C .. 11 = B. */
  key: number;
  scale: Scale;
  /** Filter cutoff, 0 dark .. 1 open. */
  cutoff: number;
  /** Filter resonance, 0..1. */
  reso: number;
  /** Juno chorus: 0 off, 1 (slow, gentle), 2 (faster, deeper). */
  chorus: number;
  synthVol: number;
  /** The kick pumps the slime: a short push in trail and brightness on each kick, 0 = off. */
  pump: number;
  /**
   * Sound against picture, ms: positive plays the beat (and the pump) later.
   * Live, the studio already lines the sound up with the frame actually on
   * screen; this is for the slime's own response time (a remixed sensor angle
   * takes a moment to show in the network), and it applies to exports too.
   */
  sync: number;
  // ---- effects (sends: the dry sound stays as it is, the mix is how much echo / room comes back)
  /** Which parts go to the effects. */
  fxOn: "both" | "synth" | "drums";
  delayMix: number;
  /** On: the delay time is a number of 16th-note steps at the metronome's bpm (3 = a dotted 8th). Off: delayMs. */
  delaySync: boolean;
  delaySteps: number;
  delayMs: number;
  /** How much of each echo comes round again, 0..0.95. */
  feedback: number;
  /** Echoes alternate left and right. */
  pingPong: boolean;
  reverbMix: number;
  /** The room's decay, seconds. */
  reverbSize: number;
}

export const DRUM_DEFAULTS: DrumState = {
  // the opening sound is the "robot pop" one: dry electronic drums, an octave
  // sequencer bass, a vocoder-like choir and a whistling lead, all straight
  on: false, synthOn: false, kit: "robo", pattern: "robotik", swing: 0, fills: 0.15, volume: 0.8,
  kick: 1, snare: 0.75, hats: 0.5, toms: 0.6, perc: 0.6, percSound: "kit", drumCutoff: 1, drumReso: 0,
  bass: "juno", bassVol: 1, chords: "choir", chordVol: 1, melody: "whistle", leadVol: 1,
  arp: "off", arpMode: "pattern", arpRate: 1, arpOctaves: 1, arpVol: 1, bassOct: 0,
  variety: 0.6, section: 8, sweep: 0, sweepBars: 16, key: 9, scale: "minor", cutoff: 0.5, reso: 0.3, chorus: 1, synthVol: 0.6,
  pump: 0.3, sync: 0,
  fxOn: "both", delayMix: 0.2, delaySync: true, delaySteps: 3, delayMs: 375, feedback: 0.35, pingPong: true,
  reverbMix: 0.18, reverbSize: 1.6,
};

/**
 * Starting points: a whole drum machine in one pick (the sound only; it is
 * still generated from the run's seed). "Minimal acid" and "Hypnotic dub" are
 * after Richie Hawtin's Plastikman records: an echoing 303-style line that
 * gathers power over long stretches, laser-straight sparse drums, few notes,
 * lots of delay. In that manner, not copies of any track.
 */
export const DRUM_STYLES: { id: string; label: string; set: Partial<DrumState> }[] = [
  { id: "robot-pop", label: "Robot pop", set: { ...DRUM_DEFAULTS, on: true, synthOn: true } },
  { id: "minimal-acid", label: "Minimal acid (Plastikman-inspired)", set: {
    on: true, synthOn: true, kit: "909", pattern: "minimal-acid", swing: 0.04, fills: 0.2, volume: 0.8, kick: 0.95, snare: 0.55, hats: 0.42, toms: 0, perc: 0.6, percSound: "rim", drumCutoff: 1, drumReso: 0,
    bass: "acid", bassOct: 1, bassVol: 1, chords: "off", melody: "off", arp: "off", key: 9, scale: "phrygian", cutoff: 0.3, reso: 0.8, chorus: 0, synthVol: 0.8,
    variety: 0.45, section: 16, sweep: 0.75, sweepBars: 32,
    fxOn: "both", delayMix: 0.38, delaySync: true, delaySteps: 3, feedback: 0.55, pingPong: true, reverbMix: 0.22, reverbSize: 3.2,
  } },
  { id: "hypnotic-dub", label: "Hypnotic dub (Plastikman-inspired)", set: {
    on: true, synthOn: true, kit: "808", pattern: "hypnotic", swing: 0.06, fills: 0.15, volume: 0.8, kick: 1, snare: 0.5, hats: 0.38, toms: 0, perc: 0.55, percSound: "clave", drumCutoff: 1, drumReso: 0,
    bass: "sub", bassOct: 0, bassVol: 1, chords: "stabs", chordVol: 0.8, melody: "off", arp: "off", key: 2, scale: "minor", cutoff: 0.35, reso: 0.35, chorus: 1, synthVol: 0.7,
    variety: 0.35, section: 16, sweep: 0.55, sweepBars: 16,
    fxOn: "synth", delayMix: 0.5, delaySync: true, delaySteps: 3, feedback: 0.68, pingPong: true, reverbMix: 0.35, reverbSize: 4.5,
  } },
  { id: "acid-rolls", label: "Acid with rolling snares", set: {
    on: true, synthOn: true, kit: "909", pattern: "rolling", swing: 0, fills: 0.4, volume: 0.8, kick: 1, snare: 0.5, hats: 0.4, toms: 0.5, perc: 0, percSound: "kit", drumCutoff: 1, drumReso: 0,
    bass: "acid", bassOct: 0, bassVol: 1, chords: "off", melody: "off", arp: "off", key: 4, scale: "minor", cutoff: 0.38, reso: 0.85, chorus: 0, synthVol: 0.8,
    variety: 0.6, section: 8, sweep: 0.6, sweepBars: 16,
    fxOn: "both", delayMix: 0.28, delaySync: true, delaySteps: 3, feedback: 0.45, pingPong: true, reverbMix: 0.2, reverbSize: 2.4,
  } },
  { id: "melodic", label: "Melodic (arp + lead)", set: {
    on: true, synthOn: true, kit: "808", pattern: "electro", swing: 0.08, fills: 0.3, bass: "juno", bassOct: 0, chords: "pad", melody: "pulse", arp: "pluck", arpMode: "upDown", arpRate: 1, arpOctaves: 2,
    cutoff: 0.55, reso: 0.3, chorus: 2, variety: 0.75, section: 8, sweep: 0.3, sweepBars: 16, delayMix: 0.25, reverbMix: 0.25,
  } },
];

/** The machine is running when either the drums or the synth is on. */
export const machineOn = (st: DrumState) => !!(st.on || st.synthOn);

/** Bring a drum state saved before a field changed type up to date (bass and arp were on/off switches; toms shared perc's level). */
export function normalizeDrums(o: Partial<DrumState> & Record<string, unknown>): Partial<DrumState> {
  const r = { ...o } as Record<string, unknown>;
  // before the synth had its own switch, "on" sounded both
  if (r.synthOn === undefined && typeof r.on === "boolean") r.synthOn = r.on;
  if (typeof r.bass === "boolean") r.bass = r.bass ? "juno" : "off";
  if (typeof r.arp === "boolean") r.arp = r.arp ? "pulse" : "off";
  if (r.toms === undefined && typeof r.perc === "number") r.toms = r.perc;
  return r as Partial<DrumState>;
}

// ---------------------------------------------------------------- patterns

/**
 * 16 steps a voice: x a hit, X an accent, . a rest. k kick, s snare, c clap,
 * h closed hat, o open hat, t tom, r perc (808 cowbell / 909 rim / robo blip).
 * b is the bass line: x / X the chord's root, o its octave, f its fifth.
 * p is where a stab lands (the "stabs" chord patch).
 *
 * The first three are after the Düsseldorf school of electronic pop: machine-
 * straight, no swing, the bass an octave sequencer. They are new patterns in
 * that manner, not copies of anyone's records.
 */
interface Pattern { label: string; k: string; s?: string; c?: string; h?: string; o?: string; t?: string; r?: string; b: string; p: string; }
export const PATTERNS: Record<string, Pattern> = {
  "robotik":   { label: "Robotik",           k: "X...X...X...X...", s: "....X.......X...", h: "x.x.x.x.x.x.x.x.", t: "..............x.", r: "...x.....x.x....", b: "x.o.x.o.x.o.x.o.", p: "..x...x...x...x." },
  "motorik":   { label: "Motorik",           k: "X.....x.X.....x.", s: "....X.......X...", h: "x.x.x.x.x.x.x.x.", r: "......x.......x.", b: "x.x.o.x.x.x.o.x.", p: "x.......x......." },
  "march":     { label: "Electro march",     k: "X..X..X...X..X..", c: "....X.......X...", h: "x.xxx.xxx.xxx.xx", r: "..x....x..x....x", t: ".......x......x.", b: "X..o..x...X..o..", p: "...x......x....." },
  // minimal techno, after the Detroit/Windsor minimal-acid school: four to the floor, sparse rims and
  // claps, hats off the beat, the space left for an echoing acid line (new patterns, not lifted from records)
  "minimal-acid": { label: "Minimal acid",   k: "X...X...X...X...", c: "............x...", h: "..x...x...x...x.", r: "...x..x.....x..x", b: "x.xx.x.xx.x..xx.", p: "...x......x....." },
  "hypnotic":  { label: "Hypnotic dub",      k: "X...X...X...X...", h: "..x...x...x...x.", o: "..............x.", r: "......x.......x.", c: "....x...........", b: "x......x..x.....", p: "...x.........x.." },
  "rolling":   { label: "Rolling snares",    k: "X...X...X...X...", s: "..x.x.xx..x.x.xx", h: "x.x.x.x.x.x.x.x.", t: "...........x...x", b: "x...x.x.x...x.x.", p: "x..............." },
  "electro":   { label: "Electro",           k: "X......X..X.....", s: "....X.......X...", h: "x.x.x.x.x.x.x.xx", r: "......x.......x.", b: "X......o..x...o.", p: "....x.......x..." },
  "house":     { label: "Four on the floor", k: "X...X...X...X...", c: "....X.......X...", h: "x...x...x...x...", o: "..x...x...x...x.", b: "..x...o...x...o.", p: "..x..x....x..x.." },
  "techno":    { label: "Techno",            k: "X...X...X...X...", c: "....x.......x...", h: "xxxxxxxxxxxxxxxx", o: "..X...X...X...X.", t: "...x.....x....x.", b: "x.xo.xx.x.xo.xf.", p: "...x.......x...." },
  "boom-bap":  { label: "Boom bap",          k: "X.........X.x...", s: "....X.......X...", h: "x.x.x.x.x.x.x.x.", r: "...............x", b: "X.........x.f...", p: "X..........x...." },
  "breaks":    { label: "Breakbeat",         k: "X.X.......XX....", s: "....X..x.x..X..x", h: "x.x.x.x.x.x.x.x.", o: "..............x.", b: "X.x.......xo....", p: "X.....x........." },
  "half-time": { label: "Half-time",         k: "X.........x.....", s: "........X.......", h: "x.x.x.x.x.x.x.x.", r: ".......x......x.", b: "X.........o.....", p: "X.......x......." },
  "trap":      { label: "Trap",              k: "X......X.X......", s: "........X.......", h: "xxxxxxxxxxxxxxxx", o: "..............x.", b: "X......X.X......", p: "X..............." },
  "minimal":   { label: "Minimal",           k: "X...X...X...X...", h: "..x...x...x...x.", r: "..x..x....x..x..", t: ".......x........", b: "...x...o...x..f.", p: "......x.......x." },
};
export const PATTERN_IDS = Object.keys(PATTERNS);

const SCALES: Record<Scale, number[]> = {
  minor: [0, 2, 3, 5, 7, 8, 10],
  dorian: [0, 2, 3, 5, 7, 9, 10],
  major: [0, 2, 4, 5, 7, 9, 11],
  phrygian: [0, 1, 3, 5, 7, 8, 10],
};
/**
 * Four-bar progressions per scale, as scale degrees (0 = the key's own chord).
 * Each one sounds like itself in its mode: the minor ones lean on VI, III and
 * VII; dorian keeps its bright IV; phrygian its half-step bII; and every one
 * comes home, so the four bars loop without a seam.
 */
const PROGRESSIONS: Record<Scale, number[][]> = {
  minor: [[0, 5, 2, 6], [0, 3, 6, 2], [0, 6, 5, 6], [0, 5, 3, 4], [0, 2, 6, 3], [0, 3, 0, 4], [5, 6, 0, 0], [0, 5, 6, 4], [0, 6, 5, 4], [0, 2, 3, 6], [5, 2, 6, 4], [0, 3, 5, 4]],
  dorian: [[0, 3, 0, 3], [0, 6, 3, 0], [0, 3, 6, 4], [0, 1, 3, 6], [0, 3, 4, 3], [0, 4, 3, 0], [0, 6, 0, 3], [0, 2, 3, 0]],
  major: [[0, 4, 5, 3], [0, 5, 3, 4], [3, 0, 4, 5], [0, 3, 0, 4], [0, 2, 3, 4], [5, 3, 0, 4], [0, 5, 1, 4], [0, 3, 5, 4], [0, 2, 1, 4], [3, 4, 2, 5]],
  phrygian: [[0, 1, 0, 6], [0, 1, 6, 0], [0, 6, 5, 1], [0, 2, 1, 0], [0, 1, 2, 1], [0, 6, 1, 0], [0, 3, 1, 0], [0, 5, 6, 1]],
};
export const NOTE_NAMES = ["C", "C♯", "D", "E♭", "E", "F", "F♯", "G", "A♭", "A", "B♭", "B"];

export type Voice = "k" | "s" | "c" | "h" | "o" | "t" | "r";
export interface Hit { v: Voice; vel: number; }
export interface Note {
  part: "bass" | "chord" | "arp" | "lead"; midi: number[]; vel: number; /** in steps */ len: number;
  /** Slide (303-style glide) into this note from that pitch. */
  slide?: number;
  /** Filter cutoff multiplier (the sweep and the acid accents). */
  cut?: number;
}
export interface StepEvents { hits: Hit[]; notes: Note[]; }

/** The step's run time in seconds (swing pushes the off 16ths late). */
export function stepTime(n: number, bpm: number, swing: number): number {
  const sd = 60 / Math.max(1, bpm) / 4;
  return n * sd + (n % 2 === 1 ? Math.max(0, Math.min(0.6, swing)) * sd * 0.66 : 0);
}
export const stepSeconds = (bpm: number) => 60 / Math.max(1, bpm) / 4;

const barRng = (seed: number, bar: number, salt: number) => rng((Math.imul(seed ^ salt, 0x9e3779b1) + Math.imul(bar + 1, 0x85ebca6b)) >>> 0);
const mod = (a: number, n: number) => ((a % n) + n) % n;

/** Scale degree d (may run past 7, or below 0) in the key, as a semitone offset. */
function degree(st: DrumState, d: number): number {
  const sc = SCALES[st.scale] ?? SCALES.minor;
  return sc[mod(d, 7)] + 12 * Math.floor(d / 7);
}
/** Which section a bar is in, and how far in. */
const sectionOf = (st: DrumState, bar: number) => { const L = Math.max(2, Math.round(st.section ?? 8)); return { sec: Math.floor(bar / L), at: mod(bar, L), len: L }; };
const variety = (st: DrumState) => Math.max(0, Math.min(1, st.variety ?? 0.6));
/** The progression for a bar's section: the seed's own, or (with variety) a new one drawn for the section. */
function progression(st: DrumState, seed: number, bar: number): number[] {
  const list = PROGRESSIONS[st.scale] ?? PROGRESSIONS.minor;
  const home = (rng((seed ^ 0x2c1b3c6d) >>> 0)() * list.length) | 0;
  const { sec } = sectionOf(st, bar);
  if (sec === 0) return list[home];
  const R = rng((Math.imul(seed ^ 0x6a09e667, 31) + Math.imul(sec, 0x9e3779b1)) >>> 0);
  // every other section comes home, so the piece keeps a centre
  if (sec % 2 === 0 && R() < 0.6) return list[home];
  return R() < variety(st) ? list[(R() * list.length) | 0] : list[home];
}
/** The chord root (as a scale degree) for bar `bar`. */
function chordDegree(st: DrumState, seed: number, bar: number): number {
  return progression(st, seed, bar)[mod(bar, 4)];
}
/**
 * The chord on degree `root` as pitch classes: root, third, fifth (and the
 * seventh if `seventh`). In minor, the chord on the fifth degree gets a major
 * third when it leads home (the raised leading tone), which is what makes a
 * cadence pull.
 */
function chordPcs(st: DrumState, root: number, next: number, seventh: boolean): number[] {
  const pcs = [0, 2, 4, ...(seventh ? [6] : [])].map((i) => mod(st.key + degree(st, root + i), 12));
  if (st.scale === "minor" && mod(root, 7) === 4 && mod(next, 7) === 0) pcs[1] = mod(pcs[1] + 1, 12);
  return pcs;
}
/** Pitch classes voiced into one octave window [lo, lo + 12): every chord in the same register, so they move by the smallest steps. */
const voice = (pcs: number[], lo: number) => pcs.map((pc) => lo + mod(pc - lo, 12)).sort((a, b) => a - b);

/** Rhythms for the lead: x a new note, - held, . a rest (16 steps). Mostly 8ths and quarters: plain, machine-like. */
const LEAD_RHYTHMS = [
  "x-x-x-x-x---x-x-", "x---x-x-x---x---", "x-x-x---x-x-x---", "x--x--x-x-x-x---", "x-x-xxx-x---x---", "x-------x-x-x-x-", "x-x-x-x-x-x-x---", "x---x---x-x-x-x-",
  // syncopated and 16th-note figures, and ones that start off the beat
  "x--x--x---x-x---", "x-xx-x-x-x--x---", "..x-x-x-x---x---", "x-x-..x-x-x-x---", "xxx-x-x-x---x-x-", "x--x--x--x--x---", "..x-x---x-xxx---", "x---..x-x-x-x---",
];
/** The answer bar's rhythm ends on a long note. */
const ANSWER_RHYTHMS = ["x-x-x-x-x-------", "x---x-x-x-------", "x-x-x---x-------"];
type MotifNote = { at: number; len: number; d: number };
const motifCache = new Map<string, MotifNote[]>();
/**
 * A one-bar motif, as scale degrees RELATIVE to the bar's chord root, so the
 * same shape moves with the harmony (a diatonic sequence). Strong steps (on
 * the beat) land on chord tones; between them it moves by step or a third.
 * `answer` ends on the root with a long note, closing the phrase.
 */
/** Phrase forms over four bars; X is the answer bar that comes home. "." is a bar of rest, "a" is A turned upside down. */
const FORMS = ["AAAX", "ABAX", "AABX", "ABCX", "A.AX", "AaAX", "ABBX", ".AAX"];
function motif(seed: number, idx: number, answer: boolean): MotifNote[] {
  const key = `${seed}:${idx}:${answer}`;
  const hit = motifCache.get(key);
  if (hit) return hit;
  const R = rng((Math.imul(seed ^ 0x51ed270b, 31) + Math.imul(idx + 1, 0x632be5ab) + (answer ? 7 : 0)) >>> 0);
  const rh = answer ? ANSWER_RHYTHMS[(R() * ANSWER_RHYTHMS.length) | 0] : LEAD_RHYTHMS[(R() * LEAD_RHYTHMS.length) | 0];
  const CHORD = [-3, 0, 2, 4, 7, 9];
  const nearestChord = (d: number) => CHORD.reduce((b, c) => (Math.abs(c - d) < Math.abs(b - d) ? c : b), CHORD[0]);
  const notes: MotifNote[] = [];
  let d = [0, 2, 4][(R() * 3) | 0];
  for (let k = 0; k < 16; k++) {
    if (rh[k] !== "x") continue;
    let len = 1;
    while (k + len < 16 && rh[k + len] === "-") len++;
    if (notes.length) {
      const strong = k % 4 === 0;
      const r = R();
      const move = r < 0.35 ? 1 : r < 0.7 ? -1 : r < 0.82 ? 2 : r < 0.94 ? -2 : 0;
      d = Math.max(-3, Math.min(9, d + move));
      if (strong) d = nearestChord(d);
    }
    notes.push({ at: k, len, d });
  }
  if (answer && notes.length) notes[notes.length - 1].d = notes[notes.length - 1].d > 3 ? 7 : 0; // home
  else if (notes.length) notes[notes.length - 1].d = nearestChord(notes[notes.length - 1].d);
  if (motifCache.size > 256) motifCache.clear();
  motifCache.set(key, notes);
  return notes;
}
/** Arpeggio shapes over the chord voiced up an octave (indices into [t0, t1, t2, t0 + 12]). */
const ARP_SHAPES = [[0, 1, 2, 3], [0, 1, 2, 3, 2, 1], [0, 2, 3, 2], [0, 2, 1, 3], [0, 3, 1, 3, 2, 3], [3, 2, 1, 0], [0, 0, 3, 0, 2, 0, 1, 0]];

/** The sweep's cutoff multiplier at step n: a slow sine over `sweepBars` bars, ×/÷ up to about 6 at full depth. */
function sweepAt(st: DrumState, n: number, per: number): number {
  const d = Math.max(0, Math.min(1, st.sweep ?? 0));
  if (d === 0) return 1;
  const period = Math.max(1, st.sweepBars ?? 16) * per;
  // starts closed and opens: the line gathers power, then falls back
  return Math.pow(2, d * 2.6 * -Math.cos((2 * Math.PI * n) / period));
}
const lineCache = new Map<string, string>();
/**
 * The bass line for a section: the pattern's own, with (by variety) steps added
 * and dropped and some roots turned into octaves, fifths, thirds, sevenths or a
 * low fifth. `alt` is the variant for every second bar. Seeded per section, so a
 * section loops (hypnotic) and the next one moves on.
 */
function bassLine(st: DrumState, seed: number, sec: number, src: string, alt: boolean): string {
  const v = variety(st);
  const key = `${seed}:${sec}:${src}:${v}:${alt}`;
  const hit = lineCache.get(key);
  if (hit) return hit;
  const R = rng((Math.imul(seed ^ 0x510e527f, 31) + Math.imul(sec + 1, 0x9e3779b1) + (alt ? 0x1234567 : 0)) >>> 0);
  const amt = sec === 0 && !alt ? v * 0.4 : alt ? v * 0.5 : v;
  const out = src.padEnd(16, ".").slice(0, 16).split("").map((ch, k) => {
    const r = R();
    if (ch === "." ) return k % 2 === 0 && r < amt * 0.14 ? "x" : k % 2 === 1 && r < amt * 0.07 ? "o" : ".";
    if (k !== 0 && r < amt * 0.12) return ".";
    const q = R();
    if (q < amt * 0.45) return ["o", "o", "f", "f", "t", "s", "l"][(R() * 7) | 0];
    return ch;
  }).join("");
  if (lineCache.size > 512) lineCache.clear();
  lineCache.set(key, out);
  return out;
}
type AcidStep = { semi: number; accent: boolean; tie: boolean } | null;
const acidCache = new Map<string, AcidStep[]>();
/**
 * A 303-style line for a section: sixteen steps of notes and rests drawn from
 * the root, its octave, the scale's third, fourth, fifth and seventh, with
 * accents and slides (a tie glides into the next note). The same line repeats
 * every bar of the section, as an acid line does; with variety, the last bar
 * of every four gets a variation.
 */
function acidLine(st: DrumState, seed: number, sec: number, bar: number): AcidStep[] {
  const v = variety(st);
  const turn = mod(bar, 4) === 3 && v > 0.2;
  const key = `${seed}:${sec}:${st.scale}:${turn}:${v}`;
  const hit = acidCache.get(key);
  if (hit) return hit;
  const R = rng((Math.imul(seed ^ 0x9b05688c, 31) + Math.imul(sec + 1, 0x85ebca6b) + (turn ? 0x2545f491 : 0)) >>> 0);
  const sc = SCALES[st.scale] ?? SCALES.minor;
  // the pool, weighted to the root: root, root, octave, fifth, seventh, third, fourth, and the seventh below
  const pool = [0, 0, 0, 12, 12, sc[4], sc[6], sc[2], sc[3], sc[6] - 12];
  const density = 0.55 + R() * 0.3;
  const line: AcidStep[] = [];
  for (let k = 0; k < 16; k++) {
    const on = k === 0 || R() < density;
    line.push(on ? { semi: k === 0 ? 0 : pool[(R() * pool.length) | 0], accent: R() < 0.28, tie: R() < 0.22 } : null);
  }
  if (turn) for (let k = 12; k < 16; k++) if (R() < 0.6) line[k] = { semi: pool[(R() * pool.length) | 0] + (R() < 0.4 ? 12 : 0), accent: R() < 0.5, tie: R() < 0.3 };
  // a tie only slides if a note follows it
  for (let k = 0; k < 16; k++) { const a = line[k]; if (a && a.tie && !line[(k + 1) % 16]) a.tie = false; }
  if (acidCache.size > 256) acidCache.clear();
  acidCache.set(key, line);
  return line;
}

/** What plays on absolute step n, for a bar of `beats` beats. Pure: the same every time. */
export function eventsAt(n: number, st: DrumState, seed: number, beats: number): StepEvents {
  const per = Math.max(1, beats) * 4;
  const bar = Math.floor(n / per), sb = n % per, i = sb % 16;
  const pat = PATTERNS[st.pattern] ?? PATTERNS.robotik;
  const R = barRng(seed, bar, 0x68e31da4);
  // per-bar variation: a few hits added or dropped, a fill over the last beat of some bars
  const vary = Math.max(0, Math.min(1, st.fills));
  const fillBar = vary > 0 && R() < vary * 0.6 && bar > 0 && mod(bar, 4) === 3; // fills close a phrase
  const hits: Hit[] = [];
  const at = (str: string | undefined, j: number) => (str ? str[j % str.length] : ".");
  const lvl: Record<Voice, number> = { k: st.kick, s: st.snare, c: st.snare, h: st.hats, o: st.hats, t: st.toms ?? st.perc, r: st.perc };
  const inFill = fillBar && sb >= per - 4;
  for (const v of ["k", "s", "c", "h", "o", "t", "r"] as Voice[]) {
    const ch = at(pat[v], i);
    // a hash per (bar, step, voice), so a variation is the same each time this bar comes round
    const h = barRng(seed, bar * 997 + sb, v.charCodeAt(0))();
    let on = ch !== ".";
    let vel = ch === "X" ? 1 : 0.7;
    if (on && v !== "k" && h < vary * 0.18) on = false; // dropped
    if (!on && (v === "h" || v === "s") && h > 1 - vary * (v === "h" ? 0.2 : 0.06)) { on = true; vel = 0.35; } // ghost
    if (inFill && (v === "s" || v === "t")) {
      const roll = (sb - (per - 4)) / 3; // a crescendo over the last beat
      const kind = ((bar * 7 + seed) >>> 0) % 3; // 0 a tom roll, 1 a snare roll, 2 the two in turn
      const mine = kind === 0 ? v === "t" : kind === 1 ? v === "s" : (sb % 2 === 0) === (v === "t");
      if (mine) { on = true; vel = 0.45 + 0.5 * roll; } else if (kind === 2) on = false;
    }
    if (inFill && (v === "h" || v === "o") && sb === per - 1) on = false;
    if (on && lvl[v] > 0) hits.push({ v, vel: vel * lvl[v] });
  }
  if (sb === 0 && bar > 0 && mod(bar, 4) === 0 && fillBar === false && vary > 0 && pat.o === undefined && R() < vary) hits.push({ v: "o", vel: 0.7 * st.hats }); // a lift at the top of a phrase

  const notes: Note[] = [];
  const cd = chordDegree(st, seed, bar);
  const nd = chordDegree(st, seed, bar + 1);
  // ---- bass: an acid line (303-style: rests, accents, slides), or the pattern's line varied per section
  if (st.bass && st.bass !== "off") {
    const root = mod(st.key + degree(st, cd), 12);
    const oct = 12 * Math.max(-1, Math.min(1, Math.round(st.bassOct ?? 0)));
    const low = 31 + mod(root - 31, 12) + oct; // G1..F♯2, moved by the octave switch
    const pcs = chordPcs(st, cd, nd, true);
    const { sec } = sectionOf(st, bar);
    if (st.bass === "acid") {
      const line = acidLine(st, seed, sec, bar);
      const a = line[i];
      if (a) {
        const m = low + a.semi;
        const prev = line[(i + 15) % 16];
        notes.push({ part: "bass", midi: [m], vel: (a.accent ? 1 : 0.8) * (st.bassVol ?? 1), len: a.tie ? 1.08 : 0.55, slide: prev && prev.tie ? low + prev.semi : undefined, cut: (a.accent ? 1.7 : 1) * sweepAt(st, n, per) });
      }
    } else {
      const line = bassLine(st, seed, sec, pat.b, mod(bar, 2) === 1);
      const ch = line[i];
      if (ch !== ".") {
        const third = mod(pcs[1] - root, 12), fifth = mod(pcs[2] - root, 12), seventh = mod(pcs[3] - root, 12);
        let m = low + (ch === "o" ? 12 : ch === "f" ? fifth : ch === "t" ? third + 12 : ch === "s" ? seventh : ch === "l" ? fifth - 12 : 0);
        // the bar's last bass note leads to the next chord (a scale step below its root) when the chord changes
        let last = -1;
        for (let j = per - 1; j >= 0; j--) if (line[j % 16] !== ".") { last = j; break; }
        if (sb === last && sb >= per - 4 && mod(nd, 7) !== mod(cd, 7)) {
          const nroot = mod(st.key + degree(st, nd), 12);
          const target = 31 + mod(nroot - 31, 12) + oct;
          const step = degree(st, nd) - degree(st, nd - 1);
          m = target - step;
          if (Math.abs(m - low) > 7) m += m > low ? -12 : 12;
        }
        notes.push({ part: "bass", midi: [m], vel: (ch === "X" ? 1 : 0.85) * (st.bassVol ?? 1), len: st.bass === "808" ? 3 : 1.6, cut: sweepAt(st, n, per) });
      }
    }
  }
  // ---- chords, voiced into one register so each moves by the smallest steps
  const sustained = st.chords === "pad" || st.chords === "strings" || st.chords === "choir";
  if (sustained) {
    if (sb === 0) {
      const v = voice(chordPcs(st, cd, nd, st.chords === "pad"), 55);
      notes.push({ part: "chord", midi: st.chords === "choir" ? v : [v[0] - 12, ...v], vel: 0.7 * (st.chordVol ?? 1), len: per - 0.5 });
    }
  } else if (st.chords === "brass" || st.chords === "organ" || st.chords === "sine" || st.chords === "epiano") {
    // played chords: on the bar, and (seeded) a push before the next one
    if (sb === 0 || (sb === per - 6 && barRng(seed, bar, 0x1f83d9ab)() < 0.6)) {
      const v = voice(chordPcs(st, cd, nd, st.chords === "epiano"), 57);
      notes.push({ part: "chord", midi: v, vel: 0.85 * (st.chordVol ?? 1), len: sb === 0 ? (st.chords === "brass" ? 6 : per - 6.5) : 3 });
    }
  } else if (st.chords === "stabs" || st.chords === "square" || st.chords === "supersaw") {
    if (at(pat.p, i) !== ".") notes.push({ part: "chord", midi: voice(chordPcs(st, cd, nd, false), 60), vel: 0.8 * (st.chordVol ?? 1), len: st.chords === "supersaw" ? 1.5 : 1 });
  }
  // ---- arpeggio: a sequencer pattern over the chord, the shape chosen per eight bars
  if (st.arp && st.arp !== "off") {
    const rate = Math.max(1, Math.round(st.arpRate ?? 1));
    if (sb % rate === 0) {
      const k = sb / rate;
      const t = voice(chordPcs(st, cd, nd, false), 64);
      const oct = Math.max(1, Math.min(3, Math.round(st.arpOctaves ?? 1)));
      const tones: number[] = [];
      for (let o = 0; o < oct; o++) for (const x of t) tones.push(x + 12 * o);
      tones.push(t[0] + 12 * oct);
      const N = tones.length;
      let idx: number;
      switch (st.arpMode ?? "pattern") {
        case "up": idx = k % N; break;
        case "down": idx = N - 1 - (k % N); break;
        case "upDown": { const P = Math.max(1, 2 * N - 2); const q = k % P; idx = q < N ? q : P - q; break; }
        case "random": idx = (barRng(seed, bar * 64 + k, 0x7f4a7c15)() * N) | 0; break;
        default: {
          // a sequencer shape over the chord (and its octaves), chosen per eight bars
          const shape = ARP_SHAPES[(barRng(seed, sectionOf(st, bar).sec, 0x3a8f05c5)() * ARP_SHAPES.length) | 0];
          const sh = shape[k % shape.length];
          idx = sh === 3 ? N - 1 : Math.min(N - 1, sh + 3 * ((Math.floor(k / shape.length)) % oct));
        }
      }
      const quiet = st.melody !== "off" ? 0.6 : 1;
      notes.push({ part: "arp", midi: [tones[idx]], vel: (k % 4 === 0 ? 0.9 : 0.6) * quiet * (st.arpVol ?? 1), len: 0.8 * rate, cut: sweepAt(st, n, per) });
    }
  }
  // ---- lead: a motif carried through a four-bar phrase (A A A B), a new one every eight bars
  if (st.melody !== "off" && st.melody) {
    const ph = mod(bar, 4);
    const { sec } = sectionOf(st, bar);
    // the phrase's form: A A A X when variety is 0 (the motif new each section), otherwise drawn per phrase
    const FR = rng((Math.imul(seed ^ 0x3c6ef372, 31) + Math.imul(Math.floor(bar / 4) + 1, 0x85ebca6b)) >>> 0);
    const form = FR() < variety(st) ? FORMS[(FR() * FORMS.length) | 0] : "AAAX";
    const letter = form[ph];
    const base = sec * 4;
    const notesOf = letter === "." ? [] : letter === "X" ? motif(seed, Math.floor(bar / 4), true)
      : letter === "a" ? motif(seed, base, false).map((x) => ({ ...x, d: -x.d + 4 }))
      : motif(seed, base + (letter === "B" ? 1 : letter === "C" ? 2 : 0), false);
    const mn = notesOf.find((x) => x.at === i);
    if (mn) {
      // fold the whole bar by octaves so it sits around the same height whatever the chord
      const mean = notesOf.reduce((s2, x) => s2 + x.d, 0) / notesOf.length + cd;
      const fold = Math.round((2 - mean) / 7) * 7; // centred about a third above the tonic, over the chords (about A4–A5 in A)
      const d = cd + mn.d + fold;
      let m = 72 + st.key - (st.key > 4 ? 12 : 0) + degree(st, d);
      // the melody follows the chord's raised leading tone at a minor cadence, or it would grind against it
      const pcs = chordPcs(st, cd, nd, false);
      const natural = chordPcs(st, cd, cd, false); // the same chord, not leading anywhere: unraised
      for (let q = 0; q < 3; q++) if (pcs[q] !== natural[q] && mod(m, 12) === natural[q]) m += 1;
      // on the beat, a chord tone, always; and a held note never rubs a semitone against the chord
      const rubs = pcs.some((pc) => mod(m - pc, 12) === 1 || mod(m - pc, 12) === 11);
      if ((mn.at % 4 === 0 || (mn.len >= 3 && rubs)) && !pcs.includes(mod(m, 12))) {
        let best = m, bd = 99;
        for (const pc of pcs) for (const c of [m - 12, m, m + 12].map((x) => x - mod(x, 12) + pc)) if (Math.abs(c - m) < bd) { bd = Math.abs(c - m); best = c; }
        m = best;
      }
      // keep it singable: out of the chords' register, under the shrill top
      while (m > 86) m -= 12;
      while (m < 62) m += 12;
      notes.push({ part: "lead", midi: [m], vel: (mn.at % 4 === 0 ? 0.95 : 0.8) * (st.leadVol ?? 1), len: Math.min(mn.len, per - sb) - 0.15, cut: sweepAt(st, n, per) });
    }
  }
  return { hits, notes };
}

/** How much a kick is ringing at run time t (0..1), for the pump: the envelope of the last kick. */
export function kickLevel(t: number, st: DrumState, seed: number, bpm: number, beats: number): number {
  t -= (st.sync || 0) / 1000; // the pump moves with the sound
  if (!st.on || st.pump <= 0 || st.kick <= 0 || t < 0) return 0;
  const n0 = Math.floor(t / stepSeconds(bpm)) + 1;
  for (let n = n0; n >= Math.max(0, n0 - 16); n--) {
    const tn = stepTime(n, bpm, st.swing);
    if (tn > t) continue;
    const k = eventsAt(n, st, seed, beats).hits.find((h) => h.v === "k");
    if (k) return k.vel / Math.max(0.01, st.kick) * Math.exp(-(t - tn) / 0.14);
  }
  return 0;
}

// ---------------------------------------------------------------- voices

const noiseCache = new WeakMap<BaseAudioContext, AudioBuffer>();
/** White noise, seeded, so live and offline hear the same hiss. */
function noise(ctx: BaseAudioContext): AudioBuffer {
  let b = noiseCache.get(ctx);
  if (b) return b;
  b = ctx.createBuffer(1, Math.floor(ctx.sampleRate * 1.5), ctx.sampleRate);
  const d = b.getChannelData(0), R = rng(0x808909);
  for (let i = 0; i < d.length; i++) d[i] = R() * 2 - 1;
  noiseCache.set(ctx, b);
  return b;
}
const MIDI = (m: number) => 440 * Math.pow(2, (m - 69) / 12);

/** An exponential decay from `peak` at t to silence over `dur`, on a fresh gain. */
function env(ctx: BaseAudioContext, out: AudioNode, t: number, peak: number, dur: number, attack = 0.001): GainNode {
  const g = ctx.createGain();
  g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(Math.max(0.0002, peak), t + attack);
  g.gain.exponentialRampToValueAtTime(0.0001, t + attack + dur);
  g.connect(out);
  return g;
}
function osc(ctx: BaseAudioContext, type: OscillatorType, f: number, t: number, stop: number, to: AudioNode): OscillatorNode {
  const o = ctx.createOscillator();
  o.type = type; o.frequency.setValueAtTime(f, t);
  o.connect(to); o.start(t); o.stop(stop);
  return o;
}
function noiseSrc(ctx: BaseAudioContext, t: number, dur: number, to: AudioNode, offset = 0) {
  const s = ctx.createBufferSource();
  s.buffer = noise(ctx);
  s.connect(to);
  s.start(t, offset % 1.0, dur);
}
/**
 * A biquad whose parameters are worked out once per 128-sample block (k-rate)
 * rather than for every sample. An automated cutoff at a-rate makes the
 * browser recompute the filter 48,000 times a second per voice, which is most
 * of what made the live music break up on a slower machine; at k-rate it is
 * 375 times, steps of 2.7 ms, well inside the shortest envelope here (17 ms).
 */
function biquad(ctx: BaseAudioContext): BiquadFilterNode {
  const b = ctx.createBiquadFilter();
  try { for (const p of [b.frequency, b.Q, b.detune, b.gain]) p.automationRate = "k-rate"; } catch { /* a browser without automationRate */ }
  return b;
}
function filter(ctx: BaseAudioContext, type: BiquadFilterType, f: number, q: number, to: AudioNode): BiquadFilterNode {
  const b = biquad(ctx);
  b.type = type; b.frequency.value = f; b.Q.value = q;
  b.connect(to);
  return b;
}
const METAL = [205.3, 304.4, 369.6, 522.7, 540, 800];

/** A two-stage envelope, as on the 808's cowbell and claves: a fast fall to `mid`, then a slower tail. */
function env2(ctx: BaseAudioContext, out: AudioNode, t: number, peak: number, fast: number, mid: number, slow: number): GainNode {
  const g = ctx.createGain();
  g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(Math.max(0.0002, peak), t + 0.0008);
  g.gain.exponentialRampToValueAtTime(Math.max(0.0002, peak * mid), t + fast);
  g.gain.exponentialRampToValueAtTime(0.0001, t + fast + slow);
  g.connect(out);
  return g;
}

/** The perc voices you can swap in for the kit's own (808 circuits unless named). */
function percVoice(ctx: BaseAudioContext, out: AudioNode, sound: PercSound, t: number, vel: number, n: number) {
  const off = (n * 0.137) % 1;
  switch (sound) {
    case "cowbell": {
      // two square oscillators at 540 and 800 Hz, a band-pass, and the two-stage decay
      const g = env2(ctx, out, t, vel * 0.42, 0.012, 0.35, 0.3);
      const bp = filter(ctx, "bandpass", 2640, 1.1, g);
      osc(ctx, "square", 540, t, t + 0.4, bp); osc(ctx, "square", 800, t, t + 0.4, bp);
      break;
    }
    case "rim": {
      // a bridged-T pinged hard: 455 Hz and 1667 Hz, ten milliseconds, through a high-pass
      const g = env(ctx, out, t, vel * 0.55, 0.012);
      const hp = filter(ctx, "highpass", 480, 0.7, g);
      osc(ctx, "sine", 455, t, t + 0.03, hp); osc(ctx, "sine", 1667, t, t + 0.03, hp);
      break;
    }
    case "clave": {
      // one resonator near 2.5 kHz, a short woody ring
      const g = env(ctx, out, t, vel * 0.7, 0.028);
      osc(ctx, "sine", 2490, t, t + 0.05, g);
      break;
    }
    case "conga": {
      // the 808's conga: a resonator with a small pitch fall; alternates high and mid along the bar
      const f = (n % 4) < 2 ? 370 : 250;
      const g = env(ctx, out, t, vel * 0.55, 0.18);
      const o = osc(ctx, "sine", f * 1.08, t, t + 0.25, g);
      o.frequency.exponentialRampToValueAtTime(f, t + 0.02);
      break;
    }
    case "shaker": {
      // maracas: a short swell of very high noise
      const g = ctx.createGain();
      g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vel * 0.45, t + 0.008); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.05);
      g.connect(out);
      noiseSrc(ctx, t, 0.07, filter(ctx, "highpass", 5500, 0.7, g), off);
      break;
    }
    default: {
      const g = env(ctx, out, t, vel * 0.3, 0.07);
      osc(ctx, "sine", 1568, t, t + 0.1, g); osc(ctx, "triangle", 2349, t, t + 0.1, g);
    }
  }
}

function hit(ctx: BaseAudioContext, out: AudioNode, kit: Kit, v: Voice, t: number, vel: number, chokeHats: GainNode[], n: number, percSound: PercSound = "kit") {
  if (v === "r" && percSound && percSound !== "kit") { percVoice(ctx, out, percSound, t, vel, n); return; }
  if (kit === "robo") { robo(ctx, out, v, t, vel, chokeHats); return; }
  const is9 = kit === "909";
  const off = (n * 0.137) % 1; // where in the noise buffer, deterministic per step
  switch (v) {
    case "k": {
      if (is9) {
        // 909: the oscillator swept hard from about 250 Hz to 55 Hz, a short noise attack and a click
        const g = ctx.createGain();
        g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vel, t + 0.001);
        g.gain.setTargetAtTime(0.0001, t + 0.004, 0.11);
        g.connect(out);
        const o = osc(ctx, "sine", 250, t, t + 0.8, g);
        o.frequency.exponentialRampToValueAtTime(110, t + 0.008);
        o.frequency.exponentialRampToValueAtTime(54, t + 0.06);
        const c = env(ctx, out, t, vel * 0.32, 0.012);
        noiseSrc(ctx, t, 0.02, filter(ctx, "lowpass", 5000, 0.7, c), off);
        const k = env(ctx, out, t, vel * 0.25, 0.004);
        osc(ctx, "square", 1800, t, t + 0.008, k);
      } else {
        // 808: the bridged-T rung by the trigger: a sine near 56 Hz, a little sharp at first, and a long tail
        const g = ctx.createGain();
        g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vel, t + 0.0015);
        g.gain.setTargetAtTime(0.0001, t + 0.006, 0.2);
        g.connect(out);
        const o = osc(ctx, "sine", 84, t, t + 1.6, g);
        o.frequency.exponentialRampToValueAtTime(56, t + 0.03);
        o.frequency.exponentialRampToValueAtTime(52, t + 0.4);
        const c = env(ctx, out, t, vel * 0.18, 0.004);
        osc(ctx, "square", 1100, t, t + 0.008, filter(ctx, "lowpass", 2200, 0.7, c));
      }
      break;
    }
    case "s": {
      if (is9) {
        // 909: two oscillators bent down at the start, and lots of noise, low-passed, with a high-pass "snappy"
        const tone = env(ctx, out, t, vel * 0.45, 0.1);
        const a = osc(ctx, "triangle", 230, t, t + 0.2, tone), b = osc(ctx, "triangle", 400, t, t + 0.2, tone);
        a.frequency.exponentialRampToValueAtTime(185, t + 0.03); b.frequency.exponentialRampToValueAtTime(335, t + 0.03);
        const nz = env(ctx, out, t, vel * 0.62, 0.24);
        noiseSrc(ctx, t, 0.3, filter(ctx, "highpass", 1000, 0.6, filter(ctx, "lowpass", 7600, 0.6, nz)), off);
      } else {
        // 808: two resonators near 238 and 476 Hz (the "tone"), and white noise high-passed (the "snappy")
        const lo = env(ctx, out, t, vel * 0.42, 0.11), hi = env(ctx, out, t, vel * 0.26, 0.07);
        osc(ctx, "sine", 238, t, t + 0.2, lo); osc(ctx, "sine", 476, t, t + 0.15, hi);
        const nz = env(ctx, out, t, vel * 0.42, 0.17);
        noiseSrc(ctx, t, 0.25, filter(ctx, "highpass", 1800, 0.7, filter(ctx, "lowpass", 9000, 0.6, nz)), off);
      }
      break;
    }
    case "c": {
      // the clap: noise through a band-pass, retriggered three times about 10 ms apart, then a reverberant tail
      const bp = filter(ctx, "bandpass", is9 ? 1250 : 1050, 1.6, out);
      for (let j = 0; j < 3; j++) { const g = env(ctx, bp, t + j * 0.0105, vel * 0.95, 0.009); noiseSrc(ctx, t + j * 0.0105, 0.02, g, off + j * 0.1); }
      const tail = env(ctx, bp, t + 0.032, vel * 0.8, is9 ? 0.22 : 0.18);
      noiseSrc(ctx, t + 0.032, 0.32, tail, off + 0.4);
      break;
    }
    case "h":
    case "o": {
      const open = v === "o";
      const dur = open ? (is9 ? 0.48 : 0.42) : (is9 ? 0.05 : 0.048);
      // a closed hat chokes a ringing open one, as on the machines
      if (!open) for (const g of chokeHats.splice(0)) { g.gain.cancelScheduledValues(t); g.gain.setTargetAtTime(0.0001, t, 0.008); }
      const g = env(ctx, out, t, vel * (is9 ? 0.32 : 0.4), dur);
      if (open) chokeHats.push(g);
      const hp = filter(ctx, "highpass", is9 ? 7800 : 6800, 0.7, g);
      if (is9) {
        // the 909's hats were 6-bit samples: here metal and noise, brighter and harder than the 808's
        noiseSrc(ctx, t, dur + 0.05, hp, off);
        const m = ctx.createGain(); m.gain.value = 0.3; m.connect(hp);
        for (const f of METAL) osc(ctx, "square", f * 1.47, t, t + dur + 0.05, m);
      } else {
        // the 808's six square oscillators through its two band-passes (3.44 kHz and 7.1 kHz), then the high-pass
        const m = ctx.createGain(); m.gain.value = 0.55;
        const b1 = filter(ctx, "bandpass", 3440, 1.5, hp), b2 = filter(ctx, "bandpass", 7100, 1.5, hp);
        m.connect(b1); m.connect(b2);
        for (const f of METAL) osc(ctx, "square", f, t, t + dur + 0.05, m);
      }
      break;
    }
    case "t": {
      // toms: a resonator with a pitch fall and a breath of noise; low, mid and high, falling along the bar like a fill
      const which = 2 - Math.min(2, Math.floor(((n % 16) / 16) * 3));
      const f = (is9 ? [100, 150, 210] : [90, 128, 180])[which];
      const g = env(ctx, out, t, vel * 0.7, is9 ? 0.32 : 0.42);
      const o = osc(ctx, "sine", f * (is9 ? 1.6 : 1.2), t, t + 0.55, g);
      o.frequency.exponentialRampToValueAtTime(f, t + (is9 ? 0.05 : 0.03));
      const nz = env(ctx, out, t, vel * (is9 ? 0.14 : 0.06), is9 ? 0.08 : 0.12);
      noiseSrc(ctx, t, 0.15, filter(ctx, "lowpass", is9 ? 3000 : 1600, 0.7, nz), off);
      break;
    }
    case "r": {
      // the kit's own perc: the 909 rim shot, the 808 cowbell
      percVoice(ctx, out, is9 ? "rim" : "cowbell", t, vel, n);
      break;
    }
  }
}

/**
 * The robo kit: the dry, exact sound of early electronic pop's home-made drum
 * machines. A short sine kick, a gated burst of bright noise for the snare,
 * tiny ticks for hats, falling "zaps" for toms and a pitched blip for perc.
 * Nothing rings: the space comes from the effects, not the drums.
 */
function robo(ctx: BaseAudioContext, out: AudioNode, v: Voice, t: number, vel: number, chokeHats: GainNode[]) {
  const off = (t * 7.31) % 1;
  switch (v) {
    case "k": {
      const g = env(ctx, out, t, vel, 0.22);
      const o = osc(ctx, "sine", 160, t, t + 0.3, g);
      o.frequency.exponentialRampToValueAtTime(48, t + 0.045);
      const c = env(ctx, out, t, vel * 0.18, 0.006);
      osc(ctx, "square", 1200, t, t + 0.01, c);
      break;
    }
    case "s":
    case "c": {
      // a gated noise burst: full level, then shut (the gate is what makes it sound built, not played)
      const g = ctx.createGain();
      g.gain.setValueAtTime(0.0001, t);
      g.gain.linearRampToValueAtTime(vel * (v === "s" ? 0.55 : 0.45), t + 0.001);
      g.gain.setValueAtTime(vel * (v === "s" ? 0.5 : 0.4), t + (v === "s" ? 0.07 : 0.05));
      g.gain.exponentialRampToValueAtTime(0.0001, t + (v === "s" ? 0.1 : 0.075));
      g.connect(out);
      noiseSrc(ctx, t, 0.15, filter(ctx, "bandpass", v === "s" ? 2600 : 1500, 0.9, g), off);
      if (v === "s") { const b = env(ctx, out, t, vel * 0.25, 0.04); osc(ctx, "sine", 240, t, t + 0.06, b); }
      break;
    }
    case "h":
    case "o": {
      const open = v === "o";
      if (!open) for (const g of chokeHats.splice(0)) { g.gain.cancelScheduledValues(t); g.gain.setTargetAtTime(0.0001, t, 0.006); }
      const g = env(ctx, out, t, vel * 0.3, open ? 0.16 : 0.022);
      if (open) chokeHats.push(g);
      noiseSrc(ctx, t, open ? 0.2 : 0.04, filter(ctx, "highpass", 9000, 0.7, g), off);
      break;
    }
    case "t": {
      // the zap: a sine falling fast from high to low
      const g = env(ctx, out, t, vel * 0.55, 0.18);
      const o = osc(ctx, "sine", 1100, t, t + 0.22, g);
      o.frequency.exponentialRampToValueAtTime(110, t + 0.15);
      break;
    }
    case "r": {
      // a blip: two sines a fifth apart, very short
      const g = env(ctx, out, t, vel * 0.3, 0.07);
      osc(ctx, "sine", 1568, t, t + 0.1, g); osc(ctx, "triangle", 2349, t, t + 0.1, g);
      break;
    }
  }
}

/**
 * One synth voice. Each patch is a list of oscillators, an amp ADSR, a
 * low-pass with its own envelope (four-pole on the Juno patches, as the
 * IR3109 was), and optionally FM, vowel formants or vibrato.
 *  - Juno patches: the DCO's saw, a pulse with PWM (made the way an analogue
 *    PWM sounds: a saw minus a delayed copy of itself, the delay swept by a
 *    slow LFO), and the sub-octave square.
 *  - "choir": the oscillators through three vowel formants, a vocoder's colour.
 *  - FM patches (epiano, bell, fm): a sine carrier, a sine modulator whose
 *    depth decays, as on a DX-style electric piano.
 *  - organ: drawbar sines (16', 8', 4', 2 2/3') with a key click.
 *  - acid: one saw into a resonant four-pole, a fast filter envelope, accents.
 */
type OscSpec = { type: OscillatorType | "pwm"; gain: number; mul?: number; cents?: number };
type Patch = {
  a: number; d: number; s: number; r: number;
  fenv: number; fdec: number; cut: number; gain: number;
  osc: OscSpec[];
  pole4?: boolean; vib?: number; formant?: boolean; reso?: number;
  fm?: { ratio: number; index: number; decay: number; tine?: number };
  click?: number; pitchDrop?: number;
};
const P = (o: Partial<Patch> & { osc: OscSpec[] }): Patch => ({ a: 0.005, d: 0.3, s: 0.7, r: 0.15, fenv: 1, fdec: 0.2, cut: 1, gain: 0.12, ...o });
const PATCHES: Record<string, Patch> = {
  // ---- bass
  "bass:juno": P({ a: 0.003, d: 0.2, s: 0.45, r: 0.06, fenv: 3.0, fdec: 0.14, cut: 0.6, gain: 0.65, pole4: true, osc: [{ type: "sawtooth", gain: 0.25 }, { type: "pwm", gain: 0.3 }, { type: "square", gain: 0.27, mul: 0.5 }] }),
  "bass:sub": P({ a: 0.004, d: 0.4, s: 0.85, r: 0.08, fenv: 0, cut: 4, gain: 0.62, osc: [{ type: "sine", gain: 1 }, { type: "triangle", gain: 0.12, mul: 2 }] }),
  "bass:acid": P({ a: 0.002, d: 0.18, s: 0.25, r: 0.05, fenv: 6, fdec: 0.16, cut: 0.35, gain: 0.63, pole4: true, reso: 0.75, osc: [{ type: "sawtooth", gain: 0.6 }] }),
  "bass:square": P({ a: 0.003, d: 0.2, s: 0.6, r: 0.06, fenv: 2, fdec: 0.12, cut: 0.7, gain: 0.8, osc: [{ type: "square", gain: 0.45 }] }),
  "bass:reese": P({ a: 0.01, d: 0.3, s: 0.8, r: 0.1, fenv: 0.6, fdec: 0.3, cut: 0.7, gain: 0.588, pole4: true, osc: [{ type: "sawtooth", gain: 0.3, cents: -14 }, { type: "sawtooth", gain: 0.3, cents: 14 }, { type: "sine", gain: 0.4, mul: 0.5 }] }),
  "bass:fm": P({ a: 0.002, d: 0.25, s: 0.5, r: 0.07, fenv: 0, cut: 6, gain: 0.5, fm: { ratio: 1, index: 2.2, decay: 0.12 }, osc: [] }),
  "bass:808": P({ a: 0.002, d: 0.9, s: 0.6, r: 0.25, fenv: 0, cut: 6, gain: 0.7, pitchDrop: 1.6, osc: [{ type: "sine", gain: 1 }, { type: "triangle", gain: 0.08, mul: 2 }] }),
  // ---- chords
  "chord:pad": P({ a: 0.6, d: 1.2, s: 0.8, r: 1.4, fenv: 0.6, fdec: 2.0, cut: 1.2, gain: 0.187, pole4: true, osc: [{ type: "sawtooth", gain: 0.3 }, { type: "pwm", gain: 0.25 }, { type: "square", gain: 0.09, mul: 0.5 }] }),
  "chord:strings": P({ a: 0.35, d: 0.8, s: 0.9, r: 0.9, fenv: 0.3, fdec: 1.0, cut: 1.6, gain: 0.198, pole4: true, osc: [{ type: "sawtooth", gain: 0.5 }, { type: "pwm", gain: 0.15 }] }),
  "chord:choir": P({ a: 0.28, d: 0.6, s: 0.9, r: 0.7, fenv: 0, fdec: 1, cut: 3, gain: 0.5, vib: 6, formant: true, osc: [{ type: "sawtooth", gain: 0.5 }, { type: "square", gain: 0.24 }] }),
  "chord:brass": P({ a: 0.06, d: 0.35, s: 0.7, r: 0.25, fenv: 2.5, fdec: 0.3, cut: 0.9, gain: 0.234, pole4: true, osc: [{ type: "sawtooth", gain: 0.5 }, { type: "pwm", gain: 0.1 }, { type: "square", gain: 0.13, mul: 0.5 }] }),
  "chord:stabs": P({ a: 0.002, d: 0.16, s: 0.15, r: 0.12, fenv: 3.5, fdec: 0.12, cut: 1.1, gain: 0.33, pole4: true, osc: [{ type: "sawtooth", gain: 0.4 }, { type: "pwm", gain: 0.25 }, { type: "square", gain: 0.09, mul: 0.5 }] }),
  "chord:sine": P({ a: 0.02, d: 0.6, s: 0.8, r: 0.6, fenv: 0, cut: 8, gain: 0.16, osc: [{ type: "sine", gain: 1 }] }),
  "chord:organ": P({ a: 0.004, d: 0.1, s: 1, r: 0.06, fenv: 0, cut: 6, gain: 0.07, click: 0.25, osc: [{ type: "sine", gain: 0.6, mul: 0.5 }, { type: "sine", gain: 1 }, { type: "sine", gain: 0.6, mul: 2 }, { type: "sine", gain: 0.35, mul: 3 }] }),
  "chord:epiano": P({ a: 0.002, d: 1.4, s: 0.25, r: 0.4, fenv: 0, cut: 8, gain: 0.14, fm: { ratio: 1, index: 1.6, decay: 0.6, tine: 0.1 }, osc: [] }),
  "chord:square": P({ a: 0.003, d: 0.2, s: 0.3, r: 0.1, fenv: 1.5, fdec: 0.15, cut: 1.2, gain: 0.3, osc: [{ type: "square", gain: 0.5 }] }),
  "chord:supersaw": P({ a: 0.004, d: 0.3, s: 0.5, r: 0.2, fenv: 1.2, fdec: 0.2, cut: 1.4, gain: 0.245, osc: [-24, -10, 0, 10, 24].map((c) => ({ type: "sawtooth" as const, gain: 0.25, cents: c })) }),
  // ---- leads
  "lead:whistle": P({ a: 0.035, d: 0.4, s: 0.85, r: 0.15, fenv: 0, cut: 4, gain: 0.2, vib: 22, osc: [{ type: "sine", gain: 1 }, { type: "triangle", gain: 0.12, mul: 2 }] }),
  "lead:pulse": P({ a: 0.008, d: 0.3, s: 0.75, r: 0.12, fenv: 1.2, fdec: 0.2, cut: 1.5, gain: 0.286, vib: 14, osc: [{ type: "pwm", gain: 0.45 }] }),
  "lead:saw": P({ a: 0.01, d: 0.3, s: 0.75, r: 0.12, fenv: 1.5, fdec: 0.2, cut: 1.2, gain: 0.3, vib: 14, osc: [{ type: "sawtooth", gain: 0.5 }] }),
  "lead:sine": P({ a: 0.01, d: 0.3, s: 0.85, r: 0.15, fenv: 0, cut: 8, gain: 0.22, vib: 16, osc: [{ type: "sine", gain: 1 }] }),
  "lead:square": P({ a: 0.006, d: 0.3, s: 0.75, r: 0.1, fenv: 1, fdec: 0.2, cut: 1.4, gain: 0.252, vib: 14, osc: [{ type: "square", gain: 0.5 }] }),
  "lead:triangle": P({ a: 0.01, d: 0.3, s: 0.85, r: 0.12, fenv: 0, cut: 6, gain: 0.2, vib: 16, osc: [{ type: "triangle", gain: 1 }] }),
  "lead:fm": P({ a: 0.002, d: 0.8, s: 0.35, r: 0.3, fenv: 0, cut: 8, gain: 0.16, fm: { ratio: 3.5, index: 3, decay: 0.5 }, osc: [] }),
  "lead:organ": P({ a: 0.004, d: 0.1, s: 1, r: 0.06, fenv: 0, cut: 6, gain: 0.104, click: 0.25, vib: 10, osc: [{ type: "sine", gain: 1 }, { type: "sine", gain: 0.7, mul: 2 }, { type: "sine", gain: 0.45, mul: 4 }] }),
  // ---- arpeggio
  "arp:pulse": P({ a: 0.002, d: 0.12, s: 0.15, r: 0.08, fenv: 2.6, fdec: 0.08, cut: 1.2, gain: 0.286, osc: [{ type: "pwm", gain: 0.45 }] }),
  "arp:saw": P({ a: 0.002, d: 0.12, s: 0.15, r: 0.08, fenv: 2.6, fdec: 0.08, cut: 1.1, gain: 0.3, osc: [{ type: "sawtooth", gain: 0.5 }] }),
  "arp:sine": P({ a: 0.002, d: 0.18, s: 0.2, r: 0.1, fenv: 0, cut: 8, gain: 0.22, osc: [{ type: "sine", gain: 1 }] }),
  "arp:square": P({ a: 0.002, d: 0.12, s: 0.15, r: 0.08, fenv: 2, fdec: 0.08, cut: 1.2, gain: 0.252, osc: [{ type: "square", gain: 0.5 }] }),
  "arp:pluck": P({ a: 0.001, d: 0.09, s: 0.0, r: 0.08, fenv: 5, fdec: 0.05, cut: 0.6, gain: 0.352, pole4: true, osc: [{ type: "sawtooth", gain: 0.4 }, { type: "square", gain: 0.2, mul: 2 }] }),
  "arp:bell": P({ a: 0.001, d: 0.9, s: 0.0, r: 0.5, fenv: 0, cut: 8, gain: 0.12, fm: { ratio: 3.5, index: 4, decay: 0.35 }, osc: [] }),
};
function patchFor(part: Note["part"], st: DrumState): Patch {
  const name = part === "chord" ? `chord:${st.chords}` : part === "lead" ? `lead:${st.melody}` : part === "bass" ? `bass:${st.bass}` : `arp:${st.arp}`;
  return PATCHES[name] ?? PATCHES[part === "bass" ? "bass:juno" : part === "arp" ? "arp:pulse" : part === "lead" ? "lead:sine" : "chord:pad"];
}
/** A pulse with pulse-width modulation: a saw minus a copy of itself delayed by width / f, the delay swept by an LFO. */
function pwm(ctx: BaseAudioContext, f: number, t: number, stop: number, to: AudioNode): OscillatorNode {
  const o = osc(ctx, "sawtooth", f, t, stop, to);
  const d = ctx.createDelay(0.1);
  const base = 0.5 / f;
  d.delayTime.value = base;
  const inv = ctx.createGain(); inv.gain.value = -1;
  o.connect(d); d.connect(inv); inv.connect(to);
  const lfo = ctx.createOscillator(); lfo.type = "triangle"; lfo.frequency.value = 0.7;
  const depth = ctx.createGain(); depth.gain.value = base * 0.35; // width swings about 0.33..0.67
  lfo.connect(depth); depth.connect(d.delayTime);
  lfo.start(t); lfo.stop(stop);
  return o;
}

function juno(ctx: BaseAudioContext, out: AudioNode, part: Note["part"], midi: number, t: number, len: number, vel: number, st: DrumState, slide?: number, cutMul = 1) {
  const f = MIDI(midi);
  const sh = patchFor(part, st);
  const reso = 0.7 + Math.max(sh.reso ?? 0, Math.max(0, Math.min(1, st.reso))) * 13;
  const cut = 120 * Math.pow(2, Math.max(0, Math.min(1, st.cutoff)) * 7) * cutMul; // 120 Hz .. 15 kHz, times the sweep
  const end = t + Math.max(0.03, len);
  const amp = ctx.createGain();
  // acid: an accent (the loud steps) opens the filter further and hits harder, as on a 303
  const accent = part === "bass" && st.bass === "acid" && vel > 0.95 ? 1.6 : 1;
  const peak = sh.gain * vel * accent;
  amp.gain.setValueAtTime(0.0001, t);
  amp.gain.linearRampToValueAtTime(peak, t + sh.a);
  amp.gain.setTargetAtTime(Math.max(0.0001, peak * sh.s), t + sh.a, sh.d / 3);
  amp.gain.setTargetAtTime(0.0001, end, sh.r / 4);
  amp.connect(out);
  // the tone: a low-pass (two in series for four poles), or three vowel formants in parallel
  let into: AudioNode;
  if (sh.formant) {
    const sum = ctx.createGain(); sum.connect(amp);
    const F = [[800, 580, 1], [1150, 900, 0.6], [2900, 2600, 0.25]];
    const mix = ctx.createGain();
    for (const [a0, a1, g] of F) {
      const bp = biquad(ctx); bp.type = "bandpass"; bp.Q.value = 7;
      bp.frequency.setValueAtTime(a0, t); bp.frequency.linearRampToValueAtTime(a1, end);
      const gg = ctx.createGain(); gg.gain.value = g * 2.2;
      mix.connect(bp); bp.connect(gg); gg.connect(sum);
    }
    const lp = biquad(ctx); lp.type = "lowpass"; lp.frequency.value = Math.min(16000, cut * sh.cut); lp.connect(mix);
    into = lp;
  } else {
    const base = Math.min(16000, cut * sh.cut);
    const top = Math.min(18000, base * (1 + sh.fenv * accent));
    const mk = (q: number, to: AudioNode) => {
      const lp = biquad(ctx); lp.type = "lowpass"; lp.Q.value = q;
      lp.frequency.setValueAtTime(top, t);
      lp.frequency.setTargetAtTime(base, t + 0.002, sh.fdec / 3);
      lp.connect(to);
      return lp;
    };
    const q = part === "lead" ? Math.min(reso, 4) : reso;
    into = sh.pole4 ? mk(0.6, mk(q, amp)) : mk(q, amp);
  }
  const stop = end + sh.r * 1.5 + 0.05;
  const oscs: OscillatorNode[] = [];
  for (const o of sh.osc) {
    const g = ctx.createGain(); g.gain.value = o.gain; g.connect(into);
    const fo = f * (o.mul ?? 1);
    const node = o.type === "pwm" ? pwm(ctx, fo, t, stop, g) : osc(ctx, o.type, fo, t, stop, g);
    if (o.cents) node.detune.value = o.cents;
    if (sh.pitchDrop) { node.frequency.setValueAtTime(fo * sh.pitchDrop, t); node.frequency.exponentialRampToValueAtTime(fo, t + 0.06); }
    // a 303 slide: start at the last note's pitch and glide (a fixed ~60 ms, as the 303's was)
    if (slide !== undefined) { const from = MIDI(slide) * (o.mul ?? 1); node.frequency.setValueAtTime(from, t); node.frequency.setTargetAtTime(fo, t, 0.02); }
    oscs.push(node);
  }
  if (sh.fm) {
    // a sine carrier; a sine modulator at `ratio`, its depth (in Hz) falling from index × f
    const g = ctx.createGain(); g.gain.value = 1; g.connect(into);
    const car = osc(ctx, "sine", f, t, stop, g);
    const mod = ctx.createOscillator(); mod.frequency.value = f * sh.fm.ratio;
    const idx = ctx.createGain();
    idx.gain.setValueAtTime(f * sh.fm.index * (0.6 + 0.4 * vel), t);
    idx.gain.setTargetAtTime(f * sh.fm.index * 0.15, t, sh.fm.decay / 3);
    mod.connect(idx); idx.connect(car.frequency);
    mod.start(t); mod.stop(stop);
    oscs.push(car);
    if (sh.fm.tine) {
      // the electric piano's tine: a quiet, fast-fading partial high up
      const tg = env(ctx, into, t, sh.fm.tine * vel, 0.25);
      osc(ctx, "sine", f * 14, t, t + 0.3, tg);
    }
  }
  if (sh.click) { const c = env(ctx, into, t, sh.click * vel, 0.006); noiseSrc(ctx, t, 0.01, filter(ctx, "bandpass", 2500, 0.8, c), (midi * 0.0137) % 1); }
  // delayed vibrato: none on short notes, easing in on held ones (in cents)
  if (sh.vib && len > 0.25) {
    const lfo = ctx.createOscillator(); lfo.frequency.value = 5.4;
    const depth = ctx.createGain();
    depth.gain.setValueAtTime(0, t);
    depth.gain.setValueAtTime(0, t + 0.18);
    depth.gain.linearRampToValueAtTime(sh.vib, t + 0.5);
    lfo.connect(depth);
    for (const o of oscs) depth.connect(o.detune);
    lfo.start(t); lfo.stop(stop);
  }
  // let go of the voice as soon as it has stopped: a finished voice otherwise
  // stays wired into the graph until the page's garbage collector gets to it,
  // which a busy page (the simulation) can put off for a long time
  const last = oscs[0];
  if (last) last.onended = () => amp.disconnect();
}

/**
 * A generated room: stereo noise under an exponential decay that reaches -60 dB
 * at `seconds`, getting darker as it fades (a one-pole low-pass that closes
 * over the tail), with a few early reflections. Seeded, so every render has the
 * same room.
 */
function room(ctx: BaseAudioContext, seconds: number): AudioBuffer {
  const sr = ctx.sampleRate, n = Math.floor(sr * seconds);
  const b = ctx.createBuffer(2, n, sr);
  for (let c = 0; c < 2; c++) {
    const d = b.getChannelData(c), R = rng(0x5eed + c * 977 + Math.round(seconds * 10));
    let lp = 0;
    for (let i = 0; i < n; i++) {
      const t = i / sr;
      const k = 0.08 + 0.9 * Math.exp(-t / (seconds * 0.35)); // the low-pass closes as the tail fades
      lp += k * ((R() * 2 - 1) - lp);
      d[i] = lp * Math.pow(10, (-3 * t) / seconds);
    }
    for (let e = 0; e < 6; e++) { const at = Math.floor(sr * (0.007 + R() * 0.05)); if (at < n) d[at] += (R() < 0.5 ? -1 : 1) * (0.5 - e * 0.06); }
  }
  return b;
}

/** Linear to about 0.5, then bending smoothly to a ceiling of 0.95: peaks round off instead of clipping. */
const SOFT_CLIP = (() => {
  const n = 2048, c = new Float32Array(n);
  for (let i = 0; i < n; i++) { const x = (i / (n - 1)) * 2 - 1, a = Math.abs(x); c[i] = Math.sign(x) * (a < 0.5 ? a : 0.5 + 0.45 * Math.tanh((a - 0.5) / 0.45)); }
  return c;
})();

/**
 * The machine on one context: a drum bus and a synth bus (through the chorus),
 * into a soft clipper and its own volume. Schedule steps on it at audio times.
 */
export class DrumMachine {
  private ctx: BaseAudioContext;
  private master: GainNode;
  /** The lifetime's fade (playground.ts), after everything else. */
  private lifeGain: GainNode;
  private drums: GainNode;
  /** Where the hits go: through the drum bus's own low-pass into `drums`. */
  private drumsIn: GainNode;
  private drumLp: BiquadFilterNode;
  private synth: GainNode;
  private chorusIn: GainNode;
  private chorusWet: GainNode;
  private lfo: OscillatorNode;
  private lfoGain: GainNode;
  private nodes: AudioNode[] = [];
  private chokes: GainNode[] = [];
  private chorusMode = -1;
  private fresh = true;
  private dWet!: GainNode;
  private dLines!: DelayNode[];
  private dFb!: GainNode[];
  private dPans!: StereoPannerNode[];
  private verb!: ConvolverNode;
  private rWet!: GainNode;
  private sends!: { dd: GainNode; sd: GainNode; dr: GainNode; sr: GainNode };
  private roomSize = -1;

  constructor(ctx: BaseAudioContext, dest: AudioNode) {
    this.ctx = ctx;
    // a fixed soft clipper, not a DynamicsCompressor: the compressor adds its own
    // make-up gain and starts from a different state, so the first kick of a
    // render came out 8 dB quieter than the rest (and the rest clipped)
    const comp = ctx.createWaveShaper();
    comp.curve = SOFT_CLIP;
    comp.oversample = "2x";
    const trim = ctx.createGain();
    trim.gain.value = 0.62;
    trim.connect(comp);
    this.master = ctx.createGain();
    this.lifeGain = ctx.createGain();
    this.master.connect(this.lifeGain);
    this.lifeGain.connect(dest);
    comp.connect(this.master);
    this.drums = ctx.createGain(); this.drums.connect(trim);
    this.drumLp = biquad(ctx); this.drumLp.type = "lowpass"; this.drumLp.frequency.value = 20000; this.drumLp.Q.value = 0.7;
    this.drumLp.connect(this.drums);
    this.drumsIn = ctx.createGain(); this.drumsIn.connect(this.drumLp);
    this.synth = ctx.createGain(); this.synth.connect(trim);
    // ---- effects: each bus sends to a delay and a reverb, whose returns join the dry sound
    const send = (from: GainNode, to: AudioNode) => { const g = ctx.createGain(); g.gain.value = 0; from.connect(g); g.connect(to); this.nodes.push(g); return g; };
    // the delay: two delay lines feeding each other through a darkening low-pass, so the
    // echoes come at T, 2T, 3T…, each a little duller; ping-pong pans the two lines apart
    const dIn = ctx.createGain();
    this.dWet = ctx.createGain(); this.dWet.gain.value = 0; this.dWet.connect(trim);
    this.dLines = [ctx.createDelay(4), ctx.createDelay(4)];
    this.dFb = [];
    this.dPans = [];
    dIn.connect(this.dLines[0]);
    for (let i = 0; i < 2; i++) {
      const line = this.dLines[i];
      line.delayTime.value = 0.375;
      const pan = ctx.createStereoPanner(); pan.connect(this.dWet); line.connect(pan);
      const tone = ctx.createBiquadFilter(); tone.type = "lowpass"; tone.frequency.value = 4200; tone.Q.value = 0.5;
      const fb = ctx.createGain(); fb.gain.value = 0;
      line.connect(tone); tone.connect(fb); fb.connect(this.dLines[1 - i]);
      this.dFb.push(fb); this.dPans.push(pan);
      this.nodes.push(line, pan, tone, fb);
    }
    // the reverb: a convolver over a generated room (seeded noise, decaying), so live and export sound alike
    this.verb = ctx.createConvolver();
    this.rWet = ctx.createGain(); this.rWet.gain.value = 0;
    this.verb.connect(this.rWet); this.rWet.connect(trim);
    // the delay's echoes go into the room too, as on a mixing desk
    const echoToRoom = ctx.createGain(); echoToRoom.gain.value = 0.5; this.dWet.connect(echoToRoom); echoToRoom.connect(this.verb);
    this.sends = { dd: send(this.drums, dIn), sd: send(this.synth, dIn), dr: send(this.drums, this.verb), sr: send(this.synth, this.verb) };
    this.nodes.push(dIn, this.dWet, this.verb, this.rWet, echoToRoom);
    // the Juno chorus: the dry voice plus two short delays swept in opposite
    // directions by one triangle LFO, panned hard left and right
    this.chorusIn = ctx.createGain();
    this.chorusIn.connect(this.synth);
    this.chorusWet = ctx.createGain();
    this.chorusWet.connect(this.synth);
    this.lfo = ctx.createOscillator(); this.lfo.type = "triangle";
    this.lfoGain = ctx.createGain();
    this.lfo.connect(this.lfoGain);
    for (const side of [-1, 1]) {
      const d = ctx.createDelay(0.05); d.delayTime.value = 0.0045;
      const inv = ctx.createGain(); inv.gain.value = side;
      this.lfoGain.connect(inv); inv.connect(d.delayTime);
      const pan = ctx.createStereoPanner(); pan.pan.value = side;
      this.chorusIn.connect(d); d.connect(pan); pan.connect(this.chorusWet);
      this.nodes.push(d, inv, pan);
    }
    this.lfo.start();
    this.nodes.push(comp, trim, this.drums, this.synth, this.chorusIn, this.chorusWet, this.lfo, this.lfoGain, this.master, this.lifeGain, this.drumsIn, this.drumLp);
  }

  /** Volumes, the chorus mode and the effects, from the state (at audio time `at`, default now); `bpm` times a synced delay. */
  set(st: DrumState, bpm: number, at?: number) {
    const t = at ?? this.ctx.currentTime;
    // the first setting lands at once (a glide from the default 1 made bar 0 louder); later ones glide, no clicks
    const to = (p: AudioParam, v: number) => (this.fresh ? p.setValueAtTime(v, t) : p.setTargetAtTime(v, t, 0.02));
    to(this.master.gain, machineOn(st) ? 1 : 0);
    to(this.drums.gain, Math.max(0, st.volume));
    to(this.synth.gain, Math.max(0, st.synthVol));
    // the drum bus's low-pass: fully open at 1 (out of the way), 120 Hz at 0
    const dc = Math.max(0, Math.min(1, st.drumCutoff ?? 1));
    to(this.drumLp.frequency, dc >= 0.995 ? 20000 : 120 * Math.pow(2, dc * 7.2));
    to(this.drumLp.Q, 0.7 + Math.max(0, Math.min(1, st.drumReso ?? 0)) * 12);
    // effects
    const fx = st.fxOn ?? "both";
    to(this.sends.dd.gain, fx !== "synth" ? 1 : 0); to(this.sends.dr.gain, fx !== "synth" ? 1 : 0);
    to(this.sends.sd.gain, fx !== "drums" ? 1 : 0); to(this.sends.sr.gain, fx !== "drums" ? 1 : 0);
    to(this.dWet.gain, Math.max(0, Math.min(1, st.delayMix ?? 0)));
    to(this.rWet.gain, Math.max(0, Math.min(1, st.reverbMix ?? 0)) * 1.4);
    const T = Math.max(0.01, Math.min(3.9, st.delaySync ? Math.max(1, Math.round(st.delaySteps)) * stepSeconds(bpm) : st.delayMs / 1000));
    for (const line of this.dLines) {
      // a delay time that glides bends the pitch of the echoes in flight: settle it fast
      if (this.fresh) line.delayTime.setValueAtTime(T, t); else line.delayTime.setTargetAtTime(T, t, 0.03);
    }
    for (const fb of this.dFb) to(fb.gain, Math.max(0, Math.min(0.95, st.feedback ?? 0)));
    const pp = st.pingPong ? 0.85 : 0;
    this.dPans.forEach((p, i) => to(p.pan, i === 0 ? -pp : pp));
    const size = Math.round(Math.max(0.2, Math.min(8, st.reverbSize ?? 2)) * 10) / 10;
    if (size !== this.roomSize) { this.roomSize = size; this.verb.buffer = room(this.ctx, size); }
    this.fresh = false;
    const mode = Math.round(st.chorus);
    if (mode !== this.chorusMode) {
      this.chorusMode = mode;
      this.chorusWet.gain.setValueAtTime(mode > 0 ? 0.8 : 0, t);
      this.lfo.frequency.setValueAtTime(mode === 2 ? 0.83 : 0.5, t);
      this.lfoGain.gain.setValueAtTime(mode === 2 ? 0.0028 : 0.0016, t);
    }
  }

  /** Everything on step n, at audio time `when`. */
  play(n: number, when: number, st: DrumState, seed: number, bpm: number, beats: number) {
    const ev = eventsAt(n, st, seed, beats);
    if (st.on) for (const h of ev.hits) hit(this.ctx, this.drumsIn, st.kit, h.v, when, h.vel, this.chokes, n, st.percSound);
    const sd = stepSeconds(bpm);
    if (st.synthOn) for (const nt of ev.notes) for (const m of nt.midi) juno(this.ctx, this.chorusIn, nt.part, m, when, nt.len * sd, nt.vel, st, nt.slide, nt.cut ?? 1);
  }

  /** Fade out and let go of the graph (the scheduled voices end on their own). */
  /** The lifetime's level, 0..1: glides there (the envelope moves over seconds, so a short glide is exact enough). */
  setLife(v: number) {
    const ctx = this.lifeGain.context;
    this.lifeGain.gain.setTargetAtTime(Math.max(0, Math.min(1, v)), ctx.currentTime, 0.05);
  }
  dispose() {
    const t = this.ctx.currentTime;
    this.master.gain.cancelScheduledValues(t);
    this.master.gain.setTargetAtTime(0, t, 0.03);
    const nodes = this.nodes;
    setTimeout(() => { try { this.lfo.stop(); } catch { /* already */ } for (const n of nodes) n.disconnect(); }, 400);
  }
}

/** The drum machine's track for an export, rendered offline: the same steps, at the same run times. */
export async function renderDrumsOffline(st: DrumState, seed: number, bpm: number, beats: number, seconds: number, sampleRate = 48000): Promise<AudioBuffer> {
  const ctx = new OfflineAudioContext(2, Math.ceil(seconds * sampleRate), sampleRate);
  // (the echoes and the room ring past the clip's end and are cut there, as the soundscape is)
  const m = new DrumMachine(ctx, ctx.destination);
  m.set(st, bpm, 0);
  const off = (st.sync || 0) / 1000;
  for (let n = 0; ; n++) {
    const t = stepTime(n, bpm, st.swing) + off;
    if (t >= seconds) break;
    if (t >= 0) m.play(n, t, st, seed, bpm, beats);
  }
  return ctx.startRendering();
}

/** Two soundtracks laid together (either may be missing); scaled down only if the sum would clip. */
export function mixBuffers(a: AudioBuffer | null, b: AudioBuffer | null): AudioBuffer | null {
  if (!a || !b) return a ?? b;
  const len = Math.max(a.length, b.length), sr = a.sampleRate;
  const out = new AudioBuffer({ numberOfChannels: 2, length: len, sampleRate: sr });
  let peak = 0;
  for (let c = 0; c < 2; c++) {
    const o = out.getChannelData(c);
    for (const src of [a, b]) {
      const d = src.getChannelData(Math.min(c, src.numberOfChannels - 1));
      for (let i = 0; i < d.length; i++) o[i] += d[i];
    }
    for (let i = 0; i < len; i++) peak = Math.max(peak, Math.abs(o[i]));
  }
  if (peak > 0.98) for (let c = 0; c < 2; c++) { const o = out.getChannelData(c); const k = 0.98 / peak; for (let i = 0; i < len; i++) o[i] *= k; }
  return out;
}
