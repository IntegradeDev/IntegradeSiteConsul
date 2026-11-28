import { track as trackVercel } from '@vercel/analytics'

/* Medição de eventos — Vercel Web Analytics.

   Pageviews: componente <Analytics /> em src/App.jsx (automático, inclusive
   na navegação sem recarregar a página).

   Eventos personalizados disparados pelo site:
     clique_whatsapp   — qualquer link wa.me / api.whatsapp.com
     clique_telefone   — qualquer link tel:
     clique_email      — qualquer link mailto:
     envio_formulario  — envio dos formulários (Contato, Home, landing pages)
     uso_calculadora   — primeira interação com a calculadora de depreciação

   Atenção: na Vercel, eventos personalizados só são registrados nos planos
   Pro e Enterprise; no plano Hobby só os pageviews aparecem.

   Todo evento também é emitido como CustomEvent 'integrade:track' (útil para
   testes ou para ligar outra ferramenta no futuro) e logado no console em
   desenvolvimento. */

/* A Vercel aceita só valores simples (texto, número, booleano, nulo). */
function simplificar(dados) {
  const saida = {}
  Object.entries(dados).forEach(([k, v]) => {
    if (v == null || typeof v === 'number' || typeof v === 'boolean') saida[k] = v ?? null
    else saida[k] = String(v).slice(0, 255)
  })
  return saida
}

export function track(evento, dados = {}) {
  if (typeof window === 'undefined') return
  const payload = simplificar({ ...dados, pagina: window.location.pathname })

  try {
    trackVercel(evento, payload)
  } catch (e) {
    /* medição nunca pode quebrar a navegação */
  }

  try {
    window.dispatchEvent(new CustomEvent('integrade:track', { detail: { evento, ...payload } }))
  } catch (e) {
    /* navegadores antigos */
  }

  if (import.meta.env && import.meta.env.DEV) console.info('[track]', evento, payload)
}

function eventoDoLink(href) {
  if (!href) return null
  if (/^https?:\/\/(wa\.me|api\.whatsapp\.com)\//i.test(href)) return 'clique_whatsapp'
  if (/^tel:/i.test(href)) return 'clique_telefone'
  if (/^mailto:/i.test(href)) return 'clique_email'
  return null
}

/* Um único ouvinte para o documento todo: cobre os links de WhatsApp,
   telefone e e-mail de todas as páginas, sem tocar em cada componente. */
export function instalarMedicaoDeCliques() {
  if (typeof document === 'undefined') return
  document.addEventListener(
    'click',
    (e) => {
      const a = e.target && e.target.closest ? e.target.closest('a[href]') : null
      if (!a) return
      const evento = eventoDoLink(a.getAttribute('href'))
      if (!evento) return
      track(evento, {
        origem: a.getAttribute('data-origem') || a.getAttribute('aria-label') || a.textContent.trim().slice(0, 60),
      })
    },
    { capture: true },
  )
}
