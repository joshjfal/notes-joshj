import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';
import { docsSchema } from '@astrojs/starlight/schema';

export const collections = {
	docs: defineCollection({
		loader: glob({ pattern: ['**/*.{md,mdx}', '!**/_*'], base: '../content' }),
		schema: docsSchema({ extend: z.object({ date: z.coerce.date().optional(), image: z.string().optional() }) }),
	}),
};
