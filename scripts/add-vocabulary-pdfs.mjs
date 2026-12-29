// Mette in ogni scheda di vocabolario, sotto l'introduzione, il pulsante «Scarica il PDF»
// verso il file fatto da `python scripts/generate-pdfs.py --vocabulary` (Martin, 2026-12-29).
//
// Mette anche, in cima agli indici del vocabolario, il riquadro «Tutto il vocabolario in un PDF»
// verso il libro di `python scripts/generate-pdfs.py --vocabulary-book`.
//
// Idempotente. Va rilanciato dopo ogni scheda nuova (i generatori clonano una scheda
// esistente, con il pulsante dell'altra) e dopo `scripts/pt/build-pt.mjs`.
// --check: non scrive; esce con errore se un pulsante manca, è sbagliato o il PDF non c'è (deploy).

import { existsSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { PDF_DOWNLOADS } from './data/labels.mjs';

const LANGS = {
  it: { dir: 'vocabolario', button: 'Scarica il PDF' },
  en: { dir: 'en/vocabulary', button: 'Download the PDF' },
  es: { dir: 'es/vocabulario', button: 'Descarga el PDF' },
  pt: { dir: 'pt/vocabulario', button: 'Baixe o PDF', aria: 'Downloads em PDF' },
  fr: { dir: 'fr/vocabulaire', button: 'Télécharger le PDF' },
  cs: { dir: 'cs/slovni-zasoba', button: 'Stáhnout PDF' },
  pl: { dir: 'pl/slownictwo', button: 'Pobierz PDF' },
  tr: { dir: 'tr/kelime-bilgisi', button: 'PDF’i indirin' },
  de: { dir: 'de/wortschatz', button: 'PDF herunterladen' },
  ja: { dir: 'ja/goi', button: 'PDFをダウンロード' },
};
// Il libro: nome del file (VOCABULARY_BOOK in generate-pdfs.py) e testi del riquadro.
const BOOK = {
  it: {
    file: 'vocabolario-italiano-illustrato',
    strong: 'Tutto il vocabolario in un PDF',
    text: 'I {n} temi di questa pagina in un unico libro da stampare, con le foto, le frasi d’esempio e l’indice. Gratis.',
  },
  en: {
    file: 'italian-vocabulary-with-pictures',
    strong: 'All the vocabulary in one PDF',
    text: 'All {n} topics on this page in one printable book, with pictures, example sentences and contents. Free.',
  },
  es: {
    file: 'vocabulario-italiano-con-imagenes',
    strong: 'Todo el vocabulario en un PDF',
    text: 'Los {n} temas de esta página en un solo libro para imprimir, con imágenes, frases de ejemplo e índice. Gratis.',
  },
  pt: {
    file: 'vocabulario-italiano-com-imagens',
    strong: 'Todo o vocabulário em um PDF',
    text: 'Os {n} temas desta página em um único livro para imprimir, com imagens, frases de exemplo e sumário. Grátis.',
  },
  fr: {
    file: 'vocabulaire-italien-en-images',
    strong: 'Tout le vocabulaire en un PDF',
    text: 'Les {n} thèmes de cette page dans un seul livre à imprimer, avec images, phrases d’exemple et sommaire. Gratuit.',
  },
  cs: {
    file: 'italska-slovni-zasoba-s-obrazky',
    strong: 'Celá slovní zásoba v jednom PDF',
    text: 'Všechna témata z této stránky ({n}) v jedné knize k tisku, s obrázky, příkladovými větami a obsahem. Zdarma.',
  },
  pl: {
    file: 'wloskie-slownictwo-z-obrazkami',
    strong: 'Całe słownictwo w jednym PDF',
    text: 'Wszystkie tematy z tej strony ({n}) w jednej książce do wydruku, ze zdjęciami, przykładowymi zdaniami i spisem treści. Za darmo.',
  },
  tr: {
    file: 'resimli-italyanca-kelimeler',
    strong: 'Tüm kelimeler tek bir PDF’te',
    text: 'Bu sayfadaki {n} konunun tamamı yazdırılabilir tek bir kitapta: resimler, örnek cümleler ve içindekilerle. Ücretsiz.',
  },
  de: {
    file: 'italienischer-wortschatz-mit-bildern',
    strong: 'Der ganze Wortschatz in einem PDF',
    text: 'Alle {n} Themen dieser Seite in einem Buch zum Ausdrucken, mit Bildern, Beispielsätzen und Inhaltsverzeichnis. Kostenlos.',
  },
  ja: {
    file: 'italian-vocabulary-with-pictures',
    strong: '語彙のすべてを1つのPDFに',
    text: 'このページの{n}テーマを、写真・例文・目次つきの印刷できる1冊にまとめました。無料です。',
  },
};
const BOOK_BLOCK = /\s*<div class="path-note vocabulary-book">[^]*?<\/div><!-- \/vocabulary-book -->/g;
const BLOCK = /\s*<div class="pdf-downloads vocabulary-pdf"[^>]*>[^]*?<\/div><!-- \/vocabulary-pdf -->/g;
const HERO = /(\s*)<img class="vocabulary-hero"/;
const check = process.argv.includes('--check');
const problems = [];
let pages = 0;
let changed = 0;

for (const [lang, t] of Object.entries(LANGS)) {
  const folder = `src/html/${t.dir}`;
  const b = BOOK[lang];
  const book = `/pdf/${lang}/${path.basename(t.dir)}/${b.file}.pdf`;
  if (!existsSync(`public${book}`)) problems.push(`${folder}: manca public${book}`);
  const indexFile = path.join(folder, 'index.html');
  const index = readFileSync(indexFile, 'utf8');
  const bare = index.replace(BOOK_BLOCK, '');
  const topics = new Set([...bare.matchAll(/class="vocabulary-category" href="([^"]+)"/g)].map((match) => match[1]))
    .size;
  // Alla fine dell'introduzione, dopo il riquadro «Dubbi frequenti».
  const end = bare.search(/\s*<\/div>\s*<\/section>/);
  const box = `\n          <div class="path-note vocabulary-book"><div><strong>${b.strong}</strong><p>${b.text.replace('{n}', topics)}</p></div><a class="button primary" href="${book}" download>${t.button}</a></div><!-- /vocabulary-book -->`;
  const withBox = bare.slice(0, end) + box + bare.slice(end);
  if (withBox !== index) {
    changed += 1;
    if (check) problems.push(`${indexFile}: riquadro del libro assente o da aggiornare`);
    else writeFileSync(indexFile, withBox);
  }
  for (const name of readdirSync(folder).filter((file) => file.endsWith('.html') && file !== 'index.html')) {
    const file = path.join(folder, name);
    const html = readFileSync(file, 'utf8');
    if (!html.includes('class="word-grid"')) continue;
    pages += 1;
    const pdf = `/pdf/${lang}/${path.basename(t.dir)}/${name.replace(/\.html$/, '.pdf')}`;
    if (!existsSync(`public${pdf}`)) problems.push(`${file}: manca public${pdf}`);
    const block = `<div class="pdf-downloads vocabulary-pdf" aria-label="${PDF_DOWNLOADS[lang] ?? t.aria}"><a class="button secondary" href="${pdf}" download>${t.button}</a></div><!-- /vocabulary-pdf -->`;
    const clean = html.replace(BLOCK, '');
    if (!HERO.test(clean)) {
      problems.push(`${file}: manca la testata .vocabulary-hero`);
      continue;
    }
    const next = clean.replace(HERO, (_, space) => `${space}${block}${space}<img class="vocabulary-hero"`);
    if (next === html) continue;
    changed += 1;
    if (check) problems.push(`${file}: pulsante PDF assente o da aggiornare`);
    else writeFileSync(file, next);
  }
}

if (problems.length) {
  console.error(problems.join('\n'));
  console.error(
    'Rimedio: python scripts/generate-pdfs.py --vocabulary (e --vocabulary-book), poi node scripts/add-vocabulary-pdfs.mjs'
  );
  process.exit(1);
}
console.log(`Pulsanti PDF del vocabolario: ${pages} schede, ${changed} aggiornate.`);
