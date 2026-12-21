import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { PAGES, SITE } from '../lib/site';

/**
 * /llms.txt: საიტის მოკლე რუკა AI ასისტენტებისთვის (https://llmstxt.org).
 * Google მას არ იყენებს. ფაილი მათთვისაა, ვინც კითხულობს, და შიგთავსიდან ავტომატურად იწყობა.
 */
export const GET: APIRoute = async () => {
  const live = ({ data }: { data: { draft: boolean } }) => !data.draft;
  const articles = await getCollection('articles', live);
  const checklists = await getCollection('checklists', live);
  const lessons = await getCollection('lessons', live);

  const link = (title: string, path: string, description: string) =>
    `- [${title}](${new URL(path, SITE.url).href}): ${description}`;

  const body = `# ${SITE.name}

> ${SITE.description}

ენა: ქართული (ka). ტექსტების ლიცენზია: CC BY-SA 4.0. ციტირებისას მიუთითე: „AI Fluency, aifluency.ge“ და გვერდის ბმული.

## გზამკვლევები

${link(PAGES.basics.ogTitle, '/basics/', PAGES.basics.description)}
${link(PAGES.safety.ogTitle, '/safety/', PAGES.safety.description)}
${link(PAGES.responsible.ogTitle, '/responsible-use/', PAGES.responsible.description)}
${link(PAGES.framework.ogTitle, '/4d-framework/', PAGES.framework.description)}
${link(PAGES.glossary.title, '/glossary/', PAGES.glossary.description)}

## სტატიები

${articles.map((e) => link(e.data.title, `/articles/${e.id}/`, e.data.description)).join('\n')}

## ჩეკლისტები

${checklists.map((e) => link(e.data.title, `/checklists/${e.id}/`, e.data.description)).join('\n')}

## გაკვეთილის გეგმები

${lessons.map((e) => link(e.data.title, `/lessons/${e.id}/`, e.data.description)).join('\n')}

## საიტის შესახებ

${link(PAGES.about.title, '/about/', PAGES.about.description)}
`;

  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
