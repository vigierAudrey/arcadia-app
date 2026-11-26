# Mapping pédagogique — T AAGA / PSE / Séquences 3 à 6 (modules C4, C6, C7, A2, A7, D2, D1, D3)

Traçabilité des huit séquences de PSE ajoutées le 2026-11-26 pour la classe T AAGA, au
format défini par [`pedagogie-mapping-format.md`](pedagogie-mapping-format.md) et selon la
règle d'autorité de [`pedagogie-agents.md`](pedagogie-agents.md) (§7 et §10).

Les séquences 1 et 2 de cette même classe ont leurs propres fiches :
[`mapping-pedagogique-t-aaga.md`](mapping-pedagogique-t-aaga.md) (C1) et
[`mapping-pedagogique-t-aaga-c5.md`](mapping-pedagogique-t-aaga-c5.md) (C5). Le Bloc 2 de
la classe T AAGA est un TeachingArea distinct, avec son propre référentiel :
[`mapping-pedagogique-t-aaga-bloc2.md`](mapping-pedagogique-t-aaga-bloc2.md). Aucune source
du Bloc 2 n'a servi à justifier ces séquences PSE (§5), même quand le cours fait un pont
pédagogique avec le Bloc 2 (bionettoyage, dénutrition, service des repas).

## Fiche de traçabilité commune (§7)

| Champ | Valeur |
|---|---|
| Formation | CAP Agent accompagnant au grand âge (AAGA) |
| Niveau | Terminale |
| Classe | `T AAGA` |
| Enseignement/bloc | **PSE** — et non le Bloc 2 ni les Maths appliquées, TeachingArea distincts de la même classe |
| Référentiel officiel identifié | Programme de PSE en CAP — « Annexe : Prévention-santé-environnement — Classes préparant au certificat d'aptitude professionnelle », arrêté du 3 avril 2019, BO spécial n° 5 du 11 avril 2019 |
| Chemin exact du référentiel | `CAP/REFERENTIEL_CAP_PSE/spe641annexe1105406pdf-85401.pdf` |
| Progression consultée | `CAP/CAP AAGA - PSE/Progression_annuelle_PSE_CAP_AAGA_CORRIGEE.pdf` — séquences 3 à 6 |
| Cours consultés | `CAP/CAP AAGA - PSE/Sequences/Sequence_3` à `Sequence_6` : fichiers `S*_seance_0*_complete.md` et `S*_bilan_et_evaluation_sequence_complete.md` (versions courantes, hors dossiers `_a_supprimer/`) ; pour la friction hydroalcoolique, `Sequence_3/S3_seance_03_…/…Documents a imprimer.docx` (les 7 étapes) |
| Consignes appliquées | Verbes d'action de `pedagogie-agents.md` §9 (repris de `_COMMUN_CONSIGNES_IA/VERBES_ACTION_CONSIGNES.md`) |
| Conformité constatée | **OUI** pour C4, C6, C7, A2, D1, D2, D3 ; **À VÉRIFIER** pour un point d'A7 (voir divergence 1) |
| État du mapping (§10) | `VALIDE` — contenu directement repris des séances déjà rédigées par l'enseignante pour cette classe (situations, personnages, lexique, « Je retiens », corrections), transposé le 2026-11-26, sur le même principe que les séquences Bac Pro du 2026-10-28 et du 2026-10-31 |

## Découpage : une séquence du site par module du programme

Les séquences 4, 5 et 6 du cours couvrent chacune plusieurs modules. Conformément à la
doctrine de catalogue (§4 : le référentiel structure le catalogue), chaque module devient
une séquence distincte du site.

| Séquence du cours | Module | Séquence du site | Séances du site ← séances du cours | Activités | Fichier |
|---|---|---|---|---|---|
| 3 — Le risque biologique en EHPAD | C4 | `C4. La démarche de prévention appliquée à un risque spécifique au métier` | 3 ← S3 séances 1, 2, 3 | 41 | `prisma/content/pse-taaga-c4.ts` |
| 4 — Qui veille sur ma santé au travail ? | C6 | `C6. Les acteurs et les organismes de la prévention` | 2 ← S4 séances 1, 2 | 26 | `prisma/content/pse-taaga-c6.ts` |
| 4 | C7 | `C7. Le suivi médical des salariés et la vaccination` | 2 ← S4 séances 3, 4 | 27 | `prisma/content/pse-taaga-c7.ts` |
| 5 — Bien manger, bien dormir | A2 | `A2. Le sommeil, un rythme biologique` | 2 ← S5 séances 1, 2 | 26 | `prisma/content/pse-taaga-a2.ts` |
| 5 | A7 | `A7. L’alimentation adaptée à son activité` | 3 ← S5 séances 3, 4, 5 | 37 | `prisma/content/pse-taaga-a7.ts` |
| 6 — Mon premier salaire | D2 | `D2. Le budget` | 2 ← S6 séances 1, 2 | 26 | `prisma/content/pse-taaga-d2.ts` |
| 6 | D1 | `D1. L’assurance` | 2 ← S6 séances 3, 4 | 26 | `prisma/content/pse-taaga-d1.ts` |
| 6 | D3 | `D3. Les achats` | 2 ← S6 séances 5, 6 | 27 | `prisma/content/pse-taaga-d3.ts` |
| **Total** | | **8 séquences** | **18 séances** | **236** | |

Toutes les activités sont **CORE** : chacune reprend une notion du cours, elle-même
rattachée à un objectif ciblé du module.

## Correspondance objectifs du référentiel → séances du site

Les objectifs et notions clés sont repris textuellement des tableaux de l'annexe CAP PSE.

### C4 — La démarche de prévention appliquée à un risque spécifique au métier

| Objectif ciblé | Notions clés | Séance du site |
|---|---|---|
| Repérer la prépondérance d'un risque spécifique à un secteur professionnel donné parmi un ensemble de risques | Risque spécifique ; classification des risques | Repérer le risque biologique, un risque majeur du métier |
| Appliquer une démarche d'analyse simple ou à l'aide d'outils méthodologiques au risque du secteur professionnel lors d'une activité au poste de travail | Processus ; dommage potentiel ; démarche | Repérer le risque biologique… (schéma d'apparition du dommage) ; Expliquer comment un microbe se transmet (chaîne de transmission) |
| Mettre en évidence les effets physio-pathologiques du risque | Effets physio-pathologiques ; santé | Expliquer comment un microbe se transmet |
| Proposer des mesures de protection collective et individuelle à partir d'une sélection | Protection collective ; protection individuelle | Indiquer les mesures qui protègent du risque biologique |

### C6 — Les acteurs et les organismes de la prévention

| Objectif ciblé | Notions clés | Séance du site |
|---|---|---|
| Identifier les acteurs de prévention interne à l'entreprise | Prévention ; « salarié compétent » pour la PPRP | Identifier les acteurs de prévention dans l'entreprise |
| Expliquer les rôles du CSE liés à la santé et sécurité au travail | Instance représentative | Identifier les acteurs de prévention dans l'entreprise |
| Identifier les missions du service de santé au travail | Médecin du travail ; IPRP | Identifier les acteurs de prévention hors de l'entreprise |
| Identifier les missions des acteurs de prévention extérieurs à l'entreprise | Inspection du travail (CARSAT dans la colonne des activités) | Identifier les acteurs de prévention hors de l'entreprise |

### C7 — Le suivi médical des salariés et la vaccination

| Objectif ciblé | Notions clés | Séance du site |
|---|---|---|
| Énoncer les intérêts des visites médicales du salarié | Aptitudes au travail ; suivi médical individuel ; protection de la santé | Expliquer l'intérêt des visites médicales |
| Expliquer le principe de la vaccination | Micro-organisme ; virulence atténuée ; antigène ; anticorps | Expliquer le principe de la vaccination |
| Expliquer l'intérêt de la vaccination pour l'individu, pour la collectivité | Protection individuelle ; protection collective ; vaccin obligatoire | Expliquer le principe de la vaccination |

### A2 — Le sommeil, un rythme biologique

| Objectif ciblé | Notions clés | Séance du site |
|---|---|---|
| Identifier les caractéristiques de la fonction physiologique « sommeil » | Rythmes biologiques ; fréquence ; cycle | Identifier les cycles et les rôles du sommeil |
| Présenter les rôles du sommeil | Récupération physique ; récupération mentale | Identifier les cycles et les rôles du sommeil |
| Identifier les effets et les conséquences professionnelles et sociales du manque de sommeil | Effets / conséquences | Repérer les risques du manque de sommeil |
| Proposer des mesures pour favoriser un sommeil récupérateur | Prévention individuelle ; hygiène du sommeil | Repérer les risques du manque de sommeil |

### A7 — L'alimentation adaptée à son activité

| Objectif ciblé | Notions clés | Séance du site |
|---|---|---|
| Repérer les besoins nutritionnels en lien avec l'état physiologique | Besoins énergétiques ; besoins fonctionnels ; facteur de variation | Repérer les besoins alimentaires du corps |
| Indiquer les principes d'une alimentation équilibrée | Nutriment/aliment ; groupes alimentaires ; composition d'un repas ; rythme alimentaire | Repérer les besoins alimentaires du corps |
| Identifier, à partir de compositions et de répartitions de repas, les erreurs fréquentes et proposer des améliorations | Répartition des prises alimentaires ; grignotage ; excès ; carences | Identifier les erreurs alimentaires fréquentes |
| Expliquer les conséquences des erreurs alimentaires sur la santé de l'individu et sur son activité professionnelle | Conséquences ; activité professionnelle | Identifier les erreurs alimentaires fréquentes |
| Effectuer un choix alimentaire raisonné parmi plusieurs propositions en tenant compte des contraintes professionnelles | Contraintes professionnelles ; prévention | Justifier un choix alimentaire avec des horaires décalés |

### D2 — Le budget

| Objectif ciblé | Notions clés | Séance du site |
|---|---|---|
| Identifier les différentes catégories de recettes et de dépenses d'un budget | Revenus liés au travail ; revenus sociaux ; dépense incompressible | Identifier les recettes et les dépenses d'un budget |
| Énoncer la principale règle de gestion d'un budget | Budget équilibré, déficitaire, excédentaire ; équilibre | Identifier les recettes et les dépenses d'un budget |
| Expliquer le principe de l'épargne et les critères de choix | Intérêts ; épargne de précaution | Comparer l'épargne et le crédit |
| Expliquer les avantages et les inconvénients d'un crédit à la consommation | Mensualités ; TAEG ; surendettement ; rétractation ; engagement réciproque | Comparer l'épargne et le crédit |

### D1 — L'assurance

| Objectif ciblé | Notions clés | Séance du site |
|---|---|---|
| Expliquer le principe de l'assurance comme fonctionnement solidaire | Risque ; sinistre ; solidarité | Expliquer le principe de l'assurance |
| Identifier les garanties et les clauses restrictives à partir d'un contrat ou d'extraits de contrat | Garanties ; indemnisation/cotisation ; contrat ; clause d'exclusion | Expliquer le principe de l'assurance |
| Démontrer le caractère obligatoire ou facultatif d'une assurance à partir d'un texte réglementaire | Responsabilité civile ; législation/réglementation | Expliquer le principe de l'assurance |
| Repérer les démarches à effectuer dans une situation donnée en cas de sinistre à partir d'une procédure, d'un formulaire | Nature du sinistre ; déclaration ; formulaire | Repérer les démarches en cas de sinistre |

### D3 — Les achats

| Objectif ciblé | Notions clés | Séance du site |
|---|---|---|
| Expliquer les avantages et les inconvénients du e-commerce pour le consommateur | Achats en ligne ; conditions générales de vente ; délai de rétractation | Repérer les pièges des achats en ligne |
| Hiérarchiser dans une situation donnée les critères de choix pour un produit en fonction de différents facteurs | Critères | Repérer les pièges des achats en ligne |
| Repérer et décoder les informations utiles au choix sur une étiquette de produit à consommer pour son alimentation | DLC/DDM ; allergènes ; stockage | Identifier les informations utiles d'une étiquette |
| Repérer les informations ou signes relatifs à la qualité des produits de consommation alimentaire et à l'éthique de l'entreprise | Label rouge ; agriculture biologique ; AOP ; commerce équitable | Identifier les informations utiles d'une étiquette |

## Divergences et points de vigilance

1. **⚠️ DIVERGENCE AVEC LE RÉFÉRENTIEL — « besoins de construction » (A7).** Le programme
   CAP nomme deux familles de besoins : énergétiques et fonctionnels. Le cours
   (S5 séance 3) en présente trois, en ajoutant les besoins de construction (protéines,
   calcium), et le signale lui-même dans sa section « Vigilance » en citant les manuels
   CAP Delagrave et Foucher. Le contenu en ligne reprend les trois familles telles que
   le cours les enseigne, puisque c'est ce qui est travaillé en classe et évalué dans le
   bilan de la séquence 5. **Validation de l'enseignante à confirmer.** Si elle préfère
   s'en tenir aux deux familles du programme, les activités concernées sont : la fiche
   « À retenir : manger, c'est couvrir des besoins », le jeu « les trois familles de
   besoins », le défi 02 et le vrai/faux « moins bouger, moins de protéines ».
2. **Séquence 7 du cours (« Je m'entraîne au CCF ») non transposée.** Elle repose sur le
   règlement de l'épreuve (arrêté du 30 août 2019, BO n° 35 du 26 septembre 2019,
   annexe IV : durée, barème, thématiques obligatoires). Ce texte n'a pas été retrouvé
   dans la base documentaire : `SOURCE OFFICIELLE NON RETROUVÉE — VALIDATION NÉCESSAIRE`.
   Elle n'est rattachée à aucun module du programme. À traiter si l'enseignante dépose
   l'arrêté dans `CAP/REFERENTIEL_CAP_PSE/` ou valide explicitement le contenu de son cours.
3. **Âge de M. Karim incohérent entre deux documents du cours** : 92 ans dans le bilan
   de la séquence 3, 84 ans dans la séance 5 de la séquence 5. Le site ne cite son âge
   que dans A7 (84 ans, la séance d'où vient la situation) ; C4 ne le mentionne pas.
4. **Prénom « Karim » déjà employé pour un collègue** dans la séquence C5 en ligne
   (« Karim remonte seul M. André »). A7 parle du résident « M. Karim », comme le cours.
   Les deux restent distincts par la civilité, mais l'enseignante peut vouloir renommer
   l'un des deux.
5. **Vocabulaire du module C3 du CAP en C4.** Le schéma danger, situation dangereuse,
   événement dangereux, dommage relève des notions clés du module C3 (annexe CAP PSE,
   page du module C3). Le cours l'emploie comme outil d'analyse du « processus » du
   module C4 : c'est une révision inter-module autorisée (§6), pas une divergence.
6. **Délais de l'accident du travail en C6** (24 h pour la victime, 48 h pour
   l'employeur) : repris du « Je retiens » de la séance 1 de la séquence 4. Ils ne
   figurent pas parmi les notions clés de C6 ; ils servent ici d'information pratique.
7. **Contenu ajouté au-delà du cours**, dans le cadre de l'autorisation du 2026-09-19
   (« compléter en respectant le métier ») : uniquement des supports d'exercice, aucune
   notion nouvelle — dates fictives du tri DLC/DDM (D3), budgets fictifs supplémentaires
   du tri « excédentaire / équilibré / déficitaire » (D2), liste des sinistres du tri des
   délais (D1), observations de M. Karim dans le tri « signal d'alerte » (A7).
8. **Calculs vérifiés** le 2026-11-26 : budget de Noa (1 540 € − 1 027 € = + 513 €),
   budget d'Enzo (1 450 € − 1 530 € = − 80 €), crédit (24 × 110 € = 2 640 €, coût 240 €),
   épargne (2 400 € ÷ 300 € = 8 mois), franchise (900 € − 150 € = 750 €), nuits de Noa
   (5 h 15, 5 h 45, 3 h 30).

## Textes lus par les élèves (§11)

Contrôle automatique fait avant mise en ligne : aucune occurrence de « référentiel », de
numéro de compétence, de « CCF », de « SE2 », de CORE/BONUS ou d'état de mapping dans les
champs affichés ; descriptions de séquence sans tiret long ; tous les sigles définis à leur
première apparition dans chaque séquence (EHPAD, DUERP, EPI, CSE, SPST, IPRP, CARSAT, CPAM,
VIP, PNNS, CAF, MSA, TAEG, CGV, DLC, DDM, AB, AOP).

Les vigilances de l'enseignante sur les sujets sensibles sont respectées : les situations
portent sur des personnages (Noa, Lisa, Karima, Sofiane, Enzo), jamais sur le sommeil, le
statut vaccinal, l'alimentation ou le budget des élèves et de leurs familles.

## Consignes et verbes d'action

Chaque séquence emploie exactement huit verbes de la liste, à l'infinitif, un seul par
consigne, dont `Justifier` et `Expliquer`, et commence par une activité de décodage portant
sur ces huit verbes. Chaque séance en emploie au moins six. Chaque séance compte au moins
trois activités dans chaque bloc évaluable (quiz, vrai ou faux, jeux), avec des vrai/faux
alternés (deux « vrai », deux « faux » par séance).

## Entrées au format `PedagogyMappingEntry`

```json
[
  {
    "formation": "CAP AAGA",
    "niveau": "Terminale",
    "classe": "T AAGA",
    "enseignement": "PSE",
    "sequence": "C4. La démarche de prévention appliquée à un risque spécifique au métier",
    "sources": [
      { "typeSource": "REFERENTIEL", "titreSource": "Programme de PSE en CAP (annexe, classes préparant au CAP)", "referenceRelative": "CAP/REFERENTIEL_CAP_PSE/spe641annexe1105406pdf-85401.pdf", "sectionOuPage": "Thématique C, module C4", "extraitOuNotionUtilisee": "Risque spécifique, classification des risques, processus, dommage potentiel, démarche, effets physio-pathologiques, protection collective, protection individuelle" },
      { "typeSource": "PROGRESSION", "titreSource": "Progression annuelle PSE CAP AAGA (corrigée)", "referenceRelative": "CAP/CAP AAGA - PSE/Progression_annuelle_PSE_CAP_AAGA_CORRIGEE.pdf", "sectionOuPage": "Séquence 3 (novembre, 3 h)" },
      { "typeSource": "COURS", "titreSource": "Séquence 3 — Le risque biologique en EHPAD, séances 1 à 3 et bilan", "referenceRelative": "CAP/CAP AAGA - PSE/Sequences/Sequence_3" }
    ],
    "conformiteReferentiel": "CONFIRME",
    "etat": "VALIDE",
    "proposePar": "enseignante",
    "dateValidation": "2026-11-26",
    "commentaire": "Objectif : faire travailler les élèves sur les compétences C1 à C5 du référentiel à travers les exercices réalisés. 41 activités CORE. Fil rouge EHPAD Les Glycines (fictif)."
  },
  {
    "formation": "CAP AAGA",
    "niveau": "Terminale",
    "classe": "T AAGA",
    "enseignement": "PSE",
    "sequence": "C6. Les acteurs et les organismes de la prévention",
    "sources": [
      { "typeSource": "REFERENTIEL", "titreSource": "Programme de PSE en CAP (annexe, classes préparant au CAP)", "referenceRelative": "CAP/REFERENTIEL_CAP_PSE/spe641annexe1105406pdf-85401.pdf", "sectionOuPage": "Thématique C, module C6", "extraitOuNotionUtilisee": "Prévention, salarié compétent PPRP, instance représentative, médecin du travail, IPRP, inspection du travail" },
      { "typeSource": "PROGRESSION", "titreSource": "Progression annuelle PSE CAP AAGA (corrigée)", "referenceRelative": "CAP/CAP AAGA - PSE/Progression_annuelle_PSE_CAP_AAGA_CORRIGEE.pdf", "sectionOuPage": "Séquence 4 (décembre), séances 1 et 2" },
      { "typeSource": "COURS", "titreSource": "Séquence 4 — Qui veille sur ma santé au travail ?, séances 1 et 2", "referenceRelative": "CAP/CAP AAGA - PSE/Sequences/Sequence_4" }
    ],
    "conformiteReferentiel": "CONFIRME",
    "etat": "VALIDE",
    "proposePar": "enseignante",
    "dateValidation": "2026-11-26",
    "commentaire": "Objectif : faire travailler les élèves sur les compétences C1, C4, C5 et C6 du référentiel à travers les exercices réalisés. 26 activités CORE."
  },
  {
    "formation": "CAP AAGA",
    "niveau": "Terminale",
    "classe": "T AAGA",
    "enseignement": "PSE",
    "sequence": "C7. Le suivi médical des salariés et la vaccination",
    "sources": [
      { "typeSource": "REFERENTIEL", "titreSource": "Programme de PSE en CAP (annexe, classes préparant au CAP)", "referenceRelative": "CAP/REFERENTIEL_CAP_PSE/spe641annexe1105406pdf-85401.pdf", "sectionOuPage": "Thématique C, module C7", "extraitOuNotionUtilisee": "Aptitudes au travail, suivi médical individuel, protection de la santé, micro-organisme, virulence atténuée, antigène, anticorps, protection individuelle et collective, vaccin obligatoire" },
      { "typeSource": "PROGRESSION", "titreSource": "Progression annuelle PSE CAP AAGA (corrigée)", "referenceRelative": "CAP/CAP AAGA - PSE/Progression_annuelle_PSE_CAP_AAGA_CORRIGEE.pdf", "sectionOuPage": "Séquence 4 (décembre), séances 3 et 4" },
      { "typeSource": "COURS", "titreSource": "Séquence 4 — Qui veille sur ma santé au travail ?, séances 3, 4 et bilan", "referenceRelative": "CAP/CAP AAGA - PSE/Sequences/Sequence_4" }
    ],
    "conformiteReferentiel": "CONFIRME",
    "etat": "VALIDE",
    "proposePar": "enseignante",
    "dateValidation": "2026-11-26",
    "commentaire": "Objectif : faire travailler les élèves sur les compétences C1, C3 et C5 du référentiel à travers les exercices réalisés. 27 activités CORE. Jamais de question sur le statut vaccinal des élèves."
  },
  {
    "formation": "CAP AAGA",
    "niveau": "Terminale",
    "classe": "T AAGA",
    "enseignement": "PSE",
    "sequence": "A2. Le sommeil, un rythme biologique",
    "sources": [
      { "typeSource": "REFERENTIEL", "titreSource": "Programme de PSE en CAP (annexe, classes préparant au CAP)", "referenceRelative": "CAP/REFERENTIEL_CAP_PSE/spe641annexe1105406pdf-85401.pdf", "sectionOuPage": "Thématique A, module A2", "extraitOuNotionUtilisee": "Rythmes biologiques, fréquence, cycle, récupération physique et mentale, effets et conséquences, prévention individuelle, hygiène du sommeil" },
      { "typeSource": "PROGRESSION", "titreSource": "Progression annuelle PSE CAP AAGA (corrigée)", "referenceRelative": "CAP/CAP AAGA - PSE/Progression_annuelle_PSE_CAP_AAGA_CORRIGEE.pdf", "sectionOuPage": "Séquence 5 (janvier-février), séances 1 et 2" },
      { "typeSource": "COURS", "titreSource": "Séquence 5 — Bien manger, bien dormir, séances 1 et 2", "referenceRelative": "CAP/CAP AAGA - PSE/Sequences/Sequence_5" }
    ],
    "conformiteReferentiel": "CONFIRME",
    "etat": "VALIDE",
    "proposePar": "enseignante",
    "dateValidation": "2026-11-26",
    "commentaire": "Objectif : faire travailler les élèves sur les compétences C1, C3 et C4 du référentiel à travers les exercices réalisés. 26 activités CORE."
  },
  {
    "formation": "CAP AAGA",
    "niveau": "Terminale",
    "classe": "T AAGA",
    "enseignement": "PSE",
    "sequence": "A7. L’alimentation adaptée à son activité",
    "sources": [
      { "typeSource": "REFERENTIEL", "titreSource": "Programme de PSE en CAP (annexe, classes préparant au CAP)", "referenceRelative": "CAP/REFERENTIEL_CAP_PSE/spe641annexe1105406pdf-85401.pdf", "sectionOuPage": "Thématique A, module A7", "extraitOuNotionUtilisee": "Besoins énergétiques et fonctionnels, facteur de variation, nutriment/aliment, groupes alimentaires, rythme alimentaire, grignotage, excès, carences, conséquences, contraintes professionnelles" },
      { "typeSource": "PROGRESSION", "titreSource": "Progression annuelle PSE CAP AAGA (corrigée)", "referenceRelative": "CAP/CAP AAGA - PSE/Progression_annuelle_PSE_CAP_AAGA_CORRIGEE.pdf", "sectionOuPage": "Séquence 5 (janvier-février), séances 3 à 5" },
      { "typeSource": "COURS", "titreSource": "Séquence 5 — Bien manger, bien dormir, séances 3 à 5 et bilan", "referenceRelative": "CAP/CAP AAGA - PSE/Sequences/Sequence_5" }
    ],
    "conformiteReferentiel": "A_VERIFIER",
    "etat": "VALIDE",
    "proposePar": "enseignante",
    "dateValidation": "2026-11-26",
    "commentaire": "Objectif : faire travailler les élèves sur les compétences C1, C3 et C4 du référentiel à travers les exercices réalisés. 37 activités CORE. Les besoins de construction, absents du programme mais enseignés dans le cours d'après les manuels CAP, restent à confirmer par l'enseignante (divergence 1)."
  },
  {
    "formation": "CAP AAGA",
    "niveau": "Terminale",
    "classe": "T AAGA",
    "enseignement": "PSE",
    "sequence": "D2. Le budget",
    "sources": [
      { "typeSource": "REFERENTIEL", "titreSource": "Programme de PSE en CAP (annexe, classes préparant au CAP)", "referenceRelative": "CAP/REFERENTIEL_CAP_PSE/spe641annexe1105406pdf-85401.pdf", "sectionOuPage": "Thématique D, module D2", "extraitOuNotionUtilisee": "Revenus liés au travail, revenus sociaux, dépense incompressible, budget équilibré/déficitaire/excédentaire, intérêts, épargne de précaution, mensualités, TAEG, surendettement, rétractation, engagement réciproque" },
      { "typeSource": "PROGRESSION", "titreSource": "Progression annuelle PSE CAP AAGA (corrigée)", "referenceRelative": "CAP/CAP AAGA - PSE/Progression_annuelle_PSE_CAP_AAGA_CORRIGEE.pdf", "sectionOuPage": "Séquence 6 (avril-juin), séances 1 et 2" },
      { "typeSource": "COURS", "titreSource": "Séquence 6 — Mon premier salaire, séances 1 et 2", "referenceRelative": "CAP/CAP AAGA - PSE/Sequences/Sequence_6" }
    ],
    "conformiteReferentiel": "CONFIRME",
    "etat": "VALIDE",
    "proposePar": "enseignante",
    "dateValidation": "2026-11-26",
    "commentaire": "Objectif : faire travailler les élèves sur les compétences C2, C4 et C5 du référentiel à travers les exercices réalisés. 26 activités CORE. Montants fictifs."
  },
  {
    "formation": "CAP AAGA",
    "niveau": "Terminale",
    "classe": "T AAGA",
    "enseignement": "PSE",
    "sequence": "D1. L’assurance",
    "sources": [
      { "typeSource": "REFERENTIEL", "titreSource": "Programme de PSE en CAP (annexe, classes préparant au CAP)", "referenceRelative": "CAP/REFERENTIEL_CAP_PSE/spe641annexe1105406pdf-85401.pdf", "sectionOuPage": "Thématique D, module D1", "extraitOuNotionUtilisee": "Risque, sinistre, solidarité, garanties, indemnisation/cotisation, contrat, clause d'exclusion, responsabilité civile, législation, nature du sinistre, déclaration, formulaire" },
      { "typeSource": "PROGRESSION", "titreSource": "Progression annuelle PSE CAP AAGA (corrigée)", "referenceRelative": "CAP/CAP AAGA - PSE/Progression_annuelle_PSE_CAP_AAGA_CORRIGEE.pdf", "sectionOuPage": "Séquence 6 (avril-juin), séances 3 et 4" },
      { "typeSource": "COURS", "titreSource": "Séquence 6 — Mon premier salaire, séances 3, 4 et bilan", "referenceRelative": "CAP/CAP AAGA - PSE/Sequences/Sequence_6" }
    ],
    "conformiteReferentiel": "CONFIRME",
    "etat": "VALIDE",
    "proposePar": "enseignante",
    "dateValidation": "2026-11-26",
    "commentaire": "Objectif : faire travailler les élèves sur les compétences C2, C3 et C5 du référentiel à travers les exercices réalisés. 26 activités CORE."
  },
  {
    "formation": "CAP AAGA",
    "niveau": "Terminale",
    "classe": "T AAGA",
    "enseignement": "PSE",
    "sequence": "D3. Les achats",
    "sources": [
      { "typeSource": "REFERENTIEL", "titreSource": "Programme de PSE en CAP (annexe, classes préparant au CAP)", "referenceRelative": "CAP/REFERENTIEL_CAP_PSE/spe641annexe1105406pdf-85401.pdf", "sectionOuPage": "Thématique D, module D3", "extraitOuNotionUtilisee": "Achats en ligne, conditions générales de vente, délai de rétractation, critères, DLC/DDM, allergènes, stockage, Label rouge, agriculture biologique, AOP, commerce équitable" },
      { "typeSource": "PROGRESSION", "titreSource": "Progression annuelle PSE CAP AAGA (corrigée)", "referenceRelative": "CAP/CAP AAGA - PSE/Progression_annuelle_PSE_CAP_AAGA_CORRIGEE.pdf", "sectionOuPage": "Séquence 6 (avril-juin), séances 5 et 6" },
      { "typeSource": "COURS", "titreSource": "Séquence 6 — Mon premier salaire, séances 5 et 6", "referenceRelative": "CAP/CAP AAGA - PSE/Sequences/Sequence_6" }
    ],
    "conformiteReferentiel": "CONFIRME",
    "etat": "VALIDE",
    "proposePar": "enseignante",
    "dateValidation": "2026-11-26",
    "commentaire": "Objectif : faire travailler les élèves sur les compétences C1, C3, C4 et C5 du référentiel à travers les exercices réalisés. 27 activités CORE."
  }
]
```

## Emplacement du contenu

Les huit fichiers `prisma/content/pse-taaga-*.ts` listés plus haut, inscrits au registre
`prisma/content/index.ts`. L'import n'ajoute que ce qui manque et ne modifie jamais
l'existant — voir [`mettre-des-exercices-en-ligne.md`](mettre-des-exercices-en-ligne.md).
