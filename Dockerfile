# ---- build: Docusaurus static site ------------------------------------------
FROM node:22-bookworm-slim AS build
WORKDIR /app

COPY package.json package-lock.json ./
COPY scripts ./scripts
RUN npm ci --no-audit --no-fund

COPY . .
ARG SITE_URL=https://docs.unguess.io
ARG GITHUB_REPO=AppQuality/unguess-docs
ARG GITHUB_BRANCH=master
ENV SITE_URL=$SITE_URL GITHUB_REPO=$GITHUB_REPO GITHUB_BRANCH=$GITHUB_BRANCH
RUN npm run build && node server/precompress.mjs build

# ---- runtime: tiny Node server (static + OAuth), no npm deps -----------------
FROM node:22-alpine AS runtime
ENV NODE_ENV=production PORT=8080
WORKDIR /app
COPY --from=build --chown=node:node /app/build ./build
COPY --chown=node:node server/server.mjs ./server/server.mjs
USER node
EXPOSE 8080
HEALTHCHECK --interval=30s --timeout=3s --start-period=5s \
  CMD wget -qO- http://127.0.0.1:8080/healthz || exit 1
CMD ["node", "server/server.mjs"]
