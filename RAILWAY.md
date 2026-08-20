# Deploying the JSAN website to Railway

This repo is a Vite + React single-page app whose dynamic parts (blogs, careers,
admin login, image uploads) are served by a **PHP + MySQL API that lives on the
cPanel host**. Railway runs Node, not PHP, so the deployment here:

1. builds the SPA (`npm run build` → `dist/`), and
2. runs [`server.js`](server.js), a small Express server that serves `dist/`
   with SPA history fallback and **proxies `/api/*` and `/uploads/*` to the PHP
   host** (`API_PROXY_TARGET`, default `https://www.jsanconsulting.com`).

Nothing about the PHP backend or the existing cPanel deployment changes — the
`npm run cpanel` flow still works exactly as before.

## Files that make up the Railway package

| File | Purpose |
| --- | --- |
| `server.js` | Production Node server: static SPA + `/api` & `/uploads` proxy + `/healthz` |
| `Dockerfile` | Two-stage build (build the site → slim runtime image) |
| `.dockerignore` | Keeps `node_modules`, `dist`, scraper output and source assets out of the build context |
| `railway.json` | Tells Railway to use the Dockerfile, the start command, and the health check |
| `.env.example` | Documents every environment variable |
| `.nvmrc` | Node 20, for anyone building without Docker |

## Deploy

### Option A — from the Railway dashboard (recommended)

1. Push this repo to GitHub.
2. In Railway: **New Project → Deploy from GitHub repo** and pick the repo.
   Railway reads `railway.json` and builds with the `Dockerfile` automatically.
3. Open **Variables** and set (see `.env.example`):
   - `API_PROXY_TARGET = https://www.jsanconsulting.com`
   Leave `PORT` alone — Railway injects it and `server.js` reads it.
4. **Settings → Networking → Generate Domain** (or add the custom domain).
5. Wait for the health check on `/healthz` to go green.

### Option B — from the CLI

```bash
npm i -g @railway/cli
railway login
railway init            # or: railway link   (to attach to an existing project)
railway variables --set API_PROXY_TARGET=https://www.jsanconsulting.com
railway up
railway domain
```

## Environment variables

| Variable | Default | Notes |
| --- | --- | --- |
| `PORT` | `8080` | Injected by Railway — do not set it manually. |
| `HOST` | `0.0.0.0` | Must stay `0.0.0.0` so Railway's proxy can reach the app. |
| `API_PROXY_TARGET` | `https://www.jsanconsulting.com` | Origin that serves `/api/*.php` and `/uploads/*`. |
| `API_PROXY_ENABLED` | `true` | Set to `false` to serve the static site only; `/api` and `/uploads` then return 503. |

## Run it locally exactly like Railway does

```bash
npm ci
npm run build
npm start                 # http://localhost:8080
```

With Docker:

```bash
docker build -t jsan-web .
docker run --rm -p 8080:8080 -e API_PROXY_TARGET=https://www.jsanconsulting.com jsan-web
```

## How requests are routed

```
/healthz                       → 200 {"ok":true}          (Railway health check)
/api/blogs.php, /api/auth.php  → proxied to API_PROXY_TARGET
/uploads/<image>               → proxied to API_PROXY_TARGET
/assets/<hashed>.js|.css       → dist/, cached 1 year immutable
/favicon.svg, /blogs/*, ...    → dist/, cached 1 hour
/about, /careers, /admin, ...  → dist/index.html (client-side router), no-cache
```

The proxy is mounted **before** the static handler, so the PHP sources that
`public/api/` contributes to a normal build can never be served as text. The
Docker build also deletes `dist/api` after building, as a second layer.

## Notes & gotchas

- **The API stays on cPanel.** Moving blogs/careers/admin onto Railway would
  mean porting `public/api/*.php` to Node and standing up a MySQL service —
  a separate piece of work. Until then Railway must be able to reach
  `API_PROXY_TARGET` over the public internet.
- **CORS is not involved.** The browser only ever talks to the Railway origin;
  the server does the cross-origin hop, so admin login and uploads keep working.
- **Uploads still land on the cPanel host** (`upload.php` writes to
  `public_html/uploads`), which is why `/uploads` is proxied too.
- **Puppeteer never downloads Chromium in the image**
  (`PUPPETEER_SKIP_DOWNLOAD=1`); the scraping scripts under `scripts/` are
  local-only tools.
- `vercel.json` is left in place and is ignored by Railway.
