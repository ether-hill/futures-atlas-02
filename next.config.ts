import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /*
   * Let a second dev server use its own build directory.
   *
   * Two `next dev` processes on one checkout share `.next`, and each one's
   * compiler prunes the other's output: a request lands on a route whose
   * `page.js` the other process has just deleted and you get
   *   ENOENT ... .next/server/app/(atlas)/<route>/page.js
   * as an intermittent 404 or 500 that clears on reload and comes straight
   * back. It looks like a bug in the page and is not.
   *
   * That happens whenever two editors, or two agent sessions, have this repo
   * open at once. `NEXT_DIST_DIR=.next-b PORT=3xxx npm run dev` gives the second
   * one its own tree. Unset, nothing changes.
   */
  distDir: process.env.NEXT_DIST_DIR || ".next",

  // futures-atlas-core ships TSX source; Next must transpile it.
  transpilePackages: ["futures-atlas-core"],

  // mupdf is a wasm bundle (the horizon scan renders a paper's first page for a
  // thumbnail). Left to webpack it gets rewritten and the glue code breaks at
  // runtime; leave it to Node's own resolver.
  serverExternalPackages: ["mupdf"],

  // The homepage stack banner inlines public/logos/*.svg on the server
  // (mocks/stack-games/marks.ts); ship them with the function.
  outputFileTracingIncludes: { "/": ["./public/logos/*.svg"] },

  /*
   * Take webpack off its WebAssembly hasher.
   *
   * Builds were failing intermittently on Vercel with
   *   TypeError: Cannot read properties of undefined (reading 'length')
   *     at WasmHash._updateWithBuffer
   * — webpack's wasm xxhash64 receiving an empty buffer while hashing modules.
   * It is a flake, not a fault in this repo: the identical commit 90a6ec1
   * failed, failed again on redeploy, and passed on a third attempt, and every
   * failing commit builds cleanly here on the same Node (v24.15.0), including
   * with public/ fully populated by the sub-app builds.
   *
   * sha256 is Node's own crypto rather than the wasm module, so the failure
   * mode disappears. It costs a little build time and changes nothing about
   * the output beyond internal chunk hashes.
   */
  webpack: (config) => {
    config.output.hashFunction = "sha256";
    return config;
  },

  // Baked once per deployment. No longer the footer's "last updated" date —
  // that is generated into the footer markup itself by scripts/gen-footer.mjs,
  // so the host and every sub-app quote the same one. Kept because it is a
  // deploy stamp anything else can read.
  env: { NEXT_PUBLIC_BUILD_DATE: new Date().toISOString() },

  // Both sub-projects are served from THIS deployment as self-contained static
  // bundles under public/ — no proxies, no separate Vercel projects. These
  // rewrites resolve the bundles' clean entry URLs to their index.html.
  //   • /hollow-villages/*        → Next static export (basePath baked in)
  //   • /underground-intelligence → single-page static app (client tab routing)
  // The UI :tab rewrite matches the four tab routes EXACTLY, so real assets at
  // /underground-intelligence/research/<file> still fall through to static.
  async rewrites() {
    return {
      beforeFiles: [
        { source: "/village-oracle", destination: "/village-oracle/index.html" },
        { source: "/village-oracle/oracle", destination: "/village-oracle/oracle/index.html" },
        { source: "/village-oracle/research", destination: "/village-oracle/research/index.html" },
        { source: "/underground-intelligence", destination: "/underground-intelligence/index.html" },
        {
          source: "/underground-intelligence/:tab(story|dashboard|research)",
          destination: "/underground-intelligence/index.html",
        },
        // The Odds — canonical /theodds routes. The bundle physically lives at
        // /odds-of-surviving-ai/ (keeping its <base href> so assets resolve); the
        // per-player files give crawlers route-specific OG metadata.
        { source: "/theodds", destination: "/odds-of-surviving-ai/index.html" },
        { source: "/theodds/all", destination: "/odds-of-surviving-ai/index.html" },
        { source: "/theodds/dario-amodei", destination: "/odds-of-surviving-ai/p/dario-amodei.html" },
        { source: "/theodds/elon-musk", destination: "/odds-of-surviving-ai/p/elon-musk.html" },
        { source: "/theodds/max-tegmark", destination: "/odds-of-surviving-ai/p/max-tegmark.html" },
        { source: "/theodds/research", destination: "/odds-of-surviving-ai/research.html" },
        { source: "/theodds/stats", destination: "/odds-of-surviving-ai/stats.html" },
        // Max Tegmark's AI futures: The Odds' card draw as a project of its own,
        // the same bundle locked to one player (it reads the path).
        { source: "/max-tegmark-ai-futures", destination: "/odds-of-surviving-ai/p/max-tegmark-ai-futures.html" },
        // Interference — hand-authored static bundle (gallery + embed.html player)
        { source: "/interference", destination: "/interference/index.html" },
        // …/solo is the same bundle with the global bar and footer left off, for
        // sharing the fields on their own. The page reads the path itself.
        // /interference/solo REDIRECTS now; see redirects() below.
        // Interactive Quantum Interference — hand-authored static bundle (click or webcam pinch)
        { source: "/interactive-quantum-interference", destination: "/interactive-quantum-interference/index.html" },
        { source: "/superposition", destination: "/superposition/index.html" },
        // Throat singing and quantum physics — hand-authored static bundle (article + the Overtone instrument)
        { source: "/throat-singing-quantum", destination: "/throat-singing-quantum/index.html" },
        { source: "/throat-singing-quantum/visualiser", destination: "/throat-singing-quantum/visualiser.html" },
        // Quantum Sandbox — single-page Vite static app (base path baked in)
        { source: "/quantum-sandbox", destination: "/quantum-sandbox/index.html" },
        // Generatives — Vite static app; the dashboard + a separate embed.html player
        { source: "/generatives", destination: "/generatives/index.html" },
        // Cymatics Search: runs on the Story Maps engine but is its own project. Its
        // files live in public/story-maps/ (the pages' <base>); the dossier's ownPath
        // points its links here. The map's slug is read from the path.
        // its own copy of person.html, carrying its share card (scripts/inject-og.mjs)
        { source: "/cymatics-search", destination: "/story-maps/cymatics-search.html" },
        { source: "/cymatics-search/raw", destination: "/story-maps/raw.html" },
        // Literal Frequency — Vite static app (Source Library word-frequency viz)
        { source: "/literal-frequency", destination: "/literal-frequency/index.html" },
        // Hyperscale — Vite static app (data-center management sim)
        { source: "/hyperscale", destination: "/hyperscale/index.html" },
        // Trajectories — Vite static app (generative filament sphere)
        { source: "/trajectories", destination: "/trajectories/index.html" },
        // Mappings — Vite static app (MPV-style evidence site, pluggable datasets)
        { source: "/mappings", destination: "/mappings/index.html" },
        // Actually Hard Questions — hand-authored static bundle (hash-routed single page)
        { source: "/actually-hard-questions", destination: "/actually-hard-questions/index.html" },
        // Social Composer — Next static export (basePath baked in, trailingSlash)
        { source: "/social-composer", destination: "/social-composer/index.html" },
        { source: "/social-composer/about", destination: "/social-composer/about/index.html" },
        { source: "/social-composer/village-oracle", destination: "/social-composer/village-oracle/index.html" },
        // Swipe the Future — Next static export (basePath baked in, trailingSlash)
        // The Counterfactual Index — one static bundle, three atlas entries.
        { source: "/manipulate-the-data", destination: "/manipulate-the-data/index.html" },
        {
          source: "/manipulate-the-data/quantum",
          destination: "/manipulate-the-data/quantum/index.html",
        },
        {
          source: "/manipulate-the-data/ai-gigawatts",
          destination: "/manipulate-the-data/ai-gigawatts/index.html",
        },

        { source: "/swipe-the-future", destination: "/swipe-the-future/index.html" },
        { source: "/swipe-the-future/stats", destination: "/swipe-the-future/stats/index.html" },
        // Swipe the Future v1 — the original game, frozen. Draft-gated.
        { source: "/swipe-v1", destination: "/swipe-v1/index.html" },
        // Woodchipper Futures — Next static export (USAID cuts scenario engine)
        { source: "/woodchipper", destination: "/woodchipper/index.html" },
        // Quantum Dominance — Next static export (graphic-novel scenario explorer)
        { source: "/quantum-dominance", destination: "/quantum-dominance/index.html" },
        // Signal Reactor — Next static export (foresight briefing generator;
        // its generate API runs in THIS app at /api/signal-reactor/*)
        { source: "/signal-reactor", destination: "/signal-reactor/index.html" },
        // Quantum Spark — Next static export (inspirational insight generator;
        // its spark API runs in THIS app at /api/quantum-spark/*)
        { source: "/quantum-spark", destination: "/quantum-spark/index.html" },
        // Magnifica — Vite bundle (one real encyclical, sixteen predicted answers)
        { source: "/magnifica", destination: "/magnifica/index.html" },
        // Quantum Lag — Next static export (the timeline instrument). It is
        // built into public/quantum-lag by build-subapps.sh but had no rewrite,
        // so its own path 404'd for everyone, editors included.
        { source: "/quantum-lag", destination: "/quantum-lag/index.html" },
        { source: "/quantum-lag/study", destination: "/quantum-lag/study/index.html" },
      ],
    };
  },

  // The shared nav/footer/share bundle is referenced by a fixed path on every
  // page (host + sub-apps), so it must always revalidate — otherwise a browser
  // keeps a stale atlas-nav.js and misses updates (e.g. the global Share tool).
  async headers() {
    return [
      // Site-wide noindex. The atlas is draft work sent to specific people, so
      // every response — pages, the static sub-app bundles under public/, the
      // OG images — carries the header, not just the Next-rendered routes.
      {
        source: "/:path*",
        headers: [
          /*
           * Production is indexable; every other environment is not. Preview
           * and staging serve the same routes from another hostname, so an
           * indexed copy of them is a duplicate of the real site. Moves
           * together with app/robots.ts and `robots` in app/layout.tsx.
           */
          ...(process.env.VERCEL_ENV === "production"
            ? []
            : [{ key: "X-Robots-Tag", value: "noindex, nofollow, noarchive, nosnippet, noimageindex" }]),
          // Browsers must take our word for what a response is. Several routes
          // return JSON assembled from model output and the sub-app bundles
          // serve a lot of user-supplied-looking strings, and sniffing is how
          // one of those gets re-read as HTML and run.
          { key: "X-Content-Type-Options", value: "nosniff" },
          // The full URL of a page here can name an unreleased project, so it
          // goes to other origins as the bare origin. Same-origin navigation
          // keeps the whole path, which is what the internal pages rely on.
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          // Nothing on the site asks where you are, so that is switched off
          // outright, for this page and for anything it frames. The camera is
          // (self) because /interactive-quantum-interference tracks your hand
          // to drop into the pond; with camera=() the browser refuses
          // getUserMedia without ever showing the permission prompt.
          // The microphone is (self) rather than () because the Overtone
          // visualiser at /throat-singing-quantum listens to you sing; denying
          // it here would break that page silently, with no console error that
          // points back at this file. interest-cohort is the legacy FLoC opt
          // out: ignored by current browsers, harmless, still worth stating.
          {
            key: "Permissions-Policy",
            value: "camera=(self), geolocation=(), microphone=(self), interest-cohort=()",
          },
        ],
      },
      // Framing, and only where it is safe to forbid.
      //
      // There is deliberately no site-wide X-Frame-Options or frame-ancestors:
      // /interference/embed.html and /generatives/embed.html EXIST to be put in
      // someone else's page, and /prism/embed.html redirects to the second of
      // them for embeds already out in the world. A blanket rule would break
      // all three, and it would break them on other people's sites, where
      // nobody here would see it happen.
      //
      // What is worth denying is the handful of pages with a session behind
      // them: the sign-in form, the editor overview and the style-guide panel
      // that writes token overrides. Those are the only surfaces where a
      // click landing somewhere the visitor did not intend would do anything,
      // and none of them is ever embedded.
      ...["/admin", "/editor", "/style-guide"].map((base) => ({
        source: `${base}/:path*`,
        headers: [
          { key: "X-Frame-Options", value: "DENY" },
          { key: "Content-Security-Policy", value: "frame-ancestors 'none'" },
        ],
      })),
      {
        source: "/atlas-nav.:ext(js|css)",
        headers: [{ key: "Cache-Control", value: "public, max-age=0, must-revalidate" }],
      },
      // The shared footer, fetched by atlas-nav.js on every sub-app page. Same
      // rule and the same reason as the nav bundle above: it is referenced by a
      // fixed path from bundles that deploy on their own schedule, so a cached
      // copy means a sub-app keeps showing last week's footer — which is how
      // the site ends up looking like it has two of them again.
      {
        source: "/atlas-footer.html",
        headers: [{ key: "Cache-Control", value: "public, max-age=0, must-revalidate" }],
      },
    ];
  },

  // Generatives was formerly "Prism" at /prism — keep old links + embeds working.
  async redirects() {
    return [
      // Physarium was Physaria (/physaria) until 2026-12-15. Every old page and
      // file redirects; the browser keeps the #s=… of an old share link.
      { source: "/physaria", destination: "/physarium", permanent: true },
      { source: "/physaria/:path*", destination: "/physarium/:path*", permanent: true },
      { source: "/projects/physaria.jpg", destination: "/projects/physarium.jpg", permanent: true },
      // Cymatics Search was Cymatic Search at /cymatic-search until 2026-12-13.
      // Temporary: the project is a draft and may move again.
      { source: "/cymatic-search", destination: "/cymatics-search", permanent: false },
      { source: "/cymatic-search/:page(film|raw)", destination: "/cymatics-search/:page", permanent: false },
      // Unlost City folded four pages into two on 2026-12-04. Temporary, not
      // permanent: the project is a draft and its pages may move again.
      // Unlost City moved from /already-known on 2026-12-04. Old pages first
      // (they went straight to their replacements), then everything else.
      { source: "/already-known/register", destination: "/unlost-city", permanent: true },
      { source: "/already-known/check", destination: "/unlost-city", permanent: true },
      { source: "/already-known/method", destination: "/unlost-city/about", permanent: true },
      { source: "/already-known/sources", destination: "/unlost-city/research", permanent: true },
      { source: "/already-known", destination: "/unlost-city", permanent: true },
      { source: "/already-known/:path*", destination: "/unlost-city/:path*", permanent: true },
      { source: "/unlost-city/evidence", destination: "/unlost-city/claims", permanent: true },
      { source: "/unlost-city/register", destination: "/unlost-city", permanent: false },
      { source: "/unlost-city/check", destination: "/unlost-city", permanent: false },
      { source: "/unlost-city/method", destination: "/unlost-city/about", permanent: false },
      { source: "/unlost-city/sources", destination: "/unlost-city/research", permanent: false },
      // The shared staging preview has ONE address, futures-atlas-staging.vercel.app
      // (a project domain bound to the `staging` branch). Vercel also mints a
      // branch alias for every branch and that one cannot be switched off, so
      // it forwards here instead of being a second front door to the same build.
      {
        source: "/:path*",
        has: [{ type: "host", value: "futures-atlas-02-git-staging-frond-studio.vercel.app" }],
        destination: "https://futures-atlas-staging.vercel.app/:path*",
        permanent: true,
      },
      /*
       * The site's address is futures-atlas.com. The .vercel.app that served it
       * before the domain landed cannot be switched off, so it forwards rather
       * than standing as a second front door to the same pages: two hostnames
       * serving one site splits links and, once indexing opens, duplicates
       * every page. The host is matched EXACTLY, so preview and branch
       * deployments (…-git-<branch>-….vercel.app) are untouched and can still
       * be opened directly.
       */
      {
        source: "/:path*",
        has: [{ type: "host", value: "futures-atlas.vercel.app" }],
        destination: "https://futures-atlas.com/:path*",
        permanent: true,
      },
      /*
       * The project's ORIGINAL Vercel alias, and the same argument. This one was
       * missed: futures-atlas-02.vercel.app was still answering 200 with the
       * production build, so the site had two open front doors rather than one.
       * The canonical link on each page already named futures-atlas.com, which
       * is a hint a crawler may ignore; a 308 is not a hint. Matched exactly, so
       * branch deployments (futures-atlas-02-git-<branch>-….vercel.app) are
       * untouched and staging can still be opened directly.
       */
      {
        source: "/:path*",
        has: [{ type: "host", value: "futures-atlas-02.vercel.app" }],
        destination: "https://futures-atlas.com/:path*",
        permanent: true,
      },
      /*
       * Solo mode had its own URL, serving the same document as /interference
       * with the surrounding page stripped out: no bar, no footer, no links at
       * all. Shared on its own it was a dead end, so anyone opening the link
       * cold had no route into the site, and it put a second address on one
       * page. It forwards to the project now. The `?solo=1` parameter still
       * works on /interference for anyone who wants the bare field.
       */
      { source: "/interference/solo", destination: "/interference", permanent: true },
      { source: "/prism", destination: "/generatives", permanent: true },
      // The Doom Score was renamed The AI extinction conversation on 2026-11-25.
      // Only the pages move: /doom-score/{thumbs,grabs,people,cards} are still
      // the image folders, so no catch-all here.
      { source: "/doom-score", destination: "/ai-extinction-conversation", permanent: true },
      {
        source: "/doom-score/:page(chronicle|play-v02|play-v03|play-response|response|pages)",
        destination: "/ai-extinction-conversation/:page",
        permanent: true,
      },
      // The Source Library reading guide was first shared, as a draft, under
      // /ancestors. Not permanent: the old name was never public.
      { source: "/ancestors", destination: "/sourcelibrary", permanent: false },
      { source: "/ancestors/:path*", destination: "/sourcelibrary", permanent: false },
      // The Counterfactual Index became Manipulate the data, and its
      // single-figure story stopped being called /one. The old paths were only
      // ever shared as previews, so these are cheap insurance on a bookmark.
      {
        source: "/counterfactual/one",
        destination: "/manipulate-the-data/ai-gigawatts",
        permanent: true,
      },
      { source: "/counterfactual", destination: "/manipulate-the-data", permanent: true },
      {
        source: "/counterfactual/:path*",
        destination: "/manipulate-the-data/:path*",
        permanent: true,
      },
      // The blog and the feed were two views of the same posts; the feed won,
      // so the blog is gone and its posts live at /feed/<slug>. These two rules
      // are all that remains of it — old links are already out in the world.
      { source: "/blog", destination: "/feed", permanent: true },
      { source: "/blog/:slug", destination: "/feed/:slug", permanent: true },
      // Gigawatt became THE Hyperscale (the older sim was retired from the site)
      { source: "/gigawatt", destination: "/hyperscale", permanent: true },
      { source: "/gigawatt/:path*", destination: "/hyperscale/:path*", permanent: true },
      { source: "/prism/:path*", destination: "/generatives/:path*", permanent: true },
      { source: "/visualize", destination: "/literal-frequency", permanent: true },
      { source: "/visualize/:path*", destination: "/literal-frequency/:path*", permanent: true },
      // The Odds moved to /theodds — keep the old entry URLs working. (Only the
      // two HTML entry points redirect; the bundle's own assets at
      // /odds-of-surviving-ai/* are served directly and must NOT be matched.)
      { source: "/odds-of-surviving-ai", destination: "/theodds", permanent: true },
      { source: "/odds-of-surviving-ai/research", destination: "/theodds/research", permanent: true },
      // The Hollow Villages was renamed Village Oracle — keep old links working.
      { source: "/hollow-villages", destination: "/village-oracle", permanent: true },
      { source: "/hollow-villages/:path*", destination: "/village-oracle/:path*", permanent: true },
      // the Village Oracle composer route was renamed to match the project
      { source: "/social-composer/hollow-villages", destination: "/social-composer/village-oracle", permanent: true },
    ];
  },
};

export default nextConfig;
