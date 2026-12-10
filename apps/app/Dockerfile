# SaaS app (app.quoteasily.com). Build from apps/app: docker build --build-arg NEXT_PUBLIC_APP_URL=https://app.quoteasily.com -t quoteasily-app .
FROM node:24-alpine AS base
RUN corepack enable
WORKDIR /src

FROM base AS deps
COPY package.json pnpm-lock.yaml pnpm-workspace.yaml ./
RUN pnpm install --frozen-lockfile

FROM base AS build
COPY --from=deps /src/node_modules ./node_modules
COPY . .
# NEXT_PUBLIC_* values are inlined at build time. Secrets are NOT passed here; they come at runtime.
ARG NEXT_PUBLIC_APP_URL
ENV NEXT_PUBLIC_APP_URL=$NEXT_PUBLIC_APP_URL NEXT_TELEMETRY_DISABLED=1
RUN pnpm build

FROM node:24-alpine AS run
WORKDIR /srv
ENV NODE_ENV=production NEXT_TELEMETRY_DISABLED=1 PORT=3000 HOSTNAME=0.0.0.0 UPLOAD_DIR=/data/uploads
RUN addgroup -S nodejs && adduser -S nextjs -G nodejs && mkdir -p /data/uploads && chown -R nextjs:nodejs /data
COPY --from=build --chown=nextjs:nodejs /src/.next/standalone ./
COPY --from=build --chown=nextjs:nodejs /src/.next/static ./.next/static
COPY --from=build --chown=nextjs:nodejs /src/public ./public
USER nextjs
EXPOSE 3000
HEALTHCHECK --interval=30s --timeout=5s --start-period=20s --retries=3 CMD wget -qO- http://127.0.0.1:3000/api/health >/dev/null || exit 1
CMD ["node", "server.js"]
