import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const articles = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/articles' }),
  schema: z.object({
    titre: z.string(),
    // Sert aussi de meta description : viser moins de 160 caractères.
    description: z.string().max(180),
    date: z.coerce.date(),
    maj: z.coerce.date().optional(),
    type: z.enum(['tutoriel', 'découverte']),
    themes: z.array(z.string().regex(/^[a-z0-9-]+$/, 'minuscules, chiffres et tirets uniquement')).default([]),
    // La commande ou la phrase à retenir, mise en avant sur l'accueil.
    cle: z.string().max(90).optional(),
    brouillon: z.boolean().default(false),
  }),
});

export const collections = { articles };
