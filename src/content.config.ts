import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

// Same shape @hevmind/ask expects: title + group drive the index and digest.
// Nested ids (admin/templates/extending-templates) preserve coder.com/docs's URL
// structure. `order` carries each page's position in Coder's docs manifest so the
// sidebar reads in the same sequence as the official site.
const docs = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/docs' }),
  schema: z.object({
    title: z.string(),
    description: z.string().optional(),
    group: z.string().optional(),
    order: z.number().optional(),
  }),
});

export const collections = { docs };
