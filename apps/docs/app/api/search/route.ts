import { NextResponse } from 'next/server';
import { createFromSource } from 'fumadocs-core/search/server';

import { source } from '@/lib/source';
import {
  checkRateLimit,
  createRateLimitHeaders,
  createRateLimitResponse,
} from '@/lib/security/rate-limit';

const SEARCH_RATE_LIMIT = { scope: 'search', limit: 45, windowMs: 60_000 } as const;
const MAX_QUERY_LENGTH = 128;

const { GET: searchGet } = createFromSource(source);

export async function GET(request: Request) {
  const rate = checkRateLimit(request, SEARCH_RATE_LIMIT);

  if (!rate.allowed) {
    return createRateLimitResponse(rate);
  }

  const url = new URL(request.url);
  const query = url.searchParams.get('query') ?? '';

  if (query.length > MAX_QUERY_LENGTH) {
    return NextResponse.json(
      { error: `Search query must be ${MAX_QUERY_LENGTH} characters or fewer.` },
      {
        status: 400,
        headers: {
          ...createRateLimitHeaders(rate),
          'Cache-Control': 'no-store',
          'X-Content-Type-Options': 'nosniff',
        },
      },
    );
  }

  const response = await searchGet(request);
  const headers = new Headers(response.headers);

  for (const [key, value] of Object.entries(createRateLimitHeaders(rate))) {
    headers.set(key, value);
  }
  headers.set('X-Content-Type-Options', 'nosniff');
  headers.set('Cache-Control', 'public, max-age=60, s-maxage=300');

  return new Response(response.body, {
    status: response.status,
    statusText: response.statusText,
    headers,
  });
}
