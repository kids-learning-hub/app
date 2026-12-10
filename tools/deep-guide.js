/* Kids Learning Hub — deeper guide sections for games and worksheets.
   Content lives in tools/deep-games.js and tools/deep-worksheets.js,
   keyed by slug. Each entry may hold, per language:
     learn:    ['skill', …]                  → "What your child practises"
     mistakes: [['mistake', 'how to help'], …] → "Common mistakes"
     offline:  'paragraph'                   → "Away from the screen"
     faq:      [['q', 'a'], …]               → appended to the topic FAQ
   Used by build-games.js and build-worksheets.js.                     */
'use strict';

const UI = {
  en: { learn: 'What your child practises', mistakes: 'Common mistakes and how to help', offline: 'Away from the screen', extend: 'Ideas to go further' },
  fr: { learn: 'Ce que votre enfant travaille', mistakes: 'Erreurs fréquentes et comment aider', offline: 'Loin de l’écran', extend: 'Pour aller plus loin' },
  es: { learn: 'Lo que practica tu hijo', mistakes: 'Errores frecuentes y cómo ayudar', offline: 'Lejos de la pantalla', extend: 'Ideas para ir más allá' },
  ar: { learn: 'ما يتدرّب عليه طفلك', mistakes: 'أخطاء شائعة وكيف تساعده', offline: 'بعيدًا عن الشاشة', extend: 'أفكار للتوسّع' },
};

const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;')
  .replace(/>/g, '&gt;').replace(/"/g, '&quot;');

/* Merge the extra FAQ into the topic so the FAQPage schema includes it. */
function apply(list, deep) {
  for (const item of list) {
    const d = deep[item.slug];
    if (!d) continue;
    item.deep = d;
    if (d.faq) for (const lang of Object.keys(d.faq)) {
      if (item.faq && item.faq[lang]) item.faq[lang] = [...item.faq[lang], ...d.faq[lang]];
    }
  }
}

/* HTML for the extra sections, placed between the tips and the FAQ. */
function html(item, lang) {
  const d = item.deep;
  if (!d) return '';
  const t = UI[lang];
  let out = '';
  if (d.learn && d.learn[lang]) out += `
    <h2>${t.learn}</h2>
    <ul class="ws-tips">
${d.learn[lang].map(s => `      <li>${esc(s)}</li>`).join('\n')}
    </ul>
`;
  if (d.mistakes && d.mistakes[lang]) out += `
    <h2>${t.mistakes}</h2>
    <ul class="ws-tips">
${d.mistakes[lang].map(([m, f]) => `      <li><strong>${esc(m)}</strong> ${esc(f)}</li>`).join('\n')}
    </ul>
`;
  if (d.extend && d.extend[lang]) out += `
    <h2>${t.extend}</h2>
    <ul class="ws-tips">
${d.extend[lang].map(s => `      <li>${esc(s)}</li>`).join('\n')}
    </ul>
`;
  if (d.offline && d.offline[lang]) out += `
    <h2>${t.offline}</h2>
    <p class="ws-lede">${esc(d.offline[lang])}</p>
`;
  return out;
}

module.exports = { apply, html };
