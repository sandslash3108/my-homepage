import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const contents = defineCollection({
  loader: glob({
    base: './src/content/contents',
    pattern: '**/*.md',
  }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    thumbnail: z.string(),
    description: z.string(),
  }),
});

export const collections = { contents };