import type { InitialLearningSequence } from "./catalog-types";

// Séquence PSE de T AAGA — module C4 « La démarche de prévention appliquée à
// un risque spécifique au métier » du programme de PSE en CAP.
// Traçabilité complète des sources : docs/mapping-pedagogique-t-aaga-seq3-6.md
//
// Contenu repris des trois séances de la séquence 3 de l’enseignante
// (CAP/CAP AAGA - PSE/Sequences/Sequence_3) : situations, personnages, lexique,
// « Je retiens » et corrections. Les huit verbes de consigne (Identifier,
// Repérer, Citer, Classer, Indiquer, Comparer, Expliquer, Justifier) font
// l’objet d’une activité de décodage placée en tout début de séquence.
export const pseTAagaC4Sequence: InitialLearningSequence = {
  title: "C4. La démarche de prévention appliquée à un risque spécifique au métier",
  description:
    "Tu vas comprendre pourquoi les microbes sont un risque majeur de ton métier aux Glycines, comment ils voyagent d’une personne à l’autre et quels gestes coupent leur chemin.",
  lessons: [
    {
      title: "Repérer le risque biologique, un risque majeur du métier",
      description:
        "Tu vas apprendre à lire les chiffres de ton secteur et à analyser une situation de travail avec le schéma d’apparition du dommage.",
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
              { id: "classer", left: "Classer", right: "Ranger des éléments dans l’ordre ou la manière indiquée" },
              { id: "indiquer", left: "Indiquer", right: "Donner un renseignement" },
              { id: "comparer", left: "Comparer", right: "Présenter les points communs et les différences" },
              { id: "expliquer", left: "Expliquer", right: "Rendre clair et compréhensible un phénomène" },
              { id: "justifier", left: "Justifier", right: "Trouver dans ses connaissances ou les documents la preuve d’une affirmation" },
            ],
            explanation: "Ces huit verbes reviennent dans toute la séquence. Repérer le verbe avant de répondre permet de savoir ce qui est vraiment attendu.",
          },
        },
        {
          title: "À retenir : le risque biologique aux Glycines",
          type: "content",
          instructions: "Repérer les quatre étapes du schéma d’apparition du dommage présentées dans la fiche.",
          payload: {
            body: "Une épidémie de gastro-entérite touche l’aile B des Glycines, un EHPAD (EHPAD signifie établissement d’hébergement pour personnes âgées dépendantes). La directrice affiche une note : « Renforcement des précautions d’hygiène. »\n\nTon secteur, l’aide et les soins à la personne, emploie environ 1 salarié sur 10, mais compte plus de 16 % des accidents du travail. Les accidents y sont presque 3 fois plus fréquents que dans les autres secteurs.\n\nSes principaux risques sont l’activité physique et les manutentions, les chutes et les glissades, les risques infectieux, que l’on appelle aussi risques biologiques, et les risques psychosociaux.\n\nLe risque biologique est un risque spécifique de ton métier, c’est-à-dire un risque propre à ce métier : tu travailles au contact de personnes fragiles, de linge, de surfaces et de liquides biologiques (selles, urines, salive, sang).\n\nUn agent biologique est un être vivant invisible à l’œil nu, capable de provoquer une infection : une bactérie, un virus, un champignon.\n\nPour analyser une situation de travail, tu utilises le schéma d’apparition du dommage :\n1. le danger : ce qui peut causer un dommage, par exemple le virus présent dans les selles ;\n2. la situation dangereuse : le moment où tu es exposé au danger, par exemple faire le change de Mme Rose sans gants ;\n3. l’événement dangereux : ce qui déclenche le dommage, par exemple porter ses mains contaminées à la bouche ;\n4. le dommage : l’atteinte à la santé, par exemple attraper la gastro-entérite.\n\nLe dommage n’arrive que s’il y a une situation dangereuse : c’est là que la prévention agit.\n\nL’employeur inscrit les risques de chaque poste dans le DUERP (DUERP signifie document unique d’évaluation des risques professionnels). Aux Glycines, il classe le risque biologique de l’aile B au niveau « élevé » pendant l’épidémie.",
          },
        },
        {
          title: "Défi 01 : ce que disent les chiffres",
          type: "qcm",
          instructions: "Repérer la part des accidents du travail qui touche ton secteur.",
          payload: {
            question: "Le secteur de l’aide et des soins à la personne emploie environ 1 salarié sur 10. Quelle part des accidents du travail compte-t-il ?",
            choices: [
              { id: "plus-16", label: "Plus de 16 % des accidents du travail" },
              { id: "un-pourcent", label: "Environ 1 % des accidents du travail" },
              { id: "dix", label: "Exactement 10 %, comme sa part de salariés" },
            ],
            correctChoiceIds: ["plus-16"],
            explanation: "Avec 1 salarié sur 10, le secteur compte plus de 16 % des accidents : c’est bien plus que sa part de salariés. Les accidents y sont presque 3 fois plus fréquents qu’ailleurs.",
          },
        },
        {
          title: "Défi 02 : les risques du secteur",
          type: "qcm",
          instructions: "Citer les principaux risques du secteur de l’aide et des soins à la personne.",
          payload: {
            question: "Parmi ces risques, lesquels sont les principaux risques de ton secteur ? Plusieurs réponses sont possibles.",
            choices: [
              { id: "physique", label: "L’activité physique et les manutentions" },
              { id: "chutes", label: "Les chutes et les glissades" },
              { id: "infectieux", label: "Les risques infectieux, ou biologiques" },
              { id: "rps", label: "Les risques psychosociaux" },
              { id: "ensevelissement", label: "L’ensevelissement dans une tranchée" },
            ],
            correctChoiceIds: ["physique", "chutes", "infectieux", "rps"],
            explanation: "Ce sont les quatre principaux risques du secteur. L’ensevelissement concerne les chantiers de travaux publics, pas le métier d’agent accompagnant au grand âge.",
          },
        },
        {
          title: "Défi 03 : les agents biologiques",
          type: "qcm",
          instructions: "Identifier les agents biologiques parmi ces propositions.",
          payload: {
            question: "Lesquels sont des agents biologiques, capables de provoquer une infection ? Plusieurs réponses sont possibles.",
            choices: [
              { id: "virus", label: "Un virus" },
              { id: "bacterie", label: "Une bactérie" },
              { id: "champignon", label: "Un champignon microscopique" },
              { id: "javel", label: "L’eau de Javel" },
            ],
            correctChoiceIds: ["virus", "bacterie", "champignon"],
            explanation: "Un agent biologique est un être vivant microscopique : bactérie, virus, champignon. L’eau de Javel est un produit chimique, pas un être vivant.",
          },
        },
        {
          title: "Jeu : le change de Mme Rose, étape par étape",
          type: "sorting",
          instructions: "Classer chaque élément dans la bonne étape du schéma d’apparition du dommage.",
          payload: {
            prompt: "Pendant l’épidémie, deux situations aux Glycines : le change de Mme Rose et le tri du linge. Classe chaque élément.",
            categories: [
              { id: "danger", label: "Danger" },
              { id: "situation", label: "Situation dangereuse" },
              { id: "evenement", label: "Événement dangereux" },
              { id: "dommage", label: "Dommage" },
            ],
            items: [
              { id: "virus-selles", label: "Le virus de la gastro-entérite présent dans les selles", categoryId: "danger" },
              { id: "change-sans-gants", label: "Faire le change de Mme Rose sans gants", categoryId: "situation" },
              { id: "mains-bouche", label: "Porter ses mains contaminées à la bouche", categoryId: "evenement" },
              { id: "gastro-agent", label: "L’agent attrape la gastro-entérite", categoryId: "dommage" },
              { id: "virus-linge", label: "Le virus présent sur le linge souillé", categoryId: "danger" },
              { id: "linge-contre-soi", label: "Porter le sac de linge souillé serré contre sa tenue", categoryId: "situation" },
              { id: "gouter-mains", label: "Servir le goûter sans s’être lavé les mains", categoryId: "evenement" },
              { id: "resident-malade", label: "Un autre résident tombe malade", categoryId: "dommage" },
            ],
            explanation: "Le danger est l’agent biologique. La situation dangereuse est le moment où tu y es exposé. L’événement dangereux déclenche le dommage. Le dommage est l’atteinte à la santé.",
          },
        },
        {
          title: "Défi 04 : où agit la prévention",
          type: "qcm",
          instructions: "Indiquer l’étape du schéma sur laquelle la prévention agit.",
          payload: {
            question: "Dans le schéma danger, situation dangereuse, événement dangereux, dommage, sur quelle étape la prévention agit-elle d’abord ?",
            choices: [
              { id: "situation", label: "Sur la situation dangereuse : sans exposition, pas de dommage" },
              { id: "dommage", label: "Sur le dommage : on soigne quand on est malade" },
              { id: "aucune", label: "Sur aucune étape : le microbe est invisible" },
            ],
            correctChoiceIds: ["situation"],
            explanation: "Le dommage n’arrive que s’il y a une situation dangereuse. Porter des gants et se laver les mains coupe l’exposition : c’est là que tu peux agir.",
          },
        },
        {
          title: "Jeu : danger ou risque",
          type: "sorting",
          instructions: "Comparer le danger et le risque en classant chaque phrase.",
          payload: {
            prompt: "Le danger est ce qui peut causer un dommage. Le risque est la possibilité que ce dommage arrive quand on est exposé. Classe chaque phrase.",
            categories: [
              { id: "danger", label: "C’est un danger" },
              { id: "risque", label: "C’est un risque" },
            ],
            items: [
              { id: "virus", label: "Le virus de la gastro-entérite", categoryId: "danger" },
              { id: "bacterie-surface", label: "Une bactérie déposée sur une poignée de porte", categoryId: "danger" },
              { id: "sang", label: "Du sang sur une compresse", categoryId: "danger" },
              { id: "attraper-change", label: "La possibilité d’attraper la gastro-entérite en faisant un change", categoryId: "risque" },
              { id: "transmettre", label: "La possibilité de transmettre le virus à un résident fragile", categoryId: "risque" },
              { id: "piqure", label: "La possibilité de s’infecter en se piquant avec une aiguille souillée", categoryId: "risque" },
            ],
            explanation: "Le danger est la chose qui peut faire mal. Le risque commence avec l’exposition : c’est la possibilité que le dommage se produise.",
          },
        },
        {
          title: "Jeu : les mots du risque biologique",
          type: "matching",
          instructions: "Identifier le sens exact de chaque mot de la séance.",
          payload: {
            prompt: "Relie chaque mot à sa définition.",
            pairs: [
              { id: "agent", left: "Agent biologique", right: "Être vivant microscopique capable de provoquer une infection" },
              { id: "specifique", left: "Risque spécifique", right: "Risque propre à un métier ou à un secteur professionnel" },
              { id: "classification", left: "Classification des risques", right: "Classement des risques d’un secteur, du plus fréquent au moins fréquent" },
              { id: "situation", left: "Situation dangereuse", right: "Moment où le travailleur est exposé au danger" },
              { id: "dommage", left: "Dommage", right: "Atteinte à la santé causée par le danger" },
              { id: "duerp", left: "DUERP", right: "Document où l’employeur inscrit les risques de chaque poste" },
            ],
            explanation: "Employer ces mots avec leur sens exact rend une réponse rédigée claire et précise.",
          },
        },
        {
          title: "Vrai ou faux : le premier risque en nombre d’accidents",
          type: "true_false",
          instructions: "Justifier la réponse à partir des risques du secteur.",
          payload: {
            statement: "Le risque biologique est le risque qui cause le plus d’accidents du travail dans le secteur de l’aide et des soins à la personne.",
            correctAnswer: false,
            explanation: "Faux : en nombre d’accidents, le premier risque est l’activité physique et les manutentions. Le risque biologique est un risque spécifique du métier, très élevé en période d’épidémie.",
          },
        },
        {
          title: "Vrai ou faux : le danger invisible",
          type: "true_false",
          instructions: "Expliquer si un microbe peut être dangereux sans être vu.",
          payload: {
            statement: "Un virus peut être présent sur une poignée de porte même si la poignée a l’air propre.",
            correctAnswer: true,
            explanation: "Vrai : un agent biologique est invisible à l’œil nu. Une surface qui a l’air propre peut être contaminée, d’où le bionettoyage des poignées et des rampes pendant une épidémie.",
          },
        },
        {
          title: "Vrai ou faux : pas d’exposition, pas de dommage",
          type: "true_false",
          instructions: "Expliquer le lien entre la situation dangereuse et le dommage.",
          payload: {
            statement: "Si personne n’est exposé au virus, le virus ne peut provoquer aucun dommage.",
            correctAnswer: true,
            explanation: "Vrai : le dommage n’arrive que s’il y a une situation dangereuse, c’est-à-dire une exposition au danger. Supprimer l’exposition, c’est empêcher le dommage.",
          },
        },
        {
          title: "Vrai ou faux : danger et risque",
          type: "true_false",
          instructions: "Comparer le sens des mots « danger » et « risque ».",
          payload: {
            statement: "Le danger et le risque veulent dire exactement la même chose.",
            correctAnswer: false,
            explanation: "Faux : le danger est ce qui peut causer un dommage, comme le virus. Le risque est la possibilité que ce dommage se produise quand on est exposé au danger.",
          },
        },
        {
          title: "Défi 05 : la collègue sans gants",
          type: "qcm",
          instructions: "Justifier ta réponse à la collègue à l’aide du schéma d’apparition du dommage.",
          payload: {
            question: "Une collègue dit : « La gastro, ce n’est pas grave, pas besoin de gants pour un change. » Quelle réponse est la plus juste ?",
            choices: [
              { id: "schema", label: "Le virus est dans les selles : sans gants, tu es exposée, tes mains peuvent te contaminer et contaminer les résidents" },
              { id: "propre", label: "Tu as raison si tu as les mains propres avant le change" },
              { id: "residents", label: "Les gants ne servent qu’à protéger les résidents, pas toi" },
            ],
            correctChoiceIds: ["schema"],
            explanation: "Le virus est le danger, le change sans gants est la situation dangereuse, les mains portées au visage ou au goûter sont l’événement dangereux. Le dommage peut toucher la collègue et les résidents fragiles.",
          },
        },
      ],
    },
    {
      title: "Expliquer comment un microbe se transmet",
      description:
        "Tu vas apprendre les cinq maillons de la chaîne de transmission et ce que le virus de la gastro-entérite fait dans le corps.",
      activities: [
        {
          title: "À retenir : la chaîne de transmission",
          type: "content",
          instructions: "Repérer les cinq maillons de la chaîne de transmission présentés dans la fiche.",
          payload: {
            body: "Trois résidents de l’aile B ont la gastro-entérite. Deux jours plus tard, une collègue, Lisa, et M. André, un résident de l’aile A, sont malades à leur tour. Ils ne se sont jamais rencontrés. Comment le virus a-t-il voyagé ?\n\nUn agent biologique se transmet en cinq maillons :\n1. le réservoir : là où le microbe vit et se multiplie (Mme Rose malade, ses selles) ;\n2. la porte de sortie : par où il quitte le réservoir (les selles) ;\n3. le mode de transmission : comment il voyage (les mains de Lisa, le goûter servi sans hygiène des mains) ;\n4. la porte d’entrée : par où il entre dans un nouveau corps (la bouche) ;\n5. l’hôte réceptif : la personne qui peut être contaminée, d’autant plus facilement qu’elle est fragile (Lisa, M. André).\n\nLa transmission peut être directe, par contact avec la personne malade ou par les gouttelettes. Elle peut être indirecte, par les mains, les objets, les surfaces, le linge ou les aliments. Quand ce sont les mains qui transportent le microbe, on parle de transmission manuportée.\n\nDans le corps, le virus de la gastro-entérite se multiplie dans l’intestin et provoque une inflammation de sa paroi. Arrivent alors la diarrhée et les vomissements, qui font perdre beaucoup d’eau et de sels minéraux. C’est la déshydratation : fatigue, vertiges, malaise.\n\nChez la personne âgée, la sensation de soif arrive tard et elle est peu marquée, et le corps retient moins bien l’eau et le sel : la déshydratation peut s’aggraver très vite.\n\nCasser un seul maillon de la chaîne suffit à arrêter la transmission : c’est le principe des précautions d’hygiène.",
          },
        },
        {
          title: "Jeu : les cinq maillons dans l’ordre",
          type: "matching",
          instructions: "Classer les cinq maillons de la chaîne de transmission dans l’ordre.",
          payload: {
            prompt: "Relie chaque place de la chaîne au maillon qui l’occupe.",
            pairs: [
              { id: "m1", left: "1er maillon", right: "Le réservoir" },
              { id: "m2", left: "2e maillon", right: "La porte de sortie" },
              { id: "m3", left: "3e maillon", right: "Le mode de transmission" },
              { id: "m4", left: "4e maillon", right: "La porte d’entrée" },
              { id: "m5", left: "5e maillon", right: "L’hôte réceptif" },
            ],
            explanation: "Le microbe quitte le réservoir par la porte de sortie, voyage par un mode de transmission, entre par la porte d’entrée et atteint l’hôte réceptif.",
          },
        },
        {
          title: "Jeu : l’enquête de l’aile A",
          type: "matching",
          instructions: "Identifier, pour chaque maillon, l’exemple tiré de l’enquête des Glycines.",
          payload: {
            prompt: "Relie chaque maillon à ce qui le représente dans l’enquête.",
            pairs: [
              { id: "reservoir", left: "Réservoir", right: "Mme Rose, malade de la gastro-entérite" },
              { id: "sortie", left: "Porte de sortie", right: "Les selles de Mme Rose" },
              { id: "transmission", left: "Mode de transmission", right: "Les mains de Lisa, non lavées après le change" },
              { id: "entree", left: "Porte d’entrée", right: "La bouche, au moment du goûter" },
              { id: "hote", left: "Hôte réceptif", right: "M. André, résident fragile de l’aile A" },
            ],
            explanation: "En reliant chaque maillon à un fait précis, tu reconstitues le trajet du virus. C’est ce qui permet ensuite de choisir où couper la chaîne.",
          },
        },
        {
          title: "Défi 06 : le moment du passage",
          type: "qcm",
          instructions: "Repérer le moment où le virus est passé de l’aile B à l’aile A.",
          payload: {
            question: "J1 au soir, Lisa fait le change de Mme Rose (aile B), puis distribue le goûter en aile A sans se laver les mains. À quel moment le virus a-t-il pu passer ?",
            choices: [
              { id: "gouter", label: "Entre le change et le goûter, par les mains de Lisa" },
              { id: "nuit", label: "Pendant la nuit, par la fenêtre ouverte" },
              { id: "rencontre", label: "Quand Mme Rose a rendu visite à M. André" },
            ],
            correctChoiceIds: ["gouter"],
            explanation: "Les mains de Lisa ont transporté le virus du change jusqu’au goûter : c’est une transmission manuportée. Mme Rose et M. André ne se sont jamais rencontrés.",
          },
        },
        {
          title: "Défi 07 : le chariot de l’office",
          type: "qcm",
          instructions: "Identifier le mode de transmission dans cette situation.",
          payload: {
            question: "J3, le chariot de linge sale de l’aile B traverse l’office où l’on prépare les repas. De quel mode de transmission s’agit-il ?",
            choices: [
              { id: "indirecte", label: "Une transmission indirecte, par les objets et le linge" },
              { id: "directe", label: "Une transmission directe, par contact avec la personne malade" },
              { id: "aucune", label: "Aucune transmission : le linge est dans un chariot" },
            ],
            correctChoiceIds: ["indirecte"],
            explanation: "Le linge souillé et le chariot transportent le virus sans contact avec la personne malade : c’est une transmission indirecte. Le linge sale ne doit jamais croiser la zone propre.",
          },
        },
        {
          title: "Jeu : direct ou indirect",
          type: "sorting",
          instructions: "Classer chaque situation selon le mode de transmission.",
          payload: {
            prompt: "Le microbe passe-t-il directement d’une personne à l’autre, ou par un intermédiaire ? Classe chaque situation.",
            categories: [
              { id: "directe", label: "Transmission directe" },
              { id: "indirecte", label: "Transmission indirecte" },
            ],
            items: [
              { id: "toux", label: "Un résident tousse près du visage d’un agent", categoryId: "directe" },
              { id: "contact", label: "Toucher la peau d’une personne malade sans gants", categoryId: "directe" },
              { id: "mains", label: "Servir un repas avec des mains non lavées après un change", categoryId: "indirecte" },
              { id: "poignee", label: "Toucher une poignée de porte contaminée", categoryId: "indirecte" },
              { id: "linge", label: "Poser le linge sale sur le chariot du linge propre", categoryId: "indirecte" },
              { id: "aliment", label: "Manger un aliment contaminé", categoryId: "indirecte" },
            ],
            explanation: "La transmission directe se fait par contact avec la personne ou par ses gouttelettes. La transmission indirecte passe par un intermédiaire : mains, objets, surfaces, linge, aliments.",
          },
        },
        {
          title: "Défi 08 : le trajet du virus dans le corps",
          type: "qcm",
          instructions: "Indiquer l’enchaînement des effets du virus dans le corps.",
          payload: {
            question: "Quel enchaînement décrit ce que fait le virus de la gastro-entérite dans le corps ?",
            choices: [
              { id: "bon", label: "Multiplication dans l’intestin, inflammation, diarrhée et vomissements, déshydratation" },
              { id: "poumons", label: "Multiplication dans les poumons, toux, fièvre, guérison immédiate" },
              { id: "peau", label: "Dépôt sur la peau, rougeur, démangeaison" },
            ],
            correctChoiceIds: ["bon"],
            explanation: "Le virus se multiplie dans l’intestin et enflamme sa paroi. La diarrhée et les vomissements font perdre de l’eau et des sels minéraux : c’est la déshydratation.",
          },
        },
        {
          title: "Défi 09 : pourquoi c’est plus grave pour M. André",
          type: "qcm",
          instructions: "Expliquer pourquoi la gastro-entérite est plus grave pour une personne âgée.",
          payload: {
            question: "Pourquoi la gastro-entérite est-elle plus dangereuse pour M. André que pour une jeune collègue ?",
            choices: [
              { id: "soif", label: "Sa soif arrive tard et son corps retient moins bien l’eau et le sel : la déshydratation s’aggrave vite" },
              { id: "virus-different", label: "Le virus des personnes âgées est un virus différent" },
              { id: "medicaments", label: "Les personnes âgées ne peuvent pas boire d’eau" },
            ],
            correctChoiceIds: ["soif"],
            explanation: "Chez la personne âgée, la sensation de soif est retardée et peu marquée, et le corps retient moins bien l’eau et le sel. La déshydratation peut donc devenir grave très vite.",
          },
        },
        {
          title: "Jeu : les mots de la transmission",
          type: "matching",
          instructions: "Identifier le sens exact de chaque mot de la séance.",
          payload: {
            prompt: "Relie chaque mot à sa définition.",
            pairs: [
              { id: "reservoir", left: "Réservoir", right: "Lieu où le microbe vit et se multiplie" },
              { id: "manuportee", left: "Transmission manuportée", right: "Transmission d’un microbe par les mains contaminées" },
              { id: "hote", left: "Hôte réceptif", right: "Personne qui peut être contaminée, surtout si elle est fragile" },
              { id: "physio", left: "Effets physiopathologiques", right: "Perturbations du fonctionnement du corps causées par une maladie" },
              { id: "deshydratation", left: "Déshydratation", right: "Manque d’eau dans le corps quand les pertes ne sont pas compensées" },
            ],
            explanation: "Ces mots servent à décrire précisément le trajet d’un microbe et ses effets sur le corps.",
          },
        },
        {
          title: "Vrai ou faux : un seul maillon suffit",
          type: "true_false",
          instructions: "Expliquer ce qui se passe quand un maillon de la chaîne est cassé.",
          payload: {
            statement: "Casser un seul maillon de la chaîne de transmission suffit à arrêter la transmission.",
            correctAnswer: true,
            explanation: "Vrai : le microbe a besoin des cinq maillons pour atteindre une nouvelle personne. Il suffit d’en couper un, par exemple les mains grâce à l’hygiène des mains.",
          },
        },
        {
          title: "Vrai ou faux : sans se rencontrer",
          type: "true_false",
          instructions: "Justifier la réponse à l’aide de l’enquête des Glycines.",
          payload: {
            statement: "Deux résidents qui ne se sont jamais rencontrés ne peuvent pas se transmettre un virus.",
            correctAnswer: false,
            explanation: "Faux : Mme Rose et M. André ne se sont jamais rencontrés, et pourtant le virus est passé de l’une à l’autre par les mains de Lisa. C’est une transmission indirecte.",
          },
        },
        {
          title: "Vrai ou faux : l’origine de la déshydratation",
          type: "true_false",
          instructions: "Expliquer d’où vient la déshydratation pendant une gastro-entérite.",
          payload: {
            statement: "Pendant une gastro-entérite, la diarrhée et les vomissements font perdre de l’eau et des sels minéraux.",
            correctAnswer: true,
            explanation: "Vrai : ces pertes, si elles ne sont pas compensées, entraînent la déshydratation, avec fatigue, vertiges et malaise.",
          },
        },
        {
          title: "Vrai ou faux : la soif des personnes âgées",
          type: "true_false",
          instructions: "Justifier la réponse à partir de ce que tu sais du corps de la personne âgée.",
          payload: {
            statement: "Une personne âgée ressent la soif plus vite qu’un jeune adulte, ce qui la protège de la déshydratation.",
            correctAnswer: false,
            explanation: "Faux : chez la personne âgée, la soif arrive tard et elle est peu marquée. C’est pourquoi il faut lui proposer à boire régulièrement, sans attendre qu’elle le demande.",
          },
        },
      ],
    },
    {
      title: "Indiquer les mesures qui protègent du risque biologique",
      description:
        "Tu vas apprendre à choisir les mesures qui te protègent et protègent les résidents, et à réaliser une friction des mains complète.",
      activities: [
        {
          title: "À retenir : je me protège, je protège les résidents",
          type: "content",
          instructions: "Repérer la différence entre protection collective et protection individuelle dans la fiche.",
          payload: {
            body: "L’épidémie s’étend aux Glycines. La directrice demande à chacun de venir à la réunion d’équipe avec des mesures concrètes pour protéger le personnel et les résidents.\n\nLa protection collective protège tout le monde en même temps, sans dépendre du geste de chacun : protocole d’hygiène affiché, isolement des résidents malades en chambre, circuit du linge sale séparé du linge propre, bionettoyage renforcé des poignées et des rampes, aération des locaux, information des familles et report des visites. Le bionettoyage, c’est nettoyer puis désinfecter les surfaces et le matériel.\n\nLa protection individuelle protège la personne qui la porte : gants à usage unique, masque, surblouse pour les changes, tenue professionnelle changée chaque jour, hygiène des mains. Les gants, le masque et la surblouse sont des EPI (EPI signifie équipement de protection individuelle).\n\nLa protection collective passe en premier : le Code du travail oblige l’employeur à lui donner la priorité. La protection individuelle la complète, elle ne la remplace pas.\n\nChaque mesure casse un maillon de la chaîne : l’isolement agit sur le réservoir, le circuit du linge coupe la transmission par les objets, l’hygiène des mains coupe la transmission manuportée.\n\nLes gants seuls ne suffisent pas : sans hygiène des mains après leur retrait, ils transportent eux aussi le virus.\n\nLa friction hydroalcoolique se fait sur des mains non souillées, en 7 étapes, pendant 20 à 30 secondes, jusqu’au séchage complet. Si les mains sont visiblement sales, c’est le lavage à l’eau et au savon. Mains nues : pas de bague, pas de montre, ongles courts et sans vernis.\n\nEn protégeant ta santé de salarié, tu protèges aussi les résidents fragiles.",
          },
        },
        {
          title: "Jeu : les 12 cartes-mesures",
          type: "sorting",
          instructions: "Classer chaque mesure dans la bonne colonne.",
          payload: {
            prompt: "Pour la réunion d’équipe, classe les 12 cartes-mesures : protection collective ou protection individuelle.",
            categories: [
              { id: "collective", label: "Protection collective" },
              { id: "individuelle", label: "Protection individuelle" },
            ],
            items: [
              { id: "protocole", label: "Protocole d’hygiène affiché", categoryId: "collective" },
              { id: "isolement", label: "Isolement des résidents malades en chambre", categoryId: "collective" },
              { id: "circuit", label: "Circuit du linge sale séparé du linge propre", categoryId: "collective" },
              { id: "bionettoyage", label: "Bionettoyage renforcé des poignées et des rampes", categoryId: "collective" },
              { id: "aeration", label: "Aération des locaux", categoryId: "collective" },
              { id: "visites", label: "Information des familles et report des visites", categoryId: "collective" },
              { id: "gants", label: "Gants à usage unique", categoryId: "individuelle" },
              { id: "masque", label: "Masque", categoryId: "individuelle" },
              { id: "surblouse", label: "Surblouse pour les changes", categoryId: "individuelle" },
              { id: "friction", label: "Friction hydroalcoolique", categoryId: "individuelle" },
              { id: "lavage", label: "Lavage des mains", categoryId: "individuelle" },
              { id: "tenue", label: "Tenue professionnelle changée chaque jour", categoryId: "individuelle" },
            ],
            explanation: "Une mesure collective protège tout le monde en même temps. Une mesure individuelle protège la personne qui l’applique ou la porte.",
          },
        },
        {
          title: "Défi 10 : la mesure prioritaire",
          type: "qcm",
          instructions: "Justifier pourquoi la protection collective passe en premier.",
          payload: {
            question: "Pourquoi la direction des Glycines doit-elle mettre en place d’abord des mesures de protection collective ?",
            choices: [
              { id: "tous", label: "Elles protègent tout le monde en même temps, sans dépendre du geste de chacun, et la loi leur donne la priorité" },
              { id: "moins-cher", label: "Elles coûtent toujours moins cher que les gants" },
              { id: "inutile", label: "Parce que les gants et les masques ne servent à rien" },
            ],
            correctChoiceIds: ["tous"],
            explanation: "Le Code du travail oblige l’employeur à donner la priorité à la protection collective. Elle protège résidents et personnel en permanence. Les EPI la complètent.",
          },
        },
        {
          title: "Défi 11 : les gants ne suffisent pas",
          type: "qcm",
          instructions: "Expliquer pourquoi l’épidémie continue alors que tout le monde porte des gants.",
          payload: {
            question: "Aux Glycines, tout le personnel porte des gants, et pourtant l’épidémie s’étend. Quelle est l’explication la plus probable ?",
            choices: [
              { id: "mains", label: "Sans hygiène des mains après leur retrait, les gants souillés transportent eux aussi le virus" },
              { id: "trop", label: "Les gants attirent les virus" },
              { id: "residents", label: "Les résidents sont malades parce qu’ils ne portent pas de gants" },
            ],
            correctChoiceIds: ["mains"],
            explanation: "Des gants souillés transportent le virus d’une chambre à l’autre. Il faut les changer entre deux résidents et faire une friction hydroalcoolique après chaque retrait.",
          },
        },
        {
          title: "Jeu : quelle mesure casse quel maillon",
          type: "matching",
          instructions: "Identifier le maillon de la chaîne que chaque mesure casse.",
          payload: {
            prompt: "Relie chaque mesure à ce qu’elle empêche dans la chaîne de transmission.",
            pairs: [
              { id: "isolement", left: "Isoler le résident malade en chambre", right: "Limite les contacts avec le réservoir" },
              { id: "bionettoyage", left: "Bionettoyer les poignées et les rampes", right: "Élimine le virus déposé sur les surfaces" },
              { id: "circuit", left: "Séparer le linge sale du linge propre", right: "Coupe la transmission par les objets" },
              { id: "friction", left: "Faire une friction hydroalcoolique entre deux soins", right: "Coupe la transmission par les mains" },
              { id: "masque", left: "Porter un masque", right: "Protège la porte d’entrée : le nez et la bouche" },
            ],
            explanation: "Chaque mesure vise un maillon précis. Dans une réponse rédigée, nomme la mesure puis le maillon qu’elle casse.",
          },
        },
        {
          title: "Jeu : les 7 étapes de la friction",
          type: "matching",
          instructions: "Classer les étapes de la friction hydroalcoolique dans l’ordre.",
          payload: {
            prompt: "Relie chaque numéro d’étape au geste qui lui correspond.",
            pairs: [
              { id: "e1", left: "Étape 1", right: "Paume contre paume" },
              { id: "e2", left: "Étape 2", right: "Paume sur le dos de l’autre main" },
              { id: "e3", left: "Étape 3", right: "Paume contre paume, doigts entrelacés" },
              { id: "e4", left: "Étape 4", right: "Dos des doigts contre la paume opposée" },
              { id: "e5", left: "Étape 5", right: "Rotation du pouce dans la paume" },
              { id: "e6", left: "Étape 6", right: "Bouts des doigts et ongles dans la paume" },
              { id: "e7", left: "Étape 7", right: "Les poignets" },
            ],
            explanation: "La friction se termine par les poignets, jusqu’au séchage complet, sans essuyer. Elle dure 20 à 30 secondes.",
          },
        },
        {
          title: "Défi 12 : les zones oubliées",
          type: "qcm",
          instructions: "Repérer les zones les plus souvent oubliées pendant la friction.",
          payload: {
            question: "Pendant la friction de ton binôme, quelles zones faut-il surveiller en priorité, parce qu’elles sont souvent oubliées ? Plusieurs réponses sont possibles.",
            choices: [
              { id: "pouces", label: "Les pouces" },
              { id: "bouts", label: "Les bouts des doigts" },
              { id: "paumes", label: "Les paumes" },
              { id: "coudes", label: "Les coudes" },
            ],
            correctChoiceIds: ["pouces", "bouts"],
            explanation: "Les pouces et les bouts des doigts sont les zones les plus souvent oubliées. Ce sont pourtant les zones qui touchent le plus le résident et le matériel.",
          },
        },
        {
          title: "Défi 13 : les mains visiblement sales",
          type: "qcm",
          instructions: "Indiquer le geste d’hygiène adapté à cette situation.",
          payload: {
            question: "Après un change difficile, tes mains sont visiblement souillées. Quel geste fais-tu ?",
            choices: [
              { id: "lavage", label: "Un lavage des mains à l’eau et au savon" },
              { id: "friction", label: "Une friction hydroalcoolique, c’est plus rapide" },
              { id: "essuyer", label: "Je m’essuie les mains sur ma tenue" },
            ],
            correctChoiceIds: ["lavage"],
            explanation: "La friction hydroalcoolique se fait sur des mains non souillées. Quand les mains sont visiblement sales, il faut un lavage à l’eau et au savon.",
          },
        },
        {
          title: "Défi 14 : la durée de la friction",
          type: "qcm",
          instructions: "Indiquer la durée d’une friction hydroalcoolique complète.",
          payload: {
            question: "Combien de temps dure une friction hydroalcoolique complète ?",
            choices: [
              { id: "20-30", label: "De 20 à 30 secondes, jusqu’au séchage complet" },
              { id: "5", label: "5 secondes, le temps d’étaler le produit" },
              { id: "5min", label: "5 minutes" },
            ],
            correctChoiceIds: ["20-30"],
            explanation: "Il faut 20 à 30 secondes pour réaliser les 7 étapes. On frotte jusqu’à ce que les mains soient sèches, sans les essuyer.",
          },
        },
        {
          title: "Vrai ou faux : les gants à la place du protocole",
          type: "true_false",
          instructions: "Justifier la réponse à partir de la règle de priorité.",
          payload: {
            statement: "Si tout le monde porte des gants, la direction n’a pas besoin d’isoler les résidents malades.",
            correctAnswer: false,
            explanation: "Faux : la protection individuelle complète la protection collective, elle ne la remplace pas. L’isolement protège tout le monde, même quand un geste est oublié.",
          },
        },
        {
          title: "Vrai ou faux : après le retrait des gants",
          type: "true_false",
          instructions: "Expliquer pourquoi ce geste est indispensable.",
          payload: {
            statement: "Après avoir retiré mes gants, je fais une friction hydroalcoolique.",
            correctAnswer: true,
            explanation: "Vrai : les mains peuvent être contaminées en retirant les gants. La friction après le retrait coupe la transmission manuportée.",
          },
        },
        {
          title: "Vrai ou faux : me protéger, c’est protéger",
          type: "true_false",
          instructions: "Expliquer le lien entre ta protection et celle des résidents.",
          payload: {
            statement: "Quand je me protège du risque biologique, je protège aussi les résidents.",
            correctAnswer: true,
            explanation: "Vrai : un agent qui n’est pas contaminé ne transporte pas le virus d’une chambre à l’autre. Ses gestes d’hygiène protègent les résidents fragiles.",
          },
        },
        {
          title: "Vrai ou faux : la bague pendant le service",
          type: "true_false",
          instructions: "Justifier la réponse à partir des repères de l’hygiène des mains.",
          payload: {
            statement: "Je peux garder ma bague et ma montre pendant le service, si je fais bien la friction.",
            correctAnswer: false,
            explanation: "Faux : l’hygiène des mains se fait sur des mains nues, sans bague ni montre, avec des ongles courts et sans vernis. Les microbes restent sous les bijoux.",
          },
        },
        {
          title: "Défi 15 : ma proposition pour la réunion",
          type: "qcm",
          instructions: "Justifier le choix de la proposition la plus complète pour la réunion d’équipe.",
          payload: {
            question: "Quelle proposition présenter à la réunion d’équipe ?",
            choices: [
              { id: "complete", label: "Séparer le circuit du linge sale, ce qui coupe la transmission par les objets, et faire une friction après chaque retrait de gants, ce qui coupe la transmission par les mains" },
              { id: "vague", label: "Il faut faire attention et être prudent avec les résidents malades" },
              { id: "gants", label: "Mettre des gants toute la journée, sans les changer, pour gagner du temps" },
            ],
            correctChoiceIds: ["complete"],
            explanation: "La proposition complète associe une mesure collective et une mesure individuelle, chacune reliée au maillon qu’elle casse. « Faire attention » n’est pas une mesure concrète.",
          },
        },
      ],
    },
  ],
};
