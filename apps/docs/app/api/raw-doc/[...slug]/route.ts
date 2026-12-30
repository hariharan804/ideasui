import fs from 'node:fs/promises';
import path from 'node:path';
import { NextResponse } from 'next/server';
import { source } from '@/lib/source';
import {
  checkRateLimit,
  createRateLimitHeaders,
  createRateLimitResponse,
} from '@/lib/security/rate-limit';

const RAW_DOC_RATE_LIMIT = { scope: 'raw-doc', limit: 60, windowMs: 60_000 } as const;
const MAX_SLUG_SEGMENTS = 8;
const MAX_SEGMENT_LENGTH = 120;
const CONTENT_ROOT = path.resolve(process.cwd(), 'content/react');

function isSafeSlugSegment(segment: string): boolean {
  if (!segment || segment.length > MAX_SEGMENT_LENGTH) {
    return false;
  }

  return (
    segment !== '.' &&
    segment !== '..' &&
    !segment.includes('\\') &&
    !segment.includes('\0') &&
    !segment.includes('/')
  );
}

function isWithinRoot(targetPath: string, rootPath: string): boolean {
  const resolvedTarget = path.resolve(targetPath);

  return resolvedTarget === rootPath || resolvedTarget.startsWith(`${rootPath}${path.sep}`);
}

export async function GET(request: Request, properties: { params: Promise<{ slug: string[] }> }) {
  const rate = checkRateLimit(request, RAW_DOC_RATE_LIMIT);

  if (!rate.allowed) {
    return createRateLimitResponse(rate);
  }

  const { slug } = await properties.params;

  if (!slug || slug.length === 0 || slug.length > MAX_SLUG_SEGMENTS) {
    return new NextResponse('Not Found', {
      status: 404,
      headers: { ...createRateLimitHeaders(rate), 'X-Content-Type-Options': 'nosniff' },
    });
  }

  if (!slug.every((segment) => isSafeSlugSegment(segment))) {
    return new NextResponse('Invalid document path', {
      status: 400,
      headers: { ...createRateLimitHeaders(rate), 'X-Content-Type-Options': 'nosniff' },
    });
  }

  // Clean the slug: remove trailing .mdx or .md from the last segment
  const cleanSlug = [...slug];
  const lastIndex = cleanSlug.length - 1;

  cleanSlug[lastIndex] = cleanSlug[lastIndex].replace(/\.(mdx|md)$/, '');

  const page = source.getPage(cleanSlug);

  if (!page) {
    return new NextResponse('Document Not Found', {
      status: 404,
      headers: { ...createRateLimitHeaders(rate), 'X-Content-Type-Options': 'nosniff' },
    });
  }

  const candidatePath = page.absolutePath || path.join(CONTENT_ROOT, page.path);

  if (!isWithinRoot(candidatePath, CONTENT_ROOT)) {
    return new NextResponse('Forbidden', {
      status: 403,
      headers: { ...createRateLimitHeaders(rate), 'X-Content-Type-Options': 'nosniff' },
    });
  }

  try {
    const rawMarkdown = await fs.readFile(path.resolve(candidatePath), 'utf8');

    return new NextResponse(rawMarkdown, {
      headers: {
        ...createRateLimitHeaders(rate),
        'Content-Type': 'text/markdown; charset=utf-8',
        'Access-Control-Allow-Origin': '*',
        'Cross-Origin-Resource-Policy': 'cross-origin',
        'Content-Security-Policy': "default-src 'none'; sandbox",
        'X-Content-Type-Options': 'nosniff',
        'Cache-Control': 'public, max-age=3600, s-maxage=86400, stale-while-revalidate=86400',
      },
    });
  } catch {
    return new NextResponse('Internal Server Error', {
      status: 500,
      headers: { ...createRateLimitHeaders(rate), 'X-Content-Type-Options': 'nosniff' },
    });
  }
}
