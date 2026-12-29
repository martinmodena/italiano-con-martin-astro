// Mette in ogni scheda di vocabolario, sotto l'introduzione, il pulsante «Scarica il PDF»
// verso il file fatto da `python scripts/generate-pdfs.py --vocabulary` (Martin, 2026-12-29).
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
const BLOCK = /\s*<div class="pdf-downloads vocabulary-pdf"[^>]*>[^]*?<\/div><!-- \/vocabulary-pdf -->/g;
const HERO = /(\s*)<img class="vocabulary-hero"/;
const check = process.argv.includes('--check');
const problems = [];
let pages = 0;
let changed = 0;

for (const [lang, t] of Object.entries(LANGS)) {
  const folder = `src/html/${t.dir}`;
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
  console.error('Rimedio: python scripts/generate-pdfs.py --vocabulary, poi node scripts/add-vocabulary-pdfs.mjs');
  process.exit(1);
}
console.log(`Pulsanti PDF del vocabolario: ${pages} schede, ${changed} aggiornate.`);
