# Mettre des exercices en ligne

Ce document répond à une seule question : **comment un exercice écrit ici arrive-t-il
sur `https://arcadia.blobsurf.com` ?**

## Le déroulé, en trois temps

1. **On écrit les exercices ici**, avec l'IA, à partir des cours de `cours-source/`
   (référentiel officiel d'abord — voir [`pedagogie-agents.md`](pedagogie-agents.md)).
   Chaque séquence devient un fichier dans `prisma/content/`, plus une ligne dans
   `prisma/content/index.ts`.
2. **On enregistre le travail** (commit + push sur GitHub).
3. **On demande la mise en ligne.** Il n'y a rien à cliquer dans GitHub : dites
   simplement « mets les exercices en ligne » et l'IA déclenche le déploiement,
   l'approuve, lit le journal et rend compte (voir la compétence
   `.claude/skills/mettre-en-ligne/`). Trois modes existent pour les exercices :

   | Choix | Ce qui se passe |
   |---|---|
   | `simulation` (par défaut) | **Rien n'est écrit.** Le journal affiche la liste de ce qui *serait* ajouté et de ce qui est déjà là. |
   | `appliquer` | La simulation s'affiche, puis les exercices manquants sont réellement ajoutés. |
   | `ignorer` | Les exercices ne sont pas touchés du tout (déploiement de code seul). |

En pratique : une première passe en `simulation` pour regarder, une seconde en
`appliquer` pour de vrai. Pour un lot déjà vérifié, `appliquer` directement.

## Ce qui part en ligne aujourd'hui

| Classe / enseignement | Séquence | Contenu | Traçabilité |
|---|---|---|---|
| 2 AERO / PSE | `C1. Les enjeux de la santé et sécurité au travail` | 3 séances, 25 activités | [`mapping-pedagogique-2-aero.md`](mapping-pedagogique-2-aero.md) |
| 2 AERO / PSE | `C2. Les notions de base en prévention des risques professionnels` | 3 séances, 32 activités | [`mapping-pedagogique-2-aero-c2.md`](mapping-pedagogique-2-aero-c2.md) |
| 2 CIEL / PSE | `C1. Les enjeux de la santé et sécurité au travail` | 3 séances, 25 activités | [`mapping-pedagogique-2-ciel.md`](mapping-pedagogique-2-ciel.md) |
| 2 CIEL / PSE | `C2. Les notions de base en prévention des risques professionnels` | 3 séances, 32 activités | [`mapping-pedagogique-2-ciel-c2.md`](mapping-pedagogique-2-ciel-c2.md) |
| 2 AERO / PSE | `A1. Mon capital santé et le système de santé qui me protège` | 4 séances, 29 activités | [`mapping-pedagogique-2-aero-a1.md`](mapping-pedagogique-2-aero-a1.md) |
| 2 CIEL / PSE | `A1. Mon capital santé et le système de santé qui me protège` | 4 séances, 29 activités | [`mapping-pedagogique-2-ciel-a1.md`](mapping-pedagogique-2-ciel-a1.md) |
| 1 AERO / PSE | `C3. Les acteurs de prévention` | 3 séances, 25 activités | [`mapping-pedagogique-1-aero.md`](mapping-pedagogique-1-aero.md) |
| 1 AERO / PSE | `C5. L’analyse des risques professionnels` | 4 séances, 37 activités | [`mapping-pedagogique-1-aero-c5.md`](mapping-pedagogique-1-aero-c5.md) |
| 1 TCI / PSE | `C3. Les acteurs de prévention` | 3 séances, 24 activités | [`mapping-pedagogique-1-tci.md`](mapping-pedagogique-1-tci.md) |
| 1 TCI / PSE | `C5. L’analyse des risques professionnels` | 4 séances, 37 activités | [`mapping-pedagogique-1-tci-c5.md`](mapping-pedagogique-1-tci-c5.md) |
| T AERO / PSE | `C7. Le suivi de la santé au travail` | 4 séances, 30 activités | [`mapping-pedagogique-t-aero.md`](mapping-pedagogique-t-aero.md) |
| T AERO / PSE | `C8. Déclaration et réparation des accidents du travail et des maladies professionnelles` | 2 séances, 26 activités | [`mapping-pedagogique-t-aero-c8.md`](mapping-pedagogique-t-aero-c8.md) |
| T AERO / PSE | `C9. Les risques psychosociaux` | 4 séances, 50 activités | [`mapping-pedagogique-t-aero-c9.md`](mapping-pedagogique-t-aero-c9.md) |
| T AERO / PSE | `C10. Les risques liés à l’activité physique` | 3 séances, 18 activités | [`mapping-pedagogique-t-aero-c10.md`](mapping-pedagogique-t-aero-c10.md) |
| T AERO / PSE | `C11. L’analyse d’une situation de travail` | 4 séances, 21 activités | [`mapping-pedagogique-t-aero-c11.md`](mapping-pedagogique-t-aero-c11.md) |
| T AERO / PSE | `C12. L’égalité de traitement au travail` | 2 séances, 13 activités | [`mapping-pedagogique-t-aero-c12.md`](mapping-pedagogique-t-aero-c12.md) |
| T AERO / PSE | `A9. La sécurité alimentaire` | 3 séances, 23 activités | [`mapping-pedagogique-t-aero-a9.md`](mapping-pedagogique-t-aero-a9.md) |
| T AERO / PSE | `B5. Les ressources en énergie et le développement durable` | 4 séances, 23 activités | [`mapping-pedagogique-t-aero-b5.md`](mapping-pedagogique-t-aero-b5.md) |
| T TCI / PSE | `C7. Le suivi de la santé au travail` | 5 séances, 39 activités | [`mapping-pedagogique-t-tci.md`](mapping-pedagogique-t-tci.md) |
| T TCI / PSE | `C8. Déclaration et réparation des accidents du travail et des maladies professionnelles` | 2 séances, 26 activités | [`mapping-pedagogique-t-tci-c8.md`](mapping-pedagogique-t-tci-c8.md) |
| T TCI / PSE | `C9. Les risques psychosociaux` | 4 séances, 51 activités | [`mapping-pedagogique-t-tci-c9.md`](mapping-pedagogique-t-tci-c9.md) |
| T TCI / PSE | `C10. Les risques liés à l’activité physique` | 3 séances, 18 activités | [`mapping-pedagogique-t-tci-c10.md`](mapping-pedagogique-t-tci-c10.md) |
| T TCI / PSE | `C11. L’analyse d’une situation de travail` | 4 séances, 21 activités | [`mapping-pedagogique-t-tci-c11.md`](mapping-pedagogique-t-tci-c11.md) |
| T TCI / PSE | `C12. L’égalité de traitement au travail` | 2 séances, 13 activités | [`mapping-pedagogique-t-tci-c12.md`](mapping-pedagogique-t-tci-c12.md) |
| T TCI / PSE | `A9. La sécurité alimentaire` | 3 séances, 23 activités | [`mapping-pedagogique-t-tci-a9.md`](mapping-pedagogique-t-tci-a9.md) |
| T TCI / PSE | `B5. Les ressources en énergie et le développement durable` | 4 séances, 23 activités | [`mapping-pedagogique-t-tci-b5.md`](mapping-pedagogique-t-tci-b5.md) |
| T AAGA / PSE | `C1. Les différents contrats de travail` | 3 séances, 25 activités | [`mapping-pedagogique-t-aaga.md`](mapping-pedagogique-t-aaga.md) |
| T AAGA / PSE | `C5. Les risques liés à l’activité physique du métier` | 3 séances, 36 activités | [`mapping-pedagogique-t-aaga-c5.md`](mapping-pedagogique-t-aaga-c5.md) |
| T AAGA / PSE | `C4. La démarche de prévention appliquée à un risque spécifique au métier` | 3 séances, 41 activités | [`mapping-pedagogique-t-aaga-seq3-6.md`](mapping-pedagogique-t-aaga-seq3-6.md) |
| T AAGA / PSE | `C6. Les acteurs et les organismes de la prévention` | 2 séances, 26 activités | [`mapping-pedagogique-t-aaga-seq3-6.md`](mapping-pedagogique-t-aaga-seq3-6.md) |
| T AAGA / PSE | `C7. Le suivi médical des salariés et la vaccination` | 2 séances, 27 activités | [`mapping-pedagogique-t-aaga-seq3-6.md`](mapping-pedagogique-t-aaga-seq3-6.md) |
| T AAGA / PSE | `A2. Le sommeil, un rythme biologique` | 2 séances, 26 activités | [`mapping-pedagogique-t-aaga-seq3-6.md`](mapping-pedagogique-t-aaga-seq3-6.md) |
| T AAGA / PSE | `A7. L’alimentation adaptée à son activité` | 3 séances, 37 activités | [`mapping-pedagogique-t-aaga-seq3-6.md`](mapping-pedagogique-t-aaga-seq3-6.md) |
| T AAGA / PSE | `D2. Le budget` | 2 séances, 26 activités | [`mapping-pedagogique-t-aaga-seq3-6.md`](mapping-pedagogique-t-aaga-seq3-6.md) |
| T AAGA / PSE | `D1. L’assurance` | 2 séances, 26 activités | [`mapping-pedagogique-t-aaga-seq3-6.md`](mapping-pedagogique-t-aaga-seq3-6.md) |
| T AAGA / PSE | `D3. Les achats` | 2 séances, 27 activités | [`mapping-pedagogique-t-aaga-seq3-6.md`](mapping-pedagogique-t-aaga-seq3-6.md) |
| T AAGA / Bloc 2 | `CT3. Cadre d’intervention, autonomie et ressources` | 7 séances, 52 activités | [`mapping-pedagogique-t-aaga-bloc2.md`](mapping-pedagogique-t-aaga-bloc2.md) |
| T AAGA / Bloc 2 | `CT3. Cadre d’intervention, autonomie et ressources` | 3 séances ajoutées, 30 activités | [`mapping-pedagogique-t-aaga-bloc2-s2-s6.md`](mapping-pedagogique-t-aaga-bloc2-s2-s6.md) |
| T AAGA / Bloc 2 | `CT4. Communiquer et écouter la personne âgée` | 3 séances, 31 activités | [`mapping-pedagogique-t-aaga-bloc2-s2-s6.md`](mapping-pedagogique-t-aaga-bloc2-s2-s6.md) |
| T AAGA / Bloc 2 | `CT3.4. Éthique, droits et secret professionnel` | 4 séances, 41 activités | [`mapping-pedagogique-t-aaga-bloc2-s2-s6.md`](mapping-pedagogique-t-aaga-bloc2-s2-s6.md) |
| T AAGA / Bloc 2 | `C2.1.1 et C2.1.2. Le lit, le confort et le sommeil` | 3 séances, 31 activités | [`mapping-pedagogique-t-aaga-bloc2-s2-s6.md`](mapping-pedagogique-t-aaga-bloc2-s2-s6.md) |
| T AAGA / Bloc 2 | `C2.1.3. Accompagner la mobilité et les déplacements` | 3 séances, 31 activités | [`mapping-pedagogique-t-aaga-bloc2-s2-s6.md`](mapping-pedagogique-t-aaga-bloc2-s2-s6.md) |
| T AAGA / Bloc 2 | `C2.1.4 et C2.1.5. Présentation de soi, repas et continence` | 4 séances, 41 activités | [`mapping-pedagogique-t-aaga-bloc2-s2-s6.md`](mapping-pedagogique-t-aaga-bloc2-s2-s6.md) |
| T AAGA / Bloc 2 | `C2.1.6. Surveiller, alerter et transmettre` | 4 séances, 41 activités | [`mapping-pedagogique-t-aaga-bloc2-s2-s6.md`](mapping-pedagogique-t-aaga-bloc2-s2-s6.md) |
| T AAGA / Bloc 2 | `C2.2.1. Entretenir la chambre et la salle d’eau` | 3 séances, 31 activités | [`mapping-pedagogique-t-aaga-bloc2-s2-s6.md`](mapping-pedagogique-t-aaga-bloc2-s2-s6.md) |
| T AAGA / Bloc 2 | `C2.2.2. Personnaliser l’espace privé et garder le lien` | 3 séances, 31 activités | [`mapping-pedagogique-t-aaga-bloc2-s2-s6.md`](mapping-pedagogique-t-aaga-bloc2-s2-s6.md) |

## Équilibrer les blocs d'une séance

Côté élève, les activités d'une séance sont regroupées en blocs par type : les fiches, le
quiz, les vrai ou faux, les jeux. Réussir **toutes** les activités d'un bloc **du premier
coup** débloque une partie de Saute-Microbe à la fin du bloc ; les fiches ne comptent pas,
puisqu'il n'y a rien à y réussir. La règle est dans
[`src/app/classe/student-activity.tsx`](../src/app/classe/student-activity.tsx), elle ne
dépend d'aucune classe ni d'aucune séquence.

Conséquence : **un bloc à une seule activité offre la même récompense qu'un bloc de cinq.**
Au 2026-09-19, 40 séances sur 52 n'avaient qu'un seul vrai ou faux, soit une partie gagnée
pour une seule bonne réponse, alors que le bloc quiz en demandait trois ou quatre d'affilée.

**Règle retenue : au moins trois activités par bloc évaluable dans chaque séance**, ce qui
aligne les vrai ou faux sur la médiane du bloc quiz. Elle vaut pour toute nouvelle séance.

Deux points à surveiller en écrivant des vrai ou faux :

- **Alterner les réponses.** Avant le rééquilibrage, presque tous attendaient « faux » :
  un élève qui répondait « faux » partout gagnait le bloc sans rien lire. Viser un mélange.
- **N'introduire aucune notion nouvelle.** Un vrai ou faux ajouté à une séquence existante
  se rédige à partir de ce que cette séance dit déjà, dans ses fiches « À retenir » et ses
  corrections. Rien de neuf à ajouter au référentiel, donc rien à revalider.

## Corriger un texte déjà en ligne

L'import n'ayant pas le droit de modifier une ligne existante, corriger un texte déjà
publié demande une **autorisation nominative** : une entrée dans
[`prisma/content/corrections.ts`](../prisma/content/corrections.ts), avec le champ visé, la
valeur attendue avant modification (`from`) et la nouvelle (`to`).

La correction n'est appliquée que si le texte en ligne vaut **exactement** `from`. S'il
vaut déjà la nouvelle valeur, il est signalé comme déjà corrigé. S'il vaut autre chose —
parce que vous l'avez retouché depuis `/admin` — il est **laissé tel quel** et signalé `!`
dans le rapport : une retouche faite à la main n'est jamais écrasée.

Le rapport distingue donc quatre cas : `+` créé, `~` corrigé, `=` déjà en l'état,
`!` refusé.

## Ce qui ne peut pas arriver

L'ajout se fait par `pnpm pse:import` ([`scripts/import-contenus.ts`](../scripts/import-contenus.ts)),
qui applique une règle unique : **créer ce qui manque, ne jamais toucher au reste.**

- Il ne modifie aucune séquence, séance ou activité déjà en ligne : un titre déjà présent
  est laissé tel quel et signalé `=` dans le journal.
- Il ne supprime rien, n'archive rien, ne désarchive rien.
- Il ne réorganise pas l'ordre existant : les nouveautés se placent à la suite.
- Il ne regarde que les séquences listées dans `prisma/content/index.ts` : aucune autre
  classe n'est concernée.
- Tout se joue dans une transaction : en cas d'erreur, **rien** n'est écrit.
- Il est rejouable : le relancer une deuxième fois ne crée rien.

Si un contenu doit être *corrigé* après coup, cela se fait depuis `/admin` — le script,
lui, n'écrasera jamais votre correction lors d'un déploiement suivant.

## Renommer une classe déjà en ligne

Une classe est créée depuis `/admin` ; l'import ne la crée jamais et ne la renomme que sur
déclaration explicite dans `classroomRenames`
([`prisma/content/corrections.ts`](../prisma/content/corrections.ts)), avec l'ancien nom, le
nouveau et la raison.

Le garde-fou est le même que pour les textes : le renommage n'a lieu que si la classe porte
**exactement** l'ancien nom. Si elle porte déjà le nouveau, c'est signalé « déjà renommée ».
Si les deux noms existent en base, rien n'est touché et c'est signalé `!` : fusionner deux
classes se fait depuis `/admin`.

Renommer une classe ne change **pas** le code d'accès distribué aux élèves et ne détache
aucun contenu : le nom et le code sont deux informations distinctes.

## Et `pnpm db:seed`, alors ?

`db:seed` est le **fichier de démarrage de démonstration**. Il rejoue *tout* le catalogue
d'un coup, republie et remet les positions. Utile sur l'ordinateur de développement et en
CI, **interdit sur le site en ligne** : il écraserait vos modifications faites depuis
`/admin`. Le déploiement contient un garde-fou qui fait échouer le workflow si la commande
apparaît dans le script distant.

Les deux fichiers partagent pourtant le **même** contenu : `prisma/content/` est la source
unique, utilisée à la fois par le seed de développement et par l'import en ligne. Un
exercice n'est donc jamais écrit deux fois.

## Ajouter une nouvelle séquence, côté fichiers

1. Un fichier `prisma/content/<matiere>-<classe>-<module>.ts` qui exporte la séquence
   (modèle : [`pse-1aero-c3.ts`](../prisma/content/pse-1aero-c3.ts)).
2. Une entrée dans [`prisma/content/index.ts`](../prisma/content/index.ts) indiquant où la
   poser : programme, niveau, classe, enseignement. **Ces quatre noms doivent être écrits
   exactement comme dans `/admin`.** Le programme, le niveau et la classe doivent déjà
   exister ; l'enseignement est créé s'il manque.
3. Une fiche de traçabilité dans `docs/mapping-pedagogique-<classe>.md` (règle §7 de
   [`pedagogie-agents.md`](pedagogie-agents.md)).

## Vérifier avant la mise en ligne

```bash
pnpm lint
pnpm exec tsc --noEmit
pnpm pse:import          # simulation, sur la base de développement
```

La CI rejoue de toute façon le tout sur une base jetable à chaque push.

## Si le script s'arrête

Il s'arrête avec un message en français et **sans rien écrire**. Les deux cas courants :

- « Classe « X » introuvable » : le nom dans `prisma/content/index.ts` ne correspond pas à
  celui affiché dans `/admin`. Corriger le nom, ou créer la classe depuis `/admin`.
- « … est archivé » : l'élément existe mais a été archivé. Le désarchiver depuis `/admin`
  puis relancer — le script ne désarchive jamais rien de lui-même.
