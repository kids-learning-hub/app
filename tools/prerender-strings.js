/* Kids Learning Hub — write a page's own UI translations into its static HTML.
   Game and worksheet pages hold their interface text in an inline object
   ({ en:{h1:'…'}, fr:{…}, es:{…}, ar:{…} }, as STR = … or strings: …) and play.js
   fills every [data-t] element from it after load. Search engines read the static
   HTML first, so the fr/es/ar copies showed English headings. prerender(html, lang)
   copies the lang strings into the [data-t] elements that hold plain text.        */
'use strict';
const vm = require('vm');

/* index of the brace that closes the one at `open`, skipping strings and template literals */
function matchBrace(s, open) {
  let depth = 0, q = null;
  for (let i = open; i < s.length; i++) {
    const c = s[i];
    if (q) { if (c === '\\') i++; else if (c === q) q = null; continue; }
    if (c === '"' || c === "'" || c === '`') q = c;
    else if (c === '{') depth++;
    else if (c === '}' && --depth === 0) return i;
  }
  return -1;
}

/* the `lang:{…}` object literal whose keys cover the most [data-t] keys of the page */
function stringsFor(html, lang) {
  const keys = new Set([...html.matchAll(/\sdata-t="([^"]+)"/g)].map(m => m[1]));
  const scripts = [...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].map(m => m[1]);
  let best = null, bestScore = 1;                      // need at least 2 matching keys
  for (const js of scripts) {
    const re = new RegExp(`(^|[\\s,{])['"]?${lang}['"]?\\s*:\\s*\\{`, 'g');
    let m;
    while ((m = re.exec(js))) {
      const open = js.indexOf('{', m.index + m[1].length);
      const close = matchBrace(js, open);
      if (close < 0) continue;
      let obj;
      try { obj = vm.runInNewContext('(' + js.slice(open, close + 1) + ')', Object.create(null), { timeout: 200 }); }
      catch (e) { continue; }                          // not a plain literal
      if (!obj || typeof obj !== 'object') continue;
      const score = [...keys].filter(k => typeof obj[k] === 'string').length;
      if (score > bestScore) { best = obj; bestScore = score; }
    }
  }
  return best;
}

const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

/* returns { html, n } — n = number of elements filled */
function prerender(html, lang) {
  const T = stringsFor(html, lang);
  if (!T) return { html, n: 0 };
  let n = 0;
  /* only the <body>: <title>/<meta> are localised separately */
  const b = html.search(/<body[^>]*>/i);
  if (b < 0) return { html, n: 0 };
  const head = html.slice(0, b);
  /* work only on markup between <script> blocks, so script source is never touched */
  const parts = html.slice(b).split(/(<script\b[\s\S]*?<\/script>)/i);
  const out = parts.map((p, i) => i % 2 ? p : p.replace(
    /(<([a-z][a-z0-9]*)\b[^>]*\sdata-t="([^"]+)"[^>]*>)([^<]*)(<\/\2>)/gi,
    (all, open, tag, key, inner, close) => {
      const v = T[key];
      if (typeof v !== 'string') return all;
      n++;
      return open + esc(v) + close;
    })).join('');
  return { html: head + out, n };
}

module.exports = { prerender, stringsFor };
