// Confronto con la lingua dello studente ed errori tipici della lezione nuova «Sapere o conoscere?» (A2), 2026-12-04.
// Stesso formato di confronti-lingua.mjs ed errori-lingua.mjs, che li aggiungono a NOTES ed ERRORS; li inserisce
// scripts/add-language-notes.mjs.
//
// Le trappole per lingua: inglese un solo «know» e «can» per tre verbi; spagnolo la «a» personale e «saber a»;
// portoghese «eu sei» senza pronome e «fiquei sabendo»; francese «je sais» senza pronome e «j’ai appris»; tedesco
// «können» → sapere e «kennenlernen» → ho conosciuto; ceco e polacco «umět / umieć» → sapere e il perfettivo →
// passato prossimo; turco «bilmek» per i luoghi e «-ebilmek» per le capacità; giapponese 「知っている」 per tutto e
// 「泳げる」 → so nuotare.

const i = (s) => `<span lang="it">${s}</span>`;
const b = (s) => `<strong lang="it">${s}</strong>`;

const SC = 'grammatica/a2/sapere-o-conoscere.html';

export const NOTES_SAPERE_CONOSCERE = {
  [SC]: {
    after: 'regola',
    it: {
      h2: 'Sapere e conoscere: il confronto con l’inglese',
      intro: `In inglese c’è un verbo solo, <em lang="en">to know</em>, e per le capacità si usa <em lang="en">can</em>. In italiano bisogna scegliere ogni volta.`,
      th: ['Inglese', 'Italiano'],
      rows: [
        ['I know Marco.', 'Conosco Marco.'],
        ['I know where he lives.', 'So dove abita.'],
        ['I can swim.', 'So nuotare.'],
        ['I know.', 'Lo so.'],
        ['I met her yesterday.', 'L’ho conosciuta ieri.'],
      ],
      points: [
        `<em lang="en">Know</em> + persona o luogo → ${b('conoscere')}; + frase o informazione → ${b('sapere')}`,
        `<em lang="en">Can</em> per una cosa imparata → ${b('sapere')}, non ${i('potere')}`,
        `<em lang="en">I met</em> (la prima volta) → ${b('ho conosciuto')}`,
      ],
    },
    en: {
      h2: '“To know” compared with English',
      intro: `English has one verb, “to know”, and uses “can” for skills. Italian makes you choose every time.`,
      th: ['English', 'Italian'],
      rows: [
        ['I know Marco.', 'Conosco Marco.'],
        ['I know where he lives.', 'So dove abita.'],
        ['I can swim.', 'So nuotare.'],
        ['I know.', 'Lo so.'],
        ['I met her yesterday.', 'L’ho conosciuta ieri.'],
      ],
      points: [
        `“Know” + a person or place → ${b('conoscere')}; + a fact or a clause → ${b('sapere')}`,
        `“Can” for something you’ve learned → ${b('sapere')}, not ${i('potere')}`,
        `“I met” (for the first time) → ${b('ho conosciuto')}`,
      ],
    },
    es: {
      h2: 'Sapere y conoscere comparados con el español',
      intro: `Aquí el español lo hace casi todo: saber → ${i('sapere')}, conocer → ${i('conoscere')}, con los mismos usos. Solo cambian unos detalles.`,
      th: ['Español', 'Italiano'],
      rows: [
        ['Conozco a Marco.', 'Conosco Marco.'],
        ['Sé nadar.', 'So nuotare.'],
        ['Sabe a limón.', 'Sa di limone.'],
        ['Me enteré ayer.', 'L’ho saputo ieri.'],
        ['Avísame.', 'Fammi sapere.'],
      ],
      points: [
        `Sin «a» personal: ${b('conosco Marco')}`,
        `«Saber a» → ${b('sapere di')}`,
        `«Sé» → ${b('so')}, «sabemos» → ${b('sappiamo')}`,
      ],
    },
    pt: {
      h2: 'Sapere e conoscere comparados com o português',
      intro: `O português faz quase tudo: saber → ${i('sapere')}, conhecer → ${i('conoscere')}, com os mesmos usos. Só mudam alguns detalhes.`,
      th: ['Português', 'Italiano'],
      rows: [
        ['Eu sei.', 'Lo so.'],
        ['Sei nadar.', 'So nuotare.'],
        ['Tem gosto de limão.', 'Sa di limone.'],
        ['Fiquei sabendo ontem.', 'L’ho saputo ieri.'],
        ['Me avisa.', 'Fammi sapere.'],
      ],
      points: [
        `«Eu sei» sozinho → ${b('lo so')}, com o pronome`,
        `«Fiquei sabendo» → ${b('ho saputo')}`,
        `«Sei» → ${b('so')}: em italiano ${i('sei')} quer dizer «você é»`,
      ],
    },
    fr: {
      h2: 'Sapere et conoscere comparés au français',
      intro: `Le français fait presque tout : savoir → ${i('sapere')}, connaître → ${i('conoscere')}, avec les mêmes emplois. Seuls quelques détails changent.`,
      th: ['Français', 'Italien'],
      rows: [
        ['Je sais.', 'Lo so.'],
        ['Je sais nager.', 'So nuotare.'],
        ['J’ai appris la nouvelle hier.', 'Ho saputo la notizia ieri.'],
        ['J’ai rencontré Luca.', 'Ho conosciuto Luca.'],
        ['Tiens-moi au courant.', 'Fammi sapere.'],
      ],
      points: [
        `« Je sais » tout court → ${b('lo so')}`,
        `« J’ai appris » (une nouvelle) → ${b('ho saputo')}`,
        `« J’ai rencontré » (la première fois) → ${b('ho conosciuto')}`,
      ],
    },
    cs: {
      h2: 'Sapere a conoscere ve srovnání s češtinou',
      intro: `Čeština má tři slovesa, italština dvě: ${i('sapere')} pokrývá vědět i umět, ${i('conoscere')} odpovídá slovesu znát.`,
      th: ['Česky', 'Italsky'],
      rows: [
        ['Vím, kde bydlí.', 'So dove abita.'],
        ['Umím plavat.', 'So nuotare.'],
        ['Znám Marka.', 'Conosco Marco.'],
        ['Vím.', 'Lo so.'],
        ['Seznámili jsme se v Praze.', 'Ci siamo conosciuti a Praga.'],
      ],
      points: [
        `Umět → ${b('sapere')}, ne ${i('potere')}`,
        `„Vím.“ → ${b('lo so')}, se zájmenem`,
        `Seznámit se → ${b('conoscersi')}`,
      ],
    },
    pl: {
      h2: 'Sapere i conoscere w porównaniu z polskim',
      intro: `Polski ma trzy czasowniki, włoski dwa: ${i('sapere')} obejmuje wiedzieć i umieć, ${i('conoscere')} odpowiada czasownikowi znać.`,
      th: ['Polski', 'Włoski'],
      rows: [
        ['Wiem, gdzie mieszka.', 'So dove abita.'],
        ['Umiem pływać.', 'So nuotare.'],
        ['Znam Marka.', 'Conosco Marco.'],
        ['Wiem.', 'Lo so.'],
        ['Poznaliśmy się w Krakowie.', 'Ci siamo conosciuti a Cracovia.'],
      ],
      points: [
        `Umieć → ${b('sapere')}, nie ${i('potere')}`,
        `„Wiem.” → ${b('lo so')}, z zaimkiem`,
        `Poznać (kogoś) → ${b('ho conosciuto')}`,
      ],
    },
    tr: {
      h2: 'Sapere ve conoscere: Türkçeyle karşılaştırma',
      intro: `Türkçede “bilmek” hem bilgi hem yerler için, “tanımak” insanlar için kullanılır. İtalyancada sınır farklıdır: yerler de ${i('conoscere')} ile söylenir.`,
      th: ['Türkçe', 'İtalyanca'],
      rows: [
        ['Marco’yu tanıyorum.', 'Conosco Marco.'],
        ['Roma’yı iyi biliyorum.', 'Conosco bene Roma.'],
        ['Nerede oturduğunu biliyorum.', 'So dove abita.'],
        ['Yüzmeyi biliyorum. / Yüzebilirim.', 'So nuotare.'],
        ['Biliyorum.', 'Lo so.'],
      ],
      points: [
        `Tanımak → ${b('conoscere')}; bir yer de ${b('conoscere')}`,
        `Öğrenilmiş beceri → ${b('sapere')} + mastar`,
        `Tanışmak → ${b('conoscersi')}`,
      ],
    },
    de: {
      h2: 'Sapere und conoscere im Vergleich zum Deutschen',
      intro: `Wissen → ${i('sapere')}, kennen → ${i('conoscere')}: das passt. Der Unterschied liegt bei „können“ und „kennenlernen“.`,
      th: ['Deutsch', 'Italienisch'],
      rows: [
        ['Ich kann schwimmen.', 'So nuotare.'],
        ['Ich weiß.', 'Lo so.'],
        ['Ich habe Luca kennengelernt.', 'Ho conosciuto Luca.'],
        ['Ich habe es gestern erfahren.', 'L’ho saputo ieri.'],
        ['Sag mir Bescheid.', 'Fammi sapere.'],
      ],
      points: [
        `„Können“ (gelernt) → ${b('sapere')}, nicht ${i('potere')}`,
        `„Ich weiß.“ → ${b('lo so')}`,
        `„Kennenlernen“ → ${b('conoscere')} im passato prossimo`,
      ],
    },
    ja: {
      h2: 'sapere と conoscere：日本語との比較',
      intro: `日本語では「知っている」ひとつですが、イタリア語では毎回選ぶ必要があります。「〜できる」にも ${i('sapere')} を使うことがあります。`,
      th: ['日本語', 'イタリア語'],
      rows: [
        ['マルコを知っています。', 'Conosco Marco.'],
        ['彼がどこに住んでいるか知っています。', 'So dove abita.'],
        ['泳げます。', 'So nuotare.'],
        ['知ってる。', 'Lo so.'],
        ['昨日、彼女と知り合いました。', 'L’ho conosciuta ieri.'],
      ],
      points: [
        `人・場所を知っている → ${b('conoscere')}、情報を知っている → ${b('sapere')}`,
        `習って「できる」→ ${b('sapere')}＋不定詞`,
        `「知り合う」→ ${b('conoscersi')}、「知り合った」→ ${b('ho conosciuto')}`,
      ],
    },
  },
};

export const ERRORS_SAPERE_CONOSCERE = {
  [SC]: {
    it: [
      ['Conosco che hai ragione.', 'So che hai ragione.', `<em lang="en">I know that…</em>: prima di ${i('che')} sempre ${b('sapere')}.`],
      ['Sai mio fratello?', 'Conosci mio fratello?', `<em lang="en">Do you know my brother?</em>: una persona → ${b('conoscere')}.`],
      ['Posso nuotare molto bene.', 'So nuotare molto bene.', `<em lang="en">I can swim</em> (ho imparato) → ${b('so nuotare')}.`],
      ['«È tardi.» «So.»', '«È tardi.» «Lo so.»', `<em lang="en">I know.</em> → ${b('lo so')}, con il pronome.`],
      ['Ho saputo Luca ieri.', 'Ho conosciuto Luca ieri.', `<em lang="en">I met Luca</em> → ${b('ho conosciuto')}.`],
    ],
    en: [
      ['Conosco che hai ragione.', 'So che hai ragione.', `“I know that…”: before ${i('che')} always ${b('sapere')}.`],
      ['Sai mio fratello?', 'Conosci mio fratello?', `“Do you know my brother?”: a person → ${b('conoscere')}.`],
      ['Posso nuotare molto bene.', 'So nuotare molto bene.', `“I can swim” (I’ve learned) → ${b('so nuotare')}.`],
      ['«È tardi.» «So.»', '«È tardi.» «Lo so.»', `“I know.” → ${b('lo so')}, with the pronoun.`],
      ['Ho saputo Luca ieri.', 'Ho conosciuto Luca ieri.', `“I met Luca” → ${b('ho conosciuto')}.`],
    ],
    es: [
      ['Conosco a Marco.', 'Conosco Marco.', `En italiano no hay «a» personal: ${b('conosco Marco')}.`],
      ['Questa torta sa a limone.', 'Questa torta sa di limone.', `«Sabe a limón» → ${b('sa di limone')}.`],
      ['Io se nuotare.', 'Io so nuotare.', `«Sé» → ${b('so')}; ${i('se')} quiere decir «si».`],
      ['Sabiamo la risposta.', 'Sappiamo la risposta.', `«Sabemos» → ${b('sappiamo')}, con doble p.`],
      ['Conosco che hai ragione.', 'So che hai ragione.', `Como en español: «sé que…» → ${b('so che')}.`],
    ],
    pt: [
      ['«È tardi.» «So.»', '«È tardi.» «Lo so.»', `«Eu sei.» → ${b('lo so')}, com o pronome.`],
      ['Io sei nuotare.', 'Io so nuotare.', `«Sei nadar» → ${b('so nuotare')}; ${i('sei')} quer dizer «você é».`],
      ['Sono rimasto sapendo ieri.', 'L’ho saputo ieri.', `«Fiquei sabendo» → ${b('ho saputo')}.`],
      ['Questa torta ha gusto di limone.', 'Questa torta sa di limone.', `«Tem gosto de limão» → ${b('sa di limone')}.`],
      ['Sabiamo la risposta.', 'Sappiamo la risposta.', `«Sabemos» → ${b('sappiamo')}, com dois p.`],
    ],
    fr: [
      ['«È tardi.» «So.»', '«È tardi.» «Lo so.»', `« Je sais. » → ${b('lo so')}, avec le pronom.`],
      ['Ho appreso la notizia ieri.', 'Ho saputo la notizia ieri.', `« J’ai appris (une nouvelle) » → ${b('ho saputo')}.`],
      ['Ho incontrato Luca per la prima volta.', 'Ho conosciuto Luca.', `« Faire la connaissance » → ${b('conoscere')} au passato prossimo.`],
      ['Questa torta ha il gusto di limone.', 'Questa torta sa di limone.', `« Avoir un goût de » → ${b('sapere di')}.`],
      ['Conosco che hai ragione.', 'So che hai ragione.', `Comme en français : « je sais que… » → ${b('so che')}.`],
    ],
    cs: [
      ['Posso nuotare.', 'So nuotare.', `„Umím plavat“ → ${b('so nuotare')}.`],
      ['«È tardi.» «So.»', '«È tardi.» «Lo so.»', `„Vím.“ → ${b('lo so')}, se zájmenem.`],
      ['Posso l’inglese.', 'So l’inglese. · Parlo inglese.', `„Umím anglicky“ → ${b('so l’inglese')}.`],
      ['Ci siamo saputi a Praga.', 'Ci siamo conosciuti a Praga.', `„Seznámili jsme se“ → ${b('ci siamo conosciuti')}.`],
      ['Sapevo ieri che ti sposi.', 'Ho saputo ieri che ti sposi.', `„Dozvěděl jsem se“ → ${b('ho saputo')}.`],
    ],
    pl: [
      ['Posso nuotare.', 'So nuotare.', `„Umiem pływać” → ${b('so nuotare')}.`],
      ['«È tardi.» «So.»', '«È tardi.» «Lo so.»', `„Wiem.” → ${b('lo so')}, z zaimkiem.`],
      ['Posso l’inglese.', 'So l’inglese. · Parlo inglese.', `„Umiem po angielsku” → ${b('so l’inglese')}.`],
      ['Ci siamo saputi a Cracovia.', 'Ci siamo conosciuti a Cracovia.', `„Poznaliśmy się” → ${b('ci siamo conosciuti')}.`],
      ['Sapevo ieri che ti sposi.', 'Ho saputo ieri che ti sposi.', `„Dowiedziałem się” → ${b('ho saputo')}.`],
    ],
    tr: [
      ['So bene Roma.', 'Conosco bene Roma.', `“Roma’yı iyi biliyorum”: bir yer → ${b('conoscere')}.`],
      ['Sai mio fratello?', 'Conosci mio fratello?', `“Kardeşimi tanıyor musun?” → ${b('conoscere')}.`],
      ['Posso nuotare molto bene.', 'So nuotare molto bene.', `“Yüzmeyi biliyorum” (öğrendim) → ${b('so nuotare')}.`],
      ['«È tardi.» «So.»', '«È tardi.» «Lo so.»', `“Biliyorum.” → ${b('lo so')}, zamirle.`],
      ['Conosco che hai ragione.', 'So che hai ragione.', `“Haklı olduğunu biliyorum”: ${i('che')} öncesinde ${b('sapere')}.`],
    ],
    de: [
      ['Posso nuotare molto bene.', 'So nuotare molto bene.', `„Ich kann gut schwimmen“ (gelernt) → ${b('so nuotare')}.`],
      ['«È tardi.» «So.»', '«È tardi.» «Lo so.»', `„Ich weiß.“ → ${b('lo so')}, mit Pronomen.`],
      ['Posso l’italiano.', 'So l’italiano. · Parlo italiano.', `„Ich kann Italienisch“ → ${b('so l’italiano')}.`],
      ['Ho conosciuto la notizia ieri.', 'Ho saputo la notizia ieri.', `„Ich habe es erfahren“ → ${b('ho saputo')}.`],
      ['Ho imparato a conoscere Luca.', 'Ho conosciuto Luca.', `„Ich habe Luca kennengelernt“ → ${b('ho conosciuto Luca')}.`],
    ],
    ja: [
      ['So Marco.', 'Conosco Marco.', `「マルコを知っている」：人 → ${b('conoscere')}。`],
      ['Conosco che hai ragione.', 'So che hai ragione.', `「〜ということを知っている」：${i('che')} の前は ${b('sapere')}。`],
      ['Posso nuotare molto bene.', 'So nuotare molto bene.', `「上手に泳げる」（習った）→ ${b('so nuotare')}。`],
      ['«È tardi.» «So.»', '«È tardi.» «Lo so.»', `「知ってる」→ ${b('lo so')}。代名詞が必要です。`],
      ['Ho saputo Luca ieri.', 'Ho conosciuto Luca ieri.', `「ルカと知り合った」→ ${b('ho conosciuto')}。`],
    ],
  },
};
