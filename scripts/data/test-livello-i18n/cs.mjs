export default {
  ui: {
    path: 'cs/test-urovne-italstiny/index.html',
    url: '/cs/test-urovne-italstiny/',
    title: 'Test úrovně italštiny zdarma (A1–C1): zjistěte svou úroveň',
    description: 'Jakou máte úroveň italštiny? Udělejte si online test zdarma: gramatika, čtení a poslech, asi 10 minut, bez registrace. Na konci uvidíte svou úroveň (A1–C1) a lekce k zopakování.',
    h1: 'Jaká je vaše úroveň italštiny?',
    eyebrow: 'Test úrovně zdarma',
    lead: 'Věty, krátké texty a pár nahrávek. Test se přizpůsobuje vašim odpovědím a na konci ukáže vaši úroveň, od A1 do C1, a co si zopakovat.',
    fatti: ['Asi 10 minut', 'Zdarma', 'Bez registrace'],
    inizio: {
      titolo: 'Kde začneme?',
      aiuto: 'Vyberte větu, která vás nejlépe vystihuje. Pokud začneme příliš vysoko, test se sám vrátí níž.',
      scelte: [
        ['a1', 'Právě začínám', 'Znám pár slov nebo několik vět.'],
        ['a2', 'Domluvím se', 'Mluvím o sobě, o rodině a o tom, co bylo včera.'],
        ['b1', 'Mluvím docela dobře', 'Vyprávím, vysvětluji a říkám svůj názor.'],
      ],
      regola: 'Pokud odpověď neznáte, zvolte „Nevím“: výsledek bude přesnější.',
    },
    domanda: 'Otázka {n}',
    tipi: { frase: 'Doplňte větu', situazione: 'Co vyberete?', lettura: 'Přečtěte si text a odpovězte', ascolto: 'Poslechněte si nahrávku a odpovězte' },
    ascolta: 'Přehrát',
    riascolta: 'Přehrát znovu',
    audioErrore: 'Nahrávka se nespustila. Zkontrolujte připojení a zkuste to znovu, nebo otázku přeskočte.',
    salta: 'Přeskočit poslech',
    nonSo: 'Nevím',
    avanti: 'Další',
    indietro: 'Předchozí otázka',
    riprendi: 'Máte rozdělaný test.',
    continua: 'Pokračovat v testu',
    ricomincia: 'Začít znovu',
    risultato: {
      sopra: 'Vaše úroveň italštiny',
      pre: 'Před A1',
      quasi: 'a už máte dobře našlápnuto k {livello}',
      descrizioni: {
        pre: 'Jste na úplném začátku: nejlepší chvíle naučit se dobře základy. Začněte slovesy *essere* a *avere*, členy a číslovkami.',
        a1: 'Rozumíte jednoduchým větám, umíte se představit, objednat si v baru a zeptat se na informaci.',
        a2: 'Domluvíte se v běžných situacích a umíte vyprávět, co bylo a co plánujete.',
        b1: 'Vyprávíte, vysvětlujete a říkáte svůj názor. V Itálii si poradíte téměř v každé situaci.',
        b2: 'Rozumíte dlouhým rozhovorům, vyjadřujete domněnky a docela jistě obhájíte své názory.',
        c1: 'Rozumíte náročným textům, odstínům i ironii a umíte zvolit správný tón.',
      },
      parlare: 'Test neměří, jak mluvíte: k tomu je potřeba rozhovor. Při mluvení může být vaše úroveň trochu jiná.',
      forti: 'Tady jste odpověděli dobře',
      ripassa: 'K zopakování',
      ripassaVuoto: 'Žádná chyba: gratulujeme! Pokračujte texty pro svou úroveň.',
      inLezione: 'probereme na lekci',
      leggi: 'Čtení pro vás',
      tutte: 'Všechny texty {livello}',
      ctaTitolo: 'Chcete vědět, jak mluvíte?',
      cta: 'Rezervujte si zkušební lekci s Martinem nebo s Licií: vyjdeme z vašeho výsledku.',
      ctaBottone: 'Poslat výsledek přes WhatsApp',
      risposte: 'Projít všechny odpovědi',
      tua: 'Vaše odpověď',
      giusta: 'Správná odpověď',
      testoAudio: 'Text nahrávky',
      rifai: 'Udělat test znovu s jinými otázkami',
    },
    livelliTitolo: 'Co výsledek znamená',
    livelli: [
      ['A1', 'Začátečník', 'Jednoduché věty: představit se, objednat si, zeptat se na informaci.'],
      ['A2', 'Základní úroveň', 'Každodenní život, minulost a plány.'],
      ['B1', 'Středně pokročilý', 'Vyprávět, vysvětlovat, říct svůj názor.'],
      ['B2', 'Vyšší středně pokročilý', 'Domněnky, diskuse, dlouhé texty.'],
      ['C1', 'Pokročilý', 'Odstíny, ironie, formální italština.'],
    ],
    faqTitolo: 'Časté otázky',
    faq: [
      ['Jak test funguje?', 'Každá úroveň má osm úkolů: gramatiku, situace, jeden text a jeden poslech. S alespoň šesti správnými odpověďmi postoupíte výš; když jsou otázky příliš těžké, test skončí. Některé otázky jsou napsané pro česky mluvící: jsou to chyby, ke kterým svádí čeština.'],
      ['Je to certifikát?', 'Ne. Je to vodítko, které vám pomůže vybrat, co studovat. Oficiální certifikáty, jako CILS, CELI a PLIDA, se získávají zkouškou.'],
      ['Můžu si ho udělat znovu?', 'Ano, kdykoli chcete. Příště budou otázky jiné.'],
      ['Co se stane s mými odpověďmi?', 'Zůstanou ve vašem prohlížeči. Nevidíme je, pokud se nerozhodnete poslat nám výsledek přes WhatsApp.'],
    ],
    noscript: 'Test potřebuje JavaScript: zapněte ho v prohlížeči a načtěte stránku znovu.',
    briciola: 'Test úrovně',
    box: ['Jaká je vaše úroveň italštiny?', 'Zjistěte to za 10 minut: gramatika, čtení a poslech. Zdarma, bez registrace.', 'Spustit test'],
  },
  temi: `
avere Sloveso *avere*
essere Sloveso *essere*
ceci *C’è* a *ci sono*
articoli Členy určité
presente Přítomný čas pravidelných sloves
irregolari Přítomný čas nepravidelných sloves
preposizioni Jednoduché předložky
articolate Předložky se členem
aggettivi Přídavná jména
possessivi Přivlastňovací zájmena
passato *Passato prossimo*
imperfetto *Imperfetto*
passatoimperfetto *Passato prossimo*, nebo *imperfetto*?
diretti Přímá zájmena
indiretti Nepřímá zájmena
piacere Sloveso *piacere*
futuro Budoucí čas
gerundio *Stare* + gerundium
sapere *Sapere*, nebo *conoscere*?
condizionale Podmiňovací způsob přítomný
imperativo Rozkazovací způsob
combinati Složená zájmena
cine Částice *ci* a *ne*
relativi Vztažná zájmena (*che*, *cui*, *il cui*)
trapassato Předminulý čas (*trapassato prossimo*)
futuroanteriore Předbudoucí čas
comparativi Stupňování přídavných jmen
connettivi Spojovací výrazy
congiuntivo Konjunktiv přítomný
ipotetico Podmínkové věty
passiva Trpný rod a *si*
condizionalepassato Podmiňovací způsob minulý
congiuntivoimperfetto Konjunktiv imperfekta
congiuntivotrapassato Konjunktiv minulý a předminulý
pronominali *Farcela*, *andarsene* a podobná slovesa
implicite Gerundium a příčestí místo věty
remoto *Passato remoto*
registro Formální a neformální italština
espressioni Ustálená spojení
falsiamici Zrádná slova
conversazione Věty pro konverzaci
lettura Porozumění čtenému textu
ascolto Porozumění poslechu`,
  perche: `
a1-1a Věk se v italštině „má“: *ho ventotto anni*, nikdy *sono ventotto*.
a1-1b Pro jednu věc je *c’è*, pro více věcí *ci sono*.
a1-2a Čeština členy nemá, italština je potřebuje: *il fratello di Marta*. Před f stojí *il*.
a1-2b *Occhiali* je mužský rod, množné číslo a začíná samohláskou: *gli occhiali*.
a1-3a Anna a Paolo = oni: *loro lavorano*.
a1-3b Já a Marta = my: *noi andiamo*.
a1-4a „U Paola“ se řekne *da Paolo*: *ceno da Paolo*.
a1-4b U hodin se používá *alle* (a + le): *alle otto*.
a1-5a *Magliette* je ženský rod, množné číslo, a přídavné jméno také: *bianche*. Stojí až za podstatným jménem.
a1-5b *Sorella* je ženský rod, jednotné číslo: *mia sorella*, bez členu.
a1-6a V baru stačí říct, co chcete, a přidat *per favore*.
a1-6b *Come va?* znamená „jak se máš?“: *bene, benissimo, così così*…
a1-7a Giulia píše, že přijede v sedm, ne v půl sedmé (*sei e mezza*).
a1-7b V sobotu je otevřeno jen dopoledne; ve dvě odpoledne je zavřeno i v ostatní dny.
a1-8a Slečna v baru říká *quattro euro e venti*: 4,20.
a1-8b *Le nove meno un quarto* je tři čtvrtě na devět: 8.45.
a2-1a *Tornare* se pojí s *essere* a příčestí se shoduje: *Chiara è tornata*, jako „vrátila se“.
a2-1b Když je *le* před slovesem, příčestí se shoduje: *le ho messe*.
a2-2a Pozor na český nedokonavý vid: „učila jsem se“ od dvou do šesti je v italštině uzavřený děj, tedy *ho studiato*.
a2-2b Po *mentre* děj právě probíhá: *imperfetto*. Zvonící telefon je nová událost.
a2-3a „Pomáhat“ má třetí pád, ale *aiutare* má předmět přímý: *aiuto la nonna → la aiuto*.
a2-3b *Il pane* je mužský rod, jednotné číslo: *lo compro io*.
a2-4a Sloveso se shoduje s tím, co se líbí, jako v češtině: *i gatti piacciono*.
a2-4b Oni, v budoucím čase: *vivranno*.
a2-5a Pro to, co právě probíhá, se používá *stare* + gerundium: *sto mangiando*.
a2-5b Co jsme se naučili, vyjadřuje *sapere* + infinitiv: *sa nuotare*.
a2-6a Zrádné slovo: *la firma* je podpis. „Firma“ se řekne *l’azienda* nebo *la ditta*.
a2-6b *Ti va…?* je pozvání („máš chuť na…?“). Zdvořile odmítnete: *mi dispiace, non posso*.
a2-7a Topení nefungovalo, proto jim soused půjčil kamínka.
a2-7b Bez výtahu se chodí po schodech, tedy pěšky.
a2-8a Hlášení říká: ne z třetí koleje, ale z osmé.
a2-8b Paola říká *compra i biglietti*. Autobusem jede ona a peníze dá ona Marcovi.
b1-1a Rada s *al tuo posto* („na tvém místě“) vyžaduje podmiňovací způsob: *parlerei*.
b1-1b S *Signora* se vyká, tedy *Lei*: *si accomodi*. Je to třetí osoba, ne druhá.
b1-2a Saře + klíče = *gliele*, jedním slovem.
b1-2b *Ne* vyjadřuje množství: *ne bevo tre*, tři z těch káv. V češtině se vynechává.
b1-3a Po předložce se používá *cui*: *con cui lavoro* = se kterou pracuji.
b1-3b Bez předložky se používá *che*, pro všechny rody: *il film che abbiamo visto*.
b1-4a Vlak odjel před naším příjezdem: *trapassato prossimo* s *essere*. Čeština tu má jen minulý čas.
b1-4b Budoucí děj, který skončí před jiným: *avremo finito*. V češtině stačí „až dojíme“.
b1-5a „Už jdu!“ se italsky řekne *arrivo!*: sloveso se dívá očima toho, kdo čeká.
b1-5b Třetí stupeň: *la persona più simpatica del gruppo*.
b1-6a Druhá část je v protikladu k první: potřebujete *però* nebo *ma*.
b1-6b *In bocca al lupo!* („do vlčí tlamy“) se říká, když přejete štěstí, jako „zlom vaz!“.
b1-7a Pěšky objevil nové věci a do práce chodí klidnější: s autem nespěchá.
b1-7b Deset minut denně pomůže víc než dvě hodiny v neděli.
b1-8a Kurýr přijel, ale nikoho nezastihl.
b1-8b O dezert se postará teta (*ci pensa la zia*): Giorgio může přinést chléb.
b2-1a Po *non credo che* následuje konjunktiv: *abbia*.
b2-1b *Purché* („pokud jen, za předpokladu že“) uvádí podmínku a vyžaduje konjunktiv.
b2-2a Možná podmínka: *se* + konjunktiv imperfekta, pak podmiňovací způsob. Po *se* nikdy není *avrei*, i když česky říkáme „kdybych měl“.
b2-2b Nesplnitelná podmínka v minulosti: *se* + předminulý konjunktiv, pak minulý podmiňovací způsob.
b2-3a Most sám nestaví, někdo ho postavil: je potřeba trpný rod.
b2-3b S tímto *si* se sloveso shoduje s věcí: *si preparano dolci*.
b2-4a Po *pensavo che* nestačí přítomný čas jako v češtině („myslel jsem, že je nemocný“): potřebujete konjunktiv imperfekta, *fosse*.
b2-4b Po *vorrei che* se používá konjunktiv imperfekta: *dicessi*.
b2-5a *Farcela* znamená zvládnout to, mít sílu: *non ce la faccio più* = už nemůžu.
b2-5b *Andarsene* („odejít“) v *passato prossimo*: *se n’è andato*.
b2-6a Formální e-mail vyžaduje *Lei* a závěr jako *cordiali saluti*.
b2-6b Mít hlavu v oblacích znamená být roztržitý.
b2-7a Text uznává výhody, ale pak stanoví mez: nefunguje to všude.
b2-7b Třešně „byly celou řečí“: dědeček mluvil tím, co dělal.
b2-8a Byt je v prvním patře nad podnikem: problém je hluk.
b2-8b *Tenere un corso* znamená vést kurz: od září je učitelkou ona.
c1-1a S *pensavo che* vyžaduje dřívější děj předminulý konjunktiv: *foste partiti*.
c1-1b Nesplnitelné přání v minulosti: *magari* (kéž by) + předminulý konjunktiv.
c1-2a *Sebbene* znamená „ačkoli“ a vyžaduje konjunktiv.
c1-2b *Qualora* je formální „pokud“ a vyžaduje konjunktiv.
c1-3a Absolutní příčestí se shoduje s podstatným jménem: *terminata la riunione* = když schůze skončila.
c1-3b *Pur* se pojí s gerundiem: *pur essendo stanchissima* = i když byla velmi unavená.
c1-4a *Passato remoto* slovesa *divenire* je nepravidelné: *divenne*.
c1-4b *Passato remoto* slovesa *mettersi* je nepravidelné: *si mise*.
c1-5a „Jehož romány“: člen + *cui* + podstatné jméno, *i cui romanzi*.
c1-5b *Non volerne sapere* obsahuje *ne*: *non voglio saperne più niente*.
c1-6a „Díra ve vodě“ je pokus, který k ničemu nevede.
c1-6b Zákon *entra in vigore* (vstupuje v platnost); *roba*, *’sta* a *mi sa* patří do mluvené řeči.
c1-7a Ironie je v závěru: hodinky neumějí spočítat to důležité, třeba tři hodiny smíchu.
c1-7b „Rez“ je nedbalost, „růst“ je změna: nemají se zaměňovat.
c1-8a *Nero su bianco* znamená černé na bílém: před podpisem chce data písemně.
c1-8b Akustika *lasciava a desiderare* (nebyla ideální), ale za klavíristou by šla kamkoli.`,
};
