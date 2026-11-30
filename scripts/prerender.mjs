/* Pré-render: gera um HTML completo por rota a partir do build.

   Roda depois de `vite build` (cliente) e `vite build --ssr` (servidor):
     1. lê dist/index.html (template com os assets do cliente);
     2. renderiza cada rota de src/seo/meta.js → rotasDoSite();
     3. grava dist/<rota>/index.html, dist/404.html, dist/sitemap.xml e
        dist/blog/rss.xml;
     4. apaga o bundle de servidor (dist-ssr). */

import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const raiz = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const dist = path.join(raiz, 'dist')
const distSsr = path.join(raiz, 'dist-ssr')

const { render, rotasDoSite, postsPublicados, SITE } = await import(
  pathToFileURL(path.join(distSsr, 'entry-server.js')).href
)

const SITE_URL = SITE.url
const template = fs.readFileSync(path.join(dist, 'index.html'), 'utf8')

if (!template.includes('<!--app-head-->') || !template.includes('<!--app-html-->')) {
  throw new Error('Template sem os marcadores <!--app-head--> / <!--app-html-->.')
}

function montar(url) {
  const { html, head, status } = render(url)
  const pagina = template.replace('<!--app-head-->', head).replace('<!--app-html-->', html)
  return { pagina, status }
}

function arquivoDaRota(caminho) {
  const limpo = caminho.replace(/^\/+|\/+$/g, '')
  return limpo ? path.join(dist, limpo, 'index.html') : path.join(dist, 'index.html')
}

function gravar(arquivo, conteudo) {
  fs.mkdirSync(path.dirname(arquivo), { recursive: true })
  fs.writeFileSync(arquivo, conteudo)
}

const escXml = (s) =>
  String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')

const rotas = rotasDoSite()
const erros = []

for (const rota of rotas) {
  const { pagina, status } = montar(rota.caminho)
  if (status !== 200) erros.push(`${rota.caminho} renderizou com status ${status}`)
  gravar(arquivoDaRota(rota.caminho), pagina)
  console.log(`  ✓ ${rota.caminho}${rota.sitemap ? '' : '  (fora do sitemap)'}`)
}

// 404 — a Vercel serve dist/404.html com status 404 para caminhos inexistentes.
{
  const { pagina, status } = montar('/__pagina-inexistente__')
  if (status !== 404) erros.push(`404 renderizou com status ${status}`)
  gravar(path.join(dist, '404.html'), pagina)
  console.log('  ✓ 404.html')
}

// sitemap.xml — só rotas indexáveis.
{
  const urls = rotas
    .filter((r) => r.sitemap)
    .map((r) => {
      const lastmod = r.lastmod ? `\n    <lastmod>${escXml(r.lastmod)}</lastmod>` : ''
      return `  <url>\n    <loc>${escXml(SITE_URL + r.caminho)}</loc>${lastmod}\n  </url>`
    })
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join('\n')}\n</urlset>\n`
  gravar(path.join(dist, 'sitemap.xml'), xml)
  console.log(`  ✓ sitemap.xml (${urls.length} URLs)`)
}

// RSS do blog — só artigos publicados.
{
  const posts = postsPublicados()
  const itens = posts.map((p) => {
    const data = p.data ? new Date(`${p.data}T12:00:00-03:00`).toUTCString() : ''
    return [
      '    <item>',
      `      <title>${escXml(p.titulo)}</title>`,
      `      <link>${escXml(SITE_URL + p.caminho)}</link>`,
      `      <guid isPermaLink="true">${escXml(SITE_URL + p.caminho)}</guid>`,
      `      <description>${escXml(p.descricao)}</description>`,
      p.categoriaNome ? `      <category>${escXml(p.categoriaNome)}</category>` : null,
      data ? `      <pubDate>${data}</pubDate>` : null,
      '    </item>',
    ]
      .filter(Boolean)
      .join('\n')
  })
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>Blog Integrade Consulting</title>
    <link>${SITE_URL}/blog/</link>
    <atom:link href="${SITE_URL}/blog/rss.xml" rel="self" type="application/rss+xml" />
    <description>Inventário patrimonial, controle patrimonial, avaliações e normas contábeis.</description>
    <language>pt-BR</language>
${itens.join('\n')}
  </channel>
</rss>
`
  gravar(path.join(dist, 'blog', 'rss.xml'), xml)
  console.log(`  ✓ blog/rss.xml (${posts.length} artigos)`)
}

fs.rmSync(distSsr, { recursive: true, force: true })

if (erros.length) {
  console.error('\nPré-render com erros:\n' + erros.map((e) => `  ✗ ${e}`).join('\n'))
  process.exit(1)
}
console.log(`\nPré-render concluído: ${rotas.length} rotas + 404.`)
