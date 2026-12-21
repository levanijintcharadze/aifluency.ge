import { defineCollection } from 'astro:content';
import { glob, file } from 'astro/loaders';
import { z } from 'astro/zod';

/**
 * სტატიის, ჩეკლისტისა და გაკვეთილის გეგმის საერთო ველები. ყოველ გამოქვეყნებულ (draft: false) ჩანაწერს
 * სჭირდება მინიმუმ ერთი წყარო და „ბოლო განახლების" თარიღი, პროექტის სტანდარტის მიხედვით.
 */
const publishableFields = {
  title: z.string(),
  description: z.string(),
  pillar: z.enum(['basics', 'safety', 'responsible-use', 'practice', 'framework']),
  /** პირველი გამოქვეყნების თარიღი */
  published: z.coerce.date().optional(),
  updated: z.coerce.date(),
  sources: z
    .array(
      z.object({
        title: z.string(),
        url: z.url(),
      }),
    )
    .default([]),
  draft: z.boolean().default(true),
};

const hasSource = (data: { draft: boolean; sources: unknown[] }) => data.draft || data.sources.length > 0;

/** შეცდომის ტექსტი, თუ გამოქვეყნებულ ჩანაწერს წყარო არ აქვს. `noun` მიცემით ბრუნვაშია: „სტატიას“. */
const sourceRequired = (noun: string) => ({
  message: `გამოქვეყნებულ ${noun} მინიმუმ ერთი წყარო სჭირდება`,
  path: ['sources'],
});

/** სტატიები: src/content/articles/*.md */
const articles = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/articles' }),
  schema: z
    .object({
      ...publishableFields,
      /** ხშირი კითხვები: ჩანს სტატიის ბოლოს და FAQPage-ის მონაცემებში */
      faq: z.array(z.object({ q: z.string(), a: z.string() })).default([]),
    })
    .refine(hasSource, sourceRequired('სტატიას')),
});

/**
 * ჩეკლისტები: src/content/checklists/*.md
 * ტექსტში ყოველი შესამოწმებელი პუნქტი Markdown-ის ამოცანაა (`- [ ] ...`).
 */
const checklists = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/checklists' }),
  schema: z.object(publishableFields).refine(hasSource, sourceRequired('ჩეკლისტს')),
});

/**
 * გაკვეთილის გეგმები: src/content/lessons/*.md
 * frontmatter-ში მიმოხილვაა (აუდიტორია, ხანგრძლივობა, მიზნები, მასალები),
 * ტექსტში კი მომზადება და გაკვეთილის ნაბიჯები. გამოქვეყნებულ გეგმას წყარო სჭირდება.
 */
const lessons = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/lessons' }),
  schema: z
    .object({
      ...publishableFields,
      /** ვისთვის არის გაკვეთილი */
      audience: z.string(),
      /** ხანგრძლივობა წუთებში */
      duration: z.number().int().positive(),
      /** რას შეძლებენ მონაწილეები გაკვეთილის შემდეგ */
      goals: z.array(z.string()).min(1),
      materials: z.array(z.string()).default([]),
    })
    .refine(hasSource, sourceRequired('გაკვეთილის გეგმას')),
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

export const collections = { articles, checklists, lessons, glossary };
