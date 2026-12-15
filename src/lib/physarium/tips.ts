/**
 * Physarium: SMA Config V7's tips (../sma-config/v7/tips.ts) without the
 * Terrain and 3D view rows, with Physarium's own Species, Food, Look and Lens
 * rows written against ./engine.ts and ./shaders.ts. V7's notes follow.
 *
 * SMA Config V7 (forked from V4's, with the Terrain and 3D view rows).
 * SMA Config V3: an ⓘ beside every control, with what it does. The text is
 * written against the engine (./physarum.ts, ./shaders.ts), not guessed from
 * the labels: distances are in simulation pixels, rates are per step, and so
 * on. Keys are "Folder/property", falling back to the bare property.
 */
import type GUI from "lil-gui";

const AUTO = (what: string) =>
  `Lets the ${what} settings that are ticked 🎲 wander on their own, slowly and smoothly, so the pattern keeps changing. Untick 🎲 on a parameter to hold it still. The drift restarts with the run, so an export replays exactly what you saw.`;
const AUTO_SPEED = "How fast the auto-random drift wanders. Low is a slow evolution over minutes; high changes visibly every few seconds.";

export const TIPS: Record<string, string> = {
  // ---- Stage
  "Stage/shape": "The area the slime mould grows in. Square, a rectangle at a chosen aspect ratio, a circle (a round dish inside the frame), or custom pixel dimensions. Changing it rebuilds the stage and restarts the run.",
  "Stage/aspect": "The rectangle's proportions, width to height. 16:9 is landscape video, 9:16 is a phone screen, 4:5 a portrait post.",
  "Stage/width": "Custom stage width in pixels. This is also the exported video's width. The simulation runs at up to 6000 px (less if the GPU cannot), and is scaled beyond that.",
  "Stage/height": "Custom stage height in pixels. This is also the exported video's height. The simulation runs at up to 6000 px (less if the GPU cannot), and is scaled beyond that.",
  "Stage/padding": "An empty margin around the shape, in pixels of the exported video, filled with the surround colour. The slime never grows into it.",
  "Stage/detail": "The simulation's resolution (long edge, px), up to 6000. Sensor distance and step size are measured in these pixels, so a higher detail makes the same settings draw a finer, more intricate network; raise sensor distance and the agent count with it to keep the same look. Above about 2048 it is heavy: the live view slows down a lot, and a GPU that runs out of memory drops back to 2048. Exports above 4096 px are scaled down, which keeps the extra detail as smoother lines.",
  "Stage/edges": "What happens at the edge. Wrap: agents leaving one side come back on the other (not for a circle). Walls: agents bounce off, and trails run along the edge. Open: agents that cross the edge are gone for good, so the network thins from the outside in.",
  "Stage/surround": "The colour outside a circular stage and of the padding.",
  "Stage/seed": "The number every run is generated from: starting positions and each step's random turns. The same seed with the same settings replays the same run. Type one in to go back to it.",
  "Stage/lockSeed": "Keep the seed when you press RESTART or change preset, so the run replays identically. Off, every restart rolls a new seed.",

  // ---- Terrain (SMA Config V7's, carried over)
  "Terrain/on": "Puts a landscape under the stage. The agents feel its slope (gravity), the flat view is shaded by its hills, and the 3D view drapes the finished picture over it. Off, the world is flat.",
  "Terrain/dice": "Roll a new landscape and a new pull: landform, seed, feature size, roughness, height and gravity (now and then reversed, or with the trail running downhill).",
  "Terrain/landform": "The kind of ground. Mountains: sharp ridges and spurs. Hills: rounded and rolling. Valley: one winding valley across the stage. Dunes: long ridges with a steep slip face. Crater: a bowl with a raised rim. Basin: everything drains to the middle. Incline: a tilted plain, so everything drains one way.",
  "Terrain/tseed": "The number the landscape is generated from, separate from the run's seed: the same seed and settings give the same ground. Type one in to go back to it.",
  "Terrain/roll": "A new landscape of the same kind. The run is not restarted: the colony carries on over the new ground and reorganises.",
  "Terrain/features": "About how many hills or ridges fit across the stage. Low is a few big landforms; high is busy, broken ground.",
  "Terrain/roughness": "How much each finer scale of detail adds. 0 is smooth swells; 1 is craggy, with small bumps everywhere that the agents feel too.",
  "Terrain/smooth": "Blur passes over the heightmap, which round off crests and gullies. Each pass softens it a little more.",
  "Terrain/relief": "The height of the highest point, as a share of the stage's long edge. It sets how steep the slopes are, so it is also how strongly gravity pulls: the agents feel exactly the slope you see.",
  "Terrain/gravity": "How hard the slope pulls. Each step an agent turns towards downhill (more on a steeper slope, and more the further it is heading away from downhill) and moves faster going down and slower going up. The network gathers in valleys and runs down gullies. Negative reverses it: the agents climb, and the network collects on ridges and peaks. 0: the terrain is only scenery.",
  "Terrain/shade2D": "How much the hills shade the flat, top-down view, so you can see the landscape the colony is responding to. 0 hides it (gravity still acts). In the 3D views the sun does the shading instead.",
  "Terrain/flow": "Makes the trail itself run downhill, like water, in pixels per step on a 1:1 slope. The scent pools in hollows and drains down valleys, and the agents follow it there. 0 leaves the trail where it was laid.",

  // ---- 3D view (SMA Config V7's, carried over)
  "3D view/dice": "Roll a new viewpoint: camera direction, height, distance and lens, the sun, and sometimes a slow orbit.",
  "3D view/view": "How the terrain is drawn. Smooth: the finished picture (look, lens and all) laid over the land and lit by the sun. Mesh: the same with the grid of the mesh drawn over it. Invisible: no ground at all, only the slime mould, hanging in the shape of the land (hills still hide what is behind them). Flat: the usual top-down picture, shaded by the hills, with gravity still acting, and the cursor scent and the motion camera working as before. In the 3D views, drag the picture to turn the camera.",
  "3D view/meshDensity": "How many cells the terrain mesh has along its long edge. More follows the ground more closely and, in mesh view, draws a finer grid. The heightmap has 512 samples a side, so more than that adds nothing.",
  "3D view/diagonals": "Draw each cell's diagonal too, so the mesh shows as triangles rather than squares.",
  "3D view/wire": "The colour of the mesh lines.",
  "3D view/wireOpacity": "How strongly the mesh lines show. Where the cells get smaller than a couple of pixels the lines fade on their own, so a distant slope does not turn to moiré.",
  "3D view/sky": "Everything that is not terrain: the background, and the haze the distance fades into. In invisible view, the slime mould is drawn straight onto it.",
  "3D view/trailLit": "How much the sun shades the draped picture. 0: it glows as it does flat, whatever the light. 1: fully lit by the sun, so the hills read strongly and the slime lies on the surface.",
  "3D view/sunAz": "Which way the light comes from, in degrees around the terrain.",
  "3D view/sunEl": "How high the sun is. Low light rakes across the ground and brings out every ridge; overhead flattens it.",
  "3D view/haze": "Atmosphere: the further ground fades into the sky colour. 0 is perfectly clear air.",
  "3D view/yaw": "Which side the camera looks from, in degrees around the terrain. Dragging the picture sideways changes it.",
  "3D view/pitch": "The camera's height, as an angle above the ground: low skims the ridges, 89 looks straight down. Dragging the picture up and down changes it.",
  "3D view/distance": "How far the camera is from the middle of the terrain, in stage widths.",
  "3D view/fov": "The lens. Narrow (low) flattens the landscape like a telephoto; wide (high) exaggerates the perspective.",
  "3D view/orbit": "Circles the camera around the terrain, in degrees per second (6 is a turn a minute). Negative goes the other way. On the run's clock, so an export replays it.",
  "3D view/bob": "Raises and lowers the camera around its height, in degrees either way.",
  "3D view/bobSpeed": "How fast the camera rises and falls, in full cycles per second.",
  "3D view/reset": "Put the camera back where it starts, with no orbit.",

  // ---- Motion (V4)
  "Motion/on": "Moves a camera over the stage. The simulation itself is not changed: the camera looks at its finished frame. Every motion follows the run's clock, so STOP freezes it, RESTART rewinds it and an export replays it exactly.",
  "Motion/reset": "Put every motion back to rest (the camera sees the frame as it is), keeping motion on or off as it was.",
  "Motion/dice": "Roll a new camera move: a few motions at a time (a spin, a slow zoom pulse, a tilt wobble, a drift…), gently, so it stays watchable.",
  "Motion/dive": "Zooms in forever, from the opening view, at this many percent per second (7 doubles the scale about every 10 seconds). It is not the camera: the simulation itself grows about its centre, so nothing is ever magnified past its pixels. Structures you have seen get bigger while new, fine network keeps forming between them at full detail, like diving into a fractal. Agents pushed off the edge come back in at random. Works with the camera moves too.",
  "Motion/rotate": "Turns the whole picture about its centre, in degrees. Rotate speed spins it from here.",
  "Motion/spin": "Keeps turning the picture, in degrees per second. Negative turns clockwise; 6 is one turn a minute.",
  "Motion/zoom": "The camera's focal length: 2 shows half the frame twice as big, 0.5 shows it at half size with what is beyond it around it.",
  "Motion/zoomDepth": "Zooms in and out around that value, in octaves: 1 swings from half to double. 0 holds the zoom still.",
  "Motion/zoomSpeed": "How fast the zoom swings in and out, in full cycles per second (0.1 = one in-and-out every 10 s).",
  "Motion/dolly": "The camera's distance from the stage (1 = the frame fills the view). Looking straight down it looks like a zoom; with a tilt it changes the perspective, which a zoom never does.",
  "Motion/dollyDepth": "Pushes the camera in and pulls it out around that distance. 0 holds it still.",
  "Motion/dollySpeed": "How fast the camera pushes in and pulls out, in cycles per second.",
  "Motion/vertigo": "The dolly zoom (the Vertigo shot): the zoom follows the distance, so the frame stays the same size while the perspective stretches and flattens. Needs a tilt and a dolly push/pull to show.",
  "Motion/panX": "Drifts the camera sideways across the stage, in frame widths per second. With a wrapping stage the pattern scrolls forever.",
  "Motion/panY": "Drifts the camera up or down, in frame heights per second.",
  "Motion/tiltX": "Tips the stage back (or forward) about its horizontal axis, in degrees, so it recedes in perspective. Past about 60° the far edge runs to a horizon.",
  "Motion/tiltY": "Turns the stage about its vertical axis, in degrees: one side comes closer, the other recedes.",
  "Motion/tiltSwing": "Wobbles the tilt around those angles, in degrees, both axes in a slow circle, like a plate on a turning hand.",
  "Motion/tiltSpeed": "How fast the tilt wobbles, in cycles per second.",
  "Motion/skewX": "Shears the picture: rows slide sideways in proportion to their height, so squares become parallelograms.",
  "Motion/skewY": "Shears the other way: columns slide up or down in proportion to their position.",
  "Motion/skewSwing": "Wobbles both shears around their values, like a jelly.",
  "Motion/skewSpeed": "How fast the shear wobbles, in cycles per second.",
  "Motion/outside": "What the camera sees beyond the frame when it zooms out, pans or tilts: the frame tiled forever, or a flat colour (the padding / surround colour, or the background). Auto tiles a wrapping stage, where the pattern really does continue across the edge, and uses the colour otherwise.",

  // ---- GPU
  gpu: "How much of the GPU the studio may use. After each frame it waits for the GPU to finish, then leaves it idle for the rest of its share, so other apps stay responsive. Auto takes everything for small stages and less as detail rises (60% around 2048, 40% around 3000, 30% at 6000). Lower shares make the live view and exports slower, not different. Saved for this browser, not in presets.",

  // ---- Metronome
  "Metronome/on": "Start the metronome. Every bar, the parameters ticked ♩ jump to a new random mix, drawn around your own settings. Turning it off puts your settings back.",
  bpm: "Beats per minute. With the bar length, this sets how often a remix lands: a bar lasts bar length × 60 / bpm seconds.",
  beats: "How many beats make a bar, and so how many beats between remixes. 4 at 120 bpm remixes every 2 seconds; 16 at 120 bpm every 8.",
  amount: "How far each remix strays from your settings. 0 changes nothing; 0.3 nudges; 1 can land anywhere in each parameter's range (the same ranges as RANDOMISE).",
  glide: "0 cuts to the new mix on the downbeat. Higher values ease into it over that fraction of the bar, so 1 morphs continuously from one mix to the next.",
  keep: "Make the mix on screen your own settings. The metronome then remixes around these instead.",
  all: "Tick every remixable parameter, colours included.",
  none: "Untick every parameter; they go back to your settings.",
  // (each parameter row also carries 🎲: RANDOMISE may change it, and ♩: the metronome remixes it)

  // ---- 🎲 per folder
  "Stage/dice": "Pick a random shape (square, rectangle or circle), aspect ratio and edge behaviour. Restarts the run. Custom pixel sizes are left alone.",
  "Metronome/dice": "Pick a random tempo, bar length, remix amount and glide.",

  // ---- auto-random jump (Sensing, Trail, Look)
  jump: "Instead of wandering smoothly, jump: every interval below, the ticked 🎲 parameters in this folder snap to a new random value. Ticking it turns auto-random on. The jumps come from the seed and the run's clock, so an export has the same jumps at the same moments.",
  ms: "How often to jump, in milliseconds (1000 = once a second). The shortest is 16 ms, about one frame; anything faster than the live frame rate just jumps every frame.",

  // ---- Sensing
  "Sensing/on": AUTO("sensing"),
  "Sensing/speed": AUTO_SPEED,
  sensorAngle: "The angle between an agent's centre sensor and its left and right sensors. Narrow angles give long, straight veins; wide angles give tight, curly cells.",
  sensorDist: "How far ahead each agent sniffs for trail, in simulation pixels. Longer reach gives bigger cells and a coarser network; short reach gives a fine mesh.",
  turnSpeed: "How far an agent turns in one step toward the stronger scent. Low turns give smooth, sweeping paths; high turns give a jittery, dense mesh.",
  stepSize: "How far an agent moves each step, in simulation pixels. Bigger steps spread the network faster and leave thinner, more broken trails.",

  // ---- Trail
  "Trail/on": AUTO("trail"),
  "Trail/speed": AUTO_SPEED,
  deposit: "How much trail each agent lays down every step. More makes brighter, thicker paths that saturate quickly; less makes faint, delicate ones.",
  decay: "How much of the trail survives each step (0.90 keeps 90%). High values leave long-lasting paths the network keeps reinforcing; low values keep only the paths in use right now.",
  diffuse: "How much the trail blurs into neighbouring pixels each step. 0 keeps lines crisp and thin; 1 spreads them into soft, wide halos.",
  stepsPerFrame: "How many simulation steps run per displayed frame. Higher grows the pattern faster but costs more GPU time; the live frame rate drops, exports are just slower to render.",

  // ---- Look
  "Look/on": AUTO("colour"),
  "Look/speed": AUTO_SPEED,
  "Look/intensity": "Multiplies the trail before it is coloured. Higher brightens everything and pushes more of the network into the high colour.",
  gamma: "The brightness curve. Below 1 lifts faint trails, so the fine wisps show; above 1 hides them, leaving only the strong veins.",

  // ---- Touch
  mouseFood: "Press and drag on the stage to lay an invisible scent the agents are drawn to. This sets how strong it is; 0 turns touch off. It is not part of an export.",
  foodRadius: "How wide the cursor's scent spreads, in simulation pixels.",
  "Touch (cursor)/on": "Lets the cursor touch the slime mould: press, drag or hover on the stage and the agents are drawn to it. Off (the default), the cursor does nothing to the run, so you can move over the stage freely. Saved with the preset.",

  // ---- Agents
  count: "How many agents there are. More gives a denser, smoother network and costs more GPU time. Changing it restarts the run.",
  pulse: "A RESTART laid over the running network, again and again: every interval (or every metronome bar) a fresh spawn appears on top of what has grown, and the existing network fades back by the pulse strength. Pulses follow the run's clock and the seed, so an export pulses at the same moments in the same places.",
  pulseStrength: "How much of a restart each pulse is. 0.25: a quarter of the agents are laid down fresh across the whole spawn pattern, and the existing network fades by a quarter. 1: every agent respawns and the network is wiped, exactly like pressing RESTART.",
  pulseMs: "Time between pulses, in milliseconds of the run (2000 = every two seconds). Not used while synced to the metronome bar.",
  pulseSync: "Pulse on the downbeat of every metronome bar instead of by the interval, so it lands with the remixes (bar length from the metronome's bpm and beats, even with the metronome off).",

  // ---- Soundscape
  sound: "Start or stop the generative soundscape: layered tones, drones and pulses with reverb. When it is on, the export includes it, rendered from its exact current settings.",
  randomise: "Roll a new soundscape: a new chord, voices and mix.",
  "Soundscape/soundEveryBar": "With the metronome on, roll a new soundscape on every bar as well, crossfading over a second and a half. Bar 0 is the one you chose; the rest come from the seed, so an export has the same changes at the same moments.",
  grow: "Lets the soundscape evolve on its own: voices fade in, fade out and drift every few seconds.",
  volume: "The soundscape's loudness, live and in exports.",

  // ---- Physarium: species
  "Species/species": "One to three populations, each laying its own trail (red, green and blue channels of the trail map). Each gets its own mutation and behaviour map from the genome. Changing it restarts the run.",
  genome: "The number the species' differences are rolled from: each species' mutation of the sensing settings, and its behaviour map. The same genome gives the same species. Saved with the preset, and the metronome can remix it (new species every bar).",
  "Species/roll": "Roll a new genome: new mutations and new behaviour maps for every species, without restarting the run. The colony carries on and reorganises under its new rules.",
  mutation: "How far the species stray from the shared settings. Each species multiplies sensor angle, sensor distance, turn speed, step size, deposit and the pull of its own trail by its own factor, and adds its own wobble. 0: identical species, told apart only by colour and by what they avoid; 1: as likely to halve a setting as to double it.",
  behaviour: "How much each species steers by its own behaviour map instead of classic Jones steering. The map reads four things (its own trail ahead, its own trail to the left minus the right, the other species ahead, the other species left minus right) and answers with a speed change, a turn and a sideways drift, through a rule rolled from the genome. Mirror-symmetric, so no species prefers a side. 0: plain Jones; 1: the map only. In between, blobs, rafts, rings and runners appear that neither would make alone.",
  selfPull: "How strongly an agent is drawn to its own species' trail. Below 1 the species wander off their networks; above 1 they cling to them.",
  affAB: "Species 1 and 2: how much each is drawn to the other's trail. Negative: they avoid it, so the two carve out territories with a seam between them. Positive: they follow it, so the two braid together.",
  affBC: "Species 2 and 3: how much each is drawn to the other's trail (negative avoids).",
  affCA: "Species 3 and 1: how much each is drawn to the other's trail (negative avoids).",
  "Species/dice": "Randomise the species settings ticked 🎲: genome, mutation, behaviour map, pull of own trail and the three affinities.",

  // ---- Sensing (Physarium additions)
  jitter: "A random wobble added to every agent's heading every step, in radians. 0 is the clean Jones model; a little roughens the veins into living, wandering threads; a lot dissolves them into a haze.",
  "Sensing/dice": "Randomise this folder's parameters that are ticked 🎲 (sensor angle, distance, turn speed, step size, wobble).",

  // ---- Trail (Physarium additions)
  flux: "Veins that carry more slime last longer, faint paths fade faster. Each pixel's decay is raised or lowered by how much trail is on it, so the network thins to its main routes and those thicken, the way a real Physarum reinforces its busy tubes and abandons idle ones. 0: every pixel decays at the same rate.",
  "Trail/dice": "Randomise this folder's parameters that are ticked 🎲 (deposit, decay, diffuse, flux).",

  // ---- Food
  foodPull: "The agar under the stage is food: full everywhere at the start, eaten where the slime lies, growing back where it has gone. This is how strongly agents smell it. With it on, a colony keeps leaving what it has eaten out for fresh ground; 0 ignores the food (it is still eaten, and still drawn as the eaten trace).",
  foodEat: "How fast the trail eats the food under it. Fast: the colony strips its ground quickly and has to keep moving. 0: nothing is ever eaten.",
  foodRegrow: "How fast eaten food grows back. Slow regrowth leaves long-lasting scars the colony avoids; fast regrowth lets it come back over old ground.",
  feedDeposit: "Well-fed agents lay more trail: an agent's deposit is scaled by the food under it, from about a sixth on bare ground to full on fresh agar (at 1). So the network is strongest at the feeding front and faint where it has eaten. 0: every agent lays the same.",
  sources: "Food sources that fade in, call the colony for a while, fade out and come back somewhere else. They also refill the food under them. Their places and timing come from the seed and the run's clock, so an export has them in the same places at the same moments.",
  sourceLife: "How long each food source lasts, in seconds, from fading in to gone. The sources are staggered, so they do not all change at once.",
  sourceStr: "How strongly the sources call. Strong sources pull the whole network into a few hubs; weak ones only bend it.",
  "Food/dice": "Randomise the food settings ticked 🎲.",

  // ---- Look
  look: "How the trail is drawn. Glow: each species adds its own light on a dark ground, the densest veins burning to the core colour, like a bioluminescent culture. Wet relief: the trail is a height field, lit by two lights, glossy, with a dark lip where it meets the agar and thin-film colour on the thickest veins. Microscope: light through a stained film (the background is the lamp, so pick a light one), absorbed by each species' colour and embossed by the relief, like a brightfield slide. Volume: a matte, sculpted body under soft daylight, with shadows, occlusion, fibres and light through its thin parts: for the look of a mould, a felt or a coral photographed against a ground. Classic and ramp are SMA Config's two flat looks, exactly: classic adds each species' colour to the background; ramp runs the whole trail from the background through species 1's colour to the vein core. The SMA Config V4 presets use them, with the lens off.",
  style: "A finished style: the look, its colours and how much depth, in one pick. It restyles whatever is running and leaves the simulation alone; every setting it sets stays editable below. The first seven are depth styles on the volume look.",
  occlusion: "Ambient occlusion: the hollows between veins and the ground right beside a vein darken, as they would under soft daylight. Works in every look; the volume look is built on it.",
  shadow: "Cast shadows from a low light at the upper left: each vein throws a soft shadow across the ground and the veins beside it, as long as the relief is tall. The biggest single step towards depth.",
  fuzz: "Fibres: fine strands running along each vein, and a hairy, broken edge where the slime meets the ground, like mycelium or felt. The strands follow the vein's direction.",
  subsurface: "Light through: the thin parts of the slime and its edges glow in the vein-core colour, as light passes through a translucent body. Highest on a dark ground. Volume look only.",
  "Look/bg": "The ground: the agar where there is no slime. In the microscope look it is the lamp shining through, so a light colour.",
  col1: "The colour of species 1. In the microscope look this is the colour it stains, so the light it lets through.",
  col2: "The colour of species 2.",
  col3: "The colour of species 3.",
  core: "The colour the densest part of a vein turns to: a hot core in the glow and relief looks, a dark stain in the microscope.",
  relief: "How tall the slime stands: the strength of the height field's slopes, for the lighting, the dark lip and the emboss. 0 is flat.",
  shine: "How wet the slime is: the strength and tightness of the specular highlight. High is a sharp glint, like gel under a lamp.",
  iridescence: "Thin-film colour, like oil on water, on the thickest veins: the hue follows the height, so it ripples as the veins swell and shrink.",
  outline: "A dark line where the slime meets the agar (the meniscus), and along steep slopes. It is what makes the relief and microscope looks read as a drawing.",
  seams: "Marks the lines where two species meet: a dark seam in the relief and microscope looks, a bright one in glow.",
  trace: "Shows the eaten-out agar: where the colony has been and the food has not grown back, the ground is tinted. A record of the run's history under the living network.",
  "Look/dice": "Randomise the look and the colours ticked 🎲. Colours are kept to what suits the look picked: a light ground for the microscope, a dark one otherwise.",

  // ---- Lens
  bloom: "Light spilling around the brightest parts: veins and cores that stand out from the ground glow into their surroundings. A light ground never blooms all over.",
  bloomThreshold: "How bright a part must be before it blooms. Low: most of the network glows; high: only the hottest cores.",
  dof: "Depth of field: blur away from the focus, like a macro lens. Two parts: out from the focus point (beyond the sharp radius), and by height, so the agar and the vein tops cannot both be sharp. 0 is everything sharp.",
  focusX: "Where the lens is focused, across the stage (0 left, 1 right).",
  focusY: "Where the lens is focused, up the stage (0 bottom, 1 top).",
  focusRadius: "How far from the focus point the picture stays sharp, as a share of the stage's short edge.",
  focusDepth: "Which height is in focus: 0 the agar, 1 the tops of the thickest veins.",
  vignette: "Darkens the corners.",
  grain: "Film grain. It changes every step, from the run's own count, so an export has the same grain.",
  saturation: "Colour strength after everything else: 0 is greyscale, above 1 is more vivid.",
  "Lens/dice": "Roll a new lens: bloom, depth of field, focus, vignette and grain.",

  // ---- Agents
  spawn: "Where the agents start. Colonies: one round colony per species, around the middle, spraying inward. Clusters: five to ten scattered blobs from the seed, each with every species in it. Center: a small disc in the middle. Ring: a circle, facing inward. Ring out: a small ring at the centre, facing outward. Random: scattered over the whole stage. Horizon: a line across the middle, half heading up and half down. Top down / bottom up: a line along one edge, heading across. Changing it restarts the run.",
  pulseRandom: "Each pulse picks its own spawn pattern instead of using the spawn above. Picked from the seed, so an export picks the same ones.",
  "Agents/dice": "Pick a random spawn (if ticked 🎲) and species count. Restarts the run.",

  // ---- Export video
  size: "The video's long edge in pixels; the other side follows the stage's shape. Custom stages use their own width and height instead. Kept within 4096 a side and 8.9 megapixels so the file plays everywhere.",
  fps: "Frames per second of the video. The simulation runs at the same speed whatever you pick, so 24, 30 and 60 show the same growth in the same time, just more or fewer frames of it.",
  seconds: "The length of the clip in seconds, from the first frame of the run. Type any length: there is no cap. A long clip takes a while to render (pause or cancel it as it goes), and the whole file is kept in memory until it is saved, so watch the size estimate below.",
  quality: "Compression. Higher keeps fine filaments crisp and makes bigger files; the line underneath estimates the size.",
  rec: "Render the clip: the current run is replayed from its first frame (same seed) and each frame is drawn and encoded to an H.264 MP4. Nothing is recorded from the screen. The controls lock until it finishes.",

  "Export/pause": "Pause the render part-way, while a render runs; press again to carry on from the same frame.",
  "Export/cancel": "Stop the render part-way. Nothing is downloaded.",

  // ---- Save preset
  save: "Save everything (behaviour, look, auto drift, stage, seed, soundscape, export settings) under a name. It appears under Saved in the preset menu, in this browser.",
  update: "Overwrite the selected saved preset with the current settings.",
  remove: "Delete the selected saved preset from this browser.",
  copy: "Copy a link that carries every setting. Anyone opening it gets this exact setup.",
  download: "Download the settings as a .json file, to keep or share.",
  load: "Load a .json preset file. It is applied and added to your saved presets.",

  // ---- Controls (top level)
  undo: "Undo the last change to a setting, a preset pick or RANDOMISE (⌘Z / Ctrl+Z). The run carries on with the old value; it does not rewind.",
  redo: "Redo what you undid (⇧⌘Z / Ctrl+Y).",
  pause: "Stop or resume the simulation (space bar). Same as the STOP / PLAY button.",
  savePNG: "Save the current frame as a PNG at the stage's simulation size (key: S).",

  // ---- Drum machine
  "Lifetime/on": "Gives the run a life cycle: the colony is born, lives, and dies off over the length you set. It runs on the run's clock, so RESTART starts a new life and a video export follows the same curve from its first frame.",
  "Lifetime/seconds": "How long one whole life lasts, in seconds, from the first trail to the end of dying.",
  "Lifetime/birth": "The share of the life spent being born: the envelope rises from the floor to full over this part. 0 starts at full strength.",
  "Lifetime/birthEase": "The shape of the birth. Ease in: a slow start that gathers pace. Ease out: a fast start that settles. In-out: slow at both ends, an S. Linear: a straight ramp.",
  "Lifetime/death": "The share of the life spent dying, at the end. When birth and death add up to the whole life there is no plateau, and the life is a bell curve.",
  "Lifetime/deathEase": "The shape of the dying. Ease in: it lingers, then goes quickly. Ease out: it drops away fast, then trails off. In-out: an S. Linear: a straight fade.",
  "Lifetime/curve": "How steep the eases are. 1 is gentle, close to a straight line; 2 is a soft curve; 5 holds back long and then turns sharply.",
  "Lifetime/floor": "Where the life starts and ends. 0: from nothing, to nothing. Higher keeps a faint colony alive at both ends.",
  "Lifetime/end": "What happens when the life is over. Stay dead: it rests at the floor. Start a new life: a fresh colony is spawned and lives the same cycle again; each new spawn is seeded from the run's seed and the life's number, so an export is reborn the same way.",
  "Lifetime/trail": "Dying lays less trail, and lets the trail that is there fade faster, so the network thins out and dissolves.",
  "Lifetime/glow": "Dying dims the picture, down to the ground at the floor.",
  "Lifetime/motion": "Dying slows the cells down, to a tenth of their speed at the floor: the network freezes as it fades.",
  "Lifetime/sound": "The drum machine, the synth and the soundscape fade with the life, live and in exports.",
  "Lifetime/fit": "Sets the export's duration to one life, so a render is exactly one birth to death.",
  "Sound/soundscape": "The generative soundscape, on or off. Independent of the drums and the synth. The same switch as in the Soundscape panel.",
  "Sound/drums": "The drum machine's drums, on or off. Independent of the synth and the soundscape. The same switch as in the Drum machine panel.",
  "Sound/synth": "The synth (bass, chords, melody, arpeggio), on or off. Independent of the drums and the soundscape. The same switch as in the Drum machine panel.",
  "Soundscape/on": "The soundscape, on or off, independent of the drums and the synth.",
  "Drum machine/on": "The drums, on or off. Independent of the synth and of the soundscape: any of the three can play alone or together. They play at the metronome's tempo and bar length on the run's clock, so RESTART starts the beat from the top and a video export renders it into the soundtrack exactly as it played.",
  "Drum machine/synthOn": "The synth (bass, chords, melody and arpeggio), on or off, independent of the drums and the soundscape. It follows the same clock and bar as the drums, so switching either on later still lands in time.",
  "Drums/kit": "TR-808 and TR-909: rebuilt from their published circuits, not sampled. The 808: a bridged-T kick near 56 Hz with a long tail, a two-resonator snare with high-passed noise, six square oscillators through two band-passes for the hats, the 540 + 800 Hz cowbell. The 909: a kick swept down from about 250 Hz with an attack click, a brighter, noisier snare, rim shot. (The 909's real hats were 6-bit samples; here they are synthesised.) Robo: the dry, gated drums of 1970s and 80s D\u00fcsseldorf-school robot pop.",
  "Drums/pattern": "The groove, as 16 steps a bar. Robotik, Motorik and Electro march are in the manner of Kraftwerk-era electronic pop: straight, mechanical, with an octave sequencer bass (new patterns, not copies of any record). A bar longer than 4 beats repeats the pattern; a shorter one cuts it off.",
  "Drum machine/bpm": "The metronome's tempo: the same setting as in the Metronome panel.",
  "Drum machine/beats": "The metronome's bar length, in beats: the same setting as in the Metronome panel.",
  "Drums/swing": "Pushes every second 16th note late, for a shuffle. 0 is straight; about 0.5 is a triplet swing.",
  "Drums/fills": "How much each bar varies from the pattern: hats and snares dropped or ghosted, and a fill over the last beat of some bars. The variations are worked out from the run's seed and the bar number, so they replay identically. 0 plays the pattern as written.",
  "Drum machine/style": "A whole drum machine in one pick: kit, pattern, synth parts and effects. Minimal acid and Hypnotic dub are inspired by Richie Hawtin's Plastikman records (an echoing 303-style line that gathers power over long stretches, sparse, straight drums, few notes, lots of delay), in that manner, not copies of any track. The notes are still generated from the run's seed.",
  "Synth/variety": "How much the music changes as it goes. 0: one four-bar progression, one bass figure and one melody form, looping. Higher: each section can bring a new progression, a varied bass line and acid line, and phrases take new forms (A B A, A A B, a rest bar, a motif turned upside down). Every other section tends to come home, so it keeps a centre.",
  "Synth/section": "How many bars a section lasts. At each new section the progression, the bass line, the acid line, the arpeggio shape and the melody's motifs are drawn again (as much as variety allows). Minimal techno likes long sections: 16 or 32 bars.",
  "Synth/sweep": "A slow filter sweep over the whole synth: it starts closed, opens over half the sweep length, then closes again, so a line gathers power and falls back, as acid lines do. Deterministic on the run's clock, so exports sweep the same way. 0 is off.",
  "Synth/sweepBars": "How long one full sweep (closed, open, closed) takes, in bars.",
  "Bass/bassOct": "Moves the bass line an octave up or down. Acid lines often sit an octave up, where the resonance squeals.",
  "Drums/toms": "Tom level. The toms play low, mid or high depending on where they fall in the bar, so a run of them reads as a fill.",
  "Drums/percSound": "The perc voice. The kit's own, or one of the 808's other voices (cowbell, claves, congas, maracas), a rim shot or a blip, on any kit.",
  "Drums/drumCutoff": "A low-pass filter over the whole drum bus, separate from the synth's. 1 is fully open (no filtering); lower muffles the drums, as a DJ filter does.",
  "Drums/drumReso": "Resonance of the drum filter: a ringing peak at the cutoff. Sweep the cutoff with it up for a filter build.",
  "Drum machine/dice": "Roll the whole drum machine: drums, every synth part and the effects. Each section below has its own 🎲 too.",
  "Drums/dice": "Roll the drums: kit, pattern, swing, fills, levels, perc sound and the drum filter.",
  "Synth/dice": "Roll the synth: key, scale, filter, chorus, and a sound for every part.",
  "Bass/dice": "Roll the bass sound and level.",
  "Chords/dice": "Roll the chord sound and level.",
  "Melody/dice": "Roll the melody sound and level.",
  "Arpeggio/dice": "Roll the arpeggio: sound, direction, speed and range.",
  "Effects/dice": "Roll the delay and reverb settings.",
  "Bass/bassVol": "The bass's level within the synth.",
  "Chords/chordVol": "The chords' level within the synth.",
  "Melody/leadVol": "The melody's level within the synth.",
  "Arpeggio/arpVol": "The arpeggio's level within the synth.",
  "Arpeggio/arpMode": "The order the chord's notes are played in. Sequencer shapes: a pattern chosen from the seed that changes every eight bars. Up, down, up and down, or random (seeded, so an export plays the same random).",
  "Arpeggio/arpRate": "How fast: a note every 16th, every 8th or every beat.",
  "Arpeggio/arpOctaves": "How many octaves the arpeggio climbs through.",
  "Drums/kick": "Kick level. 0 mutes it.",
  "Drums/snare": "Snare and clap level.",
  "Drums/hats": "Closed and open hi-hat level.",
  "Drums/perc": "Perc level: the kit's own percussion (808 cowbell, 909 rim shot, robo blip) or the sound picked below.",
  "Drum machine/sync": "Moves the sound against the picture, in milliseconds; positive plays the beat later. The studio already times the sound to the frame actually on your screen (it measures how long a frame takes to get there, and the audio's own delay), so 0 is in step. The slime itself takes a moment to show a remix of its sensing (the network has to reorganise), so 50 to 150 can feel tighter with those parameters ticked. The pump moves with the sound, and a video export keeps the same offset.",
  "Drums/volume": "The drums' volume.",
  "Drum machine/pump": "The kick pumps the slime: on every kick the trail is laid a little heavier and the picture brightens for a moment, then eases back. On the run's clock, so an export shows the same pumping. 0 keeps the picture still.",
  "Effects/fxOn": "Which parts are sent to the delay and the reverb. The dry sound always stays as it is; the effects add to it.",
  "Effects/delayMix": "How loud the echoes are. 0 switches the delay off.",
  "Effects/delaySync": "On: the delay time is counted in 16th-note steps at the metronome's tempo, so the echoes fall on the beat and follow a tempo change. Off: a free time in milliseconds.",
  "Effects/delaySteps": "The delay time in 16th notes: 2 is an 8th, 3 a dotted 8th (the classic), 4 a beat, 6 a dotted quarter, 8 half a bar of 4/4.",
  "Effects/delayMs": "The delay time in milliseconds, free of the tempo.",
  "Effects/feedback": "How much of each echo comes round again: low is one or two repeats, high a long trail that fades slowly (each repeat a little darker).",
  "Effects/pingPong": "The echoes bounce between left and right.",
  "Effects/reverbMix": "How much room is added. The echoes go into the room too.",
  "Effects/reverbSize": "How long the room rings, in seconds: under 1 is a small room, 2 to 3 a hall, 5 and up a cathedral.",
  "Bass/bass": "The bass sound. Juno: the DCO's saw, a pulse with PWM and the sub-octave square through its four-pole filter. Sub: a pure sine. Acid: one saw into a resonant four-pole with a snappy filter envelope; it plays its own generated acid line (rests, accents and slides that glide into the next note, a new line each section), in the manner of a 303. Square. Reese: two saws detuned against each other over a sub. FM: a sine modulated by another, with a fast-fading bite. 808 boom: a long sine that drops into pitch, the 808 kick tuned as a bass. The line follows the chord's root, jumps octaves where the pattern says, and steps into the next chord at the end of a bar.",
  "Chords/chords": "The chord sound. Choir: the synth through three vowel formants, the colour of a vocoder choir. Juno pad, strings, brass and stabs: saw + PWM + sub through the four-pole filter and the chorus. Sine: pure tones. Organ: drawbar sines with a key click. Electric piano: FM, a bright attack that mellows. Square and supersaw stabs: short off-beat hits. The chords follow a four-bar progression chosen from the run's seed, written for each scale, voiced in one register so they move by the smallest steps.",
  "Arpeggio/arp": "The arpeggio's sound: pulse (PWM), saw, sine, square, a plucked saw through a closing four-pole, or an FM bell. Off silences it.",
  "Melody/melody": "The melody's sound: whistle, sine, triangle, pulse (PWM), saw, square, FM bell or organ. The line is a one-bar motif from the run's seed, carried through a four-bar phrase that comes home on the last bar; on-beat notes are always chord tones, and held notes get a slow vibrato.",
  "Synth/key": "The key everything is in.",
  "Synth/scale": "The scale the chords and bass are built from. Minor is dark, Dorian a little brighter, Major bright, Phrygian Spanish-dark.",
  "Synth/cutoff": "The synth's low-pass filter (each voice has its own, as on the Juno): dark at 0, wide open at 1. Separate from the drums' filter.",
  "Synth/reso": "Resonance: a whistling peak at the filter's cutoff. High values make the bass squelch.",
  "Synth/chorus": "The Juno's famous chorus: two short delays swept by a slow wobble and panned left and right, which widens the sound. I is gentle and slow, II faster and deeper.",
  "Synth/synthVol": "The synth's volume.",
  "Save preset/publish": "Editors only: puts the current setup under Featured in the preset menu for every visitor. Publishing a published preset again under the same name replaces it.",
  "Save preset/unpublish": "Editors only: takes the selected published preset out of Featured for everyone. The built-in Featured presets are part of the code and stay.",
  // ---- Basic (/physarium/basic) ----
  "Shape it/speed": "How fast the slime moves and grows. Slower is calmer and easier on an old computer.",
  "Shape it/size": "How far ahead each agent smells: fine, tight lace at the low end, wide sweeping veins at the high end.",
  "Shape it/trails": "How long the trail stays before it fades. Long trails join up into thick veins; short ones leave a busy, fizzing pattern.",
  "Shape it/glow": "How bright the trail is drawn. It changes the picture only, not how the slime behaves.",
  "Colour/colour": "Swap the preset's colours for one of these palettes. The preset's own colours come back when you pick another preset.",
  "Colour/texture": "How the trail is drawn: glow (light on a dark ground), wet relief (a glossy raised surface) or microscope (a stained slide).",
  "Life/species": "How many kinds of slime grow at once. Each has its own colour and rules, and they attract or avoid each other.",
  "Life/randomLife": "Lets the slime's rules wander slowly as it grows, so it keeps changing shape in its own way. Every run wanders differently, and a video replays it exactly.",
  "Life/wildness": "How far random life is allowed to wander from the preset: a little at the low end, almost anything at the top.",
  "Life/draw": "Press and drag on the picture and the slime follows your finger or cursor, as if it smelled food there.",
  "Music/style": "A generated track to grow to: drums and synth, made from the run's seed, so every run plays its own. Pick off for silence.",
  "Music/tempo": "Beats per minute.",
  "Music/volume": "How loud the music plays here. The video gets the same mix.",
  "Music/pump": "How hard each kick drum pushes the slime: a pulse of fresh trail and brightness on the beat. 0 lets it grow without the music.",
  "Video/shape": "The video's shape, all in HD: portrait for phones and stories, square for feeds, wide for screens. The live picture changes shape to match.",
  "Video/seconds": "How long the video runs. Longer takes longer to render.",
  "Video/render": "Renders this run from its start as an MP4 in HD, with the music if it is on, and downloads it. Click again to cancel.",
  "Picture/save": "Saves what is on screen now as a PNG.",
  "Picture/advanced": "Opens the full studio with this preset, your sliders, colours and seed, so you can carry on with every control.",
};

/** Put an ⓘ on every controller that has a tip, with one shared tooltip. */
export function attachTips(gui: GUI, host: HTMLElement): () => void {
  const tip = document.createElement("div");
  tip.className = "studio-tip";
  tip.id = "studio-tip";
  tip.setAttribute("role", "tooltip");
  tip.hidden = true;
  host.appendChild(tip);
  let owner: HTMLElement | null = null;

  const show = (btn: HTMLElement, text: string) => {
    owner = btn;
    tip.textContent = text;
    tip.hidden = false;
    btn.setAttribute("aria-describedby", tip.id);
    // to the left of the icon (the panel is on the right), clamped to the window
    const r = btn.getBoundingClientRect();
    const w = Math.min(300, window.innerWidth - 24);
    tip.style.width = `${w}px`;
    let left = r.left - w - 10;
    if (left < 12) left = Math.min(window.innerWidth - w - 12, r.right + 10);
    if (left < 12) left = 12;
    tip.style.left = `${left}px`;
    const h = tip.offsetHeight;
    tip.style.top = `${Math.max(12, Math.min(window.innerHeight - h - 12, r.top + r.height / 2 - h / 2))}px`;
  };
  const hide = () => {
    owner?.removeAttribute("aria-describedby");
    owner = null;
    tip.hidden = true;
  };

  for (const c of gui.controllersRecursive()) {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const folder = (c.parent as any)._title as string;
    const text = TIPS[`${folder}/${c.property}`] ?? TIPS[c.property];
    if (!text) continue;
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "studio-info";
    btn.textContent = "i";
    // the visible label can change (button states), so read it when needed
    btn.setAttribute("aria-label", "What this does");
    btn.addEventListener("mouseenter", () => show(btn, text));
    btn.addEventListener("mouseleave", hide);
    btn.addEventListener("focus", () => show(btn, text));
    btn.addEventListener("blur", hide);
    btn.addEventListener("keydown", (e) => { if (e.key === "Escape") { e.stopPropagation(); hide(); } });
    btn.addEventListener("click", (e) => { e.stopPropagation(); if (owner === btn) hide(); else show(btn, text); });
    c.domElement.classList.add("has-tip");
    c.domElement.appendChild(btn);
  }
  const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") hide(); };
  const onScroll = () => hide();
  window.addEventListener("keydown", onKey, true); // capture: other handlers may swallow Escape
  window.addEventListener("scroll", onScroll, true);
  return () => {
    window.removeEventListener("keydown", onKey, true);
    window.removeEventListener("scroll", onScroll, true);
    tip.remove();
  };
}
