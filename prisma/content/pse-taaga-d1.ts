import type { InitialLearningSequence } from "./catalog-types";

// Séquence PSE de T AAGA — module D1 « L’assurance » du programme de PSE en
// CAP.
// Traçabilité complète des sources : docs/mapping-pedagogique-t-aaga-seq3-6.md
//
// Contenu repris des séances 3 et 4 de la séquence 6 de l’enseignante
// (CAP/CAP AAGA - PSE/Sequences/Sequence_6). Les huit verbes de consigne
// (Identifier, Repérer, Indiquer, Classer, Définir, Préciser, Expliquer,
// Justifier) font l’objet d’une activité de décodage placée en tout début de
// séquence.
//
// Les corrections de l’enseignante sont reprises : la responsabilité civile vie
// privée n’est pas obligatoire par la loi ; les délais de déclaration sont des
// minimums légaux (Code des assurances, art. L113-2).
export const pseTAagaD1Sequence: InitialLearningSequence = {
  title: "D1. L’assurance",
  description:
    "Tu vas comprendre comment fonctionne une assurance, lesquelles sont obligatoires pour ton studio et ton scooter, et quoi faire en cas de pépin.",
  lessons: [
    {
      title: "Expliquer le principe de l’assurance",
      description:
        "Tu vas apprendre à décoder un contrat d’assurance et à distinguer une assurance obligatoire d’une assurance facultative.",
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
              { id: "classer", left: "Classer", right: "Ranger des éléments dans l’ordre ou la manière indiquée" },
              { id: "definir", left: "Définir", right: "Donner le sens précis d’un mot, avec un exemple si besoin" },
              { id: "preciser", left: "Préciser", right: "Rendre clair ou exprimer de façon plus exacte" },
              { id: "expliquer", left: "Expliquer", right: "Rendre clair et compréhensible un phénomène" },
              { id: "justifier", left: "Justifier", right: "Trouver dans ses connaissances ou les documents la preuve d’une affirmation" },
            ],
            explanation: "Ces huit verbes reviennent dans toute la séquence. Repérer le verbe avant de répondre permet de savoir ce qui est vraiment attendu.",
          },
        },
        {
          title: "À retenir : payer ensemble pour être protégé",
          type: "content",
          instructions: "Repérer les quatre parties d’un contrat d’assurance présentées dans la fiche.",
          payload: {
            body: "Studio trouvé près des Glycines ! L’agence demande une attestation d’assurance habitation avant de remettre les clés. Et le scooter devra aussi être assuré. Noa montre son contrat : garanties, franchise, exclusions… il faut tout décoder.\n\nLe risque est un événement qui peut arriver : incendie, dégât des eaux, vol, accident. Le sinistre est la réalisation de ce risque.\n\nL’assurance repose sur la mutualisation : tous les assurés paient une cotisation, et l’argent mis en commun sert à indemniser ceux qui subissent un sinistre. C’est un fonctionnement solidaire. Exemple : 10 000 locataires paient chacun 144 € par an ; l’assureur collecte 1 440 000 €. Dans l’année, les sinistres de quelques assurés lui coûtent 480 000 €. Les cotisations de tous paient les sinistres de quelques-uns.\n\nUn contrat d’assurance précise :\n• les garanties : les risques couverts ;\n• la cotisation : ce que l’assuré paie ;\n• la franchise : la somme qui reste à la charge de l’assuré lors d’un sinistre indemnisé ;\n• les clauses d’exclusion : les situations que le contrat ne couvre pas.\nL’indemnisation est la somme versée par l’assureur, franchise déduite.\n\nLe contrat de Noa : assurance multirisque habitation, locataire. Cotisation de 144 € par an, soit 12 € par mois. Garanties : incendie, dégât des eaux, vol avec effraction, responsabilité civile vie privée, bris de glace. Franchise : 150 € par sinistre. Exclusions : vol sans effraction, dommages causés volontairement, dégâts survenus fenêtres laissées ouvertes en l’absence de l’assuré, objets de valeur au-delà de 1 500 €.\n\nLa responsabilité civile est l’obligation de réparer les dommages que l’on cause aux autres.\n\nCe que dit la loi :\n• le locataire doit s’assurer contre les risques dont il répond en tant que locataire : c’est obligatoire ;\n• tout véhicule à moteur, scooter compris, doit être assuré au minimum en responsabilité civile : c’est obligatoire ;\n• la responsabilité civile vie privée n’est pas imposée par la loi, mais elle est conseillée et souvent incluse dans l’assurance habitation.\n\nLes autres assurances sont facultatives : je les choisis selon mes besoins et mon budget. Avant de signer, je lis les garanties et les exclusions : ce sont elles qui décident de l’indemnisation.",
          },
        },
        {
          title: "Défi 01 : d’où vient l’argent",
          type: "qcm",
          instructions: "Expliquer d’où vient l’argent qui indemnise un assuré.",
          payload: {
            question: "Noa paie 12 € par mois. Pourtant, si son studio brûle, l’assureur peut lui verser des milliers d’euros. D’où vient cet argent ?",
            choices: [
              { id: "mutualisation", label: "Des cotisations de tous les assurés, mises en commun" },
              { id: "etat", label: "De l’État, qui rembourse tous les sinistres" },
              { id: "noa", label: "Des cotisations de Noa seulement, mises de côté pendant des années" },
            ],
            correctChoiceIds: ["mutualisation"],
            explanation: "C’est la mutualisation : les cotisations de tous paient les sinistres de quelques-uns. Ce fonctionnement solidaire rend possible une indemnisation bien supérieure à ce que chacun paie.",
          },
        },
        {
          title: "Jeu : je décode le contrat de Noa",
          type: "sorting",
          instructions: "Classer chaque élément du contrat de Noa dans la bonne rubrique.",
          payload: {
            prompt: "Classe chaque élément du contrat d’assurance habitation de Noa.",
            categories: [
              { id: "garantie", label: "Garantie" },
              { id: "cotisation", label: "Cotisation" },
              { id: "franchise", label: "Franchise" },
              { id: "exclusion", label: "Exclusion" },
            ],
            items: [
              { id: "incendie", label: "Incendie", categoryId: "garantie" },
              { id: "degat", label: "Dégât des eaux", categoryId: "garantie" },
              { id: "vol-effraction", label: "Vol avec effraction", categoryId: "garantie" },
              { id: "rc", label: "Responsabilité civile vie privée", categoryId: "garantie" },
              { id: "144", label: "144 € par an", categoryId: "cotisation" },
              { id: "150", label: "150 € par sinistre, à la charge de l’assuré", categoryId: "franchise" },
              { id: "sans-effraction", label: "Vol sans effraction", categoryId: "exclusion" },
              { id: "fenetre", label: "Dégâts survenus fenêtres ouvertes en l’absence de l’assuré", categoryId: "exclusion" },
              { id: "volontaire", label: "Dommages causés volontairement", categoryId: "exclusion" },
            ],
            explanation: "Les garanties disent ce qui est couvert, les exclusions ce qui ne l’est pas. La franchise reste à la charge de l’assuré, même quand il est indemnisé.",
          },
        },
        {
          title: "Défi 02 : le dégât des eaux",
          type: "qcm",
          instructions: "Indiquer la somme que Noa reçoit pour ce sinistre.",
          payload: {
            question: "Une fuite abîme le parquet du studio : 900 € de dégâts. Le dégât des eaux est garanti, la franchise est de 150 €. Combien Noa reçoit-il ?",
            choices: [
              { id: "750", label: "750 €" },
              { id: "900", label: "900 €" },
              { id: "1050", label: "1 050 €" },
            ],
            correctChoiceIds: ["750"],
            explanation: "900 − 150 = 750 €. Les 150 € de franchise restent à la charge de Noa.",
          },
        },
        {
          title: "Défi 03 : la fenêtre ouverte",
          type: "qcm",
          instructions: "Justifier si Noa est indemnisé dans cette situation.",
          payload: {
            question: "Noa part travailler en laissant la fenêtre ouverte. Un voleur entre sans rien casser et prend sa console. Est-il indemnisé ?",
            choices: [
              { id: "non", label: "Non : le vol sans effraction et la fenêtre ouverte en son absence sont des exclusions du contrat" },
              { id: "oui", label: "Oui : le vol est toujours couvert" },
              { id: "moitie", label: "Oui, mais à moitié" },
            ],
            correctChoiceIds: ["non"],
            explanation: "Le contrat ne garantit que le vol avec effraction. Les clauses d’exclusion décident ici de l’absence d’indemnisation : il faut les lire avant de signer.",
          },
        },
        {
          title: "Jeu : obligatoire ou facultative",
          type: "sorting",
          instructions: "Classer chaque assurance selon qu’elle est obligatoire ou facultative pour Noa.",
          payload: {
            prompt: "Noa est locataire et conduit un scooter. Classe chaque assurance.",
            categories: [
              { id: "obligatoire", label: "Obligatoire" },
              { id: "facultative", label: "Facultative" },
            ],
            items: [
              { id: "locataire", label: "L’assurance du locataire pour son studio", categoryId: "obligatoire" },
              { id: "scooter", label: "L’assurance responsabilité civile du scooter", categoryId: "obligatoire" },
              { id: "rc-vie", label: "La responsabilité civile vie privée", categoryId: "facultative" },
              { id: "ecran", label: "L’assurance casse écran du téléphone", categoryId: "facultative" },
              { id: "voyage", label: "L’assurance annulation de voyage", categoryId: "facultative" },
            ],
            explanation: "La loi impose l’assurance du locataire et la responsabilité civile de tout véhicule à moteur. La responsabilité civile vie privée est conseillée, souvent incluse dans l’assurance habitation, mais pas imposée par la loi.",
          },
        },
        {
          title: "Défi 04 : pourquoi l’agence demande une attestation",
          type: "qcm",
          instructions: "Justifier pourquoi l’agence refuse de remettre les clés sans attestation d’assurance.",
          payload: {
            question: "L’agence ne remet les clés du studio qu’avec une attestation d’assurance habitation. Pourquoi ?",
            choices: [
              { id: "loi", label: "La loi oblige le locataire à s’assurer contre les risques dont il répond" },
              { id: "agence", label: "C’est une habitude de l’agence, sans aucune règle" },
              { id: "banque", label: "Parce que la banque de Noa le demande" },
            ],
            correctChoiceIds: ["loi"],
            explanation: "L’assurance du locataire est obligatoire, d’après la loi du 6 juillet 1989. Elle couvre notamment les dégâts qu’il pourrait causer au logement ou aux voisins.",
          },
        },
        {
          title: "Jeu : les mots de l’assurance",
          type: "matching",
          instructions: "Définir chaque mot de l’assurance en le reliant à son sens.",
          payload: {
            prompt: "Relie chaque mot à sa définition.",
            pairs: [
              { id: "sinistre", left: "Sinistre", right: "Réalisation du risque couvert : incendie, vol, accident" },
              { id: "mutualisation", left: "Mutualisation", right: "Les cotisations de tous indemnisent ceux qui subissent un sinistre" },
              { id: "garantie", left: "Garantie", right: "Risque couvert par le contrat" },
              { id: "franchise", left: "Franchise", right: "Somme qui reste à la charge de l’assuré" },
              { id: "exclusion", left: "Clause d’exclusion", right: "Situation que le contrat ne couvre pas" },
              { id: "rc", left: "Responsabilité civile", right: "Obligation de réparer les dommages causés aux autres" },
            ],
            explanation: "Garantie et exclusion fonctionnent ensemble : l’une dit ce qui est couvert, l’autre ce qui ne l’est pas.",
          },
        },
        {
          title: "Vrai ou faux : jamais eu de sinistre",
          type: "true_false",
          instructions: "Justifier la réponse en deux arguments : la loi et la mutualisation.",
          payload: {
            statement: "Un ami dit : « L’assurance habitation, c’est de l’argent jeté par les fenêtres, je n’ai jamais eu de sinistre. » Il a raison.",
            correctAnswer: false,
            explanation: "Faux : elle est obligatoire pour tout locataire. Et grâce à la mutualisation, pour 12 € par mois, un sinistre impayable seul, comme un incendie, est indemnisé.",
          },
        },
        {
          title: "Vrai ou faux : la responsabilité civile vie privée",
          type: "true_false",
          instructions: "Préciser si cette assurance est imposée par la loi.",
          payload: {
            statement: "La responsabilité civile vie privée est obligatoire d’après la loi.",
            correctAnswer: false,
            explanation: "Faux : elle n’est pas imposée par la loi, mais elle est conseillée et souvent incluse dans l’assurance habitation.",
          },
        },
        {
          title: "Vrai ou faux : le scooter assuré",
          type: "true_false",
          instructions: "Indiquer si cette obligation est exacte.",
          payload: {
            statement: "Un scooter doit être assuré au minimum en responsabilité civile.",
            correctAnswer: true,
            explanation: "Vrai : tout véhicule à moteur, scooter compris, doit être assuré au minimum en responsabilité civile.",
          },
        },
        {
          title: "Vrai ou faux : la franchise",
          type: "true_false",
          instructions: "Expliquer ce que devient la franchise lors d’un sinistre indemnisé.",
          payload: {
            statement: "La franchise est une somme qui reste à la charge de l’assuré, même quand le sinistre est indemnisé.",
            correctAnswer: true,
            explanation: "Vrai : pour un sinistre de 900 € avec une franchise de 150 €, l’assuré reçoit 750 €.",
          },
        },
      ],
    },
    {
      title: "Repérer les démarches en cas de sinistre",
      description:
        "Tu vas apprendre quoi faire après un accrochage ou un vol, et dans quels délais prévenir ton assureur.",
      activities: [
        {
          title: "À retenir : en cas de pépin",
          type: "content",
          instructions: "Repérer les démarches et les délais à respecter après un sinistre présentés dans la fiche.",
          payload: {
            body: "En sortant du parking des Glycines, un automobiliste accroche le scooter de Noa. Le rétroviseur est cassé et le carénage rayé. L’automobiliste s’excuse : « On arrange ça entre nous, sans paperasse ? » et sort 50 € de sa poche. Le devis de réparation s’élève à 380 €.\n\nPas d’arrangement en liquide : sans constat, je n’ai ni preuve ni recours.\n\nLes démarches, dans l’ordre :\n1. je sécurise les lieux et les personnes ;\n2. je remplis et je signe un constat amiable sur place ;\n3. je rassemble des preuves : photos, coordonnées des témoins ;\n4. je déclare le sinistre à mon assureur ;\n5. j’attends son accord avant de faire réparer.\n\nLe constat amiable est un formulaire rempli et signé par les deux conducteurs, sur papier ou sur l’application e-constat. Il décrit les faits pour les assureurs : date, lieu, blessés, témoins, véhicules, croquis, circonstances (17 cases à cocher), signatures. Une fois signé, on ne le modifie plus.\n\nLa déclaration de sinistre est l’information écrite envoyée à l’assureur, avec les pièces justificatives : numéro de contrat, faits datés, dégâts, photos, constat.\n\nLes délais de déclaration :\n• accident, dégât des eaux, incendie : 5 jours ouvrés au minimum ;\n• vol : 2 jours ouvrés, avec un dépôt de plainte à la police ou à la gendarmerie.\nUn jour ouvré est un jour normalement travaillé, en général du lundi au vendredi, hors jours fériés. Certains contrats prévoient des délais plus longs.\n\nUne déclaration hors délai peut entraîner un refus d’indemnisation, si l’assureur prouve que le retard lui a causé un préjudice. Une déclaration incomplète retarde l’indemnisation.",
          },
        },
        {
          title: "Défi 05 : on arrange ça entre nous",
          type: "qcm",
          instructions: "Identifier le risque d’un arrangement en liquide après l’accrochage.",
          payload: {
            question: "L’automobiliste propose 50 € en liquide, sans constat. Le devis s’élève à 380 €. Quel est le risque pour Noa ?",
            choices: [
              { id: "recours", label: "Il n’a ni preuve ni recours : il paiera lui-même les 330 € qui manquent" },
              { id: "aucun", label: "Aucun risque : 50 €, c’est gagné" },
              { id: "amende", label: "Il risque une amende pour avoir accepté de l’argent" },
            ],
            correctChoiceIds: ["recours"],
            explanation: "Sans constat, rien ne prouve ce qui s’est passé. Noa perd tout recours auprès de l’assureur de l’automobiliste pour 330 € de réparations restantes.",
          },
        },
        {
          title: "Jeu : les démarches dans l’ordre",
          type: "matching",
          instructions: "Classer les démarches après un accident dans l’ordre.",
          payload: {
            prompt: "Relie chaque étape à la démarche qui lui correspond.",
            pairs: [
              { id: "e1", left: "Étape 1", right: "Sécuriser les lieux et les personnes" },
              { id: "e2", left: "Étape 2", right: "Remplir et signer le constat amiable sur place" },
              { id: "e3", left: "Étape 3", right: "Rassembler les preuves : photos, témoins" },
              { id: "e4", left: "Étape 4", right: "Déclarer le sinistre à l’assureur" },
              { id: "e5", left: "Étape 5", right: "Attendre l’accord de l’assureur avant de réparer" },
            ],
            explanation: "La sécurité passe toujours en premier. Le constat se remplit sur place, avant que chacun reparte.",
          },
        },
        {
          title: "Jeu : ce qu’on écrit sur le constat",
          type: "sorting",
          instructions: "Repérer les informations à reporter sur le constat amiable.",
          payload: {
            prompt: "Classe chaque information : à reporter sur le constat amiable, ou inutile.",
            categories: [
              { id: "constat", label: "À reporter sur le constat" },
              { id: "inutile", label: "Inutile sur le constat" },
            ],
            items: [
              { id: "date", label: "La date et l’heure de l’accrochage", categoryId: "constat" },
              { id: "lieu", label: "Le lieu : sortie du parking des Glycines", categoryId: "constat" },
              { id: "blesses", label: "Pas de blessé", categoryId: "constat" },
              { id: "temoin", label: "Les coordonnées d’un témoin", categoryId: "constat" },
              { id: "reculait", label: "La case « reculait » cochée pour la voiture", categoryId: "constat" },
              { id: "croquis", label: "Le croquis de la scène", categoryId: "constat" },
              { id: "colere", label: "Ce que Noa pense de la conduite de l’automobiliste", categoryId: "inutile" },
              { id: "salaire", label: "Le salaire de Noa", categoryId: "inutile" },
            ],
            explanation: "Le constat décrit les faits pour les assureurs. Les opinions et les informations personnelles sans lien avec l’accident n’y ont pas leur place.",
          },
        },
        {
          title: "Défi 06 : le délai pour un accident",
          type: "qcm",
          instructions: "Indiquer le délai pour déclarer l’accrochage du scooter.",
          payload: {
            question: "Dans quel délai Noa doit-il déclarer l’accrochage de son scooter à son assureur ?",
            choices: [
              { id: "5", label: "5 jours ouvrés au minimum" },
              { id: "2", label: "2 jours ouvrés" },
              { id: "30", label: "30 jours" },
            ],
            correctChoiceIds: ["5"],
            explanation: "Pour un accident, un dégât des eaux ou un incendie, le délai minimum est de 5 jours ouvrés. Pour un vol, il est de 2 jours ouvrés.",
          },
        },
        {
          title: "Défi 07 : le scooter volé",
          type: "qcm",
          instructions: "Identifier les deux démarches à faire tout de suite après le vol.",
          payload: {
            question: "Le scooter de Noa est volé dans la nuit de mardi à mercredi. Il pense s’en occuper « le week-end prochain ». Que doit-il faire tout de suite ? Plusieurs réponses sont possibles.",
            choices: [
              { id: "plainte", label: "Déposer plainte à la police ou à la gendarmerie" },
              { id: "declarer", label: "Déclarer le vol à l’assureur dans les 2 jours ouvrés" },
              { id: "attendre", label: "Attendre le week-end pour avoir le temps" },
              { id: "racheter", label: "Racheter un scooter avant de prévenir l’assureur" },
            ],
            correctChoiceIds: ["plainte", "declarer"],
            explanation: "Pour un vol, il faut porter plainte et déclarer le vol dans les 2 jours ouvrés, donc avant le week-end. En attendant, il risque un refus d’indemnisation.",
          },
        },
        {
          title: "Défi 08 : le vol de Lisa",
          type: "qcm",
          instructions: "Préciser le dernier jour pour déclarer le vol du scooter de Lisa.",
          payload: {
            question: "Lisa découvre le vol de son scooter jeudi à 6 h. Elle a 2 jours ouvrés pour le déclarer. Quel est le dernier jour ?",
            choices: [
              { id: "vendredi", label: "Vendredi" },
              { id: "lundi", label: "Lundi suivant" },
              { id: "dimanche", label: "Dimanche" },
            ],
            correctChoiceIds: ["vendredi"],
            explanation: "Jeudi est le premier jour ouvré, vendredi le second : elle doit avoir porté plainte et déclaré le vol au plus tard vendredi. Le samedi et le dimanche ne sont pas des jours ouvrés.",
          },
        },
        {
          title: "Jeu : le délai de chaque sinistre",
          type: "sorting",
          instructions: "Classer chaque sinistre selon son délai de déclaration.",
          payload: {
            prompt: "Classe chaque sinistre selon le délai minimum pour le déclarer à l’assureur.",
            categories: [
              { id: "cinq", label: "5 jours ouvrés" },
              { id: "deux", label: "2 jours ouvrés, avec dépôt de plainte" },
            ],
            items: [
              { id: "accident", label: "Un accrochage en scooter", categoryId: "cinq" },
              { id: "eaux", label: "Une fuite d’eau qui abîme le plafond du voisin", categoryId: "cinq" },
              { id: "incendie", label: "Un départ de feu dans la cuisine", categoryId: "cinq" },
              { id: "vol-scooter", label: "Le vol du scooter devant l’immeuble", categoryId: "deux" },
              { id: "cambriolage", label: "Un cambriolage du studio, porte forcée", categoryId: "deux" },
            ],
            explanation: "Le vol demande d’aller plus vite, et toujours avec un dépôt de plainte. Les autres sinistres se déclarent dans les 5 jours ouvrés.",
          },
        },
        {
          title: "Jeu : les mots du sinistre",
          type: "matching",
          instructions: "Définir chaque mot de la séance en le reliant à son sens.",
          payload: {
            prompt: "Relie chaque mot à sa définition.",
            pairs: [
              { id: "constat", left: "Constat amiable", right: "Formulaire signé par les deux conducteurs, qui décrit les faits" },
              { id: "declaration", left: "Déclaration de sinistre", right: "Information écrite envoyée à l’assureur, avec les justificatifs" },
              { id: "ouvre", left: "Jour ouvré", right: "Jour normalement travaillé, en général du lundi au vendredi" },
              { id: "indemnisation", left: "Indemnisation", right: "Somme versée par l’assureur, franchise déduite" },
              { id: "plainte", left: "Dépôt de plainte", right: "Démarche à la police ou à la gendarmerie, obligatoire en cas de vol" },
            ],
            explanation: "Connaître ces mots permet de lire un contrat ou une procédure et d’agir dans les délais.",
          },
        },
        {
          title: "Vrai ou faux : le constat modifié",
          type: "true_false",
          instructions: "Indiquer si l’on peut modifier un constat après l’avoir signé.",
          payload: {
            statement: "Une fois signé par les deux conducteurs, le constat amiable ne se modifie plus.",
            correctAnswer: true,
            explanation: "Vrai : c’est pourquoi on le relit attentivement avant de signer.",
          },
        },
        {
          title: "Vrai ou faux : déclarer trop tard",
          type: "true_false",
          instructions: "Justifier la réponse à partir des règles de déclaration.",
          payload: {
            statement: "Je peux déclarer un sinistre quand je veux, l’assureur me remboursera toujours.",
            correctAnswer: false,
            explanation: "Faux : hors délai, l’assureur peut refuser d’indemniser s’il prouve que le retard lui a causé un préjudice.",
          },
        },
        {
          title: "Vrai ou faux : la plainte pour un vol",
          type: "true_false",
          instructions: "Expliquer pourquoi le dépôt de plainte est nécessaire en cas de vol.",
          payload: {
            statement: "En cas de vol, il faut déposer plainte à la police ou à la gendarmerie.",
            correctAnswer: true,
            explanation: "Vrai : le dépôt de plainte prouve le vol. L’assureur le demande avec la déclaration, dans les 2 jours ouvrés.",
          },
        },
        {
          title: "Vrai ou faux : le samedi ouvré",
          type: "true_false",
          instructions: "Préciser ce qu’est un jour ouvré.",
          payload: {
            statement: "Le samedi et le dimanche comptent comme des jours ouvrés.",
            correctAnswer: false,
            explanation: "Faux : un jour ouvré est un jour normalement travaillé, en général du lundi au vendredi, hors jours fériés. Le contrat peut le préciser.",
          },
        },
      ],
    },
  ],
};
