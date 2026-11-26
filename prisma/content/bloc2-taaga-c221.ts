import type { InitialLearningSequence } from "./catalog-types";

// Séquence Bloc 2 de T AAGA — compétence C2.2.1 « Nettoyer et décontaminer les
// espaces privés dans le cadre de l’entretien journalier et périodique » du
// référentiel du CAP AAGA (arrêté du 6 février 2023, bloc n°2).
// Traçabilité complète des sources : docs/mapping-pedagogique-t-aaga-bloc2-s2-s6.md
//
// Contenu repris des séances 1 (activité 2, journalier ou périodique), 6, 7 et 8
// de la séquence 3 de l’enseignante (CAP/CAP AAGA - Bloc 2/Sequences/Sequence_3).
// Les huit verbes de consigne (Identifier, Repérer, Classer, Indiquer, Comparer,
// Préciser, Expliquer, Justifier) font l’objet d’une activité de décodage en
// début de séquence.
export const bloc2TAagaC221Sequence: InitialLearningSequence = {
  title: "C2.2.1. Entretenir la chambre et la salle d’eau",
  description:
    "Tu vas apprendre à choisir le bon produit pour chaque surface, puis à entretenir la chambre de M. Karim chaque jour et en profondeur, sans abîmer ses affaires.",
  lessons: [
    {
      title: "Choisir le produit et la technique selon la surface",
      description:
        "Tu vas apprendre à lire une étiquette et à choisir une technique qui nettoie sans dégrader la surface.",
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
              { id: "preciser", left: "Préciser", right: "Rendre clair ou exprimer de façon plus exacte" },
              { id: "expliquer", left: "Expliquer", right: "Rendre clair et compréhensible un phénomène" },
              { id: "justifier", left: "Justifier", right: "Trouver les éléments qui montrent qu’une affirmation est vraie" },
            ],
            explanation:
              "Repérer le verbe avant de répondre permet de savoir ce qui est réellement attendu, à l’écrit comme à l’oral.",
          },
        },
        {
          title: "À retenir : surface, produit, technique",
          type: "content",
          instructions: "Repérer les étapes pour choisir un produit et une technique.",
          payload: {
            body: "Un revêtement est la couche ou le matériau qui forme la surface à entretenir : sol PVC, table stratifiée, métal peint, vitre, écran, textile.\n\nJ’identifie la surface et ses propriétés avant de choisir une technique, pour ne pas l’abîmer. L’écran et le textile demandent une méthode explicitement autorisée.\n\nUn détergent décolle et élimine les salissures. Un détergent-désinfectant nettoie et désinfecte, seulement dans les conditions écrites sur sa fiche.\n\nJe lis l’étiquette et la fiche technique : surfaces, dosage, protections à porter, dangers, mode d’application, rinçage éventuel et temps de contact. Je ne les invente jamais.\n\nJe ne mélange jamais les produits. Un produit plus concentré n’est pas plus efficace : il peut être dangereux ou abîmer la surface.\n\nJe ne pulvérise pas directement sur un équipement électrique. Je signale une étiquette illisible, une incompatibilité ou un stock insuffisant.",
          },
        },
        {
          title: "Jeu : ce que dit l’étiquette",
          type: "matching",
          instructions: "Indiquer à quoi sert chaque information de l’étiquette.",
          payload: {
            prompt: "Relie chaque information de l’étiquette à son utilité.",
            pairs: [
              { id: "surfaces", left: "Surfaces", right: "Savoir sur quel revêtement le produit peut être utilisé" },
              { id: "dosage", left: "Dosage", right: "Préparer la bonne quantité de produit dans l’eau" },
              { id: "epi", left: "Protections à porter", right: "Se protéger les mains, les yeux ou les voies respiratoires" },
              { id: "pictogramme", left: "Pictogramme de danger", right: "Connaître la catégorie de danger chimique" },
              { id: "contact", left: "Temps de contact", right: "Savoir combien de temps laisser agir le produit" },
            ],
            explanation:
              "L’étiquette et la fiche technique donnent toutes les conditions d’emploi. Elles se lisent avant chaque préparation.",
          },
        },
        {
          title: "Jeu : accepter ou refuser la proposition",
          type: "sorting",
          instructions: "Classer chaque proposition selon qu’elle est sûre ou dangereuse.",
          payload: {
            prompt: "Pour entretenir la chambre de M. Karim, un collègue fait plusieurs propositions. Range-les.",
            categories: [
              { id: "accepter", label: "À accepter" },
              { id: "refuser", label: "À refuser" },
            ],
            items: [
              { id: "lavette", label: "Une lavette propre pliée et imprégnée", categoryId: "accepter" },
              { id: "dilution", label: "Respecter la dilution prescrite", categoryId: "accepter" },
              { id: "fiche", label: "Consulter la fiche avant de nettoyer l’écran", categoryId: "accepter" },
              { id: "melange", label: "Mélanger deux produits pour plus d’efficacité", categoryId: "refuser" },
              { id: "pulveriser", label: "Pulvériser sur la télécommande", categoryId: "refuser" },
              { id: "concentre", label: "Doubler la dose de produit", categoryId: "refuser" },
              { id: "abrasif", label: "Utiliser un abrasif sur le métal peint", categoryId: "refuser" },
            ],
            explanation:
              "On refuse le mélange, la pulvérisation sur un équipement électrique, le surdosage et les abrasifs sur une surface fragile.",
          },
        },
        {
          title: "Jeu : les surfaces de la chambre",
          type: "sorting",
          instructions: "Classer chaque surface selon la vérification qu’elle demande.",
          payload: {
            prompt: "La chambre de M. Karim comporte six surfaces. Range-les.",
            categories: [
              { id: "courante", label: "Technique courante prévue par le protocole" },
              { id: "autorisee", label: "Méthode explicitement autorisée à vérifier" },
            ],
            items: [
              { id: "pvc", label: "Sol PVC", categoryId: "courante" },
              { id: "stratifie", label: "Table stratifiée", categoryId: "courante" },
              { id: "metal", label: "Poignée en métal peint", categoryId: "courante" },
              { id: "vitre", label: "Vitre", categoryId: "courante" },
              { id: "ecran", label: "Écran de télévision", categoryId: "autorisee" },
              { id: "textile", label: "Fauteuil en tissu", categoryId: "autorisee" },
            ],
            explanation:
              "L’écran et le textile se dégradent facilement : on consulte la fiche du fabricant et le protocole avant toute action.",
          },
        },
        {
          title: "Quiz : détergent ou détergent-désinfectant",
          type: "qcm",
          instructions: "Comparer le détergent et le détergent-désinfectant.",
          payload: {
            question: "Quelle phrase compare correctement les deux produits ?",
            choices: [
              { id: "juste", label: "Les deux nettoient ; seul le détergent-désinfectant désinfecte, dans ses conditions d’emploi" },
              { id: "inverse", label: "Le détergent désinfecte, le détergent-désinfectant nettoie seulement" },
              { id: "pareil", label: "Ce sont deux noms pour le même produit" },
            ],
            correctChoiceIds: ["juste"],
            explanation: "Le détergent élimine les salissures. Le détergent-désinfectant ajoute une action désinfectante, seulement si on respecte sa fiche.",
          },
        },
        {
          title: "Quiz : pourquoi identifier la surface d’abord",
          type: "qcm",
          instructions: "Expliquer pourquoi on identifie la surface avant de choisir un produit.",
          payload: {
            question: "Pourquoi identifier la surface avant de choisir un produit ?",
            choices: [
              { id: "compatible", label: "Pour utiliser une technique compatible et ne pas abîmer le matériau" },
              { id: "rapide", label: "Pour aller plus vite" },
              { id: "odeur", label: "Pour choisir le produit qui sent le meilleur" },
            ],
            correctChoiceIds: ["compatible"],
            explanation: "Chaque revêtement a ses propriétés. Un produit ou un geste inadapté peut le dégrader.",
          },
        },
        {
          title: "Quiz : doubler la dose",
          type: "qcm",
          instructions: "Justifier la réponse avec les règles de dosage.",
          payload: {
            question: "La table est très sale. Faut-il doubler la dose de produit ?",
            choices: [
              { id: "non", label: "Non : je respecte le dosage prescrit, un surdosage peut être dangereux ou abîmer la surface" },
              { id: "oui", label: "Oui : plus de produit nettoie mieux" },
              { id: "triple", label: "Oui, et même tripler si besoin" },
            ],
            correctChoiceIds: ["non"],
            explanation: "Le dosage de l’étiquette donne l’efficacité annoncée. Le surdosage n’améliore pas le résultat.",
          },
        },
        {
          title: "Vrai ou faux : mélanger deux produits",
          type: "true_false",
          instructions: "Indiquer la règle sur le mélange des produits.",
          payload: {
            statement: "L’agent peut mélanger deux produits d’entretien pour obtenir un meilleur résultat.",
            correctAnswer: false,
            explanation: "Faux : on ne mélange jamais les produits. Seule une formule prête à l’emploi conçue par le fabricant réunit plusieurs actions.",
          },
        },
        {
          title: "Vrai ou faux : le temps de contact se lit",
          type: "true_false",
          instructions: "Préciser où lire le temps de contact.",
          payload: {
            statement: "Le temps de contact se lit sur l’étiquette, la fiche technique et le protocole.",
            correctAnswer: true,
            explanation: "Vrai : il change d’un produit à l’autre. On ne retient jamais une durée valable pour tous.",
          },
        },
        {
          title: "Vrai ou faux : l’étiquette illisible",
          type: "true_false",
          instructions: "Justifier la réponse avec les règles de sécurité.",
          payload: {
            statement: "Un produit dont l’étiquette est illisible peut être utilisé si on reconnaît sa couleur.",
            correctAnswer: false,
            explanation: "Faux : sans étiquette lisible, on ne connaît ni le dosage, ni les dangers, ni les surfaces. On ne l’utilise pas et on le signale.",
          },
        },
      ],
    },
    {
      title: "Réaliser l’entretien journalier de la chambre",
      description:
        "Tu vas apprendre à entretenir chaque jour la chambre et la salle d’eau dans le bon ordre, en respectant les affaires et le rythme de M. Karim.",
      activities: [
        {
          title: "À retenir : l’entretien de tous les jours",
          type: "content",
          instructions: "Repérer l’ordre et les règles de l’entretien journalier.",
          payload: {
            body: "L’entretien journalier maintient chaque jour la propreté des zones utilisées et des points fréquemment touchés. L’entretien périodique est un entretien approfondi planifié. Le plan d’entretien de la structure fixe les fréquences, les techniques et les responsabilités.\n\nJ’explique l’intervention et je recherche l’adhésion de la personne. J’organise mon travail selon son rythme.\n\nJe progresse du plus propre vers le plus sale, du haut vers le bas et du fond vers la sortie.\n\nJ’utilise une lavette pliée et je change de face selon le protocole. Le matériel des sanitaires est distinct, selon le code couleur de la structure.\n\nJe protège les effets personnels et je les remets à la place convenue avec la personne.\n\nJe contrôle le résultat : propre, sec, sans trace ni danger. Je nettoie le matériel, je trace l’activité et je transmets les anomalies.",
          },
        },
        {
          title: "Jeu : journalier ou périodique",
          type: "sorting",
          instructions: "Classer chaque tâche selon sa fréquence habituelle.",
          payload: {
            prompt: "Range chaque tâche d’entretien. La fréquence réelle dépend toujours du plan d’entretien de la structure.",
            categories: [
              { id: "journalier", label: "Entretien journalier" },
              { id: "periodique", label: "Entretien périodique" },
            ],
            items: [
              { id: "sanitaires", label: "Sanitaires utilisés", categoryId: "journalier" },
              { id: "poignees", label: "Poignées et interrupteurs", categoryId: "journalier" },
              { id: "sol", label: "Sol de la chambre", categoryId: "journalier" },
              { id: "traces", label: "Traces ponctuelles sur la table", categoryId: "journalier" },
              { id: "armoire", label: "Dessus d’armoire", categoryId: "periodique" },
              { id: "plinthes", label: "Plinthes", categoryId: "periodique" },
              { id: "vitres", label: "Vitres intérieures", categoryId: "periodique" },
              { id: "rideaux", label: "Rideaux", categoryId: "periodique" },
            ],
            explanation:
              "Le journalier traite les zones utilisées chaque jour. Le périodique traite en profondeur des zones moins souvent touchées.",
          },
        },
        {
          title: "Jeu : l’ordre de l’entretien journalier",
          type: "sorting",
          instructions: "Classer chaque étape dans le bon temps de l’intervention.",
          payload: {
            prompt: "M. Karim accepte l’entretien mais veut utiliser sa salle d’eau dans trente minutes. Range chaque étape.",
            categories: [
              { id: "preparer", label: "1. Préparer" },
              { id: "nettoyer", label: "2. Nettoyer" },
              { id: "finir", label: "3. Finir" },
            ],
            items: [
              { id: "plan", label: "Lire le plan d’entretien et l’étiquette", categoryId: "preparer" },
              { id: "accord", label: "Demander à M. Karim où poser son carnet de recettes", categoryId: "preparer" },
              { id: "points", label: "Nettoyer les points de contact de la chambre", categoryId: "nettoyer" },
              { id: "salle_eau", label: "Traiter la salle d’eau, sanitaires en dernier", categoryId: "nettoyer" },
              { id: "sol", label: "Laver le sol du fond vers la sortie", categoryId: "nettoyer" },
              { id: "carnet", label: "Remettre le carnet à la place choisie", categoryId: "finir" },
              { id: "trace", label: "Tracer l’activité et les anomalies", categoryId: "finir" },
            ],
            explanation:
              "On prépare, on nettoie du plus propre au plus sale et on termine par le sol, puis on remet la chambre en ordre et on trace.",
          },
        },
        {
          title: "Jeu : le vocabulaire de l’entretien",
          type: "matching",
          instructions: "Identifier la définition de chaque mot.",
          payload: {
            prompt: "Relie chaque mot à sa définition.",
            pairs: [
              { id: "plan", left: "Plan d’entretien", right: "Document qui précise zones, fréquences, techniques, produits et responsabilités" },
              { id: "contact", left: "Point de contact", right: "Surface souvent touchée, comme une poignée ou un interrupteur" },
              { id: "impregnation", left: "Imprégnation", right: "Application contrôlée de la solution sur une lavette ou un bandeau" },
              { id: "controle", left: "Contrôle qualité", right: "Vérification du résultat, de la sécurité, du rangement et du protocole" },
            ],
            explanation: "Ces mots se retrouvent dans les protocoles des établissements.",
          },
        },
        {
          title: "Quiz : le sens de l’entretien",
          type: "qcm",
          instructions: "Indiquer dans quel sens progresse l’entretien.",
          payload: {
            question: "Dans quel sens progresses-tu pendant l’entretien de la chambre ?",
            choices: [
              { id: "juste", label: "Du plus propre vers le plus sale, du haut vers le bas, du fond vers la sortie" },
              { id: "inverse", label: "Du plus sale vers le plus propre, de la porte vers le fond" },
              { id: "libre", label: "Dans l’ordre qui me semble le plus rapide" },
            ],
            correctChoiceIds: ["juste"],
            explanation: "Ce sens évite de ramener le sale sur ce qui est déjà propre et de marcher sur le sol lavé.",
          },
        },
        {
          title: "Quiz : le carnet de recettes",
          type: "qcm",
          instructions: "Justifier la façon de traiter le carnet de M. Karim.",
          payload: {
            question: "Le carnet de recettes de M. Karim est sur la table à nettoyer. Que fais-tu ?",
            choices: [
              { id: "demander", label: "Je lui demande où le poser, puis je le remets à la place qu’il a choisie" },
              { id: "tiroir", label: "Je le range dans un tiroir sans rien dire" },
              { id: "nettoyer", label: "Je l’essuie avec la lavette humide" },
            ],
            correctChoiceIds: ["demander"],
            explanation: "C’est un effet personnel : son rangement respecte son choix. On ne mouille pas un carnet ou une photo sans méthode validée.",
          },
        },
        {
          title: "Quiz : le contrôle du résultat",
          type: "qcm",
          instructions: "Repérer ce que tu contrôles à la fin de l’entretien.",
          payload: {
            question: "Que contrôles-tu à la fin de l’entretien journalier ? Plusieurs réponses sont possibles.",
            choices: [
              { id: "salissure", label: "L’absence de salissure, de trace et de résidu" },
              { id: "humidite", label: "Aucun sol humide dangereux dans le passage" },
              { id: "effets", label: "Les effets personnels à leur place" },
              { id: "parfum", label: "Une bonne odeur de parfum pour masquer les odeurs" },
            ],
            correctChoiceIds: ["salissure", "humidite", "effets"],
            explanation: "On ne masque pas une odeur anormale avec un parfum : on la repère et on la traite ou on la signale.",
          },
        },
        {
          title: "Vrai ou faux : la même lavette partout",
          type: "true_false",
          instructions: "Expliquer pourquoi on change de matériel pour les sanitaires.",
          payload: {
            statement: "On peut utiliser la même lavette pour la table de nuit et pour les toilettes.",
            correctAnswer: false,
            explanation: "Faux : le matériel des sanitaires est distinct, selon le code couleur local, pour ne pas transporter les germes.",
          },
        },
        {
          title: "Vrai ou faux : le plan d’entretien",
          type: "true_false",
          instructions: "Préciser qui fixe les fréquences d’entretien.",
          payload: {
            statement: "Le plan d’entretien de la structure fixe les fréquences, les techniques et les responsabilités.",
            correctAnswer: true,
            explanation: "Vrai : c’est le document de référence. En stage, le protocole local prévaut.",
          },
        },
        {
          title: "Vrai ou faux : détremper le sol",
          type: "true_false",
          instructions: "Justifier la réponse avec le risque de glissade.",
          payload: {
            statement: "Plus le sol est mouillé, mieux il est nettoyé.",
            correctAnswer: false,
            explanation: "Faux : on évite de détremper. Un sol trop mouillé fait glisser, et on signale toute zone humide.",
          },
        },
      ],
    },
    {
      title: "Réaliser l’entretien périodique et réagir à un dysfonctionnement",
      description:
        "Tu vas apprendre à planifier un grand entretien, à travailler en sécurité et à choisir le bon relais quand quelque chose ne fonctionne pas.",
      activities: [
        {
          title: "À retenir : entretien périodique et première intervention",
          type: "content",
          instructions: "Repérer la conduite à tenir face à un dysfonctionnement.",
          payload: {
            body: "L’entretien périodique est approfondi, planifié et distinct de l’entretien journalier : dessus d’armoire, plinthes, vitres intérieures accessibles, lit.\n\nJe vérifie la disponibilité de la chambre avec la personne, les surfaces, les produits et le temps prévu.\n\nJe n’utilise jamais une chaise, un lit ou un meuble pour travailler en hauteur : seulement un équipement autorisé.\n\nJe protège les effets personnels. Je ne les jette ni ne les répare sans accord.\n\nFace à un dysfonctionnement : j’arrête si nécessaire, je sécurise ou je balise, je réalise seulement la première intervention autorisée, puis j’alerte le relais adapté (responsable, maintenance, service hôtelier ou référent prévu).\n\nUne première intervention limite le danger mais ne remplace jamais la réparation. Je trace les zones traitées, le résultat, la durée, les anomalies et les relais prévenus.",
          },
        },
        {
          title: "Jeu : trois dysfonctionnements, trois réponses",
          type: "matching",
          instructions: "Identifier la première intervention autorisée pour chaque dysfonctionnement.",
          payload: {
            prompt: "Pendant l’entretien périodique de la chambre de M. Karim, relie chaque problème à la bonne réponse.",
            pairs: [
              { id: "roulette", left: "Une roulette du chariot se bloque", right: "Arrêter d’utiliser le chariot s’il est instable, le mettre à l’écart et signaler" },
              { id: "eau", left: "Un peu d’eau apparaît sous le lavabo", right: "Baliser, absorber si c’est autorisé et sans risque, ne rien démonter et alerter" },
              { id: "cadre", left: "Le cadre préféré de M. Karim est fissuré", right: "Le protéger, ne pas le jeter, informer M. Karim et transmettre" },
            ],
            explanation:
              "La première intervention supprime le risque immédiat. La réparation revient au professionnel compétent.",
          },
        },
        {
          title: "Jeu : choisir le bon relais",
          type: "matching",
          instructions: "Indiquer le relais adapté à chaque situation.",
          payload: {
            prompt: "Relie chaque situation au professionnel à prévenir.",
            pairs: [
              { id: "fuite", left: "Fuite sous le lavabo", right: "Service de maintenance, en prévenant le responsable" },
              { id: "chariot", left: "Chariot d’entretien défectueux", right: "Responsable d’unité, qui organise la réparation" },
              { id: "effet", left: "Effet personnel abîmé", right: "Référent des effets personnels prévu par l’organisation" },
              { id: "linge", left: "Linge propre taché livré", right: "Service hôtelier ou lingerie" },
            ],
            explanation:
              "Chaque anomalie a son relais. L’annuaire de la structure indique qui prévenir.",
          },
        },
        {
          title: "Jeu : en sécurité ou non",
          type: "sorting",
          instructions: "Classer chaque geste selon qu’il est autorisé ou interdit à l’agent.",
          payload: {
            prompt: "Range chaque geste de l’entretien périodique.",
            categories: [
              { id: "autorise", label: "Autorisé" },
              { id: "interdit", label: "Interdit" },
            ],
            items: [
              { id: "equipement", label: "Nettoyer les vitres accessibles avec le matériel autorisé", categoryId: "autorise" },
              { id: "baliser", label: "Baliser un sol humide jusqu’au séchage", categoryId: "autorise" },
              { id: "proteger", label: "Protéger le cadre fragile avant de nettoyer", categoryId: "autorise" },
              { id: "chaise", label: "Monter sur une chaise pour atteindre le haut de la vitre", categoryId: "interdit" },
              { id: "demonter", label: "Démonter le siphon du lavabo", categoryId: "interdit" },
              { id: "reparer", label: "Recoller le cadre cassé de M. Karim", categoryId: "interdit" },
              { id: "electrique", label: "Intervenir sur une prise qui ne marche plus", categoryId: "interdit" },
            ],
            explanation:
              "Aucun travail en hauteur improvisé, aucune réparation, aucune intervention électrique : on sécurise et on alerte.",
          },
        },
        {
          title: "Quiz : comparer journalier et périodique",
          type: "qcm",
          instructions: "Comparer l’entretien journalier et l’entretien périodique.",
          payload: {
            question: "Quelle différence existe entre l’entretien journalier et l’entretien périodique ?",
            choices: [
              { id: "juste", label: "Le journalier maintient la propreté courante ; le périodique est un entretien approfondi planifié" },
              { id: "inverse", label: "Le journalier est plus approfondi que le périodique" },
              { id: "aucune", label: "Il n’y a aucune différence" },
            ],
            correctChoiceIds: ["juste"],
            explanation: "Le périodique demande plus de temps, parfois du matériel spécifique, et l’accord de la personne pour libérer sa chambre.",
          },
        },
        {
          title: "Quiz : la petite fuite",
          type: "qcm",
          instructions: "Identifier la conduite à tenir face à une petite fuite.",
          payload: {
            question: "Tu découvres un peu d’eau sous le lavabo. Que fais-tu en premier ?",
            choices: [
              { id: "baliser", label: "Je balise la zone pour éviter une chute, puis j’alerte" },
              { id: "demonter", label: "Je démonte le siphon pour voir d’où vient l’eau" },
              { id: "ignorer", label: "Je continue, ce n’est pas mon travail" },
            ],
            correctChoiceIds: ["baliser"],
            explanation: "On supprime d’abord le risque immédiat de glissade. On absorbe seulement si c’est autorisé et sans risque, sans rien démonter.",
          },
        },
        {
          title: "Quiz : retirer le balisage",
          type: "qcm",
          instructions: "Préciser quand retirer le balisage d’un sol humide.",
          payload: {
            question: "Quand retires-tu le panneau « sol glissant » ?",
            choices: [
              { id: "sec", label: "Quand le sol est sec et que le risque a disparu" },
              { id: "fin", label: "Dès que j’ai fini de laver" },
              { id: "pause", label: "Au moment de ma pause" },
            ],
            correctChoiceIds: ["sec"],
            explanation: "Le balisage reste en place jusqu’à la suppression du risque, vérifiée par un contrôle.",
          },
        },
        {
          title: "Vrai ou faux : la chaise pour les vitres",
          type: "true_false",
          instructions: "Justifier la réponse avec les règles de sécurité.",
          payload: {
            statement: "On peut monter sur une chaise stable pour nettoyer le haut d’une vitre.",
            correctAnswer: false,
            explanation: "Faux : aucun travail en hauteur sur une chaise, un lit ou un meuble. On utilise seulement un équipement autorisé.",
          },
        },
        {
          title: "Vrai ou faux : informer M. Karim du cadre abîmé",
          type: "true_false",
          instructions: "Expliquer pourquoi on informe la personne d’un effet abîmé.",
          payload: {
            statement: "Si un effet personnel est abîmé, on informe la personne avec tact et on transmet au relais prévu.",
            correctAnswer: true,
            explanation: "Vrai : l’objet lui appartient. On le protège, on ne le jette pas et on ne le répare pas sans son accord.",
          },
        },
        {
          title: "Vrai ou faux : la première intervention suffit",
          type: "true_false",
          instructions: "Indiquer ce que permet une première intervention.",
          payload: {
            statement: "Une fois la fuite absorbée, il n’est plus nécessaire de prévenir la maintenance.",
            correctAnswer: false,
            explanation: "Faux : la première intervention limite le danger, mais ne répare rien. Le relais doit être prévenu.",
          },
        },
      ],
    },
  ],
};
