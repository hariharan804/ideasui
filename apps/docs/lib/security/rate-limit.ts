import { NextResponse } from 'next/server';

interface RateLimitBucket {
  count: number;
  resetAt: number;
}

export interface RateLimitConfig {
  readonly limit: number;
  readonly windowMs: number;
  readonly scope: string;
}

export interface RateLimitResult {
  readonly allowed: boolean;
  readonly limit: number;
  readonly remaining: number;
  readonly resetSeconds: number;
}

const MAX_TRACKED_KEYS = 5000;
const MAX_IP_LENGTH = 64;
const buckets = new Map<string, RateLimitBucket>();

function pruneBuckets(now: number): void {
  for (const [key, bucket] of buckets) {
    if (bucket.resetAt <= now) {
      buckets.delete(key);
    }
  }

  // Bound memory usage against rotating/spoofed IP floods.
  if (buckets.size >= MAX_TRACKED_KEYS) {
    const excess = buckets.size - MAX_TRACKED_KEYS + 1;
    let removed = 0;

    for (const key of buckets.keys()) {
      buckets.delete(key);
      removed += 1;
      if (removed >= excess) {
        break;
      }
    }
  }
}

/** Extracts a bounded client IP, preferring trusted edge headers when behind Cloudflare or Vercel. */
export function getClientIp(request: Request): string {
  const cfIp = request.headers.get('cf-connecting-ip')?.trim();
  const vercelForwarded = request.headers.get('x-vercel-forwarded-for')?.split(',')[0]?.trim();
  const trueClientIp = request.headers.get('true-client-ip')?.trim();
  const trustProxy = process.env.TRUST_PROXY === 'true';
  const forwarded = trustProxy
    ? request.headers.get('x-forwarded-for')?.split(',')[0]?.trim()
    : undefined;
  const realIp = trustProxy ? request.headers.get('x-real-ip')?.trim() : undefined;
  const raw = cfIp || vercelForwarded || trueClientIp || forwarded || realIp || 'unknown';

  return raw.slice(0, MAX_IP_LENGTH);
}

/** Fixed/sliding hybrid in-memory limiter (single-instance defense-in-depth; pair with edge WAF). */
export function checkRateLimit(request: Request, config: RateLimitConfig): RateLimitResult {
  const now = Date.now();
  const key = `${config.scope}:${getClientIp(request)}`;

  if (buckets.size >= MAX_TRACKED_KEYS && !buckets.has(key)) {
    pruneBuckets(now);
  }

  const existing = buckets.get(key);

  if (!existing || existing.resetAt <= now) {
    const resetAt = now + config.windowMs;

    buckets.set(key, { count: 1, resetAt });

    return {
      allowed: true,
      limit: config.limit,
      remaining: Math.max(0, config.limit - 1),
      resetSeconds: Math.ceil(config.windowMs / 1000),
    };
  }

  existing.count += 1;
  const remaining = Math.max(0, config.limit - existing.count);
  const resetSeconds = Math.max(1, Math.ceil((existing.resetAt - now) / 1000));

  return {
    allowed: existing.count <= config.limit,
    limit: config.limit,
    remaining,
    resetSeconds,
  };
}

/** Standard rate-limit response headers for clients and monitoring. */
export function createRateLimitHeaders(result: RateLimitResult): Record<string, string> {
  return {
    'X-RateLimit-Limit': String(result.limit),
    'X-RateLimit-Remaining': String(result.remaining),
    'X-RateLimit-Reset': String(result.resetSeconds),
  };
}

/** Returns a standardized 429 Too Many Requests response. */
export function createRateLimitResponse(result: RateLimitResult): NextResponse {
  return NextResponse.json(
    { error: 'Too many requests. Please slow down and try again shortly.' },
    {
      status: 429,
      headers: {
        ...createRateLimitHeaders(result),
        'Retry-After': String(result.resetSeconds),
        'Cache-Control': 'no-store',
        'X-Content-Type-Options': 'nosniff',
      },
    },
  );
}
