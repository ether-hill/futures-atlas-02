/**
 * The developers page: where the code is, what each file does, what it is
 * built on, and what it owes. Every link was opened when written
 * (2026-12-13). Licences are read off each package's own package.json.
 * The Jones paper's details are from Crossref (doi.org refuses scripts).
 */
import { REPO, REPO_BLOB, REPO_TREE } from "./meta";

export interface DevLink { title: string; href: string; kind: string; body: string; licence?: string }

/** The repository and its licences. */
export const REPO_LINKS: DevLink[] = [
  {
    title: "futures-atlas-02",
    href: REPO,
    kind: "Repository",
    body: "The whole site, Physarium included, in one public Next.js repository. Clone it to run the studio locally or read how any part works.",
  },
  {
    title: "Physarium's source",
    href: `${REPO_TREE}/src/lib/physarium`,
    kind: "Folder",
    body: "The engine, shaders, studio, drum machine and synth: plain TypeScript on WebGL2 and Web Audio, no framework inside.",
  },
  {
    title: "Code licence: MIT",
    href: `${REPO_BLOB}/LICENSE`,
    kind: "Licence",
    body: "The code is MIT: use it, change it, ship it, commercially too, keeping the copyright notice.",
    licence: "MIT",
  },
  {
    title: "Content licence",
    href: `${REPO_BLOB}/LICENSE-CONTENT`,
    kind: "Licence",
    body: "Everything that is not code (writing, images, renders) has its own terms. Read it before reusing the gallery's videos.",
  },
];

export interface SourceFile { path: string; role: string }

/** What each file does. Paths are from the repository root. */
export const FILES: SourceFile[] = [
  { path: "src/lib/physarium/engine.ts", role: "The simulation: agent and trail textures, the sense, turn, step and deposit passes, diffusion and decay, food, sources and flux, then composing the frame. WebGL2, float textures, ping-pong targets." },
  { path: "src/lib/physarium/shaders.ts", role: "Every GLSL shader: the agent update with each species' mutation and behaviour map, the trail blur, and COMPOSE_FRAG, which draws the six looks, the depth terms and the lens." },
  { path: "src/lib/physarium/genome.ts", role: "A genome number becomes each species' mutations and its small polynomial behaviour map, as a pure function, so the same genome always gives the same species." },
  { path: "src/lib/physarium/params.ts", role: "Every simulation and look setting with its default, the built-in presets and the colour styles." },
  { path: "src/lib/physarium/playground.ts", role: "The studio: the panel (lil-gui), the run clock, presets, undo, randomise, metronome, lifetime, pulses, motion, sound wiring and the video export." },
  { path: "src/lib/physarium/smaPresets.ts", role: "SMA Config V4's fifteen presets, read from SMA's own committed files and switched to the classic looks with every Physarium extra off, so the update shader is SMA's." },
  { path: "src/lib/physarium/basic.ts", role: "Basic's twelve starting points and colours, its four sliders, and lite(), which fits any preset to the smaller stage and fewer agents Basic runs." },
  { path: "src/lib/physarium/drums.ts", role: "The drum machine and synth: 808, 909 and Juno-style voices built from Web Audio nodes, the patterns, and the generated harmony, bass, acid line, melody and arpeggio. One code path plays live and renders offline." },
  { path: "src/lib/physarium/lifetime.ts", role: "The birth and death envelope over the run clock, with its easing curves and the rebirth seed." },
  { path: "src/lib/physarium/terrain.ts", role: "Heightmaps (mountains, dunes, craters and more), the slope the agents feel, and the 3D mesh the picture is draped over." },
  { path: "src/lib/physarium/camera.ts", role: "The Motion camera: rotate, zoom, dive, dolly, pan, tilt and skew as functions of run time." },
  { path: "src/lib/physarium/metronome.ts", role: "Tempo, bars, and the per-bar remix of the settings ticked ♩." },
  { path: "src/lib/physarium/aacDelay.ts", role: "Measures the AAC encoder's priming delay through WebCodecs, so an export's sound lines up with its picture to a fraction of a millisecond." },
  { path: "src/lib/physarium/tips.ts", role: "The text of every ⓘ in the panel. The user manual prints the same text." },
  { path: "src/lib/sma-config/v2/render.ts", role: "Shared with SMA Config: renders a run frame by frame and encodes it to MP4 with mediabunny and WebCodecs." },
  { path: "src/lib/sma-config/engine/gl.ts", role: "Shared with SMA Config: small WebGL2 helpers for programs, render targets and colours." },
  { path: "src/lib/sma-config/instruments/", role: "Shared with SMA Config: the generative soundscape (biome engine and its instruments)." },
  { path: "src/lib/sma-config/biomeOffline.ts", role: "Shared with SMA Config: renders the soundscape offline for an export." },
  { path: "src/components/physarium/PhysariumBasic.tsx", role: "Basic: the same engine at 640 px with 65K agents (fewer if it runs slowly), presets, sliders, swatches, touch, save a picture, and a hand-over link into Advanced." },
  { path: "src/components/physarium/Physarium.tsx", role: "The React shell: mounts the studio into the page and tears it down again." },
];

/** What it is built on. Licences from each package's package.json. */
export const STACK: DevLink[] = [
  { title: "WebGL2", href: "https://developer.mozilla.org/en-US/docs/Web/API/WebGL2RenderingContext", kind: "Web standard", body: "The simulation and every look run as fragment shaders on float textures. No 3D library." },
  { title: "Web Audio API", href: "https://developer.mozilla.org/en-US/docs/Web/API/Web_Audio_API", kind: "Web standard", body: "Every drum and synth voice is oscillators, noise, filters and envelopes, scheduled ahead on the audio clock." },
  { title: "OfflineAudioContext", href: "https://developer.mozilla.org/en-US/docs/Web/API/OfflineAudioContext", kind: "Web standard", body: "Renders the same voices faster than real time for an export's soundtrack." },
  { title: "WebCodecs", href: "https://developer.mozilla.org/en-US/docs/Web/API/WebCodecs_API", kind: "Web standard", body: "Encodes the rendered frames to H.264 and the sound to AAC in the browser. Nothing is uploaded." },
  { title: "lil-gui", href: "https://github.com/georgealways/lil-gui", kind: "Library", licence: "MIT", body: "The control panel." },
  { title: "mediabunny", href: "https://github.com/Vanilagy/mediabunny", kind: "Library", licence: "MPL-2.0", body: "Muxes the encoded video and audio into an MP4 file." },
  { title: "Next.js", href: "https://nextjs.org", kind: "Framework", licence: "MIT", body: "The site around the studio. The studio itself does not depend on it." },
  { title: "React", href: "https://react.dev", kind: "Framework", licence: "MIT", body: "Only the page shell; the studio is plain DOM." },
];

/** Where the ideas come from. */
export const LINEAGE: DevLink[] = [
  {
    title: "Jeff Jones, Characteristics of Pattern Formation and Evolution in Approximations of Physarum Transport Networks",
    href: "https://doi.org/10.1162/artl.2010.16.2.16202",
    kind: "Paper · Artificial Life, 2010",
    body: "The agent model underneath: sense ahead, left and right, turn toward the strongest, step, deposit; the trail diffuses and decays.",
  },
  {
    title: "Sage Jenson, Physarum",
    href: "https://cargocollective.com/sagejenson/physarum",
    kind: "Essay",
    body: "A clear illustrated walk through the same model and its parameters, and the work that made it a medium for image-making.",
  },
  {
    title: "Enes Altun, physarum.wgsl in cuneus",
    href: "https://github.com/altunenes/cuneus/blob/main/examples/shaders/physarum.wgsl",
    kind: "Shader · CC BY-NC-SA 4.0",
    body: "The ideas of a behaviour map, food and its sources, flux adaptation and the wet look. Physarium reimplements those ideas from scratch and uses none of its code, so if you build on Physarium you are not bound by that licence; if you use his file, you are.",
  },
];

/** Running it locally, step by step. */
export const SETUP: { step: string; code?: string }[] = [
  { step: "Clone the repository and install.", code: `git clone ${REPO}.git\ncd futures-atlas-02\nnpm install` },
  { step: "Start the development server.", code: "npm run dev" },
  {
    step: "Physarium is a draft project, so its pages are behind the site's editor sign-in, which stays closed until it is configured. In .env.local, set EDITOR_USERS (a name and a password of your choosing) and ADMIN_SESSION_SECRET (any long random string), then sign in at /admin/login.",
    code: 'EDITOR_USERS="me:choose-a-password"\nADMIN_SESSION_SECRET="any-long-random-string"',
  },
  { step: "Open the studio at localhost:3000/physarium/studio. It needs WebGL2 for the picture and WebCodecs for the video export; it is developed and tested in desktop Chrome." },
];
