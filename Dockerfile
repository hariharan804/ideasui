# syntax=docker/dockerfile:1.7

# ─── Stage 1: Dependencies ──────────────────────────────────────────────────
FROM node:22-bookworm-slim AS deps

WORKDIR /app

ENV CI=true
ENV HUSKY=0
ENV PNPM_HOME="/pnpm"
ENV PATH="$PNPM_HOME:$PATH"

RUN corepack enable && corepack prepare pnpm@10.26.0 --activate

# Copy only workspace manifests + preinstall check so source edits never bust pnpm install cache
COPY --parents package.json pnpm-lock.yaml pnpm-workspace.yaml scripts/check-versions.cjs apps/docs/package.json packages/core/*/package.json packages/components/*/package.json packages/utils/package.json ./

RUN --mount=type=cache,id=pnpm-store,target=/pnpm/store \
    pnpm config set store-dir /pnpm/store && \
    pnpm install --frozen-lockfile --prefer-offline --filter @ideasui/docs...

# ─── Stage 2: Builder ────────────────────────────────────────────────────────
FROM node:22-bookworm-slim AS builder

WORKDIR /app

ENV CI=true
ENV HUSKY=0
ENV NEXT_TELEMETRY_DISABLED=1
ENV NODE_OPTIONS="--max-old-space-size=4096"
ENV PNPM_HOME="/pnpm"
ENV PATH="$PNPM_HOME:$PATH"

RUN corepack enable && corepack prepare pnpm@10.26.0 --activate

# Build-time public environment variables (NEXT_PUBLIC_* are inlined during next build)
ARG NEXT_PUBLIC_GA_ID
ENV NEXT_PUBLIC_GA_ID=$NEXT_PUBLIC_GA_ID

COPY --from=deps /app/node_modules ./node_modules
COPY --from=deps /app/apps/docs/node_modules ./apps/docs/node_modules
COPY --from=deps /app/packages ./packages
COPY package.json pnpm-lock.yaml pnpm-workspace.yaml ./
COPY scripts/check-versions.cjs ./scripts/check-versions.cjs
COPY packages/ ./packages/
COPY apps/docs ./apps/docs

# Persist Next.js webpack/MDX build cache across Docker rebuilds
RUN --mount=type=cache,id=next-cache,target=/app/apps/docs/.next/cache \
    pnpm --filter @ideasui/docs build

# ─── Stage 3: Production Runner ──────────────────────────────────────────────
FROM node:22-bookworm-slim AS runner

WORKDIR /app

ENV NODE_ENV=production
ENV NEXT_TELEMETRY_DISABLED=1
ENV NODE_OPTIONS="--dns-result-order=ipv4first"
ENV PORT=3000
ENV HOSTNAME=0.0.0.0
# Set TRUST_PROXY=true only behind a reverse proxy that overwrites x-forwarded-for / x-real-ip
ENV TRUST_PROXY=false

RUN apt-get update && apt-get install -y --no-install-recommends \
    curl \
    ca-certificates \
    && rm -rf /var/lib/apt/lists/* \
    && groupadd --system --gid 1001 nodejs \
    && useradd --system --uid 1001 --gid nodejs nextjs

COPY --from=builder --chown=nextjs:nodejs /app/apps/docs/.next/standalone ./
COPY --from=builder --chown=nextjs:nodejs /app/apps/docs/.next/static ./apps/docs/.next/static
COPY --from=builder --chown=nextjs:nodejs /app/apps/docs/public ./apps/docs/public
# Runtime markdown & showcase code reads for /api/raw-doc and <Source />
COPY --from=builder --chown=nextjs:nodejs /app/apps/docs/content ./apps/docs/content
COPY --from=builder --chown=nextjs:nodejs /app/apps/docs/showcase ./apps/docs/showcase

USER nextjs

EXPOSE 3000

HEALTHCHECK --interval=30s --timeout=5s --start-period=15s --retries=3 \
    CMD curl -fsS http://127.0.0.1:3000/ || exit 1

CMD ["node", "apps/docs/server.js"]
