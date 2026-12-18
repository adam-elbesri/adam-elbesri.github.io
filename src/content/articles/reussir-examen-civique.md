---
titre: "Examen civique : la méthode pour viser 40/40"
description: "Apprendre la liste officielle par cœur, comprendre les principes de la République, et s’entraîner avec une PWA gratuite."
date: 2026-12-18
type: tutoriel
themes: [examen-civique, apprentissage, javascript]
cle: "28 questions sur 40 viennent d’une liste publique. Apprenez-la."
---

L'examen civique se prépare très bien, à condition de savoir qu'une grande partie des questions est publique. La méthode tient en deux étapes : apprendre la liste officielle par cœur, puis lire pour comprendre le reste. J'ai développé une PWA gratuite pour la première étape, et voici comment s'en servir.

## L'examen en bref

Depuis le 1er janvier 2026, il faut réussir cet examen pour demander la naturalisation française. C'est un questionnaire à choix multiples, en français :

- 40 questions, en 45 minutes au maximum ;
- 28 questions de connaissance et 12 mises en situation ;
- 32 bonnes réponses pour réussir.

Les règles détaillées sont sur [Service-Public](https://www.service-public.gouv.fr/particuliers/vosdroits/F39426).

## Ce qui change tout : la liste est publique

La liste officielle des questions de connaissance est en accès libre. Pour la naturalisation, elle contient 258 questions différentes, réparties en cinq thèmes :

| Thème | Questions |
|---|---|
| Histoire, géographie et culture | 84 |
| Système institutionnel et politique | 55 |
| Vivre dans la société française | 44 |
| Principes et valeurs de la République | 38 |
| Droits et devoirs | 37 |

Les 28 questions de connaissance de l'examen portent sur cette liste. Autrement dit, 70 % de l'épreuve est connue d'avance. [La liste est téléchargeable en PDF](https://adam-elbesri.github.io/examencivique/documents/examen-civique-naturalisation-questions-de-connaissance-20251212.pdf).

![Extrait de la liste officielle : un tableau d'intitulés de questions du thème Principes et valeurs de la République.](../../assets/articles/examen-liste.webp)
*Le début de la liste officielle : des questions, sans les réponses.*

## Étape 1 : apprendre la liste par cœur

258 questions, c'est beaucoup à relire, mais peu à apprendre si on s'interroge au lieu de relire. J'ai donc transformé la liste en [PWA](https://adam-elbesri.github.io/examencivique/), une application qui s'ouvre dans le navigateur, gratuite et sans inscription. Elle permet de :

- réviser thème par thème, questions et réponses ;
- passer un examen blanc de 40 questions en 45 minutes ;
- voir à la fin son score par thème et la correction de ses erreurs.

![Question sur la Marseillaise : la mauvaise réponse choisie est en rouge, la bonne en vert.](../../assets/articles/examen-question.webp)
*En entraînement, la correction s'affiche juste après la réponse.*

Après un examen blanc, le score par thème est le plus utile : il montre où retourner travailler.

![Bilan d'un examen blanc réussi avec 34 bonnes réponses sur 40, et le détail par thème.](../../assets/articles/examen-score.webp)
*Ici, l'examen blanc est réussi, mais « Droits et devoirs » est à revoir : 2 sur 4.*

## Étape 2 : comprendre, pour les mises en situation

Faites le calcul : avec 28 bonnes réponses sur 28, il en manque encore 4 pour atteindre 32. Le par cœur ne suffit donc pas.

Les 12 mises en situation ne sont pas publiées. Elles présentent un cas concret et demandent la bonne réaction. Pour celles-là, il faut lire sur les principes de la République : la liberté, l'égalité, la fraternité, la laïcité, et ce qu'ils impliquent au quotidien, à l'école, au travail ou dans un service public.

L'idée n'est pas de retenir des phrases, mais de savoir retrouver le principe en jeu derrière chaque situation.

## Les pièges

- **Vérifiez que vous avez la bonne liste.** Elle n'est pas la même pour la naturalisation, la carte de résident et la carte de séjour pluriannuelle.
- **La liste officielle ne donne pas les réponses.** Celles de mon application ne sont donc pas officielles. En cas de doute, vérifiez sur une source publique.
- **Ne vous fiez pas seulement à l'examen blanc.** Celui de l'application ne contient que des questions de connaissance, pas de mises en situation.
- **Vérifiez la date de ce que vous lisez.** Les règles et la liste peuvent évoluer, les pages officielles font foi.

## Le code est ouvert

L'application est un site statique en HTML, CSS et JavaScript, sans framework. Les questions sont dans un simple fichier JSON. [Le code est sur GitHub](https://github.com/adam-elbesri/examencivique) : si vous repérez une erreur dans une réponse, ouvrez une issue.

Bonne préparation !
