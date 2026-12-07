// Le parole della lezione di vocabolario «Al bar e al ristorante» (2026-12-08).
//
// Scelta da Martin il 2026-12-08 fra le schede proposte («Bar e ristorante»). Tre gruppi: al bar (12: il
// bancone, lo sgabello, il macchiato, la spremuta, il tramezzino, la bustina di zucchero, il ghiaccio...), al
// ristorante (11: la pizzeria, la trattoria, il menù, la tovaglia, il coperto, il calice, la caraffa, la
// saliera...) e il pasto (5: l'antipasto, il primo, il secondo, il contorno, il dolce). Le parole gia' nella
// citta' (il bar, il ristorante, la gelateria), nei mestieri (il cameriere, il barista, il cuoco, il pizzaiolo),
// negli acquisti (il conto, la mancia, lo scontrino), nel cibo (il caffè, il cappuccino, il cornetto, il vino,
// l'acqua...), nella cucina (il piatto, il bicchiere, la tazza, le posate) e nel tempo libero (l'aperitivo)
// non si ripetono.
//
// Struttura di ogni voce: come leisure-vocabulary.mjs. `alt` e' la stringa «(ignorato)|en|es|fr|cs|pl|tr|de|ja».
//
// Foto REALISTICHE con bytedance-seed/seedream-5-0-flash (0,018 $ l'una: gpt-image-1-mini su OpenRouter da'
// 404 dal dicembre 2026), `generate-animal-images.mjs --set bar --model bytedance-seed/seedream-5-0-flash`
// (BAR_STYLE): oggetti ritagliati sul bianco, luoghi come foto rotonde, niente scritte, niente marchi, piatti
// e tazze colorati (mai bianco su bianco), niente carne ne' pesce: il secondo sono polpette di lenticchie.

import { tr } from './traits-base.mjs';

const LANG_ORDER = ['it', 'en', 'es', 'fr', 'cs', 'pl', 'tr', 'de', 'ja'];
const ARTICLE = /^(il|lo|la|l’|i|gli|le)\s?/;

/** Le forme della scheda, con e senza articolo e apostrofo, piu' quelle in `extra` (plurali, sinonimi). */
const answersFor = (word, extra) => {
  const list = [];
  for (const full of [...word.split(' / '), ...extra]) {
    for (const form of [full, full.replace(ARTICLE, '')]) {
      list.push(form);
      if (form.includes('’')) list.push(form.replace(/’/g, ' '), form.replace(/’/g, ''), form.replace(/’/g, "'"));
      if (form.includes('ù')) list.push(form.replace(/ù/g, 'u'));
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
    image: `bar/${slug}`,
    slug,
    word,
    bare: word.split(' / ')[0].replace(ARTICLE, ''),
    examples,
    answers: answersFor(word, extra),
    subject,
    alt: Object.fromEntries(LANG_ORDER.map((lang, i) => [lang, alt[i]])),
  };
};

export const barVocabulary = [
  // --- al bar -------------------------------------------------------------------------------------
  free(
    'bancone',
    'il bancone',
    ['Al bar molti italiani bevono il caffè al bancone.', 'Il barista pulisce il bancone.', 'Al bancone il caffè costa meno che al tavolo.'],
    '|The bar counter|La barra|Le comptoir|Bar, pult|Bar, kontuar|Bar tezgâhı|Die Theke|カウンター',
    'a wooden café bar counter with a shiny chrome espresso machine and a few cups on top, seen from the customer side, no people, cropped into a perfect circle, no words, no logos',
    ['banconi', 'il banco', 'banco']
  ),
  free(
    'sgabello',
    'lo sgabello',
    ['Mi siedo sullo sgabello vicino al bancone.', 'Lo sgabello è troppo alto per il bambino.', 'Al bar ci sono quattro sgabelli rossi.'],
    '|The stool|El taburete|Le tabouret|Barová stolička|Hoker, stołek|Tabure|Der Barhocker|スツール',
    'one tall bar stool with a round red seat and black metal legs, product photo',
    ['sgabelli']
  ),
  free(
    'tavolino',
    'il tavolino',
    ['Ci sediamo a un tavolino fuori?', 'Il tavolino vicino alla finestra è libero.', 'Al tavolino il caffè costa un po’ di più.'],
    '|The small café table|La mesita|La petite table|Stolek|Stolik|Küçük masa|Das Tischchen|小さなテーブル',
    'a small round café table with a dark green metal top and two matching green metal chairs, product photo',
    ['tavolini']
  ),
  free(
    'macchiato',
    'il macchiato',
    ['Per me un macchiato, per favore.', 'Il macchiato è un caffè con un po’ di latte.', 'Preferisci il macchiato caldo o freddo?'],
    '|The macchiato (espresso with a drop of milk)|El cortado|Le café noisette|Macchiato (espresso s kapkou mléka)|Macchiato (espresso z odrobiną mleka)|Macchiato (biraz sütlü espresso)|Der Macchiato (Espresso mit etwas Milch)|マキアート（ミルクを少し入れたエスプレッソ）',
    'a small dark blue ceramic espresso cup with espresso topped by a small spot of milk foam, on a matching dark blue saucer with a teaspoon, product photo',
    ['caffè macchiato', 'macchiati']
  ),
  free(
    'spremuta',
    'la spremuta',
    ['A colazione prendo una spremuta d’arancia.', 'La spremuta è fatta con arance fresche.', 'Una spremuta senza zucchero, grazie.'],
    '|The freshly squeezed juice|El zumo natural|Le jus pressé|Čerstvě vymačkaný džus|Świeżo wyciskany sok|Taze sıkılmış meyve suyu|Der frisch gepresste Saft|搾りたてのジュース',
    'a tall glass of freshly squeezed orange juice next to two orange halves, product photo',
    ['spremute', 'spremuta d’arancia']
  ),
  free(
    'cioccolata-calda',
    'la cioccolata calda',
    ['D’inverno bevo una cioccolata calda.', 'La cioccolata calda italiana è molto densa.', 'Due cioccolate calde, per favore.'],
    '|The hot chocolate|El chocolate caliente|Le chocolat chaud|Horká čokoláda|Gorąca czekolada|Sıcak çikolata|Die heiße Schokolade|ホットチョコレート',
    'a red ceramic cup full of thick dark Italian hot chocolate on a red saucer with a teaspoon, product photo',
    ['cioccolata', 'la cioccolata', 'cioccolate calde']
  ),
  free(
    'tramezzino',
    'il tramezzino',
    ['A pranzo mangio un tramezzino al bar.', 'Il tramezzino si fa con il pane bianco morbido.', 'Ci sono tramezzini alle verdure?'],
    '|The tramezzino (triangular sandwich)|El sándwich triangular (tramezzino)|Le sandwich triangle (tramezzino)|Tramezzino (trojúhelníkový sendvič)|Tramezzino (trójkątna kanapka)|Tramezzino (üçgen sandviç)|Das Tramezzino (dreieckiges Sandwich)|トラメッズィーノ（三角サンドイッチ）',
    'two triangular soft white-bread sandwiches without crust, filled with tomato, lettuce and grilled vegetables, on a small light blue plate, product photo',
    ['tramezzini']
  ),
  free(
    'bustina-di-zucchero',
    'la bustina di zucchero',
    ['Metto una bustina di zucchero nel caffè.', 'Le bustine di zucchero sono sul bancone.', 'Ti serve un’altra bustina di zucchero?'],
    '|The sugar packet|El sobre de azúcar|Le sachet de sucre|Sáček cukru|Saszetka cukru|Şeker paketi|Das Zuckertütchen|スティックシュガー',
    'three small paper sugar packets, two brown and one yellow, plain with no print, a little sugar spilling from one torn packet, product photo',
    ['bustina', 'la bustina', 'bustine di zucchero', 'bustine']
  ),
  free(
    'cucchiaino',
    'il cucchiaino',
    ['Giro il caffè con il cucchiaino.', 'Scusi, mi porta un cucchiaino?', 'Il cucchiaino è sul piattino.'],
    '|The teaspoon|La cucharilla|La petite cuillère|Lžička|Łyżeczka|Çay kaşığı|Der Teelöffel|ティースプーン',
    'one small shiny stainless steel teaspoon lying diagonally, product photo',
    ['cucchiaini']
  ),
  free(
    'piattino',
    'il piattino',
    ['La tazzina è sul piattino.', 'Il barista mette il cornetto su un piattino.', 'Oh no, ho rotto un piattino!'],
    '|The saucer, the small plate|El platillo|La soucoupe|Podšálek, talířek|Spodek, talerzyk|Fincan tabağı|Die Untertasse|ソーサー、小皿',
    'one empty small saucer in bright yellow ceramic, seen from slightly above, product photo',
    ['piattini']
  ),
  free(
    'cannuccia',
    'la cannuccia',
    ['I bambini bevono il succo con la cannuccia.', 'Oggi molte cannucce sono di carta.', 'Vuoi la cannuccia?'],
    '|The straw|La pajita|La paille|Brčko|Słomka|Pipet|Der Strohhalm|ストロー',
    'two striped red and white paper drinking straws lying side by side, product photo',
    ['cannucce']
  ),
  free(
    'ghiaccio',
    'il ghiaccio',
    ['Un’acqua con ghiaccio, per favore.', 'D’estate metto molto ghiaccio nel tè.', 'Il ghiaccio si scioglie in fretta.'],
    '|Ice (ice cubes)|El hielo|Les glaçons|Led (kostky ledu)|Lód (kostki lodu)|Buz|Das Eis (Eiswürfel)|氷',
    'a small bright blue ceramic bowl full of clear ice cubes, a few ice cubes beside it, product photo',
    ['cubetti di ghiaccio', 'cubetto di ghiaccio', 'i cubetti di ghiaccio']
  ),
  // --- al ristorante ------------------------------------------------------------------------------
  free(
    'pizzeria',
    'la pizzeria',
    ['Stasera andiamo in pizzeria.', 'In questa pizzeria c’è il forno a legna.', 'La pizzeria sotto casa è sempre piena.'],
    '|The pizzeria|La pizzería|La pizzeria|Pizzerie|Pizzeria|Pizzacı|Die Pizzeria|ピッツェリア',
    'inside a cosy pizzeria: a domed wood-fired brick pizza oven with flames and a pizza inside, a wooden pizza peel leaning beside it, no people, cropped into a perfect circle, no words, no signs',
    ['pizzerie']
  ),
  free(
    'trattoria',
    'la trattoria',
    ['Mangiamo in una trattoria in campagna.', 'In trattoria la cucina è semplice e casalinga.', 'La trattoria è aperta solo a pranzo.'],
    '|The trattoria (simple family restaurant)|La trattoria (casa de comidas)|La trattoria (petit restaurant familial)|Trattoria (rodinná hospůdka)|Trattoria (rodzinna knajpka)|Trattoria (aile lokantası)|Die Trattoria (einfaches Gasthaus)|トラットリア（大衆食堂）',
    'the inside of a rustic family restaurant with wooden tables covered in red and white checked tablecloths, wooden chairs, warm light, no people, cropped into a perfect circle, no words, no signs, no pictures on the walls',
    ['trattorie']
  ),
  free(
    'menu',
    'il menù',
    ['Scusi, possiamo vedere il menù?', 'Il menù del giorno costa quindici euro.', 'Nel menù ci sono molti piatti vegetariani.'],
    '|The menu|La carta, el menú|La carte, le menu|Jídelní lístek|Karta dań, menu|Menü|Die Speisekarte|メニュー',
    'an open restaurant menu with a dark green cover, the pages show only simple grey lines instead of text, standing slightly open, product photo, no words, no letters',
    ['menu', 'il menu', 'la lista', 'la carta']
  ),
  free(
    'tovaglia',
    'la tovaglia',
    ['La tovaglia è a quadri bianchi e rossi.', 'Metto la tovaglia sul tavolo.', 'Hai macchiato la tovaglia di vino!'],
    '|The tablecloth|El mantel|La nappe|Ubrus|Obrus|Masa örtüsü|Die Tischdecke|テーブルクロス',
    'a neatly folded red and white checked tablecloth, product photo',
    ['tovaglie']
  ),
  free(
    'tovagliolo',
    'il tovagliolo',
    ['Mi pulisco la bocca con il tovagliolo.', 'Scusi, mi porta un tovagliolo?', 'In trattoria i tovaglioli sono di stoffa.'],
    '|The napkin|La servilleta|La serviette|Ubrousek|Serwetka|Peçete|Die Serviette|ナプキン',
    'one neatly folded light green cloth napkin, product photo',
    ['tovaglioli']
  ),
  free(
    'coperto',
    'il coperto',
    ['Nel conto c’è anche il coperto: due euro a persona.', 'Il cameriere prepara i coperti per sei persone.', 'Quanto costa il coperto?'],
    '|The cover charge, the place setting|El servicio de mesa (cubierto)|Le couvert|Couvert, poplatek za stolování|Nakrycie, opłata za nakrycie|Kuver|Das Gedeck|席料、テーブルセッティング',
    'one restaurant place setting seen from above on a wooden table: an empty dark blue plate, a fork on the left, a knife and a spoon on the right, a wine glass, a folded green napkin and a small basket with bread, cropped into a perfect circle',
    ['coperti']
  ),
  free(
    'calice',
    'il calice',
    ['Un calice di vino rosso, per favore.', 'Il cameriere versa il vino nei calici.', 'Attenta, il calice è molto delicato!'],
    '|The wine glass (stemmed glass)|La copa|Le verre à pied|Sklenka na stopce|Kieliszek|Kadeh|Das Weinglas, der Kelch|ワイングラス',
    'one stemmed wine glass half full of dark red wine, product photo',
    ['calici']
  ),
  free(
    'caraffa',
    'la caraffa',
    ['Una caraffa d’acqua, per favore.', 'Il vino della casa arriva in caraffa.', 'La caraffa è vuota: ne chiediamo un’altra?'],
    '|The carafe, the jug|La jarra|La carafe|Karafa|Karafka|Sürahi|Die Karaffe|カラフェ、水差し',
    'a glass carafe full of water with slices of lemon and green mint leaves inside, product photo',
    ['caraffe']
  ),
  free(
    'cestino-del-pane',
    'il cestino del pane',
    ['Il cameriere porta il cestino del pane.', 'Nel cestino del pane ci sono anche i grissini.', 'Ci porta un altro cestino del pane?'],
    '|The bread basket|La panera, la cesta del pan|La corbeille à pain|Košík na pečivo|Koszyk na pieczywo|Ekmek sepeti|Der Brotkorb|パンかご',
    'a small brown woven wicker basket with slices of rustic bread and a few breadsticks, product photo',
    ['cestino', 'il cestino', 'cestini del pane']
  ),
  free(
    'saliera',
    'la saliera',
    ['Mi passi la saliera, per favore?', 'La saliera è vuota.', 'Sul tavolo ci sono la saliera e l’olio.'],
    '|The salt shaker|El salero|La salière|Slánka|Solniczka|Tuzluk|Der Salzstreuer|塩入れ',
    'one small dark blue ceramic salt shaker with a shiny metal top with holes, product photo',
    ['saliere']
  ),
  free(
    'stuzzicadenti',
    'lo stuzzicadenti',
    ['Dopo pranzo il nonno usa lo stuzzicadenti.', 'Le olive sono infilzate con gli stuzzicadenti.', 'Gli stuzzicadenti sono vicino alla cassa.'],
    '|The toothpick|El palillo|Le cure-dent|Párátko|Wykałaczka|Kürdan|Der Zahnstocher|爪楊枝',
    'a small dark wooden holder full of light wooden toothpicks, a few toothpicks lying beside it, product photo',
    ['gli stuzzicadenti']
  ),
  // --- il pasto -----------------------------------------------------------------------------------
  free(
    'antipasto',
    'l’antipasto',
    ['Come antipasto prendiamo le bruschette.', 'L’antipasto arriva prima della pasta.', 'Dividiamo un antipasto in due?'],
    '|The starter, the appetizer|El entrante|L’entrée|Předkrm|Przystawka|Başlangıç, meze|Die Vorspeise|前菜',
    'an Italian starter on a terracotta-coloured plate: three slices of bruschetta with chopped tomato and basil, and a few green olives, product photo',
    ['antipasti']
  ),
  free(
    'primo',
    'il primo',
    ['Come primo prendo gli spaghetti al pomodoro.', 'Il primo di oggi è il risotto ai funghi.', 'A pranzo mangio solo un primo.'],
    '|The first course (pasta, rice or soup)|El primer plato|Le premier plat (pâtes, riz ou soupe)|První chod (těstoviny, rizoto, polévka)|Pierwsze danie (makaron, risotto, zupa)|İlk yemek (makarna, risotto, çorba)|Der erste Gang (Pasta, Risotto, Suppe)|プリモ・ピアット（パスタ、リゾット、スープ）',
    'a deep dark blue plate of spaghetti with tomato sauce and a fresh basil leaf on top, product photo',
    ['il primo piatto', 'primo piatto', 'primi']
  ),
  free(
    'secondo',
    'il secondo',
    ['Per secondo prendo le polpette di lenticchie.', 'Non ho più fame per il secondo.', 'Il secondo arriva con un contorno.'],
    '|The main course|El segundo plato|Le plat principal|Hlavní chod|Drugie danie|Ana yemek|Das Hauptgericht|セコンド・ピアット（メイン料理）',
    'a main course on a light green plate: four round lentil balls in tomato sauce with a sprig of parsley, no meat, product photo',
    ['il secondo piatto', 'secondo piatto', 'secondi']
  ),
  free(
    'contorno',
    'il contorno',
    ['Come contorno vorrei le patate al forno.', 'Il contorno si ordina a parte.', 'Le verdure grigliate sono un contorno leggero.'],
    '|The side dish|La guarnición|L’accompagnement|Příloha|Dodatek do dania|Garnitür, yan yemek|Die Beilage|付け合わせ',
    'a small bright yellow bowl of golden roast potatoes with rosemary, product photo',
    ['contorni']
  ),
  free(
    'dolce',
    'il dolce',
    ['Prendete il dolce?', 'Come dolce c’è il tiramisù.', 'Non ho più spazio per il dolce!'],
    '|The dessert|El postre|Le dessert|Dezert|Deser|Tatlı|Die Nachspeise|デザート',
    'a slice of chocolate cake on a small pink plate with a dessert fork, product photo',
    ['dolci', 'il dessert', 'dessert']
  ),
];

export const barExampleWord = { bare: 'tovagliolo', withArticle: 'il tovagliolo' };

export const barTranslationExercises = [
  tr(
    'Un caffè al bancone, per favore.',
    'A coffee at the counter, please.',
    'Un café en la barra, por favor.',
    'Un café au comptoir, s’il vous plaît.',
    'Jedno kafe u baru, prosím.',
    'Poproszę kawę przy barze.',
    'Bar tezgâhında bir kahve lütfen.',
    'Einen Kaffee an der Theke, bitte.',
    'カウンターでコーヒーを一杯お願いします。'
  ),
  tr(
    'Possiamo vedere il menù?',
    'Can we see the menu?',
    '¿Podemos ver la carta?',
    'Pouvons-nous voir la carte ?',
    'Můžeme se podívat na jídelní lístek?',
    'Czy możemy zobaczyć kartę?',
    'Menüyü görebilir miyiz?',
    'Können wir die Speisekarte sehen?',
    'メニューを見せてもらえますか？'
  ),
  tr(
    'Come primo prendo gli spaghetti.',
    'For my first course I’ll have the spaghetti.',
    'De primero tomo espaguetis.',
    'En premier plat, je prends les spaghettis.',
    'Jako první chod si dám špagety.',
    'Na pierwsze danie biorę spaghetti.',
    'İlk yemek olarak spagetti alıyorum.',
    'Als ersten Gang nehme ich die Spaghetti.',
    'プリモはスパゲッティにします。'
  ),
  tr(
    'Una spremuta d’arancia senza ghiaccio.',
    'A freshly squeezed orange juice without ice.',
    'Un zumo de naranja natural sin hielo.',
    'Un jus d’orange pressé sans glaçons.',
    'Čerstvý pomerančový džus bez ledu.',
    'Świeżo wyciskany sok pomarańczowy bez lodu.',
    'Buzsuz, taze sıkılmış bir portakal suyu.',
    'Einen frisch gepressten Orangensaft ohne Eis.',
    '氷なしの搾りたてオレンジジュースを一つ。'
  ),
  tr(
    'Ci porta un’altra caraffa d’acqua?',
    'Could you bring us another carafe of water?',
    '¿Nos trae otra jarra de agua?',
    'Vous pouvez nous apporter une autre carafe d’eau ?',
    'Přinesete nám ještě jednu karafu vody?',
    'Może pan nam przynieść jeszcze jedną karafkę wody?',
    'Bize bir sürahi su daha getirir misiniz?',
    'Bringen Sie uns noch eine Karaffe Wasser?',
    '水のカラフェをもう一つ持ってきてもらえますか？'
  ),
  tr(
    'Nel conto c’è anche il coperto.',
    'The cover charge is also on the bill.',
    'En la cuenta también está el servicio de mesa.',
    'Le couvert est aussi sur l’addition.',
    'V účtu je i poplatek za stolování.',
    'W rachunku jest też opłata za nakrycie.',
    'Hesapta kuver ücreti de var.',
    'Auf der Rechnung steht auch das Gedeck.',
    '会計には席料も入っています。'
  ),
  tr(
    'Non prendo il dolce, grazie.',
    'I won’t have dessert, thank you.',
    'No tomo postre, gracias.',
    'Je ne prends pas de dessert, merci.',
    'Dezert si nedám, děkuju.',
    'Nie wezmę deseru, dziękuję.',
    'Tatlı almıyorum, teşekkürler.',
    'Ich nehme keine Nachspeise, danke.',
    'デザートはけっこうです、ありがとう。'
  ),
  tr(
    'Mi passi la saliera, per favore?',
    'Could you pass me the salt shaker, please?',
    '¿Me pasas el salero, por favor?',
    'Tu me passes la salière, s’il te plaît ?',
    'Podáš mi prosím slánku?',
    'Podasz mi solniczkę?',
    'Tuzluğu uzatır mısın lütfen?',
    'Gibst du mir bitte den Salzstreuer?',
    '塩入れを取ってくれる？'
  ),
];
