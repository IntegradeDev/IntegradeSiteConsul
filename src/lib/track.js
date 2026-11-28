/* Medição de eventos — pronto para uso, SEM ferramenta instalada.

   Eventos disparados pelo site:
     clique_whatsapp   — qualquer link wa.me / api.whatsapp.com
     clique_telefone   — qualquer link tel:
     clique_email      — qualquer link mailto:
     envio_formulario  — envio dos formulários (Contato, Home, landing pages)
     uso_calculadora   — primeira interação com a calculadora de depreciação

   `track()` repassa o evento para a ferramenta que estiver carregada na
   página (GA4/gtag, Google Tag Manager/dataLayer, Plausible ou Vercel
   Analytics). Enquanto nenhuma estiver instalada, o evento só é emitido como
   CustomEvent 'integrade:track' (e logado no console em desenvolvimento).
   Instalar a ferramenta = adicionar o script dela; nada aqui precisa mudar. */

export function track(evento, dados = {}) {
  if (typeof window === 'undefined') return
  const payload = { ...dados, pagina: window.location.pathname }

  try {
    if (typeof window.gtag === 'function') window.gtag('event', evento, payload)
    else if (Array.isArray(window.dataLayer)) window.dataLayer.push({ event: evento, ...payload })
    if (typeof window.plausible === 'function') window.plausible(evento, { props: payload })
    if (typeof window.va === 'function') window.va('event', { name: evento, data: payload })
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
