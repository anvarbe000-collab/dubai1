import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { join } from 'node:path'
import { pathToFileURL } from 'node:url'

// kompyuterdagi admin paroli (.env.admin — git'ga tushmaydi)
try { process.loadEnvFile('.env.admin') } catch { /* fayl yo'q — admin yopiq */ }

/**
 * Kompyuterda admin ishlashi uchun: /api/<nom> so'rovlarini
 * netlify/functions/<nom>.mjs ga beradi (Vercel'dagi kabi Request → Response).
 * Ma'lumot .local-store papkasiga yoziladi; Vercel'da — Vercel Blob.
 */
function localFunctions() {
  const handle = async (req, res, next) => {
    const match = req.url?.match(/^\/api\/([\w-]+)/)
    if (!match) return next()
    process.env.LOCAL_STORE ||= join(process.cwd(), '.local-store')
    try {
      const file = pathToFileURL(join(process.cwd(), 'netlify/functions', `${match[1]}.mjs`)).href
      const { default: handler } = await import(`${file}?t=${Date.now()}`)
      const chunks = []
      for await (const chunk of req) chunks.push(chunk)
      const hasBody = !['GET', 'HEAD'].includes(req.method)
      const request = new Request(`http://localhost${req.url}`, {
        method: req.method,
        headers: req.headers,
        body: hasBody ? Buffer.concat(chunks) : undefined,
      })
      const response = await handler(request)
      res.statusCode = response.status
      response.headers.forEach((value, key) => res.setHeader(key, value))
      res.end(Buffer.from(await response.arrayBuffer()))
    } catch (error) {
      res.statusCode = error.code === 'ERR_MODULE_NOT_FOUND' ? 404 : 500
      res.end(JSON.stringify({ error: String(error.message || error) }))
    }
  }
  return {
    name: 'local-netlify-functions',
    configureServer(server) {
      server.middlewares.use(handle)
    },
    configurePreviewServer(server) {
      server.middlewares.use(handle)
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss(), localFunctions()],
  build: {
    // iPhone: Vite standart holda Safari 16.4+ uchun yig'adi, iOS 15 va erta iOS 16'da
    // ba'zi yangi sintaksis o'qilmay, sahifa oq bo'lib qolardi.
    // Shuning uchun sintaksisni Safari 14 (iOS 14+) darajasiga tushiramiz.
    target: ['es2020', 'safari14', 'ios14', 'chrome87', 'firefox78', 'edge88'],
  },
})
