# adam-elbesri.github.io

Mon blog, mes projets et mon CV : <https://adam-elbesri.github.io>

Site statique [Astro](https://astro.build), publié sur GitHub Pages à chaque push sur `main`.

## Écrire un article

```bash
nvm use
npm install                              # la première fois
npm run nouveau -- "Titre de l'article"  # crée un brouillon
npm run dev                              # aperçu sur http://localhost:4321
```

Les articles sont des fichiers Markdown dans `src/content/articles/`. Le nom du fichier devient l'adresse de la page.
Pour publier : supprimer `brouillon: true`, committer, pousser.

Images : les placer dans `src/assets/articles/`, puis `![Description](../../assets/articles/image.webp)`. Une ligne en *italique* juste en dessous devient la légende.

Un brouillon n'apparaît pas sur le site, mais son fichier reste lisible dans ce dépôt public.

| Champ | Rôle |
|---|---|
| `titre`, `description`, `date` | obligatoires |
| `type` | `tutoriel` ou `découverte` |
| `themes` | liste en minuscules avec tirets, chaque thème a sa page |
| `cle` | la ligne à retenir, mise en avant (facultatif) |
| `maj` | date de mise à jour (facultatif) |

## Modifier le reste

- Projets : `src/data/projets.ts`
- CV : `src/data/cv.ts`
- Google Analytics et bandeau cookies : `src/components/Consentement.astro` (inactif avec `npm run dev`)
- Couleurs et polices : `src/styles/global.css` (chaque article reçoit automatiquement une des quatre couleurs)
- Logos des clients : `src/assets/clients/`, en SVG, avec `currentColor` pour les parties qui doivent s'adapter au mode sombre
