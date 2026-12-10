/* Kids Learning Hub — approximate prices in Moroccan dirhams (2026-12).
   Visitors whose device is on Moroccan time see « ≈ 20 DH » instead of $1.99.
   No network request and no location permission: only the time zone is read.
   Payment itself stays in US dollars (Paddle does not support the dirham).
   RATE: dirhams for 1 US dollar, rounded up a little (Bank Al-Maghrib: 9.95 in
   November 2026). Check it from time to time and change it here only.
   Preview from anywhere: add ?cur=mad (or ?cur=usd) to the address.         */
(function () {
  'use strict';
  var RATE = 10;
  var on = false;
  try { on = /^Africa\/(Casablanca|El_Aaiun)$/.test(Intl.DateTimeFormat().resolvedOptions().timeZone || ''); } catch (e) {}
  var p = new URLSearchParams(location.search).get('cur');
  if (p === 'mad' || p === 'usd') on = p === 'mad';

  var UNIT = { ar: 'درهم', fr: 'DH', en: 'MAD', es: 'MAD' };
  function amount(usd, l) {
    return '≈ ' + Math.round(parseFloat(String(usd).replace(/[^\d.,]/g, '').replace(',', '.')) * RATE) + ' ' + (UNIT[l] || 'MAD');
  }
  /* every dollar price of a sentence: "$1.99", "1,99 $", "1.99$" */
  function text(s, l) {
    return on ? s.replace(/\$\s?(\d+[.,]\d\d)|(\d+[.,]\d\d)\s?\$/g, function (m, a, b) { return amount(a || b, l); })
      .replace(/(about|environ|unos|حوالي) ≈ /g, '$1 ') : s;
  }
  window.KLH_MAD = { on: on, amount: amount, text: text };
  if (!on) return;

  /* "From $1.99 / month" line of the app pages */
  function lines() {
    var l = (document.documentElement.lang || 'en').slice(0, 2);
    document.querySelectorAll('.promo-from').forEach(function (e) { e.textContent = text(e.textContent, l); });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', lines); else lines();
})();
