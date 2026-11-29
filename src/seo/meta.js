import { SITE, urlAbsoluta } from '../site.config.js'
import { postPorSlug, todosOsPosts } from '../blog/posts.js'
import { autorPorId } from '../blog/autores.js'
import { LANDINGS, landingPorCaminho } from '../landing/paginas.js'
import { FAQ_CALCULADORA } from '../data/calculadora.js'
import { schemaArtigo, schemaBreadcrumb, schemaFaq, schemaOrganizacao } from './schema.js'

/* Registro central de SEO: title, description, canonical, Open Graph e JSON-LD
   de cada rota. Usado pelo pré-render (HTML estático) e pelo navegador (troca
   de página sem recarregar). Para criar uma página nova, registre-a aqui. */

export const PAGINAS = {
  '/': {
    nome: 'Início',
    titulo: 'Controle Patrimonial e Avaliações | Integrade Consulting',
    descricao:
      'Inventário patrimonial, controle patrimonial e avaliações de bens móveis e imóveis com a Integrade Consulting, desde 2010. Laudos aderentes a CPC 27, NBC TSP e MCASP.',
  },
  '/servicos': {
    nome: 'Serviços',
    titulo: 'Serviços de Controle Patrimonial | Integrade Consulting',
    descricao:
      'Inventário físico, conciliação contábil, saneamento da base e avaliação de bens: como a Integrade Consulting conduz o trabalho, do levantamento em campo à base saneada.',
  },
  '/solucoes': {
    nome: 'Soluções',
    titulo: 'Controle Patrimonial e Avaliações | Soluções Integrade Consulting',
    descricao:
      'Plaquetas, equipamentos, inventário, avaliações, o sistema Integrade One e outsourcing de gestão patrimonial com um único fornecedor.',
  },
  '/tecnologias': {
    nome: 'Identificação de ativos',
    titulo: 'Identificação de Ativos — RFID, QR-Code e Código de Barras | Integrade Consulting',
    descricao:
      'Identificação de ativos com RFID, QR-Code e código de barras: plaquetas, etiquetas e equipamentos de coleta para o inventário e o controle patrimonial.',
  },
  '/clientes': {
    nome: 'Clientes',
    titulo: 'Clientes | Integrade Consulting',
    descricao:
      'Organizações de energia e nuclear, portos, saneamento, saúde, educação, indústria e setor público que confiaram na Integrade Consulting.',
  },
  '/sobre': {
    nome: 'Sobre',
    titulo: 'Sobre a Integrade Consulting | Controle Patrimonial',
    descricao:
      'A Integrade Consulting atua desde 2010 em controle patrimonial, inventário e avaliações de bens móveis e imóveis. Uma empresa Integrade.',
  },
  '/contato': {
    nome: 'Contato',
    titulo: 'Fale com um especialista | Integrade Consulting',
    descricao:
      'Fale com um especialista em inventário, controle patrimonial e avaliações: telefone, WhatsApp, e-mail e formulário de contato da Integrade Consulting.',
    whatsapp: 'Olá! Quero falar com um especialista da Integrade.',
  },
  '/privacidade': {
    nome: 'Política de privacidade',
    titulo: 'Política de Privacidade | Integrade Consulting',
    descricao: 'Como a Integrade Consulting trata os dados pessoais recebidos pelo site.',
  },
  '/calculadora-depreciacao': {
    nome: 'Calculadora de depreciação',
    titulo: 'Calculadora de depreciação grátis | Integrade Consulting',
    descricao:
      'Calcule grátis a depreciação mensal, a acumulada e o valor contábil líquido de um bem pelo método linear, com as taxas fiscais de referência. Sem cadastro.',
    whatsapp: 'Olá! Usei a calculadora de depreciação e quero falar sobre o controle do meu patrimônio.',
    faq: FAQ_CALCULADORA,
  },
}

export const BLOG = {
  caminho: '/blog/',
  nome: 'Blog',
  titulo: 'Blog sobre inventário, controle patrimonial e avaliações | Integrade Consulting',
  descricao:
    'Artigos sobre inventário patrimonial, controle patrimonial, avaliação de bens e normas contábeis (CPC 27, NBC TSP, MCASP) e o setor público.',
}

/* Mensagens do botão flutuante de WhatsApp por página (o comercial sabe de
   onde veio o contato). */
const WHATSAPP_EXTRA = {
  '/solucoes': 'Olá! Vi as soluções no site da Integrade, incluindo o Integrade One, e quero um orçamento.',
  '/tecnologias': 'Olá! Quero conhecer as soluções de identificação de ativos (RFID, QR-Code e código de barras).',
}
export const WHATSAPP_PADRAO = 'Olá! Vim pelo site da Integrade e gostaria de falar sobre controle patrimonial.'

/* "/solucoes/" → "/solucoes"; mantém "/" na raiz. */
export function normalizar(pathname = '/') {
  const p = String(pathname || '/').split(/[?#]/)[0] || '/'
  return p.length > 1 ? p.replace(/\/+$/, '') : '/'
}

function base({ titulo, descricao, caminho, tipo = 'website', robots, jsonLd = [], rss = false, imagem }) {
  return {
    titulo,
    descricao,
    canonical: urlAbsoluta(caminho),
    tipo,
    robots: robots || 'index, follow',
    imagem: urlAbsoluta(imagem || SITE.imagemPadrao),
    jsonLd,
    rss,
    status: 200,
  }
}

/* Descobre o que existe em um caminho. */
export function resolverRota(pathname) {
  const p = normalizar(pathname)

  if (PAGINAS[p]) return { tipo: 'pagina', caminho: p, pagina: PAGINAS[p] }
  if (p === '/blog') return { tipo: 'blog', caminho: BLOG.caminho }

  const mPost = p.match(/^\/blog\/([^/]+)$/)
  if (mPost) {
    const post = postPorSlug(mPost[1])
    if (post) return { tipo: 'post', caminho: post.caminho, post }
  }

  const landing = landingPorCaminho(p)
  if (landing) return { tipo: 'landing', caminho: landing.caminho, landing }

  return { tipo: '404', caminho: p }
}

export function headPara(pathname) {
  const rota = resolverRota(pathname)

  if (rota.tipo === 'pagina') {
    const { pagina, caminho } = rota
    const jsonLd = []
    if (caminho === '/') jsonLd.push(schemaOrganizacao())
    else
      jsonLd.push(
        schemaBreadcrumb([
          { nome: PAGINAS['/'].nome, caminho: '/' },
          { nome: pagina.nome, caminho },
        ]),
      )
    if (pagina.faq) jsonLd.push(schemaFaq(pagina.faq))
    return base({ titulo: pagina.titulo, descricao: pagina.descricao, caminho, jsonLd })
  }

  if (rota.tipo === 'blog') {
    return base({
      titulo: BLOG.titulo,
      descricao: BLOG.descricao,
      caminho: BLOG.caminho,
      rss: true,
      jsonLd: [
        schemaBreadcrumb([
          { nome: PAGINAS['/'].nome, caminho: '/' },
          { nome: BLOG.nome, caminho: BLOG.caminho },
        ]),
      ],
    })
  }

  if (rota.tipo === 'post') {
    const { post } = rota
    /* <title> curto: o Google corta por volta de 60 caracteres. A marca só
       entra quando cabe. */
    const curto = post.tituloSeo || post.titulo
    const comMarca = `${curto} | Integrade Consulting`
    return base({
      titulo: comMarca.length <= 65 ? comMarca : curto,
      descricao: post.descricao,
      caminho: post.caminho,
      tipo: 'article',
      rss: true,
      robots: post.rascunho ? 'noindex, nofollow' : undefined,
      jsonLd: [
        schemaArtigo(post, autorPorId(post.autor)),
        schemaBreadcrumb([
          { nome: PAGINAS['/'].nome, caminho: '/' },
          { nome: BLOG.nome, caminho: BLOG.caminho },
          { nome: post.titulo, caminho: post.caminho },
        ]),
      ],
    })
  }

  if (rota.tipo === 'landing') {
    const { landing } = rota
    return base({
      titulo: landing.seo.titulo,
      descricao: landing.seo.descricao,
      caminho: landing.caminho,
      robots: landing.revisar ? 'noindex, nofollow' : undefined,
      jsonLd: [
        schemaBreadcrumb([
          { nome: PAGINAS['/'].nome, caminho: '/' },
          { nome: landing.dor.kicker.split(' · ').pop(), caminho: landing.caminho },
        ]),
        schemaFaq(landing.faq),
      ],
    })
  }

  return {
    ...base({
      titulo: 'Página não encontrada | Integrade Consulting',
      descricao: 'A página procurada não existe ou mudou de endereço.',
      caminho: '/',
      robots: 'noindex, follow',
    }),
    canonical: null,
    status: 404,
  }
}

export function mensagemWhatsApp(pathname) {
  const rota = resolverRota(pathname)
  if (rota.tipo === 'pagina') return rota.pagina.whatsapp || WHATSAPP_EXTRA[rota.caminho] || WHATSAPP_PADRAO
  if (rota.tipo === 'landing') return rota.landing.whatsapp
  return null // post: decidido pela categoria (ver BlogPost / WhatsAppButton)
}

/* Todas as páginas que o build gera, com a indicação de sitemap. */
export function rotasDoSite() {
  const rotas = Object.keys(PAGINAS).map((caminho) => ({ caminho, sitemap: true }))
  rotas.push({ caminho: BLOG.caminho, sitemap: true })
  todosOsPosts().forEach((p) =>
    rotas.push({ caminho: p.caminho, sitemap: !p.rascunho, lastmod: p.atualizacao || p.data }),
  )
  LANDINGS.forEach((l) => rotas.push({ caminho: l.caminho, sitemap: !l.revisar }))
  return rotas
}

/* HTML do <head> para o pré-render. */
const esc = (s) =>
  String(s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')

export function jsonLdSeguro(obj) {
  return JSON.stringify(obj).replace(/</g, '\\u003c')
}

export function headHtml(head) {
  const linhas = [
    `<title>${esc(head.titulo)}</title>`,
    `<meta name="description" content="${esc(head.descricao)}" />`,
    `<meta name="robots" content="${esc(head.robots)}" />`,
  ]
  if (head.canonical) linhas.push(`<link rel="canonical" href="${esc(head.canonical)}" />`)
  if (SITE.googleSiteVerification)
    linhas.push(`<meta name="google-site-verification" content="${esc(SITE.googleSiteVerification)}" />`)
  if (head.rss)
    linhas.push(
      `<link rel="alternate" type="application/rss+xml" title="Blog Integrade Consulting" href="${esc(urlAbsoluta('/blog/rss.xml'))}" />`,
    )
  linhas.push(
    `<meta property="og:type" content="${esc(head.tipo)}" />`,
    `<meta property="og:site_name" content="${esc(SITE.nome)}" />`,
    `<meta property="og:locale" content="${esc(SITE.locale)}" />`,
    `<meta property="og:title" content="${esc(head.titulo)}" />`,
    `<meta property="og:description" content="${esc(head.descricao)}" />`,
    `<meta property="og:image" content="${esc(head.imagem)}" />`,
    `<meta property="og:image:alt" content="${esc(SITE.nome)}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${esc(head.titulo)}" />`,
    `<meta name="twitter:description" content="${esc(head.descricao)}" />`,
    `<meta name="twitter:image" content="${esc(head.imagem)}" />`,
  )
  if (head.canonical) linhas.push(`<meta property="og:url" content="${esc(head.canonical)}" />`)
  head.jsonLd.forEach((obj) =>
    linhas.push(`<script type="application/ld+json" data-seo="1">${jsonLdSeguro(obj)}</script>`),
  )
  return linhas.join('\n    ')
}
