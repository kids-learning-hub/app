/* Kids Learning Hub — moving Premium offers bar (2026-12).
   A slim strip at the top of every page with the Premium prices scrolling
   across it. Clicking anywhere on it opens /premium.html. The × hides it for
   3 days. Not shown on the offers pages themselves or on the kids' corner.
   Language follows <html lang> (play.js may switch it after load).
   Prices must match PRICES in premium.html; mad.js turns them into
   approximate dirhams for visitors in Morocco.                           */
(function () {
  'use strict';
  var p = location.pathname;
  if (/(premium|schools|kids)\.html$/.test(p) || /-premium\.html$/.test(p)) return;
  if (window.top !== window.self) return;                       // not inside frames
  try { if (+localStorage.getItem('klh_offerbar_hidden') > Date.now()) return; } catch (e) {}

  var TXT = {
    en: { items: ['⭐ Premium for one app: $1.99/month', '📅 Yearly: $12.99 (about $1.08/month)', '♾️ Lifetime for one app: $24.99 — pay once',
                  '🎁 Pass — all 10 apps: $4.99/month', '🏆 Pass yearly: $29.99 — half the monthly price', '💎 Pass for life: $59.99'],
          go: 'See the offers', close: 'Hide the offers bar', label: 'Premium offers' },
    fr: { items: ['⭐ Premium pour une appli : 1,99 $/mois', '📅 À l’année : 12,99 $ (environ 1,08 $/mois)', '♾️ À vie pour une appli : 24,99 $ — un seul paiement',
                  '🎁 Pass — les 10 applis : 4,99 $/mois', '🏆 Pass à l’année : 29,99 $ — moitié prix du mensuel', '💎 Pass à vie : 59,99 $'],
          go: 'Voir les offres', close: 'Masquer la barre des offres', label: 'Offres Premium' },
    es: { items: ['⭐ Premium para una app: 1,99 $/mes', '📅 Anual: 12,99 $ (unos 1,08 $/mes)', '♾️ De por vida para una app: 24,99 $ — un solo pago',
                  '🎁 Pase — las 10 apps: 4,99 $/mes', '🏆 Pase anual: 29,99 $ — la mitad que el mensual', '💎 Pase de por vida: 59,99 $'],
          go: 'Ver ofertas', close: 'Ocultar la barra de ofertas', label: 'Ofertas Premium' },
    ar: { items: ['⭐ Premium لتطبيق واحد: 1.99$ في الشهر', '📅 بالسنة: 12.99$ (حوالي 1.08$ في الشهر)', '♾️ مدى الحياة لتطبيق واحد: 24.99$ — دفعة واحدة',
                  '🎁 البطاقة الشاملة — التطبيقات العشرة: 4.99$ في الشهر', '🏆 البطاقة الشاملة بالسنة: 29.99$ — نصف ثمن الاشتراك الشهري', '💎 البطاقة الشاملة مدى الحياة: 59.99$'],
          go: 'شاهد العروض', close: 'إخفاء شريط العروض', label: 'عروض Premium' }
  };

  var css = document.createElement('style');
  css.textContent =
    '.klh-ob{position:relative;z-index:50;display:flex;align-items:center;height:38px;overflow:hidden;cursor:pointer;' +
    'background:linear-gradient(90deg,#FF6B35,#F7B32B 35%,#FF4F8B 70%,#7B5CFF);color:#fff;' +
    'font:800 14px/1 Nunito,-apple-system,"Segoe UI",Roboto,Arial,sans-serif;text-decoration:none}' +
    '.klh-ob-go:focus-visible,.klh-ob-x:focus-visible{outline:3px solid #12224E;outline-offset:2px}' +
    '.klh-ob-tag{flex:none;align-self:stretch;display:flex;align-items:center;gap:6px;padding:0 14px;background:#12224E;color:#FFD84D;' +
    'font-weight:900;white-space:nowrap;position:relative;z-index:2}' +
    '.klh-ob-view{flex:1;min-width:0;overflow:hidden;height:100%;display:flex;align-items:center;' +
    '-webkit-mask-image:linear-gradient(90deg,transparent,#000 24px,#000 calc(100% - 24px),transparent);' +
    'mask-image:linear-gradient(90deg,transparent,#000 24px,#000 calc(100% - 24px),transparent)}' +
    '.klh-ob-track{display:flex;width:max-content;animation:klhob var(--klh-ob-t,40s) linear infinite;will-change:transform}' +
    '.klh-ob:hover .klh-ob-track,.klh-ob:focus-within .klh-ob-track{animation-play-state:paused}' +
    '.klh-ob-run{display:flex;flex:none}' +
    '.klh-ob-it{white-space:nowrap;padding:0 26px;text-shadow:0 1px 2px rgba(0,0,0,.25)}' +
    '.klh-ob-it::after{content:"•";margin-inline-start:26px;opacity:.7}' +
    '.klh-ob-go{flex:none;align-self:center;margin:0 6px;padding:6px 12px;border-radius:999px;background:#fff;color:#E2462B;' +
    'font-weight:900;white-space:nowrap;box-shadow:0 2px 0 rgba(0,0,0,.18);animation:klhobp 2.4s ease-in-out infinite}' +
    '.klh-ob-x{flex:none;width:34px;height:34px;margin-inline-end:2px;border:0;border-radius:50%;background:transparent;color:#fff;' +
    'font-size:18px;line-height:1;cursor:pointer}' +
    '.klh-ob-x:hover{background:rgba(0,0,0,.18)}' +
    '@keyframes klhob{from{transform:translateX(0)}to{transform:translateX(-50%)}}' +
    '[dir=rtl] .klh-ob-track{animation-name:klhobr}' +
    '@keyframes klhobr{from{transform:translateX(0)}to{transform:translateX(50%)}}' +
    '@keyframes klhobp{0%,100%{transform:scale(1)}50%{transform:scale(1.07)}}' +
    '@media(max-width:600px){.klh-ob{height:34px;font-size:13px}.klh-ob-tag span{display:none}.klh-ob-tag{padding:0 10px}.klh-ob-go{padding:5px 10px}}' +
    '@media(prefers-reduced-motion:reduce){.klh-ob-track{animation-duration:160s}.klh-ob-go{animation:none}}' +
    '@media print{.klh-ob{display:none!important}}';

  var bar, track, go, tag, x;

  function lang() {
    var l = (document.documentElement.lang || 'en').slice(0, 2);
    return TXT[l] ? l : 'en';
  }

  function fill() {
    var l = lang(), T = TXT[l];
    bar.setAttribute('aria-label', T.label);
    bar.dir = l === 'ar' ? 'rtl' : 'ltr';
    tag.innerHTML = '👑 <span></span>';
    tag.lastChild.textContent = 'Premium';
    go.textContent = T.go;
    x.setAttribute('aria-label', T.close);
    x.title = T.close;
    /* two identical runs side by side; the track slides by one run, so it loops seamlessly */
    track.textContent = '';
    for (var r = 0; r < 2; r++) {
      var run = document.createElement('div');
      run.className = 'klh-ob-run';
      if (r) run.setAttribute('aria-hidden', 'true');
      T.items.forEach(function (s) {
        var it = document.createElement('span');
        it.className = 'klh-ob-it';
        it.textContent = window.KLH_MAD ? KLH_MAD.text(s, l) : s;
        run.appendChild(it);
      });
      track.appendChild(run);
    }
    /* constant reading speed whatever the text length: ~70 px per second */
    requestAnimationFrame(function () {
      var w = track.firstChild ? track.firstChild.offsetWidth : 1200;
      track.style.setProperty('--klh-ob-t', Math.max(20, Math.round(w / 70)) + 's');
    });
  }

  function build() {
    if (document.querySelector('.klh-ob')) return;
    document.head.appendChild(css);
    bar = document.createElement('div');
    bar.className = 'klh-ob';
    bar.setAttribute('role', 'region');
    var m = p.match(/\/apps\/(?:[a-z]{2}\/)?([a-z]+kids)\.html/);
    var href = '/premium.html?' + (m ? 'app=' + m[1] + '&' : '') + 'from=bar';
    tag = document.createElement('span'); tag.className = 'klh-ob-tag';
    var view = document.createElement('span'); view.className = 'klh-ob-view';
    track = document.createElement('span'); track.className = 'klh-ob-track';
    view.appendChild(track);
    go = document.createElement('a'); go.className = 'klh-ob-go'; go.href = href;
    x = document.createElement('button'); x.type = 'button'; x.className = 'klh-ob-x'; x.textContent = '✕';
    x.addEventListener('click', function (e) {
      e.preventDefault(); e.stopPropagation();
      try { localStorage.setItem('klh_offerbar_hidden', String(Date.now() + 3 * 864e5)); } catch (er) {}
      bar.remove();
    });
    bar.appendChild(tag); bar.appendChild(view); bar.appendChild(go); bar.appendChild(x);
    /* the whole strip opens the offers page, not only the button */
    bar.addEventListener('click', function (e) {
      if (window.gtag) window.gtag('event', 'offer_bar_click', { page_path: p });
      if (e.target.closest('a')) return;            // the link navigates by itself
      location.href = href;
    });
    fill();
    document.body.insertBefore(bar, document.body.firstChild);
    new MutationObserver(fill).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
  }

  if (document.body) build();
  else document.addEventListener('DOMContentLoaded', build);
})();
