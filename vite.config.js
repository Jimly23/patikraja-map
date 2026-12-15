import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'vite'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const ROOT_MAPS_DIR = path.resolve(__dirname, 'maps')

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.mjs': 'application/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.geojson': 'application/geo+json; charset=utf-8',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.gif': 'image/gif',
  '.svg': 'image/svg+xml',
  '.webp': 'image/webp',
  '.woff': 'font/woff',
  '.woff2': 'font/woff2',
  '.ttf': 'font/ttf',
  '.eot': 'application/vnd.ms-fontobject',
  '.txt': 'text/plain; charset=utf-8',
}

function createMapsMiddleware() {
  return (req, res, next) => {
    const rawUrl = req.url || ''
    const urlPath = decodeURIComponent(rawUrl.split('?')[0])
    if (!urlPath.startsWith('/maps/')) {
      next()
      return
    }

    const relativePath = urlPath.replace(/^\/maps\//, '')
    const resolvedPath = path.resolve(ROOT_MAPS_DIR, relativePath)

    // Prevent directory traversal outside maps/
    if (!resolvedPath.startsWith(ROOT_MAPS_DIR)) {
      res.statusCode = 403
      res.end('Forbidden')
      return
    }

    let targetFile = resolvedPath
    if (fs.existsSync(targetFile) && fs.statSync(targetFile).isDirectory()) {
      targetFile = path.join(targetFile, 'index.html')
    }

    if (fs.existsSync(targetFile) && fs.statSync(targetFile).isFile()) {
      const ext = path.extname(targetFile).toLowerCase()
      res.setHeader('Content-Type', MIME_TYPES[ext] || 'application/octet-stream')
      res.setHeader('Cache-Control', 'no-store')
      fs.createReadStream(targetFile).pipe(res)
      return
    }

    next()
  }
}

function serveRootMapsPlugin() {
  return {
    name: 'serve-root-maps',
    configureServer(server) {
      server.middlewares.use(createMapsMiddleware())
    },
    configurePreviewServer(server) {
      server.middlewares.use(createMapsMiddleware())
    },
    writeBundle(options) {
      if (!fs.existsSync(ROOT_MAPS_DIR)) return
      const outDir = options.dir || path.resolve(__dirname, 'dist')
      const destMapsDir = path.join(outDir, 'maps')
      fs.cpSync(ROOT_MAPS_DIR, destMapsDir, { recursive: true })
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss(), serveRootMapsPlugin()],
})
