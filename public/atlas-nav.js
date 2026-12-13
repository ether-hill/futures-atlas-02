/*
  THE single Futures Atlas global nav, one component for every surface.

  Loaded as a plain <script src="/atlas-nav.js" defer> by the hub (Next), the
  Vite tools (Generatives, Quantum Sandbox), Social Composer (Next export) and the
  static zone bundles (Village Oracle / Underground Intelligence / The Odds).
  It self-injects /atlas-nav.css, so one script tag is all any page needs.

  Desktop: a sticky frosted bar, brand + (on a project page) a breadcrumb
  switcher, the primary links, and a theme toggle; hides on scroll-down.
  Tablet/mobile: the links collapse into an animated hamburger sheet that holds
  the primary links, the current project's own pages (under its title), and the
  theme toggle. Theme is one class (html.dark) + one key (localStorage
  "fa-theme"): dark by default everywhere; light only if the user chose it.
  Edit THIS file to change the nav anywhere.
*/

/*
  Google Analytics (GA4, G-MZJ3PLZ4QT), behind a consent banner.

  It lives here rather than in the Next layout because this is the one script
  every surface loads, the static bundles included, so one banner and one tag
  cover the whole site.

  Nothing from Google loads until a visitor says yes. The answer is kept in
  localStorage ("fa-consent": "yes:<ms>" | "no:<ms>", the time of the answer)
  for twelve months, then the banner asks again. The
  footer's "Cookie settings" (any element with data-fa-cookies) brings it back,
  and saying no after a yes stops the tag and deletes its cookies.

  The tag itself only ever loads on the production domain, so staging,
  previews and localhost are never counted. The banner still appears there,
  so it can be reviewed, but answering it changes nothing. The hub is a
  client-side app, so later page changes are counted by GA4's own history
  tracking (enhanced measurement), not by anything here.
*/
(function () {
  var GA_ID = "G-MZJ3PLZ4QT";
  var KEY = "fa-consent";
  var host = location.hostname;
  var PROD = host === "futures-atlas.com" || host === "www.futures-atlas.com";

  var MAX_AGE = 365 * 24 * 3600 * 1000; // ask again after twelve months

  function setChoice(v) { try { localStorage.setItem(KEY, v + ":" + Date.now()); } catch (e) {} }
  function getChoice() {
    var raw;
    try { raw = localStorage.getItem(KEY); } catch (e) { return null; }
    if (!raw) return null;
    var parts = raw.split(":"), v = parts[0], t = Number(parts[1]);
    if (v !== "yes" && v !== "no") return null;
    // answers saved before the expiry existed carry no time: start their clock now
    if (!t) { setChoice(v); return v; }
    if (Date.now() - t > MAX_AGE) {
      try { localStorage.removeItem(KEY); } catch (e) {}
      if (v === "yes") stopGA(); // clear the old cookies until they say yes again
      return null;
    }
    return v;
  }

  function loadGA() {
    if (!PROD) return;
    window["ga-disable-" + GA_ID] = false;
    if (window.gtag) return; // already loaded on this page
    var s = document.createElement("script");
    s.async = true;
    s.src = "https://www.googletagmanager.com/gtag/js?id=" + GA_ID;
    document.head.appendChild(s);
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { window.dataLayer.push(arguments); };
    window.gtag("js", new Date());
    window.gtag("config", GA_ID);
  }

  function stopGA() {
    window["ga-disable-" + GA_ID] = true;
    // _ga and _ga_<id>, set on the registrable domain
    document.cookie.split(";").forEach(function (c) {
      var name = c.split("=")[0].trim();
      if (!/^_ga/.test(name)) return;
      var gone = name + "=; Max-Age=0; path=/";
      document.cookie = gone;
      document.cookie = gone + "; domain=" + host.replace(/^www\./, "");
      document.cookie = gone + "; domain=." + host.replace(/^www\./, "");
    });
  }

  var CSS = [
    ".fa-consent{position:fixed;z-index:10000;right:16px;bottom:16px;max-width:380px;",
    "box-sizing:border-box;padding:18px 18px 16px;background:rgba(23,24,27,.97);color:rgba(243,241,236,.92);",
    "border:1px solid rgba(243,241,236,.16);border-radius:2px;box-shadow:0 10px 40px rgba(0,0,0,.35);",
    "font-family:system-ui,-apple-system,'Segoe UI',sans-serif;font-size:14px;line-height:1.5;",
    "opacity:0;transform:translateY(8px);transition:opacity .25s ease,transform .25s ease}",
    ".fa-consent.is-in{opacity:1;transform:none}",
    ".fa-consent p{margin:0 0 14px}",
    ".fa-consent strong{display:block;margin-bottom:4px;font-size:15px;color:#f3f1ec}",
    ".fa-consent__row{display:flex;gap:8px;flex-wrap:wrap}",
    ".fa-consent button{font:inherit;font-weight:500;min-height:40px;padding:0 16px;border-radius:2px;cursor:pointer;",
    "border:1px solid rgba(243,241,236,.28);background:transparent;color:#f3f1ec}",
    ".fa-consent button:hover{border-color:rgba(243,241,236,.6)}",
    ".fa-consent .fa-consent__yes{background:#f3f1ec;color:#17181b;border-color:#f3f1ec}",
    ".fa-consent button:focus-visible{outline:2px solid #6ea8e8;outline-offset:2px}",
    /* phones: a short strip, title run into the text, both buttons on one line */
    "@media (max-width:520px){.fa-consent{left:10px;right:10px;bottom:10px;max-width:none;padding:11px 12px 10px;font-size:13px;line-height:1.4}",
    ".fa-consent p{margin:0 0 9px}.fa-consent strong{display:inline;margin:0 4px 0 0;font-size:13px}",
    ".fa-consent__row{flex-wrap:nowrap}.fa-consent button{flex:1;min-height:36px;padding:0 10px}}"
  ].join("");

  function showBanner() {
    if (document.querySelector(".fa-consent")) return;
    if (!document.getElementById("fa-consent-css")) {
      var st = document.createElement("style");
      st.id = "fa-consent-css";
      st.textContent = CSS;
      document.head.appendChild(st);
    }
    var box = document.createElement("div");
    box.className = "fa-consent";
    box.setAttribute("role", "dialog");
    box.setAttribute("aria-label", "Cookies");
    box.innerHTML =
      "<p><strong>Can we count visits?</strong>" +
      "We use Google Analytics to see which pages people read. It sets cookies, " +
      "and nothing from Google loads unless you say yes.</p>" +
      '<div class="fa-consent__row">' +
      '<button type="button" class="fa-consent__yes">Yes, that&rsquo;s fine</button>' +
      '<button type="button" class="fa-consent__no">No thanks</button>' +
      "</div>";
    function answer(v) {
      setChoice(v);
      if (v === "yes") loadGA(); else stopGA();
      box.classList.remove("is-in");
      setTimeout(function () { box.remove(); }, 260);
    }
    box.querySelector(".fa-consent__yes").addEventListener("click", function () { answer("yes"); });
    box.querySelector(".fa-consent__no").addEventListener("click", function () { answer("no"); });
    document.body.appendChild(box);
    requestAnimationFrame(function () { requestAnimationFrame(function () { box.classList.add("is-in"); }); });
  }

  window.faCookieSettings = showBanner;
  document.addEventListener("click", function (e) {
    var t = e.target && e.target.closest && e.target.closest("[data-fa-cookies]");
    if (t) { e.preventDefault(); showBanner(); }
  });

  var choice = getChoice();
  if (choice === "yes") loadGA();
  else if (choice !== "no") {
    if (document.body) showBanner();
    else document.addEventListener("DOMContentLoaded", showBanner);
  }
})();

(function () {
  // pages: a project's own internal tabs, shown in the mobile sheet under the
  // project title (and as the slim desktop sub-nav, rendered by each zone).
  // draft: true = unpublished. Kept out of the switcher for everyone except a
  // signed-in editor (detected via the readable "fa_editor" cookie). The cookie
  // is only a hint for this list, the server gates every draft URL itself, so
  // faking it here reveals nothing. Mirror src/data/projects.ts when you flip a
  // project between live and draft.
  // draft: "month-1" is still a draft, one the launch plan (/plan) expects to
  // publish in the month after launch; it only changes the tag an editor sees.
  var FA_PROJECTS = [
    { name: "Glossary", path: "/glossary" },
    { name: "Cymatics Simulator", path: "/cymatics-simulator" },
    { name: "Dramaturge", path: "/dramaturge", draft: true },
    { name: "Shop", path: "/shelflife", draft: true },
    { name: "Quantum Interference Visuals", path: "/interference" },
    { name: "Interactive Quantum Interference", path: "/interactive-quantum-interference" },
    { name: "Futures in Figures", path: "/futures-in-figures" },
    { name: "Quantum Superposition Visuals", path: "/superposition", draft: true },
    { name: "Throat singing and quantum physics", path: "/throat-singing-quantum", draft: true },
    { name: "Mappings", path: "/mappings", draft: true },
    { name: "The AI extinction conversation", path: "/ai-extinction-conversation" },
    { name: "Horizon Scan", path: "/horizon-scan", draft: "month-1" },
    { name: "Hypothetica Magnifica", path: "/magnifica", draft: "month-1" },
    { name: "Trajectories", path: "/trajectories", draft: true },
    { name: "The Counterfactual Index", path: "/manipulate-the-data", draft: true },
    { name: "Counterfactual Quantum", path: "/manipulate-the-data/quantum", draft: true },
    { name: "AI Gigawatts", path: "/manipulate-the-data/ai-gigawatts", draft: true },
    { name: "Hyperscale", path: "/hyperscale", draft: true },
    { name: "Signal Reactor", path: "/signal-reactor" },
    { name: "Quantum Spark", path: "/quantum-spark" },
    { name: "Quantum Lag", path: "/quantum-lag", theme: "dark", draft: true },
    { name: "Quantum Dominance", path: "/quantum-dominance", draft: true },
    { name: "Woodchipper Futures", path: "/woodchipper", draft: true },
    { name: "The stack, as four games", path: "/stack-games" },
    { name: "Swipe the Future", path: "/swipe-the-future" },
    { name: "Swipe the Future v1", path: "/swipe-v1", draft: true },
    { name: "Social Composer", path: "/social-composer", draft: true },
    { name: "Generatives", path: "/generatives" },
    { name: "Specimens", path: "/specimens", draft: true },
    { name: "SMA Config", path: "/sma-config", draft: true },
    { name: "Physaria", path: "/physaria", draft: true },
    { name: "Cymatics Search", path: "/cymatics-search", draft: true },
    { name: "Standing Waves", path: "/standing-waves", draft: true, pages: [
      { name: "Overview", path: "/standing-waves" },
      { name: "Timeline", path: "/standing-waves/timeline" },
      { name: "Read", path: "/standing-waves/read" },
      { name: "People", path: "/standing-waves/people" },
      { name: "Gallery", path: "/standing-waves/gallery" },
      { name: "Simulator", path: "/standing-waves/simulator" },
      { name: "Sources", path: "/standing-waves/sources" },
    ] },
    { name: "Unlost City", path: "/unlost-city", draft: true, pages: [
      { name: "Overview", path: "/unlost-city" },
      { name: "How models answer", path: "/unlost-city/models" },
      { name: "Evidence", path: "/unlost-city/evidence" },
      { name: "About", path: "/unlost-city/about" },
      { name: "Research", path: "/unlost-city/research" },
    ] },
    { name: "Literal Frequency", path: "/literal-frequency", draft: true },
    { name: "Quantum Sandbox", path: "/quantum-sandbox", draft: true },
    // Research and Stats are public routes of this project, and until they were
    // listed here the only way to either of them on a phone was a 63x15 link in
    // the bundle's own corner. The sheet lists a project's pages at full size.
    { name: "Max Tegmark's AI futures", path: "/max-tegmark-ai-futures", theme: "dark" },
    { name: "The Odds", path: "/theodds", theme: "dark", draft: true, pages: [
      { name: "Home", path: "/theodds" },
      { name: "Research", path: "/theodds/research" },
      { name: "Stats", path: "/theodds/stats" },
    ] },
    { name: "Underground Intelligence", path: "/underground-intelligence", draft: true, pages: [
      { name: "Story", path: "/underground-intelligence/story" },
      { name: "Dashboard", path: "/underground-intelligence/dashboard" },
      { name: "Research", path: "/underground-intelligence/research" },
    ] },
    { name: "Village Oracle", path: "/village-oracle", theme: "light", draft: true, pages: [
      { name: "Home", path: "/village-oracle" },
      { name: "Oracle", path: "/village-oracle/oracle" },
      { name: "Research", path: "/village-oracle/research" },
    ] },
    { name: "Source Library × Futures Atlas Recommended Reading", path: "/sourcelibrary", draft: true },
    { name: "Hard Questions", path: "/actually-hard-questions", draft: true, pages: [
      { name: "Map", path: "/actually-hard-questions#map" },
      { name: "Grid", path: "/actually-hard-questions#grid" },
      { name: "Ask", path: "/actually-hard-questions#session" },
    ] },
  ];

  // The cookie is a hint about who is looking; FA_ENV is the fact about where.
  // On production there are no drafts to list at all — the middleware answers
  // their URLs as though they were never built — so a stale editor cookie can
  // never put a dead link in the switcher.
  /*
    DECLARED HERE, not further down with its comment block, and that matters.

    `var` hoists the NAME but not the assignment, so while this line sat above
    the declaration, IS_PRODUCTION was `undefined` when IS_EDITOR read it, and
    `!undefined` is true. Every visitor carrying a stale `fa_editor=1` cookie
    was therefore treated as an editor ON PRODUCTION, and FA_LISTED handed the
    switcher and the mobile sheet every DRAFT project. Their URLs are gated and
    404, so nothing unreleased could be read, but the names were on show. The
    comment below this once claimed the opposite.
  */
  var IS_PRODUCTION = (window.FA_ENV || "production") === "production";
  var IS_EDITOR = !IS_PRODUCTION && /(?:^|;\s*)fa_editor=1(?:;|$)/.test(document.cookie || "");
  // What the switcher offers: drafts only once signed in.
  var FA_LISTED = FA_PROJECTS.filter(function (x) { return IS_EDITOR || !x.draft; });
  // Glossary is deliberately NOT here. It is a PROJECT now (it is in
  // FA_PROJECTS above and in src/data/projects.ts), so it appears in the
  // switcher and in the footer's Projects column. The bar stays the places you
  // go, not the things you look up.
  /*
    stagingOnly: the page exists on staging and is ABSENT on production (the
    middleware's STAGING_ONLY list). The hub's root layout sets window.FA_ENV
    before this script runs; anything that does not set it is treated as
    production, so a page that never declares itself can only ever under-link,
    never point at a dead end. That is why the static zone bundles do not show
    the Feed link even on staging: they are separate builds with their own HTML
    and they do not set the flag.
  */
  /* IS_PRODUCTION is declared ABOVE IS_EDITOR; see the note there. */

  var LINKS = [
    { name: "Home", path: "/" },
    { name: "Projects", path: "/projects" },
    { name: "Feed", path: "/feed", stagingOnly: true },
    { name: "About", path: "/about" },
    { name: "Contact", path: "/contact" },
  ].filter(function (l) { return !(l.stagingOnly && IS_PRODUCTION); });

  // current project = longest project path that prefixes the URL (null on the hub)
  var p = location.pathname, cur = null, best = 0;
  FA_PROJECTS.forEach(function (x) {
    if (p.indexOf(x.path) === 0 && x.path.length > best) { cur = x; best = x.path.length; }
  });
  var isProject = !!cur;

  // self-inject the one stylesheet so a single <script> tag suffices anywhere
  if (!document.querySelector('link[data-fa-nav-css]')) {
    var css = document.createElement("link");
    css.rel = "stylesheet";
    css.href = "/atlas-nav.css";
    css.setAttribute("data-fa-nav-css", "");
    (document.head || document.documentElement).appendChild(css);
  }

  // theme: one key, one class. dark by default everywhere (hub + project pages); light only if the user picked it.
  var root = document.documentElement;
  function storedTheme() { try { return localStorage.getItem("fa-theme"); } catch (e) { return null; } }
  // A project may LOCK its theme (e.g. The Odds is dark-only, Village Oracle is
  // light-only); a locked theme ignores the stored preference and is not saved.
  var lockedTheme = (cur && cur.theme) || null;
  (function applyDefault() {
    var s = storedTheme();
    var dark = lockedTheme ? lockedTheme === "dark" : s !== "light";
    root.classList.toggle("dark", dark);
  })();

  var CHEV = '<svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9l6 6 6-6"/></svg>';
  var MOON = '<svg width="16" height="16" viewBox="0 0 20 20" fill="none"><path d="M16 11.2A6.2 6.2 0 1 1 8.8 4a4.8 4.8 0 0 0 7.2 7.2Z" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/></svg>';
  var SUN = '<svg width="16" height="16" viewBox="0 0 20 20" fill="none"><circle cx="10" cy="10" r="3.6" stroke="currentColor" stroke-width="1.5"/><path d="M10 2.2v2M10 15.8v2M2.2 10h2M15.8 10h2M4.6 4.6l1.4 1.4M14 14l1.4 1.4M15.4 4.6L14 6M6 14l-1.4 1.4" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>';
  var mark = '<img src="/fa.svg" alt="" aria-hidden="true" style="display:block;height:20px;width:auto" />';
  // The footer carries the brand lockup at 1.5x — its own mark rather than a
  // CSS override, because the height is set inline here and inline wins.
  var footMark = '<img src="/fa.svg" alt="" aria-hidden="true" style="display:block;height:30px;width:auto" />';

  function activeLink(path) {
    return path === "/" ? p === "/" : p.indexOf(path) === 0;
  }
  var navlinks = LINKS.map(function (l) {
    return '<a class="fa-shell__navlink' + (activeLink(l.path) ? " is-active" : "") + '" href="' + l.path + '"' +
      (activeLink(l.path) ? ' aria-current="page"' : "") + ">" + l.name + "</a>";
  }).join("");

  // The Atlas's own accounts, same pair as the footer (scripts/gen-footer.mjs).
  var SOCIAL = [
    { name: "Instagram", href: "https://www.instagram.com/futuresatlas/",
      icon: '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4.2"/><circle cx="17.4" cy="6.6" r="1.1" fill="currentColor" stroke="none"/></svg>' },
    { name: "X", href: "https://x.com/thefuturesatlas",
      icon: '<svg viewBox="0 0 24 24" width="15" height="15" fill="currentColor" aria-hidden="true"><path d="M17.8 2.5h3.2l-7 8 8.2 11h-6.4l-5-6.6-5.8 6.6H1.8l7.5-8.6L1.4 2.5h6.6l4.6 6.1 5.2-6.1Zm-1.1 17.1h1.8L7.4 4.3H5.5l11.2 15.3Z"/></svg>' },
  ];
  var socialHtml = SOCIAL.map(function (s) {
    return '<a class="fa-shell__social" href="' + s.href + '" target="_blank" rel="noopener" aria-label="Futures Atlas on ' + s.name + '" title="' + s.name + '">' + s.icon + "</a>";
  }).join("");

  var crumbHtml = "";
  if (isProject) {
    var items = FA_LISTED.map(function (x) {
      var c = x.path === cur.path;
      var tag = x.draft
        ? ' <span class="fa-shell__draft">' + (x.draft === "month-1" ? "Draft · Month 1" : "Draft") + "</span>"
        : "";
      return '<a role="menuitem" href="' + x.path + '" class="fa-shell__item' + (c ? " is-current" : "") + '"' + (c ? ' aria-current="true"' : "") + ">" + x.name + tag + "</a>";
    }).join("");
    crumbHtml =
      '<span class="fa-shell__sep" aria-hidden="true">/</span>' +
      '<div class="fa-shell__crumb">' +
        '<button type="button" class="fa-shell__current" aria-haspopup="menu" aria-expanded="false" aria-label="Switch project">' +
          "<span>" + cur.name + '</span><span class="fa-shell__chev" aria-hidden="true">' + CHEV + "</span></button>" +
        '<div class="fa-shell__menu" role="menu" hidden>' + items +
          '<span class="fa-shell__menusep"></span>' +
          '<a role="menuitem" href="/projects" class="fa-shell__item fa-shell__item--accent">View all projects →</a></div>' +
      "</div>";
  }

  var h = document.createElement("header");
  h.className = "fa-shell";
  h.innerHTML =
    '<div class="fa-shell__left">' +
      '<a class="fa-shell__home" href="/" aria-label="Futures Atlas home">' +
        '<span class="fa-shell__mark" aria-hidden="true">' + mark + "</span>" +
        '<span class="fa-shell__word">Futures Atlas</span></a>' +
      crumbHtml +
    "</div>" +
    '<nav class="fa-shell__right" aria-label="Primary">' +
      '<div class="fa-shell__nav">' + navlinks + '<span class="fa-shell__socials">' + socialHtml + "</span></div>" +
      '<button type="button" class="fa-shell__toggle" aria-label="Toggle theme"></button>' +
      // No account button. The bar is the site's front door and a profile icon
      // on it offers a sign-in to people who have nothing to sign in to. Sign
      // out lives in the mobile sheet and in the footer's internal column,
      // both of which only exist where there is a session to end.
      '<button type="button" class="fa-shell__burger" aria-label="Open menu" aria-expanded="false" aria-controls="fa-sheet"><span></span><span></span><span></span></button></nav>';

  // build the mobile sheet contents (primary links + this project's pages + theme)
  function buildSheet() {
    var i = 0, out = ['<div class="fa-sheet__inner">'];
    out.push('<nav class="fa-sheet__sec" aria-label="Primary">');
    LINKS.forEach(function (l) {
      out.push('<a class="fa-sheet__link' + (activeLink(l.path) ? " is-active" : "") + '" href="' + l.path + '" style="--i:' + (i++) + '">' + l.name + "</a>");
    });
    out.push("</nav>");
    if (cur && cur.pages && cur.pages.length) {
      out.push('<div class="fa-sheet__sec">');
      out.push('<p class="fa-sheet__title" style="--i:' + (i++) + '">' + cur.name + "</p>");
      cur.pages.forEach(function (pg) {
        // A draft project's own home is absent on production, though some of its
        // pages are public (The Odds' stats and research); never link the home there.
        if (cur.draft && IS_PRODUCTION && pg.path === cur.path) return;
        var act = p === pg.path || (pg.path !== cur.path && p.indexOf(pg.path) === 0);
        out.push('<a class="fa-sheet__sublink' + (act ? " is-active" : "") + '" href="' + pg.path + '" style="--i:' + (i++) + '">' + pg.name + "</a>");
      });
      out.push("</div>");
    }
    out.push('<button type="button" class="fa-sheet__theme" style="--i:' + (i++) + '"><span class="fa-sheet__themelabel">Theme</span><span class="fa-sheet__themeicon" aria-hidden="true"></span></button>');
    // No "Sign in" here, and none in the bar either: the menu is the site's
    // public front door and editor sign-in is not a thing a visitor is being
    // offered. Anyone who wants it goes to /admin/login. Sign OUT stays,
    // because without it there is no way off an editor session on a phone.
    if (IS_EDITOR) {
      out.push('<button type="button" class="fa-sheet__theme fa-sheet__profile" style="--i:' + (i++) + '"><span>Sign out</span></button>');
    }
    out.push('<p class="fa-sheet__social" style="--i:' + (i++) + '">' + SOCIAL.map(function (s) {
      return '<a href="' + s.href + '" target="_blank" rel="noopener">' + s.name + " &#8599;</a>";
    }).join("") + "</p>");
    // Empty host: the ONE share widget is moved in here at menu widths rather
    // than a second copy being built. Two share tools would be two sets of
    // handlers to keep in step, and they already drifted once as two footers.
    out.push('<div class="fa-sheet__sharehost" style="--i:' + (i++) + '"></div>');
    out.push("</div>");
    return out.join("");
  }

  /*
   * Reserve the bar's height, on every page, without being asked.
   *
   * The bar is position:fixed, so it takes no space and simply lies on top of
   * whatever is at the top of the document. Every page was expected to hold a
   * gap for it itself, and most do — but a page whose own header padding is a
   * clamp() that bottoms out below 64px (Interference's masthead is
   * clamp(44px, 7vw, 96px)) is fine on a desktop and eats its own title on a
   * phone and tablet, which is exactly where the clamp is smallest. That
   * failure is invisible to whoever wrote the page unless they narrow the
   * window, so it has happened more than once across these bundles.
   *
   * This makes the guarantee global rather than per page. It only ever ADDS
   * the shortfall, so a page that already reserves the height (or more) is
   * untouched, and re-running it is a no-op.
   *
   * Two deliberate exemptions:
   *   • [data-fa-hero] — a full-bleed stage MEANT to run under a clear bar.
   *   • [data-fa-no-offset] on <html> — a fixed, non-scrolling stage that
   *     positions everything itself and would only be knocked askew.
   */
  function reserveBarHeight() {
    if (root.hasAttribute("data-fa-no-offset")) return;
    if (document.querySelector("[data-fa-hero]")) return;
    var body = document.body;
    if (!body) return;
    var need = h.offsetHeight || 64;
    var have = parseFloat(getComputedStyle(body).paddingTop) || 0;
    // 1px of slack: sub-pixel rounding on a page that already reserves exactly
    // the right amount should not add another 64.
    if (have >= need - 1) return;
    body.style.paddingTop = need + "px";
  }

  function mount() {
    if (document.querySelector("header.fa-shell")) return; // guard against double-mount
    // Behind the skip link when there is one, first child otherwise.
    //
    // The bar used to go in as body.firstChild unconditionally, which put its
    // seven controls ahead of the skip link in the tab order and made the link
    // pointless. The first fix moved the bar afterwards, from a script that ran
    // on DOMContentLoaded; that raced React's hydration and produced an
    // intermittent mismatch in Firefox. Choosing the insertion point here
    // instead touches nothing React has already placed, so there is no race and
    // no node to move. The bar is position: fixed, so where it sits among the
    // body's children has no visual effect either way.
    var skip = document.getElementById("fa-skip-link");
    var at = skip && skip.parentNode === document.body ? skip.nextSibling : document.body.firstChild;
    document.body.insertBefore(h, at);
    reserveBarHeight();
    // The stylesheet is injected, so on a cold load the bar can measure 0 here
    // and the page's own padding can still be the pre-CSS value. Re-check once
    // it has landed, and once more after fonts settle the layout.
    window.addEventListener("load", reserveBarHeight);
    setTimeout(reserveBarHeight, 0);

    var sheet = document.createElement("div");
    sheet.className = "fa-sheet";
    sheet.id = "fa-sheet";
    sheet.setAttribute("aria-hidden", "true");
    sheet.innerHTML = buildSheet();
    document.body.appendChild(sheet);

    // Profile: sign in, or sign out. Logout is POST-only (it clears an httpOnly
    // cookie), so it goes as a submitted form rather than a link.
    function doProfile() {
        if (!IS_EDITOR) {
          location.href = "/admin/login?next=" + encodeURIComponent(location.pathname + location.search);
          return;
        }
        var f = document.createElement("form");
        f.method = "POST";
        f.action = "/api/admin/logout";
        document.body.appendChild(f);
        f.submit();
    }
    var profileBtn = h.querySelector(".fa-shell__profile");
    if (profileBtn) profileBtn.addEventListener("click", doProfile);

    var sheetProfile = sheet.querySelector(".fa-sheet__profile");
    if (sheetProfile) sheetProfile.addEventListener("click", function () { doProfile(); });

    /*
     * One roll of the mark on ARRIVING at the homepage from another page.
     *
     * Two ways to arrive, and both have to be caught:
     *   • A full document load. The bar's own links are plain <a href>, so
     *     every click through the nav is one of these. document.referrer tells
     *     us where we came from; if it is this site and it was not already the
     *     homepage, roll.
     *   • A client-side navigation. The host is a Next app, so a <Link> in the
     *     page body swaps the URL with history.pushState and fires no event of
     *     its own. Wrapping pushState/replaceState is the portable way for a
     *     vanilla script to hear about that (the Navigation API would be
     *     tidier, but Safari does not have it). Both wrappers call through and
     *     return the original result, so nothing else changes.
     *
     * Deliberately NOT on a reload of the homepage, and not on arriving from
     * outside the site: it marks a transition between our own pages.
     */
    var markWrap = h.querySelector(".fa-shell__mark");
    function rollMark() {
      if (!markWrap) return;
      markWrap.classList.remove("is-rolling");
      void markWrap.offsetWidth;          // reflow, so a second roll restarts
      markWrap.classList.add("is-rolling");
    }
    if (markWrap) {
      markWrap.addEventListener("animationend", function () {
        markWrap.classList.remove("is-rolling");
      });
    }

    var lastPath = location.pathname;
    function onRoute() {
      var now = location.pathname;
      if (now === lastPath) return;
      var arrivedHome = now === "/" && lastPath !== "/";
      lastPath = now;
      if (arrivedHome) rollMark();
    }
    ["pushState", "replaceState"].forEach(function (m) {
      var orig = history[m];
      history[m] = function () {
        var r = orig.apply(this, arguments);
        onRoute();
        return r;
      };
    });
    window.addEventListener("popstate", onRoute);

    if (location.pathname === "/" && document.referrer) {
      try {
        var from = new URL(document.referrer);
        if (from.origin === location.origin && from.pathname !== "/") rollMark();
      } catch (e) {}
    }

    // shared theme control (drives both the bar toggle and the sheet toggle)
    var barToggle = h.querySelector(".fa-shell__toggle");
    var sheetIcon = sheet.querySelector(".fa-sheet__themeicon");
    var sheetLabel = sheet.querySelector(".fa-sheet__themelabel");
    function paintThemes() {
      var d = root.classList.contains("dark");
      barToggle.innerHTML = d ? SUN : MOON;
      if (sheetIcon) sheetIcon.innerHTML = d ? SUN : MOON;
      if (sheetLabel) sheetLabel.textContent = d ? "Light mode" : "Dark mode";
    }
    function toggleTheme() {
      var d = root.classList.toggle("dark");
      try { localStorage.setItem("fa-theme", d ? "dark" : "light"); } catch (e) {}
      paintThemes();
    }
    var sheetThemeBtn = sheet.querySelector(".fa-sheet__theme");
    if (lockedTheme) {
      // theme is fixed for this project, remove the toggle entirely
      if (barToggle) barToggle.remove();
      if (sheetThemeBtn) sheetThemeBtn.remove();
    } else {
      paintThemes();
      barToggle.addEventListener("click", toggleTheme);
      if (sheetThemeBtn) sheetThemeBtn.addEventListener("click", toggleTheme);
    }

    // hamburger ⇄ sheet
    var burger = h.querySelector(".fa-shell__burger");
    function setMenu(open) {
      burger.setAttribute("aria-expanded", open ? "true" : "false");
      burger.classList.toggle("is-open", open);
      sheet.classList.toggle("is-open", open);
      sheet.setAttribute("aria-hidden", open ? "false" : "true");
      root.classList.toggle("fa-menu-open", open);
    }
    burger.addEventListener("click", function () { setMenu(!sheet.classList.contains("is-open")); });
    sheet.addEventListener("click", function (e) {
      if (e.target === sheet || e.target.closest("a")) setMenu(false); // backdrop or link tap closes
    });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape") setMenu(false); });
    window.addEventListener("resize", function () { if (window.innerWidth > 900) setMenu(false); });

    // shared footer, only on project pages, unless the page brings its own
    // (hub + Social Composer set data-fa-no-footer on <html> and supply theirs)
    // A host page that server-rendered the generated footer already has the
    // right one, and it belongs to React — replacing it below tore a live node
    // out of the tree and tripped a hydration mismatch. Only a footer with no
    // data-fa-footer marker is one of the stale hardcoded copies.
    var hostFooter = document.querySelector("footer.fa-foot[data-fa-footer]");
    if (isProject && !root.hasAttribute("data-fa-no-footer") && !hostFooter) {
      // ONE footer for the whole site. The markup is generated by
      // scripts/gen-footer.mjs from projects.ts / posts.ts / glossary.ts into
      // /atlas-footer.html; the host imports that same string and renders it
      // server-side. This used to be a second copy typed out here, and the two
      // drifted — different columns, different links, different colour.
      //
      // A footer already on the page is REPLACED, not deferred to. Yielding to
      // one is how the old version survived: two bundles ship a hardcoded
      // "The future is plural" footer inside their own HTML, so the injector
      // politely stepped aside and the site went on having two footers. The
      // page cannot be the authority on what the site's footer is; this file
      // is. (A page that genuinely supplies its own still opts out properly,
      // with data-fa-no-footer above.)
      // credentials: "same-origin" (the default) is load-bearing, not incidental.
      // With "omit" the browser withholds the Vercel SSO cookie, so on any
      // PREVIEW deployment this fetch got a 302 to vercel.com/sso-api, r.ok was
      // false, and the footer silently did not render. Production is public so
      // it always looked fine there, which is how it stayed unnoticed: every
      // project page on every preview has been missing its footer.
      fetch("/atlas-footer.html", { credentials: "same-origin" })
        .then(function (r) { return r.ok ? r.text() : null; })
        .then(function (html) {
          if (!html) return;
          var stale = document.querySelectorAll("footer.fa-foot");
          for (var i = 0; i < stale.length; i++) stale[i].parentNode.removeChild(stale[i]);
          var foot = document.createElement("footer");
          foot.className = "fa-foot";
          foot.innerHTML = html;
          // "Last updated" is baked into the markup by the generator now — one
          // date for the whole deploy. It used to be stamped here from
          // document.lastModified, which gave every bundle its own date and
          // made one footer read as several.
          document.body.appendChild(foot);
        })
        .catch(function () {});
    }

    // ── global Share tool, in the bar beside the theme toggle, expands on click ──
    // Standard share options plus "Open in Social Composer", which deep-links the
    // composer to transmutate THIS page (pull its pieces onto the canvas).
    if (!document.querySelector(".fa-share")) {
      var enc = encodeURIComponent;
      var shareIcon =
        '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="M8.6 13.5l6.8 4M15.4 6.5l-6.8 4"/></svg>';
      var sh = document.createElement("div");
      sh.className = "fa-share";
      sh.innerHTML =
        '<div class="fa-share__panel" role="menu">' +
          // The Social Composer is a draft, absent on production, so its
          // options are only offered where it exists.
          (IS_PRODUCTION ? "" :
          '<a class="fa-share__opt fa-share__opt--accent" data-act="composer" href="#">⚗ Open in Social Composer</a>' +
          '<div class="fa-share__ig">' +
            '<span class="fa-share__iglbl">⌗ Instagram</span>' +
            '<a class="fa-share__chip" data-igf="story" href="#">Story</a>' +
            '<a class="fa-share__chip" data-igf="square" href="#">Square</a>' +
            '<a class="fa-share__chip" data-igf="reel" href="#">Reel</a>' +
          "</div>" +
          '<span class="fa-share__sep"></span>') +
          '<button class="fa-share__opt" data-act="copy" type="button">Copy link</button>' +
          (navigator.share ? '<button class="fa-share__opt" data-act="native" type="button">Share…</button>' : "") +
          '<a class="fa-share__opt" data-act="wa" target="_blank" rel="noopener" href="#">WhatsApp</a>' +
          '<a class="fa-share__opt" data-act="x" target="_blank" rel="noopener" href="#">Post to X</a>' +
          '<a class="fa-share__opt" data-act="li" target="_blank" rel="noopener" href="#">Share to LinkedIn</a>' +
          '<a class="fa-share__opt" data-act="email" href="#">Email a link</a>' +
        "</div>" +
        '<button class="fa-share__btn" type="button" aria-label="Share this page" aria-haspopup="menu" aria-expanded="false">' +
          '<span class="fa-share__lbl">Share this page</span>' + shareIcon + "</button>";
      // In the bar rather than floating: a fixed button had to be nudged around
      // whenever the bar hid on scroll, and it never belonged to anything. Falls
      // back to the body if the bar has not been built (it always has by here).
      // Anchor on whatever is actually there. Theme-locked projects (The Odds, Hollow Villages…)
      // delete .fa-shell__toggle above, and anchoring on it alone dropped the share button onto
      // <body>, where it rendered off the bottom of the page — invisible on every locked project.
      var barRight = document.querySelector(".fa-shell__right");
      var shareAnchor = barRight && (barRight.querySelector(".fa-shell__toggle") ||
        barRight.querySelector(".fa-shell__profile") || barRight.querySelector(".fa-shell__burger"));
      if (shareAnchor) barRight.insertBefore(sh, shareAnchor);
      else if (barRight) barRight.appendChild(sh);
      else document.body.appendChild(sh);

      /*
       * At menu widths the share tool lives IN the menu, with the theme and
       * account controls, rather than as a lone circle in the bar. It is the
       * same node either way — moved, not duplicated — so there is one set of
       * handlers and one panel to keep correct. matchMedia rather than a
       * resize listener: it fires only on the crossing.
       */
      var sheetHost = document.querySelector(".fa-sheet__sharehost");
      var shareMq = window.matchMedia("(max-width: 900px)");
      function placeShare() {
        if (!sheetHost) return;
        if (shareMq.matches) {
          sh.classList.add("fa-share--sheet");
          if (sh.parentNode !== sheetHost) sheetHost.appendChild(sh);
        } else {
          sh.classList.remove("fa-share--sheet");
          if (sh.parentNode !== barRight && barRight) {
            if (shareAnchor) barRight.insertBefore(sh, shareAnchor);
            else barRight.appendChild(sh);
          }
        }
      }
      placeShare();
      if (shareMq.addEventListener) shareMq.addEventListener("change", placeShare);
      else if (shareMq.addListener) shareMq.addListener(placeShare);
      var sBtn = sh.querySelector(".fa-share__btn");
      var sPanel = sh.querySelector(".fa-share__panel");
      var sCopy = sh.querySelector('[data-act="copy"]');
      var refreshShare = function () {
        var u = location.href, t = document.title || "Futures Atlas";
        var comp = sh.querySelector('[data-act="composer"]');
        if (comp) comp.href = "/social-composer?transmutate=" + enc(u);
        sh.querySelectorAll("[data-igf]").forEach(function (a) {
          a.href = "/social-composer?transmutate=" + enc(u) + "&format=" + a.getAttribute("data-igf");
        });
        sh.querySelector('[data-act="wa"]').href = "https://wa.me/?text=" + enc(t + " " + u);
        sh.querySelector('[data-act="x"]').href = "https://twitter.com/intent/tweet?url=" + enc(u) + "&text=" + enc(t);
        sh.querySelector('[data-act="li"]').href = "https://www.linkedin.com/sharing/share-offsite/?url=" + enc(u);
        sh.querySelector('[data-act="email"]').href = "mailto:?subject=" + enc(t) + "&body=" + enc(u);
      };
      // Real hrefs from the start: a bare "#" resolves against a bundle's
      // <base href> (The Odds), which is a page that does not exist.
      refreshShare();
      var setShare = function (o) {
        if (o) refreshShare();
        sBtn.setAttribute("aria-expanded", o);
        sh.classList.toggle("is-open", o);
      };
      sBtn.addEventListener("click", function (e) { e.stopPropagation(); setShare(!sh.classList.contains("is-open")); });
      sCopy.addEventListener("click", function () {
        if (navigator.clipboard) navigator.clipboard.writeText(location.href).then(function () {
          sCopy.textContent = "Copied ✓";
          setTimeout(function () { sCopy.textContent = "Copy link"; setShare(false); }, 900);
        });
      });
      var sNative = sh.querySelector('[data-act="native"]');
      if (sNative) sNative.addEventListener("click", function () {
        navigator.share({ title: document.title || "Futures Atlas", url: location.href }).catch(function () {});
        setShare(false);
      });
      sPanel.addEventListener("click", function (e) { if (e.target.closest("a")) setShare(false); });
      document.addEventListener("click", function (e) { if (!sh.contains(e.target)) setShare(false); });
      document.addEventListener("keydown", function (e) { if (e.key === "Escape") setShare(false); });
    }

    // breadcrumb dropdown (project pages only)
    var btn = h.querySelector(".fa-shell__current");
    if (btn) {
      var menu = h.querySelector(".fa-shell__menu"), crumb = h.querySelector(".fa-shell__crumb");
      var setOpen = function (o) { btn.setAttribute("aria-expanded", o); menu.hidden = !o; };
      btn.addEventListener("click", function (e) { e.stopPropagation(); setOpen(menu.hidden); });
      document.addEventListener("mousedown", function (e) { if (!crumb.contains(e.target)) setOpen(false); });
      document.addEventListener("keydown", function (e) { if (e.key === "Escape") setOpen(false); });
    }

    /*
     * The bar travels with the page going down, and slides back on the way up.
     *
     * Scrolling DOWN it is moved by exactly the distance scrolled, with no
     * transition — so it leaves at the speed of the page and reads as part of
     * it. Scrolling UP it animates back to rest. The old behaviour animated it
     * away on a 0.55s curve, which is what made every sticky offset on the site
     * lag behind the bar and left the glossary alphabet hanging in space.
     *
     * Pages with a sub-nav opt out: their slim tab row sits directly under the
     * bar and would float with a gap above it.
     */
    var hero = document.querySelector("[data-fa-hero]");
    var pinned = !!document.querySelector(".fa-subnav");
    var lastY = Math.max(0, window.scrollY);
    var hiddenBy = 0; // px of the bar currently pushed off the top

    // Evaluate once on load: the handler only fires on scroll, so without this
    // the bar arrives opaque over a hero it is supposed to be clear of.
    function paintHero() {
      if (!hero) return;
      var past = window.scrollY > hero.offsetTop + hero.offsetHeight - h.offsetHeight - 8;
      h.classList.toggle("is-clear", !past);
    }

    /*
     * Publish how many pixels of the bar are on screen, as --fa-nav-now.
     *
     * --fa-nav-h is the height and never changes, which is the wrong number for
     * anything sticky: pin to a constant 64 and you get a dead band the moment
     * the bar leaves; pin to 0 and the bar buries your element when it returns.
     * Both were live here — the glossary alphabet did the first, Magnifica's
     * floating controls and the feed rails the second. Because the bar is now
     * driven from scrollY rather than animated, this is exact on every frame
     * and needs no transition to smooth it over.
     */
    function publishOccupancy(px) {
      document.documentElement.style.setProperty(
        "--fa-nav-now",
        Math.max(0, px === undefined ? h.offsetHeight - hiddenBy : px) + "px",
      );
    }

    /*
     * While the bar is sliding back down, publish where its bottom edge ACTUALLY
     * is, frame by frame, rather than jumping straight to its resting height.
     *
     * Going down the bar is driven from scrollY, so hiddenBy is exact and no
     * loop is needed. Coming back it is a CSS transition, and announcing the
     * final number up front would drop every sticky consumer into place ~180ms
     * before the bar arrived — a band of bare page above the glossary alphabet
     * for the length of the animation. Reading the rect keeps the contract the
     * variable's name makes: pixels on screen right now.
     */
    var tracking = false;
    function trackReveal() {
      if (tracking) return;
      tracking = true;
      var tick = function () {
        var bottom = h.getBoundingClientRect().bottom;
        publishOccupancy(bottom);
        if (bottom < h.offsetHeight - 0.5 && h.classList.contains("is-revealing")) {
          requestAnimationFrame(tick);
        } else {
          tracking = false;
          publishOccupancy();
        }
      };
      requestAnimationFrame(tick);
    }

    paintHero();
    publishOccupancy();
    window.addEventListener("resize", publishOccupancy, { passive: true });

    if (!pinned) {
      var queued = false;
      var frame = function () {
        queued = false;
        var y = Math.max(0, window.scrollY);
        var dy = y - lastY;
        var navH = h.offsetHeight;

        if (y <= 0) {
          // back at the top: at rest, and no slide needed to get there
          hiddenBy = 0;
          h.classList.remove("is-revealing");
        } else if (dy > 0) {
          // down: move with the page, one pixel per pixel, no animation
          h.classList.remove("is-revealing");
          hiddenBy = Math.min(navH, hiddenBy + dy);
        } else if (dy < 0) {
          // up: slide the whole bar back down
          if (hiddenBy > 0) {
            h.classList.add("is-revealing");
            hiddenBy = 0;
            h.style.transform = "translateY(0)";
            trackReveal(); // publish the real edge while it travels
            lastY = y;
            return;
          }
          hiddenBy = 0;
        }

        h.style.transform = hiddenBy ? "translateY(-" + hiddenBy + "px)" : "translateY(0)";
        if (!tracking) publishOccupancy();
        lastY = y;
      };

      window.addEventListener("scroll", function () {
        paintHero();
        if (queued) return;
        queued = true;
        requestAnimationFrame(frame);
      }, { passive: true });
    }
  }
  if (document.body) mount();
  else document.addEventListener("DOMContentLoaded", mount);
})();

/* ---------------------------------------------------------------------------
   Shared scroll reveal for the bundles.

   Mark blocks with `data-fa-reveal` and they rise into place as they arrive,
   matching the host app's <Reveal> (rise, 0.8s, same curve). Add
   `data-fa-reveal-stagger` to a parent and its marked children are dealt out
   one after another instead of together.

   THE HIDDEN STATE IS SET FROM SCRIPT, NEVER FROM THE STYLESHEET. The host app
   parks `[data-reveal] { opacity: 0 }` in CSS and relies on React to add the
   class that brings it back, so a page whose JavaScript never runs is a blank
   one. Here the stylesheet leaves everything visible and this file hides the
   blocks a frame before it starts observing them, so the failure mode of every
   part of this is simply no animation.

   IntersectionObserver is checked rather than assumed, and a reduced-motion
   preference skips the whole thing, leaving the page at rest and readable.
--------------------------------------------------------------------------- */
(function () {
  var STAGGER_MS = 90;
  var MAX_STAGGER = 6; // beyond this the last card waits noticeably; cap it

  function reveal() {
    var nodes = document.querySelectorAll("[data-fa-reveal]");
    if (!nodes.length) return;

    var reduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced || !("IntersectionObserver" in window)) return;

    var style = document.createElement("style");
    style.textContent =
      "@keyframes fa-rise{from{opacity:0;transform:translateY(22px)}to{opacity:1;transform:none}}" +
      "[data-fa-reveal].fa-armed{opacity:0}" +
      "[data-fa-reveal].fa-in{animation:fa-rise .8s cubic-bezier(.2,.6,.2,1) both}";
    document.head.appendChild(style);

    for (var i = 0; i < nodes.length; i++) nodes[i].classList.add("fa-armed");

    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (!e.isIntersecting) return;
        var el = e.target;
        var parent = el.parentElement;
        var delay = 0;
        if (parent && parent.hasAttribute("data-fa-reveal-stagger")) {
          var sibs = parent.querySelectorAll(":scope > [data-fa-reveal]");
          var idx = Array.prototype.indexOf.call(sibs, el);
          delay = Math.min(idx, MAX_STAGGER) * STAGGER_MS;
        }
        el.style.animationDelay = delay + "ms";
        el.classList.remove("fa-armed");
        el.classList.add("fa-in");
        io.unobserve(el);
      });
    }, { rootMargin: "0px 0px -12% 0px", threshold: 0 });
    /* threshold 0, not a fraction: a fraction is of the TARGET, so a block
       taller than the window can never reach one and simply never appears.
       The negative bottom margin is what holds the trigger inside the fold. */

    for (var j = 0; j < nodes.length; j++) io.observe(nodes[j]);
  }

  if (document.body) reveal();
  else document.addEventListener("DOMContentLoaded", reveal);
})();
