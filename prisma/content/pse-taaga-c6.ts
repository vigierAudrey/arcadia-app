import type { InitialLearningSequence } from "./catalog-types";

// Séquence PSE de T AAGA — module C6 « Les acteurs et les organismes de la
// prévention » du programme de PSE en CAP.
// Traçabilité complète des sources : docs/mapping-pedagogique-t-aaga-seq3-6.md
//
// Contenu repris des séances 1 et 2 de la séquence 4 de l’enseignante
// (CAP/CAP AAGA - PSE/Sequences/Sequence_4), qui traite les modules C6 et C7 :
// les séances 3 et 4 forment la séquence C7 (pse-taaga-c7.ts). Les huit verbes
// de consigne (Identifier, Repérer, Indiquer, Classer, Comparer, Nommer,
// Expliquer, Justifier) font l’objet d’une activité de décodage placée en tout
// début de séquence.
export const pseTAagaC6Sequence: InitialLearningSequence = {
  title: "C6. Les acteurs et les organismes de la prévention",
  description:
    "Tu vas découvrir qui veille sur ta santé au travail, aux Glycines et en dehors, et à qui t’adresser quand tu repères un danger.",
  lessons: [
    {
      title: "Identifier les acteurs de prévention dans l’entreprise",
      description:
        "Tu vas apprendre qui fait quoi pour ta sécurité aux Glycines et à qui signaler un danger.",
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
              { id: "indiquer", left: "Indiquer", right: "Donner un renseignement" },
              { id: "nommer", left: "Nommer", right: "Donner un nom" },
              { id: "classer", left: "Classer", right: "Ranger des éléments dans l’ordre ou la manière indiquée" },
              { id: "comparer", left: "Comparer", right: "Présenter les points communs et les différences" },
              { id: "expliquer", left: "Expliquer", right: "Rendre clair et compréhensible un phénomène" },
              { id: "justifier", left: "Justifier", right: "Trouver dans ses connaissances ou les documents la preuve d’une affirmation" },
            ],
            explanation: "Ces huit verbes reviennent dans toute la séquence. Repérer le verbe avant de répondre permet de savoir ce qui est vraiment attendu.",
          },
        },
        {
          title: "À retenir : qui me protège aux Glycines",
          type: "content",
          instructions: "Repérer les quatre acteurs de prévention présentés dans la fiche.",
          payload: {
            body: "Premier mois de contrat aux Glycines, un EHPAD (EHPAD signifie établissement d’hébergement pour personnes âgées dépendantes). En poussant le chariot de linge, tu remarques qu’une dalle du couloir de l’aile B est descellée. Une collègue a déjà trébuché dessus hier. À qui le signaler ?\n\nLa prévention, c’est l’ensemble des mesures prises pour éviter les accidents et les maladies liés au travail. Dans l’entreprise, quatre acteurs y participent.\n\nL’employeur, ici la directrice, est responsable de la santé et de la sécurité des salariés. Il évalue les risques, les inscrit dans le document unique et finance la prévention. Le document unique recense les risques de chaque unité de travail.\n\nLe salarié compétent est le référent de terrain désigné par l’employeur pour la protection et la prévention des risques professionnels. Aux Glycines, on l’appelle le référent sécurité.\n\nLe CSE (CSE signifie comité social et économique) est élu par les salariés. Il existe dans les entreprises d’au moins 11 salariés. C’est une instance représentative : il représente le personnel face à l’employeur. Il inspecte les locaux, analyse les accidents du travail, porte les réclamations des salariés et peut alerter l’employeur en cas de danger grave et imminent.\n\nChaque salarié est aussi acteur de prévention : il prend soin de sa santé et de sa sécurité, et de celles des autres personnes concernées par son travail. Signaler une situation dangereuse protège tout le monde. Signaler, ce n’est pas dénoncer.\n\nUn signalement utile précise le lieu, le danger, la date et les personnes exposées.\n\nUn accident du travail se signale à l’employeur dans les 24 heures ; l’employeur le déclare dans les 48 heures.",
          },
        },
        {
          title: "Défi 01 : la dalle descellée",
          type: "qcm",
          instructions: "Repérer le danger dans la situation du couloir de l’aile B.",
          payload: {
            question: "Dans le couloir de l’aile B, une collègue a déjà trébuché hier. Quel est le danger ?",
            choices: [
              { id: "dalle", label: "La dalle descellée du couloir" },
              { id: "chariot", label: "Le chariot de linge que tu pousses" },
              { id: "collegue", label: "La collègue qui a trébuché" },
            ],
            correctChoiceIds: ["dalle"],
            explanation: "Le danger est ce qui peut causer un dommage : la dalle descellée peut faire chuter un salarié ou un résident.",
          },
        },
        {
          title: "Défi 02 : à qui signaler",
          type: "qcm",
          instructions: "Indiquer à qui tu signales la dalle descellée.",
          payload: {
            question: "Tu veux signaler la dalle descellée. À qui t’adresses-tu en priorité ?",
            choices: [
              { id: "referent", label: "Au référent sécurité ou à ton encadrement" },
              { id: "personne", label: "À personne : ce n’est pas ton travail" },
              { id: "famille", label: "À la famille d’un résident" },
            ],
            correctChoiceIds: ["referent"],
            explanation: "Le référent sécurité, salarié compétent désigné par l’employeur, et l’encadrement peuvent faire réparer la dalle. Un élu du CSE peut aussi être informé.",
          },
        },
        {
          title: "Jeu : qui fait quoi dans l’entreprise",
          type: "sorting",
          instructions: "Classer chaque mission sous l’acteur qui la remplit.",
          payload: {
            prompt: "Classe chaque mission : employeur, salarié compétent, CSE ou salarié.",
            categories: [
              { id: "employeur", label: "L’employeur" },
              { id: "competent", label: "Le salarié compétent" },
              { id: "cse", label: "Le CSE" },
              { id: "salarie", label: "Chaque salarié" },
            ],
            items: [
              { id: "evaluer", label: "Évaluer les risques et les inscrire dans le document unique", categoryId: "employeur" },
              { id: "financer", label: "Financer les mesures de prévention", categoryId: "employeur" },
              { id: "referent", label: "Être le référent de terrain pour la prévention", categoryId: "competent" },
              { id: "conseiller", label: "Aider l’employeur à organiser la prévention au quotidien", categoryId: "competent" },
              { id: "inspecter", label: "Inspecter les locaux et analyser les accidents du travail", categoryId: "cse" },
              { id: "alerte", label: "Alerter l’employeur en cas de danger grave et imminent", categoryId: "cse" },
              { id: "signaler", label: "Signaler une situation dangereuse", categoryId: "salarie" },
              { id: "soin", label: "Prendre soin de sa sécurité et de celle des autres", categoryId: "salarie" },
            ],
            explanation: "La prévention est l’affaire de tous : l’employeur en est responsable, le salarié compétent l’anime sur le terrain, le CSE représente les salariés, chacun signale ce qu’il voit.",
          },
        },
        {
          title: "Défi 03 : comment naît le CSE",
          type: "qcm",
          instructions: "Identifier comment les membres du CSE sont désignés.",
          payload: {
            question: "Comment les membres du CSE des Glycines sont-ils désignés ?",
            choices: [
              { id: "elus", label: "Ils sont élus par les salariés" },
              { id: "nommes", label: "Ils sont nommés par la directrice" },
              { id: "medecin", label: "Ils sont choisis par le médecin du travail" },
            ],
            correctChoiceIds: ["elus"],
            explanation: "Le CSE est une instance représentative : ses membres sont élus par les salariés, jamais nommés par l’employeur.",
          },
        },
        {
          title: "Jeu : les mots de la prévention dans l’entreprise",
          type: "matching",
          instructions: "Identifier le sens exact de chaque mot de la séance.",
          payload: {
            prompt: "Relie chaque mot à sa définition.",
            pairs: [
              { id: "prevention", left: "Prévention", right: "Ensemble des mesures pour éviter les accidents et les maladies liés au travail" },
              { id: "competent", left: "Salarié compétent", right: "Salarié désigné par l’employeur pour la prévention des risques" },
              { id: "instance", left: "Instance représentative", right: "Groupe de salariés élus qui représente le personnel" },
              { id: "alerte", left: "Droit d’alerte", right: "Droit de prévenir tout de suite l’employeur d’un danger grave et imminent" },
              { id: "document", left: "Document unique", right: "Document où l’employeur recense les risques de chaque unité de travail" },
              { id: "signalement", left: "Signalement", right: "Information transmise pour faire connaître un danger" },
            ],
            explanation: "Ces mots permettent de nommer précisément qui agit et comment, dans une réponse rédigée.",
          },
        },
        {
          title: "Jeu : un signalement complet",
          type: "sorting",
          instructions: "Classer chaque information selon qu’elle est utile ou non dans un signalement.",
          payload: {
            prompt: "Tu rédiges le signalement de la dalle descellée. Classe chaque information.",
            categories: [
              { id: "utile", label: "À écrire dans le signalement" },
              { id: "inutile", label: "Inutile dans le signalement" },
            ],
            items: [
              { id: "lieu", label: "Le lieu : couloir de l’aile B", categoryId: "utile" },
              { id: "danger", label: "Le danger : une dalle descellée", categoryId: "utile" },
              { id: "date", label: "La date à laquelle tu l’as remarquée", categoryId: "utile" },
              { id: "exposes", label: "Les personnes exposées : salariés, résidents, visiteurs", categoryId: "utile" },
              { id: "avis", label: "Ton avis sur la décoration du couloir", categoryId: "inutile" },
              { id: "nom-collegue", label: "Un reproche à la collègue qui a trébuché", categoryId: "inutile" },
            ],
            explanation: "Un signalement utile est factuel : lieu, danger, date, personnes exposées. Il ne contient ni reproche ni avis personnel.",
          },
        },
        {
          title: "Défi 04 : le câble de la lingerie",
          type: "qcm",
          instructions: "Justifier la réponse à donner au nouveau collègue.",
          payload: {
            question: "Un nouveau collègue te dit : « J’ai vu un câble électrique dénudé dans la lingerie, mais je ne dis rien, je ne veux pas d’ennuis. » Que lui réponds-tu ?",
            choices: [
              { id: "signaler", label: "Il faut le signaler : chaque salarié prend soin de sa sécurité et de celle des autres, c’est protéger et non dénoncer" },
              { id: "taire", label: "Il a raison, ce n’est pas son rôle" },
              { id: "reparer", label: "Il doit réparer lui-même le câble" },
            ],
            correctChoiceIds: ["signaler"],
            explanation: "Toutes les personnes qui passent dans la lingerie sont exposées. Le signaler au responsable ou au référent sécurité évite un accident. Réparer soi-même un câble électrique serait dangereux.",
          },
        },
        {
          title: "Vrai ou faux : le responsable de la sécurité",
          type: "true_false",
          instructions: "Justifier la réponse à partir des obligations de l’employeur.",
          payload: {
            statement: "L’employeur est responsable de la santé et de la sécurité des salariés.",
            correctAnswer: true,
            explanation: "Vrai : c’est une obligation du Code du travail. L’employeur évalue les risques et prend les mesures pour protéger les salariés.",
          },
        },
        {
          title: "Vrai ou faux : le CSE nommé",
          type: "true_false",
          instructions: "Expliquer comment le CSE est composé.",
          payload: {
            statement: "Les membres du CSE sont nommés par la directrice des Glycines.",
            correctAnswer: false,
            explanation: "Faux : les membres du CSE sont élus par les salariés. C’est ce qui lui permet de représenter le personnel face à l’employeur.",
          },
        },
        {
          title: "Vrai ou faux : voir et se taire",
          type: "true_false",
          instructions: "Justifier la réponse à partir des obligations du salarié.",
          payload: {
            statement: "Un salarié n’a pas à signaler un danger qu’il voit, si ce n’est pas lui qui l’a créé.",
            correctAnswer: false,
            explanation: "Faux : chaque salarié prend soin de sa sécurité et de celle des autres. Signaler un danger fait partie de ses obligations.",
          },
        },
        {
          title: "Vrai ou faux : les délais de l’accident",
          type: "true_false",
          instructions: "Indiquer si les délais annoncés sont exacts.",
          payload: {
            statement: "Après un accident du travail, le salarié prévient l’employeur dans les 24 heures, et l’employeur le déclare dans les 48 heures.",
            correctAnswer: true,
            explanation: "Vrai : la victime informe l’employeur dans les 24 heures ; l’employeur déclare l’accident dans les 48 heures.",
          },
        },
      ],
    },
    {
      title: "Identifier les acteurs de prévention hors de l’entreprise",
      description:
        "Tu vas apprendre le rôle du service de santé au travail, de la CARSAT et de l’inspection du travail.",
      activities: [
        {
          title: "À retenir : les trois courriers",
          type: "content",
          instructions: "Repérer les trois organismes extérieurs présentés dans la fiche.",
          payload: {
            body: "La même semaine, trois courriers arrivent aux Glycines : une convocation pour ta visite médicale, une proposition d’aide pour acheter un lève-personne, et l’annonce du passage d’une inspectrice du travail. Ta collègue Karima s’inquiète : « L’inspectrice vient nous contrôler, nous ? »\n\nLe SPST (SPST signifie service de prévention et de santé au travail) suit la santé de chaque salarié tout au long de sa carrière. Le médecin du travail conseille et prévient : il ne soigne pas, les soins relèvent du médecin traitant. Il est soumis au secret médical : il ne révèle rien de ce qu’il apprend sur ta santé. Il est aidé par des IPRP (IPRP signifie intervenants en prévention des risques professionnels) : ergonome, toxicologue, psychologue du travail.\n\nLa CARSAT (CARSAT signifie caisse d’assurance retraite et de la santé au travail) fixe le taux de cotisation accidents du travail et maladies professionnelles de l’entreprise. Elle conseille les entreprises et peut aider à financer du matériel ou des formations de prévention, comme un lève-personne.\n\nL’inspection du travail est un service de l’État. Elle contrôle que l’entreprise applique le droit du travail. Elle informe et conseille aussi les employeurs et les salariés. Elle contrôle l’entreprise, pas les salariés : Karima n’a rien à craindre.\n\nAttention : les indemnités d’un accident du travail sont versées par la CPAM (CPAM signifie caisse primaire d’assurance maladie), pas par la CARSAT.\n\nSavoir à qui s’adresser rend tes démarches plus efficaces.",
          },
        },
        {
          title: "Jeu : l’expéditeur de chaque courrier",
          type: "matching",
          instructions: "Identifier l’organisme qui envoie chaque courrier.",
          payload: {
            prompt: "Relie chaque courrier reçu aux Glycines à l’organisme qui l’envoie.",
            pairs: [
              { id: "visite", left: "Une convocation pour ta visite médicale", right: "Le service de prévention et de santé au travail" },
              { id: "aide", left: "Une aide pour financer un lève-personne", right: "La CARSAT" },
              { id: "controle", left: "L’annonce d’un contrôle de l’établissement", right: "L’inspection du travail" },
            ],
            explanation: "Chaque organisme a sa mission : suivre la santé des salariés, aider à financer la prévention, contrôler le respect du droit du travail.",
          },
        },
        {
          title: "Jeu : la mission de chaque organisme",
          type: "sorting",
          instructions: "Classer chaque mission sous l’organisme qui la remplit.",
          payload: {
            prompt: "Classe chaque mission dans la colonne de l’organisme concerné.",
            categories: [
              { id: "spst", label: "Service de prévention et de santé au travail" },
              { id: "carsat", label: "CARSAT" },
              { id: "inspection", label: "Inspection du travail" },
            ],
            items: [
              { id: "suivre", label: "Suivre la santé des salariés tout au long de leur carrière", categoryId: "spst" },
              { id: "ergonome", label: "Envoyer un ergonome étudier les postes de travail", categoryId: "spst" },
              { id: "taux", label: "Fixer le taux de cotisation accidents du travail de l’entreprise", categoryId: "carsat" },
              { id: "financer", label: "Aider à financer du matériel de prévention", categoryId: "carsat" },
              { id: "controler", label: "Contrôler l’application du droit du travail", categoryId: "inspection" },
              { id: "informer", label: "Informer les salariés sur leurs droits", categoryId: "inspection" },
            ],
            explanation: "Le SPST prévient au plus près de la santé de chacun. La CARSAT assure les risques professionnels et aide à les réduire. L’inspection du travail fait respecter la loi.",
          },
        },
        {
          title: "Défi 05 : le médecin du travail",
          type: "qcm",
          instructions: "Identifier le rôle du médecin du travail.",
          payload: {
            question: "Quel est le rôle du médecin du travail ?",
            choices: [
              { id: "prevenir", label: "Prévenir et conseiller : il suit ta santé en lien avec ton poste" },
              { id: "soigner", label: "Soigner les salariés malades et leur prescrire des médicaments" },
              { id: "controler", label: "Contrôler si les salariés travaillent assez vite" },
            ],
            correctChoiceIds: ["prevenir"],
            explanation: "Le médecin du travail prévient et conseille, il ne soigne pas. Pour les soins, c’est le médecin traitant.",
          },
        },
        {
          title: "Défi 06 : le secret médical",
          type: "qcm",
          instructions: "Indiquer ce que le médecin du travail transmet à la directrice.",
          payload: {
            question: "Après ta visite, que peut savoir la directrice de ce que tu as dit au médecin du travail ?",
            choices: [
              { id: "rien", label: "Rien du contenu : le médecin est soumis au secret médical" },
              { id: "tout", label: "Tout : le médecin lui envoie un compte rendu complet" },
              { id: "maladies", label: "La liste de tes maladies" },
            ],
            correctChoiceIds: ["rien"],
            explanation: "Le médecin du travail est soumis au secret médical. L’employeur ne reçoit qu’une attestation ou un avis, jamais le contenu de l’entretien.",
          },
        },
        {
          title: "Défi 07 : l’inquiétude de Karima",
          type: "qcm",
          instructions: "Expliquer à Karima qui l’inspectrice du travail vient contrôler.",
          payload: {
            question: "Karima s’inquiète : « L’inspectrice vient nous contrôler, nous ? » Que lui réponds-tu ?",
            choices: [
              { id: "entreprise", label: "Elle contrôle que l’établissement respecte le droit du travail, pas le travail de chaque salarié" },
              { id: "salaries", label: "Oui, elle vient vérifier si tu fais bien tes toilettes" },
              { id: "sanction", label: "Elle vient sanctionner les salariés en retard" },
            ],
            correctChoiceIds: ["entreprise"],
            explanation: "L’inspection du travail contrôle l’entreprise et le respect du droit du travail. Elle informe aussi les salariés : elle est là pour les protéger.",
          },
        },
        {
          title: "Défi 08 : la cotisation qui augmente",
          type: "qcm",
          instructions: "Nommer l’organisme qui fixe la cotisation accidents du travail des Glycines.",
          payload: {
            question: "Karima est en arrêt après une entorse au travail. La directrice apprend que la cotisation accidents du travail des Glycines va augmenter. Quel organisme fixe ce taux ?",
            choices: [
              { id: "carsat", label: "La CARSAT" },
              { id: "inspection", label: "L’inspection du travail" },
              { id: "cse", label: "Le CSE" },
            ],
            correctChoiceIds: ["carsat"],
            explanation: "La CARSAT fixe le taux de cotisation accidents du travail et maladies professionnelles. Elle peut aussi aider à financer la prévention, par exemple un meilleur éclairage.",
          },
        },
        {
          title: "Jeu : CARSAT ou inspection du travail",
          type: "sorting",
          instructions: "Comparer la CARSAT et l’inspection du travail en classant chaque phrase.",
          payload: {
            prompt: "Ces deux organismes extérieurs sont souvent confondus. Classe chaque phrase.",
            categories: [
              { id: "carsat", label: "CARSAT" },
              { id: "inspection", label: "Inspection du travail" },
              { id: "deux", label: "Les deux" },
            ],
            items: [
              { id: "assurance", label: "Assure les risques professionnels des entreprises", categoryId: "carsat" },
              { id: "argent", label: "Peut aider à financer un lève-personne", categoryId: "carsat" },
              { id: "etat", label: "Est un service de l’État qui contrôle la loi", categoryId: "inspection" },
              { id: "droit", label: "Vérifie que le droit du travail est respecté", categoryId: "inspection" },
              { id: "exterieur", label: "Agit de l’extérieur de l’entreprise", categoryId: "deux" },
              { id: "conseil", label: "Informe et conseille l’entreprise", categoryId: "deux" },
            ],
            explanation: "Point commun : ces deux organismes agissent de l’extérieur et conseillent. Différence : la CARSAT assure et aide à financer, l’inspection du travail contrôle le respect de la loi.",
          },
        },
        {
          title: "Jeu : les mots des organismes",
          type: "matching",
          instructions: "Identifier le sens exact de chaque mot de la séance.",
          payload: {
            prompt: "Relie chaque mot à sa définition.",
            pairs: [
              { id: "medecin", left: "Médecin du travail", right: "Médecin qui suit la santé des salariés, conseille et prévient" },
              { id: "iprp", left: "IPRP", right: "Spécialiste qui aide le médecin du travail : ergonome, toxicologue" },
              { id: "carsat", left: "CARSAT", right: "Caisse qui fixe la cotisation accidents du travail et aide à la prévention" },
              { id: "inspection", left: "Inspection du travail", right: "Service de l’État qui contrôle l’application du droit du travail" },
              { id: "secret", left: "Secret médical", right: "Obligation du médecin de ne rien révéler sur la santé du patient" },
            ],
            explanation: "Nommer le bon organisme avec son rôle exact, c’est ce qui est attendu quand on te demande à qui t’adresser.",
          },
        },
        {
          title: "Vrai ou faux : le médecin qui soigne",
          type: "true_false",
          instructions: "Justifier la réponse à partir du rôle du médecin du travail.",
          payload: {
            statement: "Le médecin du travail soigne les salariés malades.",
            correctAnswer: false,
            explanation: "Faux : il prévient et conseille. Les soins relèvent du médecin traitant.",
          },
        },
        {
          title: "Vrai ou faux : l’aide de la CARSAT",
          type: "true_false",
          instructions: "Indiquer si cette mission appartient bien à la CARSAT.",
          payload: {
            statement: "La CARSAT peut aider les Glycines à financer un lève-personne.",
            correctAnswer: true,
            explanation: "Vrai : la CARSAT conseille les entreprises et peut aider à financer du matériel ou des formations de prévention.",
          },
        },
        {
          title: "Vrai ou faux : l’inspection du travail",
          type: "true_false",
          instructions: "Expliquer ce que contrôle l’inspection du travail.",
          payload: {
            statement: "L’inspection du travail contrôle que l’entreprise respecte le droit du travail.",
            correctAnswer: true,
            explanation: "Vrai : c’est un service de l’État qui contrôle l’entreprise. Il informe et conseille aussi les employeurs et les salariés.",
          },
        },
        {
          title: "Vrai ou faux : le compte rendu à l’employeur",
          type: "true_false",
          instructions: "Justifier la réponse à partir du secret médical.",
          payload: {
            statement: "Le médecin du travail raconte à la directrice ce que tu lui as dit pendant la visite.",
            correctAnswer: false,
            explanation: "Faux : il est soumis au secret médical. La directrice reçoit seulement une attestation ou un avis.",
          },
        },
      ],
    },
  ],
};
