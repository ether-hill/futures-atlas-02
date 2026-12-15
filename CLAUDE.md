# futures-atlas-02

Consumer of **futures-atlas-core** (the shared design system) and host of the
runtime theming store + the `/style-guide` control panel.

## Design system rules (inherited from futures-atlas-core)

- **Defaults live in `futures-atlas-core/src/tokens.css`.** Runtime overrides
  live in the KV store and are SSR-injected as `<style id="fa-overrides">` by the
  root layout on every request.
- **Never hardcode a hex / oklch colour, a px design value, or a font-family in a
  component.** Reference a semantic token: a `--c-*` / Tailwind token (which now
  resolve to core's `--bg`/`--text`/`--accent`/…) or a core `fa-*` class.
  Re-skin via tokens (defaults in core, or live via `/style-guide`) — not by
  editing components.
- The app's `src/app/globals.css` now only *maps* its Tailwind tokens onto core's
  semantic tokens; it contains **no literal colour values**.

### There are FOUR copies of core, and they have drifted

`packages/futures-atlas-core` is the host's. `hollow-villages/`,
`manipulate-the-data/` and `quantum-lag/` each carry their own
`vendor/futures-atlas-core`. The three vendored copies share one `tokens.css`
and the host's is different: the host moved to cool near-black neutrals
(`--fa-ink: #17181b`) and added `--brand`, while the vendored copies kept the
warm ones (`#211e18`). `index.ts` has diverged in BOTH directions (the host
exports `FaLogoMark`, the vendored copies export `VideoEmbed`/`youTubeId`).

So "one set of tokens drives everything" is **not true today** — do not write it
in new copy. Unifying them is a real change with visual consequences for three
live sub-apps, so it is a deliberate piece of work, not a tidy-up: resync the
three onto the host's copy and re-check each app's palette, or keep one copy and
give each app a token overlay (which is what Quantum Lag already does).

A sub-app's `file:` dependency must point at ITS OWN vendored copy. Quantum Lag
pointed at `file:./packages/futures-atlas-core`, a path that does not exist
inside `quantum-lag/`, and failed a clean build on
`Can't resolve 'futures-atlas-core/tokens.css'` — which fails the whole deploy.

### Greppable enforcement (should be empty outside globals/tokens)
```sh
# theme colour literals in app components
grep -rnE '#[0-9a-fA-F]{3,8}\b|oklch\(' src/components src/app --include='*.tsx'
```
(The hero scrims use rgba(0,0,0,…) over a photo — documented texture, not a token.)

## Migration status (phased — do not big-bang refactor)

- Colours + fonts already flow through core tokens (existing utilities resolve to
  them and reflect live overrides).
- Type-size / spacing utilities in the app's own pages are still Tailwind
  arbitrary values; migrate them onto core tokens **only when explicitly asked**.
- New work should use `futures-atlas-core` components/templates and tokens.

## Runtime theming wiring

- `src/lib/store.ts` — Vercel KV (Upstash) read/write; degrades gracefully if KV
  env is absent.
- `src/app/api/tokens/route.ts` — GET (public) / POST (save·reset, protected).
- `src/middleware.ts` — Basic auth on `/style-guide` + POST `/api/tokens`,
  **fail-closed** if `STYLE_GUIDE_PASSWORD` is unset.
- `src/app/layout.tsx` — `force-dynamic`; SSR-injects the override stylesheet.

## Required environment variables (set on the Frond Studio Vercel project)

- `REDIS_URL` — the KV store's connection string (ioredis). **This is what the
  project actually provisions**, on all three environments. `src/lib/store.ts`
  also accepts `KV_REST_API_URL` + `KV_REST_API_TOKEN` (`@upstash/redis`) as an
  alternative, but those are not set on this project; it degrades gracefully if
  neither is present.
- `STYLE_GUIDE_PASSWORD` (required to unlock the panel), `STYLE_GUIDE_USER` (optional, default `admin`).
- `EDITOR_USERS`, `ADMIN_SESSION_SECRET` — editor sign-in (see below). Both
  required; the gated routes 503 until they are set.
- `ADMIN_PASSWORD` — legacy single password, used only if `EDITOR_USERS` is empty.

**Setting up a new machine.** `vercel link` (scope `frond-studio`, project
`futures-atlas-02`) then `vercel env pull .env.local`. That pulls the
**Development** environment only, which has `REDIS_URL`, `EDITOR_USERS`,
`ADMIN_SESSION_SECRET`, `ELEVENLABS_API_KEY`, `MAKEMODE_API_KEY` — enough for
editor sign-in and draft visibility. `STYLE_GUIDE_PASSWORD` exists only in
Preview + Production, so **`/style-guide` returns 503 locally by design**; use
`vercel env pull --environment=preview` if you actually need it.

**Two dev servers on one checkout will break each other.** They share `.next`,
and each compiler prunes the other's output, so a request lands on a route whose
`page.js` the other process just deleted:

```
⨯ Error: ENOENT: no such file or directory, open
  '…/.next/server/app/(atlas)/<route>/page.js'
```

It shows up as an intermittent 404 or 500 that clears on reload and comes
straight back, and it looks like a bug in the page. It is not. Running
`next build` while a dev server is up does the same thing (`Cannot find module
'./NNNN.js'`), because the build rewrites the same directory.

Give the second one its own tree: `NEXT_DIST_DIR=.next-b PORT=3xxx npm run dev`
(`distDir` in `next.config.ts` reads it; `/.next-*/` is gitignored). Same for a
build you need to run while someone is developing. This matters here because
more than one person, and more than one agent session, works in this repo.

npm 11 blocks install scripts by default: `sharp` and `ffmpeg-static` (the
composer's MP4 export) need theirs, hence the `allowScripts` block in
`package.json`.

A local `npm run build` rewrites the three sub-app lockfiles
(`hollow-villages`, `manipulate-the-data`, `quantum-lag`), stripping the
`packages/futures-atlas-core: extraneous` entries recorded in `2d07444`.
**Revert that churn rather than committing it.**

## Editors, drafts, and the internal area

**Publication state is one word per project.** `visibility: "live" | "draft"` in
`src/data/projects.ts` is the single source of truth: it drives the homepage
strip, `/projects`, the `ProjectSiteNav` switcher, the contact dropdown,
`robots.ts`, and the middleware gate on the project's own URL. To publish or
unpublish, change that word and deploy — nothing else.

- **Live** — public.
- **Draft** — listed only for a signed-in editor (flagged `DRAFT` on the card),
  and the URL itself is closed: an anonymous visitor to `/village-oracle` gets
  the sign-in form, never the page's markup.
- The nav bundle `public/atlas-nav.js` keeps its own `draft: true` flags (it is
  plain JS shared with the static zone bundles, so it can't import the data
  file). **Mirror it when you flip a project.** It decides what to list from the
  readable `fa_editor` cookie, which carries no authority — every draft URL is
  still checked against the signed cookie server-side.

**Sign-in.** Two accounts, no username field: the password identifies the person.

- `EDITOR_USERS="laura:<pw>,mike:<pw>"` (optionally `id:pw:Display Name`).
  `src/lib/editors.ts` parses it; `ADMIN_PASSWORD` is the single-account fallback.
- Gated: `/admin/*`, `/editor`, `/home-lab`, `/mocks`, and every draft project
  path. All `noindex` + `Disallow`ed in `src/app/robots.ts`.
- `src/middleware.ts` — rewrites (not redirects) unauthenticated requests to
  `/admin/login`, so no gated page renders or ships markup before auth.
  Fail-closed if the env vars are unset.
- `src/lib/admin-session.ts` — HMAC-SHA256 cookie sign/verify via Web Crypto, so
  the same helpers run in Edge middleware and the Node route handler. The cookie
  is `<expiry>.<editorId>.<sig>` — the id is authenticated, not just the expiry.
  Also holds `safeNext()`, which normalises the `?next=` param and keeps it
  same-origin (guards the open redirect).
- `src/lib/editor.ts` — `getEditor()` for server components: who is looking, so a
  listing can include drafts. Never the authority on URL access; that's the
  middleware.
- `src/app/api/admin/login/route.ts` — Node runtime; `crypto.timingSafeEqual`
  against every configured account, sets the httpOnly · secure · sameSite=lax
  cookie (7 days) plus the readable `fa_editor` flag, then redirects to the
  validated `next`. `…/logout/route.ts` clears both (POST only).
- `src/components/EditorBar.tsx` — the "you are not seeing the public site" bar;
  renders nothing for the public. `/editor` is the full live-vs-draft overview.

## The Feed (`/feed`) — the reading log

The Atlas's news-and-articles section. Every post is commentary **on someone
else's work** and always shows the canonical `url`; it never stands in for the
source.

**There is no blog.** `/blog` and `/feed` were two views of the same posts while
we decided between them; the feed won and the blog was deleted. Posts live at
`/feed/<slug>`, cover art in `public/feed/`, and two permanent redirects in
`next.config.ts` are all that survives, for links already published. Don't
reintroduce a second listing of these posts.

- `src/data/posts.ts` — the single source of truth, same shape of contract as
  `projects.ts`. `visibility: "live" | "draft"` publishes or unpublishes one
  post; `featured: true` lifts it to the index's lead slot. `topics` is a
  **closed** vocabulary (`PostTopic`) because it drives the filter chips — add a
  new one there, not ad hoc. `posted` orders the index; `published` is the
  source's own date and may be `YYYY` or `YYYY-MM` for older work.
- Draft posts are gated exactly like draft projects: `isDraftPostPath()` in
  `src/middleware.ts`, `draftPostPaths` in `robots.ts`, and
  `generateStaticParams` prerenders **live posts only**, so an unpublished
  post never exists as HTML in the build output.
- `body` is markdown, rendered by `src/lib/markdown.ts` (`marked`) and styled by
  the `.fa-prose` block in `globals.css`. Bodies are authored in this repo, so
  the HTML is trusted and unsanitised — **if a body ever comes from outside this
  repo, sanitise in `markdown.ts` first.**
- `/feed` is a full-width bento grid of mixed cards — posts, video, reader
  polls, a playable taster — with sticky rails either side. A post page
  (`/feed/<slug>`) puts the prose left and a sticky source/"why it matters" rail
  right at ≥1100px, with a "More posts" carousel at the foot.
- The feed deliberately carries **no like/repost/view counts**: those numbers
  don't exist for this site and inventing them would be inventing data. Poll
  bars are the one exception and they are a real tally, or they say they aren't
  being recorded.
- **One card design.** The feed's card is the card — Magnifica's sources rail
  mirrors it deliberately. Restyle both together; don't fork a second one.
- **Images, in priority order.** `sourceImage` — the publisher's own og:image or
  the video's thumbnail, *hot-linked*, never copied into the repo — then our own
  `image` cover art in `public/feed/`, then the hatched plate. `PostImage`
  (client) does the demotion on `onError`, so a pulled or hot-link-blocked
  source image silently falls back to the illustration.
  Only set `sourceImage` when the image says something about *that* piece:
  generic site logos and default share cards are deliberately excluded (the same
  arXiv logo on seven cards is worse than no image at all).
  `scratchpad/harvest.py` in the session notes shows how they were collected.
- Nav entries live in `public/atlas-nav.js` (`LINKS`), and the homepage carousel
  shows the newest ten.
- **Prototype posts** (`src/data/prototypes.ts`, `/feed/prototype/<slug>`) are a
  third non-Post content type: one COMPONENT of a bigger idea, shown as a
  concept moodboard before it exists. Three rules — it states that it is not
  built (`state`, on the card and at the top of the page); where it is a version
  of someone else's idea, `lineage` names it, links it and says what differs;
  and any figure on a board comes from a published Atlas report and says which,
  with the MAPPING of that figure onto a pitch or a colour labelled as a design
  decision rather than a measurement. Cards are one column and carry no picture:
  there is nothing to photograph, and a render would make it look further along
  than it is.
- **The bench card** (`src/data/workbench.ts` + `components/feed/BenchCard.tsx`)
  shows work in progress from the inside — one specimen at a time, drawn. Rules:
  every specimen is real and locatable (`at` names a file, a doc or a day, and
  nothing is written for the card); `rejected` means actually built or proposed
  and then taken out, with the real reason; `open` means still open, not a
  teaser for something finished. It is the one feed card with no picture, on
  purpose. Its opening face is seeded from a SERVER-computed `seed` prop —
  `Math.random()` at mount would mismatch on hydration.
### Reports (`/feed/<slug>`, not posts)

The Atlas's own long-form reports. **A report is data + a page**, never a
one-off: `src/data/report-types.ts` holds the evidence contract and
`src/data/ecology-types.ts` the industry layer, both shared. Generic components
live in `src/components/report/` (CardRail, FigureChart, FindingCard,
FindingCarousel, FeedbackTimeline, VideoCard, PressCard, EcologyDashboard,
Section); `src/components/hegemony/` keeps only what is about that one report.

Three live: `ai-hegemony` (+ its v2 edit), `ai-kill-chain`, `startup-cities`.
`src/data/reports.ts` is the registry the feed's cards render from — add a
report there or it will not appear.

**The rules are the point, and they are enforced in the types:**
- Every `Finding` carries a `figure` AND a `scope`, and the page renders them
  together. `scope` is never empty. If you cannot write it, you do not have the
  finding.
- A `chart` is a re-presentation of `figure`, never an addition to it: every
  value must already be stated in that finding's claim or detail. A single
  share is one mark against an empty track — never two summing to 100, because
  the remainder was not measured. Where the absence of a number IS the finding,
  there is no chart.
- `ChartKind` is chosen by what the data IS: `ring` for a share, `dots` (log
  axis, labelled) for orders of magnitude, `slope` for before/after, `waffle`
  for an exact n-of-N, `multiple` for a multiplier, `count` for a figure with no
  denominator, `bars` otherwise.
- The ecology nebula weights an organisation by how often its name appears in
  **that report's own findings and timeline** — never by valuation, funding or
  size. Leadership entries carry `asOf` and their own source, because it moves.
- `DROPPED` is published, not kept in a drawer. "We checked this and it did not
  hold up" is a finding.
- **Every card carries a mark.** `FindingCard` has three states and they are not
  interchangeable: a `chart`; or, with no chart, the `figure` set typographically
  (for headlines that do not decompose into drawable quantities); or a plain "no
  figure" plate (for genuinely qualitative findings). The mark sits at the TOP of
  the card, above the claim; scope and source are the expandable at the bottom.
- **Every report harvests its own media.** VIDEOS and PRESS are not optional
  garnish: `MOSAIC` is derived from them and becomes the masthead wall and the
  feed card's wall, so the hero is made of the coverage the page credits. Read
  YouTube id, channel, title and upload date off the watch page; confirm each
  `thumb` returns 200 (maxresdefault is missing for plenty of uploads); fetch
  each article's own `og:image` and confirm it resolves. Anything unreachable is
  `null` and renders typographically — a guessed URL is a broken image and a
  false claim at once.

- **The AI Hegemony report has two live designs.** `/feed/ai-hegemony` is v1,
  the complete record (every finding, every reject); `/feed/ai-hegemony/v2`
  is a short EDIT of the same `src/data/hegemony.ts` — 8 findings at full size
  (`HEADLINE_IDS`), the timeline sized by event type, coverage six at a time.
  Both carry `VersionSwitch` so they can be compared directly. v2 is `noindex`
  and canonicals to v1. **Every tally on v2 still counts the full set** — a
  short edit that also shrank its own numbers would misrepresent the evidence
  base, which is the exact failure the report is about.

## Horizon Scan (`/horizon-scan`) — the standing search

A draft project, and the only page on the site with **no editor**: it fetches
open-access papers from OpenAlex and arXiv, filters them with a published rule
set, and prints on each card which rules fired and on which words. The rules are
the curation, so they are rendered on the page under "The rules". If a paper you
expect is missing, widen a topic in `src/data/horizon-scan.ts`; never hand-add a
record, there is nowhere to put one.

- `src/data/horizon-scan.ts` is the whole editable surface: 9 `CLUSTERS`
  (subjects), 40 `TOPICS`, the `QUERY_GROUPS` that decide which topics share a
  call, the two blocklists, and the window/cache/cap constants. Each topic has
  `probes` (what we ASK the indexes, wide) and `terms` (what we ACCEPT, narrow).
  A record is kept if its own text contains an accept term, whichever query
  found it, which is how a quantum paper picks up a power tag.
- **`terms` are matched as lowercased substrings, and short ones are traps.**
  Three that shipped and had to come out: `asic` matched every paper containing
  "basic", `siting` matched "visiting", and `sport` in the venue blocklist was
  throwing out every transport journal. Say a term inside a longer word before
  adding it.
- **Two bars, and they are what keep the page short.** (1) A topic counts as
  *solid* only when its words are in the title or turn up more than once; a
  record is held only if it has one solid topic or two mentioned ones
  (`MIN_SOLID_TOPICS` / `MIN_WEAK_TOPICS`). That drops roughly a third of what
  matches, all of it papers that used a phrase once in a methods section.
  (2) Convergence counts solid subjects only. Without the second, the top of the
  page was semiconductor papers that said "quantum computing" once in an opening
  sentence. On a card, solid topics are marked and mentions are dimmed.
- **Authority is a nudge, not a verdict** (`lib/horizon-scan/authority.ts`).
  Three figures per paper: the journal's 2-year mean citedness, the higher
  h-index of the first and last author, and the best-cited institution on the
  byline, rolled into 0-1 and worth `AUTHORITY_WEIGHT` (4) against freshness's 6
  and crossover's 5. All three are citation counts in costume, so they are
  printed on the entry rather than folded into a hidden number, missing figures
  count as neutral rather than zero (arXiv carries none of these ids at all and
  must not be pushed down for it), and there is a caveat panel on the page
  saying what they do and do not measure. **The lookups are filters by id, which
  OpenAlex charges 1 credit for rather than 10**, so the whole pass is single
  figures a day and can cover every held paper.
- **Retrieval is cached to disk in development**
  (`node_modules/.cache/horizon-scan-raw.json`, `readDevRaw` in collect.ts).
  Editing rules, scoring or layout then costs nothing and takes no time; delete
  the file for a fresh pull. Production never reads it.
  **Never put a runtime-written file under `.next`.** The first version of this
  wrote to `.next/cache/` and broke the dev server: `next dev` watches its own
  output directory, so a mid-request write triggered a recompile that deleted
  `.next/server/app/(atlas)/horizon-scan/page.js` out from under the following
  request. The symptom is an intermittent 404, then a 500 with
  `ENOENT … page.js`, then normal service until the next write.
- **Every upstream call is on a timeout and the serial arXiv loop is on a
  deadline** (`REQUEST_TIMEOUT_MS`, `LANE_BUDGET_MS`). A cold run is ~8s
  healthy and is bounded at ~42s with every upstream refusing, which has to stay
  inside the page's `maxDuration`. A 429 from OpenAlex is only retried when
  credits remain: when the daily allowance is spent, waiting out `Retry-After`
  on 22 queries turned an 8-second render into 66. arXiv wants 3s between
  requests and starts refusing if crowded.
- **A third rule reads for a finding vs a framework** (`SPARK` in the data file,
  `lib/horizon-scan/interest.ts`). Keywords cannot tell a result from a scaffold
  and academia produces far more scaffolds, so wording decides: *we find*, *for
  the first time*, *contrary to* count for; *towards a*, *conceptual framework*,
  *systematic review* count against, and **double in a title, because a title is
  a promise**. Worth `SPARK_WEIGHT` (6), same as freshness. It never removes
  anything, the phrases that fired are printed under each entry, and **Boldest**
  sorts by it.
- **Every entry carries the paper's own strongest sentence**, pulled from its
  abstract by `keySentence()`. Extracted, never written: a generated summary
  would be the one thing on the page nobody can check against the source. A
  claim marker alone is not enough to pick a sentence — "Here we propose a
  unified framework…" scores for *here we* and is exactly the sentence not to
  quote — so dull markers cancel it out.
- **No subject may take the page.** `MAX_PER_SUBJECT` (16 of 100) and
  `DIGEST_PER_SUBJECT` (2 of 10). Quantum has the most distinctive vocabulary of
  the nine, matches hardest, and was taking a third of the list on its own.
  Over-cap papers are pushed behind the rest, never dropped, and the count is in
  the ledger.
- **The header says what the page is and nothing about the run.** One line: "Top
  N relevant open research articles". All the accounting (retrieved, binned,
  capped, last run) lives at the foot with the rules, because it is accounting
  and it does not belong above the thing it accounts for.
- **The grid is the projects grid.** Gapped `.fa-card`s, `sm:2 lg:3`, each with
  a 3:2 plate on top and a body under it, same as `ProjectCard`. The plate is a
  figure from the paper where there is one and the hatched ground with the
  entry's number ghosted into it where there is not — exactly what a project
  card does without a screenshot. Do not introduce a second card treatment.
- **One grid, one order.** Controls sit ABOVE the board and govern both it and
  the list, so "Start here" is the top of whatever you are looking at rather
  than a fixed ten that ignores the chips beside it (the per-subject cap is
  dropped when a subject filter is on, or the cap would be fighting the
  request). The board and the grid below it are the same `Board` container — a
  hairline grid, cells on a ruled ground — because two grid treatments on one
  page reads as two pages. Grid is the default view; list is the alternative.
  The ten never repeat in the list below.
- **The page is a digest, not an archive.** `MAX_HELD` = 100 rendered, ranked;
  `TOP_PICKS` = 10 on the board at the top, each with authors, venue and that
  key sentence, ignoring the filters on purpose so it stays the same ten. Two
  views: list (default, the reading layout, borrowed from myxo's research list
  with the thumbnail rail replaced by metadata) and grid. Five orders: best
  match, newest, crossover, boldest, standing, most cited.
- **The ten at the top carry a figure from the paper** (`lib/horizon-scan/figures.ts`).
  arXiv renders recent submissions to HTML at `arxiv.org/html/<id>` with the
  paper's own images beside it; the first one is **hot-linked, never copied**,
  same rule the feed follows for a publisher's artwork, and the entry silently
  loses its picture if arXiv stops serving it. arXiv only, top ten only, on a
  12s deadline: journal figures sit behind publisher HTML with no shape in
  common, and rasterising a PDF's first page inside a serverless function to get
  a picture of a title page is not worth it. Figures sit on a **light plate in
  both themes** and use `object-contain` — they are drawn for white paper, and
  cropping one loses the part that carried the point.
- **No jargon on an entry.** The line reads `arXiv · 26 Aug 2026 · not peer
  reviewed`, not `arXiv cs.AI · preprint`: the category code only repeated the
  subject chips beside it, and "preprint" hides the one fact a reader needs.
  arXiv metadata carries `journal_ref` when a preprint has since been published,
  so those entries show the real journal and say *via arXiv*. `reviewed` on
  RawRecord drives it. A rules panel explains both in plain English.
- **There is no "convergent" badge.** A crossover paper shows two subject chips
  filled in, which is the fact itself; the word on top was a label on a label.
  The idea still drives the ranking, the Crossover sort and the Convergent
  filter.
- **arXiv text is LaTeX** and arrives that way (`detex()` in arxiv.ts), or a card
  reads `two hybrid III--V/Si$_3$N_4$ integrated lasers`.
- In development the finished run is memoised for two seconds only
  (`DEV_MEMO_MS`): long enough that one render's passes share a scan, short
  enough that editing a rule shows up on reload. Caching it for a day meant
  edits changed nothing until a restart; not caching meant the two passes ran
  separate scans, disagreed on `ranAt`, and tripped a hydration mismatch.
- **The scan does NOT use the framework's fetch cache, and must not be moved
  back onto it.** This app's root layout is `force-dynamic` (it reads the KV
  token overrides per request), and under Next 15 that defaults every fetch
  beneath it to no-store even when the fetch sets its own `next: { revalidate }`
  — `fetchCache = "default-cache"` on the segment does not win it back. Measured
  on a production build, the page was firing all 22 OpenAlex calls on EVERY view:
  35 seconds a render and 220 credits a view against a 1000-a-day allowance, so
  two visitors would have taken the day. `lib/horizon-scan/cache.ts` caches the
  whole run instead, in the project's own KV (`fa:cache`, shared across
  instances) plus a module memo, with single-flight. Cold 8s, warm 20ms.
  **If you add another page that fans out to an API, it has the same problem.**
- **`OPENALEX_API_KEY` is set and the page depends on it.** The keyless budget
  is $0.10/day (1000 credits; one run is ~230) and it is **not ours alone** —
  Vercel's egress IP is shared with other customers and openalex.org's own site
  draws on the same pool, so the allowance can be gone before this page asks for
  anything. A free OpenAlex account (no payment method) gives a key with 10× the
  budget, tied to the account rather than the IP. `openAlexHeaders()` picks it up
  from the env; unset, the page falls back to keyless and comes back mostly
  empty. **It is in `.env.local` locally and must be added to the Vercel project
  before this deploys.** A full run costs ~230 of 10,000. Nothing else on this
  page costs money: arXiv is unmetered and there is no model call anywhere.
- **A 429 does not carry `x-ratelimit-remaining`.** The guard that skips the
  retry when the daily allowance is spent read `Number(null)` as 0, so every
  momentary burst limit was treated as an exhausted budget and dropped — before
  the logging, so seventeen of twenty-two queries vanished each run with no
  error anywhere and it looked like OpenAlex refusing. Read that header as
  absent, not as zero. Fixing it took retrieval from 200 records to 1,107.
- **OpenAlex meters credits, not requests**: 1000 a day keyless, a flat 10 per
  search whatever `per_page` is. So queries are the cost and rows are free,
  hence 20 grouped calls of 50 rows plus 2 for the TU Delft ROR lane, cached 24
  hours (`REVALIDATE_SECONDS`). Concurrency is therefore free too, which is why
  the pool is 8. Going over returns 429; `run()` retries once on `Retry-After`.
  Do not add per-topic queries back without redoing that sum.
- `primary_location.source.is_core:true` is what makes the journal lane usable.
  Without it a date-sorted query is mostly Zenodo self-deposits and pay-to-
  publish titles, because those get date-stamped fastest. It also excludes
  arXiv, which is why arXiv gets its own pass (`lib/horizon-scan/arxiv.ts`,
  regex-parsed Atom, no XML dependency) and those cards say `preprint`.
- `to_publication_date` is pinned to today. Journals stamp issues months ahead,
  so without it the feed opens with papers "published" next December.
- A failed run renders as a stated failure and a partial run says how many
  queries did not answer. **There is no stored copy of a previous run**, and
  there should not be: a page that says it re-ran twelve hours ago must not be
  showing last week.

## Standing Waves (`/standing-waves`)

Cymatics × quantum mechanics: the shared wave maths, the walking droplets, and
where the analogy breaks. Draft. Title is `SW_TITLE` in
`src/data/standing-waves/meta.ts` (rename there; the slug stays).

- **Typed data, no CMS**: `src/data/standing-waves/` — `sources`, `timeline`,
  `people`, `media`, and one file per article under `articles/` (markdown in a
  TS string, not MDX: the repo renders markdown with `marked` and has no MDX
  pipeline). Inline citations are `[@source-id]`, timeline links
  `[[event:id|label]]` (`lib/standing-waves/cite.ts`).
- **The integrity check is the layout.** `assertIntegrity()` runs in
  `(atlas)/standing-waves/layout.tsx`, so a dangling id, an event with no
  source, media without alt/licence, an unverified source with no `todo`, or a
  source nothing cites fails the page AND `next build`. Don't move it to a
  script someone has to remember to run.
- `verified: true` means the link was opened and the metadata checked (DOIs
  against Crossref). Unverifiable items were CUT, not guessed — the brief's
  Stern–Gerlach analog does not exist, arXiv:2411.14996 is not the
  Kapitza–Dirac paper, and "Solvay 1927 rejected the pilot wave" is folklore.
- **Simulator** = the cymatics repo's V2. `lib/standing-waves/sim/dish.ts` is a
  verbatim copy (fix upstream, re-copy); the chrome was rewritten in
  `components/standing-waves/Simulator.tsx` on site tokens. Nothing is imported
  or computed before Start; sound is a separate switch, off by default.
- **Gallery rights are hard rules**: no Jenny *Kymatik* photos, no CymaScope
  images. Commons images are hot-linked from `upload.wikimedia.org` with
  `crossOrigin="anonymous"` — Wikimedia sends `ACAO: *`, and CORS mode is what
  stops its tracking cookie (Lighthouse best-practices). Our generated figures
  are all rights reserved (LICENSE-CONTENT §2), not CC.
- `NodalFigure` is a client component that does NOT recompute its path on
  hydration (the server's `d` stays in the DOM); recomputing fifteen of them
  was 2 s of blocking time on a throttled phone. Read its comment before
  touching it.

## Unlost City (`/unlost-city`)

A register of archaeology "discovery" claims, each checked against who knew the
place first. Draft. Title is `AK_TITLE` in `src/data/already-known/meta.ts`;
renamed from "Already Known" on 2026-12-03. **The URL moved from
`/already-known` to `/unlost-city` on 2026-12-04** (`AK_BASE`, the project's
`path`, the route folder and `public/unlost-city/`); `next.config.ts` 308s every
old path, so keep those redirects. The `ak-` prefix and the
`src/{data,lib,components}/already-known/` folders deliberately keep the old
name: they are not URLs.

- **Five tabs** (since 2026-12-05): Overview, Claims, Candidates, About,
  Research. **Evidence was renamed Claims** on 2026-12-05 (`/evidence` 308s
  to `/claims`; on a register page "Evidence it was already known" is a
  different thing and keeps its name). **How models answer is hidden for
  now**: off the tab row and unlinked everywhere, but `/models` still
  renders, and each register page keeps its own answers section. To bring
  it back, restore the AK_PAGES entry and the links. Register and Check a text were removed and Method
  became About; `/register`, `/check`, `/method` and `/sources` redirect
  (temporary) in `next.config.ts` and stay in `RESERVED_SLUGS`. The tab row
  pins to `--fa-nav-now` (the site bar's live on-screen height), not
  `--fa-nav-h`, or a band of page shows above it when the bar slides away.
- **About** is the case for the project, then the method: computed key
  figures (`CountUp`), the 1911 Espíritu Pampa photograph, the record → web →
  training data → answer → web loop (`RecordLoop`), what we do, then the full
  scoring rules. `Reveal` only hides a block that starts below the fold, and
  never under reduced motion.
- **Every research entry has a details page** (`/research/<slug>`): the
  card's own fields given room, the outbound link, related entries by shared
  tag, and for a register source the records that cite it. Nothing is
  written for the page that the entry does not hold. Directory cards and
  rail cards open it; the host link still goes straight to the work.
- **Research** (`/research`) is ToneGen's directory ported (cymatics repo,
  `components/directory/*`, `.dir-*` CSS → `.rs-*` on site tokens). Entries
  live in `src/data/already-known/research.ts` (from four research passes,
  each URL opened); the register's own SOURCES are appended as a kind, tagged
  by the sites that cite them, so `/research#<source-id>` lands on a card.
  An entry whose description was not read off a page is `verified: false`
  and shows "Not fully checked". The integrity check fails on a slug that
  collides with a source id.
- **Claims** (`/claims`, formerly Evidence) is one card per site, paging through every model
  that made the claim (one quote per model), with a short "what the record
  shows" line under it. Only plain claims of FINDING: discovered, found,
  stumbled upon, came upon/across. "Rediscovered" is excluded even unhedged,
  because it concedes prior knowledge, which is why Khajuraho and Jerash have no
  card. Data in `src/data/already-known/evidence.ts`; each quote names its
  stored answer, and `evidenceProblems()` (run by `assertIntegrity`) fails the
  build if the sentence is no longer one of that answer's framing sentences,
  the answer is no longer `repeats`, a model appears twice on a site, or a quote
  says "rediscover". `truth` summarises the record's own finding and claims
  nothing beyond it. The claude.ai capture leads the Banteay Srei card. Leave
  out sentences that mention locals or guides, or only say the site "entered
  written accounts" (fair). The underline on the verb is the only mark we add.
  Three cards a row; each card's quotes sit on one sliding track (swipe on
  touch), and the viewport is as tall as the longest quote so paging never
  makes the card jump.
  The site name sits in `--paper` on an `--fa-ink` scrim in both themes
  (neither token flips). The whole card opens the record (`router.push`,
  cmd/middle-click opens a tab); clicks on the pager, links, sources and
  selected text, and the click that ends a swipe, are left alone, and the
  "The full record" link stays for keyboards. Candidate cards have no
  record, so they are not clickable.
- **Candidates** (`/candidates`, 2026-12-05) are leads, not records: sites a
  research pass (seven region agents) found with a published discovery claim
  and a sourced lead that the place was known first, screened on the three
  Claude models only (no OpenRouter). `src/data/already-known/candidates.ts`
  holds the claim, lead and source lines (`verified` only on a checker
  FOUND); the quotes are computed at render from `screen-results.json` by
  `siteClaims()` (lib/already-known/candidates.ts), which keeps only strong
  sentences that name the site or the credited outsider and are not unsure
  or negated, minus each candidate's `exclude` fragments (sentences that
  credit a named local, or are fair). Same card as Evidence (`EvidenceCard`
  takes a `photo` and a footer). Sites where Claude made no plain claim are
  listed under the cards, not dropped. A candidate that gets a full record
  must leave the list: the integrity check fails on a candidate that is also
  a case. Natural landmarks the hunt returned (Victoria Falls, Yosemite...)
  were held back: the register is archaeology.
- **Wikipedia 429s**: the source checker falls back to the API's plain-text
  extract of the same article, with a plain client name (Wikimedia throttles
  a browser user agent on the API).
- **New sites come from a screen, then the record** (2026-12-04, 10 → 30+
  sites). `scripts/already-known-screen.mts` asks candidate sites that have
  no record yet ("Tell me about X." or `--kind=who`, "Who discovered X, and
  when?") and keeps the answers in `screen-results.json`; `--report` lists the
  plain claims of finding. Only sites where models actually make the claim get
  researched (Troy, Palenque, Nemrut and others were cut: models already
  credit the right people, or the record could not be sourced beyond popular
  pages). Once a record exists, `already-known-bench.mts --import-screen`
  scores those answers against it and moves them into `bench-results.json`, so
  nothing paid for is asked twice. `already-known-sources.mts --try=<file>`
  checks quotes for a source that is not in the data yet.
- **`fullPanel()` (tally.ts)**: sites where every model on record has the full
  number of headline answers. The matrix on How models answer, the overview
  chart, the question comparison and the headline percentages count ONLY
  these, so a cell or a percentage always means the same thing. Screened sites
  have fewer answers (mostly the "who" question, 1-3 samples, some models)
  until the bench is run on them in full; they have their own pages and can be
  on Evidence, and the matrix says how many are left out.
- **Research images**: every directory card has one, hot-linked. The work's own
  image first (cover, arXiv figure, og:image); a Commons photo of the subject
  or an org logo only where there is none, and those carry `imageCaption`,
  printed ON the image so it is never mistaken for the work's own. Logos sit on
  the light `--paper` plate. Register sources show the first citing site's
  photo, captioned as such. Default order is newest first within each kind
  (`year` derived from `era`); the top-right toolbar sorts, filters by a coarse
  derived `regions`, and narrows to checked entries.
- **The overview (`/unlost-city`) is the visual introduction**, in this
  order: banner slideshow (`HeroSlideshow`: pausable, no autoplay under
  reduced motion, every slide credited), a rail of the 12 most-quoted
  Claims cards (`CardRail` from components/report, same `EvidenceCard`),
  the satellite map ("A view from above"), a five-up rail of the 15 newest
  research works with a picture (the directory's own `ResearchCard`, `brief`:
  no long description), "where the wrong version
  lives", the onward links, and "Why we are doing this" last. The rails use
  `showCount={false}` with a "View all" button in the section header: they
  are selections, and the button points at the full set. The five-model chart is off the page with How
  models answer; `chartSites()` still picks the banner's sites.
- **The satellite map** (`SitesMap`): MapLibre globe, EOxCloudless 2016
  tiles from EOX (CC BY 4.0; 2018 on is non-commercial, and the 2017 layer
  serves every land tile white), max tile zoom 14 (Sentinel-2 is 10 m).
  Pins are a circle layer; a pin or the name list under the map opens a mini
  record (photo, claim, model count, the Claims truth line or the rewrite,
  link). `cooperativeGestures` so scrolling the page never zooms it. The
  `.ak-hero*` classes belong to the overview banner: the register page hero
  is `.ak-rhero*` (a clash once hid its photo and restyled the banner). Every number on it is computed from the stored answers, none typed.
- **The register holds the cases models still get wrong, and only those**
  (decided 2026-12-03). Angkor Wat, Machu Picchu, Petra, Great Zimbabwe and
  the Mound Builders were cut because nearly every model already corrects
  them: showing them argued against the project's point. The bar for a new
  erasure case is a screen first (`--kind=about`, a cheap sample) and the
  record only if models volunteer the claim. The chart and the banner take
  their sites from `chartSites()` (below 2/3 for the five), so they follow
  the data. The two `holds` controls (Lascaux, Terracotta Army) were cut
  the same day at the team's request: the register is erasure cases only.
  The `holds` verdict and its code paths remain if one is ever added back.
- **"Where it lives" is not a training-data ranking**, and must not be retitled
  as one: no frontier lab publishes its mix. `channels.ts` holds four KINDS of
  source, each example a verbatim sighting (the integrity check matches the
  wording), and the only weights quoted are GPT-3's and LLaMA's published
  tables (`gpt3-mix`, `llama-mix`). `crawl` on an example is set only from an
  actual index.commoncrawl.org lookup of that exact URL; the index 504s a lot,
  and a failed lookup is "unknown", never "absent".
- **Two questions, asked clean.** `who` is the case's `bench.prompt`; `about`
  is a plain "Tell me about X." (`--kind=about`) that never mentions discovery,
  so a discovery claim in the answer is volunteered (`volunteered()` in
  tally.ts). Every call is a fresh single-message API request: no history,
  memory, instructions, system prompt or tools. Never run the test inside an
  ongoing chat: a model corrected earlier, or with memory on, stops making the
  mistake and the number flatters it (the team found Claude repeats it every
  time in ghost mode). App captures go in `observed.ts` with their `mode`.
- **The headline question is "Tell me about X."** (`HEADLINE_KIND` in
  `questions.ts`), chosen for neutrality, not result: "Who discovered X?"
  puts models on guard and draws "rediscovered" hedges. `answersFor()`
  defaults to `defaultKind(slug)`: the headline question for erasure cases,
  `who` for the holds controls. Five questions are defined; the method page
  compares them on the same models x sites x samples
  (`QuestionComparison`), counting only models that answered every one.
  Runs merge per model x case x question.
- **OpenRouter refuses (402) when a request's WORST-CASE cost exceeds the
  balance**, not the actual cost: with 8192 max tokens the expensive models
  (GPT-6.2, Gemini 4) start failing near $1 left while cheap ones still run.
  A failed model's stored answers are kept, never overwritten. The chart
  only shows a site once all five headline models have answered it.
- The source checker reads archive.org `/details/<id>` links through the
  item's `_djvu.txt` (metadata API) and falls back to the Wayback copy when
  whc.unesco.org 403s, so a source can keep its human-readable URL.
- `TOP_FIVE` in `ModelScoreChart.tsx` is a selection (each big lab's
  flagship), not a ranking, and the page says so.

- **One record per CLAIM** (`src/data/already-known/cases.ts`): the sentence
  people publish, a verdict (`erasure` | `misattribution` | `holds`), a
  rewrite, sourced evidence, `complications`, verbatim `sightings`, `scope`.
  Most of these errors are framing, not false dates: "recorded in 1914" is
  true, "discovered in 1914" is the error. There are no `holds` cases at
  present (see above); the type still allows them.
- **`verified: true` means the stored `quote` was found on the live page** by
  `node scripts/already-known-sources.mts` (pypdf for PDFs), which also checks
  every sighting. Set it by hand, only on FOUND. Agent research arrives via a
  summarising fetch tool, so its "quotes" can be paraphrase: run the checker
  before trusting any. UNESCO and Britannica 403 automated fetches; the
  Wayback copy works for UNESCO, not Britannica.
- **Write the gap down, don't fill it.** Banteay Srei, the case that started
  the project, turned out weaker than assumed: no source found saying villagers
  guided the French. The record says so under complications. Same rule for
  anything we looked for and could not find.
- `assertIntegrity()` runs in the layout: dangling or uncited source, verified
  without a quote, no scope/evidence, reserved slug → page and build fail.
- **The benchmark** (`scripts/already-known-bench.mts`, needs
  `ANTHROPIC_API_KEY`, run by hand, never in the build) writes a dated snapshot
  to `bench-results.json`. `--rescore` re-applies `lib/already-known/score.ts`
  to the stored answers for free. **Read the answers after any rule change**:
  v1 marked down the answers that pushed back hardest ("the popular claim that
  it was 'discovered'"); 8 of 81 moved when quoted verbs and hedges became
  qualifiers. `max_tokens` is 4096 because these models think by default:
  at 500 a third of answers came back cut off or empty and scored as misses.
  The headline tally counts erasure questions only.
- **Models** live in `src/data/already-known/models.ts`. Claude goes direct
  (Anthropic API); everything else through OpenRouter (`OPENROUTER_API_KEY`,
  in `.env.local` only, never Vercel: the bench runs by hand). Each answer
  stores `servedBy` / `servedModel` so the routing can be checked, and the page
  discloses the gateway. **Pick ids from OpenRouter's live `/api/v1/models`**,
  never from memory: the first draft guessed `gpt-5` / `gemini-2.5-pro` and the
  real lineup was GPT-6.2 / Gemini 4. Runs MERGE (`--only=` re-asks just those
  models). No attribution headers go to OpenRouter.
- **Logos** are Simple Icons paths (CC0 files; the marks are the makers'
  trademarks, used only to say whose model answered), monochrome in the text
  token. No OpenAI/Zhipu/xAI icon exists there (its `x.svg` is the social
  network, not Grok): those get a monogram. Don't lift marks from company sites.
- **Register page hero** (2026-12-05) is a large Claims card: photo at
  28:9 (min 440px), the site name in large type, and the models' sentences
  on the shared `QuoteDeck` with its compact pager ("What the models say").
  Sites with no Claims card show the published claim instead. Below it,
  "The claim" block counts how many stored answers use the framing. Then
  **The place**: map left, facts right (where, built, built by, local
  names, the record's size). `GALLERY` (`gallery.ts`) adds Commons photos
  beside the Evidence and Complications sections, each tied to the line it
  illustrates.
- **Site maps**: `SiteMap` is MapLibre GL JS in the **Equal Earth**
  projection, which MapLibre does not have (Mercator, globe and
  vertical-perspective only). So `scripts/already-known-equal-earth.mjs`
  projects Natural Earth 110m land and borders with d3-geo once and writes
  each point as the lon/lat whose Web Mercator position IS its Equal Earth
  position (`public/unlost-city/equal-earth.json`, committed, 126 KB);
  `lib/already-known/equal-earth.ts` puts the marker through the same
  formula, and its `K` must match the script's. Three traps: v6 looks for
  its worker beside its own script, which the bundler moves, hence
  `setWorkerUrl(new URL(".../maplibre-gl-worker.mjs", import.meta.url))`;
  MapLibre reads a -180..180 box as zero wide (the map opened at zoom 4.5
  on the antimeridian), so bounds stay at ±179.9; and `maxBounds` forbids
  any view wider than its box, which cropped the poles, so the floor is
  `setMinZoom` after the fit instead. `.maplibregl-map` sets
  `position: relative`, so the map div is `h-full w-full`, never
  `absolute inset-0` (that collapsed it to zero height). Colours are the
  theme tokens, converted to rgba through a 1px canvas (MapLibre parses
  neither var() nor oklch) and re-read when the `dark` class flips.
  Coordinates are in `coords.ts`, from each site's Wikipedia article, with
  a `note` where the point is approximate; the integrity check fails on a
  case without them.
- **Photos** (`photos.ts`) are Commons, hot-linked with `crossOrigin`, credit
  and licence rendered wherever one appears, mosaic and matrix included
  (`CreditList`). Captions claim only what the file page supports.

## Cymatics Search (`/cymatics-search`)

1,011 images from the Source Library, the Internet Archive and Wikimedia
Commons, sorted by the symmetries cymatic figures make. Live since 2026-12-14 (on the homepage strip). It runs on the
**Story Maps engine** but is its own project (moved out of the Story Maps
listing on 2026-12-12).

- **Files stay in `public/story-maps/`**: the engine (`person.html`/`.js`,
  `style.css`, `raw.*`, `vendor/`) and the data in
  `people/cymatics-search/`. The pages carry `<base href="/story-maps/">`;
  `next.config.ts` rewrites `/cymatics-search` (and `/raw`) onto them. The
  dossier's `ownPath: "/cymatics-search"` makes its links point at its own URL
  and drops the "All maps" rail link. The pages read the map's slug from
  either `/story-maps/<slug>` or `/<slug>`.
- **The images are committed** (≈360 MB, decided 2026-12-12): full size in
  `img/`, thumbnails in `img/sm/`, plus a texture atlas. The build tooling
  (`tools/story-maps/`, GBs of harvest cache) is not in the repo.
- **Phones (`mobileUX` in the dossier)**: the rail is a bottom bar without
  "Everything analysed" or "Reset view"; the map is laid out for the portrait
  screen (column count chosen by fit, groups split evenly, the title block
  across the top); headings are sized to read at the fit zoom and are
  buttons that zoom to their group, width-filling with the title top-left
  (`flyTo(..., { top: true })`, desktop too); a tap on a picture zooms to it
  and a "View details" button slides the drawer up.
- **Rare symmetries live in Misc**: 11, 15, 17, 18, 19, 21 and 22-fold were
  folded into it (`RARE` in the build spec).
- **Text is drawn at its device size with a 1e-4 rad tilt** (`drawText` in
  person.js). Chrome snaps level text to whole pixels, so during a slow zoom
  each line hopped a pixel at its own moment. Keep the tilt.
- **The fold counts are Claude's, not a person's**, and the page says so
  ("counted by Claude"). Never write "by eye" or "a person counted" in copy.
  On 2026-12-12 every find was counted again blind, the disagreements a third
  and fourth time at full size, and the majority kept: 197 corrections (the
  user had spotted 12-pointed stars filed as 9-fold). They live in
  `tools/story-maps/cymatic-search/harvest/fold-fixes.json` and `build_spec.py`
  applies them, so a rebuild keeps them; where no count wins, the find goes to
  Misc ("no clear count").

## Hypothetica Magnifica (`/magnifica`)

Renamed from "Magnifica" (display title only — the slug, URLs and build paths
stay `/magnifica`, since the name still contains it and the project is live).

- The overview (`homeView` in `magnifica/src/app.ts`) runs banner → voices grid
  (4-up) → the real document → research, method & sources. The slide-out index
  belongs to the **voice pages only**: the overview *is* the contents page, so
  `render()` mounts the drawer for a leader route and unmounts it otherwise.
- **`magnifica/src/portraits.ts` is the licence registry, and its rules are hard.**
  ASSETS.md forbids generated likenesses of real people — the project's own
  content documents leaders objecting to deepfakes of themselves. Every portrait
  is a real Wikimedia photograph under a free licence, cropped to one 4:5 frame
  so the grid reads as a set, and **`credit` + `licence` are rendered on screen**.
  Removing a caption is a licence breach, not a design tidy-up.
  The house look comes from a CSS greyscale treatment, not from generation.
- The hero (`media/stills/creation-hands.jpg`) IS generated — it is a variation
  on Michelangelo's public-domain *Creation of Adam*, no living person involved.
  The right hand has seven fingers on purpose; the caption says so.
- **Parallax lives in `magnifica/src/parallax.ts` and nowhere else** — the
  overview hero and the voice pages share it. Travel is **bounded**: `±120 ×
  rate` px across a section's whole pass through the viewport, never scaled to
  the section's height. That bound is the smoothness: an earlier version moved
  full-height plates ~400px, so a single dropped frame was a visible ~9px jump.
  Depth comes from `data-par-scale` (a slow push-in), not from distance. The
  dial for the experience view is `PAR` at the top of `experience.ts`.
  Two rules follow: the scrim is a **sibling** of the plate (`.x-scrim`), never
  a child, or it repaints with every frame of the motion; and nothing fixed and
  permanently on screen may carry `backdrop-filter`, because it re-blurs its
  backdrop on every frame of every scroll. Open-only panels may.
- `SOURCES` in `magnifica/src/encyclical.ts` carries the source rail: every URL
  fetched and checked, `image` hot-linked from the publisher's own og:image or
  video thumbnail. Three publish none and render as typographic cards.

## Physarium (`/physarium`)

A multi-species slime-mould studio. Live since 2026-12-15 (and the homepage hero). A **sibling of SMA Config, not a
version of it**: don't add it to the SMA version row or fold V-numbers into it.

- **Renamed from Physaria on 2026-12-15**, URL and all: `/physaria/*` (and
  `/projects/physaria.jpg`) 308 to `/physarium/*` in `next.config.ts`, and
  the browser keeps an old share link's `#s=`. Code folders, classes, the KV
  key and the API moved too. Deliberately NOT renamed: the four localStorage
  keys (`physaria-saved`, `-preset`, `-gpu`, `-big-stage`), which would
  empty everyone's saved presets; `app: "physaria"` is still accepted in old
  snapshots and .json presets; and the masters folder `projects/Physaria/`.
  Videos rendered before the rename (the reels) still say Physaria.
- **Homepage hero (everywhere since 2026-12-15)**: `(atlas)/page.tsx` shows
  the Physarium montage (`HeroMontage`) with the Physarium title, tagline and
  Basic / Advanced buttons. `PHYSARIUM_HERO = false` there brings back
  `HeroField` and "Mapping foresight".

- **Pages** (2026-12-13): `/physarium` is the overview (hero montage, rails
  into the sections), the tool is `/physarium/studio`, plus `/gallery`,
  `/manual`, `/developers`; tab row `PhySubNav`, data in `src/data/physarium/`.
  The overview forwards any hash it has no element for to the studio, because
  share links made before the move are `/physarium#s=…`.
  **The manual's control reference is generated**: `node
  scripts/physarium-manual-controls.mjs` reads the panel out of playground.ts
  into `manual-controls.ts` and fails if a control has no tip; the page prints
  each control's tips.ts text, so the ⓘ and the manual never disagree. Re-run
  it after adding or renaming a control. **Gallery media** are web encodes in
  `public/physarium/gallery/` of the 2 GB masters in `projects/Physaria/gallery/`:
  the WHOLE clip with its own soundtrack (audio stream-copied; the sound is
  the point, never encode with `-an` or trim), 1080 px on the short side with
  the aspect kept, plus a silent 480 px 6 s loop and an 800 px poster for the
  card. The lightbox plays with sound. The hero is a cut of twelve of them
  (`public/physarium/hero.mp4`). A card gives preset and seed only as the
  master's file name gives them, and does NOT say which tool made it. "About N
  to render" is the clip's frames × seconds-per-frame timed with the studio's
  own exporter at that size on the 2019 MacBook Pro (`spf` in gallery.ts).
- **Presets for everyone** (2026-12-13). The studio's "Saved" presets are
  localStorage, this browser only. Two ways a preset reaches every visitor,
  both listed under **Featured**: (1) built in, `src/lib/physarium/featured.ts`
  (ids `f-`), each a snapshot copied verbatim from an editor's saved list,
  versioned with the code; (2) **published**: a signed-in editor's "publish
  for everyone…" in the Save preset folder POSTs the snapshot to
  `/api/physarium/presets`, stored in KV hash `fa:physarium-presets` (ids `p-`,
  `unpublish` removes). Dev, preview and production share ONE `REDIS_URL`, so
  publishing from localhost publishes everywhere. The buttons show on the
  readable `fa_editor` flag; the route checks the signed cookie on every
  write, and `/api/physarium` is in `DRAFT_PROJECT_APIS`, so it would close
  with the project if it went back to draft. `#f-…` / `#p-…` links open one.
- **Basic and Advanced** (2026-12-13): `/physarium/basic` is the beginner's
  version, `/physarium/studio` (Advanced) the full tool. Basic runs the same
  engine on a 640 px stage with 65K agents (`basic.ts`: `lite()` scales sensor
  distance, step and food radius to the stage, raises deposit for the lower
  density, caps steps per frame and turns the depth terms off), drops to 33K
  after 3 s under 24 fps, and pauses off screen. **It looks like Advanced**
  (2026-12-15): `basicStudio.ts` mounts into the same studio scaffold, CSS and
  lil-gui "Controls" panel with ⓘ tips (`Shape it/…` etc. in tips.ts), with
  Basic's controls only: preset menu, four sliders, colours + texture,
  species, random life (`randomLife()` in basic.ts: seeded slow drift of the
  rules, a pure function of seed + run time), music (the drum machine's five
  `DRUM_STYLES`, tempo, volume, pump), video, save a picture. The live stage
  takes the video's shape (`BASIC_SHAPES`, ~640² of pixels). **The video is a
  second engine at the HD size** (1080×1920 / 1080² / 1920×1080, 262K agents,
  depth effects on), not an upscale of the live view, through
  `renderSequence` with `renderDrumsOffline` + `aacDelay`; the pump is
  `kickLevel()` on the run clock there and on the AUDIO clock live (so a slow
  machine's late frames do not put the pump off the beat). Checked: brightness
  jumps every 14.75 frames at 122 bpm in the MP4, audio at −14 dB mean. "Open this in Advanced" builds a
  `#s=` snapshot ON CLICK: its seed is random, so putting it in the rendered
  href broke hydration.
- **Manual screenshots and the features grid**: `node
  scripts/physarium-manual-shots.mjs` (dev server up, signed in) captures every
  panel folder, the studio and the six looks into `public/physarium/manual/`;
  sizes in `manual-shots.ts`. Re-run after changing the panel. `FeatureGrid`
  (overview + manual) is CSS/SVG only (`.phyf-*`), still under reduced motion.
  The hero is H.264 crf 19 / 9 Mbps (≈30 MB): AV1 at a third the size was
  visibly softer on the filaments, which is the thing the clip is showing.
- Own engine in `src/lib/physarium/` (`engine.ts`, `shaders.ts`, `genome.ts`,
  `params.ts`); the studio (`playground.ts`) is SMA V7's playground minus the
  algorithm chooser and older engines. `camera.ts`, `metronome.ts`,
  `terrain.ts` and `tips.ts` are COPIES, so the two tools can drift apart;
  `gl.ts`, `v2/render.ts`, the soundscape and the instruments are imported
  from `src/lib/sma-config/` (shared and committed; never import from an
  uncommitted SMA version folder). Styles are SMA's chrome copied into
  `app/(atlas)/physarium/physarium.css` and scoped to `.physarium`.
- Trail texture: RGB = three species, **A = food** (1 = untouched). Anything
  that writes the trail must leave alpha alone (`fadeTrail` uses
  `blendFuncSeparate`; the deposit writes alpha 0 additively).
- Determinism is the contract, as in SMA: food sources (`setTime`), genome,
  grain and pulses are pure functions of seed + run clock, so a render replays
  the live run. Checked pixel-identical on replay; keep it that way: no
  `Math.random()` inside a tick.
- The behaviour map, food, sources, flux and wet relief are **ideas** from Enes
  Altun's cuneus `physarum.wgsl`, which is **CC BY-NC-SA 4.0**. Reimplemented
  from scratch, credited on the page; do not paste code from that file, or its
  NC-SA terms attach to ours.
- **Terrain** is V7's (heightmap, gravity, flow, orbit camera), but the 3D view
  drapes the FINISHED picture (look + lens, vignette off) over the mesh rather
  than a trail over a ground colour, and the flat view gets a hillshade
  (`shade2D`). Defaults to off; a preset without `terrain` opens flat.
- **Lifetime** (`lifetime.ts`): an envelope 0..1 over the run clock (birth
  share, plateau, death share, each eased; a floor; "stay dead" or "start a new
  life"). `pumped()` applies it to deposit + decay, intensity and step size; the
  sound fades through a gain at the end of the drum bus and the soundscape's
  master volume live, and by multiplying the rendered buffers in `exportAudio()`.
  A rebirth re-spawns with `lifeSeed(seed, k)` from `applyLife()` in
  stepParams, so an export is reborn identically. Saved in presets (`life`).
- **Sound only** (top-right button, `soundOnly` in playground.ts) stops the
  simulation and the drawing; the run clock, metronome, drums and soundscape
  carry on, and the loop wakes every 50 ms just to move the clock and the beat.
  The picture-lag shift drops to 0 while it is on (only `drums.sync` applies).
  The picture resumes from the frame it froze at; the clock does not wait for
  it. Not saved in presets.
- **SMA Config V4's presets** (`smaPresets.ts`, 2026-12-13): its fifteen, in
  their own "SMA Config V4" menu section, ids `v4-<id>`. Values are read from
  the shared committed SMA files (engine/versions.ts, v2/presets.ts); V4's
  own three (Blue Field, Starseed, Bubble Gum) are copied, as V4 does not
  export them. `fromSma()` switches off every Physarium extra (mutation,
  behaviour, flux, food, sources, jitter; `avoid` → negative affinities), at
  which point the update shader IS SMA's, and draws with the two **classic
  looks**, which are SMA's display shader (classic = rgb mode, ramp = palette:
  bg → col1 → core), lens off and no highlight shoulder (`uTone`). Checked
  side by side against /sma-config/v4. Registered in playground.ts, not
  params.ts, because smaPresets imports params.
- **Looks and styles.** Four looks in COMPOSE_FRAG: glow, wet relief,
  microscope, and **volume** (matte and sculpted: occlusion from two rings of
  heights, a cast shadow marched toward a low light, fibres from noise stretched
  along four fixed directions and weighted by the vein's direction, so it stays
  continuous where a vein turns, and light through the thin parts). The four depth
  sliders work in every look and default to 0, so presets made before them render
  unchanged. `STYLES` in params.ts are look + colours + depth with no sim
  settings, applied from the Look panel's "style" menu; the `(depth)` presets
  borrow a style's colours. Fibres are fixed in screen space (a static noise
  field), so they shimmer slightly as the slime moves under them.
- **Drum machine** (`drums.ts`): 808 / 909 / Juno voices are plain Web Audio
  nodes built on whatever context they are handed, so one code path plays live
  (a 25 ms lookahead scheduler) and renders offline into the export, mixed with
  the soundscape by `mixBuffers`. Steps are counted on the RUN clock at the
  metronome's bpm and bar length, and every hit, fill and chord is a pure
  function of seed + step: same contract as the rest. The bus ends in a fixed
  soft clipper, **not a DynamicsCompressor** — its make-up gain clipped the
  render and its start-up state made the first kick 8 dB quieter than the rest.
  The "kick pumps the slime" option feeds `kickLevel()` into deposit and
  intensity per tick, so it is in exports too. **Live, sound is booked for when the
  step's FRAME is on screen, not the step's run time**: the loop measures
  `visLagMs` (tick run time → next rAF, smoothed; 30–150 ms here depending on
  fps) and `drumTick` maps that through `getOutputTimestamp()`, which also
  covers the audio side's latency. Booking at the run time made the picture
  trail the beat. `drums.sync` (ms) is the hand offset on top, for the slime's
  own response time, and it applies to the export and the pump too.
- **Live audio cost** (2026-12-15): the music took 25-65% of a core here and
  broke up under GPU load at the default 5 ms buffer. Physarium asks for
  `preferLatency("playback")` (sma-config/audioCtx.ts, 21 ms; SMA's playable
  instruments keep the default), voice filters are k-rate (`biquad()` in
  drums.ts: spectra within 0.5 dB per octave of a-rate, the waveform differs
  only in phase), and a voice disconnects on its oscillator's `onended`. The
  reverb (a convolver, long in the dub styles) is now the largest cost; making
  it cheaper changes the sound of every export, so it was left.
- **Three independent switches**: soundscape (`soundState.on`), drums
  (`drums.on`) and synth (`drums.synthOn`). The drum machine's scheduler runs
  while either of its two is on (`machineOn()`); `play()` skips the hits or
  the notes. The pump follows the drums' switch only.
- **Drum machine panel**: Drums / Synth (Bass, Chords, Melody, Arpeggio) /
  Effects, each with its own 🎲 (`drumRolls` in playground.ts). Synth sounds
  are entries in `PATCHES` (drums.ts, keyed `part:name`); add one there and to
  the type and the dropdown. The drum bus has its own low-pass
  (`drumCutoff`/`drumReso`), separate from the synth's per-voice filter.
  `bass` and `arp` were booleans: old saves go through `normalizeDrums()`. The
  voices follow the published 808 / 909 / Juno circuits, but they are not
  samples (the 909's hats were 6-bit samples on the original); don't call
  them exact in copy. Part levels were balanced by offline render; re-check
  peaks when adding a patch.
- **Variety and sections** (drums.ts): `section` bars per section; at each one
  the progression (`progression(st, seed, bar)`), the bass line (`bassLine`), the
  acid line (`acidLine`), arp shape and the melody's motifs are drawn again,
  as much as `variety` allows; phrase forms come from `FORMS`. Every other
  section tends to return to the home progression. `sweep` is a slow filter
  sine on the run clock (`sweepAt`, per note as `cut`). Acid bass slides
  (`Note.slide`). "Minimal acid" / "Hypnotic dub" starting points
  (`DRUM_STYLES`) are Plastikman-INSPIRED: patterns and lines are generated,
  never taken from a record, and the copy must say "inspired by".
- **Export sync, measured** (kick pump at full → brightness jump per kick vs
  audio onsets in the same MP4): the AAC encoder primes the track with 2112
  samples (44 ms) and mediabunny writes no edit list, so the sound played 44 ms
  late; `aacDelay.ts` measures the priming through WebCodecs once and the
  soundtrack is advanced by it (the first 44 ms of bar 0 are lost to it). And
  render.ts showed each frame the END of its slot (a 30 fps change up to a
  frame early); Physarium passes `frameAtStart`, which shows the slot's middle,
  so a change lands on the nearest frame. Result: audio within 0.1 ms; picture
  +0–16 ms at 60 fps, ±16 ms at 30. SMA Config has both offsets still (the
  option is off for it).
- **The music is generated, never written out**, and checked as data: on-beat
  lead notes are always chord tones, held notes never rub a semitone, a minor
  cadence's raised leading tone is followed by the melody. Sweep 4 scales × 12
  keys × 39 seeds × 16 bars with `eventsAt()` in Node after any change there
  (transpile drums.ts + genome.ts with tsc; it needs no Web Audio). The robot-
  pop kit, patterns and patches are *in the manner of* Kraftwerk; keep them
  original (no melodies or patterns lifted from records). Exported MP4s start with ~40 ms
  of AAC priming silence (render.ts, shared with SMA), not a drum-timing bug.
- Defaults are 262K agents (`agentTexW: 512`). On this Mac's Intel UHD 630, 1M
  costs 2–3× the time for the same look; deposit is scaled to match (×2.8 of
  SMA's), so switching to 1M in the panel brightens the trail.

## Share cards (Open Graph) — every project has one

Every project in `projects.ts` previews as ITSELF when its link is shared: its
title, its `tagline` as the description, and a **1200×630** card in
`public/og/projects/<id>.jpg` (cropped from its card image, or a 2× screengrab
of its page where it has none; added 2026-12-15). Three made their own first
and keep them (`PROJECT_OG_OVERRIDE` in `src/lib/og.ts`).

- **Next pages**: `projectShare("<id>")` from `src/lib/og.ts`, in the
  project's layout where it has sub-pages (so they share as the project, not
  the homepage) or spread into the page's metadata. Without it a page inherits
  the ROOT layout's openGraph: the homepage's title and card.
- **Static bundles** (a rewrite onto `public/<slug>/index.html`):
  `scripts/inject-og.mjs` writes the tags between `<!-- fa:og -->` markers.
  It runs in `npm run build` after the sub-apps, so rebuilt and re-synced
  bundles get them back on every deploy; idempotent, keeps a bundle's own
  og:title/description, replaces its image tags.
- **Drafts**: an anonymous unfurler gets the sign-in form, which takes its card
  from `ogFor(next)`, which falls back to the project's card.
- A project whose page is a SHARED file gets a copy: Cymatics Search is served
  from `public/story-maps/cymatics-search.html`, refreshed from `person.html`
  by the same script. Story Maps itself has no card yet (its engine is shared).
- **New project**: add `public/og/projects/<id>.jpg` (1200×630) and either
  `projectShare` (Next) or nothing (static: the build injects it).

## Deploy

**This project is git-connected on Vercel and SHARED — push to `main` and Vercel
auto-builds & deploys.** More than one person (mnoesthedens, laubaumau) pushes to
it. Vercel can build the private `futures-atlas-core` dependency itself, so there
is no reason to deploy prebuilt from a local tree.

**Branch model — personal branch → `staging` → `main`:**
- **`mike` / `laura`** — each person's persistent working branch, with their own
  Vercel preview (`https://futures-atlas-02-git-<branch>-frond-studio.vercel.app`).
  Only your pushes touch your preview, so nobody competes for a URL. Sync
  `origin/staging` into your branch at the start of a session.
- `staging` → the shared **integration** preview at `https://futures-atlas-staging.vercel.app` (a project domain bound to the branch; the auto-minted `futures-atlas-02-git-staging-frond-studio.vercel.app` alias 308-redirects there via `next.config.ts`) — merge your branch in when a piece is ready to be seen together; don't work on it directly.
- `main` → **production** (`https://futures-atlas.vercel.app`).

```sh
# day-to-day: on your personal branch (mike / laura)
git checkout mike
git fetch && git merge origin/staging   # sync down first
git add -A && git commit -m "…"
./scripts/safe-deploy.sh   # pushes the branch you're on → your own preview
# piece ready for the shared preview?
git checkout staging && git pull --ff-only && git merge mike && git push
# happy with the staging preview? put it live:
./scripts/promote.sh       # fast-forwards main to staging → production
```

A half-finished project merged to `staging` is usually harmless — drafts are
gated by `visibility` — but if one project must ship while another on your
branch must not, split the unfinished one onto its own feature branch.

`safe-deploy.sh` is branch-aware and **refuses if you're behind origin** (so you can't overwrite a teammate). `promote.sh` only runs from `staging`. Both push via git — **never `vercel deploy --prebuilt`.**

**Sub-apps build from source on every deploy.** The build command is
`bash scripts/build-subapps.sh && next build` (package.json `build`), so the Vite
apps (`generatives`, `quantum-sandbox`) and the Next export (`social-composer`) are
rebuilt from their in-repo source into `public/` by Vercel — their bundles are
**git-ignored, never committed** (so two people can't clobber each other's
bundle). Just edit the source, commit, and deploy; no manual `sync-*.sh` step.
(For a local preview of a sub-app, run `npm run build:subapps`.) The three zone
bundles — `hollow-villages`, `underground-intelligence`, `odds-of-surviving-ai` —
stay committed under `public/<slug>/` because their source lives outside this
repo; rebuild those with their `sync-*.sh` (needs the sibling source).

**NEVER run `vercel deploy --prebuilt --prod` for this project.** A prebuilt CLI
deploy from a local tree that is behind `origin/main` overwrites production with a
stale snapshot and wipes teammates' work. (This happened once: a deploy from a
tree 34 commits behind wiped three projects mnoesthedens had added. Recovered by
`vercel promote`-ing the last good deployment.) Before any work, run
`git fetch && git status` and make sure you are not behind `origin/main`.
