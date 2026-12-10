/* Kids Learning Hub — point the fr/es/ar worksheet hubs at the localised worksheet pages.
   worksheets/<lang>/index.html is written by build-langs.js with links to the English
   pages (/worksheets/<slug>.html); every topic that has a /worksheets/<lang>/<slug>.html
   copy (built by build-worksheets.js) is relinked to it. Run after build-langs.js.     */
'use strict';
const fs = require('fs');
const path = require('path');

const WS = path.resolve(__dirname, '..', 'worksheets');
const TOPICS = [...require('./worksheets-data.js'), ...require('./worksheets-data-extra.js')];

let links = 0;
for (const lang of ['fr', 'es', 'ar']) {
  const hub = path.join(WS, lang, 'index.html');
  if (!fs.existsSync(hub)) continue;
  let h = fs.readFileSync(hub, 'utf8');
  for (const t of TOPICS) {
    if (!fs.existsSync(path.join(WS, lang, t.slug + '.html'))) continue;
    const from = `href="/worksheets/${t.slug}.html"`;
    links += h.split(from).length - 1;
    h = h.split(from).join(`href="/worksheets/${lang}/${t.slug}.html"`);
  }
  fs.writeFileSync(hub, h, 'utf8');
}
console.log(`✓ worksheets/fr|es|ar hubs: ${links} links now point to localised pages`);
