# Build context: repo root (see docker-compose.yml)
FROM node:22-alpine AS base
RUN apk add --no-cache libc6-compat && corepack enable && corepack prepare pnpm@9.0.0 --activate
ENV TURBO_TELEMETRY_DISABLED=1 NEXT_TELEMETRY_DISABLED=1 npm_config_store_dir=/pnpm/store

# Keep only @repo/cms and its workspace deps
FROM base AS pruner
WORKDIR /app
COPY . .
RUN npx -y turbo@2.6.3 prune @repo/cms --docker

FROM base AS builder
WORKDIR /app
COPY --from=pruner /app/out/json/ .
RUN --mount=type=cache,id=pnpm-store,target=/pnpm/store pnpm install --frozen-lockfile
COPY --from=pruner /app/out/full/ .
# Payload refuses to load config without a secret; the real one is supplied at runtime
RUN --mount=type=cache,id=cms-next-cache,target=/app/apps/cms/.next/cache \
    PAYLOAD_SECRET=build-placeholder pnpm --filter @repo/cms build

FROM base AS runner
WORKDIR /app
ENV NODE_ENV=production PORT=3000 HOSTNAME=0.0.0.0
RUN addgroup -S -g 1001 nodejs && adduser -S -u 1001 -G nodejs nextjs
COPY --from=builder --chown=nextjs:nodejs /app/apps/cms/.next/standalone ./
COPY --from=builder --chown=nextjs:nodejs /app/apps/cms/.next/static ./apps/cms/.next/static
# Uploads (Media collection) are written here; mount a volume on it
RUN mkdir -p apps/cms/media && chown nextjs:nodejs apps/cms/media
USER nextjs
WORKDIR /app/apps/cms
EXPOSE 3000
CMD ["node", "server.js"]
