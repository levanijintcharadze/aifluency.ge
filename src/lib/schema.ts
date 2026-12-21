/**
 * Schema.org მონაცემები ერთი ადგილიდან. BaseLayout ყოველ გვერდზე აწყობს ერთ `@graph`-ს:
 * Organization, WebSite, WebPage, BreadcrumbList და გვერდის საკუთარი ჩანაწერები (`jsonLd`).
 * წესი: აქ მხოლოდ ის წერია, რაც გვერდზეც ჩანს.
 */
import { SITE } from './site';

export type SchemaNode = Record<string, unknown>;

/** ნავიგაციის ბილიკის ნაბიჯი. „მთავარი“ ავტომატურად ემატება. */
export interface Crumb {
  name: string;
  path: string;
}

export type PageType = 'WebPage' | 'AboutPage' | 'CollectionPage';

export const LICENSE_URL = 'https://creativecommons.org/licenses/by-sa/4.0/';

const ORGANIZATION_ID = `${SITE.url}/#organization`;
const WEBSITE_ID = `${SITE.url}/#website`;

/** ავტორისა და გამომცემლის ველებისთვის */
export const organization: SchemaNode = {
  '@type': 'Organization',
  '@id': ORGANIZATION_ID,
  name: SITE.name,
  url: `${SITE.url}/`,
  logo: { '@type': 'ImageObject', url: `${SITE.url}/apple-touch-icon.png`, width: 180, height: 180 },
};

export interface FaqItem {
  q: string;
  a: string;
}

export function faqNode(pageUrl: string, faq: FaqItem[]): SchemaNode {
  return {
    '@type': 'FAQPage',
    '@id': `${pageUrl}#faq`,
    inLanguage: 'ka',
    mainEntity: faq.map((item) => ({
      '@type': 'Question',
      name: item.q,
      acceptedAnswer: { '@type': 'Answer', text: item.a },
    })),
  };
}

/** სიის გვერდი: სტატიები, ჩეკლისტები, გაკვეთილები */
export function itemListNode(pageUrl: string, items: { name: string; path: string }[]): SchemaNode {
  return {
    '@type': 'ItemList',
    '@id': `${pageUrl}#list`,
    numberOfItems: items.length,
    itemListElement: items.map((item, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: item.name,
      url: new URL(item.path, SITE.url).href,
    })),
  };
}

export function buildGraph(page: {
  url: string;
  title: string;
  description: string;
  image: string;
  pageType: PageType;
  crumbs: Crumb[];
  published?: Date;
  modified?: Date;
  nodes: SchemaNode[];
}): SchemaNode {
  const hasCrumbs = page.crumbs.length > 0;
  const image = { '@type': 'ImageObject', url: page.image, width: 1200, height: 630 };

  return {
    '@context': 'https://schema.org',
    '@graph': [
      { ...organization, email: SITE.email, sameAs: [...SITE.social.map((item) => item.url), SITE.repo] },
      {
        '@type': 'WebSite',
        '@id': WEBSITE_ID,
        name: SITE.name,
        alternateName: 'aifluency.ge',
        url: `${SITE.url}/`,
        description: SITE.description,
        inLanguage: 'ka',
        publisher: { '@id': ORGANIZATION_ID },
      },
      {
        '@type': page.pageType,
        '@id': `${page.url}#webpage`,
        url: page.url,
        name: page.title,
        description: page.description,
        inLanguage: 'ka',
        isPartOf: { '@id': WEBSITE_ID },
        primaryImageOfPage: image,
        license: LICENSE_URL,
        isAccessibleForFree: true,
        ...(page.published && { datePublished: page.published.toISOString() }),
        ...(page.modified && { dateModified: page.modified.toISOString() }),
        ...(hasCrumbs && { breadcrumb: { '@id': `${page.url}#breadcrumb` } }),
      },
      ...(hasCrumbs
        ? [
            {
              '@type': 'BreadcrumbList',
              '@id': `${page.url}#breadcrumb`,
              itemListElement: [{ name: 'მთავარი', path: '/' }, ...page.crumbs].map((crumb, i) => ({
                '@type': 'ListItem',
                position: i + 1,
                name: crumb.name,
                item: new URL(crumb.path, SITE.url).href,
              })),
            },
          ]
        : []),
      ...page.nodes,
    ],
  };
}
