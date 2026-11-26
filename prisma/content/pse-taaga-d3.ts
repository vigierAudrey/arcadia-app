import type { InitialLearningSequence } from "./catalog-types";

// Séquence PSE de T AAGA — module D3 « Les achats » du programme de PSE en CAP.
// Traçabilité complète des sources : docs/mapping-pedagogique-t-aaga-seq3-6.md
//
// Contenu repris des séances 5 et 6 de la séquence 6 de l’enseignante
// (CAP/CAP AAGA - PSE/Sequences/Sequence_6). Les huit verbes de consigne
// (Identifier, Repérer, Classer, Indiquer, Déduire, Comparer, Expliquer,
// Justifier) font l’objet d’une activité de décodage placée en tout début de
// séquence.
//
// Correction de l’enseignante reprise : seuls AB, Label Rouge et AOP (avec IGP
// et STG) sont des signes officiels de qualité et d’origine ; le commerce
// équitable est garanti par des labels privés contrôlés. Les dates des produits
// du tri DLC/DDM (hors crème et poisson, cités par le cours) sont des supports
// fictifs construits pour l’exercice.
export const pseTAagaD3Sequence: InitialLearningSequence = {
  title: "D3. Les achats",
  description:
    "Tu vas apprendre à acheter en ligne sans te faire avoir et à lire une étiquette alimentaire, pour tes courses comme pour les repas des résidents.",
  lessons: [
    {
      title: "Repérer les pièges des achats en ligne",
      description:
        "Tu vas apprendre tes droits quand tu achètes sur internet et à reconnaître un site frauduleux.",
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
              { id: "classer", left: "Classer", right: "Ranger des éléments dans l’ordre ou la manière indiquée" },
              { id: "indiquer", left: "Indiquer", right: "Donner un renseignement" },
              { id: "deduire", left: "Déduire", right: "Établir une conséquence logique" },
              { id: "comparer", left: "Comparer", right: "Présenter les points communs et les différences" },
              { id: "expliquer", left: "Expliquer", right: "Rendre clair et compréhensible un phénomène" },
              { id: "justifier", left: "Justifier", right: "Trouver dans ses connaissances ou les documents la preuve d’une affirmation" },
            ],
            explanation: "Ces huit verbes reviennent dans toute la séquence. Repérer le verbe avant de répondre permet de savoir ce qui est vraiment attendu.",
          },
        },
        {
          title: "À retenir : acheter en ligne sans se faire avoir",
          type: "content",
          instructions: "Repérer les signes d’un site frauduleux présentés dans la fiche.",
          payload: {
            body: "Noa compare en ligne des casques de scooter. Un site inconnu propose le casque à moitié prix : « Stock limité, payez par virement ! » Sa collègue des Glycines le prévient : « Trop beau pour être vrai… vérifie avant de payer ! »\n\nLe e-commerce, c’est l’achat et la vente de produits ou de services sur internet.\nSes avantages : beaucoup de choix, des prix faciles à comparer, l’achat à toute heure, la livraison.\nSes inconvénients : pas d’essai possible, des arnaques, des retours parfois payants, des achats impulsifs.\n\nLes CGV (CGV signifie conditions générales de vente) fixent les règles de la vente : prix, livraison, retour, remboursement. Je les lis avant de payer.\n\nPour un achat à distance, j’ai 14 jours à compter de la réception du produit pour me rétracter, c’est-à-dire annuler l’achat, sans me justifier. C’est le délai de rétractation. Je renvoie ensuite le produit dans les 14 jours ; les frais de retour peuvent être à ma charge. Je suis remboursé au plus tard 14 jours après ma demande, mais le vendeur peut attendre d’avoir récupéré le produit. Exceptions : les produits personnalisés et les produits d’hygiène descellés.\n\nLa rétractation ne s’applique pas aux achats en magasin, sauf geste commercial.\n\nDeux sites pour le même casque :\n• site A : boutique connue, casque homologué à 89 €, mentions légales complètes, paiement par carte sécurisé, avis nombreux et nuancés, retour gratuit 30 jours ;\n• site B : créé récemment, « même » casque à 39 €, aucune mention légale, fautes d’orthographe, paiement par virement uniquement, « plus que 2 en stock ! », avis tous parfaits publiés le même jour.\n\nLes mentions légales sont les informations obligatoires qui identifient le vendeur : nom, adresse, numéro d’immatriculation.\n\nSignes d’arnaque : prix anormalement bas, paiement par virement exigé, pas de mentions légales, urgence artificielle, avis tous parfaits, fautes.\n\nJe hiérarchise mes critères de choix : la sécurité du paiement et la fiabilité du vendeur d’abord, le prix ensuite. Pour un équipement de sécurité comme un casque, l’homologation passe avant l’économie.",
          },
        },
        {
          title: "Jeu : avantage ou inconvénient du e-commerce",
          type: "sorting",
          instructions: "Classer chaque élément : avantage ou inconvénient du e-commerce.",
          payload: {
            prompt: "Classe chaque élément dans la bonne colonne.",
            categories: [
              { id: "avantage", label: "Avantage" },
              { id: "inconvenient", label: "Inconvénient" },
            ],
            items: [
              { id: "choix", label: "Beaucoup de choix", categoryId: "avantage" },
              { id: "comparer", label: "Des prix faciles à comparer", categoryId: "avantage" },
              { id: "heure", label: "Acheter à toute heure, même après un poste du soir", categoryId: "avantage" },
              { id: "livraison", label: "La livraison à domicile", categoryId: "avantage" },
              { id: "essai", label: "Impossible d’essayer le casque avant de l’acheter", categoryId: "inconvenient" },
              { id: "arnaque", label: "Le risque de tomber sur un site frauduleux", categoryId: "inconvenient" },
              { id: "retours", label: "Des frais de retour parfois à payer", categoryId: "inconvenient" },
              { id: "impulsif", label: "Les achats impulsifs en un clic", categoryId: "inconvenient" },
            ],
            explanation: "Le e-commerce est pratique, mais il demande de la vigilance. L’inconvénient le plus risqué est le virement à un vendeur inconnu.",
          },
        },
        {
          title: "Défi 01 : le délai de rétractation",
          type: "qcm",
          instructions: "Indiquer le délai de rétractation pour un achat en ligne.",
          payload: {
            question: "Pour un achat en ligne, de combien de temps disposes-tu pour te rétracter sans te justifier ?",
            choices: [
              { id: "14", label: "14 jours à compter de la réception du produit" },
              { id: "48h", label: "48 heures après la commande" },
              { id: "aucun", label: "Aucun délai : un achat en ligne est définitif" },
            ],
            correctChoiceIds: ["14"],
            explanation: "Le délai de rétractation est de 14 jours à compter de la réception, sans avoir à se justifier.",
          },
        },
        {
          title: "Défi 02 : Noa est-il dans les délais",
          type: "qcm",
          instructions: "Déduire si Noa peut encore se rétracter.",
          payload: {
            question: "Noa a reçu son casque le 3 du mois. Le 12, il demande à se rétracter. Est-il dans les délais ?",
            choices: [
              { id: "oui", label: "Oui : sa demande arrive 9 jours après la réception, moins de 14 jours" },
              { id: "non", label: "Non : le délai commence le jour de la commande" },
              { id: "jamais", label: "Non : on ne peut jamais se rétracter pour un casque" },
            ],
            correctChoiceIds: ["oui"],
            explanation: "Du 3 au 12, il s’écoule 9 jours. Le délai de 14 jours court à partir de la réception : Noa est dans les délais.",
          },
        },
        {
          title: "Défi 03 : ce que disent les CGV",
          type: "qcm",
          instructions: "Repérer dans les CGV le délai de remboursement.",
          payload: {
            question: "D’après les CGV, quand Noa est-il remboursé après sa demande de rétractation ?",
            choices: [
              { id: "14", label: "Au plus tard 14 jours après sa demande, le vendeur pouvant attendre de récupérer le casque" },
              { id: "jour", label: "Le jour même, avant d’avoir renvoyé le casque" },
              { id: "an", label: "Dans un délai d’un an" },
            ],
            correctChoiceIds: ["14"],
            explanation: "Le remboursement intervient au plus tard 14 jours après la demande. Le vendeur peut attendre d’avoir récupéré le produit. Les frais de retour peuvent rester à la charge du client.",
          },
        },
        {
          title: "Jeu : site A ou site B",
          type: "sorting",
          instructions: "Repérer les signes d’alerte en classant chaque information.",
          payload: {
            prompt: "Classe chaque information : signe de site fiable, ou signe d’alerte.",
            categories: [
              { id: "fiable", label: "Signe de site fiable" },
              { id: "alerte", label: "Signe d’alerte" },
            ],
            items: [
              { id: "mentions", label: "Mentions légales complètes", categoryId: "fiable" },
              { id: "carte", label: "Paiement par carte sécurisé", categoryId: "fiable" },
              { id: "avis-nuances", label: "Des avis nombreux et nuancés", categoryId: "fiable" },
              { id: "homologue", label: "Casque homologué", categoryId: "fiable" },
              { id: "virement", label: "Paiement par virement uniquement", categoryId: "alerte" },
              { id: "prix", label: "Le casque à 39 € au lieu de 89 €", categoryId: "alerte" },
              { id: "stock", label: "« Plus que 2 en stock ! »", categoryId: "alerte" },
              { id: "avis-parfaits", label: "Des avis tous parfaits publiés le même jour", categoryId: "alerte" },
              { id: "sans-mentions", label: "Aucune mention légale", categoryId: "alerte" },
              { id: "fautes", label: "Des fautes d’orthographe partout", categoryId: "alerte" },
            ],
            explanation: "Un seul signe d’alerte doit faire hésiter. Plusieurs signes ensemble montrent une arnaque probable : en cas de doute, ne pas commander.",
          },
        },
        {
          title: "Défi 04 : le premier critère",
          type: "qcm",
          instructions: "Justifier pourquoi le prix n’est pas le premier critère pour un casque.",
          payload: {
            question: "Pourquoi le prix n’est-il pas le premier critère pour choisir un casque de scooter ?",
            choices: [
              { id: "securite", label: "C’est un équipement de sécurité : l’homologation et la fiabilité du vendeur passent avant l’économie" },
              { id: "cher", label: "Parce que le plus cher est toujours le meilleur" },
              { id: "couleur", label: "Parce que la couleur compte plus que le prix" },
            ],
            correctChoiceIds: ["securite"],
            explanation: "Hiérarchiser les critères, c’est les classer par importance. Pour un casque : paiement sécurisé et vendeur fiable, casque homologué, puis prix.",
          },
        },
        {
          title: "Défi 05 : la blouse à moitié prix",
          type: "qcm",
          instructions: "Identifier les vérifications à faire avant de commander la blouse.",
          payload: {
            question: "Une collègue veut commander une blouse professionnelle sur un site inconnu, à moitié prix, paiement par virement, « offre valable 1 heure ». Que doit-elle vérifier ? Plusieurs réponses sont possibles.",
            choices: [
              { id: "mentions", label: "Les mentions légales et les avis" },
              { id: "carte", label: "La possibilité de payer par carte sur un site sécurisé" },
              { id: "comparer", label: "Le prix sur un site connu, en ignorant le compte à rebours" },
              { id: "vite", label: "Rien : il faut commander vite avant la fin de l’offre" },
            ],
            correctChoiceIds: ["mentions", "carte", "comparer"],
            explanation: "Le compte à rebours sert à empêcher de réfléchir. Un virement à un inconnu ne laisse aucun recours si la blouse n’arrive jamais.",
          },
        },
        {
          title: "Jeu : les mots des achats en ligne",
          type: "matching",
          instructions: "Identifier le sens exact de chaque mot de la séance.",
          payload: {
            prompt: "Relie chaque mot à sa définition.",
            pairs: [
              { id: "ecommerce", left: "E-commerce", right: "Achat et vente de produits ou de services sur internet" },
              { id: "cgv", left: "CGV", right: "Règles de la vente : prix, livraison, retour, remboursement" },
              { id: "retractation", left: "Délai de rétractation", right: "14 jours pour annuler un achat à distance sans se justifier" },
              { id: "mentions", left: "Mentions légales", right: "Informations obligatoires qui identifient le vendeur" },
              { id: "critere", left: "Critère de choix", right: "Élément qui sert à comparer des produits : sécurité, prix, qualité" },
            ],
            explanation: "Ces mots permettent de lire des CGV et d’argumenter un choix d’achat.",
          },
        },
        {
          title: "Vrai ou faux : la rétractation en magasin",
          type: "true_false",
          instructions: "Comparer un achat en ligne et un achat en magasin.",
          payload: {
            statement: "Le délai de rétractation de 14 jours s’applique aussi aux achats faits en magasin.",
            correctAnswer: false,
            explanation: "Faux : il concerne les achats à distance, comme sur internet. En magasin, un échange ou un remboursement n’est qu’un geste commercial.",
          },
        },
        {
          title: "Vrai ou faux : se justifier",
          type: "true_false",
          instructions: "Indiquer si l’acheteur doit donner une raison pour se rétracter.",
          payload: {
            statement: "Pour me rétracter après un achat en ligne, je n’ai pas besoin de donner de raison.",
            correctAnswer: true,
            explanation: "Vrai : le délai de rétractation permet d’annuler sans se justifier, dans les 14 jours après la réception.",
          },
        },
        {
          title: "Vrai ou faux : le virement",
          type: "true_false",
          instructions: "Justifier la réponse à partir des signes d’arnaque.",
          payload: {
            statement: "Payer par virement un vendeur inconnu est aussi sûr que payer par carte sur un site sécurisé.",
            correctAnswer: false,
            explanation: "Faux : un virement à un inconnu ne permet aucun recours si le produit n’arrive jamais. Exiger un virement est un signe d’arnaque.",
          },
        },
        {
          title: "Vrai ou faux : lire les CGV",
          type: "true_false",
          instructions: "Expliquer pourquoi lire les CGV avant de payer.",
          payload: {
            statement: "Les CGV indiquent les règles de retour et de remboursement : il faut les lire avant de payer.",
            correctAnswer: true,
            explanation: "Vrai : elles fixent les règles de la vente. On y trouve le délai de rétractation, les frais de retour et le délai de remboursement.",
          },
        },
      ],
    },
    {
      title: "Identifier les informations utiles d’une étiquette",
      description:
        "Tu vas apprendre à lire les dates, les allergènes et les labels d’un produit, pour tes courses et pour les repas des résidents.",
      activities: [
        {
          title: "À retenir : bien lire une étiquette",
          type: "content",
          instructions: "Repérer les informations utiles d’une étiquette alimentaire présentées dans la fiche.",
          payload: {
            body: "Premières courses pour le studio de Noa. Aux Glycines, il a vu l’importance des dates et des allergènes pour les résidents. Devant le rayon : deux yaourts, deux prix, deux étiquettes. Et cette crème dont la date est dépassée de 2 jours, il la jette ?\n\nDeux dates à ne pas confondre :\n• la DLC (DLC signifie date limite de consommation) : « à consommer jusqu’au ». C’est une date de sécurité : après, le produit peut être dangereux, je le jette ;\n• la DDM (DDM signifie date de durabilité minimale) : « à consommer de préférence avant ». C’est une date de qualité : après, le produit peut perdre du goût mais reste sans danger si l’emballage est intact.\n\nLes ingrédients sont listés du plus abondant au moins abondant : le premier est celui qu’il y a le plus.\n\nUn allergène est une substance qui peut déclencher une allergie. Les 14 allergènes majeurs sont mis en évidence dans la liste des ingrédients, souvent en majuscules ou en gras. C’est un réflexe vital, pour moi et pour les résidents.\n\nJe respecte les conditions de stockage indiquées sur l’emballage : « à conserver au sec », « à conserver au frais ».\n\nLe Nutri-Score est un logo de A à E qui compare la qualité nutritionnelle de produits d’un même rayon. A est la meilleure note, E la moins bonne.\n\nL’étiquette du gâteau choco-noisettes : sucre, farine de BLÉ, ŒUFS, huile de palme, NOISETTES 8 %, chocolat 7 % (cacao, sucre, LAIT), sirop de glucose, poudres à lever, arômes. Peut contenir des traces de SOJA. Nutri-Score D. À conserver au sec. À consommer de préférence avant fin juin de l’année prochaine.\n\nLes signes officiels de qualité et d’origine, contrôlés :\n• AB (AB signifie agriculture biologique) : production sans pesticides ni engrais de synthèse ;\n• Label Rouge : qualité supérieure ;\n• AOP (AOP signifie appellation d’origine protégée) : produit élaboré dans un terroir précis, selon un savoir-faire reconnu.\nLe commerce équitable garantit une rémunération plus juste des producteurs, par des labels contrôlés.\n\nUn slogan comme « 100 % gourmand » n’est pas un label.",
          },
        },
        {
          title: "Jeu : DLC ou DDM",
          type: "sorting",
          instructions: "Classer chaque produit selon la date qu’il porte.",
          payload: {
            prompt: "Classe chaque produit : il porte une DLC, ou une DDM.",
            categories: [
              { id: "dlc", label: "DLC : à consommer jusqu’au" },
              { id: "ddm", label: "DDM : à consommer de préférence avant" },
            ],
            items: [
              { id: "creme", label: "Crème fraîche", categoryId: "dlc" },
              { id: "yaourt", label: "Yaourt", categoryId: "dlc" },
              { id: "jambon", label: "Jambon en tranches", categoryId: "dlc" },
              { id: "poisson", label: "Poisson frais", categoryId: "dlc" },
              { id: "pates", label: "Pâtes", categoryId: "ddm" },
              { id: "chocolat", label: "Tablette de chocolat", categoryId: "ddm" },
              { id: "gateau", label: "Gâteau sec choco-noisettes", categoryId: "ddm" },
            ],
            explanation: "Les produits frais, qui se gâtent vite, portent une DLC. Les produits secs ou stables portent une DDM.",
          },
        },
        {
          title: "Jeu : je jette ou je consomme",
          type: "sorting",
          instructions: "Déduire, pour chaque produit, s’il se consomme encore ou se jette.",
          payload: {
            prompt: "Nous sommes le 15 du mois. Classe chaque produit, emballage intact.",
            categories: [
              { id: "consommer", label: "Je peux le consommer" },
              { id: "jeter", label: "Je le jette" },
            ],
            items: [
              { id: "creme", label: "Crème : DLC le 13", categoryId: "jeter" },
              { id: "poisson", label: "Poisson : DLC le 14", categoryId: "jeter" },
              { id: "yaourt", label: "Yaourt : DLC le 18", categoryId: "consommer" },
              { id: "jambon", label: "Jambon : DLC le 16", categoryId: "consommer" },
              { id: "pates", label: "Pâtes : DDM dépassée depuis le 10", categoryId: "consommer" },
              { id: "chocolat", label: "Chocolat : DDM à la fin de l’année", categoryId: "consommer" },
            ],
            explanation: "Une DLC dépassée, même d’un jour, impose de jeter : c’est une date de sécurité. Une DDM dépassée n’est pas dangereuse si l’emballage est intact : jeter serait du gaspillage.",
          },
        },
        {
          title: "Défi 06 : les allergènes du gâteau",
          type: "qcm",
          instructions: "Repérer les allergènes sur l’étiquette du gâteau.",
          payload: {
            question: "Étiquette : sucre, farine de BLÉ, ŒUFS, huile de palme, NOISETTES, chocolat (cacao, sucre, LAIT), sirop de glucose. Peut contenir des traces de SOJA. Quels allergènes repères-tu ? Plusieurs réponses sont possibles.",
            choices: [
              { id: "ble", label: "Le blé" },
              { id: "oeufs", label: "Les œufs" },
              { id: "noisettes", label: "Les noisettes" },
              { id: "lait", label: "Le lait" },
              { id: "soja", label: "Des traces de soja" },
              { id: "sucre", label: "Le sucre" },
            ],
            correctChoiceIds: ["ble", "oeufs", "noisettes", "lait", "soja"],
            explanation: "Les allergènes sont mis en évidence en majuscules. Le sucre n’est pas un allergène. Les traces possibles de soja comptent aussi pour une personne allergique.",
          },
        },
        {
          title: "Défi 07 : l’ingrédient principal",
          type: "qcm",
          instructions: "Identifier l’ingrédient principal du gâteau.",
          payload: {
            question: "Les ingrédients du gâteau commencent par : sucre, farine de blé, œufs… Quel est l’ingrédient le plus abondant ?",
            choices: [
              { id: "sucre", label: "Le sucre" },
              { id: "noisettes", label: "Les noisettes" },
              { id: "chocolat", label: "Le chocolat" },
            ],
            correctChoiceIds: ["sucre"],
            explanation: "Les ingrédients sont listés du plus abondant au moins abondant. Le sucre est en premier : c’est l’ingrédient principal. Les noisettes ne font que 8 % et le chocolat 7 %.",
          },
        },
        {
          title: "Défi 08 : le Nutri-Score D",
          type: "qcm",
          instructions: "Expliquer ce que signifie le Nutri-Score D du gâteau.",
          payload: {
            question: "Le gâteau a un Nutri-Score D. Que signifie cette note ?",
            choices: [
              { id: "faible", label: "Sa qualité nutritionnelle est faible par rapport aux produits du même rayon" },
              { id: "date", label: "Il doit être consommé avant le mois de décembre" },
              { id: "bio", label: "Il est issu de l’agriculture biologique" },
            ],
            correctChoiceIds: ["faible"],
            explanation: "Le Nutri-Score va de A à E. D indique une qualité nutritionnelle faible : ici beaucoup de sucre et de matières grasses.",
          },
        },
        {
          title: "Jeu : le sens de chaque label",
          type: "matching",
          instructions: "Identifier la signification de chaque label.",
          payload: {
            prompt: "Relie chaque signe à ce qu’il garantit.",
            pairs: [
              { id: "ab", left: "AB", right: "Production sans pesticides ni engrais de synthèse" },
              { id: "rouge", left: "Label Rouge", right: "Qualité supérieure" },
              { id: "aop", left: "AOP", right: "Produit d’un terroir précis, selon un savoir-faire reconnu" },
              { id: "equitable", left: "Commerce équitable", right: "Rémunération plus juste des producteurs" },
              { id: "slogan", left: "« 100 % gourmand »", right: "Un slogan publicitaire, pas un label" },
            ],
            explanation: "AB, Label Rouge et AOP sont des signes officiels contrôlés. Un slogan n’engage à rien : il ne garantit ni qualité ni origine.",
          },
        },
        {
          title: "Défi 09 : deux yaourts",
          type: "qcm",
          instructions: "Comparer deux yaourts à l’aide de leur Nutri-Score.",
          payload: {
            question: "Le yaourt 1 a un Nutri-Score A, le yaourt 2 un Nutri-Score C. Que peux-tu en conclure ?",
            choices: [
              { id: "a", label: "Le yaourt 1 a une meilleure qualité nutritionnelle que le yaourt 2" },
              { id: "c", label: "Le yaourt 2 est meilleur, car C vient après A" },
              { id: "prix", label: "Le yaourt 1 est forcément moins cher" },
            ],
            correctChoiceIds: ["a"],
            explanation: "A est la meilleure note du Nutri-Score. Il compare la qualité nutritionnelle, pas le prix ni l’origine : ces critères se regardent à part.",
          },
        },
        {
          title: "Défi 10 : le goûter des Glycines",
          type: "qcm",
          instructions: "Justifier la bonne décision pour chaque produit du goûter.",
          payload: {
            question: "Pour le goûter des résidents, des biscuits ont une DDM dépassée de 10 jours, emballage intact, et une crème dessert une DLC dépassée de 2 jours. Une collègue veut tout jeter, une autre tout servir. Que fais-tu ?",
            choices: [
              { id: "tri", label: "Je jette la crème, date de sécurité dépassée, et je garde les biscuits, date de qualité" },
              { id: "tout-jeter", label: "Je jette tout, par précaution" },
              { id: "tout-servir", label: "Je sers tout, deux jours ce n’est rien" },
            ],
            correctChoiceIds: ["tri"],
            explanation: "Servir la crème exposerait des résidents fragiles à une intoxication alimentaire. Les biscuits restent sans danger : les jeter serait du gaspillage. On décide produit par produit.",
          },
        },
        {
          title: "Vrai ou faux : la DLC dépassée",
          type: "true_false",
          instructions: "Justifier la réponse à partir du sens de la DLC.",
          payload: {
            statement: "Un produit dont la DLC est dépassée de 2 jours peut encore être consommé sans risque.",
            correctAnswer: false,
            explanation: "Faux : la DLC est une date de sécurité. Une fois dépassée, le produit peut être dangereux : il se jette.",
          },
        },
        {
          title: "Vrai ou faux : la DDM dépassée",
          type: "true_false",
          instructions: "Expliquer ce que devient un produit après sa DDM.",
          payload: {
            statement: "Des pâtes dont la DDM est dépassée restent consommables si l’emballage est intact.",
            correctAnswer: true,
            explanation: "Vrai : la DDM est une date de qualité. Le produit peut perdre un peu de goût, mais il reste sans danger.",
          },
        },
        {
          title: "Vrai ou faux : l’ordre des ingrédients",
          type: "true_false",
          instructions: "Indiquer ce que montre l’ordre des ingrédients.",
          payload: {
            statement: "Sur une étiquette, le premier ingrédient de la liste est celui qu’il y a le plus.",
            correctAnswer: true,
            explanation: "Vrai : les ingrédients sont classés par quantité décroissante.",
          },
        },
        {
          title: "Vrai ou faux : le slogan gourmand",
          type: "true_false",
          instructions: "Comparer un slogan et un label officiel.",
          payload: {
            statement: "La mention « 100 % gourmand » sur un paquet est un label de qualité.",
            correctAnswer: false,
            explanation: "Faux : c’est un slogan publicitaire. Les signes officiels de qualité et d’origine, comme AB, Label Rouge ou AOP, sont contrôlés.",
          },
        },
      ],
    },
  ],
};
