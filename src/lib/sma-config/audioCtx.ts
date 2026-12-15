/* eslint-disable @typescript-eslint/no-explicit-any -- ported from Frond Studio’s SMA Config engine, whose loose typing is kept as is */
// One shared AudioContext for the whole app. Sonification output and audio input
// must use the SAME context — creating a second AudioContext while one is running
// causes the new context's media playback to hang in some browsers.

let ctx: AudioContext | null = null;
let hint: AudioContextLatencyCategory | undefined;

/**
 * Ask for a latency before the context exists (it is fixed at creation). The
 * default suits playable instruments, where a key must sound at once; a page
 * that only plays scheduled music (Physarium's drum machine) asks for
 * "playback": a buffer four times larger (21 ms instead of 5 here), so a busy
 * moment on the main thread or the GPU no longer breaks the sound up.
 */
export function preferLatency(h: AudioContextLatencyCategory): void {
  if (!ctx) hint = h;
}

export function getAudioContext(): AudioContext {
  if (!ctx) ctx = new (window.AudioContext || (window as any).webkitAudioContext)(hint ? { latencyHint: hint } : undefined);
  return ctx;
}
