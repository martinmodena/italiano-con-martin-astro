// Genera la pagina del test di livello nelle 10 lingue (dati in scripts/data/test-livello.mjs), l'invito
// in home e negli indici di grammatica e letture, e le voci della sitemap. Va rilanciato dopo gli script
// che riscrivono quegli indici (build-pt, create-reading-categories…); --check lo controlla nel deploy.
//   src/html/<path>  e  src/pages/<path>.astro
// Uso: node scripts/create-level-test.mjs, poi node scripts/audit-level-test.mjs
// Gli audio: python scripts/generate-level-test-audio.py
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { LETTURE, LINGUE, LIVELLI, perLingua } from './data/test-livello.mjs';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const CHECK = process.argv.includes('--check'); // non scrive niente, fallisce se qualcosa non è aggiornato (deploy)
const SITO = 'https://italianoconmartin.com';
const i18n = JSON.parse(readFileSync(join(ROOT, 'src/data/i18n.json'), 'utf8'));
const esc = (t) => t.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const hreflang = (lang) => (lang === 'pt' ? 'pt-BR' : lang);

function scrivi(file, testo) {
  mkdirSync(dirname(join(ROOT, file)), { recursive: true });
  if (existsSync(join(ROOT, file)) && readFileSync(join(ROOT, file), 'utf8').replace(/\r\n/g, '\n') === testo.replace(/\r\n/g, '\n')) return;
  if (CHECK) throw new Error(`${file}: non aggiornato, lanciare node scripts/create-level-test.mjs`);
  writeFileSync(join(ROOT, file), testo);
  console.log(file);
}

// Indirizzo di una pagina italiana nella lingua richiesta, preso dagli hreflang della pagina stessa.
const mete = {};
function indirizzo(url, lang) {
  const [percorso, ancora] = url.split('#');
  const file = percorso === '' || percorso.endsWith('/') ? `${percorso}index` : percorso;
  mete[file] ??= JSON.parse(readFileSync(join(ROOT, `src/pages/${file}.astro`), 'utf8').match(/"hreflangs": (\[[^]*?\n {2}\])/)[1]);
  const trovato = mete[file].find(([l]) => l === hreflang(lang));
  if (!trovato) throw new Error(`${file}: manca la versione ${lang}`);
  return trovato[1].replace(SITO, '') + (ancora ? `#${ancora}` : '');
}
const fileHtml = (url) => `src/html${decodeURI(url)}${url.endsWith('/') ? 'index.html' : ''}`;

// Invito al test in home e in cima agli indici di grammatica e letture.
const BOX = /\s*<div class="level-test-box">[^]*?<\/div><!-- \/level-test-box -->/g;
function invito(lang, t) {
  const [titolo, testo, bottone] = t.box;
  const box = `<div class="level-test-box"><div><strong>${esc(titolo)}</strong><p>${esc(testo)}</p></div><a class="button light" href="${t.url}">${esc(bottone)}</a></div><!-- /level-test-box -->`;
  for (const [pagina, prima] of [
    ['', '<div class="container home-grid">'],
    ['grammatica/', '<div class="path-note">'],
    ['letture/', '<nav class="reading-cats"'], // dopo il riquadro della raccolta PDF, che add-reading-books.mjs vuole per primo
  ]) {
    const file = fileHtml(indirizzo(pagina, lang));
    const html = readFileSync(join(ROOT, file), 'utf8');
    const aCapo = html.includes('\r\n') ? '\r\n' : '\n';
    const pulito = html.replace(BOX, '').replace(/\s*<div class="container level-test-home"><\/div>/, '');
    const dove = pulito.indexOf(prima);
    if (dove === -1) throw new Error(`${file}: manca ${prima}`);
    const blocco = pagina === '' ? `<div class="container level-test-home">${box}</div>` : box;
    const nuovo = `${pulito.slice(0, dove)}${blocco}${aCapo}${' '.repeat(dove - pulito.lastIndexOf('\n', dove) - 1)}${pulito.slice(dove)}`;
    if (nuovo === html) continue;
    if (CHECK) throw new Error(`${file}: invito al test mancante o vecchio, lanciare node scripts/create-level-test.mjs`);
    writeFileSync(join(ROOT, file), nuovo);
    console.log(file);
  }
}

for (const lang of LINGUE) {
  const { ui: t, domande, temi } = perLingua(lang);
  const home = lang === 'it' ? '/' : `/${lang}/`;
  const dati = {
    domande,
    temi: Object.fromEntries(Object.entries(temi).map(([k, v]) => [k, { ...v, url: v.url && indirizzo(v.url, lang) }])),
    letture: Object.fromEntries(Object.entries(LETTURE).map(([l, v]) => [l, v.map(([u, titolo]) => [indirizzo(u, lang), titolo])])),
    ui: { ...t, indici: Object.fromEntries(LIVELLI.map((l) => [l, indirizzo(`letture/${l}/`, lang)])), box: undefined, home: undefined, title: undefined, description: undefined, livelli: undefined, faq: undefined, lead: undefined },
  };
  // «<» scritto come \u003c: nel JSON dentro la pagina niente può chiudere lo <script>.
  const json = JSON.stringify(dati).replace(/</g, '\\u003c');
  const main = `<main>
  <section class="page-intro tl-intro"><div class="container tl-shell"><p class="breadcrumbs" data-auto><a href="${home}">${esc(t.home)}</a> / ${esc(t.briciola)}</p><p class="eyebrow">${esc(t.eyebrow)}</p><h1>${esc(t.h1)}</h1><p class="lead">${esc(t.lead)}</p><ul class="tl-fatti">${t.fatti.map((x) => `<li>${esc(x)}</li>`).join('')}</ul></div></section>
  <section class="section tl-prova"><div class="container tl-shell"><div id="test"><noscript><p>${esc(t.noscript)}</p></noscript></div></div></section>
  <section class="section tl-info"><div class="container tl-shell">
    <h2>${esc(t.livelliTitolo)}</h2>
    <ul class="tl-livelli">${t.livelli.map(([l, nome, testo]) => `<li><b>${l}</b><strong>${esc(nome)}</strong><span>${esc(testo)}</span></li>`).join('')}</ul>
    <h2>${esc(t.faqTitolo)}</h2>
    <div class="tl-faq">${t.faq.map(([q, r]) => `<h3>${esc(q)}</h3><p>${esc(r)}</p>`).join('')}</div>
  </div></section>
  <script type="application/json" id="test-dati">${json}</script>
</main>
`;
  scrivi(`src/html/${t.path}`, main);

  const versioni = LINGUE.map((l) => [l, perLingua(l).ui]);
  const canonical = SITO + t.url;
  const immagine = `${SITO}/assets/test-livello-hero.webp`;
  const meta = {
    path: t.path,
    lang,
    title: t.title,
    description: t.description,
    canonical,
    robots: 'index,follow,max-image-preview:large',
    author: 'Martin Modena',
    og: [
      ['og:type', 'website'],
      ['og:site_name', 'Italiano con Martin'],
      ['og:title', t.title],
      ['og:description', t.description],
      ['og:url', canonical],
      ['og:image', immagine],
      ['twitter:card', 'summary_large_image'],
      ['twitter:title', t.title],
      ['twitter:description', t.description],
      ['twitter:image', immagine],
    ],
    jsonld: [
      JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'Quiz',
        name: t.h1,
        description: t.description,
        url: canonical,
        inLanguage: hreflang(lang),
        isAccessibleForFree: true,
        educationalLevel: 'A1-C1',
        about: { '@type': 'Thing', name: 'Italian language' },
      }),
      // Stessa forma di add-breadcrumbs.mjs, che la controlla nel deploy.
      JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: t.home, item: SITO + home },
          { '@type': 'ListItem', position: 2, name: t.briciola, item: canonical },
        ],
      }),
    ],
    hreflangs: [...versioni.map(([l, v]) => [hreflang(l), SITO + v.url]), ['x-default', SITO + perLingua('it').ui.url]],
    extraHead: ['<link rel="stylesheet" href="/assets/test-livello.css">'],
    assetPrefix: '/',
    brandHref: home,
    bodyScripts: ['<script src="/assets/test-livello.js"></script>', '<script src="/script.js"></script>'],
    iconLinks: ['<link rel="icon" href="/favicon.png" type="image/png">', '<link rel="apple-touch-icon" href="/apple-touch-icon.png">'],
    brandImgSrc: '/assets/martin-photo.svg',
    optionsHtml: versioni
      .map(([l, v]) => {
        const { name, flag } = i18n.languages[l];
        return `<a href="${v.url}" hreflang="${hreflang(l)}" lang="${hreflang(l)}"${l === lang ? ' aria-current="page"' : ''}><span aria-hidden="true">${flag}</span><span>${name}</span></a>`;
      })
      .join(''),
  };
  scrivi(
    `src/pages/${t.path.replace(/\.html$/, '')}.astro`,
    `---
// Generato da scripts/create-level-test.mjs
import SiteLayout from '~/layouts/SiteLayout.astro';
import main from '~/html/${t.path}?raw';
const meta = ${JSON.stringify(meta, null, 2)};
---

<SiteLayout meta={meta} main={main} />
`
  );
  invito(lang, t);
}

const mappa = readFileSync(join(ROOT, 'public/sitemap.xml'), 'utf8');
const mancano = LINGUE.map((l) => SITO + perLingua(l).ui.url).filter((u) => !mappa.includes(`<loc>${u}</loc>`));
if (mancano.length)
  scrivi('public/sitemap.xml', mappa.replace('</urlset>', `${mancano.map((u) => `  <url><loc>${u}</loc><changefreq>monthly</changefreq></url>\n`).join('')}</urlset>`));
