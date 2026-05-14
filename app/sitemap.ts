import type { MetadataRoute } from 'next';
import { routing } from '@/i18n/routing';
import { siteConfig } from '@/lib/siteConfig';
import { games } from '@/content/games';
import { news } from '@/content/news';

const staticPaths = ['', '/about', '/games', '/news', '/careers', '/contact'];

export default function sitemap(): MetadataRoute.Sitemap {
  const entries: MetadataRoute.Sitemap = [];

  for (const locale of routing.locales) {
    for (const path of staticPaths) {
      entries.push({
        url: `${siteConfig.url}/${locale}${path}`,
        lastModified: new Date(),
      });
    }
    for (const g of games) {
      entries.push({
        url: `${siteConfig.url}/${locale}/games/${g.slug}`,
        lastModified: new Date(),
      });
    }
    for (const n of news) {
      entries.push({
        url: `${siteConfig.url}/${locale}/news/${n.slug}`,
        lastModified: new Date(n.date),
      });
    }
  }

  return entries;
}
