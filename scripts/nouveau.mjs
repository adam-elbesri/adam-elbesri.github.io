// Crée un brouillon : npm run nouveau -- "Titre de l'article"
import { existsSync, writeFileSync } from 'node:fs';

const titre = process.argv.slice(2).join(' ').trim();
const slug = titre
  .normalize('NFD').replace(/[\u0300-\u036f]/g, '')
  .toLowerCase().replace(/œ/g, 'oe').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
if (!slug) {
  console.error('Usage : npm run nouveau -- "Titre de l\'article"');
  process.exit(1);
}
const fichier = `src/content/articles/${slug}.md`;
if (existsSync(fichier)) {
  console.error(`${fichier} existe déjà.`);
  process.exit(1);
}
writeFileSync(fichier, `---
titre: ${JSON.stringify(titre)}
description: "À compléter : ce que le lecteur saura faire, en une phrase."
date: ${new Date().toISOString().slice(0, 10)}
type: tutoriel # ou : découverte
themes: []
# cle: "la commande ou la phrase à retenir"
brouillon: true
---

Le problème, en deux phrases.

## La solution

## Les pièges
`);
console.log(`Brouillon créé : ${fichier}`);
