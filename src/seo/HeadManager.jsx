import { useEffect, useRef } from 'react'
import { useLocation } from 'react-router-dom'
import { SITE } from '../site.config.js'
import { headPara, jsonLdSeguro } from './meta.js'

/* Atualiza o <head> quando a navegação acontece sem recarregar a página.
   No primeiro carregamento o HTML pré-renderizado já traz o <head> certo. */

function setMeta(attr, chave, valor) {
  let el = document.head.querySelector(`meta[${attr}="${chave}"]`)
  if (valor == null) {
    if (el) el.remove()
    return
  }
  if (!el) {
    el = document.createElement('meta')
    el.setAttribute(attr, chave)
    document.head.appendChild(el)
  }
  el.setAttribute('content', valor)
}

function setLink(rel, href, extra = {}) {
  let el = document.head.querySelector(`link[rel="${rel}"]`)
  if (!href) {
    if (el) el.remove()
    return
  }
  if (!el) {
    el = document.createElement('link')
    el.setAttribute('rel', rel)
    document.head.appendChild(el)
  }
  el.setAttribute('href', href)
  Object.entries(extra).forEach(([k, v]) => el.setAttribute(k, v))
}

export function aplicarHead(head) {
  document.title = head.titulo
  setMeta('name', 'description', head.descricao)
  setMeta('name', 'robots', head.robots)
  setLink('canonical', head.canonical)
  setLink('alternate', head.rss ? `${SITE.url}/blog/rss.xml` : null, {
    type: 'application/rss+xml',
    title: 'Blog Integrade Consulting',
  })
  setMeta('property', 'og:type', head.tipo)
  setMeta('property', 'og:title', head.titulo)
  setMeta('property', 'og:description', head.descricao)
  setMeta('property', 'og:image', head.imagem)
  setMeta('property', 'og:url', head.canonical)
  setMeta('name', 'twitter:title', head.titulo)
  setMeta('name', 'twitter:description', head.descricao)
  setMeta('name', 'twitter:image', head.imagem)

  document.head.querySelectorAll('script[data-seo]').forEach((s) => s.remove())
  head.jsonLd.forEach((obj) => {
    const s = document.createElement('script')
    s.type = 'application/ld+json'
    s.setAttribute('data-seo', '1')
    s.textContent = jsonLdSeguro(obj)
    document.head.appendChild(s)
  })
}

export default function HeadManager() {
  const { pathname, hash } = useLocation()
  const primeiro = useRef(true)

  useEffect(() => {
    if (primeiro.current) {
      primeiro.current = false
      // Em desenvolvimento não há pré-render: o <head> é montado aqui.
      if (!document.head.querySelector('script[data-seo]') || import.meta.env.DEV) aplicarHead(headPara(pathname))
      return
    }
    aplicarHead(headPara(pathname))
    if (!hash) window.scrollTo(0, 0)
  }, [pathname, hash])

  return null
}
