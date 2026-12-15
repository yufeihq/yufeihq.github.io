import fs from 'node:fs';
import path from 'node:path';
import { load } from 'js-yaml';
import { z } from 'astro/zod';
import { site } from '../site.config';

// The CV is read from src/content/cv.yaml. Until that file exists, the sample
// (cv.example.yaml) is shown instead, so the page can be previewed straight away.
const REAL = path.resolve('src/content/cv.yaml');
const SAMPLE = path.resolve('src/content/cv.example.yaml');

// `PREVIEW_CV=1 npm run build` builds the page even while it is unpublished — for a private look only.
const preview = import.meta.env.DEV || process.env.PREVIEW_CV === '1';

/** Is the CV page part of this build? */
export const cvVisible = site.cv.published || preview;

const schema = z.object({
  summary: z.string().optional(),
  sections: z.array(z.object({
    title: z.string(),
    from: z.enum(['papers', 'projects', 'presentations']).optional(),
    entries: z.array(z.object({
      years: z.coerce.string().optional(),
      title: z.string(),
      org: z.string().optional(),
      location: z.string().optional(),
      details: z.array(z.string()).default([]),
    })).optional(),
    items: z.array(z.object({ label: z.string(), text: z.string() })).optional(),
  })),
});

export function loadCv() {
  const isSample = !fs.existsSync(REAL);
  if (isSample && site.cv.published && !preview) {
    throw new Error(
      'cv.published is true, but src/content/cv.yaml is not in the repository, so the sample CV would go public. ' +
      'Remove the "src/content/cv.yaml" line from .gitignore and commit your cv.yaml, or set cv.published back to false.',
    );
  }
  const data = schema.parse(load(fs.readFileSync(isSample ? SAMPLE : REAL, 'utf8')));
  return { ...data, isSample };
}
