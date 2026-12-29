import { defineCollection } from 'astro:content';
import { file, glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { loadInovusPosts } from './lib/ghost';

const projects = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/projects' }),
  schema: z.object({
    name: z.string(),
    date: z.string().regex(/^\d{4}-\d{2}$/),
    order: z.number(),
    draft: z.boolean().default(false),
    featured: z.boolean().default(false),
    parent: z.string().optional(),
    homeLine: z.string().optional(),
    stack: z.string(),
    releases: z.boolean().default(false),
    links: z
      .object({
        site: z.url().optional(),
        source: z.url().optional(),
        writeup: z.url().optional(),
        more: z.array(z.object({ label: z.string(), url: z.url() })).default([]),
      })
      .default({}),
  }),
});

const small = defineCollection({
  loader: file('src/content/small.json'),
  schema: z.object({
    name: z.string(),
    date: z.string().regex(/^\d{4}-\d{2}$/),
    line: z.string(),
    url: z.url(),
    source: z.url().optional(),
    releases: z.boolean().default(false),
  }),
});

const contributions = defineCollection({
  loader: file('src/content/contributions.json'),
  schema: z.object({
    repo: z.string(),
    date: z.string().regex(/^\d{4}-\d{2}$/),
    order: z.number(),
    line: z.string(),
  }),
});

const releases = defineCollection({
  loader: file('src/content/releases.json'),
  schema: z.object({ line: z.string() }),
});

const external = z.object({
  title: z.string(),
  date: z.coerce.date(),
  url: z.url(),
  excerpt: z.string(),
  image: z.url().optional(),
});

const inovus = defineCollection({
  loader: loadInovusPosts,
  schema: external.extend({ tags: z.array(z.string()).default([]) }),
});

const medium = defineCollection({
  loader: file('src/content/medium.json'),
  schema: external,
});

export const collections = { projects, small, contributions, releases, inovus, medium };
