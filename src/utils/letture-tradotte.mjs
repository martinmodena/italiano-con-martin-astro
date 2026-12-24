// Traduzioni e introduzione per lingua scritte dentro l'HTML della lettura.
//
// Prova del 2026-12-24 («Storia della mafia»): Google scartava le versioni
// straniere, identiche per l'88% a quella italiana. Le traduzioni del glossario
// arrivavano dal JSON dopo l'apertura della pagina; qui entrano nella build.
//
// Una lettura è attiva se esiste la cartella src/data/letture-tradotte/<id>/ con
// un file per lingua: { introduzione, schede }. `schede` ha un elenco di
// paragrafi per ogni scheda senza livello (approfondimenti e LAB, in ordine). I
// livelli già tradotti si leggono dal glossario (public/assets/glossario/<id>.json),
// così il testo resta in un posto solo. Un numero di paragrafi sbagliato ferma la build.
import { readFileSync } from 'node:fs';
import { join } from 'node:path';

const moduli = import.meta.glob('../data/letture-tradotte/*/*.mjs', { eager: true, import: 'default' });

const ETICHETTE = {
  en: { traduzione: 'Translation', fonte: 'Source' },
  es: { traduzione: 'Traducción', fonte: 'Fuente' },
  pt: { traduzione: 'Tradução', fonte: 'Fonte' },
  fr: { traduzione: 'Traduction', fonte: 'Source' },
  cs: { traduzione: 'Překlad', fonte: 'Zdroj' },
  pl: { traduzione: 'Tłumaczenie', fonte: 'Źródło' },
  tr: { traduzione: 'Çeviri', fonte: 'Kaynak' },
  de: { traduzione: 'Übersetzung', fonte: 'Quelle' },
  ja: { traduzione: '訳', fonte: '出典' },
};

const escape = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

/** @param {string} main @param {string} lingua @param {string[]} bodyScripts */
export function inserisciTraduzioni(main, lingua, bodyScripts) {
  const id = bodyScripts.join(' ').match(/assets\/glossario\/([^"?]+)\.json/)?.[1];
  const dati = id && moduli[`../data/letture-tradotte/${id}/${lingua}.mjs`];
  if (!dati) return main;

  const etichette = ETICHETTE[lingua];
  const htmlLang = lingua === 'pt' ? 'pt-BR' : lingua;
  const glossario = JSON.parse(readFileSync(join(process.cwd(), 'public/assets/glossario', `${id}.json`), 'utf8'));
  const livelli = glossario.testo?.[lingua] ?? {};
  let scheda = 0;

  const tradotto = main.replace(
    /(<article class="story-card"(?: id="(\w+)")?>)([\s\S]*?)(<\/article>)/g,
    (tutto, apre, livello, corpo, chiude) => {
      const testi = livello ? livelli[livello] : dati.schede[scheda++];
      if (!testi) return tutto;
      const nuovo = corpo.replace(/(<div class="story-text">)([\s\S]*?)(<\/div>)/, (_, a, brano, z) => {
        let i = 0;
        const conTraduzioni = brano.replace(/<\/p>/g, (fine) => {
          const testo = testi[i++];
          if (!testo) throw new Error(`${id} ${lingua}: paragrafo senza traduzione (${livello ?? `scheda ${scheda}`})`);
          return `${fine}<details class="gloss-tr"><summary class="gloss-tr-toggle">${etichette.traduzione}</summary><p class="gloss-tr-text" lang="${htmlLang}">${escape(testo)}</p></details>`;
        });
        if (i !== testi.length)
          throw new Error(
            `${id} ${lingua}: ${testi.length} traduzioni per ${i} paragrafi (${livello ?? `scheda ${scheda}`})`
          );
        return a + conTraduzioni + z;
      });
      return apre + nuovo + chiude;
    }
  );
  if (scheda < dati.schede.length)
    throw new Error(`${id} ${lingua}: schede trovate ${scheda} su ${dati.schede.length}`);

  const { titolo, paragrafi, fonte } = dati.introduzione;
  const introduzione =
    `<section class="reading-intro"><h2>${titolo}</h2>${paragrafi.map((p) => `<p>${p}</p>`).join('')}` +
    `<p class="reading-intro-source">${etichette.fonte}: <a href="${fonte[1]}" target="_blank" rel="noopener">${fonte[0]}</a></p></section>`;
  // Funzione e non stringa: i «$» dei testi non vanno interpretati.
  return tradotto.replace('<article class="story-card"', (inizio) => introduzione + inizio);
}
