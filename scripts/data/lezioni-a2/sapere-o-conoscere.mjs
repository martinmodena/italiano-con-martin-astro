// Lezione A2 «Sapere o conoscere?» (2026-12-04): struttura, materiale italiano e testi.
// Le spiegazioni tradotte stanno in sapere-o-conoscere-i18n.mjs.
//
// Martin il 2026-12-04: «vorrei che aggiungessi una lezione per spiegare la differenza tra sapere e conoscere,
// puoi mettere anche 30 esercizi»; «in ogni lingua la spiegazione deve essere adattata, chissà in spagnolo la puoi
// saltare». È la prima lezione della sezione «Dubbi frequenti» (grammatica/dubbi/). Nell'indice A2 sta subito dopo
// «I verbi modali», che ora porta qui con il pulsante finale; da qui si va ai pronomi diretti.
// Chi ha già due verbi (spagnolo, portoghese, francese, tedesco, ceco, polacco) legge spiegazioni corte che dicono
// «funziona come nella tua lingua» e passano alle vere differenze; inglesi, turchi e giapponesi leggono la regola per
// intero. Confronto ed errori per lingua in confronti-sapere-o-conoscere.mjs.

export default {
  slug: 'sapere-o-conoscere',
  level: 'a2',
  next: 'pronomi-diretti',
  after: 'verbi-modali',
  minutes: 20,
  hero: { src: 'grammatica/sapere-o-conoscere-hero.webp', width: 1280, height: 720 },
  slugs: {
    en: 'sapere-vs-conoscere-in-italian',
    es: 'sapere-o-conoscere-en-italiano',
    fr: 'sapere-ou-conoscere-en-italien',
    cs: 'sapere-nebo-conoscere-v-italstine',
    pl: 'sapere-czy-conoscere-po-wlosku',
    tr: 'italyanca-sapere-ve-conoscere',
    de: 'sapere-oder-conoscere-im-italienischen',
    ja: 'イタリア語のsapereとconoscere',
  },
  nav: [
    ['regola', 'Regola'],
    ['forme', 'Forme'],
    ['sapere', 'Usi di sapere'],
    ['conoscere', 'Usi di conoscere'],
    ['potere', 'Sapere, potere o riuscire?'],
    ['passato', 'Al passato'],
    ['espressioni', 'Espressioni'],
    ['trappole', 'Trappole'],
    ['errori', 'Errori'],
    ['esercizi', 'Esercizi'],
  ],
  body: (L, h, c) => `    <article class="lesson-box" id="regola"><h2>${L.regH2}</h2><p>${L.regP}</p>${h.examples([
      [L.rSapere, 'So dove abita Marco. · So nuotare.'],
      [L.rConoscere, 'Conosco Marco. · Conosco Roma.'],
    ])}<p class="mini-note">${L.regNote}</p></article>
    <article class="lesson-box" id="forme"><h2>${L.formeH2}</h2><p>${L.formeP}</p>${h.table(
      ['Persona', '=<span lang="it">sapere</span>', '=<span lang="it">conoscere</span>'],
      [
        ['io', 'so', 'conosco'],
        ['tu', 'sai', 'conosci'],
        ['lui · lei · Lei', 'sa', 'conosce'],
        ['noi', 'sappiamo', 'conosciamo'],
        ['voi', 'sapete', 'conoscete'],
        ['loro', 'sanno', 'conoscono'],
      ]
    )}<p class="mini-note">${L.formeNote.replace('{{IRREGOLARI}}', h.href('presente-verbi-irregolari', 'a1'))}</p></article>
    <article class="lesson-box" id="sapere"><h2>${L.sapH2}</h2><p>${L.sapP}</p>${h.examples([
      [L.sInfo, 'So la risposta. · Sai che ore sono?'],
      [L.sFrase, 'So che hai ragione. · Non so se viene. · Sai dov’è la fermata?'],
      [L.sCapacita, 'So nuotare. · Sai cucinare?'],
      [L.sMemoria, 'So la poesia a memoria. · Sai la strada?'],
    ])}<p class="mini-note">${L.sapNote}</p></article>
    <article class="lesson-box" id="conoscere"><h2>${L.conH2}</h2><p>${L.conP}</p>${h.examples([
      [L.cPersone, 'Conosco tua sorella. · Conosci qualcuno a Milano?'],
      [L.cLuoghi, 'Conosco bene Napoli. · Conosci un buon ristorante qui vicino?'],
      [L.cCose, 'Conosci questa canzone? · Conosce bene la storia dell’arte.'],
      [L.cConoscersi, 'Ci siamo conosciuti a Bologna. · Piacere di conoscerti!'],
    ])}<p class="mini-note">${L.conNote}</p></article>
    <article class="lesson-box" id="potere"><h2>${L.potH2}</h2><p>${L.potP}</p>${h.examples([
      [L.pSapere, 'So nuotare: ho fatto un corso.'],
      [L.pPotere, 'Oggi non posso nuotare: la piscina è chiusa.'],
      [L.pRiuscire, 'Non riesco a nuotare con queste onde.'],
    ])}<p class="mini-note">${L.potNote.replace('{{MODALI}}', h.href('verbi-modali', 'a2'))}</p></article>
    <article class="lesson-box" id="passato"><h2>${L.pasH2}</h2><p>${L.pasP}</p>${h.examples([
      [L.paSaputo, 'Ho saputo che ti sposi! · Come l’hai saputo?'],
      [L.paSapevo, 'Lo sapevo! · Non sapevo che eri qui.'],
      [L.paConosciuto, 'Ieri ho conosciuto i genitori di Luca.'],
      [L.paConoscevo, 'Conoscevo Luca già da anni.'],
    ])}<p class="mini-note">${L.pasNote.replace('{{PPIMP}}', h.href('passato-prossimo-o-imperfetto', 'a2'))}</p></article>
    <article class="lesson-box" id="espressioni"><h2>${L.espH2}</h2><p>${L.espP}</p>${h.examples([
      [L.eChi, 'Chi lo sa se domani piove? · Prendi l’ombrello, non si sa mai.'],
      [L.eFammi, 'Fammi sapere se vieni stasera.'],
      [L.eSapore, 'Questa torta sa di limone. · Questa stanza sa di chiuso.'],
      [L.eSappia, 'Che io sappia, il museo è aperto anche il lunedì.'],
      [L.eVista, 'La conosco solo di vista. · Vieni alla festa, così ti fai conoscere.'],
      [L.ePiacere, 'Piacere di conoscerti! · Piacere di conoscerLa, signora.'],
    ])}<p class="mini-note">${L.espNote}</p></article>
    <article class="lesson-box" id="trappole"><h2>${L.trapH2}</h2><p>${L.trapP}</p>${h.examples([
      [L.tChe, 'So che parli tre lingue.'],
      [L.tPersona, 'Conosci Paolo? · Sai chi è Paolo?'],
      [L.tPotere, 'So nuotare, ma oggi non posso: ho il raffreddore.'],
      [L.tLo, '«Il treno è in ritardo.» «Lo so.»'],
    ])}<p class="mini-note">${L.trapNote}</p></article>
    <article class="lesson-box" id="errori"><h2>${c.mistakesH2}</h2>${h.mistakes([
      ['Conosco che hai ragione.', 'So che hai ragione.'],
      ['Sai mio fratello?', 'Conosci mio fratello?'],
      ['Posso nuotare molto bene.', 'So nuotare molto bene.'],
      ['«È tardi.» «So.»', '«È tardi.» «Lo so.»'],
      ['Sapevo ieri che ti sposi.', 'Ho saputo ieri che ti sposi.'],
    ])}</article>
    <article class="lesson-box" id="esercizi"><h2>${c.exercisesH2}</h2><p>${L.exIntro}</p><h3>${L.part1H3}</h3><p>${L.part1P}</p>${h.exercises(
      [
        { q: 'Non ___ dove abita Giulia. (io)', a: 'so', hint: 'Dove abita: un’informazione → sapere, so.' },
        { q: '___ Giulia da molti anni. (io)', a: 'conosco', hint: 'Una persona → conoscere, conosco.' },
        { q: '___ suonare la chitarra? (tu)', a: 'sai', hint: 'Una capacità imparata: sapere + infinito, sai.' },
        { q: '___ un buon dentista in centro? (tu)', a: 'conosci', hint: 'Una persona: conoscere, conosci.' },
        { q: 'Mio padre ___ bene Parigi: ci ha lavorato.', a: 'conosce', hint: 'Un luogo: conoscere, conosce.' },
        { q: 'Noi non ___ se il negozio è aperto.', a: 'sappiamo', hint: 'Prima di se: sapere, sappiamo.' },
        { q: 'Voi ___ i miei cugini?', a: 'conoscete', hint: 'Delle persone: conoscere, conoscete.' },
        { q: 'I bambini ___ già leggere.', a: 'sanno', hint: 'Sapere + infinito con loro: sanno.' },
        { q: 'Scusi, ___ che ore sono? (Lei)', a: 'sa', hint: 'Un’informazione; Lei va come lui: sa.' },
        {
          q: 'Non ___ questa parola: che cosa vuol dire? (io)',
          a: 'conosco',
          alt: 'so',
          hint: 'Una parola che non hai mai incontrato: non la conosco (si sente anche «non la so»).',
        },
      ]
    )}<h3>${L.part2H3}</h3><p>${L.part2P}</p>${h.exercises([
      { q: 'Non ___ nuotare: non ho mai imparato. (io)', a: 'so', hint: 'Non hai imparato: non so nuotare.' },
      { q: 'Oggi non ___ venire: lavoro fino alle nove. (io)', a: 'posso', hint: 'Non è possibile oggi: non posso.' },
      { q: 'C’è troppo rumore, non ___ a dormire. (io)', a: 'riesco', hint: 'Ci provi ma non ce la fai: non riesco a.' },
      { q: '«Domani c’è sciopero dei treni.» «Sì, ___ so.»', a: 'lo', hint: 'Lo so: con sapere serve lo.' },
      { q: 'Chi ___ sa? Forse arriva domani.', a: 'lo', hint: 'L’espressione è chi lo sa?' },
      { q: 'Fammi ___ se vieni alla festa.', a: 'sapere', hint: 'Fammi sapere = dimmi, avvisami.' },
      { q: 'Questo gelato sa ___ fragola.', a: 'di', hint: 'Sapere di = avere il sapore di.' },
      {
        q: 'Piacere di ___! Io sono Anna.',
        a: 'conoscerti',
        alt: 'conoscerLa|conoscerla|conoscervi',
        hint: 'Quando ti presentano qualcuno: piacere di conoscerti.',
      },
      { q: 'Prendi la giacca: non si ___ mai.', a: 'sa', hint: 'L’espressione è non si sa mai.' },
      { q: 'La conosco solo di ___: non ci ho mai parlato.', a: 'vista', hint: 'Conoscere di vista = solo di faccia.' },
    ])}<h3>${L.part3H3}</h3><p>${L.part3P}</p>${h.exercises([
      { q: 'Ieri ho ___ i genitori di Marco. (conoscere)', a: 'conosciuto', hint: 'La prima volta: ho conosciuto.' },
      { q: 'Come hai ___ la notizia? (sapere)', a: 'saputo', hint: 'Scoprire una notizia: ho saputo.' },
      {
        q: 'Non ___ che eri in Italia! (sapere, io, imperfetto)',
        a: 'sapevo',
        hint: 'Un’informazione che non avevi: non sapevo.',
      },
      {
        q: 'Io e mia moglie ci siamo ___ all’università. (conoscere)',
        a: 'conosciuti',
        hint: 'Conoscersi vuole essere; io e mia moglie, plurale: conosciuti.',
      },
      {
        q: '___ già Luca prima della festa. (conoscere, io, imperfetto)',
        a: 'conoscevo',
        hint: 'Lo conoscevi già da prima: conoscevo.',
      },
      { q: 'Lo ___! Te l’avevo detto! (sapere, io, imperfetto)', a: 'sapevo', hint: 'Lo sapevo = me lo aspettavo.' },
      {
        q: 'Ho ___ ieri che ho passato l’esame. (sapere)',
        a: 'saputo',
        hint: 'Il momento in cui l’hai scoperto: ho saputo.',
      },
      {
        q: 'Dove vi siete ___ tu e Paola? (conoscere)',
        a: 'conosciuti',
        hint: 'Un uomo e una donna: conosciuti, al maschile plurale.',
      },
      { q: 'Da bambino ___ già nuotare. (sapere, io, imperfetto)', a: 'sapevo', hint: 'Una capacità che avevi: sapevo.' },
      {
        q: 'Al corso d’italiano ho ___ tante persone simpatiche. (conoscere)',
        a: 'conosciuto',
        hint: 'Persone nuove: ho conosciuto.',
      },
    ])}{{ACTIONS}}</article>
    <article class="lesson-box"><h2>${c.conversationH2}</h2>${h.dialogue([
      ['Martin', 'Conosci Bologna?'],
      ['Studente', 'No, non la conosco ancora, ma so che si mangia benissimo!'],
      ['Martin', 'È vero. E sai che la sua università è una delle più antiche del mondo?'],
      ['Studente', 'Davvero? Non lo sapevo!'],
      ['Martin', 'Se ci vai, fammi sapere: conosco un’osteria buonissima.'],
    ])}</article>`,
  it: {
    h1: 'Sapere o conoscere? La differenza in italiano',
    card: 'So nuotare, conosco Roma, ho saputo, ci siamo conosciuti: quando si usa sapere e quando conoscere.',
    lead: 'So dove abita Marco, ma non conosco sua sorella. Sapere e conoscere vogliono dire tutti e due «avere in testa qualcosa», ma non si scambiano: sapere va con un’informazione o una capacità, conoscere con persone, luoghi e cose che hai incontrato. Le forme, gli usi, sapere o potere, il passato (ho saputo, ho conosciuto), le espressioni come fammi sapere e le trappole. Con 30 esercizi.',
    description:
      'Sapere o conoscere in italiano: la differenza spiegata con esempi. So che, so nuotare, conosco Roma, lo so, ho saputo e ho conosciuto, ci siamo conosciuti, sapere o potere, fammi sapere, sapere di. Con 30 esercizi.',
    heroAlt:
      'Un ragazzo e una ragazza si stringono la mano e sorridono in una piazza italiana: si conoscono per la prima volta',
    regH2: 'La regola',
    regP: 'L’italiano ha <strong>due verbi</strong> dove molte lingue ne hanno uno. <strong>Sapere</strong> è avere un’informazione o una capacità; <strong>conoscere</strong> è avere incontrato qualcuno o qualcosa: una persona, un luogo, una cosa.',
    rSapere: 'Sapere: un’informazione, una capacità',
    rConoscere: 'Conoscere: persone, luoghi, cose',
    regNote:
      '<strong>Il trucco</strong>: dopo <em lang="it">sapere</em> di solito viene una frase o un verbo (<em lang="it">so che…, so se…, so dove…, so nuotare</em>); dopo <em lang="it">conoscere</em> viene un nome (<em lang="it">conosco Marco, conosco questo posto</em>).',
    formeH2: 'Le forme',
    formeP: '<em lang="it">Sapere</em> è irregolare, <em lang="it">conoscere</em> è regolare.',
    formeNote:
      'Attenzione alla pronuncia di <em lang="it">conoscere</em>: <em lang="it">conosco, conoscono</em> con il suono «sk», <em lang="it">conosci, conosce</em> con il suono «sc» di <em lang="it">pesce</em>. Al passato prossimo: <em lang="it">ho saputo, ho conosciuto</em>. Gli altri verbi irregolari del presente sono nella lezione sul <a href="{{IRREGOLARI}}">presente dei verbi irregolari</a>.',
    sapH2: 'Quando si usa sapere',
    sapP: 'Si usa <strong>sapere</strong> per le cose che hai in testa: un fatto, una risposta, come si fa una cosa.',
    sInfo: 'Un’informazione, un fatto',
    sFrase: 'Prima di che, se, dove, come, quando, chi',
    sCapacita: 'Una capacità: sapere + infinito',
    sMemoria: 'Una cosa imparata: la strada, una poesia',
    sapNote:
      '<strong>Lo so, non lo so</strong>: quando la cosa è già stata detta, con <em lang="it">sapere</em> si mette <em lang="it">lo</em>. «Domani c’è sciopero.» «<em lang="it">Lo so.</em>» Da solo <em lang="it">so</em> non basta.',
    conH2: 'Quando si usa conoscere',
    conP: 'Si usa <strong>conoscere</strong> per quello che hai incontrato o provato di persona: le persone, i luoghi, le cose.',
    cPersone: 'Le persone',
    cLuoghi: 'I luoghi',
    cCose: 'Le cose: una canzone, un libro, un argomento',
    cConoscersi: 'Conoscersi: incontrarsi la prima volta',
    conNote:
      '<strong>Conoscere una lingua</strong> e <strong>sapere una lingua</strong> si dicono tutti e due; più spesso si dice semplicemente <em lang="it">parlo inglese</em>. E una differenza utile: <em lang="it">conosco un buon ristorante</em> (ci sono stato, lo consiglio) ma <em lang="it">so dov’è il ristorante</em> (ho l’informazione).',
    potH2: 'Sapere, potere o riuscire?',
    potP: 'Tre verbi che in molte lingue sono uno solo: «can».',
    pSapere: 'Sapere: ho imparato a farlo',
    pPotere: 'Potere: è possibile, è permesso',
    pRiuscire: 'Riuscire a: ce la faccio, in quel momento',
    potNote:
      '<strong>So nuotare</strong> = ho imparato. <strong>Posso nuotare</strong> = è possibile o è permesso. <strong>Riesco a nuotare</strong> = ci provo e ce la faccio. Altri esempi di <em lang="it">potere</em> nella lezione sui <a href="{{MODALI}}">verbi modali</a>.',
    pasH2: 'Al passato: cambia il significato',
    pasP: 'Al passato prossimo i due verbi raccontano un <strong>momento</strong>: quando hai scoperto una cosa, quando hai incontrato una persona. All’imperfetto raccontano quello che sapevi o conoscevi già.',
    paSaputo: 'Ho saputo: l’ho scoperto, me l’hanno detto',
    paSapevo: 'Sapevo: era già nella mia testa',
    paConosciuto: 'Ho conosciuto: l’ho incontrato la prima volta',
    paConoscevo: 'Conoscevo: lo conoscevo già',
    pasNote:
      '<strong>Ho saputo che ti sposi</strong> = me l’hanno detto adesso; <strong>sapevo che ti sposi</strong> = lo sapevo già. <strong>Ho conosciuto Luca</strong> = l’ho visto per la prima volta. La regola generale è nella lezione <a href="{{PPIMP}}">passato prossimo o imperfetto</a>.',
    espH2: 'Le espressioni',
    espP: 'Frasi fatte che si sentono ogni giorno.',
    eChi: 'Chi lo sa? · Non si sa mai',
    eFammi: 'Fammi sapere: dimmi, avvisami',
    eSapore: 'Sapere di: avere un sapore o un odore',
    eSappia: 'Che io sappia: per quello che so',
    eVista: 'Conoscere di vista · farsi conoscere',
    ePiacere: 'Quando ti presentano qualcuno',
    espNote:
      '<strong>Sapere di</strong> non ha niente a che fare con le informazioni: <em lang="it">sa di limone</em> = ha il sapore del limone. E <em lang="it">che io sappia</em> usa il congiuntivo: è una formula fissa, si impara così.',
    trapH2: 'Le trappole',
    trapP: 'Quattro errori che si fanno anche dopo anni di studio.',
    tChe: 'Prima di che: sempre sapere',
    tPersona: 'Una persona: conoscere',
    tPotere: 'So nuotare ≠ posso nuotare',
    tLo: 'Lo so, non «so»',
    trapNote:
      '<strong>Sai chi è Paolo?</strong> è giusto: dopo <em lang="it">sapere</em> c’è una domanda (chi è). Ma <em lang="it">sai Paolo?</em> no: per la persona serve <em lang="it">conoscere</em>.',
    exIntro: '30 frasi in tre parti. Scrivi solo quello che manca: la correzione arriva mentre scrivi.',
    part1H3: 'Parte 1 · Sapere o conoscere?',
    part1P: 'Scrivi sapere o conoscere al presente, alla persona giusta.',
    part2H3: 'Parte 2 · Sapere, potere, riuscire e le espressioni',
    part2P: 'Scrivi il verbo o la parola che manca.',
    part3H3: 'Parte 3 · Al passato',
    part3P: 'Scrivi il participio o l’imperfetto del verbo fra parentesi.',
  },
};
