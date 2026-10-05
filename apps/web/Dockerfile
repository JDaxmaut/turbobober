# Build context: repo root (see docker-compose.yml)
FROM node:22-alpine AS base
RUN apk add --no-cache libc6-compat && corepack enable
ENV TURBO_TELEMETRY_DISABLED=1

# Keep only @repo/web and its workspace deps
FROM base AS pruner
WORKDIR /app
COPY . .
RUN npx -y turbo@^2 prune @repo/web --docker

FROM base AS builder
WORKDIR /app
COPY --from=pruner /app/out/json/ .
RUN pnpm install --frozen-lockfile
COPY --from=pruner /app/out/full/ .
# PUBLIC_* vars are inlined into the client bundle at build time
ARG PUBLIC_CMS_URL
ENV PUBLIC_CMS_URL=$PUBLIC_CMS_URL
# Build web only: turbo's ^build would also build the cms, which web needs just for types
RUN pnpm --filter @repo/web build
RUN pnpm --filter @repo/web deploy --prod /prod/web

FROM node:22-alpine AS runner
WORKDIR /app
ENV NODE_ENV=production HOST=0.0.0.0 PORT=4321
COPY --from=builder --chown=node:node /prod/web/node_modules ./node_modules
COPY --from=builder --chown=node:node /prod/web/package.json ./package.json
COPY --from=builder --chown=node:node /app/apps/web/dist ./dist
USER node
EXPOSE 4321
CMD ["node", "dist/server/entry.mjs"]
