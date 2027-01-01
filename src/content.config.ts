import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { contrast } from './utils/contrast';

const hex = z.string().regex(/^#[0-9a-f]{6}$/i, 'Use a six-digit hex colour');

const photos = defineCollection({
    loader: glob({ pattern: '**/[^_]*.md', base: "./src/content/photos" }),
    schema: z.object({
        src: z.string(),
        title: z.string(),
        alt: z.string().optional(),
        category: z.string(),
        order: z.number(),
        // Shown large on the homepage. Every photo appears in the grid either way
        featured: z.boolean().default(false),
        // Both taken from the photo: ground fills the page, ink is for text
        colors: z
            .object({ ground: hex, ink: hex })
            .refine(({ ground, ink }) => contrast(ground, ink) >= 4.5, {
                message: 'Ground and ink need a contrast ratio of at least 4.5',
            }),
        photographer: z.string().optional(),
        description: z.string().optional(),
        location: z.string().optional(),
        camera: z.string().optional(),
        lens: z.string().optional(),
        settings: z.object({
            f_stop: z.string().optional(),
            shutter_speed: z.string().optional(),
            iso: z.number().optional(),
            focal_length: z.string().optional(),
        }).optional(),
        date_taken: z.date().optional(),
        publish_date: z.date(),
        status: z.enum(['draft', 'published']).default('draft'),
        seo: z.object({
            title: z.string().optional(),
            description: z.string().optional(),
        }).optional(),
    }),
});

export const collections = { photos };
