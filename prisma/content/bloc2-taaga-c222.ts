import type { InitialLearningSequence } from "./catalog-types";

// Séquence Bloc 2 de T AAGA — compétence C2.2.2 « Contribuer à la
// personnalisation de l’espace privé » du référentiel du CAP AAGA (arrêté du
// 6 février 2023, bloc n°2), avec en appui CT4.2 (projet de vie).
// Traçabilité complète des sources : docs/mapping-pedagogique-t-aaga-bloc2-s2-s6.md
//
// Contenu repris de la séance 4 de la séquence 2, de la séance 2 de la
// séquence 3, des séances 7 et 8 de la séquence 5 et des séances 2 à 4 de la
// séquence 6 de l’enseignante (CAP/CAP AAGA - Bloc 2/Sequences). Les huit verbes
// de consigne (Identifier, Repérer, Classer, Indiquer, Comparer, Formuler,
// Expliquer, Justifier) font l’objet d’une activité de décodage en début de
// séquence.
export const bloc2TAagaC222Sequence: InitialLearningSequence = {
  title: "C2.2.2. Personnaliser l’espace privé et garder le lien",
  description:
    "Tu vas apprendre à aménager avec Mme Rose, M. Karim et Mme Denise une chambre qui leur ressemble, accessible et sûre, et à les aider à garder le lien avec leurs proches.",
  lessons: [
    {
      title: "Construire la personnalisation avec la personne et sa famille",
      description:
        "Tu vas apprendre à écouter la personne et sa famille, puis à proposer un aménagement qui respecte d’abord le choix du résident.",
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
              { id: "comparer", left: "Comparer", right: "Présenter les points communs et les différences" },
              { id: "formuler", left: "Formuler", right: "Rédiger ou exprimer la réponse dans le contexte" },
              { id: "expliquer", left: "Expliquer", right: "Rendre clair et compréhensible un phénomène" },
              { id: "justifier", left: "Justifier", right: "Trouver les éléments qui montrent qu’une affirmation est vraie" },
            ],
            explanation:
              "Repérer le verbe avant de répondre permet de savoir ce qui est réellement attendu, à l’écrit comme à l’oral.",
          },
        },
        {
          title: "À retenir : la personne au centre",
          type: "content",
          instructions: "Repérer la place de la personne et de sa famille dans la personnalisation.",
          payload: {
            body: "Le projet de vie est construit avec la personne et il évolue. Ses étapes : recueillir, analyser avec l’équipe, fixer des objectifs avec la personne, mettre en place, observer, évaluer et ajuster.\n\nLa personne reste au centre des choix qui la concernent. Elle participe aux décisions selon ses capacités et son accord.\n\nLa famille apporte des informations, des souhaits, et peut signaler un risque, mais elle ne décide pas à la place de la personne.\n\nLa personnalisation adapte l’espace aux choix, aux goûts, aux besoins, aux capacités et au confort de la personne, tout en respectant la sécurité et le contexte de l’établissement.\n\nUne chambre privée reste dans un établissement. Je ne confonds pas mon goût et celui de la personne. Je propose au lieu d’imposer, et toute suppression d’objet est discutée avec elle.",
          },
        },
        {
          title: "Jeu : la parole de Mme Rose et celle de sa fille",
          type: "sorting",
          instructions: "Classer chaque souhait selon la personne qui l’exprime.",
          payload: {
            prompt: "La fille de Mme Rose apporte des cadres, des plantes et des boîtes de consommables. Range chaque souhait.",
            categories: [
              { id: "rose", label: "Souhait de Mme Rose" },
              { id: "fille", label: "Souhait de sa fille" },
            ],
            items: [
              { id: "carnet", label: "Garder son vieux carnet d’adresses", categoryId: "rose" },
              { id: "patio", label: "Voir le patio depuis son fauteuil", categoryId: "rose" },
              { id: "soeur", label: "Appeler sa sœur le mercredi", categoryId: "rose" },
              { id: "retirer", label: "Retirer le vieux carnet d’adresses", categoryId: "fille" },
              { id: "tele", label: "Installer la télévision face au lit", categoryId: "fille" },
            ],
            explanation:
              "Séparer les deux paroles permet de voir les points communs et ce qu’il faut discuter. La parole de Mme Rose reste première.",
          },
        },
        {
          title: "Jeu : les étapes du projet de vie",
          type: "sorting",
          instructions: "Classer les étapes du projet de vie dans l’ordre.",
          payload: {
            prompt: "Range chaque étape du projet de vie de Mme Rose dans le bon temps.",
            categories: [
              { id: "construire", label: "1. Construire" },
              { id: "agir", label: "2. Mettre en place" },
              { id: "suivre", label: "3. Suivre" },
            ],
            items: [
              { id: "recueillir", label: "Recueillir ses souhaits et ses habitudes", categoryId: "construire" },
              { id: "analyser", label: "Analyser avec l’équipe", categoryId: "construire" },
              { id: "objectifs", label: "Fixer des objectifs avec elle", categoryId: "construire" },
              { id: "mettre", label: "Mettre en place l’appel du mercredi", categoryId: "agir" },
              { id: "observer", label: "Observer comment elle vit ce changement", categoryId: "suivre" },
              { id: "ajuster", label: "Évaluer et ajuster si besoin", categoryId: "suivre" },
            ],
            explanation:
              "Le projet de vie n’est pas figé : il s’actualise. L’ancien « atelier jardin le vendredi » a été remplacé par ce que Mme Rose souhaite aujourd’hui.",
          },
        },
        {
          title: "Jeu : un compromis pour M. Karim",
          type: "matching",
          instructions: "Formuler une réponse qui respecte M. Karim et la sécurité.",
          payload: {
            prompt: "Relie chaque situation à la réponse de l’agent.",
            pairs: [
              { id: "cadres", left: "Sa fille veut ajouter plusieurs cadres, M. Karim veut une chambre dégagée", right: "Proposer qu’il choisisse lui-même quelques cadres, en gardant le passage libre" },
              { id: "denise", left: "La fille de Mme Denise veut retirer son fauteuil", right: "Vérifier l’encombrement et l’état du fauteuil avant toute décision" },
              { id: "tri", left: "La famille veut trier les affaires pendant que la personne dort", right: "Attendre la personne : on ne trie pas sans son accord" },
            ],
            explanation:
              "On écoute la famille sans effacer le choix de la personne. Un risque se vérifie, il ne justifie pas un refus automatique.",
          },
        },
        {
          title: "Quiz : qui décide de la chambre",
          type: "qcm",
          instructions: "Identifier qui décide en priorité des objets placés dans la chambre.",
          payload: {
            question: "Qui décide en priorité des objets placés dans la chambre de Mme Rose ?",
            choices: [
              { id: "rose", label: "Mme Rose, selon ses capacités et les contraintes de sécurité" },
              { id: "fille", label: "Sa fille, car elle apporte les objets" },
              { id: "agent", label: "L’agent, car il connaît les règles" },
            ],
            correctChoiceIds: ["rose"],
            explanation: "La personne reste au centre. La famille est écoutée, l’agent vérifie la sécurité et propose.",
          },
        },
        {
          title: "Quiz : retirer le carnet",
          type: "qcm",
          instructions: "Justifier la réponse face à la demande de la fille de Mme Rose.",
          payload: {
            question: "La fille de Mme Rose veut retirer son vieux carnet d’adresses. Peut-elle le faire seule ?",
            choices: [
              { id: "non", label: "Non : le choix et l’accord de Mme Rose doivent être recherchés et respectés" },
              { id: "oui", label: "Oui : c’est sa fille, elle sait ce qui est bon pour elle" },
              { id: "agent", label: "Oui, si l’agent l’aide à le faire discrètement" },
            ],
            correctChoiceIds: ["non"],
            explanation: "Le carnet est un effet personnel de Mme Rose. Il relève de sa vie privée.",
          },
        },
        {
          title: "Quiz : comparer deux aménagements",
          type: "qcm",
          instructions: "Comparer deux aménagements de la chambre de Mme Denise.",
          payload: {
            question: "Deux plans sont proposés pour la chambre de Mme Denise. Lequel est acceptable ?",
            choices: [
              { id: "a", label: "Plan A : souvenirs visibles, objets fréquents accessibles, chemin lit-porte-toilettes dégagé" },
              { id: "b", label: "Plan B : chambre vidée de ses souvenirs pour limiter tout risque" },
              { id: "c", label: "Plan C : tous ses objets posés au sol près du lit" },
            ],
            correctChoiceIds: ["a"],
            explanation: "Plusieurs plans peuvent être bons s’ils respectent souhaits, capacités, confort et sécurité. On sécurise sans vider la chambre de son histoire.",
          },
        },
        {
          title: "Vrai ou faux : mon goût et le sien",
          type: "true_false",
          instructions: "Expliquer pourquoi l’agent ne choisit pas selon ses propres goûts.",
          payload: {
            statement: "L’agent peut décorer la chambre selon ce qu’il trouve joli.",
            correctAnswer: false,
            explanation: "Faux : je ne confonds pas mon goût et celui de la personne. Je propose, elle choisit.",
          },
        },
        {
          title: "Vrai ou faux : la famille signale un risque",
          type: "true_false",
          instructions: "Indiquer le rôle de la famille dans la personnalisation.",
          payload: {
            statement: "La famille peut apporter des informations et signaler un risque.",
            correctAnswer: true,
            explanation: "Vrai : ses informations sont utiles. Mais elle ne décide pas à la place de la personne.",
          },
        },
        {
          title: "Vrai ou faux : le projet de vie évolue",
          type: "true_false",
          instructions: "Justifier pourquoi le projet de vie est actualisé.",
          payload: {
            statement: "Une fois écrit, le projet de vie ne change plus.",
            correctAnswer: false,
            explanation: "Faux : il évolue avec la personne. On observe, on évalue et on ajuste ses objectifs.",
          },
        },
      ],
    },
    {
      title: "Trier et ranger les affaires et les consommables",
      description:
        "Tu vas apprendre à trier les affaires avec la personne et à les ranger pour qu’elle les trouve et les attrape seule, sans danger.",
      activities: [
        {
          title: "À retenir : un rangement accessible et sûr",
          type: "content",
          instructions: "Repérer les règles d’un rangement adapté.",
          payload: {
            body: "Un effet personnel est un objet qui appartient à la personne et relève de sa vie privée. Un consommable est un produit utilisé puis renouvelé, comme des mouchoirs ou des produits d’hygiène.\n\nJe trie et je classe séparément les effets personnels et les consommables, avec l’accord et la participation de la personne. Je ne supprime jamais un effet personnel sans son accord.\n\nJe classe par usage et par fréquence. Les objets utilisés souvent sont placés entre la hauteur de la hanche et celle de l’épaule. Les objets lourds sont rangés en bas. Les produits à risque sont rangés selon les règles de l’établissement.\n\nUn rangement adapté est accessible, stable, repérable et laisse le passage libre : pas de câble dans le passage, objets usuels à portée.\n\nJe justifie mes choix par les habitudes, les capacités et les souhaits de la personne.",
          },
        },
        {
          title: "Jeu : effet personnel ou consommable",
          type: "sorting",
          instructions: "Classer chaque élément de l’inventaire.",
          payload: {
            prompt: "Range chaque élément trouvé dans la chambre de Mme Rose.",
            categories: [
              { id: "effet", label: "Effet personnel" },
              { id: "consommable", label: "Consommable" },
            ],
            items: [
              { id: "photos", label: "Trois photos encadrées", categoryId: "effet" },
              { id: "carnet", label: "Carnet d’adresses", categoryId: "effet" },
              { id: "plaid", label: "Plaid", categoryId: "effet" },
              { id: "lunettes", label: "Lunettes", categoryId: "effet" },
              { id: "protections", label: "Protections emballées", categoryId: "consommable" },
              { id: "hygiene", label: "Produits d’hygiène", categoryId: "consommable" },
              { id: "mouchoirs", label: "Boîte de mouchoirs", categoryId: "consommable" },
            ],
            explanation:
              "Séparer les deux permet de les retrouver, de respecter l’hygiène et de protéger les objets de la personne.",
          },
        },
        {
          title: "Jeu : où ranger chaque objet",
          type: "sorting",
          instructions: "Classer chaque objet selon l’endroit où le ranger.",
          payload: {
            prompt: "Mme Denise a du mal à se baisser. Range chaque objet de son placard.",
            categories: [
              { id: "milieu", label: "Entre la hanche et l’épaule" },
              { id: "bas", label: "En bas" },
              { id: "regles", label: "Selon les règles de l’établissement" },
            ],
            items: [
              { id: "tisane", label: "Sa tisane et sa tasse, utilisées chaque soir", categoryId: "milieu" },
              { id: "couture", label: "Sa boîte de couture, utilisée souvent", categoryId: "milieu" },
              { id: "gilet", label: "Son gilet préféré", categoryId: "milieu" },
              { id: "album", label: "Un gros album photo lourd", categoryId: "bas" },
              { id: "ciseaux", label: "Des ciseaux", categoryId: "regles" },
              { id: "produits", label: "Des produits d’entretien", categoryId: "regles" },
            ],
            explanation:
              "Les objets fréquents à portée, les lourds en bas, les objets et produits à risque selon les règles vérifiées de la structure.",
          },
        },
        {
          title: "Jeu : justifier le rangement de M. Karim",
          type: "matching",
          instructions: "Justifier chaque choix de rangement.",
          payload: {
            prompt: "Relie chaque choix de rangement de la chambre de M. Karim à sa justification.",
            pairs: [
              { id: "radio", left: "Radio et chargeur installés le long du mur", right: "Aucun câble dans le passage" },
              { id: "carnet", left: "Carnet de recettes sur la table de chevet", right: "Objet repère qu’il utilise souvent" },
              { id: "lettres", left: "Lettres rangées dans une boîte qu’il a choisie", right: "Effets fragiles protégés et respect de sa vie privée" },
              { id: "consommables", left: "Consommables classés dans un tiroir séparé", right: "Repérage facile et hygiène respectée" },
            ],
            explanation:
              "Chaque choix est justifié par une habitude, une capacité, un souhait ou une règle de sécurité.",
          },
        },
        {
          title: "Quiz : pourquoi séparer",
          type: "qcm",
          instructions: "Expliquer pourquoi on sépare effets personnels et consommables.",
          payload: {
            question: "Pourquoi sépare-t-on les effets personnels et les consommables ?",
            choices: [
              { id: "juste", label: "Pour les retrouver facilement, respecter l’hygiène et protéger les objets de la personne" },
              { id: "place", label: "Pour gagner de la place en jetant les effets personnels" },
              { id: "inventaire", label: "Pour que la famille fasse l’inventaire" },
            ],
            correctChoiceIds: ["juste"],
            explanation: "Le tri facilite le repérage et la gestion, et préserve les effets personnels.",
          },
        },
        {
          title: "Quiz : la hauteur des objets fréquents",
          type: "qcm",
          instructions: "Indiquer la hauteur où ranger les objets utilisés souvent.",
          payload: {
            question: "À quelle hauteur ranges-tu les objets que Mme Denise utilise souvent ?",
            choices: [
              { id: "milieu", label: "Entre la hauteur de la hanche et celle de l’épaule" },
              { id: "haut", label: "Tout en haut de l’armoire" },
              { id: "sol", label: "Au sol, près du lit" },
            ],
            correctChoiceIds: ["milieu"],
            explanation: "À cette hauteur, elle les attrape sans se baisser ni lever les bras, donc seule et sans risque de chute.",
          },
        },
        {
          title: "Quiz : un rangement adapté",
          type: "qcm",
          instructions: "Repérer les qualités d’un rangement adapté.",
          payload: {
            question: "Quelles qualités doit avoir un rangement adapté ? Plusieurs réponses sont possibles.",
            choices: [
              { id: "accessible", label: "Accessible" },
              { id: "stable", label: "Stable" },
              { id: "reperable", label: "Facile à repérer" },
              { id: "passage", label: "Compatible avec un passage libre" },
              { id: "cache", label: "Caché à la personne pour éviter le désordre" },
            ],
            correctChoiceIds: ["accessible", "stable", "reperable", "passage"],
            explanation: "Le rangement soutient l’autonomie : la personne doit pouvoir trouver et prendre ses affaires seule.",
          },
        },
        {
          title: "Vrai ou faux : jeter un vieil objet",
          type: "true_false",
          instructions: "Justifier la réponse avec le respect des effets personnels.",
          payload: {
            statement: "L’agent peut jeter un vieil objet abîmé de la personne pour faire de la place.",
            correctAnswer: false,
            explanation: "Faux : on ne supprime jamais un effet personnel sans l’accord de la personne.",
          },
        },
        {
          title: "Vrai ou faux : classer par usage",
          type: "true_false",
          instructions: "Expliquer l’intérêt de classer par usage et par fréquence.",
          payload: {
            statement: "Classer les objets par usage et par fréquence aide la personne à les retrouver seule.",
            correctAnswer: true,
            explanation: "Vrai : ce qui sert souvent est à portée, ce qui sert rarement peut être rangé plus loin.",
          },
        },
        {
          title: "Vrai ou faux : la participation au tri",
          type: "true_false",
          instructions: "Indiquer qui participe au tri des affaires.",
          payload: {
            statement: "La personne participe au tri de ses affaires, selon ses capacités.",
            correctAnswer: true,
            explanation: "Vrai : c’est sa chambre et ce sont ses objets. Sa participation fait partie de la personnalisation.",
          },
        },
      ],
    },
    {
      title: "Stimuler les capacités et maintenir les liens affectifs",
      description:
        "Tu vas apprendre à choisir une activité qui fait travailler la mémoire et à aider la personne à rester en contact avec ses proches par le moyen qu’elle préfère.",
      activities: [
        {
          title: "À retenir : stimuler et garder le lien",
          type: "content",
          instructions: "Repérer les moyens de stimuler la personne et de maintenir ses liens.",
          payload: {
            body: "Une stimulation cognitive est une activité simple qui mobilise l’attention, les repères ou la mémoire : trier des photos, légender un album, lire un courrier, préparer les plantes du patio. Je pars des goûts, de l’histoire et des capacités de la personne. Je stimule sans mettre en échec.\n\nLes souvenirs et objets personnels (photos légendées, calendrier familial, nécessaire de couture) soutiennent les repères, la conversation et l’activité.\n\nUn lien affectif est une relation importante qui apporte présence et sentiment d’appartenance. Le maintenir limite l’isolement et soutient le bien-être, mais il ne doit jamais être imposé.\n\nLe courrier laisse une trace qu’on peut relire. Le téléphone permet un échange simple. La vidéo ajoute l’image des proches. Internet permet de partager des contenus, avec accompagnement.\n\nJe demande l’accord avant un appel, une photo ou un partage. Je protège la confidentialité, je vérifie que l’appareil est chargé et réglé (volume, affichage), et je ne publie rien sans autorisation.",
          },
        },
        {
          title: "Jeu : quel moyen de lien",
          type: "matching",
          instructions: "Identifier le moyen de lien adapté à chaque situation.",
          payload: {
            prompt: "Relie chaque situation au moyen de lien le plus adapté.",
            pairs: [
              { id: "anniversaire", left: "Mme Denise veut souhaiter l’anniversaire de son petit-fils et qu’il garde le message", right: "Une carte par courrier" },
              { id: "rapide", left: "M. Karim veut prendre rapidement des nouvelles de sa sœur", right: "Un appel téléphonique" },
              { id: "voir", left: "Mme Denise veut voir le visage de son petit-fils, qui vit loin", right: "Un appel vidéo" },
              { id: "photos", left: "La famille veut partager des photos de vacances", right: "Internet, avec accompagnement et accord" },
            ],
            explanation:
              "Chaque moyen a ses avantages. On choisit avec la personne, selon ses souhaits et ses capacités.",
          },
        },
        {
          title: "Jeu : la capacité sollicitée",
          type: "matching",
          instructions: "Indiquer ce que chaque activité fait travailler.",
          payload: {
            prompt: "Relie chaque activité proposée à Mme Denise à ce qu’elle stimule.",
            pairs: [
              { id: "album", left: "Légender des photos de famille", right: "La mémoire et la conversation" },
              { id: "calendrier", left: "Consulter un calendrier familial", right: "Les repères dans le temps" },
              { id: "couture", left: "Reprendre sa couture", right: "L’activité des mains et le plaisir d’une habitude" },
              { id: "courrier", left: "Lire un courrier reçu", right: "L’attention et le lien affectif" },
            ],
            explanation:
              "Une activité est choisie avec la personne, liée à ses intérêts, et sollicite une capacité préservée.",
          },
        },
        {
          title: "Jeu : précaution ou erreur",
          type: "sorting",
          instructions: "Classer chaque conduite pendant un appel vidéo.",
          payload: {
            prompt: "Tu aides Mme Denise à appeler son petit-fils en vidéo. Range chaque conduite.",
            categories: [
              { id: "precaution", label: "Bonne précaution" },
              { id: "erreur", label: "Erreur à éviter" },
            ],
            items: [
              { id: "accord", label: "Lui demander si elle souhaite appeler maintenant", categoryId: "precaution" },
              { id: "charge", label: "Vérifier que la tablette est chargée et stable", categoryId: "precaution" },
              { id: "volume", label: "Régler le volume et l’affichage pour elle", categoryId: "precaution" },
              { id: "intimite", label: "Lui laisser un moment seule si elle le souhaite", categoryId: "precaution" },
              { id: "publier", label: "Publier une capture de l’appel sans autorisation", categoryId: "erreur" },
              { id: "imposer", label: "Imposer l’appel alors qu’elle est fatiguée", categoryId: "erreur" },
            ],
            explanation:
              "Le lien se maintient selon les souhaits de la personne, avec son consentement et en protégeant sa vie privée.",
          },
        },
        {
          title: "Quiz : l’appel du mercredi",
          type: "qcm",
          instructions: "Justifier le moyen de lien choisi pour Mme Rose.",
          payload: {
            question: "Mme Rose lit avec ses lunettes, utilise le téléphone seule et veut joindre sa sœur le mercredi. Quel moyen proposes-tu ?",
            choices: [
              { id: "telephone", label: "Un appel téléphonique le mercredi, qu’elle passe elle-même" },
              { id: "video", label: "Un appel vidéo, c’est plus moderne" },
              { id: "agent", label: "L’agent appelle la sœur à sa place" },
            ],
            correctChoiceIds: ["telephone"],
            explanation: "Le téléphone correspond à son souhait et à son autonomie. D’autres moyens peuvent être présentés, sans être imposés.",
          },
        },
        {
          title: "Quiz : comparer courrier et vidéo",
          type: "qcm",
          instructions: "Comparer le courrier et l’appel vidéo.",
          payload: {
            question: "Quelle phrase compare correctement le courrier et l’appel vidéo ?",
            choices: [
              { id: "juste", label: "Le courrier laisse une trace qu’on peut relire ; la vidéo permet de voir ses proches en direct" },
              { id: "inverse", label: "Le courrier permet de voir ses proches ; la vidéo laisse une trace écrite" },
              { id: "pareil", label: "Ils ont exactement les mêmes avantages" },
            ],
            correctChoiceIds: ["juste"],
            explanation: "Chaque moyen a ses avantages et ses limites. Ils peuvent se compléter.",
          },
        },
        {
          title: "Quiz : l’intérêt du lien familial",
          type: "qcm",
          instructions: "Expliquer l’intérêt de maintenir le lien familial.",
          payload: {
            question: "Pourquoi est-il important d’aider un résident à garder le lien avec sa famille ?",
            choices: [
              { id: "juste", label: "Il soutient son sentiment d’appartenance, ses repères et son bien-être, et limite l’isolement" },
              { id: "visites", label: "Il oblige la famille à venir plus souvent" },
              { id: "equipe", label: "Il permet à l’équipe d’avoir moins de travail" },
            ],
            correctChoiceIds: ["juste"],
            explanation: "Le lien affectif apporte présence et continuité de l’histoire de la personne. Il reste un choix de la personne.",
          },
        },
        {
          title: "Vrai ou faux : stimuler sans mettre en échec",
          type: "true_false",
          instructions: "Expliquer comment choisir une activité de stimulation.",
          payload: {
            statement: "Une bonne activité de stimulation sollicite une capacité que la personne a conservée.",
            correctAnswer: true,
            explanation: "Vrai : on part de ce qu’elle sait faire et aime faire, pour réussir et prendre plaisir.",
          },
        },
        {
          title: "Vrai ou faux : imposer le contact",
          type: "true_false",
          instructions: "Justifier la réponse avec le respect des choix de la personne.",
          payload: {
            statement: "Le maintien du lien familial est obligatoire, même si la personne ne souhaite pas d’appel.",
            correctAnswer: false,
            explanation: "Faux : le lien se maintient selon les souhaits de la personne. On ne lui impose pas un contact.",
          },
        },
        {
          title: "Vrai ou faux : photographier pour la famille",
          type: "true_false",
          instructions: "Indiquer ce qu’il faut faire avant de prendre une photo du résident.",
          payload: {
            statement: "Avant de prendre une photo de Mme Denise pour sa famille, on lui demande son accord.",
            correctAnswer: true,
            explanation: "Vrai : le consentement est demandé avant un appel, une photo ou un partage. On ne publie rien sans autorisation.",
          },
        },
      ],
    },
  ],
};
