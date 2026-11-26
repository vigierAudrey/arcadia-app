import type { InitialLearningSequence } from "./catalog-types";

// Séquence PSE de T AAGA — module A7 « L’alimentation adaptée à son
// activité » du programme de PSE en CAP.
// Traçabilité complète des sources : docs/mapping-pedagogique-t-aaga-seq3-6.md
//
// Contenu repris des séances 3, 4 et 5 de la séquence 5 de l’enseignante
// (CAP/CAP AAGA - PSE/Sequences/Sequence_5). Les huit verbes de consigne
// (Identifier, Repérer, Citer, Indiquer, Classer, Comparer, Expliquer,
// Justifier) font l’objet d’une activité de décodage placée en tout début de
// séquence.
//
// ⚠️ Les « besoins de construction » ne figurent pas parmi les notions clés du
// programme (qui nomme les besoins énergétiques et fonctionnels). Ils sont
// repris tels que le cours de l’enseignante les présente, d’après les manuels
// CAP, pour classer les protéines et le calcium. Voir la fiche de mapping.
//
// Vigilance de l’enseignante reprise telle quelle : on analyse les journées de
// Noa et de Lisa, jamais celles des élèves, sans jugement sur le poids.
export const pseTAagaA7Sequence: InitialLearningSequence = {
  title: "A7. L’alimentation adaptée à son activité",
  description:
    "Tu vas apprendre à composer des repas qui couvrent tes besoins et à faire de bons choix malgré les horaires décalés des Glycines, pour toi comme pour les résidents.",
  lessons: [
    {
      title: "Repérer les besoins alimentaires du corps",
      description:
        "Tu vas apprendre à quoi sert ce que tu manges et à reconnaître une alimentation équilibrée.",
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
          title: "À retenir : manger, c’est couvrir des besoins",
          type: "content",
          instructions: "Repérer les trois familles de besoins présentées dans la fiche.",
          payload: {
            body: "À la pause de 10 h aux Glycines, Noa avale un soda et une barre chocolatée : « Ça cale. » La diététicienne, venue évaluer les menus des résidents, sourit : « Ça remplit, mais ça ne couvre pas tes besoins. »\n\nLe besoin nutritionnel, c’est la quantité d’énergie et de nutriments dont le corps a besoin chaque jour. Manger sert à couvrir trois familles de besoins :\n• les besoins énergétiques, pour bouger et tenir ton poste : glucides et lipides ;\n• les besoins de construction, pour fabriquer et réparer le corps (muscles, os, cicatrisation) : protéines et calcium ;\n• les besoins fonctionnels, pour que le corps fonctionne bien (défenses, transit) : vitamines, minéraux, fibres et eau.\n\nUn aliment est ce que tu manges : du pain, du poulet, une pomme. Un nutriment est ce que la digestion en extrait et que le sang distribue : glucides, lipides, protéines, vitamines, minéraux.\n\nLes besoins varient selon l’âge, l’activité physique et l’état physiologique, c’est-à-dire l’état du corps : croissance, grossesse, allaitement, maladie, vieillissement. Ce sont les facteurs de variation.\n\nExemple : Mme Rose, résidente des Glycines, bouge peu. Elle a besoin de moins d’énergie, mais d’autant de protéines et de calcium pour garder ses muscles et ses os.\n\nAucun aliment ne contient tout : c’est la variété des groupes alimentaires (fruits et légumes, féculents, produits laitiers, viandes poissons œufs, matières grasses) qui assure l’équilibre.\n\nLe PNNS (PNNS signifie programme national nutrition santé) donne les repères officiels pour les adultes :\n• augmenter : au moins 5 fruits et légumes par jour, des légumineuses au moins 2 fois par semaine, une petite poignée de fruits à coque non salés par jour ;\n• aller vers : le fait maison, les féculents complets, 2 produits laitiers par jour ;\n• réduire : les produits et boissons sucrés, le sel, la charcuterie, la viande rouge, l’alcool ;\n• bouger : au moins 30 minutes d’activité physique, 5 jours par semaine.",
          },
        },
        {
          title: "Jeu : les trois familles de besoins",
          type: "sorting",
          instructions: "Classer chaque situation selon la famille de besoins qu’elle illustre.",
          payload: {
            prompt: "Pourquoi le corps a-t-il besoin de manger ? Classe chaque situation.",
            categories: [
              { id: "energie", label: "Besoins énergétiques" },
              { id: "construction", label: "Besoins de construction" },
              { id: "fonctionnels", label: "Besoins fonctionnels" },
            ],
            items: [
              { id: "transferts", label: "Tenir une matinée de transferts", categoryId: "energie" },
              { id: "marcher", label: "Marcher dans les couloirs en poussant un fauteuil", categoryId: "energie" },
              { id: "cicatriser", label: "Cicatriser une petite coupure", categoryId: "construction" },
              { id: "os", label: "Renouveler les os", categoryId: "construction" },
              { id: "defenses", label: "Garder de bonnes défenses contre les microbes", categoryId: "fonctionnels" },
              { id: "transit", label: "Avoir un bon transit intestinal", categoryId: "fonctionnels" },
            ],
            explanation: "L’énergie vient surtout des glucides et des lipides. La construction demande des protéines et du calcium. Le bon fonctionnement demande vitamines, minéraux, fibres et eau.",
          },
        },
        {
          title: "Jeu : aliment ou nutriment",
          type: "sorting",
          instructions: "Classer chaque étiquette : aliment ou nutriment.",
          payload: {
            prompt: "L’aliment est ce que je mange. Le nutriment est ce que la digestion en extrait. Classe chaque étiquette.",
            categories: [
              { id: "aliment", label: "Aliment" },
              { id: "nutriment", label: "Nutriment" },
            ],
            items: [
              { id: "pain", label: "Pain complet", categoryId: "aliment" },
              { id: "poulet", label: "Poulet", categoryId: "aliment" },
              { id: "yaourt", label: "Yaourt", categoryId: "aliment" },
              { id: "pomme", label: "Pomme", categoryId: "aliment" },
              { id: "lentilles", label: "Lentilles", categoryId: "aliment" },
              { id: "glucides", label: "Glucides", categoryId: "nutriment" },
              { id: "proteines", label: "Protéines", categoryId: "nutriment" },
              { id: "lipides", label: "Lipides", categoryId: "nutriment" },
              { id: "calcium", label: "Calcium", categoryId: "nutriment" },
              { id: "vitamines", label: "Vitamines", categoryId: "nutriment" },
            ],
            explanation: "Le pain apporte surtout des glucides, le poulet des protéines, le yaourt du calcium : un aliment apporte plusieurs nutriments.",
          },
        },
        {
          title: "Défi 01 : la pause de Noa",
          type: "qcm",
          instructions: "Expliquer pourquoi la pause de Noa ne couvre pas ses besoins.",
          payload: {
            question: "Noa prend un soda et une barre chocolatée à la pause : « Ça cale. » Pourquoi la diététicienne dit-elle que ça ne couvre pas ses besoins ?",
            choices: [
              { id: "sucre", label: "C’est surtout du sucre : pas de protéines, pas de fibres, pas de vitamines" },
              { id: "trop-peu", label: "Ce n’est pas assez gros, il faudrait deux barres" },
              { id: "heure", label: "Il ne faut jamais manger à 10 h" },
            ],
            correctChoiceIds: ["sucre"],
            explanation: "Ne plus avoir faim ne veut pas dire avoir couvert ses besoins. Le soda et la barre apportent du sucre, mais rien pour la construction ni pour le bon fonctionnement du corps.",
          },
        },
        {
          title: "Défi 02 : les besoins de Mme Rose",
          type: "qcm",
          instructions: "Justifier pourquoi Mme Rose a toujours besoin de protéines et de calcium.",
          payload: {
            question: "Un collègue affirme : « Mme Rose bouge à peine, elle n’a presque plus besoin de manger, surtout pas de viande ni de laitages. » Qu’en penses-tu ?",
            choices: [
              { id: "faux", label: "Il se trompe : elle a besoin de moins d’énergie, mais d’autant de protéines et de calcium pour ses muscles et ses os" },
              { id: "vrai", label: "Il a raison : moins on bouge, moins on a de besoins, tous confondus" },
              { id: "eau", label: "Il a raison, l’eau suffit à une personne âgée" },
            ],
            correctChoiceIds: ["faux"],
            explanation: "Avec l’âge et la baisse d’activité, les besoins énergétiques diminuent, mais pas les besoins de construction. Supprimer viande, poisson, œufs et laitages exposerait Mme Rose à la fonte des muscles, aux chutes et à la dénutrition.",
          },
        },
        {
          title: "Défi 03 : les facteurs de variation",
          type: "qcm",
          instructions: "Citer les facteurs qui font varier les besoins nutritionnels.",
          payload: {
            question: "Quels facteurs font varier les besoins nutritionnels d’une personne ? Plusieurs réponses sont possibles.",
            choices: [
              { id: "age", label: "L’âge" },
              { id: "activite", label: "L’activité physique" },
              { id: "etat", label: "L’état physiologique : grossesse, maladie, vieillissement" },
              { id: "couleur", label: "La couleur de l’assiette" },
            ],
            correctChoiceIds: ["age", "activite", "etat"],
            explanation: "L’âge, l’activité physique et l’état physiologique font varier les besoins. Un agent qui enchaîne les transferts n’a pas les mêmes besoins qu’une résidente qui bouge peu.",
          },
        },
        {
          title: "Défi 04 : le déjeuner de Noa",
          type: "qcm",
          instructions: "Repérer ce qui ne respecte pas les repères du PNNS dans le déjeuner de Noa.",
          payload: {
            question: "Déjeuner de Noa : sandwich baguette blanche, jambon, beurre, canette de soda, chips, barre chocolatée, pris debout en 10 minutes. Qu’est-ce qui ne respecte pas les repères du PNNS ? Plusieurs réponses sont possibles.",
            choices: [
              { id: "fruits", label: "Aucun fruit ni légume" },
              { id: "sucre", label: "Trop de produits sucrés : soda et barre" },
              { id: "sel", label: "Trop de gras et de sel : chips et charcuterie" },
              { id: "pain", label: "Du pain blanc plutôt que complet" },
              { id: "eau", label: "Il boit de l’eau" },
            ],
            correctChoiceIds: ["fruits", "sucre", "sel", "pain"],
            explanation: "Le PNNS demande au moins 5 fruits et légumes par jour, d’aller vers le complet et de réduire sucre, sel et charcuterie. Correction réaliste : eau, crudité, fruit, pain complet.",
          },
        },
        {
          title: "Jeu : les mots de l’équilibre alimentaire",
          type: "matching",
          instructions: "Identifier le sens exact de chaque mot de la séance.",
          payload: {
            prompt: "Relie chaque mot à sa définition.",
            pairs: [
              { id: "besoin", left: "Besoin nutritionnel", right: "Quantité d’énergie et de nutriments nécessaire chaque jour" },
              { id: "nutriment", left: "Nutriment", right: "Élément issu de la digestion, qui passe dans le sang" },
              { id: "facteur", left: "Facteur de variation", right: "Ce qui fait changer les besoins : âge, activité, état physiologique" },
              { id: "etat", left: "État physiologique", right: "État du corps : croissance, grossesse, maladie, vieillissement" },
              { id: "groupe", left: "Groupe alimentaire", right: "Famille d’aliments qui apportent des nutriments proches" },
              { id: "pnns", left: "PNNS", right: "Programme qui donne les repères officiels d’alimentation et d’activité physique" },
            ],
            explanation: "Aliment et nutriment se confondent souvent : l’aliment est dans l’assiette, le nutriment est dans le sang.",
          },
        },
        {
          title: "Vrai ou faux : ne plus avoir faim",
          type: "true_false",
          instructions: "Expliquer la différence entre être rassasié et couvrir ses besoins.",
          payload: {
            statement: "Quand je n’ai plus faim, mes besoins nutritionnels sont forcément couverts.",
            correctAnswer: false,
            explanation: "Faux : un soda et une barre chocolatée calment la faim, mais n’apportent ni protéines, ni fibres, ni vitamines.",
          },
        },
        {
          title: "Vrai ou faux : l’aliment parfait",
          type: "true_false",
          instructions: "Justifier la réponse à partir de la notion de groupe alimentaire.",
          payload: {
            statement: "Aucun aliment ne contient à lui seul tous les nutriments dont le corps a besoin.",
            correctAnswer: true,
            explanation: "Vrai : c’est la variété des groupes alimentaires qui assure l’équilibre.",
          },
        },
        {
          title: "Vrai ou faux : cinq par jour",
          type: "true_false",
          instructions: "Indiquer si ce repère du PNNS est exact.",
          payload: {
            statement: "Le PNNS recommande de manger au moins 5 fruits et légumes par jour.",
            correctAnswer: true,
            explanation: "Vrai : c’est un des repères à augmenter, avec les légumineuses et les fruits à coque non salés.",
          },
        },
        {
          title: "Vrai ou faux : moins bouger, moins de protéines",
          type: "true_false",
          instructions: "Comparer les besoins énergétiques et les besoins de construction d’une personne âgée.",
          payload: {
            statement: "Une personne âgée qui bouge peu a besoin de beaucoup moins de protéines qu’avant.",
            correctAnswer: false,
            explanation: "Faux : ses besoins énergétiques baissent, mais ses besoins en protéines et en calcium restent élevés, pour garder ses muscles et ses os.",
          },
        },
      ],
    },
    {
      title: "Identifier les erreurs alimentaires fréquentes",
      description:
        "Tu vas apprendre à repérer les erreurs dans une journée alimentaire et à comprendre leurs effets sur la santé et sur le travail.",
      activities: [
        {
          title: "À retenir : les erreurs qui fatiguent",
          type: "content",
          instructions: "Repérer les cinq erreurs alimentaires fréquentes présentées dans la fiche.",
          payload: {
            body: "Dans le vestiaire des Glycines, deux collègues comparent leurs journées. Lisa : « Le matin je ne mange rien, pas le temps. » Une autre : « Boisson énergisante à 6 h, sinon je n’avance pas. » La diététicienne propose d’analyser la journée de Lisa, 22 ans, en poste de 6 h à 13 h 30.\n\nLa journée de Lisa :\n• 5 h 20 : un café sucré, rien d’autre ;\n• 9 h 45 : boisson énergisante et barre chocolatée ;\n• 11 h 30 : trois biscuits ;\n• 13 h 45 : kebab-frites et soda ;\n• 16 h 30 : bonbons devant la télé ;\n• 20 h 30 : une pizza surgelée entière et un soda ;\n• 23 h : céréales sucrées.\nAucun fruit, aucun légume, moins d’un demi-litre d’eau sur la journée.\n\nLes erreurs fréquentes sont :\n• le saut de repas, souvent le petit-déjeuner ;\n• le grignotage, des prises alimentaires répétées en dehors des repas, souvent sucrées ou grasses, sans vraie faim ;\n• les excès, un apport trop important de sucre, de gras ou de sel ;\n• les boissons inadaptées, comme les sodas et les boissons énergisantes ;\n• les carences, un manque durable d’un nutriment : vitamines, fibres, calcium, eau.\n\nSauter un repas entraîne des fringales et des grignotages sucrés. Le sucre rapide donne un pic puis une chute d’énergie, qui pousse à grignoter encore : c’est un cercle vicieux.\n\nLes boissons énergisantes sont très riches en sucre et en caféine. Elles masquent la fatigue sans la réparer, perturbent le sommeil et ne remplacent ni un repas ni une nuit.\n\nÀ court terme : coups de fatigue, somnolence, difficultés de concentration, irritabilité, gestes moins sûrs.\nÀ long terme : surpoids, diabète de type 2, maladies cardiovasculaires.\n\nAméliorer une journée alimentaire, c’est proposer des changements réalistes qui respectent les contraintes de la personne : lever à 5 h, pause courte, petit budget.",
          },
        },
        {
          title: "Jeu : les erreurs de Lisa",
          type: "sorting",
          instructions: "Classer chaque moment de la journée de Lisa selon l’erreur alimentaire qu’il montre.",
          payload: {
            prompt: "Classe chaque élément de la journée de Lisa dans la bonne erreur.",
            categories: [
              { id: "saut", label: "Saut de repas" },
              { id: "grignotage", label: "Grignotage" },
              { id: "exces", label: "Excès de sucre ou de gras" },
              { id: "boisson", label: "Boisson inadaptée" },
              { id: "carence", label: "Carence" },
            ],
            items: [
              { id: "cafe", label: "5 h 20 : un café sucré, rien d’autre", categoryId: "saut" },
              { id: "biscuits", label: "11 h 30 : trois biscuits", categoryId: "grignotage" },
              { id: "bonbons", label: "16 h 30 : bonbons devant la télé", categoryId: "grignotage" },
              { id: "cereales", label: "23 h : céréales sucrées", categoryId: "grignotage" },
              { id: "kebab", label: "13 h 45 : kebab-frites", categoryId: "exces" },
              { id: "pizza", label: "20 h 30 : une pizza surgelée entière", categoryId: "exces" },
              { id: "energisante", label: "9 h 45 : boisson énergisante", categoryId: "boisson" },
              { id: "soda", label: "Un soda à chaque repas", categoryId: "boisson" },
              { id: "fruits", label: "Aucun fruit, aucun légume", categoryId: "carence" },
              { id: "eau", label: "Moins d’un demi-litre d’eau dans la journée", categoryId: "carence" },
            ],
            explanation: "Une seule journée peut cumuler toutes les erreurs. Les repérer une par une permet de proposer des corrections précises.",
          },
        },
        {
          title: "Défi 05 : le cercle vicieux",
          type: "qcm",
          instructions: "Expliquer pourquoi sauter le petit-déjeuner entraîne souvent du grignotage.",
          payload: {
            question: "Pourquoi Lisa, qui ne prend pas de petit-déjeuner, grignote-t-elle toute la matinée ?",
            choices: [
              { id: "cercle", label: "Son corps manque de carburant : la fringale la pousse vers le sucré, qui donne un pic puis une chute d’énergie" },
              { id: "gourmande", label: "Parce qu’elle est gourmande, l’alimentation n’y est pour rien" },
              { id: "sommeil", label: "Parce que le grignotage remplace le sommeil" },
            ],
            correctChoiceIds: ["cercle"],
            explanation: "Le corps réclame de l’énergie. Le sucre rapide la donne d’un coup puis la fait retomber, et l’envie de grignoter revient : c’est le cercle vicieux.",
          },
        },
        {
          title: "Défi 06 : la boisson de 6 h",
          type: "qcm",
          instructions: "Justifier pourquoi une boisson énergisante est un mauvais choix avant un poste du matin.",
          payload: {
            question: "Une collègue boit une boisson énergisante à 6 h « sinon je n’avance pas ». Pourquoi est-ce un mauvais choix ?",
            choices: [
              { id: "masque", label: "Très sucrée et riche en caféine, elle masque la fatigue sans la réparer et perturbe le sommeil suivant" },
              { id: "froid", label: "Parce qu’elle est servie trop froide" },
              { id: "bon", label: "C’est un bon choix : elle remplace le petit-déjeuner" },
            ],
            correctChoiceIds: ["masque"],
            explanation: "La boisson énergisante ne nourrit pas et ne repose pas : elle cache la fatigue, puis la fatigue revient, souvent au pire moment du service.",
          },
        },
        {
          title: "Jeu : à court terme ou à long terme",
          type: "sorting",
          instructions: "Classer chaque conséquence des erreurs alimentaires selon le moment où elle apparaît.",
          payload: {
            prompt: "Classe chaque conséquence : elle arrive dans la journée, ou elle s’installe au fil des années.",
            categories: [
              { id: "court", label: "À court terme" },
              { id: "long", label: "À long terme" },
            ],
            items: [
              { id: "fatigue", label: "Un coup de fatigue vers 11 h", categoryId: "court" },
              { id: "somnolence", label: "La somnolence après un repas trop gras", categoryId: "court" },
              { id: "concentration", label: "Des difficultés de concentration", categoryId: "court" },
              { id: "irritable", label: "Une humeur irritable", categoryId: "court" },
              { id: "surpoids", label: "Le surpoids", categoryId: "long" },
              { id: "diabete", label: "Le diabète de type 2", categoryId: "long" },
              { id: "coeur", label: "Les maladies cardiovasculaires", categoryId: "long" },
            ],
            explanation: "Les erreurs alimentaires agissent tout de suite sur la vigilance et, à force de se répéter, sur la santé à long terme.",
          },
        },
        {
          title: "Défi 07 : le lève-personne",
          type: "qcm",
          instructions: "Expliquer le lien entre les erreurs de Lisa et l’incident du lève-personne.",
          payload: {
            question: "Après une matinée à la boisson énergisante et aux biscuits, puis un kebab-frites, Lisa a failli lâcher la poignée du lève-personne. Quel lien avec son alimentation ?",
            choices: [
              { id: "vigilance", label: "Le coup de fatigue et la somnolence diminuent son attention et la précision de ses gestes" },
              { id: "aucun", label: "Aucun lien : c’est le lève-personne qui est en panne" },
              { id: "force", label: "Elle a trop mangé, donc trop de force" },
            ],
            correctChoiceIds: ["vigilance"],
            explanation: "Les erreurs alimentaires ont des conséquences sur le travail : geste moins sûr, risque d’accident pour Lisa et pour le résident.",
          },
        },
        {
          title: "Défi 08 : une matinée réaliste",
          type: "qcm",
          instructions: "Identifier l’amélioration la plus réaliste pour la matinée de Lisa.",
          payload: {
            question: "Lisa se lève à 5 h, a une pause courte et un petit budget. Quelle amélioration de sa matinée est la plus réaliste ?",
            choices: [
              { id: "realiste", label: "Un petit-déjeuner rapide (pain complet ou flocons d’avoine, fruit, laitage), puis à la pause un fruit, un yaourt et de l’eau" },
              { id: "brunch", label: "Un grand brunch au restaurant chaque matin à 5 h" },
              { id: "jeune", label: "Ne rien manger jusqu’au déjeuner pour éviter de grignoter" },
            ],
            correctChoiceIds: ["realiste"],
            explanation: "Une bonne amélioration respecte les contraintes de la personne : rapide, peu chère, facile à transporter. Supprimer encore un repas aggraverait le grignotage.",
          },
        },
        {
          title: "Jeu : les mots des erreurs alimentaires",
          type: "matching",
          instructions: "Identifier le sens exact de chaque mot de la séance.",
          payload: {
            prompt: "Relie chaque mot à sa définition.",
            pairs: [
              { id: "repartition", left: "Répartition des prises alimentaires", right: "Organisation des repas et des collations dans la journée" },
              { id: "grignotage", left: "Grignotage", right: "Prise alimentaire répétée hors des repas, sans vraie faim" },
              { id: "saut", left: "Saut de repas", right: "Fait de ne pas prendre un repas prévu" },
              { id: "exces", left: "Excès", right: "Apport trop important de sucre, de gras ou de sel" },
              { id: "carence", left: "Carence", right: "Manque durable d’un nutriment, qui nuit à la santé" },
            ],
            explanation: "Nommer l’erreur avec le bon mot est la première étape pour proposer une amélioration adaptée.",
          },
        },
        {
          title: "Vrai ou faux : le petit-déjeuner sauté",
          type: "true_false",
          instructions: "Justifier la réponse à partir du cercle vicieux du grignotage.",
          payload: {
            statement: "Sauter le petit-déjeuner aide à moins manger dans la journée.",
            correctAnswer: false,
            explanation: "Faux : sauter un repas entraîne des fringales et des grignotages sucrés en fin de matinée.",
          },
        },
        {
          title: "Vrai ou faux : la fatigue de 11 h",
          type: "true_false",
          instructions: "Expliquer d’où vient le coup de fatigue après une barre chocolatée.",
          payload: {
            statement: "Le sucre rapide d’une barre chocolatée peut provoquer un coup de fatigue un peu plus tard.",
            correctAnswer: true,
            explanation: "Vrai : il donne un pic d’énergie, puis une chute. C’est souvent à ce moment que les gestes deviennent moins sûrs.",
          },
        },
        {
          title: "Vrai ou faux : l’eau de la journée",
          type: "true_false",
          instructions: "Indiquer si boire moins d’un demi-litre d’eau par jour est une erreur alimentaire.",
          payload: {
            statement: "Boire moins d’un demi-litre d’eau dans la journée est une carence.",
            correctAnswer: true,
            explanation: "Vrai : l’eau fait partie des besoins fonctionnels. En manquer fatigue le corps, surtout pendant un poste physique.",
          },
        },
        {
          title: "Vrai ou faux : les maladies du long terme",
          type: "true_false",
          instructions: "Comparer les conséquences à court terme et à long terme des erreurs alimentaires.",
          payload: {
            statement: "Le diabète de type 2 est une conséquence immédiate d’un seul repas trop sucré.",
            correctAnswer: false,
            explanation: "Faux : le diabète de type 2 fait partie des conséquences à long terme, quand les excès se répètent. À court terme, on observe surtout fatigue et somnolence.",
          },
        },
      ],
    },
    {
      title: "Justifier un choix alimentaire avec des horaires décalés",
      description:
        "Tu vas apprendre à choisir tes repas selon tes postes aux Glycines et à repérer les signes de dénutrition chez un résident.",
      activities: [
        {
          title: "À retenir : choisir malin avec des horaires décalés",
          type: "content",
          instructions: "Repérer les règles d’un choix alimentaire raisonné présentées dans la fiche.",
          payload: {
            body: "Semaine chargée aux Glycines : Noa travaille lundi et mardi à 6 h, jeudi et vendredi le soir. Au self et aux distributeurs, il faut choisir vite.\n\nUn choix alimentaire raisonné est un choix justifié par tes besoins, tes contraintes et les repères d’équilibre. Une contrainte professionnelle est un élément imposé par le travail : horaires décalés, pauses courtes, travail debout.\n\nTrois menus au self :\n• menu 1 : lasagnes, frites, mousse au chocolat, soda ;\n• menu 2 : crudités à l’huile de colza, poulet, riz complet et haricots verts, yaourt, pomme, pain complet, eau ;\n• menu 3 : sandwich charcuterie, chips, barre chocolatée, boisson énergisante.\n\nAvant ou pendant un poste, choisis une énergie durable (féculents complets, protéines), des fruits, des légumes et de l’eau. Évite le trop gras et le trop sucré, qui donnent somnolence et coups de fatigue.\n\nEn horaires décalés, organise repas et sommeil ensemble : petit-déjeuner, vraie collation, dîner léger, coucher tôt la veille d’un poste du matin. Une collation est une petite prise alimentaire prévue et équilibrée entre les repas, à ne pas confondre avec le grignotage.\n\nLe rythme alimentaire, c’est l’organisation régulière des repas dans la journée.\n\nL’équipe s’inquiète pour M. Karim, 84 ans, ancien boulanger. Levé à 5 h toute sa vie, couché vers 20 h 30, il somnole au dîner de 18 h 45 et attend le petit-déjeuner de 8 h, réveillé dès 4 h 30. Il pesait 61 kg il y a deux mois, 58 kg aujourd’hui. Il accepte volontiers du pain.\n\nLa dénutrition est l’état d’une personne dont les apports sont insuffisants par rapport à ses besoins. Chez la personne âgée, la perte de poids est un signal d’alerte de dénutrition, à transmettre à l’équipe. C’est l’équipe soignante qui pose le diagnostic.\n\nAdapter les horaires des repas au rythme de la personne est une mesure de prévention.",
          },
        },
        {
          title: "Défi 09 : le menu avant le poste du soir",
          type: "qcm",
          instructions: "Identifier le menu le plus adapté avant un poste du soir.",
          payload: {
            question: "Noa déjeune au self avant son poste du soir. Quel menu choisir ?",
            choices: [
              { id: "menu2", label: "Menu 2 : crudités, poulet, riz complet et haricots verts, yaourt, pomme, pain complet, eau" },
              { id: "menu1", label: "Menu 1 : lasagnes, frites, mousse au chocolat, soda" },
              { id: "menu3", label: "Menu 3 : sandwich charcuterie, chips, barre chocolatée, boisson énergisante" },
            ],
            correctChoiceIds: ["menu2"],
            explanation: "Le menu 2 apporte une énergie durable, des protéines, des légumes et de l’eau. Le menu 1 est trop gras et trop sucré, le menu 3 cumule charcuterie, sucre et boisson énergisante.",
          },
        },
        {
          title: "Jeu : pourquoi pas les autres menus",
          type: "matching",
          instructions: "Justifier le choix ou le rejet de chaque menu.",
          payload: {
            prompt: "Relie chaque menu à l’argument qui le concerne.",
            pairs: [
              { id: "menu1", left: "Menu 1 : lasagnes, frites, mousse, soda", right: "Trop gras et trop sucré : somnolence pendant le poste" },
              { id: "menu2", left: "Menu 2 : crudités, poulet, riz complet, yaourt, pomme, eau", right: "Énergie durable, protéines, légumes et eau : il tient tout le poste" },
              { id: "menu3", left: "Menu 3 : sandwich charcuterie, chips, barre, boisson énergisante", right: "Charcuterie, sucre et caféine : coup de fatigue et sommeil perturbé" },
            ],
            explanation: "Justifier un choix, c’est expliquer pourquoi on le retient et pourquoi on écarte les autres, avec les notions de la séquence.",
          },
        },
        {
          title: "Défi 10 : collation ou grignotage",
          type: "qcm",
          instructions: "Comparer une collation et un grignotage.",
          payload: {
            question: "Quelle phrase distingue correctement une collation d’un grignotage ?",
            choices: [
              { id: "bon", label: "La collation est prévue et équilibrée ; le grignotage est répété, non prévu, souvent sucré ou gras" },
              { id: "inverse", label: "Le grignotage est prévu, la collation est improvisée" },
              { id: "pareil", label: "C’est la même chose, seul le mot change" },
            ],
            correctChoiceIds: ["bon"],
            explanation: "Point commun : les deux se prennent hors des repas. Différence : la collation est prévue et équilibrée, comme un fruit et un yaourt à la pause.",
          },
        },
        {
          title: "Jeu : la journée de Noa en poste du matin",
          type: "matching",
          instructions: "Classer les moments de la journée de Noa sur sa trame horaire.",
          payload: {
            prompt: "Noa est en poste de 6 h à 13 h 30. Relie chaque moment à ce qu’il y fait.",
            pairs: [
              { id: "5h", left: "5 h", right: "Petit-déjeuner rapide : pain complet, fruit, laitage" },
              { id: "9h30", left: "9 h 30", right: "Collation : un fruit, un yaourt et de l’eau" },
              { id: "13h45", left: "13 h 45", right: "Déjeuner équilibré au self" },
              { id: "15h", left: "15 h", right: "Sieste courte" },
              { id: "21h30", left: "21 h 30", right: "Coucher, avant le poste du lendemain" },
            ],
            explanation: "En horaires décalés, repas et sommeil s’organisent ensemble : petit-déjeuner, vraie collation, sieste courte avant 16 h et coucher tôt la veille d’un poste du matin.",
          },
        },
        {
          title: "Défi 11 : les causes de la perte de poids",
          type: "qcm",
          instructions: "Identifier les causes possibles de la perte de poids de M. Karim.",
          payload: {
            question: "M. Karim a perdu 3 kg en deux mois. Quelles causes possibles repères-tu dans la situation ? Plusieurs réponses sont possibles.",
            choices: [
              { id: "rythme", label: "Son rythme d’ancien boulanger ne correspond pas à l’heure du dîner" },
              { id: "somnolence", label: "Il somnole au dîner et laisse son plateau" },
              { id: "attente", label: "Il est réveillé dès 4 h 30 et attend longtemps le petit-déjeuner" },
              { id: "pain", label: "Il mange trop de pain" },
            ],
            correctChoiceIds: ["rythme", "somnolence", "attente"],
            explanation: "Le décalage entre son rythme et les horaires des repas réduit ses apports. Le pain, qu’il accepte volontiers, est au contraire une piste pour l’enrichir.",
          },
        },
        {
          title: "Jeu : signal d’alerte ou non",
          type: "sorting",
          instructions: "Repérer les signes d’alerte de dénutrition à transmettre à l’équipe.",
          payload: {
            prompt: "Tu observes M. Karim pendant la semaine. Classe chaque observation.",
            categories: [
              { id: "alerte", label: "Signe d’alerte à transmettre" },
              { id: "normal", label: "Pas un signe d’alerte" },
            ],
            items: [
              { id: "poids", label: "Il a perdu 3 kg en deux mois", categoryId: "alerte" },
              { id: "plateau", label: "Il laisse la plus grande partie de son plateau du soir", categoryId: "alerte" },
              { id: "fatigue", label: "Il est de plus en plus fatigué dans la journée", categoryId: "alerte" },
              { id: "pain", label: "Il demande une deuxième tranche de pain", categoryId: "normal" },
              { id: "matin", label: "Il finit son petit-déjeuner avec appétit", categoryId: "normal" },
              { id: "leve", label: "Il se réveille tôt, comme toute sa vie", categoryId: "normal" },
            ],
            explanation: "La perte de poids, les plateaux laissés et la fatigue sont des signaux d’alerte de dénutrition. L’agent les observe et les transmet, avec des faits datés et chiffrés.",
          },
        },
        {
          title: "Défi 12 : l’action pour M. Karim",
          type: "qcm",
          instructions: "Justifier l’action la plus adaptée au rythme de M. Karim.",
          payload: {
            question: "Quelle action est la plus adaptée pour M. Karim ?",
            choices: [
              { id: "collation", label: "Lui proposer une collation tôt le matin, quand il est réveillé, et transmettre la perte de poids à l’équipe" },
              { id: "forcer", label: "Le réveiller au dîner pour qu’il finisse son plateau" },
              { id: "rien", label: "Ne rien faire : à son âge, maigrir est normal" },
            ],
            correctChoiceIds: ["collation"],
            explanation: "Réveillé vers 4 h 30, il est disposé à manger tôt. Adapter les repas à son rythme est une mesure de prévention. La perte de poids est un signal d’alerte de dénutrition à transmettre.",
          },
        },
        {
          title: "Vrai ou faux : le menu le plus gras",
          type: "true_false",
          instructions: "Expliquer l’effet d’un repas très gras avant un poste.",
          payload: {
            statement: "Un repas très gras avant un poste donne de l’énergie pour tout l’après-midi sans fatigue.",
            correctAnswer: false,
            explanation: "Faux : un repas trop gras et trop sucré favorise la somnolence et les coups de fatigue pendant le poste.",
          },
        },
        {
          title: "Vrai ou faux : la perte de poids d’un résident",
          type: "true_false",
          instructions: "Justifier la réponse à partir des signes de dénutrition.",
          payload: {
            statement: "Chez une personne âgée, une perte de poids est un signal d’alerte à transmettre à l’équipe.",
            correctAnswer: true,
            explanation: "Vrai : c’est un signe possible de dénutrition. L’agent observe et transmet, l’équipe soignante pose le diagnostic.",
          },
        },
        {
          title: "Vrai ou faux : adapter l’heure des repas",
          type: "true_false",
          instructions: "Indiquer si adapter les horaires des repas est une mesure de prévention.",
          payload: {
            statement: "Adapter l’heure des repas au rythme d’un résident est une mesure de prévention de la dénutrition.",
            correctAnswer: true,
            explanation: "Vrai : un résident qui mange au moment où il est éveillé et disposé couvre mieux ses besoins.",
          },
        },
        {
          title: "Vrai ou faux : la boisson qui fait tenir",
          type: "true_false",
          instructions: "Citer la raison principale pour refuser la boisson énergisante proposée par un collègue.",
          payload: {
            statement: "Un collègue te tend une boisson énergisante : « Prends ça, tu tiendras. » C’est la meilleure solution pour enchaîner tes postes.",
            correctAnswer: false,
            explanation: "Faux : elle masque la fatigue, provoque un pic puis une chute d’énergie et perturbe un sommeil déjà fragilisé par les horaires décalés. Mieux vaut une collation équilibrée et une bonne hygiène du sommeil.",
          },
        },
      ],
    },
  ],
};
