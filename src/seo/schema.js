import { SITE, urlAbsoluta } from '../site.config.js'
import { EMPRESA } from '../data/empresa.js'
import { redesAtivas } from '../data/redes.js'

/* Dados estruturados (schema.org, JSON-LD). Só fatos que já estão no site. */

export const ID_ORGANIZACAO = `${SITE.url}/#organizacao`

export function schemaOrganizacao() {
  const sameAs = redesAtivas().map((r) => r.url)
  return {
    '@context': 'https://schema.org',
    '@type': 'ProfessionalService',
    '@id': ID_ORGANIZACAO,
    name: SITE.nome,
    legalName: EMPRESA.razaoSocial,
    url: urlAbsoluta('/'),
    logo: urlAbsoluta(SITE.logo),
    image: urlAbsoluta(SITE.imagemPadrao),
    description:
      'Inventário patrimonial, controle patrimonial e avaliações de bens móveis e imóveis, com laudos aderentes a CPC 27, CPC 01, ICPC 10, NBC TSP 07, MCASP, Lei 4.320/64 e ABNT NBR 14653.',
    telephone: EMPRESA.telefoneInternacional,
    email: EMPRESA.email,
    taxID: EMPRESA.cnpj,
    foundingDate: String(EMPRESA.fundacao),
    address: {
      '@type': 'PostalAddress',
      streetAddress: EMPRESA.endereco.logradouro,
      addressLocality: EMPRESA.endereco.cidade,
      addressRegion: EMPRESA.endereco.uf,
      postalCode: EMPRESA.endereco.cep,
      addressCountry: EMPRESA.endereco.pais,
    },
    areaServed: { '@type': 'Country', name: 'Brasil' },
    knowsAbout: [
      'Inventário patrimonial',
      'Controle patrimonial',
      'Avaliação de bens móveis e imóveis',
      'CPC 27',
      'CPC 01',
      'ICPC 10',
      'NBC TSP 07',
      'MCASP',
      'Lei 4.320/64',
      'ABNT NBR 14653',
    ],
    parentOrganization: {
      '@type': 'Organization',
      name: SITE.marcaMae.nome,
      url: SITE.marcaMae.url,
    },
    ...(sameAs.length ? { sameAs } : {}),
  }
}

/* itens: [{ nome, caminho }] — do início até a página atual. */
export function schemaBreadcrumb(itens) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: itens.map((it, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: it.nome,
      item: urlAbsoluta(it.caminho),
    })),
  }
}

/* faq: [{ q, a }] */
export function schemaFaq(faq) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faq.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  }
}

export function schemaArtigo(post, autor) {
  const temAutor = autor && autor.nome && autor.tipo === 'pessoa'
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: post.titulo,
    description: post.descricao,
    inLanguage: SITE.idioma,
    datePublished: post.data,
    dateModified: post.atualizacao || post.data,
    articleSection: post.categoriaNome || undefined,
    keywords: post.buscaPrincipal || undefined,
    mainEntityOfPage: { '@type': 'WebPage', '@id': urlAbsoluta(post.caminho) },
    image: urlAbsoluta(SITE.imagemPadrao),
    author: temAutor
      ? {
          '@type': 'Person',
          name: autor.nome,
          ...(autor.cargo ? { jobTitle: autor.cargo } : {}),
          ...(autor.foto ? { image: urlAbsoluta(autor.foto) } : {}),
        }
      : { '@type': 'Organization', '@id': ID_ORGANIZACAO, name: SITE.nome },
    publisher: {
      '@type': 'Organization',
      '@id': ID_ORGANIZACAO,
      name: SITE.nome,
      logo: { '@type': 'ImageObject', url: urlAbsoluta(SITE.logo) },
    },
  }
}
