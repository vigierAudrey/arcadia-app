import type { InitialLearningSequence } from "./catalog-types";

// Séquence Bloc 2 de T AAGA — compétence CT3.4 « Prendre en compte les
// dimensions éthiques et déontologiques de son intervention » du référentiel du
// CAP AAGA (arrêté du 6 février 2023, bloc n°2).
// Traçabilité complète des sources : docs/mapping-pedagogique-t-aaga-bloc2-s2-s6.md
//
// Contenu repris des séances 5 et 6 de la séquence 2 et des séances 5 et 6 de
// la séquence 5 de l’enseignante (CAP/CAP AAGA - Bloc 2/Sequences). Ajouts
// signalés dans la fiche de traçabilité : modification et annulation possibles
// des directives anticipées, numéro national 3977. Les huit verbes de consigne
// (Identifier, Repérer, Classer, Définir, Indiquer, Nommer, Expliquer,
// Justifier) font l’objet d’une activité de décodage en début de séquence.
export const bloc2TAagaCt34Sequence: InitialLearningSequence = {
  title: "CT3.4. Éthique, droits et secret professionnel",
  description:
    "Tu vas apprendre à respecter les droits, les croyances et la vie privée des résidents des Glycines, à protéger les informations confidentielles et à réagir face à une situation de fin de vie ou de maltraitance.",
  lessons: [
    {
      title: "Respecter les droits, l’altérité et la laïcité",
      description:
        "Tu vas apprendre à respecter les choix et les croyances d’un résident sans imposer tes propres idées.",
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
              { id: "definir", left: "Définir", right: "Donner le sens précis d’une notion ou d’un mot" },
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
          title: "À retenir : droits, altérité et laïcité",
          type: "content",
          instructions: "Repérer les principes qui guident ton attitude avec les résidents.",
          payload: {
            body: "La Charte des droits et libertés de la personne âgée en situation de handicap ou de dépendance protège notamment la dignité, la vie privée, le libre choix, la participation, le maintien des relations et la liberté de conscience.\n\nL’altérité consiste à reconnaître l’autre dans sa différence. Je respecte les valeurs, les croyances et les références culturelles de la personne.\n\nLa laïcité protège la liberté de conscience : chacun peut croire ou ne pas croire. Le professionnel reste neutre et n’impose ni croyance ni absence de croyance.\n\nJ’identifie mes propres références (opinions, habitudes, valeurs) pour qu’elles ne dirigent pas mon intervention.\n\nJ’explique les règles sans juger et je cherche une solution respectueuse, compatible avec la sécurité et le règlement intérieur.",
          },
        },
        {
          title: "Jeu : à chaque situation son droit",
          type: "matching",
          instructions: "Identifier le droit concerné dans chaque situation.",
          payload: {
            prompt: "Relie chaque situation observée aux Glycines au droit qu’elle concerne.",
            pairs: [
              { id: "porte", left: "La porte reste ouverte pendant un échange intime", right: "Respect de la vie privée et de la dignité" },
              { id: "activite", left: "Une activité est imposée à un résident", right: "Libre choix" },
              { id: "courrier", left: "Un courrier est lu sans l’accord du résident", right: "Respect de la vie privée" },
              { id: "visite", left: "Un proche vient rendre visite", right: "Maintien des relations" },
              { id: "objet", left: "Mme Rose garde un objet religieux discret", right: "Liberté de conscience" },
            ],
            explanation:
              "Chaque situation se relie à un droit précis. L’action professionnelle protège la dignité, l’intimité, le choix et la participation.",
          },
        },
        {
          title: "Jeu : respecte-t-on la laïcité ?",
          type: "sorting",
          instructions: "Classer chaque conduite selon qu’elle respecte ou non la laïcité.",
          payload: {
            prompt: "Range chaque conduite du professionnel.",
            categories: [
              { id: "respecte", label: "Respecte la laïcité" },
              { id: "respecte_pas", label: "Ne respecte pas la laïcité" },
            ],
            items: [
              { id: "objet", label: "Laisser Mme Rose garder un objet religieux sans danger dans sa chambre", categoryId: "respecte" },
              { id: "recueillement", label: "Chercher avec elle un moment de recueillement compatible avec le règlement", categoryId: "respecte" },
              { id: "neutre", label: "Répondre de façon neutre quand elle parle de sa foi", categoryId: "respecte" },
              { id: "convaincre", label: "Essayer de la convaincre d’adopter sa propre croyance", categoryId: "respecte_pas" },
              { id: "refuser", label: "Refuser d’échanger à cause de la religion supposée d’un résident", categoryId: "respecte_pas" },
              { id: "interdire", label: "Lui dire que la laïcité interdit toute religion", categoryId: "respecte_pas" },
            ],
            explanation:
              "La laïcité garantit la liberté de conscience des résidents et la neutralité du professionnel. Elle n’interdit pas la croyance du résident.",
          },
        },
        {
          title: "Jeu : les mots de l’éthique",
          type: "matching",
          instructions: "Définir chaque mot en le reliant à son sens.",
          payload: {
            prompt: "Relie chaque mot à sa définition.",
            pairs: [
              { id: "alterite", left: "Altérité", right: "Reconnaissance et respect d’une personne différente de soi" },
              { id: "laicite", left: "Laïcité", right: "Principe qui protège la liberté de conscience et la neutralité du service" },
              { id: "deontologie", left: "Déontologie", right: "Ensemble de règles et de devoirs qui guident la conduite professionnelle" },
              { id: "vie_privee", left: "Vie privée", right: "Part de la vie personnelle protégée des regards et des informations non autorisés" },
            ],
            explanation: "Ces quatre mots décrivent les repères qui guident l’attitude de l’agent auprès des résidents.",
          },
        },
        {
          title: "Quiz : M. Karim ne veut pas aller à la fête",
          type: "qcm",
          instructions: "Identifier la réponse qui respecte le choix de M. Karim.",
          payload: {
            question: "M. Karim souhaite un temps calme pendant la fête collective. Que fais-tu ?",
            choices: [
              { id: "ecouter", label: "J’écoute, je reformule et je cherche avec lui un endroit calme compatible avec l’organisation" },
              { id: "obliger", label: "Je l’oblige à venir : la fête est pour tout le monde" },
              { id: "moquer", label: "Je lui dis qu’il est toujours grincheux" },
              { id: "seul", label: "Je le laisse sans prévenir l’équipe" },
            ],
            correctChoiceIds: ["ecouter"],
            explanation:
              "Le libre choix de M. Karim est respecté. La solution reste compatible avec la sécurité, et l’équipe est informée.",
          },
        },
        {
          title: "Quiz : les principes de la charte",
          type: "qcm",
          instructions: "Nommer les principes protégés par la charte.",
          payload: {
            question: "Quels principes la charte des droits et libertés de la personne âgée protège-t-elle ? Plusieurs réponses sont possibles.",
            choices: [
              { id: "dignite", label: "La dignité" },
              { id: "vie_privee", label: "La vie privée" },
              { id: "choix", label: "Le libre choix" },
              { id: "obeissance", label: "L’obéissance au personnel" },
            ],
            correctChoiceIds: ["dignite", "vie_privee", "choix"],
            explanation: "La charte protège la dignité, la vie privée, le libre choix, la participation, les relations et la liberté de conscience. Elle ne demande pas d’obéir.",
          },
        },
        {
          title: "Quiz : pourquoi connaître ses propres références",
          type: "qcm",
          instructions: "Expliquer pourquoi le professionnel identifie ses propres références.",
          payload: {
            question: "Pourquoi l’agent doit-il identifier ses propres opinions et valeurs ?",
            choices: [
              { id: "influencer", label: "Pour ne pas les imposer et ne pas influencer l’accompagnement" },
              { id: "partager", label: "Pour les partager avec les résidents" },
              { id: "choisir", label: "Pour choisir les résidents qu’il accompagne" },
            ],
            correctChoiceIds: ["influencer"],
            explanation: "Connaître ses références permet de les mettre de côté pendant le travail et de respecter celles de la personne.",
          },
        },
        {
          title: "Vrai ou faux : la laïcité interdit la croyance",
          type: "true_false",
          instructions: "Justifier la réponse avec la définition de la laïcité.",
          payload: {
            statement: "La laïcité interdit à un résident d’avoir une croyance religieuse.",
            correctAnswer: false,
            explanation: "Faux : la laïcité protège la liberté de conscience du résident, dans le respect des règles communes. C’est le professionnel qui reste neutre.",
          },
        },
        {
          title: "Vrai ou faux : expliquer une règle sans menace",
          type: "true_false",
          instructions: "Indiquer comment présenter une règle au résident.",
          payload: {
            statement: "Quand une règle limite un souhait, l’agent l’explique calmement et cherche une solution avec la personne.",
            correctAnswer: true,
            explanation: "Vrai : la règle est présentée sans menace. Si aucune solution n’est possible dans son rôle, l’agent transmet au responsable.",
          },
        },
        {
          title: "Vrai ou faux : l’altérité",
          type: "true_false",
          instructions: "Définir l’altérité pour répondre.",
          payload: {
            statement: "L’altérité consiste à reconnaître et respecter une personne différente de soi.",
            correctAnswer: true,
            explanation: "Vrai : respecter l’altérité, c’est accepter que le résident ait d’autres valeurs, habitudes et croyances que les siennes.",
          },
        },
      ],
    },
    {
      title: "Protéger les informations : secret, discrétion et réserve",
      description:
        "Tu vas apprendre ce que tu peux dire, à qui et où, quand on te pose une question sur un résident.",
      activities: [
        {
          title: "À retenir : quatre règles de confidentialité",
          type: "content",
          instructions: "Repérer les quatre règles qui protègent les informations sur les résidents.",
          payload: {
            body: "Le secret professionnel protège les informations confidentielles connues dans ma fonction.\n\nLa discrétion professionnelle m’interdit de diffuser les informations du service et des personnes.\n\nLa réserve professionnelle me demande une expression publique mesurée sur mon travail.\n\nLe secret partagé permet de partager seulement les informations nécessaires, avec les professionnels autorisés et concernés par l’accompagnement. Il n’autorise pas à tout dire à toute l’équipe.\n\nAvant de transmettre, je vérifie l’identité du destinataire, l’utilité de l’information et le lieu. Je n’annonce jamais un diagnostic.\n\nUne levée du secret répond à des conditions précises prévues par la loi et le protocole : l’agent ne la décide pas seul, il alerte le responsable compétent.",
          },
        },
        {
          title: "Jeu : quelle règle est en jeu ?",
          type: "sorting",
          instructions: "Classer chaque conduite selon la règle qu’elle concerne.",
          payload: {
            prompt: "Range chaque conduite observée aux Glycines.",
            categories: [
              { id: "secret", label: "Secret professionnel" },
              { id: "discretion", label: "Discrétion" },
              { id: "reserve", label: "Réserve" },
              { id: "partage", label: "Secret partagé" },
            ],
            items: [
              { id: "ascenseur", label: "Parler d’un diagnostic dans l’ascenseur : interdit", categoryId: "secret" },
              { id: "reseau", label: "Raconter sur un réseau social une situation reconnaissable : interdit", categoryId: "discretion" },
              { id: "critique", label: "Critiquer une décision de la structure devant les familles : à éviter", categoryId: "reserve" },
              { id: "refus", label: "Transmettre à l’équipe concernée un refus utile à l’accompagnement", categoryId: "partage" },
              { id: "voix", label: "Fermer le dossier et baisser la voix avant un échange autorisé", categoryId: "partage" },
            ],
            explanation:
              "Le secret protège les informations, la discrétion interdit de les diffuser, la réserve demande de la mesure, le secret partagé limite le partage au nécessaire entre professionnels autorisés.",
          },
        },
        {
          title: "Jeu : taire, transmettre ou alerter",
          type: "sorting",
          instructions: "Classer chaque demande selon la conduite à tenir.",
          payload: {
            prompt: "Pour chaque situation, choisis la bonne conduite.",
            categories: [
              { id: "taire", label: "Ne rien dire et orienter" },
              { id: "transmettre", label: "Transmettre à l’équipe autorisée" },
              { id: "alerter", label: "Alerter immédiatement le responsable" },
            ],
            items: [
              { id: "visiteur", label: "Un visiteur non identifié demande comment va Mme Rose", categoryId: "taire" },
              { id: "diagnostic", label: "La fille de Mme Rose demande son diagnostic", categoryId: "taire" },
              { id: "referent", label: "Mme Rose refuse les repas collectifs depuis une semaine", categoryId: "transmettre" },
              { id: "projet", label: "Mme Rose souhaite appeler sa sœur le mercredi", categoryId: "transmettre" },
              { id: "danger", label: "Un danger grave et immédiat prévu par le protocole d’alerte", categoryId: "alerter" },
            ],
            explanation:
              "Aucune information à une personne non autorisée. Une transmission limitée et factuelle à l’équipe concernée. Une alerte immédiate en cas de danger, sans décider seul de lever le secret.",
          },
        },
        {
          title: "Jeu : relier la règle à sa définition",
          type: "matching",
          instructions: "Définir chaque règle en la reliant à son sens.",
          payload: {
            prompt: "Relie chaque règle à sa définition.",
            pairs: [
              { id: "secret", left: "Secret professionnel", right: "Obligation de protéger les informations confidentielles connues dans sa fonction" },
              { id: "discretion", left: "Discrétion professionnelle", right: "Devoir de ne pas diffuser les informations du service et des personnes" },
              { id: "reserve", left: "Réserve professionnelle", right: "Devoir de mesure dans l’expression publique sur son travail" },
              { id: "partage", left: "Secret partagé", right: "Partage limité des informations nécessaires entre professionnels autorisés" },
            ],
            explanation: "Ces quatre règles se complètent : elles protègent la vie privée des résidents.",
          },
        },
        {
          title: "Quiz : la fille de Mme Rose insiste",
          type: "qcm",
          instructions: "Identifier la réponse professionnelle à la demande de la fille de Mme Rose.",
          payload: {
            question: "Dans le hall, la fille de Mme Rose te demande : « Est-ce qu’elle est dépressive ? Que dit l’infirmière ? » Que réponds-tu ?",
            choices: [
              { id: "orienter", label: "J’explique calmement que je ne peux pas répondre et je l’oriente vers l’infirmier référent" },
              { id: "rassurer", label: "Je lui dis ce que j’ai entendu pour la rassurer" },
              { id: "confirmer", label: "Je confirme qu’elle est dépressive" },
              { id: "secret", label: "Je réponds sèchement : « C’est secret » et je pars" },
            ],
            correctChoiceIds: ["orienter"],
            explanation:
              "L’agent ne confirme aucun diagnostic et ne rapporte aucune confidence. Il explique sa limite avec respect et oriente vers le professionnel autorisé.",
          },
        },
        {
          title: "Quiz : les vérifications avant de transmettre",
          type: "qcm",
          instructions: "Repérer ce qu’il faut vérifier avant de transmettre une information.",
          payload: {
            question: "Que vérifies-tu avant de transmettre une information sur un résident ? Plusieurs réponses sont possibles.",
            choices: [
              { id: "destinataire", label: "L’identité et la fonction du destinataire" },
              { id: "utilite", label: "L’utilité de l’information pour l’accompagnement" },
              { id: "lieu", label: "Un lieu ou un outil sécurisé" },
              { id: "tout", label: "Que tout le personnel soit présent" },
            ],
            correctChoiceIds: ["destinataire", "utilite", "lieu"],
            explanation:
              "On partage seulement les faits nécessaires, avec un professionnel autorisé, dans un lieu ou un outil qui protège la confidentialité.",
          },
        },
        {
          title: "Quiz : qui lève le secret",
          type: "qcm",
          instructions: "Indiquer qui intervient quand une situation pourrait justifier de lever le secret.",
          payload: {
            question: "Une situation de danger pourrait justifier de lever le secret. Que fait l’agent ?",
            choices: [
              { id: "alerter", label: "Il alerte immédiatement la personne compétente et applique le protocole" },
              { id: "decider", label: "Il décide seul de tout raconter" },
              { id: "attendre", label: "Il attend la fin de la semaine pour en parler" },
            ],
            correctChoiceIds: ["alerter"],
            explanation: "La levée du secret répond à des conditions précises. L’agent ne la décide pas seul : il alerte le responsable compétent.",
          },
        },
        {
          title: "Vrai ou faux : parler dans l’ascenseur",
          type: "true_false",
          instructions: "Justifier la réponse avec la règle du secret professionnel.",
          payload: {
            statement: "On peut parler de l’état de santé de Mme Rose dans l’ascenseur si on parle doucement.",
            correctAnswer: false,
            explanation: "Faux : l’ascenseur n’est pas un lieu qui protège la confidentialité. Une information sur un résident se transmet dans un lieu ou un outil sécurisé.",
          },
        },
        {
          title: "Vrai ou faux : le secret partagé",
          type: "true_false",
          instructions: "Expliquer les limites du secret partagé.",
          payload: {
            statement: "Le secret partagé permet de partager seulement les informations nécessaires avec les professionnels concernés.",
            correctAnswer: true,
            explanation: "Vrai : il ne permet pas de tout dire à tout le personnel, seulement ce qui est utile à l’accompagnement.",
          },
        },
        {
          title: "Vrai ou faux : une situation reconnaissable sur internet",
          type: "true_false",
          instructions: "Identifier la règle concernée pour répondre.",
          payload: {
            statement: "Raconter une anecdote de travail sur un réseau social est permis si on ne cite aucun nom.",
            correctAnswer: false,
            explanation: "Faux : si la situation reste reconnaissable, la discrétion professionnelle n’est pas respectée.",
          },
        },
      ],
    },
    {
      title: "Accompagner la fin de vie et respecter les volontés",
      description:
        "Tu vas apprendre à accompagner une personne en fin de vie et son entourage avec respect, en suivant ses volontés connues.",
      activities: [
        {
          title: "À retenir : fin de vie et directives anticipées",
          type: "content",
          instructions: "Repérer le rôle de l’agent auprès d’une personne en fin de vie.",
          payload: {
            body: "La fin de vie est la période où une personne approche de la mort.\n\nLes réactions face à la mort sont diverses et personnelles : tristesse, colère, retrait, besoin de parler ou de silence. Aucune réaction n’est automatique.\n\nLes cultures proposent des repères, comme des rites, mais je ne réduis jamais une personne à une culture ou à une religion : ses souhaits sont demandés et vérifiés.\n\nLes directives anticipées sont un écrit par lequel une personne exprime à l’avance ses volontés pour sa fin de vie. Toute personne majeure peut les rédiger, les modifier ou les annuler à tout moment.\n\nL’agent assure présence, écoute, confort prévu, transmission et respect des volontés connues. Il ne prend aucune décision médicale et ne modifie pas les décisions de soins.",
          },
        },
        {
          title: "Jeu : ce que fait l’agent pour M. André",
          type: "sorting",
          instructions: "Classer chaque action selon ce que l’agent fait, transmet ou ne décide pas.",
          payload: {
            prompt: "M. André a rédigé des directives anticipées. Range chaque action.",
            categories: [
              { id: "fait", label: "L’agent le fait" },
              { id: "transmet", label: "L’agent le transmet" },
              { id: "decide_pas", label: "L’agent ne le décide pas" },
            ],
            items: [
              { id: "presence", label: "Assurer une présence calme", categoryId: "fait" },
              { id: "confort", label: "Installer M. André selon le confort prévu", categoryId: "fait" },
              { id: "ecoute", label: "Écouter sans juger", categoryId: "fait" },
              { id: "souhait", label: "Un nouveau souhait exprimé par M. André", categoryId: "transmet" },
              { id: "famille", label: "Une demande de la famille", categoryId: "transmet" },
              { id: "traitement", label: "Arrêter ou commencer un traitement", categoryId: "decide_pas" },
              { id: "volontes", label: "Changer ce qui est écrit dans ses directives", categoryId: "decide_pas" },
            ],
            explanation:
              "L’agent participe selon le projet et les consignes de l’équipe. Les décisions de soins relèvent des professionnels de santé, et les volontés appartiennent à la personne.",
          },
        },
        {
          title: "Jeu : les mots de la fin de vie",
          type: "matching",
          instructions: "Définir chaque mot en le reliant à son sens.",
          payload: {
            prompt: "Relie chaque mot à sa définition.",
            pairs: [
              { id: "fin_vie", left: "Fin de vie", right: "Période où une personne approche de la mort" },
              { id: "directives", left: "Directives anticipées", right: "Écrit où une personne exprime à l’avance ses volontés pour sa fin de vie" },
              { id: "rite", left: "Rite", right: "Geste ou pratique qui a un sens pour une personne ou un groupe" },
              { id: "non_jugement", left: "Non-jugement", right: "Attitude qui respecte la personne sans imposer son opinion" },
            ],
            explanation: "Ces notions aident à accompagner la personne et son entourage avec respect.",
          },
        },
        {
          title: "Jeu : écouter l’entourage",
          type: "matching",
          instructions: "Identifier l’attitude adaptée à chaque parole de l’entourage.",
          payload: {
            prompt: "Relie chaque parole de l’entourage à l’attitude professionnelle adaptée.",
            pairs: [
              { id: "presence", left: "« J’aimerais rester près de lui ce soir. »", right: "Faciliter sa présence selon l’organisation et transmettre la demande" },
              { id: "silence", left: "La sœur reste silencieuse dans le couloir", right: "Respecter son silence et rester disponible" },
              { id: "rite", left: "« Il aurait souhaité qu’on récite une prière. »", right: "Écouter et transmettre ce souhait à l’équipe" },
              { id: "desaccord", left: "Deux enfants ne sont pas d’accord sur l’accompagnement", right: "Ne pas prendre parti et orienter vers le responsable" },
            ],
            explanation:
              "Chaque proche réagit à sa façon. L’agent écoute sans juger, respecte et transmet aux personnes ressources.",
          },
        },
        {
          title: "Quiz : qui écrit les directives anticipées",
          type: "qcm",
          instructions: "Identifier qui rédige les directives anticipées.",
          payload: {
            question: "Qui rédige les directives anticipées ?",
            choices: [
              { id: "personne", label: "La personne elle-même, pour exprimer ses volontés" },
              { id: "famille", label: "La famille, à la place de la personne" },
              { id: "agent", label: "L’agent qui la connaît le mieux" },
              { id: "directeur", label: "Le directeur de l’établissement" },
            ],
            correctChoiceIds: ["personne"],
            explanation: "Les directives anticipées expriment les volontés de la personne. Elle peut les modifier ou les annuler à tout moment.",
          },
        },
        {
          title: "Quiz : réactions face à la mort",
          type: "qcm",
          instructions: "Repérer les réactions possibles de l’entourage.",
          payload: {
            question: "Quelles réactions peut avoir l’entourage face à la mort d’un proche ? Plusieurs réponses sont possibles.",
            choices: [
              { id: "tristesse", label: "La tristesse" },
              { id: "colere", label: "La colère" },
              { id: "retrait", label: "Le retrait ou le silence" },
              { id: "parler", label: "Le besoin de parler" },
            ],
            correctChoiceIds: ["tristesse", "colere", "retrait", "parler"],
            explanation: "Toutes ces réactions sont possibles. Aucune n’est automatique : chaque personne vit le deuil à sa façon.",
          },
        },
        {
          title: "Quiz : une famille d’une autre culture",
          type: "qcm",
          instructions: "Justifier l’attitude qui respecte les souhaits de la famille.",
          payload: {
            question: "Tu penses connaître les rites de la culture d’un résident. Que fais-tu ?",
            choices: [
              { id: "demander", label: "Je demande et je vérifie les souhaits de la personne et de ses proches" },
              { id: "appliquer", label: "J’applique ce que je sais de sa culture sans demander" },
              { id: "ignorer", label: "J’ignore la question, ce n’est pas mon rôle d’écouter" },
            ],
            correctChoiceIds: ["demander"],
            explanation: "Une culture donne des repères, mais chaque personne a ses propres souhaits. On ne réduit jamais quelqu’un à une culture ou à une religion.",
          },
        },
        {
          title: "Vrai ou faux : l’agent modifie les soins",
          type: "true_false",
          instructions: "Indiquer la limite du rôle de l’agent en fin de vie.",
          payload: {
            statement: "En fin de vie, l’agent peut décider de modifier un soin si la personne a l’air de souffrir.",
            correctAnswer: false,
            explanation: "Faux : l’agent ne prend aucune décision médicale. Il observe, assure le confort prévu et transmet immédiatement ce qu’il voit.",
          },
        },
        {
          title: "Vrai ou faux : modifier ses directives",
          type: "true_false",
          instructions: "Expliquer ce que la personne peut faire de ses directives anticipées.",
          payload: {
            statement: "Une personne peut modifier ou annuler ses directives anticipées à tout moment.",
            correctAnswer: true,
            explanation: "Vrai : ce sont ses volontés. Elles peuvent évoluer, et c’est la dernière version qui compte.",
          },
        },
        {
          title: "Vrai ou faux : imposer ses références",
          type: "true_false",
          instructions: "Justifier la réponse avec l’attitude de non-jugement.",
          payload: {
            statement: "Face à une famille en deuil, l’agent écoute sans imposer ses propres croyances.",
            correctAnswer: true,
            explanation: "Vrai : le non-jugement respecte la personne et ses proches, quelles que soient leurs croyances.",
          },
        },
      ],
    },
    {
      title: "Repérer la maltraitance, protéger et alerter",
      description:
        "Tu vas apprendre à repérer les signes qui doivent alerter et à prévenir sans attendre le bon responsable.",
      activities: [
        {
          title: "À retenir : bientraitance et maltraitance",
          type: "content",
          instructions: "Repérer la conduite à tenir face à une parole préoccupante.",
          payload: {
            body: "La bientraitance est une démarche collective qui respecte les droits, les choix, la sécurité et la singularité de chaque personne.\n\nLa maltraitance est un acte, une parole ou une absence d’action qui porte atteinte à une personne.\n\nUn signe précurseur est un élément qui doit conduire à la vigilance et à la concertation avec les responsables : paroles inquiètes, marque non expliquée, changement de comportement, retrait inhabituel.\n\nDes facteurs peuvent favoriser la maltraitance : un planning tendu, la fatigue, l’isolement de la personne. Ce sont des facteurs possibles, jamais des excuses.\n\nJe prends toute parole préoccupante au sérieux. Je reste calme, je n’interroge pas avec insistance, je ne promets pas le secret. Je note les mots exacts et les faits, et j’alerte sans délai le responsable prévu.\n\nJe ne confronte pas seul la personne mise en cause et je ne mène pas d’enquête. Il existe aussi un numéro national, le 3977, contre les maltraitances envers les personnes âgées.",
          },
        },
        {
          title: "Jeu : fait, hypothèse ou jugement",
          type: "sorting",
          instructions: "Classer chaque élément du récit de Mme Yvette.",
          payload: {
            prompt: "Mme Yvette se confie à toi. Range chaque élément.",
            categories: [
              { id: "fait", label: "Fait à transmettre" },
              { id: "hypothese", label: "Hypothèse à ne pas affirmer" },
              { id: "jugement", label: "Jugement à écarter" },
            ],
            items: [
              { id: "paroles", label: "Ses paroles exactes, entre guillemets", categoryId: "fait" },
              { id: "marque", label: "Une marque bleue sur l’avant-bras, non expliquée", categoryId: "fait" },
              { id: "retrait", label: "Elle ne sort plus de sa chambre depuis deux jours", categoryId: "fait" },
              { id: "coupable", label: "« C’est sûrement le collègue de nuit »", categoryId: "hypothese" },
              { id: "invente", label: "« Elle invente, elle est confuse d’habitude »", categoryId: "jugement" },
              { id: "capricieuse", label: "« Elle est capricieuse »", categoryId: "jugement" },
            ],
            explanation:
              "On transmet des faits et des paroles exactes. On n’accuse personne et on n’écarte pas une parole parce que la personne a des troubles.",
          },
        },
        {
          title: "Jeu : ce que fait l’agent, ce qu’il ne fait pas",
          type: "sorting",
          instructions: "Classer chaque conduite face à une suspicion de maltraitance.",
          payload: {
            prompt: "Range chaque conduite.",
            categories: [
              { id: "fait", label: "L’agent le fait" },
              { id: "fait_pas", label: "L’agent ne le fait pas" },
            ],
            items: [
              { id: "ecouter", label: "Écouter calmement et rassurer", categoryId: "fait" },
              { id: "noter", label: "Noter les mots exacts et les faits observés", categoryId: "fait" },
              { id: "alerter", label: "Alerter sans délai le responsable prévu", categoryId: "fait" },
              { id: "promettre", label: "Promettre de garder le secret", categoryId: "fait_pas" },
              { id: "interroger", label: "Poser des questions avec insistance", categoryId: "fait_pas" },
              { id: "confronter", label: "Aller voir seul la personne mise en cause", categoryId: "fait_pas" },
              { id: "enquete", label: "Mener sa propre enquête", categoryId: "fait_pas" },
            ],
            explanation:
              "L’agent protège et alerte. L’enquête et les suites relèvent des responsables et des autorités prévues par la procédure.",
          },
        },
        {
          title: "Jeu : les mots de la bientraitance",
          type: "matching",
          instructions: "Définir chaque mot en le reliant à son sens.",
          payload: {
            prompt: "Relie chaque mot à sa définition.",
            pairs: [
              { id: "bientraitance", left: "Bientraitance", right: "Démarche collective qui respecte droits, choix, sécurité et singularité" },
              { id: "maltraitance", left: "Maltraitance", right: "Acte, parole ou absence d’action qui porte atteinte à une personne" },
              { id: "precurseur", left: "Signe précurseur", right: "Élément qui doit conduire à la vigilance et à la concertation" },
              { id: "ressource", left: "Ressource", right: "Personne, service ou procédure que l’on peut mobiliser pour agir" },
            ],
            explanation: "La bientraitance concerne toute l’équipe. Elle passe aussi par la vigilance face aux signes précurseurs.",
          },
        },
        {
          title: "Quiz : Mme Yvette demande de ne rien dire",
          type: "qcm",
          instructions: "Identifier la réponse adaptée quand une résidente demande le secret.",
          payload: {
            question: "Mme Yvette te confie une parole inquiétante et te dit : « Surtout, ne le dis à personne. » Que fais-tu ?",
            choices: [
              { id: "rassurer", label: "Je la rassure sans promettre le secret et j’alerte le responsable" },
              { id: "promettre", label: "Je promets de ne rien dire, pour garder sa confiance" },
              { id: "oublier", label: "Je fais comme si je n’avais rien entendu" },
              { id: "collegue", label: "J’en parle à un collègue à la pause" },
            ],
            correctChoiceIds: ["rassurer"],
            explanation:
              "Une parole préoccupante est toujours prise au sérieux et transmise au responsable prévu. On ne promet pas un secret qu’on ne pourra pas garder.",
          },
        },
        {
          title: "Quiz : le planning tendu",
          type: "qcm",
          instructions: "Expliquer le rôle d’un planning tendu dans une situation de maltraitance.",
          payload: {
            question: "L’équipe de nuit est en sous-effectif depuis un mois. Comment considérer ce planning tendu ?",
            choices: [
              { id: "facteur", label: "Comme un facteur possible de maltraitance, jamais comme une excuse" },
              { id: "excuse", label: "Comme une excuse qui explique tout" },
              { id: "rien", label: "Comme un élément sans aucun rapport" },
            ],
            correctChoiceIds: ["facteur"],
            explanation: "Repérer les facteurs aide à prévenir. Mais un facteur n’efface jamais les faits, qui doivent être signalés.",
          },
        },
        {
          title: "Quiz : les ressources disponibles",
          type: "qcm",
          instructions: "Identifier les ressources à mobiliser face à une maltraitance.",
          payload: {
            question: "Quelles ressources peux-tu mobiliser ? Plusieurs réponses sont possibles.",
            choices: [
              { id: "responsable", label: "Le responsable prévu par la procédure de l’établissement" },
              { id: "protocole", label: "Le protocole de signalement de l’établissement" },
              { id: "numero", label: "Le 3977, numéro national contre les maltraitances" },
              { id: "reseau", label: "Un message sur un réseau social" },
            ],
            correctChoiceIds: ["responsable", "protocole", "numero"],
            explanation: "On suit le circuit d’alerte de l’établissement. Le 3977 est une ressource nationale d’écoute et d’orientation.",
          },
        },
        {
          title: "Vrai ou faux : une résidente confuse",
          type: "true_false",
          instructions: "Justifier la réponse avec la règle face à une parole préoccupante.",
          payload: {
            statement: "Si une résidente a des troubles de la mémoire, on peut ignorer ce qu’elle dit sur une maltraitance.",
            correctAnswer: false,
            explanation: "Faux : toute parole préoccupante est prise au sérieux. On note les mots exacts et on alerte, sans juger.",
          },
        },
        {
          title: "Vrai ou faux : l’absence d’action",
          type: "true_false",
          instructions: "Définir la maltraitance pour répondre.",
          payload: {
            statement: "Laisser une personne sans réponse à son appel pendant longtemps peut être une forme de maltraitance.",
            correctAnswer: true,
            explanation: "Vrai : la maltraitance peut être un acte, une parole ou une absence d’action qui porte atteinte à la personne.",
          },
        },
        {
          title: "Vrai ou faux : la bientraitance, l’affaire de tous",
          type: "true_false",
          instructions: "Indiquer qui est concerné par la bientraitance.",
          payload: {
            statement: "La bientraitance concerne seulement le directeur de l’établissement.",
            correctAnswer: false,
            explanation: "Faux : c’est une démarche collective. Chaque professionnel y participe par ses gestes, ses paroles et sa vigilance.",
          },
        },
      ],
    },
  ],
};
