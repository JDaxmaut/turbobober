# Build context: repo root (see docker-compose.yml)
FROM node:22-alpine AS base
RUN apk add --no-cache libc6-compat && corepack enable && corepack prepare pnpm@9.0.0 --activate
ENV TURBO_TELEMETRY_DISABLED=1 npm_config_store_dir=/pnpm/store

# Keep only @repo/web and its workspace deps
FROM base AS pruner
WORKDIR /app
COPY . .
RUN npx -y turbo@2.6.3 prune @repo/web --docker

FROM base AS builder
WORKDIR /app
COPY --from=pruner /app/out/json/ .
RUN --mount=type=cache,id=pnpm-store,target=/pnpm/store \
    pnpm install --frozen-lockfile
COPY --from=pruner /app/out/full/ .
# PUBLIC_* vars are inlined into the client bundle at build time
ARG PUBLIC_CMS_URL
ENV PUBLIC_CMS_URL=$PUBLIC_CMS_URL
RUN pnpm --filter @repo/web build

FROM base AS prod-deps
WORKDIR /app
COPY --from=pruner /app/out/json/ .
RUN --mount=type=cache,id=pnpm-store,target=/pnpm/store \
    pnpm install --frozen-lockfile --prod

FROM node:22-alpine AS runner
WORKDIR /app
ENV NODE_ENV=production HOST=0.0.0.0 PORT=4321
COPY --from=prod-deps --chown=node:node /app ./
COPY --from=builder --chown=node:node /app/apps/web/dist ./apps/web/dist
USER node
WORKDIR /app/apps/web
EXPOSE 4321
CMD ["node", "dist/server/entry.mjs"]
