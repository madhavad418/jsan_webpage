/**
 * Production server for the JSAN website on Railway.
 *
 * Serves the Vite build (dist/) as a single-page app and proxies the
 * dynamic parts of the site to the PHP/MySQL backend that still lives on
 * the cPanel host (blogs, jobs, admin auth, image uploads).
 *
 * Env vars (all optional — see .env.example):
 *   PORT               port to listen on (Railway injects this)
 *   HOST               bind address, default 0.0.0.0
 *   API_PROXY_TARGET   origin of the PHP API, default https://www.jsanconsulting.com
 *   API_PROXY_ENABLED  set to "false" to serve the static site only
 */
import express from 'express'
import compression from 'compression'
import { createProxyMiddleware } from 'http-proxy-middleware'
import { existsSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import path from 'node:path'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const distDir = path.join(__dirname, 'dist')
const indexHtml = path.join(distDir, 'index.html')

const PORT = Number(process.env.PORT || 8080)
const HOST = process.env.HOST || '0.0.0.0'
const API_TARGET = process.env.API_PROXY_TARGET || 'https://www.jsanconsulting.com'
const API_ENABLED = process.env.API_PROXY_ENABLED !== 'false'

if (!existsSync(indexHtml)) {
  console.error(`[server] dist/index.html not found at ${indexHtml}. Run "npm run build" first.`)
  process.exit(1)
}

const app = express()
app.disable('x-powered-by')
app.set('trust proxy', true)

app.use(compression())

// Health check — Railway pings this before routing traffic to a new deploy.
app.get(['/healthz', '/health'], (_req, res) => {
  res.status(200).json({ ok: true, uptime: process.uptime() })
})

/* ---------- dynamic backend ----------
 * /api      → auth.php, blogs.php, jobs.php, upload.php
 * /uploads  → images written by upload.php, which are stored on the PHP host
 * Mounted BEFORE the static handler so the PHP sources shipped in the build
 * can never be served as plain text.
 */
if (API_ENABLED) {
  const proxy = createProxyMiddleware({
    // Mounted at the root with a path filter: app.use('/api', ...) would strip
    // the /api prefix before the proxy sees it and hit the wrong upstream path.
    pathFilter: (pathname) => pathname.startsWith('/api/') || pathname.startsWith('/uploads/'),
    target: API_TARGET,
    changeOrigin: true,
    secure: true,
    xfwd: true,
    proxyTimeout: 30_000,
    timeout: 30_000,
    on: {
      error(err, _req, res) {
        console.error('[proxy]', err.message)
        if (res && !res.headersSent && typeof res.status === 'function') {
          res.status(502).json({ error: 'Upstream API unavailable' })
        }
      },
    },
  })
  app.use(proxy)
  console.log(`[server] proxying /api and /uploads → ${API_TARGET}`)
} else {
  app.use(['/api', '/uploads'], (_req, res) => res.status(503).json({ error: 'API proxy disabled' }))
}

/* ---------- static build ---------- */
app.use(
  express.static(distDir, {
    index: false,
    // Public asset folders (public/careers, public/blogs, ...) share names with
    // client-side routes — never 301 /careers to /careers/, let the SPA have it.
    redirect: false,
    etag: true,
    maxAge: '1h',
    setHeaders(res, filePath) {
      // Vite fingerprints everything under /assets, so it is safe to cache forever.
      if (filePath.includes(`${path.sep}assets${path.sep}`)) {
        res.setHeader('Cache-Control', 'public, max-age=31536000, immutable')
      } else if (filePath.endsWith('.html')) {
        res.setHeader('Cache-Control', 'no-cache')
      }
    },
  }),
)

/* ---------- SPA fallback ---------- */
app.use((req, res, next) => {
  if (req.method !== 'GET' && req.method !== 'HEAD') return next()
  // A missing file with an extension is a real 404, not a client-side route.
  if (path.extname(req.path)) return next()
  res.setHeader('Cache-Control', 'no-cache')
  res.sendFile(indexHtml)
})

app.use((_req, res) => res.status(404).send('Not found'))

const server = app.listen(PORT, HOST, () => {
  console.log(`[server] JSAN website listening on http://${HOST}:${PORT}`)
})

for (const sig of ['SIGTERM', 'SIGINT']) {
  process.on(sig, () => {
    console.log(`[server] ${sig} received, shutting down`)
    server.close(() => process.exit(0))
    setTimeout(() => process.exit(0), 10_000).unref()
  })
}
