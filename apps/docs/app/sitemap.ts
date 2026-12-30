import { statSync } from 'node:fs';
import path from 'node:path';
import type { MetadataRoute } from 'next';
import { source } from '@/lib/source';
import { siteConfig } from '@/config/site';

const DEFAULT_LAST_MODIFIED = new Date('2026-12-30T00:00:00Z');

function getFileLastModified(relativePath: string): Date {
  try {
    return statSync(path.join(process.cwd(), relativePath)).mtime;
  } catch {
    return DEFAULT_LAST_MODIFIED;
  }
}

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = siteConfig.url;
  const homeLastModified = getFileLastModified('app/page.tsx');

  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: baseUrl,
      lastModified: homeLastModified,
      changeFrequency: 'weekly',
      priority: 1,
    },
    {
      url: `${baseUrl}/react/docs/start`,
      lastModified: getFileLastModified('content/react/start/index.mdx'),
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    {
      url: `${baseUrl}/react/docs/components`,
      lastModified: getFileLastModified('components-registry.ts'),
      changeFrequency: 'weekly',
      priority: 0.9,
    },
  ];

  const docPages: MetadataRoute.Sitemap = source.getPages().map((page) => {
    const slugPath = page.slugs.join('/');

    return {
      url: `${baseUrl}/react/docs/${slugPath}`,
      lastModified: getFileLastModified(`content/react/${slugPath}.mdx`),
      changeFrequency: 'weekly',
      priority: page.slugs.includes('components') ? 0.9 : 0.8,
    };
  });

  const routesMap = new Map<string, MetadataRoute.Sitemap[number]>();

  for (const route of [...staticRoutes, ...docPages]) {
    routesMap.set(route.url, route);
  }

  return [...routesMap.values()];
}
