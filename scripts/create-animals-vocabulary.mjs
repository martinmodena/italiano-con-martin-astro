#!/usr/bin/env node
/**
 * Crea le lezioni di vocabolario sugli animali e sul corpo umano in tutte e 9 le lingue:
 *
 *   - «Gli animali»                              100 parole, stessa struttura delle altre lezioni;
 *   - «Le caratteristiche fisiche degli animali»  50 aggettivi (corpo, forza, aspetto, come si sta);
 *   - «La personalità degli animali»              62 aggettivi (carattere e stati d'animo);
 *   - «I verbi degli animali»                     119 verbi di tutti i giorni (nascere, lavorare, aiutare...);
 *   - «Il corpo umano»                            63 parti del corpo, foto realistiche (come «Gli animali»);
 *   - «I verbi del corpo»                         94 verbi (pettinarsi i capelli, toccare, arrossire...): gli
 *                                                 esercizi da trascinare usano le parti del corpo, non gli animali.
 *   - «La famiglia»                               35 parole con l'albero della famiglia Rossi (2026-09-26): le
 *                                                 immagini le disegna scripts/build-family-images.mjs.
 *   - «I mestieri»                                53 mestieri al maschile e al femminile (2026-09-26).
 *   - «Le persone intorno a noi»                  32 parole: eta', amici, vicini, colleghi, ospiti (2026-09-26).
 *   - «Il tempo e le stagioni»                    34 parole: fenomeni del tempo, caldo e freddo, stagioni (2026-09-26).
 *   - «La casa»                                   43 parole: stanze, parti della casa, camera, bagno, faccende (2026-09-27).
 *   - «I verbi della casa»                        49 verbi (cucinare, fare il bucato, accendere...) (2026-09-27): stesso
 *                                                 esercizio al contrario dei verbi delle relazioni (`photoRows`).
 *   - «La città»                                  46 parole: luoghi, negozi, strada, mezzi di trasporto (2026-09-27).
 *   - «La montagna»                               37 parole: paesaggio, piante, rifugi, escursione, neve (2026-09-27).
 *   - «I verbi della città»                       40 verbi (attraversare, prendere l'autobus, pagare...) (2026-09-27): come
 *                                                 i verbi della casa (`photoRows`).
 *   - «Le emozioni»                               34 aggettivi (felice, emozionato, deluso...) con i volti (2026-09-27).
 *   - «La scuola»                                 43 parole: luoghi, aula, astuccio e cartella, vita a scuola (2026-09-27).
 *   - «L'ufficio»                                 40 parole (2026-09-27): rifatta agli stessi URL della prima versione,
 *                                                 che aveva 8 parole illustrate.
 *   - «I verbi della scuola»                      36 verbi (studiare, alzare la mano, correggere...) (2026-09-27): come
 *                                                 i verbi della citta' (`photoRows`).
 *   - «I verbi dell'ufficio»                      34 verbi (digitare, firmare, candidarsi...) (2026-09-27): idem.
 *   - «I verbi della montagna»                    34 verbi (fare un'escursione, montare la tenda, sciare...) (2026-09-27): idem.
 *   - «Lo sport»                                  45 parole: sport, luoghi, attrezzatura, la gara (2026-09-27).
 *   - «I verbi dello sport»                       37 verbi (allenarsi, segnare, parare, tifare...) (2026-09-28): come
 *                                                 i verbi della citta' (`photoRows`).
 *   - «I verbi del mare»                          30 verbi (abbronzarsi, fare il morto, salpare...) (2026-09-28): idem.
 *   - «I verbi delle relazioni»                   47 verbi (sposarsi, voler bene, fare pace...) (2026-09-26): l'esercizio
 *                                                 e' al contrario (`photoRows`): una foto per riga, i verbi nella barra,
 *                                                 piu' verbi giusti per foto, niente forma negativa.
 *   - «I colori e le forme»                       30 parole (colori, fantasie, forme) con le foto di animali
 *                                                 (2026-09-26): «Riconosci la parola» PIU' l'esercizio da
 *                                                 trascinare «Descrivi l'animale» (`extraMatch`, con `photoRows`).
 *   - «Dov'e' il gatto?»                          22 parole del luogo (sopra, sotto, davanti a, in cima a...) con le
 *                                                 foto di animali (2026-11-02): come i colori, con «Dov'e' il gattino?».
 *   - «Ho fame, ho sonno»                         20 espressioni con avere (fame, freddo, paura, il raffreddore...)
 *                                                 con le foto di animali (2026-11-02): come il luogo, con «Che cosa ha?».
 *   - «Dal medico e in farmacia»                  34 parole della salute (la ricetta, la tosse, lo sciroppo...) con
 *                                                 foto realistiche (2026-11-02): come la citta'.
 *   - «In viaggio»                                34 parole del viaggio (il binario, la valigia, la dogana...) con
 *                                                 foto realistiche (2026-11-02): come la salute.
 *   - «I verbi del viaggio»                       25 verbi (fare la valigia, decollare, dare un passaggio...) con
 *                                                 foto realistiche (2026-11-03): come i verbi della citta'.
 *   - «Fare acquisti: soldi e negozi»             30 parole (i soldi, il resto, lo scontrino, il carrello, i saldi...)
 *                                                 con foto realistiche (2026-11-03): come i viaggi.
 *   - «I verbi degli acquisti»                    23 verbi (costare, spendere, provare, cambiare, restituire...)
 *                                                 con foto realistiche (2026-11-03): come i verbi del viaggio.
 *   - «Il telefono e internet»                    24 parole (il cellulare, il caricabatterie, il campo, il wi-fi,
 *                                                 l'app...) con foto realistiche (2026-11-03): come gli acquisti.
 *   - «Il tempo libero»                           29 parole (il concerto, la chitarra, gli scacchi, il cruciverba,
 *                                                 l'aperitivo...) con foto realistiche (2026-11-05): come il telefono.
 *   - «I verbi della mente e della parola»        27 verbi (sapere, conoscere, ricordare, dire, chiedere,
 *                                                 raccontare...) con foto realistiche (2026-11-05): come i verbi degli acquisti.
 *   - «I verbi riflessivi di tutti i giorni»     41 verbi (svegliarsi, vestirsi, arrabbiarsi, conoscersi, sentirsi,
 *                                                 trovarsi...) in sei gruppi con un titolo (2026-11-12): come i verbi di influenza.
 *
 * Dal 2026-09-25 le tre lezioni insegnano parole utili anche per le persone: gli animali sono il
 * mezzo simpatico per ricordarle, non il fine (richiesta di Martin).
 *
 * Le lezioni con gli aggettivi e i verbi hanno, al posto di «Riconosci la parola» (un aggettivo o un
 * verbo non si riconosce da una foto), due esercizi con trascinamento: «quale animale e' cosi' / lo fa?»
 * e «quale animale non e' cosi' / non puo' farlo?».
 *
 * Metodo: come per il mare (`create-sea-vocabulary.mjs`), ogni pagina parte dalla lezione
 * della cucina gia' tradotta in quella lingua, cosi' tutte le etichette di servizio
 * («Riconosci la parola», «Frasi da tradurre», i bottoni, la barra di avanzamento)
 * restano quelle gia' tradotte. Si sostituiscono titolo, testata, parole e contatori.
 *
 * Dati:
 *   scripts/data/animals-vocabulary.mjs   le 100 parole e le frasi da tradurre
 *   scripts/data/traits-vocabulary.mjs    gli aggettivi (fisici e di carattere), gli animali associabili
 *   scripts/data/verbs-vocabulary.mjs     i verbi, gli animali che li fanno
 *   scripts/data/animals-pages.mjs        «Gli animali» e i testi degli esercizi sugli aggettivi
 *   scripts/data/animals-pages-more.mjs   le pagine di fisiche, personalita' e verbi
 *   scripts/data/body-vocabulary.mjs      le parti del corpo (2026-09-25)
 *   scripts/data/body-verbs.mjs           i verbi del corpo, con le parti del corpo che servono
 *   scripts/data/body-pages.mjs           le pagine delle due lezioni sul corpo
 *   scripts/data/family-vocabulary.mjs    le parole della famiglia e l'albero dei Rossi
 *   scripts/data/family-pages.mjs         la pagina della famiglia (con `lead` e `note` propri)
 *   scripts/data/jobs-vocabulary.mjs      i mestieri; jobs-pages.mjs la loro pagina (con `note` propria)
 *   scripts/data/people-vocabulary.mjs    le persone intorno a noi; people-pages.mjs la loro pagina
 *   scripts/data/weather-vocabulary.mjs   il tempo e le stagioni; weather-pages.mjs la loro pagina
 *   scripts/data/house-vocabulary.mjs     la casa; house-pages.mjs la sua pagina
 *   scripts/data/city-vocabulary.mjs      la citta'; city-pages.mjs la sua pagina
 *   scripts/data/mountain-vocabulary.mjs  la montagna; mountain-pages.mjs la sua pagina
 *   scripts/data/city-verbs.mjs           i verbi della citta'; city-verbs-pages.mjs pagina, nota e intro dell'esercizio
 *   scripts/data/emotions-vocabulary.mjs le emozioni; emotions-pages.mjs la loro pagina
 *   scripts/data/school-vocabulary.mjs   la scuola; school-pages.mjs la sua pagina
 *   scripts/data/office-vocabulary.mjs   l'ufficio; office-pages.mjs la sua pagina
 *   scripts/data/school-verbs.mjs        i verbi della scuola; school-verbs-pages.mjs pagina, nota e intro dell'esercizio
 *   scripts/data/office-verbs.mjs        i verbi dell'ufficio; office-verbs-pages.mjs pagina, nota e intro dell'esercizio
 *   scripts/data/mountain-verbs.mjs      i verbi della montagna; mountain-verbs-pages.mjs pagina, nota e intro dell'esercizio
 *   scripts/data/sport-verbs.mjs         i verbi dello sport; sport-verbs-pages.mjs pagina, nota e intro dell'esercizio
 *   scripts/data/sea-verbs.mjs           i verbi del mare; sea-verbs-pages.mjs pagina, nota e intro dell'esercizio
 *   scripts/data/influence-verbs.mjs     i verbi di influenza; influence-verbs-pages.mjs pagina, nota e intro dell'esercizio
 *   scripts/data/sport-vocabulary.mjs    lo sport; sport-pages.mjs la sua pagina
 *   scripts/data/house-verbs.mjs          i verbi della casa; house-verbs-pages.mjs pagina, nota e intro dell'esercizio
 *   scripts/data/relations-verbs.mjs      i verbi delle relazioni; relations-pages.mjs pagina e testi dell'esercizio
 *
 * Il comportamento degli esercizi sta in public/assets/match.js e match.css.
 *
 * La prima versione (2026-09-24) aveva una sola lezione «Le caratteristiche degli animali» con 50
 * aggettivi: e' stata divisa in due. Lo script toglie le pagine vecchie da src/, lascia dei
 * redirect `noindex` in public/ (gli URL sono gia' stati pubblicati), sostituisce la scheda
 * nell'indice del vocabolario e le righe nella sitemap.
 *
 * Uso:
 *   node scripts/create-animals-vocabulary.mjs --dry-run
 *   node scripts/create-animals-vocabulary.mjs
 *   node scripts/create-animals-vocabulary.mjs --review    (elenca le risposte «giuste» dedotte negli esercizi con la negazione)
 *
 * Idempotente: rilanciarlo riscrive le pagine e lascia stare indici e sitemap se le voci ci sono gia'.
 */

import { readFileSync, writeFileSync, mkdirSync, existsSync, unlinkSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import * as cheerio from 'cheerio';
import { animalVocabulary, animalTranslationExercises } from './data/animals-vocabulary.mjs';
import {
  physicalTraits,
  personalityTraits,
  physicalTranslationExercises,
  personalityTranslationExercises,
} from './data/traits-vocabulary.mjs';
import { verbVocabulary, verbTranslationExercises } from './data/verbs-vocabulary.mjs';
import { animalPages, animalExampleWord, oldTraitPages, traitUi } from './data/animals-pages.mjs';
import {
  physicalPages,
  personalityPages,
  verbPages,
  physicalNote,
  personalityNote,
  verbUi,
  verbUiOverrides,
} from './data/animals-pages-more.mjs';

import { bodyVocabulary, bodyTranslationExercises } from './data/body-vocabulary.mjs';
import { bodyVerbs, bodyVerbTranslationExercises, NEUTRAL as bodyNeutral } from './data/body-verbs.mjs';
import { bodyPages, bodyExampleWord, bodyVerbPages, bodyVerbUi } from './data/body-pages.mjs';
import { familyVocabulary, familyTranslationExercises, familyExampleWord } from './data/family-vocabulary.mjs';
import { familyPages } from './data/family-pages.mjs';
import { jobVocabulary, jobTranslationExercises, jobExampleWord } from './data/jobs-vocabulary.mjs';
import { jobPages } from './data/jobs-pages.mjs';
import { peopleVocabulary, peopleTranslationExercises, peopleExampleWord } from './data/people-vocabulary.mjs';
import { peoplePages } from './data/people-pages.mjs';
import { weatherVocabulary, weatherTranslationExercises, weatherExampleWord } from './data/weather-vocabulary.mjs';
import { weatherPages } from './data/weather-pages.mjs';
import { houseVocabulary, houseTranslationExercises, houseExampleWord } from './data/house-vocabulary.mjs';
import { housePages } from './data/house-pages.mjs';
import { cityVocabulary, cityTranslationExercises, cityExampleWord } from './data/city-vocabulary.mjs';
import { cityPages } from './data/city-pages.mjs';
import { mountainVocabulary, mountainTranslationExercises, mountainExampleWord } from './data/mountain-vocabulary.mjs';
import { mountainPages } from './data/mountain-pages.mjs';
import { emotionVocabulary, emotionTranslationExercises, emotionExampleWord } from './data/emotions-vocabulary.mjs';
import { emotionPages } from './data/emotions-pages.mjs';
import { schoolVocabulary, schoolTranslationExercises, schoolExampleWord } from './data/school-vocabulary.mjs';
import { schoolPages } from './data/school-pages.mjs';
import { officeVocabulary, officeTranslationExercises, officeExampleWord } from './data/office-vocabulary.mjs';
import { officePages } from './data/office-pages.mjs';
import { schoolVerbs, schoolVerbTranslationExercises } from './data/school-verbs.mjs';
import { schoolVerbPages, schoolVerbUi } from './data/school-verbs-pages.mjs';
import { officeVerbs, officeVerbTranslationExercises } from './data/office-verbs.mjs';
import { officeVerbPages, officeVerbUi } from './data/office-verbs-pages.mjs';
import { mountainVerbs, mountainVerbTranslationExercises } from './data/mountain-verbs.mjs';
import { mountainVerbPages, mountainVerbUi } from './data/mountain-verbs-pages.mjs';
import { sportVerbs, sportVerbTranslationExercises } from './data/sport-verbs.mjs';
import { sportVerbPages, sportVerbUi } from './data/sport-verbs-pages.mjs';
import { seaVerbs, seaVerbTranslationExercises } from './data/sea-verbs.mjs';
import { seaVerbPages, seaVerbUi } from './data/sea-verbs-pages.mjs';
import { influenceVerbs, influenceVerbGroups, influenceVerbTranslationExercises } from './data/influence-verbs.mjs';
import { influenceVerbPages, influenceVerbUi, influenceVerbGroupUi } from './data/influence-verbs-pages.mjs';
import { sortVocabularyIndexes } from './sort-vocabulary-index.mjs';
import { sportVocabulary, sportTranslationExercises, sportExampleWord } from './data/sport-vocabulary.mjs';
import { sportPages } from './data/sport-pages.mjs';
import { cityVerbs, cityVerbTranslationExercises } from './data/city-verbs.mjs';
import { cityVerbPages, cityVerbUi } from './data/city-verbs-pages.mjs';
import { houseVerbs, houseVerbTranslationExercises } from './data/house-verbs.mjs';
import { houseVerbPages, houseVerbUi } from './data/house-verbs-pages.mjs';
import { relationVerbs, relationTranslationExercises } from './data/relations-verbs.mjs';
import { relationPages, relationUi } from './data/relations-pages.mjs';
import {
  colorVocabulary,
  colorDescribeRows,
  colorTranslationExercises,
  colorExampleWord,
} from './data/colors-vocabulary.mjs';
import { colorPages, colorUi } from './data/colors-pages.mjs';
import {
  placeVocabulary,
  placeDescribeRows,
  placeTranslationExercises,
  placeExampleWord,
} from './data/places-vocabulary.mjs';
import { placePages, placeUi } from './data/places-pages.mjs';
import {
  sensationVocabulary,
  sensationDescribeRows,
  sensationTranslationExercises,
  sensationExampleWord,
} from './data/sensations-vocabulary.mjs';
import { sensationPages, sensationUi } from './data/sensations-pages.mjs';
import { healthVocabulary, healthTranslationExercises, healthExampleWord } from './data/health-vocabulary.mjs';
import { healthPages } from './data/health-pages.mjs';
import { travelVocabulary, travelTranslationExercises, travelExampleWord } from './data/travel-vocabulary.mjs';
import { travelPages } from './data/travel-pages.mjs';
import { travelVerbs, travelVerbTranslationExercises } from './data/travel-verbs.mjs';
import { travelVerbPages, travelVerbUi } from './data/travel-verbs-pages.mjs';
import { shoppingVocabulary, shoppingTranslationExercises, shoppingExampleWord } from './data/shopping-vocabulary.mjs';
import { shoppingPages } from './data/shopping-pages.mjs';
import { shoppingVerbs, shoppingVerbTranslationExercises } from './data/shopping-verbs.mjs';
import { shoppingVerbPages, shoppingVerbUi } from './data/shopping-verbs-pages.mjs';
import { phoneVocabulary, phoneTranslationExercises, phoneExampleWord } from './data/phone-vocabulary.mjs';
import { phonePages } from './data/phone-pages.mjs';
import { leisureVocabulary, leisureTranslationExercises, leisureExampleWord } from './data/leisure-vocabulary.mjs';
import { leisurePages } from './data/leisure-pages.mjs';
import { barVocabulary, barTranslationExercises, barExampleWord } from './data/bar-vocabulary.mjs';
import { barPages } from './data/bar-pages.mjs';
import { soundVocabulary, soundGroups, soundTranslationExercises, soundExampleWord } from './data/sound-vocabulary.mjs';
import { soundPages, soundGroupUi } from './data/sound-pages.mjs';
import { mindVerbs, mindVerbTranslationExercises } from './data/mind-verbs.mjs';
import { mindVerbPages, mindVerbUi } from './data/mind-verbs-pages.mjs';
import { reflexiveVerbs, reflexiveVerbGroups, reflexiveVerbTranslationExercises } from './data/reflexive-verbs.mjs';
import { reflexiveVerbPages, reflexiveVerbUi, reflexiveVerbGroupUi } from './data/reflexive-verbs-pages.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dryRun = process.argv.includes('--dry-run');
const review = process.argv.includes('--review');
const LANGS = ['it', 'en', 'es', 'fr', 'cs', 'pl', 'tr', 'de', 'ja'];
const MATCH_ASSET_VERSION = '20261006';

/** La lezione della cucina, che fa da stampo: stesso impianto, gia' tradotto. */
const kitchen = {
  it: 'vocabolario/cucina.html',
  en: 'en/vocabulary/italian-kitchen-vocabulary.html',
  es: 'es/vocabulario/vocabulario-cocina-italiano.html',
  fr: 'fr/vocabulaire/vocabulaire-cuisine-italien.html',
  cs: 'cs/slovni-zasoba/italska-slovni-zasoba-kuchyne.html',
  pl: 'pl/slownictwo/wloskie-slownictwo-kuchnia.html',
  tr: 'tr/kelime-bilgisi/italyanca-mutfak-kelimeleri.html',
  de: 'de/wortschatz/italienischer-wortschatz-kueche.html',
  ja: 'ja/goi/italian-kitchen-vocabulary.html',
};

const indexFile = {
  it: 'src/html/vocabolario/index.html',
  en: 'src/html/en/vocabulary/index.html',
  es: 'src/html/es/vocabulario/index.html',
  fr: 'src/html/fr/vocabulaire/index.html',
  cs: 'src/html/cs/slovni-zasoba/index.html',
  pl: 'src/html/pl/slownictwo/index.html',
  tr: 'src/html/tr/kelime-bilgisi/index.html',
  de: 'src/html/de/wortschatz/index.html',
  ja: 'src/html/ja/goi/index.html',
};

// --- le lezioni -------------------------------------------------------------------
//   kind 'words'  : schede + «Riconosci la parola» + frasi da tradurre
//   kind 'match'  : schede + due esercizi con trascinamento + frasi da tradurre
//                   (la barra da cui si trascina e' fatta di animali, salvo `bank`/`bankPage`)
const lessons = {
  animali: {
    id: 'animali',
    kind: 'words',
    pages: animalPages,
    hero: 'animali-hero.webp',
    words: animalVocabulary,
    translations: animalTranslationExercises,
    exampleWord: animalExampleWord,
  },
  fisiche: {
    id: 'fisiche',
    kind: 'match',
    pages: physicalPages,
    hero: 'caratteristiche-fisiche-hero.webp',
    words: physicalTraits,
    translations: physicalTranslationExercises,
    exampleWord: null,
    notLabel: 'non è',
    seeds: [2411, 2412],
    uiFor: (lang) => ({ ...traitUi[lang], note: physicalNote[lang] }),
  },
  personalita: {
    id: 'personalita',
    kind: 'match',
    pages: personalityPages,
    // La testata e' quella della prima versione della lezione (i personaggi sono gli stessi).
    hero: 'caratteristiche-animali-hero.webp',
    words: personalityTraits,
    translations: personalityTranslationExercises,
    exampleWord: null,
    notLabel: 'non è',
    seeds: [2413, 2414],
    uiFor: (lang) => ({ ...traitUi[lang], note: personalityNote[lang] }),
  },
  verbi: {
    id: 'verbi',
    kind: 'match',
    pages: verbPages,
    hero: 'verbi-animali-hero.webp',
    words: verbVocabulary,
    translations: verbTranslationExercises,
    exampleWord: null,
    notLabel: 'non può',
    seeds: [2415, 2416],
    uiFor: (lang) => ({
      ...traitUi[lang],
      ...verbUi[lang],
      ui: { ...traitUi[lang].ui, ...verbUiOverrides[lang] },
    }),
  },
  corpo: {
    id: 'corpo',
    kind: 'words',
    pages: bodyPages,
    hero: 'corpo-umano-hero.webp',
    words: bodyVocabulary,
    translations: bodyTranslationExercises,
    exampleWord: bodyExampleWord,
  },
  verbicorpo: {
    id: 'verbicorpo',
    kind: 'match',
    pages: bodyVerbPages,
    hero: 'verbi-corpo-hero.webp',
    words: bodyVerbs,
    translations: bodyVerbTranslationExercises,
    exampleWord: null,
    // Le parole da trascinare sono le parti del corpo della lezione «Il corpo umano».
    bank: bodyVocabulary,
    bankPage: bodyPages,
    bankLessonId: 'corpo',
    // Le parti che servono un po' a tutto non entrano mai fra le risposte della forma negativa.
    neutral: bodyNeutral,
    yesLabel: 'serve per',
    notLabel: 'non serve per',
    seeds: [2417, 2418],
    uiFor: (lang) => ({
      ...traitUi[lang],
      ...bodyVerbUi[lang],
      ui: { ...traitUi[lang].ui, ...bodyVerbUi[lang].ui },
    }),
  },
  famiglia: {
    id: 'famiglia',
    kind: 'words',
    pages: familyPages,
    hero: 'famiglia-hero.webp',
    words: familyVocabulary,
    translations: familyTranslationExercises,
    exampleWord: familyExampleWord,
  },
  mestieri: {
    id: 'mestieri',
    kind: 'words',
    pages: jobPages,
    hero: 'mestieri-hero.webp',
    words: jobVocabulary,
    translations: jobTranslationExercises,
    exampleWord: jobExampleWord,
  },
  persone: {
    id: 'persone',
    kind: 'words',
    pages: peoplePages,
    hero: 'persone-hero.webp',
    words: peopleVocabulary,
    translations: peopleTranslationExercises,
    exampleWord: peopleExampleWord,
  },
  relazioni: {
    id: 'relazioni',
    kind: 'match',
    // Esercizio al contrario: ogni riga e' la foto di un verbo, nella barra ci sono i verbi scritti.
    photoRows: true,
    pages: relationPages,
    hero: 'verbi-relazioni-hero.webp',
    words: relationVerbs,
    translations: relationTranslationExercises,
    exampleWord: null,
    bank: relationVerbs,
    bankPage: relationPages,
    bankLessonId: 'relazioni',
    seeds: [2419, 2420],
    uiFor: (lang) => ({
      ...traitUi[lang],
      ...relationUi[lang],
      ui: { ...traitUi[lang].ui, ...relationUi[lang].ui },
    }),
  },
  colori: {
    id: 'colori',
    kind: 'words',
    pages: colorPages,
    hero: 'colori-forme-hero.webp',
    words: colorVocabulary,
    translations: colorTranslationExercises,
    exampleWord: colorExampleWord,
    // Dopo «Riconosci la parola», l'esercizio da trascinare «Descrivi l'animale»: una foto per riga (foto
    // proprie, non quelle delle schede) e le parole della lezione nella barra.
    extraMatch: {
      id: 'colori-descrivi',
      kind: 'match',
      photoRows: true,
      pages: colorPages,
      words: colorDescribeRows,
      bank: colorVocabulary,
      bankPage: colorPages,
      bankLessonId: 'colori',
      seeds: [2421, 2422],
      uiFor: (lang) => ({
        ...traitUi[lang],
        ...colorUi[lang],
        ui: { ...traitUi[lang].ui, ...colorUi[lang].ui },
      }),
    },
  },
  // «Dov'e' il gatto?» (2026-11-02): le parole del luogo, come i colori: «Riconosci la parola» piu'
  // l'esercizio da trascinare «Dov'e' il gattino?».
  luogo: {
    id: 'luogo',
    kind: 'words',
    pages: placePages,
    hero: 'dove-si-trova-hero.webp',
    words: placeVocabulary,
    translations: placeTranslationExercises,
    exampleWord: placeExampleWord,
    extraMatch: {
      id: 'luogo-descrivi',
      kind: 'match',
      photoRows: true,
      pages: placePages,
      words: placeDescribeRows,
      bank: placeVocabulary,
      bankPage: placePages,
      bankLessonId: 'luogo',
      seeds: [2471, 2472],
      uiFor: (lang) => ({
        ...traitUi[lang],
        ...placeUi[lang],
        ui: { ...traitUi[lang].ui, ...placeUi[lang].ui },
      }),
    },
  },
  // «Ho fame, ho sonno» (2026-11-02): le sensazioni con avere, come il luogo, con «Che cosa ha?».
  sensazioni: {
    id: 'sensazioni',
    kind: 'words',
    pages: sensationPages,
    hero: 'ho-fame-ho-sonno-hero.webp',
    words: sensationVocabulary,
    translations: sensationTranslationExercises,
    exampleWord: sensationExampleWord,
    extraMatch: {
      id: 'sensazioni-descrivi',
      kind: 'match',
      photoRows: true,
      pages: sensationPages,
      words: sensationDescribeRows,
      bank: sensationVocabulary,
      bankPage: sensationPages,
      bankLessonId: 'sensazioni',
      seeds: [2481, 2482],
      uiFor: (lang) => ({
        ...traitUi[lang],
        ...sensationUi[lang],
        ui: { ...traitUi[lang].ui, ...sensationUi[lang].ui },
      }),
    },
  },
  // «Dal medico e in farmacia» (2026-11-02): foto realistiche, come la citta'.
  salute: {
    id: 'salute',
    kind: 'words',
    pages: healthPages,
    hero: 'salute-hero.webp',
    words: healthVocabulary,
    translations: healthTranslationExercises,
    exampleWord: healthExampleWord,
  },
  // «In viaggio» (2026-11-02): foto realistiche, come la salute.
  viaggi: {
    id: 'viaggi',
    kind: 'words',
    pages: travelPages,
    hero: 'viaggi-hero.webp',
    words: travelVocabulary,
    translations: travelTranslationExercises,
    exampleWord: travelExampleWord,
  },
  // «Fare acquisti: soldi e negozi» (2026-11-03): foto realistiche, come i viaggi.
  acquisti: {
    id: 'acquisti',
    kind: 'words',
    pages: shoppingPages,
    hero: 'acquisti-hero.webp',
    words: shoppingVocabulary,
    translations: shoppingTranslationExercises,
    exampleWord: shoppingExampleWord,
  },
  // «Il tempo libero» (2026-11-05): foto realistiche, come il telefono.
  'tempo-libero': {
    id: 'tempo-libero',
    kind: 'words',
    pages: leisurePages,
    hero: 'tempo-libero-hero.webp',
    words: leisureVocabulary,
    translations: leisureTranslationExercises,
    exampleWord: leisureExampleWord,
  },
  // «Al bar e al ristorante» (2026-12-08): foto realistiche, come il tempo libero.
  'bar-ristorante': {
    id: 'bar-ristorante',
    kind: 'words',
    pages: barPages,
    hero: 'bar-ristorante-hero.webp',
    words: barVocabulary,
    translations: barTranslationExercises,
    exampleWord: barExampleWord,
  },
  // «Le onomatopee e i suoni» (2026-12-08): come il bar, ma in sei gruppi con un titolo (i contrari a coppie).
  onomatopee: {
    id: 'onomatopee',
    kind: 'words',
    pages: soundPages,
    hero: 'onomatopee-hero.webp',
    words: soundVocabulary,
    groups: soundGroups,
    groupUiFor: (lang) => soundGroupUi[lang],
    translations: soundTranslationExercises,
    exampleWord: soundExampleWord,
  },
  // «Il telefono e internet» (2026-11-03): foto realistiche, come gli acquisti.
  'telefono-internet': {
    id: 'telefono-internet',
    kind: 'words',
    pages: phonePages,
    hero: 'telefono-internet-hero.webp',
    words: phoneVocabulary,
    translations: phoneTranslationExercises,
    exampleWord: phoneExampleWord,
  },
  // «I verbi riflessivi di tutti i giorni» (2026-11-12): come i verbi di influenza, sei gruppi con un titolo.
  'verbi-riflessivi': {
    id: 'verbi-riflessivi',
    kind: 'match',
    photoRows: true,
    pages: reflexiveVerbPages,
    hero: 'verbi-riflessivi-hero.webp',
    words: reflexiveVerbs,
    translations: reflexiveVerbTranslationExercises,
    exampleWord: null,
    bank: reflexiveVerbs,
    bankPage: reflexiveVerbPages,
    bankLessonId: 'verbi-riflessivi',
    groups: reflexiveVerbGroups,
    groupUiFor: (lang) => reflexiveVerbGroupUi[lang],
    seeds: [2531, 2532],
    uiFor: (lang) => ({
      ...traitUi[lang],
      ...relationUi[lang],
      note: reflexiveVerbUi[lang].note,
      positive: { ...relationUi[lang].positive, ...reflexiveVerbUi[lang].positive },
      ui: { ...traitUi[lang].ui, ...relationUi[lang].ui },
    }),
  },
  // «I verbi della mente e della parola» (2026-11-05): come i verbi degli acquisti, foto realistiche medium.
  'verbi-mente-parola': {
    id: 'verbi-mente-parola',
    kind: 'match',
    photoRows: true,
    pages: mindVerbPages,
    hero: 'verbi-mente-parola-hero.webp',
    words: mindVerbs,
    translations: mindVerbTranslationExercises,
    exampleWord: null,
    bank: mindVerbs,
    bankPage: mindVerbPages,
    bankLessonId: 'verbi-mente-parola',
    seeds: [2511, 2512],
    uiFor: (lang) => ({
      ...traitUi[lang],
      ...relationUi[lang],
      note: mindVerbUi[lang].note,
      positive: { ...relationUi[lang].positive, ...mindVerbUi[lang].positive },
      ui: { ...traitUi[lang].ui, ...relationUi[lang].ui },
    }),
  },
  // «I verbi degli acquisti» (2026-11-03): come i verbi del viaggio, foto realistiche medium.
  'verbi-acquisti': {
    id: 'verbi-acquisti',
    kind: 'match',
    photoRows: true,
    pages: shoppingVerbPages,
    hero: 'verbi-acquisti-hero.webp',
    words: shoppingVerbs,
    translations: shoppingVerbTranslationExercises,
    exampleWord: null,
    bank: shoppingVerbs,
    bankPage: shoppingVerbPages,
    bankLessonId: 'verbi-acquisti',
    seeds: [2501, 2502],
    uiFor: (lang) => ({
      ...traitUi[lang],
      ...relationUi[lang],
      note: shoppingVerbUi[lang].note,
      positive: { ...relationUi[lang].positive, ...shoppingVerbUi[lang].positive },
      ui: { ...traitUi[lang].ui, ...relationUi[lang].ui },
    }),
  },
  // «I verbi del viaggio» (2026-11-03): come i verbi della citta', foto realistiche medium.
  'verbi-viaggio': {
    id: 'verbi-viaggio',
    kind: 'match',
    photoRows: true,
    pages: travelVerbPages,
    hero: 'verbi-viaggio-hero.webp',
    words: travelVerbs,
    translations: travelVerbTranslationExercises,
    exampleWord: null,
    bank: travelVerbs,
    bankPage: travelVerbPages,
    bankLessonId: 'verbi-viaggio',
    seeds: [2491, 2492],
    uiFor: (lang) => ({
      ...traitUi[lang],
      ...relationUi[lang],
      note: travelVerbUi[lang].note,
      positive: { ...relationUi[lang].positive, ...travelVerbUi[lang].positive },
      ui: { ...traitUi[lang].ui, ...relationUi[lang].ui },
    }),
  },
  tempo: {
    id: 'tempo',
    kind: 'words',
    pages: weatherPages,
    hero: 'tempo-stagioni-hero.webp',
    words: weatherVocabulary,
    translations: weatherTranslationExercises,
    exampleWord: weatherExampleWord,
  },
  casa: {
    id: 'casa',
    kind: 'words',
    pages: housePages,
    hero: 'casa-hero.webp',
    words: houseVocabulary,
    translations: houseTranslationExercises,
    exampleWord: houseExampleWord,
  },
  'verbi-casa': {
    id: 'verbi-casa',
    kind: 'match',
    // Come i verbi delle relazioni: una foto per riga, i verbi scritti nella barra.
    photoRows: true,
    pages: houseVerbPages,
    hero: 'verbi-casa-hero.webp',
    words: houseVerbs,
    translations: houseVerbTranslationExercises,
    exampleWord: null,
    bank: houseVerbs,
    bankPage: houseVerbPages,
    bankLessonId: 'verbi-casa',
    seeds: [2423, 2424],
    uiFor: (lang) => ({
      ...traitUi[lang],
      ...relationUi[lang],
      note: houseVerbUi[lang].note,
      positive: { ...relationUi[lang].positive, ...houseVerbUi[lang].positive },
      ui: { ...traitUi[lang].ui, ...relationUi[lang].ui },
    }),
  },
  citta: {
    id: 'citta',
    kind: 'words',
    pages: cityPages,
    hero: 'citta-hero.webp',
    words: cityVocabulary,
    translations: cityTranslationExercises,
    exampleWord: cityExampleWord,
  },
  montagna: {
    id: 'montagna',
    kind: 'words',
    pages: mountainPages,
    hero: 'montagna-hero.webp',
    words: mountainVocabulary,
    translations: mountainTranslationExercises,
    exampleWord: mountainExampleWord,
  },
  'verbi-citta': {
    id: 'verbi-citta',
    kind: 'match',
    // Come i verbi della casa: una foto per riga, i verbi scritti nella barra.
    photoRows: true,
    pages: cityVerbPages,
    hero: 'verbi-citta-hero.webp',
    words: cityVerbs,
    translations: cityVerbTranslationExercises,
    exampleWord: null,
    bank: cityVerbs,
    bankPage: cityVerbPages,
    bankLessonId: 'verbi-citta',
    seeds: [2425, 2426],
    uiFor: (lang) => ({
      ...traitUi[lang],
      ...relationUi[lang],
      note: cityVerbUi[lang].note,
      positive: { ...relationUi[lang].positive, ...cityVerbUi[lang].positive },
      ui: { ...traitUi[lang].ui, ...relationUi[lang].ui },
    }),
  },
  emozioni: {
    id: 'emozioni',
    kind: 'words',
    pages: emotionPages,
    hero: 'emozioni-hero.webp',
    words: emotionVocabulary,
    translations: emotionTranslationExercises,
    exampleWord: emotionExampleWord,
  },
  scuola: {
    id: 'scuola',
    kind: 'words',
    pages: schoolPages,
    hero: 'scuola-hero.webp',
    words: schoolVocabulary,
    translations: schoolTranslationExercises,
    exampleWord: schoolExampleWord,
  },
  // Rifatta agli stessi URL della prima versione (8 parole): la scheda nell'indice c'e' gia', il generatore ne
  // aggiorna il testo ma non l'immagine ne' l'alt.
  ufficio: {
    id: 'ufficio',
    kind: 'words',
    pages: officePages,
    hero: 'ufficio-hero.webp',
    words: officeVocabulary,
    translations: officeTranslationExercises,
    exampleWord: officeExampleWord,
  },
  sport: {
    id: 'sport',
    kind: 'words',
    pages: sportPages,
    hero: 'sport-hero.webp',
    words: sportVocabulary,
    translations: sportTranslationExercises,
    exampleWord: sportExampleWord,
  },
  'verbi-scuola': {
    id: 'verbi-scuola',
    kind: 'match',
    // Come i verbi della citta': una foto per riga, i verbi scritti nella barra.
    photoRows: true,
    pages: schoolVerbPages,
    hero: 'verbi-scuola-hero.webp',
    words: schoolVerbs,
    translations: schoolVerbTranslationExercises,
    exampleWord: null,
    bank: schoolVerbs,
    bankPage: schoolVerbPages,
    bankLessonId: 'verbi-scuola',
    seeds: [2427, 2428],
    uiFor: (lang) => ({
      ...traitUi[lang],
      ...relationUi[lang],
      note: schoolVerbUi[lang].note,
      positive: { ...relationUi[lang].positive, ...schoolVerbUi[lang].positive },
      ui: { ...traitUi[lang].ui, ...relationUi[lang].ui },
    }),
  },
  'verbi-ufficio': {
    id: 'verbi-ufficio',
    kind: 'match',
    // Come i verbi della citta': una foto per riga, i verbi scritti nella barra.
    photoRows: true,
    pages: officeVerbPages,
    hero: 'verbi-ufficio-hero.webp',
    words: officeVerbs,
    translations: officeVerbTranslationExercises,
    exampleWord: null,
    bank: officeVerbs,
    bankPage: officeVerbPages,
    bankLessonId: 'verbi-ufficio',
    seeds: [2429, 2430],
    uiFor: (lang) => ({
      ...traitUi[lang],
      ...relationUi[lang],
      note: officeVerbUi[lang].note,
      positive: { ...relationUi[lang].positive, ...officeVerbUi[lang].positive },
      ui: { ...traitUi[lang].ui, ...relationUi[lang].ui },
    }),
  },
  'verbi-montagna': {
    id: 'verbi-montagna',
    kind: 'match',
    // Come i verbi della citta': una foto per riga, i verbi scritti nella barra.
    photoRows: true,
    pages: mountainVerbPages,
    hero: 'verbi-montagna-hero.webp',
    words: mountainVerbs,
    translations: mountainVerbTranslationExercises,
    exampleWord: null,
    bank: mountainVerbs,
    bankPage: mountainVerbPages,
    bankLessonId: 'verbi-montagna',
    seeds: [2431, 2432],
    uiFor: (lang) => ({
      ...traitUi[lang],
      ...relationUi[lang],
      note: mountainVerbUi[lang].note,
      positive: { ...relationUi[lang].positive, ...mountainVerbUi[lang].positive },
      ui: { ...traitUi[lang].ui, ...relationUi[lang].ui },
    }),
  },
  'verbi-sport': {
    id: 'verbi-sport',
    kind: 'match',
    // Come i verbi della citta': una foto per riga, i verbi scritti nella barra.
    photoRows: true,
    pages: sportVerbPages,
    hero: 'verbi-sport-hero.webp',
    words: sportVerbs,
    translations: sportVerbTranslationExercises,
    exampleWord: null,
    bank: sportVerbs,
    bankPage: sportVerbPages,
    bankLessonId: 'verbi-sport',
    seeds: [2441, 2442],
    uiFor: (lang) => ({
      ...traitUi[lang],
      ...relationUi[lang],
      note: sportVerbUi[lang].note,
      positive: { ...relationUi[lang].positive, ...sportVerbUi[lang].positive },
      ui: { ...traitUi[lang].ui, ...relationUi[lang].ui },
    }),
  },
  'verbi-mare': {
    id: 'verbi-mare',
    kind: 'match',
    // Come i verbi della citta': una foto per riga, i verbi scritti nella barra.
    photoRows: true,
    pages: seaVerbPages,
    hero: 'verbi-mare-hero.webp',
    words: seaVerbs,
    translations: seaVerbTranslationExercises,
    exampleWord: null,
    bank: seaVerbs,
    bankPage: seaVerbPages,
    bankLessonId: 'verbi-mare',
    seeds: [2451, 2452],
    uiFor: (lang) => ({
      ...traitUi[lang],
      ...relationUi[lang],
      note: seaVerbUi[lang].note,
      positive: { ...relationUi[lang].positive, ...seaVerbUi[lang].positive },
      ui: { ...traitUi[lang].ui, ...relationUi[lang].ui },
    }),
  },
  'verbi-influenza': {
    id: 'verbi-influenza',
    kind: 'match',
    // Come i verbi della citta': una foto per riga, i verbi scritti nella barra.
    photoRows: true,
    pages: influenceVerbPages,
    hero: 'verbi-influenza-hero.webp',
    words: influenceVerbs,
    translations: influenceVerbTranslationExercises,
    exampleWord: null,
    bank: influenceVerbs,
    bankPage: influenceVerbPages,
    bankLessonId: 'verbi-influenza',
    level: ['A2', 'B1'],
    // Le schede divise in gruppi con un titolo (2026-10-06): una scala da «costringere» a «proibire».
    groups: influenceVerbGroups,
    groupUiFor: (lang) => influenceVerbGroupUi[lang],
    seeds: [2461, 2462],
    uiFor: (lang) => ({
      ...traitUi[lang],
      ...relationUi[lang],
      note: influenceVerbUi[lang].note,
      positive: { ...relationUi[lang].positive, ...influenceVerbUi[lang].positive },
      ui: { ...traitUi[lang].ui, ...relationUi[lang].ui },
    }),
  },
};

/** Le lezioni che caricano match.css e match.js: quelle con trascinamento e quelle con un esercizio in piu'. */
const hasMatch = (lesson) => lesson.kind === 'match' || Boolean(lesson.extraMatch);

/** La barra da cui si trascina: animali (default) o, per i verbi del corpo, parti del corpo. */
const bankOf = (lesson) => lesson.bank ?? animalVocabulary;
const bankPageOf = (lesson) => lesson.bankPage ?? animalPages;
const bankLessonOf = (lesson) => lessons[lesson.bankLessonId ?? 'animali'];

const pagePath = (lesson, lang) => `${lesson.pages[lang].dir}/${lesson.pages[lang].slug}.html`;
const pageUrl = (lesson, lang) => `https://italianoconmartin.com/${pagePath(lesson, lang)}`;
const kitchenUrl = (lang) => `https://italianoconmartin.com/${kitchen[lang]}`;
const oldPath = (lang) => `${oldTraitPages[lang].dir}/${oldTraitPages[lang].slug}.html`;
const oldUrl = (lang) => `https://italianoconmartin.com/${oldPath(lang)}`;

const escapeAttribute = (v) =>
  v.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
const escapeHtml = (v) => v.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
const escapeRegex = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const jsonEscape = (s) => JSON.stringify(s).slice(1, -1);
const fill = (text, vars) => text.replace(/\{(\w+)\}/g, (_, k) => String(vars[k]));

/** Trova il contenuto di un `<div class="...">`, contando i div annidati. */
function findContainer(html, className) {
  const opening = new RegExp(`<div class="${className}"[^>]*>`);
  const match = opening.exec(html);
  if (!match) return null;
  const contentStart = match.index + match[0].length;
  const tag = /<\/?div\b[^>]*>/g;
  tag.lastIndex = contentStart;
  let depth = 1;
  let found;
  while ((found = tag.exec(html))) {
    depth += found[0].startsWith('</') ? -1 : 1;
    if (depth === 0) return { contentStart, contentEnd: found.index };
  }
  return null;
}

function replaceContainer(html, className, content) {
  const box = findContainer(html, className);
  if (!box) throw new Error(`contenitore .${className} non trovato`);
  return html.slice(0, box.contentStart) + content + html.slice(box.contentEnd);
}

/** Legge dalla pagina della cucina le etichette gia' tradotte. */
function readTemplate(html) {
  const $ = cheerio.load(html, null, false);
  const card = $('.word-card').first();
  const test = $('.word-test').first();
  const exercise = $('.translation-exercise').first();
  const source = card.find('img').attr('src') ?? '';
  const testAltSample = test.find('img').attr('alt') ?? '';
  return {
    imagePrefix: source.slice(0, source.lastIndexOf('/')),
    examplesLabel: card.find('.word-examples strong').first().text(),
    speakLabel: card.find('.speak-word').first().text(),
    testLabel: test.find('label').first().text(),
    placeholder: test.find('input').first().attr('placeholder') ?? '',
    testAlt: (n) => testAltSample.replace(/\d+/, String(n)),
    translation: {
      label: exercise.find('.prompt-label').first().text(),
      fieldLabel: exercise.find('label').first().text(),
      button: exercise.find('.show-translation').first().text(),
      solutionLabel: exercise.find('.proposed-solution span').first().text(),
    },
  };
}

// --- schede, esercizi di riconoscimento, traduzioni --------------------------

function buildCard(word, template, lang, isMatch) {
  const examples = word.examples.map((s) => `<li><span lang="it">${escapeHtml(s)}</span></li>`).join('');
  const alt = isMatch ? (lang === 'it' ? `Illustrazione: ${word.bare}` : word.gloss[lang]) : word.alt[lang];
  const spoken = word.word.replaceAll(' / ', ', ');
  // `showAlt` (le onomatopee, 2026-12-08): sotto la parola si vede come la lingua dello studente scrive lo stesso
  // suono (bau bau -> woof woof, guau guau...), perche' il confronto e' il cuore della lezione.
  const glossText = isMatch ? word.gloss[lang] : word.showAlt && lang !== 'it' ? word.alt[lang] : '';
  const gloss = glossText ? `\n                <p class="word-translation">${escapeHtml(glossText)}</p>` : '';
  return `<article class="word-card">
              <img src="${template.imagePrefix}/${word.image}.webp" alt="${escapeAttribute(alt)}" loading="lazy" decoding="async">
              <div class="word-card-body">
                <h2>${escapeHtml(word.word)}</h2>${gloss}
                <div class="word-examples">
                  <strong>${escapeHtml(template.examplesLabel)}</strong>
                  <ol>
                    ${examples}
                  </ol>
                </div>
                <button class="speak-word" data-word="${escapeAttribute(spoken)}" type="button">${escapeHtml(template.speakLabel)}</button>
              </div>
            </article>`;
}

/**
 * Le schede in gruppi, ognuno con occhiello e titolo che occupano tutta la riga della griglia (`.word-group-title`
 * in match.css), preceduti dal paragrafo che spiega l'ordine. Le parole seguono l'ordine dei gruppi.
 */
function buildGroupedCards(lesson, template, lang, isMatch) {
  const ui = lesson.groupUiFor(lang);
  const bySlug = new Map(lesson.words.map((w) => [w.slug, w]));
  const parts = [`<p class="word-group-intro">${ui.intro}</p>`];
  for (const group of lesson.groups) {
    const label = ui.labels[group.id];
    if (!label) throw new Error(`${lang}: manca l'etichetta del gruppo «${group.id}»`);
    parts.push(
      `<h2 class="word-group-title"><span class="word-group-kicker">${escapeHtml(label.kicker)}</span> ${escapeHtml(label.title)}</h2>`
    );
    for (const slug of group.slugs) {
      const word = bySlug.get(slug);
      if (!word) throw new Error(`gruppo «${group.id}»: la parola «${slug}» non c'è`);
      parts.push(buildCard(word, template, lang, isMatch));
    }
  }
  return parts;
}

function buildTest(word, template, index) {
  const n = index + 1;
  return `<article class="word-test" data-answer="${escapeAttribute(JSON.stringify(word.answers))}" data-key="${n}">
              <img src="${template.imagePrefix}/${word.image}.webp" alt="${escapeAttribute(template.testAlt(n))}" loading="lazy" decoding="async">
              <div class="word-test-body">
                <span class="test-number">${n}</span>
                <label for="word-test-${n}">${escapeHtml(template.testLabel)}</label>
                <input id="word-test-${n}" type="text" autocomplete="off" spellcheck="true" placeholder="${escapeAttribute(template.placeholder)}">
                <p class="word-test-feedback" aria-live="polite"></p>
              </div>
            </article>`;
}

function buildTranslation(exercise, template, language, index) {
  const n = index + 1;
  // Sulla pagina italiana la lingua di partenza e' l'inglese: unica eccezione
  // prevista da REGOLE_LINGUE.md per le traduzioni libere.
  const promptLang = language === 'it' ? 'en' : language;
  const prompt = exercise.prompt[language];
  return `<article class="translation-exercise" data-key="${n}">
              <div class="exercise-number" aria-hidden="true">${n}</div>
              <div class="translation-exercise-body">
                <p class="translation-prompt">
                  <span class="prompt-label">${escapeHtml(template.translation.label)}</span><strong lang="${promptLang}">${escapeHtml(prompt)}</strong>
                </p>
                <label for="translation-${n}">${escapeHtml(template.translation.fieldLabel)}</label>
                <textarea id="translation-${n}" rows="2" autocomplete="off" spellcheck="true"></textarea>
                <div class="translation-actions">
                  <button class="show-translation" type="button">${escapeHtml(template.translation.button)}</button>
                </div>
                <p class="proposed-solution" hidden="">
                  <span>${escapeHtml(template.translation.solutionLabel)}</span> <strong>${escapeHtml(exercise.solution)}</strong>
                </p>
              </div>
            </article>`;
}

/** Sostituisce i numeri dei contatori: occhiello, barra, testo del progresso. */
function updateCounters(html, oldCount, newCount, oldTrad, newTrad) {
  let out = html;
  const digits = new RegExp(`\\b${oldCount}\\b`);

  const practiceStart = out.indexOf('word-practice-section');
  const titleIndex = out.indexOf('<h2 id="word-practice-title"', practiceStart);
  if (practiceStart !== -1 && titleIndex !== -1) {
    const head = out.slice(practiceStart, titleIndex);
    out = out.slice(0, practiceStart) + head.replace(digits, String(newCount)) + out.slice(titleIndex);
  }
  out = out.replace(/(<progress id="word-progress" max=")\d+(")/, `$1${newCount}$2`);
  out = out.replace(
    /(<span id="word-progress-text">)([^<]*)(<\/span>)/,
    (w, open, text, close) => `${open}${text.replace(digits, String(newCount))}${close}`
  );

  const tradStart = out.indexOf('translation-free-section');
  const tradTitle = out.indexOf('<h2 id="translation-practice-title"', tradStart);
  if (tradStart !== -1 && tradTitle !== -1) {
    const head = out.slice(tradStart, tradTitle).replace(new RegExp(`\\b${oldTrad}\\b`), String(newTrad));
    out = out.slice(0, tradStart) + head + out.slice(tradTitle);
  }
  return out;
}

// --- gli esercizi con trascinamento -------------------------------------------

/** Generatore pseudo-casuale con seme: le pagine si rigenerano sempre uguali. */
function mulberry32(seed) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function shuffle(list, random) {
  const out = [...list];
  for (let i = out.length - 1; i > 0; i -= 1) {
    const j = Math.floor(random() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

const BANK_SIZE = 14;
const SET_SIZE = 10;

/** Divide in serie di al massimo `max` righe, il piu' possibile uguali fra loro (32 -> 4 da 8). */
function chunkEvenly(list, max = SET_SIZE) {
  const count = Math.max(1, Math.ceil(list.length / max));
  const size = Math.ceil(list.length / count);
  const out = [];
  for (let i = 0; i < list.length; i += size) out.push(list.slice(i, i + size));
  return out;
}

const bankBySlug = (lesson) => new Map(bankOf(lesson).map((a) => [a.slug, a]));

/**
 * Costruisce le serie di un esercizio. Per ogni serie:
 *  - la barra di animali contiene almeno una risposta giusta per ogni riga;
 *  - il resto della barra e' fatto di animali che sono la risposta giusta per altre righe
 *    della serie (o, nella forma negativa, animali che hanno la caratteristica: sono le trappole);
 *  - in ogni riga c'e' almeno un animale sbagliato, altrimenti tutto sarebbe giusto.
 * Positivo: e' giusto ogni animale di `matches`. Negativo: e' giusto ogni animale che NON e' in `matches`.
 */
function buildSets(items, mode, seed, bankList = animalVocabulary, neutral = []) {
  const random = mulberry32(seed);
  // Nella forma negativa le parti «neutre» (corpo, pelle, cuore...) non entrano mai in barra: servono
  // un po' a tutto, e come risposta giusta o come trappola sarebbero discutibili.
  const banned = mode === 'negative' ? new Set(neutral) : new Set();
  const used = new Set();
  const sets = [];
  const isOk = (t, a) => (mode === 'positive' ? t.matches.includes(a) : !t.matches.includes(a));
  for (const setItems of chunkEvenly(items)) {
    const bank = [];
    const goodFor = (t) => (mode === 'positive' ? t.matches : t.never).filter((a) => !banned.has(a));
    for (const t of setItems) {
      const options = goodFor(t);
      if (bank.some((a) => options.includes(a))) continue;
      const pick = options.find((a) => !used.has(a) && !bank.includes(a)) ?? options.find((a) => !bank.includes(a));
      if (pick) bank.push(pick);
    }
    // Nella forma negativa ogni riga deve avere almeno due trappole in barra (animali che la
    // caratteristica ce l'hanno), altrimenti tutto quello che si trascina e' giusto.
    if (mode === 'negative') {
      for (const t of setItems) {
        const traps = () => bank.filter((a) => t.matches.includes(a)).length;
        for (const a of t.matches) {
          if (traps() >= 2) break;
          if (banned.has(a)) continue;
          if (!bank.includes(a)) bank.push(a);
        }
      }
    }
    // Riempimento fino a BANK_SIZE con animali giusti per altre righe della serie: nella forma
    // positiva i primi di `matches`, in quella negativa quelli di `never` (chiaramente «no»), cosi'
    // le righe con centinaia di animali associati (selvaggio) non riempiono la barra a caso.
    const fillerPool = (t) => (mode === 'positive' ? t.matches.slice(0, 6) : goodFor(t));
    const fillers = shuffle(
      [...new Set(setItems.flatMap(fillerPool))].filter((a) => !bank.includes(a)),
      random
    );
    for (const a of fillers) {
      if (bank.length >= BANK_SIZE) break;
      bank.push(a);
    }
    // Nella forma positiva, se una riga ha per giusti tutti gli animali della barra, si aggiunge
    // un animale che non c'entra.
    if (mode === 'positive') {
      for (const t of setItems) {
        if (bank.every((a) => isOk(t, a))) {
          const extra = shuffle(
            bankList.map((a) => a.slug).filter((a) => !bank.includes(a) && !isOk(t, a)),
            random
          )[0];
          if (extra) bank.push(extra);
        }
      }
    }
    bank.forEach((a) => used.add(a));
    const rows = setItems.map((t) => {
      const ok = bank.filter((a) => isOk(t, a));
      if (bank.length - ok.length < 1) throw new Error(`${mode}: nessuna risposta sbagliata in barra per «${t.slug}»`);
      if (!ok.length) throw new Error(`${mode}: nessuna risposta giusta in barra per «${t.slug}»`);
      return { trait: t, ok, hint: goodFor(t).find((a) => ok.includes(a)) ?? ok[0] };
    });
    sets.push({ rows, bank: shuffle(bank, random) });
  }
  return sets;
}

function validateLessonData() {
  for (const lesson of Object.values(lessons).flatMap((l) => (l.extraMatch ? [l, l.extraMatch] : [l]))) {
    if (lesson.kind !== 'match') continue;
    const known = bankBySlug(lesson);
    for (const t of lesson.words) {
      for (const slug of [...t.matches, ...t.never]) {
        if (!known.has(slug)) throw new Error(`«${t.slug}»: animale sconosciuto «${slug}»`);
      }
      if (!t.noMatch && !t.matches.length) throw new Error(`«${t.slug}»: nessun animale associato`);
      const clash = t.never.filter((a) => t.matches.includes(a));
      if (clash.length) throw new Error(`«${t.slug}»: in matches e in never insieme: ${clash.join(', ')}`);
    }
  }
}

/** Le righe di un esercizio: senza i verbi troppo generali; per la negazione, solo quelle con `never`. */
const matchItems = (lesson) => lesson.words.filter((t) => !t.noMatch);
const negativeItems = (lesson) => matchItems(lesson).filter((t) => t.never.length > 0);

function buildMatchSections(lesson, lang, template) {
  const ui = lesson.uiFor(lang);
  const itAttr = lang === 'it' ? '' : ' lang="it"';
  const animalsPage = bankPageOf(lesson)[lang];
  const animalsHref = lang === 'it' ? `${animalsPage.slug}.html` : `/${pagePath(bankLessonOf(lesson), lang)}`;
  const linkHtml = `<a href="${animalsHref}">${escapeHtml(animalsPage.name)}</a>`;
  const lessonLine = fill(ui.lessonLink, { link: linkHtml });

  const chipSource = bankBySlug(lesson);
  const chip = (slug) => {
    const a = chipSource.get(slug);
    // Nelle lezioni con una foto per riga la barra contiene solo parole, senza immagine.
    if (lesson.photoRows)
      return `<li><button class="match-chip match-chip-word" type="button" data-animal="${slug}" aria-pressed="false"><span${itAttr}>${escapeHtml(a.word)}</span></button></li>`;
    return `<li><button class="match-chip" type="button" data-animal="${slug}" aria-pressed="false"><img src="${template.imagePrefix}/${a.image}.webp" alt="" width="56" height="56" loading="lazy" decoding="async" draggable="false"><span${itAttr}>${escapeHtml(a.word)}</span></button></li>`;
  };

  const section = (mode, sets) => {
    const total = sets.reduce((sum, s) => sum + s.rows.length, 0);
    const text = ui[mode === 'positive' ? 'positive' : 'negative'];
    const messages = {
      'data-msg-progress': ui.ui.progressText,
      'data-msg-correct': ui.ui.correct,
      'data-msg-wrong': mode === 'positive' ? ui.ui.wrong : ui.ui.wrongNegative,
      'data-msg-complete': ui.ui.complete,
    };
    const attrs = Object.entries(messages)
      .map(([k, v]) => `${k}="${escapeAttribute(v)}"`)
      .join(' ');
    let counter = 0;
    const setsHtml = sets
      .map((set, si) => {
        const rows = set.rows
          .map(({ trait, ok, hint }) => {
            counter += 1;
            const label = lesson.photoRows
              ? `<img class="match-photo" src="${template.imagePrefix}/${trait.image}.webp" alt="${escapeAttribute(template.testAlt(counter))}" width="120" height="120" loading="lazy" decoding="async">`
              : mode === 'positive'
                ? `<strong class="match-trait"${itAttr}>${lesson.yesLabel ? `<span class="match-yes">${lesson.yesLabel}</span> ` : ''}${escapeHtml(trait.word)}</strong>`
                : `<strong class="match-trait"${itAttr}><span class="match-not">${lesson.notLabel}</span> ${escapeHtml(trait.word)}</strong>`;
            const dropLabel = fill(ui.ui.dropLabel, { adj: lesson.photoRows ? counter : trait.word });
            return `<li class="match-row" data-key="${trait.slug}" data-ok="${escapeAttribute(JSON.stringify(ok))}" data-hint="${hint}">
                <div class="match-prompt"><span class="match-num" aria-hidden="true">${counter}</span>${label}</div>
                <div class="match-drop" tabindex="0" role="group" aria-label="${escapeAttribute(dropLabel)}" data-empty="${escapeAttribute(ui.ui.empty)}"></div>
                <button class="match-hint" type="button">${escapeHtml(ui.ui.hint)}</button>
                <p class="match-feedback" aria-live="polite"></p>
              </li>`;
          })
          .join('\n              ');
        const chips = set.bank.map(chip).join('\n                ');
        return `<div class="match-set" data-set="${si + 1}">
            <div class="match-set-title" role="heading" aria-level="3">${escapeHtml(fill(ui.ui.set, { n: si + 1, total: sets.length }))}</div>
            <ol class="match-rows">
              ${rows}
            </ol>
            <div class="match-tray" role="group" aria-label="${escapeAttribute(ui.ui.tray)}">
              <p class="match-tray-label">${escapeHtml(ui.ui.tray)}</p>
              <ul class="match-bank">
                ${chips}
              </ul>
            </div>
          </div>`;
      })
      .join('\n          ');
    return `<section class="section match-section match-${mode}" data-match="${mode}" data-total="${total}" ${attrs} aria-labelledby="match-title-${mode}">
        <div class="container">
          <div class="practice-heading">
            <div>
              <p class="eyebrow">${escapeHtml(text.eyebrow)}</p>
              <h2 id="match-title-${mode}">${escapeHtml(text.title)}</h2>
            </div>
            <p>${text.intro}</p>
          </div>
          ${mode === 'positive' && !lesson.photoRows ? `<p class="match-lesson-link">${lessonLine}</p>` : ''}
          <div class="word-progress match-progress-box" aria-live="polite">
            <div><strong>${escapeHtml(ui.ui.progress)}</strong><span class="match-progress-text">${escapeHtml(fill(ui.ui.progressText, { n: 0, total }))}</span></div>
            <progress class="match-progress" max="${total}" value="0">0%</progress>
            <div class="match-progress-actions"><button class="match-reset" type="button">${escapeHtml(ui.ui.reset)}</button><span class="match-complete" aria-live="polite"></span></div>
          </div>
          ${setsHtml}
        </div>
      </section>`;
  };

  const positive = buildSets(matchItems(lesson), 'positive', lesson.seeds[0], bankOf(lesson), lesson.neutral);
  // Senza righe con la negazione (i verbi delle relazioni) la seconda sezione non c'e'.
  const negative = negativeItems(lesson).length
    ? buildSets(negativeItems(lesson), 'negative', lesson.seeds[1], bankOf(lesson), lesson.neutral)
    : [];
  const html = section('positive', positive) + (negative.length ? '\n\n      ' + section('negative', negative) : '');
  return { html, positive, negative };
}

/** Le righe della forma negativa con le risposte «giuste» che nessuno ha dichiarato in `never`: da rivedere a occhio. */
function reviewNegative(lesson, negative) {
  console.log(`\n== ${lesson.pages.it.name}: risposte giuste dedotte nella forma negativa ==`);
  for (const set of negative) {
    for (const { trait, ok } of set.rows) {
      const inferred = ok.filter((a) => !trait.never.includes(a));
      console.log(`${trait.word}: ${inferred.length ? inferred.join(', ') : '(solo quelle dichiarate)'}`);
    }
  }
}

// --- pagine ---------------------------------------------------------------------

function buildPage(lesson, lang) {
  const isMatch = lesson.kind === 'match';
  const src = path.join(root, 'src/html', kitchen[lang]);
  const html = readFileSync(src, 'utf8');
  const template = readTemplate(html);
  const page = lesson.pages[lang];
  const $ = cheerio.load(html, null, false);
  const oldCount = $('.word-card').length;
  const oldTrad = $('.translation-exercise').length;
  const kitchenName = $('h1').first().text().trim();
  const kitchenHeroAlt = $('img.vocabulary-hero').attr('alt') ?? '';

  let out = html;
  let negative = [];

  // 1. parole, esercizi di riconoscimento, traduzioni libere
  out = replaceContainer(
    out,
    'word-grid',
    '\n            ' +
      (lesson.groups
        ? buildGroupedCards(lesson, template, lang, isMatch)
        : lesson.words.map((w) => buildCard(w, template, lang, isMatch))
      ).join('\n            ') +
      '\n          '
  );
  if (!isMatch) {
    out = replaceContainer(
      out,
      'word-tests',
      '\n            ' + lesson.words.map((w, i) => buildTest(w, template, i)).join('\n            ') + '\n          '
    );
  }
  out = replaceContainer(
    out,
    'translation-exercises',
    '\n            ' +
      lesson.translations.map((e, i) => buildTranslation(e, template, lang, i)).join('\n            ') +
      '\n          '
  );

  // 2. le lezioni con trascinamento: niente «Riconosci la parola», ma gli esercizi da trascinare;
  //    e la nota sull'articolo lascia il posto a quella della lezione.
  if (isMatch) {
    const start = out.indexOf('<section class="section word-practice-section"');
    const end = out.indexOf('</section>', start);
    if (start === -1 || end === -1) throw new Error(`${lang}: sezione «Riconosci la parola» non trovata`);
    const sections = buildMatchSections(lesson, lang, template);
    negative = sections.negative;
    out = out.slice(0, start) + sections.html + out.slice(end + '</section>'.length);

    // Il titolo e' gia' HTML (parole italiane in <em lang="it">), come il corpo: non si riscappa.
    const note = lesson.uiFor(lang).note;
    out = out.replace(
      /(<div class="vocabulary-note">)[\s\S]*?(<\/div>)/,
      `$1\n            <strong>${note.title}</strong>\n            <p>${note.body}</p>\n          $2`
    );
  }

  // 2a. le lezioni con parole che hanno anche un esercizio da trascinare (i colori): dopo «Riconosci la parola».
  if (lesson.extraMatch) {
    const start = out.indexOf('<section class="section word-practice-section"');
    const end = out.indexOf('</section>', start);
    if (start === -1 || end === -1) throw new Error(`${lang}: sezione «Riconosci la parola» non trovata`);
    const at = end + '</section>'.length;
    const sections = buildMatchSections(lesson.extraMatch, lang, template);
    out = out.slice(0, at) + '\n\n      ' + sections.html + out.slice(at);
  }

  // 2b. le lezioni con parole che hanno un paragrafo introduttivo e una nota propri (la famiglia)
  if (page.lead) {
    out = out.replace(/(<p class="lead">)[\s\S]*?(<\/p>)/, `$1\n            ${page.lead}\n          $2`);
  }
  if (!isMatch && page.note) {
    out = out.replace(
      /(<div class="vocabulary-note">)[\s\S]*?(<\/div>)/,
      `$1\n            <strong>${page.note.title}</strong>\n            <p>${page.note.body}</p>\n          $2`
    );
  }

  // 3. contatori (le lezioni con trascinamento non hanno la barra del riconoscimento)
  out = updateCounters(out, oldCount, lesson.words.length, oldTrad, lesson.translations.length);

  // 4. titolo, briciole di pane, immagine di testata
  out = out.replace(
    new RegExp(`(<p class="breadcrumbs">.*?/\\s*)${escapeRegex(kitchenName)}(\\s*</p>)`, 's'),
    `$1${page.name}$2`
  );
  out = out.replace(/(<h1>)[^<]*(<\/h1>)/, `$1${escapeHtml(page.name)}$2`);
  out = out.replace(/cucina-hero\.webp/g, lesson.hero);
  if (kitchenHeroAlt) out = out.replace(escapeAttribute(kitchenHeroAlt), escapeAttribute(page.heroAlt));
  // Livello nell'occhiello della testata: la cucina dice «A1–A2»; `level: ['A2', 'B1']` lo cambia
  // (i verbi di influenza, 2026-10-01).
  if (lesson.level)
    out = out.replace(/(<p class="eyebrow">[^<]*?)A1(\s*[–～~-]\s*)A2/, `$1${lesson.level[0]}$2${lesson.level[1]}`);

  // 5. la parola d'esempio citata nel testo dell'esercizio e nella nota finale
  //    (nelle lezioni con trascinamento la nota e' gia' stata sostituita).
  if (lesson.exampleWord) {
    const swapWord = (h, from, to) =>
      h.replace(new RegExp(`(<em(?:\\s+lang="it")?>)${escapeRegex(from)}(</em>)`, 'g'), `$1${to}$2`);
    out = swapWord(out, 'il frigorifero', lesson.exampleWord.withArticle);
    out = swapWord(out, 'frigorifero', lesson.exampleWord.bare);
    out = swapWord(out, 'la forchetta', lesson.exampleWord.withArticle);
    out = swapWord(out, 'forchetta', lesson.exampleWord.bare);
  }

  return { out, negative };
}

function buildAstro(lesson, lang) {
  const src = path.join(root, 'src/pages', kitchen[lang] + '.astro');
  let out = readFileSync(src, 'utf8');
  const page = lesson.pages[lang];

  // Gli URL della cucina (hreflang e selettore lingua) diventano quelli della nuova lezione.
  for (const l of LANGS) {
    out = out.replaceAll(kitchenUrl(l), pageUrl(lesson, l));
    out = out.replaceAll(`/${kitchen[l]}`, `/${pagePath(lesson, l)}`);
  }
  out = out.replaceAll(`~/html/${kitchen[lang]}`, `~/html/${pagePath(lesson, lang)}`);
  out = out.replaceAll(`"${kitchen[lang]}"`, `"${pagePath(lesson, lang)}"`);
  out = out.replaceAll('cucina-hero.webp', lesson.hero);

  // Titolo e descrizione: sostituiti per valore, non per posizione.
  const oldTitle = /"title":\s*"([^"]+)"/.exec(out)?.[1];
  const oldDesc = /"description":\s*"([^"]+)"/.exec(out)?.[1];
  if (oldTitle) out = out.replaceAll(jsonEscape(oldTitle), jsonEscape(page.title));
  if (oldDesc) out = out.replaceAll(jsonEscape(oldDesc), jsonEscape(page.description));

  // Open Graph e Twitter hanno titolo e descrizione brevi: vanno sostituiti a parte.
  const setOg = (key, value) =>
    out.replace(new RegExp(`("${key}",\\s*\\n\\s*)"[^"]*"`), (_, head) => `${head}"${jsonEscape(value)}"`);
  for (const key of ['og:title', 'twitter:title']) out = setOg(key, page.title);
  for (const key of ['og:description', 'twitter:description']) out = setOg(key, page.description);

  // Nel JSON-LD resta il nome localizzato della lezione della cucina: si riscrive il campo.
  out = out.replace(/(\\"name\\":\\")[^"]*?(\\")/, `$1${jsonEscape(page.name)}$2`);

  // Le lezioni con trascinamento caricano anche gli stili e lo script degli esercizi; quelle con i gruppi
  // (anche senza trascinamento, come i suoni e le onomatopee, 2026-12-08) caricano almeno gli stili dei titoli.
  if (hasMatch(lesson) || lesson.groups) {
    const css = /("<link rel=\\"stylesheet\\" href=\\"([^"\\]*)assets\/vocabulary\.css\?v=[^"\\]*\\">")/.exec(out);
    if (!css) throw new Error(`${lang}: riga del foglio di stile del vocabolario non trovata`);
    const prefix = css[2];
    out = out.replace(
      css[1],
      `${css[1]},\n    "<link rel=\\"stylesheet\\" href=\\"${prefix}assets/match.css?v=${MATCH_ASSET_VERSION}\\">"`
    );
  }
  if (hasMatch(lesson)) {
    const prefix = /assets\/vocabulary\.css/.test(out) ? /href=\\"([^"\\]*)assets\/vocabulary\.css/.exec(out)[1] : '';
    const js = /("<script src=\\"[^"\\]*assets\/vocabulary\.js\?v=[^"\\]*\\"><\/script>")/.exec(out);
    if (!js) throw new Error(`${lang}: script del vocabolario non trovato`);
    out = out.replace(
      js[1],
      `${js[1]},\n    "<script src=\\"${prefix}assets/match.js?v=${MATCH_ASSET_VERSION}\\"></script>"`
    );
  }

  return out;
}

// --------------------------------------------------------------------------------
validateLessonData();

for (const lesson of Object.values(lessons)) {
  console.log(
    `Lezione "${lesson.pages.it.name}": ${lesson.words.length} parole, ${lesson.translations.length} frasi da tradurre.\n`
  );
  for (const lang of LANGS) {
    const htmlFile = path.join(root, 'src/html', pagePath(lesson, lang));
    const astroFile = path.join(root, 'src/pages', pagePath(lesson, lang) + '.astro');

    const { out: html, negative } = buildPage(lesson, lang);
    const astro = buildAstro(lesson, lang);

    if (review && lang === 'it' && negative.length) reviewNegative(lesson, negative);

    if (!dryRun) {
      mkdirSync(path.dirname(htmlFile), { recursive: true });
      mkdirSync(path.dirname(astroFile), { recursive: true });
      writeFileSync(htmlFile, html);
      writeFileSync(astroFile, astro);
    }
    const $ = cheerio.load(html, null, false);
    console.log(
      `${lang}: ${$('.word-card').length} schede, ${$('.word-test').length} esercizi, ${$('.match-row').length} righe da trascinare, ${$('.translation-exercise').length} traduzioni -> ${pagePath(lesson, lang)}`
    );
  }
  console.log('');
}

// --- la lezione «Le caratteristiche degli animali» della prima versione: via, con un redirect ---
{
  const target = lessons.personalita;
  for (const lang of LANGS) {
    const htmlFile = path.join(root, 'src/html', oldPath(lang));
    const astroFile = path.join(root, 'src/pages', oldPath(lang) + '.astro');
    const stubFile = path.join(root, 'public', oldPath(lang));
    const to = `/${pagePath(target, lang)}`;
    const stub = `<!doctype html><html lang="${lang}"><head><meta charset="utf-8"><meta name="robots" content="noindex,follow"><link rel="canonical" href="${pageUrl(target, lang)}"><meta http-equiv="refresh" content="0;url=${to}"><title>Redirect | Italiano con Martin</title></head><body><p><a href="${to}">Continue</a></p></body></html>`;
    if (!dryRun) {
      for (const f of [htmlFile, astroFile]) if (existsSync(f)) unlinkSync(f);
      mkdirSync(path.dirname(stubFile), { recursive: true });
      writeFileSync(stubFile, stub);
    }
  }
  console.log('Vecchia lezione «caratteristiche»: pagine tolte da src/, redirect in public/ verso la personalità.\n');
}

// --- indici del vocabolario: schede nuove prima dei segnaposto «In preparazione» ---
for (const lang of LANGS) {
  const file = path.join(root, indexFile[lang]);
  let html = readFileSync(file, 'utf8');
  const sample = /<a class="vocabulary-category"[\s\S]*?<\/a>/.exec(html);
  if (!sample) throw new Error(`${lang}: nessuna scheda disponibile da cui copiare`);
  const assetPrefix = /src="([^"]*)\/vocabolario\//.exec(sample[0])[1];

  // La scheda della prima versione della lezione sulle caratteristiche sparisce.
  const oldCard = new RegExp(
    `\\s*<a class="vocabulary-category" href="[^"]*${escapeRegex(oldTraitPages[lang].slug)}\\.html"[\\s\\S]*?</a>`
  );
  html = html.replace(oldCard, '');

  // Le schede che ci sono gia' prendono il testo aggiornato (conteggio delle parole compreso).
  for (const lesson of Object.values(lessons)) {
    const page = lesson.pages[lang];
    const card = new RegExp(
      `(<a class="vocabulary-category" href="[^"]*${escapeRegex(page.slug)}\\.html"[\\s\\S]*?<p>)[^<]*(</p>)`
    );
    html = html.replace(card, `$1${escapeHtml(page.cardText)}$2`);
  }

  let added = 0;
  const cards = [];
  for (const lesson of Object.values(lessons)) {
    const page = lesson.pages[lang];
    if (html.includes(`${page.slug}.html"`)) continue;
    const href = lang === 'it' ? `${page.slug}.html` : `/${pagePath(lesson, lang)}`;
    cards.push(`<a class="vocabulary-category" href="${href}"><img src="${assetPrefix}/vocabolario/${lesson.hero}" width="1280" height="853" alt="${escapeAttribute(page.heroAlt)}" loading="lazy" decoding="async">
              <div class="vocabulary-category-body">
                <h2>${escapeHtml(page.name)}</h2>
                <p>${escapeHtml(page.cardText)}</p>
              </div></a>`);
    added += 1;
  }
  if (added) {
    // Prima del primo segnaposto; se non ce ne sono piu', in fondo alla griglia.
    const coming = html.indexOf('<article class="vocabulary-category coming">');
    if (coming !== -1) {
      html = html.slice(0, coming) + cards.join('\n            ') + '\n            ' + html.slice(coming);
    } else {
      // All'inizio della riga che chiude la griglia, cosi' il rientro resta quello delle altre schede.
      const close = html.lastIndexOf('</div>', html.indexOf('vocabulary-note'));
      const lineStart = html.lastIndexOf('\n', close) + 1;
      html = html.slice(0, lineStart) + cards.map((card) => `            ${card}\n`).join('') + html.slice(lineStart);
    }
  }
  if (!dryRun) writeFileSync(file, html);
  console.log(`indice ${lang}: ${added} schede aggiunte`);
}
// Le schede nuove finiscono in fondo: le rimette nell'ordine logico di sort-vocabulary-index.mjs (ORDER).
sortVocabularyIndexes({ dryRun });

// --- sitemap -------------------------------------------------------------------------
{
  const file = path.join(root, 'public/sitemap.xml');
  let xml = readFileSync(file, 'utf8');
  const esc = (t) => [...t].map((c) => (c.charCodeAt(0) < 128 ? c : `&#x${c.codePointAt(0).toString(16)};`)).join('');

  // Via le righe della vecchia lezione.
  let removed = 0;
  for (const lang of LANGS) {
    const loc = `<loc>${esc(oldUrl(lang))}</loc>`;
    const before = xml.length;
    xml = xml
      .split('\n')
      .filter((line) => !line.includes(loc))
      .join('\n');
    if (xml.length !== before) removed += 1;
  }

  let added = 0;
  for (const lesson of Object.values(lessons)) {
    for (const lang of LANGS) {
      const loc = esc(pageUrl(lesson, lang));
      if (xml.includes(loc)) continue;
      const ref = esc(kitchenUrl(lang));
      const at = xml.indexOf(ref);
      if (at === -1) throw new Error(`sitemap: manca la riga della cucina per ${lang}`);
      const lineEnd = xml.indexOf('\n', at) + 1;
      xml =
        xml.slice(0, lineEnd) + `  <url><loc>${loc}</loc><changefreq>monthly</changefreq></url>\n` + xml.slice(lineEnd);
      added += 1;
    }
  }
  if (!dryRun) writeFileSync(file, xml);
  console.log(`\nsitemap: ${added} righe aggiunte, ${removed} vecchie tolte`);
}

console.log('\nDa mettere in scripts/audit-vocabulary.mjs, dentro `routes`:\n');
for (const lesson of Object.values(lessons)) {
  console.log(`  ${lesson.id}: {`);
  console.log(`    count: ${lesson.words.length},`);
  if (lesson.kind === 'match') {
    console.log(`    tests: 0,`);
    console.log(`    match: { positive: ${matchItems(lesson).length}, negative: ${negativeItems(lesson).length} },`);
  }
  if (lesson.extraMatch) console.log(`    match: { positive: ${matchItems(lesson.extraMatch).length} },`);
  for (const l of LANGS) console.log(`    ${l}: '${pagePath(lesson, l)}',`);
  console.log('  },');
}
if (dryRun) console.log('\n(dry run: nessun file scritto)');
