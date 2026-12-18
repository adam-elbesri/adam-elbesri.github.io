import { getCollection } from 'astro:content';

export const site = {
  nom: 'Adam El Besri',
  description: 'Tutoriels et découvertes d’un développeur Symfony et React : ce que j’ai appris, écrit pour pouvoir le refaire.',
  github: 'https://github.com/adam-elbesri',
  linkedin: 'https://www.linkedin.com/in/adam-el-besri/',
};

// Les quatre surligneurs. Un article garde sa couleur quand on en publie d'autres.
export const couleurs = ['rose', 'menthe', 'ciel', 'jaune'] as const;
export type Couleur = (typeof couleurs)[number];

export async function getCouleurs(): Promise<Record<string, Couleur>> {
  const parAnciennete = (await getArticles()).reverse();
  return Object.fromEntries(parAnciennete.map((a, i) => [a.id, couleurs[i % couleurs.length]]));
}

export async function getArticles() {
  // Les brouillons sont visibles avec `npm run dev`, jamais en ligne.
  const tous = await getCollection('articles', ({ data }) => import.meta.env.DEV || !data.brouillon);
  return tous.sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf() || a.id.localeCompare(b.id));
}

export const dureeLecture = (texte = '') => Math.max(1, Math.round(texte.split(/\s+/).length / 200));

export const formatDate = (d: Date) =>
  new Intl.DateTimeFormat('fr-FR', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }).format(d);
