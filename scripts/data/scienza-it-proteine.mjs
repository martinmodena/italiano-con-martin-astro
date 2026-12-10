// «Proteine dall’aria: batteri e funghi nel piatto» (2026-12-10), lettura A2–B2 chiesta da Martin
// dopo il caso Solein: per chi è vegano e per chi ha a cuore il pianeta e l’economia.
// A2 futuro semplice · B1 comparativo e superlativo · B2 congiuntivo presente.
// Fonti verificate il 2026-12-10 (DOI su api.crossref.org). Importata da scienza-it.mjs.

const a = (href, text) => `<a href="${href}" target="_blank" rel="noopener">${text}</a>`;

export const PROTEINE_ARIA = {
  key: 'proteine-aria',
  file: 'letture/proteine-dall-aria-batteri-e-funghi',
  image: 'reading-proteine-aria',
  title: 'Proteine dall’aria: batteri e funghi nel piatto',
  seoTitle: 'Proteine dall’aria: batteri e funghi nel piatto. Lettura in italiano A2–B2 (PDF)',
  seoDesc:
    'Lettura in italiano A2–B2 sulle proteine fatte con batteri e funghi: Solein, la polvere gialla nata da aria ed elettricità in Finlandia, il fungo trovato nel 1967 in un pugno di terra inglese, i vantaggi per il pianeta e i dubbi su prezzo ed energia. Futuro semplice, comparativi e superlativi, congiuntivo presente, domande e PDF gratis.',
  lead: 'Una polvere gialla fatta con aria, acqua ed elettricità, un fungo trovato in un pugno di terra inglese: batteri e funghi potrebbero darci proteine senza campi e senza animali. Che cosa promettono, quanto costano e quando arriveranno nel nostro piatto.',
  hook: 'Batteri che mangiano aria e funghi che crescono in una vasca: le proteine del futuro, per chi è vegano e per chi ha a cuore il pianeta.',
  alt: 'Una ciotola di vetro piena di polvere giallina con un cucchiaio di legno su un tavolo chiaro vicino alla finestra; accanto, alcuni funghi, una piantina in un vaso e un piatto di pasta con verdure e ceci',
  levels: [
    {
      id: 'a2',
      heading: 'La nonna di Luca e la polvere gialla',
      focus: 'Il futuro semplice: arriverà, proverò, avremo, farai',
      grammar: 'a2/futuro-semplice',
      structure: 'arriverà · la proverò · non li mangerò · avremo · dovrà',
      hook: 'Luca legge di una fabbrica che fa proteine con l’aria. La nonna dice: «Io non li mangerò mai!». Ma la storia non finisce così.',
      text: [
        'Luca ha venticinque anni, vive a Torino ed è vegano da tre anni. Una sera legge una notizia strana: in Finlandia c’è una fabbrica che fa proteine… con l’aria.',
        'Come funziona? In una grande vasca vivono dei batteri, piccolissimi e invisibili. I batteri mangiano anidride carbonica, il gas che esce dalla nostra bocca quando respiriamo, e idrogeno. L’energia arriva dalla corrente elettrica. Alla fine resta una polvere gialla: si chiama Solein ed è fatta per l’ottanta per cento di proteine.',
        'Luca è curioso e pensa al futuro: «Tra qualche anno questa polvere arriverà nei supermercati. Le aziende la useranno per il pane, la pasta, i gelati. Io la proverò subito!»',
        'Sua nonna Rosa non è convinta: «Batteri? Nel piatto? Io non li mangerò mai!»',
        'Luca ride: «Nonna, tu mangi già batteri: lo yogurt è pieno di batteri buoni! E il pane? Nasce grazie al lievito, che è un fungo piccolissimo.»',
        'E c’è un’altra sorpresa. In Inghilterra, nel 1967, alcuni scienziati hanno trovato un fungo speciale in un po’ di terra. Oggi quel fungo cresce in grandi vasche e diventa un cibo ricco di proteine: si chiama Quorn e lo vendono nei supermercati dal 1985.',
        'Perché è importante? Le mucche hanno bisogno di molti campi e di molta acqua. I batteri e i funghi no: crescono in una vasca, in una fabbrica, anche dove la terra non è buona.',
        '«Allora un giorno non avremo più bisogno delle mucche?» chiede la nonna.<br>«Forse avremo meno mucche», risponde Luca. «Ma prima la polvere dovrà costare poco. E la gente dovrà fidarsi.»',
        'La nonna ci pensa un po’. «Va bene. La prossima volta che verrai a cena, farai tu la pasta. E io l’assaggerò. Ma solo un pochino!»',
      ],
      box: [
        'Tra qualche anno questa polvere <strong>arriverà</strong> nei supermercati.',
        'Io non li <strong>mangerò</strong> mai!',
        'La prossima volta che <strong>verrai</strong> a cena, <strong>farai</strong> tu la pasta.',
      ],
      boxExpl: [
        'verbi in <it>-are</it>: <it>-erò, -erai, -erà, -eremo, -erete, -eranno</it> (<it>arrivare → arriverà, provare → proverò</it>)',
        'i verbi in <it>-giare</it> e <it>-ciare</it> perdono la <it>i</it>: <it>mangiare → mangerò, cominciare → comincerò</it>',
        'molti verbi comuni sono irregolari: <it>avere → avremo, dovere → dovrà, venire → verrai, fare → farai</it>',
      ],
      tryLabel: 'Prova tu: scrivi il futuro semplice.',
      tryIt:
        'Domani io (provare) … il tofu. Il mese prossimo noi (andare) … in Finlandia. Secondo te, le persone (mangiare) … proteine fatte dai batteri?',
      link: 'il futuro semplice',
      words: ['la polvere', 'il batterio', 'il fungo', 'fidarsi', 'assaggiare'],
      questions: [
        'Che cosa mangiano i batteri della fabbrica finlandese?',
        'Che cosa hanno trovato alcuni scienziati inglesi nel 1967?',
        'Perché la nonna non è convinta? Che cosa le risponde Luca?',
        'E tu? Assaggerai la polvere di batteri? Che cosa mangerai tra dieci anni? Scrivi tre frasi al futuro.',
      ],
    },
    {
      id: 'b1',
      heading: 'Mucca, soia, fungo o batteri: chi vince?',
      focus: 'Il comparativo e il superlativo: più… di, meno… di, il più…, migliore',
      grammar: 'b1/comparativo-e-superlativo',
      structure: 'più efficiente della carne · uno dei cibi più costosi · il migliore · minore',
      hook: 'Una mucca, un campo di soia, un fungo e una vasca di batteri: quale cibo dà più proteine con meno terra? La risposta sorprende.',
      text: [
        'Quale cibo dà più proteine con meno terra? Facciamo un confronto un po’ strano: una mucca, un campo di soia, un fungo e una vasca piena di batteri.',
        'Partiamo dalla mucca. La carne di manzo è uno dei cibi più costosi per il pianeta: per un chilo di proteine servono più terra, più acqua e più gas serra che per quasi tutti gli altri alimenti. Secondo un grande studio del 2018, carne, latte, uova e pesce d’allevamento occupano più dell’ottanta per cento dei terreni agricoli del mondo, ma ci danno meno del venti per cento delle calorie che mangiamo.',
        'La soia è molto più efficiente della carne: un campo di soia dà molte più proteine di un pascolo della stessa grandezza. Per questo la soia è una delle piante più amate da chi è vegano.',
        'Il fungo del Quorn è ancora più interessante, perché non ha bisogno di un campo: cresce in grandi vasche d’acciaio, dove si nutre di zucchero. È stato trovato nel 1967 in un campione di terra inglese e oggi si vende in molti Paesi. Attenzione, però: non tutti i prodotti sono vegani, perché in alcuni c’è l’albume dell’uovo.',
        'E poi c’è la vera sorpresa: i batteri di Solein. Non mangiano zucchero, ma anidride carbonica e idrogeno, e l’energia viene dall’elettricità. La loro polvere ha l’ottanta per cento di proteine: più della carne, più delle lenticchie, più della soia secca. Contiene anche ferro e vitamina B12, la vitamina più difficile da trovare in una dieta vegana.',
        'Uno studio pubblicato nel 2021 ha calcolato che i batteri alimentati con l’energia dei pannelli solari danno, sulla stessa superficie, molte più proteine della soia. E la fabbrica può stare anche dove non cresce niente, perfino in un deserto.',
        'Allora i batteri sono il cibo migliore del mondo? Non ancora. Oggi la loro polvere costa più della soia, le fabbriche sono ancora piccole e l’elettricità deve essere pulita: se viene dal carbone, il vantaggio per il clima diventa molto minore.',
        'Per ora, un piatto di pasta e fagioli o di lenticchie resta il modo più semplice e più economico per mangiare proteine senza carne. Ma la gara è appena cominciata.',
      ],
      box: [
        'La soia è molto <strong>più</strong> efficiente <strong>della</strong> carne.',
        'La carne di manzo è <strong>uno dei</strong> cibi <strong>più costosi</strong> per il pianeta.',
        'Allora i batteri sono il cibo <strong>migliore</strong> del mondo?',
      ],
      boxExpl: [
        'comparativo: <it>più / meno</it> + aggettivo o nome + <it>di</it> (spesso articolato: <it>della carne, delle lenticchie</it>)',
        'superlativo relativo: <it>il / uno dei</it> + <it>più</it> + aggettivo (+ <it>di / del</it>): <it>la vitamina più difficile da trovare, il modo più economico</it>',
        'forme speciali: <it>buono → migliore, cattivo → peggiore, piccolo → minore, grande → maggiore</it>',
      ],
      tryLabel: 'Prova tu: completa con il comparativo o il superlativo.',
      tryIt:
        'Le lenticchie costano (−) … carne. Il fungo è (+) interessante … soia. Questo è il piatto (buono) … del ristorante.',
      link: 'il comparativo e il superlativo',
      words: ['il confronto', 'efficiente', 'il pascolo', 'la vasca', 'economico'],
      questions: [
        'Perché la carne di manzo è uno dei cibi più costosi per il pianeta?',
        'In che cosa il fungo del Quorn è diverso dalla soia?',
        'Che cosa mangiano i batteri di Solein e che cosa contiene la loro polvere?',
        'E tu? Quali cibi con proteine mangi più spesso? Confronta due cibi che conosci con più… di, meno… di e il più…',
      ],
    },
    {
      id: 'b2',
      heading: 'Il cibo che nasce dall’elettricità: promesse e dubbi',
      focus: 'Il congiuntivo presente: è possibile che, bisogna che, benché, a patto che',
      grammar: 'b2/congiuntivo-presente',
      structure: 'pensano che sia · bisogna che approvino · benché funzioni · a patto che sia',
      hook: 'L’Europa ha detto che la polvere di batteri è sicura. Ma perché arrivi davvero nel piatto bisogna che succedano ancora tre cose.',
      text: [
        'Nel novembre del 2026 l’Autorità europea per la sicurezza alimentare, l’EFSA, ha dato un parere positivo su Solein: secondo i suoi esperti, la polvere di batteri prodotta in Finlandia è sicura. Non è ancora l’ultima parola: perché arrivi davvero nei supermercati europei bisogna che la Commissione e i Paesi dell’Unione la approvino, e l’azienda si aspetta il via libera nel 2027. A Singapore, invece, si può già vendere dal 2022.',
        'Molti pensano che sia una piccola rivoluzione. L’idea è semplice da dire e difficile da fare: si prende l’anidride carbonica, si ricava idrogeno dall’acqua con l’elettricità e si lascia che i batteri facciano il resto. Non servono campi né piogge, e non è necessario che il clima sia mite: una fabbrica così potrebbe funzionare anche in un deserto o vicino al Circolo polare.',
        'Anche chi studia il clima guarda a questi cibi con interesse. Uno studio pubblicato su <em>Nature</em> nel 2022 ha calcolato che, se entro il 2050 un quinto della carne di manzo e degli altri ruminanti venisse sostituito da proteine microbiche, la deforestazione nel mondo potrebbe dimezzarsi.',
        'E non è tutto: è possibile che i microrganismi producano anche le proteine del latte e dell’uovo, senza mucche e senza galline. Questa tecnica si chiama fermentazione di precisione, e dal 2019 negli Stati Uniti si vendono gelati fatti così. Per molti vegani, però, è una notizia a metà: l’animale non c’è, ma il prodotto vuole somigliare il più possibile a quello animale.',
        'Eppure è presto perché si possa cantare vittoria. Il primo problema è il prezzo. Benché la fabbrica di Vantaa, vicino a Helsinki, funzioni dal 2024, produce al massimo 160 tonnellate all’anno: una goccia nel mare. Perché il prezzo scenda, occorre che nascano impianti molto più grandi, e il prossimo non dovrebbe partire prima del 2028.',
        'Il secondo problema è l’energia. I batteri hanno bisogno di molta elettricità, e il conto per il clima torna solo a patto che sia prodotta dal sole, dal vento o dall’acqua. Se venisse dal carbone, il vantaggio sparirebbe.',
        'Il terzo problema siamo noi. È probabile che molte persone storcano il naso davanti a un cibo «fatto in fabbrica», anche se da millenni mangiamo pane, yogurt e birra, che senza lieviti e batteri non esisterebbero. Non basta che un cibo sia sicuro: bisogna che sia anche buono e che la gente si fidi. Per questo le aziende pensano di usare la polvere dentro prodotti di tutti i giorni, come pasta, gelati e bevande.',
        'E chi è vegano? Per chi non mangia prodotti animali la notizia è doppiamente interessante, perché la polvere contiene vitamina B12 e ferro, due sostanze che una dieta vegana deve tenere d’occhio. Ma non è detto che ogni prodotto con proteine di funghi o di batteri sia vegano: alcuni contengono uova o latte, ed è meglio che tu legga sempre l’etichetta.',
        'Insomma, batteri e funghi non sostituiranno domani la pasta e fagioli della nonna. Ma è possibile che, tra qualche anno, ce li troviamo nel piatto senza neanche accorgercene.',
      ],
      box: [
        'Molti pensano che <strong>sia</strong> una piccola rivoluzione.',
        '<strong>Benché</strong> la fabbrica di Vantaa <strong>funzioni</strong> dal 2024, produce al massimo 160 tonnellate all’anno.',
        'Non <strong>basta che</strong> un cibo <strong>sia</strong> sicuro: <strong>bisogna che</strong> sia anche buono e che la gente si <strong>fidi</strong>.',
      ],
      boxExpl: [
        'dopo i verbi di opinione (<it>pensare, credere, sembrare</it>) + <it>che</it> si usa il congiuntivo: <it>pensano che sia</it>',
        'alcune congiunzioni vogliono sempre il congiuntivo: <it>benché, perché</it> (= affinché), <it>a patto che, prima che</it>',
        'anche le espressioni impersonali: <it>bisogna che, occorre che, è possibile che, è probabile che, non basta che, è meglio che</it>',
      ],
      tryLabel: 'Prova tu: completa con il congiuntivo presente.',
      tryIt:
        'È possibile che il prezzo (scendere) … presto. Benché i batteri (essere) … sicuri, molti non si fidano. Bisogna che noi (leggere) … l’etichetta.',
      link: 'il congiuntivo presente',
      words: ['il parere', 'la deforestazione', 'l’impianto', 'storcere il naso', 'l’etichetta'],
      questions: [
        'Che cosa ha detto l’EFSA nel 2026? Che cosa manca perché Solein arrivi nei supermercati europei?',
        'Perché è importante che l’elettricità sia pulita?',
        'Quali sono i tre problemi descritti nel testo? Quale ti sembra il più difficile?',
        'E tu? Pensi che questi cibi abbiano un futuro? Che cosa bisogna che succeda perché tu li compri? Rispondi con il congiuntivo.',
      ],
    },
  ],
  sources: [
    `Solar Foods, ${a('https://solarfoods.com/solein/', '«Solein»')} (sito ufficiale) — 80 % di proteine, ferro e vitamina B12, colore giallo; approvato a Singapore nel 2022.`,
    `Solar Foods, ${a('https://solarfoods.com/factory/', '«Factory 01»')} e ${a('https://solarfoods.com/about-us/', '«About us»')} (sito ufficiale) — la fabbrica di Vantaa, in funzione dalla primavera del 2024, fino a 160 tonnellate all’anno; la seconda fabbrica prevista per il 2028; idrogeno dall’elettrolisi e anidride carbonica.`,
    `New Food Magazine, ${a('https://www.newfoodmagazine.com/news/solar-foods-solein-clears-efsa-safety-assessment-for-eu-market/2136958.article', '«Solar Foods’ Solein receives positive EFSA opinion, advancing EU novel food approval»')}, 2026 — il parere positivo dell’EFSA e i passi che mancano per l’autorizzazione europea.`,
    `D. Leger, S. Matassa, E. Noor, A. Shepon, R. Milo, A. Bar-Even, ${a('https://doi.org/10.1073/pnas.2015025118', '«Photovoltaic-driven microbial protein production can use land and sunlight more efficiently than conventional crops»')}, <em>PNAS</em> 118 (26), 2021 — più proteine della soia sulla stessa superficie, anche su terreni non coltivabili.`,
    `F. Humpenöder e altri, ${a('https://doi.org/10.1038/s41586-022-04629-w', '«Projected environmental benefits of replacing beef with microbial protein»')}, <em>Nature</em> 605, 2022 — sostituire il 20 % della carne di ruminanti entro il 2050 dimezzerebbe la deforestazione.`,
    `J. Poore, T. Nemecek, ${a('https://doi.org/10.1126/science.aaq0216', '«Reducing food’s environmental impacts through producers and consumers»')}, <em>Science</em> 360 (6392), 2018 — gli alimenti di origine animale occupano circa l’83 % dei terreni agricoli e danno il 18 % delle calorie.`,
    `T. J. A. Finnigan e altri, ${a('https://doi.org/10.1093/cdn/nzz021', '«Mycoprotein: The Future of Nutritious Nonmeat Protein, a Symposium Review»')}, <em>Current Developments in Nutrition</em> 3 (6), 2019 — il fungo del Quorn, trovato nel 1967 in Inghilterra, in vendita dal 1985.`,
    `M. Godoy, ${a('https://www.npr.org/sections/thesalt/2019/08/02/747026144/dairy-ice-cream-no-cow-needed-these-egg-and-milk-proteins-are-made-without-anima', '«Dairy Ice Cream, No Cow Needed: These Egg And Milk Proteins Are Made Without Animals»')}, NPR, 2019 — la fermentazione di precisione e il primo gelato con proteine del latte fatte da microrganismi.`,
  ],
};
