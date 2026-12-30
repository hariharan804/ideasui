import { NextResponse } from 'next/server';
import { source } from '@/lib/source';
import { siteConfig } from '@/config/site';
import {
  checkRateLimit,
  createRateLimitHeaders,
  createRateLimitResponse,
} from '@/lib/security/rate-limit';

const LLMS_RATE_LIMIT = { scope: 'llms-full', limit: 20, windowMs: 60_000 } as const;

let cachedContent: string | null = null;

function getLlmsFullContent(): string {
  if (cachedContent !== null) {
    return cachedContent;
  }

  const pages = source.getPages();
  let content = `# ${siteConfig.name} — Full Documentation Reference\n\n`;

  content += `> ${siteConfig.description}\n\n`;
  content += `Website: ${siteConfig.url}\nRepository: ${siteConfig.links.github}\n\n`;

  for (const page of pages) {
    content += `\n---\n\n# ${page.data.title}\n\n`;
    if (page.data.description) {
      content += `> ${page.data.description}\n\n`;
    }
    content += `URL: ${siteConfig.url}/react/docs/${page.slugs.join('/')}\n\n`;
  }

  cachedContent = content;

  return content;
}

export function GET(request: Request) {
  const rate = checkRateLimit(request, LLMS_RATE_LIMIT);

  if (!rate.allowed) {
    return createRateLimitResponse(rate);
  }

  return new NextResponse(getLlmsFullContent(), {
    headers: {
      ...createRateLimitHeaders(rate),
      'Content-Type': 'text/plain; charset=utf-8',
      'Content-Security-Policy': "default-src 'none'; sandbox",
      'X-Content-Type-Options': 'nosniff',
      'Cache-Control': 'public, max-age=3600, s-maxage=86400, stale-while-revalidate=86400',
    },
  });
}
