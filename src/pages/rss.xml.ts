import type { APIRoute } from 'astro';
import rss from '@astrojs/rss';
import { site } from '../site.config';
import { getPosts, postUrl } from '../lib/posts';

// The feed carries titles and summaries only, never the full text of a post.
export const GET: APIRoute = async (context) =>
  rss({
    title: site.name,
    description: site.description,
    site: context.site!,
    items: (await getPosts()).map((p) => ({
      title: p.data.title,
      pubDate: p.data.date,
      description: p.data.summary ?? '',
      link: postUrl(p),
    })),
  });
