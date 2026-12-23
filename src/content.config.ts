/**
 * Content collections.
 *
 * `work`: one Markdown file per case study in src/content/work/. The file
 * name (without .md) becomes the entry id and the URL slug: /work/<id>/.
 * The frontmatter is validated against the schema below at build time, so a
 * missing or mistyped field fails the build instead of rendering a broken card.
 */
import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const work = defineCollection({
	loader: glob({ pattern: '**/*.md', base: './src/content/work' }),
	schema: z.object({
		title: z.string(),
		client: z.string(),
		year: z.number().int(),
		/** What the owner did on the project, e.g. "Identity, Art direction". */
		role: z.string(),
		tags: z.array(z.string()).default([]),
		/** One or two sentences, shown on the card and as the page intro. */
		summary: z.string(),
		/**
		 * Hue (0–360) for the generated cover gradient. There are no real
		 * images yet; this keeps each project visually distinct. Replace with
		 * an image field once real covers exist.
		 */
		hue: z.number().min(0).max(360),
		/** Position in the grid; 1 shows first. Ties fall back to newer year. */
		order: z.number().int(),
		/**
		 * Marks a highlight project. Not read by any component yet: the grid
		 * alternates wide/narrow slots by position (see WorkGrid.astro), so
		 * `order` decides which projects get the wide slots.
		 */
		featured: z.boolean().default(false),
	}),
});

export const collections = { work };
