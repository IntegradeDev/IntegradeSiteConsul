import { marked } from 'marked'
import { lerFrontMatter } from './frontMatter.js'
import { categoriaPorId } from './categorias.js'
import { AUTOR_PADRAO } from './autores.js'

/* Artigos do blog: um arquivo Markdown por artigo em src/content/blog/.
   O nome do arquivo (sem .md) é o slug da URL: /blog/<slug>/.

   Front matter esperado:
     titulo, titulo_seo (opcional: versão curta para o <title>, até ~60
     caracteres), descricao (até ~155 caracteres), data (AAAA-MM-DD), atualizacao (AAAA-MM-DD),
     categoria (id de categorias.js), autor (id de autores.js),
     busca_principal (termo de busca principal), rascunho (true/false)

   Rascunhos: a página é gerada (para revisão) com noindex, mas fica fora da
   listagem do blog, do sitemap e do RSS. */

const arquivos = import.meta.glob('../content/blog/*.md', { query: '?raw', import: 'default', eager: true })

function slugDoArquivo(caminho) {
  return caminho.split('/').pop().replace(/\.md$/, '')
}

const TODOS = Object.entries(arquivos)
  .map(([caminho, texto]) => {
    const { dados, corpo } = lerFrontMatter(texto)
    const slug = slugDoArquivo(caminho)
    return {
      slug,
      caminho: `/blog/${slug}/`,
      titulo: dados.titulo || slug,
      tituloSeo: dados.titulo_seo || '',
      descricao: dados.descricao || '',
      data: dados.data || '',
      atualizacao: dados.atualizacao || dados.data || '',
      categoria: dados.categoria || '',
      categoriaNome: categoriaPorId(dados.categoria)?.nome || '',
      autor: dados.autor || AUTOR_PADRAO,
      buscaPrincipal: dados.busca_principal || '',
      rascunho: dados.rascunho === true,
      html: marked.parse(corpo, { async: false }),
    }
  })
  .sort((a, b) => (b.data || '').localeCompare(a.data || ''))

/* Todos os artigos, inclusive rascunhos (para gerar as páginas). */
export function todosOsPosts() {
  return TODOS
}

/* Apenas publicados: listagem, sitemap, RSS e relacionados. */
export function postsPublicados() {
  return TODOS.filter((p) => !p.rascunho)
}

export function postPorSlug(slug) {
  return TODOS.find((p) => p.slug === slug) || null
}

/* Relacionados: mesma categoria primeiro, depois os mais recentes. */
export function postsRelacionados(post, limite = 3) {
  const outros = postsPublicados().filter((p) => p.slug !== post.slug)
  const mesma = outros.filter((p) => p.categoria === post.categoria)
  const resto = outros.filter((p) => p.categoria !== post.categoria)
  return [...mesma, ...resto].slice(0, limite)
}

export function formatarData(iso) {
  if (!iso) return ''
  const [a, m, d] = iso.split('-').map(Number)
  if (!a || !m || !d) return iso
  const meses = ['janeiro', 'fevereiro', 'março', 'abril', 'maio', 'junho', 'julho', 'agosto', 'setembro', 'outubro', 'novembro', 'dezembro']
  return `${d} de ${meses[m - 1]} de ${a}`
}
