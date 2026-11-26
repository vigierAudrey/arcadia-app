import type { InitialLearningSequence } from "./catalog-types";

// Séquence PSE de T AAGA — module D2 « Le budget » du programme de PSE en CAP.
// Traçabilité complète des sources : docs/mapping-pedagogique-t-aaga-seq3-6.md
//
// Contenu repris des séances 1 et 2 de la séquence 6 de l’enseignante
// (CAP/CAP AAGA - PSE/Sequences/Sequence_6), qui traite les modules D2, D1 et
// D3 : les séances 3 et 4 forment la séquence D1 (pse-taaga-d1.ts), les
// séances 5 et 6 la séquence D3 (pse-taaga-d3.ts). Les huit verbes de consigne
// (Identifier, Classer, Indiquer, Déduire, Comparer, Définir, Expliquer,
// Justifier) font l’objet d’une activité de décodage placée en tout début de
// séquence.
//
// Montants fictifs, recalculés le 2026-11-26 : Noa 1 540 € de recettes,
// 1 027 € de dépenses, solde + 513 € ; Enzo 1 450 € / 1 530 €, solde − 80 € ;
// crédit 24 × 110 € = 2 640 €, coût 240 €. Vigilance de l’enseignante :
// budgets de personnages, jamais celui des familles.
export const pseTAagaD2Sequence: InitialLearningSequence = {
  title: "D2. Le budget",
  description:
    "Tu vas apprendre à faire le budget de ton premier salaire aux Glycines, à le garder équilibré et à calculer le vrai prix d’un achat à crédit.",
  lessons: [
    {
      title: "Identifier les recettes et les dépenses d’un budget",
      description:
        "Tu vas apprendre à classer ce qui entre et ce qui sort de ton compte, et à savoir si ton budget tient.",
      activities: [
        {
          title: "Décodage des consignes : les verbes de la séquence",
          type: "matching",
          instructions: "Identifier le sens exact de chaque verbe de consigne utilisé dans la séquence.",
          payload: {
            prompt: "Chaque verbe de consigne attend une réponse précise. Relie chaque verbe à son sens exact.",
            pairs: [
              { id: "identifier", left: "Identifier", right: "Reconnaître et nommer" },
              { id: "classer", left: "Classer", right: "Ranger des éléments dans l’ordre ou la manière indiquée" },
              { id: "indiquer", left: "Indiquer", right: "Donner un renseignement" },
              { id: "deduire", left: "Déduire", right: "Établir une conséquence logique" },
              { id: "comparer", left: "Comparer", right: "Présenter les points communs et les différences" },
              { id: "definir", left: "Définir", right: "Donner le sens précis d’un mot, avec un exemple si besoin" },
              { id: "expliquer", left: "Expliquer", right: "Rendre clair et compréhensible un phénomène" },
              { id: "justifier", left: "Justifier", right: "Trouver dans ses connaissances ou les documents la preuve d’une affirmation" },
            ],
            explanation: "Ces huit verbes reviennent dans toute la séquence. Repérer le verbe avant de répondre permet de savoir ce qui est vraiment attendu.",
          },
        },
        {
          title: "À retenir : mon budget et la règle d’or",
          type: "content",
          instructions: "Identifier les trois types de budget présentés dans la fiche.",
          payload: {
            body: "Premier salaire d’agent aux Glycines ! Noa veut prendre un studio près de l’établissement. Entre le loyer, les courses et les sorties, va-t-il s’en sortir ? Avant de signer le bail, il fait son budget.\n\nLe salaire brut est le salaire avant les cotisations sociales. Ces cotisations financent la protection sociale : maladie, retraite, chômage. Le salaire net est ce qui arrive sur le compte : c’est lui qui sert à faire le budget.\n\nUn budget compare les recettes et les dépenses.\n\nLes recettes, c’est l’argent qui entre :\n• les revenus liés au travail, comme le salaire ;\n• les revenus sociaux, versés par un organisme social, comme la prime d’activité versée par la CAF (CAF signifie caisse d’allocations familiales) ou par la MSA (MSA signifie mutualité sociale agricole) à un salarié aux revenus modestes, sur demande.\n\nLes dépenses, c’est l’argent qui sort :\n• les dépenses fixes, ou incompressibles, reviennent chaque mois et ne peuvent pas être supprimées : loyer, assurances, électricité, téléphone, abonnement de bus, mutuelle ;\n• les dépenses variables peuvent être ajustées : courses, loisirs, vêtements, cadeaux.\n\nLe solde est la différence entre les recettes et les dépenses :\n• solde positif : budget excédentaire ;\n• solde nul : budget équilibré ;\n• solde négatif : budget déficitaire, qui conduit au découvert et aux dettes.\n\nLa règle d’or : mes dépenses ne dépassent jamais mes recettes, et je paie d’abord les dépenses fixes. Quand le budget est déficitaire, j’agis d’abord sur les dépenses variables.\n\nLe budget de Noa : salaire net 1 450 €, prime d’activité 90 €. Loyer 480 €, assurance habitation 12 €, électricité 45 €, téléphone et internet 25 €, abonnement de bus 30 €, mutuelle 35 €. Courses environ 250 €, loisirs et sorties 80 €, vêtements 50 €, cadeau d’anniversaire 20 €.",
          },
        },
        {
          title: "Jeu : les cartes du budget de Noa",
          type: "sorting",
          instructions: "Classer chaque carte du budget de Noa dans la bonne colonne.",
          payload: {
            prompt: "Classe les 12 cartes : recette, dépense fixe ou dépense variable.",
            categories: [
              { id: "recette", label: "Recette" },
              { id: "fixe", label: "Dépense fixe" },
              { id: "variable", label: "Dépense variable" },
            ],
            items: [
              { id: "salaire", label: "Salaire net : 1 450 €", categoryId: "recette" },
              { id: "prime", label: "Prime d’activité : 90 €", categoryId: "recette" },
              { id: "loyer", label: "Loyer : 480 €", categoryId: "fixe" },
              { id: "assurance", label: "Assurance habitation : 12 €", categoryId: "fixe" },
              { id: "electricite", label: "Électricité : 45 €", categoryId: "fixe" },
              { id: "telephone", label: "Téléphone et internet : 25 €", categoryId: "fixe" },
              { id: "bus", label: "Abonnement de bus : 30 €", categoryId: "fixe" },
              { id: "mutuelle", label: "Mutuelle : 35 €", categoryId: "fixe" },
              { id: "courses", label: "Courses : environ 250 €", categoryId: "variable" },
              { id: "loisirs", label: "Loisirs et sorties : 80 €", categoryId: "variable" },
              { id: "vetements", label: "Vêtements : 50 €", categoryId: "variable" },
              { id: "cadeau", label: "Cadeau d’anniversaire : 20 €", categoryId: "variable" },
            ],
            explanation: "2 recettes, 6 dépenses fixes, 4 dépenses variables. Les dépenses fixes reviennent chaque mois et passent en premier.",
          },
        },
        {
          title: "Défi 01 : travail ou social",
          type: "qcm",
          instructions: "Identifier le revenu social dans les recettes de Noa.",
          payload: {
            question: "Dans les recettes de Noa, quel est le revenu social ?",
            choices: [
              { id: "prime", label: "La prime d’activité, versée par la CAF" },
              { id: "salaire", label: "Le salaire net, versé par les Glycines" },
              { id: "loyer", label: "Le loyer" },
            ],
            correctChoiceIds: ["prime"],
            explanation: "Le salaire est un revenu lié au travail. La prime d’activité est un revenu social, versé par un organisme social. Le loyer est une dépense.",
          },
        },
        {
          title: "Défi 02 : le total des dépenses",
          type: "qcm",
          instructions: "Indiquer le total des dépenses de Noa.",
          payload: {
            question: "Dépenses fixes de Noa : 627 €. Dépenses variables : 400 €. Quel est le total de ses dépenses ?",
            choices: [
              { id: "1027", label: "1 027 €" },
              { id: "627", label: "627 €" },
              { id: "1540", label: "1 540 €" },
            ],
            correctChoiceIds: ["1027"],
            explanation: "627 + 400 = 1 027 €. Les 1 540 € correspondent à ses recettes : 1 450 + 90.",
          },
        },
        {
          title: "Défi 03 : le budget de Noa tient-il",
          type: "qcm",
          instructions: "Déduire le type de budget de Noa.",
          payload: {
            question: "Recettes de Noa : 1 540 €. Dépenses : 1 027 €. Quel est son type de budget ?",
            choices: [
              { id: "excedentaire", label: "Excédentaire : solde de + 513 €" },
              { id: "equilibre", label: "Équilibré : solde de 0 €" },
              { id: "deficitaire", label: "Déficitaire : solde de − 513 €" },
            ],
            correctChoiceIds: ["excedentaire"],
            explanation: "1 540 − 1 027 = + 513 €. Le solde est positif : le budget est excédentaire. Noa peut prendre le studio et mettre de l’argent de côté.",
          },
        },
        {
          title: "Défi 04 : le budget d’Enzo",
          type: "qcm",
          instructions: "Déduire la dépense à réduire en priorité dans le budget déficitaire d’Enzo.",
          payload: {
            question: "Enzo gagne 1 450 € et dépense 1 530 € : fixes 650 €, courses 300 €, sorties 320 €, vêtements 160 €, jeux en ligne 100 €. Que doit-il réduire en priorité ?",
            choices: [
              { id: "variables", label: "Ses dépenses variables, comme les sorties ou les vêtements" },
              { id: "loyer", label: "Son loyer, en arrêtant de le payer ce mois-ci" },
              { id: "assurance", label: "Son assurance habitation, en la résiliant" },
            ],
            correctChoiceIds: ["variables"],
            explanation: "Le solde d’Enzo est de 1 450 − 1 530 = − 80 € : son budget est déficitaire. Les dépenses fixes sont incompressibles : on agit d’abord sur les dépenses variables.",
          },
        },
        {
          title: "Jeu : excédentaire, équilibré ou déficitaire",
          type: "sorting",
          instructions: "Classer chaque budget selon son solde.",
          payload: {
            prompt: "Calcule le solde de chaque budget, puis classe-le.",
            categories: [
              { id: "excedentaire", label: "Excédentaire" },
              { id: "equilibre", label: "Équilibré" },
              { id: "deficitaire", label: "Déficitaire" },
            ],
            items: [
              { id: "noa", label: "Recettes 1 540 €, dépenses 1 027 €", categoryId: "excedentaire" },
              { id: "b2", label: "Recettes 1 400 €, dépenses 1 250 €", categoryId: "excedentaire" },
              { id: "b3", label: "Recettes 1 300 €, dépenses 1 300 €", categoryId: "equilibre" },
              { id: "b4", label: "Recettes 1 500 €, dépenses 1 500 €", categoryId: "equilibre" },
              { id: "enzo", label: "Recettes 1 450 €, dépenses 1 530 €", categoryId: "deficitaire" },
              { id: "collegue", label: "Ce mois-ci, un collègue est à découvert de 120 €", categoryId: "deficitaire" },
            ],
            explanation: "Solde positif : excédentaire. Solde nul : équilibré. Solde négatif : déficitaire. Un découvert montre que les dépenses ont dépassé les recettes.",
          },
        },
        {
          title: "Jeu : les mots du budget",
          type: "matching",
          instructions: "Définir chaque mot du budget en le reliant à son sens.",
          payload: {
            prompt: "Relie chaque mot à sa définition.",
            pairs: [
              { id: "recette", left: "Recette", right: "Argent qui entre dans le budget" },
              { id: "social", left: "Revenu social", right: "Somme versée par un organisme social, comme la CAF" },
              { id: "incompressible", left: "Dépense incompressible", right: "Dépense fixe obligatoire qu’on ne peut pas supprimer" },
              { id: "solde", left: "Solde", right: "Différence entre les recettes et les dépenses" },
              { id: "deficitaire", left: "Budget déficitaire", right: "Budget dont les dépenses dépassent les recettes" },
              { id: "net", left: "Salaire net", right: "Salaire qui arrive sur le compte, après les cotisations" },
            ],
            explanation: "Ces mots servent à analyser n’importe quel budget, le tien comme celui d’un personnage de sujet d’examen.",
          },
        },
        {
          title: "Vrai ou faux : le loyer",
          type: "true_false",
          instructions: "Justifier si le loyer est une dépense incompressible.",
          payload: {
            statement: "Le loyer est une dépense fixe incompressible.",
            correctAnswer: true,
            explanation: "Vrai : il revient chaque mois pour le même montant et on ne peut pas le supprimer.",
          },
        },
        {
          title: "Vrai ou faux : le salaire brut",
          type: "true_false",
          instructions: "Expliquer quel salaire sert à faire le budget.",
          payload: {
            statement: "Pour faire mon budget, je compte mon salaire brut.",
            correctAnswer: false,
            explanation: "Faux : le salaire brut est avant les cotisations sociales. C’est le salaire net, celui qui arrive sur le compte, qui sert à faire le budget.",
          },
        },
        {
          title: "Vrai ou faux : regarder à la fin du mois",
          type: "true_false",
          instructions: "Justifier la réponse à partir de la règle d’or du budget.",
          payload: {
            statement: "Il suffit de dépenser librement et de regarder son compte à la fin du mois.",
            correctAnswer: false,
            explanation: "Faux : un collègue qui fait ainsi est à découvert de 120 €. Avec la règle d’or, il aurait payé d’abord ses dépenses fixes, ajusté ses dépenses variables et vu le dépassement avant de dépenser.",
          },
        },
        {
          title: "Vrai ou faux : la règle d’or",
          type: "true_false",
          instructions: "Indiquer si cette phrase énonce bien la règle d’or du budget.",
          payload: {
            statement: "La règle d’or d’un budget : mes dépenses ne dépassent jamais mes recettes.",
            correctAnswer: true,
            explanation: "Vrai : et je paie d’abord les dépenses fixes. C’est ce qui évite le découvert et ses frais.",
          },
        },
      ],
    },
    {
      title: "Comparer l’épargne et le crédit",
      description:
        "Tu vas apprendre à mettre de l’argent de côté et à calculer ce que coûte vraiment un crédit avant de signer.",
      activities: [
        {
          title: "À retenir : épargner ou emprunter",
          type: "content",
          instructions: "Identifier les deux formes d’épargne et les informations d’une offre de crédit présentées dans la fiche.",
          payload: {
            body: "Pour venir aux Glycines en horaires décalés, Noa veut un scooter à 2 400 €. Deux solutions : épargner chaque mois sur son excédent, ou signer aujourd’hui le crédit « facile » du magasin. Sa collègue lui conseille : « Fais les calculs avant de signer ! »\n\nÉpargner, c’est mettre de côté une partie de ses recettes :\n• l’épargne de précaution sert aux imprévus : une panne, un soin, une caution ;\n• l’épargne de projet sert à un achat prévu : le permis, un scooter.\n\nUn livret d’épargne réglementé, comme le livret A, est sans risque, disponible à tout moment, et rapporte des intérêts. Les intérêts sont la somme que rapporte l’épargne, ou que coûte un crédit en plus de la somme empruntée.\n\nL’offre du magasin : scooter à 2 400 €, crédit à la consommation de 24 mensualités de 110 €. La mensualité est la somme remboursée chaque mois. Aucun apport, premier prélèvement dans 30 jours. TAEG : 9,7 %.\n\nLe TAEG (TAEG signifie taux annuel effectif global) regroupe tout ce que coûte le crédit : les intérêts et les frais. C’est le chiffre à comparer entre deux offres.\n\nLe calcul : 24 × 110 € = 2 640 € remboursés. Le crédit coûte 2 640 − 2 400 = 240 €.\nEn épargnant 300 € par mois, Noa paie le scooter comptant en 2 400 ÷ 300 = 8 mois, sans surcoût.\n\nLe crédit est un engagement réciproque : le prêteur avance l’argent, l’emprunteur s’engage à rembourser. Après la signature, l’emprunteur dispose de 14 jours pour se rétracter, c’est-à-dire annuler.\n\nAvant tout crédit, je vérifie que la mensualité laisse mon budget équilibré. Cumuler les crédits mène au surendettement : la personne ne peut plus rembourser ses dettes. Le surendettement est traité par une commission de la Banque de France.\n\nExemple : Sami a pris un crédit auto, puis un crédit renouvelable pour ses achats, puis un nouveau crédit pour rembourser les deux premiers. Ses mensualités dépassent ce qui lui reste : il est surendetté.",
          },
        },
        {
          title: "Jeu : précaution ou projet",
          type: "sorting",
          instructions: "Classer chaque somme mise de côté selon le type d’épargne.",
          payload: {
            prompt: "Classe chaque situation : épargne de précaution ou épargne de projet.",
            categories: [
              { id: "precaution", label: "Épargne de précaution" },
              { id: "projet", label: "Épargne de projet" },
            ],
            items: [
              { id: "panne", label: "Garder de quoi payer une panne de scooter", categoryId: "precaution" },
              { id: "soin", label: "Garder de quoi payer un soin imprévu", categoryId: "precaution" },
              { id: "machine", label: "Garder de quoi remplacer une machine à laver qui lâche", categoryId: "precaution" },
              { id: "permis", label: "Mettre 100 € de côté chaque mois pour le permis", categoryId: "projet" },
              { id: "scooter", label: "Mettre 300 € de côté chaque mois pour le scooter", categoryId: "projet" },
              { id: "vacances", label: "Préparer des vacances l’été prochain", categoryId: "projet" },
            ],
            explanation: "Point commun : dans les deux cas, on met de côté une partie de ses recettes. Différence : la précaution couvre ce qu’on ne prévoit pas, le projet finance un achat prévu.",
          },
        },
        {
          title: "Défi 05 : huit mois d’épargne",
          type: "qcm",
          instructions: "Indiquer en combien de mois Noa peut payer son scooter en épargnant.",
          payload: {
            question: "Le scooter coûte 2 400 €. Noa met 300 € de côté chaque mois. En combien de mois peut-il le payer comptant ?",
            choices: [
              { id: "8", label: "8 mois" },
              { id: "24", label: "24 mois" },
              { id: "3", label: "3 mois" },
            ],
            correctChoiceIds: ["8"],
            explanation: "2 400 ÷ 300 = 8. En 8 mois, il paie le prix comptant, sans intérêts.",
          },
        },
        {
          title: "Défi 06 : le vrai prix à crédit",
          type: "qcm",
          instructions: "Indiquer le montant total remboursé avec le crédit du magasin.",
          payload: {
            question: "Crédit de 24 mensualités de 110 €. Combien Noa rembourse-t-il au total ?",
            choices: [
              { id: "2640", label: "2 640 €" },
              { id: "2400", label: "2 400 €" },
              { id: "110", label: "110 €" },
            ],
            correctChoiceIds: ["2640"],
            explanation: "24 × 110 = 2 640 €. C’est 240 € de plus que le prix comptant du scooter.",
          },
        },
        {
          title: "Défi 07 : le coût du crédit",
          type: "qcm",
          instructions: "Déduire le coût du crédit à partir du montant remboursé.",
          payload: {
            question: "Noa rembourse 2 640 € pour un scooter qui vaut 2 400 € comptant. Combien coûte le crédit ?",
            choices: [
              { id: "240", label: "240 €" },
              { id: "0", label: "0 € : c’est un crédit « facile »" },
              { id: "2640", label: "2 640 €" },
            ],
            correctChoiceIds: ["240"],
            explanation: "2 640 − 2 400 = 240 €. Ce sont les intérêts et les frais, que le TAEG de 9,7 % résume en un pourcentage.",
          },
        },
        {
          title: "Jeu : avantage ou inconvénient du crédit",
          type: "sorting",
          instructions: "Comparer les avantages et les inconvénients d’un crédit à la consommation.",
          payload: {
            prompt: "Classe chaque phrase : avantage ou inconvénient du crédit à la consommation.",
            categories: [
              { id: "avantage", label: "Avantage" },
              { id: "inconvenient", label: "Inconvénient" },
            ],
            items: [
              { id: "tout-de-suite", label: "Acheter tout de suite le scooter indispensable pour aller travailler", categoryId: "avantage" },
              { id: "etaler", label: "Étaler le paiement en mensualités", categoryId: "avantage" },
              { id: "retractation", label: "Pouvoir se rétracter pendant 14 jours après la signature", categoryId: "avantage" },
              { id: "cher", label: "Payer plus cher que le prix comptant", categoryId: "inconvenient" },
              { id: "engage", label: "Engager son budget pendant 2 ans", categoryId: "inconvenient" },
              { id: "surendettement", label: "Risquer le surendettement en cumulant les crédits", categoryId: "inconvenient" },
            ],
            explanation: "Le crédit permet d’acheter tout de suite, mais il coûte plus cher et engage le budget. Il se compare toujours au prix comptant et à l’épargne.",
          },
        },
        {
          title: "Défi 08 : l’engrenage de Sami",
          type: "qcm",
          instructions: "Expliquer ce qui a conduit Sami au surendettement.",
          payload: {
            question: "Sami a pris un crédit auto, puis un crédit renouvelable, puis un nouveau crédit pour rembourser les deux premiers. Pourquoi est-il surendetté ?",
            choices: [
              { id: "cumul", label: "Il a cumulé les crédits : ses mensualités dépassent ce qui lui reste chaque mois" },
              { id: "epargne", label: "Il a trop épargné" },
              { id: "taeg", label: "Il a choisi un crédit sans TAEG" },
            ],
            correctChoiceIds: ["cumul"],
            explanation: "Rembourser un crédit avec un autre crédit aggrave la dette. Pour l’éviter : ne pas cumuler, vérifier que la mensualité laisse le budget équilibré, épargner d’abord.",
          },
        },
        {
          title: "Jeu : les mots de l’épargne et du crédit",
          type: "matching",
          instructions: "Définir chaque mot de la séance en le reliant à son sens.",
          payload: {
            prompt: "Relie chaque mot à sa définition.",
            pairs: [
              { id: "epargne", left: "Épargne", right: "Partie des recettes mise de côté" },
              { id: "interets", left: "Intérêts", right: "Ce que rapporte l’épargne, ou ce que coûte un crédit en plus" },
              { id: "mensualite", left: "Mensualité", right: "Somme remboursée chaque mois pour un crédit" },
              { id: "taeg", left: "TAEG", right: "Pourcentage qui regroupe tout ce que coûte un crédit" },
              { id: "surendettement", left: "Surendettement", right: "Situation où l’on ne peut plus rembourser ses dettes" },
              { id: "retractation", left: "Rétractation", right: "Droit d’annuler le crédit dans les 14 jours après la signature" },
            ],
            explanation: "Le TAEG est le chiffre qui permet de comparer deux offres de crédit : plus il est bas, moins le crédit coûte.",
          },
        },
        {
          title: "Défi 09 : le conseil à la collègue",
          type: "qcm",
          instructions: "Justifier, avec un calcul, le conseil donné à la collègue.",
          payload: {
            question: "Une collègue hésite : payer son scooter comptant après 8 mois d’épargne à 300 € par mois, ou signer aujourd’hui un crédit de 24 mensualités de 110 €. Quel conseil est le mieux justifié ?",
            choices: [
              { id: "epargne", label: "Épargner : à crédit, elle paierait 2 640 €, soit 240 € de plus, et engagerait son budget pendant 2 ans" },
              { id: "credit", label: "Le crédit : c’est le même prix, juste étalé" },
              { id: "deux", label: "Prendre deux crédits pour aller plus vite" },
            ],
            correctChoiceIds: ["epargne"],
            explanation: "Le calcul justifie le conseil : 24 × 110 = 2 640 €, contre 2 400 € comptant. Si le scooter est indispensable tout de suite, la mensualité doit laisser le budget équilibré.",
          },
        },
        {
          title: "Vrai ou faux : le crédit gratuit",
          type: "true_false",
          instructions: "Justifier la réponse à l’aide du calcul du coût du crédit.",
          payload: {
            statement: "Un crédit « facile » de 24 mensualités de 110 € pour un scooter à 2 400 € ne coûte rien de plus.",
            correctAnswer: false,
            explanation: "Faux : 24 × 110 = 2 640 €, soit 240 € de plus que le prix comptant.",
          },
        },
        {
          title: "Vrai ou faux : comparer les offres",
          type: "true_false",
          instructions: "Expliquer à quoi sert le TAEG.",
          payload: {
            statement: "Le TAEG est le chiffre à comparer entre deux offres de crédit.",
            correctAnswer: true,
            explanation: "Vrai : il regroupe les intérêts et les frais. À montant égal, l’offre au TAEG le plus bas coûte le moins cher.",
          },
        },
        {
          title: "Vrai ou faux : quatorze jours pour réfléchir",
          type: "true_false",
          instructions: "Indiquer si le délai de rétractation annoncé est exact.",
          payload: {
            statement: "Après la signature d’un crédit à la consommation, je dispose de 14 jours pour me rétracter.",
            correctAnswer: true,
            explanation: "Vrai : le crédit est un engagement réciproque, mais la loi laisse 14 jours pour revenir sur sa décision.",
          },
        },
        {
          title: "Vrai ou faux : l’épargne de précaution",
          type: "true_false",
          instructions: "Définir l’épargne de précaution pour vérifier l’affirmation.",
          payload: {
            statement: "L’épargne de précaution sert à acheter un scooter prévu depuis longtemps.",
            correctAnswer: false,
            explanation: "Faux : un achat prévu relève de l’épargne de projet. L’épargne de précaution sert aux imprévus : panne, soin, caution.",
          },
        },
      ],
    },
  ],
};
