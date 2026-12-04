# Prompt delle immagini: favole straniere (2026-10-30)

Favole conosciute nei Paesi degli studenti, tradotte in italiano e messe in cima all'indice
delle favole della loro lingua (idea di Martin del 2026-10-30). Dati in
`scripts/data/storie-it.mjs` e `storie-i18n.mjs`, generatore `scripts/create-science-stories.mjs`.
Modello `google/gemini-3-pro-image`, 16:9: figura 960×540 e tessera 640×360 in `public/assets/`.
Vincoli di sempre: niente testo nell'immagine, niente cibo né carne, persone vestite in modo
sobrio, niente persone reali, niente magia.

```
node scripts/generate-image.mjs --slug <slug> --prompt "<blocco>"   (con --prompt-file lo script prende il PRIMO blocco del file, cioè questo comando)
```

## 1. `story-pentola-nasreddin` — «La pentola che ha partorito» (Nasreddin Hoca, Turchia)

Stile delle altre favole (illustrazione calda da libro di fiabe): il momento in cui Nasreddin
restituisce la pentola grande con dentro quella piccola e il vicino lo guarda stupito.

```
Cinematic 16:9 storybook illustration, warm detailed painterly style like a classic illustrated folk tale book, soft golden afternoon light, no black outlines. The sunny courtyard of an old Anatolian village house with whitewashed stone walls, a wooden door, a fig tree and pots of geraniums. On the left, a cheerful elderly man with a short white beard, a large white turban and a long simple brown robe holds out, with a mischievous smile, a big shiny copper cooking pot; inside it sits a small identical copper pot, like a baby pot. On the right, his neighbour, a middle-aged man in a simple long-sleeved shirt, waistcoat and cap, leans forward with wide surprised eyes and a delighted smile. A grey donkey peeks in from the side of the courtyard. Humorous, gentle, folk-tale atmosphere. Rich detail, soft depth of field. No text, no words, no letters, no numbers, no logos, no food.
```

## 2. `story-mantello-nasreddin` — «Mangia, mantello mio!» (Ye kürküm ye, Nasreddin Hoca, Turchia)

Il momento in cui Nasreddin, con il mantello elegante, avvicina la manica alla scodella e gli
ospiti lo guardano stupiti. Nella versione turca è una pelliccia: qui un mantello di stoffa
ricamato, per rispetto dei lettori vegani. Niente cibo visibile: la scodella è coperta.

```
Cinematic 16:9 storybook illustration, warm detailed painterly style like a classic illustrated folk tale book, warm evening lantern light, no black outlines. A festive courtyard of a wealthy old Anatolian house with carpets, cushions, hanging lanterns and arches. In the centre, a cheerful elderly man with a short white beard and a large white turban, wearing a splendid long red cloth coat embroidered with gold (no fur), sits on a cushion and politely holds the end of his wide sleeve over a large covered copper bowl, with a playful, wise smile, as if offering it a meal. Around him, well-dressed guests in modest long traditional clothes stare at him in astonishment, one with his mouth open, the host in an elegant waistcoat raising his hands in surprise. Humorous, gentle, folk-tale atmosphere. Rich detail, soft depth of field. No text, no words, no letters, no numbers, no logos, no visible food.
```

## 3. `story-topolina-giappone` — «Il matrimonio della topolina» (ねずみの嫁入り, Giappone)

Papà e mamma topo con la figlia davanti al vecchio muro di terra, con il sole e la nuvola in
cielo: il viaggio per trovare lo sposo «più forte del mondo».

```
Cinematic 16:9 storybook illustration, warm detailed painterly style like a classic illustrated Japanese folk tale book, soft watercolour textures, gentle morning light, no black outlines. A traditional Japanese countryside scene: an old earthen wall with a wooden roof and a small round hole at its base, a thatched farmhouse and rice fields in the background, a big friendly sun and a fluffy white cloud in a pale blue sky, a soft breeze bending the grasses. In the foreground a small family of grey mice dressed in simple Japanese kimono: a father mouse and a mother mouse proudly presenting their pretty young daughter in a pink kimono with a flower in her hair; from the hole in the wall a shy young mouse in a plain blue kimono peeks out and smiles at her. Gentle, humorous, heart-warming atmosphere. Rich detail, soft depth of field. No text, no words, no letters, no numbers, no logos, no food.
```

## 4. `story-paglia-giappone` — «Il milionario della paglia» (わらしべ長者, Giappone)

Il primo scambio: il ragazzo povero con la pagliuzza e l'insetto legato in cima, il bambino che
la vuole e la mamma che gli offre qualcosa in cambio. Raccontata senza la dea dell'originale.

```
Cinematic 16:9 storybook illustration, warm detailed painterly style like a classic illustrated Japanese folk tale book, soft watercolour textures, warm late-morning light, no black outlines. A dusty country road in old rural Japan, with rice fields, a wooden bridge, a thatched farmhouse and gentle mountains in the background. A poor but cheerful young man in a simple patched indigo kimono and straw sandals holds up a single long golden rice straw with a tiny buzzing fly tied to its tip by a thin thread. A small boy in a simple kimono points at the straw with delight, pulling the sleeve of his mother, a kind woman in a modest travelling kimono who holds out a small wrapped cloth bundle to the young man as a gift in exchange. A brown horse grazes in the distance. Gentle, hopeful, humorous atmosphere. Rich detail, soft depth of field. No text, no words, no letters, no numbers, no logos, no food.
```

## 5. `story-uccellini-gabbia` — «Gli uccellini in gabbia» (Ptaszki w klatce, Ignacy Krasicki, Polonia)

I due lucherini nella gabbia davanti alla finestra aperta: il giovane allegro, il vecchio che guarda fuori.

```
Cinematic 16:9 storybook illustration, warm detailed painterly style like a classic illustrated fable book, soft early morning light, no black outlines. An old wooden cage hangs by an open window of a Polish country manor house; beyond the window lie green meadows, birch trees and a wide bright sky with distant birds flying. Inside the cage two small yellow-green siskins sit on a perch: a young one, plump and cheerful, turned towards the room and singing; an old one with faded feathers, turned towards the open window, gazing sadly at the sky. Gentle, thoughtful, melancholy atmosphere. Rich detail, soft depth of field. No text, no words, no letters, no numbers, no logos, no people, no food.
```

## 6. `story-bue-ministro` — «Il bue ministro» (Wół minister, Ignacy Krasicki, Polonia)

La corte degli animali: il leone re sul trono, la scimmia che fa il buffone, il bue paziente con le carte.

```
Cinematic 16:9 storybook illustration, warm detailed painterly style like a classic illustrated fable book, warm candlelight, no black outlines. The throne room of an eighteenth-century Polish palace with tall windows and red curtains, populated only by animals. A majestic lion king with a small crown sits on the throne laughing, while a playful monkey in a colourful court jacket dances and juggles in front of him, sending papers flying. To the side a sly fox in a green coat watches, and a big calm ox in a plain dark minister's coat waits patiently by the door, holding a neat pile of documents. Humorous, satirical, gentle folk-tale atmosphere. Rich detail, soft depth of field. No text, no words, no letters, no numbers, no logos, no people, no food.
```

## 7. `story-grande-rapa` — «La grande rapa» (O veliké řepě, Repubblica Ceca)

La catena che tira: nonno, nonna, nipotina, cane, gatto e topolino.

```
Cinematic 16:9 storybook illustration, warm detailed painterly style like a classic illustrated Czech fairy tale book, soft golden late-summer light, no black outlines. A small vegetable garden beside a Czech village cottage with a red-tiled roof, a wooden fence and rolling fields behind. A long funny line of characters pulls together: an old grandfather with a white moustache in a modest shirt and waistcoat grips the leaves of a gigantic white and purple turnip half out of the ground; behind him an old grandmother in a long dress, apron and headscarf holds his waist; behind her a little girl in a long-sleeved dress; then a brown dog, a tabby cat and at the very end a tiny grey mouse, all straining with effort. Cheerful, humorous, warm atmosphere. Rich detail, soft depth of field. No text, no words, no letters, no numbers, no logos.
```

## 8. `story-galletto-gallina` — «Il galletto e la gallina» (O kohoutkovi a slepičce, Repubblica Ceca)

La gallina corre verso la sorgente mentre il galletto, sdraiato, aspetta: la corsa per salvarlo.

```
Cinematic 16:9 storybook illustration, warm detailed painterly style like a classic illustrated Czech fairy tale book, fresh early morning light with dew sparkling on the grass, no black outlines. A Czech countryside meadow with a small stone spring in the foreground, a wooden fence, a village with a little church on the hill. A brown hen hurries anxiously across the grass towards the spring, wings spread. In the background a small colourful rooster lies on his side on a heap of straw, weakly raising his head, in an unmistakably comic and gentle way, not hurt. A pink pig and a brown cow watch from behind the fence. Tender, lively, humorous atmosphere. Rich detail, soft depth of field. No text, no words, no letters, no numbers, no logos, no people, no food.
```

## 9. `story-musicanti-brema` — «I musicanti di Brema» (Die Bremer Stadtmusikanten, Germania)

I quattro animali uno sopra l'altro davanti alla finestra illuminata della casa nel bosco.

```
Cinematic 16:9 storybook illustration, warm detailed painterly style like a classic illustrated German fairy tale book, deep blue moonlit night with warm golden light from a window, no black outlines. A small old half-timbered house in a dark German forest with one brightly lit window. In front of the window four animals stand on top of each other: at the bottom a grey donkey, on his back a brown dog, on the dog a tabby cat, and at the very top a colourful rooster, all with their mouths wide open as if singing loudly together. Fir trees, a full moon and stars above. Funny, warm, adventurous atmosphere. Rich detail, soft depth of field. No text, no words, no letters, no numbers, no logos, no people, no food.
```

## 10. `story-lepre-riccio` — «La lepre e il riccio» (Der Hase und der Igel, Germania)

La lepre arriva di corsa in fondo al solco e trova il riccio, cioè sua moglie, già lì.

```
Cinematic 16:9 storybook illustration, warm detailed painterly style like a classic illustrated German fairy tale book, soft golden morning light, no black outlines. A ploughed field in the north German countryside with long straight furrows, a hedge, a windmill and a village in the distance. In the foreground a small calm hedgehog stands at the end of a furrow and raises one paw, smiling, as if saying hello. A tall thin brown hare arrives at full speed down the furrow, ears flying, eyes wide with astonishment. Far away at the other end of the same furrow a second small hedgehog is just visible. Humorous, lively atmosphere. Rich detail, soft depth of field. No text, no words, no letters, no numbers, no logos, no people, no food.
```

## 11. `story-corvo-volpe` — «Il corvo e la volpe» (Le Corbeau et le Renard, La Fontaine, Francia)

La volpe, seduta in basso, fa i complimenti al corvo, che apre il becco per cantare.

```
Cinematic 16:9 storybook illustration, warm detailed painterly style like a classic illustrated French fable book, soft autumn afternoon light, no black outlines. A French countryside clearing with an old oak tree, a stone wall and a distant chateau on a hill. On a low branch a glossy black crow proudly stretches its neck and opens its beak wide to sing, while a small round golden thing slips from its beak and falls through the air. At the foot of the tree a handsome red fox sits politely with one paw on its chest, looking up with a charming, cunning smile. Elegant, humorous atmosphere. Rich detail, soft depth of field. No text, no words, no letters, no numbers, no logos, no people.
```

## 12. `story-lattaia` — «La lattaia» (La Laitière et le Pot au lait, La Fontaine, Francia)

Perrette cammina verso il mercato con la brocca sulla testa, sognando a occhi aperti.

```
Cinematic 16:9 storybook illustration, warm detailed painterly style like a classic illustrated French fable book, fresh morning light, no black outlines. A country path through French fields leading to a small market town with a church tower. A cheerful young peasant woman in a long modest dress, long sleeves, apron and white bonnet walks with a light skip, balancing a tall closed earthenware jar on a small cushion on her head, one hand raised to hold it, her eyes dreamily turned to the sky and a smile on her lips. In the soft clouds above her, like a pale daydream, appear the faint shapes of a hen with chicks, a little pig and a cow with a calf. Gentle, playful, optimistic atmosphere. Rich detail, soft depth of field. No text, no words, no letters, no numbers, no logos, no food.
```

## 13. `story-asino-flautista` — «L'asino flautista» (El burro flautista, Tomás de Iriarte, Spagna)

L'asino in un prato annusa il flauto e, senza volerlo, lo fa suonare.

```
Cinematic 16:9 storybook illustration, warm detailed painterly style like a classic illustrated Spanish fable book, warm afternoon light, no black outlines. A sunny meadow in the Spanish countryside with olive trees, a low stone wall and a white village on a distant hill. A grey donkey lowers his nose to sniff a simple wooden flute lying in the grass; small golden musical notes float out of the flute, and the donkey opens his eyes wide with proud surprise. On the wall a sparrow and a small lizard watch him with amusement. Humorous, gentle atmosphere. Rich detail, soft depth of field. No text, no words, no letters, no numbers, no logos, no people, no food.
```

## 14. `story-gallinella-rossa` — «La gallinella rossa» (The Little Red Hen, mondo inglese)

La gallinella lavora nel campo con i pulcini mentre il cane, il gatto e l'anatra si riposano.

```
Cinematic 16:9 storybook illustration, warm detailed painterly style like a classic illustrated English nursery tale book, soft golden late-summer light, no black outlines. An English country farmyard with a stone cottage, a wooden fence and a small field of ripe golden wheat. A small busy red hen in the wheat holds a little sickle under her wing, her yellow chicks following her and helping. In the foreground, in the shade, a lazy dog sleeps on its back, a cat stretches on a barrel and a white duck dozes with its head under its wing. Humorous, warm, cheerful atmosphere. Rich detail, soft depth of field. No text, no words, no letters, no numbers, no logos, no people, no food.
```

## 15. `story-riccioli-oro` — «Riccioli d'oro e i tre orsi» (Goldilocks and the Three Bears, Inghilterra)

La bambina dorme nel lettino e i tre orsi la scoprono dalla porta.

```
Cinematic 16:9 storybook illustration, warm detailed painterly style like a classic illustrated English nursery tale book, soft morning light through a small window, no black outlines. The cosy upstairs bedroom of a wooden cottage in an English forest, with three wooden beds of different sizes: big, medium and small. In the smallest bed a little girl with golden curls, wearing a long-sleeved modest dress, sleeps peacefully under a patchwork quilt. In the doorway three bears stand on two legs and look at her in amazement: a big father bear, a medium mother bear in a simple apron and a little bear cub pointing at the bed. Gentle, funny, warm atmosphere. Rich detail, soft depth of field. No text, no words, no letters, no numbers, no logos, no food.
```

## 16. `story-festa-cielo` — «La festa in cielo» (A festa no céu, Brasile)

L'avvoltoio vola verso il cielo con la viola sulla schiena; il rospo si affaccia dallo strumento. (Nell'immagine il rospo sta sulla viola più che dentro: un secondo tentativo non è partito perché i crediti OpenRouter erano finiti.)

```
Cinematic 16:9 storybook illustration, warm detailed painterly style like a classic illustrated Brazilian folk tale book, bright morning light, no black outlines. High in a clear blue sky over the green hills and dry scrubland of north-eastern Brazil, a big black vulture with spread wings flies upwards, carrying on its back a rustic wooden Brazilian viola guitar with a round sound hole and ten strings. From the round sound hole a small brown toad peeks out with wide round eyes and a mischievous smile. A few colourful tropical birds fly in the distance towards soft white clouds. Clean uncluttered composition, a single clear scene. No people, no food, no text, no letters.
```

## 17. `story-due-conigli` — «I due conigli» (Los dos conejos, Iriarte, Spagna) — 2026-11-05

I due conigli discutono in primo piano; in fondo, ancora lontani, un levriero e un segugio. Primo tentativo, tenuto (0,13 $).

```
Cinematic 16:9 storybook illustration, warm detailed painterly style like a classic illustrated Spanish fable book, soft morning spring light, no black outlines. A green meadow with low bushes and wild flowers in the Spanish countryside, gentle hills and a few olive trees. In the foreground two brown wild rabbits sit up on their hind legs face to face, very close, arguing: one points a front paw towards the background with an indignant expression, the other shakes its head stubbornly with ears raised. Neither of them is looking behind. In the background, still far away across the meadow, two slender hunting dogs, a tall thin greyhound and a sturdy hound with long floppy ears, run towards them through the grass. Humorous, gentle, fable atmosphere, no violence. Clean uncluttered composition, a single clear scene. No people, no food, no text, no words, no letters.
```

## 18. `story-lupo-cane` — «Il lupo e il cane» (Le Loup et le Chien, La Fontaine, Francia) — 2026-11-05

Il lupo magro e il cane grasso con il collare, di notte, al limite del bosco. Primo tentativo scartato: il lupo teneva in bocca un collare. Secondo tentativo tenuto (0,27 $ in tutto).

```
Cinematic 16:9 storybook illustration, warm detailed painterly style like a classic illustrated French fable book of La Fontaine, moonlit night with soft blue and silver light and a warm glow from a distant farmhouse window, no black outlines. At the edge of a dark forest, on a dirt path, two animals stand face to face. On the left, a very skinny, scruffy grey wolf, its ribs clearly visible under thin fur, with empty jaws and nothing in its mouth, looks hungry and curious. On the right, a big, plump, well-fed farm guard dog with a glossy brown and white coat wears a thick leather collar tightly around its own neck; the fur on its neck under the collar is worn away. The dog looks friendly and proud. Full moon above the trees. Calm, gentle fable atmosphere, no violence. Clean uncluttered composition, a single clear scene, only these two animals. No objects on the ground, no people, no food, no text, no words, no letters.
```

## 19. `story-nonno-nipotino` — «Il vecchio nonno e il nipotino» (Der alte Großvater und der Enkel, Grimm, Germania) — 2026-11-05

Il bambino monta per terra la ciotolina di legno, il nonno da solo vicino alla stufa, i genitori che guardano. Primo tentativo scartato: il bambino di quattro anni aveva un coltello in mano. Secondo tenuto (0,27 $ in tutto).

```
Cinematic 16:9 storybook illustration, warm detailed painterly style like a classic illustrated German folk tale book of the Brothers Grimm, soft golden evening light from a small window and the warm glow of a tiled stove, no black outlines. The simple wooden kitchen of an old German farmhouse. In the foreground, a small boy of about four with a round childish face, in a plain long-sleeved shirt and trousers, sits on the wooden floor fitting small flat pieces of wood together with his bare hands to build a little trough, no tools, no knife. In the background corner, next to the tiled stove, a very old grandfather with a white beard, in a simple long-sleeved shirt and waistcoat, sits alone on a stool holding a plain wooden bowl with trembling hands and looks sadly towards the family table. At the table, a young father and mother in plain modest clothes have stopped and are looking at the boy, surprised and moved. Gentle, tender atmosphere. Clean uncluttered composition, a single clear scene. No meat, no food visible, no religious symbols, no text, no words, no letters.
```

## 20. `story-pennina-cielo` — «Pennina e il cielo che cade» (Henny Penny, mondo inglese) — 2026-11-05

I cinque animali in fila sul sentiero, la ghianda dietro la gallina, la volpe seduta accanto alla quercia. Primo tentativo, tenuto (0,13 $); l'alt è stato corretto da «dietro» ad «accanto a» un albero.

```
Cinematic 16:9 storybook illustration, warm detailed painterly style like a classic illustrated English nursery tale book, bright autumn morning light, no black outlines. A winding country path through the English countryside with hedgerows, golden autumn leaves and a big oak tree. Five farm birds walk along the path in a single line, in a hurry, with worried, comical expressions: in front a small brown hen with wide alarmed eyes looking ahead, then a proud red rooster, a white duck, a white goose and a big turkey. A single small acorn lies on the path behind the hen. At the side of the path, half hidden behind the trunk of a tree, a sly red fox in no clothes smiles politely at them. Humorous, gentle fable atmosphere, no violence. Clean uncluttered composition, a single clear scene. No people, no food, no text, no words, no letters.
```

## 21. `story-inamura-fuoco` — «Il fuoco dei covoni di riso» (Inamura no hi, Giappone) — 2026-11-10

Hamaguchi con la torcia accende i covoni sulla collina; sotto, il villaggio e il mare che si ritira, con l'onda all'orizzonte. Niente templi né simboli religiosi. Primo tentativo, tenuto (0,13 $).

```
Cinematic 16:9 storybook illustration, warm detailed painterly style like a classic illustrated Japanese folk tale book, soft colours of a late autumn sunset, no black outlines. On a grassy hill above a small traditional Japanese fishing village with wooden houses and thatched roofs, an elderly Japanese man with white hair, in a plain dark kimono, holds a burning torch and sets fire to a row of tall conical stacks of harvested rice straw; bright orange flames rise from the first stacks. Below, the sea has strangely pulled back far from the beach, leaving wet sand and stranded boats exposed, and far out on the horizon a dark line of a great wave is forming. Small villagers on the beach look up towards the fire. Dramatic but calm, no destruction shown, no people hurt. Clean composition, a single clear scene. No temples, no shrines, no religious symbols, no text, no words, no letters.
```

## 22. `story-lago-yogurt` — «Il lago di yogurt» (Göle maya çalan Nasreddin Hoca, Turchia) — 2026-11-13

Nasreddin seduto su un sasso in riva al lago gira l'acqua con un bastone; accanto un vasetto chiuso (niente latticini in vista); dietro, paesani che ridono e un asino. Primo tentativo, tenuto (0,13 $).

```
Cinematic 16:9 storybook illustration, warm detailed painterly style like a classic illustrated Turkish folk tale book of Nasreddin Hodja, bright summer morning light, no black outlines. The calm shore of a wide Anatolian lake with reeds, poplar trees and gentle brown hills in the distance. A cheerful elderly man with a short white beard, a very large round white turban and a long simple brown robe sits on a flat stone at the water's edge and, with a serene, mischievous smile, stirs the lake water with a long wooden stick; a small closed clay pot rests beside him. Behind him, a few villagers in simple long-sleeved traditional clothes, a boy, a merchant in a waistcoat and an old man, point at him and laugh. A grey donkey grazes nearby. Humorous, gentle atmosphere. Clean uncluttered composition, a single clear scene. No food visible, no religious symbols, no mosques, no text, no words, no letters.
```

## 23. `story-caprette-poznan` — «Le caprette di Poznań» (Koziołki poznańskie, Polonia) — 2026-11-13

Il municipio rinascimentale di Poznań, le due caprette che si danno le cornate sopra l'orologio, la folla che ride e il ragazzo di cucina con le mani in testa. Primo tentativo, tenuto (0,13 $).

```
Cinematic 16:9 storybook illustration, warm detailed painterly style like a classic illustrated Polish legend book, bright midday sunlight, no black outlines. The colourful Renaissance town hall of Poznań in the old market square, with its white arcaded facade, decorated attic and a tall clock tower with a big ornate clock showing twelve o'clock. On a narrow ledge just above the clock, two small white goats stand on their hind legs and playfully butt their horns together. Below in the square, a crowd of townspeople in modest 16th-century clothes with long sleeves look up, pointing and laughing, and a young kitchen boy in a white apron holds his head in his hands. Humorous, joyful atmosphere. Clean composition, a single clear scene. No food, no religious symbols, no crosses, no text, no words, no letters, no numbers on signs.
```

## 24. `story-sale-oro` — «Il sale vale più dell'oro» (Sůl nad zlato, Repubblica Ceca) — 2026-11-13

Maruška porge al re una ciotola di sale nella sala del trono di legno, le sorelle guardano, fuori la neve. Primo tentativo, tenuto (0,13 $).

```
Cinematic 16:9 storybook illustration, warm detailed painterly style like a classic illustrated Czech fairy tale book, soft warm light from tall windows, no black outlines. The wooden throne room of an old Bohemian castle with carved beams and a large tiled stove. An old king with a white beard, a golden crown and a long red robe sits on a simple wooden throne and leans forward, surprised and moved. In front of him his youngest daughter, a young woman with a long blond braid in a plain long-sleeved peasant dress and a headscarf, holds out with both hands a small wooden bowl full of white salt. Behind her, her two older sisters in elegant long-sleeved embroidered gowns with jewels watch with raised eyebrows. Through the window a snowy winter landscape. Tender, gentle atmosphere. Clean composition, a single clear scene. No food other than the salt, no religious symbols, no crosses, no text, no words, no letters.
```

## 25. `story-zuppa-sasso` — «La zuppa di sasso» (Sopa de pedra, Portogallo) — 2026-11-13

Il viaggiatore mescola la pentola nella piazza imbiancata a calce; i paesani portano patate, cavolo, carote e olio. Niente carne né salsicce (nella ricetta vera di Almeirim c'è il chouriço), niente chiese. Primo tentativo, tenuto (0,13 $).

```
Cinematic 16:9 storybook illustration, warm detailed painterly style like a classic illustrated Portuguese folk tale book, golden autumn evening light, no black outlines. The small cobbled square of a whitewashed Portuguese village in the Ribatejo, with blue-painted door frames, terracotta roofs and an old olive tree. In the centre, a cheerful lean traveller with a short beard, a wide-brimmed hat, a long brown coat and a walking stick leaning nearby stirs a big black iron pot over a small wood fire with a long wooden spoon. Around him curious villagers in simple modest long-sleeved clothes bring vegetables: a woman holds a basket of potatoes, a boy carries a green cabbage, a girl holds a bunch of carrots, an old man brings a small jug of olive oil. A few children peek from a doorway. Warm, friendly, humorous atmosphere. Clean composition, a single clear scene. No meat, no sausages, no religious symbols, no churches, no crosses, no text, no words, no letters.
```

## 26. `story-vento-sole` — «Il vento e il sole» (Esopo) — 2026-12-02

Terzo giro: favole classiche che mancavano (Martin: «Favole: le prime 3»). Il momento finale: il sole scalda e il viaggiatore si toglie il mantello, mentre il vento, stanco, guarda.

```
Cinematic 16:9 storybook illustration, warm detailed painterly style like a classic illustrated Aesop fables book, no black outlines. A country road winding through green Mediterranean hills with olive trees and a low stone wall. In the sky on the right, a big friendly smiling sun with a warm round face shines golden light. On the left, among grey clouds, the North Wind is drawn as a puffy cloud with a tired, sulky face and puffed cheeks. On the road, a traveller with a short beard, a hat and a walking stick, in a simple long-sleeved shirt and trousers, is taking off his heavy brown cloak with relief and wiping his forehead, warm in the sunshine. Gentle, humorous atmosphere. Clean composition, a single clear scene. No religious symbols, no text, no words, no letters.
```

## 27. `story-volpe-cicogna` — «La volpe e la cicogna» (Esopo) — 2026-12-02

Il secondo pranzo: la cicogna mangia dal vaso alto e stretto, la volpe guarda a bocca asciutta. Dentro solo verdure (niente carne né pesce).

```
Cinematic 16:9 storybook illustration, warm detailed painterly style like a classic illustrated Aesop fables book, soft warm evening light, no black outlines. A cosy garden terrace by a pond with reeds, a small wooden table with a checked tablecloth. On the right, an elegant white stork with a long red beak dips her beak happily into a tall, narrow-necked terracotta jar. On the left, a red fox sits at the table and looks at an identical tall narrow jar in front of her with a frustrated, embarrassed face: her snout cannot get inside. A few green peas and vegetables visible at the top of the stork's jar. Humorous, gentle atmosphere. Clean composition, a single clear scene. No meat, no fish, no text, no words, no letters.
```

## 28. `story-contadino-figli` — «Il contadino e i suoi figli» (Esopo) — 2026-12-02

La vendemmia: i tre figli, dopo aver zappato tutta la vigna cercando il tesoro, raccolgono più uva che mai.

```
Cinematic 16:9 storybook illustration, warm detailed painterly style like a classic illustrated Aesop fables book, golden late-summer light, no black outlines. A sunny hillside vineyard in the Italian countryside with rows of vines heavy with ripe purple grapes, freshly dug dark soil between the rows, a farmhouse with a terracotta roof in the background. Three young brothers in simple modest long-sleeved work shirts and trousers smile with amazement as they fill big wicker baskets with bunches of grapes; two spades lean against a wooden post. The youngest holds up a huge bunch of grapes. Warm, joyful atmosphere. Clean composition, a single clear scene. No wine bottles, no religious symbols, no crosses, no text, no words, no letters.
```

## 29. `story-giufa-porta` — «Giufà e la porta» (Sicilia) — 2026-12-02

Giufà scende per la strada del paese con la porta di casa sulle spalle, e i vicini ridono dalle finestre.

```
Cinematic 16:9 storybook illustration, warm detailed painterly style like a classic illustrated fables book, bright Mediterranean afternoon light, no black outlines. A narrow sunny street of an old Sicilian village with ochre and pastel stone houses, flower pots on balconies and drying laundry. A cheerful naive young man with curly dark hair, in a simple modest long-sleeved white shirt, brown waistcoat and long trousers, walks proudly down the street carrying an old green wooden front door on his back, holding it with both hands, smiling innocently. Neighbours of different ages, modestly dressed, lean out of windows and doorways laughing at him; a cat watches from a step. Humorous, warm atmosphere. Clean composition, a single clear scene. No religious symbols, no crosses, no churches, no food, no text, no words, no letters.
```

## 30. `story-rana-bue` — «La rana e il bue» (Esopo, Fedro) — 2026-12-02

La mamma rana gonfia come una palla e, dietro, il bue che pascola. Primo tentativo scartato: il modello aveva disegnato una mucca (con la mammella); nel secondo è stato chiesto un bue maschio di razza Chianina (0,14 $ in più).

```
Cinematic 16:9 storybook illustration, warm detailed painterly style like a classic illustrated Aesop fables book, soft morning light, no black outlines. The grassy bank of a small pond with water lilies and reeds in a green Italian meadow. In the foreground, a funny vain green frog sits on a lily pad, puffed up as round as a ball, cheeks full, eyes bulging, trying to look big; next to her four tiny frogs look up at her worried. In the background, a huge massive white Italian Chianina ox, a big muscular male bovine with a broad neck, a large dewlap and short curved horns, seen from the front-side, grazing calmly, completely unaware; no udder, it is clearly a male ox, not a cow. Humorous, gentle atmosphere. Clean composition, a single clear scene. No people, no religious symbols, no text, no words, no letters.
```

## 31. `story-ciabattino-banchiere` — «Il ciabattino e il banchiere» (La Fontaine, Francia) — 2026-12-03

Il ciabattino canta nella sua bottega; dalla finestra di fronte il banchiere, che non dorme, lo guarda stanco e invidioso. 0,14 $, nessun rifacimento.

```
Cinematic 16:9 storybook illustration, warm detailed painterly style like a classic illustrated La Fontaine fables book, soft golden morning light, no black outlines. A narrow cobbled street of an old 17th-century French town. On the left, a tiny cosy cobbler's workshop open to the street, with shoes and leather hanging on the walls and a wooden workbench: a cheerful middle-aged cobbler in a modest long-sleeved linen shirt, leather apron and cap sits on a low stool mending a shoe with a small hammer, singing happily with his mouth open, a tabby cat asleep at his feet. On the right, across the street, at a tall window of an elegant stone townhouse, a wealthy banker in a dark velvet coat, with a tired face and dark circles under his eyes, leans on the window sill and watches the cobbler, sleepless and envious. Humorous, warm atmosphere. Clean composition, a single clear scene. No coins on the ground, no religious symbols, no crosses, no text, no words, no letters.
```

## 32. `story-caprone-giaguaro` — «Il caprone e il giaguaro» (Brasile) — 2026-12-03

La casa finita sulla riva del fiume; il caprone e il giaguaro si guardano di sbieco, tutti e due un po' spaventati. 0,14 $, nessun rifacimento.

```
Cinematic 16:9 storybook illustration, warm detailed painterly style like a classic illustrated folk tales book, soft warm late-afternoon light filtering through the trees, no black outlines. A clearing on the bank of a calm river in the lush Brazilian Amazon forest, with tall palms, big tropical leaves and colourful flowers. In the middle, a small finished hut with mud walls, wooden posts, a little wooden door, a window and a thick roof of palm leaves. On the left of the hut, a white and brown billy goat with a beard and big curved horns; on the right, a spotted jaguar sitting upright. The two animals eye each other sideways with comic suspicion and wide nervous eyes, each pretending to be calm, both a bit scared of the other. Humorous, gentle atmosphere, no violence, no blood, mouths closed. Clean composition, a single clear scene. No people, no religious symbols, no text, no words, no letters.
```

## 33. `story-hai-ragione` — «Hai ragione anche tu» (Nasreddin Hoca, Turchia) — 2026-12-04

Nasreddin, seduto sulla panca, dà ragione ai due vicini che litigano davanti al fico; sulla porta la moglie lo guarda con le mani sui fianchi. Stesso aspetto di Nasreddin dei prompt 1 e 2. 0,14 $, nessun rifacimento.

```
Cinematic 16:9 storybook illustration, warm detailed painterly style like a classic illustrated folk tale book, soft golden afternoon light, no black outlines. The sunny courtyard of an old Anatolian village house with whitewashed stone walls, a wooden door and a big leafy fig tree with green figs growing right on the low stone wall between two yards. In the centre, a cheerful elderly man with a short white beard, a large white turban and a long simple brown robe sits on a wooden bench, nodding kindly with his palms open. In front of him, two middle-aged neighbours in simple long-sleeved shirts, waistcoats and caps argue, each pointing at the fig tree with an indignant face. Behind the old man, in the doorway, his wife in a long modest dress and a simple headscarf stands with her hands on her hips, looking at him with an exasperated, amused expression. Humorous, gentle folk-tale atmosphere. Clean composition, a single clear scene. No religious symbols, no text, no words, no letters, no numbers.
```

## 34. `story-montagna-anziani` — «La montagna degli anziani» (Ubasute-yama, Giappone) — 2026-12-04

Il figlio sale il sentiero fra gli aceri rossi con la madre sulle spalle; lei spezza i rametti. Niente santuari, torii o simboli religiosi. 0,14 $, nessun rifacimento.

```
Cinematic 16:9 storybook illustration, warm detailed painterly style like a classic illustrated Japanese folk tales book, soft golden autumn light, no black outlines. A steep narrow mountain path in old rural Japan, among bright red and orange autumn maple trees, with misty blue mountains in the distance. A young farmer of the Edo period, in a modest dark blue long-sleeved cotton kimono, trousers and straw sandals, with a sad, tender face, climbs the path carrying his small elderly mother on his back. The kind old woman, with white hair in a simple bun and a modest grey long-sleeved kimono, holds on to his shoulders with one arm and with the other hand calmly breaks off a small twig from a branch beside the path; a few broken twigs lie along the path behind them. Moving, gentle, dignified atmosphere. Clean composition, a single clear scene. No shrines, no torii gates, no temples, no religious symbols, no text, no words, no letters.
```

## 35. `story-dick-whittington` — «Dick Whittington e il suo gatto» (Inghilterra) — 2026-12-04

Dick, seduto su una pietra miliare sulla collina, guarda Londra con il suo gatto ai piedi. Campanili solo lontanissimi, senza croci visibili. 0,14 $, nessun rifacimento.

```
Cinematic 16:9 storybook illustration, warm detailed painterly style like a classic illustrated English folk tales book, soft golden early-morning light, no black outlines. On a grassy hill outside medieval London, a poor teenage boy in a modest patched long-sleeved tunic, wool trousers, boots and a cap, with a small cloth bundle tied to a stick over his shoulder, sits on a milestone and looks back thoughtfully at the city below. Beside his feet sits a sleek black and white cat looking up at him. In the distance, the medieval city of London with timber houses, smoking chimneys, the river Thames with small sailing ships, and the old London Bridge covered with houses, in soft morning mist. Hopeful, gentle atmosphere. Clean composition, a single clear scene. No churches, no crosses, no religious symbols, no text, no words, no letters, no numbers.
```

## 36. `story-trombettiere-cracovia` — «Il trombettiere di Cracovia» (Polonia) — 2026-12-04

Il trombettiere suona l’allarme dalla finestra della torre di mattoni all’alba; lontano, la polvere dei cavalieri. Niente frecce né armi, niente croci (la torre della basilica è mostrata solo come torre di mattoni). 0,14 $, nessun rifacimento.

```
Cinematic 16:9 storybook illustration, warm detailed painterly style like a classic illustrated European legends book, soft pink and golden dawn light, no black outlines. Close view of the top of a tall Gothic red-brick tower with a small arched window: a young medieval watchman in a modest long-sleeved red tunic, a dark cloak and a soft cap leans out of the window and plays a long golden trumpet with all his strength, his eyes wide with alarm. Below him, the steep roofs and chimneys of medieval Kraków and a large market square, still sleeping in the morning mist. Far away on the horizon, beyond the fields, a cloud of dust raised by distant horsemen. Tense but not violent atmosphere: no arrows, no weapons, no blood. Clean composition, a single clear scene. No crosses, no religious symbols, no text, no words, no letters, no numbers.
```
