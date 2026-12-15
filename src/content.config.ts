import { defineCollection } from 'astro:content';
import { glob, file } from 'astro/loaders';
import { z } from 'astro/zod';
import { load } from 'js-yaml';

// Blog posts: one Markdown file per post in src/content/blog/
const blog = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/blog' }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    summary: z.string().optional(),
    tags: z.array(z.string()).default([]),
    draft: z.boolean().default(false),
  }),
});

// Research: papers, projects and presentations, all in src/content/research.yaml
const research = defineCollection({
  // Entries are a plain YAML list; ids are assigned automatically so you never write them.
  loader: file('./src/content/research.yaml', {
    parser: (text) =>
      (load(text) as Record<string, unknown>[] ?? []).map((entry, i) => ({ id: `r${i}`, ...entry })),
  }),
  schema: z.object({
    type: z.enum(['paper', 'project', 'presentation']),
    title: z.string(),
    year: z.number(),
    date: z.string().optional(),        // optional, e.g. "Sep 2026" — shown instead of year
    authors: z.string().optional(),     // wrap your name in ** ** to bold it
    venue: z.string().optional(),       // conference, journal, event, or status ("preprint", "in progress")
    summary: z.string().optional(),
    url: z.string().optional(),         // where the title links to
    links: z.record(z.string(), z.string()).default({}), // e.g. { paper: ..., code: ... }
    selected: z.boolean().default(false),
  }),
});

export const collections = { blog, research };
