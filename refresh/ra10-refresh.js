(function () {
  if (window.__ra10RefreshLoaded) return;
  window.__ra10RefreshLoaded = true;

  document.documentElement.setAttribute("data-ra10-refresh", "1");

  // Everything else lives next to this script. Resolving from our own URL
  // works on the live site, localhost and file:// alike.
  var V = "x4a20261116";
  var DIR = "/refresh/";
  try {
    var me = document.currentScript && document.currentScript.src;
    if (me) DIR = me.replace(/ra10-refresh\.js(\?.*)?$/, "");
  } catch (e) {}

  // Liquid Glass layer — lives next to this script so it resolves on every
  // page (main site and nested unit apps) without per-page links.
  (function injectGlass() {
    if (document.getElementById("ra10-glass-css")) return;
    var link = document.createElement("link");
    link.id = "ra10-glass-css";
    link.rel = "stylesheet";
    link.href = DIR + "ra10-glass.css?v=" + V;
    (document.head || document.documentElement).appendChild(link);

    // Liquid glass tier switch (auto / webgl / css / off). Tiny; the WebGL
    // library itself is only fetched when a page mounts a glass stage.
    if (!document.getElementById("ra10-liquid-js")) {
      var lq = document.createElement("script");
      lq.id = "ra10-liquid-js";
      lq.src = DIR + "ra10-liquid.js?v=" + V;
      (document.head || document.documentElement).appendChild(lq);
    }
  })();

  // "RA10 closes on…" bar. It does nothing on the live site until LIVE is set in /moving/move.js.
  if (!window.RA10Move && location.protocol !== "file:") {
    var mv = document.createElement("script");
    mv.src = "/moving/move.js?v=7";
    (document.head || document.documentElement).appendChild(mv);
  }

  // Feature scripts for every page. (These used to sit inside injectGlass, which returns
  // early on the main site because index.html links the glass stylesheet itself — so the
  // XP layer and activity tracking never loaded there.)
  (function injectFeatures() {
    // XP boosts, overtake popups and the boost countdown (all pages).
    if (!document.getElementById("ra10-xp-js") && !window.RA10XP) {
      var xp = document.createElement("script");
      xp.id = "ra10-xp-js";
      xp.src = DIR + "ra10-xp.js?v=" + V;
      (document.head || document.documentElement).appendChild(xp);
    }
    // Unit catalogue + activity tracking (progress monitoring) on every page.
    // AI study tools helper + answer coaching (AJIM checklist, "fix the weak link") in unit apps.
    [["ra10-units-js", "ra10-units.js"], ["ra10-track-js", "ra10-track.js"], ["ra10-ai-tools-js", "ra10-ai-tools.js"], ["ra10-coach-js", "ra10-coach.js"]].forEach(function (s) {
      if (document.getElementById(s[0])) return;
      if (s[0] === "ra10-units-js" && window.RA10Units) return;   // the main site loads it itself
      if (s[0] === "ra10-track-js" && window.RA10Track) return;
      if (s[0] === "ra10-ai-tools-js" && window.RA10Tools) return;
      var el = document.createElement("script");
      el.id = s[0];
      el.src = DIR + s[1] + "?v=" + V;
      (document.head || document.documentElement).appendChild(el);
    });
  })();

  function addBodyClass() {
    if (!document.body) return;
    document.body.classList.add("ra10-refresh-enabled");
  }

  function ensureProgressBar() {
    if (document.querySelector(".ra10-scroll-progress")) return;
    var bar = document.createElement("div");
    bar.className = "ra10-scroll-progress";
    document.body.appendChild(bar);

    function update() {
      var doc = document.documentElement;
      var max = doc.scrollHeight - window.innerHeight;
      var ratio = max > 0 ? (window.scrollY / max) * 100 : 0;
      bar.style.width = Math.max(0, Math.min(100, ratio)).toFixed(2) + "%";
    }

    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    update();
  }

  function setupReveal() {
    var selectors = [
      ".card",
      ".aim-card",
      ".tool-card",
      ".question-card",
      ".qrow",
      ".stat",
      ".stat-card",
      ".hero",
      ".dashboard-hero",
      ".paper-section",
      ".flash-card"
    ];

    var nodes = document.querySelectorAll(selectors.join(","));
    if (!nodes.length) return;

    nodes.forEach(function (el, idx) {
      if (idx < 36) el.classList.add("ra10-reveal");
    });

    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.06, rootMargin: "0px 0px -6% 0px" });

    document.querySelectorAll(".ra10-reveal").forEach(function (el) { io.observe(el); });
  }

  function shouldSuppressStreakChip() {
    var route = (location.pathname + " " + location.hash).toLowerCase();
    var isUnitRevisionRoute = /(\/revision)?\/btec\/.*\/unit-\d+/.test(route);
    var hasNativeStreakUi = !!document.querySelector([
      ".you-hero-streak",
      ".u1-sb-kpi.streak",
      "#papers-fun-streak",
      "[data-streak-widget]",
      ".streak-widget"
    ].join(","));
    return isUnitRevisionRoute || hasNativeStreakUi;
  }

  function renderStreakChip() {
    var existing = document.querySelector(".ra10-float-chip");
    if (existing) existing.remove();
  }

  function syncStreakChipByRoute() {
    var existing = document.querySelector(".ra10-float-chip");
    if (existing) existing.remove();
  }

  function syncActiveNavFromScroll() {
    var navButtons = Array.prototype.slice.call(document.querySelectorAll(".viewer-nav-btn[data-q]"));
    var pages = Array.prototype.slice.call(document.querySelectorAll(".page"));
    if (!navButtons.length || !pages.length) return;

    function update() {
      var center = window.scrollY + (window.innerHeight * 0.35);
      var activeIdx = 0;
      pages.forEach(function (p, i) {
        if (p.offsetTop <= center) activeIdx = i;
      });
      navButtons.forEach(function (btn) { btn.classList.remove("active"); });
      var target = navButtons[Math.max(0, Math.min(navButtons.length - 1, activeIdx - 1))];
      if (target) target.classList.add("active");
    }

    window.addEventListener("scroll", update, { passive: true });
    update();
  }

  function init() {
    addBodyClass();
    ensureProgressBar();
    setupReveal();
    syncStreakChipByRoute();
    syncActiveNavFromScroll();
    loadAiHelper();
    window.addEventListener("hashchange", syncStreakChipByRoute);
    window.addEventListener("ra10:route", syncStreakChipByRoute);
    window.addEventListener("popstate", syncStreakChipByRoute);
  }

  function loadAiHelper() {
    // Only inject the AI helper on revision/unit pages — it self-guards too.
    if (!/\/revision\//i.test(location.pathname)) return;
    if (document.getElementById("ra10-ai-helper-script")) return;
    // Shared AI UI (chat history, examiner card).
    if (!document.getElementById("ra10-ai-js") && !window.RA10AI) {
      var core = document.createElement("script");
      core.id = "ra10-ai-js";
      core.src = DIR + "ra10-ai.js?v=" + V;
      document.head.appendChild(core);
    }
    // Business model diagrams under guide headings (Ansoff, Maslow, ...).
    if (!document.getElementById("ra10-models-js")) {
      var md = document.createElement("script");
      md.id = "ra10-models-js";
      md.src = DIR + "ra10-models.js?v=" + V;
      document.head.appendChild(md);
    }
    var s = document.createElement("script");
    s.id = "ra10-ai-helper-script";
    s.src = DIR + "ra10-ai-helper.js?v=" + V;
    document.body.appendChild(s);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
