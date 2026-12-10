/* ═══════════════════════════════════════════════════════════════════════
   Kids Learning Hub — static language pages
   ═══════════════════════════════════════════════════════════════════════
   Usage (run from the apps-site/ folder):

     node tools/build-langs.js

   WHY THIS EXISTS
   ───────────────
   index.html, about.html, privacy.html, play/ and worksheets/ each serve
   all four languages from ONE url via ?lang=. That is fine for humans but
   invisible to Google: hreflang annotations pointing at ?lang=fr are
   discarded, because those urls canonicalise back to the bare url.

   So this tool emits a real, separately-addressable page per language:

       /fr/            /es/            /ar/            (homepage)
       /fr/about.html  …                               (about)
       /fr/privacy.html …                              (privacy)
       /play/fr/       …                               (games)
       /worksheets/fr/ …                               (worksheets)

   Each copy gets its own <html lang>, dir, title, description, canonical
   and a full hreflang set — the signals Google actually reads — and forces
   the client-side renderer into that language on load.

   SAFETY REQUIREMENT
   ──────────────────
   Source pages must reference internal assets with ABSOLUTE paths
   ("/logos/x.png", not "logos/x.png"), otherwise a copy living one level
   deeper resolves them wrongly. The tool verifies this and refuses to
   write a page that would break. index.html was converted for this.
   ═══════════════════════════════════════════════════════════════════════ */
'use strict';
const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const BASE = 'https://kids-learning-hub.cc';
const LANGS = ['en', 'fr', 'es', 'ar'];
const DIR = { en: 'ltr', fr: 'ltr', es: 'ltr', ar: 'rtl' };

/* Pages to localise.
   src      — source file, relative to apps-site/
   out(l)   — output path for language l
   url(l)   — public url for language l
   meta     — per-language <title> / description                          */
/* The homepage renders client-side and calls localizeMeta(), which
   overwrites <title> and the description from its own T dictionary. So the
   dictionary — not this file — is the source of truth for homepage meta.
   We read it straight out of index.html; hardcoding it here a second time
   would silently drift the moment someone edits the dictionary. */
function homepageMetaFromDictionary() {
  const src = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
  const titles = [...src.matchAll(/metaTitle:'((?:[^'\\]|\\.)*)'/g)].map(m => m[1]);
  const descs  = [...src.matchAll(/metaDesc:'((?:[^'\\]|\\.)*)'/g)].map(m => m[1]);
  if (titles.length !== LANGS.length || descs.length !== LANGS.length) {
    throw new Error(`index.html: expected ${LANGS.length} metaTitle/metaDesc pairs in the T ` +
                    `dictionary, found ${titles.length}/${descs.length}. ` +
                    `If the dictionary changed shape, update build-langs.js.`);
  }
  const out = {};
  LANGS.forEach((l, i) => { out[l] = { title: titles[i], desc: descs[i] }; });
  return out;   // dictionary order is en, fr, es, ar — same as LANGS
}

const PAGES = [
  {
    src: 'index.html',
    out: l => `${l}/index.html`,
    url: l => `${BASE}/${l}/`,
    urlEn: `${BASE}/`,
    meta: homepageMetaFromDictionary(),
  },
  {
    src: 'about.html',
    out: l => `${l}/about.html`,
    url: l => `${BASE}/${l}/about.html`,
    urlEn: `${BASE}/about.html`,
    meta: {
      fr: { title: "À propos — Le projet d'un professeur de mathématiques | Kids Learning Hub",
            desc: "Kids Learning Hub est créé par un professeur de mathématiques au Maroc : 10 applis éducatives gratuites, fiches et jeux pour les 4–12 ans." },
      es: { title: 'Sobre nosotros — El proyecto de un profesor de matemáticas | Kids Learning Hub',
            desc: 'Kids Learning Hub lo crea un profesor de matemáticas de Marruecos: 10 apps educativas gratis, fichas y juegos para niños de 4 a 12 años.' },
      ar: { title: 'من نحن — مشروع أستاذ رياضيات | Kids Learning Hub',
            desc: 'Kids Learning Hub من إنشاء أستاذ رياضيات من المغرب: 10 تطبيقات تعليمية مجانية وأوراق عمل وألعاب للأطفال من 4 إلى 12 سنة.' },
    },
  },
  {
    src: 'kids.html',
    out: l => `${l}/kids.html`,
    url: l => `${BASE}/${l}/kids.html`,
    urlEn: `${BASE}/kids.html`,
    meta: {
      fr: { title: 'Coin des enfants — jeux, histoires et coloriages | Kids Learning Hub',
            desc: 'Le coin des enfants de Kids Learning Hub : de grands boutons colorés pour jouer, lire des histoires, colorier et gagner des étoiles. Gratuit, sans inscription.' },
      es: { title: 'Rincón infantil — juegos, cuentos y dibujos | Kids Learning Hub',
            desc: 'El rincón infantil de Kids Learning Hub: botones grandes y de colores para jugar, leer cuentos, colorear y ganar estrellas. Gratis y sin registro.' },
      ar: { title: 'ركن الأطفال — ألعاب وقصص وتلوين | Kids Learning Hub',
            desc: 'ركن الأطفال في Kids Learning Hub: أزرار كبيرة وملوّنة للّعب وقراءة القصص والتلوين وجمع النجوم. مجانًا ودون تسجيل.' },
    },
  },
  {
    src: 'terms.html',
    out: l => `${l}/terms.html`,
    url: l => `${BASE}/${l}/terms.html`,
    urlEn: `${BASE}/terms.html`,
    meta: {
      fr: { title: 'Conditions générales de vente | Kids Learning Hub',
            desc: 'Conditions de vente des codes Premium et licences écoles Kids Learning Hub (VS MEDIA, Maroc) : prix, paiement, livraison et remboursements.' },
      es: { title: 'Condiciones de venta | Kids Learning Hub',
            desc: 'Condiciones de venta de los códigos Premium y licencias escolares de Kids Learning Hub (VS MEDIA, Marruecos): precios, pago, entrega y reembolsos.' },
      ar: { title: 'شروط البيع | Kids Learning Hub',
            desc: 'شروط بيع أكواد Premium وتراخيص المدارس في Kids Learning Hub (VS MEDIA، المغرب): الأسعار والدفع والتسليم والإلغاء والاسترجاع.' },
    },
  },
  {
    src: 'refund.html',
    out: l => `${l}/refund.html`,
    url: l => `${BASE}/${l}/refund.html`,
    urlEn: `${BASE}/refund.html`,
    meta: {
      fr: { title: 'Politique de remboursement — garantie de 30 jours | Kids Learning Hub',
            desc: 'Politique de remboursement Kids Learning Hub : garantie satisfait ou remboursé de 30 jours sur les codes Premium et licences écoles, et comment la demander.' },
      es: { title: 'Política de reembolsos — garantía de 30 días | Kids Learning Hub',
            desc: 'Política de reembolsos de Kids Learning Hub: garantía de devolución de 30 días en códigos Premium y licencias escolares, y cómo solicitarla.' },
      ar: { title: 'سياسة الاسترجاع — ضمان 30 يومًا | Kids Learning Hub',
            desc: 'سياسة الاسترجاع في Kids Learning Hub: ضمان استرجاع المال خلال 30 يومًا على أكواد Premium وتراخيص المدارس، وكيفية طلبه.' },
    },
  },
  {
    src: 'contact.html',
    out: l => `${l}/contact.html`,
    url: l => `${BASE}/${l}/contact.html`,
    urlEn: `${BASE}/contact.html`,
    meta: {
      fr: { title: 'Nous contacter | Kids Learning Hub',
            desc: 'Contactez Kids Learning Hub : questions sur nos applis, fiches et jeux gratuits pour enfants, partenariats scolaires, confidentialité ou corrections.' },
      es: { title: 'Contacto | Kids Learning Hub',
            desc: 'Contacta con Kids Learning Hub: preguntas sobre nuestras apps, fichas y juegos gratis para niños, colaboraciones escolares, privacidad o correcciones.' },
      ar: { title: 'تواصل معنا | Kids Learning Hub',
            desc: 'تواصل مع Kids Learning Hub: أسئلة حول تطبيقاتنا وأوراق العمل والألعاب المجانية للأطفال، الشراكات المدرسية، الخصوصية أو التصحيحات.' },
    },
  },
  {
    src: 'play/index.html',
    out: l => `play/${l}/index.html`,
    url: l => `${BASE}/play/${l}/`,
    urlEn: `${BASE}/play/`,
    meta: {
      fr: { title: 'Jeux éducatifs gratuits en ligne pour enfants | Kids Learning Hub',
            desc: 'Jeux éducatifs gratuits directement dans le navigateur : tables de multiplication, calcul, mémoire, vocabulaire et capitales. Sans téléchargement ni inscription.' },
      es: { title: 'Juegos educativos gratis online para niños | Kids Learning Hub',
            desc: 'Juegos educativos gratis en el navegador: tablas de multiplicar, cálculo, memoria, vocabulario y capitales. Sin descargas ni registro.' },
      ar: { title: 'ألعاب تعليمية مجانية للأطفال على الإنترنت | Kids Learning Hub',
            desc: 'ألعاب تعليمية مجانية تعمل في المتصفّح مباشرة: جداول الضرب والحساب والذاكرة والمفردات والعواصم. دون تحميل ودون تسجيل.' },
    },
  },
  {
    src: 'worksheets/index.html',
    out: l => `worksheets/${l}/index.html`,
    url: l => `${BASE}/worksheets/${l}/`,
    urlEn: `${BASE}/worksheets/`,
    meta: {
      fr: { title: 'Fiches gratuites à imprimer pour enfants (PDF A4) | Kids Learning Hub',
            desc: "Fiches gratuites à imprimer : addition, soustraction, tables, tracé de lettres, coloriages, labyrinthes et diplômes. Générées à l'infini, sans inscription." },
      es: { title: 'Fichas gratis para imprimir para niños (A4) | Kids Learning Hub',
            desc: 'Fichas gratis para imprimir: sumas, restas, tablas, trazado de letras, dibujos para colorear, laberintos y diplomas. Ilimitadas y sin registro.' },
      ar: { title: 'أوراق عمل مجانية للطباعة للأطفال (A4) | Kids Learning Hub',
            desc: 'أوراق عمل مجانية للطباعة: الجمع والطرح وجداول الضرب وتتبّع الحروف والتلوين والمتاهات والشهادات. تُولَّد بلا حدود ودون تسجيل.' },
    },
  },
  {
    src: 'privacy.html',
    out: l => `${l}/privacy.html`,
    url: l => `${BASE}/${l}/privacy.html`,
    urlEn: `${BASE}/privacy.html`,
    meta: {
      fr: { title: 'Confidentialité — Kids Learning Hub',
            desc: 'Comment Kids Learning Hub traite les données : compte facultatif pour adultes, pas de chat, pas de publicité personnalisée pour les enfants.' },
      es: { title: 'Privacidad — Kids Learning Hub',
            desc: 'Cómo trata los datos Kids Learning Hub: cuenta opcional para adultos, sin chat y sin publicidad personalizada para niños.' },
      ar: { title: 'الخصوصية — Kids Learning Hub',
            desc: 'كيف يتعامل Kids Learning Hub مع البيانات: حساب اختياري للبالغين، ولا دردشة ولا إعلانات مخصّصة للأطفال.' },
    },
  },
];

/* ── helpers ──────────────────────────────────────────────────────────── */
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;')
  .replace(/>/g, '&gt;').replace(/"/g, '&quot;');

function hreflangBlock(page) {
  let out = '';
  for (const l of LANGS) {
    const href = l === 'en' ? page.urlEn : page.url(l);
    out += `<link rel="alternate" hreflang="${l}" href="${href}" />\n`;
  }
  out += `<link rel="alternate" hreflang="x-default" href="${page.urlEn}" />\n`;
  return out;
}

const PRERENDER = require('./prerender-strings.js').prerender;

/* Pages that hold all four languages as <div data-lang="xx"> (about, terms, contact, refund) or
   <div class="acc-l" data-l="xx"> (privacy) blocks: a language copy keeps only its own block,
   so /fr/about.html is French text and not a duplicate of /about.html.                       */
function keepOnlyLang(html, lang) {
  const re = /<div\b[^>]*\b(?:data-lang|class="acc-l" data-l)="(en|fr|es|ar)"[^>]*>/g;
  let out = '', last = 0, m, kept = 0;
  while ((m = re.exec(html))) {
    /* find the matching </div> */
    let depth = 0, i = m.index, end = -1;
    const tag = /<div\b[^>]*>|<\/div>/g; tag.lastIndex = i;
    let t;
    while ((t = tag.exec(html))) {
      if (t[0].startsWith('</')) { if (--depth === 0) { end = t.index + t[0].length; break; } }
      else depth++;
    }
    if (end < 0) return html;                          // unbalanced: leave the page untouched
    if (m[1] === lang) {
      out += html.slice(last, m.index) + m[0].replace(/\s+hidden(?=[\s>])/, '');
      last = m.index + m[0].length; kept++;
    } else {
      out += html.slice(last, m.index); last = end;
    }
    re.lastIndex = end;
  }
  return kept ? out + html.slice(last) : html;
}

/* On a language copy the EN/FR/ES/AR buttons open the matching copy instead of switching
   text in place (the other languages are no longer in the page).                          */
function langLinks(page) {
  const map = {};
  for (const l of LANGS) map[l] = (l === 'en' ? page.urlEn : page.url(l)).replace(BASE, '');
  return `<script>document.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('.langsw [data-l]');` +
    `if(!b)return;var u=${JSON.stringify(map)}[b.getAttribute('data-l')];if(!u||u===location.pathname)return;` +
    `e.preventDefault();e.stopImmediatePropagation();try{localStorage.setItem('vsm_lang',b.getAttribute('data-l'))}catch(x){}location.href=u;},true);</script>`;
}

/* Replace an existing tag, or insert before </head> if absent. */
function upsert(html, re, tag) {
  return re.test(html) ? html.replace(re, tag) : html.replace('</head>', tag + '\n</head>');
}

/* ── build ────────────────────────────────────────────────────────────── */
let written = 0, problems = [];

for (const page of PAGES) {
  const srcPath = path.join(ROOT, page.src);
  if (!fs.existsSync(srcPath)) { problems.push(`missing source: ${page.src}`); continue; }
  const original = fs.readFileSync(srcPath, 'utf8');

  /* Refuse to emit a copy whose internal references would break at depth. */
  const rel = [...original.matchAll(/(?:href|src)="((?!https?:|\/\/|#|mailto:|data:|\/|\$\{)[^"]+)"/g)]
    .map(m => m[1])
    .filter(v => !v.startsWith('?'));           // ?lang= links are fine
  if (rel.length) {
    problems.push(`${page.src}: ${rel.length} relative ref(s) would break at depth — ` +
                  `convert to absolute first: ${[...new Set(rel)].slice(0, 5).join(', ')}`);
    continue;
  }

  /* Also add hreflang to the English original, pointing at the new copies. */
  const variants = [['en', page.src, page.urlEn], ...LANGS.filter(l => l !== 'en')
    .map(l => [l, page.out(l), page.url(l)])];

  for (const [lang, outRel, selfUrl] of variants) {
    let html = original;
    const m = page.meta[lang];

    html = html.replace(/<html[^>]*>/, `<html lang="${lang}" dir="${DIR[lang]}">`);

    if (m) {
      html = html.replace(/<title>[\s\S]*?<\/title>/, `<title>${esc(m.title)}</title>`);
      html = upsert(html, /<meta name="description" content="[^"]*"\s*\/?>/,
        `<meta name="description" content="${esc(m.desc)}" />`);
      html = upsert(html, /<meta property="og:title" content="[^"]*"\s*\/?>/,
        `<meta property="og:title" content="${esc(m.title)}" />`);
      html = upsert(html, /<meta property="og:description" content="[^"]*"\s*\/?>/,
        `<meta property="og:description" content="${esc(m.desc)}" />`);
    }

    html = upsert(html, /<link rel="canonical"[^>]*>/,
      `<link rel="canonical" href="${selfUrl}" />`);
    html = html.replace(/<link rel="alternate" hreflang="[^"]*"[^>]*>\n?/g, '');
    html = html.replace('<link rel="canonical"',
      hreflangBlock(page) + '<link rel="canonical"');
    html = upsert(html, /<meta property="og:url" content="[^"]*"\s*\/?>/,
      `<meta property="og:url" content="${selfUrl}" />`);
    html = upsert(html, /<meta property="og:locale" content="[^"]*"\s*\/?>/,
      `<meta property="og:locale" content="${lang}" />`);

    /* Force the client-side renderer into this language, before it runs,
       without disturbing a visitor's own saved preference on other pages. */
    if (lang !== 'en') {
      html = keepOnlyLang(html, lang);
      html = PRERENDER(html, lang).html;
      html = html.replace(/href="\/"/g, `href="/${lang}/"`);           // logo + Home crumb: same-language home
      html = html.replace('</body>', langLinks(page) + '\n</body>');
      html = html.replace('</head>',
        `<script>try{localStorage.setItem('vsm_lang',${JSON.stringify(lang)})}catch(e){}` +
        `document.documentElement.lang=${JSON.stringify(lang)};` +
        `document.documentElement.dir=${JSON.stringify(DIR[lang])};</script>\n</head>`);
    }

    const outPath = path.join(ROOT, outRel);
    fs.mkdirSync(path.dirname(outPath), { recursive: true });
    fs.writeFileSync(outPath, html, 'utf8');
    written++;
  }
}

/* ── sitemap ──────────────────────────────────────────────────────────── */
if (!problems.length) {
  const smPath = path.join(ROOT, 'sitemap.xml');
  let sm = fs.readFileSync(smPath, 'utf8');
  const today = new Date().toISOString().slice(0, 10);

  const block = PAGES.map(page => {
    const alts = LANGS.map(l =>
      `    <xhtml:link rel="alternate" hreflang="${l}" href="${l === 'en' ? page.urlEn : page.url(l)}"/>`).join('\n');
    return LANGS.map(l => `  <url>
    <loc>${l === 'en' ? page.urlEn : page.url(l)}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>${page.src === 'index.html' ? '1.0' : '0.7'}</priority>
${alts}
    <xhtml:link rel="alternate" hreflang="x-default" href="${page.urlEn}"/>
  </url>`).join('\n');
  }).join('\n');

  const marker = /<!--LANGS-->[\s\S]*?<!--\/LANGS-->/;
  const payload = `<!--LANGS-->\n${block}\n  <!--/LANGS-->`;
  sm = marker.test(sm) ? sm.replace(marker, payload)
                       : sm.replace(/<\/urlset>/, `  ${payload}\n</urlset>`);

  /* drop now-duplicated bare entries for the pages we just emitted */
  for (const page of PAGES) {
    const dup = new RegExp(
      `  <url>\\s*<loc>${page.urlEn.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}</loc>(?![\\s\\S]{0,200}xhtml:link)[\\s\\S]*?</url>\\n`, 'g');
    sm = sm.replace(dup, '');
  }
  fs.writeFileSync(smPath, sm, 'utf8');
  console.log(`✓ ${written} pages written (${PAGES.length} pages × ${LANGS.length} languages)`);
  console.log('✓ sitemap.xml <!--LANGS--> block refreshed');
} else {
  console.error('✗ build aborted:\n  - ' + problems.join('\n  - '));
  process.exit(1);
}
