import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const specialties = defineCollection({
    loader: glob({ pattern: '**/*.md', base: './src/content/specialties' }),
    schema: z.object({
        name: z.string(),
        icon: z.string(),
        order: z.number(),
        summary: z.string(),
    }),
});

export const collections = { specialties };
