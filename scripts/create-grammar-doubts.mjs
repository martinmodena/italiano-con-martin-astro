// Sezione «Dubbi frequenti» della grammatica (2026-12-04). Dati e testi in scripts/data/dubbi-frequenti.mjs.
//
// Fa, nelle 10 lingue:
//  1. la pagina della sezione (/grammatica/dubbi/, /en/grammar/common-doubts/…), frammento e pagina .astro;
//  2. il riquadro «Dubbi frequenti» (div.path-note.doubts-box) in cima all'indice di grammatica, sotto quello del
//     libro PDF, e in cima all'indice del vocabolario;
//  3. le voci nella sitemap.
// È idempotente. build-pt.mjs toglie il riquadro dalle pagine spagnole prima di tradurle: va rilanciato DOPO
// build-pt.mjs e add-grammar-book.mjs, come add-grammar-book.mjs.
// Uso: node scripts/create-grammar-doubts.mjs   (--check: si ferma se una pagina o un riquadro mancano)

import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { DIRS, FALSE_FRIENDS, ITEMS, TEXTS } from './data/dubbi-frequenti.mjs';
import { grammarSeoSlugs } from './grammar-seo-slugs.mjs';
import { PAGES } from './data/pt/paginas.mjs';

const ROOT = process.cwd();
const SITE = 'https://italianoconmartin.com';
const LANGS = ['it', 'en', 'es', 'pt', 'fr', 'cs', 'pl', 'tr', 'de', 'ja'];
const GRAMMAR = {
  it: 'grammatica',
  en: 'en/grammar',
  es: 'es/gramatica',
  pt: 'pt/gramatica',
  fr: 'fr/grammaire',
  cs: 'cs/gramatika',
  pl: 'pl/gramatyka',
  tr: 'tr/dilbilgisi',
  de: 'de/grammatik',
  ja: 'ja/bunpo',
};
const VOCAB = {
  it: 'vocabolario',
  en: 'en/vocabulary',
  es: 'es/vocabulario',
  pt: 'pt/vocabulario',
  fr: 'fr/vocabulaire',
  cs: 'cs/slovni-zasoba',
  pl: 'pl/slownictwo',
  tr: 'tr/kelime-bilgisi',
  de: 'de/wortschatz',
  ja: 'ja/goi',
};
const HREFLANG = (l) => (l === 'pt' ? 'pt-BR' : l);
const check = process.argv.includes('--check');
const url = (lang) => `/${DIRS[lang]}/`;
const read = (f) => readFileSync(path.join(ROOT, f), 'utf8');
const write = (f, s) => {
  mkdirSync(path.dirname(path.join(ROOT, f)), { recursive: true });
  writeFileSync(path.join(ROOT, f), s);
};
const stripIt = (s) => s.replace(/<span lang="it">([^<]*)<\/span>/g, '$1');
const plain = (s) => s.replace(/<[^>]+>/g, '');

function lessonHref(lang, slug, level) {
  if (lang === 'it') return `/grammatica/${level}/${slug}.html`;
  if (lang === 'pt') {
    const page = PAGES.find((p) => p.it === `grammatica/${level}/${slug}.html`);
    if (!page) throw new Error(`paginas.mjs: manca grammatica/${level}/${slug}.html`);
    return `/${page.pt}`;
  }
  const local = grammarSeoSlugs[lang]?.[slug];
  if (!local) throw new Error(`grammar-seo-slugs: manca ${lang} ${slug}`);
  return `/${GRAMMAR[lang]}/${level}/${local}.html`;
}

function card(lang, href, level, title, text) {
  let html = `<a class="lesson-card ready" href="${href}"><span class="status">${level}</span><h3>${title}</h3><p>${text}</p></a>`;
  if (lang === 'it') html = stripIt(html);
  return html;
}

function box(lang) {
  const t = TEXTS[lang];
  let html = `<div class="path-note doubts-box"><div><strong>${t.boxStrong}</strong><p>${t.boxP}</p></div><a class="button secondary" href="${url(lang)}">${t.boxButton}</a></div><!-- /doubts-box -->`;
  if (lang === 'it') html = stripIt(html);
  return html;
}

const BOX_RE = /\s*<div class="path-note doubts-box">[^]*?<\/div><!-- \/doubts-box -->/;
let problems = 0;

for (const lang of LANGS) {
  const t = TEXTS[lang];
  const pageUrl = url(lang);
  const fragFile = `src/html/${DIRS[lang]}/index.html`;
  const astroFile = `src/pages/${DIRS[lang]}/index.astro`;
  const indexFrag = `src/html/${GRAMMAR[lang]}/index.html`;
  const vocabFrag = `src/html/${VOCAB[lang]}/index.html`;

  if (check) {
    for (const f of [fragFile, astroFile]) if (!existsSync(path.join(ROOT, f))) (problems += 1), console.error(`manca ${f}`);
    for (const f of [indexFrag, vocabFrag]) if (!read(f).includes('doubts-box')) (problems += 1), console.error(`${f}: manca il riquadro Dubbi frequenti`);
    continue;
  }

  // 1. pagina della sezione
  const cards = ITEMS.map((item) => card(lang, lessonHref(lang, item.slug, item.level), item.level.toUpperCase(), ...item[lang]));
  const ff = FALSE_FRIENDS[lang];
  if (ff) cards.push(card(lang, ff.href, '★', ff.title, ff.text));
  const indexHtml = read(indexFrag);
  const cta = indexHtml
    .match(/<section class="conversion-section[^]*?<\/section>/)[0]
    .replace(/src="(?:\.\.\/)+assets\//g, 'src="/assets/');
  const home = lang === 'it' ? '/' : `/${lang}/`;
  const homeLabel = { it: 'Home', en: 'Home', es: 'Inicio', pt: 'Início', fr: 'Accueil', cs: 'Domů', pl: 'Dom', tr: 'Ana sayfa', de: 'Zuhause', ja: 'ホーム' }[lang];
  let frag = `<main>
  <section class="page-intro">
    <div class="container">
      <p class="breadcrumbs"><a href="${home}">${homeLabel}</a> / <a href="/${GRAMMAR[lang]}/">${t.grammar}</a> / ${t.h1}</p>
      <p class="eyebrow">${t.eyebrow}</p>
      <h1>${t.h1}</h1>
      <p class="lead">${t.lead}</p>
    </div>
  </section>
  <section class="section compact-top">
    <div class="container">
      <div class="lesson-grid">
          ${cards.join('\n          ')}
      </div>
    </div>
  </section>
  ${cta}
</main>
`;
  if (lang === 'it') frag = stripIt(frag).replaceAll(' lang="it"', '');
  write(fragFile, frag);

  const template = read(`src/pages/${GRAMMAR[lang]}/index.astro`);
  const meta = JSON.parse(template.match(/const meta = (\{[^]*?\r?\n\});\r?\n---/)[1]);
  const depth = DIRS[lang].split('/').length;
  const pre = '../'.repeat(depth);
  const oldPre = meta.assetPrefix;
  const fixPre = (s) => s.split(`"${oldPre}`).join(`"${pre}`);
  const urls = Object.fromEntries(LANGS.map((l) => [l, url(l)]));
  const title = `${plain(t.title)} | Italiano con Martin`;
  const description = plain(t.description);
  Object.assign(meta, {
    path: `${DIRS[lang]}/index.html`,
    title,
    description,
    canonical: SITE + pageUrl,
    og: meta.og.map(([k, v]) => [
      k,
      { 'og:title': title, 'twitter:title': title, 'og:description': description, 'twitter:description': description, 'og:url': SITE + pageUrl }[k] ?? v,
    ]),
    jsonld: [
      JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'CollectionPage',
        name: plain(t.h1),
        url: SITE + pageUrl,
        inLanguage: HREFLANG(lang),
        mainEntity: {
          '@type': 'ItemList',
          itemListElement: ITEMS.map((item, i) => ({
            '@type': 'ListItem',
            position: i + 1,
            name: plain(item[lang][0]),
            url: SITE + lessonHref(lang, item.slug, item.level),
          })),
        },
      }),
    ],
    hreflangs: [...LANGS.map((l) => [HREFLANG(l), SITE + urls[l]]), ['x-default', SITE + urls.it]],
    assetPrefix: pre,
    // Niente barra «Progresso» qui: le tessere vengono da livelli diversi.
    bodyScripts: meta.bodyScripts.filter((s) => !s.includes('grammar-progress')).map(fixPre),
    iconLinks: meta.iconLinks.map(fixPre),
    brandImgSrc: meta.brandImgSrc ? fixPre(`"${meta.brandImgSrc}`).slice(1) : meta.brandImgSrc,
    optionsHtml: meta.optionsHtml
      .replace(/ aria-current="page"/g, '')
      .replace(/<a href="[^"]*" hreflang="([^"]+)"/g, (m, hl) => {
        const l = hl === 'pt-BR' ? 'pt' : hl;
        return `<a href="${urls[l]}" hreflang="${hl}"${l === lang ? ' aria-current="page"' : ''}`;
      }),
  });
  write(
    astroFile,
    `---
// Generato da scripts/create-grammar-doubts.mjs (sezione «Dubbi frequenti», 2026-12-04).
import SiteLayout from '~/layouts/SiteLayout.astro';
import main from '~/html/${DIRS[lang]}/index.html?raw';
const meta = ${JSON.stringify(meta, null, 2)};
---

<SiteLayout meta={meta} main={main} />
`
  );

  // 2. riquadri negli indici di grammatica e del vocabolario
  let g = indexHtml.replace(BOX_RE, '');
  const after = '</div><!-- /grammar-book -->';
  if (!g.includes(after)) throw new Error(`${indexFrag}: manca il riquadro del libro PDF (lancia prima add-grammar-book.mjs)`);
  g = g.replace(after, `${after}\n      ${box(lang)}`);
  write(indexFrag, g);

  let v = read(vocabFrag).replace(BOX_RE, '');
  const lead = v.match(/<section class="page-intro">[^]*?<p class="lead">[^]*?<\/p>/);
  if (!lead) throw new Error(`${vocabFrag}: lead non trovato`);
  v = v.replace(lead[0], `${lead[0]}\n          ${box(lang)}`);
  write(vocabFrag, v);
}

if (check) {
  if (problems) process.exit(1);
  console.log('Dubbi frequenti: pagine e riquadri a posto in 10 lingue.');
  process.exit(0);
}

// 3. sitemap: dopo l'indice di grammatica di ogni lingua
const sitemapFile = 'public/sitemap.xml';
const lines = read(sitemapFile).split('\n');
let added = 0;
for (const lang of LANGS) {
  const loc = `<loc>${SITE}${url(lang)}</loc>`;
  if (lines.some((l) => l.includes(loc))) continue;
  const at = lines.findIndex((l) => l.includes(`<loc>${SITE}/${GRAMMAR[lang]}/</loc>`));
  if (at < 0) throw new Error(`sitemap: indice di grammatica ${lang} non trovato`);
  lines.splice(at + 1, 0, `  <url>${loc}<changefreq>monthly</changefreq></url>`);
  added += 1;
}
write(sitemapFile, lines.join('\n'));
console.log(`Dubbi frequenti: 10 pagine, riquadri negli indici di grammatica e vocabolario, ${added} voci nuove nella sitemap.`);
