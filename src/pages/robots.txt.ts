import type { APIRoute } from 'astro';
import list from '../data/ai-crawlers.txt?raw';
import { site } from '../site.config';

// robots.txt, generated from the `crawlers` settings in src/site.config.ts.
export const GET: APIRoute = () => {
  const bots = list.split('\n').map((l) => l.trim()).filter((l) => l && !l.startsWith('#'));
  const blocks: string[] = [];
  if (!site.crawlers.ai) {
    blocks.push(['# AI-training, AI-search and data-harvesting crawlers: not welcome.', ...bots.map((b) => `User-agent: ${b}`), 'Disallow: /'].join('\n'));
  }
  blocks.push(['# Everyone else.', 'User-agent: *', site.crawlers.searchEngines ? 'Disallow:' : 'Disallow: /'].join('\n'));
  return new Response(blocks.join('\n\n') + '\n', { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
