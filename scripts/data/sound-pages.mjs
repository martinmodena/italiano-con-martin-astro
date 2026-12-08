// Stringhe di pagina della lezione «Le onomatopee e i suoni» (2026-12-08), kind 'words' con i gruppi.
//
// `note` non e' tradotta: e' scritta per chi parla ciascuna lingua (Martin, 2026-10-29). Il punto comune:
// in italiano gli animali e le cose «fanno» il suono (il cane fa bau), e ogni verso ha il suo verbo (abbaiare,
// miagolare, muggire, belare, cantare, cinguettare, ronzare); dai verbi dei suoni nascono i nomi in -io, che
// dicono un suono che continua (ronzare -> il ronzio, frusciare -> il fruscio, ticchettare -> il ticchettio);
// rumore e silenzio non sono onomatopee. Poi le trappole della lingua dello studente: rumore non e' rumour /
// rumor; Salute! dopo uno starnuto; i fumetti italiani usano onomatopee inglesi (splash, crac, smack)...
//
// REGOLE_LINGUE.md: le parole italiane nei testi tradotti stanno in <em lang="it">; nelle meta
// description, che sono testo puro, gli esempi sono tradotti.

import { soundVocabulary } from './sound-vocabulary.mjs';

const N = soundVocabulary.length;
const it = (s) => `<em lang="it">${s}</em>`;
const LANGS = ['it', 'en', 'es', 'fr', 'cs', 'pl', 'tr', 'de', 'ja'];
const s = (...labels) => Object.fromEntries(LANGS.map((lang, i) => [lang, labels[i]]));

export const soundPages = {
  it: {
    dir: 'vocabolario',
    slug: 'onomatopee',
    name: 'Le onomatopee e i suoni',
    title: 'Le onomatopee e i suoni: vocabolario italiano | Italiano con Martin',
    description: `Impara ${N} onomatopee e parole dei suoni in italiano — bau bau, miao, chicchirichì, etciù, drin, toc toc, tic tac, il ronzio, il fruscio, il rumore e il silenzio… — divise per gruppi, con foto, tre frasi d’esempio, pronuncia ed esercizi.`,
    heroAlt: 'Un cane che abbaia seduto su un prato, al sole',
    cardText: `${N} onomatopee e parole dei suoni: i versi degli animali, la casa, la strada e i contrari come rumore e silenzio.`,
    note: {
      title: 'Il cane fa bau: fare, i verbi e i nomi in -io',
      body: 'In italiano gli animali e le cose «fanno» il loro suono: <em>il cane fa bau bau</em>, <em>il telefono fa drin</em>. Ogni verso ha anche il suo verbo: il cane <em>abbaia</em>, il gatto <em>miagola</em>, la mucca <em>muggisce</em>, la pecora <em>bela</em>, il gallo <em>canta</em>, gli uccellini <em>cinguettano</em>, l’ape <em>ronza</em>. Dai verbi dei suoni nascono i nomi in <em>-io</em>, che dicono un suono che continua: <em>ronzare</em> → <em>il ronzio</em>, <em>frusciare</em> → <em>il fruscio</em>, <em>ticchettare</em> → <em>il ticchettio</em>, <em>scricchiolare</em> → <em>lo scricchiolio</em>. Attenzione: <em>il rumore</em> e <em>il silenzio</em> non sono onomatopee (vengono dal latino), ma sono le parole di base per parlare dei suoni. Molte onomatopee dei fumetti italiani vengono dall’inglese: <em>splash</em>, <em>crac</em>, <em>smack</em>, <em>bang</em>. E dopo <em>etciù!</em> si dice <em>Salute!</em>',
    },
  },
  en: {
    dir: 'en/vocabulary',
    slug: 'italian-onomatopoeia-and-sounds',
    name: 'Onomatopoeia and sounds',
    title: 'Onomatopoeia and sounds | Italian vocabulary | Italiano con Martin',
    description: `Learn ${N} Italian onomatopoeias and sound words — woof (bau bau), meow, cock-a-doodle-doo, atchoo, ring, knock knock, tick tock, the buzzing, the rustle, noise and silence… — in groups, with photos, three example sentences, pronunciation and exercises.`,
    heroAlt: 'A dog barking, sitting on a lawn in the sun',
    cardText: `${N} onomatopoeias and sound words: animal sounds, the house, the street and opposites like noise and silence.`,
    note: {
      title: `The dog doesn’t “go”, it ${it('fa')}`,
      body: `Where English says “the dog goes woof”, Italian uses ${it('fare')}: ${it('il cane fa bau bau')}, ${it('il telefono fa drin')}. Each animal sound also has its own verb: ${it('abbaiare')} (to bark), ${it('miagolare')} (to meow), ${it('muggire')} (to moo), ${it('belare')} (to bleat), ${it('cinguettare')} (to tweet), ${it('ronzare')} (to buzz); the rooster simply ${it('canta')}, “sings”. Many sound verbs make a noun in ${it('-io')} for a sound that goes on and on: ${it('ronzare')} → ${it('il ronzio')}, ${it('frusciare')} → ${it('il fruscio')} (the rustle), ${it('ticchettare')} → ${it('il ticchettio')}. Careful: ${it('il rumore')} is noise, not a rumour (that’s ${it('la voce')} or ${it('la diceria')}). ${it('Il rumore')} and ${it('il silenzio')} are not onomatopoeias, but they are the basic words for talking about sound. Italian comics borrow many English ones: ${it('splash')}, ${it('crac')}, ${it('smack')}. After ${it('etciù!')} (atchoo!) Italians say ${it('Salute!')}, “health!”, instead of “bless you”.`,
    },
  },
  es: {
    dir: 'es/vocabulario',
    slug: 'onomatopeyas-y-sonidos-en-italiano',
    name: 'Las onomatopeyas y los sonidos',
    title: 'Las onomatopeyas y los sonidos | vocabulario italiano | Italiano con Martin',
    description: `Aprende ${N} onomatopeyas y palabras de sonidos en italiano — guau (bau bau), miau, quiquiriquí, achís, ring, toc toc, tictac, el zumbido, el ruido y el silencio… — por grupos, con fotos, tres frases de ejemplo, pronunciación y ejercicios.`,
    heroAlt: 'Un perro que ladra, sentado en un prado al sol',
    cardText: `${N} onomatopeyas y palabras de sonidos: los animales, la casa, la calle y los contrarios como ruido y silencio.`,
    note: {
      title: `${it('Il rumore')} no es un rumor`,
      body: `Como en español, en italiano los animales «hacen» su sonido: ${it('il cane fa bau bau')} (el perro hace guau guau). Pero el perro dice ${it('bau')}, no «guau», y el gallo ${it('chicchirichì')}. Cada sonido tiene su verbo, a menudo parecido al español: ${it('abbaiare')} (ladrar), ${it('miagolare')} (maullar), ${it('muggire')} (mugir), ${it('belare')} (balar), ${it('cinguettare')} (piar), ${it('ronzare')} (zumbar). Falso amigo: ${it('il rumore')} es el ruido; el «rumor» es ${it('la voce')} o ${it('la diceria')}. Y el susurro de las hojas no es ${it('il sussurro')}, que es solo de las personas: es ${it('il fruscio')}. Muchos verbos de sonido forman un nombre en ${it('-io')} para un sonido que dura: ${it('ronzare')} → ${it('il ronzio')}, ${it('ticchettare')} → ${it('il ticchettio')} (el repiqueteo). ${it('Il rumore')} y ${it('il silenzio')} no son onomatopeyas, pero son las palabras básicas de los sonidos. Después de ${it('etciù!')} se dice ${it('Salute!')}, igual que «¡Salud!».`,
    },
  },
  fr: {
    dir: 'fr/vocabulaire',
    slug: 'onomatopees-et-sons-en-italien',
    name: 'Les onomatopées et les sons',
    title: 'Les onomatopées et les sons | vocabulaire italien | Italiano con Martin',
    description: `Apprenez ${N} onomatopées et mots des sons en italien — ouaf (bau bau), miaou, cocorico, atchoum, dring, toc toc, tic-tac, le bourdonnement, le bruit et le silence… — par groupes, avec des photos, trois exemples de phrases, la prononciation et des exercices.`,
    heroAlt: 'Un chien qui aboie, assis sur une pelouse au soleil',
    cardText: `${N} onomatopées et mots des sons : les animaux, la maison, la rue et les contraires comme le bruit et le silence.`,
    note: {
      title: `Le coq ne fait pas cocorico, il fait ${it('chicchirichì')}`,
      body: `Comme en français, les animaux « font » leur cri : ${it('il cane fa bau bau')}, ${it('il gatto fa miao')}. Mais les sons changent : le chien fait ${it('bau')}, le coq ${it('chicchirichì')}, le canard ${it('qua qua')}. Chaque cri a son verbe, souvent proche du français : ${it('abbaiare')} (aboyer), ${it('miagolare')} (miauler), ${it('muggire')} (mugir), ${it('belare')} (bêler), ${it('cinguettare')} (gazouiller), ${it('ronzare')} (bourdonner). Beaucoup de verbes de son donnent un nom en ${it('-io')} pour un son qui dure : ${it('ronzare')} → ${it('il ronzio')} (le bourdonnement), ${it('frusciare')} → ${it('il fruscio')} (le bruissement). « Le bruit » se dit ${it('il rumore')} : rien à voir avec la rumeur (${it('la voce')}). ${it('Il rumore')} et ${it('il silenzio')} ne sont pas des onomatopées, mais ce sont les mots de base. « Chut ! » se dit ${it('sst!')}, et après ${it('etciù!')} on ne dit pas « à tes souhaits » mais ${it('Salute!')}, « santé ! ».`,
    },
  },
  cs: {
    dir: 'cs/slovni-zasoba',
    slug: 'italska-slovni-zasoba-citoslovce-a-zvuky',
    name: 'Citoslovce a zvuky',
    title: 'Citoslovce a zvuky | italská slovní zásoba | Italiano con Martin',
    description: `Naučte se ${N} italských citoslovcí a slov o zvucích — haf (bau bau), mňau, kykyryký, hepčí, crrr, ťuk ťuk, tik tak, bzučení, hluk a ticho… — ve skupinách, s fotografiemi, třemi příkladovými větami, výslovností a cvičeními.`,
    heroAlt: 'Štěkající pes sedí na trávníku na slunci',
    cardText: `${N} citoslovcí a slov o zvucích: zvířata, dům, ulice a protiklady jako hluk a ticho.`,
    note: {
      title: `Pes nedělá haf, ale ${it('bau')}`,
      body: `Stejně jako česky zvířata italsky „dělají“ svůj zvuk: ${it('il cane fa bau bau')} (pes dělá haf haf), ${it('il gatto fa miao')}. Zvuky se ale liší: kohout dělá ${it('chicchirichì')}, kachna ${it('qua qua')}, zvonek ${it('din don')}. Každý zvuk má své sloveso: ${it('abbaiare')} (štěkat), ${it('miagolare')} (mňoukat), ${it('muggire')} (bučet), ${it('belare')} (bečet), ${it('cinguettare')} (cvrlikat), ${it('ronzare')} (bzučet); kohout prostě ${it('canta')}, „zpívá“. Z mnoha sloves zvuků vzniká podstatné jméno na ${it('-io')} pro zvuk, který trvá: ${it('ronzare')} → ${it('il ronzio')} (bzučení), ${it('frusciare')} → ${it('il fruscio')} (šustění). Jsou rodu mužského, i když česky jde o „bzučení“ středního rodu. ${it('Il rumore')} (hluk) a ${it('il silenzio')} (ticho) nejsou citoslovce, ale jsou to základní slova o zvucích. Po kýchnutí ${it('etciù!')} se říká ${it('Salute!')}, jako české „Na zdraví!“.`,
    },
  },
  pl: {
    dir: 'pl/slownictwo',
    slug: 'wloskie-slownictwo-onomatopeje-i-dzwieki',
    name: 'Onomatopeje i dźwięki',
    title: 'Onomatopeje i dźwięki | włoskie słownictwo | Italiano con Martin',
    description: `Poznaj ${N} włoskich onomatopei i słów o dźwiękach — hau (bau bau), miau, kukuryku, apsik, dryń, puk puk, tik tak, brzęczenie, hałas i cisza… — w grupach, ze zdjęciami, trzema przykładowymi zdaniami, wymową i ćwiczeniami.`,
    heroAlt: 'Szczekający pies siedzi na trawniku w słońcu',
    cardText: `${N} onomatopei i słów o dźwiękach: zwierzęta, dom, ulica i przeciwieństwa jak hałas i cisza.`,
    note: {
      title: `Pies robi ${it('bau')}, a nie hau`,
      body: `Jak po polsku, zwierzęta po włosku „robią” swój dźwięk: ${it('il cane fa bau bau')} (pies robi hau hau), ${it('il gatto fa miao')}. Ale dźwięki się różnią: kogut robi ${it('chicchirichì')}, kaczka ${it('qua qua')}, a puk puk to ${it('toc toc')}. Każdy głos ma swój czasownik: ${it('abbaiare')} (szczekać), ${it('miagolare')} (miauczeć), ${it('muggire')} (muczeć), ${it('belare')} (beczeć), ${it('cinguettare')} (ćwierkać), ${it('ronzare')} (brzęczeć); kogut po prostu ${it('canta')}, „śpiewa”. Z wielu czasowników powstaje rzeczownik na ${it('-io')} na dźwięk, który trwa: ${it('ronzare')} → ${it('il ronzio')} (brzęczenie), ${it('frusciare')} → ${it('il fruscio')} (szelest). ${it('Il rumore')} (hałas) i ${it('il silenzio')} (cisza) nie są onomatopejami, ale to podstawowe słowa o dźwiękach. „Ciii!” to ${it('sst!')}, a po ${it('etciù!')} mówi się ${it('Salute!')}, jak polskie „Na zdrowie!”.`,
    },
  },
  tr: {
    dir: 'tr/kelime-bilgisi',
    slug: 'italyanca-yansima-sozcukler-ve-sesler',
    name: 'Yansıma sözcükler ve sesler',
    title: 'Yansıma sözcükler ve sesler | İtalyanca kelimeler | Italiano con Martin',
    description: `${N} İtalyanca yansıma sözcük ve ses kelimesi öğrenin — hav hav (bau bau), miyav, ü-ürü-üüü, hapşu, zırr, tak tak, tik tak, vızıltı, gürültü ve sessizlik… — gruplar hâlinde, fotoğraflar, üç örnek cümle, telaffuz ve alıştırmalarla.`,
    heroAlt: 'Güneşte bir çimenlikte oturmuş havlayan bir köpek',
    cardText: `${N} yansıma sözcük ve ses kelimesi: hayvanlar, ev, sokak ve gürültü ile sessizlik gibi zıtlar.`,
    note: {
      title: `Köpek “hav” demez, ${it('bau')} yapar`,
      body: `Türkçede köpek “hav hav diye havlar”; İtalyancada hayvanlar ve eşyalar seslerini “yapar”, ${it('fare')} fiiliyle: ${it('il cane fa bau bau')}, ${it('il telefono fa drin')}. Her sesin bir fiili de vardır: ${it('abbaiare')} (havlamak), ${it('miagolare')} (miyavlamak), ${it('muggire')} (böğürmek), ${it('belare')} (melemek), ${it('cinguettare')} (cıvıldamak), ${it('ronzare')} (vızıldamak); horoz ise sadece ${it('canta')}, “şarkı söyler”. Türkçedeki şırıl şırıl, tıkır tıkır gibi ikilemelerin yerine İtalyanca çoğu zaman ${it('-io')} ile biten bir isim kullanır: ${it('ronzare')} → ${it('il ronzio')} (vızıltı), ${it('frusciare')} → ${it('il fruscio')} (hışırtı), ${it('ticchettare')} → ${it('il ticchettio')} (tıkırtı). ${it('Il rumore')} (gürültü) ve ${it('il silenzio')} (sessizlik) yansıma sözcük değildir ama seslerin temel kelimeleridir. Hapşırınca ${it('etciù!')}, karşılığı ise “Çok yaşa!” yerine ${it('Salute!')}, yani “sağlık!”.`,
    },
  },
  de: {
    dir: 'de/wortschatz',
    slug: 'italienischer-wortschatz-lautmalerei-und-gerausche',
    name: 'Lautmalerei und Geräusche',
    title: 'Lautmalerei und Geräusche | italienischer Wortschatz | Italiano con Martin',
    description: `Lerne ${N} italienische lautmalerische Wörter und Geräusche — wau wau (bau bau), miau, kikeriki, hatschi, rrring, klopf klopf, ticktack, das Summen, Lärm und Stille… — in Gruppen, mit Fotos, drei Beispielsätzen, Aussprache und Übungen.`,
    heroAlt: 'Ein bellender Hund sitzt in der Sonne auf einer Wiese',
    cardText: `${N} lautmalerische Wörter und Geräusche: Tiere, Haus, Straße und Gegensätze wie Lärm und Stille.`,
    note: {
      title: `Der Hund macht nicht wau, sondern ${it('bau')}`,
      body: `Wie im Deutschen „machen“ Tiere ihr Geräusch: ${it('il cane fa bau bau')} (der Hund macht wau wau), ${it('il gatto fa miao')}. Nur die Laute sind anders: der Hahn kräht ${it('chicchirichì')}, die Ente macht ${it('qua qua')}. Jeder Tierlaut hat sein Verb: ${it('abbaiare')} (bellen), ${it('miagolare')} (miauen), ${it('muggire')} (muhen), ${it('belare')} (blöken), ${it('cinguettare')} (zwitschern), ${it('ronzare')} (summen); der Hahn ${it('canta')} einfach, er „singt“. Aus vielen Geräuschverben wird ein Nomen auf ${it('-io')} für ein Geräusch, das andauert, wie das deutsche „das Summen“: ${it('ronzare')} → ${it('il ronzio')}, ${it('frusciare')} → ${it('il fruscio')} (das Rascheln), ${it('ticchettare')} → ${it('il ticchettio')} (das Ticken). ${it('Il rumore')} ist Lärm und auch Geräusch: Italienisch unterscheidet hier nicht. ${it('Il rumore')} und ${it('il silenzio')} sind keine Lautmalerei, aber die Grundwörter. Und nach ${it('etciù!')} sagt man ${it('Salute!')}, genau wie „Gesundheit!“.`,
    },
  },
  ja: {
    dir: 'ja/goi',
    slug: 'italian-onomatopoeia-vocabulary',
    name: '擬音語と音',
    title: '擬音語と音 | イタリア語の語彙 | Italiano con Martin',
    description: `ワンワン（bau bau）、ニャー、コケコッコー、ハクション、リーン、トントン、チクタク、ブーンという音、騒音と静けさなど、イタリア語の擬音語と音の単語 ${N} 語を、グループ別に写真、例文 3 つ、発音、練習問題で学べます。`,
    heroAlt: '日なたの芝生に座って吠えている犬',
    cardText: `擬音語と音の単語 ${N} 語：動物、家、通り、そして騒音と静けさのような反対語。`,
    note: {
      title: `イタリアの犬は ${it('bau')} と鳴く`,
      body: `日本語は擬音語・擬態語がとても豊かですが、イタリア語はそれより少なく、その代わりに動詞と名詞を使います。動物や物は音を「する」（${it('fare')}）：${it('il cane fa bau bau')}（犬がワンワンと鳴く）、${it('il telefono fa drin')}。それぞれの鳴き声には動詞があります：${it('abbaiare')}（吠える）、${it('miagolare')}（ニャーと鳴く）、${it('muggire')}（モーと鳴く）、${it('belare')}（メーと鳴く）、${it('cinguettare')}（さえずる）、${it('ronzare')}（ブンブンいう）。鶏は ${it('canta')}、「歌う」と言います。続く音は ${it('-io')} で終わる名詞で表します：${it('ronzare')} → ${it('il ronzio')}（ブーンという音）、${it('frusciare')} → ${it('il fruscio')}（カサカサという音）、${it('ticchettare')} → ${it('il ticchettio')}（カタカタという音）。日本語の「サラサラ」「ゴロゴロ」のような様子を表す言葉は、イタリア語ではほとんど擬音語になりません。${it('il rumore')}（騒音）と ${it('il silenzio')}（静けさ）は擬音語ではありませんが、音について話す基本の言葉です。くしゃみの ${it('etciù!')} の後には「お大事に」の代わりに ${it('Salute!')}（健康を！）と言います。`,
    },
  },
};

const groupLabels = {
  animali: s('I versi degli animali', 'Animal sounds', 'Los animales', 'Les cris des animaux', 'Zvířata', 'Głosy zwierząt', 'Hayvan sesleri', 'Tierlaute', '動物の鳴き声'),
  persone: s('Le persone', 'People', 'Las personas', 'Les personnes', 'Lidé', 'Ludzie', 'İnsanlar', 'Menschen', '人'),
  casa: s('La casa e gli oggetti', 'The house and objects', 'La casa y los objetos', 'La maison et les objets', 'Dům a věci', 'Dom i przedmioty', 'Ev ve eşyalar', 'Haus und Gegenstände', '家と物'),
  strada: s('La strada', 'The street', 'La calle', 'La rue', 'Ulice', 'Ulica', 'Sokak', 'Die Straße', '通り'),
  suoni: s('Le parole nate dai suoni', 'Words born from sounds', 'Palabras que nacen de un sonido', 'Les mots nés des sons', 'Slova, která vznikla ze zvuků', 'Słowa zrodzone z dźwięków', 'Seslerden doğan kelimeler', 'Wörter aus Geräuschen', '音から生まれた言葉'),
  contrari: s('Piano e forte: i contrari', 'Soft and loud: opposites', 'Suave y fuerte: los contrarios', 'Doux et fort : les contraires', 'Potichu a nahlas: protiklady', 'Cicho i głośno: przeciwieństwa', 'Sessiz ve yüksek: zıtlar', 'Leise und laut: Gegensätze', '小さい音と大きい音：反対語'),
};

const order = s(
  'Le parole sono in sei gruppi: i versi degli animali, le persone, la casa, la strada, le parole nate dai suoni e, alla fine, i contrari a coppie, uno accanto all’altro.',
  'The words are in six groups: animal sounds, people, the house, the street, words born from sounds and, at the end, opposites in pairs, side by side.',
  'Las palabras están en seis grupos: los animales, las personas, la casa, la calle, las palabras que nacen de un sonido y, al final, los contrarios en parejas, uno al lado del otro.',
  'Les mots sont en six groupes : les cris des animaux, les personnes, la maison, la rue, les mots nés des sons et, à la fin, les contraires par paires, côte à côte.',
  'Slova jsou v šesti skupinách: zvířata, lidé, dům, ulice, slova, která vznikla ze zvuků, a nakonec protiklady ve dvojicích, vedle sebe.',
  'Słowa są w sześciu grupach: głosy zwierząt, ludzie, dom, ulica, słowa zrodzone z dźwięków i na końcu przeciwieństwa w parach, obok siebie.',
  'Kelimeler altı grupta: hayvan sesleri, insanlar, ev, sokak, seslerden doğan kelimeler ve en sonda yan yana çiftler hâlinde zıtlar.',
  'Die Wörter sind in sechs Gruppen: Tierlaute, Menschen, Haus, Straße, Wörter aus Geräuschen und am Ende Gegensätze als Paare, nebeneinander.',
  '単語は 6 つのグループに分かれています：動物の鳴き声、人、家、通り、音から生まれた言葉、そして最後に、隣り合わせに並べた反対語のペア。'
);
const kickers = ['1', '2', '3', '4', '5', '6'];

export const soundGroupUi = Object.fromEntries(
  LANGS.map((lang) => [
    lang,
    {
      intro: order[lang],
      labels: Object.fromEntries(
        Object.entries(groupLabels).map(([id, title], i) => [id, { kicker: kickers[i], title: title[lang] }])
      ),
    },
  ])
);
