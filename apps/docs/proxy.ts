import type { NextRequest } from 'next/server';
import { NextResponse } from 'next/server';
import {
  checkRateLimit,
  createRateLimitHeaders,
  createRateLimitResponse,
} from '@/lib/security/rate-limit';

const PAGE_RATE_LIMIT = { scope: 'page', limit: 120, windowMs: 60_000 } as const;
const ALLOWED_PAGE_METHODS = new Set(['GET', 'HEAD', 'POST']);

/** Page-level rate limiting and HTTP method guard for Next.js 16 App Router pages. */
export function proxy(request: NextRequest) {
  if (!ALLOWED_PAGE_METHODS.has(request.method)) {
    return new NextResponse('Method Not Allowed', {
      status: 405,
      headers: {
        Allow: 'GET, HEAD, POST',
        'Cache-Control': 'no-store',
        'X-Content-Type-Options': 'nosniff',
      },
    });
  }

  const rate = checkRateLimit(request, PAGE_RATE_LIMIT);

  if (!rate.allowed) {
    return createRateLimitResponse(rate);
  }

  const response = NextResponse.next();

  for (const [key, value] of Object.entries(createRateLimitHeaders(rate))) {
    response.headers.set(key, value);
  }

  return response;
}

export const config = {
  matcher: [
    /*
     * Protect all page routes while skipping:
     * - API & export routes (each enforces its own tighter limit)
     * - Next.js internal static chunks & image optimizer
     * - Public static files, SEO metadata, and fonts
     */
    // eslint-disable-next-line unicorn/prefer-string-raw -- Next.js static matcher parser requires a string literal
    '/((?!api/|llms-full\\.txt|_next/static|_next/image|favicon\\.ico|robots\\.txt|sitemap\\.xml|manifest\\.webmanifest|llms\\.txt|.*\\.(?:svg|png|jpe?g|webp|gif|ico|woff2?|css|js|map)$).*)',
  ],
};
