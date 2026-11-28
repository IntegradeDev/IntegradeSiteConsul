/* Servidor estático local para conferir o build como a Vercel o serve:
   arquivo exato → pasta/index.html → caminho.html → 404.html (status 404).
   Sem "fallback" de SPA: rota inexistente responde 404 de verdade.

   Uso: npm run build && npm run preview   (porta 4173 ou PORT=xxxx) */

import http from 'node:http'
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const dist = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', 'dist')
const porta = Number(process.env.PORT) || 4173

const TIPOS = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.xml': 'application/xml; charset=utf-8',
  '.txt': 'text/plain; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.svg': 'image/svg+xml',
  '.webp': 'image/webp',
  '.ico': 'image/x-icon',
}

function arquivo(p) {
  try {
    return fs.statSync(p).isFile() ? p : null
  } catch {
    return null
  }
}

function resolver(urlPath) {
  let rel
  try {
    rel = decodeURIComponent(urlPath.split('?')[0])
  } catch {
    return null
  }
  const alvo = path.normalize(path.join(dist, rel))
  if (!alvo.startsWith(dist)) return null
  return arquivo(alvo) || arquivo(path.join(alvo, 'index.html')) || arquivo(`${alvo.replace(/[\\/]+$/, '')}.html`)
}

http
  .createServer((req, res) => {
    const encontrado = resolver(req.url)
    const status = encontrado ? 200 : 404
    const caminho = encontrado || path.join(dist, '404.html')
    res.writeHead(status, { 'Content-Type': TIPOS[path.extname(caminho)] || 'application/octet-stream' })
    fs.createReadStream(caminho).pipe(res)
  })
  .listen(porta, () => console.log(`dist servido em http://localhost:${porta}`))
