import type { InitialLearningSequence } from "./catalog-types";

// Séquence Bloc 2 de T AAGA — compétences C2.1.1 « Réaliser une réfection de lit
// inoccupé » et C2.1.2 « Favoriser le confort, le sommeil et le repos » du
// référentiel du CAP AAGA (arrêté du 6 février 2023, bloc n°2).
// Traçabilité complète des sources : docs/mapping-pedagogique-t-aaga-bloc2-s2-s6.md
//
// Contenu repris des séances 2 (activité 1, lit et accessoires), 3, 4 et 5 de la
// séquence 3 de l’enseignante (CAP/CAP AAGA - Bloc 2/Sequences/Sequence_3).
// Ajout signalé dans la fiche de traçabilité : distinction réfection complète /
// réfection simple, demandée par le référentiel (« justifier le choix du type de
// réfection ») et absente du cours. Les huit verbes de consigne (Identifier,
// Repérer, Classer, Citer, Indiquer, Préciser, Expliquer, Justifier) font
// l’objet d’une activité de décodage en début de séquence.
export const bloc2TAagaC211Sequence: InitialLearningSequence = {
  title: "C2.1.1 et C2.1.2. Le lit, le confort et le sommeil",
  description:
    "Tu vas apprendre à refaire le lit de M. Karim en respectant l’hygiène et ton dos, puis à aménager sa chambre pour qu’il dorme bien et en sécurité.",
  lessons: [
    {
      title: "Préparer et réaliser la réfection d’un lit inoccupé",
      description:
        "Tu vas apprendre à préparer ton matériel et à refaire un lit inoccupé dans le bon ordre, sans mélanger le propre et le sale.",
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
              { id: "citer", left: "Citer", right: "Nommer précisément des éléments sans les expliquer" },
              { id: "indiquer", left: "Indiquer", right: "Donner un renseignement" },
              { id: "preciser", left: "Préciser", right: "Rendre clair ou exprimer de façon plus exacte" },
              { id: "expliquer", left: "Expliquer", right: "Rendre clair et compréhensible un phénomène" },
              { id: "justifier", left: "Justifier", right: "Trouver les éléments qui montrent qu’une affirmation est vraie" },
            ],
            explanation:
              "Repérer le verbe avant de répondre permet de savoir ce qui est réellement attendu, à l’écrit comme à l’oral.",
          },
        },
        {
          title: "À retenir : le lit médicalisé et la réfection",
          type: "content",
          instructions: "Repérer les points clés de la réfection d’un lit inoccupé.",
          payload: {
            body: "Le lit médicalisé est un lit réglable : hauteur variable, relève-buste, roues et freins, télécommande. Il facilite le confort, la sécurité et l’ergonomie.\n\nJe vérifie l’état du lit, le câble et les freins avant d’intervenir. Je monte le lit à ma hauteur de travail, puis je le remets dans la position prévue pour la personne.\n\nUn accessoire (alèse, table de lit, barrières) n’est pas ajouté automatiquement : il répond à un besoin et aux consignes de l’équipe.\n\nRéfection complète : on change tout le linge prévu. Réfection simple : on retend et on remet en ordre le linge, sans le changer. Le choix dépend de l’état du linge et des consignes.\n\nJe prépare tout le matériel avant de commencer. Je sépare strictement le propre du sale. Je ne secoue jamais le linge sale et je le mets directement dans le sac prévu, jamais au sol.\n\nJe bionettoie le lit avec le produit compatible, au dosage et avec le temps de contact indiqués sur l’étiquette. Je ne pulvérise pas sur les commandes électriques.\n\nJe contrôle le résultat, je range, je trace et je transmets tout écart.",
          },
        },
        {
          title: "Jeu : les fonctions du lit médicalisé",
          type: "matching",
          instructions: "Indiquer l’intérêt de chaque partie du lit médicalisé.",
          payload: {
            prompt: "Relie chaque partie du lit à son intérêt.",
            pairs: [
              { id: "hauteur", left: "Hauteur variable", right: "Travailler sans se pencher, puis remettre le lit bas pour la personne" },
              { id: "releve", left: "Relève-buste", right: "Installer la personne assise dans son lit, pour son confort" },
              { id: "freins", left: "Roues et freins", right: "Déplacer le lit, puis le bloquer avant d’intervenir" },
              { id: "telecommande", left: "Télécommande", right: "Régler les positions sans effort" },
            ],
            explanation:
              "Les fonctions du lit servent à la fois le confort de la personne et l’ergonomie du professionnel. On contrôle les freins avant toute réfection.",
          },
        },
        {
          title: "Jeu : remettre les étapes dans l’ordre",
          type: "sorting",
          instructions: "Classer chaque étape de la réfection dans le bon temps.",
          payload: {
            prompt: "M. Karim est à une activité et a donné son accord. Range chaque étape de la réfection.",
            categories: [
              { id: "avant", label: "1. Avant de commencer" },
              { id: "retrait", label: "2. Retirer et nettoyer" },
              { id: "pose", label: "3. Poser le propre et finir" },
            ],
            items: [
              { id: "accord", label: "Consulter les consignes et vérifier l’accord", categoryId: "avant" },
              { id: "freins", label: "Contrôler le lit, le câble et les freins", categoryId: "avant" },
              { id: "mains", label: "Réaliser l’hygiène des mains et mettre les protections prévues", categoryId: "avant" },
              { id: "linge_sale", label: "Retirer le linge sans le secouer et le mettre dans le sac", categoryId: "retrait" },
              { id: "bionettoyer", label: "Bionettoyer le lit du haut vers le bas", categoryId: "retrait" },
              { id: "drap", label: "Poser le drap centré et tendu", categoryId: "pose" },
              { id: "position", label: "Remettre le lit dans la position prévue et la sonnette à portée", categoryId: "pose" },
              { id: "tracer", label: "Évacuer linge et déchets, ranger, tracer", categoryId: "pose" },
            ],
            explanation:
              "L’ordre opératoire évite de recontaminer le propre. Entre le sale et le propre, on retire les protections et on réalise l’hygiène des mains.",
          },
        },
        {
          title: "Jeu : propre ou sale sur le chariot",
          type: "sorting",
          instructions: "Classer chaque élément du chariot dans la bonne zone.",
          payload: {
            prompt: "Le chariot est organisé en zone propre et zone de collecte. Range chaque élément.",
            categories: [
              { id: "propre", label: "Zone propre" },
              { id: "collecte", label: "Zone de collecte" },
            ],
            items: [
              { id: "drap", label: "Drap-housse propre", categoryId: "propre" },
              { id: "taie", label: "Taie propre", categoryId: "propre" },
              { id: "lavettes", label: "Lavettes propres", categoryId: "propre" },
              { id: "sac_linge", label: "Sac à linge sale", categoryId: "collecte" },
              { id: "sac_dechets", label: "Sac à déchets", categoryId: "collecte" },
              { id: "lavettes_sales", label: "Lavettes utilisées", categoryId: "collecte" },
            ],
            explanation:
              "Le circuit propre/sale empêche tout contact entre ce qui est propre et ce qui est contaminé.",
          },
        },
        {
          title: "Quiz : pourquoi ne pas secouer le linge sale",
          type: "qcm",
          instructions: "Expliquer pourquoi on ne secoue pas le linge sale.",
          payload: {
            question: "Pourquoi ne faut-il jamais secouer le linge sale ?",
            choices: [
              { id: "dispersion", label: "Pour ne pas disperser les micro-organismes et les poussières" },
              { id: "abimer", label: "Pour ne pas abîmer le tissu" },
              { id: "bruit", label: "Pour ne pas faire de bruit" },
            ],
            correctChoiceIds: ["dispersion"],
            explanation: "Secouer le linge sale répand les micro-organismes dans la chambre. On le roule et on le place directement dans le sac.",
          },
        },
        {
          title: "Quiz : ce qui fixe le temps de contact",
          type: "qcm",
          instructions: "Identifier où lire le temps de contact du produit.",
          payload: {
            question: "Où trouves-tu le temps de contact du produit de bionettoyage ?",
            choices: [
              { id: "etiquette", label: "Sur l’étiquette, la fiche technique et le protocole" },
              { id: "memoire", label: "Je retiens une durée valable pour tous les produits" },
              { id: "collegue", label: "Je demande à un résident" },
            ],
            correctChoiceIds: ["etiquette"],
            explanation: "Le temps de contact dépend du produit. Il se lit sur l’étiquette et la fiche technique, jamais de mémoire.",
          },
        },
        {
          title: "Quiz : réfection complète ou simple",
          type: "qcm",
          instructions: "Justifier le choix du type de réfection.",
          payload: {
            question: "Le linge du lit de M. Karim est propre mais froissé, et les consignes ne prévoient pas de change aujourd’hui. Quel type de réfection choisis-tu ?",
            choices: [
              { id: "simple", label: "Une réfection simple : je retends et je remets le linge en ordre" },
              { id: "complete", label: "Une réfection complète : je change tout le linge" },
              { id: "rien", label: "Rien, le lit est propre" },
            ],
            correctChoiceIds: ["simple"],
            explanation: "La réfection complète est réservée au linge à changer, selon son état et les consignes. Sinon, on refait le lit sans gaspiller de linge.",
          },
        },
        {
          title: "Vrai ou faux : le linge sale au sol",
          type: "true_false",
          instructions: "Indiquer où l’on dépose le linge sale.",
          payload: {
            statement: "On peut poser le linge sale au sol un instant, avant de le mettre dans le sac.",
            correctAnswer: false,
            explanation: "Faux : le linge sale va directement dans le sac de la filière prévue, jamais au sol ni sur le mobilier.",
          },
        },
        {
          title: "Vrai ou faux : remettre le lit en position basse",
          type: "true_false",
          instructions: "Expliquer pourquoi on remet le lit dans sa position prévue.",
          payload: {
            statement: "Après la réfection, on remet le lit dans la position prévue pour la personne et la sonnette à portée de main.",
            correctAnswer: true,
            explanation: "Vrai : la hauteur de travail protège le dos de l’agent, mais la position prévue protège la personne quand elle revient.",
          },
        },
        {
          title: "Vrai ou faux : pulvériser sur la télécommande",
          type: "true_false",
          instructions: "Justifier la réponse avec les règles de sécurité du bionettoyage.",
          payload: {
            statement: "On peut pulvériser le produit directement sur la télécommande du lit pour bien la désinfecter.",
            correctAnswer: false,
            explanation: "Faux : on ne pulvérise jamais directement sur une commande électrique. On utilise une lavette pliée imprégnée.",
          },
        },
      ],
    },
    {
      title: "Réagir aux imprévus pendant la réfection du lit",
      description:
        "Tu vas apprendre à décider quoi faire face à un linge taché, un produit sans étiquette ou un frein qui ne bloque plus.",
      activities: [
        {
          title: "À retenir : réaliser, sécuriser ou transmettre",
          type: "content",
          instructions: "Repérer la conduite à tenir face à chaque imprévu.",
          payload: {
            body: "Je contrôle le matériel avant de commencer et je n’utilise pas un élément non conforme.\n\nUne taie propre mais tachée est écartée du circuit propre et remplacée.\n\nUn produit sans étiquette lisible n’est pas utilisé et il est signalé.\n\nUn frein défectueux est mis en sécurité et transmis au responsable ou à la maintenance : je ne le répare pas.\n\nUn emballage est trié dans la filière de déchets prévue.\n\nLe respect du temps ne doit jamais diminuer l’hygiène, la sécurité ou la qualité.\n\nUne transmission factuelle indique la date et l’heure, le lieu, le fait observé, l’action réalisée et le destinataire, sans supposition ni diagnostic de panne.",
          },
        },
        {
          title: "Jeu : à chaque imprévu sa décision",
          type: "matching",
          instructions: "Identifier la bonne décision pour chaque imprévu.",
          payload: {
            prompt: "Avant le retour de M. Karim, relie chaque imprévu à la décision qui convient.",
            pairs: [
              { id: "taie", left: "Une taie propre est tachée", right: "L’écarter du circuit propre et la remplacer" },
              { id: "emballage", left: "Un emballage vide traîne sur la table", right: "Le trier dans la filière de déchets prévue" },
              { id: "frein", left: "Le frein gauche ne bloque plus la roue", right: "Sécuriser et alerter le responsable ou la maintenance" },
              { id: "produit", left: "Le produit n’a plus d’étiquette lisible", right: "Ne pas l’utiliser et signaler" },
            ],
            explanation:
              "L’agent distingue ce qu’il réalise, ce qu’il sécurise et ce qu’il transmet. Il ne répare jamais un frein, une commande ou un câble.",
          },
        },
        {
          title: "Jeu : la transmission sur le frein",
          type: "matching",
          instructions: "Préciser le contenu de chaque rubrique de la transmission.",
          payload: {
            prompt: "Relie chaque rubrique de la transmission à son contenu.",
            pairs: [
              { id: "quand", left: "Date et heure", right: "Jeudi, 14 h 30" },
              { id: "ou", left: "Lieu", right: "Chambre de M. Karim" },
              { id: "fait", left: "Fait observé", right: "Le frein gauche du lit ne bloque pas la roue" },
              { id: "action", left: "Action réalisée", right: "Lit laissé immobile et signalé selon la procédure" },
              { id: "qui", left: "Destinataire", right: "Responsable de service, puis maintenance" },
            ],
            explanation:
              "La transmission décrit des faits, sans diagnostic de panne. Elle permet au bon professionnel d’intervenir.",
          },
        },
        {
          title: "Jeu : le vocabulaire des imprévus",
          type: "matching",
          instructions: "Identifier la définition de chaque mot.",
          payload: {
            prompt: "Relie chaque mot à sa définition.",
            pairs: [
              { id: "non_conformite", left: "Non-conformité", right: "Écart par rapport à une exigence, un protocole ou un résultat attendu" },
              { id: "securite", left: "Mise en sécurité", right: "Action immédiate autorisée qui évite un danger avant l’arrivée du relais" },
              { id: "premiere", left: "Première intervention", right: "Geste simple, prévu et autorisé, sans réparation" },
              { id: "factuelle", left: "Transmission factuelle", right: "Message précis qui décrit l’observation et l’action, sans supposition" },
            ],
            explanation: "Ces mots aident à décrire précisément un imprévu et la réponse apportée.",
          },
        },
        {
          title: "Quiz : qui répare le frein",
          type: "qcm",
          instructions: "Indiquer qui répare un frein de lit défectueux.",
          payload: {
            question: "Le frein du lit de M. Karim ne bloque plus. Qui le répare ?",
            choices: [
              { id: "technique", label: "Le service ou le professionnel technique, après sécurisation et alerte" },
              { id: "agent", label: "L’agent, s’il a un tournevis" },
              { id: "karim", label: "M. Karim, qui connaît son lit" },
            ],
            correctChoiceIds: ["technique"],
            explanation: "La réparation dépasse le rôle de l’agent. Il sécurise, il alerte et il transmet.",
          },
        },
        {
          title: "Quiz : la course contre la montre",
          type: "qcm",
          instructions: "Justifier le choix quand le temps manque.",
          payload: {
            question: "M. Karim revient dans dix minutes et tu es en retard. Que fais-tu ?",
            choices: [
              { id: "qualite", label: "Je garde toutes les étapes d’hygiène et de sécurité et je préviens si je dépasse" },
              { id: "temps", label: "Je raccourcis le temps de contact du produit" },
              { id: "mains", label: "Je saute l’hygiène des mains" },
              { id: "controle", label: "Je ne fais pas le contrôle final" },
            ],
            correctChoiceIds: ["qualite"],
            explanation: "Un objectif de temps ne justifie jamais d’oublier l’hygiène, la sécurité, le temps de contact ou le contrôle.",
          },
        },
        {
          title: "Quiz : le contrôle final du lit",
          type: "qcm",
          instructions: "Citer les points à contrôler à la fin de la réfection.",
          payload: {
            question: "Que contrôles-tu à la fin de la réfection ? Plusieurs réponses sont possibles.",
            choices: [
              { id: "freins", label: "Les freins et la position du lit" },
              { id: "propre", label: "La propreté et le séchage" },
              { id: "tension", label: "La tension du linge, sans pli gênant" },
              { id: "sonnette", label: "La sonnette à portée de main" },
            ],
            correctChoiceIds: ["freins", "propre", "tension", "sonnette"],
            explanation: "Le contrôle porte sur la sécurité, l’hygiène, la qualité du couchage et le respect des habitudes de la personne.",
          },
        },
        {
          title: "Vrai ou faux : la taie tachée",
          type: "true_false",
          instructions: "Indiquer ce que l’on fait d’une taie propre mais tachée.",
          payload: {
            statement: "Une taie propre mais tachée peut être utilisée si la tache est petite.",
            correctAnswer: false,
            explanation: "Faux : elle est écartée du circuit propre selon la procédure et remplacée par un article conforme.",
          },
        },
        {
          title: "Vrai ou faux : décrire sans diagnostiquer",
          type: "true_false",
          instructions: "Expliquer ce que contient une transmission factuelle.",
          payload: {
            statement: "Dans la transmission, on décrit ce qu’on a observé, sans écrire la cause supposée de la panne.",
            correctAnswer: true,
            explanation: "Vrai : « le frein ne bloque pas la roue » est un fait. « Le ressort est cassé » serait une supposition.",
          },
        },
        {
          title: "Vrai ou faux : contrôler avant de commencer",
          type: "true_false",
          instructions: "Justifier l’intérêt d’un contrôle avant la réfection.",
          payload: {
            statement: "Contrôler le lit, les freins et les produits avant de commencer permet d’éviter un danger pendant le geste.",
            correctAnswer: true,
            explanation: "Vrai : un défaut repéré avant de commencer se sécurise plus facilement qu’en cours de réfection.",
          },
        },
      ],
    },
    {
      title: "Favoriser le sommeil et le repos",
      description:
        "Tu vas apprendre à aménager la chambre et à construire avec M. Karim un rituel du coucher et du réveil qui lui ressemble.",
      activities: [
        {
          title: "À retenir : bien dormir aux Glycines",
          type: "content",
          instructions: "Repérer ce qui favorise un bon endormissement et un sommeil en sécurité.",
          payload: {
            body: "Le sommeil et le repos dépendent du rythme, des habitudes et de l’état de chaque personne.\n\nJe demande ce qui aide ou gêne la personne au lieu d’imposer un rituel standard.\n\nLe bruit, la lumière, la literie, une activité calme et la température ressentie peuvent influencer l’endormissement.\n\nJe sécurise le trajet de nuit : passage dégagé, éclairage accessible, sonnette et aides habituelles (canne, lunettes) à portée de main, avec l’accord de la personne.\n\nJe respecte l’intimité, la pudeur et les choix : lumière, volet, radio, porte.\n\nJe favorise l’autonomie en laissant la personne préparer elle-même ses repères.\n\nUn changement inhabituel du sommeil ou du comportement est observé et transmis à l’équipe, sans diagnostic.",
          },
        },
        {
          title: "Jeu : l’agenda de M. Karim",
          type: "sorting",
          instructions: "Classer chaque information sur le sommeil de M. Karim.",
          payload: {
            prompt: "M. Karim, ancien boulanger, dit qu’il dort moins bien depuis les travaux du couloir. Range chaque information.",
            categories: [
              { id: "habitude", label: "Habitude à respecter" },
              { id: "obstacle", label: "Obstacle au sommeil" },
              { id: "verifier", label: "À vérifier avec lui" },
            ],
            items: [
              { id: "tot", label: "Il aime se coucher tôt", categoryId: "habitude" },
              { id: "cinq", label: "Il se lève vers 5 h", categoryId: "habitude" },
              { id: "radio", label: "Il écoute doucement la radio avant de dormir", categoryId: "habitude" },
              { id: "travaux", label: "Les travaux du couloir se terminent tard", categoryId: "obstacle" },
              { id: "trajet", label: "Il se déplace la nuit avec sa canne", categoryId: "obstacle" },
              { id: "lumiere", label: "La lumière qu’il souhaite garder la nuit", categoryId: "verifier" },
              { id: "sieste", label: "Ses siestes dans la journée", categoryId: "verifier" },
            ],
            explanation:
              "On part de ses habitudes, on repère les obstacles et on pose des questions plutôt que d’imposer un modèle.",
          },
        },
        {
          title: "Jeu : aménager la chambre pour la nuit",
          type: "matching",
          instructions: "Justifier chaque aménagement de la chambre.",
          payload: {
            prompt: "Relie chaque aménagement à sa justification.",
            pairs: [
              { id: "tapis", left: "Déplacer le tapis hors du trajet, avec son accord", right: "Éviter une chute lors d’un lever de nuit" },
              { id: "cable", left: "Ranger le câble de la radio le long du mur", right: "Garder le passage dégagé" },
              { id: "lunettes", left: "Poser canne et lunettes près du lit", right: "Lui permettre de se lever seul en sécurité" },
              { id: "sonnette", left: "Placer la sonnette à portée de main", right: "Lui permettre d’appeler sans se lever" },
              { id: "veilleuse", left: "Laisser l’éclairage accessible", right: "Voir le trajet vers la salle d’eau" },
            ],
            explanation:
              "Chaque aménagement sécurise la nuit sans dépersonnaliser la chambre. L’accord de M. Karim est recherché à chaque fois.",
          },
        },
        {
          title: "Jeu : ce qui aide ou gêne l’endormissement",
          type: "sorting",
          instructions: "Classer chaque élément selon son effet sur l’endormissement de M. Karim.",
          payload: {
            prompt: "Range chaque élément selon son effet probable sur l’endormissement de M. Karim.",
            categories: [
              { id: "aide", label: "Peut aider" },
              { id: "gene", label: "Peut gêner" },
            ],
            items: [
              { id: "calme", label: "Une activité calme avant le coucher", categoryId: "aide" },
              { id: "radio_douce", label: "Sa radio à volume faible", categoryId: "aide" },
              { id: "literie", label: "Une literie confortable", categoryId: "aide" },
              { id: "bruit", label: "Le bruit des travaux dans le couloir", categoryId: "gene" },
              { id: "lumiere_forte", label: "Une lumière forte du couloir sous la porte", categoryId: "gene" },
              { id: "chaud", label: "Une chambre trop chaude pour lui", categoryId: "gene" },
            ],
            explanation:
              "Bruit, lumière, literie, activité calme et température ressentie influencent l’endormissement. On en parle avec la personne.",
          },
        },
        {
          title: "Quiz : M. Karim veut garder sa radio",
          type: "qcm",
          instructions: "Identifier la réponse qui respecte M. Karim.",
          payload: {
            question: "M. Karim veut garder la radio allumée pour s’endormir. Que fais-tu ?",
            choices: [
              { id: "negocier", label: "J’écoute et je propose avec lui un volume faible ou une minuterie, s’il l’accepte" },
              { id: "confisquer", label: "Je reprends la radio pour la nuit" },
              { id: "eteindre", label: "Je l’éteins quand il dort, sans le lui dire" },
            ],
            correctChoiceIds: ["negocier"],
            explanation: "On cherche une solution négociée, acceptable et sûre. Une confiscation arbitraire ne respecte pas ses choix.",
          },
        },
        {
          title: "Quiz : le même rituel pour tous",
          type: "qcm",
          instructions: "Justifier la façon de construire un rituel du coucher.",
          payload: {
            question: "Comment construire le rituel du coucher d’un résident ?",
            choices: [
              { id: "personnalise", label: "Avec lui, selon son rythme, ses souhaits et ses capacités" },
              { id: "standard", label: "Avec le même rituel pour tous, c’est plus simple" },
              { id: "equipe", label: "Selon l’horaire qui arrange l’équipe" },
            ],
            correctChoiceIds: ["personnalise"],
            explanation: "Le rituel est une suite d’habitudes choisies par la personne. Il est personnalisé, dans le respect des consignes.",
          },
        },
        {
          title: "Quiz : le sommeil change brutalement",
          type: "qcm",
          instructions: "Indiquer la conduite à tenir si le sommeil change brutalement.",
          payload: {
            question: "M. Karim se réveille plusieurs fois par nuit depuis trois jours, ce qui ne lui arrivait pas. Que fais-tu ?",
            choices: [
              { id: "transmettre", label: "J’observe les faits et je les transmets à l’équipe" },
              { id: "diagnostic", label: "Je conclus qu’il fait une dépression" },
              { id: "rien", label: "Rien, c’est l’âge" },
            ],
            correctChoiceIds: ["transmettre"],
            explanation: "Un changement inhabituel est observé et transmis selon le protocole, sans poser de diagnostic.",
          },
        },
        {
          title: "Vrai ou faux : la canne à portée de main",
          type: "true_false",
          instructions: "Expliquer l’intérêt de laisser les aides à portée de main.",
          payload: {
            statement: "Laisser la canne et les lunettes de M. Karim près de son lit l’aide à se lever seul la nuit en sécurité.",
            correctAnswer: true,
            explanation: "Vrai : ses aides habituelles à portée de main favorisent son autonomie et limitent le risque de chute.",
          },
        },
        {
          title: "Vrai ou faux : fermer la porte sans demander",
          type: "true_false",
          instructions: "Justifier la réponse avec le respect des choix de la personne.",
          payload: {
            statement: "L’agent décide seul si la porte et le volet restent ouverts ou fermés la nuit.",
            correctAnswer: false,
            explanation: "Faux : la lumière, le volet, la radio et la porte relèvent des choix de la personne, dans les limites de la sécurité.",
          },
        },
        {
          title: "Vrai ou faux : participer à sa préparation",
          type: "true_false",
          instructions: "Préciser comment favoriser l’autonomie au coucher.",
          payload: {
            statement: "Laisser M. Karim préparer lui-même ses repères pour la nuit favorise son autonomie.",
            correctAnswer: true,
            explanation: "Vrai : il range ses affaires et place ses repères comme il en a l’habitude. L’agent accompagne sans faire à sa place.",
          },
        },
      ],
    },
  ],
};
