# syntax=docker/dockerfile:1

###############################################################################
# 1. Build the Vite site
###############################################################################
FROM node:20-alpine AS build
WORKDIR /app

# Puppeteer is only used by the local scraping/screenshot scripts — never
# download a ~200MB Chromium into the image.
ENV PUPPETEER_SKIP_DOWNLOAD=1 \
    PUPPETEER_SKIP_CHROMIUM_DOWNLOAD=1 \
    NODE_ENV=development

COPY package.json package-lock.json ./
RUN npm ci --no-audit --no-fund

COPY . .
RUN npm run build \
    # The PHP API lives on the cPanel host and is proxied at runtime; never
    # ship its source inside the static build.
    && rm -rf dist/api

###############################################################################
# 2. Runtime: serve dist/ + proxy the API
###############################################################################
FROM node:20-alpine AS runtime
WORKDIR /app

ENV NODE_ENV=production \
    PORT=8080 \
    PUPPETEER_SKIP_DOWNLOAD=1 \
    PUPPETEER_SKIP_CHROMIUM_DOWNLOAD=1

COPY package.json package-lock.json ./
RUN npm ci --omit=dev --ignore-scripts --no-audit --no-fund && npm cache clean --force

COPY --from=build /app/dist ./dist
COPY server.js ./

USER node
EXPOSE 8080

HEALTHCHECK --interval=30s --timeout=5s --start-period=10s --retries=3 \
  CMD node -e "fetch('http://127.0.0.1:'+(process.env.PORT||8080)+'/healthz').then(r=>process.exit(r.ok?0:1)).catch(()=>process.exit(1))"

CMD ["node", "server.js"]
