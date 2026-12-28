/* RA10 is moving to ProRevise: the full-page announcement over the homepage, and the slim bar on every page.
   THE SWITCH: set LIVE to true to turn it on for everyone on ra10.co.uk. While it is false it only runs on
   localhost / 127.0.0.1, so it can be previewed without students seeing it.
   The same switch turns off RA10's AI features, and PDF downloads from PDF_OFF (a popup sends people to ProRevise instead).
   Turn it on only when RA10's AI is off and the new features are live on ProRevise: the page says both.
   Preview again after closing it: open /?move=1 */
(function () {
  'use strict';
  if (window.RA10Move) return;   // some pages load this twice (their own tag and a shared script)
  var LIVE = true;
  var CLOSES = Date.UTC(2027, 0, 23), CLOSES_TEXT = '23 January 2027';   // keep in step with enterprise/moving/build.py
  var PDF_OFF = new Date(2027, 0, 19);   // PDFs and printing stay on through the January exams, then stop by themselves on this day
  var KEY = 'ra10_moving_seen_v1';          // "seen" keys are copied to the account by ra10-sdk.js
  var BAR_KEY = 'ra10_moving_bar_closed';   // this visit only
  var active = LIVE || /^(localhost|127\.0\.0\.1)$/.test(location.hostname);
  var now = new Date(), days = Math.round((CLOSES - Date.UTC(now.getFullYear(), now.getMonth(), now.getDate())) / 864e5);
  // Shown once now, once more in the last week, then daily for the last three days.
  var stage = days > 7 ? 'first' : days > 3 ? 'week' : 'day' + days;
  function get(s, k) { try { return s.getItem(k); } catch (e) { return null; } }
  function set(s, k, v) { try { s.setItem(k, v); } catch (e) {} }
  var HERE = 'ra10_moving_stage';           // this browser's own copy, in case the account still holds an older stage
  function seen() { set(localStorage, KEY, stage); set(localStorage, HERE, stage); }
  window.RA10Move = { active: active, seen: seen, days: days, open: open, notice: notice };

  var onPage = /^\/moving(\/|$)/.test(location.pathname);
  if (!active) { if (onPage) location.replace('/'); return; }
  if (onPage) return;
  if (/^\/prorevise(\/|$)/.test(location.pathname)) { location.replace('/moving/'); return; }   // the old page has old prices

  /* ── AI is off, and PDF downloads from PDF_OFF ──────────────────────────────────────────
     Every AI call goes through fetch, so one check here covers every page. AI buttons are also caught at the click,
     so nobody writes an answer or signs in first and only then finds out. The servers have their own switch
     (supabase/functions/_shared/ai-off.ts), which covers pages a browser has cached. */
  var OFF_TEXT = 'AI features are now on ProRevise.co.uk.';
  var AI_CALLS = { 'ai-mark': 1, 'ai-assign': 1, 'ai-transcribe': 1, 'community-applicant-summary': 1,
    'ai-tools': /^(coach|coach-check|ajim|blurt|blurt-mark|pack|pack-notes|pack-mark|bug|bug-mark|scan-cards|drill)$/,
    'study-hub': /^(create|mark|draft|rewrite-step|refine)$/, 'edu-manage': /^(analyse-class|analyse-student|scan-school)$/ };
  var AI_BUTTONS = '.btn-examine,.rai-fab,.rai-pop,.rmt-btn.photo,.rco-ai,#on-scan,#s-ai,#c-ai,#sh-retry,#sh-trial-go,#sh-first-go,[data-tool="blurt"],[data-act="rec"],[data-act="custom"]' + (/^\/study-hub/.test(location.pathname) ? ',[data-new]' : '');
  var units = /^\/revision\//.test(location.pathname) && now >= PDF_OFF, lastTap = 0, dlg = null, orb = null;
  switchOff();

  var q = new URLSearchParams(location.search), root = document.documentElement, box = null, timer = 0;
  // Leave sign-in links (password reset, email confirmation, Google) and links to other pages alone.
  var signingIn = /access_token=|error_description=|type=recovery|type=invite|[?&]code=/.test(location.search + location.hash);
  var home = /^\/(index\.html)?$/.test(location.pathname) && !q.has('__route') && !/^#\//.test(location.hash);
  if (home && !signingIn && days >= 0 && (q.get('move') === '1' || (get(localStorage, KEY) !== stage && get(localStorage, HERE) !== stage))) open();
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', bar); else bar();
  if (/^\/revision\//.test(location.pathname) && days >= 0) nudge();

  function open() {
    if (box) return;
    var css = document.createElement('style');
    css.textContent = 'html.mv-open{overflow:hidden!important}html.mv-open body,html.mv-open body *{visibility:hidden!important}#ra10mv{position:fixed;inset:0;z-index:2147483000;background:#4A0000;transition:opacity .35s}#ra10mv.out{opacity:0}#ra10mv iframe{display:block;width:100%;height:100%;border:0}@media (prefers-reduced-motion:reduce){#ra10mv{transition:none}}';
    document.head.appendChild(css);
    root.classList.add('mv-open');
    box = document.createElement('div');
    box.id = 'ra10mv'; box.setAttribute('role', 'dialog'); box.setAttribute('aria-modal', 'true'); box.setAttribute('aria-label', 'RA10 is moving to ProRevise');
    var f = document.createElement('iframe'); f.src = '/moving/'; f.title = 'RA10 is moving to ProRevise';
    f.addEventListener('load', function () { try { f.contentWindow.focus(); } catch (e) {} });
    box.appendChild(f); root.appendChild(box);
    timer = setTimeout(function () { close(false); }, 9000);   // never trap anyone behind a page that will not load
    addEventListener('message', onMessage); addEventListener('keydown', onKey, true);
  }
  function onMessage(e) {
    if (e.origin !== location.origin || !e.data) return;
    if (e.data.type === 'ra10mv:ready') clearTimeout(timer);
    if (e.data.type === 'ra10mv:close') close(true);
  }
  function onKey(e) { if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); close(true); } }
  function close(keep) {
    if (!box) return;
    clearTimeout(timer); if (keep) seen();
    removeEventListener('message', onMessage); removeEventListener('keydown', onKey, true);
    var b = box; box = null; root.classList.remove('mv-open'); b.classList.add('out');
    setTimeout(function () { b.remove(); }, 380);
    if (q.get('move') === '1') history.replaceState(null, '', location.pathname);
    dispatchEvent(new Event('resize'));
  }

  function switchOff() {
    var realFetch = window.fetch, realAlert = window.alert;
    window.fetch = function (input, init) {
      var m = /\/functions\/v1\/([a-z-]+)/.exec(String((input && input.url) || input || '')), rule = m && AI_CALLS[m[1]];
      if (rule && rule !== 1) {
        var action = '';
        try { action = String(JSON.parse(init.body).action || ''); } catch (e) {}
        rule = rule.test(action);
      }
      if (rule) {
        // Some pages ask for AI by themselves when they open. Only answer with the popup when someone pressed something.
        if (Date.now() - lastTap < 30000) notice('ai');
        return Promise.resolve(new Response(JSON.stringify({ ok: false, code: 'ai_moved', error: OFF_TEXT }), { status: 410, headers: { 'Content-Type': 'application/json' } }));
      }
      var out = realFetch.apply(window, arguments);
      if (m) out.then(function (r) { if (r.status === 410 && Date.now() - lastTap < 30000) notice('ai'); }, function () {});
      return out;
    };
    var tip = document.createElement('style'); tip.textContent = '.rai-tip{display:none!important}'; document.head.appendChild(tip);   // "tap Ask AI"
    window.alert = function (t) { if (String(t).indexOf(OFF_TEXT) < 0) return realAlert.apply(window, arguments); };
    addEventListener('pointerdown', tap, true); addEventListener('keydown', tap, true);
    addEventListener('click', function (e) {
      tap(); noPrint();
      var t = e.target && e.target.closest ? e.target : null; if (!t || t.closest('#ra10off')) return;
      var b = t.closest(AI_BUTTONS), kind = 'ai';
      if (!b && units && (b = t.closest('button,a'))) {
        var s = b.textContent.trim(), away = b.tagName === 'A' && b.host && b.host !== location.host;   // exam boards' own PDFs still open
        kind = 'pdf';
        if (away || s.length > 40 || !(/^\W*((download|open|save|get)\b.{0,20})?\bPDF\b/i.test(s) || b.hasAttribute('data-download-paper'))) b = null;
      }
      if (!b) return;
      e.preventDefault(); e.stopImmediatePropagation(); notice(kind);
    }, true);
    if (units) {
      // Printing is how a page is saved as a PDF, so the browser's own Print gives a short note instead of the page.
      var css = document.createElement('style');
      css.textContent = '@media print{html body>*{display:none!important}html body::after{content:"Printing and PDF downloads are now on ProRevise.co.uk"!important;display:block!important;padding:40px;color:#000;font:700 18px Arial,sans-serif}}';
      document.head.appendChild(css);
      document.addEventListener('load', noPrint, true); noPrint();
    }
    if (/^\/tools\/(scan|bug-hunt|prerelease)(\/|$)/.test(location.pathname)) {
      if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function () { notice('ai'); }); else notice('ai');
    }
  }
  function tap() { lastTap = Date.now(); }
  function pdfNotice() { notice('pdf'); }
  // Unit pages wrap print() and the PDF library with their own sign-in check, so this is put back on top before each click.
  function noPrint() {
    if (!units) return;
    if (window.print !== pdfNotice) window.print = pdfNotice;
    var J = window.jspdf && window.jspdf.jsPDF;
    if (J && J.API && !(J.API.save && J.API.save.ra10off)) { J.API.save = function () { pdfNotice(); return this; }; J.API.save.ra10off = true; }
  }

  function notice(kind) {
    try { if (window.top !== window && window.top.RA10Move && window.top.RA10Move.notice) return window.top.RA10Move.notice(kind); } catch (e) {}
    if (dlg) return;
    var pdf = kind === 'pdf', open = days >= 0;
    if (!document.getElementById('ra10off-css')) {
      var css = document.createElement('style'); css.id = 'ra10off-css';
      css.textContent = '#ra10off{position:fixed;inset:0;margin:auto;padding:0;border:0;width:min(440px,calc(100vw - 32px));height:fit-content;max-width:none;max-height:calc(100dvh - 32px);overflow:auto;border-radius:28px;background:#0B1437;color:#fff;font:500 16px/1.5 "Plus Jakarta Sans",system-ui,sans-serif;text-align:center;box-shadow:0 0 0 1px rgba(255,255,255,.14),0 40px 100px -20px rgba(4,8,30,.8),0 0 90px -10px rgba(124,92,255,.55);animation:offin .38s cubic-bezier(.2,.9,.3,1)}#ra10off::backdrop{background:rgba(5,9,28,.66);backdrop-filter:blur(8px);-webkit-backdrop-filter:blur(8px)}@keyframes offin{from{opacity:0;transform:translateY(18px) scale(.97)}}' +
        '#ra10off *{box-sizing:border-box}#ra10off .top{position:relative;height:196px;overflow:hidden;background:radial-gradient(60% 75% at 50% 46%,rgba(120,86,255,.55),transparent 72%),radial-gradient(70% 60% at 12% 0,rgba(217,70,239,.32),transparent 70%),radial-gradient(70% 60% at 90% 6%,rgba(72,170,255,.34),transparent 70%)}#ra10off .top::after{content:"";position:absolute;inset:auto 0 0;height:56px;background:linear-gradient(transparent,#0B1437)}' +
        '#ra10off .orb{position:absolute;left:50%;top:50%;width:172px;height:172px;margin:-84px 0 0 -86px}#ra10off .orb::before{content:"";position:absolute;inset:13px;border-radius:50%;background:conic-gradient(from 0deg,#5CC7FF,#406BFF,#854AFF,#D946EF,#5CC7FF);filter:blur(5px);animation:offturn 9s linear infinite}#ra10off .orb.live::before{opacity:0}#ra10off .orb canvas{position:absolute;inset:0;width:100%!important;height:100%!important}#ra10off .orb img{position:absolute;z-index:1;left:50%;top:50%;width:58px;height:auto;transform:translate(-50%,-50%);filter:drop-shadow(0 3px 12px rgba(8,12,50,.55))}@keyframes offturn{to{transform:rotate(1turn)}}' +
        '#ra10off .in{padding:4px 28px 26px}#ra10off h2{margin:0 0 8px;padding:0;color:#fff;font:800 26px/1.2 "Plus Jakarta Sans",system-ui,sans-serif;letter-spacing:-.02em;text-wrap:balance}#ra10off p{margin:0;padding:0;color:#C6CFEE;font-size:16px;line-height:1.5;text-wrap:pretty}#ra10off ul{list-style:none;margin:18px 0;padding:4px 16px;border-radius:18px;background:rgba(255,255,255,.07);text-align:left}#ra10off li{display:flex;align-items:center;gap:12px;margin:0;padding:11px 0;color:#fff;font-size:15.5px;font-weight:600;line-height:1.35}#ra10off li+li{border-top:1px solid rgba(255,255,255,.1)}#ra10off li svg{flex:none;color:#9DB2FF}' +
        '#ra10off a.go,#ra10off .stay{display:flex;align-items:center;justify-content:center;width:100%;min-height:52px;border-radius:99px;font:700 16.5px "Plus Jakarta Sans",system-ui,sans-serif;text-decoration:none;cursor:pointer}#ra10off a.go{background:#fff;color:#1E40AF}#ra10off a.go:hover{background:#E6ECFF}#ra10off .stay{min-height:46px;margin-top:6px;border:0;background:none;color:#DCE3FF}#ra10off .stay:hover{background:rgba(255,255,255,.08)}#ra10off .x{position:absolute;z-index:2;right:10px;top:10px;width:44px;height:44px;border:0;border-radius:50%;background:rgba(11,20,55,.45);color:#fff;cursor:pointer;display:grid;place-items:center;padding:0}#ra10off :focus-visible{outline:3px solid #F5B8FF;outline-offset:2px}' +
        '@media (max-height:700px){#ra10off .top{height:112px}#ra10off .orb{width:104px;height:104px;margin:-50px 0 0 -52px}#ra10off .orb img{width:36px}#ra10off ul{display:none}#ra10off p{margin-bottom:18px}}@media (max-height:400px){#ra10off .top{height:84px}#ra10off .orb{width:80px;height:80px;margin:-38px 0 0 -40px}#ra10off .orb img{width:28px}#ra10off h2{font-size:22px}#ra10off .in{padding-bottom:10px}#ra10off p{margin-bottom:12px}}@media (max-width:400px){#ra10off .in{padding:4px 20px 20px}#ra10off h2{font-size:23px}}@media (prefers-reduced-motion:reduce){#ra10off,#ra10off .orb::before{animation:none}}';
      document.head.appendChild(css);
    }
    var ico = function (d) { return '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + d + '</svg>'; };
    var rows = pdf ? [['<path d="M12 4v11M7 11l5 5 5-5M5 20h14"/>', 'Download ProRevise practice papers as PDFs'], ['<path d="M4 5h16v11H4zM9 20h6"/>', 'Answer papers online, with full mark schemes']]
      : [['<path d="M4 12.5l5 5L20 6.5"/>', 'Your answers marked, with how to improve'], ['<path d="M4 6.5C7 5 9.500 5.500 12 7c2.500-1.500 5-2 8-.5V19c-3-1.500-5.500-1-8 .5-2.500-1.500-5-2-8-.5zM12 7v12.500"/>', 'Study Hub lessons made for you'], ['<path d="M4 5h16v11H11l-4 4v-4H4z"/>', 'An AI helper for when you’re stuck']];
    rows.push(['<path d="M12 5v14M5 12h14"/>', '12 new A Level subjects, with more GCSEs coming soon']);
    dlg = document.createElement('dialog'); dlg.id = 'ra10off'; dlg.setAttribute('aria-labelledby', 'ra10off-t'); dlg.setAttribute('aria-describedby', 'ra10off-d');
    dlg.innerHTML = '<div class="top"><div class="orb"><img src="/moving/shield-white.png" alt=""></div><button type="button" class="x" data-x aria-label="Close"><svg width="18" height="18" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M3 3l10 10M13 3L3 13"/></svg></button></div>' +
      '<div class="in"><h2 id="ra10off-t">' + (pdf ? 'PDF downloads are now on ProRevise' : 'AI features are now on ProRevise') + '</h2><p id="ra10off-d">' +
      (pdf ? 'Printing and PDF downloads are off on RA10.' + (open ? ' You can still read everything here until ' + CLOSES_TEXT + '.' : '') : 'They’re switched off on RA10. Sign in to ProRevise with the same email you use here, and your progress comes with you.') + '</p>' +
      '<ul>' + rows.map(function (r) { return '<li>' + ico(r[0]) + '<span>' + r[1] + '</span></li>'; }).join('') + '</ul>' +
      '<a class="go" href="https://prorevise.co.uk" target="_blank" rel="noopener">Go to ProRevise</a><button type="button" class="stay" data-x>Stay on RA10</button></div>';
    dlg.addEventListener('click', function (e) { e.stopPropagation(); if (e.target === dlg || e.target.closest('[data-x]')) dlg.close(); });
    dlg.addEventListener('keydown', function (e) { e.stopPropagation(); });   // page shortcuts stay quiet while it is open
    dlg.addEventListener('close', function () { var d = dlg; dlg = null; if (orb) { try { orb.destroy(); } catch (e) {} orb = null; } if (d) d.remove(); });
    document.body.appendChild(dlg); dlg.showModal(); dlg.querySelector('.go').focus({ preventScroll: true });
    // The AI Helper's own orb, over the plain one. It is skipped where WebGL or motion is off.
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    var mine = dlg, host = dlg.querySelector('.orb');
    import('/refresh/vendor/prism-orb/vanilla.js').then(function (m) {
      if (dlg !== mine || !m.orbRenderer || !m.orbRenderer.isSupported()) return;
      orb = m.createOrb(host, { state: 'idle', palette: [{ l: .86, c: .11, h: 215 }, { l: .66, c: .19, h: 255 }, { l: .52, c: .24, h: 292 }], params: { dispersion: .2, rim: .6, whiteSpread: 0, grain: .05, softness: .85, toneMap: .7 }, audio: 'simulated', field: 'noise', noise: 'simplex' });
      orb.canvas.setAttribute('aria-hidden', 'true'); host.classList.add('live');
    }).catch(function () {});
  }

  /* ── A small note under an auto-mark or quiz result, once a day ─────────────────────────
     Auto-mark and quizzes stay on until RA10 closes; this only points people to ProRevise after they have their result. */
  function nudge() {
    var DAY_KEY = 'ra10_moving_nudge_day', today = now.toDateString();
    var RESULTS = '.automark-box,.quiz-results-card,.quiz-stage.quiz-results,#quiz-container>.quiz-results';
    if (get(localStorage, DAY_KEY) === today) return;
    var mo = new MutationObserver(function (list) {
      if (Date.now() - lastTap > 30000) return;   // only a result someone just asked for, not one restored with the page
      for (var i = 0; i < list.length; i++) for (var j = 0; j < list[i].addedNodes.length; j++) {
        var n = list[i].addedNodes[j]; if (n.nodeType !== 1) continue;
        var r = n.matches(RESULTS) ? n : n.querySelector(RESULTS);
        if (r && r.isConnected) { mo.disconnect(); if (get(localStorage, DAY_KEY) !== today) show(r); return; }
      }
    });
    mo.observe(root, { childList: true, subtree: true });
    function show(after) {
      set(localStorage, DAY_KEY, today);
      var css = document.createElement('style');
      css.textContent = '#ra10mv-tip{position:relative;box-sizing:border-box;display:flex;align-items:center;gap:14px;margin:16px 0 0;padding:14px 52px 14px 16px;border-radius:16px;background:#1E40AF;color:#fff;font:500 15px/1.45 "Plus Jakarta Sans",system-ui,sans-serif;text-align:left}#ra10mv-tip img{flex:none;width:34px;height:auto;margin:0}#ra10mv-tip p{flex:1;min-width:0;margin:0;padding:0;color:#fff!important;font:inherit}#ra10mv-tip b{display:block;color:#fff!important;font-weight:700}#ra10mv-tip a{flex:none;display:inline-flex;align-items:center;min-height:44px;padding:4px 18px;border-radius:99px;background:#fff;color:#1E40AF;font-weight:700;text-decoration:none}#ra10mv-tip a:hover{background:#E6ECFF}#ra10mv-tip button{position:absolute;right:4px;top:4px;width:44px;height:44px;padding:0;border:0;background:none;color:#fff;cursor:pointer;display:grid;place-items:center}#ra10mv-tip :focus-visible{outline:3px solid #F5B8FF;outline-offset:2px}@media (max-width:560px){#ra10mv-tip{flex-wrap:wrap}#ra10mv-tip p{flex-basis:calc(100% - 48px)}#ra10mv-tip a{flex:1 0 100%;justify-content:center;margin-right:-36px}}#ra10mv-tip.quiet{display:block;margin:10px 0 0;padding:0;border-radius:0;background:none;color:inherit;font-size:14px}#ra10mv-tip.quiet p{color:inherit!important;opacity:.85}#ra10mv-tip.quiet a{display:inline-block;min-height:0;margin:0;padding:6px 0;border-radius:0;background:none;color:inherit;font-weight:600;text-decoration:underline;text-underline-offset:3px}@media print{#ra10mv-tip{display:none}}';
      document.head.appendChild(css);
      var t = document.createElement('div'); t.id = 'ra10mv-tip'; t.setAttribute('role', 'note');
      var closes = 'RA10 closes ' + (days === 0 ? 'today' : days === 1 ? 'tomorrow' : 'on ' + CLOSES_TEXT);
      if (after.classList.contains('automark-box')) {   // mid-practice: one plain line, no box
        t.className = 'quiet';
        t.innerHTML = '<p>' + closes + '. <a href="/moving/" target="_blank" rel="noopener">Move to ProRevise</a></p>';
        after.insertAdjacentElement('afterend', t);
        return;
      }
      t.innerHTML = '<img src="/moving/shield-white.png" alt=""><p><b>' + closes + '</b>Carry on revising on ProRevise. Use the same email and keep your progress.</p><a href="/moving/" target="_blank" rel="noopener">See how to move</a><button type="button" aria-label="Hide this message"><svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><path d="M3 3l10 10M13 3L3 13"/></svg></button>';
      t.querySelector('button').addEventListener('click', function () { t.remove(); });
      after.insertAdjacentElement('afterend', t);
    }
  }

  function bar() {
    if (days < 0 || window.top !== window || get(sessionStorage, BAR_KEY) || document.getElementById('ra10mv-bar')) return;
    var css = document.createElement('style');
    css.textContent = '#ra10mv-bar{position:relative;z-index:9000;display:flex;align-items:center;justify-content:center;gap:14px;min-height:48px;padding:4px 52px 4px 16px;background:#1E40AF;color:#fff;font:600 15px/1.35 "Plus Jakarta Sans",system-ui,sans-serif}#ra10mv-bar a{flex:none;display:inline-flex;align-items:center;min-height:36px;padding:4px 14px;border-radius:99px;background:#fff;color:#1E40AF;font-weight:700;text-decoration:none}#ra10mv-bar button{position:absolute;right:4px;top:50%;transform:translateY(-50%);width:44px;height:44px;border:0;background:none;color:#fff;cursor:pointer;display:grid;place-items:center}#ra10mv-bar a:focus-visible,#ra10mv-bar button:focus-visible{outline:3px solid #F5B8FF;outline-offset:2px}body.unit-shell-mode #ra10mv-bar{position:fixed!important;top:var(--mv-top,0px);left:0;right:0;z-index:10001!important}body.unit-shell-mode.iframe-fullscreen-mode:has(.page-iframe.active) .nav{top:var(--mv-nav,0px)}@media (max-width:560px){#ra10mv-bar{justify-content:space-between;font-size:14px;gap:10px}}@media print{#ra10mv-bar{display:none}}';
    document.head.appendChild(css);
    var b = document.createElement('div'); b.id = 'ra10mv-bar'; b.setAttribute('role', 'region'); b.setAttribute('aria-label', 'RA10 is closing');
    b.innerHTML = '<span>RA10 closes ' + (days === 0 ? 'today' : days === 1 ? 'tomorrow' : 'on ' + CLOSES_TEXT) + '</span><a href="/moving/">Move to ProRevise</a><button type="button" aria-label="Hide this message"><svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><path d="M3 3l10 10M13 3L3 13"/></svg></button>';
    b.querySelector('button').addEventListener('click', function () { set(sessionStorage, BAR_KEY, '1'); b.remove(); dispatchEvent(new Event('resize')); });
    // The main site's phone header is fixed and its body leaves room for it, so there the bar goes inside the body.
    // Elsewhere it goes above the body, so a page's own layout (flex, max-width, padding) is left alone.
    if (document.querySelector('.mobile-top-nav, #ra10-site-chrome')) document.body.insertBefore(b, document.body.firstChild);
    else root.insertBefore(b, document.body);
    dispatchEvent(new Event('resize'));   // units re-measure the space under the header
  }
})();
