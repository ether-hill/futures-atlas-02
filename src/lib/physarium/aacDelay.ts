/**
 * How many samples of silence the browser's AAC encoder puts at the start of a
 * track ("priming"), measured once by sending a click through its own encoder
 * and decoder (WebCodecs).
 *
 * mediabunny writes the encoded packets as they come, with no edit list to say
 * "skip the priming", so every player plays the soundtrack late by exactly this
 * much: 2112 samples (44 ms at 48 kHz) with Chrome's encoder on macOS, measured
 * against an export. The studio advances the soundtrack by it before encoding,
 * so a kick lands on its frame. Other platforms' encoders prime differently,
 * hence measuring rather than assuming; 2112 is the fallback.
 */
const FALLBACK = 2112;
let cached: Promise<number> | null = null;

export function aacDelay(sampleRate = 48000): Promise<number> {
  cached ??= measure(sampleRate).catch(() => FALLBACK);
  return cached;
}

async function measure(sampleRate: number): Promise<number> {
  if (typeof AudioEncoder === "undefined" || typeof AudioDecoder === "undefined") return FALLBACK;
  const codec = "mp4a.40.2";
  const cfg = { codec, sampleRate, numberOfChannels: 1, bitrate: 128000 };
  if (!(await AudioEncoder.isConfigSupported(cfg)).supported) return FALLBACK;
  const n = sampleRate / 4, pcm = new Float32Array(n);
  pcm[0] = 0.9; // the click
  const chunks: EncodedAudioChunk[] = [];
  let desc: AllowSharedBufferSource | undefined;
  const enc = new AudioEncoder({
    output: (c, meta) => { chunks.push(c); if (meta?.decoderConfig?.description) desc = meta.decoderConfig.description; },
    error: () => undefined,
  });
  enc.configure(cfg);
  enc.encode(new AudioData({ format: "f32", sampleRate, numberOfFrames: n, numberOfChannels: 1, timestamp: 0, data: pcm }));
  await enc.flush(); enc.close();
  const out: number[] = [];
  const dec = new AudioDecoder({
    output: (d) => { const b = new Float32Array(d.numberOfFrames); d.copyTo(b, { planeIndex: 0, format: "f32-planar" }); out.push(...b); d.close(); },
    error: () => undefined,
  });
  dec.configure({ codec, sampleRate, numberOfChannels: 1, description: desc });
  for (const c of chunks) dec.decode(c);
  await dec.flush(); dec.close();
  let peak = 0, at = -1;
  for (let i = 0; i < out.length; i++) if (Math.abs(out[i]) > peak) { peak = Math.abs(out[i]); at = i; }
  // a believable priming only: anything else means the round trip told us nothing
  return at >= 256 && at <= 8192 ? at : FALLBACK;
}

/** The buffer, started `samples` later (its opening dropped), same length, so the encoder's priming lines it up. */
export function advance(buf: AudioBuffer, samples: number): AudioBuffer {
  if (samples <= 0) return buf;
  const out = new AudioBuffer({ numberOfChannels: buf.numberOfChannels, length: buf.length, sampleRate: buf.sampleRate });
  for (let c = 0; c < buf.numberOfChannels; c++) out.getChannelData(c).set(buf.getChannelData(c).subarray(samples));
  return out;
}
