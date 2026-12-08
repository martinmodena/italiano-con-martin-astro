import { existsSync, readFileSync } from 'node:fs';
import path from 'node:path';
import * as cheerio from 'cheerio';

const root = path.resolve(process.env.SITE_ROOT ?? 'dist');
const routes = {
  cucina: {
    count: 20,
    it: 'vocabolario/cucina.html',
    en: 'en/vocabulary/italian-kitchen-vocabulary.html',
    es: 'es/vocabulario/vocabulario-cocina-italiano.html',
    fr: 'fr/vocabulaire/vocabulaire-cuisine-italien.html',
    cs: 'cs/slovni-zasoba/italska-slovni-zasoba-kuchyne.html',
    pl: 'pl/slownictwo/wloskie-slownictwo-kuchnia.html',
    tr: 'tr/kelime-bilgisi/italyanca-mutfak-kelimeleri.html',
    de: 'de/wortschatz/italienischer-wortschatz-kueche.html',
    ja: 'ja/goi/italian-kitchen-vocabulary.html',
  },
  salotto: {
    count: 8,
    it: 'vocabolario/salotto.html',
    en: 'en/vocabulary/italian-living-room-vocabulary.html',
    es: 'es/vocabulario/vocabulario-del-salon-en-italiano.html',
    fr: 'fr/vocabulaire/vocabulaire-du-salon-en-italien.html',
    cs: 'cs/slovni-zasoba/italska-slovni-zasoba-obyvaci-pokoj.html',
    pl: 'pl/slownictwo/wloskie-slownictwo-salon.html',
    tr: 'tr/kelime-bilgisi/italyanca-oturma-odasi-kelimeleri.html',
    de: 'de/wortschatz/italienischer-wortschatz-wohnzimmer.html',
    ja: 'ja/goi/italian-living-room-vocabulary.html',
  },
  ufficio: {
    count: 40,
    it: 'vocabolario/ufficio.html',
    en: 'en/vocabulary/italian-office-vocabulary.html',
    es: 'es/vocabulario/vocabulario-de-la-oficina-en-italiano.html',
    fr: 'fr/vocabulaire/vocabulaire-du-bureau-en-italien.html',
    cs: 'cs/slovni-zasoba/italska-slovni-zasoba-kancelar.html',
    pl: 'pl/slownictwo/wloskie-slownictwo-biuro.html',
    tr: 'tr/kelime-bilgisi/italyanca-ofis-kelimeleri.html',
    de: 'de/wortschatz/italienischer-wortschatz-buero.html',
    ja: 'ja/goi/italian-office-vocabulary.html',
  },
  abbigliamento: {
    count: 57,
    it: 'vocabolario/abbigliamento.html',
    en: 'en/vocabulary/italian-clothing-vocabulary.html',
    es: 'es/vocabulario/vocabulario-de-la-ropa-en-italiano.html',
    fr: 'fr/vocabulaire/vocabulaire-des-vetements-en-italien.html',
    cs: 'cs/slovni-zasoba/italska-slovni-zasoba-obleceni.html',
    pl: 'pl/slownictwo/wloskie-slownictwo-ubrania.html',
    tr: 'tr/kelime-bilgisi/italyanca-giyim-kelimeleri.html',
    de: 'de/wortschatz/italienischer-wortschatz-kleidung.html',
    ja: 'ja/goi/italian-clothing-vocabulary.html',
  },
  mare: {
    count: 30,
    it: 'vocabolario/mare.html',
    en: 'en/vocabulary/italian-sea-vocabulary.html',
    es: 'es/vocabulario/vocabulario-del-mar-en-italiano.html',
    fr: 'fr/vocabulaire/vocabulaire-de-la-mer-en-italien.html',
    cs: 'cs/slovni-zasoba/italska-slovni-zasoba-more.html',
    pl: 'pl/slownictwo/wloskie-slownictwo-morze.html',
    tr: 'tr/kelime-bilgisi/italyanca-deniz-kelimeleri.html',
    de: 'de/wortschatz/italienischer-wortschatz-meer.html',
    ja: 'ja/goi/italian-sea-vocabulary.html',
  },
  animali: {
    count: 100,
    it: 'vocabolario/animali.html',
    en: 'en/vocabulary/italian-animals-vocabulary.html',
    es: 'es/vocabulario/vocabulario-de-los-animales-en-italiano.html',
    fr: 'fr/vocabulaire/vocabulaire-des-animaux-en-italien.html',
    cs: 'cs/slovni-zasoba/italska-slovni-zasoba-zvirata.html',
    pl: 'pl/slownictwo/wloskie-slownictwo-zwierzeta.html',
    tr: 'tr/kelime-bilgisi/italyanca-hayvan-kelimeleri.html',
    de: 'de/wortschatz/italienischer-wortschatz-tiere.html',
    ja: 'ja/goi/italian-animals-vocabulary.html',
  },
  // Aggettivi e verbi: niente «Riconosci la parola» (un aggettivo o un verbo non si riconosce da una
  // foto), ma due esercizi con trascinamento: una riga per ogni parola («quale animale e' cosi' / lo
  // fa?») e, per le parole con animali che chiaramente non lo sono, una riga in «non lo e'».
  // Le parole che valgono per ogni animale (verbi: nascere, dormire, mangiare, guardare; aggettivi di
  // stato: stanco, bagnato, malato) hanno la scheda ma non la riga negli esercizi.
  fisiche: {
    count: 50,
    tests: 0,
    match: { positive: 35, negative: 13 },
    it: 'vocabolario/caratteristiche-fisiche-animali.html',
    en: 'en/vocabulary/italian-animal-physical-traits-vocabulary.html',
    es: 'es/vocabulario/vocabulario-caracteristicas-fisicas-animales-en-italiano.html',
    fr: 'fr/vocabulaire/vocabulaire-caracteristiques-physiques-des-animaux-en-italien.html',
    cs: 'cs/slovni-zasoba/italska-slovni-zasoba-fyzicke-vlastnosti-zvirat.html',
    pl: 'pl/slownictwo/wloskie-slownictwo-cechy-fizyczne-zwierzat.html',
    tr: 'tr/kelime-bilgisi/italyanca-hayvan-fiziksel-ozellikleri-kelimeleri.html',
    de: 'de/wortschatz/italienischer-wortschatz-koerperliche-eigenschaften-tiere.html',
    ja: 'ja/goi/italian-animal-physical-traits-vocabulary.html',
  },
  personalita: {
    count: 62,
    tests: 0,
    match: { positive: 62, negative: 9 },
    it: 'vocabolario/personalita-animali.html',
    en: 'en/vocabulary/italian-animal-personality-vocabulary.html',
    es: 'es/vocabulario/vocabulario-personalidad-animales-en-italiano.html',
    fr: 'fr/vocabulaire/vocabulaire-personnalite-des-animaux-en-italien.html',
    cs: 'cs/slovni-zasoba/italska-slovni-zasoba-povaha-zvirat.html',
    pl: 'pl/slownictwo/wloskie-slownictwo-charakter-zwierzat.html',
    tr: 'tr/kelime-bilgisi/italyanca-hayvan-kisiligi-kelimeleri.html',
    de: 'de/wortschatz/italienischer-wortschatz-persoenlichkeit-tiere.html',
    ja: 'ja/goi/italian-animal-personality-vocabulary.html',
  },
  verbi: {
    count: 119,
    tests: 0,
    match: { positive: 82, negative: 7 },
    it: 'vocabolario/verbi-animali.html',
    en: 'en/vocabulary/italian-animal-verbs-vocabulary.html',
    es: 'es/vocabulario/vocabulario-verbos-de-animales-en-italiano.html',
    fr: 'fr/vocabulaire/vocabulaire-verbes-des-animaux-en-italien.html',
    cs: 'cs/slovni-zasoba/italska-slovni-zasoba-slovesa-zvirat.html',
    pl: 'pl/slownictwo/wloskie-slownictwo-czasowniki-zwierzat.html',
    tr: 'tr/kelime-bilgisi/italyanca-hayvan-fiilleri-kelimeleri.html',
    de: 'de/wortschatz/italienischer-wortschatz-verben-tiere.html',
    ja: 'ja/goi/italian-animal-verbs-vocabulary.html',
  },
  corpo: {
    count: 63,
    it: 'vocabolario/corpo-umano.html',
    en: 'en/vocabulary/italian-human-body-vocabulary.html',
    es: 'es/vocabulario/vocabulario-del-cuerpo-humano-en-italiano.html',
    fr: 'fr/vocabulaire/vocabulaire-du-corps-humain-en-italien.html',
    cs: 'cs/slovni-zasoba/italska-slovni-zasoba-lidske-telo.html',
    pl: 'pl/slownictwo/wloskie-slownictwo-cialo-czlowieka.html',
    tr: 'tr/kelime-bilgisi/italyanca-insan-vucudu-kelimeleri.html',
    de: 'de/wortschatz/italienischer-wortschatz-menschlicher-koerper.html',
    ja: 'ja/goi/italian-human-body-vocabulary.html',
  },
  // «I verbi del corpo»: come i verbi degli animali, ma le parole da trascinare sono parti del corpo.
  verbicorpo: {
    count: 94,
    tests: 0,
    match: { positive: 88, negative: 34 },
    it: 'vocabolario/verbi-corpo.html',
    en: 'en/vocabulary/italian-body-verbs-vocabulary.html',
    es: 'es/vocabulario/vocabulario-verbos-del-cuerpo-en-italiano.html',
    fr: 'fr/vocabulaire/vocabulaire-verbes-du-corps-en-italien.html',
    cs: 'cs/slovni-zasoba/italska-slovni-zasoba-slovesa-tela.html',
    pl: 'pl/slownictwo/wloskie-slownictwo-czasowniki-ciala.html',
    tr: 'tr/kelime-bilgisi/italyanca-vucut-fiilleri-kelimeleri.html',
    de: 'de/wortschatz/italienischer-wortschatz-verben-koerper.html',
    ja: 'ja/goi/italian-body-verbs-vocabulary.html',
  },
  // «La famiglia»: le immagini sono l'albero della famiglia Rossi (scripts/build-family-images.mjs).
  famiglia: {
    count: 34,
    it: 'vocabolario/famiglia.html',
    en: 'en/vocabulary/italian-family-vocabulary.html',
    es: 'es/vocabulario/vocabulario-de-la-familia-en-italiano.html',
    fr: 'fr/vocabulaire/vocabulaire-de-la-famille-en-italien.html',
    cs: 'cs/slovni-zasoba/italska-slovni-zasoba-rodina.html',
    pl: 'pl/slownictwo/wloskie-slownictwo-rodzina.html',
    tr: 'tr/kelime-bilgisi/italyanca-aile-kelimeleri.html',
    de: 'de/wortschatz/italienischer-wortschatz-familie.html',
    ja: 'ja/goi/italian-family-vocabulary.html',
  },
  mestieri: {
    count: 53,
    it: 'vocabolario/mestieri.html',
    en: 'en/vocabulary/italian-jobs-vocabulary.html',
    es: 'es/vocabulario/vocabulario-de-las-profesiones-en-italiano.html',
    fr: 'fr/vocabulaire/vocabulaire-des-metiers-en-italien.html',
    cs: 'cs/slovni-zasoba/italska-slovni-zasoba-povolani.html',
    pl: 'pl/slownictwo/wloskie-slownictwo-zawody.html',
    tr: 'tr/kelime-bilgisi/italyanca-meslek-kelimeleri.html',
    de: 'de/wortschatz/italienischer-wortschatz-berufe.html',
    ja: 'ja/goi/italian-jobs-vocabulary.html',
  },
  persone: {
    count: 32,
    it: 'vocabolario/persone.html',
    en: 'en/vocabulary/italian-people-vocabulary.html',
    es: 'es/vocabulario/vocabulario-de-las-personas-en-italiano.html',
    fr: 'fr/vocabulaire/vocabulaire-des-personnes-en-italien.html',
    cs: 'cs/slovni-zasoba/italska-slovni-zasoba-lide.html',
    pl: 'pl/slownictwo/wloskie-slownictwo-ludzie.html',
    tr: 'tr/kelime-bilgisi/italyanca-insanlar-kelimeleri.html',
    de: 'de/wortschatz/italienischer-wortschatz-menschen.html',
    ja: 'ja/goi/italian-people-vocabulary.html',
  },
  // «I verbi delle relazioni»: esercizio al contrario (una foto per riga, i verbi nella barra), senza negazione.
  relazioni: {
    count: 47,
    tests: 0,
    match: { positive: 47 },
    it: 'vocabolario/verbi-relazioni.html',
    en: 'en/vocabulary/italian-relationship-verbs-vocabulary.html',
    es: 'es/vocabulario/vocabulario-verbos-de-las-relaciones-en-italiano.html',
    fr: 'fr/vocabulaire/vocabulaire-verbes-des-relations-en-italien.html',
    cs: 'cs/slovni-zasoba/italska-slovni-zasoba-slovesa-vztahu.html',
    pl: 'pl/slownictwo/wloskie-slownictwo-czasowniki-relacji.html',
    tr: 'tr/kelime-bilgisi/italyanca-iliski-fiilleri-kelimeleri.html',
    de: 'de/wortschatz/italienischer-wortschatz-verben-beziehungen.html',
    ja: 'ja/goi/italian-relationship-verbs-vocabulary.html',
  },
  // «Le onomatopee e i suoni» (2026-12-08): come il bar, con i gruppi.
  onomatopee: {
    count: 44,
    it: 'vocabolario/onomatopee.html',
    en: 'en/vocabulary/italian-onomatopoeia-and-sounds.html',
    es: 'es/vocabulario/onomatopeyas-y-sonidos-en-italiano.html',
    fr: 'fr/vocabulaire/onomatopees-et-sons-en-italien.html',
    cs: 'cs/slovni-zasoba/italska-slovni-zasoba-citoslovce-a-zvuky.html',
    pl: 'pl/slownictwo/wloskie-slownictwo-onomatopeje-i-dzwieki.html',
    tr: 'tr/kelime-bilgisi/italyanca-yansima-sozcukler-ve-sesler.html',
    de: 'de/wortschatz/italienischer-wortschatz-lautmalerei-und-gerausche.html',
    ja: 'ja/goi/italian-onomatopoeia-vocabulary.html',
  },
  // «Al bar e al ristorante» (2026-12-08): come il tempo libero.
  'bar-ristorante': {
    count: 28,
    it: 'vocabolario/bar-ristorante.html',
    en: 'en/vocabulary/italian-cafe-and-restaurant-vocabulary.html',
    es: 'es/vocabulario/vocabulario-del-bar-y-el-restaurante-en-italiano.html',
    fr: 'fr/vocabulaire/vocabulaire-du-cafe-et-du-restaurant-en-italien.html',
    cs: 'cs/slovni-zasoba/italska-slovni-zasoba-kavarna-a-restaurace.html',
    pl: 'pl/slownictwo/wloskie-slownictwo-kawiarnia-i-restauracja.html',
    tr: 'tr/kelime-bilgisi/italyanca-kafe-ve-restoran-kelimeleri.html',
    de: 'de/wortschatz/italienischer-wortschatz-bar-und-restaurant.html',
    ja: 'ja/goi/italian-cafe-and-restaurant-vocabulary.html',
  },
  // «Il tempo libero» (2026-11-05): come il telefono.
  'tempo-libero': {
    count: 29,
    it: 'vocabolario/tempo-libero.html',
    en: 'en/vocabulary/italian-free-time-vocabulary.html',
    es: 'es/vocabulario/vocabulario-del-tiempo-libre-en-italiano.html',
    fr: 'fr/vocabulaire/vocabulaire-des-loisirs-en-italien.html',
    cs: 'cs/slovni-zasoba/italska-slovni-zasoba-volny-cas.html',
    pl: 'pl/slownictwo/wloskie-slownictwo-czas-wolny.html',
    tr: 'tr/kelime-bilgisi/italyanca-bos-zaman-kelimeleri.html',
    de: 'de/wortschatz/italienischer-wortschatz-freizeit.html',
    ja: 'ja/goi/italian-free-time-vocabulary.html',
  },
  // «Il telefono e internet» (2026-11-03): come gli acquisti.
  'telefono-internet': {
    count: 24,
    it: 'vocabolario/telefono-internet.html',
    en: 'en/vocabulary/italian-phone-and-internet-vocabulary.html',
    es: 'es/vocabulario/vocabulario-del-telefono-e-internet-en-italiano.html',
    fr: 'fr/vocabulaire/vocabulaire-du-telephone-et-internet-en-italien.html',
    cs: 'cs/slovni-zasoba/italska-slovni-zasoba-telefon-a-internet.html',
    pl: 'pl/slownictwo/wloskie-slownictwo-telefon-i-internet.html',
    tr: 'tr/kelime-bilgisi/italyanca-telefon-ve-internet-kelimeleri.html',
    de: 'de/wortschatz/italienischer-wortschatz-telefon-und-internet.html',
    ja: 'ja/goi/italian-phone-and-internet-vocabulary.html',
  },
  // «Fare acquisti: soldi e negozi» (2026-11-03): come i viaggi.
  acquisti: {
    count: 30,
    it: 'vocabolario/acquisti.html',
    en: 'en/vocabulary/italian-shopping-vocabulary.html',
    es: 'es/vocabulario/vocabulario-de-las-compras-en-italiano.html',
    fr: 'fr/vocabulaire/vocabulaire-des-achats-en-italien.html',
    cs: 'cs/slovni-zasoba/italska-slovni-zasoba-nakupovani.html',
    pl: 'pl/slownictwo/wloskie-slownictwo-zakupy.html',
    tr: 'tr/kelime-bilgisi/italyanca-alisveris-kelimeleri.html',
    de: 'de/wortschatz/italienischer-wortschatz-einkaufen.html',
    ja: 'ja/goi/italian-shopping-vocabulary.html',
  },
  // «In viaggio» (2026-11-02): come la salute.
  viaggi: {
    count: 34,
    it: 'vocabolario/viaggi.html',
    en: 'en/vocabulary/italian-travel-vocabulary.html',
    es: 'es/vocabulario/vocabulario-de-viajes-en-italiano.html',
    fr: 'fr/vocabulaire/vocabulaire-du-voyage-en-italien.html',
    cs: 'cs/slovni-zasoba/italska-slovni-zasoba-cestovani.html',
    pl: 'pl/slownictwo/wloskie-slownictwo-podroze.html',
    tr: 'tr/kelime-bilgisi/italyanca-seyahat-kelimeleri.html',
    de: 'de/wortschatz/italienischer-wortschatz-reisen.html',
    ja: 'ja/goi/italian-travel-vocabulary.html',
  },
  // «Dal medico e in farmacia» (2026-11-02): come la citta'.
  salute: {
    count: 34,
    it: 'vocabolario/salute.html',
    en: 'en/vocabulary/italian-health-vocabulary.html',
    es: 'es/vocabulario/vocabulario-de-la-salud-en-italiano.html',
    fr: 'fr/vocabulaire/vocabulaire-de-la-sante-en-italien.html',
    cs: 'cs/slovni-zasoba/italska-slovni-zasoba-zdravi.html',
    pl: 'pl/slownictwo/wloskie-slownictwo-zdrowie.html',
    tr: 'tr/kelime-bilgisi/italyanca-saglik-kelimeleri.html',
    de: 'de/wortschatz/italienischer-wortschatz-gesundheit.html',
    ja: 'ja/goi/italian-health-vocabulary.html',
  },
  // «Ho fame, ho sonno» (2026-11-02): come il luogo, con l'esercizio da trascinare «Che cosa ha?».
  sensazioni: {
    count: 20,
    match: { positive: 8 },
    it: 'vocabolario/ho-fame-ho-sonno.html',
    en: 'en/vocabulary/italian-expressions-with-avere-hungry-cold.html',
    es: 'es/vocabulario/expresiones-con-avere-tener-hambre-en-italiano.html',
    fr: 'fr/vocabulaire/expressions-avec-avere-avoir-faim-en-italien.html',
    cs: 'cs/slovni-zasoba/italska-slovni-zasoba-mam-hlad.html',
    pl: 'pl/slownictwo/wloskie-slownictwo-jestem-glodny.html',
    tr: 'tr/kelime-bilgisi/italyanca-ac-ve-uykulu-olmak.html',
    de: 'de/wortschatz/italienischer-wortschatz-hunger-und-durst.html',
    ja: 'ja/goi/italian-expressions-with-avere-vocabulary.html',
  },
  // «Dov'e' il gatto?» (2026-11-02): come i colori, con l'esercizio da trascinare «Dov'e' il gattino?».
  luogo: {
    count: 22,
    match: { positive: 8 },
    it: 'vocabolario/dove-si-trova.html',
    en: 'en/vocabulary/italian-prepositions-of-place-vocabulary.html',
    es: 'es/vocabulario/preposiciones-de-lugar-en-italiano.html',
    fr: 'fr/vocabulaire/les-prepositions-de-lieu-en-italien.html',
    cs: 'cs/slovni-zasoba/italska-slovni-zasoba-urceni-mista.html',
    pl: 'pl/slownictwo/wloskie-slownictwo-okreslenia-miejsca.html',
    tr: 'tr/kelime-bilgisi/italyanca-yer-bildiren-kelimeler.html',
    de: 'de/wortschatz/italienischer-wortschatz-ortsangaben.html',
    ja: 'ja/goi/italian-prepositions-of-place-vocabulary.html',
  },
  // «I colori e le forme»: «Riconosci la parola» piu' l'esercizio da trascinare «Descrivi l'animale».
  colori: {
    count: 30,
    match: { positive: 12 },
    it: 'vocabolario/colori-forme.html',
    en: 'en/vocabulary/italian-colors-and-shapes-vocabulary.html',
    es: 'es/vocabulario/vocabulario-de-los-colores-y-las-formas-en-italiano.html',
    fr: 'fr/vocabulaire/vocabulaire-des-couleurs-et-des-formes-en-italien.html',
    cs: 'cs/slovni-zasoba/italska-slovni-zasoba-barvy-a-tvary.html',
    pl: 'pl/slownictwo/wloskie-slownictwo-kolory-i-ksztalty.html',
    tr: 'tr/kelime-bilgisi/italyanca-renkler-ve-sekiller-kelimeleri.html',
    de: 'de/wortschatz/italienischer-wortschatz-farben-und-formen.html',
    ja: 'ja/goi/italian-colors-and-shapes-vocabulary.html',
  },
  tempo: {
    count: 34,
    it: 'vocabolario/tempo-stagioni.html',
    en: 'en/vocabulary/italian-weather-and-seasons-vocabulary.html',
    es: 'es/vocabulario/vocabulario-del-tiempo-y-las-estaciones-en-italiano.html',
    fr: 'fr/vocabulaire/vocabulaire-de-la-meteo-et-des-saisons-en-italien.html',
    cs: 'cs/slovni-zasoba/italska-slovni-zasoba-pocasi-a-rocni-obdobi.html',
    pl: 'pl/slownictwo/wloskie-slownictwo-pogoda-i-pory-roku.html',
    tr: 'tr/kelime-bilgisi/italyanca-hava-durumu-ve-mevsimler-kelimeleri.html',
    de: 'de/wortschatz/italienischer-wortschatz-wetter-und-jahreszeiten.html',
    ja: 'ja/goi/italian-weather-and-seasons-vocabulary.html',
  },
  casa: {
    count: 43,
    it: 'vocabolario/casa.html',
    en: 'en/vocabulary/italian-house-vocabulary.html',
    es: 'es/vocabulario/vocabulario-de-la-casa-en-italiano.html',
    fr: 'fr/vocabulaire/vocabulaire-de-la-maison-en-italien.html',
    cs: 'cs/slovni-zasoba/italska-slovni-zasoba-dum.html',
    pl: 'pl/slownictwo/wloskie-slownictwo-dom.html',
    tr: 'tr/kelime-bilgisi/italyanca-ev-kelimeleri.html',
    de: 'de/wortschatz/italienischer-wortschatz-haus.html',
    ja: 'ja/goi/italian-house-vocabulary.html',
  },
  'verbi-casa': {
    count: 49,
    tests: 0,
    match: { positive: 49 },
    it: 'vocabolario/verbi-casa.html',
    en: 'en/vocabulary/italian-household-verbs-vocabulary.html',
    es: 'es/vocabulario/vocabulario-verbos-de-la-casa-en-italiano.html',
    fr: 'fr/vocabulaire/vocabulaire-verbes-de-la-maison-en-italien.html',
    cs: 'cs/slovni-zasoba/italska-slovni-zasoba-slovesa-domova.html',
    pl: 'pl/slownictwo/wloskie-slownictwo-czasowniki-domowe.html',
    tr: 'tr/kelime-bilgisi/italyanca-ev-fiilleri-kelimeleri.html',
    de: 'de/wortschatz/italienischer-wortschatz-verben-haushalt.html',
    ja: 'ja/goi/italian-household-verbs-vocabulary.html',
  },
  citta: {
    count: 46,
    it: 'vocabolario/citta.html',
    en: 'en/vocabulary/italian-city-vocabulary.html',
    es: 'es/vocabulario/vocabulario-de-la-ciudad-en-italiano.html',
    fr: 'fr/vocabulaire/vocabulaire-de-la-ville-en-italien.html',
    cs: 'cs/slovni-zasoba/italska-slovni-zasoba-mesto.html',
    pl: 'pl/slownictwo/wloskie-slownictwo-miasto.html',
    tr: 'tr/kelime-bilgisi/italyanca-sehir-kelimeleri.html',
    de: 'de/wortschatz/italienischer-wortschatz-stadt.html',
    ja: 'ja/goi/italian-city-vocabulary.html',
  },
  montagna: {
    count: 37,
    it: 'vocabolario/montagna.html',
    en: 'en/vocabulary/italian-mountain-vocabulary.html',
    es: 'es/vocabulario/vocabulario-de-la-montana-en-italiano.html',
    fr: 'fr/vocabulaire/vocabulaire-de-la-montagne-en-italien.html',
    cs: 'cs/slovni-zasoba/italska-slovni-zasoba-hory.html',
    pl: 'pl/slownictwo/wloskie-slownictwo-gory.html',
    tr: 'tr/kelime-bilgisi/italyanca-dag-kelimeleri.html',
    de: 'de/wortschatz/italienischer-wortschatz-berge.html',
    ja: 'ja/goi/italian-mountain-vocabulary.html',
  },
  // «I verbi degli acquisti» (2026-11-03): come i verbi del viaggio.
  'verbi-acquisti': {
    count: 23,
    tests: 0,
    match: { positive: 23 },
    it: 'vocabolario/verbi-acquisti.html',
    en: 'en/vocabulary/italian-shopping-verbs-vocabulary.html',
    es: 'es/vocabulario/vocabulario-verbos-de-las-compras-en-italiano.html',
    fr: 'fr/vocabulaire/vocabulaire-verbes-des-achats-en-italien.html',
    cs: 'cs/slovni-zasoba/italska-slovni-zasoba-slovesa-nakupovani.html',
    pl: 'pl/slownictwo/wloskie-slownictwo-czasowniki-zakupow.html',
    tr: 'tr/kelime-bilgisi/italyanca-alisveris-fiilleri-kelimeleri.html',
    de: 'de/wortschatz/italienischer-wortschatz-verben-einkaufen.html',
    ja: 'ja/goi/italian-shopping-verbs-vocabulary.html',
  },
  // «I verbi del viaggio» (2026-11-03): come i verbi della citta'.
  'verbi-viaggio': {
    count: 25,
    tests: 0,
    match: { positive: 25 },
    it: 'vocabolario/verbi-viaggio.html',
    en: 'en/vocabulary/italian-travel-verbs-vocabulary.html',
    es: 'es/vocabulario/vocabulario-verbos-del-viaje-en-italiano.html',
    fr: 'fr/vocabulaire/vocabulaire-verbes-du-voyage-en-italien.html',
    cs: 'cs/slovni-zasoba/italska-slovni-zasoba-slovesa-cestovani.html',
    pl: 'pl/slownictwo/wloskie-slownictwo-czasowniki-podrozy.html',
    tr: 'tr/kelime-bilgisi/italyanca-seyahat-fiilleri-kelimeleri.html',
    de: 'de/wortschatz/italienischer-wortschatz-verben-reisen.html',
    ja: 'ja/goi/italian-travel-verbs-vocabulary.html',
  },
  'verbi-citta': {
    count: 40,
    tests: 0,
    match: { positive: 40 },
    it: 'vocabolario/verbi-citta.html',
    en: 'en/vocabulary/italian-city-verbs-vocabulary.html',
    es: 'es/vocabulario/vocabulario-verbos-de-la-ciudad-en-italiano.html',
    fr: 'fr/vocabulaire/vocabulaire-verbes-de-la-ville-en-italien.html',
    cs: 'cs/slovni-zasoba/italska-slovni-zasoba-slovesa-mesta.html',
    pl: 'pl/slownictwo/wloskie-slownictwo-czasowniki-miasta.html',
    tr: 'tr/kelime-bilgisi/italyanca-sehir-fiilleri-kelimeleri.html',
    de: 'de/wortschatz/italienischer-wortschatz-verben-stadt.html',
    ja: 'ja/goi/italian-city-verbs-vocabulary.html',
  },
  emozioni: {
    count: 34,
    it: 'vocabolario/emozioni.html',
    en: 'en/vocabulary/italian-emotions-vocabulary.html',
    es: 'es/vocabulario/vocabulario-de-las-emociones-en-italiano.html',
    fr: 'fr/vocabulaire/vocabulaire-des-emotions-en-italien.html',
    cs: 'cs/slovni-zasoba/italska-slovni-zasoba-emoce.html',
    pl: 'pl/slownictwo/wloskie-slownictwo-emocje.html',
    tr: 'tr/kelime-bilgisi/italyanca-duygular-kelimeleri.html',
    de: 'de/wortschatz/italienischer-wortschatz-gefuehle.html',
    ja: 'ja/goi/italian-emotions-vocabulary.html',
  },
  scuola: {
    count: 43,
    it: 'vocabolario/scuola.html',
    en: 'en/vocabulary/italian-school-vocabulary.html',
    es: 'es/vocabulario/vocabulario-de-la-escuela-en-italiano.html',
    fr: 'fr/vocabulaire/vocabulaire-de-l-ecole-en-italien.html',
    cs: 'cs/slovni-zasoba/italska-slovni-zasoba-skola.html',
    pl: 'pl/slownictwo/wloskie-slownictwo-szkola.html',
    tr: 'tr/kelime-bilgisi/italyanca-okul-kelimeleri.html',
    de: 'de/wortschatz/italienischer-wortschatz-schule.html',
    ja: 'ja/goi/italian-school-vocabulary.html',
  },
  'verbi-scuola': {
    count: 36,
    tests: 0,
    match: { positive: 36 },
    it: 'vocabolario/verbi-scuola.html',
    en: 'en/vocabulary/italian-school-verbs-vocabulary.html',
    es: 'es/vocabulario/vocabulario-verbos-de-la-escuela-en-italiano.html',
    fr: 'fr/vocabulaire/vocabulaire-verbes-de-l-ecole-en-italien.html',
    cs: 'cs/slovni-zasoba/italska-slovni-zasoba-slovesa-skoly.html',
    pl: 'pl/slownictwo/wloskie-slownictwo-czasowniki-szkoly.html',
    tr: 'tr/kelime-bilgisi/italyanca-okul-fiilleri-kelimeleri.html',
    de: 'de/wortschatz/italienischer-wortschatz-verben-schule.html',
    ja: 'ja/goi/italian-school-verbs-vocabulary.html',
  },
  'verbi-ufficio': {
    count: 34,
    tests: 0,
    match: { positive: 34 },
    it: 'vocabolario/verbi-ufficio.html',
    en: 'en/vocabulary/italian-office-verbs-vocabulary.html',
    es: 'es/vocabulario/vocabulario-verbos-de-la-oficina-en-italiano.html',
    fr: 'fr/vocabulaire/vocabulaire-verbes-du-bureau-en-italien.html',
    cs: 'cs/slovni-zasoba/italska-slovni-zasoba-slovesa-kancelare.html',
    pl: 'pl/slownictwo/wloskie-slownictwo-czasowniki-biura.html',
    tr: 'tr/kelime-bilgisi/italyanca-ofis-fiilleri-kelimeleri.html',
    de: 'de/wortschatz/italienischer-wortschatz-verben-buero.html',
    ja: 'ja/goi/italian-office-verbs-vocabulary.html',
  },
  'verbi-montagna': {
    count: 34,
    tests: 0,
    match: { positive: 34 },
    it: 'vocabolario/verbi-montagna.html',
    en: 'en/vocabulary/italian-mountain-verbs-vocabulary.html',
    es: 'es/vocabulario/vocabulario-verbos-de-la-montana-en-italiano.html',
    fr: 'fr/vocabulaire/vocabulaire-verbes-de-la-montagne-en-italien.html',
    cs: 'cs/slovni-zasoba/italska-slovni-zasoba-slovesa-hor.html',
    pl: 'pl/slownictwo/wloskie-slownictwo-czasowniki-gor.html',
    tr: 'tr/kelime-bilgisi/italyanca-dag-fiilleri-kelimeleri.html',
    de: 'de/wortschatz/italienischer-wortschatz-verben-berge.html',
    ja: 'ja/goi/italian-mountain-verbs-vocabulary.html',
  },
  sport: {
    count: 45,
    it: 'vocabolario/sport.html',
    en: 'en/vocabulary/italian-sports-vocabulary.html',
    es: 'es/vocabulario/vocabulario-del-deporte-en-italiano.html',
    fr: 'fr/vocabulaire/vocabulaire-du-sport-en-italien.html',
    cs: 'cs/slovni-zasoba/italska-slovni-zasoba-sport.html',
    pl: 'pl/slownictwo/wloskie-slownictwo-sport.html',
    tr: 'tr/kelime-bilgisi/italyanca-spor-kelimeleri.html',
    de: 'de/wortschatz/italienischer-wortschatz-sport.html',
    ja: 'ja/goi/italian-sports-vocabulary.html',
  },
  'verbi-sport': {
    count: 37,
    tests: 0,
    match: { positive: 37 },
    it: 'vocabolario/verbi-sport.html',
    en: 'en/vocabulary/italian-sports-verbs-vocabulary.html',
    es: 'es/vocabulario/vocabulario-verbos-del-deporte-en-italiano.html',
    fr: 'fr/vocabulaire/vocabulaire-verbes-du-sport-en-italien.html',
    cs: 'cs/slovni-zasoba/italska-slovni-zasoba-slovesa-sportu.html',
    pl: 'pl/slownictwo/wloskie-slownictwo-czasowniki-sportowe.html',
    tr: 'tr/kelime-bilgisi/italyanca-spor-fiilleri-kelimeleri.html',
    de: 'de/wortschatz/italienischer-wortschatz-verben-sport.html',
    ja: 'ja/goi/italian-sports-verbs-vocabulary.html',
  },
  'verbi-mare': {
    count: 30,
    tests: 0,
    match: { positive: 30 },
    it: 'vocabolario/verbi-mare.html',
    en: 'en/vocabulary/italian-sea-verbs-vocabulary.html',
    es: 'es/vocabulario/vocabulario-verbos-del-mar-en-italiano.html',
    fr: 'fr/vocabulaire/vocabulaire-verbes-de-la-mer-en-italien.html',
    cs: 'cs/slovni-zasoba/italska-slovni-zasoba-slovesa-more.html',
    pl: 'pl/slownictwo/wloskie-slownictwo-czasowniki-morza.html',
    tr: 'tr/kelime-bilgisi/italyanca-deniz-fiilleri-kelimeleri.html',
    de: 'de/wortschatz/italienischer-wortschatz-verben-meer.html',
    ja: 'ja/goi/italian-sea-verbs-vocabulary.html',
  },
  // «I verbi riflessivi di tutti i giorni» (2026-11-12): come i verbi di influenza.
  'verbi-riflessivi': {
    count: 41,
    tests: 0,
    match: { positive: 41 },
    it: 'vocabolario/verbi-riflessivi.html',
    en: 'en/vocabulary/italian-reflexive-verbs-vocabulary.html',
    es: 'es/vocabulario/vocabulario-verbos-reflexivos-en-italiano.html',
    fr: 'fr/vocabulaire/vocabulaire-verbes-pronominaux-en-italien.html',
    cs: 'cs/slovni-zasoba/italska-slovni-zasoba-zvratna-slovesa.html',
    pl: 'pl/slownictwo/wloskie-slownictwo-czasowniki-zwrotne.html',
    tr: 'tr/kelime-bilgisi/italyanca-donuslu-fiiller-kelimeleri.html',
    de: 'de/wortschatz/italienischer-wortschatz-reflexive-verben.html',
    ja: 'ja/goi/italian-reflexive-verbs-vocabulary.html',
  },
  // «I verbi della mente e della parola» (2026-11-05): come i verbi degli acquisti.
  'verbi-mente-parola': {
    count: 27,
    tests: 0,
    match: { positive: 27 },
    it: 'vocabolario/verbi-mente-parola.html',
    en: 'en/vocabulary/italian-mind-and-speech-verbs-vocabulary.html',
    es: 'es/vocabulario/vocabulario-verbos-de-la-mente-y-la-palabra-en-italiano.html',
    fr: 'fr/vocabulaire/vocabulaire-verbes-de-la-pensee-et-de-la-parole-en-italien.html',
    cs: 'cs/slovni-zasoba/italska-slovni-zasoba-slovesa-mysleni-a-reci.html',
    pl: 'pl/slownictwo/wloskie-slownictwo-czasowniki-myslenia-i-mowy.html',
    tr: 'tr/kelime-bilgisi/italyanca-dusunme-ve-konusma-fiilleri-kelimeleri.html',
    de: 'de/wortschatz/italienischer-wortschatz-verben-denken-und-sprechen.html',
    ja: 'ja/goi/italian-mind-and-speech-verbs-vocabulary.html',
  },
  'verbi-influenza': {
    count: 35,
    tests: 0,
    match: { positive: 35 },
    it: 'vocabolario/verbi-influenza.html',
    en: 'en/vocabulary/italian-influence-verbs-vocabulary.html',
    es: 'es/vocabulario/vocabulario-verbos-de-influencia-en-italiano.html',
    fr: 'fr/vocabulaire/vocabulaire-verbes-d-influence-en-italien.html',
    cs: 'cs/slovni-zasoba/italska-slovni-zasoba-slovesa-vlivu.html',
    pl: 'pl/slownictwo/wloskie-slownictwo-czasowniki-wplywu.html',
    tr: 'tr/kelime-bilgisi/italyanca-etki-fiilleri-kelimeleri.html',
    de: 'de/wortschatz/italienischer-wortschatz-verben-einfluss.html',
    ja: 'ja/goi/italian-influence-verbs-vocabulary.html',
  },
  cibo: {
    count: 72,
    it: 'vocabolario/cibo.html',
    en: 'en/vocabulary/italian-food-vocabulary.html',
    es: 'es/vocabulario/vocabulario-de-la-comida-en-italiano.html',
    fr: 'fr/vocabulaire/vocabulaire-de-la-nourriture-en-italien.html',
    cs: 'cs/slovni-zasoba/italska-slovni-zasoba-jidlo.html',
    pl: 'pl/slownictwo/wloskie-slownictwo-jedzenie.html',
    tr: 'tr/kelime-bilgisi/italyanca-yemek-kelimeleri.html',
    de: 'de/wortschatz/italienischer-wortschatz-essen.html',
    ja: 'ja/goi/italian-food-vocabulary.html',
  },
};

const errors = [];
let pages = 0;

/** Gli esercizi con trascinamento: righe, risposte giuste presenti in barra, testi di servizio. */
function checkMatchExercises($, relative, expected, errors) {
  for (const [mode, rowCount] of Object.entries(expected)) {
    const section = $(`.match-section[data-match="${mode}"]`);
    if (section.length !== 1) {
      errors.push(`${relative}: expected one ${mode} match section, found ${section.length}`);
      continue;
    }
    const rows = section.find('.match-row');
    if (rows.length !== rowCount) errors.push(`${relative}: ${rows.length} ${mode} match rows, expected ${rowCount}`);
    if (Number(section.attr('data-total')) !== rowCount)
      errors.push(`${relative}: ${mode} data-total is not ${rowCount}`);
    for (const attr of ['data-msg-progress', 'data-msg-correct', 'data-msg-wrong', 'data-msg-complete'])
      if (!section.attr(attr)) errors.push(`${relative}: ${mode} section without ${attr}`);
    section.find('.match-set').each((_, set) => {
      const bank = new Set(
        $(set)
          .find('.match-chip')
          .map((__, chip) => $(chip).attr('data-animal'))
          .get()
      );
      $(set)
        .find('.match-row')
        .each((__, row) => {
          const key = $(row).attr('data-key');
          let ok = [];
          try {
            ok = JSON.parse($(row).attr('data-ok') || '[]');
          } catch {
            errors.push(`${relative}: ${mode} row ${key} has invalid data-ok`);
          }
          if (!ok.length) errors.push(`${relative}: ${mode} row ${key} has no correct answer`);
          if (ok.length >= bank.size)
            errors.push(`${relative}: ${mode} row ${key} has no wrong chip in its tray, everything would be correct`);
          if (ok.some((a) => !bank.has(a)))
            errors.push(`${relative}: ${mode} row ${key} expects a chip that is not in its tray`);
          if (!ok.includes($(row).attr('data-hint'))) errors.push(`${relative}: ${mode} row ${key} has a wrong hint`);
        });
    });
  }
}
for (const config of Object.values(routes)) {
  for (const [language, relative] of Object.entries(config)) {
    if (['count', 'tests', 'match'].includes(language)) continue;
    const file = path.join(root, relative);
    if (!existsSync(file)) {
      errors.push(`Missing ${relative}`);
      continue;
    }
    pages += 1;
    const $ = cheerio.load(readFileSync(file, 'utf8'));
    const checks = [
      ['word cards', $('.word-card').length],
      ['word tests', $('.word-test').length, config.tests ?? config.count],
      ['translation exercises', $('.translation-exercise').length],
    ];
    for (const [label, actual, expectedOverride] of checks) {
      if (label === 'translation exercises') {
        if (actual < 1) errors.push(`${relative}: no translation exercises found`);
      } else if (actual !== (expectedOverride ?? config.count)) {
        errors.push(`${relative}: ${actual} ${label}, expected ${expectedOverride ?? config.count}`);
      }
    }
    $('.word-card').each((index, card) => {
      if ($(card).find('.word-examples li').length !== 3)
        errors.push(`${relative}: card ${index + 1} does not have three examples`);
    });
    if (config.match) checkMatchExercises($, relative, config.match, errors);
    if ($('.word-test-actions,.word-test-solution').length) errors.push(`${relative}: old answer buttons found`);
    if ($('.translation-free-section #word-progress').length)
      errors.push(`${relative}: translations incorrectly affect progress`);
    const vocabularyNav = $('.site-header nav a').filter((_, link) =>
      /\/vocabolario\/$|\/vocabulary\/$|\/vocabulario\/$|\/vocabulaire\/$|\/slovni-zasoba\/$|\/slownictwo\/$|\/kelime-bilgisi\/$|\/wortschatz\/$|\/goi\/$/.test(
        $(link).attr('href') || ''
      )
    );
    if (vocabularyNav.length !== 1)
      errors.push(`${relative}: expected one vocabulary navigation link, found ${vocabularyNav.length}`);
    const vocabularyFooterLinks = $('footer a').filter((_, link) =>
      /^(\.\/|.*\/(vocabolario|vocabulary|vocabulario|vocabulaire|slovni-zasoba|slownictwo|kelime-bilgisi|wortschatz|goi)\/)$/i.test(
        $(link).attr('href') || ''
      )
    );
    if (vocabularyFooterLinks.length !== 1)
      errors.push(`${relative}: expected one vocabulary footer link, found ${vocabularyFooterLinks.length}`);
  }
}

const index = readFileSync(path.join(root, 'vocabolario', 'index.html'), 'utf8');
for (const lesson of [
  'cucina',
  'salotto',
  'ufficio',
  'abbigliamento',
  'cibo',
  'mare',
  'animali',
  'caratteristiche-fisiche-animali',
  'personalita-animali',
  'verbi-animali',
  'corpo-umano',
  'verbi-corpo',
  'famiglia',
  'mestieri',
  'persone',
  'verbi-relazioni',
  'colori-forme',
  'dove-si-trova',
  'ho-fame-ho-sonno',
  'salute',
  'tempo-stagioni',
  'casa',
  'verbi-casa',
  'citta',
  'montagna',
  'verbi-citta',
  'viaggi',
  'verbi-viaggio',
  'acquisti',
  'verbi-acquisti',
  'telefono-internet',
  'tempo-libero',
  'bar-ristorante',
  'onomatopee',
  'emozioni',
  'scuola',
  'verbi-scuola',
  'verbi-ufficio',
  'verbi-montagna',
  'sport',
  'verbi-sport',
  'verbi-mare',
  'verbi-influenza',
  'verbi-mente-parola',
  'verbi-riflessivi',
])
  if (!index.includes(`href="${lesson}.html"`)) errors.push(`Italian vocabulary index does not link ${lesson}`);

if (errors.length) {
  console.error(errors.join('\n'));
  process.exit(1);
}
console.log(`Vocabulary audit passed: ${pages} localized lesson pages checked.`);
