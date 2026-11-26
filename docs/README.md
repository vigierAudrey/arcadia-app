# Les documents du projet, et à quoi chacun sert

Quatorze fichiers, quatre usages. Ce sommaire évite d'ouvrir le mauvais.

## Écrire des exercices

| Fichier | Quand l'ouvrir |
|---|---|
| [`pedagogie-agents.md`](pedagogie-agents.md) | **La règle du jeu.** Référentiel officiel d'abord, interdiction d'inventer, verbes de consigne, CORE/BONUS, vocabulaire destiné aux élèves. Chargé automatiquement à chaque session. |
| [`base-documentaire.md`](base-documentaire.md) | Où sont rangés les référentiels et les cours dans `cours-source/`, et comment en extraire le texte. |
| [`pedagogie-mapping-format.md`](pedagogie-mapping-format.md) | Le format d'une fiche de traçabilité : quels champs, quels états de validation. |

## Mettre en ligne

| Fichier | Quand l'ouvrir |
|---|---|
| [`mettre-des-exercices-en-ligne.md`](mettre-des-exercices-en-ligne.md) | **Le document à lire en premier.** Comment un exercice écrit ici arrive sur le site, ce qui ne peut jamais être écrasé, comment corriger un texte déjà publié. |
| [`ci-cd.md`](ci-cd.md) | Le détail technique du déploiement : secrets, clé SSH, approbation, test de bon fonctionnement, retour arrière. |
| [`deploiement.md`](deploiement.md) | L'installation du serveur, faite une seule fois. À rouvrir seulement pour reconstruire la machine. |

## Traçabilité des contenus, une fiche par classe

Chaque fiche dit de quel référentiel et de quels cours vient le contenu d'une classe,
objectif par objectif. C'est ce qui permet de justifier une activité si on la conteste.

| Classe | Enseignement | Fiche |
|---|---|---|
| 2 AERO | PSE (module C1) | [`mapping-pedagogique-2-aero.md`](mapping-pedagogique-2-aero.md) |
| 2 AERO | PSE (module C2) | [`mapping-pedagogique-2-aero-c2.md`](mapping-pedagogique-2-aero-c2.md) |
| 2 CIEL | PSE (module C1) | [`mapping-pedagogique-2-ciel.md`](mapping-pedagogique-2-ciel.md) |
| 2 CIEL | PSE (module C2) | [`mapping-pedagogique-2-ciel-c2.md`](mapping-pedagogique-2-ciel-c2.md) |
| 1 AERO | PSE (module C3) | [`mapping-pedagogique-1-aero.md`](mapping-pedagogique-1-aero.md) |
| 1 AERO | PSE (module C5) | [`mapping-pedagogique-1-aero-c5.md`](mapping-pedagogique-1-aero-c5.md) |
| 1 TCI | PSE (module C3) | [`mapping-pedagogique-1-tci.md`](mapping-pedagogique-1-tci.md) |
| 1 TCI | PSE (module C5) | [`mapping-pedagogique-1-tci-c5.md`](mapping-pedagogique-1-tci-c5.md) |
| T AERO | PSE (module C7) | [`mapping-pedagogique-t-aero.md`](mapping-pedagogique-t-aero.md) |
| T AERO | PSE (module C8) | [`mapping-pedagogique-t-aero-c8.md`](mapping-pedagogique-t-aero-c8.md) |
| T TCI | PSE (module C7) | [`mapping-pedagogique-t-tci.md`](mapping-pedagogique-t-tci.md) |
| T TCI | PSE (module C8) | [`mapping-pedagogique-t-tci-c8.md`](mapping-pedagogique-t-tci-c8.md) |
| T AAGA | PSE (module C1) | [`mapping-pedagogique-t-aaga.md`](mapping-pedagogique-t-aaga.md) |
| T AAGA | PSE (module C5) | [`mapping-pedagogique-t-aaga-c5.md`](mapping-pedagogique-t-aaga-c5.md) |
| T AAGA | PSE (modules C4, C6, C7, A2, A7, D2, D1, D3) | [`mapping-pedagogique-t-aaga-seq3-6.md`](mapping-pedagogique-t-aaga-seq3-6.md) |
| T AAGA | Bloc 2 | [`mapping-pedagogique-t-aaga-bloc2.md`](mapping-pedagogique-t-aaga-bloc2.md) |
| T AAGA | Bloc 2 (séquences 2 à 6 du cours) | [`mapping-pedagogique-t-aaga-bloc2-s2-s6.md`](mapping-pedagogique-t-aaga-bloc2-s2-s6.md) |

## Le reste du projet

Le [`README.md`](../README.md) à la racine décrit l'application elle-même :
installation locale, modèle du catalogue, vérifications avant publication.

| Fichier | Quand l'ouvrir |
|---|---|
| [`live-sessions.md`](live-sessions.md) | Quand il faut travailler sur les activités en direct : sessions temporaires, PIN tableau, WebSocket/SSE, sécurité, scoring et animations. |
