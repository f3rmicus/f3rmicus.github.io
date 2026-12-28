import { defineCollection } from "astro/content/config";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

const blog = defineCollection({
    loader: glob({
        base: "./src/content/blog",
        pattern: "**/*.md",

    }),
    schema: ({ image }) =>
        z.object({
            title: z.string(),
            description: z.string(),
            date: z.coerce.date(),
            draft: z.boolean().default(false),
            image: image().optional(),
        }),
});

const notes = defineCollection({
    loader: glob({
        base: "./src/content/notes",
        pattern: "**/*.md",
    }),
    schema: z.object({
        title: z.string(),
        description: z.string(),
        date: z.coerce.date(),
        draft: z.boolean().default(false),
    })
})

export const collections = { blog, notes };