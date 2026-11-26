import type { InitialLearningSequence } from "./catalog-types";

// Séquence Bloc 2 de T AAGA — compétence C2.1.3 « Contribuer aux activités
// motrices » du référentiel du CAP AAGA (arrêté du 6 février 2023, bloc n°2).
// Traçabilité complète des sources : docs/mapping-pedagogique-t-aaga-bloc2-s2-s6.md
//
// Contenu repris des séances 1, 2 et 3 de la séquence 4 de l’enseignante
// (CAP/CAP AAGA - Bloc 2/Sequences/Sequence_4). Les huit verbes de consigne
// (Identifier, Repérer, Classer, Citer, Indiquer, Nommer, Expliquer, Justifier)
// font l’objet d’une activité de décodage en début de séquence.
export const bloc2TAagaC213Sequence: InitialLearningSequence = {
  title: "C2.1.3. Accompagner la mobilité et les déplacements",
  description:
    "Tu vas apprendre à repérer ce qui gêne les déplacements des résidents des Glycines, à vérifier leurs aides à la marche et à les accompagner sans jamais les porter ni les tirer.",
  lessons: [
    {
      title: "Repérer les troubles de l’appareil locomoteur",
      description:
        "Tu vas apprendre à reconnaître les signes de l’arthrose, de l’arthrite, de l’ostéoporose et des troubles de l’équilibre pour adapter ton aide.",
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
              { id: "nommer", left: "Nommer", right: "Donner un nom" },
              { id: "expliquer", left: "Expliquer", right: "Rendre clair et compréhensible un phénomène" },
              { id: "justifier", left: "Justifier", right: "Trouver les éléments qui montrent qu’une affirmation est vraie" },
            ],
            explanation:
              "Repérer le verbe avant de répondre permet de savoir ce qui est réellement attendu, à l’écrit comme à l’oral.",
          },
        },
        {
          title: "À retenir : quatre troubles, quatre adaptations",
          type: "content",
          instructions: "Repérer les signes et l’adaptation de chaque trouble.",
          payload: {
            body: "L’arthrose peut se manifester par une douleur mécanique, une raideur au démarrage, une mobilité réduite et parfois des déformations. Je laisse du temps, je ne force pas une articulation et je propose l’aide technique prévue.\n\nL’arthrite peut associer douleur, chaleur, gonflement, raideur et fatigue. Je respecte la douleur et la fatigue, je ne mobilise pas en force et je transmets une aggravation.\n\nL’ostéoporose fragilise les os et augmente le risque de fracture, parfois sans signe avant. Je préviens les chocs et les chutes, j’évite toute traction ou manipulation brusque.\n\nLes troubles de l’équilibre se voient par une instabilité, une hésitation, un besoin d’appui. Ils augmentent le risque de chute : je sécurise le trajet, je vérifie les appuis et je reste disponible sans tirer la personne.\n\nJ’adapte le rythme, l’environnement et le niveau d’aide aux capacités réelles. J’observe et je transmets : je ne diagnostique pas et je ne force jamais un mouvement douloureux.\n\nUne douleur nouvelle, une chute ou une impossibilité inhabituelle de prendre appui est transmise immédiatement.",
          },
        },
        {
          title: "Jeu : quatre profils aux Glycines",
          type: "matching",
          instructions: "Identifier le trouble indiqué par chaque profil.",
          payload: {
            prompt: "Relie chaque résident aux signes décrits dans son dossier.",
            pairs: [
              { id: "rose", left: "Mme Rose : doigts déformés, douloureux au démarrage", right: "Arthrose" },
              { id: "karim", left: "M. Karim : articulation chaude et gonflée", right: "Arthrite" },
              { id: "denise", left: "Mme Denise : os fragiles, risque de fracture", right: "Ostéoporose" },
              { id: "yvette", left: "Mme Yvette : perd parfois l’équilibre au lever", right: "Trouble de l’équilibre" },
            ],
            explanation:
              "Le trouble est déjà indiqué dans le dossier par les soignants. L’agent repère les signes pour adapter son aide.",
          },
        },
        {
          title: "Jeu : à chaque trouble son adaptation",
          type: "matching",
          instructions: "Indiquer l’adaptation qui convient à chaque trouble.",
          payload: {
            prompt: "Relie chaque trouble à l’adaptation de l’agent.",
            pairs: [
              { id: "arthrose", left: "Arthrose", right: "Laisser du temps et ne pas forcer une articulation" },
              { id: "arthrite", left: "Arthrite", right: "Respecter la douleur et la fatigue, transmettre une aggravation" },
              { id: "osteoporose", left: "Ostéoporose", right: "Prévenir chocs et chutes, éviter toute traction brusque" },
              { id: "equilibre", left: "Trouble de l’équilibre", right: "Sécuriser le trajet et vérifier les appuis" },
            ],
            explanation:
              "L’adaptation part des manifestations observées et des capacités du jour.",
          },
        },
        {
          title: "Jeu : fait, hypothèse ou jugement",
          type: "sorting",
          instructions: "Classer chaque énoncé selon sa nature.",
          payload: {
            prompt: "Range chaque énoncé lu dans des transmissions.",
            categories: [
              { id: "fait", label: "Fait à transmettre" },
              { id: "a_reformuler", label: "Diagnostic ou jugement à reformuler" },
            ],
            items: [
              { id: "genou", label: "« Genou droit gonflé ce matin »", categoryId: "fait" },
              { id: "mur", label: "« S’appuie au mur pour marcher »", categoryId: "fait" },
              { id: "pas", label: "« Marche à petits pas »", categoryId: "fait" },
              { id: "mal", label: "« Dit avoir mal à 8 h 15 »", categoryId: "fait" },
              { id: "arthrite", label: "« Elle a forcément de l’arthrite »", categoryId: "a_reformuler" },
              { id: "paresseuse", label: "« Refuse parce qu’elle est paresseuse »", categoryId: "a_reformuler" },
            ],
            explanation:
              "Un agent observe et rapporte ce qu’il voit et entend. Il ne confirme pas une maladie et ne juge pas la personne.",
          },
        },
        {
          title: "Quiz : l’ostéoporose",
          type: "qcm",
          instructions: "Expliquer pourquoi l’ostéoporose demande de la prudence.",
          payload: {
            question: "Pourquoi faut-il éviter toute manipulation brusque avec Mme Denise, qui a une ostéoporose ?",
            choices: [
              { id: "fracture", label: "Parce que ses os sont fragiles et risquent de se fracturer" },
              { id: "douleur", label: "Parce que ses articulations sont chaudes et gonflées" },
              { id: "memoire", label: "Parce qu’elle oublie les consignes" },
            ],
            correctChoiceIds: ["fracture"],
            explanation: "L’ostéoporose fragilise les os. Une fracture peut survenir sans signe avant, d’où la prévention des chocs et des chutes.",
          },
        },
        {
          title: "Quiz : les signes de l’arthrite",
          type: "qcm",
          instructions: "Citer les signes qui peuvent accompagner une arthrite.",
          payload: {
            question: "Quels signes peuvent accompagner une arthrite ? Plusieurs réponses sont possibles.",
            choices: [
              { id: "douleur", label: "Une douleur" },
              { id: "chaleur", label: "Une chaleur de l’articulation" },
              { id: "gonflement", label: "Un gonflement" },
              { id: "fatigue", label: "Une fatigue" },
            ],
            correctChoiceIds: ["douleur", "chaleur", "gonflement", "fatigue"],
            explanation: "L’arthrite est une inflammation de l’articulation : douleur, chaleur, gonflement, raideur et fatigue sont possibles.",
          },
        },
        {
          title: "Quiz : la matinée de Mme Rose",
          type: "qcm",
          instructions: "Justifier la décision qui respecte Mme Rose et sa sécurité.",
          payload: {
            question: "Ce matin, Mme Rose a les doigts raides, dit avoir mal au genou et le couloir est encombré par un chariot. Que fais-tu ?",
            choices: [
              { id: "adapter", label: "Je fais dégager le trajet, je respecte son rythme et je transmets la douleur du jour" },
              { id: "presser", label: "Je l’emmène vite au salon de coiffure avant qu’elle soit en retard" },
              { id: "porter", label: "Je la porte pour éviter qu’elle ait mal" },
            ],
            correctChoiceIds: ["adapter"],
            explanation: "On sécurise l’environnement, on fractionne les gestes et on transmet. Si la sécurité n’est pas assurée, on suspend le déplacement.",
          },
        },
        {
          title: "Vrai ou faux : forcer pour assouplir",
          type: "true_false",
          instructions: "Justifier la réponse avec les adaptations à l’arthrose.",
          payload: {
            statement: "Avec une personne qui a de l’arthrose, il faut forcer un peu le mouvement pour assouplir l’articulation.",
            correctAnswer: false,
            explanation: "Faux : on ne force jamais un mouvement douloureux. On laisse du temps et on propose l’aide technique prévue.",
          },
        },
        {
          title: "Vrai ou faux : l’équilibre et les chutes",
          type: "true_false",
          instructions: "Expliquer le lien entre troubles de l’équilibre et chutes.",
          payload: {
            statement: "Les troubles de l’équilibre augmentent le risque de chute.",
            correctAnswer: true,
            explanation: "Vrai : c’est pourquoi on sécurise le trajet, on vérifie les appuis et on reste disponible.",
          },
        },
        {
          title: "Vrai ou faux : une douleur nouvelle",
          type: "true_false",
          instructions: "Indiquer quand transmettre une douleur nouvelle.",
          payload: {
            statement: "Une douleur nouvelle ou une impossibilité soudaine de prendre appui peut attendre la fin de la journée pour être transmise.",
            correctAnswer: false,
            explanation: "Faux : elle est transmise immédiatement, selon le protocole.",
          },
        },
      ],
    },
    {
      title: "Choisir et vérifier les aides à la marche et au transfert",
      description:
        "Tu vas apprendre à quoi sert chaque aide technique, comment vérifier son état et qui peut l’utiliser.",
      activities: [
        {
          title: "À retenir : les aides techniques",
          type: "content",
          instructions: "Repérer la fonction et les conditions d’utilisation de chaque aide.",
          payload: {
            body: "Une aide à la mobilité est utilisée seulement si elle est prévue pour la personne et identifiée.\n\nLa canne améliore un appui ou la stabilité. Le déambulateur apporte plusieurs points d’appui, avec un modèle et un réglage adaptés à la personne. Le fauteuil roulant permet un déplacement assis : on contrôle freins, roues et repose-pieds. La barre d’appui est fixe : on vérifie sa stabilité.\n\nLe drap de glisse sert à faire glisser une personne dans son lit, sans la soulever. Le verticalisateur aide une personne qui porte encore son poids à passer d’assis à debout, en tenant les poignées. Le lève-personne, avec une sangle adaptée, transfère une personne qui ne porte pas son poids.\n\nJe contrôle l’état apparent du matériel (embouts, freins, roues, stabilité). Je ne modifie pas un réglage et je ne répare pas : un matériel instable, non identifié ou défectueux n’est pas utilisé et il est signalé.\n\nLes aides au transfert s’utilisent selon la consigne de l’équipe, la notice, l’état du jour de la personne et le nombre d’intervenants prévu, souvent deux pour le lève-personne. Je peux les manipuler à vide pour les connaître. Auprès d’une personne, j’interviens seulement si je suis formé et encadré.",
          },
        },
        {
          title: "Jeu : à chaque aide sa fonction",
          type: "matching",
          instructions: "Nommer l’aide qui correspond à chaque fonction.",
          payload: {
            prompt: "Relie chaque aide technique à sa fonction.",
            pairs: [
              { id: "canne", left: "Canne", right: "Améliorer un appui ou la stabilité pendant la marche" },
              { id: "deambulateur", left: "Déambulateur", right: "Apporter plusieurs points d’appui pour marcher" },
              { id: "fauteuil", left: "Fauteuil roulant", right: "Se déplacer en position assise" },
              { id: "drap", left: "Drap de glisse", right: "Faire glisser la personne dans son lit sans la soulever" },
              { id: "verticalisateur", left: "Verticalisateur", right: "Passer d’assis à debout quand on porte encore son poids" },
              { id: "leve", left: "Lève-personne", right: "Transférer une personne qui ne porte pas son poids" },
            ],
            explanation:
              "Chaque aide répond à un besoin précis. Elle est choisie par les professionnels compétents et inscrite dans le projet de la personne.",
          },
        },
        {
          title: "Jeu : quelle aide au transfert pour qui",
          type: "matching",
          instructions: "Identifier l’aide au transfert qui correspond à chaque personne.",
          payload: {
            prompt: "Relie chaque personne à l’aide au transfert qui lui correspond.",
            pairs: [
              { id: "redresse", left: "Se redresse seule mais doit remonter dans son lit", right: "Drap de glisse" },
              { id: "porte", left: "Porte son poids mais ne se lève pas seule", right: "Verticalisateur" },
              { id: "porte_pas", left: "Ne porte pas son poids, comme M. Louis aujourd’hui", right: "Lève-personne" },
            ],
            explanation:
              "Le verticalisateur ne remplace jamais le lève-personne pour une personne qui ne porte pas son poids.",
          },
        },
        {
          title: "Jeu : vérifier ou faire vérifier",
          type: "sorting",
          instructions: "Classer chaque action selon qu’elle relève de l’agent ou d’un professionnel.",
          payload: {
            prompt: "Avant le trajet de Mme Rose vers le salon, range chaque action.",
            categories: [
              { id: "agent", label: "L’agent le vérifie" },
              { id: "autre", label: "L’agent ne le fait pas : il signale" },
            ],
            items: [
              { id: "identite", label: "Vérifier que le déambulateur est bien celui de Mme Rose", categoryId: "agent" },
              { id: "freins", label: "Contrôler que les freins fonctionnent", categoryId: "agent" },
              { id: "embout", label: "Regarder l’état de l’embout d’une canne", categoryId: "agent" },
              { id: "trajet", label: "Dégager le trajet chambre-salon", categoryId: "agent" },
              { id: "hauteur", label: "Changer la hauteur du déambulateur", categoryId: "autre" },
              { id: "repose", label: "Réparer un repose-pied cassé", categoryId: "autre" },
              { id: "canne", label: "Prêter une canne non identifiée trouvée dans le couloir", categoryId: "autre" },
            ],
            explanation:
              "L’agent fait un contrôle visuel et fonctionnel autorisé. Il n’improvise ni réglage ni réparation, et n’utilise pas une aide non prévue.",
          },
        },
        {
          title: "Quiz : la canne non identifiée",
          type: "qcm",
          instructions: "Justifier la décision face à une canne non identifiée.",
          payload: {
            question: "Mme Rose a oublié son déambulateur. Une canne sans nom est posée dans le couloir. Que fais-tu ?",
            choices: [
              { id: "signaler", label: "Je ne l’utilise pas, je cherche son déambulateur prévu ou je demande de l’aide" },
              { id: "preter", label: "Je lui prête la canne, c’est mieux que rien" },
              { id: "bras", label: "Je la fais marcher en la tirant par le bras" },
            ],
            correctChoiceIds: ["signaler"],
            explanation: "On utilise seulement l’aide prévue pour la personne et identifiée. Une autre aide peut la déséquilibrer.",
          },
        },
        {
          title: "Quiz : avant d’utiliser un lève-personne",
          type: "qcm",
          instructions: "Repérer les conditions d’utilisation d’un lève-personne.",
          payload: {
            question: "Quelles conditions faut-il réunir pour utiliser un lève-personne ? Plusieurs réponses sont possibles.",
            choices: [
              { id: "consigne", label: "Une consigne de l’équipe ou une indication au projet" },
              { id: "sangle", label: "Une sangle adaptée et en bon état" },
              { id: "charge", label: "Un appareil chargé, freiné et la charge maximale respectée" },
              { id: "forme", label: "Des intervenants formés, en nombre prévu par le protocole" },
              { id: "seul", label: "Un agent seul, pour aller plus vite" },
            ],
            correctChoiceIds: ["consigne", "sangle", "charge", "forme"],
            explanation: "Le lève-personne relève du protocole de la structure. Il demande souvent deux professionnels formés.",
          },
        },
        {
          title: "Quiz : la manipulation à vide",
          type: "qcm",
          instructions: "Indiquer ce que permet la manipulation à vide.",
          payload: {
            question: "En atelier, tu manipules un verticalisateur à vide. Qu’est-ce que cela te permet ?",
            choices: [
              { id: "connaitre", label: "Connaître le matériel et ses vérifications, sans être autorisé à transférer une personne" },
              { id: "autoriser", label: "Utiliser ensuite seul le verticalisateur en stage" },
              { id: "regler", label: "Régler l’appareil pour chaque résident" },
            ],
            correctChoiceIds: ["connaitre"],
            explanation: "La manipulation à vide sert à comprendre l’appareil. Auprès d’une personne, il faut la formation et l’encadrement prévus.",
          },
        },
        {
          title: "Vrai ou faux : un matériel défectueux",
          type: "true_false",
          instructions: "Indiquer la conduite à tenir face à un matériel défectueux.",
          payload: {
            statement: "Un fauteuil roulant dont un frein ne fonctionne pas n’est pas utilisé et le défaut est transmis.",
            correctAnswer: true,
            explanation: "Vrai : un matériel instable ou défectueux n’est jamais utilisé. On le signale au professionnel compétent.",
          },
        },
        {
          title: "Vrai ou faux : verticalisateur ou lève-personne",
          type: "true_false",
          instructions: "Justifier la réponse avec la fonction de chaque appareil.",
          payload: {
            statement: "Le verticalisateur peut remplacer le lève-personne pour une personne qui ne porte pas son poids.",
            correctAnswer: false,
            explanation: "Faux : le verticalisateur demande que la personne porte encore son poids et tienne les poignées.",
          },
        },
        {
          title: "Vrai ou faux : les besoins différents",
          type: "true_false",
          instructions: "Expliquer pourquoi les aides ne sont pas interchangeables.",
          payload: {
            statement: "La canne, le déambulateur et le fauteuil roulant ne répondent pas aux mêmes besoins.",
            correctAnswer: true,
            explanation: "Vrai : chaque aide correspond à des capacités précises. C’est pourquoi on utilise seulement celle prévue pour la personne.",
          },
        },
      ],
    },
    {
      title: "Accompagner la marche et un transfert simple",
      description:
        "Tu vas apprendre à accompagner un déplacement ou un passage assis-debout en laissant la personne agir, et à savoir quand passer le relais.",
      activities: [
        {
          title: "À retenir : faire avec, sans porter",
          type: "content",
          instructions: "Repérer les règles d’un accompagnement sûr.",
          payload: {
            body: "Un transfert n’est réalisé que s’il est prévu et compatible avec les capacités observées. Une personne portante peut prendre appui et soutenir son poids.\n\nAvant de partir, je vérifie le projet de vie et les consignes, j’explique et je recueille l’accord. Je prépare un trajet sec, éclairé, dégagé et assez large, les assises de départ et d’arrivée, le matériel et des chaussures fermées.\n\nJe donne des repères et je laisse la personne initier son mouvement : elle pousse sur les accoudoirs, elle conduit son aide, à son rythme. Je me place du côté indiqué, légèrement en retrait.\n\nJe ne porte pas, je ne tire pas par les bras et je ne saisis jamais sous les aisselles : c’est dangereux pour la personne comme pour moi. Je garde le dos droit et une base d’appui stable.\n\nJ’arrête en cas de douleur, vertige, malaise, fatigue inhabituelle, perte d’équilibre, refus ou matériel défectueux.\n\nUne personne tombée ou qui ne porte pas son poids relève du protocole de la structure et de professionnels formés : je ne la relève pas seul, j’alerte.",
          },
        },
        {
          title: "Jeu : je fais, je fais avec, je passe le relais",
          type: "sorting",
          instructions: "Classer chaque situation selon le niveau d’aide autorisé.",
          payload: {
            prompt: "Range chaque situation.",
            categories: [
              { id: "accompagne", label: "J’accompagne, c’est prévu" },
              { id: "relais", label: "J’arrête et je passe le relais" },
            ],
            items: [
              { id: "accoudoirs", label: "Lever avec les accoudoirs, prévu pour Mme Denise", categoryId: "accompagne" },
              { id: "verbale", label: "Aide verbale seule pour se lever", categoryId: "accompagne" },
              { id: "tombee", label: "Une résidente est tombée au sol", categoryId: "relais" },
              { id: "douleur", label: "Une douleur nouvelle au moment de se lever", categoryId: "relais" },
              { id: "leve", label: "Un transfert avec lève-personne pour M. Louis", categoryId: "relais" },
              { id: "frein", label: "Le fauteuil d’arrivée n’a pas de frein", categoryId: "relais" },
              { id: "vertige", label: "La personne a un vertige", categoryId: "relais" },
            ],
            explanation:
              "Une chute, un changement d’état, un appareil de levage ou un niveau d’aide supérieur impose l’arrêt et le relais.",
          },
        },
        {
          title: "Jeu : les étapes du transfert de Mme Denise",
          type: "sorting",
          instructions: "Classer chaque étape dans le bon temps du transfert.",
          payload: {
            prompt: "Mme Denise passe de son fauteuil à une chaise. Range chaque étape.",
            categories: [
              { id: "preparer", label: "1. Préparer" },
              { id: "accompagner", label: "2. Accompagner" },
              { id: "terminer", label: "3. Terminer" },
            ],
            items: [
              { id: "consignes", label: "Lire les consignes et recueillir son accord", categoryId: "preparer" },
              { id: "assise", label: "Rapprocher la chaise stable, en laissant l’espace des pieds", categoryId: "preparer" },
              { id: "bord", label: "L’inviter à avancer au bord de l’assise", categoryId: "accompagner" },
              { id: "pousser", label: "Donner le repère de départ : elle pousse sur les accoudoirs", categoryId: "accompagner" },
              { id: "pivot", label: "La laisser faire elle-même les petits pas du pivot", categoryId: "accompagner" },
              { id: "confort", label: "Vérifier son confort et la sonnette à portée", categoryId: "terminer" },
              { id: "transmettre", label: "Transmettre tout écart ou difficulté", categoryId: "terminer" },
            ],
            explanation:
              "La personne initie et réalise le maximum du mouvement. L’agent prépare, guide par la parole et sécurise.",
          },
        },
        {
          title: "Jeu : les gestes interdits et leurs dangers",
          type: "matching",
          instructions: "Expliquer le danger de chaque geste interdit.",
          payload: {
            prompt: "Relie chaque geste interdit au danger qu’il entraîne.",
            pairs: [
              { id: "aisselles", left: "Saisir la personne sous les aisselles", right: "Blessure de l’épaule de la personne" },
              { id: "porter", left: "Porter la personne", right: "Blessure du dos de l’agent et risque de chute pour les deux" },
              { id: "tirer", left: "Tirer par les bras", right: "Déséquilibre et douleur pour la personne" },
              { id: "relever", left: "Relever seul une personne tombée", right: "Aggraver une blessure que l’on n’a pas vue" },
            ],
            explanation:
              "Ces gestes sont proscrits. L’agent guide, sécurise et passe le relais quand la personne ne peut plus prendre appui.",
          },
        },
        {
          title: "Quiz : pourquoi pas le transfert de M. Louis",
          type: "qcm",
          instructions: "Justifier pourquoi l’élève ne réalise pas le transfert de M. Louis.",
          payload: {
            question: "M. Louis a besoin aujourd’hui d’un lève-personne et de deux professionnels formés. Pourquoi l’élève ne réalise-t-il pas ce transfert ?",
            choices: [
              { id: "formation", label: "Parce que ce transfert demande une formation au matériel et l’encadrement prévu" },
              { id: "temps", label: "Parce qu’il n’a pas le temps" },
              { id: "envie", label: "Parce que M. Louis ne lui plaît pas" },
            ],
            correctChoiceIds: ["formation"],
            explanation: "Le transfert d’une personne qui ne porte pas son poids relève du protocole de la structure et de professionnels formés.",
          },
        },
        {
          title: "Quiz : où se placer pendant la marche",
          type: "qcm",
          instructions: "Indiquer où se placer pendant la marche de Mme Rose.",
          payload: {
            question: "Mme Rose marche avec son déambulateur jusqu’au salon. Où te places-tu ?",
            choices: [
              { id: "cote", label: "Du côté indiqué par l’équipe, légèrement en retrait, sans la tirer" },
              { id: "devant", label: "Devant elle, en tirant le déambulateur" },
              { id: "loin", label: "Loin devant, pour ouvrir les portes" },
            ],
            correctChoiceIds: ["cote"],
            explanation: "La personne garde le contrôle de son aide. L’agent reste proche et disponible.",
          },
        },
        {
          title: "Quiz : quand arrêter le déplacement",
          type: "qcm",
          instructions: "Citer les situations qui imposent d’arrêter le déplacement.",
          payload: {
            question: "Dans quelles situations arrêtes-tu le déplacement ? Plusieurs réponses sont possibles.",
            choices: [
              { id: "vertige", label: "Un vertige" },
              { id: "douleur", label: "Une douleur" },
              { id: "souffle", label: "Un essoufflement inhabituel" },
              { id: "materiel", label: "Un matériel qui se dérègle" },
              { id: "lent", label: "La personne marche lentement" },
            ],
            correctChoiceIds: ["vertige", "douleur", "souffle", "materiel"],
            explanation: "Marcher lentement est normal : on respecte son rythme. Les autres signes imposent l’arrêt et la transmission.",
          },
        },
        {
          title: "Vrai ou faux : relever une personne tombée",
          type: "true_false",
          instructions: "Indiquer la conduite à tenir face à une personne tombée.",
          payload: {
            statement: "Si une résidente est tombée, l’agent la relève seul tout de suite pour qu’elle ne reste pas au sol.",
            correctAnswer: false,
            explanation: "Faux : il sécurise, ne la relève pas seul, alerte et applique le protocole de la structure.",
          },
        },
        {
          title: "Vrai ou faux : laisser initier le mouvement",
          type: "true_false",
          instructions: "Expliquer pourquoi on laisse la personne initier son mouvement.",
          payload: {
            statement: "Laisser la personne initier son mouvement entretient son autonomie motrice.",
            correctAnswer: true,
            explanation: "Vrai : maintenir une activité motrice préserve les capacités. L’agent fait avec, pas à la place.",
          },
        },
        {
          title: "Vrai ou faux : le refus du transfert",
          type: "true_false",
          instructions: "Justifier la réponse avec le respect du choix de la personne.",
          payload: {
            statement: "Si la personne refuse le transfert, l’agent le réalise quand même avec douceur.",
            correctAnswer: false,
            explanation: "Faux : le refus est respecté et transmis. Aucune contrainte physique n’est exercée.",
          },
        },
      ],
    },
  ],
};
