import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { getArticles, site } from '../data/site';

export async function GET(context: APIContext) {
  const articles = await getArticles();
  return rss({
    title: site.nom,
    description: site.description,
    site: context.site!,
    items: articles.map(({ id, data }) => ({
      title: data.titre,
      description: data.description,
      pubDate: data.date,
      link: `/articles/${id}/`,
      categories: data.themes,
    })),
    customData: '<language>fr</language>',
  });
}
