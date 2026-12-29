// Lezione B1 «I pronomi relativi: che, cui, chi, il quale» (2026-12-29): struttura, materiale italiano e testi.
// Le spiegazioni tradotte stanno in pronomi-relativi-i18n.mjs.
//
// Nata dal test di livello, che li chiede (b1-3 e c1-5) ma non aveva una lezione a cui mandare. Qui: due frasi in
// una, che (soggetto e oggetto, persone e cose), preposizione + cui, dove e in cui, quello che e chi, il quale,
// il cui, le trappole. Nell'indice B1 sta dopo «I pronomi combinati», che ora porta qui; da qui si va
// all'imperativo. Confronto ed errori per lingua in confronti-pronomi-relativi.mjs.

export default {
  slug: 'pronomi-relativi',
  level: 'b1',
  next: 'imperativo',
  after: 'pronomi-combinati',
  minutes: 25,
  hero: { src: 'grammatica/pronomi-relativi-hero.webp', width: 1280, height: 720 },
  slugs: {
    en: 'italian-relative-pronouns',
    es: 'pronombres-relativos-en-italiano',
    fr: 'pronoms-relatifs-en-italien',
    cs: 'italska-vztazna-zajmena',
    pl: 'wloskie-zaimki-wzgledne',
    tr: 'italyanca-ilgi-zamirleri',
    de: 'italienische-relativpronomen',
    ja: 'イタリア語の関係代名詞',
  },
  nav: [
    ['idea', 'Idea semplice'],
    ['che', 'Che, senza preposizione'],
    ['cui', 'Cui, con la preposizione'],
    ['luogo', 'Dove e in cui'],
    ['chi', 'Quello che e chi'],
    ['quale', 'Più formale: il quale'],
    ['il-cui', 'Di chi è: il cui'],
    ['trappole', 'Trappole'],
    ['errori', 'Errori'],
    ['esercizi', 'Esercizi'],
  ],
  body: (L, h, c) => `    <article class="lesson-box" id="idea"><h2>${L.ideaH2}</h2><p>${L.ideaP}</p>${h.examples([
    [L.iDue, 'Ho un amico. Questo amico vive a Napoli.'],
    [L.iUna, 'Ho un amico che vive a Napoli.'],
    [L.iPrep, 'Ho un amico con cui gioco a tennis.'],
  ])}<p class="mini-note">${L.ideaNote}</p></article>
    <article class="lesson-box" id="che"><h2>${L.cheH2}</h2><p>${L.cheP}</p>${h.examples([
      [L.cSogg, 'La signora che canta è mia zia.'],
      [L.cOgg, 'Il libro che leggo è di Marta.'],
      [L.cPers, 'I ragazzi che ho conosciuto ieri sono di Bari.'],
      [L.cCose, 'Le scarpe che hai comprato sono comode.'],
    ])}<p class="mini-note">${L.cheNote}</p></article>
    <article class="lesson-box" id="cui"><h2>${L.cuiH2}</h2><p>${L.cuiP}</p>${h.table(
      ['Preposizione', 'Verbo', 'Esempio'],
      [
        ['di', 'parlare di', 'Il film di cui parlano tutti è italiano.'],
        ['a', 'pensare a', 'La persona a cui penso sei tu.'],
        ['da', 'andare da', 'Il dentista da cui vado è bravo.'],
        ['in', 'credere in', 'È un progetto in cui credo molto.'],
        ['con', 'lavorare con', 'La collega con cui lavoro è simpatica.'],
        ['su', 'contare su', 'Marco è un amico su cui puoi contare.'],
        ['per', 'lavorare per', 'La ditta per cui lavoro è a Torino.'],
        ['tra · fra', 'scegliere tra', 'Ci sono tre menù tra cui scegliere.'],
      ]
    )}<p class="mini-note">${L.cuiNote.replace('{{PREPOSIZIONI}}', h.href('preposizioni-semplici', 'a1'))}</p></article>
    <article class="lesson-box" id="luogo"><h2>${L.luogoH2}</h2><p>${L.luogoP}</p>${h.examples([
      [L.lDove, 'La casa in cui abito è piccola. · La casa dove abito è piccola.'],
      [L.lGiorno, 'Ricordo il giorno in cui ci siamo conosciuti.'],
      [L.lMotivo, 'Il motivo per cui ti scrivo è semplice.'],
      [L.lModo, 'Mi piace il modo in cui racconti le storie.'],
    ])}<p class="mini-note">${L.luogoNote}</p></article>
    <article class="lesson-box" id="chi"><h2>${L.chiH2}</h2><p>${L.chiP}</p>${h.examples([
      [L.qCosa, 'Non capisco quello che dici.'],
      [L.qTutto, 'Tutto quello che cucina è buono.'],
      [L.qChi, 'Chi arriva tardi resta in piedi.'],
      [L.qProv, 'Chi dorme non piglia pesci.'],
    ])}<p class="mini-note">${L.chiNote.replace('{{INTERROGATIVI}}', h.href('interrogativi', 'a1'))}</p></article>
    <article class="lesson-box" id="quale"><h2>${L.qualeH2}</h2><p>${L.qualeP}</p>${h.table(
      ['Maschile singolare', 'Femminile singolare', 'Maschile plurale', 'Femminile plurale'],
      [
        ['il quale', 'la quale', 'i quali', 'le quali'],
        ['del quale', 'della quale', 'dei quali', 'delle quali'],
        ['al quale', 'alla quale', 'ai quali', 'alle quali'],
        ['con il quale', 'con la quale', 'con i quali', 'con le quali'],
      ]
    )}<p class="mini-note">${L.qualeNote.replace('{{ARTICOLATE}}', h.href('preposizioni-articolate', 'a1'))}</p></article>
    <article class="lesson-box" id="il-cui"><h2>${L.ilcuiH2}</h2><p>${L.ilcuiP}</p>${h.examples([
      [L.pIl, 'Ho un’amica il cui fratello vive a Londra.'],
      [L.pLa, 'È un signore la cui figlia studia con me.'],
      [L.pI, 'È una scrittrice i cui libri sono famosi.'],
      [L.pLe, 'È un paese le cui strade sono tutte in salita.'],
    ])}<p class="mini-note">${L.ilcuiNote}</p></article>
    <article class="lesson-box" id="trappole"><h2>${L.trapH2}</h2><p>${L.trapP}</p>${h.examples([
      [L.tSempre, 'Il film che ho visto era bello.'],
      [L.tPrima, 'La ragazza con cui esco è di Pisa.'],
      [L.tChi, 'La persona che ha chiamato non ha lasciato il nome.'],
      [L.tVerbo, 'Sono io che ho telefonato. · Siete voi che avete ragione.'],
    ])}<p class="mini-note">${L.trapNote}</p></article>
    <article class="lesson-box" id="errori"><h2>${c.mistakesH2}</h2>${h.mistakes([
      ['Il film ho visto era bello.', 'Il film che ho visto era bello.'],
      ['La ragazza che esco con è di Pisa.', 'La ragazza con cui esco è di Pisa.'],
      ['L’amico chi vive a Napoli.', 'L’amico che vive a Napoli.'],
      ['Non capisco che dici tu.', 'Non capisco quello che dici.'],
      ['Uno scrittore il cui i libri sono famosi.', 'Uno scrittore i cui libri sono famosi.'],
    ])}</article>
    <article class="lesson-box" id="esercizi"><h2>${c.exercisesH2}</h2><p>${L.exIntro}</p><h3>${L.part1H3}</h3><p>${L.part1P}</p>${h.exercises(
      [
        { q: 'Il libro ___ sto leggendo è molto bello.', a: 'che', hint: 'Leggo il libro: nessuna preposizione, quindi che.' },
        { q: 'La ragazza con ___ lavoro si chiama Irene.', a: 'cui', hint: 'Dopo una preposizione (con) va cui.' },
        { q: 'Gli amici ___ abitano a Torino arrivano domani.', a: 'che', hint: 'Gli amici abitano: è il soggetto, quindi che.' },
        { q: 'La città in ___ sono nato è sul mare.', a: 'cui', hint: 'Dopo una preposizione (in) va cui.' },
        { q: 'Questo è il film di ___ ti ho parlato.', a: 'cui', hint: 'Parlare di: di cui.' },
        { q: 'Le scarpe ___ hai comprato sono bellissime.', a: 'che', hint: 'Hai comprato le scarpe: nessuna preposizione, che.' },
        { q: 'Il medico da ___ vado è molto gentile.', a: 'cui', hint: 'Andare da un medico: da cui.' },
        { q: 'Non trovo le chiavi ___ erano sul tavolo.', a: 'che', hint: 'Le chiavi erano sul tavolo: soggetto, che.' },
        { q: 'Il motivo per ___ ti chiamo è semplice.', a: 'cui', hint: 'Per questo motivo: per cui.' },
        { q: 'La signora ___ ha telefonato stamattina è mia zia.', a: 'che', hint: 'La signora ha telefonato: soggetto, che. Mai chi dopo un nome.' },
      ]
    )}<h3>${L.part2H3}</h3><p>${L.part2P}</p>${h.exercises([
      { q: 'È la collega ___ mi fido di più. (fidarsi di)', a: 'di cui', alt: 'della quale', hint: 'Mi fido di lei: di cui.' },
      { q: 'La sedia ___ sei seduto è rotta. (sedersi su)', a: 'su cui', alt: 'sulla quale|dove', hint: 'Sei seduto su una sedia: su cui.' },
      { q: 'L’amico ___ ho scritto non mi ha risposto. (scrivere a)', a: 'a cui', alt: 'cui|al quale', hint: 'Ho scritto a un amico: a cui.' },
      { q: 'Il paese ___ vengo è molto piccolo. (venire da)', a: 'da cui', alt: 'dal quale', hint: 'Vengo da un paese: da cui.' },
      { q: 'La ditta ___ lavoro ha cento dipendenti. (lavorare per)', a: 'per cui', alt: 'per la quale', hint: 'Lavoro per una ditta: per cui.' },
      { q: 'Il ragazzo ___ esce mia sorella è francese. (uscire con)', a: 'con cui', alt: 'con il quale|col quale', hint: 'Mia sorella esce con un ragazzo: con cui.' },
      { q: 'È un problema ___ non avevo pensato. (pensare a)', a: 'a cui', alt: 'cui|al quale', hint: 'Non avevo pensato a questo problema: a cui.' },
      { q: 'L’anno ___ sono nata ha nevicato tanto. (in)', a: 'in cui', alt: 'nel quale', hint: 'In quell’anno: in cui. Per il tempo non si usa dove.' },
      { q: 'Ho molti amici stranieri, ___ due giapponesi. (tra)', a: 'tra cui', alt: 'fra cui|tra i quali|fra i quali', hint: 'Tra questi amici ci sono due giapponesi: tra cui.' },
      { q: 'La penna ___ scrivo era di mio nonno. (scrivere con)', a: 'con cui', alt: 'con la quale', hint: 'Scrivo con una penna: con cui.' },
    ])}<h3>${L.part3H3}</h3><p>${L.part3P}</p>${h.exercises([
      { q: 'Conosco ___ può aiutarti. (= una persona che)', a: 'chi', hint: 'Una persona che, senza un nome prima: chi.' },
      { q: 'Non ho capito ___ hai detto. (= la cosa che)', a: 'quello che', alt: 'ciò che|quel che', hint: 'La cosa che: quello che.' },
      { q: 'La scuola ___ studio è in centro. (= in cui)', a: 'dove', alt: 'in cui|nella quale', hint: 'Un luogo: dove, oppure in cui.' },
      { q: 'È uno scrittore ___ romanzi sono famosi. (di chi?)', a: 'i cui', hint: 'I suoi romanzi: l’articolo va con romanzi, i cui.' },
      { q: 'Ho una vicina ___ figlio suona il violino. (di chi?)', a: 'il cui', hint: 'Suo figlio: l’articolo va con figlio, il cui.' },
      { q: 'Regalo i miei vecchi libri a ___ li vuole. (= le persone che)', a: 'chi', hint: 'Le persone che, senza un nome prima: chi, con il verbo al singolare.' },
      { q: 'Puoi mangiare tutto ___ vuoi. (= le cose che)', a: 'quello che', alt: 'ciò che|quel che', hint: 'Dopo tutto: quello che.' },
      { q: 'È una ditta ___ sede è a Milano. (di chi?)', a: 'la cui', hint: 'La sua sede: l’articolo va con sede, la cui.' },
      { q: '___ va piano va sano e va lontano. (= le persone che)', a: 'chi', hint: 'È un proverbio: chi va piano va sano e va lontano.' },
      { q: 'Il parco ___ corro la mattina è vicino al fiume. (= in cui)', a: 'dove', alt: 'in cui|nel quale', hint: 'Un luogo: dove, oppure in cui.' },
    ])}{{ACTIONS}}</article>
    <article class="lesson-box"><h2>${c.conversationH2}</h2>${h.dialogue([
      ['Martin', 'Chi è la ragazza che ti ha salutato?'],
      ['Studente', 'È Irene, la collega con cui vado in piscina.'],
      ['Martin', 'Ah, quella di cui mi parli sempre!'],
      ['Studente', 'Sì! Domenica mi porta nel paese in cui è nata.'],
      ['Martin', 'Bello! E sai già che cosa farete?'],
      ['Studente', 'No, farò tutto quello che decide lei.'],
    ])}</article>`,
  it: {
    h1: 'I pronomi relativi: che, cui, chi, il quale',
    card: 'Il libro che leggo, l’amico con cui parlo: come unire due frasi, quando usare che e quando cui, dove, chi, quello che, il quale e il cui.',
    lead: 'Il libro che leggo, l’amica con cui lavoro, chi arriva tardi. I pronomi relativi uniscono due frasi in una, come un ponte. La regola principale è breve: che senza preposizione, cui dopo una preposizione. Poi vediamo dove, quello che, chi, il quale e il cui. Con 30 esercizi.',
    description:
      'I pronomi relativi in italiano: che o cui, preposizione + cui (di cui, con cui, in cui), dove, quello che, chi, il quale e il cui, con tabelle, esempi, errori tipici e 30 esercizi con correzione.',
    heroAlt: 'Un piccolo ponte di pietra con un solo arco sopra un torrente, fra prati verdi e cipressi',
    ideaH2: 'Due frasi in una',
    ideaP: 'Un pronome relativo prende il posto di un nome appena detto e <strong>unisce due frasi</strong>. Così non ripeti la stessa parola.',
    iDue: 'Due frasi',
    iUna: 'Una frase, con che',
    iPrep: 'Una frase, con preposizione + cui',
    ideaNote: 'La domanda da farsi è una sola: <strong>il verbo che segue vuole una preposizione?</strong> No → <strong>che</strong> (<em lang="it">leggo un libro → il libro che leggo</em>). Sì → <strong>preposizione + cui</strong> (<em lang="it">gioco con un amico → l’amico con cui gioco</em>).',
    cheH2: 'Che: senza preposizione',
    cheP: '<strong>Che</strong> è il relativo più usato. Vale per persone e cose, maschile e femminile, singolare e plurale: <strong>non cambia mai</strong>.',
    cSogg: 'Soggetto: la signora canta',
    cOgg: 'Oggetto: leggo il libro',
    cPers: 'Con le persone',
    cCose: 'Con le cose',
    cheNote: 'Il verbo dopo <strong>che</strong> si accorda con la persona o la cosa di cui parli: <em lang="it">la signora che canta, le signore che cantano</em>. Che <strong>non si può togliere</strong>, nemmeno quando è oggetto: <em lang="it">il libro che leggo</em>.',
    cuiH2: 'Cui: dopo una preposizione',
    cuiP: 'Se il verbo vuole una preposizione, la preposizione <strong>va prima</strong> e il pronome diventa <strong>cui</strong>. Anche cui non cambia mai.',
    cuiNote: 'Parti dal verbo: <em lang="it">parlo <strong>di</strong> un film → il film <strong>di cui</strong> parlo</em>. Se non sei sicuro della preposizione, ripassa le <a href="{{PREPOSIZIONI}}">preposizioni semplici</a>. Con <em lang="it">a</em> puoi trovare anche solo cui, nello scritto: <em lang="it">la persona cui penso</em>.',
    luogoH2: 'Dove, in cui, per cui',
    luogoP: 'Per i luoghi puoi dire <strong>in cui</strong> o <strong>dove</strong>: hanno lo stesso significato. Con il tempo, il motivo e il modo invece si usa <strong>cui</strong>.',
    lDove: 'Luogo: in cui o dove',
    lGiorno: 'Tempo: in cui',
    lMotivo: 'Motivo: per cui',
    lModo: 'Modo: in cui',
    luogoNote: 'Con il tempo non dire <em lang="it">il giorno dove</em> né <em lang="it">il giorno quando</em>: si dice <strong>il giorno in cui</strong>. Nel parlato sentirai anche <em lang="it">il giorno che</em>: è comune, ma nello scritto scegli <em lang="it">in cui</em>.',
    chiH2: 'Quello che e chi',
    chiP: 'A volte prima del pronome non c’è nessun nome. Per le cose si usa <strong>quello che</strong> (o <strong>ciò che</strong>, più formale); per le persone <strong>chi</strong>, che vuol dire «la persona che» o «le persone che».',
    qCosa: 'La cosa che',
    qTutto: 'Tutte le cose che',
    qChi: 'Le persone che',
    qProv: 'Un proverbio: chi è pigro non ottiene niente',
    chiNote: 'Dopo <strong>chi</strong> il verbo è <strong>sempre singolare</strong>, anche se parli di molte persone: <em lang="it">chi arriva tardi</em>. È la stessa parola delle domande (<em lang="it">chi è?</em>), spiegata negli <a href="{{INTERROGATIVI}}">interrogativi</a>, ma qui non chiede niente.',
    qualeH2: 'Il quale: più formale',
    qualeP: '<strong>Il quale</strong> vuol dire che o cui, ma <strong>cambia</strong> con il genere e il numero. Lo trovi soprattutto nello scritto, spesso dopo una preposizione.',
    qualeNote: '<em lang="it">L’amica con cui parlo = l’amica <strong>con la quale</strong> parlo</em>. Le preposizioni si uniscono all’articolo, come nelle <a href="{{ARTICOLATE}}">preposizioni articolate</a>: <em lang="it">di + il quale = del quale</em>. È utile quando che non è chiaro: in <em lang="it">il fratello di Anna, la quale vive a Roma</em> capisci subito che è Anna a vivere a Roma.',
    ilcuiH2: 'Il cui: di chi è?',
    ilcuiP: '<strong>Articolo + cui + nome</strong> indica di chi è una cosa: sostituisce <em lang="it">suo, sua, loro</em>. L’articolo si accorda con il nome che viene <strong>dopo</strong>, non con la persona.',
    pIl: 'Suo fratello → il cui fratello',
    pLa: 'Sua figlia → la cui figlia',
    pI: 'I suoi libri → i cui libri',
    pLe: 'Le sue strade → le cui strade',
    ilcuiNote: 'Il cui è tipico della lingua scritta e dei livelli più alti: per ora basta riconoscerlo. A voce è più naturale una frase semplice: <em lang="it">ho un’amica che ha un fratello a Londra</em>.',
    trapH2: 'Le trappole',
    trapP: 'Quattro cose da controllare prima di dire la frase.',
    tSempre: 'Che non si toglie mai',
    tPrima: 'La preposizione va prima di cui',
    tChi: 'Dopo un nome: che, mai chi',
    tVerbo: 'Il verbo segue la persona',
    trapNote: '<strong>Che o chi?</strong> Se prima c’è un nome (<em lang="it">la persona, l’amico</em>), usa che. Se il nome non c’è, usa chi. <strong>Che o cui?</strong> Cui non può essere il soggetto: con una preposizione cui, senza preposizione che.',
    exIntro: '30 frasi in tre parti. Scrivi solo quello che manca: la correzione arriva mentre scrivi.',
    part1H3: 'Parte 1 · Che o cui?',
    part1P: 'Scrivi che oppure cui.',
    part2H3: 'Parte 2 · La preposizione giusta',
    part2P: 'Scrivi la preposizione e cui. Fra parentesi trovi il verbo o la preposizione.',
    part3H3: 'Parte 3 · Chi, quello che, dove, il cui',
    part3P: 'Scrivi chi, quello che, dove oppure una forma di il cui. Fra parentesi trovi un aiuto.',
  },
};
