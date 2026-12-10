/* Kids Learning Hub — /today.html: a worksheet and a game picked for each age group, new every day.
   The list of candidates (titles in 4 languages, ages, links) comes from the worksheet and game
   data; the page picks from it in the browser with the visitor's local date, so it changes at
   midnight without any rebuild. Same picks for everybody on the same day.                    */
'use strict';
const fs = require('fs');
const path = require('path');
const ROOT = path.resolve(__dirname, '..');
const LANGS = ['en', 'fr', 'es', 'ar'];

const SHEETS = [...require('./worksheets-data.js'), ...require('./worksheets-data-extra.js')];
const GAMES = [...require('./games-data-math.js'), ...require('./games-data-logic.js'),
               ...require('./games-data-world.js'), ...require('./games-data-more.js')];

const clean = t => {
  let x = t.replace(/\s*\|\s*Kids Learning Hub\s*$/, '');
  const cut = x.indexOf(' — '); if (cut > 12) x = x.slice(0, cut);           // drop the SEO tail
  x = x.replace(/\s*\([^)]*\)\s*$/, '').replace(/^Free (Printable )?/i, '');
  return x.trim();
};
/* seasonal sheets only in their season (months 1–12) */
const SEASON = { 'halloween-math': [10], 'thanksgiving-math': [11], 'winter-math': [12, 1, 2] };
const ages = a => { const m = String(a).match(/(\d+)\D+(\d+)/); return m ? [+m[1], +m[2]] : [3, 12]; };
const item = (t, kind) => ({
  s: t.slug, e: t.emoji || '⭐', a: ages(t.ages), k: kind,
  m: SEASON[t.slug] || null,
  t: Object.fromEntries(LANGS.map(l => [l, clean((t.meta[l] || t.meta.en).title)])),
});
const DATA = { w: SHEETS.map(t => item(t, 'w')), g: GAMES.map(t => item(t, 'g')) };

const STR = {
  en: { home: 'Home', title: 'Today’s picks', h1: '🌞 Today’s picks — one sheet and one game for each age',
    sub: 'A new printable worksheet and a new online game every day, chosen for three age groups. Come back tomorrow for new ones!',
    b1: 'Ages 3–5', b2: 'Ages 6–8', b3: 'Ages 9–12', sheet: '🖨️ Worksheet of the day', game: '🎮 Game of the day', open: 'Open', play: 'Play',
    streak: 'Days in a row', streakTip: 'Visit every day to keep your streak going!', tomorrow: 'New picks tomorrow in',
    rTitle: 'A 15-minute daily routine that works',
    r1: 'Keep it short and regular. Fifteen minutes every day does more for a young child than one long session at the weekend: the brain consolidates what it practised in sleep, and a short session ends before attention runs out.',
    r2: 'Paper first, screen second. Start with the printable sheet at the table, pencil in hand — it builds handwriting, patience and focus. The online game then feels like a reward, and it is a good way to check the same skill in a different form.',
    r3: 'Let the child choose the order of the questions, read the instructions aloud together, and praise the effort rather than the score: “You kept trying on that one” helps more than “You are clever”.',
    r4: 'Did the sheet feel too easy or too hard? Use the age group above or below tomorrow. Every worksheet page also has a level choice, a guide for parents and a new version at every click, so one topic can be practised for weeks without repeating itself.',
    r5: 'Older children can keep the printed sheets in a folder: after a month it becomes a real record of progress to look back on together.' },
  fr: { home: 'Accueil', title: 'Les choix du jour', h1: '🌞 Les choix du jour — une fiche et un jeu pour chaque âge',
    sub: 'Une nouvelle fiche à imprimer et un nouveau jeu en ligne chaque jour, choisis pour trois tranches d’âge. Reviens demain pour en découvrir d’autres !',
    b1: '3–5 ans', b2: '6–8 ans', b3: '9–12 ans', sheet: '🖨️ Fiche du jour', game: '🎮 Jeu du jour', open: 'Ouvrir', play: 'Jouer',
    streak: 'Jours d’affilée', streakTip: 'Reviens chaque jour pour garder ta série !', tomorrow: 'Nouveaux choix demain dans',
    rTitle: 'Une routine de 15 minutes par jour qui marche',
    r1: 'Court et régulier. Quinze minutes chaque jour apportent plus à un jeune enfant qu’une longue séance le week-end : le cerveau consolide pendant le sommeil ce qu’il a pratiqué, et une séance courte se termine avant que l’attention ne s’épuise.',
    r2: 'D’abord le papier, ensuite l’écran. Commencez par la fiche à table, crayon en main — elle développe l’écriture, la patience et la concentration. Le jeu en ligne devient alors une récompense, et il permet de vérifier la même compétence sous une autre forme.',
    r3: 'Laissez l’enfant choisir l’ordre des questions, lisez la consigne à voix haute ensemble et félicitez l’effort plutôt que le score : « Tu n’as pas abandonné » aide plus que « Tu es intelligent ».',
    r4: 'La fiche était trop facile ou trop difficile ? Prenez demain la tranche d’âge au-dessus ou en dessous. Chaque page de fiche propose aussi des niveaux, un guide pour les parents et une nouvelle version à chaque clic : un même thème se travaille pendant des semaines sans se répéter.',
    r5: 'Les plus grands peuvent ranger les fiches imprimées dans un classeur : au bout d’un mois, c’est une vraie trace des progrès à regarder ensemble.' },
  es: { home: 'Inicio', title: 'Lo de hoy', h1: '🌞 Lo de hoy — una ficha y un juego para cada edad',
    sub: 'Una ficha nueva para imprimir y un juego en línea nuevo cada día, elegidos para tres grupos de edad. ¡Vuelve mañana para descubrir otros!',
    b1: '3–5 años', b2: '6–8 años', b3: '9–12 años', sheet: '🖨️ Ficha del día', game: '🎮 Juego del día', open: 'Abrir', play: 'Jugar',
    streak: 'Días seguidos', streakTip: '¡Vuelve cada día para mantener tu racha!', tomorrow: 'Nuevas propuestas mañana en',
    rTitle: 'Una rutina diaria de 15 minutos que funciona',
    r1: 'Corto y regular. Quince minutos cada día aportan más a un niño pequeño que una sesión larga el fin de semana: el cerebro consolida durante el sueño lo que practicó, y una sesión corta termina antes de que se agote la atención.',
    r2: 'Primero el papel, después la pantalla. Empezad por la ficha en la mesa, lápiz en mano: desarrolla la escritura, la paciencia y la concentración. El juego en línea se convierte en un premio y sirve para comprobar la misma habilidad de otra forma.',
    r3: 'Deja que el niño elija el orden de las preguntas, leed juntos el enunciado en voz alta y elogia el esfuerzo más que la nota: «No te has rendido» ayuda más que «Eres listo».',
    r4: '¿La ficha resultó demasiado fácil o difícil? Mañana usa el grupo de edad de arriba o de abajo. Cada página de fichas tiene además niveles, una guía para padres y una versión nueva en cada clic, así que un tema se puede practicar semanas sin repetirse.',
    r5: 'Los mayores pueden guardar las fichas impresas en una carpeta: al cabo de un mes es un registro real de sus avances para mirar juntos.' },
  ar: { home: 'الرئيسية', title: 'اختيارات اليوم', h1: '🌞 اختيارات اليوم — ورقة ولعبة لكل عمر',
    sub: 'ورقة جديدة للطباعة ولعبة جديدة على الإنترنت كل يوم، مختارة لثلاث فئات عمرية. عُد غدًا لتكتشف غيرها!',
    b1: 'من 3 إلى 5 سنوات', b2: 'من 6 إلى 8 سنوات', b3: 'من 9 إلى 12 سنة', sheet: '🖨️ ورقة اليوم', game: '🎮 لعبة اليوم', open: 'افتح', play: 'العب',
    streak: 'أيام متتالية', streakTip: 'عُد كل يوم لتحافظ على سلسلتك!', tomorrow: 'اختيارات جديدة غدًا بعد',
    rTitle: 'روتين يومي من 15 دقيقة يعطي نتيجة',
    r1: 'قصير ومنتظم. خمس عشرة دقيقة كل يوم تفيد الطفل الصغير أكثر من حصة طويلة في نهاية الأسبوع: الدماغ يثبّت أثناء النوم ما تدرّب عليه، والحصة القصيرة تنتهي قبل أن ينفد الانتباه.',
    r2: 'الورق أولًا ثم الشاشة. ابدؤوا بالورقة على الطاولة والقلم في اليد — فهي تنمّي الكتابة والصبر والتركيز. ثم تصبح اللعبة على الإنترنت مكافأة، وطريقة جيدة للتحقق من المهارة نفسها بشكل آخر.',
    r3: 'اتركوا الطفل يختار ترتيب الأسئلة، واقرؤوا التعليمة معًا بصوت مرتفع، وامدحوا المجهود لا النتيجة: «لم تستسلم» تفيد أكثر من «أنت ذكي».',
    r4: 'هل كانت الورقة سهلة جدًا أو صعبة جدًا؟ اختاروا غدًا الفئة العمرية الأعلى أو الأدنى. وفي كل صفحة أوراق مستويات، ودليل للآباء، ونسخة جديدة مع كل ضغطة، فيمكن التدرّب على الموضوع نفسه أسابيع دون تكرار.',
    r5: 'يمكن للأطفال الأكبر حفظ الأوراق المطبوعة في ملف: بعد شهر تصبح سجلًا حقيقيًا للتقدّم تتصفّحونه معًا.' },
};
const E = STR.en;
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

const html = `<!DOCTYPE html>
<html lang="en" dir="ltr">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>Today’s Picks — a Worksheet and a Game for Every Age | Kids Learning Hub</title>
<meta name="description" content="Every day, a free printable worksheet and an online learning game picked for ages 3–5, 6–8 and 9–12 — plus a simple 15-minute daily routine for parents." />
<link rel="canonical" href="https://kids-learning-hub.cc/today.html" />
<meta name="theme-color" content="#1E5BFF" />
<link rel="icon" href="/logos/hub-logo.png" />
<meta property="og:type" content="website" />
<meta property="og:site_name" content="Kids Learning Hub" />
<meta property="og:url" content="https://kids-learning-hub.cc/today.html" />
<meta property="og:title" content="Today’s picks — Kids Learning Hub" />
<meta property="og:description" content="A new worksheet and a new game every day for ages 3–5, 6–8 and 9–12." />
<meta property="og:image" content="https://kids-learning-hub.cc/logos/og-share.png" />
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Baloo+2:wght@600;700;800&family=Nunito:wght@400;600;700;800;900&display=swap" rel="stylesheet">
<link rel="stylesheet" href="/play/play.css?v=6" />
<style>
h1,h2,h3{font-family:"Baloo 2",sans-serif}
.hero{text-align:center;padding:6px 0 0}
.hero h1{font-size:clamp(26px,5.5vw,42px);margin:6px 0 6px}
.hero p{color:var(--ink2);font-size:18px;max-width:680px;margin:0 auto}
.streak{display:flex;justify-content:center;gap:10px;flex-wrap:wrap;margin:16px 0 4px}
.streak span{background:var(--card);border:3px solid #EF9F27;border-radius:999px;padding:8px 16px;font-weight:900;color:#854F0B}
.bands{display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:18px;margin-top:22px}
.band{background:var(--card);border:3px solid var(--c);border-radius:26px;box-shadow:0 6px 0 var(--d);padding:16px}
.band h2{margin:0 0 10px;font-size:22px;color:var(--d);text-align:center}
.pick{display:flex;gap:12px;align-items:center;text-decoration:none;color:var(--ink);background:var(--card2);border:2px solid var(--line);border-radius:18px;padding:10px 12px;margin-top:10px}
.pick:hover{border-color:var(--c)}
.pick .em{flex:none;width:52px;height:52px;border-radius:14px;display:grid;place-items:center;font-size:30px;background:color-mix(in srgb,var(--c) 18%,#fff)}
.pick small{display:block;font-weight:900;color:var(--muted);font-size:13px}
.pick b{display:block;font-weight:800;line-height:1.3;margin:2px 0}
.pick .go{font-weight:900;color:var(--d);font-size:14px}
.routine{background:var(--card);border:3px solid var(--line);border-radius:24px;box-shadow:0 6px 0 var(--line);padding:22px;margin-top:28px}
.routine h2{margin:0 0 8px;font-size:24px}
.routine p{color:var(--ink2);line-height:1.75;margin:8px 0}
.tom{text-align:center;color:var(--muted);font-weight:800;margin-top:16px}
</style>
<script src="/analytics.js" defer></script>
</head>
<body>

<header class="top">
  <div class="top-in">
    <a class="brand" href="/"><img src="/logos/hub-logo.png" alt="Kids Learning Hub"><span><i>Kids</i> Learning Hub</span></a>
    <div class="top-actions">
      <div class="langsw" role="group" aria-label="Language">
        <button data-l="en">EN</button><button data-l="fr">FR</button><button data-l="es">ES</button><button data-l="ar">AR</button>
      </div>
      <button class="icon-btn" aria-label="Dark mode" onclick="PLAY.toggleTheme()">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="4.5"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M19.1 4.9l-1.4 1.4M6.3 17.7l-1.4 1.4"/></svg>
      </button>
    </div>
  </div>
</header>

<div class="wrap" style="max-width:1040px">
  <p class="crumbs"><a href="/" data-t="home">${E.home}</a> › <span data-t="title">${E.title}</span></p>
  <div class="hero">
    <h1 data-t="h1">${esc(E.h1)}</h1>
    <p data-t="sub">${esc(E.sub)}</p>
  </div>
  <div class="streak"><span>🔥 <span data-t="streak">${E.streak}</span>: <b id="streakN">1</b></span></div>
  <p class="tom"><span data-t="streakTip">${esc(E.streakTip)}</span></p>

  <div class="bands" id="bands">
    <section class="band" style="--c:#42C85A;--d:#2B8A3E" data-band="4"><h2 data-t="b1">${E.b1}</h2><div class="picks"></div></section>
    <section class="band" style="--c:#1E5BFF;--d:#0C3BB3" data-band="7"><h2 data-t="b2">${E.b2}</h2><div class="picks"></div></section>
    <section class="band" style="--c:#FF4FA3;--d:#B3246D" data-band="10"><h2 data-t="b3">${E.b3}</h2><div class="picks"></div></section>
  </div>
  <p class="tom">⏰ <span data-t="tomorrow">${E.tomorrow}</span> <b id="tomN">—</b></p>

  <div class="routine">
    <h2 data-t="rTitle">${esc(E.rTitle)}</h2>
${['r1', 'r2', 'r3', 'r4', 'r5'].map(k => `    <p data-t="${k}">${esc(E[k])}</p>`).join('\n')}
  </div>
</div>

<footer class="foot">
  <div class="fb">Kids Learning Hub</div>
  <div style="opacity:.8">by VS MEDIA · <a href="/" data-t="home">${E.home}</a> · <a href="/privacy.html">Privacy</a> · <a href="/terms.html">Terms</a> · <a href="/contact.html">Contact</a></div>
  <div style="opacity:.6;margin-top:6px">© 2026 Kids Learning Hub · VS MEDIA</div>
</footer>

<script src="/play/play.js?v=6"></script>
<script>
/* generated by tools/build-today.js — edit there */
const STR = ${JSON.stringify(STR)};
const DATA = ${JSON.stringify(DATA)};
let lang = 'en';

function today() { const d = new Date(); return d.getFullYear() * 10000 + (d.getMonth() + 1) * 100 + d.getDate(); }
function hash(n) { let h = 2166136261 >>> 0; for (const c of String(n)) { h ^= c.charCodeAt(0); h = Math.imul(h, 16777619) >>> 0; } return h; }
function pick(list, age, seed, avoid) {
  const month = new Date().getMonth() + 1;
  const fit = list.filter(x => x.a[0] <= age && age <= x.a[1] && !avoid.includes(x.s) && (!x.m || x.m.includes(month)));
  const pool = fit.length ? fit : list;
  return pool[hash(seed) % pool.length];
}
function href(x) {
  const base = x.k === 'w' ? '/worksheets/' : '/play/';
  return base + (lang === 'en' ? '' : lang + '/') + x.s + '.html';
}
function card(x, label, go) {
  const t = x.t[lang] || x.t.en;
  return '<a class="pick" href="' + href(x) + '"><span class="em">' + x.e + '</span><span><small></small><b></b><span class="go"></span></span></a>'
    .replace('<small></small>', '<small>' + label + '</small>').replace('<b></b>', '<b>' + t.replace(/&/g, '&amp;').replace(/</g, '&lt;') + '</b>')
    .replace('<span class="go"></span>', '<span class="go">' + go + ' →</span>');
}
function render() {
  const s = STR[lang] || STR.en, d = today(), usedW = [], usedG = [];
  document.querySelectorAll('.band').forEach(b => {
    const age = +b.dataset.band;
    const w = pick(DATA.w, age, d + 'w' + age, usedW), g = pick(DATA.g, age, d + 'g' + age, usedG);
    usedW.push(w.s); usedG.push(g.s);
    b.querySelector('.picks').innerHTML = card(w, s.sheet, s.open) + card(g, s.game, s.play);
  });
}
/* visit streak: consecutive local days */
(function () {
  let n = 1;
  try {
    const d = new Date(); d.setHours(12, 0, 0, 0);
    const key = d.toISOString().slice(0, 10);
    const y = new Date(d); y.setDate(y.getDate() - 1);
    const last = localStorage.getItem('klh_today_last'), prev = +localStorage.getItem('klh_today_streak') || 0;
    n = last === key ? Math.max(prev, 1) : (last === y.toISOString().slice(0, 10) ? prev + 1 : 1);
    localStorage.setItem('klh_today_last', key); localStorage.setItem('klh_today_streak', String(n));
  } catch (e) {}
  document.getElementById('streakN').textContent = n;
})();
function countdown() {
  const now = new Date(), mid = new Date(now); mid.setHours(24, 0, 0, 0);
  const m = Math.max(0, Math.round((mid - now) / 60000)), h = Math.floor(m / 60);
  document.getElementById('tomN').textContent = h + 'h ' + String(m % 60).padStart(2, '0') + 'min';
  if (m === 0) render();
}
countdown(); setInterval(countdown, 30000);
PLAY.init(l => { lang = l; PLAY.applyStrings(STR[l] || STR.en); render(); });
</script>
</body>
</html>
`;
fs.writeFileSync(path.join(ROOT, 'today.html'), html, 'utf8');

/* sitemap: make sure the page is listed once */
const SM = path.join(ROOT, 'sitemap.xml');
let sm = fs.readFileSync(SM, 'utf8');
if (!sm.includes('<loc>https://kids-learning-hub.cc/today.html</loc>')) {
  sm = sm.replace('</urlset>', '  <url><loc>https://kids-learning-hub.cc/today.html</loc><changefreq>daily</changefreq><priority>0.7</priority></url>\n</urlset>');
  fs.writeFileSync(SM, sm, 'utf8');
}
console.log(`✓ today.html: ${DATA.w.length} worksheets + ${DATA.g.length} games to pick from`);
