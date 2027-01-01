/* P2 shared: first-run guard + analytics + share normalisation + daily helper.
   Injected inline as <script id="pl-p2"> into every game except rocket-yard (read-only batch). */
(function () {
  var P = window.plTrack || function () {};
  var today = function () {
    var d = new Date();
    return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  };
  var utcToday = function () { return new Date().toISOString().slice(0, 10); };

  /* ---------- 1. result-screen shield: block accidental share/ad taps ---------- */
  var shieldUntil = 0, seen = new WeakMap();
  var OV_SEL = '[id*="ov"],[id*="Over"],[id*="over"],[id*="dead"],[id*="Dead"],[class*="overlay"],[class*="modal"]';
  var RISK_SEL = '[data-share],.pl-share,#shareBtn,#btnShare,#btnShare2,#btnPauseShare,#btnRoomShare,#btnSkipTut,' +
    '[data-ad],[id^="ad_"],[id^="ad-"],[id*="AdSlot"],[id*="adSlot"],[id*="Rewarded"],[id*="rewarded"],[id*="btnAd"],[id*="AdBtn"]';
  function risky(t) { return t && t.closest && t.closest(RISK_SEL); }
  setInterval(function () {
    var els = document.querySelectorAll(OV_SEL), i, e, vis, prev;
    for (i = 0; i < els.length; i++) {
      e = els[i];
      vis = e.getClientRects().length > 0 && getComputedStyle(e).visibility !== 'hidden';
      prev = seen.get(e);
      if (vis && !prev) shieldUntil = Date.now() + 700;
      seen.set(e, vis);
    }
  }, 120);
  document.addEventListener('click', function (ev) {
    if (Date.now() < shieldUntil && risky(ev.target)) { ev.preventDefault(); ev.stopPropagation(); }
  }, true);
  document.addEventListener('keydown', function (ev) {
    if ((ev.key === ' ' || ev.key === 'Enter') && Date.now() < shieldUntil && risky(document.activeElement)) {
      ev.preventDefault(); ev.stopPropagation();
    }
  }, true);

  /* ---------- 2. first input + retry + tutorial_skip ---------- */
  var firstDone = false;
  function onFirst(e) {
    if (firstDone) return; firstDone = true;
    P('first_input', { type: e.type, path: location.pathname });
  }
  ['pointerdown', 'touchstart', 'keydown'].forEach(function (n) { document.addEventListener(n, onFirst, true); });

  document.addEventListener('click', function (e) {
    var t = e.target, el;
    if (!t || !t.closest) return;
    el = t.closest('#again,#btnAgain,#retry,#btnRetry,#restart,#btnRestart,#btnRetry2,#playAgain');
    if (el) P('retry', { via: el.id || 'btn' });
    el = t.closest('#btnSkipTut,#skipTut,#tutSkip,.skip-tut,[data-skip-tut]');
    if (el) P('tutorial_skip', { via: el.id || 'btn' });
  }, true);

  /* ---------- 3. ad_impression: only when a labelled ad/simulated slot is really on screen ----------
     Never match generic status banners (#banner / role=status): the slot must be an ad container
     whose visible text explicitly labels itself as an ad (or simulated ad). */
  var AD_SEL = '[data-ad-slot],[data-ad],[id*="adSlot"],[id*="AdSlot"],[id*="adBanner"],[id*="AdBanner"],' +
    '#bannerSlot,[class*="adbanner"],[class*="adSim"],[id*="modalAd"]';
  var AD_TXT = /(^|[^a-z])ad([^a-z]|$)|advert|sponsor|simulat|广告|模拟/i;
  var adShown = new WeakMap();
  setInterval(function () {
    var els = document.querySelectorAll(AD_SEL), i, e, vis, txt;
    for (i = 0; i < els.length; i++) {
      e = els[i];
      if (e.closest && e.closest('[role="status"]')) continue;
      vis = e.getClientRects().length > 0 && getComputedStyle(e).visibility !== 'hidden';
      txt = (e.textContent || '').replace(/\s+/g, ' ').trim();
      if (vis && txt.length > 0 && AD_TXT.test(txt) && !adShown.get(e)) {
        adShown.set(e, true);
        P('ad_impression', { slot: e.id || 'slot', simulated: /simulat|模拟/i.test(txt) ? true : false });
      }
    }
  }, 400);

  /* ---------- 4. daily_return (first visit of a new day when a daily record exists) ---------- */
  try {
    var td = today(), last = localStorage.getItem('pl_last_visit');
    if (last && last !== td && (localStorage.getItem('kt_daily') || localStorage.getItem('pl_daily'))) {
      P('daily_return', { last: last });
    }
    localStorage.setItem('pl_last_visit', td);
  } catch (e) {}

  /* ---------- 5. share normalisation: date + precise text cap ---------- */
  var rawShare = window.plShare;
  if (rawShare) {
    window.plShare = function (o) {
      o = o || {};
      var t = (o.text || '').replace(/\s+/g, ' ').trim();
      if (t.length > 220) t = t.slice(0, 217) + '…';
      if (t.indexOf(today()) < 0) t = (t ? t + ' · ' : '') + today();
      o.text = t;
      o.url = o.url || location.href;
      return rawShare(o);
    };
  }

  /* ---------- 6. daily helper: UTC date seed + streak with weekly freeze ---------- */
  function weekKey(d) {
    var x = new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate()));
    var day = x.getUTCDay() || 7;
    x.setUTCDate(x.getUTCDate() - day + 1);
    return x.toISOString().slice(0, 10);
  }
  function loadDaily(key) {
    try { return JSON.parse(localStorage.getItem(key) || '{}'); } catch (e) { return {}; }
  }
  window.plDaily = {
    today: utcToday,
    state: function (key) { return loadDaily(key); },
    streak: function (key) {
      var st = loadDaily(key), d = new Date(), y = new Date(d.getTime() - 864e5);
      if (!st.last) return 0;
      if (st.last === utcToday() || st.last === y.toISOString().slice(0, 10)) return st.streak || 1;
      return 0;
    },
    mark: function (key) {
      var st = loadDaily(key), t = utcToday();
      var y = new Date(Date.now() - 864e5).toISOString().slice(0, 10);
      if (st.last === t) return st.streak || 1;
      var froze = false;
      if (st.last && st.last !== y && st.freezeWeek !== weekKey(new Date()) && st.streak > 0) {
        st.freezeWeek = weekKey(new Date());
        froze = true;
      }
      st.streak = (froze || st.last === y) ? (st.streak || 0) + 1 : 1;
      st.last = t;
      try { localStorage.setItem(key, JSON.stringify(st)); } catch (e) {}
      return st.streak;
    },
    frozen: function (key) { return loadDaily(key).freezeWeek === weekKey(new Date()); }
  };
})();
