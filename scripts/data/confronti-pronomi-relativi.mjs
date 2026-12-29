// Confronto con la lingua dello studente ed errori tipici della lezione «I pronomi relativi» (B1), 2026-12-29.
// Stesso formato di confronti-lingua.mjs ed errori-lingua.mjs, che li aggiungono a NOTES ed ERRORS; li inserisce
// scripts/add-language-notes.mjs.
//
// Inglese: il relativo si toglie («the book I'm reading») e la preposizione va in fondo («the colleague I work with»).
// Spagnolo e portoghese: articolo o quem dopo la preposizione («con la que», «com quem»). Francese: qui soggetto,
// que oggetto, dont, où per il tempo. Ceco e polacco: který / który si declina e vuole la virgola. Tedesco: der, die,
// das, verbo in fondo, virgola. Turco e giapponese: nessun pronome, la descrizione sta prima del nome.

const i = (s) => `<span lang="it">${s}</span>`;
const b = (s) => `<strong lang="it">${s}</strong>`;
const en = (s) => `<em lang="en">${s}</em>`;

const REL = 'grammatica/b1/pronomi-relativi.html';

const IT = [
  'Il libro che leggo è di Marta.',
  'La collega con cui lavoro è simpatica.',
  'Il film di cui parlano tutti è italiano.',
  'Il giorno in cui ci siamo conosciuti.',
  'Non capisco quello che dici.',
  'Un’amica il cui fratello vive a Londra.',
];
const rows = (own) => own.map((s, n) => [s, IT[n]]);

export const NOTES_PRONOMI_RELATIVI = {
  [REL]: {
    after: 'cui',
    it: {
      h2: "I pronomi relativi: il confronto con l'inglese",
      intro: `L'inglese spesso toglie il pronome (${en('the book I’m reading')}) e lascia la preposizione in fondo (${en('the colleague I work with')}). In italiano il pronome <strong>c'è sempre</strong> e la preposizione va <strong>prima di cui</strong>.`,
      th: ['Inglese', 'Italiano'],
      rows: rows([
        'The book I’m reading is Marta’s.',
        'The colleague I work with is nice.',
        'The film everyone is talking about is Italian.',
        'The day we met.',
        'I don’t understand what you’re saying.',
        'A friend whose brother lives in London.',
      ]),
      points: [
        `${en('Who, which, that')} senza preposizione diventano tutti ${b('che')}.`,
        `${en('What')} nel senso di «la cosa che» è ${b('quello che')}, non ${i('che')} da solo.`,
        `${en('Whose')} è ${b('il cui, la cui, i cui, le cui')}: serve l'articolo.`,
      ],
    },
    en: {
      h2: 'Relative pronouns compared with English',
      intro: `English often drops the pronoun (“the book I’m reading”) and leaves the preposition at the end (“the colleague I work with”). In Italian the pronoun is <strong>always there</strong> and the preposition goes <strong>before</strong> ${b('cui')}.`,
      th: ['English', 'Italian'],
      rows: rows([
        'The book I’m reading is Marta’s.',
        'The colleague I work with is nice.',
        'The film everyone is talking about is Italian.',
        'The day we met.',
        'I don’t understand what you’re saying.',
        'A friend whose brother lives in London.',
      ]),
      points: [
        `“Who”, “which” and “that” without a preposition all become ${b('che')}.`,
        `“What” meaning “the thing that” is ${b('quello che')}, not ${i('che')} on its own.`,
        `“Whose” is ${b('il cui, la cui, i cui, le cui')}: you need the article.`,
      ],
    },
    es: {
      h2: 'Los pronombres relativos comparados con el español',
      intro: `Sin preposición las dos lenguas van juntas: «que» = ${b('che')}. La diferencia llega con la preposición: el español añade el artículo («con la que») o usa «quien»; el italiano dice solo ${b('cui')}.`,
      th: ['Español', 'Italiano'],
      rows: rows([
        'El libro que leo es de Marta.',
        'La compañera con la que trabajo es simpática.',
        'La película de la que hablan todos es italiana.',
        'El día en que nos conocimos.',
        'No entiendo lo que dices.',
        'Una amiga cuyo hermano vive en Londres.',
      ]),
      points: [
        `«Con la que», «con quien» y «con la cual» son ${b('con cui')}, sin artículo.`,
        `«Lo que» es ${b('quello che')} o ${b('ciò che')}, nunca ${i('lo che')}.`,
        `«Cuyo» lleva artículo en italiano: «cuyo hermano» = ${b('il cui fratello')}.`,
      ],
    },
    pt: {
      h2: 'Os pronomes relativos comparados com o português',
      intro: `Sem preposição as duas línguas são iguais: «que» = ${b('che')}. A diferença aparece com a preposição: o português diz «com quem», «em que», «da qual»; o italiano diz sempre ${b('cui')}. E, na conversa, a preposição não pode sumir.`,
      th: ['Português', 'Italiano'],
      rows: rows([
        'O livro que estou lendo é da Marta.',
        'A colega com quem trabalho é simpática.',
        'O filme de que todos falam é italiano.',
        'O dia em que nos conhecemos.',
        'Não entendo o que você diz.',
        'Uma amiga cujo irmão mora em Londres.',
      ]),
      points: [
        `«O filme que eu te falei» é comum no Brasil, mas em italiano a preposição é obrigatória: ${b('il film di cui ti ho parlato')}.`,
        `«O que» é ${b('quello che')} ou ${b('ciò che')}, nunca ${i('il che')} neste sentido.`,
        `«Cujo» leva artigo em italiano: «cujo irmão» = ${b('il cui fratello')}.`,
      ],
    },
    fr: {
      h2: 'Les pronoms relatifs comparés au français',
      intro: `Le français distingue « qui » (sujet) et « que » (objet) ; l’italien a un seul mot, ${b('che')}. Après une préposition, « qui », « quoi » et « lequel » deviennent ${b('cui')}, et « dont » se dit ${b('di cui')}.`,
      th: ['Français', 'Italien'],
      rows: rows([
        'Le livre que je lis est à Marta.',
        'La collègue avec qui je travaille est sympathique.',
        'Le film dont tout le monde parle est italien.',
        'Le jour où nous nous sommes rencontrés.',
        'Je ne comprends pas ce que tu dis.',
        'Une amie dont le frère vit à Londres.',
      ]),
      points: [
        `« Qui » après un nom est ${b('che')} : « la dame qui chante » = ${b('la signora che canta')}.`,
        `« Dont » a deux traductions : ${b('di cui')} avec un verbe, ${b('il cui, la cui…')} pour la possession.`,
        `« Le jour où » est ${b('il giorno in cui')} : ${i('dove')} ne sert que pour les lieux.`,
      ],
    },
    cs: {
      h2: 'Vztažná zájmena v porovnání s češtinou',
      intro: `České „který“ se skloňuje podle rodu, čísla a pádu. Italština má jen dvě neměnná slova: ${b('che')} bez předložky a ${b('cui')} po předložce. Pád, který čeština ukáže koncovkou, vyjádří italština předložkou.`,
      th: ['Čeština', 'Italština'],
      rows: rows([
        'Kniha, kterou čtu, je Martina.',
        'Kolegyně, se kterou pracuji, je milá.',
        'Film, o kterém všichni mluví, je italský.',
        'Den, kdy jsme se poznali.',
        'Nerozumím tomu, co říkáš.',
        'Kamarádka, jejíž bratr žije v Londýně.',
      ]),
      points: [
        `„Který, která, kterého, kterou“ bez předložky je vždy ${b('che')}.`,
        `„Kterému“ je ${b('a cui')}, „kterým“ (nástroj) je ${b('con cui')}: italština předložku potřebuje.`,
        `Před ${i('che')} a ${i('cui')} se čárka většinou nepíše.`,
      ],
    },
    pl: {
      h2: 'Zaimki względne w porównaniu z polskim',
      intro: `Polskie „który” odmienia się przez rodzaj, liczbę i przypadek. Włoski ma tylko dwa niezmienne słowa: ${b('che')} bez przyimka i ${b('cui')} po przyimku. Przypadek, który po polsku widać w końcówce, po włosku wyraża przyimek.`,
      th: ['Polski', 'Włoski'],
      rows: rows([
        'Książka, którą czytam, jest Marty.',
        'Koleżanka, z którą pracuję, jest miła.',
        'Film, o którym wszyscy mówią, jest włoski.',
        'Dzień, w którym się poznaliśmy.',
        'Nie rozumiem tego, co mówisz.',
        'Koleżanka, której brat mieszka w Londynie.',
      ]),
      points: [
        `„Który, która, którego, którą” bez przyimka to zawsze ${b('che')}.`,
        `„Któremu” to ${b('a cui')}, „którym” (narzędzie) to ${b('con cui')}: po włosku potrzebny jest przyimek.`,
        `Przed ${i('che')} i ${i('cui')} zwykle nie stawia się przecinka.`,
      ],
    },
    tr: {
      h2: 'İlgi zamirlerinin Türkçe ile karşılaştırması',
      intro: `Türkçede ilgi zamiri yoktur: fiile -en, -dik gibi bir ek gelir ve açıklama <strong>isimden önce</strong> söylenir. İtalyancada sıra terstir: önce isim, sonra ${b('che')} ya da edat + ${b('cui')}, en sonda normal çekilmiş fiil.`,
      th: ['Türkçe', 'İtalyanca'],
      rows: rows([
        'Okuduğum kitap Marta’nın.',
        'Birlikte çalıştığım iş arkadaşı cana yakın.',
        'Herkesin sözünü ettiği film İtalyan filmi.',
        'Tanıştığımız gün.',
        'Söylediğini anlamıyorum.',
        'Erkek kardeşi Londra’da yaşayan bir arkadaş.',
      ]),
      points: [
        `“Okuyan” ve “okuduğum” ayrımı yoktur: ikisi için de ${b('che')} kullanılır.`,
        `Türkçede görünmeyen edat İtalyancada söylenir: “oturduğum ev” = ${b('la casa in cui abito')}.`,
        `“Söylediğin şey” tek başına ${b('quello che dici')} olur.`,
      ],
    },
    de: {
      h2: 'Relativpronomen im Vergleich mit dem Deutschen',
      intro: `Im Deutschen richtet sich das Relativpronomen nach Geschlecht, Zahl und Fall. Im Italienischen gibt es zwei unveränderliche Wörter: ${b('che')} ohne Präposition, ${b('cui')} nach einer Präposition. Das Verb steht nicht am Ende, und meistens fehlt das Komma.`,
      th: ['Deutsch', 'Italienisch'],
      rows: rows([
        'Das Buch, das ich lese, gehört Marta.',
        'Die Kollegin, mit der ich arbeite, ist nett.',
        'Der Film, über den alle sprechen, ist italienisch.',
        'Der Tag, an dem wir uns kennengelernt haben.',
        'Ich verstehe nicht, was du sagst.',
        'Eine Freundin, deren Bruder in London lebt.',
      ]),
      points: [
        `„Der, die, das, den“ ohne Präposition sind immer ${b('che')}.`,
        `Der Dativ wird zu ${b('a cui')}: „der Freund, dem ich schreibe“ = ${b('l’amico a cui scrivo')}.`,
        `„Was“ im Sinn von „das, was“ ist ${b('quello che')}: „alles, was“ = ${b('tutto quello che')}.`,
      ],
    },
    ja: {
      h2: '関係代名詞と日本語の比較',
      intro: `日本語には関係代名詞がなく、説明を<strong>名詞の前</strong>に置くだけです。イタリア語は逆で、まず名詞、次に${b('che')}または前置詞＋${b('cui')}、そのあとに説明が続きます。`,
      th: ['日本語', 'イタリア語'],
      rows: rows([
        '私が読んでいる本はマルタのものです。',
        '一緒に働いている同僚は感じがいいです。',
        'みんなが話している映画はイタリア映画です。',
        '私たちが出会った日。',
        'あなたの言うことがわかりません。',
        '兄がロンドンに住んでいる友だち。',
      ]),
      points: [
        `日本語で何も言わないところに、イタリア語では必ず${b('che')}か${b('cui')}が入ります。`,
        `日本語では消える「と、に、で」も、イタリア語では前置詞として残ります：「住んでいる家」＝${b('la casa in cui abito')}。`,
        `「〜すること、〜するもの」は${b('quello che')}です。`,
      ],
    },
  },
};

const NO_CHE = ['Il film ho visto era bello.', 'Il film che ho visto era bello.'];
const CHI = ['L’amico chi vive a Napoli.', 'L’amico che vive a Napoli.'];
const GIORNO_DOVE = ['Il giorno dove ci siamo conosciuti.', 'Il giorno in cui ci siamo conosciuti.'];
const GIORNO_QUANDO = ['Il giorno quando ci siamo conosciuti.', 'Il giorno in cui ci siamo conosciuti.'];
const CASA = ['La casa che abito è piccola.', 'La casa in cui abito è piccola.'];

export const ERRORS_PRONOMI_RELATIVI = {
  [REL]: {
    it: [
      [...NO_CHE, `${en('The film I saw')}: in inglese il pronome si può togliere, in italiano ${b('che')} c’è sempre.`],
      [
        'La ragazza che esco con è di Pisa.',
        'La ragazza con cui esco è di Pisa.',
        `${en('The girl I go out with')}: la preposizione non va in fondo, ma prima di ${b('cui')}.`,
      ],
      ['Non capisco che dici.', 'Non capisco quello che dici.', `${en('What you say')} = la cosa che dici: ${b('quello che')}.`],
    ],
    en: [
      [...NO_CHE, `“The film I saw”: English can drop the pronoun, Italian always keeps ${b('che')}.`],
      [
        'La ragazza che esco con è di Pisa.',
        'La ragazza con cui esco è di Pisa.',
        `“The girl I go out with”: the preposition can’t go at the end, it goes before ${b('cui')}.`,
      ],
      [...CHI, `“The friend who lives in Naples”: after a noun, “who” is ${b('che')}, not ${i('chi')}.`],
    ],
    es: [
      [
        'La collega con la che lavoro è simpatica.',
        'La collega con cui lavoro è simpatica.',
        `«Con la que trabajo»: después de una preposición va ${b('cui')}, sin artículo.`,
      ],
      ['Non capisco lo che dici.', 'Non capisco quello che dici.', `«Lo que dices» es ${b('quello che dici')} o ${b('ciò che dici')}.`],
      [
        'I ragazzi a chi ho scritto sono di Bari.',
        'I ragazzi a cui ho scritto sono di Bari.',
        `«A quienes he escrito»: después de un nombre, «quien» es ${b('cui')}, no ${i('chi')}.`,
      ],
    ],
    pt: [
      [
        'Il film che ti ho parlato è italiano.',
        'Il film di cui ti ho parlato è italiano.',
        `«O filme que eu te falei»: em italiano a preposição não some, ${b('parlare di')} → ${b('di cui')}.`,
      ],
      [
        'La collega con chi lavoro è simpatica.',
        'La collega con cui lavoro è simpatica.',
        `«Com quem trabalho»: depois de um nome, «quem» é ${b('cui')}, não ${i('chi')}.`,
      ],
      ['Non capisco il che dici.', 'Non capisco quello che dici.', `«O que você diz» é ${b('quello che dici')} ou ${b('ciò che dici')}.`],
    ],
    fr: [
      [...CHI, `« L’ami qui vit à Naples » : après un nom, « qui » se dit ${b('che')}, pas ${i('chi')}.`],
      [...GIORNO_DOVE, `« Le jour où » : pour le temps, l’italien emploie ${b('in cui')}, pas ${i('dove')}.`],
      [
        'L’amico con chi parlo è francese.',
        'L’amico con cui parlo è francese.',
        `« L’ami avec qui je parle » : après une préposition, c’est ${b('cui')}.`,
      ],
    ],
    cs: [
      [
        'L’amico che scrivo vive a Praga.',
        'L’amico a cui scrivo vive a Praga.',
        `„Kterému píšu“: třetí pád se vyjádří předložkou, ${b('a cui')}.`,
      ],
      [...GIORNO_QUANDO, `„Den, kdy“: po podstatném jménu se neříká ${i('quando')}, ale ${b('in cui')}.`],
      [
        'Il libro, che leggo, è di Marta.',
        'Il libro che leggo è di Marta.',
        `„Kniha, kterou čtu,“: v italštině se tu čárky nepíšou.`,
      ],
    ],
    pl: [
      [
        'L’amico che mi fido si chiama Luca.',
        'L’amico di cui mi fido si chiama Luca.',
        `„Któremu ufam”: po włosku ${i('fidarsi')} wymaga przyimka ${b('di')}, więc ${b('di cui')}.`,
      ],
      [...GIORNO_QUANDO, `„Dzień, kiedy”: po rzeczowniku nie mówi się ${i('quando')}, lecz ${b('in cui')}.`],
      [
        'Il libro, che leggo, è di Marta.',
        'Il libro che leggo è di Marta.',
        `„Książka, którą czytam,”: po włosku nie stawia się tu przecinków.`,
      ],
    ],
    tr: [
      [...NO_CHE, `“Gördüğüm film”: Türkçede ayrı bir kelime yoktur, ama İtalyancada ${b('che')} mutlaka söylenir.`],
      [...CASA, `“Oturduğum ev”: ${i('abitare')} burada ${b('in')} ister, bu yüzden ${b('in cui')}.`],
      [
        'Il libro che lo leggo è bello.',
        'Il libro che leggo è bello.',
        `${b('Che')} zaten “kitabı” demektir: ayrıca ${i('lo')} eklenmez.`,
      ],
    ],
    de: [
      [
        'Il libro il leggo è bello.',
        'Il libro che leggo è bello.',
        `„Das Buch, das ich lese“: Der Artikel ist im Italienischen kein Relativpronomen, es heißt ${b('che')}.`,
      ],
      [
        'Il film che ieri ho con Anna visto era bello.',
        'Il film che ho visto ieri con Anna era bello.',
        `Das Verb steht nicht am Ende: ${b('ho visto')} bleibt zusammen, gleich nach ${b('che')}.`,
      ],
      ['Tutto che cucina è buono.', 'Tutto quello che cucina è buono.', `„Alles, was“ ist ${b('tutto quello che')}.`],
    ],
    ja: [
      [...NO_CHE, `「私が見た映画」：日本語には関係代名詞がありませんが、イタリア語では${b('che')}が必要です。`],
      [...CASA, `「住んでいる家」：${i('abitare')}には前置詞${b('in')}が必要なので、${b('in cui')}になります。`],
      [
        'Ho un vive a Napoli amico.',
        'Ho un amico che vive a Napoli.',
        `「ナポリに住んでいる友だち」：イタリア語では名詞が先で、説明は${b('che')}の後に来ます。`,
      ],
    ],
  },
};
