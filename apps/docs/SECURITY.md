# IdeasUI Docs — Production Security & Edge Hardening Checklist

## Application Controls (Included in Repo)

- **Framework security:** Keep `next` and `eslint-config-next` on patched `16.5.3+` releases (resolves `proxy.ts` bypass, Image Optimization SVG/AVIF RCE, `next/og` RCE, SSRF, and cache-poisoning advisories).
- **Security headers & CSP:** Configured in `next.config.mjs` (HSTS in prod, COOP/CORP, `X-Frame-Options: SAMEORIGIN`, `nosniff`, `Referrer-Policy`, `Permissions-Policy`, `X-Permitted-Cross-Domain-Policies: none`, `'unsafe-eval'` dev-only, `dangerouslyAllowSVG: false`).
- **Rate limiting (single-instance defense-in-depth):**
  - Pages (`/`, `/react/docs/*`): `120 req/min/IP` via `proxy.ts` (`GET`, `HEAD`, `POST` only; returns `405` otherwise).
  - `/api/raw-doc/[...slug]`: `60 req/min/IP`, slug validation, root-path containment, cached markdown.
  - `/api/search`: `45 req/min/IP`, `query` max length `128` chars.
  - `/llms-full.txt`: `20 req/min/IP`, memoized in memory + CDN cache headers.
- **Trusted proxy IP extraction:** `lib/security/rate-limit.ts` prefers edge-set headers (`cf-connecting-ip`, `x-vercel-forwarded-for`, `true-client-ip`). Only set `TRUST_PROXY=true` when deployed behind a reverse proxy (e.g., Nginx, ALB, Caddy) that **overwrites** `x-forwarded-for` / `x-real-ip`.

## Why `'unsafe-inline'` Remains in CSP

All `65` docs & landing routes are statically generated (SSG) and cached at the CDN edge. Switching to per-request CSP nonces in `proxy.ts` forces `force-dynamic` rendering on every page, which eliminates static edge caching and _reduces_ resilience during traffic spikes and DDoS events. `ThemeScript`, Tailwind CSS v4, and Fumadocs also rely on inline scripts/styles. If stricter nonce CSP is ever required for a future dynamic app, isolate it on that dynamic route group rather than static docs.

## Required Edge / Infrastructure Setup (Dashboard)

Application code alone cannot absorb volumetric L3/L4/L7 DDoS attacks or share in-memory rate limits across serverless instances. Enable one of the following before public launch:

### Option A — Cloudflare (DNS Proxy Enabled)

1. Enable **Full (strict)** SSL/TLS and **Always Use HTTPS**.
2. Enable **Managed Ruleset (OWASP / Cloudflare Managed WAF)** and **Bot Fight Mode**.
3. Add **Rate Limiting Rules**:
   - `/api/*` and `/llms-full.txt`: `60 requests / 1 min` per IP → `Block` / `Managed Challenge` (`429`).
   - All HTML page paths (`not starts_with /_next/`): `180 requests / 1 min` per IP → `Managed Challenge`.
4. Add a **Cache Rule** respecting origin `Cache-Control` for `/`, `/react/docs/*`, `/api/raw-doc/*`, and `/llms-full.txt`.
5. Lock origin firewall to accept traffic **only from Cloudflare IP ranges** (so attackers cannot bypass WAF or spoof `cf-connecting-ip`).

### Option B — Vercel Firewall / WAF

1. Enable **Vercel Attack Challenge Mode** (on-demand during spikes) and **Managed Rules**.
2. Add Firewall Rate Limiting Rules:
   - Path starts with `/api/` or equals `/llms-full.txt`: `60 req / 60s` per IP → `Rate Limit (429)`.
   - Path starts with `/react/docs` or equals `/`: `180 req / 60s` per IP → `Challenge`.
3. Enable CDN caching (keep static routes SSG — do **not** add `force-dynamic` to docs pages).
