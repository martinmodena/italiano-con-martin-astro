// Stringhe di pagina della lezione «Al bar e al ristorante» (2026-12-08), kind 'words'.
//
// `note` non e' tradotta: e' scritta per chi parla ciascuna lingua (Martin, 2026-10-29). Il punto comune:
// come si ordina (vorrei, per me, prendo), un caffè e' un espresso, al bancone costa meno che al tavolo,
// l'ordine del pasto (antipasto, primo, secondo con il contorno a parte, dolce), il coperto, l'acqua
// naturale o frizzante, «il conto, per favore». Poi le trappole della lingua dello studente: latte = milk,
// entrée = antipasto per i francesi, Eis / glace / lód = ghiaccio e gelato, Menü tedesco = menu fisso,
// cubierto / coperto, vaso / bicchiere, お通し come il coperto...
//
// REGOLE_LINGUE.md: le parole italiane nei testi tradotti stanno in <em lang="it">; nelle meta
// description, che sono testo puro, gli esempi sono tradotti.

import { barVocabulary } from './bar-vocabulary.mjs';

const N = barVocabulary.length;
const it = (s) => `<em lang="it">${s}</em>`;

export const barPages = {
  it: {
    dir: 'vocabolario',
    slug: 'bar-ristorante',
    name: 'Al bar e al ristorante',
    title: 'Al bar e al ristorante: vocabolario italiano | Italiano con Martin',
    description: `Impara ${N} parole per il bar e il ristorante in italiano — il bancone, il macchiato, la spremuta, il tramezzino, il menù, il coperto, l’antipasto, il primo, il secondo, il contorno, il dolce… — con foto, tre frasi d’esempio, pronuncia ed esercizi.`,
    heroAlt: 'Una tazzina di caffè su un tavolino all’aperto, con le colline sullo sfondo',
    cardText: `${N} parole per ordinare al bar e mangiare al ristorante: dal bancone al dolce.`,
    note: {
      title: 'Come si ordina',
      body: 'Al bar e al ristorante si ordina con <em>vorrei</em>, <em>per me</em> o <em>prendo</em>: <em>per me un macchiato</em>, <em>prendo il risotto</em>. <em>Un caffè</em> è sempre un espresso, piccolo e forte; e al <em>bancone</em> costa meno che al <em>tavolino</em>. In molti bar prima si paga alla cassa e poi si dà lo scontrino al barista. Il pasto italiano ha un ordine: <em>l’antipasto</em>, <em>il primo</em> (pasta, riso o minestra), <em>il secondo</em> con <em>il contorno</em>, che si ordina a parte, e infine <em>il dolce</em> e il caffè. Non è obbligatorio prendere tutto. L’acqua si sceglie: <em>naturale o frizzante?</em> Nel conto c’è spesso <em>il coperto</em>, il prezzo del pane e del tavolo apparecchiato. Alla fine si chiede: <em>il conto, per favore</em>. E prima di mangiare: <em>Buon appetito!</em>',
    },
  },
  en: {
    dir: 'en/vocabulary',
    slug: 'italian-cafe-and-restaurant-vocabulary',
    name: 'At the café and the restaurant',
    title: 'At the café and the restaurant | Italian vocabulary | Italiano con Martin',
    description: `Learn ${N} Italian words for the café and the restaurant — the counter, the macchiato, the fresh juice, the tramezzino, the menu, the cover charge, the starter, the first course, the main course, the side dish, the dessert… — with photos, three example sentences, pronunciation and exercises.`,
    heroAlt: 'A small cup of espresso on an outdoor café table, with hills in the background',
    cardText: `${N} words to order at the café and eat at the restaurant: from the counter to dessert.`,
    note: {
      title: `Don’t order a “latte”: ${it('latte')} is milk`,
      body: `In Italy, ${it('un latte')} is just a glass of milk: ask for ${it('un caffè latte')} or ${it('un cappuccino')}. ${it('Un caffè')} is always an espresso, and it is cheaper at the ${it('bancone')} (the counter) than at a ${it('tavolino')}. “Can I get…?” sounds odd in Italian: say ${it('vorrei…')}, ${it('per me…')} or ${it('prendo…')}. The Italian meal has courses: ${it('l’antipasto')} (the starter; careful, an American “entrée” is a main course), ${it('il primo')} (pasta, risotto or soup), ${it('il secondo')} (the main course) with ${it('il contorno')} (the side dish), ordered separately, then ${it('il dolce')}. You don’t have to order them all. Water is not free tap water: the waiter asks ${it('naturale o frizzante?')} (still or sparkling?). On the bill you often find ${it('il coperto')}, a small charge for bread and the table; a tip is not expected. To ask for the bill: ${it('il conto, per favore')}. And before eating: ${it('Buon appetito!')}`,
    },
  },
  es: {
    dir: 'es/vocabulario',
    slug: 'vocabulario-del-bar-y-el-restaurante-en-italiano',
    name: 'En el bar y el restaurante',
    title: 'En el bar y el restaurante | vocabulario italiano | Italiano con Martin',
    description: `Aprende ${N} palabras italianas para el bar y el restaurante — la barra, el cortado, el zumo natural, el sándwich, la carta, el servicio de mesa, el entrante, el primero, el segundo, la guarnición, el postre… — con fotos, tres frases de ejemplo, pronunciación y ejercicios.`,
    heroAlt: 'Una taza de café en una mesita al aire libre, con colinas al fondo',
    cardText: `${N} palabras para pedir en el bar y comer en el restaurante: de la barra al postre.`,
    note: {
      title: `El ${it('coperto')} no son los cubiertos`,
      body: `Cuidado con los falsos amigos de la mesa. Los cubiertos son ${it('le posate')}; ${it('il coperto')} es lo que se paga por el pan y la mesa puesta, y aparece en la cuenta. El vaso es ${it('il bicchiere')}: ${it('il vaso')} es un jarrón. La copa de vino es ${it('il calice')}; ${it('la coppa')} es la de helado o un trofeo. El cortado se llama ${it('macchiato')} y el zumo natural ${it('spremuta')}. «Pedir» en el bar no es ${it('chiedere')}: se dice ${it('vorrei')}, ${it('per me')} o ${it('prendo')} (${it('per me un macchiato')}). ${it('Un caffè')} es siempre un expreso, y en el ${it('bancone')} (la barra) cuesta menos que en la mesa. El orden de la comida se parece al español: ${it('l’antipasto')} (el entrante), ${it('il primo')} (pasta, arroz o sopa), ${it('il secondo')} y ${it('il dolce')} (el postre); pero ${it('il contorno')}, la guarnición, se pide aparte. El agua: ${it('naturale o frizzante?')} Para pagar: ${it('il conto, per favore')}, y la propina es ${it('la mancia')}.`,
    },
  },
  fr: {
    dir: 'fr/vocabulaire',
    slug: 'vocabulaire-du-cafe-et-du-restaurant-en-italien',
    name: 'Au café et au restaurant',
    title: 'Au café et au restaurant | vocabulaire italien | Italiano con Martin',
    description: `Apprenez ${N} mots italiens pour le café et le restaurant — le comptoir, le café noisette, le jus pressé, le sandwich triangle, la carte, le couvert, l’entrée, le premier plat, le plat principal, l’accompagnement, le dessert… — avec des photos, trois exemples de phrases, la prononciation et des exercices.`,
    heroAlt: 'Une tasse de café sur une petite table en terrasse, avec des collines au fond',
    cardText: `${N} mots pour commander au café et manger au restaurant : du comptoir au dessert.`,
    note: {
      title: `L’entrée, c’est ${it('l’antipasto')}, pas ${it('il primo')}`,
      body: `Le repas italien a une étape de plus que le repas français. ${it('L’antipasto')} correspond à votre entrée ; ${it('il primo')} est le plat de pâtes, de riz ou la soupe ; ${it('il secondo')} est le plat principal, et ${it('il contorno')} (l’accompagnement) se commande à part ; enfin ${it('il dolce')}, le dessert. Attention aux glaçons : ${it('il ghiaccio')} est la glace qui refroidit, ${it('il gelato')} celle qu’on mange. La carte du restaurant se dit ${it('il menù')}, et le café noisette ${it('il macchiato')}. Comme en France, ${it('un caffè')} est un expresso, moins cher au ${it('bancone')} (le comptoir) qu’au ${it('tavolino')}. Pour commander : ${it('vorrei')}, ${it('per me')} ou ${it('prendo')}. ${it('Il coperto')} existe aussi : c’est le prix du pain et de la table, écrit sur l’addition, qui se dit ${it('il conto')}. L’eau : ${it('naturale o frizzante?')} Et avant de manger : ${it('Buon appetito!')}`,
    },
  },
  cs: {
    dir: 'cs/slovni-zasoba',
    slug: 'italska-slovni-zasoba-kavarna-a-restaurace',
    name: 'V kavárně a v restauraci',
    title: 'V kavárně a v restauraci | italská slovní zásoba | Italiano con Martin',
    description: `Naučte se ${N} italských slov pro kavárnu a restauraci — bar, macchiato, čerstvý džus, tramezzino, jídelní lístek, couvert, předkrm, první chod, hlavní chod, příloha, dezert… — s fotografiemi, třemi příkladovými větami, výslovností a cvičeními.`,
    heroAlt: 'Šálek kávy na stolku venku, v pozadí kopce',
    cardText: `${N} slov, jak si objednat v kavárně a najíst se v restauraci: od baru po dezert.`,
    note: {
      title: `Příloha se objednává zvlášť: ${it('il contorno')}`,
      body: `Italský oběd má víc chodů než český. ${it('L’antipasto')} je předkrm; ${it('il primo')} je první chod, ale není to polévka jako u nás: většinou těstoviny nebo rizoto. ${it('Il secondo')} je hlavní chod, a pozor, často je to jen maso nebo ryba bez ničeho: přílohu, ${it('il contorno')}, si objednáte zvlášť. Nakonec ${it('il dolce')}, dezert, a káva. Nemusíte si dát všechno. Místo „dám si…“ se říká ${it('prendo…')}, ${it('per me…')} nebo zdvořile ${it('vorrei…')}. ${it('Un caffè')} je vždy malé espresso a u ${it('bancone')} (u baru) stojí méně než u stolku. Voda není zdarma z kohoutku: číšník se zeptá ${it('naturale o frizzante?')} (neperlivá, nebo perlivá?). V účtu (${it('il conto')}) bývá ${it('il coperto')}, poplatek za chléb a prostřený stůl; spropitné, ${it('la mancia')}, se nečeká. A před jídlem: ${it('Buon appetito!')}`,
    },
  },
  pl: {
    dir: 'pl/slownictwo',
    slug: 'wloskie-slownictwo-kawiarnia-i-restauracja',
    name: 'W kawiarni i w restauracji',
    title: 'W kawiarni i w restauracji | włoskie słownictwo | Italiano con Martin',
    description: `Poznaj ${N} włoskich słów do kawiarni i restauracji — bar, macchiato, świeży sok, tramezzino, karta dań, opłata za nakrycie, przystawka, pierwsze danie, drugie danie, dodatki, deser… — ze zdjęciami, trzema przykładowymi zdaniami, wymową i ćwiczeniami.`,
    heroAlt: 'Filiżanka kawy na stoliku na zewnątrz, w tle wzgórza',
    cardText: `${N} słów, żeby zamówić w kawiarni i zjeść w restauracji: od baru do deseru.`,
    note: {
      title: `${it('Il primo')} to nie zupa`,
      body: `Po polsku też jest pierwsze i drugie danie, ale we Włoszech ${it('il primo')} to zwykle makaron albo risotto, a nie zupa. ${it('Il secondo')} to danie główne, często samo, bez dodatków: ziemniaki czy warzywa, czyli ${it('il contorno')}, zamawia się osobno. Przed nimi jest ${it('l’antipasto')} (przystawka), a na koniec ${it('il dolce')} (deser) i kawa. Nie trzeba brać wszystkiego. Zamiast „poproszę…” mówi się ${it('vorrei…')}, ${it('per me…')} albo ${it('prendo…')}. ${it('Un caffè')} to zawsze małe espresso, tańsze przy ${it('bancone')} (przy barze) niż przy stoliku. Uwaga: ${it('il ghiaccio')} to lód do napojów, a lody to ${it('il gelato')}. Woda nie jest za darmo: kelner pyta ${it('naturale o frizzante?')} Na rachunku (${it('il conto')}) często jest ${it('il coperto')}, opłata za chleb i nakrycie; napiwek, ${it('la mancia')}, nie jest obowiązkowy. I przed jedzeniem: ${it('Buon appetito!')}`,
    },
  },
  tr: {
    dir: 'tr/kelime-bilgisi',
    slug: 'italyanca-kafe-ve-restoran-kelimeleri',
    name: 'Kafede ve restoranda',
    title: 'Kafede ve restoranda | İtalyanca kelimeler | Italiano con Martin',
    description: `Kafe ve restoran için ${N} İtalyanca kelime öğrenin — bar tezgâhı, macchiato, taze sıkılmış meyve suyu, tramezzino, menü, kuver, başlangıç, ilk yemek, ana yemek, garnitür, tatlı… — fotoğraflar, üç örnek cümle, telaffuz ve alıştırmalarla.`,
    heroAlt: 'Arkada tepelerle, açık havada küçük bir masada bir fincan kahve',
    cardText: `Kafede sipariş vermek ve restoranda yemek için ${N} kelime: tezgâhtan tatlıya.`,
    note: {
      title: `Kahve küçüktür, garnitür ayrıdır`,
      body: `İtalya’da ${it('un caffè')} her zaman küçük ve sert bir espressodur; ${it('bancone')}’da (tezgâhta) ayakta içmek masada oturmaktan daha ucuzdur. Sipariş verirken ${it('vorrei…')} (…istiyorum), ${it('per me…')} (bana…) ya da ${it('prendo…')} (…alıyorum) denir. İtalyan yemeğinin bir sırası vardır: ${it('l’antipasto')} (başlangıç, mezeye benzer), ${it('il primo')} (makarna, risotto ya da çorba), ${it('il secondo')} (ana yemek) ve ayrıca sipariş edilen ${it('il contorno')} (garnitür), sonunda ${it('il dolce')} (tatlı) ve kahve. Hepsini almak zorunlu değil. Türkiye’deki gibi hesapta ${it('il coperto')}, yani kuver ücreti olabilir. Su bedava gelmez; garson sorar: ${it('naturale o frizzante?')} (sade mi, maden suyu mu?). Hesabı istemek için: ${it('il conto, per favore')}. Bahşiş, ${it('la mancia')}, zorunlu değildir. Yemekten önce “afiyet olsun” yerine: ${it('Buon appetito!')}`,
    },
  },
  de: {
    dir: 'de/wortschatz',
    slug: 'italienischer-wortschatz-bar-und-restaurant',
    name: 'In der Bar und im Restaurant',
    title: 'In der Bar und im Restaurant | italienischer Wortschatz | Italiano con Martin',
    description: `Lerne ${N} italienische Wörter für Bar und Restaurant — die Theke, der Macchiato, der frisch gepresste Saft, das Tramezzino, die Speisekarte, das Gedeck, die Vorspeise, der erste Gang, das Hauptgericht, die Beilage, die Nachspeise… — mit Fotos, drei Beispielsätzen, Aussprache und Übungen.`,
    heroAlt: 'Eine Tasse Espresso auf einem kleinen Tisch im Freien, im Hintergrund Hügel',
    cardText: `${N} Wörter, um in der Bar zu bestellen und im Restaurant zu essen: von der Theke bis zur Nachspeise.`,
    note: {
      title: `Eis ist nicht gleich Eis`,
      body: `Das deutsche „Eis“ sind im Italienischen zwei Wörter: ${it('il ghiaccio')} kommt ins Getränk, ${it('il gelato')} isst man. Ein ${it('macchiato')} ist in Italien kein großes Glas Milch („Latte macchiato“), sondern ein Espresso mit etwas Milch; und ${it('un latte')} ist einfach Milch. ${it('Un caffè')} ist immer ein Espresso, am ${it('bancone')} (an der Theke) billiger als am Tisch. Die Speisekarte heißt ${it('il menù')}; ein festes Menü ist ${it('il menù fisso')}. Bestellt wird mit ${it('vorrei…')}, ${it('per me…')} oder ${it('prendo…')} statt „ich bekomme“. Die Reihenfolge: ${it('l’antipasto')} (Vorspeise), ${it('il primo')} (Pasta, Risotto oder Suppe), ${it('il secondo')} (Hauptgericht), dazu die Beilage, ${it('il contorno')}, die man extra bestellt, und ${it('il dolce')}. Man muss nicht alles nehmen. Wasser: ${it('naturale o frizzante?')} Auf der Rechnung, ${it('il conto')}, steht oft ${it('il coperto')}, wie das Gedeck; Trinkgeld, ${it('la mancia')}, wird nicht erwartet. Und vor dem Essen: ${it('Buon appetito!')}`,
    },
  },
  ja: {
    dir: 'ja/goi',
    slug: 'italian-cafe-and-restaurant-vocabulary',
    name: 'バールとレストラン',
    title: 'バールとレストラン | イタリア語の語彙 | Italiano con Martin',
    description: `カウンター、マキアート、搾りたてのジュース、トラメッズィーノ、メニュー、席料、前菜、プリモ、セコンド、付け合わせ、デザートなど、バールとレストランのイタリア語の単語 ${N} 語を、写真、例文 3 つ、発音、練習問題で学べます。`,
    heroAlt: '丘を背に、屋外の小さなテーブルに置かれたエスプレッソのカップ',
    cardText: `バールで注文し、レストランで食事をするための単語 ${N} 語：カウンターからデザートまで。`,
    note: {
      title: `${it('il coperto')} は「お通し代」のようなもの`,
      body: `イタリアのバールでは、${it('un caffè')} といえば小さくて濃いエスプレッソのことです。${it('bancone')}（カウンター）で立って飲むほうが、${it('tavolino')}（テーブル）より安くなります。注文は ${it('vorrei…')}（…をお願いします）、${it('per me…')}（私は…）、${it('prendo…')}（…にします）で。食事には順番があります：${it('l’antipasto')}（前菜）、${it('il primo')}（パスタ、リゾット、スープ）、${it('il secondo')}（メイン）、別に頼む ${it('il contorno')}（付け合わせ）、最後に ${it('il dolce')}（デザート）とコーヒー。全部頼む必要はありません。水は無料では出てこないので、${it('naturale o frizzante?')}（炭酸なし？炭酸入り？）と聞かれます。会計（${it('il conto')}）には、日本のお通し代のような ${it('il coperto')}（パンとテーブルの料金）が入っていることがあります。チップ（${it('la mancia')}）は義務ではありません。食べる前の「いただきます」にあたるのは ${it('Buon appetito!')} です。`,
    },
  },
};
