// Controlli del test di livello: domande complete, link e ancore esistenti, audio presenti,
// punteggi giusti con studenti simulati, in tutte le lingue. Uso: node scripts/audit-level-test.mjs
import { existsSync, readFileSync, statSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import vm from 'node:vm';
import { LINGUE, LIVELLI, perLingua } from './data/test-livello.mjs';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const errori = [];
const no = (cond, testo) => cond && errori.push(testo);

// 1. Domande, testi e link di ogni lingua, come escono nella pagina
const chiavi = (o, pre = '') =>
  Object.entries(o).flatMap(([k, v]) => (v && typeof v === 'object' && !Array.isArray(v) ? chiavi(v, `${pre}${k}.`) : [`${pre}${k}`]));
const chiaviIt = chiavi(perLingua('it').ui);
const mappa = readFileSync(join(ROOT, 'public/sitemap.xml'), 'utf8');
const asterischi = (t) => (t.match(/\*/g) ?? []).length % 2 !== 0;
for (const lang of LINGUE) {
  const { ui } = perLingua(lang);
  const no = (cond, testo) => cond && errori.push(`${lang}: ${testo}`);
  const presenti = new Set(chiavi(ui));
  chiaviIt.forEach((k) => no(!presenti.has(k), `manca il testo ${k}`));
  no(ui.description.length > 230 || ui.title.length > 75, 'title o description troppo lunghi');
  no(!mappa.includes(`<loc>https://italianoconmartin.com${ui.url}</loc>`), 'manca nella sitemap');
  const pagina = readFileSync(join(ROOT, 'src/html', ui.path), 'utf8');
  const dati = JSON.parse(pagina.match(/<script type="application\/json" id="test-dati">([^]*?)<\/script>/)[1]);
  const id = new Set();
  const testi = new Set();
  let piuLunga = 0;
  let totale = 0;
  for (const livello of LIVELLI) {
    no(dati.domande[livello]?.length !== 8, `${livello}: servono 8 prove`);
    dati.domande[livello].forEach((posto, i) => {
      no(posto.length !== 2, `${livello} prova ${i + 1}: servono due versioni`);
      posto.forEach((d, v) => {
        totale += 1;
        no(d.id !== `${livello}-${i + 1}${'ab'[v]}` || id.has(d.id), `${d.id}: id sbagliato`);
        id.add(d.id);
        no(testi.has(d.q + (d.testo ?? '')), `${d.id}: domanda ripetuta`);
        testi.add(d.q + (d.testo ?? ''));
        no(d.opz.length !== 4 || new Set(d.opz).size !== 4, `${d.id}: servono 4 opzioni diverse`);
        no((d.q.match(/___/g) ?? []).length !== (d.tipo === 'frase' ? 1 : 0), `${d.id}: spazio vuoto`);
        no(!d.perche, `${d.id}: manca la spiegazione`);
        no(d.perche && asterischi(d.perche), `${d.id}: asterischi dispari`);
        no(!dati.temi[d.tema]?.nome || asterischi(dati.temi[d.tema].nome), `${d.id}: tema senza nome (${d.tema})`);
        no([d.q, d.testo ?? '', ...d.opz].join('').includes("'"), `${d.id}: apostrofo dritto`);
        if (d.opz.slice(1).every((o) => o.length < d.opz[0].length)) piuLunga += 1;
        if (d.tipo === 'ascolto') {
          const mp3 = join(ROOT, `public/assets/test-livello/${d.id}.mp3`);
          no(!existsSync(mp3) || statSync(mp3).size < 5000, `${d.id}: manca l'mp3`);
        }
      });
    });
  }
  // Chi sceglie sempre la risposta più lunga non deve avere vantaggi (a caso: 25 %).
  no(piuLunga / totale > 0.35, `la risposta giusta è la più lunga ${piuLunga} volte su ${totale}`);

  const link = [...Object.values(dati.temi).map((t) => t.url), ...Object.values(dati.letture).flat().map(([u]) => u), ...Object.values(dati.ui.indici)];
  for (const url of link.filter(Boolean)) {
    const [percorso, ancora] = decodeURI(url).split('#');
    no(lang !== 'it' && !url.startsWith(`/${lang}/`), `link in un'altra lingua: ${url}`);
    const file = join(ROOT, 'src/html', percorso.endsWith('/') ? `${percorso}index.html` : percorso);
    if (!existsSync(file)) no(true, `link rotto: ${url}`);
    else no(ancora && !readFileSync(file, 'utf8').includes(`id="${ancora}"`), `ancora mancante: ${url}`);
  }
  console.log(`${lang}: ${totale} domande, ${link.filter(Boolean).length} link, risposta giusta più lunga ${piuLunga} volte`);
}

// 2. Motore: studenti che sanno tutto fino a un livello, da ogni partenza
const contesto = vm.createContext({});
vm.runInContext(readFileSync(join(ROOT, 'public/assets/test-livello.js'), 'utf8'), contesto);
const T = contesto.TestLivello;
function simula(partenza, sa) {
  const stato = { partenza, risposte: [] };
  for (let livello; (livello = T.prossimoLivello(stato, 8)); ) {
    stato.risposte.push({ livello, scelta: sa(livello) ? 0 : 1 });
    if (stato.risposte.length > 40) throw new Error('test infinito');
  }
  return { ...T.risultato(stato, 8), n: stato.risposte.length };
}
for (const partenza of ['a1', 'a2', 'b1']) {
  for (let k = -1; k < 5; k += 1) {
    const r = simula(partenza, (l) => LIVELLI.indexOf(l) <= k);
    no(r.livello !== (LIVELLI[k] ?? 'pre'), `partenza ${partenza}, sa fino a ${LIVELLI[k]}: esce ${r.livello}`);
  }
}

// 3. Studenti realistici: sicuri sotto il proprio livello, incerti sopra; e chi risponde a caso
const N = 4000;
console.log('livello vero | esatto | un livello di differenza | oltre | domande in media');
LIVELLI.forEach((vero, k) => {
  const conta = [0, 0, 0];
  let domande = 0;
  for (let i = 0; i < N; i += 1) {
    const partenza = LIVELLI[Math.max(0, Math.min(2, k - 1))];
    const r = simula(partenza, (l) => {
      const d = LIVELLI.indexOf(l) - k;
      return Math.random() < (d < 0 ? 0.95 : d === 0 ? 0.87 : d === 1 ? 0.5 : 0.3);
    });
    conta[Math.min(2, Math.abs(LIVELLI.indexOf(r.livello) - k))] += 1;
    domande += r.n;
  }
  console.log(`${vero} | ${conta.map((c) => `${Math.round((c / N) * 100)} %`).join(' | ')} | ${(domande / N).toFixed(0)}`);
  no(conta[0] / N < 0.7 || conta[2] / N > 0.03, `${vero}: risultato poco affidabile`);
});
let caso = 0;
for (let i = 0; i < N; i += 1) if (simula('a1', () => Math.random() < 0.25).livello !== 'pre') caso += 1;
console.log(`a caso: supera l'A1 il ${((caso / N) * 100).toFixed(1)} %`);
no(caso / N > 0.02, 'chi risponde a caso passa troppo spesso');

if (errori.length) {
  console.error(errori.join('\n'));
  process.exit(1);
}
console.log('Test di livello: tutto a posto.');
