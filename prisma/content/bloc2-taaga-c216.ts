import type { InitialLearningSequence } from "./catalog-types";

// Séquence Bloc 2 de T AAGA — compétence C2.1.6 « Surveiller l’état de la
// personne et intervenir en conséquence » du référentiel du CAP AAGA (arrêté du
// 6 février 2023, bloc n°2).
// Traçabilité complète des sources : docs/mapping-pedagogique-t-aaga-bloc2-s2-s6.md
//
// Contenu repris des séances 1 à 4 de la séquence 5 de l’enseignante
// (CAP/CAP AAGA - Bloc 2/Sequences/Sequence_5). Le cours donne la conduite à
// tenir mais détaille peu les manifestations de chaque pathologie, que le
// référentiel demande d’« indiquer » : les signes ajoutés (diabète, insuffisance
// rénale, varices, phlébite, dépression, Alzheimer, Parkinson, douleur, escarre,
// dénutrition) sont listés dans la fiche de traçabilité. Les huit verbes de
// consigne (Identifier, Repérer, Classer, Indiquer, Citer, Décrire, Expliquer,
// Justifier) font l’objet d’une activité de décodage en début de séquence.
export const bloc2TAagaC216Sequence: InitialLearningSequence = {
  title: "C2.1.6. Surveiller, alerter et transmettre",
  description:
    "Tu vas apprendre à repérer chez un résident des Glycines un signe inhabituel, à alerter la bonne personne et à transmettre des faits précis, sans jamais poser de diagnostic.",
  lessons: [
    {
      title: "Repérer les signes digestifs, du diabète, urinaires et des jambes",
      description:
        "Tu vas apprendre à reconnaître les signes à surveiller pour ces maladies et à savoir quand alerter.",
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
              { id: "citer", left: "Citer", right: "Nommer précisément des éléments sans les expliquer" },
              { id: "decrire", left: "Décrire", right: "Dire ce que l’on voit" },
              { id: "expliquer", left: "Expliquer", right: "Rendre clair et compréhensible un phénomène" },
              { id: "justifier", left: "Justifier", right: "Trouver les éléments qui montrent qu’une affirmation est vraie" },
            ],
            explanation:
              "Repérer le verbe avant de répondre permet de savoir ce qui est réellement attendu, à l’écrit comme à l’oral.",
          },
        },
        {
          title: "À retenir : observer sans diagnostiquer",
          type: "content",
          instructions: "Repérer les signes à surveiller et la conduite à tenir.",
          payload: {
            body: "Une manifestation est un signe physique ou comportemental que l’on peut observer. Je décris des faits, je ne pose pas de diagnostic. Je repère un changement par rapport à l’habitude de la personne.\n\nVomissements, diarrhées : j’observe la fréquence et l’aspect, j’assure le confort et l’hygiène. Chez la personne âgée, ils font courir un risque de déshydratation : je transmets.\n\nConstipation : je relève le changement du transit et l’inconfort exprimé, je favorise les habitudes prévues et je transmets.\n\nDiabète : un état inhabituel (sueurs, pâleur, tremblements, confusion, malaise) impose d’alerter immédiatement l’infirmier, selon le protocole.\n\nIncontinence urinaire : des fuites d’urine involontaires. Je respecte la dignité de la personne et je transmets tout changement. Insuffisance rénale déjà connue : je transmets par exemple des jambes qui gonflent, une grande fatigue ou moins d’urines, et je respecte les consignes de boissons.\n\nVarices : des veines gonflées et visibles, des jambes lourdes. Un mollet douloureux, gonflé, chaud ou rouge peut faire penser à une phlébite : je ne masse pas, je sécurise et j’alerte immédiatement.\n\nJe ne décide jamais d’un traitement, d’un médicament ou d’un régime.",
          },
        },
        {
          title: "Jeu : relier le signe à la situation",
          type: "matching",
          instructions: "Identifier la situation qui correspond à chaque signe observé.",
          payload: {
            prompt: "Relie chaque signe observé chez un résident à la situation qu’il évoque.",
            pairs: [
              { id: "transit", left: "Pas de selles depuis plusieurs jours, ventre inconfortable", right: "Constipation" },
              { id: "sueurs", left: "Sueurs, pâleur et confusion chez un résident diabétique", right: "État inhabituel lié au diabète" },
              { id: "fuites", left: "Fuites d’urine involontaires", right: "Incontinence urinaire" },
              { id: "veines", left: "Veines gonflées et visibles, jambes lourdes", right: "Varices" },
              { id: "mollet", left: "Mollet douloureux, gonflé, chaud et rouge", right: "Signes qui peuvent évoquer une phlébite" },
            ],
            explanation:
              "Reconnaître un signe permet d’adapter l’accompagnement et d’alerter à temps. Le diagnostic reste l’affaire des soignants.",
          },
        },
        {
          title: "Jeu : la frontière du rôle",
          type: "sorting",
          instructions: "Classer chaque décision selon qu’elle relève ou non du rôle de l’agent.",
          payload: {
            prompt: "Range chaque décision.",
            categories: [
              { id: "role", label: "L’agent le fait" },
              { id: "hors_role", label: "L’agent ne le fait jamais" },
            ],
            items: [
              { id: "observer", label: "Observer et noter la fréquence des vomissements", categoryId: "role" },
              { id: "installer", label: "Installer la personne confortablement", categoryId: "role" },
              { id: "securiser", label: "Sécuriser et alerter face à un mollet chaud et gonflé", categoryId: "role" },
              { id: "transmettre", label: "Transmettre un changement du transit", categoryId: "role" },
              { id: "diagnostiquer", label: "Annoncer que c’est une phlébite", categoryId: "hors_role" },
              { id: "medicament", label: "Donner un médicament contre la diarrhée", categoryId: "hors_role" },
              { id: "regime", label: "Supprimer le sucre du repas d’un résident diabétique", categoryId: "hors_role" },
              { id: "masser", label: "Masser une jambe douloureuse", categoryId: "hors_role" },
            ],
            explanation:
              "L’agent observe, installe, sécurise et transmet. Il ne diagnostique pas et ne décide ni traitement ni régime.",
          },
        },
        {
          title: "Jeu : alerter tout de suite ou transmettre",
          type: "sorting",
          instructions: "Classer chaque situation selon le moment de l’alerte.",
          payload: {
            prompt: "Range chaque situation observée aux Glycines.",
            categories: [
              { id: "immediat", label: "J’alerte immédiatement" },
              { id: "transmission", label: "Je transmets à l’équipe" },
            ],
            items: [
              { id: "mollet", label: "Mollet soudain douloureux, chaud et gonflé", categoryId: "immediat" },
              { id: "diabete", label: "Résident diabétique en sueurs, pâle et confus", categoryId: "immediat" },
              { id: "vomit", label: "Vomissements répétés depuis ce matin, résident très fatigué", categoryId: "immediat" },
              { id: "transit", label: "Changement du transit depuis deux jours", categoryId: "transmission" },
              { id: "lourdes", label: "Jambes lourdes en fin de journée, déjà connues", categoryId: "transmission" },
              { id: "fuites", label: "Fuites urinaires plus fréquentes cette semaine", categoryId: "transmission" },
            ],
            explanation:
              "Un signe brutal ou inquiétant impose une alerte immédiate selon le protocole. Un changement progressif est transmis à l’équipe.",
          },
        },
        {
          title: "Quiz : les signes d’une possible phlébite",
          type: "qcm",
          instructions: "Repérer les signes qui imposent une alerte immédiate.",
          payload: {
            question: "Quels signes à la jambe imposent une alerte immédiate ? Plusieurs réponses sont possibles.",
            choices: [
              { id: "douleur", label: "Une douleur inhabituelle du mollet" },
              { id: "gonflement", label: "Un gonflement" },
              { id: "chaleur", label: "Une chaleur et une rougeur" },
              { id: "bas", label: "Des bas de contention bien posés" },
            ],
            correctChoiceIds: ["douleur", "gonflement", "chaleur"],
            explanation: "Ces signes peuvent évoquer une phlébite. On ne banalise pas, on ne masse pas et on alerte immédiatement.",
          },
        },
        {
          title: "Quiz : vomissements et personne âgée",
          type: "qcm",
          instructions: "Expliquer pourquoi des vomissements sont à surveiller chez une personne âgée.",
          payload: {
            question: "Pourquoi des vomissements ou des diarrhées répétés inquiètent-ils chez une personne âgée ?",
            choices: [
              { id: "deshydratation", label: "Parce qu’ils peuvent entraîner une déshydratation" },
              { id: "bruit", label: "Parce qu’ils dérangent les autres résidents" },
              { id: "rien", label: "Ils ne sont pas inquiétants à cet âge" },
            ],
            correctChoiceIds: ["deshydratation"],
            explanation: "La personne âgée perd vite de l’eau. On observe la fréquence et l’aspect, on assure le confort et on transmet.",
          },
        },
        {
          title: "Quiz : un résident diabétique en sueurs",
          type: "qcm",
          instructions: "Identifier la conduite à tenir face à un résident diabétique en état inhabituel.",
          payload: {
            question: "M. André, diabétique, est en sueurs, pâle et confus avant le repas. Que fais-tu ?",
            choices: [
              { id: "alerter", label: "Je reste près de lui, je le sécurise et j’alerte immédiatement l’infirmier" },
              { id: "attendre", label: "J’attends le repas, il ira mieux après" },
              { id: "insuline", label: "Je cherche son traitement dans sa chambre" },
            ],
            correctChoiceIds: ["alerter"],
            explanation: "Un état inhabituel chez un résident diabétique est une alerte. L’agent applique le protocole sans décider d’un traitement.",
          },
        },
        {
          title: "Vrai ou faux : masser une jambe douloureuse",
          type: "true_false",
          instructions: "Justifier la réponse avec la conduite à tenir face à une jambe douloureuse.",
          payload: {
            statement: "Masser un mollet chaud et douloureux soulage la personne et fait partie du rôle de l’agent.",
            correctAnswer: false,
            explanation: "Faux : ces signes peuvent évoquer une phlébite. On ne masse pas, on sécurise et on alerte immédiatement.",
          },
        },
        {
          title: "Vrai ou faux : comparer à l’habitude",
          type: "true_false",
          instructions: "Expliquer pourquoi on compare avec l’habitude de la personne.",
          payload: {
            statement: "Un signe se repère en le comparant à ce qui est habituel pour la personne.",
            correctAnswer: true,
            explanation: "Vrai : une incontinence connue n’a pas le même sens qu’une incontinence qui apparaît brutalement. C’est le changement qui alerte.",
          },
        },
        {
          title: "Vrai ou faux : l’insuffisance rénale connue",
          type: "true_false",
          instructions: "Indiquer la conduite à tenir avec un résident qui a une insuffisance rénale connue.",
          payload: {
            statement: "Pour un résident qui a une insuffisance rénale connue, l’agent respecte les consignes de boissons et transmet tout changement.",
            correctAnswer: true,
            explanation: "Vrai : il observe par exemple des jambes qui gonflent ou une grande fatigue, et il transmet sans conclure.",
          },
        },
      ],
    },
    {
      title: "Repérer les changements de l’humeur, de la mémoire, des mouvements et la douleur",
      description:
        "Tu vas apprendre à reconnaître les signes de la dépression, des troubles de la mémoire, de la maladie de Parkinson et de la douleur, et à adapter ton attitude.",
      activities: [
        {
          title: "À retenir : humeur, mémoire, mouvements, douleur",
          type: "content",
          instructions: "Repérer les signes et l’adaptation qui conviennent à chaque situation.",
          payload: {
            body: "Éléments dépressifs : tristesse qui dure, retrait, perte d’intérêt, changements de l’appétit ou du sommeil. J’écoute sans juger, je maintiens le lien et je transmets immédiatement tout propos préoccupant, comme l’envie de mourir.\n\nTroubles neurocognitifs et maladie d’Alzheimer : oubli des faits récents, désorientation dans le temps ou les lieux, difficulté à suivre une consigne. Je donne des repères simples, une consigne à la fois, un environnement stable, et je ne confronte pas brutalement la personne.\n\nMaladie de Parkinson : tremblement au repos, lenteur, raideur, petits pas, risque de chute. Je laisse du temps, je sécurise, je ne tire jamais la personne et je suis les aides prévues.\n\nDouleur : elle peut être dite ou montrée par le comportement (grimace, plainte, posture de protection, refus de bouger, agitation). Je reprends les mots de la personne, j’observe et je transmets.\n\nJe compare toujours à l’état habituel. Je parle calmement avec des phrases simples. Je valorise ce que la personne peut faire. Je transmets les faits et les paroles exactes.",
          },
        },
        {
          title: "Jeu : à chaque situation ses signes",
          type: "sorting",
          instructions: "Classer chaque signe dans la situation qu’il évoque.",
          payload: {
            prompt: "Range chaque signe observé.",
            categories: [
              { id: "depression", label: "Éléments dépressifs" },
              { id: "alzheimer", label: "Troubles de la mémoire" },
              { id: "parkinson", label: "Maladie de Parkinson" },
              { id: "douleur", label: "Douleur" },
            ],
            items: [
              { id: "triste", label: "Tristesse qui dure depuis des semaines", categoryId: "depression" },
              { id: "interet", label: "Ne s’intéresse plus à ce qu’elle aimait", categoryId: "depression" },
              { id: "oubli", label: "Oublie ce qu’on vient de lui dire", categoryId: "alzheimer" },
              { id: "desorientation", label: "Ne sait plus où elle se trouve", categoryId: "alzheimer" },
              { id: "tremblement", label: "Main qui tremble au repos", categoryId: "parkinson" },
              { id: "petits_pas", label: "Marche à petits pas, démarrage difficile", categoryId: "parkinson" },
              { id: "grimace", label: "Grimace en se levant", categoryId: "douleur" },
              { id: "protection", label: "Tient son bras contre elle et refuse de bouger", categoryId: "douleur" },
            ],
            explanation:
              "Reconnaître le signe aide à choisir la bonne attitude. On transmet toujours ce qu’on observe, sans conclure.",
          },
        },
        {
          title: "Jeu : l’adaptation qui convient",
          type: "matching",
          instructions: "Indiquer l’adaptation qui convient à chaque situation.",
          payload: {
            prompt: "Relie chaque situation à l’adaptation de l’agent.",
            pairs: [
              { id: "alzheimer", left: "Mme Yvette oublie les informations récentes", right: "Des repères simples, une consigne à la fois" },
              { id: "parkinson", left: "M. André se lève lentement à cause de sa maladie de Parkinson", right: "Lui laisser du temps et ne jamais le tirer" },
              { id: "depression", left: "Mme Rose se replie et parle peu depuis un deuil", right: "Écouter sans juger et maintenir le lien" },
              { id: "douleur", left: "Un résident grimace quand on l’installe", right: "Reprendre ses mots, observer et transmettre" },
            ],
            explanation:
              "Chaque adaptation respecte la personne et sa sécurité. Aucune ne remplace la transmission à l’équipe.",
          },
        },
        {
          title: "Jeu : rejouer autrement",
          type: "matching",
          instructions: "Identifier la réponse adaptée à chaque intervention maladroite.",
          payload: {
            prompt: "Relie chaque intervention maladroite à sa version adaptée.",
            pairs: [
              { id: "confronter", left: "« Mais non, votre mari est mort depuis longtemps ! »", right: "Écouter son inquiétude, la rassurer et proposer un repère calme" },
              { id: "presser", left: "« Allez, plus vite, on va être en retard ! »", right: "Laisser le temps de démarrer et sécuriser le passage" },
              { id: "infantiliser", left: "« Tu es sage aujourd’hui, mamie ? »", right: "S’adresser à elle par son nom, avec le vouvoiement" },
            ],
            explanation:
              "On ne confronte pas brutalement, on ne presse pas et on n’infantilise jamais. La personne reste un adulte respecté.",
          },
        },
        {
          title: "Quiz : un propos préoccupant",
          type: "qcm",
          instructions: "Justifier la conduite à tenir face à un propos préoccupant.",
          payload: {
            question: "Mme Rose te dit : « Je n’ai plus envie de vivre. » Que fais-tu ?",
            choices: [
              { id: "transmettre", label: "Je l’écoute calmement et je transmets immédiatement ses mots exacts à l’équipe" },
              { id: "minimiser", label: "Je lui dis que ça va passer et je n’en parle pas" },
              { id: "secret", label: "Je promets de garder le secret" },
            ],
            correctChoiceIds: ["transmettre"],
            explanation: "Un propos préoccupant est toujours pris au sérieux et transmis tout de suite, avec les paroles exactes.",
          },
        },
        {
          title: "Quiz : les signes de la douleur",
          type: "qcm",
          instructions: "Citer les signes qui peuvent montrer une douleur.",
          payload: {
            question: "Une personne qui parle peu peut montrer sa douleur par… Plusieurs réponses sont possibles.",
            choices: [
              { id: "grimace", label: "Une grimace" },
              { id: "plainte", label: "Une plainte ou un gémissement" },
              { id: "posture", label: "Une posture de protection" },
              { id: "refus", label: "Un refus de bouger" },
            ],
            correctChoiceIds: ["grimace", "plainte", "posture", "refus"],
            explanation: "La douleur peut être dite ou montrée. On observe le visage, la posture et le comportement, puis on transmet.",
          },
        },
        {
          title: "Quiz : aider M. André à se lever",
          type: "qcm",
          instructions: "Identifier l’attitude adaptée à une personne atteinte de la maladie de Parkinson.",
          payload: {
            question: "M. André, atteint de la maladie de Parkinson, met du temps à se lever. Que fais-tu ?",
            choices: [
              { id: "temps", label: "Je lui laisse le temps, je sécurise et je suis les aides prévues" },
              { id: "tirer", label: "Je le tire par le bras pour l’aider" },
              { id: "fauteuil", label: "Je le mets en fauteuil roulant pour gagner du temps" },
            ],
            correctChoiceIds: ["temps"],
            explanation: "Tirer la personne peut la déséquilibrer. On respecte son rythme et on valorise ce qu’elle peut faire seule.",
          },
        },
        {
          title: "Vrai ou faux : contredire une personne désorientée",
          type: "true_false",
          instructions: "Expliquer l’attitude à adopter avec une personne désorientée.",
          payload: {
            statement: "Avec une personne qui a des troubles de la mémoire, il faut la contredire fermement pour la ramener à la réalité.",
            correctAnswer: false,
            explanation: "Faux : on ne la confronte pas brutalement. On rassure, on donne des repères simples et un environnement stable.",
          },
        },
        {
          title: "Vrai ou faux : la douleur se montre aussi",
          type: "true_false",
          instructions: "Décrire comment une douleur peut se manifester.",
          payload: {
            statement: "Une personne peut avoir mal sans le dire, et le montrer par son comportement.",
            correctAnswer: true,
            explanation: "Vrai : grimace, plainte, agitation, repli ou refus de bouger peuvent signaler une douleur.",
          },
        },
        {
          title: "Vrai ou faux : poser le diagnostic d’Alzheimer",
          type: "true_false",
          instructions: "Justifier la réponse avec les limites du rôle de l’agent.",
          payload: {
            statement: "Si une résidente oublie souvent, l’agent peut noter dans la transmission « Mme Yvette a Alzheimer ».",
            correctAnswer: false,
            explanation: "Faux : l’agent décrit des faits, par exemple « a demandé trois fois en dix minutes où était la salle à manger ». Il ne pose pas de diagnostic.",
          },
        },
      ],
    },
    {
      title: "Repérer les signes de la peau, de la dénutrition et des atteintes sensorielles",
      description:
        "Tu vas apprendre à repérer une rougeur qui dure, une baisse de l’appétit et à adapter ta communication à une personne qui entend ou voit mal.",
      activities: [
        {
          title: "À retenir : peau, alimentation, audition et vision",
          type: "content",
          instructions: "Repérer les signes à transmettre et les adaptations prévues.",
          payload: {
            body: "Une escarre est une lésion de la peau liée notamment à une pression prolongée. Elle commence souvent par une rougeur qui ne disparaît pas sur une zone d’appui : talon, bas du dos, hanche. Une rougeur inhabituelle se repère et se transmet.\n\nJe participe aux mesures de prévention prévues (installation, changements de position selon l’organisation, confort, alimentation et hydratation) sans jamais traiter une plaie.\n\nLa dénutrition est un état lié à des apports insuffisants par rapport aux besoins. Signes : baisse des prises alimentaires, perte d’intérêt pour les repas, perte de poids, vêtements qui deviennent larges, fatigue. Je note ce qui est réellement mangé et bu.\n\nSurdité : je me place face à la personne, visage visible, je réduis le bruit, j’adapte mon débit et je vérifie qu’elle a compris.\n\nCécité : j’annonce ma présence, je me présente, je décris l’environnement, je garde des repères stables et je propose mon bras.\n\nPlusieurs signes ensemble, comme une rougeur au talon, peu de repas et une confusion nouvelle, se transmettent ensemble et rapidement.",
          },
        },
        {
          title: "Jeu : la matinée de M. André",
          type: "sorting",
          instructions: "Classer chaque élément de la matinée de M. André.",
          payload: {
            prompt: "Ce matin, M. André a une rougeur au talon, il a peu mangé depuis trois jours et il semble confus. Range chaque élément.",
            categories: [
              { id: "observation", label: "Observation à noter" },
              { id: "action", label: "Action autorisée" },
              { id: "transmission", label: "Transmission rapide" },
            ],
            items: [
              { id: "rougeur", label: "Rougeur au talon qui ne disparaît pas", categoryId: "observation" },
              { id: "repas", label: "Quart du plateau mangé, trois jours de suite", categoryId: "observation" },
              { id: "confusion", label: "Confusion que l’équipe ne lui connaissait pas", categoryId: "observation" },
              { id: "installer", label: "L’installer confortablement selon le protocole", categoryId: "action" },
              { id: "boire", label: "Lui proposer à boire selon les consignes", categoryId: "action" },
              { id: "ensemble", label: "Signaler les trois signes ensemble à l’infirmier", categoryId: "transmission" },
            ],
            explanation:
              "Les trois signes réunis sont plus inquiétants qu’un seul. On les transmet ensemble et rapidement, sans traiter la peau.",
          },
        },
        {
          title: "Jeu : communiquer avec une personne qui entend ou voit mal",
          type: "sorting",
          instructions: "Classer chaque adaptation selon la personne à qui elle convient.",
          payload: {
            prompt: "Range chaque adaptation.",
            categories: [
              { id: "surdite", label: "Personne qui entend mal" },
              { id: "cecite", label: "Personne qui voit mal ou pas du tout" },
            ],
            items: [
              { id: "face", label: "Se placer face à elle, visage visible", categoryId: "surdite" },
              { id: "bruit", label: "Réduire le bruit ambiant", categoryId: "surdite" },
              { id: "debit", label: "Adapter son débit et vérifier la compréhension", categoryId: "surdite" },
              { id: "annoncer", label: "Annoncer sa présence en entrant", categoryId: "cecite" },
              { id: "decrire", label: "Décrire l’environnement", categoryId: "cecite" },
              { id: "bras", label: "Proposer son bras pour la guider", categoryId: "cecite" },
            ],
            explanation:
              "Pour la surdité, on facilite la lecture du visage et l’écoute. Pour la cécité, on remplace la vue par la parole et des repères stables.",
          },
        },
        {
          title: "Jeu : relier le mot à sa définition",
          type: "matching",
          instructions: "Identifier la définition de chaque mot.",
          payload: {
            prompt: "Relie chaque mot à sa définition.",
            pairs: [
              { id: "escarre", left: "Escarre", right: "Lésion de la peau liée notamment à une pression prolongée" },
              { id: "denutrition", left: "Dénutrition", right: "État lié à des apports insuffisants par rapport aux besoins" },
              { id: "surdite", left: "Surdité", right: "Diminution ou perte de l’audition" },
              { id: "cecite", left: "Cécité", right: "Perte très importante ou totale de la vision" },
            ],
            explanation: "Ces quatre situations sont fréquentes en EHPAD et demandent une vigilance quotidienne.",
          },
        },
        {
          title: "Quiz : où surveiller la peau",
          type: "qcm",
          instructions: "Repérer les zones où une escarre peut apparaître.",
          payload: {
            question: "Sur quelles zones surveilles-tu particulièrement la peau d’une personne qui reste longtemps couchée ou assise ? Plusieurs réponses sont possibles.",
            choices: [
              { id: "talon", label: "Les talons" },
              { id: "dos", label: "Le bas du dos" },
              { id: "hanche", label: "Les hanches" },
              { id: "front", label: "Le front" },
            ],
            correctChoiceIds: ["talon", "dos", "hanche"],
            explanation: "Les escarres apparaissent sur les zones d’appui, là où le poids du corps appuie longtemps.",
          },
        },
        {
          title: "Quiz : les signes de la dénutrition",
          type: "qcm",
          instructions: "Citer les signes qui peuvent évoquer une dénutrition.",
          payload: {
            question: "Quels signes peuvent faire penser à une dénutrition ? Plusieurs réponses sont possibles.",
            choices: [
              { id: "prises", label: "Une baisse des quantités mangées" },
              { id: "interet", label: "Une perte d’intérêt pour les repas" },
              { id: "vetements", label: "Des vêtements qui deviennent trop larges" },
              { id: "appetit", label: "Un plateau terminé à chaque repas" },
            ],
            correctChoiceIds: ["prises", "interet", "vetements"],
            explanation: "On note ce qui est réellement mangé et bu, et on transmet une baisse qui dure.",
          },
        },
        {
          title: "Quiz : une observation bien écrite",
          type: "qcm",
          instructions: "Identifier l’observation la plus précise.",
          payload: {
            question: "Quelle observation sur le repas de M. André est la plus utile à l’équipe ?",
            choices: [
              { id: "precise", label: "« A mangé un quart du plat et bu un demi-verre d’eau au déjeuner. »" },
              { id: "vague", label: "« N’a pas beaucoup mangé. »" },
              { id: "jugement", label: "« Fait le difficile à table. »" },
            ],
            correctChoiceIds: ["precise"],
            explanation: "Une observation chiffrée, quand c’est possible, permet de suivre l’évolution. Un jugement n’apporte rien.",
          },
        },
        {
          title: "Vrai ou faux : soigner la rougeur",
          type: "true_false",
          instructions: "Indiquer la limite du rôle de l’agent face à une rougeur.",
          payload: {
            statement: "Face à une rougeur au talon, l’agent applique une crème qu’il trouve dans la chambre.",
            correctAnswer: false,
            explanation: "Faux : l’agent repère et transmet. Il participe à la prévention prévue mais ne traite jamais une plaie.",
          },
        },
        {
          title: "Vrai ou faux : parler face à la personne",
          type: "true_false",
          instructions: "Expliquer l’intérêt de se placer face à une personne qui entend mal.",
          payload: {
            statement: "Se placer face à une personne qui entend mal l’aide à comprendre grâce au visage et aux lèvres.",
            correctAnswer: true,
            explanation: "Vrai : elle voit les expressions et le mouvement des lèvres. On réduit aussi le bruit autour.",
          },
        },
        {
          title: "Vrai ou faux : plusieurs signes ensemble",
          type: "true_false",
          instructions: "Justifier pourquoi on transmet plusieurs signes ensemble.",
          payload: {
            statement: "Une rougeur au talon, peu de repas et une confusion nouvelle doivent être transmis ensemble et rapidement.",
            correctAnswer: true,
            explanation: "Vrai : réunis, ces signes donnent à l’infirmier une vision complète de l’état de M. André.",
          },
        },
      ],
    },
    {
      title: "Hiérarchiser, alerter et transmettre fidèlement",
      description:
        "Tu vas apprendre à distinguer une urgence d’une information à transmettre et à rédiger une transmission précise.",
      activities: [
        {
          title: "À retenir : observer, alerter, transmettre",
          type: "content",
          instructions: "Repérer les éléments d’une transmission fidèle.",
          payload: {
            body: "Je distingue trois niveaux. L’urgence (malaise, difficulté à respirer, chute avec douleur, signes brutaux) : j’alerte immédiatement selon le protocole d’alerte. L’alerte non urgente : je préviens rapidement le professionnel compétent. Le suivi : je transmets par écrit pour que l’équipe suive l’évolution.\n\nL’écrit ne retarde jamais l’alerte orale.\n\nUn fait est un élément observé ou une parole rapportée, sans jugement. Je distingue ce que j’ai vu de ce que l’on m’a dit.\n\nUne transmission fidèle dit : qui, quand, où, les faits, les paroles exactes entre guillemets, l’action réalisée dans ma limite et à qui j’ai transmis.\n\nJ’écarte les jugements comme « capricieux » ou « confus d’habitude ». Une information préoccupante, qui fait craindre un danger ou une atteinte, va sans délai à la personne compétente. La traçabilité garde une trace datée de l’action ou de l’information.",
          },
        },
        {
          title: "Jeu : urgence, alerte ou suivi",
          type: "sorting",
          instructions: "Classer chaque situation selon son niveau.",
          payload: {
            prompt: "Range chaque situation observée aux Glycines.",
            categories: [
              { id: "urgence", label: "Urgence : alerte immédiate" },
              { id: "alerte", label: "Alerte rapide non urgente" },
              { id: "suivi", label: "Suivi par transmission écrite" },
            ],
            items: [
              { id: "sol", label: "Mme Denise est au sol et se plaint de la hanche", categoryId: "urgence" },
              { id: "respire", label: "Un résident a du mal à respirer", categoryId: "urgence" },
              { id: "rougeur", label: "Rougeur au talon qui ne disparaît pas", categoryId: "alerte" },
              { id: "refus", label: "Refus du déjeuner, inhabituel chez M. Karim", categoryId: "alerte" },
              { id: "sommeil", label: "Mme Rose a dormi deux heures de plus que d’habitude, sans autre signe", categoryId: "suivi" },
              { id: "souhait", label: "M. Karim souhaite changer l’heure de sa douche", categoryId: "suivi" },
            ],
            explanation:
              "Hiérarchiser permet d’agir vite quand il le faut. Une chute ou une difficulté à respirer n’attendent jamais la transmission écrite.",
          },
        },
        {
          title: "Jeu : fait ou jugement",
          type: "sorting",
          instructions: "Classer chaque phrase selon qu’elle décrit un fait ou un jugement.",
          payload: {
            prompt: "Range chaque phrase trouvée dans des transmissions.",
            categories: [
              { id: "fait", label: "Fait à garder" },
              { id: "jugement", label: "Jugement à écarter" },
            ],
            items: [
              { id: "chute", label: "« Trouvée au sol à 7 h 10 près du lit, dit : “J’ai glissé.” »", categoryId: "fait" },
              { id: "repas", label: "« A refusé le plateau à 12 h, dit ne pas avoir faim. »", categoryId: "fait" },
              { id: "propos", label: "« A demandé trois fois sa fille entre 15 h et 15 h 30. »", categoryId: "fait" },
              { id: "capricieux", label: "« Est capricieux à table. »", categoryId: "jugement" },
              { id: "confus", label: "« Confus, comme d’habitude. »", categoryId: "jugement" },
              { id: "comedie", label: "« Fait sa comédie pour qu’on vienne. »", categoryId: "jugement" },
            ],
            explanation:
              "Un fait précise l’heure, ce qui est vu et les paroles exactes. Un jugement n’aide pas l’équipe et peut nuire à la personne.",
          },
        },
        {
          title: "Jeu : construire la transmission",
          type: "matching",
          instructions: "Indiquer le contenu de chaque rubrique de la transmission.",
          payload: {
            prompt: "Mme Denise a été trouvée au sol. Relie chaque rubrique à son contenu.",
            pairs: [
              { id: "qui", left: "Qui", right: "Mme Denise, chambre 12" },
              { id: "quand", left: "Quand et où", right: "7 h 10, au pied du lit" },
              { id: "faits", left: "Faits et paroles", right: "Au sol, se tient la hanche, dit : « J’ai glissé »" },
              { id: "action", left: "Action dans ma limite", right: "Ne l’ai pas relevée, l’ai couverte, suis restée près d’elle" },
              { id: "destinataire", left: "À qui", right: "Infirmière alertée oralement à 7 h 11" },
            ],
            explanation:
              "La transmission écrite complète l’alerte orale, qui a été donnée en premier.",
          },
        },
        {
          title: "Quiz : l’écrit avant l’alerte",
          type: "qcm",
          instructions: "Justifier l’ordre entre alerte orale et transmission écrite.",
          payload: {
            question: "Mme Denise est au sol et se plaint de la hanche. Que fais-tu d’abord ?",
            choices: [
              { id: "alerter", label: "J’alerte immédiatement selon le protocole, j’écrirai ensuite" },
              { id: "ecrire", label: "Je rédige d’abord la transmission pour ne rien oublier" },
              { id: "relever", label: "Je la relève seul tout de suite" },
            ],
            correctChoiceIds: ["alerter"],
            explanation: "L’écrit ne retarde jamais l’alerte orale. Une personne au sol avec une douleur relève du protocole d’alerte.",
          },
        },
        {
          title: "Quiz : ce que contient une transmission fidèle",
          type: "qcm",
          instructions: "Citer les éléments d’une transmission fidèle.",
          payload: {
            question: "Que doit contenir une transmission fidèle ? Plusieurs réponses sont possibles.",
            choices: [
              { id: "heure", label: "La date et l’heure" },
              { id: "faits", label: "Les faits observés" },
              { id: "paroles", label: "Les paroles exactes entre guillemets" },
              { id: "action", label: "L’action réalisée et le destinataire" },
              { id: "avis", label: "Mon avis sur le caractère de la personne" },
            ],
            correctChoiceIds: ["heure", "faits", "paroles", "action"],
            explanation: "Une transmission fidèle est précise, datée, factuelle. Elle ne contient ni jugement ni diagnostic.",
          },
        },
        {
          title: "Quiz : ce que l’on m’a dit",
          type: "qcm",
          instructions: "Identifier la bonne façon de transmettre une information rapportée.",
          payload: {
            question: "Un collègue te dit que M. Karim est tombé cette nuit, mais tu ne l’as pas vu. Comment l’écris-tu ?",
            choices: [
              { id: "rapporte", label: "« Selon Enzo, agent de nuit, M. Karim serait tombé vers 3 h. »" },
              { id: "vu", label: "« M. Karim est tombé à 3 h. »" },
              { id: "rien", label: "Je n’écris rien, je ne l’ai pas vu" },
            ],
            correctChoiceIds: ["rapporte"],
            explanation: "On distingue ce qu’on a vu de ce qu’on nous a dit, en précisant qui l’a rapporté.",
          },
        },
        {
          title: "Vrai ou faux : les paroles entre guillemets",
          type: "true_false",
          instructions: "Expliquer l’intérêt de citer les paroles exactes.",
          payload: {
            statement: "Écrire les paroles importantes de la personne entre guillemets rend la transmission plus fidèle.",
            correctAnswer: true,
            explanation: "Vrai : les mots exacts évitent toute interprétation et aident l’infirmier à évaluer la situation.",
          },
        },
        {
          title: "Vrai ou faux : « confus comme d’habitude »",
          type: "true_false",
          instructions: "Justifier la réponse avec la définition d’un fait.",
          payload: {
            statement: "« Confus comme d’habitude » est une observation utile à l’équipe.",
            correctAnswer: false,
            explanation: "Faux : c’est un jugement. Il faut décrire ce qu’on a vu et entendu, avec l’heure.",
          },
        },
        {
          title: "Vrai ou faux : choisir le bon interlocuteur",
          type: "true_false",
          instructions: "Indiquer à qui l’on adresse une information préoccupante.",
          payload: {
            statement: "Une information préoccupante peut attendre la réunion d’équipe de la semaine suivante.",
            correctAnswer: false,
            explanation: "Faux : elle va sans délai à la personne compétente, avec l’outil prévu par l’organisation.",
          },
        },
      ],
    },
  ],
};
