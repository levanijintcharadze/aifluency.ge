import { defineCollection } from 'astro:content';
import { glob, file } from 'astro/loaders';
import { z } from 'astro/zod';

const pillar = z.enum(['basics', 'safety', 'responsible-use', 'practice', 'framework']);

const sources = z
  .array(
    z.object({
      title: z.string(),
      url: z.url(),
    }),
  )
  .default([]);

/**
 * სტატიები: src/content/articles/*.md
 * ყოველ გამოქვეყნებულ (draft: false) სტატიას სჭირდება მინიმუმ ერთი წყარო
 * და „ბოლო განახლების" თარიღი, პროექტის სტანდარტის მიხედვით.
 */
const articles = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/articles' }),
  schema: z
    .object({
      title: z.string(),
      description: z.string(),
      pillar,
      updated: z.coerce.date(),
      sources,
      draft: z.boolean().default(true),
    })
    .refine((data) => data.draft || data.sources.length > 0, {
      message: 'გამოქვეყნებულ სტატიას მინიმუმ ერთი წყარო სჭირდება',
      path: ['sources'],
    }),
});

/**
 * ჩეკლისტები: src/content/checklists/*.md
 * ტექსტში ყოველი შესამოწმებელი პუნქტი Markdown-ის ამოცანაა (`- [ ] ...`).
 * გამოქვეყნებულ ჩეკლისტსაც, სტატიის მსგავსად, მინიმუმ ერთი წყარო სჭირდება.
 */
const checklists = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/checklists' }),
  schema: z
    .object({
      title: z.string(),
      description: z.string(),
      pillar,
      updated: z.coerce.date(),
      sources,
      draft: z.boolean().default(true),
    })
    .refine((data) => data.draft || data.sources.length > 0, {
      message: 'გამოქვეყნებულ ჩეკლისტს მინიმუმ ერთი წყარო სჭირდება',
      path: ['sources'],
    }),
});

/**
 * ტერმინთა ლექსიკონი: src/content/glossary.json
 * ყოველ ჩანაწერს სჭირდება უნიკალური `id` (ინგლისური, kebab-case).
 */
const glossary = defineCollection({
  loader: file('./src/content/glossary.json'),
  schema: z.object({
    term: z.string(),
    en: z.string(),
    definition: z.string(),
    note: z.string().optional(),
  }),
});

export const collections = { articles, checklists, glossary };
