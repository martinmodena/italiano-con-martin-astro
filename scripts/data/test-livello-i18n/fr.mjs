export default {
  ui: {
    path: 'fr/test-de-niveau-italien/index.html',
    url: '/fr/test-de-niveau-italien/',
    title: 'Test de niveau d’italien gratuit (A1–C1) : quel est votre niveau ?',
    description: 'Quel est votre niveau d’italien ? Faites le test gratuit en ligne : grammaire, lecture et écoute, environ 10 minutes, sans inscription. Vous obtenez votre niveau (A1–C1) et les leçons à revoir.',
    h1: 'Quel est votre niveau d’italien ?',
    eyebrow: 'Test de niveau gratuit',
    lead: 'Des phrases, de petits textes et quelques enregistrements. Le test s’adapte à vos réponses et vous indique à la fin votre niveau, de A1 à C1, et ce qu’il faut revoir.',
    fatti: ['Environ 10 minutes', 'Gratuit', 'Sans inscription'],
    inizio: {
      titolo: 'Par où commencer ?',
      aiuto: 'Choisissez la phrase qui vous ressemble le plus. Si nous commençons trop haut, le test redescend tout seul.',
      scelte: [
        ['a1', 'Je débute', 'Je connais quelques mots ou quelques phrases.'],
        ['a2', 'Je me débrouille', 'Je parle de moi, de ma famille et de ce que j’ai fait hier.'],
        ['b1', 'Je parle assez bien', 'Je raconte, j’explique et je donne mon avis.'],
      ],
      regola: 'Si vous ne connaissez pas une réponse, choisissez « Je ne sais pas » : le résultat sera plus précis.',
    },
    domanda: 'Question {n}',
    tipi: { frase: 'Complétez la phrase', situazione: 'Que choisissez-vous ?', lettura: 'Lisez et répondez', ascolto: 'Écoutez et répondez' },
    ascolta: 'Écouter',
    riascolta: 'Réécouter',
    audioErrore: 'L’enregistrement ne démarre pas. Vérifiez la connexion et réessayez, ou passez la question.',
    salta: 'Passer l’écoute',
    nonSo: 'Je ne sais pas',
    avanti: 'Suivant',
    indietro: 'Question précédente',
    riprendi: 'Vous avez un test en cours.',
    continua: 'Continuer le test',
    ricomincia: 'Recommencer',
    risultato: {
      sopra: 'Votre niveau d’italien',
      pre: 'Pré-A1',
      quasi: 'et déjà en bonne voie vers le {livello}',
      descrizioni: {
        pre: 'Vous êtes au tout début : le meilleur moment pour bien apprendre les bases. Commencez par les verbes *essere* et *avere*, les articles et les nombres.',
        a1: 'Vous comprenez des phrases simples et savez vous présenter, commander au bar et demander un renseignement.',
        a2: 'Vous vous débrouillez au quotidien et savez raconter ce que vous avez fait et ce que vous allez faire.',
        b1: 'Vous racontez, expliquez et donnez votre avis. En Italie, vous vous en sortez dans presque toutes les situations.',
        b2: 'Vous suivez de longues conversations, faites des hypothèses et défendez vos idées avec une certaine assurance.',
        c1: 'Vous comprenez les textes difficiles, les nuances et l’ironie, et vous savez choisir le ton juste.',
      },
      parlare: 'Le test ne mesure pas votre façon de parler : pour cela, il faut une conversation. À l’oral, votre niveau peut être un peu différent.',
      forti: 'Ici, vous avez bien répondu',
      ripassa: 'À revoir',
      ripassaVuoto: 'Aucune erreur : bravo ! Continuez avec les lectures de votre niveau.',
      inLezione: 'à voir en cours',
      leggi: 'Des lectures pour vous',
      tutte: 'Toutes les lectures {livello}',
      ctaTitolo: 'Et à l’oral ?',
      cta: 'Réservez un cours d’essai avec Martin ou Licia : nous partirons de votre résultat.',
      ctaBottone: 'Envoyer le résultat sur WhatsApp',
      risposte: 'Revoir toutes les réponses',
      tua: 'Votre réponse',
      giusta: 'Bonne réponse',
      testoAudio: 'Texte de l’enregistrement',
      rifai: 'Refaire le test avec d’autres questions',
    },
    livelliTitolo: 'Que signifie le résultat ?',
    livelli: [
      ['A1', 'Débutant', 'Des phrases simples : se présenter, commander, demander un renseignement.'],
      ['A2', 'Élémentaire', 'La vie quotidienne, le passé et les projets.'],
      ['B1', 'Intermédiaire', 'Raconter, expliquer, donner son avis.'],
      ['B2', 'Intermédiaire avancé', 'Hypothèses, discussions, textes longs.'],
      ['C1', 'Avancé', 'Nuances, ironie, italien soutenu.'],
    ],
    faqTitolo: 'Questions fréquentes',
    faq: [
      ['Comment fonctionne le test ?', 'Chaque niveau comporte huit épreuves : grammaire, situations, une lecture et une écoute. Avec au moins six bonnes réponses, vous passez au niveau suivant ; quand les questions deviennent trop difficiles, le test s’arrête. Certaines questions sont écrites pour les francophones : ce sont les pièges de la ressemblance entre les deux langues.'],
      ['Est-ce un certificat ?', 'Non. C’est une indication utile pour choisir quoi étudier. Les certificats officiels, comme le CILS, le CELI et le PLIDA, s’obtiennent en passant un examen.'],
      ['Puis-je le refaire ?', 'Oui, quand vous voulez. La fois suivante, les questions sont différentes.'],
      ['Que deviennent mes réponses ?', 'Elles restent dans votre navigateur. Nous ne les voyons pas, sauf si vous décidez de nous envoyer le résultat sur WhatsApp.'],
    ],
    noscript: 'Le test a besoin de JavaScript : activez-le dans votre navigateur et rechargez la page.',
    briciola: 'Test de niveau',
    box: ['Quel est votre niveau d’italien ?', 'Découvrez-le en 10 minutes : grammaire, lecture et écoute. Gratuit, sans inscription.', 'Faire le test'],
  },
  temi: `
avere Le verbe *avere*
essere Le verbe *essere*
ceci *C’è* et *ci sono*
articoli Les articles définis
presente Le présent des verbes réguliers
irregolari Le présent des verbes irréguliers
preposizioni Les prépositions simples
articolate Les prépositions contractées
aggettivi Les adjectifs
possessivi Les possessifs
passato Le *passato prossimo*
imperfetto L’imparfait
passatoimperfetto *Passato prossimo* ou imparfait ?
diretti Les pronoms directs
indiretti Les pronoms indirects
piacere Le verbe *piacere*
futuro Le futur simple
gerundio *Stare* + gérondif
sapere *Sapere* ou *conoscere* ?
condizionale Le conditionnel présent
imperativo L’impératif
combinati Les pronoms combinés
cine Les particules *ci* et *ne*
relativi Les pronoms relatifs (*che*, *cui*, *il cui*)
trapassato Le plus-que-parfait
futuroanteriore Le futur antérieur
comparativi Le comparatif et le superlatif
connettivi Les connecteurs
congiuntivo Le subjonctif présent
ipotetico Les phrases avec *se*
passiva La forme passive et le *si*
condizionalepassato Le conditionnel passé
congiuntivoimperfetto Le subjonctif imparfait
congiuntivotrapassato Le subjonctif passé et plus-que-parfait
pronominali *Farcela*, *andarsene* et les autres
implicite Gérondif et participe à la place d’une phrase
remoto Le *passato remoto*
registro Italien formel et informel
espressioni Les expressions idiomatiques
falsiamici Les faux amis
conversazione Les phrases de la conversation
lettura La compréhension écrite
ascolto La compréhension orale`,
  perche: `
a1-1a Pour l’âge on utilise *avere*, comme en français : *ho ventotto anni*.
a1-1b « Il y a » a deux formes : *c’è* pour une chose, *ci sono* pour plusieurs.
a1-2a Devant z, l’article masculin est *lo* : *lo zaino*.
a1-2b *Occhiali* est masculin pluriel et commence par une voyelle : *gli occhiali*.
a1-3a Anna et Paolo = ils : *loro lavorano*.
a1-3b Marta et moi = nous : *noi andiamo*.
a1-4a « Chez Paolo » se dit *da Paolo* : *ceno da Paolo*.
a1-4b Pour l’heure on utilise *alle* (a + le) : *alle otto*.
a1-5a *Magliette* est féminin pluriel, l’adjectif aussi : *bianche*. Le pluriel ne se fait pas avec -s.
a1-5b *Sorella* est féminin singulier : *mia sorella*, sans article.
a1-6a Au bar, il suffit de dire ce que l’on veut et d’ajouter *per favore*.
a1-6b *Come va?* signifie « comment ça va ? » : *bene, benissimo, così così*…
a1-7a Giulia écrit qu’elle arrive à sept heures, pas à six heures et demie.
a1-7b Le samedi, elle n’est ouverte que le matin ; à quatorze heures, elle est fermée les autres jours aussi.
a1-8a La serveuse dit *quattro euro e venti* : 4,20.
a1-8b *Le nove meno un quarto*, c’est neuf heures moins le quart : 8 h 45.
a2-1a « Il a été » se dit avec *essere* en italien : *è stato*. *Ha stato* n’existe pas.
a2-1b Avec *le* devant le verbe, le participe s’accorde, comme dans « je les ai mises » : *le ho messe*.
a2-2a Une habitude du passé se met à l’imparfait : *ogni estate andavo*.
a2-2b Après *mentre*, l’action est en cours : imparfait. Le téléphone qui sonne est le fait nouveau.
a2-3a J’offre un livre à Marco : à lui = *gli*. En français « lui » vaut pour les deux, en italien *le* est seulement « à elle ».
a2-3b *Il pane* est masculin singulier : *lo compro io*.
a2-4a Le verbe s’accorde avec ce que l’on aime : *i gatti piacciono*, les chats plaisent.
a2-4b Eux, au futur : *vivranno*.
a2-5a Pour une action en cours (« être en train de ») on utilise *stare* + gérondif : *sto mangiando*.
a2-5b Pour ce que l’on a appris, *sapere* + infinitif : *sa nuotare*.
a2-6a Faux ami : *la cantina* est la cave. La cantine se dit *la mensa*.
a2-6b *Ti va…?* est une invitation (« ça te dit… ? »). Pour refuser poliment : *mi dispiace, non posso*.
a2-7a Le chauffage ne marchait pas, c’est pourquoi le voisin leur a prêté un poêle.
a2-7b Sans ascenseur, on prend l’escalier, donc on monte à pied.
a2-8a L’annonce dit : pas de la voie trois, mais de la voie huit.
a2-8b Paola dit *compra i biglietti*. C’est elle qui prend le bus, et elle remboursera Marco.
b1-1a Pour donner un conseil, *al tuo posto* (« à ta place ») demande le conditionnel : *parlerei*.
b1-1b Avec *Signora*, on emploie le *Lei* de politesse : *si accomodi*. Le « vous » français devient une troisième personne.
b1-2a À Sara + les clés = *gliele*, un seul mot.
b1-2b *Ne* correspond au « en » français : *ne bevo tre* = j’en bois trois.
b1-3a « Dont » se dit *di cui* : *il libro di cui ti ho parlato*.
b1-3b Sans préposition, on utilise *che* : *il film che abbiamo visto*.
b1-4a Le train est parti avant notre arrivée : plus-que-parfait, avec *essere*.
b1-4b Une action future terminée avant une autre : futur antérieur, *avremo finito*.
b1-5a Entre deux infinitifs, la comparaison se fait avec *che*.
b1-5b Le superlatif : *la persona più simpatica del gruppo*, sans répéter l’article devant *più*.
b1-6a La deuxième partie s’oppose à la première : il faut *però* ou *ma*.
b1-6b *In bocca al lupo!* (« dans la gueule du loup ») se dit pour souhaiter bonne chance.
b1-7a À pied, il a découvert de nouvelles choses et arrive plus détendu au travail : il n’est pas pressé de récupérer la voiture.
b1-7b Dix minutes par jour aident plus que deux heures le dimanche.
b1-8a Le livreur est passé, mais n’a trouvé personne.
b1-8b C’est la tante qui s’occupe du dessert (*ci pensa la zia*) : Giorgio, s’il veut, apporte le pain.
b2-1a Après *non credo che*, on emploie le subjonctif, comme en français : *abbia*.
b2-1b *Purché* (« pourvu que ») introduit une condition et demande le subjonctif.
b2-2a « Si j’avais » est un imparfait en français, mais l’italien veut le subjonctif imparfait : *se avessi*, puis le conditionnel.
b2-2b Hypothèse impossible, dans le passé : *se* + subjonctif plus-que-parfait, puis conditionnel passé.
b2-3a Le pont ne construit pas : il est construit par quelqu’un. Il faut la forme passive.
b2-3b Avec ce *si*, le verbe s’accorde avec la chose : *si preparano dolci*. Avec « on », le français reste au singulier.
b2-4a « Il a dit qu’il reviendrait » : pour le futur vu du passé, l’italien emploie le conditionnel passé, *sarebbe tornato*.
b2-4b Après *vorrei che*, on emploie le subjonctif imparfait : *dicessi*.
b2-5a *Farcela* signifie y arriver, avoir la force : *non ce la faccio più* = je n’en peux plus.
b2-5b *Andarsene* (« s’en aller ») au *passato prossimo* : *se n’è andato*.
b2-6a Un e-mail formel demande le *Lei* et une formule comme *cordiali saluti*.
b2-6b Avoir la tête dans les nuages, c’est être distrait, comme en français.
b2-7a Le texte reconnaît les avantages, puis pose une limite : cela ne marche pas partout.
b2-7b Les cerises « étaient tout un discours » : le grand-père parlait par ses gestes.
b2-8a L’appartement est au premier étage, au-dessus d’un bar : le problème, c’est le bruit.
b2-8b *Tenere un corso* signifie enseigner : depuis septembre, c’est elle la professeure.
c1-1a Avec *pensavo che*, un fait antérieur demande le subjonctif plus-que-parfait : *foste partiti*.
c1-1b Un souhait impossible, dans le passé : *magari* (« si seulement ») + subjonctif plus-que-parfait.
c1-2a *Sebbene* signifie « bien que » et demande le subjonctif.
c1-2b *Qualora* est un « si » formel (« au cas où ») et demande le subjonctif.
c1-3a Le participe absolu s’accorde avec le nom : *terminata la riunione* = une fois la réunion terminée.
c1-3b *Pur* demande le gérondif : *pur essendo stanchissima* = bien qu’elle fût très fatiguée.
c1-4a Le *passato remoto* de *divenire* est irrégulier : *divenne*.
c1-4b Le *passato remoto* de *mettersi* est irrégulier : *si mise*.
c1-5a « Dont les romans » : article + *cui* + nom, *i cui romanzi*.
c1-5b *Non volerne sapere* contient *ne* : *non voglio saperne più niente*.
c1-6a « Un trou dans l’eau » est une tentative qui n’aboutit à rien, un coup d’épée dans l’eau.
c1-6b Une loi *entra in vigore* ; *roba*, *’sta* et *mi sa* appartiennent à la langue parlée.
c1-7a L’ironie est dans la fin : la montre ne sait pas compter ce qui importe, comme trois heures de rires.
c1-7b La « rouille », c’est la négligence, la « croissance », c’est le changement : il ne faut pas les confondre.
c1-8a *Nero su bianco* signifie noir sur blanc, par écrit : elle veut les dates écrites avant de signer.
c1-8b L’acoustique *lasciava a desiderare* (laissait à désirer), mais le pianiste, elle le suivrait n’importe où.`,
};
