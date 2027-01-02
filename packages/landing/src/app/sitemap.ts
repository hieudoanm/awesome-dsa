import type { MetadataRoute } from 'next';
import { ENGINEERING_TOPICS } from '@/games/stem/engineering/data';
import { getCollections, getResources } from '@/lib/resources';

export const dynamic = 'force-static';

const SITE_URL = 'https://hieudoanm.github.io/awesome-dsa/';

const toSiteUrl = (path: string): string =>
  `${SITE_URL}${path.replace(/^\/+/, '').replace(/\/+$/, '')}`;

const interactiveUrls = [
  toSiteUrl('/games/engineering'),
  ...ENGINEERING_TOPICS.flatMap(({ href }) => [
    toSiteUrl(href),
    toSiteUrl(`${href}interactive`),
  ]),
];

const sitemap = (): MetadataRoute.Sitemap => [
  { url: `${SITE_URL}`, changeFrequency: 'weekly', priority: 1 },

  { url: `${SITE_URL}roadmap`, changeFrequency: 'monthly', priority: 0.8 },
  { url: `${SITE_URL}collections`, changeFrequency: 'monthly', priority: 0.7 },
  ...[...new Set(interactiveUrls)].map((url) => ({
    url,
    changeFrequency: 'monthly' as const,
    priority: 0.6,
  })),
  ...getCollections().map((collection) => ({
    url: `${SITE_URL}collections/${collection.slug}`,
    changeFrequency: 'monthly' as const,
    priority: 0.6,
  })),
  ...getResources().map((resource) => ({
    url: `${SITE_URL}resources/${resource.slug}`,
    changeFrequency: 'monthly' as const,
    priority: 0.5,
  })),
];

export default sitemap;
