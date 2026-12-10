/* Kids Learning Hub — snapshot of each app's real programme, read from the Flutter sources
   (sibling folders ../../<app>_flutter). Writes tools/apps-programmes.json, used by build-apps.js.
   Re-run after changing an app's units or topics:  node tools/extract-app-programmes.js        */
'use strict';
const fs = require('fs');
const path = require('path');
const APPROOT = path.resolve(__dirname, '..', '..', '..');
/* read Dart string literals ('…' or "…", with \ escapes) starting at i; returns [value, nextIndex] */
function dartStr(src, i) {
  while (/\s|,/.test(src[i])) i++;
  const q = src[i]; if (q !== "'" && q !== '"') return [null, i];
  let v = ''; i++;
  while (i < src.length && src[i] !== q) { if (src[i] === '\\') { v += src[i + 1]; i += 2; } else v += src[i++]; }
  return [v, i + 1];
}
function strings(src, i, n) { const r = []; for (let k = 0; k < n; k++) { const [v, j] = dartStr(src, i); if (v === null) return null; r.push(v); i = j; } return r; }
const lt = src => { const m = src.match(/(?:LText|_T)\(/); if (!m) return null; const r = strings(src, m.index + m[0].length, 4); return r && { en: r[0], fr: r[1], es: r[2], ar: r[3] }; };
const out = {};
/* language apps: MaUnit(grade, n, emoji, [en, fr, es, ar], …) */
for (const a of ['francokids', 'arabikids', 'englokids', 'spanokids', 'germokids', 'chinokids']) {
  const f = path.join(APPROOT, a + '_flutter', 'lib', 'curriculum', 'ma_programme.dart');
  const s = fs.readFileSync(f, 'utf8');
  const years = {};
  for (const m of s.matchAll(/MaUnit\(\s*(\d+)\s*,\s*(\d+)\s*,/g)) {
    let i = m.index + m[0].length;
    const [emoji, j] = dartStr(s, i); i = s.indexOf('[', j) + 1;
    const t = strings(s, i, 4); if (!t) continue;
    const unit = { e: emoji, t: { en: t[0], fr: t[1], es: t[2], ar: t[3] } };
    /* communication goal: the next [ … ] after the theme; sample: MaText(title, text, …) */
    const end = s.indexOf('MaUnit(', i + 1) > 0 ? s.indexOf('MaUnit(', i + 1) : s.length;
    const c0 = s.indexOf('[', s.indexOf(']', i) + 1);
    if (c0 > 0 && c0 < end) { const c = strings(s, c0 + 1, 4); if (c) unit.c = { en: c[0], fr: c[1], es: c[2], ar: c[3] }; }
    const mt = s.indexOf('MaText(', i);
    if (mt > 0 && mt < end) { const x = strings(s, mt + 7, 2); if (x) unit.x = x[1].replace(/\s+/g, ' ').trim(); }
    (years[m[1]] = years[m[1]] || []).push(unit);
  }
  out[a] = { kind: 'years', years };
}
/* science apps: topics in the order of allTopics */
for (const a of ['scienkids', 'codokids', 'geokids']) {
  const dir = path.join(APPROOT, a + '_flutter', 'lib', 'data');
  const list = fs.readFileSync(path.join(dir, 'topics.dart'), 'utf8').match(/allTopics = \[([\s\S]*?)\];/)[1].match(/[a-zA-Z]+Topic/g);
  const topics = [];
  for (const name of list) {
    const re = new RegExp(`(?:const|final)\\s+(?:Topic\\s+)?${name}\\s*=`);
    const file = fs.readdirSync(dir).find(f => f.endsWith('.dart') && re.test(fs.readFileSync(path.join(dir, f), 'utf8')));
    if (!file) continue;
    const s = fs.readFileSync(path.join(dir, file), 'utf8');
    const at = s.search(re);
    const body = s.slice(at, at + 1500);
    const em = (body.match(/emoji:\s*'([^']*)'/) || [])[1] || '';
    const title = lt(body.slice(body.indexOf('title')));
    if (title) topics.push({ e: em, t: title });
  }
  out[a] = { kind: 'topics', topics };
}
/* MathoKids: MaTopic(id, domain, emoji, [en, fr, es, ar], fromGrade, toGrade, …) — grade 0 = preschool */
{
  const s = fs.readFileSync(path.join(APPROOT, 'mathoprimaire_flutter', 'lib', 'data', 'ma_programme.dart'), 'utf8');
  const years = {};
  for (const m of s.matchAll(/MaTopic\(\s*'[^']*'\s*,\s*MaDomain\.\w+\s*,/g)) {
    let i = m.index + m[0].length;
    const [emoji, j] = dartStr(s, i); i = s.indexOf('[', j) + 1;
    const t = strings(s, i, 4); if (!t) continue;
    const rest = s.slice(s.indexOf(']', i) + 1, s.indexOf(']', i) + 40).match(/(\d+)\s*,\s*(\d+)/);
    if (!rest) continue;
    for (let g = +rest[1]; g <= +rest[2]; g++) (years[g] = years[g] || []).push({ e: emoji, t: { en: t[0], fr: t[1], es: t[2], ar: t[3] } });
  }
  out.mathokids = { kind: 'years', years };
}
fs.writeFileSync(path.join(__dirname, 'apps-programmes.json'), JSON.stringify(out, null, 1), 'utf8');
for (const [a, v] of Object.entries(out)) console.log(a, v.kind === 'years' ? Object.entries(v.years).map(([y, u]) => `Y${y}:${u.length}`).join(' ') : `${v.topics.length} topics: ` + v.topics.map(t => t.t.en).join(', '));
