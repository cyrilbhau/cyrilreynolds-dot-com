import rss from '@astrojs/rss';
import { getCollection } from 'astro:content';
import { siteConfig } from '../config/site';

export async function GET(context) {
  const posts = (await getCollection('writings', ({ data }) => !data.draft)).sort(
    (a, b) => b.data.publishedAt.valueOf() - a.data.publishedAt.valueOf()
  );

  return rss({
    title: `${siteConfig.name} Writings`,
    description: siteConfig.description,
    site: context.site || siteConfig.baseUrl,
    items: posts.map((post) => ({
      title: post.data.title,
      pubDate: post.data.publishedAt,
      description: post.data.summary,
      link: `/writings/${post.id.replace(/\.md$/, '')}`,
    })),
  });
}
