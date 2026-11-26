import type { InitialLearningSequence } from "./catalog-types";

// Séquence PSE de T AAGA — module A2 « Le sommeil, un rythme biologique » du
// programme de PSE en CAP.
// Traçabilité complète des sources : docs/mapping-pedagogique-t-aaga-seq3-6.md
//
// Contenu repris des séances 1 et 2 de la séquence 5 de l’enseignante
// (CAP/CAP AAGA - PSE/Sequences/Sequence_5), qui traite les modules A2 et A7 :
// les séances 3 à 5 forment la séquence A7 (pse-taaga-a7.ts). Les huit verbes
// de consigne (Identifier, Repérer, Citer, Indiquer, Classer, Comparer,
// Expliquer, Justifier) font l’objet d’une activité de décodage placée en tout
// début de séquence.
//
// Vigilance de l’enseignante reprise telle quelle : on travaille sur le
// personnage de Noa, jamais sur les nuits des élèves.
export const pseTAagaA2Sequence: InitialLearningSequence = {
  title: "A2. Le sommeil, un rythme biologique",
  description:
    "Tu vas comprendre ce qui se passe dans ton corps pendant la nuit et pourquoi bien dormir te protège, toi et les résidents des Glycines, quand tu travailles en horaires décalés.",
  lessons: [
    {
      title: "Identifier les cycles et les rôles du sommeil",
      description:
        "Tu vas apprendre comment ton horloge interne règle le sommeil et à quoi sert chaque phase d’une nuit.",
      activities: [
        {
          title: "Décodage des consignes : les verbes de la séquence",
          type: "matching",
          instructions: "Identifier le sens exact de chaque verbe de consigne utilisé dans la séquence.",
          payload: {
            prompt: "Chaque verbe de consigne attend une réponse précise. Relie chaque verbe à son sens exact.",
            pairs: [
              { id: "identifier", left: "Identifier", right: "Reconnaître et nommer" },
              { id: "reperer", left: "Repérer", right: "Examiner avec précision, puis lister" },
              { id: "citer", left: "Citer", right: "Nommer précisément des éléments, sans les expliquer" },
              { id: "indiquer", left: "Indiquer", right: "Donner un renseignement" },
              { id: "classer", left: "Classer", right: "Ranger des éléments dans l’ordre ou la manière indiquée" },
              { id: "comparer", left: "Comparer", right: "Présenter les points communs et les différences" },
              { id: "expliquer", left: "Expliquer", right: "Rendre clair et compréhensible un phénomène" },
              { id: "justifier", left: "Justifier", right: "Trouver dans ses connaissances ou les documents la preuve d’une affirmation" },
            ],
            explanation: "Ces huit verbes reviennent dans toute la séquence. Repérer le verbe avant de répondre permet de savoir ce qui est vraiment attendu.",
          },
        },
        {
          title: "À retenir : une nuit de sommeil",
          type: "content",
          instructions: "Repérer les quatre phases d’un cycle de sommeil présentées dans la fiche.",
          payload: {
            body: "Aux Glycines, tu alternes des postes du matin, avec une prise de poste à 6 h, et des postes du soir. Ce matin, tu bâilles pendant les transmissions. Ta collègue te dit : « Tu as raté ton sommeil profond, ça se voit ! »\n\nUn rythme biologique est un phénomène du corps qui se répète à intervalles réguliers, comme le rythme cardiaque ou l’alternance veille et sommeil.\n\nLe sommeil suit le rythme circadien : un rythme d’environ 24 heures, réglé par une horloge interne située dans le cerveau et par la lumière.\n\nDans l’obscurité, le cerveau fabrique la mélatonine, l’hormone qui favorise l’endormissement. La lumière, et celle des écrans le soir, freine la mélatonine et retarde l’endormissement.\n\nUne nuit compte 3 à 6 cycles. Un cycle dure environ 90 minutes. Chaque cycle enchaîne quatre phases :\n1. l’endormissement ;\n2. le sommeil lent léger ;\n3. le sommeil lent profond ;\n4. le sommeil paradoxal, pendant lequel on rêve le plus.\n\nLe sommeil lent profond assure la récupération physique : il répare les muscles et les défenses du corps.\n\nLe sommeil paradoxal assure la récupération mentale : il trie les souvenirs, aide la mémoire et apaise les émotions.\n\nLe sommeil profond est long en début de nuit ; le sommeil paradoxal s’allonge au petit matin. Se coucher trop tard fait perdre une partie du sommeil le plus réparateur pour le corps.\n\nExemple : Noa, 19 ans, se couche à 23 h et se lève à 7 h. Il fait 5 cycles d’environ 90 minutes.",
          },
        },
        {
          title: "Défi 01 : pourquoi j’ai sommeil le soir",
          type: "qcm",
          instructions: "Repérer ce qui déclenche l’envie de dormir.",
          payload: {
            question: "Qu’est-ce qui déclenche l’envie de dormir quand la nuit tombe ?",
            choices: [
              { id: "melatonine", label: "L’obscurité, qui fait fabriquer la mélatonine par le cerveau" },
              { id: "repas", label: "Le repas du soir, qui fatigue l’estomac" },
              { id: "ecrans", label: "La lumière des écrans" },
            ],
            correctChoiceIds: ["melatonine"],
            explanation: "Dans l’obscurité, le cerveau fabrique la mélatonine, l’hormone qui favorise l’endormissement. La lumière des écrans fait l’inverse : elle la freine.",
          },
        },
        {
          title: "Défi 02 : la durée d’un cycle",
          type: "qcm",
          instructions: "Indiquer la durée moyenne d’un cycle de sommeil.",
          payload: {
            question: "Combien de temps dure en moyenne un cycle de sommeil ?",
            choices: [
              { id: "90", label: "Environ 90 minutes" },
              { id: "10", label: "Environ 10 minutes" },
              { id: "8h", label: "Toute la nuit, soit 8 heures" },
            ],
            correctChoiceIds: ["90"],
            explanation: "Un cycle dure environ 90 minutes. Une nuit en compte 3 à 6.",
          },
        },
        {
          title: "Défi 03 : la nuit de Noa",
          type: "qcm",
          instructions: "Indiquer le nombre de cycles de la nuit de Noa.",
          payload: {
            question: "Noa se couche à 23 h et se lève à 7 h, avec des cycles d’environ 90 minutes. Combien de cycles fait-il ?",
            choices: [
              { id: "5", label: "5 cycles" },
              { id: "2", label: "2 cycles" },
              { id: "12", label: "12 cycles" },
            ],
            correctChoiceIds: ["5"],
            explanation: "8 heures de nuit, c’est 480 minutes. Avec l’endormissement, cela fait environ 5 cycles de 90 minutes.",
          },
        },
        {
          title: "Jeu : les phases d’un cycle dans l’ordre",
          type: "matching",
          instructions: "Classer les phases d’un cycle de sommeil dans l’ordre.",
          payload: {
            prompt: "Relie chaque place du cycle à la phase qui l’occupe.",
            pairs: [
              { id: "p1", left: "1re phase", right: "L’endormissement" },
              { id: "p2", left: "2e phase", right: "Le sommeil lent léger" },
              { id: "p3", left: "3e phase", right: "Le sommeil lent profond" },
              { id: "p4", left: "4e phase", right: "Le sommeil paradoxal" },
            ],
            explanation: "Chaque cycle enchaîne ces quatre phases, puis un nouveau cycle commence.",
          },
        },
        {
          title: "Jeu : à quoi sert chaque phase",
          type: "sorting",
          instructions: "Classer chaque rôle sous la phase du sommeil qui l’assure.",
          payload: {
            prompt: "Classe chaque rôle : sommeil lent profond ou sommeil paradoxal.",
            categories: [
              { id: "profond", label: "Sommeil lent profond" },
              { id: "paradoxal", label: "Sommeil paradoxal" },
            ],
            items: [
              { id: "muscles", label: "Réparer les muscles après une journée de transferts", categoryId: "profond" },
              { id: "defenses", label: "Renforcer les défenses du corps", categoryId: "profond" },
              { id: "physique", label: "Assurer la récupération physique", categoryId: "profond" },
              { id: "memoire", label: "Fixer dans la mémoire les consignes de la journée", categoryId: "paradoxal" },
              { id: "emotions", label: "Apaiser les émotions", categoryId: "paradoxal" },
              { id: "reves", label: "Le moment où l’on rêve le plus", categoryId: "paradoxal" },
            ],
            explanation: "Le sommeil lent profond répare le corps : c’est la récupération physique. Le sommeil paradoxal fait travailler le cerveau : c’est la récupération mentale.",
          },
        },
        {
          title: "Jeu : les mots du sommeil",
          type: "matching",
          instructions: "Identifier le sens exact de chaque mot de la séance.",
          payload: {
            prompt: "Relie chaque mot à sa définition.",
            pairs: [
              { id: "rythme", left: "Rythme biologique", right: "Phénomène du corps qui se répète à intervalles réguliers" },
              { id: "circadien", left: "Rythme circadien", right: "Rythme d’environ 24 heures, réglé par l’horloge interne et la lumière" },
              { id: "cycle", left: "Cycle du sommeil", right: "Suite des phases du sommeil, d’environ 90 minutes" },
              { id: "melatonine", left: "Mélatonine", right: "Hormone fabriquée dans l’obscurité, qui favorise l’endormissement" },
              { id: "physique", left: "Récupération physique", right: "Réparation du corps, surtout pendant le sommeil lent profond" },
              { id: "mentale", left: "Récupération mentale", right: "Tri des souvenirs et apaisement des émotions, surtout en sommeil paradoxal" },
            ],
            explanation: "Ces mots permettent d’expliquer précisément ce que fait le sommeil, dans une réponse rédigée.",
          },
        },
        {
          title: "Défi 04 : les consignes oubliées",
          type: "qcm",
          instructions: "Expliquer pourquoi un agent qui dort mal oublie plus facilement les consignes.",
          payload: {
            question: "Pourquoi un agent qui dort mal oublie-t-il plus facilement les consignes données aux transmissions ?",
            choices: [
              { id: "paradoxal", label: "Il manque de sommeil paradoxal, qui aide la mémoire" },
              { id: "muscles", label: "Ses muscles sont trop fatigués pour écouter" },
              { id: "rien", label: "Le sommeil n’a aucun lien avec la mémoire" },
            ],
            correctChoiceIds: ["paradoxal"],
            explanation: "Le sommeil paradoxal trie les souvenirs et aide la mémoire. Mal dormir gêne la récupération mentale.",
          },
        },
        {
          title: "Défi 05 : six heures, c’est pareil",
          type: "qcm",
          instructions: "Justifier pourquoi deux nuits de six heures ne se valent pas.",
          payload: {
            question: "Noa dit : « Dormir de 2 h à 8 h, c’est pareil que de minuit à 6 h : six heures dans les deux cas. » A-t-il raison ?",
            choices: [
              { id: "non", label: "Non : le sommeil profond est surtout en début de nuit ; en se couchant à 2 h, il en perd une partie" },
              { id: "oui", label: "Oui : seule la durée compte" },
              { id: "mieux", label: "Non : dormir de 2 h à 8 h est toujours plus reposant" },
            ],
            correctChoiceIds: ["non"],
            explanation: "Le sommeil suit le rythme circadien. En se couchant à 2 h, Noa décale ses cycles et perd une partie du sommeil lent profond, le plus réparateur pour le corps.",
          },
        },
        {
          title: "Vrai ou faux : le rythme de 24 heures",
          type: "true_false",
          instructions: "Indiquer si l’affirmation décrit bien le rythme circadien.",
          payload: {
            statement: "Le rythme circadien est un rythme d’environ 24 heures, réglé par l’horloge interne et par la lumière.",
            correctAnswer: true,
            explanation: "Vrai : il suit l’alternance du jour et de la nuit.",
          },
        },
        {
          title: "Vrai ou faux : un seul long sommeil",
          type: "true_false",
          instructions: "Expliquer comment s’organise une nuit de sommeil.",
          payload: {
            statement: "Une nuit de sommeil est un seul long bloc, toujours identique du début à la fin.",
            correctAnswer: false,
            explanation: "Faux : une nuit compte 3 à 6 cycles d’environ 90 minutes. Le sommeil profond domine en début de nuit, le sommeil paradoxal au petit matin.",
          },
        },
        {
          title: "Vrai ou faux : réparer le corps",
          type: "true_false",
          instructions: "Comparer le rôle du sommeil lent profond et celui du sommeil paradoxal.",
          payload: {
            statement: "C’est surtout pendant le sommeil lent profond que le corps récupère physiquement.",
            correctAnswer: true,
            explanation: "Vrai : le sommeil lent profond répare le corps, alors que le sommeil paradoxal fait surtout travailler la mémoire et les émotions.",
          },
        },
        {
          title: "Vrai ou faux : les écrans du soir",
          type: "true_false",
          instructions: "Justifier la réponse à partir du rôle de la mélatonine.",
          payload: {
            statement: "Regarder des vidéos sur son téléphone au lit aide à s’endormir plus vite.",
            correctAnswer: false,
            explanation: "Faux : la lumière des écrans freine la fabrication de mélatonine, l’hormone qui favorise l’endormissement. On s’endort plus tard.",
          },
        },
      ],
    },
    {
      title: "Repérer les risques du manque de sommeil",
      description:
        "Tu vas apprendre ce que le manque de sommeil change dans ton travail aux Glycines et comment retrouver un sommeil qui répare.",
      activities: [
        {
          title: "À retenir : quand le sommeil manque",
          type: "content",
          instructions: "Citer les conséquences du manque de sommeil présentées dans la fiche.",
          payload: {
            body: "Cette semaine aux Glycines, Noa alterne des postes du matin (début à 6 h) et des postes du soir (fin à 21 h 30). Jeudi, il a failli se tromper de chariot de soins tant il somnolait. L’infirmière coordinatrice lui propose de faire le point sur son sommeil.\n\nLe journal de Noa :\n• lundi, poste de 6 h : couché à 23 h 30, levé à 4 h 45, soit 5 h 15 de sommeil. Paupières lourdes vers 11 h ;\n• mardi, poste de 6 h : couché à 23 h, levé à 4 h 45, soit 5 h 45. Il oublie une transmission ;\n• jeudi, poste du soir : couché à 0 h 30, endormi vers 1 h 15 ;\n• vendredi, poste de 6 h : levé à 4 h 45, soit 3 h 30 de sommeil. Presque une erreur de chariot, et il pique du nez au feu rouge.\n\nPour un adulte, au moins 7 heures de sommeil par nuit sont habituellement recommandées. En dessous, une dette de sommeil s’accumule.\n\nLe manque de sommeil entraîne la somnolence, c’est-à-dire l’envie de dormir dans la journée, une baisse d’attention, de l’irritabilité et des défenses affaiblies.\n\nAu travail, il provoque des erreurs, des oublis, des gestes moins sûrs pendant les transferts, des accidents du travail et des accidents de trajet. C’est un risque pour toi et pour les résidents.\n\nL’enchaînement d’un poste du soir puis d’un poste du matin raccourcit fortement la nuit. Le travail posté, organisé en postes qui se relaient, décale le rythme circadien.\n\nL’hygiène du sommeil aide à récupérer : horaires réguliers, écrans coupés une heure avant le coucher, pas d’excitants le soir (café, boissons énergisantes, alcool), chambre sombre et calme, sieste courte.\n\nL’organisation du planning compte aussi : il relève de l’employeur, mais l’agent peut signaler un enchaînement trop difficile.",
          },
        },
        {
          title: "Défi 06 : la nuit du vendredi",
          type: "qcm",
          instructions: "Indiquer la durée de sommeil de Noa avant son poste du vendredi.",
          payload: {
            question: "Jeudi soir, Noa s’endort vers 1 h 15. Vendredi, il se lève à 4 h 45. Combien de temps a-t-il dormi ?",
            choices: [
              { id: "3h30", label: "3 h 30" },
              { id: "5h15", label: "5 h 15" },
              { id: "7h", label: "7 heures" },
            ],
            correctChoiceIds: ["3h30"],
            explanation: "De 1 h 15 à 4 h 45, il y a 3 h 30. C’est deux fois moins que les 7 heures recommandées.",
          },
        },
        {
          title: "Défi 07 : les signes dans le journal",
          type: "qcm",
          instructions: "Repérer dans le journal de Noa les signes du manque de sommeil.",
          payload: {
            question: "Quels signes du manque de sommeil apparaissent dans le journal de Noa ? Plusieurs réponses sont possibles.",
            choices: [
              { id: "paupieres", label: "Les paupières lourdes vers 11 h" },
              { id: "oubli", label: "L’oubli d’une transmission" },
              { id: "chariot", label: "La presque erreur de chariot" },
              { id: "volant", label: "Il pique du nez au feu rouge" },
              { id: "faim", label: "Il a très faim à midi" },
            ],
            correctChoiceIds: ["paupieres", "oubli", "chariot", "volant"],
            explanation: "Somnolence, oubli, erreur, endormissement au volant : ce sont les signes et les conséquences du manque de sommeil. La faim n’est pas citée dans le journal.",
          },
        },
        {
          title: "Jeu : les conséquences du manque de sommeil",
          type: "sorting",
          instructions: "Classer chaque conséquence selon la personne ou le domaine touché.",
          payload: {
            prompt: "Classe chaque conséquence du manque de sommeil de Noa.",
            categories: [
              { id: "sante", label: "Ma santé" },
              { id: "travail", label: "Mon travail" },
              { id: "autres", label: "Les résidents et les autres" },
            ],
            items: [
              { id: "irritable", label: "Je deviens irritable", categoryId: "sante" },
              { id: "defenses", label: "Mes défenses contre les microbes s’affaiblissent", categoryId: "sante" },
              { id: "somnolence", label: "Je somnole dans la journée", categoryId: "sante" },
              { id: "oubli", label: "J’oublie une transmission", categoryId: "travail" },
              { id: "chariot", label: "Je me trompe de chariot de soins", categoryId: "travail" },
              { id: "attention", label: "Mon attention baisse pendant le service", categoryId: "travail" },
              { id: "transfert", label: "Un geste moins sûr pendant le transfert de Mme Rose", categoryId: "autres" },
              { id: "route", label: "Un accident de la route sur le trajet", categoryId: "autres" },
              { id: "soin", label: "Une erreur de soin pour un résident", categoryId: "autres" },
            ],
            explanation: "Le manque de sommeil touche ta santé, la qualité de ton travail et la sécurité des autres. Les conséquences les plus graves sont l’erreur de soin et l’accident sur la route.",
          },
        },
        {
          title: "Défi 08 : soir puis matin",
          type: "qcm",
          instructions: "Expliquer pourquoi l’enchaînement d’un poste du soir puis d’un poste du matin est dangereux.",
          payload: {
            question: "Pourquoi l’enchaînement poste du soir (fin à 21 h 30) puis poste du matin (début à 6 h) est-il dangereux ?",
            choices: [
              { id: "nuit", label: "La nuit est très courte : l’agent perd plusieurs cycles et sa dette de sommeil augmente" },
              { id: "faim", label: "L’agent n’a pas le temps de dîner" },
              { id: "rien", label: "Il n’est pas dangereux si l’agent est jeune" },
            ],
            correctChoiceIds: ["nuit"],
            explanation: "Couché après minuit et levé vers 4 h 45, l’agent dort 3 à 4 heures. La nuit perd plusieurs cycles : somnolence, erreurs et accidents deviennent plus probables.",
          },
        },
        {
          title: "Jeu : favorable ou défavorable au sommeil",
          type: "sorting",
          instructions: "Classer chaque habitude selon son effet sur le sommeil.",
          payload: {
            prompt: "La veille d’un poste de 6 h, classe chaque habitude.",
            categories: [
              { id: "favorable", label: "Favorable au sommeil" },
              { id: "defavorable", label: "Défavorable au sommeil" },
            ],
            items: [
              { id: "tot", label: "Se coucher dès le retour à la maison", categoryId: "favorable" },
              { id: "ecrans-off", label: "Couper les écrans une heure avant de dormir", categoryId: "favorable" },
              { id: "sombre", label: "Dormir dans une chambre sombre et calme", categoryId: "favorable" },
              { id: "reguliers", label: "Garder des horaires de coucher réguliers", categoryId: "favorable" },
              { id: "sieste", label: "Faire une sieste courte en début d’après-midi", categoryId: "favorable" },
              { id: "videos", label: "Regarder des vidéos au lit", categoryId: "defavorable" },
              { id: "cafe", label: "Boire un café à 21 h", categoryId: "defavorable" },
              { id: "energisante", label: "Boire une boisson énergisante le soir", categoryId: "defavorable" },
              { id: "alcool", label: "Boire de l’alcool pour s’endormir", categoryId: "defavorable" },
            ],
            explanation: "L’hygiène du sommeil, c’est des horaires réguliers, pas d’écrans ni d’excitants le soir et une chambre sombre et calme. L’alcool fait parfois s’endormir, mais il perturbe le sommeil.",
          },
        },
        {
          title: "Jeu : les mots du manque de sommeil",
          type: "matching",
          instructions: "Identifier le sens exact de chaque mot de la séance.",
          payload: {
            prompt: "Relie chaque mot à sa définition.",
            pairs: [
              { id: "dette", left: "Dette de sommeil", right: "Manque de sommeil accumulé quand on dort moins que ses besoins" },
              { id: "somnolence", left: "Somnolence", right: "Envie de dormir pendant la journée" },
              { id: "poste", left: "Travail posté", right: "Organisation en postes qui se relaient : matin, soir, nuit" },
              { id: "hygiene", left: "Hygiène du sommeil", right: "Habitudes qui favorisent un sommeil récupérateur" },
              { id: "prevention", left: "Prévention individuelle", right: "Ce que chacun peut faire pour protéger sa santé" },
            ],
            explanation: "Ces mots permettent d’expliquer les risques du manque de sommeil et les mesures pour s’en protéger.",
          },
        },
        {
          title: "Défi 09 : deux mesures pour Noa",
          type: "qcm",
          instructions: "Justifier le choix des deux mesures les plus utiles à Noa.",
          payload: {
            question: "Noa enchaîne un poste du soir et un poste du matin. Quelles deux mesures lui conseilles-tu ?",
            choices: [
              { id: "deux", label: "Se coucher dès le retour du poste du soir, écrans coupés, et demander au planning d’éviter l’enchaînement soir puis matin" },
              { id: "energisante", label: "Boire une boisson énergisante le matin et récupérer le week-end" },
              { id: "rien", label: "Ne rien changer : le corps s’habitue" },
            ],
            correctChoiceIds: ["deux"],
            explanation: "Une mesure individuelle, l’hygiène du sommeil, et une mesure d’organisation, le planning. Aucune habitude ne compense une nuit de 3 h 30 : l’organisation du travail compte aussi.",
          },
        },
        {
          title: "Vrai ou faux : sept heures",
          type: "true_false",
          instructions: "Indiquer si ce repère de sommeil est exact.",
          payload: {
            statement: "Pour un adulte, au moins 7 heures de sommeil par nuit sont habituellement recommandées.",
            correctAnswer: true,
            explanation: "Vrai : en dessous, une dette de sommeil s’accumule.",
          },
        },
        {
          title: "Vrai ou faux : récupérer le week-end",
          type: "true_false",
          instructions: "Justifier la réponse à partir des conséquences du manque de sommeil.",
          payload: {
            statement: "Ce n’est pas grave de dormir 4 heures avant un poste, puisqu’on peut récupérer le week-end.",
            correctAnswer: false,
            explanation: "Faux : la somnolence est là dès le poste du matin. Le risque d’erreur, de transfert raté ou d’accident sur la route existe tout de suite.",
          },
        },
        {
          title: "Vrai ou faux : la somnolence au volant",
          type: "true_false",
          instructions: "Expliquer le lien entre manque de sommeil et accident de trajet.",
          payload: {
            statement: "Le manque de sommeil augmente le risque d’accident sur la route du travail.",
            correctAnswer: true,
            explanation: "Vrai : la somnolence diminue l’attention et les réflexes. Noa a piqué du nez au feu rouge après une nuit de 3 h 30.",
          },
        },
        {
          title: "Vrai ou faux : la boisson énergisante",
          type: "true_false",
          instructions: "Justifier la réponse à partir des règles d’hygiène du sommeil.",
          payload: {
            statement: "Une boisson énergisante remplace une nuit de sommeil.",
            correctAnswer: false,
            explanation: "Faux : elle masque la fatigue sans la réparer, et la caféine perturbe le sommeil suivant.",
          },
        },
      ],
    },
  ],
};
