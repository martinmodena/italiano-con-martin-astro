// Confronto con la lingua dello studente ed errori tipici della lezione nuova «Meglio o migliore?» (A2), 2026-12-07.
// Stesso formato di confronti-lingua.mjs ed errori-lingua.mjs, che li aggiungono a NOTES ed ERRORS; li inserisce
// scripts/add-language-notes.mjs.
//
// Le trappole per lingua: inglese un solo «better» e «I'm better»; spagnolo e portoghese «mejor / melhor» per tutto,
// «es mejor + infinitivo», «lo mejor» / «o melhor»; francese «il vaut mieux», «de mieux en mieux», «pire» per tutto;
// tedesco «besser» per tutto e «am besten»; ceco e polacco «je lepší / lepiej + infinitivo» e il confronto con «di»;
// turco «daha iyi» per tutto e «daha» → più; giapponese 「もっと」→ più e 「〜したほうがいい」→ è meglio.

const i = (s) => `<span lang="it">${s}</span>`;
const b = (s) => `<strong lang="it">${s}</strong>`;

const MM = 'grammatica/a2/meglio-o-migliore.html';

export const NOTES_MEGLIO_MIGLIORE = {
  [MM]: {
    after: 'regola',
    it: {
      h2: 'Meglio e migliore: il confronto con l’inglese',
      intro: `In inglese c’è una parola sola, <em lang="en">better</em>, per l’aggettivo e per l’avverbio. In italiano bisogna scegliere ogni volta.`,
      th: ['Inglese', 'Italiano'],
      rows: [
        ['This pizza is better.', 'Questa pizza è migliore.'],
        ['You sing better than me.', 'Canti meglio di me.'],
        ['I’m better today.', 'Oggi sto meglio.'],
        ['It’s better to leave early.', 'È meglio partire presto.'],
        ['All the best!', 'Ti auguro il meglio!'],
      ],
      points: [
        `<em lang="en">Better</em> + nome → ${b('migliore')}; con un verbo → ${b('meglio')}`,
        `<em lang="en">I’m better</em> (salute) → ${b('sto meglio')}, non ${i('sono migliore')}`,
        `<em lang="en">It’s better to…</em> → ${b('è meglio')} + infinito`,
      ],
    },
    en: {
      h2: '“Better” compared with English',
      intro: `English has one word, “better”, for the adjective and the adverb. Italian makes you choose every time.`,
      th: ['English', 'Italian'],
      rows: [
        ['This pizza is better.', 'Questa pizza è migliore.'],
        ['You sing better than me.', 'Canti meglio di me.'],
        ['I’m better today.', 'Oggi sto meglio.'],
        ['It’s better to leave early.', 'È meglio partire presto.'],
        ['All the best!', 'Ti auguro il meglio!'],
      ],
      points: [
        `“Better” + a noun → ${b('migliore')}; with a verb → ${b('meglio')}`,
        `“I’m better” (health) → ${b('sto meglio')}, not ${i('sono migliore')}`,
        `“It’s better to…”, “you’d better…” → ${b('è meglio')} + infinitive`,
      ],
    },
    es: {
      h2: 'Meglio y migliore comparados con el español',
      intro: `El español dice «mejor» para todo: adjetivo y adverbio. El italiano tiene dos palabras.`,
      th: ['Español', 'Italiano'],
      rows: [
        ['Esta pizza es mejor.', 'Questa pizza è migliore.'],
        ['Cantas mejor que yo.', 'Canti meglio di me.'],
        ['Hoy estoy mejor.', 'Oggi sto meglio.'],
        ['Es mejor salir temprano.', 'È meglio partire presto.'],
        ['Te deseo lo mejor.', 'Ti auguro il meglio.'],
      ],
      points: [
        `«Mejor» + sustantivo → ${b('migliore')}; con un verbo → ${b('meglio')}`,
        `«Es mejor + infinitivo» → ${b('è meglio')}, nunca ${i('è migliore')}`,
        `«Lo mejor» → ${b('il meglio')}; «el mejor» → ${b('il migliore')}`,
      ],
    },
    pt: {
      h2: 'Meglio e migliore comparados com o português',
      intro: `O português diz «melhor» para tudo: adjetivo e advérbio. O italiano tem duas palavras.`,
      th: ['Português', 'Italiano'],
      rows: [
        ['Esta pizza é melhor.', 'Questa pizza è migliore.'],
        ['Você canta melhor que eu.', 'Canti meglio di me.'],
        ['Hoje estou melhor.', 'Oggi sto meglio.'],
        ['É melhor sair cedo.', 'È meglio partire presto.'],
        ['Te desejo o melhor.', 'Ti auguro il meglio.'],
      ],
      points: [
        `«Melhor» + substantivo → ${b('migliore')}; com um verbo → ${b('meglio')}`,
        `«É melhor + infinitivo» → ${b('è meglio')}, nunca ${i('è migliore')}`,
        `«Mais melhor» é erro também em italiano: nunca ${i('più meglio')}`,
      ],
    },
    fr: {
      h2: 'Meglio et migliore comparés au français',
      intro: `Ici le français fait presque tout : meilleur → ${i('migliore')}, mieux → ${i('meglio')}. Seules quelques tournures changent.`,
      th: ['Français', 'Italien'],
      rows: [
        ['Cette pizza est meilleure.', 'Questa pizza è migliore.'],
        ['Tu chantes mieux que moi.', 'Canti meglio di me.'],
        ['Il vaut mieux partir tôt.', 'È meglio partire presto.'],
        ['De mieux en mieux.', 'Sempre meglio.'],
        ['Tant bien que mal.', 'Alla meglio.'],
      ],
      points: [
        `« Il vaut mieux » → ${b('è meglio')}`,
        `« Meilleur que », « mieux que » → ${b('migliore di')}, ${b('meglio di')}`,
        `« De mieux en mieux » → ${b('sempre meglio')}`,
      ],
    },
    cs: {
      h2: 'Meglio a migliore ve srovnání s češtinou',
      intro: `Čeština to dělá stejně: lepší → ${i('migliore')}, lépe / líp → ${i('meglio')}. Liší se jen pár vazeb.`,
      th: ['Česky', 'Italsky'],
      rows: [
        ['Tahle pizza je lepší.', 'Questa pizza è migliore.'],
        ['Zpíváš líp než já.', 'Canti meglio di me.'],
        ['Je lepší odjet brzo.', 'È meglio partire presto.'],
        ['Je mi líp.', 'Sto meglio.'],
        ['Čím dál líp.', 'Sempre meglio.'],
      ],
      points: [
        `„Je lepší + infinitiv“ → ${b('è meglio')}, ne ${i('è migliore')}`,
        `„Než“ → ${b('di')}: ${i('migliore di te')}`,
        `„Čím dál líp“ → ${b('sempre meglio')}`,
      ],
    },
    pl: {
      h2: 'Meglio i migliore w porównaniu z polskim',
      intro: `Polski robi to samo: lepszy → ${i('migliore')}, lepiej → ${i('meglio')}. Różni się tylko kilka konstrukcji.`,
      th: ['Polski', 'Włoski'],
      rows: [
        ['Ta pizza jest lepsza.', 'Questa pizza è migliore.'],
        ['Śpiewasz lepiej ode mnie.', 'Canti meglio di me.'],
        ['Lepiej wyjechać wcześnie.', 'È meglio partire presto.'],
        ['Czuję się lepiej.', 'Sto meglio.'],
        ['Coraz lepiej.', 'Sempre meglio.'],
      ],
      points: [
        `„Lepiej + bezokolicznik” → ${b('è meglio')}, z ${i('è')}`,
        `„Od”, „niż” → ${b('di')}: ${i('meglio di me')}`,
        `„Coraz lepiej” → ${b('sempre meglio')}`,
      ],
    },
    tr: {
      h2: 'Türkçeyle karşılaştırma: daha iyi',
      intro: `Türkçe hem sıfat hem zarf için “daha iyi” der. İtalyancada her seferinde seçmek gerekir.`,
      th: ['Türkçe', 'İtalyanca'],
      rows: [
        ['Bu pizza daha iyi.', 'Questa pizza è migliore.'],
        ['Benden daha iyi şarkı söylüyorsun.', 'Canti meglio di me.'],
        ['Bugün daha iyiyim.', 'Oggi sto meglio.'],
        ['Erken çıkmak daha iyi.', 'È meglio partire presto.'],
        ['Geç olsun, güç olmasın.', 'Meglio tardi che mai.'],
      ],
      points: [
        `Daha iyi + isim → ${b('migliore')}; fiille → ${b('meglio')}`,
        `“Daha” kelimesini ${i('più')} ile çevirmeyin: ${b('meglio')}, ${i('più meglio')} değil`,
        `“-den” → ${b('di')}: ${i('meglio di me')}`,
      ],
    },
    de: {
      h2: 'Meglio und migliore im Vergleich zum Deutschen',
      intro: `Das Deutsche sagt „besser“ für Adjektiv und Adverb. Im Italienischen musst du jedes Mal wählen.`,
      th: ['Deutsch', 'Italienisch'],
      rows: [
        ['Diese Pizza ist besser.', 'Questa pizza è migliore.'],
        ['Du singst besser als ich.', 'Canti meglio di me.'],
        ['Mir geht es besser.', 'Sto meglio.'],
        ['Am besten fahren wir früh.', 'È meglio partire presto.'],
        ['Alles Gute!', 'Ti auguro il meglio!'],
      ],
      points: [
        `„Besser“ + Nomen → ${b('migliore')}; bei einem Verb → ${b('meglio')}`,
        `„Als“ → ${b('di')}: ${i('migliore di')}, nicht ${i('come')}`,
        `„Am besten“ + Rat → ${b('è meglio')} + Infinitiv`,
      ],
    },
    ja: {
      h2: '日本語との比較：「いい」と「よく」',
      intro: `日本語の「いい／よく」の区別が、イタリア語の ${i('migliore')}／${i('meglio')} にあたります。でも「もっと」は訳しません。`,
      th: ['日本語', 'イタリア語'],
      rows: [
        ['このピザのほうがおいしい。', 'Questa pizza è migliore.'],
        ['わたしより歌が上手だね。', 'Canti meglio di me.'],
        ['今日は体調がいい。', 'Oggi sto meglio.'],
        ['早く出たほうがいい。', 'È meglio partire presto.'],
        ['遅くてもしないよりまし。', 'Meglio tardi che mai.'],
      ],
      points: [
        `「いい」＋名詞 → ${b('migliore')}、「よく・上手に」＋動詞 → ${b('meglio')}`,
        `「〜したほうがいい」→ ${b('è meglio')} ＋ 不定詞`,
        `「もっと」を ${i('più')} で訳さない：${i('più meglio')} は×`,
      ],
    },
  },
};

export const ERRORS_MEGLIO_MIGLIORE = {
  [MM]: {
    it: [
      ['Parli migliore di me.', 'Parli meglio di me.', `<em lang="en">You speak better</em>: con un verbo → ${b('meglio')}.`],
      ['È un ristorante meglio.', 'È un ristorante migliore.', `<em lang="en">A better restaurant</em>: con un nome → ${b('migliore')}.`],
      ['Oggi sono migliore.', 'Oggi sto meglio.', `<em lang="en">I’m better</em> (salute) → ${b('sto meglio')}.`],
      ['È migliore partire presto.', 'È meglio partire presto.', `<em lang="en">It’s better to…</em> → ${b('è meglio')}.`],
      ['Sto molto più meglio.', 'Sto molto meglio.', `<em lang="en">Much better</em> → ${b('molto meglio')}, senza ${i('più')}.`],
    ],
    en: [
      ['Parli migliore di me.', 'Parli meglio di me.', `“You speak better”: with a verb → ${b('meglio')}.`],
      ['È un ristorante meglio.', 'È un ristorante migliore.', `“A better restaurant”: with a noun → ${b('migliore')}.`],
      ['Oggi sono migliore.', 'Oggi sto meglio.', `“I’m better” (health) → ${b('sto meglio')}.`],
      ['È migliore partire presto.', 'È meglio partire presto.', `“It’s better to…” → ${b('è meglio')}.`],
      ['Sto molto più meglio.', 'Sto molto meglio.', `“Much better” → ${b('molto meglio')}, without ${i('più')}.`],
    ],
    es: [
      ['È migliore partire presto.', 'È meglio partire presto.', `«Es mejor + infinitivo» → ${b('è meglio')}.`],
      ['Parli migliore di me.', 'Parli meglio di me.', `«Hablas mejor»: con un verbo → ${b('meglio')}.`],
      ['Oggi sono migliore.', 'Oggi sto meglio.', `«Estoy mejor» → ${b('sto meglio')}, con ${i('stare')}.`],
      ['Ti auguro il migliore.', 'Ti auguro il meglio.', `«Lo mejor» → ${b('il meglio')}.`],
      ['È meglio che me.', 'È migliore di me.', `«Mejor que yo» → ${b('migliore di me')}, con ${i('di')}.`],
    ],
    pt: [
      ['È migliore partire presto.', 'È meglio partire presto.', `«É melhor + infinitivo» → ${b('è meglio')}.`],
      ['Parli migliore di me.', 'Parli meglio di me.', `«Você fala melhor»: com um verbo → ${b('meglio')}.`],
      ['Oggi sono migliore.', 'Oggi sto meglio.', `«Estou melhor» → ${b('sto meglio')}, com ${i('stare')}.`],
      ['Ti auguro il migliore.', 'Ti auguro il meglio.', `«Te desejo o melhor» → ${b('il meglio')}.`],
      ['Sto più meglio.', 'Sto meglio.', `«Mais melhor» é erro: ${b('meglio')} já contém o «mais».`],
    ],
    fr: [
      ['Vale meglio partire presto.', 'È meglio partire presto.', `« Il vaut mieux » → ${b('è meglio')}.`],
      ['Canti meglio che me.', 'Canti meglio di me.', `« Mieux que moi » → ${b('meglio di me')}.`],
      ['Va di meglio in meglio.', 'Va sempre meglio.', `« De mieux en mieux » → ${b('sempre meglio')}.`],
      ['Il tempo è peggio di ieri.', 'Il tempo è peggiore di ieri.', `« Pire » avec un nom → ${b('peggiore')}.`],
      ['Vado meglio.', 'Sto meglio.', `« Je vais mieux » → ${b('sto meglio')}.`],
    ],
    cs: [
      ['È migliore partire presto.', 'È meglio partire presto.', `„Je lepší + infinitiv“ → ${b('è meglio')}.`],
      ['Canti meglio che io.', 'Canti meglio di me.', `„Líp než já“ → ${b('meglio di me')}.`],
      ['Sono meglio.', 'Sto meglio.', `„Je mi líp“ → ${b('sto meglio')}.`],
      ['Sto più meglio.', 'Sto meglio.', `${b('Meglio')} už znamená „víc dobře“: bez ${i('più')}.`],
      ['Ti auguro il migliore.', 'Ti auguro il meglio.', `„To nejlepší“ → ${b('il meglio')}.`],
    ],
    pl: [
      ['Meglio partire presto è.', 'È meglio partire presto.', `„Lepiej wyjechać” → ${b('è meglio')}, z ${i('è')} na początku.`],
      ['Canti meglio che me.', 'Canti meglio di me.', `„Lepiej ode mnie” → ${b('meglio di me')}.`],
      ['Mi sento più meglio.', 'Mi sento meglio.', `${b('Meglio')} to już „bardziej dobrze”: bez ${i('più')}.`],
      ['Il tempo è peggio di ieri.', 'Il tempo è peggiore di ieri.', `„Gorszy” z rzeczownikiem → ${b('peggiore')}.`],
      ['Ti auguro il migliore.', 'Ti auguro il meglio.', `„Wszystkiego najlepszego” → ${b('il meglio')}.`],
    ],
    tr: [
      ['Parli migliore di me.', 'Parli meglio di me.', `“Daha iyi konuşuyorsun”: fiille → ${b('meglio')}.`],
      ['È un ristorante più meglio.', 'È un ristorante migliore.', `“Daha iyi bir restoran”: isimle → ${b('migliore')}, ${i('più')} olmadan.`],
      ['Oggi sono migliore.', 'Oggi sto meglio.', `“Daha iyiyim” (sağlık) → ${b('sto meglio')}.`],
      ['È migliore partire presto.', 'È meglio partire presto.', `“Erken çıkmak daha iyi” → ${b('è meglio')}.`],
      ['È migliore che me.', 'È migliore di me.', `“Benden daha iyi” → ${b('migliore di me')}.`],
    ],
    de: [
      ['Parli migliore di me.', 'Parli meglio di me.', `„Du sprichst besser“: bei einem Verb → ${b('meglio')}.`],
      ['È un ristorante meglio.', 'È un ristorante migliore.', `„Ein besseres Restaurant“: bei einem Nomen → ${b('migliore')}.`],
      ['È migliore come lui.', 'È migliore di lui.', `„Besser als er“ → ${b('migliore di lui')}.`],
      ['Il meglio prendiamo il treno.', 'È meglio prendere il treno.', `„Am besten nehmen wir den Zug“ → ${b('è meglio')} + Infinitiv.`],
      ['Oggi sono migliore.', 'Oggi sto meglio.', `„Mir geht es besser“ → ${b('sto meglio')}.`],
    ],
    ja: [
      ['Parli migliore di me.', 'Parli meglio di me.', `「上手に話す」：動詞と → ${b('meglio')}。`],
      ['È un ristorante meglio.', 'È un ristorante migliore.', `「いいレストラン」：名詞と → ${b('migliore')}。`],
      ['Oggi sono migliore.', 'Oggi sto meglio.', `「体調がいい」→ ${b('sto meglio')}。`],
      ['È migliore partire presto.', 'È meglio partire presto.', `「早く出たほうがいい」→ ${b('è meglio')}。`],
      ['Sto più meglio.', 'Sto meglio.', `「もっと」は訳さない：${b('meglio')} だけ。`],
    ],
  },
};
