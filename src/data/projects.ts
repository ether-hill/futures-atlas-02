/**
 * The atlas index. `visibility` decides who sees each entry: `live` is public,
 * `draft` shows only to a signed-in editor (and its URL is closed to everyone
 * else). This is the single source of truth for both, change the word here and
 * the listings, the nav switcher, the contact dropdown and the URL gate follow.
 *
 * `url` makes a card a link; without it the card reads as forthcoming.
 * `date` is the full publish/added date (YYYY-MM-DD), placeholders, adjust freely.
 */

export type ProjectStatus = "live" | "in-progress" | "concept";

/**
 * Publication state, independent of `status` (which describes how finished a
 * project is). `live` = anyone can see it. `draft` = only a signed-in editor
 * sees it listed, and the public is turned away from its URL (see
 * `src/middleware.ts`). Flip a project by changing this one word.
 */
/*
  TYPE-ONLY, and it has to stay that way. scripts/gen-footer.mjs imports this
  file through Node's own ESM loader, which strips types but then resolves
  whatever imports survive — and it wants a file extension that TypeScript's
  bundler resolution will not accept here. A `type` import is erased before
  Node ever sees it. Anything from topics.ts that is needed at RUNTIME is used
  from topics.ts directly, by the component that needs it.
*/
import type { Topic } from "./topics";

export type ProjectVisibility = "live" | "draft";

/**
 * How near a draft is to publishing, as the editors see it. Visibility is
 * unchanged: a draft with a stage is still a draft, gated and unlisted for the
 * public. This only tags its card for editors and groups their listings.
 *
 *  - "ready"       finished enough to publish; listed straight after the live ones
 *  - "needs-work"  wanted, but not publishable as it stands; listed after those
 *
 * A draft with no stage is just a draft and sorts below both.
 */
export type ProjectStage = "ready" | "needs-work";

export const STAGE_LABEL: Record<ProjectStage, string> = {
  ready: "Ready",
  "needs-work": "Needs work",
};

/** The order the staged drafts are read in. Also the order of the two groups. */
export const STAGE_ORDER: ProjectStage[] = ["ready", "needs-work"];

/**
 * What a project IS, as opposed to what it is about.
 *
 * Two axes filter the listing and they answer different questions. This one is
 * "what will I be doing here" — reading, playing, looking, using. `topics` is
 * "what is it about", on the Atlas's shared vocabulary (data/topics.ts).
 * `field` is neither, and is no longer public: see its declaration below.
 */
export type ProjectKind = "visuals" | "game" | "tool" | "story";

export const KIND_LABEL: Record<ProjectKind, string> = {
  visuals: "Visuals",
  game: "Game",
  tool: "Tool",
  story: "Story",
};

/** Listing order, so the filter row does not depend on the data's order. */
export const KIND_ORDER: ProjectKind[] = ["visuals", "game", "tool", "story"];

export interface Project {
  id: string;
  title: string;
  tagline: string;
  year: string;
  date: string; // full date YYYY-MM-DD (used for ordering + display)
  /**
   * INTERNAL ONLY. Nothing a visitor sees reads this any more.
   *
   * It was the caption line on the card, and it had grown to 22 values across
   * 32 projects with 16 used exactly once: a caption that said something
   * different on every card and nothing across the set, which is the same
   * failure data/topics.ts was written to fix, left unfixed on this axis. It
   * was wrong on the live ones too, "AI & risk" captioning both briefing
   * tools. ProjectCard captions with `kind` now, four typed values.
   *
   * It survives only because the staging-only design pages (/home-lab/v4,
   * /mocks) group by it. Do not put it back on anything public, and do not
   * invent a 23rd value for a new project.
   */
  field: string;
  kind: ProjectKind; // what it is: one of four, a filter row
  /**
   * What it is about, on the shared vocabulary. One or two, occasionally three.
   * MAY BE EMPTY, and four of them are: Generatives, Trajectories, Literal
   * Frequency and Social Composer are craft rather than argument, and a subject
   * invented for the sake of a filled row would be worse than an empty one.
   * They are still reachable — the topic row is a filter, not a requirement.
   */
  topics: Topic[];
  status: ProjectStatus;
  visibility: ProjectVisibility; // live = public; draft = editors only
  stage?: ProjectStage; // drafts only: where the launch plan puts it
  url?: string; // external link if it exists
  path?: string; // internal path served within this site (e.g. "/coastlines-2100")
  image?: string; // card thumbnail (else a hatch plate)
  cta?: string; // card link label when live, default "Open the project"
  accent?: string; // optional per-project accent colour (CSS value), set on the project layout
  inHub?: boolean; // true = a route group inside this app (scaffolded), with /<slug>/research + /contact
}

export const projects: Project[] = [
  /*
   * Two concepts, and nothing more than that yet.
   *
   * status "concept" (not "in-progress") is the honest word: there is no work
   * behind either of these, only a question worth asking. Their pages say so in
   * as many words rather than dressing a placeholder up as a preview. Nothing
   * here asserts an answer — the whole point is that the answer is not written.
   */
  /*
   * A bench, not a finished piece: sketches that grow organic forms from an
   * equation, each with its dials exposed, and a gallery of the settings worth
   * keeping (pinned to KV). status "live" because the bench works (an
   * "in-progress" card would read "Forthcoming"); a draft because the project
   * around it has not been made yet.
   */
  /*
   * Cymatics Search: 1,011 images searched out of the Source Library, the
   * Internet Archive and Wikimedia Commons and sorted by the symmetries cymatic
   * figures make. Runs on the Story Maps engine (its files stay in
   * public/story-maps/, its data in people/cymatics-search/) but is its own
   * project at its own URL; the dossier's `ownPath` points its links there.
   */
  {
    id: "cymatics-search",
    title: "Cymatics Search",
    tagline:
      "We searched more than 30,000 images from the Source Library, the Internet Archive and Wikimedia Commons for the symmetries found in cymatic patterns. Here are our 1,000 favourites, grouped by symmetry (3-fold, 4-fold, 6-fold…) and by type: manuscripts, nature, architecture and more.",
    year: "2026",
    date: "2026-12-12",
    field: "Visual research",
    topics: [],
    kind: "visuals",
    status: "live",
    visibility: "live",
    path: "/cymatics-search",
    image: "/projects/cymatics-search.jpg",
  },
  /*
   * A register of archaeology "discovery" claims checked against who knew the
   * place first, with a text checker and a test of how models answer. Its own
   * typed data, source checker and integrity check live in
   * src/data/already-known/; the title is AK_TITLE there.
   */
  {
    id: "already-known",
    title: "Unlost City",
    tagline:
      "Excavating the empire’s myth of discovery. Colonial records turned “we arrived” into “we discovered,” and AI now repeats it as fact, so we’re documenting it and working to correct the record.",
    year: "2026",
    date: "2026-12-03",
    field: "Data & evidence",
    topics: ["Society", "AI"],
    kind: "tool",
    status: "live",
    visibility: "draft",
    path: "/unlost-city",
    cta: "Open the project",
  },
  /*
   * Cymatics and quantum mechanics: the shared wave maths, the walking
   * droplets, and where the analogy breaks. Its own typed data and integrity
   * check live in src/data/standing-waves/; the title is SW_TITLE there.
   */
  {
    id: "standing-waves",
    title: "Standing Waves",
    tagline:
      "Sand on a ringing plate and an electron in an atom follow the same wave maths. How far that likeness goes, where the walking-droplet experiments took it, and where it breaks.",
    year: "2026",
    date: "2026-10-06",
    field: "Sound & physics",
    topics: ["Quantum"],
    kind: "story",
    status: "live",
    visibility: "draft",
    path: "/standing-waves",
    cta: "Read the project",
  },
  {
    id: "specimens",
    title: "Specimens",
    tagline:
      "Lattice shells, minimal surfaces and reaction–diffusion, grown from equations on your graphics card. Turn the dials, pin what is worth keeping.",
    year: "2026",
    date: "2026-10-03",
    field: "Generative form",
    topics: [],
    kind: "visuals",
    status: "live",
    visibility: "draft",
    path: "/specimens",
    cta: "Open the bench",
  },
  /*
   * A replica of Frond Studio's SMA Config (/projects/sma-config): the same
   * engine (src/lib/sma-config/, copied verbatim) and copy, on Atlas tokens.
   */
  {
    id: "sma-config",
    title: "SMA Config",
    tagline:
      "An advanced real-time studio for the Jones (2010) agent-based Physarum slime-mould model — hundreds of thousands of agents on the GPU, with deep live control over sensing, deposition, diffusion and colour.",
    year: "2026",
    date: "2026-12-05",
    field: "Generative form",
    topics: [],
    kind: "tool",
    status: "live",
    visibility: "draft",
    path: "/sma-config",
    image: "/projects/sma-config.jpg", // Frond Studio's own card render
    cta: "Open the studio",
  },
  /*
   * Physarium: a multi-species slime-mould studio, a sibling of SMA Config (its
   * own engine in src/lib/physarium/, SMA's studio shell around it). Species
   * mutate, steer by their own behaviour maps, attract or avoid each other and
   * eat the ground they grow on. The card image is a still from its own render.
   */
  {
    id: "physarium",
    title: "Physarium",
    tagline:
      "A slime-mould studio for several species at once: each mutates and steers by its own rule, they attract or avoid each other, and they eat the ground they grow on. Glow, wet relief or microscope, with motion, metronome and video render.",
    year: "2026",
    date: "2026-12-11",
    field: "Generative form",
    topics: [],
    kind: "tool",
    status: "in-progress",
    visibility: "draft",
    path: "/physarium",
    image: "/projects/physarium.jpg",
    cta: "Open the project",
  },
  /*
   * A replica of the cymatics site's V2 simulator page: the same engine and
   * copy (src/lib/cymatics/, ported from the cymatics repo), on Atlas tokens.
   */
  {
    id: "cymatics-simulator",
    title: "Cymatics Simulator",
    tagline:
      "A dish of water driven from below, in code: the wavelength from the water, the figure from the dish, lit by a ring of LEDs. Dial the frequency and hear the tone.",
    year: "2026",
    date: "2026-10-06",
    field: "Sound & physics",
    topics: [],
    kind: "tool",
    status: "live",
    visibility: "live",
    path: "/cymatics-simulator",
    image: "/projects/cymatics-simulator.jpg", // the simulator's own render, 140 Hz
    cta: "Open the simulator",
  },
  {
    id: "slime-quantum",
    title: "Slime mould and quantum computing",
    tagline:
      "A slime mould in a maze explores every corridor at once. So, we are told, does a quantum computer. The project is about where that comparison breaks down.",
    year: "2026",
    date: "2026-09-01",
    field: "Biology & computation",
    topics: ["Quantum"],
    kind: "story",
    status: "concept",
    visibility: "draft",
    path: "/slime-quantum",
    image: "/projects/slime-quantum.jpg",
  },
  {
    id: "throat-singing-quantum",
    title: "Throat singing and quantum physics",
    tagline:
      "Feynman spent a decade trying to reach Tuva and died two days before the invitation came. The physics, the singing, and an instrument that listens to a voice and draws the quantum picture it is a picture of.",
    year: "2026",
    date: "2026-09-02",
    field: "Sound & physics",
    topics: ["Quantum", "Society"],
    kind: "story",
    status: "live",
    visibility: "draft",
    stage: "needs-work",
    path: "/throat-singing-quantum",
    image: "/projects/throat-singing-quantum.jpg",
    cta: "Read the story",
  },
  /*
   * The studio's own toolchain, played rather than listed.
   *
   * A draft because the games exist and the project around them does not: four
   * boards that loop, no writing, no argument yet. `status: "in-progress"` is
   * the honest word for that — the pieces work, the project has not been made.
   */
  {
    id: "stack-games",
    title: "The stack, as four games",
    tagline:
      "Every tool this studio actually builds with, as bricks. Four boards read the same inventory four ways, and all four cancel on the family rather than on the tool.",
    year: "2026",
    date: "2026-09-02",
    field: "Toolchain & play",
    topics: ["AI"],
    kind: "game",
    status: "in-progress",
    visibility: "live",
    path: "/stack-games",
    image: "/projects/stack-games.jpg",
    cta: "Play the boards",
  },
  {
    id: "doom-score",
    title: "The AI extinction conversation",
    tagline:
      "How talk of AI ending humanity grew from a forum footnote to a flood, 2009 to now, played as sound. Every dot is someone's guess at the chance, played as a note.",
    year: "2026",
    date: "2026-11-19",
    field: "Foresight & evidence",
    topics: ["AI", "Futures"],
    kind: "story",
    status: "live",
    visibility: "live",
    // the home is the score itself, with Play and Read (the chronicle)
    path: "/ai-extinction-conversation",
    image: "/projects/doom-score.jpg",
    cta: "Play the score",
  },
  {
    id: "horizon-scan",
    title: "Horizon Scan",
    tagline:
      "A standing search across open research. Forty topic rules run against OpenAlex and arXiv once a day, and the ones that land in two subjects at once are what turn into projects.",
    year: "2026",
    date: "2026-08-31",
    field: "Foresight & evidence",
    topics: ["Futures"],
    kind: "tool",
    // `status` is how finished the thing is, `visibility` is who may see it.
    // The scan runs, so it is live work held back as a draft, which is what
    // every other draft here is. status "in-progress" makes the card read
    // "Forthcoming" instead of its cta.
    status: "live",
    visibility: "draft",
    path: "/horizon-scan",
    image: "/projects/horizon-scan.jpg",
    cta: "Open the scan",
  },
  {
    id: "glossary",
    title: "Glossary",
    tagline:
      "315 plain definitions for the vocabulary the rest of the Atlas assumes: AI, quantum computing, compute and policy. Written to be read cold.",
    year: "2026",
    date: "2026-08-20",
    field: "Reference",
    topics: ["Quantum", "AI", "Compute & energy"],
    kind: "tool",
    status: "live",
    visibility: "live",
    path: "/glossary",
    image: "/projects/glossary.jpg",
  },
  {
    id: "superposition",
    title: "Quantum Superposition Visuals",
    tagline:
      "Five branching processes from nature, running live. Each one pictures the possibility space rather than a fuzzy object.",
    year: "2026",
    date: "2026-09-01",
    field: "Waves & optics",
    topics: ["Quantum"],
    kind: "visuals",
    status: "live",
    visibility: "draft",
    path: "/superposition",
    image: "/projects/superposition.jpg",
    cta: "Open the fields",
  },
  {
    id: "dramaturge",
    title: "Dramaturge",
    tagline:
      "Short films cut from photographs of the pages of old books. There is no footage: every shot is a scanned leaf and the only movement is the camera crossing it. Every caption is a verbatim sentence from the page behind it, and the model never types one — it cites a sentence and the renderer substitutes the wording, so what is burned into a frame cannot drift from the book.",
    year: "2026",
    date: "2026-09-01",
    field: "Source texts",
    kind: "tool",
    topics: ["Society", "Futures"],
    status: "in-progress",
    visibility: "draft",
    path: "/dramaturge",
    cta: "See the clips",
  },
  {
    id: "shelflife",
    title: "Shop",
    tagline:
      "Pick the aisle, the year and what changed about the world, and take away two prompts that turn a hunch into a product listing from the marketplaces of the future. The keepers land on the shelf.",
    year: "2026",
    date: "2026-08-31",
    field: "Speculative commerce",
    kind: "tool",
    topics: ["Futures", "Society"],
    status: "concept",
    visibility: "draft",
    path: "/shelflife",
    cta: "Open the shop",
  },
  {
    id: "futures-in-figures",
    title: "Futures in Figures",
    tagline:
      "Short, shareable charts about quantum computing and AI. Each one answers one question with real data, and says how sure the numbers are.",
    year: "2026",
    date: "2026-10-05",
    field: "Data & evidence",
    topics: ["Quantum", "AI"],
    kind: "visuals",
    status: "in-progress",
    visibility: "live",
    path: "/futures-in-figures",
    image: "/projects/futures-in-figures.jpg",
    cta: "See the charts",
  },
  {
    id: "interactive-quantum-interference",
    title: "Interactive Quantum Interference",
    tagline:
      "Drop into the water yourself, with a click or a pinch in front of your webcam, and watch ripples add up and cancel out.",
    year: "2026",
    date: "2026-10-06",
    field: "Waves & optics",
    topics: ["Quantum"],
    kind: "visuals",
    status: "in-progress",
    visibility: "live",
    path: "/interactive-quantum-interference",
    image: "/projects/interactive-quantum-interference.jpg",
    cta: "Drop into the water",
  },
  {
    id: "interference",
    title: "Quantum Interference Visuals",
    tagline:
      "Some of quantum mechanics resists visualising. Interference doesn’t. A set of live wave fields, tunable and recolourable, ready to embed.",
    year: "2026",
    date: "2026-08-31",
    field: "Waves & optics",
    topics: ["Quantum"],
    kind: "visuals",
    status: "live",
    visibility: "live",
    path: "/interference",
    image: "/projects/interference.jpg",
    cta: "Open the fields",
  },
  {
    id: "mappings",
    title: "Mappings",
    tagline:
      "One number, a map of records, and the evidence behind every dot. Swap the data domain and the same widgets argue about something else.",
    year: "2026",
    date: "2026-08-31",
    field: "Data & evidence",
    topics: ["Futures"],
    kind: "tool",
    status: "live",
    visibility: "draft",
    path: "/mappings",
    image: "/projects/mappings.jpg",
  },
  {
    id: "magnifica",
    title: "Hypothetica Magnifica",
    tagline:
      "Pope Leo XIV wrote the first papal encyclical on AI. Read it, then sixteen labelled speculative ones from other faith leaders.",
    year: "2026",
    date: "2026-08-11",
    field: "AI & faith",
    topics: ["AI", "Society"],
    kind: "story",
    status: "live",
    visibility: "draft",
    path: "/magnifica",
    image: "/projects/magnifica.jpg",
  },
  {
    id: "odds-of-surviving-ai",
    title: "The Odds",
    tagline:
      "The people who build and study AI have put odds on the risk. Roll the dice, spin the wheel, draw the card, and gamble on our future.",
    year: "2026",
    date: "2026-02-14",
    field: "AI & risk",
    topics: ["AI", "Safety & policy"],
    kind: "game",
    status: "live",
    visibility: "draft",
    stage: "needs-work",
    path: "/theodds", // self-contained bundle served within this site (physically at /odds-of-surviving-ai/)
    image: "/projects/odds-of-surviving-ai.jpg",
    cta: "Play the odds",
  },
  {
    // The Odds' Tegmark card draw on its own: same bundle, one player, no chooser.
    id: "max-tegmark-ai-futures",
    title: "Max Tegmark's AI futures",
    tagline:
      "What happens when AI gets smarter than us? The MIT physicist Max Tegmark sketched twelve futures. Draw one. Three of them end without us.",
    year: "2026",
    date: "2026-11-25",
    field: "AI & risk",
    topics: ["AI", "Futures"],
    kind: "game",
    status: "live",
    visibility: "live",
    path: "/max-tegmark-ai-futures",
    image: "/projects/max-tegmark-ai-futures.jpg",
    cta: "Draw a card",
  },
  {
    id: "signal-reactor",
    title: "Signal Reactor",
    tagline:
      "Name your organisation and get an eight-slide briefing on what quantum and advanced AI actually mean for it.",
    year: "2026",
    date: "2026-07-02",
    field: "AI & risk",
    topics: ["Quantum", "AI"],
    kind: "tool",
    status: "live",
    visibility: "live",
    path: "/signal-reactor",
    image: "/projects/signal-reactor-2.jpg",
  },
  {
    id: "quantum-spark",
    title: "Quantum Spark",
    tagline:
      "Type your industry, get five glimpses of how quantum and next-wave AI could change it. Speculative, not predictive.",
    year: "2026",
    date: "2026-07-03",
    field: "AI & risk",
    topics: ["Quantum", "AI"],
    kind: "tool",
    status: "live",
    visibility: "live",
    path: "/quantum-spark",
    image: "/projects/quantum-spark-2.jpg",
  },
  {
    id: "manipulate-ai-index",
    title: "The Counterfactual Index",
    tagline:
      "The 2026 Stanford AI Index, rebuilt from its own CSVs. Say what you would do about AI and when, then watch sixteen figures answer.",
    year: "2026",
    date: "2026-08-13",
    field: "Manipulate the data",
    topics: ["AI"],
    kind: "tool",
    status: "live",
    visibility: "draft",
    path: "/manipulate-the-data", // static bundle served within this site
    image: "/projects/manipulate-ai-index.jpg",
  },
  {
    id: "manipulate-quantum",
    title: "Counterfactual Quantum",
    tagline:
      "Quantum has no AI Index, so this one is assembled from OpenAlex and the Dutch programme's own reporting. Dutch funding ends in 2028, and six levers ask what follows.",
    year: "2026",
    date: "2026-08-13",
    field: "Manipulate the data",
    topics: ["Quantum", "Government"],
    kind: "tool",
    status: "live",
    visibility: "draft",
    path: "/manipulate-the-data/quantum",
    image: "/projects/manipulate-quantum.jpg",
  },
  {
    id: "manipulate-ai-gigawatts",
    title: "AI Gigawatts",
    tagline:
      "Global AI data centre power as a rising field of light, passing whole countries on the way up. Pick a decision and see the gap it leaves.",
    year: "2026",
    date: "2026-08-13",
    field: "Manipulate the data",
    topics: ["AI", "Compute & energy"],
    kind: "tool",
    status: "live",
    visibility: "draft",
    path: "/manipulate-the-data/ai-gigawatts",
    image: "/projects/manipulate-ai-gigawatts.jpg",
  },
  {
    id: "hyperscale",
    title: "Hyperscale",
    tagline:
      "A management sim about the physical cost of the AI buildout. Power a compute campus in a river valley and answer to the town next door.",
    year: "2026",
    date: "2026-07-01",
    field: "Simulation",
    topics: ["AI", "Compute & energy"],
    kind: "game",
    status: "live",
    visibility: "draft",
    path: "/hyperscale",
    image: "/projects/hyperscale-2.jpg",
  },
  {
    id: "hollow-villages",
    title: "Village Oracle",
    tagline:
      "Write to an oracle about a village losing its people. It answers with a cited plan and a picture of the place in 2050.",
    year: "2026",
    date: "2026-04-10",
    field: "Rural futures",
    topics: ["Futures", "Society"],
    kind: "story",
    status: "live",
    visibility: "draft",
    path: "/village-oracle", // the full project, served within this site
    image: "/projects/hollow-villages.jpg",
  },
  {
    id: "generatives",
    title: "Generatives",
    tagline:
      "A lab of animated treatments as a part of the Atlas's visual language. Tune one, size it to any banner, and paste the embed wherever you need it.",
    year: "2026",
    date: "2026-06-19",
    field: "Generative visuals",
    topics: [],
    kind: "visuals",
    /*
     * Was "in-progress", which made the card read "Forthcoming" while the card
     * still linked through (status only sets the label, ProjectCard wraps any
     * entry with a `path`). So a working tool, listed publicly and linked from
     * the footer, told visitors it did not exist yet, under a tagline telling
     * them to paste the embed. It ships and it works, so it is live.
     */
    status: "live",
    visibility: "live",
    path: "/generatives", // self-contained Vite static bundle (dashboard + embed player)
    image: "/projects/generatives-4.jpg",
    cta: "Open the lab",
  },
  {
    id: "swipe-the-future",
    title: "Swipe the Future",
    tagline:
      "Has this already happened, or not yet? Forty sourced claims, half of them older than you might guess. Swipe, see where you land, and see what is commonly guessed wrong.",
    year: "2026",
    date: "2026-06-23",
    field: "Calibration",
    topics: ["Futures"],
    kind: "game",
    status: "live",
    visibility: "live",
    path: "/swipe-the-future",
    image: "/projects/swipe-the-future.jpg",
  },
  {
    id: "swipe-v1",
    title: "Swipe the Future v1",
    tagline:
      "The first version, frozen. Pick a job, swipe Believe or Doubt on six claims, and get a calibration score.",
    year: "2026",
    date: "2026-06-23",
    field: "Calibration",
    topics: ["Futures"],
    kind: "game",
    status: "live",
    visibility: "draft",
    path: "/swipe-v1",
    image: "/projects/swipe-v1.jpg",
  },
  {
    id: "trajectories",
    title: "Trajectories",
    tagline:
      "Thousands of luminous filaments reach from a boiling core to a shell, bending as they go. A WebGL take on Jeongho Park's Collective Trajectories.",
    year: "2026",
    date: "2026-06-28",
    field: "Generative visuals",
    topics: [],
    kind: "visuals",
    status: "live",
    visibility: "draft",
    path: "/trajectories",
    image: "/projects/trajectories.jpg",
  },
  {
    id: "quantum-lag",
    title: "Quantum Lag",
    tagline:
      "Place twenty claims about quantum technology on a timeline, then see where they really sit. Most people file finished work in the future.",
    year: "2026",
    date: "2026-08-13",
    field: "AI & risk",
    topics: ["Quantum", "Futures"],
    kind: "game",
    status: "live",
    visibility: "draft",
    path: "/quantum-lag",
    image: "/projects/quantum-lag.jpg",
  },
  {
    id: "quantum-dominance",
    title: "Quantum Dominance",
    tagline:
      "One official post about quantum dominance, two lenses. Pick The Dystopia or The Backfire and explore futures anchored to the record.",
    year: "2026",
    date: "2026-06-24",
    field: "AI & risk",
    topics: ["Quantum", "Government"],
    kind: "story",
    status: "live",
    visibility: "draft",
    path: "/quantum-dominance",
    image: "/projects/quantum-dominance.jpg",
  },
  {
    id: "woodchipper",
    title: "Woodchipper Futures",
    tagline:
      "Take the chair in January 2025 and decide what happens to USAID. Abolish, freeze, audit or reform, and watch the outcomes branch out.",
    year: "2026",
    date: "2026-06-23",
    field: "AI & risk",
    topics: ["Government", "Society"],
    kind: "game",
    status: "live",
    visibility: "draft",
    path: "/woodchipper",
    image: "/projects/woodchipper.jpg",
  },
  {
    id: "actually-hard-questions",
    title: "Hard Questions",
    tagline:
      "A workshop tool dressed as Anthropic's homepage. Hang a room's hardest AI questions on their five headings, beside what they published there.",
    year: "2026",
    date: "2026-08-13",
    field: "Public engagement",
    topics: ["AI", "Society"],
    kind: "tool",
    status: "live",
    visibility: "draft",
    stage: "needs-work",
    path: "/actually-hard-questions", // hand-authored static bundle, served within this site
    image: "/projects/actually-hard-questions.jpg",
  },
  {
    id: "underground-intelligence",
    title: "Underground Intelligence",
    tagline:
      "An investigation into the systems running beneath everyday life, where every claim links back to the source it came from.",
    year: "2025",
    date: "2025-11-30",
    field: "Systems & evidence",
    topics: ["Society"],
    kind: "story",
    status: "live",
    visibility: "draft",
    stage: "needs-work",
    path: "/underground-intelligence", // the full project, served within this site
    image: "/projects/underground-intelligence.jpg",
  },
  {
    id: "quantum-sandbox",
    title: "Quantum Sandbox",
    tagline:
      "A prototyping dashboard for quantum generative systems. Every amplitude is drawn as colour, with magnitude as density and phase as hue.",
    year: "2026",
    date: "2026-05-28",
    field: "Quantum & computation",
    topics: ["Quantum"],
    kind: "visuals",
    status: "in-progress",
    visibility: "draft",
    path: "/quantum-sandbox", // self-contained Vite static bundle served within this site
    image: "/projects/quantum-sandbox.jpg",
  },
  {
    id: "literal-frequency",
    title: "Literal Frequency",
    tagline:
      "Load any book from the open Source Library archive and see what its vocabulary looks like from four angles.",
    year: "2026",
    date: "2026-06-22",
    field: "Data visualisation",
    topics: [],
    kind: "visuals",
    status: "in-progress",
    visibility: "draft",
    path: "/literal-frequency", // self-contained Vite static bundle served within this site
    image: "/projects/literal-frequency.jpg",
  },
  {
    id: "sourcelibrary",
    title: "Source Library × Futures Atlas Recommended Reading",
    tagline:
      "Fifty works from the Source Library, read as early versions of what the rest of the Atlas works on: mechanical reasoning, automata, the physics that became quantum, and prediction as a practice.",
    year: "2026",
    date: "2026-09-01",
    field: "History & foresight",
    topics: ["Futures", "Society"],
    kind: "tool",
    status: "live",
    visibility: "draft",
    stage: "ready",
    path: "/sourcelibrary",
    image: "/projects/sourcelibrary.jpg",
    cta: "Open the shelf",
  },
  {
    id: "social-composer",
    title: "Social Composer",
    tagline:
      "A composer for social posts with motion and PNG, GIF and video export. Paste any article URL and it pulls the reusable pieces out.",
    year: "2026",
    date: "2026-06-17",
    field: "Creative tools",
    topics: [],
    kind: "tool",
    status: "live",
    visibility: "draft",
    path: "/social-composer", // self-contained Next static export served within this site
    image: "/projects/social-composer.jpg",
  },
];

/**
 * Display order: newest first, everywhere.
 *
 * This used to be the array order above, curated by hand — which drifted, as a
 * hand-kept order does. The Odds (February) had ended up second while three
 * projects from August sat below it, so the listing no longer answered the
 * question a visitor actually asks first: what is new here?
 *
 * Sorted by `date`, descending. Array.prototype.sort is stable, so projects
 * sharing a date keep the curated order above as their tiebreak — five carry
 * 2026-08-13, and that is what decides between them.
 *
 * Everything downstream derives from this: liveProjects, draftProjects,
 * visibleProjects, editorOrdered, the /projects grid, the homepage strip and
 * the project switcher. Change the order here, not at a call site.
 */
export const projectsOrdered: Project[] = [...projects].sort((a, b) =>
  b.date.localeCompare(a.date),
);

/** Live projects kept off the homepage strip. They stay on /projects. */
const OFF_HOMEPAGE = ["glossary"];

/** Everything the public may see, newest first like every other listing. */
export const liveProjects: Project[] = projectsOrdered.filter((p) => p.visibility === "live");

/**
 * The homepage strip. The same shelf, minus the projects that earn their place
 * on /projects but not in the first six a visitor meets — the Glossary is a
 * reference the rest of the Atlas leans on, and leading with a word list sells
 * the site short.
 */
export const homepageProjects: Project[] = liveProjects.filter(
  (p) => !OFF_HOMEPAGE.includes(p.id),
);

/**
 * The running order inside the staged groups, stated here so the dates on the
 * cards stay real. A staged draft missing from
 * this list keeps its date position at the end of its group.
 */
const DRAFT_ORDER = [
  // ready
  "cymatics-simulator",
  "interactive-quantum-interference",
  "futures-in-figures",
  "stack-games",
  "sourcelibrary",
  // needs work
  "odds-of-surviving-ai",
  "underground-intelligence",
  "actually-hard-questions",
  "throat-singing-quantum",
];

/** Unpublished work, listed only for a signed-in editor: ready first, then the
 *  ones that need work, then every other draft, newest first. */
export const draftProjects: Project[] = (() => {
  const group = (p: Project) => (p.stage ? STAGE_ORDER.indexOf(p.stage) : STAGE_ORDER.length);
  const rank = new Map(DRAFT_ORDER.map((id, i) => [id, i] as const));
  return projectsOrdered
    .filter((p) => p.visibility === "draft")
    .sort((a, b) => group(a) - group(b) || (rank.get(a.id) ?? 1e6) - (rank.get(b.id) ?? 1e6));
})();

/** Drafts at one stage, in running order. */
export function draftsAt(stage: ProjectStage): Project[] {
  return draftProjects.filter((p) => p.stage === stage);
}

/** Drafts with no stage yet. */
export const unstagedDrafts: Project[] = draftProjects.filter((p) => !p.stage);

/** The list for the current viewer: editors get everything, the public gets live only. */
export function visibleProjects(isEditor: boolean): Project[] {
  return isEditor ? projectsOrdered : liveProjects;
}

/** The full listing regrouped for an editor: what the public sees first, drafts
 *  after. Curated order is kept inside each group. */
export const editorOrdered: Project[] = [...liveProjects, ...draftProjects];

/** The distinct category tags (from `field`) present in a given list. */
export function fieldsOf(items: Project[]): string[] {
  return Array.from(new Set(items.map((p) => p.field)));
}

/** The kinds present in a list, in KIND_ORDER rather than data order. */
export function kindsOf(items: Project[]): ProjectKind[] {
  const present = new Set(items.map((p) => p.kind));
  return KIND_ORDER.filter((k) => present.has(k));
}

/** The distinct category tags across the public listing. */
export const projectFields: string[] = fieldsOf(liveProjects);

/** In-site paths belonging to draft projects, what the middleware gate closes. */
// Paths closed like a draft project's although their project is live: The AI extinction conversation is public at its
// home and its chronicle, and its trial pages stay closed (open on staging previews via PREVIEW_PUBLIC).
const DRAFT_TRIALS = [
  "/ai-extinction-conversation/play-v02",
  "/ai-extinction-conversation/play-v03",
  "/ai-extinction-conversation/play-response",
  "/ai-extinction-conversation/response",
  "/ai-extinction-conversation/pages",
  "/doom-score-v02",
];
// The reverse: pages that are public although their project is a draft. The Odds is a draft, but its
// stats and research pages are linked from the live Max Tegmark's AI futures game, so they must answer.
// Exact paths, not prefixes.
const PUBLIC_UNDER_DRAFT = ["/theodds/stats", "/theodds/research"];
export const draftPaths: string[] = [...draftProjects.flatMap((p) => (p.path ? [p.path] : [])), ...DRAFT_TRIALS];

/**
 * True if `pathname` is a draft project's page (the path itself or anything
 * under it). Runs in Edge middleware, so it stays plain string work.
 */
export function isDraftPath(pathname: string): boolean {
  const bare = pathname.length > 1 ? pathname.replace(/\/+$/, "") : pathname;
  if (PUBLIC_UNDER_DRAFT.includes(bare)) return false;
  return draftPaths.some((base) => pathname === base || pathname.startsWith(`${base}/`));
}

/** "2026-06-20" → "20 Jun 2026". */
export function formatProjectDate(iso: string): string {
  const [y, m, d] = iso.split("-").map(Number);
  const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  if (!y || !m || !d) return iso;
  return `${d} ${months[m - 1]} ${y}`;
}

/** The shared Project dropdown list for every contact form across the family.
 *  Adding a live project (with a `path`) makes it appear here automatically;
 *  drafts stay out of it, since the public can't reach them. */
export const contactProjects: string[] = [
  "Futures Atlas",
  ...liveProjects.filter((p) => p.path).map((p) => p.title),
  "Another project / general",
];
