import { defineConfig } from 'astro/config';
import { unified } from '@astrojs/markdown-remark';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';
import rehypeCaps from './src/lib/caps.mjs';

// GitHub Pages user site: https://yufeihq.github.io
export default defineConfig({
  site: 'https://yufeihq.github.io',
  trailingSlash: 'ignore',
  markdown: {
    // remark/rehype pipeline, so $math$ and $$math$$ render with KaTeX
    processor: unified({
      remarkPlugins: [remarkMath],
      rehypePlugins: [rehypeKatex, rehypeCaps], // rehypeCaps: acronyms in small capitals
    }),
    // code highlighting in both themes; CSS picks one based on the toggle
    shikiConfig: {
      themes: { light: 'github-light', dark: 'github-dark' },
      defaultColor: false,
    },
  },
});
