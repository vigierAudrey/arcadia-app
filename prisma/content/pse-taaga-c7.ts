import type { InitialLearningSequence } from "./catalog-types";

// Séquence PSE de T AAGA — module C7 « Le suivi médical des salariés et la
// vaccination » du programme de PSE en CAP.
// Traçabilité complète des sources : docs/mapping-pedagogique-t-aaga-seq3-6.md
//
// Contenu repris des séances 3 et 4 de la séquence 4 de l’enseignante
// (CAP/CAP AAGA - PSE/Sequences/Sequence_4). Les huit verbes de consigne
// (Identifier, Repérer, Indiquer, Classer, Nommer, Préciser, Expliquer,
// Justifier) font l’objet d’une activité de décodage placée en tout début de
// séquence.
//
// Vigilance de l’enseignante reprise telle quelle : on travaille sur les
// personnages (Karima, Lisa, Sofiane), jamais sur la santé ou le statut
// vaccinal des élèves.
export const pseTAagaC7Sequence: InitialLearningSequence = {
  title: "C7. Le suivi médical des salariés et la vaccination",
  description:
    "Tu vas comprendre à quoi servent les visites médicales du travail et pourquoi te faire vacciner protège aussi les résidents des Glycines.",
  lessons: [
    {
      title: "Expliquer l’intérêt des visites médicales",
      description:
        "Tu vas apprendre quelle visite médicale correspond à chaque situation et pourquoi elle te protège.",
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
              { id: "preciser", left: "Préciser", right: "Rendre clair ou exprimer de façon plus exacte" },
              { id: "expliquer", left: "Expliquer", right: "Rendre clair et compréhensible un phénomène" },
              { id: "justifier", left: "Justifier", right: "Trouver dans ses connaissances ou les documents la preuve d’une affirmation" },
            ],
            explanation: "Ces huit verbes reviennent dans toute la séquence. Repérer le verbe avant de répondre permet de savoir ce qui est vraiment attendu.",
          },
        },
        {
          title: "À retenir : les visites qui me protègent",
          type: "content",
          instructions: "Repérer les différentes visites médicales présentées dans la fiche.",
          payload: {
            body: "Tu viens d’être embauché aux Glycines, un EHPAD (EHPAD signifie établissement d’hébergement pour personnes âgées dépendantes). Dans ton casier, une convocation : « Visite d’information et de prévention, service de santé au travail, le 12 décembre à 14 h. » Un collègue soupire : « Encore une visite pour rien, tu n’es pas malade ! » A-t-il raison ?\n\nLe SPST (SPST signifie service de prévention et de santé au travail) assure le suivi médical individuel de chaque salarié, tout au long de sa carrière.\n\nLa VIP (VIP signifie visite d’information et de prévention) a lieu dans les 3 mois qui suivent la prise de poste, et avant l’affectation si tu as moins de 18 ans. Elle fait le point sur ta santé, t’informe sur les risques de ton poste et sur les moyens de t’en protéger. Elle est renouvelée selon une périodicité fixée par le médecin du travail, au plus tous les 5 ans.\n\nLes visites périodiques suivent ta santé et dépistent tôt les atteintes liées au travail, avant qu’elles ne s’aggravent.\n\nLes postes à risques particuliers relèvent du suivi individuel renforcé, avec un examen d’aptitude avant l’affectation. L’aptitude est l’avis du médecin du travail : ton état de santé est compatible avec le poste, parfois avec des aménagements.\n\nLa visite de reprise est obligatoire après un congé maternité, une maladie professionnelle, un arrêt d’au moins 30 jours pour accident du travail ou d’au moins 60 jours pour maladie. Elle vérifie que tu peux reprendre ton poste.\n\nLa visite à la demande : tu peux demander à voir le médecin du travail à tout moment.\n\nLe médecin du travail peut proposer un aménagement de poste, c’est-à-dire une adaptation de ton travail.\n\nIl est soumis au secret médical : l’employeur reçoit seulement une attestation ou un avis, jamais le contenu de l’entretien. La visite protège le salarié.",
          },
        },
        {
          title: "Défi 01 : la convocation dans le casier",
          type: "qcm",
          instructions: "Indiquer le délai dans lequel a lieu la visite d’information et de prévention.",
          payload: {
            question: "Tu viens d’être embauché aux Glycines, tu as 19 ans. Dans quel délai a lieu ta visite d’information et de prévention ?",
            choices: [
              { id: "3-mois", label: "Dans les 3 mois qui suivent la prise de poste" },
              { id: "5-ans", label: "Dans les 5 ans qui suivent l’embauche" },
              { id: "jamais", label: "Seulement si tu tombes malade" },
            ],
            correctChoiceIds: ["3-mois"],
            explanation: "La visite d’information et de prévention a lieu dans les 3 mois après la prise de poste. Pour un salarié de moins de 18 ans, elle a lieu avant l’affectation.",
          },
        },
        {
          title: "Défi 02 : à quoi sert la première visite",
          type: "qcm",
          instructions: "Identifier l’objectif de la visite d’information et de prévention.",
          payload: {
            question: "Quel est l’objectif de la visite d’information et de prévention ? Plusieurs réponses sont possibles.",
            choices: [
              { id: "sante", label: "Faire le point sur ta santé" },
              { id: "risques", label: "T’informer sur les risques de ton poste" },
              { id: "prevention", label: "T’expliquer les moyens de te protéger" },
              { id: "soigner", label: "Te prescrire des médicaments" },
            ],
            correctChoiceIds: ["sante", "risques", "prevention"],
            explanation: "La visite fait le point sur ta santé et t’informe sur les risques du poste et les moyens de prévention. Le médecin du travail ne soigne pas.",
          },
        },
        {
          title: "Jeu : la bonne visite pour chaque situation",
          type: "matching",
          instructions: "Classer chaque situation selon la visite médicale qui lui correspond.",
          payload: {
            prompt: "Relie chaque situation à la visite médicale adaptée.",
            pairs: [
              { id: "vip", left: "Sofiane vient d’être embauché aux Glycines", right: "Visite d’information et de prévention" },
              { id: "periodique", left: "Lisa travaille aux Glycines depuis 4 ans", right: "Visite périodique" },
              { id: "renforce", left: "Un poste exposé à des risques particuliers", right: "Suivi individuel renforcé, avec examen d’aptitude" },
              { id: "reprise", left: "Une collègue revient après 2 mois d’arrêt pour accident du travail", right: "Visite de reprise" },
              { id: "demande", left: "Karima a mal au dos et veut en parler", right: "Visite à la demande" },
            ],
            explanation: "Chaque moment de la carrière a sa visite. La visite à la demande est possible à tout moment, à l’initiative du salarié.",
          },
        },
        {
          title: "Défi 03 : la reprise de Karima",
          type: "qcm",
          instructions: "Justifier si Karima doit passer une visite de reprise.",
          payload: {
            question: "Karima reprend le travail après 10 jours d’arrêt pour une entorse, un accident du travail. La visite de reprise est-elle obligatoire ?",
            choices: [
              { id: "non", label: "Non : elle est obligatoire à partir de 30 jours d’arrêt pour accident du travail" },
              { id: "oui", label: "Oui : elle est obligatoire après tout accident du travail" },
              { id: "medecin", label: "Oui, mais c’est son médecin traitant qui la fait" },
            ],
            correctChoiceIds: ["non"],
            explanation: "La visite de reprise est obligatoire après au moins 30 jours d’arrêt pour accident du travail. Avec 10 jours, elle ne l’est pas, mais Karima peut demander une visite.",
          },
        },
        {
          title: "Défi 04 : Karima a encore mal",
          type: "qcm",
          instructions: "Nommer la visite que Karima peut demander.",
          payload: {
            question: "Karima a encore mal en fin de journée, mais elle n’ose rien dire de peur de perdre son poste. Quelle visite peut-elle demander ?",
            choices: [
              { id: "demande", label: "Une visite à la demande auprès du médecin du travail" },
              { id: "embauche", label: "Une nouvelle visite d’embauche" },
              { id: "aucune", label: "Aucune : elle doit attendre sa visite périodique" },
            ],
            correctChoiceIds: ["demande"],
            explanation: "Le salarié peut demander à voir le médecin du travail à tout moment. Le médecin est soumis au secret médical et peut proposer un aménagement de poste pour la protéger.",
          },
        },
        {
          title: "Défi 05 : ce que reçoit l’employeur",
          type: "qcm",
          instructions: "Préciser ce que la directrice reçoit après la visite de Karima.",
          payload: {
            question: "Après la visite de Karima, que reçoit la directrice des Glycines ?",
            choices: [
              { id: "avis", label: "Une attestation ou un avis, sans le contenu de l’entretien" },
              { id: "dossier", label: "Le dossier médical complet de Karima" },
              { id: "diagnostic", label: "Le nom de la maladie de Karima" },
            ],
            correctChoiceIds: ["avis"],
            explanation: "Le médecin du travail est soumis au secret médical. La directrice reçoit un avis, éventuellement avec des aménagements de poste, mais jamais le contenu de l’entretien.",
          },
        },
        {
          title: "Jeu : les mots du suivi médical",
          type: "matching",
          instructions: "Identifier le sens exact de chaque mot de la séance.",
          payload: {
            prompt: "Relie chaque mot à sa définition.",
            pairs: [
              { id: "suivi", left: "Suivi médical individuel", right: "Suivi de la santé de chaque salarié tout au long de sa carrière" },
              { id: "aptitude", left: "Aptitude", right: "Avis du médecin : la santé est compatible avec le poste" },
              { id: "reprise", left: "Visite de reprise", right: "Visite après un arrêt long, pour vérifier que le salarié peut reprendre" },
              { id: "demande", left: "Visite à la demande", right: "Visite que le salarié peut demander à tout moment" },
              { id: "amenagement", left: "Aménagement de poste", right: "Adaptation du travail proposée par le médecin du travail" },
            ],
            explanation: "Ces mots permettent d’expliquer précisément comment la santé du salarié est protégée.",
          },
        },
        {
          title: "Jeu : visite de reprise obligatoire ou non",
          type: "sorting",
          instructions: "Classer chaque retour au travail selon que la visite de reprise est obligatoire ou non.",
          payload: {
            prompt: "Classe chaque situation : la visite de reprise est-elle obligatoire ?",
            categories: [
              { id: "oui", label: "Visite de reprise obligatoire" },
              { id: "non", label: "Pas obligatoire" },
            ],
            items: [
              { id: "maternite", label: "Retour après un congé maternité", categoryId: "oui" },
              { id: "mp", label: "Retour après une maladie professionnelle", categoryId: "oui" },
              { id: "at-45", label: "Retour après 45 jours d’arrêt pour accident du travail", categoryId: "oui" },
              { id: "maladie-70", label: "Retour après 70 jours d’arrêt pour maladie", categoryId: "oui" },
              { id: "at-10", label: "Retour après 10 jours d’arrêt pour accident du travail", categoryId: "non" },
              { id: "maladie-7", label: "Retour après une semaine de grippe", categoryId: "non" },
            ],
            explanation: "La visite de reprise est obligatoire après un congé maternité, une maladie professionnelle, au moins 30 jours d’arrêt pour accident du travail ou au moins 60 jours pour maladie.",
          },
        },
        {
          title: "Vrai ou faux : la première visite",
          type: "true_false",
          instructions: "Indiquer si le délai annoncé est exact.",
          payload: {
            statement: "La visite d’information et de prévention a lieu dans les 3 mois qui suivent l’embauche.",
            correctAnswer: true,
            explanation: "Vrai : dans les 3 mois après la prise de poste, et avant l’affectation pour un salarié de moins de 18 ans.",
          },
        },
        {
          title: "Vrai ou faux : l’employeur et l’entretien",
          type: "true_false",
          instructions: "Justifier la réponse à partir du secret médical.",
          payload: {
            statement: "L’employeur connaît le contenu de l’entretien entre le salarié et le médecin du travail.",
            correctAnswer: false,
            explanation: "Faux : le médecin est soumis au secret médical. L’employeur ne reçoit qu’une attestation ou un avis.",
          },
        },
        {
          title: "Vrai ou faux : demander à voir le médecin",
          type: "true_false",
          instructions: "Indiquer si un salarié peut faire cette démarche.",
          payload: {
            statement: "Un salarié peut demander lui-même à voir le médecin du travail.",
            correctAnswer: true,
            explanation: "Vrai : c’est la visite à la demande. Elle est possible à tout moment.",
          },
        },
        {
          title: "Vrai ou faux : la visite pour rien",
          type: "true_false",
          instructions: "Expliquer à quoi sert une visite quand on n’est pas malade.",
          payload: {
            statement: "La visite médicale du travail ne sert à rien quand on n’est pas malade.",
            correctAnswer: false,
            explanation: "Faux : elle informe sur les risques du poste et dépiste tôt les atteintes liées au travail, avant qu’elles ne s’aggravent.",
          },
        },
      ],
    },
    {
      title: "Expliquer le principe de la vaccination",
      description:
        "Tu vas apprendre comment un vaccin aide ton corps à se défendre et pourquoi il protège aussi les résidents.",
      activities: [
        {
          title: "À retenir : comment le vaccin me protège",
          type: "content",
          instructions: "Repérer les trois étapes de la réponse du corps au vaccin présentées dans la fiche.",
          payload: {
            body: "Décembre aux Glycines. L’infirmière coordinatrice organise la campagne de vaccination contre la grippe : « Protégez-vous, protégez nos résidents. » Ta collègue Lisa hésite : « Je ne suis jamais malade, et la grippe, ce n’est pas grave. » À ta visite médicale, on t’a aussi parlé du vaccin contre l’hépatite B.\n\nUn micro-organisme est un être vivant microscopique : bactérie, virus, champignon.\n\nUn vaccin contient un antigène : un microbe tué ou à virulence atténuée, ou un fragment de microbe. La virulence atténuée veut dire que le microbe est affaibli : il ne peut plus rendre gravement malade, mais le corps le reconnaît.\n\nL’antigène est reconnu comme étranger par le corps. En réponse :\n1. le corps fabrique des anticorps, des substances de défense dirigées contre ce microbe précis ;\n2. il garde des cellules mémoire : c’est la mémoire immunitaire ;\n3. lors d’une vraie rencontre avec le microbe, la défense est immédiate et forte.\n\nLa vaccination protège la personne vaccinée : c’est la protection individuelle. Elle protège aussi la collectivité : plus la couverture vaccinale est élevée, c’est-à-dire plus il y a de personnes vaccinées, moins le microbe circule. C’est la protection collective.\n\nMême sans être malade, on peut transmettre un virus. Les résidents âgés ont des défenses affaiblies : la grippe peut être grave pour eux.\n\nEn EHPAD, la vaccination contre la grippe est fortement recommandée chaque année au personnel. La vaccination contre l’hépatite B est obligatoire pour les professionnels exposés au sang et aux liquides biologiques : c’est un vaccin obligatoire, imposé par la loi.\n\nSe faire vacciner quand on travaille auprès de personnes fragiles est un acte professionnel.",
          },
        },
        {
          title: "Jeu : la réponse du corps dans l’ordre",
          type: "matching",
          instructions: "Classer les étapes de la réponse du corps après un vaccin.",
          payload: {
            prompt: "Relie chaque étape à ce qui se passe dans le corps.",
            pairs: [
              { id: "e1", left: "Étape 1", right: "Le vaccin apporte un antigène, microbe affaibli ou fragment de microbe" },
              { id: "e2", left: "Étape 2", right: "Le corps fabrique des anticorps contre ce microbe" },
              { id: "e3", left: "Étape 3", right: "Le corps garde des cellules mémoire" },
              { id: "e4", left: "Étape 4", right: "À la vraie rencontre avec le microbe, la défense est immédiate et forte" },
            ],
            explanation: "Le vaccin entraîne le corps sans le rendre gravement malade. Grâce à la mémoire immunitaire, il se défend vite le jour où il rencontre le vrai microbe.",
          },
        },
        {
          title: "Défi 06 : ce que contient le vaccin",
          type: "qcm",
          instructions: "Identifier ce que contient un vaccin.",
          payload: {
            question: "Que contient un vaccin ?",
            choices: [
              { id: "antigene", label: "Un antigène : un microbe tué ou atténué, ou un fragment de microbe" },
              { id: "anticorps", label: "Des anticorps tout prêts fabriqués par une autre personne" },
              { id: "antibiotique", label: "Un antibiotique qui tue tous les microbes" },
            ],
            correctChoiceIds: ["antigene"],
            explanation: "Le vaccin apporte un antigène. C’est ton propre corps qui fabrique ensuite les anticorps et garde la mémoire du microbe.",
          },
        },
        {
          title: "Défi 07 : les arguments de Lisa",
          type: "qcm",
          instructions: "Repérer les deux arguments de Lisa pour refuser le vaccin.",
          payload: {
            question: "Lisa dit : « Je ne suis jamais malade, et la grippe, ce n’est pas grave. » Quels sont ses deux arguments ? Plusieurs réponses sont possibles.",
            choices: [
              { id: "jamais", label: "Elle n’est jamais malade" },
              { id: "pas-grave", label: "La grippe ne serait pas grave" },
              { id: "peur", label: "Elle a peur des piqûres" },
              { id: "prix", label: "Le vaccin coûte trop cher" },
            ],
            correctChoiceIds: ["jamais", "pas-grave"],
            explanation: "Lisa avance deux arguments : elle n’est jamais malade, et la grippe ne serait pas grave. Elle ne parle ni de piqûre ni de prix.",
          },
        },
        {
          title: "Défi 08 : répondre à Lisa",
          type: "qcm",
          instructions: "Justifier pourquoi la vaccination de Lisa protège aussi les résidents.",
          payload: {
            question: "Quelle réponse à Lisa est la mieux argumentée ?",
            choices: [
              { id: "deux", label: "Même sans être malade, tu peux transmettre le virus ; vaccinée, tu le transmets moins aux résidents, pour qui la grippe peut être grave" },
              { id: "obligatoire", label: "Tu dois le faire parce que c’est obligatoire pour la grippe" },
              { id: "toi", label: "Le vaccin ne sert qu’à te protéger toi" },
            ],
            correctChoiceIds: ["deux"],
            explanation: "La vaccination protège Lisa et protège les résidents fragiles. Attention : contre la grippe, elle est fortement recommandée, pas obligatoire.",
          },
        },
        {
          title: "Défi 09 : le vaccin obligatoire",
          type: "qcm",
          instructions: "Nommer le vaccin obligatoire pour les professionnels exposés au sang.",
          payload: {
            question: "Quel vaccin est obligatoire pour les professionnels exposés au sang et aux liquides biologiques ?",
            choices: [
              { id: "hepatite", label: "Le vaccin contre l’hépatite B" },
              { id: "grippe", label: "Le vaccin contre la grippe" },
              { id: "gastro", label: "Le vaccin contre la gastro-entérite" },
            ],
            correctChoiceIds: ["hepatite"],
            explanation: "La vaccination contre l’hépatite B est obligatoire pour les professionnels exposés. Celle contre la grippe est fortement recommandée chaque année.",
          },
        },
        {
          title: "Jeu : protection individuelle ou collective",
          type: "sorting",
          instructions: "Classer chaque effet de la vaccination dans la bonne colonne.",
          payload: {
            prompt: "La vaccination protège la personne vaccinée et le groupe. Classe chaque effet.",
            categories: [
              { id: "individuelle", label: "Protection individuelle" },
              { id: "collective", label: "Protection collective" },
            ],
            items: [
              { id: "anticorps", label: "Lisa fabrique ses propres anticorps", categoryId: "individuelle" },
              { id: "defense", label: "Le corps de Lisa se défend vite contre le virus", categoryId: "individuelle" },
              { id: "moins-malade", label: "Lisa risque moins de tomber malade cet hiver", categoryId: "individuelle" },
              { id: "circule", label: "Le virus circule moins dans l’EHPAD", categoryId: "collective" },
              { id: "residents", label: "Les résidents fragiles sont moins exposés", categoryId: "collective" },
              { id: "couverture", label: "Plus la couverture vaccinale est élevée, moins il y a de malades", categoryId: "collective" },
            ],
            explanation: "La protection individuelle concerne la personne vaccinée. La protection collective concerne tout le groupe : moins de personnes malades, moins de circulation du virus.",
          },
        },
        {
          title: "Jeu : obligatoire ou recommandé",
          type: "sorting",
          instructions: "Classer chaque vaccination du personnel d’EHPAD selon son statut.",
          payload: {
            prompt: "Pour le personnel des Glycines, classe chaque phrase.",
            categories: [
              { id: "obligatoire", label: "Vaccin obligatoire" },
              { id: "recommande", label: "Vaccin fortement recommandé" },
            ],
            items: [
              { id: "hepb", label: "Le vaccin contre l’hépatite B, pour les professionnels exposés au sang", categoryId: "obligatoire" },
              { id: "hepb-loi", label: "Un vaccin imposé par la loi pour exercer un poste exposé", categoryId: "obligatoire" },
              { id: "grippe", label: "Le vaccin contre la grippe, chaque année", categoryId: "recommande" },
              { id: "campagne", label: "Le vaccin proposé par la campagne de décembre de l’infirmière coordinatrice", categoryId: "recommande" },
            ],
            explanation: "L’hépatite B se transmet par le sang : sa vaccination est obligatoire pour les professionnels exposés. La grippe est recommandée chaque année pour protéger les personnes fragiles.",
          },
        },
        {
          title: "Jeu : les mots de la vaccination",
          type: "matching",
          instructions: "Identifier le sens exact de chaque mot de la séance.",
          payload: {
            prompt: "Relie chaque mot à sa définition.",
            pairs: [
              { id: "micro", left: "Micro-organisme", right: "Être vivant microscopique : bactérie, virus, champignon" },
              { id: "attenuee", left: "Virulence atténuée", right: "Microbe affaibli : il ne rend plus gravement malade" },
              { id: "antigene", left: "Antigène", right: "Élément reconnu comme étranger, qui déclenche la fabrication d’anticorps" },
              { id: "anticorps", left: "Anticorps", right: "Substance de défense fabriquée contre un microbe précis" },
              { id: "memoire", left: "Mémoire immunitaire", right: "Capacité du corps à se souvenir d’un microbe pour se défendre plus vite" },
              { id: "couverture", left: "Couverture vaccinale", right: "Pourcentage de personnes vaccinées dans une population" },
            ],
            explanation: "Antigène et anticorps se confondent souvent : l’antigène vient du microbe, l’anticorps est fabriqué par ton corps.",
          },
        },
        {
          title: "Vrai ou faux : le contenu du vaccin",
          type: "true_false",
          instructions: "Indiquer si l’affirmation correspond au principe de la vaccination.",
          payload: {
            statement: "Un vaccin contient un antigène.",
            correctAnswer: true,
            explanation: "Vrai : un microbe tué ou atténué, ou un fragment de microbe. Le corps y répond en fabriquant des anticorps.",
          },
        },
        {
          title: "Vrai ou faux : seulement pour soi",
          type: "true_false",
          instructions: "Expliquer pourquoi la vaccination protège aussi les autres.",
          payload: {
            statement: "La vaccination protège seulement la personne vaccinée.",
            correctAnswer: false,
            explanation: "Faux : une personne vaccinée transmet moins le microbe. Plus la couverture vaccinale est élevée, moins le microbe circule : c’est la protection collective.",
          },
        },
        {
          title: "Vrai ou faux : la grippe des résidents",
          type: "true_false",
          instructions: "Justifier la réponse à partir de la fragilité des résidents.",
          payload: {
            statement: "La grippe est sans danger pour une personne âgée.",
            correctAnswer: false,
            explanation: "Faux : les résidents âgés ont des défenses affaiblies. La grippe peut être grave pour eux.",
          },
        },
        {
          title: "Vrai ou faux : l’hépatite B",
          type: "true_false",
          instructions: "Préciser si cette vaccination est bien obligatoire.",
          payload: {
            statement: "La vaccination contre l’hépatite B est obligatoire pour les professionnels exposés au sang et aux liquides biologiques.",
            correctAnswer: true,
            explanation: "Vrai : elle protège du risque de contamination par le sang, présent dans les soins.",
          },
        },
      ],
    },
  ],
};
