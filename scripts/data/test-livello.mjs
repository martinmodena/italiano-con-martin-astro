// Test di livello: domande, spiegazioni e testi di servizio (2026-12-29).
//
// Ogni livello ha 8 prove (posti); ogni prova ha due versioni, «a» e «b»: chi rifà il test trova
// l'altra. La PRIMA opzione è sempre quella giusta: l'ordine lo mescola la pagina.
// Campi: tipo ('frase' | 'situazione' | 'lettura' | 'ascolto'), tema (chiave di TEMI),
// testo (brano o audio), q (domanda, ___ è lo spazio vuoto), opz, perche (spiegazione finale).
// Le domande restano in italiano in tutte le lingue; si traducono perche, TEMI e UI.
// L'audio di una prova di ascolto è public/assets/test-livello/<id>.mp3 (voce di Isabella):
// se cambia il testo, rigenerarlo con scripts/generate-level-test-audio.py.

import { trappole } from './test-livello-trappole.mjs';
import cs from './test-livello-i18n/cs.mjs';
import de from './test-livello-i18n/de.mjs';
import en from './test-livello-i18n/en.mjs';
import es from './test-livello-i18n/es.mjs';
import fr from './test-livello-i18n/fr.mjs';
import ja from './test-livello-i18n/ja.mjs';
import pl from './test-livello-i18n/pl.mjs';
import pt from './test-livello-i18n/pt.mjs';
import tr from './test-livello-i18n/tr.mjs';

const f = (id, tema, q, opz, perche) => ({ id, tipo: 'frase', tema, q, opz, perche });
const s = (id, tema, q, opz, perche) => ({ id, tipo: 'situazione', tema, q, opz, perche });
const l = (id, testo, q, opz, perche) => ({ id, tipo: 'lettura', tema: 'lettura', testo, q, opz, perche });
const a = (id, testo, q, opz, perche) => ({ id, tipo: 'ascolto', tema: 'ascolto', testo, q, opz, perche });


const I18N = { en, es, pt, fr, cs, pl, tr, de, ja };

export const LIVELLI = ['a1', 'a2', 'b1', 'b2', 'c1'];

export const DOMANDE = {
  a1: [
    [
      f('a1-1a', 'avere', '— Quanti anni hai? — ___ ventotto anni.', ['Ho', 'Sono', 'Prendo', 'Sto'], 'Per l’età si usa «avere»: ho ventotto anni.'),
      f('a1-1b', 'ceci', 'In cucina ___ due sedie e un tavolo.', ['ci sono', 'c’è', 'sono', 'hanno'], 'Con più cose si dice «ci sono»; con una sola «c’è».'),
    ],
    [
      f('a1-2a', 'articoli', 'Dov’è ___ zaino di Luca?', ['lo', 'il', 'l’', 'la'], 'Davanti alla z l’articolo maschile è «lo»: lo zaino.'),
      f('a1-2b', 'articoli', 'Mi dai ___ occhiali, per favore?', ['gli', 'i', 'le', 'lo'], '«Occhiali» è maschile plurale e comincia con una vocale: gli occhiali.'),
    ],
    [
      f('a1-3a', 'presente', 'Anna e Paolo ___ in un ristorante vicino alla stazione.', ['lavorano', 'lavora', 'lavoriamo', 'lavorate'], 'Anna e Paolo = loro: loro lavorano.'),
      f('a1-3b', 'irregolari', 'Stasera io e Marta ___ al cinema.', ['andiamo', 'vado', 'vanno', 'andate'], 'Io e Marta = noi: noi andiamo.'),
    ],
    [
      f('a1-4a', 'preposizioni', 'Domani vado ___ Roma in treno.', ['a', 'in', 'di', 'su'], 'Con le città si usa «a»: vado a Roma.'),
      f('a1-4b', 'articolate', 'Il supermercato apre ___ otto.', ['alle', 'le', 'a', 'nelle'], 'Per l’ora si usa «alle» (a + le): alle otto.'),
    ],
    [
      f('a1-5a', 'aggettivi', 'Per l’estate compro due ___.', ['magliette bianche', 'magliette bianchi', 'magliette bianca', 'maglietta bianche'], '«Magliette» è femminile plurale, quindi anche l’aggettivo: bianche.'),
      f('a1-5b', 'possessivi', '— Chi è la ragazza nella foto? — È ___, si chiama Irene.', ['mia sorella', 'mio sorella', 'mie sorella', 'miei sorella'], '«Sorella» è femminile singolare: mia sorella, senza articolo.'),
    ],
    [
      s('a1-6a', 'conversazione', 'Sei al bar e vuoi ordinare. Che cosa dici?', ['Un cappuccino, per favore.', 'Sono un cappuccino, grazie.', 'Dov’è il cappuccino?', 'Ti piace il cappuccino?'], 'Al bar basta dire che cosa vuoi e aggiungere «per favore».'),
      s('a1-6b', 'conversazione', 'Un’amica ti chiede: «Come va?». Che cosa rispondi?', ['Bene, grazie. E tu?', 'Piacere, sono Marco.', 'In autobus, e tu?', 'Alle otto, grazie.'], '«Come va?» chiede come stai: bene, benissimo, così così…'),
    ],
    [
      l('a1-7a', 'Ciao Sara! Il treno è in ritardo. Arrivo alle sette, non alle sei e mezza. Mi aspetti al bar della stazione? Giulia', 'A che ora arriva Giulia?', ['Alle sette', 'Alle sei', 'Alle sei e mezza', 'Alle sette e mezza'], 'Giulia scrive: «Arrivo alle sette, non alle sei e mezza».'),
      l('a1-7b', 'FARMACIA\nDal lunedì al venerdì: 8.30–13.00 e 15.30–19.30\nSabato: solo la mattina, 8.30–13.00\nDomenica: chiuso', 'Quando è aperta la farmacia?', ['Sabato alle dieci di mattina', 'Sabato alle cinque del pomeriggio', 'Domenica alle nove di mattina', 'Lunedì alle due del pomeriggio'], 'Il sabato è aperta solo la mattina; alle due del pomeriggio è chiusa anche negli altri giorni.'),
    ],
    [
      a('a1-8a', 'Buongiorno! Allora, due caffè e un cornetto: sono quattro euro e venti.', 'Quanto costa la colazione?', ['4,20 €', '4,12 €', '14,20 €', '2,20 €'], 'La barista dice «quattro euro e venti».'),
      a('a1-8b', 'Ciao Luca, sono Elena. Sono davanti al cinema. Il film comincia alle nove meno un quarto. Tu dove sei?', 'A che ora comincia il film?', ['Alle 8.45', 'Alle 9.00', 'Alle 9.15', 'Alle 8.15'], '«Le nove meno un quarto» sono le 8.45.'),
    ],
  ],

  a2: [
    [
      f('a2-1a', 'passato', 'Ieri sera Chiara ___ a casa tardi.', ['è tornata', 'ha tornato', 'è tornato', 'ha tornata'], '«Tornare» vuole «essere» e il participio si accorda: Chiara è tornata.'),
      f('a2-1b', 'diretti', '— Hai visto le chiavi? — Sì, le ___ sul tavolo.', ['ho messe', 'ho messo', 'sono messe', 'ho mettute'], 'Con «le» prima del verbo il participio si accorda: le ho messe.'),
    ],
    [
      f('a2-2a', 'imperfetto', 'Quando ero piccolo, ogni estate ___ al mare dai nonni.', ['andavo', 'sono andato', 'vado', 'andrò'], 'Un’abitudine del passato va all’imperfetto: ogni estate andavo.'),
      f('a2-2b', 'passatoimperfetto', 'Mentre ___ la doccia, è suonato il telefono.', ['facevo', 'ho fatto', 'farò', 'faccio'], 'Dopo «mentre» l’azione è in corso: imperfetto. Il telefono che suona è il fatto nuovo.'),
    ],
    [
      f('a2-3a', 'indiretti', 'Domani è il compleanno di Marco: ___ regalo un libro.', ['gli', 'lo', 'le', 'la'], 'Regalo un libro a Marco: a lui = gli.'),
      f('a2-3b', 'diretti', '— Compri tu il pane? — Sì, ___ compro io.', ['lo', 'gli', 'la', 'li'], 'Il pane è maschile singolare: lo compro io.'),
    ],
    [
      f('a2-4a', 'piacere', 'A mia figlia ___ molto i gatti.', ['piacciono', 'piace', 'piaci', 'piacciamo'], 'Il verbo segue la cosa che piace: i gatti piacciono.'),
      f('a2-4b', 'futuro', 'L’anno prossimo Paolo e Lucia ___ in una casa più grande.', ['vivranno', 'vivevano', 'vivrà', 'hanno vissuto'], 'Loro, al futuro: vivranno.'),
    ],
    [
      f('a2-5a', 'gerundio', 'Posso chiamarti più tardi? Adesso ___.', ['sto mangiando', 'sono mangiando', 'sto mangiare', 'ho mangiando'], 'Per un’azione in corso si usa «stare» + gerundio: sto mangiando.'),
      f('a2-5b', 'sapere', 'Mio fratello ha quarant’anni, ma non ___ nuotare: non ha mai imparato.', ['sa', 'conosce', 'sta', 'ha'], 'Una cosa imparata si dice con «sapere» + infinito: sa nuotare.'),
    ],
    [
      s('a2-6a', 'conversazione', 'In un negozio provi una giacca: è troppo piccola. Che cosa chiedi?', ['Avete una taglia più grande?', 'Avete un prezzo più basso?', 'Posso pagare con la carta?', 'Dove sono i camerini?'], 'Per i vestiti si parla di «taglia»: più grande, più piccola.'),
      s('a2-6b', 'conversazione', 'Un amico ti scrive: «Ti va una pizza stasera?». Tu non sei libero. Che cosa rispondi?', ['Mi dispiace, stasera non posso. Facciamo domani?', 'Sì, volentieri! A che ora ci vediamo?', 'Mi dispiace, la pizza era troppo salata.', 'Figurati, non c’è problema!'], '«Ti va…?» è un invito. Per rifiutare con gentilezza: mi dispiace, non posso.'),
    ],
    [
      l('a2-7a', 'Cara Anna,\nla casa al lago è bellissima, ma i primi giorni sono stati difficili: pioveva sempre e il riscaldamento non funzionava. Per fortuna il vicino ci ha prestato una stufa. Da ieri c’è il sole e finalmente abbiamo fatto il bagno. Torniamo domenica.\nUn abbraccio, Rita', 'Che problema c’era nei primi giorni?', ['In casa faceva freddo', 'La casa era troppo piccola', 'Il vicino era antipatico', 'Il lago era lontano'], 'Il riscaldamento non funzionava, per questo il vicino ha prestato una stufa.'),
      l('a2-7b', 'Cari condomini,\ngiovedì mattina l’ascensore non funzionerà: viene il tecnico per il controllo. Dalle 8 alle 12 usate le scale, per favore. Chi ha bisogno di aiuto con la spesa può chiamare il portiere.\nGrazie!', 'Che cosa succede giovedì mattina?', ['Bisogna salire a piedi', 'Il portiere non lavora', 'Le scale sono chiuse', 'I negozi portano la spesa a casa'], 'Senza ascensore si usano le scale, cioè si sale a piedi.'),
    ],
    [
      a('a2-8a', 'Attenzione: il treno regionale per Firenze, delle dieci e quindici, oggi non parte dal binario tre, ma dal binario otto. Il treno viaggia con venti minuti di ritardo.', 'Da quale binario parte il treno?', ['Dal binario 8', 'Dal binario 3', 'Dal binario 10', 'Dal binario 20'], 'L’annuncio dice: «non parte dal binario tre, ma dal binario otto».'),
      a('a2-8b', 'Ciao Marco, sono Paola. Volevo venire in bicicletta, ma piove troppo, quindi prendo l’autobus. Se arrivi prima tu, compra i biglietti: poi ti do i soldi.', 'Che cosa chiede Paola a Marco?', ['Di comprare i biglietti', 'Di prendere l’autobus', 'Di prestarle la bicicletta', 'Di darle i soldi'], 'Paola dice: «compra i biglietti». L’autobus lo prende lei, e i soldi li dà lei a Marco.'),
    ],
  ],

  b1: [
    [
      f('b1-1a', 'condizionale', 'Al tuo posto, io ___ con il medico.', ['parlerei', 'parlo', 'parlavo', 'parlerò'], 'Per dare un consiglio, «al tuo posto» vuole il condizionale: parlerei.'),
      f('b1-1b', 'imperativo', '(In ufficio, a una cliente) Signora, ___ pure qui: il direttore arriva subito.', ['si accomodi', 'accomodati', 'accomodatevi', 'ti accomodi'], 'Con «Signora» si dà del Lei: si accomodi.'),
    ],
    [
      f('b1-2a', 'combinati', '— Hai dato le chiavi a Sara? — Sì, ___ ho date stamattina.', ['gliele', 'glieli', 'le le', 'ci le'], 'A Sara + le chiavi = gliele.'),
      f('b1-2b', 'cine', '— Quanti caffè bevi al giorno? — ___ bevo tre.', ['Ne', 'Li', 'Ci', 'Gli'], '«Ne» indica una quantità: ne bevo tre, cioè tre di quei caffè.'),
    ],
    [
      f('b1-3a', 'relativi', 'Ti presento la ragazza con ___ lavoro.', ['cui', 'che', 'chi', 'quale'], 'Dopo una preposizione si usa «cui»: con cui lavoro.'),
      f('b1-3b', 'relativi', 'Il film ___ abbiamo visto ieri era noioso.', ['che', 'cui', 'chi', 'quale'], 'Senza preposizione si usa «che»: il film che abbiamo visto.'),
    ],
    [
      f('b1-4a', 'trapassato', 'Quando siamo arrivati in stazione, purtroppo il treno ___.', ['era già partito', 'aveva già partito', 'è già partito', 'sarà già partito'], 'Il treno è partito prima del nostro arrivo: trapassato prossimo, con «essere».'),
      f('b1-4b', 'futuroanteriore', 'Usciremo appena ___ di mangiare.', ['avremo finito', 'avevamo finito', 'avremmo finito', 'finivamo'], 'Un’azione futura che finisce prima di un’altra: futuro anteriore, avremo finito.'),
    ],
    [
      f('b1-5a', 'comparativi', 'Per me leggere un libro è più rilassante ___ guardare il telefono.', ['che', 'di', 'come', 'quanto'], 'Tra due verbi all’infinito il confronto si fa con «che».'),
      f('b1-5b', 'comparativi', 'Marta è la persona ___ simpatica del gruppo.', ['più', 'molto', 'meglio', 'tanto'], 'Il superlativo relativo: la persona più simpatica del gruppo.'),
    ],
    [
      f('b1-6a', 'connettivi', 'Volevamo andare in montagna, ___ aveva nevicato troppo e le strade erano chiuse.', ['però', 'quindi', 'perciò', 'affinché'], 'La seconda parte contrasta con la prima: serve «però» o «ma».'),
      s('b1-6b', 'conversazione', 'Una collega ti dice: «Domani ho un colloquio di lavoro, sono nervosissima!». Che cosa le rispondi?', ['In bocca al lupo!', 'Buon appetito!', 'Che peccato!', 'Buona guarigione!'], '«In bocca al lupo!» si dice per augurare buona fortuna.'),
    ],
    [
      l('b1-7a', 'Per anni Davide ha preso la macchina per andare in ufficio, anche se abitava a soli tre chilometri. Poi, un inverno, la macchina si è rotta e il meccanico gli ha chiesto due settimane per ripararla. Davide ha cominciato ad andare a piedi, convinto di resistere un paio di giorni. Invece ha scoperto una libreria, ha conosciuto il fornaio e ha smesso di arrivare nervoso al lavoro. Quando il meccanico lo ha chiamato, Davide gli ha risposto: «Può tenerla ancora un po’?»', 'Perché Davide lascia la macchina dal meccanico?', ['Perché ormai gli piace andare a piedi', 'Perché non ha i soldi per pagare', 'Perché la macchina non è ancora pronta', 'Perché l’officina è troppo lontana'], 'Camminando ha scoperto cose nuove e arriva al lavoro più tranquillo: non ha fretta di riavere la macchina.'),
      l('b1-7b', 'Molti pensano che per imparare una lingua serva studiare un’ora al giorno. In realtà dieci minuti ogni giorno aiutano più di due ore la domenica: il cervello ricorda meglio quando rivede le cose spesso. Naturalmente dieci minuti non bastano per diventare bravissimi. Però sono facili da trovare, e chi comincia con poco di solito non smette.', 'Che cosa consiglia il testo?', ['Di studiare poco, ma spesso', 'Di studiare due ore la domenica', 'Di studiare solo quando c’è tempo', 'Di smettere dopo dieci minuti'], 'Dieci minuti ogni giorno aiutano più di due ore la domenica.'),
    ],
    [
      a('b1-8a', 'Gentile cliente, la informiamo che il corriere è passato stamattina con il suo pacco, ma non ha trovato nessuno. Può ritirarlo da domani in via Verdi, oppure chiamarci per fissare una nuova consegna entro venerdì.', 'Perché il cliente non ha ancora il pacco?', ['Perché non era in casa', 'Perché l’indirizzo era sbagliato', 'Perché il pacco si è perso', 'Perché l’ufficio era chiuso'], 'Il corriere è passato, ma «non ha trovato nessuno».'),
      a('b1-8b', 'Ciao Giorgio, sono la mamma. Guarda che la cena di sabato l’abbiamo spostata a domenica a pranzo, perché tua sorella lavora. Non portare il dolce, ci pensa la zia. Se vuoi, porta il pane. Un bacio!', 'Che cosa può portare Giorgio?', ['Il pane', 'Il dolce', 'Il vino', 'Niente'], 'Al dolce «ci pensa la zia»: Giorgio, se vuole, porta il pane.'),
    ],
  ],

  b2: [
    [
      f('b2-1a', 'congiuntivo', 'Non credo che Luca ___ ragione.', ['abbia', 'ha', 'abbi', 'avere'], 'Dopo «non credo che» si usa il congiuntivo: abbia.'),
      f('b2-1b', 'congiuntivo', 'Ti presto la macchina, ___ tu sia prudente.', ['purché', 'anche se', 'siccome', 'dato che'], '«Purché» introduce una condizione e vuole il congiuntivo.'),
    ],
    [
      f('b2-2a', 'ipotetico', 'Se ___ più tempo, imparerei a suonare il pianoforte.', ['avessi', 'avrei', 'ho', 'avrò'], 'Ipotesi possibile: se + congiuntivo imperfetto, poi condizionale.'),
      f('b2-2b', 'ipotetico', 'Se mi avessi chiamato, ti ___ ad aiutare.', ['sarei venuto', 'fossi venuto', 'sarò venuto', 'venissi'], 'Ipotesi impossibile, nel passato: se + congiuntivo trapassato, poi condizionale passato.'),
    ],
    [
      f('b2-3a', 'passiva', 'Questo ponte ___ dai Romani duemila anni fa.', ['fu costruito', 'ha costruito', 'costruì', 'fu costruendo'], 'Il ponte non costruisce: è costruito da qualcuno. Serve la forma passiva.'),
      f('b2-3b', 'passiva', 'In questa regione ___ dolci buonissimi.', ['si preparano', 'si prepara', 'ci prepara', 'si è preparato'], 'Con il «si» passivante il verbo si accorda con la cosa: si preparano dolci.'),
    ],
    [
      f('b2-4a', 'condizionalepassato', 'Ha detto che ___ il giorno dopo, ma non l’abbiamo più visto.', ['sarebbe tornato', 'tornerebbe', 'tornasse', 'sarà tornato'], 'Il futuro visto dal passato si esprime con il condizionale passato.'),
      f('b2-4b', 'congiuntivoimperfetto', 'Vorrei che tu mi ___ la verità.', ['dicessi', 'diresti', 'dirai', 'dici'], 'Dopo «vorrei che» si usa il congiuntivo imperfetto: dicessi.'),
    ],
    [
      f('b2-5a', 'pronominali', 'Sono stanchissimo: non ___ più!', ['ce la faccio', 'me la faccio', 'ci la faccio', 'ce ne faccio'], '«Farcela» vuol dire riuscire, avere la forza: ce la faccio.'),
      f('b2-5b', 'pronominali', 'Marco si è offeso e ___ senza salutare.', ['se n’è andato', 'se l’è andato', 'si ne è andato', 'gliene è andato'], '«Andarsene» al passato prossimo: se n’è andato.'),
    ],
    [
      s('b2-6a', 'registro', 'Scrivi un’email a una direttrice che non conosci. Come la chiudi?', ['In attesa di un Suo riscontro, porgo cordiali saluti.', 'Fammi sapere appena puoi, un caro abbraccio.', 'Ci sentiamo presto, stammi bene e a dopo.', 'Aspetto una tua risposta, ciao e grazie mille.'], 'In un’email formale si usano il Lei e una formula come «cordiali saluti».'),
      s('b2-6b', 'espressioni', 'Un’amica dice: «Ho perso di nuovo le chiavi. Ho sempre la testa fra le nuvole!». Che cosa vuol dire?', ['È molto distratta', 'È molto stanca', 'Ha paura di volare', 'Ha mal di testa'], '«Avere la testa fra le nuvole» vuol dire essere distratti.'),
    ],
    [
      l('b2-7a', 'Ogni volta che in un quartiere si propone di chiudere una strada alle auto, i commercianti protestano: temono di perdere i clienti. Eppure, a distanza di qualche anno, sono spesso gli stessi commercianti a non voler tornare indietro. Chi passa a piedi, infatti, si ferma davanti alle vetrine, mentre chi guida cerca soltanto parcheggio. Questo non significa che la soluzione vada bene ovunque: dove mancano gli autobus, chiudere una strada vuol dire soltanto spostare il traffico in quella accanto.', 'Che cosa pensa chi scrive?', ['Che chiudere una strada funziona, ma non dappertutto', 'Che i commercianti hanno ragione a protestare', 'Che andrebbero chiuse alle auto tutte le strade', 'Che chiudere le strade è sempre inutile'], 'Il testo riconosce i vantaggi, poi mette un limite: «Questo non significa che la soluzione vada bene ovunque».'),
      l('b2-7b', 'Mio nonno non diceva mai «ti voglio bene». Se glielo facevi notare, borbottava qualcosa e usciva in giardino. Solo che poi, la mattina, trovavi la bicicletta con le ruote gonfie e la catena pulita, oppure un sacchetto di ciliegie sulla porta. Ci ho messo anni a capire che quelle ciliegie erano un discorso intero. Oggi, quando mio figlio parte per un viaggio, mi accorgo che anch’io non dico granché: gli controllo le gomme della macchina.', 'Che cosa ha capito, con gli anni, chi racconta?', ['Che il nonno dimostrava l’affetto con i gesti', 'Che il nonno voleva più bene al giardino', 'Che il nonno era arrabbiato con la famiglia', 'Che con i figli bisogna parlare di più'], 'Le ciliegie «erano un discorso intero»: il nonno parlava con i gesti.'),
    ],
    [
      a('b2-8a', 'Allora, l’appartamento è luminoso e la cucina è nuova, su questo niente da dire. Il prezzo sarebbe anche buono. Quello che mi lascia perplessa è il rumore: siamo proprio sopra un locale che chiude alle due di notte. Se fosse al quinto piano ci penserei, ma al primo, no, grazie.', 'Perché la donna non vuole l’appartamento?', ['È rumoroso', 'Costa troppo', 'È poco luminoso', 'È al quinto piano'], 'L’appartamento è al primo piano, sopra un locale: il problema è il rumore.'),
      a('b2-8b', 'Mi ero iscritta al corso di ceramica quasi per scherzo, per accompagnare un’amica. Lei dopo due lezioni ha mollato; io, che non ne avevo nessuna voglia, sono ancora qui dopo tre anni. Anzi, da settembre il corso lo tengo io.', 'Che cosa fa oggi la donna?', ['Insegna ceramica', 'Ha lasciato il corso', 'Segue il corso con un’amica', 'Cerca un corso diverso'], '«Tenere un corso» vuol dire insegnare: da settembre l’insegnante è lei.'),
    ],
  ],

  c1: [
    [
      f('c1-1a', 'congiuntivotrapassato', 'Pensavo che voi ___ da un pezzo: invece eravate ancora a casa.', ['foste partiti', 'siate partiti', 'siete partiti', 'sarete partiti'], 'Con «pensavo che» un fatto precedente vuole il congiuntivo trapassato: foste partiti.'),
      f('c1-1b', 'congiuntivotrapassato', 'Magari ___ prima! Ormai è troppo tardi.', ['l’avessi saputo', 'l’avrei saputo', 'l’abbia saputo', 'l’avrò saputo'], 'Un desiderio impossibile, nel passato: magari + congiuntivo trapassato.'),
    ],
    [
      f('c1-2a', 'connettivi', '___ avesse ragione, Laura preferì non discutere.', ['Sebbene', 'Tuttavia', 'Siccome', 'Pur'], '«Sebbene» introduce una concessione e vuole il congiuntivo.'),
      f('c1-2b', 'connettivi', '___ avesse bisogno di ulteriori informazioni, non esiti a contattarci.', ['Qualora', 'Affinché', 'Tuttavia', 'Dopodiché'], '«Qualora» è un «se» formale e vuole il congiuntivo.'),
    ],
    [
      f('c1-3a', 'implicite', '___ la riunione, tutti tornarono in ufficio.', ['Terminata', 'Terminato', 'Terminare', 'Terminante'], 'Il participio assoluto si accorda con il nome: terminata la riunione = quando la riunione terminò.'),
      f('c1-3b', 'implicite', 'Pur ___ stanchissima, Elena rimase fino alla fine.', ['essendo', 'fosse', 'sia', 'era'], '«Pur» vuole il gerundio: pur essendo stanchissima = anche se era stanchissima.'),
    ],
    [
      f('c1-4a', 'remoto', 'Nel 1861 l’Italia ___ uno Stato unitario.', ['divenne', 'divenì', 'divenisse', 'divenga'], 'Il passato remoto di «divenire» è irregolare: divenne.'),
      f('c1-4b', 'remoto', 'Quando vide il conto, il cliente ___ a ridere.', ['si mise', 'si metté', 'si misse', 'si mettesse'], 'Il passato remoto di «mettersi» è irregolare: si mise.'),
    ],
    [
      f('c1-5a', 'relativi', 'È uno scrittore ___ romanzi sono stati tradotti in trenta lingue.', ['i cui', 'di cui', 'che i', 'dei quali'], 'Per il possesso: articolo + cui + nome. I cui romanzi = i romanzi dello scrittore.'),
      f('c1-5b', 'cine', 'Di quella storia non ___ più niente: per me è chiusa.', ['voglio saperne', 'voglio saperci', 'voglio saperlo', 'mi voglio saperne'], '«Non volerne sapere» ha «ne»: non voglio saperne più niente.'),
    ],
    [
      s('c1-6a', 'espressioni', '«Il progetto è stato un buco nell’acqua.» Che cosa vuol dire?', ['Non ha dato nessun risultato', 'È costato più del previsto', 'È stato una bella sorpresa', 'È finito prima del previsto'], '«Un buco nell’acqua» è un tentativo che non porta a niente.'),
      s('c1-6b', 'registro', 'Quale frase è adatta a un articolo di giornale?', ['Il provvedimento entrerà in vigore il primo marzo.', 'La roba nuova parte il primo marzo, a quanto pare.', 'Dal primo marzo c’è ’sta cosa nuova da rispettare.', 'Mi sa che la legge comincia il primo marzo, boh.'], 'Una legge «entra in vigore»; «roba», «’sta» e «mi sa» sono della lingua parlata.'),
    ],
    [
      l('c1-7a', 'Mi hanno regalato un orologio che conta i passi, misura il sonno e, quando sto seduto troppo a lungo, vibra con una certa severità. Da allora dormo peggio, perché so che qualcuno prende nota. L’altra sera, finita una cena lunga e allegra, l’orologio mi ha comunicato che la giornata era stata «poco produttiva». Ci ho riflettuto: avevo riso per tre ore. Se non altro, adesso so con esattezza quali sono le cose che non sa contare.', 'Qual è l’idea di fondo del testo?', ['Ciò che vale davvero spesso non si può misurare', 'Un orologio così aiuta a vivere in modo più sano', 'Le cene troppo lunghe rovinano il sonno', 'Questi orologi contano male i passi e le ore'], 'L’ironia sta nel finale: l’orologio non sa contare le cose importanti, come tre ore di risate.'),
      l('c1-7b', 'Si dice spesso che le lingue si impoveriscano perché i giovani non sanno più usarle. È un lamento antico: lo ripetevano già i maestri di latino, che deploravano gli errori degli allievi. Proprio alcuni di quegli errori, però, sono diventati regole dell’italiano, del francese, dello spagnolo. Ciò non toglie che esistano testi scritti male, e che valga la pena di correggerli. Ma confondere una lingua trascurata con una lingua che cambia significa scambiare la ruggine con la crescita.', 'Che cosa sostiene chi scrive?', ['Che una lingua che cambia non è una lingua che peggiora', 'Che i giovani di oggi parlano peggio di quelli di ieri', 'Che gli errori di chi scrive non vanno mai corretti', 'Che il latino era più ricco delle lingue di oggi'], 'La «ruggine» è la trascuratezza, la «crescita» è il cambiamento: non vanno confuse.'),
    ],
    [
      a('c1-8a', 'Guardi, non è che la proposta non mi convinca, anzi. È che l’ultima volta, a forza di dire «poi si vede», ci siamo ritrovati a rifare tutto a giugno. Quindi, prima di firmare, vorrei le date nero su bianco.', 'Che cosa chiede la donna?', ['Un calendario scritto', 'Una proposta diversa', 'Di rimandare tutto a giugno', 'Uno sconto prima della firma'], '«Nero su bianco» vuol dire per iscritto: vuole le date scritte prima di firmare.'),
      a('c1-8b', 'Del concerto ti dico solo questo: la sala era mezza vuota, l’acustica lasciava a desiderare e il pianista è arrivato con quaranta minuti di ritardo. Eppure, quando ha cominciato a suonare, ho smesso di guardare l’orologio. In quella sala non ci tornerei, ma lui lo seguirei ovunque.', 'Che opinione ha la donna?', ['Le è piaciuto il pianista, ma non la sala', 'Le è piaciuta la sala, ma non il pianista', 'Non le è piaciuto niente del concerto', 'Le è piaciuto tutto, tranne il ritardo'], 'L’acustica «lasciava a desiderare», ma il pianista «lo seguirei ovunque».'),
    ],
  ],
};

// Temi della scheda finale: nome e lezione del sito che li spiega (percorso italiano, null se non c'è ancora).
export const TEMI = {
  avere: { nome: 'Il verbo avere', url: 'grammatica/a1/verbo-avere.html' },
  essere: { nome: 'Il verbo essere', url: 'grammatica/a1/verbo-essere.html' },
  falsiamici: { nome: 'I falsi amici', url: null },
  ceci: { nome: 'C’è e ci sono', url: 'grammatica/a1/ce-ci-sono.html' },
  articoli: { nome: 'Gli articoli determinativi', url: 'grammatica/a1/articoli-determinativi.html' },
  presente: { nome: 'Il presente dei verbi regolari', url: 'grammatica/a1/presente-indicativo-verbi-regolari.html' },
  irregolari: { nome: 'Il presente dei verbi irregolari', url: 'grammatica/a1/presente-verbi-irregolari.html' },
  preposizioni: { nome: 'Le preposizioni semplici', url: 'grammatica/a1/preposizioni-semplici.html' },
  articolate: { nome: 'Le preposizioni articolate', url: 'grammatica/a1/preposizioni-articolate.html' },
  aggettivi: { nome: 'Gli aggettivi', url: 'grammatica/a1/aggettivi-qualificativi.html' },
  possessivi: { nome: 'I possessivi', url: 'grammatica/a1/aggettivi-e-pronomi-possessivi.html' },
  passato: { nome: 'Il passato prossimo', url: 'grammatica/a2/passato-prossimo.html' },
  imperfetto: { nome: 'L’imperfetto', url: 'grammatica/a2/imperfetto.html' },
  passatoimperfetto: { nome: 'Passato prossimo o imperfetto?', url: 'grammatica/a2/passato-prossimo-o-imperfetto.html' },
  diretti: { nome: 'I pronomi diretti', url: 'grammatica/a2/pronomi-diretti.html' },
  indiretti: { nome: 'I pronomi indiretti', url: 'grammatica/a2/pronomi-indiretti.html' },
  piacere: { nome: 'Il verbo piacere', url: 'grammatica/a2/verbo-piacere.html' },
  futuro: { nome: 'Il futuro semplice', url: 'grammatica/a2/futuro-semplice.html' },
  gerundio: { nome: 'Stare + gerundio', url: 'grammatica/a2/stare-gerundio.html' },
  sapere: { nome: 'Sapere o conoscere?', url: 'grammatica/a2/sapere-o-conoscere.html' },
  condizionale: { nome: 'Il condizionale presente', url: 'grammatica/b1/condizionale-presente.html' },
  imperativo: { nome: 'L’imperativo', url: 'grammatica/b1/imperativo.html' },
  combinati: { nome: 'I pronomi combinati', url: 'grammatica/b1/pronomi-combinati.html' },
  cine: { nome: 'Le particelle ci e ne', url: 'grammatica/b1/pronomi-combinati.html#ne' },
  relativi: { nome: 'I pronomi relativi (che, cui, il cui)', url: 'grammatica/b1/pronomi-relativi.html' },
  trapassato: { nome: 'Il trapassato prossimo', url: 'grammatica/b1/trapassato-prossimo.html' },
  futuroanteriore: { nome: 'Il futuro anteriore', url: 'grammatica/b1/futuro-anteriore.html' },
  comparativi: { nome: 'Comparativo e superlativo', url: 'grammatica/b1/comparativo-e-superlativo.html' },
  connettivi: { nome: 'I connettivi', url: 'grammatica/b1/connettivi.html' },
  congiuntivo: { nome: 'Il congiuntivo presente', url: 'grammatica/b2/congiuntivo-presente.html' },
  ipotetico: { nome: 'Il periodo ipotetico', url: 'grammatica/b2/periodo-ipotetico.html' },
  passiva: { nome: 'La forma passiva e il «si»', url: 'grammatica/c1/forma-passiva.html' },
  condizionalepassato: { nome: 'Il condizionale passato', url: 'grammatica/b2/condizionale-passato.html' },
  congiuntivoimperfetto: { nome: 'Il congiuntivo imperfetto', url: 'grammatica/c1/congiuntivo-imperfetto.html' },
  congiuntivotrapassato: { nome: 'Il congiuntivo passato e trapassato', url: 'grammatica/c1/congiuntivo-passato-e-trapassato.html' },
  pronominali: { nome: 'Farcela, andarsene e gli altri', url: 'grammatica/b1/pronomi-combinati.html#espressioni' },
  implicite: { nome: 'Gerundio e participio al posto di una frase', url: null },
  remoto: { nome: 'Il passato remoto', url: null },
  registro: { nome: 'Italiano formale e informale', url: null },
  espressioni: { nome: 'I modi di dire', url: null },
  conversazione: { nome: 'Le frasi della conversazione', url: 'vocabolario/' },
  lettura: { nome: 'La comprensione della lettura', url: 'letture/' },
  ascolto: { nome: 'La comprensione dell’ascolto', url: 'favole/' },
};

// Letture consigliate per il livello raggiunto: [percorso, titolo].
export const LETTURE = {
  a1: [
    ['letture/emma-al-mercato.html#a1', 'Emma al mercato'],
    ['favole/la-grande-rapa.html#a1', 'La grande rapa'],
  ],
  a2: [
    ['letture/emma-perse-a-venezia.html#a2', 'Perse a Venezia'],
    ['favole/la-volpe-e-la-cicogna.html#a2', 'La volpe e la cicogna'],
  ],
  b1: [
    ['letture/i-corvi-non-dimenticano-una-faccia.html#b1', 'I corvi non dimenticano una faccia'],
    ['letture/la-biblioteca-nell-androne.html#b1', 'La biblioteca nell’androne'],
  ],
  b2: [
    ['letture/la-concentrazione-perduta.html#b2', 'La concentrazione perduta'],
    ['letture/le-formiche-che-costruiscono-ponti.html#b2', 'Le formiche che costruiscono ponti'],
  ],
  c1: [
    ['letture/storia-della-mafia-in-italia.html#c1', 'La storia della mafia in Italia'],
    ['letture/il-mistero-dell-anguilla.html#c1', 'Il mistero dell’anguilla'],
  ],
};

// Testi di servizio, per lingua. {n}, {tot}, {livello}, {temi} li riempie la pagina.
export const UI = {
  it: {
    path: 'test-di-livello/index.html',
    url: '/test-di-livello/',
    title: 'Test di livello di italiano gratis (A1–C1): scopri il tuo livello',
    description: 'Che livello di italiano hai? Fai il test gratuito online: grammatica, lettura e ascolto, circa 10 minuti, senza registrazione. Alla fine trovi il tuo livello (A1–C1) e le lezioni da ripassare.',
    h1: 'Che livello di italiano hai?',
    eyebrow: 'Test di livello gratuito',
    lead: 'Frasi, brevi testi e qualche audio. Il test si adatta alle tue risposte e alla fine ti dice il tuo livello, da A1 a C1, e che cosa ripassare.',
    fatti: ['Circa 10 minuti', 'Gratis', 'Senza registrazione'],
    inizio: {
      titolo: 'Da dove partiamo?',
      aiuto: 'Scegli la frase più vicina a te. Se partiamo troppo in alto, il test torna indietro da solo.',
      scelte: [
        ['a1', 'Comincio adesso', 'Conosco poche parole o qualche frase.'],
        ['a2', 'Me la cavo', 'Parlo di me, della famiglia e di che cosa ho fatto ieri.'],
        ['b1', 'Parlo abbastanza bene', 'Racconto, spiego e do la mia opinione.'],
      ],
      regola: 'Se non sai una risposta, scegli «Non lo so»: il risultato sarà più preciso.',
    },
    domanda: 'Domanda {n}',
    tipi: { frase: 'Completa la frase', situazione: 'Che cosa scegli?', lettura: 'Leggi e rispondi', ascolto: 'Ascolta e rispondi' },
    ascolta: 'Ascolta',
    riascolta: 'Ascolta ancora',
    audioErrore: 'L’audio non parte. Controlla la connessione e riprova, oppure salta la domanda.',
    salta: 'Salta l’audio',
    nonSo: 'Non lo so',
    avanti: 'Avanti',
    indietro: 'Domanda precedente',
    riprendi: 'Hai un test già cominciato.',
    continua: 'Continua il test',
    ricomincia: 'Ricomincia da capo',
    risultato: {
      sopra: 'Il tuo livello di italiano',
      pre: 'Pre-A1',
      quasi: 'e sei già a buon punto verso il {livello}',
      descrizioni: {
        pre: 'Sei all’inizio: il momento più bello per imparare bene le basi. Comincia dai verbi essere e avere, dagli articoli e dai numeri.',
        a1: 'Capisci frasi semplici e sai presentarti, ordinare al bar, chiedere un’informazione.',
        a2: 'Te la cavi nella vita di tutti i giorni e sai raccontare che cosa hai fatto e che cosa farai.',
        b1: 'Racconti, spieghi e dai la tua opinione. In Italia te la cavi in quasi tutte le situazioni.',
        b2: 'Segui discorsi lunghi, fai ipotesi e difendi le tue idee con una certa sicurezza.',
        c1: 'Capisci testi difficili, le sfumature e l’ironia, e sai scegliere il tono giusto.',
      },
      parlare: 'Il test non misura come parli: per quello serve una conversazione. Può darsi che parlando il tuo livello sia un po’ diverso.',
      forti: 'Qui hai risposto bene',
      ripassa: 'Da ripassare',
      ripassaVuoto: 'Nessun errore: complimenti! Continua con le letture del tuo livello.',
      inLezione: 'da vedere a lezione',
      leggi: 'Letture adatte a te',
      tutte: 'Tutte le letture {livello}',
      ctaTitolo: 'Vuoi sapere come parli?',
      cta: 'Prenota una lezione di prova con Martin o Licia: partiamo dal tuo risultato.',
      ctaBottone: 'Manda il risultato su WhatsApp',
      messaggio: 'Ciao, ho fatto il test di livello sul sito: il mio risultato è {livello}. {temi}Vorrei prenotare una lezione di prova con Martin o Licia.',
      messaggioTemi: 'Vorrei ripassare: {temi}. ',
      risposte: 'Rivedi tutte le risposte',
      tua: 'La tua risposta',
      giusta: 'Risposta giusta',
      testoAudio: 'Testo dell’audio',
      rifai: 'Rifai il test con altre domande',
    },
    livelliTitolo: 'Che cosa vuol dire il risultato',
    livelli: [
      ['A1', 'Principiante', 'Frasi semplici: presentarsi, ordinare, chiedere un’informazione.'],
      ['A2', 'Elementare', 'La vita di tutti i giorni, il passato e i progetti.'],
      ['B1', 'Intermedio', 'Raccontare, spiegare, dare un’opinione.'],
      ['B2', 'Intermedio superiore', 'Ipotesi, discussioni, testi lunghi.'],
      ['C1', 'Avanzato', 'Sfumature, ironia, italiano formale.'],
    ],
    faqTitolo: 'Domande frequenti',
    faq: [
      ['Come funziona il test?', 'Ogni livello ha otto prove: grammatica, situazioni, una lettura e un ascolto. Con almeno sei risposte giuste passi al livello successivo; quando le domande diventano troppo difficili il test finisce.'],
      ['È un certificato?', 'No. È un’indicazione utile per scegliere che cosa studiare. I certificati ufficiali, come CILS, CELI e PLIDA, si ottengono con un esame.'],
      ['Posso rifarlo?', 'Sì, quando vuoi. La volta dopo le domande sono diverse.'],
      ['Che cosa succede alle mie risposte?', 'Restano nel tuo browser. Non le vediamo, a meno che tu non decida di mandarci il risultato su WhatsApp.'],
    ],
    noscript: 'Per fare il test serve JavaScript: attivalo nel browser e ricarica la pagina.',
    briciola: 'Test di livello',
    home: 'Home',
    box: ['Che livello di italiano hai?', 'Scoprilo in 10 minuti: grammatica, lettura e ascolto. Gratis, senza registrazione.', 'Fai il test'],
  },
};

const HOME = { en: 'Home', es: 'Inicio', pt: 'Início', fr: 'Accueil', cs: 'Domů', pl: 'Strona główna', tr: 'Ana sayfa', de: 'Startseite', ja: 'ホーム' };
const righe = (blocco) =>
  Object.fromEntries(
    blocco
      .trim()
      .split('\n')
      .map((r) => [r.slice(0, r.indexOf(' ')), r.slice(r.indexOf(' ') + 1)])
  );

// Tutto quello che serve a una pagina: domande (con le trappole della lingua), temi e testi.
// Le forme italiane nei testi tradotti stanno fra asterischi: la pagina le mette in <em lang="it">.
export function perLingua(lang) {
  if (lang === 'it') return { ui: UI.it, domande: DOMANDE, temi: TEMI };
  const { ui, temi, perche } = I18N[lang];
  const testi = righe(perche);
  const nomi = righe(temi);
  const cambi = Object.fromEntries(trappole(lang).map((d) => [d.id, d]));
  const domande = Object.fromEntries(
    LIVELLI.map((l) => [l, DOMANDE[l].map((posto) => posto.map((d) => ({ ...(cambi[d.id] ?? d), perche: testi[d.id] })))])
  );
  const usati = new Set(Object.values(domande).flat(2).map((d) => d.tema));
  return {
    ui: { ...ui, home: HOME[lang], risultato: { messaggio: UI.it.risultato.messaggio, messaggioTemi: UI.it.risultato.messaggioTemi, ...ui.risultato } },
    domande,
    // Il messaggio WhatsApp è in italiano come nel resto del sito; in portoghese è tradotto.
    temi: Object.fromEntries(
      Object.entries(TEMI)
        .filter(([k]) => usati.has(k))
        .map(([k, t]) => [k, { nome: nomi[k], url: t.url, wa: lang === 'pt' ? nomi[k]?.replace(/\*/g, '') : t.nome }])
    ),
  };
}
export const LINGUE = ['it', ...Object.keys(I18N)];
