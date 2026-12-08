// Le parole della lezione di vocabolario «Le onomatopee e i suoni» (2026-12-08).
//
// Chiesta da Martin il 2026-12-08: «aggiungi una sezione per le parole onomatopeiche, puoi nella scheda
// suddividerle se è il caso per categoria... e ovviamente mettere vicino i contrari come rumore e silenzio».
// Sei gruppi (`soundGroups` in fondo, come i verbi riflessivi, ma con «Riconosci la parola»): i versi degli
// animali (9), le persone (9), la casa e gli oggetti (8), la strada (4), le parole nate dai suoni (8: il
// ronzio, il fruscio, il ticchettio... i nomi in -io che dicono un suono che continua) e «piano e forte», i
// contrari a coppie (6: il rumore / il silenzio, il sussurro / l'urlo, il brusio / il frastuono): nella griglia
// a due colonne ogni coppia sta sulla stessa riga. Rumore e silenzio non sono onomatopee (latino rumor,
// silentium): stanno qui perche' sono le parole di base per parlare dei suoni, e la nota lo dice.
//
// `alt` e' la stringa «(ignorato)|en|es|fr|cs|pl|tr|de|ja»: per le onomatopee e' il suono come lo scrive
// quella lingua (woof, guau, ouaf, haf, hau, hav, wau, ワンワン), cosi' il confronto si vede gia' sotto la parola.
// I versi degli animali usano nelle frasi il verbo (abbaiare, miagolare...), che i verbi degli animali non hanno.
//
// Foto REALISTICHE con bytedance-seed/seedream-5-0-flash, `generate-animal-images.mjs --set suoni --model
// bytedance-seed/seedream-5-0-flash` (SOUND_STYLE): mai scritte, nuvolette o lettere del suono, niente
// ambulanze con la croce (la sirena e' un camion dei pompieri), niente carne.

import { tr } from './traits-base.mjs';

const LANG_ORDER = ['it', 'en', 'es', 'fr', 'cs', 'pl', 'tr', 'de', 'ja'];
const ARTICLE = /^(il|lo|la|l’|i|gli|le)\s?/;
const PLAIN = { à: 'a', è: 'e', é: 'e', ì: 'i', ò: 'o', ù: 'u' };

/** Le forme della scheda, con e senza articolo, apostrofo e accento, piu' quelle in `extra`. */
const answersFor = (word, extra) => {
  const list = [];
  for (const full of [...word.split(' / '), ...extra]) {
    for (const form of [full, full.replace(ARTICLE, '')]) {
      list.push(form);
      if (form.includes('’')) list.push(form.replace(/’/g, ' '), form.replace(/’/g, ''), form.replace(/’/g, "'"));
      if (/[àèéìòù]/.test(form)) list.push(form.replace(/[àèéìòù]/g, (c) => PLAIN[c]));
      if (form.endsWith('!')) list.push(form.slice(0, -1));
    }
  }
  return [...new Set(list)];
};

const free = (slug, word, examples, alts, subject, extra = []) => {
  const alt = alts.split('|');
  if (alt.length !== LANG_ORDER.length) throw new Error(`«${slug}»: alt deve avere 9 campi`);
  alt[0] = word.charAt(0).toUpperCase() + word.slice(1);
  if (examples.length !== 3) throw new Error(`«${slug}»: servono tre frasi d'esempio`);
  return {
    image: `suoni/${slug}`,
    slug,
    word,
    bare: word.split(' / ')[0].replace(ARTICLE, ''),
    examples,
    answers: answersFor(word, extra),
    subject,
    alt: Object.fromEntries(LANG_ORDER.map((lang, i) => [lang, alt[i]])),
    // Sotto la parola, nelle 9 lingue, il suono come lo scrive chi legge (vedi buildCard).
    showAlt: true,
  };
};

export const soundVocabulary = [
  // --- i versi degli animali ----------------------------------------------------------------------
  free(
    'bau-bau',
    'bau bau',
    ['Il cane fa bau bau.', 'Il cane del vicino abbaia tutta la notte: bau bau!', 'Quando suona il campanello, Fido fa bau bau.'],
    '|Woof woof|Guau guau|Ouaf ouaf|Haf haf|Hau hau|Hav hav|Wau wau|ワンワン',
    'a friendly brown dog barking with its mouth open, sitting on a lawn, seen from the side, cropped into a perfect circle',
    ['bau', 'bau bau bau']
  ),
  free(
    'miao',
    'miao',
    ['Il gatto fa miao.', 'Il gatto miagola davanti alla porta: miao, miao!', 'Miao! Il gatto ha fame.'],
    '|Meow|Miau|Miaou|Mňau|Miau|Miyav|Miau|ニャー',
    'a grey tabby cat meowing with its mouth open, sitting on a wooden floor, cropped into a perfect circle',
    ['miao miao', 'miau', 'miaooo']
  ),
  free(
    'muu',
    'muu',
    ['La mucca fa muu.', 'Nel prato le mucche muggiscono: muu!', 'Il bambino imita la mucca: muuu!'],
    '|Moo|Muu|Meuh|Bú|Muu|Möö|Muh|モー',
    'a brown and white cow mooing with its head raised in a green meadow, cropped into a perfect circle',
    ['mu', 'muuu', 'muu muu']
  ),
  free(
    'bee',
    'bee',
    ['La pecora fa bee.', 'Le pecore belano tutte insieme: bee, bee!', 'Bee! L’agnellino cerca la mamma.'],
    '|Baa|Bee|Bêê|Bé|Bee|Mee|Mäh|メー',
    'a white sheep bleating with its mouth open in a green meadow, cropped into a perfect circle',
    ['be', 'beee', 'bee bee']
  ),
  free(
    'chicchirichi',
    'chicchirichì',
    ['Il gallo fa chicchirichì.', 'Ogni mattina alle sei il gallo canta: chicchirichì!', 'In campagna mi sveglio con il chicchirichì del gallo.'],
    '|Cock-a-doodle-doo|Quiquiriquí|Cocorico|Kykyryký|Kukuryku|Ü-ürü-üüü|Kikeriki|コケコッコー',
    'a colourful rooster crowing with its head up and beak open on a wooden fence at sunrise, cropped into a perfect circle',
    ['chicchiricchì', 'chicchirichi chicchirichi']
  ),
  free(
    'coccode',
    'coccodè',
    ['La gallina fa coccodè.', 'Coccodè! La gallina chiama i pulcini.', 'Nel pollaio le galline fanno coccodè tutto il giorno.'],
    '|Cluck cluck|Co, co, co|Cot cot codet|Kokodák|Ko ko ko|Gıt gıt gıdak|Gack gack|コッコッ',
    'a brown hen clucking with its beak open, walking on straw in a farmyard, cropped into a perfect circle',
    ['coccode coccode', 'coccodè coccodè', 'cocco']
  ),
  free(
    'qua-qua',
    'qua qua',
    ['L’anatra fa qua qua.', 'Le anatre nello stagno fanno qua qua.', 'Qua qua! Gli anatroccoli seguono la mamma.'],
    '|Quack quack|Cuac cuac|Coin coin|Kvák kvák|Kwa kwa|Vak vak|Quak quak|ガーガー',
    'a mallard duck quacking with its beak open, standing at the edge of a pond, cropped into a perfect circle',
    ['qua', 'quaqua', 'qua qua qua', 'quà quà']
  ),
  free(
    'cip-cip',
    'cip cip',
    ['Gli uccellini fanno cip cip.', 'Al mattino sento il cip cip dei passeri.', 'Gli uccellini cinguettano sull’albero: cip cip!'],
    '|Tweet tweet|Pío pío|Cui-cui|Píp píp|Ćwir ćwir|Cik cik|Piep piep|チュンチュン',
    'a small brown sparrow chirping with its beak open on a thin branch with spring leaves, cropped into a perfect circle',
    ['cip', 'cipcip', 'cip cip cip']
  ),
  free(
    'bzz',
    'bzz',
    ['L’ape fa bzz.', 'Bzz! Un’ape ronza intorno ai fiori.', 'Di notte sento il bzz di una zanzara.'],
    '|Buzz|Bzzz|Bzzz|Bzzz|Bzzz|Vızzz|Summ summ|ブーン',
    'a honeybee flying next to a yellow flower, close-up, cropped into a perfect circle',
    ['bzzz', 'bzzzz', 'zzz']
  ),
  // --- le persone ---------------------------------------------------------------------------------
  free(
    'etciu',
    'etciù',
    ['Etciù! Salute!', 'Ho il raffreddore: etciù!', 'Con la polvere faccio sempre etciù.'],
    '|Atchoo|Achís|Atchoum|Hepčí|Apsik|Hapşu|Hatschi|ハクション',
    'a young man sneezing into a tissue, eyes closed, dressed in a warm sweater, upper body, isolated',
    ['ecciù', 'eccì', 'etcì', 'ecciu', 'etci']
  ),
  free(
    'gnam-gnam',
    'gnam gnam',
    ['Gnam gnam, che buona questa pasta!', 'Il bambino mangia la pappa: gnam gnam.', 'Gnam! Ho una fame da lupi.'],
    '|Yum yum|Ñam ñam|Miam miam|Mňam mňam|Mniam mniam|Ham ham|Mampf mampf|もぐもぐ',
    'a happy little boy eating a plate of pasta with tomato sauce with a big smile, sitting at a table, upper body, isolated',
    ['gnam', 'gnam gnam gnam']
  ),
  free(
    'glu-glu',
    'glu glu',
    ['Ho tanta sete: glu glu glu!', 'Il bambino beve tutta l’acqua: glu glu.', 'Glu glu: la bottiglia è già vuota.'],
    '|Glug glug|Glu glu|Glouglou|Glo glo|Glu glu|Lık lık|Gluck gluck|ゴクゴク',
    'a thirsty girl drinking a big glass of water with her eyes closed, upper body, isolated',
    ['glu', 'glu glu glu', 'gluglu']
  ),
  free(
    'ronf-ronf',
    'ronf ronf',
    ['Il nonno dorme sul divano: ronf ronf.', 'Mio marito russa: ronf ronf tutta la notte!', 'Ronf ronf… il gatto dorme al sole.'],
    '|Snore (zzz)|Rrrr (ronquido)|Ronf ronf|Chrr chrr|Chrr chrr|Horr horr|Chrrr (Schnarchen)|グーグー',
    'an elderly man sleeping with his mouth open on a green sofa, snoring, head on a cushion, isolated',
    ['ronf', 'ronf ronf ronf', 'zzz']
  ),
  free(
    'smack',
    'smack',
    ['La mamma dà un bacio al bambino: smack!', 'Smack! Un bacio sulla guancia.', 'Ciao nonna, smack!'],
    '|Mwah|Muac|Smack|Mlask|Cmok|Muck|Schmatz|チュッ',
    'a mother giving a kiss on the cheek to her smiling little daughter, both fully clothed, upper bodies, isolated',
    ['smak', 'smac', 'smack smack']
  ),
  free(
    'bla-bla-bla',
    'bla bla bla',
    ['Bla bla bla: parla da un’ora!', 'In riunione solo bla bla bla, niente di concreto.', 'Le mie zie chiacchierano: bla bla bla.'],
    '|Blah blah blah|Bla, bla, bla|Bla-bla-bla|Bla bla bla|Bla bla bla|Vır vır|Bla bla bla|ペチャクチャ',
    'two friends talking a lot at the same time, gesturing with their hands, sitting on a bench, upper bodies, isolated',
    ['bla bla', 'blablabla', 'bla']
  ),
  free(
    'brr',
    'brr',
    ['Brr, che freddo stamattina!', 'Esco dall’acqua: brr!', 'Brr… chiudi la finestra, per favore.'],
    '|Brr|Brrr|Brrr|Brrr|Brrr|Brrr|Brrr|ブルブル',
    'a woman shivering in the cold, hugging herself in a thick scarf and winter coat, snow flakes around, upper body, isolated',
    ['brrr', 'brrrr', 'brr brr']
  ),
  free(
    'ah-ah-ah',
    'ah ah ah',
    ['Ah ah ah, che barzelletta divertente!', 'Il bambino ride: ah ah ah!', 'Nei messaggi scrivo «ahahah».'],
    '|Ha ha ha|Ja, ja, ja|Ha ha ha|Cha cha cha|Ha ha ha|Ha ha ha|Haha|ハハハ',
    'two friends laughing out loud together, heads back, very happy, upper bodies, isolated',
    ['ah ah', 'ahahah', 'ahah', 'ha ha ha', 'haha', 'ahahahah']
  ),
  free(
    'sst',
    'sst!',
    ['Sst! Il bambino dorme.', 'Sst! Siamo in biblioteca.', 'La maestra fa «sst!» e tutti stanno zitti.'],
    '|Shh!|¡Chis!|Chut !|Pšt!|Ciii!|Şşşt!|Pst!|シーッ',
    'a young woman holding her index finger to her lips asking for silence, upper body, isolated',
    ['ssst', 'shh', 'sss', 'ssh', 'zitto', 'zitti']
  ),
  // --- la casa e gli oggetti ----------------------------------------------------------------------
  free(
    'drin',
    'drin',
    ['Drin! Il telefono squilla.', 'Drin drin: la sveglia suona alle sette.', 'Drin! Rispondi tu?'],
    '|Ring ring, brring|Ring, riiing|Dring|Crrr|Dryń|Zırrr|Rrring|リーン、ジリリ',
    'a red old-fashioned alarm clock with two bells ringing and shaking, product photo',
    ['drin drin', 'driin', 'drrin', 'driiin']
  ),
  free(
    'din-don',
    'din don',
    ['Din don! C’è qualcuno alla porta.', 'Il campanello fa din don.', 'Din don… chi sarà a quest’ora?'],
    '|Ding dong|Din don|Ding dong|Bim bam|Ding dong|Ding dong|Dingdong|ピンポーン',
    'a finger pressing a round doorbell button on a pastel yellow wall next to a green front door, cropped into a perfect circle with wide white margins',
    ['ding dong', 'dindon', 'din don dan']
  ),
  free(
    'toc-toc',
    'toc toc',
    ['Toc toc! Chi è?', 'Toc toc: posso entrare?', 'Qualcuno bussa alla porta: toc toc.'],
    '|Knock knock|Toc, toc|Toc toc|Ťuk ťuk|Puk puk|Tak tak|Klopf klopf|トントン',
    'a hand knocking with the knuckles on a dark green wooden front door, cropped into a perfect circle with wide white margins',
    ['toc', 'toc toc toc', 'toctoc']
  ),
  free(
    'tic-tac',
    'tic tac',
    ['L’orologio fa tic tac.', 'Tic tac, tic tac: il tempo passa.', 'Di notte sento il tic tac della sveglia.'],
    '|Tick tock|Tic tac|Tic-tac|Tik tak|Tik tak|Tik tak|Tick tack|チクタク',
    'a round blue wall clock with a white face and black hands, no numbers, product photo',
    ['tic-tac', 'tictac', 'tic tac tic tac', 'tic toc']
  ),
  free(
    'clic',
    'clic',
    ['Clic! La luce si accende.', 'Fai clic qui per scaricare il PDF.', 'Clic: ho fatto una foto.'],
    '|Click|Clic|Clic|Cvak|Klik|Tık, klik|Klick|カチッ',
    'a finger pressing a black computer mouse button on a wooden desk, close-up',
    ['click', 'clic clic', 'click click']
  ),
  free(
    'plic-plic',
    'plic plic',
    ['Il rubinetto perde: plic plic.', 'Plic plic: comincia a piovere.', 'Di notte quel plic plic non mi fa dormire.'],
    '|Drip drip|Plic, plic|Plic ploc|Kap kap|Kap kap|Tıp tıp|Tropf tropf|ポタポタ',
    'a chrome kitchen tap dripping drops of water into a red bowl in a sink, cropped into a perfect circle with wide white margins',
    ['plic', 'plic ploc', 'plin plin', 'plic plic plic']
  ),
  free(
    'crac',
    'crac',
    ['Crac! Il ramo si è rotto.', 'Il biscotto fa crac sotto i denti.', 'Crac! Ho rotto il bicchiere.'],
    '|Crack|Crac|Crac|Křup|Trzask, chrup|Çat|Knacks|パキッ',
    'two hands snapping a dry wooden stick in two, small splinters flying, close-up, isolated',
    ['crack', 'crak', 'cric crac']
  ),
  free(
    'splash',
    'splash',
    ['Splash! Il bambino salta nella piscina.', 'Il sasso cade nell’acqua: splash!', 'Splash! Mi sono bagnato tutto.'],
    '|Splash|¡Chof!|Plouf|Žbluňk|Plusk|Cup|Platsch|バシャーン',
    'a big splash of water in a blue swimming pool as a child jumps in feet first, wearing a modest swimsuit, cropped into a perfect circle',
    ['splash splash', 'sciaf', 'ciaf', 'plof']
  ),
  // --- la strada ----------------------------------------------------------------------------------
  free(
    'brum-brum',
    'brum brum',
    ['La macchina fa brum brum.', 'Il bambino gioca con la macchinina: brum brum!', 'Brum brum: il motore parte.'],
    '|Vroom vroom|Brum, brum|Vroum vroum|Brm brm|Brum brum|Vın vın|Brumm brumm|ブーン',
    'a small red car driving fast on a country road with a little dust behind it, side view, cropped into a perfect circle',
    ['brum', 'brum brum brum', 'vroom', 'vrum']
  ),
  free(
    'bip-bip',
    'bip bip',
    ['Bip bip! L’autista suona il clacson.', 'Bip bip: attento, arriva una macchina!', 'Il taxi fa bip bip davanti a casa.'],
    '|Beep beep, honk honk|Pi, pi|Pouet pouet, tut tut|Tú tú|Bip bip|Düt düt|Tut tut, hup hup|プップー',
    'a hand pressing the horn in the centre of a car steering wheel, seen from the driver seat, cropped into a perfect circle with wide white margins',
    ['bip', 'pè pè', 'pe pe', 'pepè', 'bip bip bip']
  ),
  free(
    'ciuf-ciuf',
    'ciuf ciuf',
    ['Il trenino fa ciuf ciuf.', 'Ciuf ciuf! Il vecchio treno a vapore parte.', 'I bambini giocano al trenino: ciuf ciuf!'],
    '|Choo choo|Chu-chu|Tchou tchou|Huhú|Ciuch ciuch|Çuf çuf|Tschu-tschu|シュッシュッポッポ',
    'an old black steam locomotive puffing white steam on a railway in the countryside, side view, cropped into a perfect circle',
    ['ciuf', 'ciuff ciuff', 'ciuf ciuf ciuf']
  ),
  free(
    'nino-nino',
    'nino nino',
    ['Nino nino! Passano i pompieri.', 'Senti la sirena? Nino nino!', 'Il bambino gioca ai pompieri: nino nino!'],
    '|Nee-naw, wee-woo|Nino, nino|Pin-pon|Hú hú|Eo eo|Viu viu|Tatütata|ウーウー、ピーポー',
    'a red fire engine with blue flashing lights driving on a city street, side view, no writing, no logos, cropped into a perfect circle',
    ['ninò ninò', 'nino', 'nino nino nino', 'ninoo ninoo']
  ),
  // --- le parole nate dai suoni -------------------------------------------------------------------
  free(
    'ronzio',
    'il ronzio',
    ['Sento il ronzio del frigorifero.', 'Il ronzio delle api è rilassante.', 'Che cos’è questo ronzio nell’orecchio?'],
    '|The buzzing, the hum|El zumbido|Le bourdonnement|Bzučení|Brzęczenie|Vızıltı|Das Summen|ブーンという音',
    'many honeybees flying around a beehive box in a garden, cropped into a perfect circle',
    ['ronzii']
  ),
  free(
    'fruscio',
    'il fruscio',
    ['Mi piace il fruscio delle foglie.', 'Nel bosco si sente solo il fruscio del vento.', 'Ho sentito un fruscio dietro il cespuglio.'],
    '|The rustle|El murmullo de las hojas|Le bruissement|Šustění|Szelest|Hışırtı|Das Rascheln|カサカサという音',
    'a child walking through a thick carpet of orange autumn leaves in a park, leaves moving around the boots, cropped into a perfect circle',
    ['frusci']
  ),
  free(
    'ticchettio',
    'il ticchettio',
    ['Mi addormento con il ticchettio della pioggia.', 'Dall’ufficio arriva il ticchettio della tastiera.', 'Il ticchettio dell’orologio mi dà fastidio.'],
    '|The ticking, the pitter-patter|El tictac, el repiqueteo|Le tic-tac, le crépitement|Tikání, ťukání|Tykanie, stukanie|Tıkırtı|Das Ticken, das Prasseln|カタカタ、パラパラという音',
    'raindrops falling on a window pane with a blurred green garden behind, close-up, cropped into a perfect circle',
    ['ticchettii']
  ),
  free(
    'tintinnio',
    'il tintinnio',
    ['Sento il tintinnio delle chiavi: è tornato papà.', 'Al brindisi, il tintinnio dei bicchieri.', 'Il tintinnio delle monete nel salvadanaio.'],
    '|The jingle, the clink|El tintineo|Le tintement|Cinkání|Brzęk|Şıngırtı|Das Klirren, das Klimpern|チリンチリン、カチャカチャという音',
    'a hand holding up a bunch of shiny metal keys on a red key ring, close-up, isolated',
    ['tintinnii']
  ),
  free(
    'gorgoglio',
    'il gorgoglio',
    ['Il gorgoglio del ruscello è bellissimo.', 'Dal lavandino arriva uno strano gorgoglio.', 'Ho fame: sento il gorgoglio della pancia.'],
    '|The gurgle|El gorgoteo|Le gargouillis|Bublání|Bulgotanie|Şırıltı, guruldama|Das Gluckern|ゴボゴボ、さらさらという音',
    'a small clear stream flowing over round stones in a green wood, close-up, cropped into a perfect circle',
    ['gorgogli']
  ),
  free(
    'scricchiolio',
    'lo scricchiolio',
    ['Di notte sento lo scricchiolio del pavimento.', 'Lo scricchiolio della neve sotto gli scarponi.', 'La vecchia sedia fa uno scricchiolio.'],
    '|The creak, the crunch|El crujido|Le grincement, le craquement|Vrzání, křupání|Skrzypienie|Gıcırtı|Das Knarren, das Knirschen|ギシギシという音',
    'winter boots walking on fresh crunchy snow, close-up of the footprints, cropped into a perfect circle',
    ['scricchiolii']
  ),
  free(
    'scroscio',
    'lo scroscio',
    ['All’improvviso, uno scroscio di pioggia.', 'Alla fine del concerto, uno scroscio di applausi.', 'Lo scroscio della cascata copre le voci.'],
    '|The downpour, the roar (of rain or applause)|El chaparrón, el estruendo (de lluvia, de aplausos)|L’averse, le crépitement (de pluie, d’applaudissements)|Liják, šumění (deště, potlesku)|Ulewa, szum (deszczu, oklasków)|Sağanak, şakırtı (yağmur, alkış)|Das Prasseln (von Regen, Applaus)|ザーザー降り、大きな拍手',
    'heavy rain pouring down on a cobbled street, big splashing drops, cropped into a perfect circle',
    ['scrosci']
  ),
  free(
    'borbottio',
    'il borbottio',
    ['Il borbottio della moka: il caffè è pronto!', 'Sento il borbottio della pentola sul fuoco.', 'Il nonno parla da solo con un borbottio.'],
    '|The bubbling, the mumbling|El borboteo, el refunfuño|Le glouglou, le marmonnement|Bublání, mumlání|Bulgotanie, mamrotanie|Fokurtu, homurtu|Das Blubbern, das Murmeln|ゴボゴボ、ぶつぶつという音',
    'a classic opaque aluminium eight-sided stovetop coffee maker with its lid open, dark coffee bubbling up inside, standing on a small blue gas flame, no logo, isolated',
    ['borbottii']
  ),
  // --- piano e forte: i contrari ------------------------------------------------------------------
  free(
    'rumore',
    'il rumore',
    ['Non fare rumore, il bambino dorme!', 'Che cos’è questo rumore?', 'In questa strada c’è troppo rumore.'],
    '|The noise|El ruido|Le bruit|Hluk|Hałas|Gürültü|Der Lärm, das Geräusch|物音、騒音',
    'a man drilling a hole in a wall with a loud electric drill, a woman beside him covering her ears, both fully clothed, isolated',
    ['rumori']
  ),
  free(
    'silenzio',
    'il silenzio',
    ['In biblioteca c’è silenzio.', 'Silenzio, per favore!', 'Di notte, in montagna, il silenzio è totale.'],
    '|The silence|El silencio|Le silence|Ticho|Cisza|Sessizlik|Die Stille|静けさ、沈黙',
    'a calm snowy pine forest with no people and no animals, very still, soft light, cropped into a perfect circle',
    ['silenzi']
  ),
  free(
    'sussurro',
    'il sussurro',
    ['Mi ha detto un segreto in un sussurro.', 'Parla con un sussurro, quasi non lo sento.', 'Un sussurro: «Ti voglio bene».'],
    '|The whisper|El susurro|Le chuchotement|Šepot|Szept|Fısıltı|Das Flüstern|ささやき',
    'a girl whispering a secret into the ear of her friend, hand cupped around her mouth, upper bodies, isolated',
    ['sussurri', 'il bisbiglio', 'bisbiglio']
  ),
  free(
    'urlo',
    'l’urlo',
    ['Ho sentito un urlo nella notte.', 'Con un urlo chiama i figli dal giardino.', 'Allo stadio, un urlo: gol!'],
    '|The scream, the shout|El grito|Le cri, le hurlement|Křik, výkřik|Krzyk|Çığlık, bağırış|Der Schrei|叫び声',
    'a man shouting loudly with his hands cupped around his mouth, calling across a field, upper body, isolated',
    ['urli', 'le urla', 'urla', 'il grido', 'grido']
  ),
  free(
    'brusio',
    'il brusio',
    ['Nella sala c’è un leggero brusio.', 'Prima del concerto si sente il brusio del pubblico.', 'Il brusio del bar non mi disturba.'],
    '|The murmur of voices|El murmullo|Le murmure, le brouhaha léger|Šum hlasů|Gwar, szmer|Uğultu|Das Gemurmel|ざわめき',
    'a theatre audience quietly talking among themselves before a show, warm light, seen from behind, cropped into a perfect circle',
    ['brusii']
  ),
  free(
    'frastuono',
    'il frastuono',
    ['Il frastuono del traffico mi fa venire mal di testa.', 'Che frastuono! Abbassate la musica!', 'Nel cantiere c’è un frastuono terribile.'],
    '|The din, the racket|El estruendo|Le vacarme|Rachot, randál|Łoskot, zgiełk|Gürültü patırtı|Der Krach|大騒音',
    'a road worker using a loud pneumatic jackhammer on the asphalt, dust flying, wearing ear protectors and a hard hat, cropped into a perfect circle',
    ['frastuoni', 'il chiasso', 'chiasso', 'il baccano', 'baccano']
  ),
];

/** I gruppi in ordine; nell'ultimo i contrari stanno a coppie, uno accanto all'altro. */
export const soundGroups = [
  { id: 'animali', slugs: ['bau-bau', 'miao', 'muu', 'bee', 'chicchirichi', 'coccode', 'qua-qua', 'cip-cip', 'bzz'] },
  {
    id: 'persone',
    slugs: ['etciu', 'gnam-gnam', 'glu-glu', 'ronf-ronf', 'smack', 'bla-bla-bla', 'brr', 'ah-ah-ah', 'sst'],
  },
  { id: 'casa', slugs: ['drin', 'din-don', 'toc-toc', 'tic-tac', 'clic', 'plic-plic', 'crac', 'splash'] },
  { id: 'strada', slugs: ['brum-brum', 'bip-bip', 'ciuf-ciuf', 'nino-nino'] },
  {
    id: 'suoni',
    slugs: ['ronzio', 'fruscio', 'ticchettio', 'tintinnio', 'gorgoglio', 'scricchiolio', 'scroscio', 'borbottio'],
  },
  { id: 'contrari', slugs: ['rumore', 'silenzio', 'sussurro', 'urlo', 'brusio', 'frastuono'] },
];

export const soundExampleWord = { bare: 'rumore', withArticle: 'il rumore' };

export const soundTranslationExercises = [
  tr(
    'Il cane fa bau bau.',
    'The dog goes woof woof.',
    'El perro hace guau guau.',
    'Le chien fait ouaf ouaf.',
    'Pes dělá haf haf.',
    'Pies robi hau hau.',
    'Köpek hav hav diye havlıyor.',
    'Der Hund macht wau wau.',
    '犬がワンワンと鳴いています。'
  ),
  tr(
    'Toc toc! Chi è?',
    'Knock knock! Who’s there?',
    '¡Toc, toc! ¿Quién es?',
    'Toc toc ! Qui est là ?',
    'Ťuk ťuk! Kdo je tam?',
    'Puk puk! Kto tam?',
    'Tak tak! Kim o?',
    'Klopf klopf! Wer ist da?',
    'トントン！どなたですか？'
  ),
  tr(
    'In biblioteca c’è silenzio.',
    'It’s quiet in the library.',
    'En la biblioteca hay silencio.',
    'À la bibliothèque, c’est le silence.',
    'V knihovně je ticho.',
    'W bibliotece jest cisza.',
    'Kütüphanede sessizlik var.',
    'In der Bibliothek ist es still.',
    '図書館は静かです。'
  ),
  tr(
    'Non fare rumore, il bambino dorme.',
    'Don’t make any noise, the baby is sleeping.',
    'No hagas ruido, el niño está durmiendo.',
    'Ne fais pas de bruit, le bébé dort.',
    'Nedělej hluk, dítě spí.',
    'Nie hałasuj, dziecko śpi.',
    'Gürültü yapma, bebek uyuyor.',
    'Mach keinen Lärm, das Baby schläft.',
    '音を立てないで、赤ちゃんが寝ているから。'
  ),
  tr(
    'Ho sentito un urlo nella notte.',
    'I heard a scream in the night.',
    'Oí un grito en la noche.',
    'J’ai entendu un cri dans la nuit.',
    'V noci jsem slyšel výkřik.',
    'W nocy usłyszałem krzyk.',
    'Gece bir çığlık duydum.',
    'Ich habe in der Nacht einen Schrei gehört.',
    '夜中に叫び声が聞こえました。'
  ),
  tr(
    'Drin! Il telefono squilla.',
    'Ring ring! The phone is ringing.',
    '¡Riiing! Suena el teléfono.',
    'Dring ! Le téléphone sonne.',
    'Crrr! Zvoní telefon.',
    'Dryń! Dzwoni telefon.',
    'Zırrr! Telefon çalıyor.',
    'Rrring! Das Telefon klingelt.',
    'リーン！電話が鳴っています。'
  ),
  tr(
    'Mi piace il fruscio delle foglie.',
    'I like the rustle of the leaves.',
    'Me gusta el murmullo de las hojas.',
    'J’aime le bruissement des feuilles.',
    'Mám rád šustění listí.',
    'Lubię szelest liści.',
    'Yaprakların hışırtısını seviyorum.',
    'Ich mag das Rascheln der Blätter.',
    '葉っぱのカサカサという音が好きです。'
  ),
  tr(
    'Etciù! Salute!',
    'Atchoo! Bless you!',
    '¡Achís! ¡Salud!',
    'Atchoum ! À tes souhaits !',
    'Hepčí! Na zdraví!',
    'Apsik! Na zdrowie!',
    'Hapşu! Çok yaşa!',
    'Hatschi! Gesundheit!',
    'ハクション！お大事に！'
  ),
];
