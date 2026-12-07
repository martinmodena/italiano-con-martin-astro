// Lezione A2 «Meglio o migliore?» (2026-12-07): struttura, materiale italiano e testi.
// Le spiegazioni tradotte stanno in meglio-o-migliore-i18n.mjs.
//
// Martin il 2026-12-07: «c'è una domanda importante "meglio o migliore?", c'è una sezione con questa risposta?».
// Prima se ne parlava solo nella tabella e negli esercizi di «Comparativo e superlativo» (B1). Seconda lezione della
// sezione «Dubbi frequenti». Nell'indice A2 sta subito dopo «Gli avverbi in -mente» (che ora porta qui con il
// pulsante finale; lì si accenna a «più bene = meglio»); da qui si va a «Comparativo e superlativo» (B1).
// Chi ha una parola sola (inglese better, spagnolo mejor, portoghese melhor, tedesco besser, turco daha iyi,
// giapponese もっといい / よりよく) legge la regola per intero; chi ne ha due (francese meilleur / mieux, ceco
// lepší / lépe, polacco lepszy / lepiej) legge testi corti «come nella tua lingua» con le vere differenze.
// Confronto ed errori per lingua in confronti-meglio-o-migliore.mjs.

export default {
  slug: 'meglio-o-migliore',
  level: 'a2',
  next: 'comparativo-e-superlativo',
  after: 'avverbi-in-mente',
  minutes: 20,
  hero: { src: 'grammatica/meglio-o-migliore-hero.webp', width: 1280, height: 720 },
  slugs: {
    en: 'meglio-or-migliore-better-in-italian',
    es: 'meglio-o-migliore-en-italiano',
    fr: 'meglio-ou-migliore-en-italien',
    cs: 'meglio-nebo-migliore-v-italstine',
    pl: 'meglio-czy-migliore-po-wlosku',
    tr: 'italyanca-meglio-ve-migliore',
    de: 'meglio-oder-migliore-im-italienischen',
    ja: 'イタリア語のmeglioとmigliore',
  },
  nav: [
    ['regola', 'Regola'],
    ['forme', 'Forme'],
    ['migliore', 'Migliore: con un nome'],
    ['meglio', 'Meglio: con un verbo'],
    ['essere', 'Con essere'],
    ['superlativo', 'Il migliore e il meglio'],
    ['espressioni', 'Espressioni'],
    ['trappole', 'Trappole'],
    ['errori', 'Errori'],
    ['esercizi', 'Esercizi'],
  ],
  body: (L, h, c) => `    <article class="lesson-box" id="regola"><h2>${L.regH2}</h2><p>${L.regP}</p>${h.examples([
      [L.rMigliore, 'Questa pizza è migliore. · Sei il mio migliore amico.'],
      [L.rMeglio, 'Oggi sto meglio. · Lucia canta meglio di me.'],
    ])}<p class="mini-note">${L.regNote}</p></article>
    <article class="lesson-box" id="forme"><h2>${L.formeH2}</h2><p>${L.formeP}</p>${h.table(
      ['Parola di base', 'Grado comparativo', 'Superlativo relativo', 'Superlativo assoluto'],
      [
        ['buono', 'migliore · più buono', 'il migliore', 'ottimo · buonissimo'],
        ['cattivo', 'peggiore · più cattivo', 'il peggiore', 'pessimo · cattivissimo'],
        ['bene', 'meglio', '—', 'benissimo'],
        ['male', 'peggio', '—', 'malissimo'],
      ]
    )}<p class="mini-note">${L.formeNote.replace('{{AVVERBI}}', h.href('avverbi-in-mente', 'a2'))}</p></article>
    <article class="lesson-box" id="migliore"><h2>${L.migH2}</h2><p>${L.migP}</p>${h.examples([
      [L.mNome, 'un film migliore · una scelta migliore'],
      [L.mPlurale, 'i giorni migliori · le idee migliori'],
      [L.mPrima, 'il mio migliore amico · la miglior cosa'],
      [L.mDi, 'Questo vino è migliore di quello.'],
    ])}<p class="mini-note">${L.migNote}</p></article>
    <article class="lesson-box" id="meglio"><h2>${L.megH2}</h2><p>${L.megP}</p>${h.examples([
      [L.meVerbo, 'Parli meglio l’italiano. · Ora dormo meglio.'],
      [L.meStare, '«Come stai?» «Meglio, grazie.»'],
      [L.meDi, 'Marco cucina meglio di me.'],
      [L.meInvariabile, 'Loro lavorano meglio. · Le cose vanno meglio.'],
    ])}<p class="mini-note">${L.megNote}</p></article>
    <article class="lesson-box" id="essere"><h2>${L.essH2}</h2><p>${L.essP}</p>${h.examples([
      [L.esNome, 'Il treno è migliore dell’autobus.'],
      [L.esInfinito, 'È meglio prendere il treno. · Meglio così!'],
      [L.esChe, 'È meglio che tu venga domani.'],
    ])}<p class="mini-note">${L.essNote}</p></article>
    <article class="lesson-box" id="superlativo"><h2>${L.supH2}</h2><p>${L.supP}</p>${h.examples([
      [L.sMigliore, 'È la migliore della classe. · Sono i migliori del mondo.'],
      [L.sMeglio, 'Ti auguro il meglio. · Il meglio deve ancora venire.'],
      [L.sOttimo, 'Ottimo lavoro! · Un’ottima idea.'],
      [L.sPeggio, 'Il peggio è passato. · È il peggiore film dell’anno.'],
    ])}<p class="mini-note">${L.supNote.replace('{{COMPARATIVO}}', h.href('comparativo-e-superlativo', 'b1'))}</p></article>
    <article class="lesson-box" id="espressioni"><h2>${L.espH2}</h2><p>${L.espP}</p>${h.examples([
      [L.eTardi, 'Meglio tardi che mai!'],
      [L.eProprio, 'Ho fatto del mio meglio.'],
      [L.eSempre, 'Il tuo italiano va sempre meglio.'],
      [L.eTanto, '«Il negozio è aperto.» «Tanto meglio!»'],
      [L.eAlla, 'Abbiamo sistemato la stanza alla meglio.'],
      [L.eAvere, 'Alla fine la squadra di casa ha avuto la meglio.'],
    ])}<p class="mini-note">${L.espNote}</p></article>
    <article class="lesson-box" id="trappole"><h2>${L.trapH2}</h2><p>${L.trapP}</p>${h.examples([
      [L.tPiu, 'Sto molto meglio. · È molto migliore.'],
      [L.tStare, 'Ieri avevo la febbre, oggi sto meglio.'],
      [L.tPeggio, 'Il tempo è peggiore di ieri. · Oggi va peggio.'],
      [L.tBuono, 'Questa torta è più buona. · È la persona più buona che conosco.'],
    ])}<p class="mini-note">${L.trapNote}</p></article>
    <article class="lesson-box" id="errori"><h2>${c.mistakesH2}</h2>${h.mistakes([
      ['Parli migliore di me.', 'Parli meglio di me.'],
      ['È un ristorante meglio.', 'È un ristorante migliore.'],
      ['Oggi sto più meglio.', 'Oggi sto meglio.'],
      ['Sono le meglie amiche.', 'Sono le migliori amiche.'],
      ['È migliore partire presto.', 'È meglio partire presto.'],
    ])}</article>
    <article class="lesson-box" id="esercizi"><h2>${c.exercisesH2}</h2><p>${L.exIntro}</p><h3>${L.part1H3}</h3><p>${L.part1P}</p>${h.exercises(
      [
        { q: 'Questa pizza è ___ di quella di ieri.', a: 'migliore', hint: 'La pizza è buona → migliore.' },
        { q: 'Oggi mi sento ___, grazie.', a: 'meglio', hint: 'Mi sento bene → meglio.' },
        { q: 'Lucia parla inglese ___ di suo fratello.', a: 'meglio', hint: 'Parla bene → meglio: va con il verbo.' },
        { q: 'Hai un’idea ___?', a: 'migliore', hint: 'Un’idea buona → migliore: va con il nome.' },
        { q: 'Con gli occhiali ci vedo ___.', a: 'meglio', hint: 'Ci vedo bene → meglio.' },
        {
          q: 'È il ___ ristorante della città.',
          a: 'migliore',
          alt: 'miglior',
          hint: 'Il più buono → il migliore (davanti al nome anche miglior).',
        },
        { q: 'Le cose vanno ___ adesso.', a: 'meglio', hint: 'Vanno bene → meglio.' },
        {
          q: 'Questo è il ___ libro che ho letto quest’anno.',
          a: 'migliore',
          alt: 'miglior',
          hint: 'Il libro più buono → il migliore.',
        },
        { q: 'Dormi ___ con la finestra aperta?', a: 'meglio', hint: 'Dormire bene → meglio.' },
        { q: 'Abbiamo trovato una soluzione ___.', a: 'migliore', hint: 'Una soluzione buona → migliore.' },
      ]
    )}<h3>${L.part2H3}</h3><p>${L.part2P}</p>${h.exercises([
      { q: 'Sono i miei amici ___.', a: 'migliori', hint: 'Amici, plurale → migliori.' },
      { q: 'Queste sono le foto ___ del viaggio.', a: 'migliori', hint: 'Le foto, plurale → migliori.' },
      {
        q: 'Il tempo oggi è ___ di ieri: piove ancora di più.',
        a: 'peggiore',
        hint: 'Il tempo è cattivo → peggiore.',
      },
      { q: 'La gamba mi fa male: sto ___ di ieri.', a: 'peggio', hint: 'Sto male → peggio.' },
      { q: 'È ___ partire presto: c’è traffico.', a: 'meglio', hint: 'È + infinito → è meglio.' },
      { q: 'È ___ che tu venga domani.', a: 'meglio', hint: 'È meglio che + congiuntivo.' },
      { q: 'Il treno è ___ dell’autobus: è più comodo.', a: 'migliore', hint: 'Il treno è buono → migliore.' },
      {
        q: 'È il ___ film che ho mai visto: noiosissimo!',
        a: 'peggiore',
        alt: 'peggior',
        hint: 'Il più cattivo → il peggiore.',
      },
      { q: 'Canto male, ma mio fratello canta ancora ___.', a: 'peggio', hint: 'Canta male → peggio.' },
      { q: 'Prendi l’ombrello, è ___.', a: 'meglio', hint: 'È meglio = conviene.' },
    ])}<h3>${L.part3H3}</h3><p>${L.part3P}</p>${h.exercises([
      { q: 'Ho fatto del mio ___.', a: 'meglio', hint: 'Fare del proprio meglio.' },
      { q: '___ tardi che mai!', a: 'meglio', hint: 'Il proverbio è meglio tardi che mai.' },
      { q: 'Ti auguro il ___ per il nuovo lavoro.', a: 'meglio', hint: 'Il meglio = le cose migliori.' },
      { q: 'Il tuo italiano va sempre ___!', a: 'meglio', hint: 'Va bene → va sempre meglio.' },
      { q: 'Sara è la ___ della classe.', a: 'migliore', hint: 'La più brava → la migliore.' },
      { q: 'Il ___ è passato: ora stai bene.', a: 'peggio', hint: 'Il peggio = la parte peggiore.' },
      { q: 'Un caffè? ___ idea!', a: 'ottima', alt: 'Ottima', hint: 'Molto buona → ottima.' },
      { q: '«Il treno è in orario.» «Tanto ___!»', a: 'meglio', hint: 'Tanto meglio = che bello, meno male.' },
      {
        q: 'Questa è la ___ torta che abbia mai mangiato.',
        a: 'migliore',
        alt: 'miglior|più buona',
        hint: 'La più buona → la migliore.',
      },
      { q: 'Alla fine la squadra di casa ha avuto la ___.', a: 'meglio', hint: 'Avere la meglio = vincere.' },
    ])}{{ACTIONS}}</article>
    <article class="lesson-box"><h2>${c.conversationH2}</h2>${h.dialogue([
      ['Martin', 'Allora, come va con l’italiano?'],
      ['Studente', 'Meglio! Adesso capisco meglio i film.'],
      ['Martin', 'Ottimo! E qual è il film migliore che hai visto?'],
      ['Studente', '«La vita è bella». Ma è meglio guardarlo con i sottotitoli.'],
      ['Martin', 'Va benissimo: fai del tuo meglio e andrà sempre meglio!'],
    ])}</article>`,
  it: {
    h1: 'Meglio o migliore? La differenza in italiano',
    card: 'Una pizza migliore, canti meglio, è meglio partire, il migliore, il meglio: quando si usa meglio e quando migliore.',
    lead: 'Questa pizza è migliore, ma oggi sto meglio. Meglio e migliore vogliono dire tutti e due «più buono», ma non si scambiano: migliore va con un nome, meglio con un verbo. La regola, le forme (anche peggio e peggiore), è meglio o è migliore, il migliore e il meglio, le espressioni come meglio tardi che mai e le trappole. Con 30 esercizi.',
    description:
      'Meglio o migliore in italiano: la differenza spiegata con esempi. Una pizza migliore, canti meglio, sto meglio, è meglio partire, il migliore e il meglio, peggio e peggiore, meglio tardi che mai. Con 30 esercizi.',
    heroAlt: 'Una mano sceglie la mela più bella e rossa da una cassetta di legno piena di mele, al mercato',
    regH2: 'La regola',
    regP: '<strong>Migliore</strong> è il comparativo di <em lang="it">buono</em>: è un aggettivo e va con un <strong>nome</strong>. <strong>Meglio</strong> è il comparativo di <em lang="it">bene</em>: è un avverbio e va con un <strong>verbo</strong>.',
    rMigliore: 'Migliore = più buono, con un nome',
    rMeglio: 'Meglio = più bene, con un verbo',
    regNote:
      '<strong>Il trucco</strong>: togli il confronto e guarda che cosa resta. <em lang="it">La pizza è buona</em> → <em lang="it">la pizza è migliore</em>. <em lang="it">Lucia canta bene</em> → <em lang="it">Lucia canta meglio</em>. Se ci sta <em lang="it">buono</em>, è <em lang="it">migliore</em>; se ci sta <em lang="it">bene</em>, è <em lang="it">meglio</em>.',
    formeH2: 'Le forme',
    formeP: 'Quattro parole di tutti i giorni hanno forme speciali per il confronto.',
    formeNote:
      '<em lang="it">Più buono</em> e <em lang="it">più cattivo</em> si dicono, soprattutto per il cibo e per il carattere. <em lang="it">Più bene</em> e <em lang="it">più male</em> invece no: solo <em lang="it">meglio</em> e <em lang="it">peggio</em>. Come si formano gli avverbi è spiegato nella lezione sugli <a href="{{AVVERBI}}">avverbi in -mente</a>.',
    migH2: 'Migliore: con un nome',
    migP: '<strong>Migliore</strong> si comporta come un aggettivo in <em lang="it">-e</em>: una forma per il maschile e il femminile, una per il plurale.',
    mNome: 'Dopo il nome',
    mPlurale: 'Al plurale: migliori',
    mPrima: 'Prima del nome, anche miglior',
    mDi: 'Il confronto con di',
    migNote:
      '<strong>Migliore, migliori</strong>: non esiste <em lang="it">migliora</em> (che è il verbo <em lang="it">migliorare</em>). Prima del nome si può togliere la <em lang="it">e</em>: <em lang="it">il miglior amico</em>, <em lang="it">la miglior cosa</em>.',
    megH2: 'Meglio: con un verbo',
    megP: '<strong>Meglio</strong> dice <strong>come</strong> si fa una cosa. Non cambia mai: niente femminile, niente plurale.',
    meVerbo: 'Come si fa una cosa',
    meStare: 'Stare meglio: la salute',
    meDi: 'Il confronto con di',
    meInvariabile: 'Sempre uguale',
    megNote:
      '<strong>Sto meglio</strong> = la mia salute va meglio. Per chi è guarito o è più tranquillo si dice <em lang="it">sto meglio</em>, mai <em lang="it">sono migliore</em> (che vuol dire «sono una persona più buona»).',
    essH2: 'È meglio o è migliore?',
    essP: 'Dopo <em lang="it">è</em> si sbaglia spesso. Guarda il soggetto.',
    esNome: 'Il soggetto è un nome: migliore',
    esInfinito: 'Il soggetto è un’azione: meglio',
    esChe: 'È meglio che + congiuntivo',
    essNote:
      '<strong>Il treno è migliore</strong>: il treno è una cosa, è buono. <strong>È meglio prendere il treno</strong>: prendere il treno è un’azione, conviene. Con un verbo all’infinito o con <em lang="it">che</em> si usa sempre <em lang="it">meglio</em>.',
    supH2: 'Il migliore e il meglio',
    supP: 'Con l’articolo le due parole diventano superlativi, ma non sono uguali.',
    sMigliore: 'Il migliore: la persona o la cosa più buona',
    sMeglio: 'Il meglio: la parte migliore, le cose belle',
    sOttimo: 'Ottimo: molto buono',
    sPeggio: 'Il peggio e il peggiore',
    supNote:
      '<strong>È la migliore della classe</strong>: una persona. <strong>Ti auguro il meglio</strong>: le cose migliori, in generale. Tutti i comparativi e i superlativi sono nella lezione su <a href="{{COMPARATIVO}}">comparativo e superlativo</a> (B1).',
    espH2: 'Le espressioni',
    espP: 'Frasi fatte che si sentono ogni giorno.',
    eTardi: 'Meglio tardi che mai',
    eProprio: 'Fare del proprio meglio',
    eSempre: 'Sempre meglio · sempre peggio',
    eTanto: 'Tanto meglio: che bello, meno male',
    eAlla: 'Alla meglio: come si può',
    eAvere: 'Avere la meglio: vincere',
    espNote:
      '<strong>Meglio così</strong>, <strong>tanto meglio</strong>, <strong>meglio di niente</strong>: nelle risposte brevi c’è quasi sempre <em lang="it">meglio</em>.',
    trapH2: 'Le trappole',
    trapP: 'Quattro errori che si sentono anche da chi parla bene.',
    tPiu: 'Mai più meglio, mai più migliore',
    tStare: 'Sto meglio, non sono migliore',
    tPeggio: 'Peggiore con un nome, peggio con un verbo',
    tBuono: 'Più buono si può dire',
    trapNote:
      '<strong>Meglio e migliore contengono già il «più»</strong>: <em lang="it">più meglio</em> è un errore. Per rinforzare si usa <em lang="it">molto</em>: <em lang="it">sto molto meglio</em>, <em lang="it">è molto migliore</em>.',
    exIntro: '30 frasi in tre parti. Scrivi solo quello che manca: la correzione arriva mentre scrivi.',
    part1H3: 'Parte 1 · Meglio o migliore?',
    part1P: 'Scrivi meglio o migliore.',
    part2H3: 'Parte 2 · Il plurale, peggio e peggiore, è meglio',
    part2P: 'Scrivi meglio, migliore, migliori, peggio o peggiore.',
    part3H3: 'Parte 3 · Il meglio, il migliore e le espressioni',
    part3P: 'Scrivi la parola che manca.',
  },
};
