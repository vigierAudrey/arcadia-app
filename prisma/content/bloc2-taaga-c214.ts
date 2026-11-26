import type { InitialLearningSequence } from "./catalog-types";

// Séquence Bloc 2 de T AAGA — compétences C2.1.4 « Solliciter et aider la
// personne pour son bien-être socio-esthétique, se vêtir et se dévêtir et la
// prise des repas » et C2.1.5 « Préserver la continence » du référentiel du CAP
// AAGA (arrêté du 6 février 2023, bloc n°2).
// Traçabilité complète des sources : docs/mapping-pedagogique-t-aaga-bloc2-s2-s6.md
//
// Contenu repris des séances 4, 5, 6 et 7 de la séquence 4 de l’enseignante
// (CAP/CAP AAGA - Bloc 2/Sequences/Sequence_4). Les huit verbes de consigne
// (Identifier, Repérer, Classer, Indiquer, Préciser, Comparer, Expliquer,
// Justifier) font l’objet d’une activité de décodage en début de séquence.
export const bloc2TAagaC214Sequence: InitialLearningSequence = {
  title: "C2.1.4 et C2.1.5. Présentation de soi, repas et continence",
  description:
    "Tu vas apprendre à accompagner Mme Rose, M. Karim et Mme Yvette pour se coiffer, s’habiller, manger et aller aux toilettes, en les laissant faire tout ce qu’ils peuvent et en respectant leur intimité.",
  lessons: [
    {
      title: "Accompagner le bien-être et l’image de soi",
      description:
        "Tu vas apprendre à proposer une coiffure ou un soin de confort selon les choix de la personne, sans imposer tes goûts.",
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
              { id: "classer", left: "Classer", right: "Ranger des éléments de la manière indiquée" },
              { id: "indiquer", left: "Indiquer", right: "Donner un renseignement" },
              { id: "preciser", left: "Préciser", right: "Rendre clair ou exprimer de façon plus exacte" },
              { id: "comparer", left: "Comparer", right: "Présenter les points communs et les différences" },
              { id: "expliquer", left: "Expliquer", right: "Rendre clair et compréhensible un phénomène" },
              { id: "justifier", left: "Justifier", right: "Trouver les éléments qui montrent qu’une affirmation est vraie" },
            ],
            explanation:
              "Repérer le verbe avant de répondre permet de savoir ce qui est réellement attendu, à l’écrit comme à l’oral.",
          },
        },
        {
          title: "À retenir : le choix appartient à la personne",
          type: "content",
          instructions: "Repérer les règles d’une activité de bien-être.",
          payload: {
            body: "Le bien-être socio-esthétique regroupe les activités de bien-être et d’apparence. Il soutient l’image de soi, le confort, l’expression personnelle et le lien social.\n\nLa personne choisit son apparence. Elle peut refuser un produit ou un geste, et changer d’avis. Son consentement est demandé avant l’activité.\n\nJe propose sans imposer et je valorise sans infantiliser. Aucune norme de beauté, de genre ou d’âge n’est imposée.\n\nJ’utilise un matériel personnel, propre et intact, et des produits identifiés et autorisés. Un produit inconnu ou périmé n’est pas appliqué.\n\nJe laisse la personne réaliser les gestes possibles. J’aide seulement à sa demande, avec des gestes doux.\n\nJe ne réalise aucun soin spécialisé : pas de coupe d’ongle à risque, pas de soin de lésion. Toute anomalie de la peau ou douleur est transmise.",
          },
        },
        {
          title: "Jeu : la trousse de Mme Rose",
          type: "sorting",
          instructions: "Classer chaque objet selon qu’il peut être utilisé ou non.",
          payload: {
            prompt: "Mme Rose veut se coiffer et mettre sa crème pour les mains avant son rendez-vous. Range chaque objet.",
            categories: [
              { id: "utiliser", label: "Je peux l’utiliser" },
              { id: "ecarter", label: "Je l’écarte" },
            ],
            items: [
              { id: "brosse", label: "Sa brosse personnelle propre", categoryId: "utiliser" },
              { id: "miroir", label: "Un miroir stable", categoryId: "utiliser" },
              { id: "serviette", label: "Une serviette propre", categoryId: "utiliser" },
              { id: "creme", label: "Sa crème habituelle, identifiée", categoryId: "utiliser" },
              { id: "peigne", label: "Un peigne partagé non nettoyé", categoryId: "ecarter" },
              { id: "perime", label: "Un produit périmé", categoryId: "ecarter" },
              { id: "coupe", label: "Un coupe-ongles pour couper ses ongles", categoryId: "ecarter" },
              { id: "vernis", label: "Un vernis apporté sans son accord", categoryId: "ecarter" },
            ],
            explanation:
              "On privilégie le matériel personnel, propre et prévu. La coupe d’ongles et les produits non autorisés sortent du rôle de l’agent.",
          },
        },
        {
          title: "Jeu : proposer ou imposer",
          type: "sorting",
          instructions: "Classer chaque attitude selon qu’elle respecte ou non Mme Rose.",
          payload: {
            prompt: "Range chaque attitude de l’agent.",
            categories: [
              { id: "respecte", label: "Respecte Mme Rose" },
              { id: "respecte_pas", label: "Ne respecte pas Mme Rose" },
            ],
            items: [
              { id: "question", label: "« Comment souhaitez-vous être coiffée aujourd’hui ? »", categoryId: "respecte" },
              { id: "options", label: "Proposer deux options et la laisser choisir", categoryId: "respecte" },
              { id: "faire", label: "La laisser se brosser les cheveux elle-même", categoryId: "respecte" },
              { id: "parfum", label: "Mettre le parfum qu’elle a refusé, « pour faire joli »", categoryId: "respecte_pas" },
              { id: "age", label: "« À votre âge, les cheveux courts, c’est plus pratique »", categoryId: "respecte_pas" },
              { id: "mamie", label: "« Tu es belle, mamie ! »", categoryId: "respecte_pas" },
            ],
            explanation:
              "L’agent reformule, demande l’accord avant chaque geste et valorise avec un vocabulaire d’adulte.",
          },
        },
        {
          title: "Jeu : les mots du bien-être",
          type: "matching",
          instructions: "Identifier la définition de chaque mot.",
          payload: {
            prompt: "Relie chaque mot à sa définition.",
            pairs: [
              { id: "socio", left: "Socio-esthétique", right: "Activités de bien-être et d’apparence qui soutiennent le confort et le lien social" },
              { id: "image", left: "Image de soi", right: "Représentation qu’une personne a d’elle-même" },
              { id: "consentement", left: "Consentement", right: "Accord libre et compris, que l’on peut retirer à tout moment" },
              { id: "accessoire", left: "Accessoire personnel", right: "Objet de la personne, identifié et entretenu selon les règles d’hygiène" },
            ],
            explanation: "Ces mots rappellent que l’activité se fait pour la personne et avec elle.",
          },
        },
        {
          title: "Quiz : la rougeur près de l’ongle",
          type: "qcm",
          instructions: "Indiquer la conduite à tenir face à une rougeur près d’un ongle.",
          payload: {
            question: "Pendant le soin des mains, tu remarques une petite rougeur inhabituelle près d’un ongle de Mme Rose. Que fais-tu ?",
            choices: [
              { id: "transmettre", label: "Je ne touche pas la zone et je transmets ce que j’ai observé" },
              { id: "couper", label: "Je coupe l’ongle pour soulager" },
              { id: "creme", label: "J’applique une crème trouvée dans la salle de bain" },
            ],
            correctChoiceIds: ["transmettre"],
            explanation: "L’agent observe et transmet. Il ne coupe pas l’ongle et ne réalise aucun soin sur une lésion.",
          },
        },
        {
          title: "Quiz : le parfum refusé",
          type: "qcm",
          instructions: "Justifier la réponse face au refus de Mme Rose.",
          payload: {
            question: "Mme Rose refuse le parfum proposé par une camarade. Que fais-tu ?",
            choices: [
              { id: "respecter", label: "Je respecte son refus sans insister" },
              { id: "insister", label: "J’insiste, ça lui ira bien" },
              { id: "discret", label: "J’en mets un peu quand elle ne regarde pas" },
            ],
            correctChoiceIds: ["respecter"],
            explanation: "La personne choisit son apparence et peut refuser un produit. Son consentement est révocable à tout moment.",
          },
        },
        {
          title: "Quiz : l’intérêt du bien-être",
          type: "qcm",
          instructions: "Expliquer l’intérêt d’une activité socio-esthétique.",
          payload: {
            question: "Pourquoi une activité de coiffure peut-elle être importante pour Mme Rose ?",
            choices: [
              { id: "image", label: "Elle soutient son image de soi, son confort et son lien avec les autres" },
              { id: "rapide", label: "Elle fait gagner du temps à l’équipe" },
              { id: "obligation", label: "Elle est obligatoire chaque jour pour tous les résidents" },
            ],
            correctChoiceIds: ["image"],
            explanation: "Se sentir bien dans son apparence aide à garder confiance et envie d’aller vers les autres.",
          },
        },
        {
          title: "Vrai ou faux : laisser faire les gestes possibles",
          type: "true_false",
          instructions: "Préciser le rôle de l’agent pendant l’activité.",
          payload: {
            statement: "L’agent laisse Mme Rose réaliser les gestes qu’elle peut faire et aide seulement les zones qu’elle n’atteint pas.",
            correctAnswer: true,
            explanation: "Vrai : la personne accomplit ce qu’elle peut. L’agent aide à sa demande, dans la limite prévue.",
          },
        },
        {
          title: "Vrai ou faux : partager un peigne",
          type: "true_false",
          instructions: "Justifier la réponse avec les règles d’hygiène.",
          payload: {
            statement: "On peut utiliser le même peigne pour plusieurs résidents s’il a l’air propre.",
            correctAnswer: false,
            explanation: "Faux : on n’utilise jamais un accessoire partagé non traité. On privilégie le matériel personnel.",
          },
        },
        {
          title: "Vrai ou faux : présenter le résultat",
          type: "true_false",
          instructions: "Indiquer ce que l’on fait à la fin de l’activité.",
          payload: {
            statement: "À la fin, on présente le résultat à la personne et on corrige seulement avec son accord.",
            correctAnswer: true,
            explanation: "Vrai : le résultat doit correspondre à son choix. On range ensuite le poste et on transmet toute observation.",
          },
        },
      ],
    },
    {
      title: "Accompagner le vêtir et le dévêtir",
      description:
        "Tu vas apprendre à aider la personne à s’habiller avec la tenue qu’elle choisit, dans le bon ordre, avec une aide technique si besoin.",
      activities: [
        {
          title: "À retenir : s’habiller avec la personne",
          type: "content",
          instructions: "Repérer les règles du vêtir et du dévêtir.",
          payload: {
            body: "Le vêtement est choisi avec la personne selon ses goûts, la météo, son confort et ses capacités.\n\nJe privilégie une installation assise et stable. Je préserve la pudeur : porte fermée, exposition limitée à la zone nécessaire.\n\nJe laisse la personne réaliser chaque étape possible.\n\nEn règle générale, on habille d’abord le côté le plus limité et on déshabille d’abord le côté le plus mobile, sauf consigne individuelle contraire.\n\nUne aide technique favorise l’autonomie : l’enfile-bouton aide à boutonner quand la prise en main est limitée, le chausse-pied long évite de se pencher, la pince de préhension aide à attraper un vêtement léger. Elle est proposée, expliquée et utilisée avec l’accord de la personne.\n\nLes bas de contention sont un dispositif médical. L’aide à leur pose dépend d’une prescription ou d’une consigne valide, du protocole et d’une autorisation de rôle. Face à un refus, une rougeur nouvelle, une douleur ou un gonflement inhabituel, je n’insiste pas et je transmets.",
          },
        },
        {
          title: "Jeu : à chaque aide technique sa fonction",
          type: "matching",
          instructions: "Indiquer la fonction de chaque aide technique à l’habillage.",
          payload: {
            prompt: "Relie chaque aide technique à sa fonction.",
            pairs: [
              { id: "bouton", left: "Enfile-bouton", right: "Boutonner quand la prise en main est limitée" },
              { id: "chausse", left: "Chausse-pied long", right: "Mettre ses chaussures sans se pencher" },
              { id: "pince", left: "Pince de préhension", right: "Attraper un vêtement léger hors de portée" },
            ],
            explanation:
              "Chaque aide compense une capacité limitée. La pince ne sert jamais d’appui ni à porter une charge.",
          },
        },
        {
          title: "Jeu : l’ordre du vêtir et du dévêtir",
          type: "matching",
          instructions: "Préciser l’ordre à suivre pour Mme Rose, dont le bras droit est le plus douloureux.",
          payload: {
            prompt: "Le bras droit de Mme Rose est le plus douloureux. Relie chaque moment au côté par lequel commencer.",
            pairs: [
              { id: "vetir", left: "Pour enfiler son gilet", right: "Commencer par le bras droit, le plus limité" },
              { id: "devetir", left: "Pour retirer son gilet", right: "Commencer par le bras gauche, le plus mobile" },
            ],
            explanation:
              "Habiller d’abord le côté limité et déshabiller d’abord le côté mobile évite de forcer l’articulation douloureuse.",
          },
        },
        {
          title: "Jeu : les bas de contention",
          type: "sorting",
          instructions: "Classer chaque situation selon la conduite à tenir.",
          payload: {
            prompt: "Le dossier de Mme Rose mentionne des bas de contention prescrits. Range chaque situation.",
            categories: [
              { id: "autorise", label: "Aide possible selon le protocole" },
              { id: "arret", label: "Je n’insiste pas et je transmets" },
            ],
            items: [
              { id: "prescrit", label: "Bas prescrit, identifié et intact, peau normale, accord donné", categoryId: "autorise" },
              { id: "rougeur", label: "Une rougeur nouvelle sur la jambe", categoryId: "arret" },
              { id: "mollet", label: "Une douleur du mollet", categoryId: "arret" },
              { id: "inconnu", label: "Un bas sans nom ni taille indiquée", categoryId: "arret" },
              { id: "absence", label: "Aucune prescription dans le dossier", categoryId: "arret" },
              { id: "refus", label: "Mme Rose refuse aujourd’hui", categoryId: "arret" },
            ],
            explanation:
              "L’agent ne décide ni de l’indication, ni du modèle, ni de la taille. Au moindre signe inhabituel ou refus, il n’insiste pas et il transmet.",
          },
        },
        {
          title: "Quiz : choisir la tenue",
          type: "qcm",
          instructions: "Identifier qui choisit la tenue.",
          payload: {
            question: "Qui choisit la tenue de Mme Rose ?",
            choices: [
              { id: "rose", label: "Mme Rose, selon ses goûts et ses capacités" },
              { id: "agent", label: "L’agent, pour aller plus vite" },
              { id: "fille", label: "Sa fille, par téléphone" },
            ],
            correctChoiceIds: ["rose"],
            explanation: "Le choix lui appartient. L’agent peut proposer une tenue facile à enfiler, sans imposer.",
          },
        },
        {
          title: "Quiz : assise ou debout",
          type: "qcm",
          instructions: "Justifier la position choisie pour l’habillage.",
          payload: {
            question: "Mme Rose a un équilibre fragile debout. Comment l’installes-tu pour s’habiller ?",
            choices: [
              { id: "assise", label: "Assise de façon stable, pour les étapes à risque" },
              { id: "debout", label: "Debout, c’est plus rapide pour le pantalon" },
              { id: "lit", label: "Couchée dans son lit" },
            ],
            correctChoiceIds: ["assise"],
            explanation: "On ne maintient pas debout une personne pour des étapes qu’elle peut réaliser assise : le risque de chute est trop grand.",
          },
        },
        {
          title: "Quiz : comparer deux aides",
          type: "qcm",
          instructions: "Comparer le chausse-pied long et la pince de préhension.",
          payload: {
            question: "Quel point commun ont le chausse-pied long et la pince de préhension ?",
            choices: [
              { id: "pencher", label: "Ils évitent tous les deux de se pencher ou de tendre le bras trop loin" },
              { id: "appui", label: "Ils servent tous les deux de point d’appui pour se lever" },
              { id: "bouton", label: "Ils servent tous les deux à boutonner" },
            ],
            correctChoiceIds: ["pencher"],
            explanation: "Les deux limitent les mouvements difficiles. Aucun ne sert d’appui : on utilise chaque aide seulement pour sa fonction.",
          },
        },
        {
          title: "Vrai ou faux : décider de la taille des bas",
          type: "true_false",
          instructions: "Indiquer qui décide du modèle et de la taille des bas de contention.",
          payload: {
            statement: "L’agent peut choisir la taille des bas de contention s’il voit qu’ils serrent trop.",
            correctAnswer: false,
            explanation: "Faux : le modèle, la taille et la durée relèvent de la prescription. L’agent observe et transmet.",
          },
        },
        {
          title: "Vrai ou faux : la pudeur",
          type: "true_false",
          instructions: "Expliquer comment protéger la pudeur pendant l’habillage.",
          payload: {
            statement: "Fermer la porte et ne découvrir que la zone nécessaire protège la pudeur de la personne.",
            correctAnswer: true,
            explanation: "Vrai : la pudeur est le besoin de protéger son corps du regard des autres. On limite l’exposition.",
          },
        },
        {
          title: "Vrai ou faux : l’enfile-bouton",
          type: "true_false",
          instructions: "Justifier l’intérêt de l’enfile-bouton pour Mme Rose.",
          payload: {
            statement: "L’enfile-bouton peut permettre à Mme Rose de boutonner seule son gilet malgré ses doigts douloureux.",
            correctAnswer: true,
            explanation: "Vrai : il compense une prise en main limitée, si elle peut le manipuler. Elle garde ainsi son autonomie.",
          },
        },
      ],
    },
    {
      title: "Installer et accompagner le repas en sécurité",
      description:
        "Tu vas apprendre à installer une personne pour le repas, à respecter un refus et à réagir face à une fausse route.",
      activities: [
        {
          title: "À retenir : le repas en sécurité",
          type: "content",
          instructions: "Repérer les règles d’installation et la conduite face à une fausse route.",
          payload: {
            body: "Je vérifie le plan d’aide au repas. Je ne modifie jamais seul un régime, une texture, une quantité ou un médicament.\n\nUne bonne installation est assise, stable, confortable, tête et tronc dans l’axe, table à bonne hauteur. La personne est bien éveillée.\n\nJe présente le plateau et je décris sa disposition à une personne malvoyante, sans déplacer les objets sans prévenir. Les aides techniques (set antidérapant, rebord d’assiette, couverts à manche épais, gobelet adapté) favorisent la prise autonome si elles sont prévues.\n\nJe respecte le rythme, sans presser. Un refus est respecté : je ne force pas, je reformule, je propose l’alternative autorisée et je transmets.\n\nUne fausse route est le passage d’un aliment ou d’un liquide vers les voies respiratoires. Si la personne tousse et peut parler : j’arrête le repas, je la laisse tousser, je ne donne pas à boire, je surveille et j’alerte. Si elle ne peut ni parler, ni tousser, ni respirer : alerte immédiate, appel des secours (15 ou 112) selon le protocole, et gestes de secours seulement par une personne formée.\n\nJe ne mets jamais les doigts dans la bouche à l’aveugle. Le repas ne reprend pas sans avis compétent.",
          },
        },
        {
          title: "Jeu : les aides du repas de M. Karim",
          type: "matching",
          instructions: "Justifier chaque aide prévue pour le repas de M. Karim.",
          payload: {
            prompt: "M. Karim est malvoyant et renverse souvent son verre. Relie chaque aide prévue à son intérêt.",
            pairs: [
              { id: "set", left: "Set antidérapant", right: "Empêcher l’assiette de glisser" },
              { id: "rebord", left: "Rebord d’assiette", right: "Pousser les aliments sur la fourchette sans qu’ils tombent" },
              { id: "manche", left: "Couverts à manche épais", right: "Tenir les couverts plus facilement" },
              { id: "gobelet", left: "Gobelet adapté", right: "Boire sans renverser" },
              { id: "plateau", left: "Plateau contrasté et décrit", right: "Repérer les plats malgré la malvoyance" },
            ],
            explanation:
              "Les aides sont choisies selon ses capacités et le plan d’aide. Elles l’aident à manger seul.",
          },
        },
        {
          title: "Jeu : toux efficace ou obstruction sévère",
          type: "sorting",
          instructions: "Classer chaque signe ou conduite selon la situation de fausse route.",
          payload: {
            prompt: "Range chaque élément selon la situation.",
            categories: [
              { id: "partielle", label: "La personne tousse et peut parler" },
              { id: "severe", label: "La personne ne peut ni parler, ni tousser, ni respirer" },
            ],
            items: [
              { id: "tousse", label: "Elle tousse fort", categoryId: "partielle" },
              { id: "parle", label: "Elle arrive à dire quelques mots", categoryId: "partielle" },
              { id: "laisser", label: "La laisser tousser, sans lui donner à boire, et alerter", categoryId: "partielle" },
              { id: "muette", label: "Elle ne peut plus parler, comme Mme Denise à la table voisine", categoryId: "severe" },
              { id: "respire", label: "Elle ne respire plus normalement", categoryId: "severe" },
              { id: "secours", label: "Alerter immédiatement et appeler les secours selon le protocole", categoryId: "severe" },
            ],
            explanation:
              "Dans les deux cas, on arrête le repas. L’obstruction sévère est une urgence vitale : les gestes de secours sont faits par une personne formée.",
          },
        },
        {
          title: "Jeu : refus, fatigue ou difficulté",
          type: "matching",
          instructions: "Indiquer la réponse adaptée à chaque situation du repas.",
          payload: {
            prompt: "Relie chaque situation de M. Karim à la réponse de l’agent.",
            pairs: [
              { id: "refus", left: "Il dit clairement qu’il ne veut pas du plat", right: "Reformuler, proposer l’alternative autorisée, ne pas forcer et transmettre" },
              { id: "fatigue", left: "Il pose sa fourchette, fatigué", right: "Proposer une pause" },
              { id: "prehension", left: "Il n’arrive pas à tenir sa cuillère", right: "Proposer l’aide technique prévue" },
              { id: "quantite", left: "Il mange beaucoup moins que d’habitude", right: "Noter la quantité et transmettre" },
            ],
            explanation:
              "On ne force jamais et on ne culpabilise pas. La faible prise ou le changement de comportement sont transmis.",
          },
        },
        {
          title: "Quiz : l’installation pour manger",
          type: "qcm",
          instructions: "Identifier l’installation qui sécurise le repas.",
          payload: {
            question: "Quelle installation favorise un repas en sécurité ?",
            choices: [
              { id: "assise", label: "Assise, stable, tête et tronc dans l’axe, bien éveillée" },
              { id: "allongee", label: "À moitié allongée dans son lit, la tête en arrière" },
              { id: "somnolente", label: "Peu importe, même si elle somnole" },
            ],
            correctChoiceIds: ["assise"],
            explanation: "On n’alimente jamais une personne somnolente ou mal installée : le risque de fausse route augmente.",
          },
        },
        {
          title: "Quiz : donner à boire",
          type: "qcm",
          instructions: "Justifier la conduite à tenir quand la personne tousse en mangeant.",
          payload: {
            question: "Un résident tousse fort pendant le repas mais arrive à parler. Lui donnes-tu à boire ?",
            choices: [
              { id: "non", label: "Non : j’arrête le repas, je le laisse tousser, je surveille et j’alerte" },
              { id: "oui", label: "Oui : l’eau aide à faire passer l’aliment" },
              { id: "tape", label: "Je lui donne de grandes tapes dans le dos sans réfléchir" },
            ],
            correctChoiceIds: ["non"],
            explanation: "Donner à boire peut aggraver la fausse route. La toux efficace est le meilleur moyen de dégager les voies respiratoires.",
          },
        },
        {
          title: "Quiz : modifier la texture",
          type: "qcm",
          instructions: "Indiquer qui décide de la texture des repas.",
          payload: {
            question: "M. Karim trouve sa viande trop dure. Peux-tu la mixer toi-même ?",
            choices: [
              { id: "non", label: "Non : je ne modifie pas la texture, je transmets sa remarque" },
              { id: "oui", label: "Oui, si c’est pour l’aider" },
              { id: "mixer", label: "Oui, et je le note dans son plan d’aide" },
            ],
            correctChoiceIds: ["non"],
            explanation: "Le régime et la texture sont prescrits. L’agent ne les modifie jamais de sa propre initiative.",
          },
        },
        {
          title: "Vrai ou faux : décrire le plateau",
          type: "true_false",
          instructions: "Expliquer l’intérêt de décrire le plateau à M. Karim.",
          payload: {
            statement: "Décrire la disposition du plateau à M. Karim l’aide à manger seul malgré sa malvoyance.",
            correctAnswer: true,
            explanation: "Vrai : il sait où se trouvent les plats et le verre. On ne déplace pas les objets sans le prévenir.",
          },
        },
        {
          title: "Vrai ou faux : explorer la bouche",
          type: "true_false",
          instructions: "Justifier la réponse avec la conduite face à une fausse route.",
          payload: {
            statement: "En cas de fausse route, on met les doigts dans la bouche pour retirer l’aliment.",
            correctAnswer: false,
            explanation: "Faux : aucune exploration de la bouche à l’aveugle. On alerte et on applique le protocole d’urgence.",
          },
        },
        {
          title: "Vrai ou faux : insister pour finir l’assiette",
          type: "true_false",
          instructions: "Préciser comment réagir à un refus alimentaire.",
          payload: {
            statement: "Il faut insister pour que le résident finisse son assiette, même s’il refuse.",
            correctAnswer: false,
            explanation: "Faux : un refus est respecté, sans force ni culpabilisation. On observe et on transmet.",
          },
        },
      ],
    },
    {
      title: "Préserver la continence et l’intimité",
      description:
        "Tu vas apprendre à faciliter l’accès aux toilettes selon les habitudes de la personne, avec discrétion et en sécurité.",
      activities: [
        {
          title: "À retenir : continence, habitudes et intimité",
          type: "content",
          instructions: "Repérer comment soutenir la continence de la personne.",
          payload: {
            body: "La continence est la capacité à contrôler l’élimination et à utiliser les toilettes. Elle est soutenue par les habitudes et un environnement adapté.\n\nJe m’appuie sur les habitudes et les demandes de la personne. Les horaires habituels m’aident à anticiper, mais ils n’autorisent pas à imposer un passage.\n\nJe réponds rapidement et discrètement à une demande, sans remarque humiliante. Je ne fais jamais attendre pour arranger le service.\n\nLe trajet (sec, éclairé, dégagé), les appuis, des vêtements faciles à manipuler et la sonnette à portée influencent l’autonomie.\n\nJe protège la pudeur et l’intimité : porte fermée ou paravent, selon le souhait de la personne et la sécurité.\n\nUne aide absorbante (protection) n’est jamais imposée : elle est utilisée seulement si elle est prévue.\n\nJe signale une porte qui ferme mal ou un équipement inadapté, sans réparer. Je transmets une douleur, une difficulté nouvelle ou un changement inhabituel, sans diagnostic.",
          },
        },
        {
          title: "Jeu : le trajet de Mme Yvette",
          type: "sorting",
          instructions: "Classer chaque élément du trajet vers les toilettes.",
          payload: {
            prompt: "Mme Yvette demande à aller rapidement aux toilettes. Range chaque élément du trajet.",
            categories: [
              { id: "facilite", label: "Facilite son autonomie" },
              { id: "corriger", label: "Je corrige, dans mon rôle" },
              { id: "signaler", label: "Je signale" },
            ],
            items: [
              { id: "barre", label: "Barre d’appui stable", categoryId: "facilite" },
              { id: "papier", label: "Papier à portée de main", categoryId: "facilite" },
              { id: "appel", label: "Sonnette qui fonctionne", categoryId: "facilite" },
              { id: "tapis", label: "Tapis relevé dans le passage", categoryId: "corriger" },
              { id: "eclairage", label: "Lumière éteinte dans le couloir", categoryId: "corriger" },
              { id: "porte", label: "Porte qui ferme mal", categoryId: "signaler" },
              { id: "siege", label: "Siège de toilettes inadapté", categoryId: "signaler" },
            ],
            explanation:
              "L’agent dégage et allume. Une porte défectueuse ou un équipement inadapté sont signalés, sans réparation improvisée.",
          },
        },
        {
          title: "Jeu : répondre avec tact",
          type: "sorting",
          instructions: "Classer chaque réponse selon qu’elle respecte ou non Mme Yvette.",
          payload: {
            prompt: "Range chaque réponse de l’agent à la demande de Mme Yvette.",
            categories: [
              { id: "respecte", label: "Respecte Mme Yvette" },
              { id: "respecte_pas", label: "Ne respecte pas Mme Yvette" },
            ],
            items: [
              { id: "allons", label: "« Je vous accompagne tout de suite. »", categoryId: "respecte" },
              { id: "porte", label: "« Voulez-vous que je ferme la porte ? »", categoryId: "respecte" },
              { id: "sonnette", label: "« La sonnette est là si vous avez besoin de moi. »", categoryId: "respecte" },
              { id: "attendre", label: "« Attendez la fin de mon chariot. »", categoryId: "respecte_pas" },
              { id: "protection", label: "« Vous avez une protection, faites dedans. »", categoryId: "respecte_pas" },
              { id: "encore", label: "« Encore ? Vous y êtes allée il y a une heure ! »", categoryId: "respecte_pas" },
            ],
            explanation:
              "La demande est prise en compte vite et sans remarque humiliante. Aucune protection n’est imposée à la place de l’accompagnement.",
          },
        },
        {
          title: "Jeu : les mots de la continence",
          type: "matching",
          instructions: "Identifier la définition de chaque mot.",
          payload: {
            prompt: "Relie chaque mot à sa définition.",
            pairs: [
              { id: "continence", left: "Continence", right: "Capacité à contrôler l’élimination et à utiliser les toilettes" },
              { id: "habitude", left: "Habitude d’élimination", right: "Rythme, repères et préférences liés au besoin d’aller aux toilettes" },
              { id: "absorbante", left: "Aide absorbante", right: "Protection utilisée seulement si elle est prévue et adaptée" },
              { id: "intimite", left: "Intimité", right: "Espace protégé du regard et des intrusions, selon le souhait de la personne" },
            ],
            explanation: "Ces mots rappellent que la continence se soutient avec respect et discrétion.",
          },
        },
        {
          title: "Quiz : l’horaire habituel",
          type: "qcm",
          instructions: "Expliquer le rôle des horaires habituels de Mme Yvette.",
          payload: {
            question: "Mme Yvette va habituellement aux toilettes au réveil et avant le déjeuner. À quoi te sert cette information ?",
            choices: [
              { id: "anticiper", label: "À anticiper et lui proposer, sans lui imposer un passage" },
              { id: "imposer", label: "À l’emmener à ces heures-là, qu’elle le veuille ou non" },
              { id: "refuser", label: "À refuser ses demandes en dehors de ces heures" },
            ],
            correctChoiceIds: ["anticiper"],
            explanation: "Les habitudes guident l’accompagnement. Une demande en dehors de ces horaires est toujours prise en compte.",
          },
        },
        {
          title: "Quiz : la laisser seule",
          type: "qcm",
          instructions: "Indiquer à quelles conditions on laisse la personne seule aux toilettes.",
          payload: {
            question: "Mme Yvette souhaite rester seule aux toilettes. Que fais-tu ?",
            choices: [
              { id: "seule", label: "Je la laisse seule si c’est sûr et prévu, avec la sonnette à portée, et je reste disponible" },
              { id: "rester", label: "Je reste à côté d’elle dans tous les cas" },
              { id: "partir", label: "Je pars faire autre chose sans lui laisser de moyen d’appel" },
            ],
            correctChoiceIds: ["seule"],
            explanation: "On respecte son intimité tout en maintenant la sécurité. Si son état exige une présence, on reste.",
          },
        },
        {
          title: "Quiz : les changements à transmettre",
          type: "qcm",
          instructions: "Repérer les changements à transmettre.",
          payload: {
            question: "Quels changements transmets-tu à l’équipe ? Plusieurs réponses sont possibles.",
            choices: [
              { id: "douleur", label: "Une douleur annoncée" },
              { id: "fuite", label: "Une fuite inhabituelle" },
              { id: "absence", label: "Une absence d’urines signalée" },
              { id: "habitude", label: "Un passage aux toilettes à l’heure habituelle" },
            ],
            correctChoiceIds: ["douleur", "fuite", "absence"],
            explanation: "On transmet ce qui change par rapport à l’habitude, sans poser de diagnostic.",
          },
        },
        {
          title: "Vrai ou faux : imposer une protection",
          type: "true_false",
          instructions: "Justifier la réponse avec le respect de la personne.",
          payload: {
            statement: "Pour éviter les accidents, on peut mettre une protection à Mme Yvette même si ce n’est pas prévu.",
            correctAnswer: false,
            explanation: "Faux : une aide absorbante n’est jamais imposée. Elle ne remplace pas l’accompagnement aux toilettes.",
          },
        },
        {
          title: "Vrai ou faux : comparer habitude et demande",
          type: "true_false",
          instructions: "Comparer l’habitude et la demande de Mme Yvette.",
          payload: {
            statement: "Une demande de Mme Yvette passe avant son horaire habituel.",
            correctAnswer: true,
            explanation: "Vrai : l’horaire habituel aide à anticiper, mais c’est la demande de la personne qui guide la réponse.",
          },
        },
        {
          title: "Vrai ou faux : réparer la porte",
          type: "true_false",
          instructions: "Indiquer la conduite à tenir face à une porte de toilettes défectueuse.",
          payload: {
            statement: "Si la porte des toilettes ferme mal, l’agent la répare pour protéger l’intimité.",
            correctAnswer: false,
            explanation: "Faux : il protège l’intimité autrement (paravent) et signale la porte à la maintenance.",
          },
        },
      ],
    },
  ],
};
