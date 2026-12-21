import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { FRAMEWORK_PATH, FRAMEWORK_UPDATED } from '../lib/framework-4d';
import { BASICS_PATH, BASICS_UPDATED } from '../lib/basics';
import { RESPONSIBLE_PATH, RESPONSIBLE_UPDATED } from '../lib/responsible-use';
import { SAFETY_PATH, SAFETY_UPDATED } from '../lib/safety';

const staticPaths = ['/', '/glossary/', '/about/', '/privacy/'];

export const GET: APIRoute = async ({ site }) => {
  const base = site ?? new URL('https://aifluency.ge');
  const articles = await getCollection('articles', ({ data }) => !data.draft);
  const checklists = await getCollection('checklists', ({ data }) => !data.draft);
  const lessons = await getCollection('lessons', ({ data }) => !data.draft);

  // სიის გვერდი მაშინ იცვლება, როცა მისი ყველაზე ახალი ჩანაწერი
  const newest = (items: { data: { updated: Date } }[]) =>
    items.length > 0
      ? new Date(Math.max(...items.map((item) => item.data.updated.valueOf()))).toISOString().slice(0, 10)
      : undefined;

  const entries = [
    { loc: new URL('/articles/', base).href, lastmod: newest(articles) },
    { loc: new URL('/checklists/', base).href, lastmod: newest(checklists) },
    { loc: new URL('/lessons/', base).href, lastmod: newest(lessons) },
    ...staticPaths.map((path) => ({ loc: new URL(path, base).href, lastmod: undefined as string | undefined })),
    { loc: new URL(BASICS_PATH, base).href, lastmod: BASICS_UPDATED.toISOString().slice(0, 10) },
    { loc: new URL(FRAMEWORK_PATH, base).href, lastmod: FRAMEWORK_UPDATED.toISOString().slice(0, 10) },
    { loc: new URL(SAFETY_PATH, base).href, lastmod: SAFETY_UPDATED.toISOString().slice(0, 10) },
    { loc: new URL(RESPONSIBLE_PATH, base).href, lastmod: RESPONSIBLE_UPDATED.toISOString().slice(0, 10) },
    ...articles.map((article) => ({
      loc: new URL(`/articles/${article.id}/`, base).href,
      lastmod: article.data.updated.toISOString().slice(0, 10),
    })),
    ...checklists.map((checklist) => ({
      loc: new URL(`/checklists/${checklist.id}/`, base).href,
      lastmod: checklist.data.updated.toISOString().slice(0, 10),
    })),
    ...lessons.map((lesson) => ({
      loc: new URL(`/lessons/${lesson.id}/`, base).href,
      lastmod: lesson.data.updated.toISOString().slice(0, 10),
    })),
  ];

  const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${entries
  .map((e) => `  <url><loc>${e.loc}</loc>${e.lastmod ? `<lastmod>${e.lastmod}</lastmod>` : ''}</url>`)
  .join('\n')}
</urlset>
`;

  return new Response(body, {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  });
};
