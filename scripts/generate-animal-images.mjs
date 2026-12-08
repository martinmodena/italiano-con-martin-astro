#!/usr/bin/env node
// Genera le illustrazioni delle lezioni sugli animali via OpenRouter:
//   - «Gli animali» (100 parole)                                  -> --set animali
//   - «Le caratteristiche fisiche» e «La personalita'» (67 agg.)  -> --set caratteristiche
//   - «I verbi degli animali» (91 verbi)                          -> --set verbi
//   - «Il corpo umano» (63 parti del corpo, foto realistiche)     -> --set corpo
//   - «I verbi del corpo» (94 verbi, foto realistiche)            -> --set verbi-corpo
//   - «I mestieri» (foto realistiche, qualita' low per spendere poco) -> --set mestieri
//   - «Le persone intorno a noi» (come i mestieri)                   -> --set persone
//   - «Il tempo e le stagioni» (qualita' low, paesaggi in un cerchio) -> --set tempo
//   - «La casa» (qualita' low, stanze in un cerchio)                  -> --set casa
//   - «I verbi della casa» (scene come le persone)                    -> --set verbi-casa
//   - «La città» (edifici, strada e veicoli ritagliati)               -> --set citta
//   - «La montagna» (come il tempo: paesaggi in un cerchio)            -> --set montagna
//   - «I verbi della città» (scene come le persone)                   -> --set verbi-citta
//   - «Le emozioni» (volti con un'espressione chiara)                 -> --set emozioni
//   - «La scuola» (oggetti ritagliati, ambienti in un cerchio)         -> --set scuola
//   - «L'ufficio» (come la scuola)                                    -> --set ufficio
//   - «I verbi della scuola» (scene come le persone)                  -> --set verbi-scuola
//   - «I verbi dell'ufficio» (scene come le persone)                  -> --set verbi-ufficio
//   - «I verbi della montagna» (scene come le persone)                -> --set verbi-montagna
//   - «I verbi dello sport» (scene come le persone)                   -> --set verbi-sport
//   - «I verbi del mare» (scene come le persone, l'acqua in foto rotonde) -> --set verbi-mare
//   - «I verbi di influenza» (scene con piu' persone)                 -> --set verbi-influenza
//   - «Lo sport» (come la scuola: oggetti ritagliati, luoghi in un cerchio) -> --set sport
//   - «I verbi delle relazioni» (scene con piu' persone, come sopra)  -> --set relazioni
//   - «I colori e le forme» (animali, qualita' medium)               -> --set colori e --set colori-descrivi
//   - «Dov'e' il gatto?» (animali e un oggetto, qualita' medium)      -> --set luogo e --set luogo-descrivi
//   - «Ho fame, ho sonno» (animali che mostrano cosa sentono, medium) -> --set sensazioni e --set sensazioni-descrivi
//   - «Dal medico e in farmacia» (foto realistiche, medium)          -> --set salute
//   - «In viaggio» (foto realistiche, medium)                         -> --set viaggi
//   - «I verbi del viaggio» (scene come le persone, medium)          -> --set verbi-viaggio
//   - «Fare acquisti: soldi e negozi» (foto realistiche, medium)      -> --set acquisti
//   - «I verbi degli acquisti» (scene come le persone, medium)       -> --set verbi-acquisti
//   - «Il telefono e internet» (foto realistiche, medium)            -> --set telefono
//   - «Il tempo libero» (foto realistiche, medium)                   -> --set tempo-libero
//   - «Al bar e al ristorante» (foto realistiche, seedream)          -> --set bar --model bytedance-seed/seedream-5-0-flash
//   - «Le onomatopee e i suoni» (foto realistiche, seedream)         -> --set suoni --model bytedance-seed/seedream-5-0-flash
//   - «I verbi della mente e della parola» (scene, medium)           -> --set verbi-mente
//   - «I verbi riflessivi di tutti i giorni» (scene, low)            -> --set verbi-riflessivi
// Lo script salta le immagini che esistono gia' in public/assets/vocabolario/: rilanciarlo genera
// solo quelle che mancano.
//
// Modello economico (gpt-image-1-mini, quality low): sono foto semplici e isolate
// (decisione del 2026-09-03, vedi AGENTS.md). Le testate delle lezioni, che sono la
// prima cosa che si vede, si fanno a parte con `generate-image.mjs` e
// `google/gemini-3-pro-image`.
//
// Stile voluto da Martin (2026-09-24): animali simpatici ma REALISTICI, non cartoni.
// Le due lezioni sul corpo (2026-09-25): foto fotorealistiche di persone, modello `medium` (le mani
// e i piedi a qualita' bassa escono con dita in piu').
// Vincoli del progetto: nessuna carne, nessun cibo di origine animale in scena.
//
// IMPORTANTE: le immagini grezze vanno poi ripulite dallo sfondo con
// `python scripts/remove-white-background.py <in> <out>` e portate nel formato del sito
// con `node scripts/convert-vocabulary-images.mjs <out>` (vedi docs/prompt-immagini-animali.md).
//
// Uso:
//   node scripts/generate-animal-images.mjs --set animali --out-dir <cartella>
//   node scripts/generate-animal-images.mjs --set caratteristiche --out-dir <cartella> --only pigro,veloce
//   node scripts/generate-animal-images.mjs --set verbi --out-dir <cartella>
//   node scripts/generate-animal-images.mjs --set animali --dry-run

import { readFileSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { animalVocabulary } from './data/animals-vocabulary.mjs';
import { traitVocabulary } from './data/traits-vocabulary.mjs';
import { verbVocabulary } from './data/verbs-vocabulary.mjs';
import { bodyVocabulary } from './data/body-vocabulary.mjs';
import { bodyVerbs } from './data/body-verbs.mjs';
import { jobVocabulary } from './data/jobs-vocabulary.mjs';
import { peopleVocabulary } from './data/people-vocabulary.mjs';
import { relationVerbs } from './data/relations-verbs.mjs';
import { colorVocabulary, colorDescribeRows } from './data/colors-vocabulary.mjs';
import { placeVocabulary, placeDescribeRows } from './data/places-vocabulary.mjs';
import { sensationVocabulary, sensationDescribeRows } from './data/sensations-vocabulary.mjs';
import { healthVocabulary } from './data/health-vocabulary.mjs';
import { travelVocabulary } from './data/travel-vocabulary.mjs';
import { travelVerbs } from './data/travel-verbs.mjs';
import { shoppingVocabulary } from './data/shopping-vocabulary.mjs';
import { shoppingVerbs } from './data/shopping-verbs.mjs';
import { phoneVocabulary } from './data/phone-vocabulary.mjs';
import { leisureVocabulary } from './data/leisure-vocabulary.mjs';
import { barVocabulary } from './data/bar-vocabulary.mjs';
import { soundVocabulary } from './data/sound-vocabulary.mjs';
import { mindVerbs } from './data/mind-verbs.mjs';
import { reflexiveVerbs } from './data/reflexive-verbs.mjs';
import { weatherVocabulary } from './data/weather-vocabulary.mjs';
import { houseVocabulary } from './data/house-vocabulary.mjs';
import { houseVerbs } from './data/house-verbs.mjs';
import { cityVocabulary } from './data/city-vocabulary.mjs';
import { mountainVocabulary } from './data/mountain-vocabulary.mjs';
import { cityVerbs } from './data/city-verbs.mjs';
import { emotionVocabulary } from './data/emotions-vocabulary.mjs';
import { schoolVocabulary } from './data/school-vocabulary.mjs';
import { officeVocabulary } from './data/office-vocabulary.mjs';
import { sportWordsAll } from './data/sport-vocabulary.mjs';
import { schoolVerbs } from './data/school-verbs.mjs';
import { officeVerbs } from './data/office-verbs.mjs';
import { mountainVerbs } from './data/mountain-verbs.mjs';
import { sportVerbs } from './data/sport-verbs.mjs';
import { seaVerbs } from './data/sea-verbs.mjs';
import { influenceVerbs } from './data/influence-verbs.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const assetsDir = path.join(root, 'public/assets/vocabolario');

function loadEnv() {
  const envPath = path.join(root, '.env');
  if (!existsSync(envPath)) return;
  for (const line of readFileSync(envPath, 'utf8').split('\n')) {
    const m = /^([A-Z_][A-Z0-9_]*)\s*=\s*(.*)\s*$/.exec(line);
    if (m && !(m[1] in process.env)) process.env[m[1]] = m[2].replace(/^["']|["']$/g, '');
  }
}
loadEnv();

const args = process.argv.slice(2);
const getArg = (n) => {
  const i = args.indexOf(n);
  return i >= 0 && i + 1 < args.length ? args[i + 1] : null;
};

const setName = getArg('--set');
const model = getArg('--model') || 'openai/gpt-image-1-mini';
// I colori (2026-09-26): Martin vuole foto di qualita', ma senza spendere troppo -> `medium`.
// Le parole del luogo (2026-11-02): come i colori, la posizione deve leggersi bene.
const mediumSet = ['corpo', 'verbi-corpo', 'colori', 'colori-descrivi', 'luogo', 'luogo-descrivi', 'sensazioni', 'sensazioni-descrivi', 'salute', 'viaggi', 'verbi-viaggio', 'acquisti', 'verbi-acquisti', 'telefono', 'tempo-libero', 'verbi-mente'].includes(setName);
const quality = getArg('--quality') || (mediumSet ? 'medium' : 'low');
const size = getArg('--size') || '1024x1024';
const only = getArg('--only') ? new Set(getArg('--only').split(',')) : null;
const outDir = getArg('--out-dir');
const concurrency = Number(getArg('--concurrency') || 4);
const dryRun = args.includes('--dry-run');

const sets = {
  animali: animalVocabulary,
  caratteristiche: traitVocabulary,
  verbi: verbVocabulary,
  corpo: bodyVocabulary,
  'verbi-corpo': bodyVerbs,
  mestieri: jobVocabulary,
  persone: peopleVocabulary,
  relazioni: relationVerbs,
  colori: colorVocabulary,
  'colori-descrivi': colorDescribeRows,
  luogo: placeVocabulary,
  'luogo-descrivi': placeDescribeRows,
  sensazioni: sensationVocabulary,
  'sensazioni-descrivi': sensationDescribeRows,
  salute: healthVocabulary,
  viaggi: travelVocabulary,
  'verbi-viaggio': travelVerbs,
  acquisti: shoppingVocabulary,
  'verbi-acquisti': shoppingVerbs,
  telefono: phoneVocabulary,
  'tempo-libero': leisureVocabulary,
  bar: barVocabulary,
  suoni: soundVocabulary,
  'verbi-mente': mindVerbs,
  'verbi-riflessivi': reflexiveVerbs,
  tempo: weatherVocabulary,
  casa: houseVocabulary,
  'verbi-casa': houseVerbs,
  citta: cityVocabulary,
  montagna: mountainVocabulary,
  'verbi-citta': cityVerbs,
  emozioni: emotionVocabulary,
  scuola: schoolVocabulary,
  ufficio: officeVocabulary,
  sport: sportWordsAll,
  'verbi-scuola': schoolVerbs,
  'verbi-ufficio': officeVerbs,
  'verbi-montagna': mountainVerbs,
  'verbi-sport': sportVerbs,
  'verbi-mare': seaVerbs,
  'verbi-influenza': influenceVerbs.filter((w) => w.subject),
};
if (!sets[setName]) {
  console.error(
    'Serve --set animali|caratteristiche|verbi|corpo|verbi-corpo|mestieri|persone|relazioni|colori|colori-descrivi|luogo|luogo-descrivi|sensazioni|sensazioni-descrivi|salute|viaggi|verbi-viaggio|acquisti|verbi-acquisti|telefono|tempo-libero|bar|suoni|verbi-mente|verbi-riflessivi|tempo|casa|verbi-casa|citta|montagna|verbi-citta|emozioni|scuola|ufficio|verbi-scuola|verbi-ufficio|verbi-montagna|sport|verbi-sport|verbi-mare|verbi-influenza.'
  );
  process.exit(1);
}
if (!dryRun && !outDir) {
  console.error('Serve --out-dir <cartella> (oppure --dry-run).');
  process.exit(1);
}

const PHOTO_END = [
  'Plain pure white background (#FFFFFF), soft diffused studio light, minimal contact shadow only, everything in sharp focus.',
  'The whole subject is completely inside the frame with a generous empty white margin on every side (at least 8%), never touching the edges of the picture, unless the subject is described as cropped.',
  'Correct human anatomy: exactly five fingers on each hand and five toes on each foot.',
  'No text, no logo, no watermark, no frame, no border, no meat, no blood, no nudity, no crosses or religious symbols.',
];
const BODY_STYLE = [
  'Photorealistic studio photograph with true-to-life skin, hair and anatomy and natural colours, sharp and clean, like a stock photo for a school textbook.',
  ...PHOTO_END,
].join(' ');
const BODY_VERB_STYLE = [
  'Photorealistic photograph of an ordinary friendly person in everyday clothes performing the action, natural relaxed expression, true-to-life skin, hair and anatomy, like a stock photo for a language textbook.',
  ...PHOTO_END,
].join(' ');
const ANIMAL_STYLE = [
  'Adorable but realistic wildlife photograph: true-to-life anatomy, fur, feathers or scales and natural colours,',
  'with a charming friendly expression and big expressive eyes. Not a cartoon, not an illustration, not a 3D render, not a plush toy.',
  'Isolated on a pure white background (#FFFFFF), soft diffused studio light, minimal contact shadow only, everything in sharp focus.',
  'Wide full-body shot: the ENTIRE animal is visible from head to tail and feet, completely inside the frame with generous empty white margin on every side (at least 12%), never cropped, never a close-up.',
  'No text, no logo, no watermark, no frame, no border, no people, no meat, no crosses or religious symbols.',
].join(' ');
// I mestieri: persona intera o a tre quarti con gli abiti e gli attrezzi del lavoro, riconoscibile a colpo
// d'occhio. Qualita' `low` (Martin, 2026-09-26): le mani sono piccole nell'inquadratura larga.
const JOB_STYLE = [
  'Photorealistic photograph of a friendly ordinary person at work, wearing the typical clothes and holding the typical tools of the job, so the job is recognisable at first glance, natural relaxed expression, like a stock photo for a language textbook.',
  'Wide full-body shot: the whole person from the top of the head to the shoes, small in the centre of the frame with wide empty white margins on every side, never cropped; only the objects needed to recognise the job, no busy background.',
  ...PHOTO_END,
].join(' ');
// Le persone intorno a noi: piccole scene di vita quotidiana con una o piu' persone, stessa impostazione.
const PEOPLE_STYLE = [
  'Photorealistic photograph of ordinary friendly people in a small everyday scene, natural relaxed expressions, true-to-life skin and anatomy, like a stock photo for a language textbook.',
  'Wide full-body shot: every person visible from the top of the head to the shoes, small in the centre of the frame with wide empty white margins on every side, never cropped; only the objects needed to understand the scene, no busy background.',
  ...PHOTO_END,
].join(' ');
// Il tempo e le stagioni: oggetti e piccole scene ritagliate sul bianco; i paesaggi come foto rotonde.
const WEATHER_STYLE = [
  'Photorealistic photograph for a language textbook, natural colours, true to life, not a cartoon, not an illustration, not a 3D render.',
  'The subject is shown as a small self-contained cut-out scene isolated on the white background: the white replaces the sky, with only a small patch of ground where needed. When the subject is a landscape cropped into a circle, the circle is centred with wide white margins around it and nothing outside it.',
  'Wide shot: people, if any, fully visible from head to shoes, small in the centre of the frame.',
  ...PHOTO_END,
].join(' ');
// La casa: oggetti e mobili ritagliati sul bianco; le stanze intere come foto rotonde.
const HOUSE_STYLE = [
  'Photorealistic product-style photograph for a language textbook, natural colours, true to life, an ordinary tidy European home, not a cartoon, not an illustration, not a 3D render.',
  'Objects and furniture are isolated on the white background, small in the centre of the frame. When the subject is a room cropped into a circle, the circle is centred with wide white margins around it and nothing outside it; no people.',
  ...PHOTO_END,
].join(' ');
// La citta': edifici, negozi, oggetti della strada e veicoli ritagliati sul bianco; gli interni e le viste
// dall'alto come foto rotonde.
const CITY_STYLE = [
  'Photorealistic photograph for a language textbook, natural colours, true to life, an ordinary Italian town, not a cartoon, not an illustration, not a 3D render.',
  'The background is plain bright pure white (#FFFFFF) from edge to edge: no vignette, no dark or grey corners, no gradient, no studio backdrop.',
  'The subject is shown as a small self-contained cut-out isolated on the white background: the white replaces the sky, with only a small patch of ground where needed. When the subject is a scene cropped into a circle, the circle is centred with wide white margins around it and nothing outside it.',
  'People, if any, are small and fully visible. Signs have symbols only, never words or letters unless the description asks for one.',
  ...PHOTO_END,
].join(' ');
// Le emozioni: una persona con un'espressione chiarissima, leggibile anche in miniatura.
const EMOTION_STYLE = [
  'Photorealistic photograph of an ordinary person clearly showing one emotion, a natural but unmistakable facial expression and body language, like a stock photo for a language textbook, true-to-life skin and anatomy.',
  'Upper-body shot from the waist up, unless the description needs the whole body; the face large and well lit, the whole figure inside the frame with white margins, no busy background.',
  ...PHOTO_END,
].join(' ');
// La scuola e l'ufficio: oggetti ritagliati sul bianco, ambienti e scene con piu' persone come foto rotonde;
// la frase contro la sfumatura scura ai bordi viene dalla citta'.
const workplaceStyle = (place) =>
  [
    `Photorealistic photograph for a language textbook, natural colours, true to life, ${place}, not a cartoon, not an illustration, not a 3D render.`,
    'The background is plain bright pure white (#FFFFFF) from edge to edge: no vignette, no dark or grey corners, no gradient, no studio backdrop.',
    'Objects are isolated on the white background, small in the centre of the frame. When the subject is a room or a scene cropped into a circle, the circle is centred with wide white margins around it and nothing outside it.',
    'People, if any, are friendly and natural, with true-to-life anatomy. Paper, screens and signs show no readable words: text is drawn as simple grey lines.',
    ...PHOTO_END,
  ].join(' ');
const SCHOOL_STYLE = workplaceStyle('an ordinary Italian school');
const OFFICE_STYLE = workplaceStyle('an ordinary modern Italian office');
// La salute (2026-11-02): come la scuola; persone vestite in modo sobrio, niente sangue ne' aghi in primo piano.
const HEALTH_STYLE = workplaceStyle(
  'an ordinary Italian family doctor’s surgery and pharmacy, people dressed modestly in everyday clothes, nothing frightening, no needles close up'
);
// I viaggi (2026-11-02): come la salute; biglietti, tabelloni e cartelli senza scritte, niente marchi.
const TRAVEL_STYLE = workplaceStyle(
  'travelling in Italy: airports, railway stations, motorways and hotels, people dressed modestly in everyday clothes, no brand logos'
);
// Gli acquisti (2026-11-03): come i viaggi; soldi, cartellini e insegne senza numeri ne' scritte (al massimo il simbolo %).
const SHOPPING_STYLE = workplaceStyle(
  'shopping in Italy: shops, markets and supermarkets, people dressed modestly in everyday clothes, no brand logos, banknotes, coins and price tags without readable numbers or words, no meat and no fish on display'
);
// Il telefono e internet (2026-11-03): come gli acquisti; schermi vuoti o con semplici icone e fumetti senza scritte, nessun marchio.
const PHONE_STYLE = workplaceStyle(
  'everyday phones, chargers and home internet in Italy, people dressed modestly in everyday clothes, no brand logos at all (no bitten apple, no app logos), screens blank or with only simple coloured shapes and symbols, never readable words or numbers'
);
// Il tempo libero (2026-11-05): come il telefono; niente scritte, niente chiese sugli sfondi, quadri astratti, niente carne.
const LEISURE_STYLE = workplaceStyle(
  'free time and hobbies in Italy, people of all ages dressed modestly in everyday clothes, no brand logos, no readable words or numbers, no churches, bell towers or religious art in the background, no meat and no fish'
);
// «Al bar e al ristorante» (2026-12-08): piatti, tazze e tovaglie colorati, perche' il ritaglio mangia il bianco.
const BAR_STYLE = workplaceStyle(
  'an ordinary Italian café-bar and family restaurant, people dressed modestly, no brand logos, no readable words or numbers, no churches or religious art, no meat and no fish; plates, cups, napkins and tablecloths in clear strong colours, never white on white'
);
// «Le onomatopee e i suoni» (2026-12-08): il modello tende a scrivere il suono (WOOF, RING): vietato.
const SOUND_STYLE = workplaceStyle(
  'everyday sounds in Italy shown only through the scene that makes them, people of all ages dressed modestly, absolutely no written sound words, no speech bubbles, no comic lettering, no letters at all, no brand logos, no churches, bell towers or religious art, no crosses, no meat'
);
const SPORT_STYLE = workplaceStyle('everyday amateur sport in Italy, clothes and equipment without any brand logo');
// Le parole del luogo: un animale e uno o due oggetti semplici, la posizione chiara a colpo d'occhio.
const PLACE_STYLE = [
  'Adorable but realistic photograph: true-to-life animal anatomy, fur, feathers or scales and natural colours, a charming friendly expression. Not a cartoon, not an illustration, not a 3D render, not a plush toy.',
  'The picture must show very clearly WHERE the animal is in relation to the object: the spatial relation is the whole point and must be readable at first glance even in a small thumbnail.',
  'Only the animal and the objects named in the description, isolated on a plain pure white background (#FFFFFF) from edge to edge, no room, no vignette, no other props.',
  'Wide shot: the animal and the objects completely inside the frame with generous empty white margins on every side, never cropped.',
  'No text, no logo, no watermark, no frame, no border, no people, no meat, no crosses or religious symbols.',
].join(' ');
// Le sensazioni con avere: l'animale mostra chiaramente cosa sente (fame, freddo, paura...), pochi oggetti.
const SENSATION_STYLE = [
  'Adorable but realistic photograph: true-to-life animal anatomy, fur, feathers or scales and natural colours. Not a cartoon, not an illustration, not a 3D render, not a plush toy.',
  'The animal shows very clearly, through its pose and expression, the feeling or the small ailment in the description: it must be readable at first glance even in a small thumbnail.',
  'Only the animal and the few objects named in the description, isolated on a plain pure white background (#FFFFFF) from edge to edge, no room, no vignette.',
  'Wide shot: everything completely inside the frame with generous empty white margins on every side, never cropped.',
  'No text, no logo, no watermark, no frame, no border, no people, no meat, no crosses or religious symbols.',
].join(' ');
const STYLE =
  {
    sensazioni: SENSATION_STYLE,
    salute: HEALTH_STYLE,
    viaggi: TRAVEL_STYLE,
    acquisti: SHOPPING_STYLE,
    telefono: PHONE_STYLE,
    'tempo-libero': LEISURE_STYLE,
    bar: BAR_STYLE,
    suoni: SOUND_STYLE,
    'sensazioni-descrivi': SENSATION_STYLE,
    luogo: PLACE_STYLE,
    'luogo-descrivi': PLACE_STYLE,
    scuola: SCHOOL_STYLE,
    ufficio: OFFICE_STYLE,
    sport: SPORT_STYLE,
    emozioni: EMOTION_STYLE,
    citta: CITY_STYLE,
    casa: HOUSE_STYLE,
    corpo: BODY_STYLE,
    'verbi-corpo': BODY_VERB_STYLE,
    mestieri: JOB_STYLE,
    persone: PEOPLE_STYLE,
    relazioni: PEOPLE_STYLE,
    'verbi-casa': PEOPLE_STYLE,
    'verbi-citta': PEOPLE_STYLE,
    'verbi-viaggio': PEOPLE_STYLE,
    'verbi-acquisti': PEOPLE_STYLE,
    'verbi-scuola': PEOPLE_STYLE,
    'verbi-ufficio': PEOPLE_STYLE,
    'verbi-montagna': PEOPLE_STYLE,
    'verbi-sport': PEOPLE_STYLE,
    'verbi-mare': PEOPLE_STYLE,
    'verbi-influenza': PEOPLE_STYLE,
    'verbi-mente': PEOPLE_STYLE,
    'verbi-riflessivi': PEOPLE_STYLE,
    tempo: WEATHER_STYLE,
    montagna: WEATHER_STYLE,
  }[setName] ?? ANIMAL_STYLE;

// Con --only le immagini nominate si rifanno anche se esistono gia' (per sostituire quelle venute male).
const pending = only
  ? sets[setName].filter((w) => only.has(w.slug))
  : sets[setName].filter((w) => !existsSync(path.join(assetsDir, `${w.image}.webp`)));

if (!pending.length) {
  console.log('Nessuna immagine da generare.');
  process.exit(0);
}

console.log(`${pending.length} immagini (${setName}) con ${model} (quality: ${quality}, size: ${size}).\n`);

if (dryRun) {
  for (const w of pending) console.log(`${w.slug}: ${STYLE} Subject: ${w.subject}.`);
  process.exit(0);
}

const apiKey = process.env.OPENROUTER_API_KEY;
if (!apiKey) {
  console.error('OPENROUTER_API_KEY non trovata in .env.');
  process.exit(1);
}
mkdirSync(outDir, { recursive: true });

let total = 0;
const failed = [];

async function generate(w) {
  for (let attempt = 1; attempt <= 2; attempt += 1) {
    try {
      const res = await fetch('https://openrouter.ai/api/v1/images', {
        method: 'POST',
        headers: { Authorization: `Bearer ${apiKey}`, 'Content-Type': 'application/json' },
        body: JSON.stringify({
          model,
          prompt: `${STYLE} Subject: ${w.subject}.`,
          size,
          quality,
          output_format: 'png',
          n: 1,
        }),
      });
      const json = await res.json();
      const item = json.data?.[0];
      if (!res.ok || !item?.b64_json) throw new Error(JSON.stringify(json).slice(0, 300));
      writeFileSync(path.join(outDir, `${w.slug}.png`), Buffer.from(item.b64_json, 'base64'));
      const cost = json.usage?.cost || 0;
      total += cost;
      console.log(`${w.slug}: ok ($${cost.toFixed(4)})`);
      return;
    } catch (err) {
      if (attempt === 2) {
        failed.push(w.slug);
        console.log(`${w.slug}: ERRORE ${err.message}`);
      }
    }
  }
}

const queue = [...pending];
await Promise.all(
  Array.from({ length: Math.min(concurrency, queue.length) }, async () => {
    while (queue.length) await generate(queue.shift());
  })
);

console.log(`\nFatte: ${pending.length - failed.length}/${pending.length}. Costo: $${total.toFixed(4)}.`);
if (failed.length) console.log('Fallite:', failed.join(','));
console.log(`\nProssimo passo, obbligatorio:\n  python scripts/remove-white-background.py ${outDir} <cartella-pulita>`);
