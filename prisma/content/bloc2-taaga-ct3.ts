import type { InitialLearningSequence } from "./catalog-types";

// Séquence Bloc 2 de T AAGA — module CT3 « Recueillir les informations,
// s'informer sur les éléments du contexte et de la situation professionnels ».
// Correspond à la séquence 1 de la progression annuelle du Bloc 2. Les trois
// dernières séances (ajoutées le 2026-11-26) reprennent les séances 8, 9 et 10
// de la séquence 2, consacrées à CT3.3 : voir
// docs/mapping-pedagogique-t-aaga-bloc2-s2-s6.md.
// Traçabilité complète des sources : docs/mapping-pedagogique-t-aaga-bloc2.md
//
// Ce module est la source unique de ce contenu : il alimente à la fois le seed
// de développement (prisma/seed.ts) et l'import ciblé, additif et sans
// écrasement, de scripts/import-contenus.ts.
export const bloc2TAagaCt3Sequence: InitialLearningSequence = {
  title: "CT3. Cadre d’intervention, autonomie et ressources",
  description:
    "Tu vas apprendre à choisir une information fiable, à comprendre le rôle de chaque structure et à adapter ton accompagnement aux besoins d’une personne âgée.",
  lessons: [
    {
      title: "Identifier une structure d’accueil et vérifier la fiabilité d’une information",
      description:
        "Distinguer l’EHPAD, l’établissement d’hébergement pour personnes âgées dépendantes, la résidence autonomie, l’USLD, unité de soins de longue durée, et l’accueil de jour, puis contrôler l’auteur, la date et l’organisme d’une information avant de la transmettre à une famille.",
      activities: [
        {
          title: "Décodage des consignes : les verbes du bloc 2",
          type: "matching",
          instructions:
            "Identifier le sens exact de chaque verbe de consigne utilisé dans la séquence.",
          payload: {
            prompt:
              "Chaque verbe de consigne attend une production précise. Relie chaque verbe à son sens exact.",
            pairs: [
              { id: "identifier", left: "Identifier", right: "Reconnaître et nommer" },
              { id: "reperer", left: "Repérer", right: "Examiner avec précision, puis lister" },
              { id: "classer", left: "Classer", right: "Ranger des éléments dans la catégorie indiquée" },
              { id: "definir", left: "Définir", right: "Donner le sens précis d’une notion ou d’un mot" },
              { id: "deduire", left: "Déduire", right: "Établir une conséquence logique" },
              { id: "justifier", left: "Justifier", right: "Trouver les éléments qui montrent la réalité d’une affirmation" },
              { id: "expliquer", left: "Expliquer", right: "Rendre clair et compréhensible par une argumentation" },
              { id: "indiquer", left: "Indiquer", right: "Donner un renseignement" },
            ],
            explanation:
              "Repérer le verbe avant de répondre permet de savoir ce qui est réellement attendu, à l’écrit comme à l’oral.",
          },
        },
        {
          title: "À retenir : quatre structures, quatre besoins",
          type: "content",
          instructions:
            "Repérer les quatre structures d’accueil présentées dans la fiche.",
          payload: {
            body: "Une structure d’accueil accueille un public défini et remplit des missions précises.\n\nEHPAD signifie établissement d’hébergement pour personnes âgées dépendantes : il propose un hébergement permanent et un accompagnement de personnes dépendantes.\n\nRésidence autonomie : logement et services pour des personnes encore autonomes.\n\nUSLD signifie unité de soins de longue durée : elle assure des soins médicaux importants et une surveillance continue.\n\nAccueil de jour : accueil organisé pendant la journée, sans hébergement permanent.\n\nIndices à repérer : public accueilli, présence soignante, hébergement ou non, durée de l’accueil et degré d’autonomie.",
          },
        },
        {
          title: "Jeu : relier chaque structure à sa mission",
          type: "matching",
          instructions: "Identifier la mission qui correspond à chaque structure.",
          payload: {
            prompt: "Relie chaque structure d’accueil à ce qu’elle propose réellement.",
            pairs: [
              { id: "ehpad", left: "EHPAD", right: "Établissement d’hébergement pour personnes âgées dépendantes" },
              { id: "residence", left: "Résidence autonomie", right: "Logement et services pour des personnes encore autonomes" },
              { id: "usld", left: "USLD", right: "Unité de soins de longue durée" },
              { id: "accueil_jour", left: "Accueil de jour", right: "Accueil en journée, sans hébergement permanent" },
            ],
            explanation:
              "Ces quatre structures ne répondent pas aux mêmes besoins. Le public accueilli et la présence soignante sont les premiers indices.",
          },
        },
        {
          title: "Défi 01 : la question de la famille de Mme Leroux",
          type: "qcm",
          instructions:
            "Identifier la structure qui correspond au besoin exprimé par la famille.",
          payload: {
            question:
              "La famille de Mme Leroux cherche un accueil en journée seulement, pour que Mme Leroux rentre dormir chez elle. Quelle structure correspond ?",
            choices: [
              { id: "accueil_jour", label: "L’accueil de jour" },
              { id: "ehpad", label: "L’EHPAD" },
              { id: "usld", label: "L’USLD" },
              { id: "residence", label: "La résidence autonomie" },
            ],
            correctChoiceIds: ["accueil_jour"],
            explanation:
              "L’accueil de jour accueille la personne pendant la journée sans hébergement permanent. Les trois autres structures proposent un hébergement.",
          },
        },
        {
          title: "Jeu : classer les sources d’information",
          type: "sorting",
          instructions:
            "Classer chaque source selon qu’elle peut être utilisée directement ou doit être vérifiée.",
          payload: {
            prompt:
              "Aux Glycines, deux pages internet donnent des informations différentes. Classe chaque source.",
            categories: [
              { id: "utilisable", label: "Source identifiable, utilisable" },
              { id: "verifier", label: "À vérifier avant de l’utiliser" },
            ],
            items: [
              { id: "site_officiel", label: "Extrait d’un site officiel daté de cette année", categoryId: "utilisable" },
              { id: "brochure", label: "Brochure de la structure, vérifiée avec la direction", categoryId: "utilisable" },
              { id: "dossier", label: "Dossier d’accueil daté et signé", categoryId: "utilisable" },
              { id: "anonyme", label: "Publication anonyme sur un réseau social", categoryId: "verifier" },
              { id: "sans_date", label: "Page internet sans auteur ni date", categoryId: "verifier" },
              { id: "rumeur", label: "Information entendue dans le couloir", categoryId: "verifier" },
            ],
            explanation:
              "Une source fiable est identifiable, datée, récente, pertinente et recoupée. Ce qui n’est pas identifiable doit être contrôlé avant d’être transmis à une famille.",
          },
        },
        {
          title: "Vrai ou faux : une publication anonyme suffit",
          type: "true_false",
          instructions: "Justifier la réponse à partir des critères de fiabilité.",
          payload: {
            statement:
              "Une publication anonyme sur un réseau social suffit pour informer la famille d’une résidente.",
            correctAnswer: false,
            explanation:
              "Faux : sans auteur identifiable ni date, l’information doit être vérifiée et recoupée avec une source officielle avant d’être utilisée.",
          },
        },
        {
          title: "Vrai ou faux : l’accueil de jour héberge la nuit",
          type: "true_false",
          instructions: "Définir ce qu’est un accueil de jour.",
          payload: {
            statement: "L’accueil de jour propose un accueil pendant la journée, sans hébergement permanent.",
            correctAnswer: true,
            explanation: "Vrai : c’est ce qui le distingue de l’EHPAD, qui propose un hébergement permanent. Les indices à repérer sont le public accueilli, la présence soignante et l’hébergement ou non.",
          },
        },
        {
          title: "Vrai ou faux : la résidence autonomie et les soins continus",
          type: "true_false",
          instructions: "Identifier la structure qui assure des soins médicaux importants.",
          payload: {
            statement: "La résidence autonomie assure des soins médicaux importants et une surveillance continue.",
            correctAnswer: false,
            explanation: "Faux : c’est l’USLD, unité de soins de longue durée. La résidence autonomie propose un logement et des services à des personnes encore autonomes.",
          },
        },
        {
          title: "Défi 02 : une information manque",
          type: "qcm",
          instructions:
            "Indiquer la conduite à tenir quand une mission de la structure n’est pas connue.",
          payload: {
            question:
              "Une famille pose une question sur une mission des Glycines que tu ne connais pas. Que fais-tu ?",
            choices: [
              { id: "ressource", label: "Dire que tu vérifies, puis demander à une personne ressource ou consulter un document officiel" },
              { id: "inventer", label: "Donner une réponse approximative pour ne pas rester silencieux" },
              { id: "promettre", label: "Promettre une prise en charge pour rassurer la famille" },
              { id: "forum", label: "Reprendre ce qui est écrit sur un forum" },
            ],
            correctChoiceIds: ["ressource"],
            explanation:
              "Présenter la structure sans inventer fait partie du rôle. Une information manquante se demande à une personne ressource ; elle ne se devine pas et ne se promet pas.",
          },
        },
      ],
    },
    {
      title: "Repérer son rôle, ses limites et les moyens de prévention",
      description:
        "Situer son intervention dans l’équipe, choisir le bon relais quand une demande dépasse ses limites et repérer un risque avant d’agir.",
      activities: [
        {
          title: "À retenir : mon rôle, mes limites, mes relais",
          type: "content",
          instructions: "Repérer les personnes et les lieux ressources présentés dans la fiche.",
          payload: {
            body: "L’agent accompagnant au grand âge réalise les activités autorisées par sa fonction et transmet les demandes qui sortent de son champ.\n\nAAGA signifie agent accompagnant au grand âge. Dans l’équipe des Glycines, l’agent AAGA travaille avec la direction, le médecin coordonnateur, l’infirmier, l’aide-soignant, l’animation et la maintenance.\n\nLe relais dépend de la situation : un soin va à l’équipe soignante, une panne à la maintenance, un stock au responsable identifié.\n\nAvant d’agir sur un danger : repérer le danger, ne pas créer un second danger, sécuriser dans ses limites, alerter le relais et tracer selon le protocole.\n\nUne transmission décrit des faits observés, datés et adressés. Elle ne contient ni interprétation ni diagnostic.",
          },
        },
        {
          title: "Jeu : je peux, je transmets, je ne fais pas seul",
          type: "sorting",
          instructions: "Classer chaque situation selon ce que l’agent peut réellement faire.",
          payload: {
            prompt:
              "Pour chaque situation rencontrée aux Glycines, choisis la bonne colonne.",
            categories: [
              { id: "je_peux", label: "Je peux le faire" },
              { id: "je_transmets", label: "Je transmets" },
              { id: "pas_seul", label: "Je ne fais pas seul" },
            ],
            items: [
              { id: "habillage", label: "Aider Mme Rose à s’habiller, comme prévu au projet de vie", categoryId: "je_peux" },
              { id: "sol", label: "Signaler et baliser un sol mouillé dans le couloir", categoryId: "je_peux" },
              { id: "stock", label: "Prévenir que le stock de gants est presque vide", categoryId: "je_transmets" },
              { id: "medicament", label: "Trouver un médicament tombé au sol", categoryId: "je_transmets" },
              { id: "refus", label: "Constater un refus d’aide répété", categoryId: "je_transmets" },
              { id: "barriere", label: "Réparer une barrière de lit défectueuse", categoryId: "pas_seul" },
              { id: "soin", label: "Réaliser un soin demandé par une résidente", categoryId: "pas_seul" },
              { id: "visiteur", label: "Donner à un visiteur une information médicale sur une résidente", categoryId: "pas_seul" },
            ],
            explanation:
              "L’agent agit dans ses limites de rôle, transmet les faits préoccupants et les dysfonctionnements, et ne réalise jamais seul ce qui relève d’un autre professionnel ou du secret professionnel.",
          },
        },
        {
          title: "Défi 03 : la demande de Mme Rose",
          type: "qcm",
          instructions: "Déduire la conduite à tenir face à une demande hors de son rôle.",
          payload: {
            question:
              "Mme Rose demande un soin qui ne relève pas de l’agent. Quelle réponse est professionnelle ?",
            choices: [
              { id: "expliquer", label: "Expliquer calmement ta limite de rôle et transmettre la demande au professionnel compétent" },
              { id: "faire", label: "Réaliser le soin pour ne pas la décevoir" },
              { id: "refuser_sec", label: "Refuser sèchement sans explication et passer à autre chose" },
              { id: "oublier", label: "Ne rien dire et espérer qu’elle oublie sa demande" },
            ],
            correctChoiceIds: ["expliquer"],
            explanation:
              "Respecter ses limites n’est pas abandonner la personne : l’agent explique, rassure et transmet la demande à l’équipe soignante.",
          },
        },
        {
          title: "Défi 04 : le carton dans le couloir",
          type: "qcm",
          instructions: "Indiquer la première action à mener face à un passage encombré.",
          payload: {
            question:
              "Un carton gêne le passage dans le couloir des Glycines. Quel est le premier objectif ?",
            choices: [
              { id: "securiser", label: "Sécuriser la zone sans se mettre en danger, puis alerter le relais" },
              { id: "porter", label: "Porter seul le carton, même s’il est très lourd" },
              { id: "attendre", label: "Attendre la fin du service pour en parler" },
              { id: "contourner", label: "Contourner le carton et continuer sa tournée" },
            ],
            correctChoiceIds: ["securiser"],
            explanation:
              "On repère le danger et la personne exposée avant d’agir. La mesure immédiate ne doit pas créer un second danger ; la mesure durable passe par le relais et la traçabilité.",
          },
        },
        {
          title: "Vrai ou faux : la transmission contient un avis",
          type: "true_false",
          instructions: "Justifier la réponse à partir de la fiche de notions.",
          payload: {
            statement:
              "Une transmission professionnelle contient l’interprétation personnelle de l’agent.",
            correctAnswer: false,
            explanation:
              "Faux : la transmission décrit des faits observés, avec la date, le contexte et le destinataire. L’interprétation et le diagnostic relèvent d’autres professionnels.",
          },
        },
        {
          title: "Vrai ou faux : le bon relais selon la situation",
          type: "true_false",
          instructions: "Identifier le relais adapté à chaque type de demande.",
          payload: {
            statement: "Une panne se transmet à la maintenance, et un soin à l’équipe soignante.",
            correctAnswer: true,
            explanation: "Vrai : le relais dépend de la situation. Transmettre au bon professionnel fait gagner du temps et évite qu’une demande se perde.",
          },
        },
        {
          title: "Vrai ou faux : signaler un stock presque vide",
          type: "true_false",
          instructions: "Expliquer l’intérêt du signalement pour l’équipe.",
          payload: {
            statement:
              "Signaler un stock de gants presque vide fait partie du rôle de l’agent.",
            correctAnswer: true,
            explanation:
              "Vrai : alerter sur l’état du stock évite une rupture qui empêcherait d’appliquer le protocole. C’est une contrainte technique de l’intervention.",
          },
        },
      ],
    },
    {
      title: "Classer les décisions selon le projet d’établissement, de service ou de vie",
      description:
        "Distinguer les trois projets qui encadrent l’accompagnement, et utiliser le projet de vie pour adapter une action à la demande réelle de la personne.",
      activities: [
        {
          title: "À retenir : trois projets, trois niveaux",
          type: "content",
          instructions: "Définir chacun des trois projets présentés dans la fiche.",
          payload: {
            body: "Projet d’établissement : il fixe les orientations générales de la structure, par exemple une politique de bientraitance ou les horaires généraux.\n\nProjet de service : il organise une unité ou une équipe, par exemple le plan d’animation ou l’organisation de l’unité.\n\nProjet de vie : il est individuel et évolutif. Il part des habitudes, des besoins, des souhaits et des objectifs de la personne.\n\nLa personne participe à son projet de vie selon ses capacités et son accord. La famille, les professionnels et le référent recueillent, proposent, mettent en œuvre et suivent, sans décider à sa place.\n\nQuand un souhait change : observer, écouter, proposer dans son rôle et transmettre pour le suivi.",
          },
        },
        {
          title: "Jeu : du collectif à la personne",
          type: "sorting",
          instructions: "Classer chaque décision dans le projet auquel elle appartient.",
          payload: {
            prompt: "Range chaque décision des Glycines dans le bon projet.",
            categories: [
              { id: "etablissement", label: "Projet d’établissement" },
              { id: "service", label: "Projet de service" },
              { id: "vie", label: "Projet de vie" },
            ],
            items: [
              { id: "horaires", label: "Les horaires généraux de la structure", categoryId: "etablissement" },
              { id: "bientraitance", label: "La politique de bientraitance de la structure", categoryId: "etablissement" },
              { id: "unite", label: "L’organisation de l’unité", categoryId: "service" },
              { id: "animation", label: "Le plan d’animation du service", categoryId: "service" },
              { id: "jardiner", label: "Le souhait de Mme Rose de jardiner", categoryId: "vie" },
              { id: "habitudes", label: "Les habitudes du matin d’une résidente", categoryId: "vie" },
            ],
            explanation:
              "L’établissement fixe les orientations, le service organise l’équipe, le projet de vie appartient à la personne.",
          },
        },
        {
          title: "Défi 05 : Mme Rose ne veut plus de l’atelier jardin",
          type: "qcm",
          instructions: "Déduire l’action adaptée au changement de souhait de la résidente.",
          payload: {
            question:
              "Mme Rose ne souhaite plus participer à l’atelier jardin, alors que ce souhait figure dans son projet de vie. Que fais-tu ?",
            choices: [
              { id: "proposer", label: "Respecter son refus, proposer une adaptation qui correspond à ses souhaits actuels et transmettre à l’équipe pour le suivi" },
              { id: "insister", label: "Insister, puisque le jardin est écrit dans son projet de vie" },
              { id: "supprimer", label: "Décider seul de supprimer définitivement l’atelier de son projet" },
              { id: "rien", label: "Ne rien dire à l’équipe, ce n’est qu’une activité" },
            ],
            correctChoiceIds: ["proposer"],
            explanation:
              "Le projet de vie est évolutif. Le refus et l’alternative proposée sont transmis à l’équipe, qui actualise le projet avec la personne.",
          },
        },
        {
          title: "Vrai ou faux : trois projets, trois portées",
          type: "true_false",
          instructions: "Expliquer la différence de portée entre le projet d’établissement et le projet de vie.",
          payload: {
            statement: "Le projet d’établissement fixe les orientations de toute la structure, alors que le projet de vie est individuel.",
            correctAnswer: true,
            explanation: "Vrai : entre les deux, le projet de service organise une unité ou une équipe. Trois niveaux, du plus collectif au plus personnel.",
          },
        },
        {
          title: "Vrai ou faux : décider à la place de la personne",
          type: "true_false",
          instructions: "Expliquer la place de la personne dans son projet de vie.",
          payload: {
            statement: "La famille et les professionnels décident du projet de vie à la place de la personne.",
            correctAnswer: false,
            explanation: "Faux : ils recueillent, proposent, mettent en œuvre et suivent, sans décider à sa place. La personne participe selon ses capacités et son accord.",
          },
        },
        {
          title: "Jeu : qui contribue au projet de vie ?",
          type: "matching",
          instructions: "Identifier la contribution de chaque acteur du projet de vie.",
          payload: {
            prompt: "Relie chaque acteur à sa contribution réelle.",
            pairs: [
              { id: "personne", left: "La personne", right: "Exprime ses souhaits et participe selon ses capacités" },
              { id: "famille", left: "La famille ou le représentant", right: "Apporte des informations sur les habitudes et le parcours" },
              { id: "professionnels", left: "Les professionnels", right: "Recueillent, proposent et mettent en œuvre dans leur rôle" },
              { id: "referent", left: "Le référent", right: "Assure le suivi et l’actualisation du projet" },
            ],
            explanation:
              "La personne est au centre. Les autres acteurs recueillent, proposent, mettent en œuvre et suivent, sans décider à sa place.",
          },
        },
        {
          title: "Vrai ou faux : un projet de vie figé",
          type: "true_false",
          instructions: "Justifier la réponse à partir de la fiche de notions.",
          payload: {
            statement: "Le projet de vie est écrit une fois pour toutes et ne change plus.",
            correctAnswer: false,
            explanation:
              "Faux : le projet de vie est individuel et évolutif. Il s’adapte aux souhaits, aux capacités et aux besoins de la personne, grâce au suivi.",
          },
        },
      ],
    },
    {
      title: "Définir les mesures de protection des majeurs et respecter les droits",
      description:
        "Présenter les principes généraux de la protection juridique et repérer ce qui reste un choix de la personne dans la vie quotidienne.",
      activities: [
        {
          title: "À retenir : la protection des majeurs",
          type: "content",
          instructions: "Repérer les trois mesures de protection présentées dans la fiche.",
          payload: {
            body: "Une mesure de protection juridique est décidée par un juge, en fonction de la situation de la personne.\n\nSauvegarde de justice : mesure de protection généralement temporaire.\n\nCuratelle : la personne est assistée pour certains actes.\n\nTutelle : la personne peut être représentée pour certains actes.\n\nCes mesures ne suppriment ni tous les droits, ni les choix de la vie quotidienne. La personne garde sa dignité et participe aux décisions qui la concernent.\n\nL’agent ne décide pas à la place de la personne pour les choix quotidiens, et n’interprète pas seul un jugement : il transmet au professionnel compétent.",
          },
        },
        {
          title: "Jeu : trois mesures, trois niveaux",
          type: "matching",
          instructions: "Définir chaque mesure de protection par sa description exacte.",
          payload: {
            prompt: "Relie chaque mesure de protection à sa description.",
            pairs: [
              { id: "sauvegarde", left: "Sauvegarde de justice", right: "Protection généralement temporaire" },
              { id: "curatelle", left: "Curatelle", right: "Assistance de la personne pour certains actes" },
              { id: "tutelle", left: "Tutelle", right: "Représentation de la personne pour certains actes" },
              { id: "juge", left: "Le juge", right: "Décide de la mesure adaptée à la situation" },
            ],
            explanation:
              "Les trois mesures n’ont pas le même niveau d’intervention. C’est le juge qui décide, jamais l’équipe.",
          },
        },
        {
          title: "Défi 06 : la tenue de Mme Yvette",
          type: "qcm",
          instructions: "Justifier la réponse à donner à une résidente sous tutelle.",
          payload: {
            question:
              "Mme Yvette est sous tutelle. Elle veut porter une tenue différente de celle préparée. Que fais-tu ?",
            choices: [
              { id: "respecter", label: "Respecter son choix, la rassurer et lui proposer les vêtements disponibles" },
              { id: "imposer", label: "Imposer la tenue préparée, puisqu’elle est sous tutelle" },
              { id: "tuteur", label: "Appeler le tuteur pour qu’il choisisse la tenue du jour" },
              { id: "juger", label: "Lui expliquer que son choix n’est pas raisonnable" },
            ],
            correctChoiceIds: ["respecter"],
            explanation:
              "La tutelle porte sur certains actes juridiques. Le choix d’une tenue reste un choix quotidien : il appartient à la personne et sa dignité doit être respectée.",
          },
        },
        {
          title: "Vrai ou faux : qui décide d’une mesure de protection",
          type: "true_false",
          instructions: "Identifier qui décide d’une mesure de protection juridique.",
          payload: {
            statement: "Une mesure de protection juridique est décidée par un juge, selon la situation de la personne.",
            correctAnswer: true,
            explanation: "Vrai : ni la famille ni l’établissement ne la décident. L’agent, lui, n’interprète jamais seul un jugement : il transmet au professionnel compétent.",
          },
        },
        {
          title: "Vrai ou faux : la curatelle et la tutelle, c’est pareil",
          type: "true_false",
          instructions: "Définir la curatelle et la tutelle.",
          payload: {
            statement: "En curatelle la personne est assistée pour certains actes, en tutelle elle peut être représentée pour certains actes.",
            correctAnswer: true,
            explanation: "Vrai : c’est la différence entre les deux. La sauvegarde de justice, elle, est généralement une mesure temporaire.",
          },
        },
        {
          title: "Jeu : qui décide quoi au quotidien ?",
          type: "sorting",
          instructions: "Classer chaque situation selon la personne qui intervient réellement.",
          payload: {
            prompt: "Pour chaque situation, indique qui intervient.",
            categories: [
              { id: "personne", label: "La personne choisit" },
              { id: "representant", label: "Le représentant intervient" },
              { id: "transmettre", label: "Je transmets sans interpréter" },
            ],
            items: [
              { id: "tenue", label: "Le choix d’une tenue le matin", categoryId: "personne" },
              { id: "activite", label: "Le refus de participer à une activité", categoryId: "personne" },
              { id: "financier", label: "Une décision financière importante", categoryId: "representant" },
              { id: "contrat", label: "La signature d’un acte juridique", categoryId: "representant" },
              { id: "courrier", label: "Un document juridique reçu par la résidente", categoryId: "transmettre" },
              { id: "question", label: "Une question de la famille sur la portée de la mesure", categoryId: "transmettre" },
            ],
            explanation:
              "Les choix de la vie quotidienne restent ceux de la personne. Les actes juridiques dépendent de la mesure. Face à une question juridique, l’agent transmet.",
          },
        },
        {
          title: "Vrai ou faux : la tutelle supprime tous les choix",
          type: "true_false",
          instructions: "Expliquer ce que la mesure change réellement pour la personne.",
          payload: {
            statement:
              "Une personne sous tutelle ne peut plus exprimer aucun choix dans sa vie quotidienne.",
            correctAnswer: false,
            explanation:
              "Faux : la mesure porte sur certains actes. La personne garde des droits, participe aux décisions qui la concernent et conserve ses choix quotidiens.",
          },
        },
      ],
    },
    {
      title: "Repérer les effets du vieillissement sans généraliser",
      description:
        "Distinguer les modifications biologiques, cognitives et psychologiques liées au vieillissement, et séparer un changement progressif d’un signe inhabituel à transmettre.",
      activities: [
        {
          title: "À retenir : trois dimensions du vieillissement",
          type: "content",
          instructions: "Définir les trois dimensions présentées dans la fiche.",
          payload: {
            body: "Le vieillissement peut modifier le corps, certaines fonctions cognitives et le vécu psychologique.\n\nBiologique : ce qui concerne le corps et son fonctionnement, par exemple une force diminuée ou une audition réduite.\n\nCognitif : ce qui concerne la mémoire, l’attention et la compréhension, par exemple un temps de réponse plus long.\n\nPsychologique : ce qui concerne les émotions et le vécu, par exemple une tristesse après un décès.\n\nChaque personne vieillit différemment. Une même observation peut concerner plusieurs dimensions.\n\nJe n’infantilise pas et je ne pose pas de diagnostic. Un changement soudain ou inhabituel est transmis rapidement.",
          },
        },
        {
          title: "Jeu : classer les observations de Mme Rose",
          type: "sorting",
          instructions: "Classer chaque observation dans la dimension à laquelle elle se rattache.",
          payload: {
            prompt: "Range chaque observation faite aux Glycines.",
            categories: [
              { id: "biologique", label: "Biologique" },
              { id: "cognitif", label: "Cognitif" },
              { id: "psychologique", label: "Psychologique" },
            ],
            items: [
              { id: "force", label: "Une force diminuée pour porter son plateau", categoryId: "biologique" },
              { id: "audition", label: "Une audition réduite dans le groupe", categoryId: "biologique" },
              { id: "marche", label: "Une marche plus lente depuis plusieurs mois", categoryId: "biologique" },
              { id: "temps", label: "Un temps de réponse plus long aux questions", categoryId: "cognitif" },
              { id: "oubli", label: "Un oubli inhabituel ce matin", categoryId: "cognitif" },
              { id: "tristesse", label: "Une tristesse depuis le décès d’une amie", categoryId: "psychologique" },
            ],
            explanation:
              "Le vieillissement touche le corps, les fonctions cognitives et le vécu psychologique. Classer une observation aide à choisir l’adaptation, pas à poser un diagnostic.",
          },
        },
        {
          title: "Jeu : adapter son accompagnement",
          type: "matching",
          instructions: "Déduire l’adaptation qui correspond à chaque observation.",
          payload: {
            prompt: "Relie chaque observation à une adaptation respectueuse.",
            pairs: [
              { id: "lent", left: "Temps de réponse plus long", right: "Laisser plus de temps sans finir ses phrases" },
              { id: "audition", left: "Audition réduite", right: "Se placer face à la personne et réduire le bruit" },
              { id: "marche", left: "Marche ralentie", right: "Sécuriser le déplacement et proposer un appui" },
              { id: "tristesse", left: "Tristesse persistante", right: "Écouter sans infantiliser et transmettre à l’équipe" },
            ],
            explanation:
              "L’adaptation part des capacités réelles observées. Elle maintient la participation de la personne et évite tout jugement.",
          },
        },
        {
          title: "Vrai ou faux : une audition réduite",
          type: "true_false",
          instructions: "Identifier la dimension du vieillissement concernée par cette observation.",
          payload: {
            statement: "Une force diminuée ou une audition réduite relèvent de la dimension biologique du vieillissement.",
            correctAnswer: true,
            explanation: "Vrai : le biologique concerne le corps et son fonctionnement. Le cognitif concerne la mémoire, l’attention et la compréhension, et le psychologique les émotions et le vécu.",
          },
        },
        {
          title: "Vrai ou faux : tout le monde vieillit pareil",
          type: "true_false",
          instructions: "Expliquer si les effets du vieillissement sont les mêmes pour tous.",
          payload: {
            statement: "Les effets du vieillissement sont les mêmes pour toutes les personnes du même âge.",
            correctAnswer: false,
            explanation: "Faux : chaque personne vieillit différemment, et une même observation peut concerner plusieurs dimensions à la fois. Généraliser conduit à mal accompagner.",
          },
        },
        {
          title: "Défi 07 : habituel ou inhabituel ?",
          type: "qcm",
          instructions: "Repérer le changement qui doit être transmis rapidement.",
          payload: {
            question:
              "Mme Rose marche plus lentement depuis des mois, entend moins bien depuis longtemps, est triste depuis un décès, et paraît soudain confuse ce matin. Quel élément transmets-tu en priorité ?",
            choices: [
              { id: "confusion", label: "La confusion apparue ce matin, parce qu’elle est soudaine et inhabituelle" },
              { id: "marche", label: "La marche ralentie, installée depuis plusieurs mois" },
              { id: "audition", label: "L’audition réduite, connue de l’équipe" },
              { id: "tristesse", label: "La tristesse, déjà notée après le décès" },
            ],
            correctChoiceIds: ["confusion"],
            explanation:
              "Les changements progressifs sont déjà connus et suivis. Un changement soudain est un signe inhabituel : il se transmet rapidement, avec la date, le contexte et les faits.",
          },
        },
        {
          title: "Vrai ou faux : nommer la maladie",
          type: "true_false",
          instructions: "Expliquer la limite du rôle de l’agent face à une observation.",
          payload: {
            statement:
              "En observant une confusion soudaine, l’agent peut indiquer dans la transmission la maladie dont il s’agit.",
            correctAnswer: false,
            explanation:
              "Faux : l’agent décrit des faits observés, datés et contextualisés. Le diagnostic relève d’un professionnel de santé.",
          },
        },
      ],
    },
    {
      title: "Déduire l’aide juste à partir du degré d’autonomie",
      description:
        "Utiliser les informations du projet de vie et d’une grille simplifiée pour ajuster l’aide, puis repérer les facilitateurs et les obstacles de l’environnement.",
      activities: [
        {
          title: "À retenir : autonomie, dépendance et environnement",
          type: "content",
          instructions: "Repérer ce que l’agent peut faire et ce qu’il ne fait pas.",
          payload: {
            body: "L’autonomie est la capacité de décider et d’agir dans sa vie quotidienne. Elle varie selon les actes et selon les moments.\n\nLa dépendance est le besoin d’aide pour réaliser certains actes.\n\nAGGIR signifie autonomie gérontologie groupes iso-ressources : c’est une grille utilisée par des professionnels pour apprécier l’autonomie. Le GIR, groupe iso-ressources, indique un niveau de perte d’autonomie. L’élève exploite des informations, il ne calcule pas seul un GIR.\n\nAider juste ce qu’il faut : laisser faire ce qui est possible, compléter seulement ce qui est nécessaire, encourager sans faire à la place.\n\nUn environnement peut faciliter ou limiter le déplacement. Un facilitateur aide la personne à agir, par exemple un bon éclairage. Un obstacle la gêne, par exemple un meuble dans le passage.",
          },
        },
        {
          title: "Défi 08 : l’aide juste pour M. Karim",
          type: "qcm",
          instructions: "Déduire l’aide adaptée à partir des capacités observées.",
          payload: {
            question:
              "M. Karim réalise seul sa toilette du visage. Quelle attitude maintient sa participation ?",
            choices: [
              { id: "laisser", label: "Le laisser faire, préparer le matériel à portée et rester disponible" },
              { id: "faire", label: "Réaliser la toilette à sa place, ce sera plus rapide" },
              { id: "refuser", label: "Refuser toute présence, puisqu’il est autonome pour cet acte" },
              { id: "global", label: "Décider qu’il est autonome pour tous les actes de la journée" },
            ],
            correctChoiceIds: ["laisser"],
            explanation:
              "On laisse faire ce que la personne peut réaliser et on complète seulement ce qui est nécessaire. L’autonomie s’apprécie acte par acte.",
          },
        },
        {
          title: "Jeu : lire une grille simplifiée",
          type: "sorting",
          instructions: "Classer chaque acte de M. Karim selon le niveau d’aide nécessaire.",
          payload: {
            prompt:
              "À partir de l’observation et du projet de vie de M. Karim, range chaque acte.",
            categories: [
              { id: "seul", label: "Fait seul" },
              { id: "partielle", label: "Aide partielle" },
              { id: "importante", label: "Aide importante" },
            ],
            items: [
              { id: "visage", label: "Toilette du visage", categoryId: "seul" },
              { id: "repas", label: "Manger son repas installé à table", categoryId: "seul" },
              { id: "vetements", label: "Choisir ses vêtements", categoryId: "partielle" },
              { id: "deplacement", label: "Se déplacer avec sa canne vers la salle à manger", categoryId: "partielle" },
              { id: "douche", label: "Toilette complète du corps", categoryId: "importante" },
            ],
            explanation:
              "Les capacités se séparent activité par activité. Une seule difficulté ne permet pas de déduire un niveau d’autonomie global.",
          },
        },
        {
          title: "Vrai ou faux : l’autonomie varie",
          type: "true_false",
          instructions: "Définir l’autonomie d’une personne accompagnée.",
          payload: {
            statement: "L’autonomie est la capacité de décider et d’agir dans sa vie quotidienne, et elle varie selon les actes et les moments.",
            correctAnswer: true,
            explanation: "Vrai : une personne peut être autonome pour s’habiller et avoir besoin d’aide pour se déplacer, et cela peut changer d’un jour à l’autre.",
          },
        },
        {
          title: "Vrai ou faux : aider, c’est faire à la place",
          type: "true_false",
          instructions: "Déduire la bonne façon d’aider une personne partiellement autonome.",
          payload: {
            statement: "Bien aider, c’est faire à la place de la personne tout ce qui lui demande un effort.",
            correctAnswer: false,
            explanation: "Faux : aider juste ce qu’il faut, c’est laisser faire ce qui est possible, compléter seulement ce qui est nécessaire, et encourager sans faire à la place.",
          },
        },
        {
          title: "Jeu : facilitateur ou obstacle ?",
          type: "sorting",
          instructions: "Classer chaque élément de la chambre selon son effet sur le déplacement.",
          payload: {
            prompt: "Dans la chambre de M. Karim, range chaque élément observé.",
            categories: [
              { id: "facilitateur", label: "Facilitateur" },
              { id: "obstacle", label: "Obstacle" },
            ],
            items: [
              { id: "eclairage", label: "Un éclairage suffisant la nuit", categoryId: "facilitateur" },
              { id: "repere", label: "Un repère contrasté sur le chemin des toilettes", categoryId: "facilitateur" },
              { id: "barre", label: "Une barre d’appui bien fixée", categoryId: "facilitateur" },
              { id: "table", label: "Une table posée dans le passage", categoryId: "obstacle" },
              { id: "cable", label: "Un câble qui traverse le sol", categoryId: "obstacle" },
              { id: "tapis", label: "Un tapis qui glisse", categoryId: "obstacle" },
            ],
            explanation:
              "Décrire les caractéristiques d’un environnement facilitant ou limitant fait partie de l’analyse. L’adaptation se fait dans ses limites, avec l’accord de la personne, puis se transmet.",
          },
        },
        {
          title: "Vrai ou faux : calculer le GIR",
          type: "true_false",
          instructions: "Justifier la réponse à partir de la fiche de notions.",
          payload: {
            statement: "L’élève calcule seul le GIR d’un résident à partir de la grille AGGIR.",
            correctAnswer: false,
            explanation:
              "Faux : AGGIR, autonomie gérontologie groupes iso-ressources, est utilisée par des professionnels. L’élève exploite des informations sur l’autonomie et respecte les consignes de l’équipe.",
          },
        },
      ],
    },
    {
      title: "Traiter une situation d’accueil complète aux Glycines",
      description:
        "Réinvestir les trois compétences du module sur l’arrivée d’une nouvelle résidente : sélectionner les informations fiables, ajuster l’aide et sécuriser l’environnement.",
      activities: [
        {
          title: "La méthode attendue à l’épreuve",
          type: "content",
          instructions: "Repérer les quatre étapes attendues dans une réponse construite.",
          payload: {
            body: "Face à une situation professionnelle, la réponse suit toujours les mêmes étapes.\n\n1. Repérer les faits utiles : qui, où, quand, ce qui est observé.\n\n2. Vérifier la source : auteur identifiable, date, organisme, information recoupée.\n\n3. Agir dans son rôle : ce que je peux faire, ce que je sécurise, ce que je ne fais pas seul.\n\n4. Transmettre : des faits précis, datés, adressés au bon professionnel, sans interprétation.\n\nCette méthode vaut pour l’accueil d’un résident comme pour l’analyse d’une activité en PFMP, période de formation en milieu professionnel.",
          },
        },
        {
          title: "Mission Glycines 01 : préparer l’accueil de Mme Denise",
          type: "qcm",
          instructions: "Identifier l’information qui peut être utilisée comme un fait.",
          payload: {
            question:
              "Pour préparer l’accueil de Mme Denise, quatre éléments arrivent. Lequel peux-tu utiliser directement comme un fait ?",
            choices: [
              { id: "dossier", label: "Le dossier d’accueil daté et les paroles de Mme Denise elle-même" },
              { id: "note", label: "Une note anonyme trouvée dans le bureau" },
              { id: "couloir", label: "Une remarque entendue dans le couloir" },
              { id: "reseau", label: "Un commentaire publié sur un réseau social" },
            ],
            correctChoiceIds: ["dossier"],
            explanation:
              "Priorité aux paroles de la personne et aux documents identifiés et récents. Une information anonyme non vérifiée n’est pas utilisée comme fait.",
          },
        },
        {
          title: "Mission Glycines 02 : ajuster l’aide",
          type: "qcm",
          instructions: "Justifier le choix d’une aide graduée pour Mme Denise.",
          payload: {
            question:
              "Mme Denise s’habille seule mais a besoin d’aide pour boutonner son gilet. Quelle aide proposes-tu ?",
            choices: [
              { id: "graduee", label: "La laisser s’habiller et n’intervenir que pour le boutonnage, en lui proposant de choisir sa tenue" },
              { id: "tout", label: "L’habiller entièrement pour gagner du temps" },
              { id: "rien", label: "Ne rien proposer, puisqu’elle s’habille seule" },
              { id: "decider", label: "Choisir sa tenue à sa place pour éviter l’hésitation" },
            ],
            correctChoiceIds: ["graduee"],
            explanation:
              "L’aide se règle sur les capacités réelles et sur le projet de vie. La participation et les souhaits de la personne sont recherchés.",
          },
        },
        {
          title: "Mission Glycines 03 : sécuriser et transmettre",
          type: "qcm",
          instructions: "Indiquer l’action correcte face à un matériel défectueux.",
          payload: {
            question:
              "Dans la chambre de Mme Denise, une barre d’appui bouge et le stock de protections est presque vide. Que fais-tu ?",
            choices: [
              { id: "relais", label: "Ne pas utiliser la barre, signaler le défaut à la maintenance, alerter sur le stock et tracer la transmission" },
              { id: "reparer", label: "Resserrer toi-même la barre avec les outils trouvés dans le local" },
              { id: "utiliser", label: "L’utiliser quand même en prévenant Mme Denise d’être prudente" },
              { id: "plus_tard", label: "Attendre la visite de la famille pour en parler" },
            ],
            correctChoiceIds: ["relais"],
            explanation:
              "Il faut différencier la correction immédiate autorisée, le balisage, la demande de maintenance et le signalement de stock. La transmission est factuelle, datée et adressée.",
          },
        },
        {
          title: "Vrai ou faux : le secret professionnel à l’accueil",
          type: "true_false",
          instructions: "Expliquer ce que la confidentialité impose à l’accueil.",
          payload: {
            statement:
              "Un visiteur peut obtenir les informations du dossier de Mme Denise s’il dit être un proche.",
            correctAnswer: false,
            explanation:
              "Faux : le secret et la vie privée sont protégés. L’agent n’a pas à communiquer ces informations et oriente la demande vers le professionnel compétent.",
          },
        },
        {
          title: "Vrai ou faux : transmettre des faits",
          type: "true_false",
          instructions: "Justifier ce que doit contenir une transmission professionnelle.",
          payload: {
            statement: "Une transmission contient des faits précis et datés, adressés au bon professionnel, sans interprétation.",
            correctAnswer: true,
            explanation: "Vrai : c’est la quatrième étape de la méthode. L’interprétation et l’avis personnel n’y ont pas leur place : ils faussent la lecture de ceux qui prendront le relais.",
          },
        },
        {
          title: "Vrai ou faux : vérifier la source d’une information",
          type: "true_false",
          instructions: "Repérer ce qui rend une information fiable.",
          payload: {
            statement: "Une information est fiable dès lors qu’elle est publiée sur internet.",
            correctAnswer: false,
            explanation: "Faux : il faut vérifier l’auteur identifiable, la date, l’organisme, et recouper l’information. Une publication anonyme ou sans date ne suffit pas.",
          },
        },
        {
          title: "Jeu : reconstituer le module CT3",
          type: "sorting",
          instructions: "Classer chaque notion dans la compétence à laquelle elle appartient.",
          payload: {
            prompt: "Range chaque notion travaillée dans la séquence.",
            categories: [
              { id: "ct31", label: "CT3.1 Cadre de l’intervention" },
              { id: "ct32", label: "CT3.2 Degré d’autonomie" },
              { id: "ct33", label: "CT3.3 Ressources et contraintes techniques" },
            ],
            items: [
              { id: "structures", label: "Structures d’accueil et missions", categoryId: "ct31" },
              { id: "projets", label: "Projets d’établissement, de service et de vie", categoryId: "ct31" },
              { id: "majeurs", label: "Protection des majeurs vulnérables", categoryId: "ct31" },
              { id: "roles", label: "Rôles, limites et relais dans l’équipe", categoryId: "ct31" },
              { id: "vieillissement", label: "Vieillissement, perte d’autonomie et dépendance", categoryId: "ct32" },
              { id: "aggir", label: "Outils d’évaluation de l’autonomie", categoryId: "ct32" },
              { id: "environnement", label: "Environnement facilitant ou limitant le déplacement", categoryId: "ct33" },
              { id: "materiel", label: "Matériel, produits et état du stock", categoryId: "ct33" },
            ],
            explanation:
              "Le module CT3 réunit trois compétences : identifier le cadre de son intervention, prendre en compte le degré d’autonomie, identifier les ressources et les contraintes techniques.",
          },
        },
      ],
    },
    {
      title: "Repérer les ressources et les contraintes avant d’intervenir",
      description:
        "Tu vas apprendre à lire une chambre, un chariot et un protocole avant d’agir, et à savoir quand appliquer, arrêter ou alerter.",
      activities: [
        {
          title: "À retenir : le contexte de l’activité",
          type: "content",
          instructions: "Repérer les éléments à vérifier avant de commencer une activité.",
          payload: {
            body: "Avant d’agir, je repère le contexte de l’activité : le lieu, les équipements, les matériels, les produits disponibles et le protocole applicable.\n\nUne ressource technique est un élément disponible qui aide à réaliser l’activité en sécurité : barres d’appui, sonnette, éclairage, chariot complet.\n\nUne contrainte technique limite ou empêche l’intervention : tapis, sol mouillé, chariot incomplet, prise inaccessible.\n\nJe lis le protocole affiché avant de préparer mon matériel. Je n’utilise ni un produit sans étiquette ni un matériel défectueux.\n\nJ’exploite ce qui est disponible, je reste dans mes limites de rôle et je signale au professionnel compétent ce qui manque ou ne convient pas.",
          },
        },
        {
          title: "Jeu : ressource ou contrainte dans la chambre de M. Karim",
          type: "sorting",
          instructions: "Classer chaque élément de la chambre en ressource ou en contrainte.",
          payload: {
            prompt: "La chambre de M. Karim a été réaménagée après une fuite. Range chaque élément.",
            categories: [
              { id: "ressource", label: "Ressource technique" },
              { id: "contrainte", label: "Contrainte technique" },
            ],
            items: [
              { id: "barres", label: "Barres d’appui dans la salle d’eau", categoryId: "ressource" },
              { id: "sonnette", label: "Sonnette à portée de main", categoryId: "ressource" },
              { id: "eclairage", label: "Éclairage de nuit en état de marche", categoryId: "ressource" },
              { id: "tapis", label: "Tapis devant le lit", categoryId: "contrainte" },
              { id: "sol", label: "Sol fraîchement lavé", categoryId: "contrainte" },
              { id: "chariot", label: "Chariot d’entretien pas réapprovisionné", categoryId: "contrainte" },
              { id: "prise", label: "Prise électrique cachée derrière le fauteuil", categoryId: "contrainte" },
            ],
            explanation:
              "Une ressource aide à réaliser l’activité, une contrainte la limite. Le repérage se fait avant de commencer, pas pendant le geste.",
          },
        },
        {
          title: "Jeu : appliquer, arrêter ou alerter",
          type: "matching",
          instructions: "Identifier la bonne décision pour chaque situation.",
          payload: {
            prompt: "Relie chaque situation à la décision de l’agent.",
            pairs: [
              { id: "sol", left: "Le sol vient d’être lavé et M. Karim veut traverser", right: "Sécuriser le passage et l’accompagner ou le faire patienter" },
              { id: "flacon", left: "Un flacon n’a pas d’étiquette", right: "Ne pas l’utiliser et alerter le professionnel chargé des produits" },
              { id: "gants", left: "Il reste deux paires de gants dans le chariot", right: "Poursuivre l’activité et signaler l’état du stock" },
              { id: "barre", left: "La barre d’appui de la salle d’eau bouge", right: "Ne pas l’utiliser, baliser et alerter la maintenance" },
              { id: "produit", left: "Le protocole demande un produit absent de la réserve", right: "Ne pas le remplacer soi-même et alerter le relais" },
            ],
            explanation:
              "Chaque décision suit le protocole et reste dans les limites du rôle : on sécurise, on n’improvise pas et on signale.",
          },
        },
        {
          title: "Jeu : le vocabulaire du contexte",
          type: "matching",
          instructions: "Définir chaque mot en le reliant à son sens.",
          payload: {
            prompt: "Relie chaque mot à sa définition.",
            pairs: [
              { id: "contexte", left: "Contexte de l’activité", right: "Lieu, équipements, matériels et produits disponibles pour l’activité" },
              { id: "ressource", left: "Ressource technique", right: "Élément disponible qui aide à réaliser l’activité en sécurité" },
              { id: "contrainte", left: "Contrainte technique", right: "Élément qui limite ou empêche l’intervention" },
              { id: "protocole", left: "Protocole", right: "Document qui indique le matériel, les produits et les étapes à respecter" },
            ],
            explanation: "Connaître ces mots aide à décrire une situation de travail avec précision.",
          },
        },
        {
          title: "Quiz : ce qui manque dans le chariot",
          type: "qcm",
          instructions: "Repérer ce qui manque ou ne peut pas être utilisé dans le chariot.",
          payload: {
            question: "Le chariot contient peu de lavettes propres, un seul sac à déchets, un détergent-désinfectant, un flacon sans étiquette et des gants taille L uniquement. Ton binôme porte du M. Qu’est-ce qui pose problème ? Plusieurs réponses sont possibles.",
            choices: [
              { id: "lavettes", label: "Les lavettes en nombre insuffisant" },
              { id: "sacs", label: "Un seul sac à déchets" },
              { id: "flacon", label: "Le flacon sans étiquette" },
              { id: "gants", label: "Les gants qui ne sont pas à la bonne taille" },
              { id: "detergent", label: "Le détergent-désinfectant étiqueté" },
            ],
            correctChoiceIds: ["lavettes", "sacs", "flacon", "gants"],
            explanation:
              "Le produit étiqueté prévu par le protocole est utilisable. Le reste est à compléter ou à écarter, et à signaler.",
          },
        },
        {
          title: "Quiz : avant de préparer le chariot",
          type: "qcm",
          instructions: "Indiquer le document à lire avant de préparer le chariot.",
          payload: {
            question: "Quel document lis-tu avant de préparer ton chariot ?",
            choices: [
              { id: "protocole", label: "Le protocole d’entretien affiché dans la réserve" },
              { id: "menu", label: "Le menu de la semaine" },
              { id: "planning", label: "Le planning des animations" },
            ],
            correctChoiceIds: ["protocole"],
            explanation: "Le protocole indique le matériel, les produits, l’ordre des surfaces et le temps d’action.",
          },
        },
        {
          title: "Quiz : quand repérer le contexte",
          type: "qcm",
          instructions: "Identifier le bon moment pour repérer le contexte.",
          payload: {
            question: "À quel moment repères-tu les ressources et les contraintes de la chambre ?",
            choices: [
              { id: "avant", label: "Avant de commencer l’activité" },
              { id: "pendant", label: "Pendant le geste, au fur et à mesure" },
              { id: "apres", label: "Après l’activité, pour la traçabilité" },
            ],
            correctChoiceIds: ["avant"],
            explanation: "Repérer avant d’agir permet de préparer le bon matériel et d’éviter de créer un danger en cours d’activité.",
          },
        },
        {
          title: "Vrai ou faux : remplacer un produit absent",
          type: "true_false",
          instructions: "Justifier la réponse avec les limites du rôle.",
          payload: {
            statement: "Si le produit prévu manque, l’agent peut en prendre un autre de la réserve qui lui semble équivalent.",
            correctAnswer: false,
            explanation: "Faux : l’agent ne remplace pas un produit de sa propre initiative. Il applique la consigne reçue et alerte le relais.",
          },
        },
        {
          title: "Vrai ou faux : signaler le stock bas",
          type: "true_false",
          instructions: "Déduire la conduite à tenir quand le stock baisse.",
          payload: {
            statement: "S’il reste peu de gants, l’agent peut poursuivre l’activité mais doit signaler l’état du stock.",
            correctAnswer: true,
            explanation: "Vrai : il exploite la ressource disponible et prévient le professionnel chargé des stocks.",
          },
        },
        {
          title: "Vrai ou faux : le contexte, c’est seulement le lieu",
          type: "true_false",
          instructions: "Expliquer ce que comprend le contexte d’une activité.",
          payload: {
            statement: "Le contexte de l’activité, c’est seulement la pièce où l’on travaille.",
            correctAnswer: false,
            explanation: "Faux : il comprend le lieu, les équipements, les matériels, les produits disponibles et le protocole.",
          },
        },
      ],
    },
    {
      title: "Décrire un environnement qui facilite ou limite le déplacement",
      description:
        "Tu vas apprendre à repérer ce qui aide ou gêne M. Karim pour se déplacer dans sa chambre et à proposer une adaptation avec son accord.",
      activities: [
        {
          title: "À retenir : environnement facilitant ou limitant",
          type: "content",
          instructions: "Repérer les caractéristiques d’un environnement facilitant.",
          payload: {
            body: "Un environnement facilitant aide la personne à se déplacer et à agir seule, en sécurité : barres d’appui, sol antidérapant, éclairage suffisant, sonnette à portée de main, passage dégagé.\n\nUn environnement limitant gêne le déplacement et augmente le risque de chute : tapis, câble au sol, éclairage hors service, meuble dans le trajet, chaussons ouverts à l’arrière.\n\nUn même élément peut devenir un obstacle selon les capacités de la personne.\n\nJ’observe le trajet réel de la personne : lit, fauteuil, salle d’eau, sonnette.\n\nJ’adapte dans mes limites : dégager, déplacer un objet léger, signaler. Je recherche l’accord de la personne avant de modifier son espace. Ce que je ne peux pas régler, je le transmets au professionnel compétent.",
          },
        },
        {
          title: "Jeu : facilitateur ou obstacle",
          type: "sorting",
          instructions: "Classer chaque élément selon qu’il facilite ou gêne le déplacement de M. Karim.",
          payload: {
            prompt: "M. Karim se déplace avec une canne. Range chaque élément de sa chambre.",
            categories: [
              { id: "facilitateur", label: "Facilite le déplacement" },
              { id: "obstacle", label: "Gêne le déplacement" },
            ],
            items: [
              { id: "barres", label: "Barres d’appui près des toilettes", categoryId: "facilitateur" },
              { id: "antiderapant", label: "Sol antidérapant", categoryId: "facilitateur" },
              { id: "sonnette", label: "Sonnette à portée de main", categoryId: "facilitateur" },
              { id: "tapis", label: "Tapis devant le lit", categoryId: "obstacle" },
              { id: "lumiere", label: "Éclairage de nuit hors service", categoryId: "obstacle" },
              { id: "fauteuil", label: "Fauteuil éloigné du passage vers la salle d’eau", categoryId: "obstacle" },
              { id: "cable", label: "Câble qui traverse le passage", categoryId: "obstacle" },
              { id: "chaussons", label: "Chaussons ouverts à l’arrière", categoryId: "obstacle" },
            ],
            explanation:
              "La description part de faits observés, pas d’une impression. Chaque obstacle augmente le risque de chute.",
          },
        },
        {
          title: "Jeu : dans mon rôle ou pas",
          type: "sorting",
          instructions: "Classer chaque adaptation selon qu’elle relève ou non du rôle de l’agent.",
          payload: {
            prompt: "Pour sécuriser la chambre de M. Karim, range chaque action.",
            categories: [
              { id: "role", label: "Je peux le faire, avec son accord" },
              { id: "signaler", label: "Je le signale au professionnel compétent" },
            ],
            items: [
              { id: "tapis", label: "Retirer ou déplacer le tapis hors du trajet", categoryId: "role" },
              { id: "fauteuil", label: "Rapprocher le fauteuil du trajet", categoryId: "role" },
              { id: "passage", label: "Dégager le passage", categoryId: "role" },
              { id: "ampoule", label: "Remplacer l’ampoule de l’éclairage de nuit", categoryId: "signaler" },
              { id: "barre", label: "Réparer une barre d’appui qui bouge", categoryId: "signaler" },
              { id: "amenagement", label: "Modifier durablement l’aménagement", categoryId: "signaler" },
            ],
            explanation:
              "L’agent déplace un objet léger, dégage et signale. Les réparations et les changements durables relèvent d’autres professionnels.",
          },
        },
        {
          title: "Jeu : la transmission de ce qui n’est pas réglé",
          type: "matching",
          instructions: "Indiquer le contenu de chaque rubrique de la transmission.",
          payload: {
            prompt: "Relie chaque rubrique de la transmission à son contenu.",
            pairs: [
              { id: "date", left: "Date", right: "Mardi, 10 h" },
              { id: "fait", left: "Fait observé", right: "Éclairage de nuit de la chambre de M. Karim hors service" },
              { id: "action", left: "Action dans mon rôle", right: "Tapis déplacé hors du trajet avec l’accord de M. Karim" },
              { id: "destinataire", left: "Destinataire", right: "Service de maintenance" },
            ],
            explanation:
              "La transmission est datée, factuelle et adressée au bon professionnel. Un refus de la personne est aussi transmis, jamais contourné.",
          },
        },
        {
          title: "Quiz : M. Karim tient à son tapis",
          type: "qcm",
          instructions: "Justifier la réponse qui respecte M. Karim et sa sécurité.",
          payload: {
            question: "M. Karim tient à son tapis, souvenir de famille. Que proposes-tu ?",
            choices: [
              { id: "expliquer", label: "J’explique le risque de chute et je propose de le déplacer hors du trajet ou de le fixer" },
              { id: "retirer", label: "Je le retire pendant son absence" },
              { id: "laisser", label: "Je le laisse sans rien dire" },
              { id: "jeter", label: "Je le jette pour sa sécurité" },
            ],
            correctChoiceIds: ["expliquer"],
            explanation:
              "Le risque est expliqué avec des mots simples, sans dramatiser. On propose une solution de remplacement et on respecte sa décision.",
          },
        },
        {
          title: "Quiz : le trajet à observer",
          type: "qcm",
          instructions: "Indiquer le trajet à observer dans la chambre.",
          payload: {
            question: "Quel trajet observes-tu pour repérer les obstacles ?",
            choices: [
              { id: "reel", label: "Le trajet réel de la personne : lit, fauteuil, salle d’eau, sonnette" },
              { id: "agent", label: "Le trajet du chariot d’entretien" },
              { id: "couloir", label: "Seulement le couloir de l’étage" },
            ],
            correctChoiceIds: ["reel"],
            explanation: "On regarde la chambre du point de vue de la personne qui s’y déplace, avec ses capacités et ses aides.",
          },
        },
        {
          title: "Quiz : un environnement facilitant",
          type: "qcm",
          instructions: "Identifier les caractéristiques d’un environnement facilitant.",
          payload: {
            question: "Quelles caractéristiques rendent un environnement facilitant ? Plusieurs réponses sont possibles.",
            choices: [
              { id: "eclairage", label: "Un éclairage suffisant" },
              { id: "passage", label: "Un passage dégagé" },
              { id: "sonnette", label: "Une sonnette à portée de main" },
              { id: "tapis", label: "Un tapis épais au pied du lit" },
            ],
            correctChoiceIds: ["eclairage", "passage", "sonnette"],
            explanation: "Le tapis épais gêne le passage d’une canne ou d’un déambulateur et augmente le risque de chute.",
          },
        },
        {
          title: "Vrai ou faux : réaménager sans prévenir",
          type: "true_false",
          instructions: "Expliquer pourquoi l’accord de la personne est recherché.",
          payload: {
            statement: "Pour la sécurité de M. Karim, on peut réaménager sa chambre sans lui en parler.",
            correctAnswer: false,
            explanation: "Faux : c’est son espace privé. On l’informe et on recherche son accord avant toute modification.",
          },
        },
        {
          title: "Vrai ou faux : un élément peut changer de rôle",
          type: "true_false",
          instructions: "Déduire l’effet d’un même élément selon la personne.",
          payload: {
            statement: "Un même élément peut aider une personne et devenir un obstacle pour une autre.",
            correctAnswer: true,
            explanation: "Vrai : tout dépend des capacités de la personne. Un fauteuil bien placé aide à se relever, mal placé il bloque le passage.",
          },
        },
        {
          title: "Vrai ou faux : la barre d’appui qui bouge",
          type: "true_false",
          instructions: "Indiquer la conduite à tenir face à une barre d’appui qui bouge.",
          payload: {
            statement: "Une barre d’appui qui bouge peut encore servir en attendant la maintenance.",
            correctAnswer: false,
            explanation: "Faux : on ne l’utilise pas, on sécurise dans ses limites et on alerte la maintenance.",
          },
        },
      ],
    },
    {
      title: "Repérer un seuil d’alerte et prévenir le bon professionnel",
      description:
        "Tu vas apprendre à prévoir le matériel dont un résident a besoin, à lire un état de stock et à signaler ce qui va manquer.",
      activities: [
        {
          title: "À retenir : besoins, stock et seuil d’alerte",
          type: "content",
          instructions: "Repérer les étapes pour signaler un article qui va manquer.",
          payload: {
            body: "Les besoins en matériels et produits partent des actes réalisés avec la personne, pas d’une liste générale. Les quantités tiennent compte du nombre de changes ou de toilettes de la journée.\n\nUn seuil d’alerte est la quantité restante à partir de laquelle l’article doit être signalé. Je compare la quantité restante au seuil.\n\nJe trace ma consommation dans le cahier de suivi : sans trace, l’état réel du stock n’est pas connu.\n\nJ’alerte le professionnel chargé de la gestion des stocks avec une fiche précise : article, quantité restante, seuil, date, besoin prévu.\n\nJe pense au week-end, quand il n’y a pas de livraison. Je ne remplace jamais un produit prévu par un autre de ma propre initiative. Ce qui relève du soin, comme une crème prescrite, est géré par l’infirmière.",
          },
        },
        {
          title: "Jeu : sous le seuil ou non",
          type: "sorting",
          instructions: "Classer chaque article selon qu’il doit être signalé ou non.",
          payload: {
            prompt: "Vendredi matin, compare chaque article de la réserve à son seuil d’alerte.",
            categories: [
              { id: "signaler", label: "À signaler avant le week-end" },
              { id: "ok", label: "Pas d’alerte" },
            ],
            items: [
              { id: "gants", label: "Gants taille M : 1 boîte, seuil 3", categoryId: "signaler" },
              { id: "protections", label: "Protections de nuit : 2 paquets, seuil 5", categoryId: "signaler" },
              { id: "lavettes", label: "Lavettes : 12, seuil 10", categoryId: "ok" },
              { id: "savon", label: "Savon sans rinçage : 4 flacons, seuil 2", categoryId: "ok" },
            ],
            explanation:
              "Les gants et les protections sont sous le seuil : on les signale. Les lavettes et le savon sont au-dessus : pas d’alerte.",
          },
        },
        {
          title: "Jeu : de la personne au matériel",
          type: "matching",
          instructions: "Identifier le matériel ou le produit nécessaire à chaque résident.",
          payload: {
            prompt: "Relie chaque résident au matériel ou au produit qu’il utilise.",
            pairs: [
              { id: "denise", left: "Mme Denise, chaque nuit", right: "Des protections" },
              { id: "karim", left: "M. Karim, toilette au lavabo avec aide partielle", right: "Des lingettes et un savon sans rinçage" },
              { id: "rose", left: "Mme Rose, crème prescrite", right: "Gérée et rangée par l’infirmière" },
            ],
            explanation:
              "Les besoins se déduisent des actes réalisés. Ce qui relève du soin n’est pas pris en charge par l’agent.",
          },
        },
        {
          title: "Jeu : la fiche d’alerte complète",
          type: "matching",
          instructions: "Indiquer le contenu de chaque rubrique de la fiche d’alerte pour les gants.",
          payload: {
            prompt: "Relie chaque rubrique de la fiche d’alerte à son contenu.",
            pairs: [
              { id: "article", left: "Article", right: "Gants taille M" },
              { id: "quantite", left: "Quantité restante", right: "1 boîte" },
              { id: "seuil", left: "Seuil", right: "3 boîtes" },
              { id: "besoin", left: "Besoin prévu", right: "Toilettes du week-end, sans livraison" },
              { id: "destinataire", left: "Destinataire", right: "Responsable du stock" },
            ],
            explanation:
              "Une fiche complète permet au responsable du stock de commander la bonne quantité à temps. Elle est datée et tracée dans le cahier de suivi.",
          },
        },
        {
          title: "Quiz : à qui signaler",
          type: "qcm",
          instructions: "Identifier le professionnel destinataire de l’alerte sur le stock.",
          payload: {
            question: "Il reste une boîte de gants pour un seuil de trois. À qui adresses-tu la fiche d’alerte ?",
            choices: [
              { id: "stock", label: "Au professionnel chargé de la gestion des stocks" },
              { id: "maintenance", label: "À la maintenance" },
              { id: "famille", label: "À la famille d’un résident" },
              { id: "personne", label: "À personne, la livraison arrivera" },
            ],
            correctChoiceIds: ["stock"],
            explanation: "L’alerte va au professionnel en charge des stocks, avec l’article, la quantité, le seuil, la date et le besoin prévu.",
          },
        },
        {
          title: "Quiz : en attendant la livraison",
          type: "qcm",
          instructions: "Repérer ce que tu fais en attendant la livraison.",
          payload: {
            question: "En attendant la livraison des protections, que fais-tu ? Plusieurs réponses sont possibles.",
            choices: [
              { id: "economiser", label: "J’utilise ce qui reste sans gaspiller" },
              { id: "informer", label: "J’informe l’équipe" },
              { id: "tracer", label: "Je trace l’alerte dans le cahier de suivi" },
              { id: "remplacer", label: "Je les remplace par un autre modèle trouvé dans un placard" },
            ],
            correctChoiceIds: ["economiser", "informer", "tracer"],
            explanation: "On ne remplace pas un produit prévu par un autre de sa propre initiative.",
          },
        },
        {
          title: "Quiz : le seuil d’alerte",
          type: "qcm",
          instructions: "Définir le seuil d’alerte.",
          payload: {
            question: "Qu’est-ce qu’un seuil d’alerte ?",
            choices: [
              { id: "quantite", label: "La quantité restante à partir de laquelle l’article doit être signalé" },
              { id: "maximum", label: "La quantité maximale qu’on peut ranger dans la réserve" },
              { id: "date", label: "La date limite d’utilisation d’un produit" },
            ],
            correctChoiceIds: ["quantite"],
            explanation: "Quand la quantité restante atteint ou passe sous le seuil, on signale l’article.",
          },
        },
        {
          title: "Vrai ou faux : le cahier de suivi",
          type: "true_false",
          instructions: "Expliquer pourquoi on remplit le cahier de suivi.",
          payload: {
            statement: "Si le cahier de suivi n’est pas rempli, on ne connaît pas l’état réel du stock.",
            correctAnswer: true,
            explanation: "Vrai : le cahier n’a pas été rempli depuis mardi, la réserve peut donc être plus vide que prévu.",
          },
        },
        {
          title: "Vrai ou faux : les besoins d’une liste générale",
          type: "true_false",
          instructions: "Justifier la réponse avec la façon de calculer les besoins.",
          payload: {
            statement: "On prévoit le matériel d’un résident à partir d’une liste générale, la même pour tous.",
            correctAnswer: false,
            explanation: "Faux : les besoins partent des actes réellement réalisés avec la personne et de ses habitudes.",
          },
        },
        {
          title: "Vrai ou faux : penser au week-end",
          type: "true_false",
          instructions: "Déduire l’effet du week-end sur le besoin prévu.",
          payload: {
            statement: "Le vendredi, le besoin prévu doit tenir compte du week-end, quand il n’y a pas de livraison.",
            correctAnswer: true,
            explanation: "Vrai : il faut assez de matériel jusqu’à la prochaine livraison, sinon on manquera le dimanche.",
          },
        },
      ],
    },
  ],
};
