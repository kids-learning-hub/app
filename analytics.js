/* ═══════════════════════════════════════════════════════════════════════
   Kids Learning Hub — analytics
   ═══════════════════════════════════════════════════════════════════════
   ONE place to configure analytics for the whole site. Every page loads
   this file, so changing the ID here changes it everywhere.

   ── TO ACTIVATE ──────────────────────────────────────────────────────
   1. Go to https://analytics.google.com → Admin → Create property
   2. Add a "Web" data stream for kids-learning-hub.cc
   3. Copy the Measurement ID (it looks like G-ABC1234XYZ)
   4. Paste it into GA4_ID below, replacing the empty string
   5. Commit and push — that's it.

   Until an ID is set, this file does nothing at all: no script is loaded,
   no cookie is written, no request is made. It is safe to ship as-is.

   ── WHY THE EXTRA SETTINGS ───────────────────────────────────────────
   This is a child-directed site, so the config below turns OFF the
   advertising features of GA4 (Google Signals, ad personalisation,
   cross-device tracking). This matches how AdSense is already set up
   sitewide (requestNonPersonalizedAds = 1) and keeps the site aligned
   with COPPA / Google Play Families expectations.

   Note: GA4 still writes a first-party analytics cookie (_ga). If you
   want zero cookies and no consent banner, Plausible is the alternative.
   ═══════════════════════════════════════════════════════════════════════ */
/* ── Collapse empty ad slots ────────────────────────────────────────────
   An ad box that Google leaves empty would otherwise stay on the page as
   a blank gap (up to 1000+ px for the multiplex unit). Hide its whole
   .ad-slot (label included) when AdSense marks it "unfilled", or when no
   ad iframe has appeared after 10 s (site not approved / blocked).      */
(function () {
  'use strict';
  function hide(ins) {
    var box = ins.closest('.ad-slot') || ins;
    box.style.display = 'none';
  }
  function check(ins) {
    if (ins.getAttribute('data-ad-status') === 'unfilled') hide(ins);
  }
  function start() {
    var all = document.querySelectorAll('ins.adsbygoogle');
    if (!all.length) return;
    var mo = new MutationObserver(function (list) {
      list.forEach(function (m) { if (m.target.matches && m.target.matches('ins.adsbygoogle')) check(m.target); });
    });
    all.forEach(function (ins) { check(ins); mo.observe(ins, { attributes: true, attributeFilter: ['data-ad-status'] }); });
    setTimeout(function () {
      document.querySelectorAll('ins.adsbygoogle').forEach(function (ins) {
        if (ins.getAttribute('data-ad-status') !== 'filled' && !ins.querySelector('iframe')) hide(ins);
        else check(ins);
      });
    }, 10000);
  }
  /* homepage builds its <ins> tags after load, so wait for that */
  if (document.readyState === 'complete') setTimeout(start, 500);
  else window.addEventListener('load', function () { setTimeout(start, 500); });
})();

(function () {
  'use strict';

  var GA4_ID = 'G-1SQCD32PMM';

  if (!GA4_ID || GA4_ID.indexOf('G-') !== 0) return;   // not configured → do nothing

  /* Don't record our own visits while developing. */
  var h = location.hostname;
  if (h === 'localhost' || h === '127.0.0.1' || h === '' || h.endsWith('.local')) return;

  /* Respect an explicit Do Not Track signal. */
  if (navigator.doNotTrack === '1' || window.doNotTrack === '1') return;

  window.dataLayer = window.dataLayer || [];
  function gtag() { dataLayer.push(arguments); }
  window.gtag = gtag;

  gtag('js', new Date());

  /* Deny advertising storage before anything is sent (child-directed site). */
  gtag('consent', 'default', {
    ad_storage: 'denied',
    ad_user_data: 'denied',
    ad_personalization: 'denied',
    analytics_storage: 'granted'
  });

  gtag('config', GA4_ID, {
    anonymize_ip: true,
    allow_google_signals: false,            // no cross-device / demographic tracking
    allow_ad_personalization_signals: false,
    /* Report the visitor's chosen UI language, since most pages serve
       all four languages from one URL via ?lang= or a /fr/ /es/ /ar/ path. */
    content_language: (function () {
      try {
        var q = new URLSearchParams(location.search).get('lang');
        if (q) return q;
        var seg = location.pathname.split('/').filter(Boolean)[0];
        if (['fr', 'es', 'ar'].indexOf(seg) > -1) return seg;
        var m = location.pathname.match(/\/(fr|es|ar)\//);
        if (m) return m[1];
        return document.documentElement.lang || 'en';
      } catch (e) { return 'en'; }
    })()
  });

  var s = document.createElement('script');
  s.async = true;
  s.src = 'https://www.googletagmanager.com/gtag/js?id=' + encodeURIComponent(GA4_ID);
  document.head.appendChild(s);

  /* ── Custom events worth having ──────────────────────────────────────
     These answer the questions that actually matter for this site:
     which apps get clicked through to Play, and which worksheets get
     printed. Both are invisible to default GA4.                       */
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a');
    if (!a) return;
    var href = a.getAttribute('href') || '';

    if (href.indexOf('play.google.com') > -1) {
      var pkg = (href.match(/[?&]id=([^&]+)/) || [])[1] || 'unknown';
      gtag('event', 'play_store_click', { app_package: pkg, link_url: href });
    }
  }, true);

  window.addEventListener('beforeprint', function () {
    gtag('event', 'worksheet_print', { page_path: location.pathname });
  });
})();

/* ── Site-wide background and buttons (2026-11): loaded here so that every
   page gets it, after each page's own stylesheets.                       */
(function () {
  if (window.KLH_LANDING) return;   // ad landing pages: no menu, bars or site styles
  var l = document.createElement('link');
  l.rel = 'stylesheet'; l.href = '/ui.css?v=1';
  document.head.appendChild(l);
})();

/* ── Kids' menu bar + first-visit welcome tour (2026-10) ────────────────
   Every page loads this file, so it also loads the site-wide kids' menu
   from here. All the code lives in /kidbar.js.                          */
(function () {
  if (window.KLH_LANDING) return;   // ad landing pages: no menu, bars or site styles
  var s = document.createElement('script');
  s.src = '/kidbar.js?v=4'; s.defer = true;
  (document.head || document.documentElement).appendChild(s);
})();

/* ── "My space": favourites + optional parent account (2026-11) ─────────
   Header button, ♡ save buttons and account sync all live in /account.js. */
(function () {
  if (window.KLH_LANDING) return;   // ad landing pages: no menu, bars or site styles
  var s = document.createElement('script');
  s.src = '/account.js?v=3'; s.defer = true;
  (document.head || document.documentElement).appendChild(s);
})();
/* ── Moving Premium offers bar at the top of every page (2026-12).
   All the code and the prices live in /offer-bar.js.                   */
(function () {
  if (window.KLH_LANDING) return;   // ad landing pages: no menu, bars or site styles
  /* mad.js first: approximate dirham prices for visitors in Morocco */
  (window.KLH_MAD ? [] : ['/mad.js?v=1']).concat('/offer-bar.js?v=3').forEach(function (src) {
    var s = document.createElement('script');
    s.src = src; s.async = false;
    (document.head || document.documentElement).appendChild(s);
  });
})();
