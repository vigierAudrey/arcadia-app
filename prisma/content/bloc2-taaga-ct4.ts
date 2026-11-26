import type { InitialLearningSequence } from "./catalog-types";

// Séquence Bloc 2 de T AAGA — module CT4 « Établir une relation bienveillante et
// sécurisante avec le résident » (CT4.1 et CT4.2) du référentiel du CAP AAGA
// (arrêté du 6 février 2023, bloc n°2).
// Traçabilité complète des sources : docs/mapping-pedagogique-t-aaga-bloc2-s2-s6.md
//
// Contenu repris des séances 1, 2 et 3 de la séquence 2 de l’enseignante
// (CAP/CAP AAGA - Bloc 2/Sequences/Sequence_2). Les huit verbes de consigne
// (Identifier, Repérer, Classer, Citer, Indiquer, Formuler, Expliquer, Justifier)
// font l’objet d’une activité de décodage placée en tout début de séquence.
export const bloc2TAagaCt4Sequence: InitialLearningSequence = {
  title: "CT4. Communiquer et écouter la personne âgée",
  description:
    "Tu vas apprendre à parler, écouter et rassurer une personne âgée en adaptant tes mots, ton ton et ta posture à ses capacités, comme avec Mme Rose et M. Karim aux Glycines.",
  lessons: [
    {
      title: "Communiquer avec les mots, le ton et la posture",
      description:
        "Tu vas apprendre à accorder tes paroles et ton attitude pour rassurer la personne et l’inviter à participer sans lui imposer.",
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
              { id: "formuler", left: "Formuler", right: "Rédiger ou exprimer la réponse dans le contexte" },
              { id: "expliquer", left: "Expliquer", right: "Rendre clair et compréhensible un phénomène" },
              { id: "justifier", left: "Justifier", right: "Trouver les éléments qui montrent qu’une affirmation est vraie" },
            ],
            explanation:
              "Repérer le verbe avant de répondre permet de savoir ce qui est réellement attendu, à l’écrit comme à l’oral.",
          },
        },
        {
          title: "À retenir : trois façons de communiquer",
          type: "content",
          instructions: "Repérer les trois façons de communiquer présentées dans la fiche.",
          payload: {
            body: "La communication verbale utilise les mots, prononcés ou écrits.\n\nLa communication non verbale passe par le regard, les gestes, la distance et la posture.\n\nLe paraverbal, c’est la manière de parler : le ton, le volume, le débit et les pauses.\n\nMes paroles et mon attitude doivent transmettre le même message.\n\nJe donne des repères simples pour sécuriser la personne : je me présente, j’explique, je montre, je laisse du temps et je vérifie qu’elle a compris.\n\nJe sollicite la participation sans imposer l’activité. Un refus est accueilli sans pression.",
          },
        },
        {
          title: "Jeu : verbal, non verbal ou paraverbal",
          type: "sorting",
          instructions: "Classer chaque élément dans la façon de communiquer à laquelle il appartient.",
          payload: {
            prompt: "Un agent propose une activité à Mme Rose. Range chaque élément de son message.",
            categories: [
              { id: "verbal", label: "Verbal" },
              { id: "non_verbal", label: "Non verbal" },
              { id: "paraverbal", label: "Paraverbal" },
            ],
            items: [
              { id: "mots", label: "Les mots « Voulez-vous venir au jardin ? »", categoryId: "verbal" },
              { id: "carte", label: "Une carte écrite qui présente l’atelier", categoryId: "verbal" },
              { id: "regard", label: "Le regard posé sur Mme Rose", categoryId: "non_verbal" },
              { id: "hauteur", label: "La posture à hauteur de son visage", categoryId: "non_verbal" },
              { id: "geste", label: "Le geste qui montre la salle", categoryId: "non_verbal" },
              { id: "ton", label: "Le ton calme de la voix", categoryId: "paraverbal" },
              { id: "debit", label: "Le débit lent", categoryId: "paraverbal" },
              { id: "pause", label: "La pause pour laisser répondre", categoryId: "paraverbal" },
            ],
            explanation:
              "Le verbal correspond aux mots, le non verbal au corps et à la distance, le paraverbal à la manière de parler. Les trois doivent dire la même chose.",
          },
        },
        {
          title: "Jeu : trois scènes devant la salle d’animation",
          type: "matching",
          instructions: "Indiquer l’effet possible de chaque scène sur Mme Rose.",
          payload: {
            prompt: "Relie chaque scène observée à son effet possible sur Mme Rose.",
            pairs: [
              { id: "scene_a", left: "Mots simples, face à elle, l’agent attend sa réponse", right: "Elle comprend et peut choisir" },
              { id: "scene_b", left: "Mêmes mots, mais débit rapide, debout au-dessus d’elle, soupir", right: "Elle se sent pressée et peut se fermer" },
              { id: "scene_c", left: "Sourire, salle montrée sans explication, bras pris sans demander", right: "Elle ne sait pas ce qu’on attend et peut avoir peur" },
            ],
            explanation:
              "Un message cohérent, calme et respectueux facilite la compréhension et la sécurité. Toucher sans accord ou parler trop vite produit l’effet inverse.",
          },
        },
        {
          title: "Jeu : la grille des repères sécurisants",
          type: "sorting",
          instructions: "Repérer les attitudes qui sécurisent la personne et celles qui l’insécurisent.",
          payload: {
            prompt: "Range chaque attitude de l’agent.",
            categories: [
              { id: "securise", label: "Sécurise la personne" },
              { id: "insecurise", label: "Insécurise la personne" },
            ],
            items: [
              { id: "presenter", label: "Se présenter avant de parler de l’activité", categoryId: "securise" },
              { id: "montrer", label: "Montrer la tasse ou la carte d’activité en expliquant", categoryId: "securise" },
              { id: "attendre", label: "Laisser du temps pour répondre", categoryId: "securise" },
              { id: "verifier", label: "Vérifier qu’elle a compris", categoryId: "securise" },
              { id: "telephone", label: "Parler en regardant son téléphone", categoryId: "insecurise" },
              { id: "tirer", label: "Prendre le bras sans demander", categoryId: "insecurise" },
              { id: "insister", label: "Insister après un refus", categoryId: "insecurise" },
            ],
            explanation:
              "Un seul canal ne suffit pas toujours : on combine mots, geste qui montre, regard, distance adaptée et temps d’attente, sans infantiliser ni toucher sans accord.",
          },
        },
        {
          title: "Quiz : le débit de la voix",
          type: "qcm",
          instructions: "Identifier la façon de communiquer à laquelle appartient le débit de la voix.",
          payload: {
            question: "Le débit de la voix appartient à quelle façon de communiquer ?",
            choices: [
              { id: "paraverbal", label: "Au paraverbal" },
              { id: "verbal", label: "Au verbal" },
              { id: "non_verbal", label: "Au non verbal" },
            ],
            correctChoiceIds: ["paraverbal"],
            explanation:
              "Le débit, comme le ton, le volume et les pauses, décrit la manière de parler : c’est du paraverbal.",
          },
        },
        {
          title: "Quiz : Mme Rose refuse l’atelier jardin",
          type: "qcm",
          instructions: "Identifier la réponse professionnelle à un refus d’activité.",
          payload: {
            question: "Tu proposes l’atelier jardin à Mme Rose. Elle hésite puis refuse. Que fais-tu ?",
            choices: [
              { id: "respecter", label: "J’accepte son refus et je propose un autre moment ou une autre activité, avec son accord" },
              { id: "insister", label: "J’insiste : l’activité lui fera du bien" },
              { id: "emmener", label: "Je l’accompagne quand même jusqu’à la salle" },
              { id: "noter", label: "Je ne propose plus jamais d’activité" },
            ],
            correctChoiceIds: ["respecter"],
            explanation:
              "Le refus est accueilli sans pression. On cherche à comprendre et on propose une autre possibilité, sans imposer.",
          },
        },
        {
          title: "Quiz : les éléments non verbaux",
          type: "qcm",
          instructions: "Citer les éléments qui relèvent de la communication non verbale.",
          payload: {
            question: "Quels éléments relèvent de la communication non verbale ? Plusieurs réponses sont possibles.",
            choices: [
              { id: "regard", label: "Le regard" },
              { id: "posture", label: "La posture" },
              { id: "distance", label: "La distance" },
              { id: "volume", label: "Le volume de la voix" },
              { id: "mots", label: "Les mots choisis" },
            ],
            correctChoiceIds: ["regard", "posture", "distance"],
            explanation:
              "Regard, gestes, distance et posture sont non verbaux. Le volume est paraverbal, les mots sont verbaux.",
          },
        },
        {
          title: "Vrai ou faux : laisser un silence après une question",
          type: "true_false",
          instructions: "Expliquer pourquoi on attend après avoir posé une question.",
          payload: {
            statement: "Après une question, attendre quelques secondes laisse à la personne le temps de comprendre et de répondre.",
            correctAnswer: true,
            explanation: "Vrai : le temps de réponse fait partie des repères sécurisants. Une personne âgée peut avoir besoin de plus de temps.",
          },
        },
        {
          title: "Vrai ou faux : de bons mots suffisent",
          type: "true_false",
          instructions: "Justifier la réponse avec les trois façons de communiquer.",
          payload: {
            statement: "Si les mots sont polis, le ton et la posture n’ont aucune importance.",
            correctAnswer: false,
            explanation: "Faux : dans la scène B, les mots sont les mêmes que dans la scène A, mais le débit rapide, le soupir et la posture au-dessus de Mme Rose la mettent mal à l’aise.",
          },
        },
        {
          title: "Vrai ou faux : toucher pour guider",
          type: "true_false",
          instructions: "Indiquer ce qu’il faut faire avant de toucher la personne.",
          payload: {
            statement: "On peut prendre le bras d’une résidente pour la guider sans lui demander, si c’est pour son bien.",
            correctAnswer: false,
            explanation: "Faux : on explique d’abord et on demande l’accord. Toucher sans accord peut faire peur et ne respecte pas la personne.",
          },
        },
      ],
    },
    {
      title: "Adapter sa communication aux capacités de la personne",
      description:
        "Tu vas apprendre à choisir des repères adaptés à une personne malvoyante ou qui oublie les informations récentes.",
      activities: [
        {
          title: "À retenir : des repères selon les capacités",
          type: "content",
          instructions: "Repérer les adaptations utiles pour M. Karim et pour Mme Yvette.",
          payload: {
            body: "J’adapte ma communication aux capacités observées de la personne.\n\nM. Karim est malvoyant : il voit les forts contrastes, reconnaît les voix et se déplace avec sa canne. Je me nomme, je décris l’environnement et j’annonce un changement avant de déplacer un objet repère.\n\nMme Yvette oublie les informations récentes : je donne une information à la fois, avec une phrase courte. Je peux utiliser un pictogramme ou un repère stable, comme une horloge simple.\n\nJe répète calmement, sans tester ni juger la personne.\n\nUn outil accessible est contrasté, lisible, placé au même endroit, avec l’accord de la personne et sans information intime visible par tous.",
          },
        },
        {
          title: "Jeu : la bonne méthode pour chaque résident",
          type: "sorting",
          instructions: "Classer chaque méthode selon la personne à qui elle est utile.",
          payload: {
            prompt: "Range chaque méthode de communication. Attention : certaines ne conviennent à personne.",
            categories: [
              { id: "karim", label: "Utile pour M. Karim, malvoyant" },
              { id: "yvette", label: "Utile pour Mme Yvette, qui oublie" },
              { id: "aucun", label: "À éviter avec tous" },
            ],
            items: [
              { id: "nommer", label: "Se nommer en arrivant", categoryId: "karim" },
              { id: "decrire", label: "Décrire l’espace", categoryId: "karim" },
              { id: "annoncer", label: "Annoncer qu’un meuble a été déplacé", categoryId: "karim" },
              { id: "picto", label: "Montrer un pictogramme", categoryId: "yvette" },
              { id: "une_consigne", label: "Donner une consigne à la fois", categoryId: "yvette" },
              { id: "repeter", label: "Répéter calmement", categoryId: "yvette" },
              { id: "crier", label: "Crier", categoryId: "aucun" },
              { id: "tester", label: "Tester sa mémoire", categoryId: "aucun" },
            ],
            explanation:
              "Pour M. Karim, on compense la vision par la voix et la description. Pour Mme Yvette, on simplifie et on répète. Crier ou mettre la personne en échec n’est jamais une adaptation.",
          },
        },
        {
          title: "Jeu : relier le mot à sa définition",
          type: "matching",
          instructions: "Identifier la définition de chaque mot du lexique.",
          payload: {
            prompt: "Relie chaque mot à sa définition.",
            pairs: [
              { id: "malvoyance", left: "Malvoyance", right: "Diminution importante de la vision qui demande des adaptations" },
              { id: "neurocognitif", left: "Trouble neurocognitif", right: "Difficulté touchant la mémoire, l’attention ou la compréhension" },
              { id: "contraste", left: "Contraste", right: "Différence visible entre deux couleurs qui aide à repérer un objet" },
              { id: "pictogramme", left: "Pictogramme", right: "Dessin simple qui transmet une information" },
            ],
            explanation: "Ces quatre mots aident à choisir l’outil adapté à la capacité réelle de la personne.",
          },
        },
        {
          title: "Jeu : remplacer la mauvaise réponse",
          type: "matching",
          instructions: "Formuler une réponse adaptée à la place de chaque réaction maladroite.",
          payload: {
            prompt: "Relie chaque réaction maladroite à la réponse professionnelle qui la remplace.",
            pairs: [
              { id: "fort", left: "Parler très fort à M. Karim", right: "« Bonjour M. Karim, c’est Noa. Votre fauteuil est maintenant près de la fenêtre, à votre droite. »" },
              { id: "deja", left: "« Je vous l’ai déjà dit » à Mme Yvette", right: "« La salle à manger est au bout du couloir, près de la grande horloge. »" },
              { id: "tirer", left: "Tirer M. Karim par le bras", right: "« Voulez-vous que je vous accompagne ? Prenez mon bras si vous le souhaitez. »" },
            ],
            explanation:
              "On se présente, on explique avant d’agir, on demande l’accord et on répond sans reproche avec un repère stable.",
          },
        },
        {
          title: "Quiz : parler plus fort à M. Karim",
          type: "qcm",
          instructions: "Justifier l’adaptation qui convient à une personne malvoyante.",
          payload: {
            question: "M. Karim est malvoyant. Quelle adaptation est la plus utile ?",
            choices: [
              { id: "decrire", label: "Me nommer et décrire précisément l’espace" },
              { id: "fort", label: "Parler plus fort" },
              { id: "picto", label: "Lui montrer un petit pictogramme" },
              { id: "vite", label: "Le guider rapidement sans parler" },
            ],
            correctChoiceIds: ["decrire"],
            explanation:
              "La malvoyance concerne la vision, pas l’audition. On adapte surtout les repères verbaux et spatiaux, et on utilise de forts contrastes.",
          },
        },
        {
          title: "Quiz : la consigne pour Mme Yvette",
          type: "qcm",
          instructions: "Identifier la consigne la mieux adaptée à Mme Yvette.",
          payload: {
            question: "Mme Yvette demande pour la troisième fois où se trouve la salle à manger. Quelle réponse choisir ?",
            choices: [
              { id: "courte", label: "« La salle à manger est près de la grande horloge. »" },
              { id: "longue", label: "« Prenez le couloir, tournez à gauche après l’ascenseur, passez le salon, puis à droite. »" },
              { id: "reproche", label: "« Vous devriez vous en souvenir maintenant. »" },
              { id: "test", label: "« À votre avis, où est-elle ? »" },
            ],
            correctChoiceIds: ["courte"],
            explanation:
              "Une phrase courte avec une seule information et un repère stable aide Mme Yvette. Les reproches et les tests la mettent en échec.",
          },
        },
        {
          title: "Quiz : avant de guider M. Karim",
          type: "qcm",
          instructions: "Indiquer ce qu’il faut faire avant de guider M. Karim.",
          payload: {
            question: "Que faut-il faire avant de guider M. Karim ? Plusieurs réponses sont possibles.",
            choices: [
              { id: "presenter", label: "Me présenter" },
              { id: "expliquer", label: "Expliquer ce que je propose" },
              { id: "accord", label: "Demander son accord" },
              { id: "decider", label: "Décider seul de son trajet" },
            ],
            correctChoiceIds: ["presenter", "expliquer", "accord"],
            explanation:
              "Se présenter, expliquer et demander l’accord : M. Karim garde le choix de son déplacement.",
          },
        },
        {
          title: "Vrai ou faux : garder un repère au même endroit",
          type: "true_false",
          instructions: "Expliquer l’intérêt d’un repère stable.",
          payload: {
            statement: "Garder un repère toujours au même endroit facilite l’orientation et rassure la personne.",
            correctAnswer: true,
            explanation: "Vrai : un repère stable aide Mme Yvette à se repérer et M. Karim à retrouver ses affaires sans danger.",
          },
        },
        {
          title: "Vrai ou faux : afficher toutes les informations",
          type: "true_false",
          instructions: "Justifier la réponse avec le respect de la vie privée.",
          payload: {
            statement: "Sur un repère de chambre, on peut écrire les informations de santé du résident pour que tout le monde les voie.",
            correctAnswer: false,
            explanation: "Faux : l’outil donne une information utile sans donnée intime visible par tous, et il est placé avec l’accord de la personne.",
          },
        },
        {
          title: "Vrai ou faux : annoncer un objet déplacé",
          type: "true_false",
          instructions: "Indiquer ce qu’il faut faire quand un objet repère est déplacé.",
          payload: {
            statement: "Quand on déplace le fauteuil de M. Karim, il faut le lui annoncer et lui dire où il se trouve maintenant.",
            correctAnswer: true,
            explanation: "Vrai : une personne malvoyante se repère grâce à la place habituelle des objets. Un changement non annoncé peut provoquer une chute.",
          },
        },
      ],
    },
    {
      title: "Écouter les besoins, les attentes, les habitudes et le rythme",
      description:
        "Tu vas apprendre à faire parler Mme Rose avec des questions ouvertes, à reformuler et à noter fidèlement ce qu’elle souhaite.",
      activities: [
        {
          title: "À retenir : écouter avant de proposer",
          type: "content",
          instructions: "Repérer les quatre informations à recueillir pendant l’entretien.",
          payload: {
            body: "J’écoute la personne avant de proposer une solution.\n\nUn besoin est un élément nécessaire au bien-être ou à l’autonomie dans la situation.\n\nUne attente est un souhait exprimé par la personne sur son accompagnement.\n\nUne habitude est ce que la personne fait régulièrement. Le rythme de vie est l’organisation habituelle des moments de sa journée.\n\nUne question ouverte aide la personne à s’exprimer. La reformulation vérifie ce que j’ai compris, sans ajouter d’idée.\n\nJe laisse des silences. Je note les paroles exactes, sans jugement. Je propose une réponse, puis je vérifie l’accord de la personne.",
          },
        },
        {
          title: "Jeu : ce que dit Mme Rose",
          type: "sorting",
          instructions: "Classer chaque parole de Mme Rose dans le type d’information qu’elle donne.",
          payload: {
            prompt: "Range chaque parole de Mme Rose.",
            categories: [
              { id: "besoin", label: "Besoin" },
              { id: "attente", label: "Attente" },
              { id: "habitude", label: "Habitude ou rythme" },
            ],
            items: [
              { id: "calme", label: "« J’ai besoin d’un moment calme après le déjeuner. »", categoryId: "besoin" },
              { id: "fleurs", label: "« J’aimerais revoir les fleurs du patio. »", categoryId: "attente" },
              { id: "chambre", label: "« Aujourd’hui, je préfère rester dans ma chambre. »", categoryId: "attente" },
              { id: "soeur", label: "« Je téléphonais à ma sœur le mercredi. »", categoryId: "habitude" },
              { id: "lever", label: "« Je me lève habituellement vers sept heures. »", categoryId: "habitude" },
            ],
            explanation:
              "Le besoin est nécessaire au bien-être, l’attente est un souhait, l’habitude et le rythme décrivent ce qu’elle fait régulièrement et à quel moment.",
          },
        },
        {
          title: "Jeu : transformer les questions",
          type: "matching",
          instructions: "Formuler une question ouverte à la place de chaque question fermée ou orientée.",
          payload: {
            prompt: "Relie chaque question à améliorer à sa version ouverte.",
            pairs: [
              { id: "jardin", left: "« Vous voulez retourner au jardin, oui ? »", right: "« Qu’aimeriez-vous faire ce matin ? »" },
              { id: "triste", left: "« Vous êtes triste ? »", right: "« Comment souhaitez-vous passer ce moment ? »" },
              { id: "visio", left: "« Votre fille préfère la visioconférence ? »", right: "« Quel moyen préférez-vous pour joindre votre famille ? »" },
            ],
            explanation:
              "Une question ouverte laisse la personne répondre avec ses mots. Une question orientée lui souffle la réponse ou parle à la place de quelqu’un d’autre.",
          },
        },
        {
          title: "Jeu : la grille de recueil",
          type: "sorting",
          instructions: "Repérer ce qui est une parole de Mme Rose et ce qui est une proposition de l’agent.",
          payload: {
            prompt: "Dans la grille, on sépare les paroles de la personne des propositions professionnelles. Range chaque ligne.",
            categories: [
              { id: "parole", label: "Parole de Mme Rose" },
              { id: "proposition", label: "Proposition à vérifier avec elle" },
            ],
            items: [
              { id: "p_patio", label: "« J’aime le patio le matin. »", categoryId: "parole" },
              { id: "p_groupe", label: "« Je n’aime pas les grands groupes. »", categoryId: "parole" },
              { id: "p_mercredi", label: "« Je voudrais appeler ma sœur le mercredi. »", categoryId: "parole" },
              { id: "r_patio", label: "Passer au patio le matin, seule ou en petit groupe", categoryId: "proposition" },
              { id: "r_appel", label: "Prévoir un appel téléphonique le mercredi", categoryId: "proposition" },
            ],
            explanation:
              "Séparer les paroles des propositions évite d’interpréter. La proposition est ensuite soumise au choix de Mme Rose et transmise pour le suivi.",
          },
        },
        {
          title: "Quiz : la question qui fait parler",
          type: "qcm",
          instructions: "Identifier la question qui favorise l’expression de Mme Rose.",
          payload: {
            question: "Quelle question aide le plus Mme Rose à s’exprimer ?",
            choices: [
              { id: "ouverte", label: "« Qu’aimeriez-vous faire ce matin ? »" },
              { id: "fermee", label: "« Vous voulez sortir ? »" },
              { id: "orientee", label: "« Vous venez à l’animation, comme d’habitude ? »" },
            ],
            correctChoiceIds: ["ouverte"],
            explanation: "La question ouverte ne se répond pas par oui ou non : elle laisse Mme Rose dire ce qu’elle souhaite.",
          },
        },
        {
          title: "Quiz : à quoi sert la reformulation",
          type: "qcm",
          instructions: "Indiquer le rôle de la reformulation.",
          payload: {
            question: "À quoi sert la reformulation pendant l’entretien ?",
            choices: [
              { id: "verifier", label: "À vérifier que j’ai bien compris, sans modifier les paroles" },
              { id: "ajouter", label: "À ajouter mon avis sur ce qu’elle devrait faire" },
              { id: "convaincre", label: "À la convaincre de participer" },
              { id: "abreger", label: "À terminer l’entretien plus vite" },
            ],
            correctChoiceIds: ["verifier"],
            explanation: "Reformuler, c’est répéter avec ses mots pour vérifier le sens, puis attendre que la personne valide.",
          },
        },
        {
          title: "Quiz : « Je me couche vers 21 heures »",
          type: "qcm",
          instructions: "Identifier ce que décrit cette parole.",
          payload: {
            question: "Mme Rose dit : « Je me couche vers 21 heures. » Que décrit cette parole ?",
            choices: [
              { id: "habitude", label: "Une habitude et un élément de son rythme de vie" },
              { id: "besoin", label: "Un besoin urgent" },
              { id: "refus", label: "Un refus d’activité" },
            ],
            correctChoiceIds: ["habitude"],
            explanation: "Elle décrit ce qu’elle fait régulièrement et à quel moment : c’est une habitude qui fait partie de son rythme de vie.",
          },
        },
        {
          title: "Vrai ou faux : proposer avant d’écouter",
          type: "true_false",
          instructions: "Justifier la réponse avec la démarche d’écoute.",
          payload: {
            statement: "Le dossier dit que Mme Rose aime le jardinage : on peut l’inscrire à l’atelier jardin sans lui demander.",
            correctAnswer: false,
            explanation: "Faux : le dossier ne dit pas ce qu’elle souhaite aujourd’hui. Il faut d’abord recueillir et vérifier ses besoins et ses attentes.",
          },
        },
        {
          title: "Vrai ou faux : noter les paroles exactes",
          type: "true_false",
          instructions: "Expliquer pourquoi on note les paroles exactes de la personne.",
          payload: {
            statement: "On note les paroles exactes de la personne avant toute interprétation.",
            correctAnswer: true,
            explanation: "Vrai : une parole relevée fidèlement évite de mettre ses propres idées à la place de celles de la personne.",
          },
        },
        {
          title: "Vrai ou faux : le silence gêne l’entretien",
          type: "true_false",
          instructions: "Indiquer le rôle du silence dans un entretien.",
          payload: {
            statement: "Pendant un entretien, il faut éviter tout silence et enchaîner les questions.",
            correctAnswer: false,
            explanation: "Faux : le silence laisse à la personne le temps de réfléchir et de répondre. Il fait partie de l’écoute.",
          },
        },
      ],
    },
  ],
};
