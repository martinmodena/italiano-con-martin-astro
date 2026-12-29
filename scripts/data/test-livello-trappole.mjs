// Domande del test di livello scritte per chi parla una certa lingua (2026-12-29).
// In quella lingua prendono il posto della versione «a» della prova con lo stesso id:
// così chi fa il test per la prima volta le incontra sempre. La prima opzione è quella giusta.
// La spiegazione sta in test-livello-i18n/<lingua>.mjs sotto lo stesso id.
const POOL = {
  macchinapaolo: ['a1-5a', 'frase', 'possessivi', 'Di chi è quest’auto? È ___.', ['la macchina di Paolo', 'Paolo’s macchina', 'la Paolo macchina', 'di Paolo la macchina']],
  studioda: ['a2-5a', 'frase', 'presente', '— Da quanto tempo studi l’italiano? — ___ l’italiano da due anni.', ['Studio', 'Ho studiato', 'Sono studiando', 'Sono stato studiando']],
  attualmente: ['a2-6a', 'situazione', 'falsiamici', 'Un collega ti dice: «Attualmente lavoro a Torino». Che cosa vuol dire?', ['In questo periodo lavora a Torino', 'In realtà lavora a Torino', 'Prima lavorava a Torino', 'Forse lavorerà a Torino']],
  concui: ['b1-3a', 'frase', 'relativi', 'Ti presento la ragazza ___.', ['con cui lavoro', 'che lavoro con', 'chi lavoro con', 'con che lavoro']],
  vogliochetu: ['b2-1a', 'frase', 'congiuntivo', '___ con me alla festa.', ['Voglio che tu venga', 'Voglio te venire', 'Ti voglio venire', 'Voglio tu venire']],
  seavevo: ['b2-2a', 'frase', 'ipotetico', 'Se ___ più tempo, imparerei a suonare il pianoforte.', ['avessi', 'avevo', 'avrei', 'ho avuto']],
  stanco: ['a1-1a', 'frase', 'essere', 'Oggi ho lavorato dieci ore: ___ molto stanco.', ['sono', 'sto', 'ho', 'faccio']],
  vedoamici: ['a1-4a', 'frase', 'preposizioni', 'Sabato vedo ___.', ['i miei amici', 'ai miei amici', 'a miei amici', 'miei amici']],
  sonostato: ['a2-1a', 'frase', 'passato', 'Ieri Paolo ___ a casa tutto il giorno.', ['è stato', 'ha stato', 'è avuto', 'ha essere']],
  staper: ['a2-5a', 'frase', 'gerundio', 'Attento! Il vaso ___!', ['sta per cadere', 'va a cadere', 'va cadere', 'sta a cadere']],
  salgo: ['a2-6a', 'situazione', 'falsiamici', 'Sei a casa, al terzo piano. Un amico ti scrive: «Sto salendo». Che cosa vuol dire?', ['Viene su da te', 'Esce di casa sua', 'Va via', 'Finisce di lavorare']],
  squisita: ['a2-6a', 'situazione', 'falsiamici', 'Un’amica assaggia la tua torta e dice: «È squisita!». Che cosa pensa?', ['È buonissima', 'È strana', 'È troppo dolce', 'È secca']],
  cantina: ['a2-6a', 'situazione', 'falsiamici', 'Tua zia dice: «La bicicletta è in cantina». Dove devi andare?', ['Sotto la casa', 'Alla mensa', 'In cucina', 'In giardino']],
  caldo: ['a2-6a', 'situazione', 'falsiamici', 'Il cameriere ti porta un tè e dice: «Attenzione, è molto caldo!». Che cosa vuol dire?', ['Ti puoi bruciare', 'È freddo', 'È senza zucchero', 'È molto forte']],
  firma: ['a2-6a', 'situazione', 'falsiamici', 'Ti dicono: «Sul contratto manca la firma». Che cosa devi fare?', ['Scrivere il mio nome in fondo', 'Scrivere il nome della ditta', 'Aggiungere la data di oggi', 'Mandare i soldi']],
  nofame: ['a2-6a', 'frase', 'conversazione', '— Non hai fame? — ___, non ho fame, grazie.', ['No', 'Sì', 'Certo', 'Ecco']],
  ci: ['b1-2a', 'frase', 'cine', '— Vai spesso a Bologna? — Sì, ___ vado ogni mese.', ['ci', 'ne', 'la', 'gli']],
  arrivo: ['b1-5a', 'frase', 'conversazione', '— È pronta la cena, vieni a tavola! — Sì, ___ subito!', ['arrivo', 'vado', 'parto', 'esco']],
  quandoarriveranno: ['b1-4a', 'frase', 'futuro', 'Quando i miei genitori ___ a Roma, li porterò al Colosseo.', ['arriveranno', 'arrivino', 'arrivassero', 'arrivare']],
  dapaolo: ['a1-4a', 'frase', 'preposizioni', 'Stasera mangio a casa di Paolo: ceno ___ Paolo.', ['da', 'a', 'in', 'su']],
  dicui: ['b1-3a', 'frase', 'relativi', 'Ecco il libro ___ ti ho parlato.', ['di cui', 'che', 'del che', 'chi']],
  casarossa: ['a1-5a', 'frase', 'aggettivi', 'Abito in una ___.', ['casa rossa', 'rossa casa', 'casa rosso', 'rosso casa']],
  aiuto: ['a2-3a', 'frase', 'diretti', '— Chi aiuta la nonna? — ___ aiuto io.', ['La', 'Le', 'Gli', 'Lei']],
  diceche: ['b2-1a', 'frase', 'congiuntivo', 'Marco non viene: dice che ___ malato.', ['è', 'sia', 'fosse', 'essere']],
  fratello: ['a1-2a', 'frase', 'articoli', '___ di Marta è molto simpatico.', ['Il fratello', 'Fratello', 'Lo fratello', 'La fratello']],
  hostudiato: ['a2-2a', 'frase', 'passatoimperfetto', 'Ieri ___ dalle due alle sei, poi sono andata al cinema.', ['ho studiato', 'studiavo', 'sono studiata', 'studio']],
  pensavo: ['b2-4a', 'frase', 'congiuntivoimperfetto', 'Pensavo che Marco ___ malato, invece sta benissimo.', ['fosse', 'è', 'sia', 'sarà']],
};
const PER_LINGUA = {
  en: 'macchinapaolo studioda attualmente concui vogliochetu seavevo',
  es: 'stanco vedoamici sonostato staper salgo ci quandoarriveranno arrivo',
  pt: 'stanco staper squisita ci quandoarriveranno arrivo',
  fr: 'dapaolo sonostato cantina dicui seavevo',
  cs: 'fratello dapaolo hostudiato aiuto firma arrivo pensavo',
  pl: 'fratello dapaolo hostudiato aiuto firma arrivo pensavo',
  tr: 'fratello casarossa aiuto firma pensavo',
  de: 'dapaolo casarossa aiuto caldo diceche',
  ja: 'fratello casarossa nofame arrivo pensavo',
};
export const trappole = (lang) =>
  (PER_LINGUA[lang] ?? '')
    .split(' ')
    .filter(Boolean)
    .map((k) => {
      const [id, tipo, tema, q, opz] = POOL[k];
      return { id, tipo, tema, q, opz };
    });
