import React, { useState } from 'react'
import { Link, Outlet } from 'react-router-dom'
import BrandLogo from '../components/BrandLogo.jsx'
import SafeBoundary from '../components/SafeBoundary.jsx'
import WhatsAppButton from '../components/WhatsAppButton.jsx'
import FaixaLogos from '../components/clientes/FaixaLogos.jsx'
import { EMPRESA, mailtoComercial, whatsappComercial } from '../data/empresa.js'
import { numerosDeProva } from '../data/prova.js'
import { SITE } from '../site.config.js'
import { track } from '../lib/track.js'

/* Modelo de landing page: sem o menu completo, focado em uma conversão.
   Ordem: dor → prova → como funciona → entregáveis → normas → FAQ → contato.
   O conteúdo de cada página fica em src/landing/paginas.js. */

const AZUL = '#0B3B66'
const AZUL_CLARO = '#12507F'
const BRONZE = '#B08968'
const focus = 'focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0B4F8F] focus-visible:ring-offset-2'

/* Cabeçalho e rodapé enxutos — sem a navegação do site. */
export function LandingLayout() {
  return (
    <div className="flex min-h-screen flex-col bg-white text-slate-900">
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:h-20 sm:px-6">
          <Link to="/" aria-label="Integrade Consulting — página inicial" className={`rounded ${focus}`}>
            <BrandLogo className="h-8 w-auto max-w-[180px] sm:h-9" />
          </Link>
          <a
            href={EMPRESA.telefoneHref}
            data-origem="landing-topo"
            className={`inline-flex items-center rounded-md border border-slate-200 px-3 py-2 text-sm font-semibold text-[#0B3B66] hover:bg-slate-50 ${focus}`}
          >
            {EMPRESA.telefone}
          </a>
        </div>
      </header>
      <main id="conteudo" className="flex-1">
        <SafeBoundary>
          <Outlet />
        </SafeBoundary>
      </main>
      <footer className="border-t border-slate-800 bg-[#0B1F33] text-slate-400">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 px-4 pb-24 pt-8 text-xs sm:px-6 md:flex-row md:items-center md:justify-between md:pb-8 md:pr-56">
          <span>
            © {new Date().getFullYear()} Integrade Consulting ·{' '}
            <a href={SITE.marcaMae.url} className="font-semibold hover:text-white">
              Uma empresa Integrade
            </a>
          </span>
          <span>
            {EMPRESA.razaoSocial} · CNPJ {EMPRESA.cnpj} ·{' '}
            <Link to="/privacidade" className="underline hover:text-white">
              Privacidade
            </Link>
          </span>
        </div>
      </footer>
      <WhatsAppButton />
    </div>
  )
}

function Revisar({ ativo }) {
  if (!ativo) return null
  return (
    <span className="ml-2 inline-flex rounded bg-amber-100 px-1.5 py-0.5 align-middle text-[10px] font-bold uppercase tracking-wider text-amber-800 ring-1 ring-amber-300">
      REVISAR
    </span>
  )
}

function Check() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0" style={{ color: AZUL_CLARO }}>
      <path d="m4.5 12.5 5 5 10-11" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

function Titulo({ children, revisar, id }) {
  return (
    <h2 id={id} className="text-2xl font-bold sm:text-3xl" style={{ color: AZUL }}>
      {children}
      <Revisar ativo={revisar} />
    </h2>
  )
}

const inputClass =
  'w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 placeholder-slate-400 outline-none transition focus:border-[#0B3B66] focus:ring-2 focus:ring-[#0B3B66]/20'

/* Formulário curto. Sem servidor de envio: abre o e-mail do visitante com a
   mensagem preenchida (mesmo comportamento do formulário de Contato). */
function FormularioCurto({ landing }) {
  const [form, setForm] = useState({ nome: '', organizacao: '', email: '', telefone: '', mensagem: '' })
  const [enviado, setEnviado] = useState(false)
  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }))

  const enviar = (e) => {
    e.preventDefault()
    const corpo = [
      `Nome: ${form.nome}`,
      `Organização: ${form.organizacao}`,
      `E-mail: ${form.email}`,
      `Telefone: ${form.telefone}`,
      `Página: ${landing.caminho}`,
      '',
      form.mensagem,
    ].join('\n')
    track('envio_formulario', { formulario: `landing${landing.caminho}` })
    window.location.href = `${mailtoComercial(`${landing.assuntoEmail} — ${form.organizacao || form.nome}`)}&body=${encodeURIComponent(corpo)}`
    setEnviado(true)
  }

  return (
    <form onSubmit={enviar} className="space-y-4" aria-label="Formulário de contato">
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="lp-nome" className="mb-1.5 block text-sm font-medium text-slate-700">Nome</label>
          <input id="lp-nome" required autoComplete="name" value={form.nome} onChange={set('nome')} className={inputClass} />
        </div>
        <div>
          <label htmlFor="lp-org" className="mb-1.5 block text-sm font-medium text-slate-700">Empresa ou órgão</label>
          <input id="lp-org" required autoComplete="organization" value={form.organizacao} onChange={set('organizacao')} className={inputClass} />
        </div>
        <div>
          <label htmlFor="lp-email" className="mb-1.5 block text-sm font-medium text-slate-700">E-mail</label>
          <input id="lp-email" type="email" required autoComplete="email" value={form.email} onChange={set('email')} className={inputClass} />
        </div>
        <div>
          <label htmlFor="lp-tel" className="mb-1.5 block text-sm font-medium text-slate-700">Telefone</label>
          <input id="lp-tel" type="tel" autoComplete="tel" value={form.telefone} onChange={set('telefone')} className={inputClass} />
        </div>
      </div>
      <div>
        <label htmlFor="lp-msg" className="mb-1.5 block text-sm font-medium text-slate-700">Conte rapidamente o cenário</label>
        <textarea id="lp-msg" rows={3} value={form.mensagem} onChange={set('mensagem')} className={inputClass} />
      </div>
      <button
        type="submit"
        className={`inline-flex w-full items-center justify-center rounded-lg bg-[#B08968] px-5 py-3 text-sm font-semibold text-white hover:bg-[#9a7556] sm:w-auto ${focus}`}
      >
        Enviar pelo e-mail
      </button>
      {enviado ? (
        <p role="status" className="text-sm text-slate-600">
          Abrimos o seu programa de e-mail com a mensagem pronta. Se nada abriu, escreva para{' '}
          <a href={`mailto:${EMPRESA.email}`} className="font-semibold underline">{EMPRESA.email}</a>.
        </p>
      ) : null}
      <p className="text-xs text-slate-500">
        Usamos seus dados apenas para responder a esta solicitação. Veja a{' '}
        <Link to="/privacidade" className="underline">política de privacidade</Link>.
      </p>
    </form>
  )
}

export default function LandingPage({ landing }) {
  const r = landing.revisar
  const whats = whatsappComercial(landing.whatsapp)
  const numeros = numerosDeProva()

  return (
    <div className="text-slate-900">
      {r ? (
        <div className="border-b border-amber-300 bg-amber-50 px-4 py-2 text-center text-sm font-semibold text-amber-800">
          REVISAR — textos provisórios. Página com noindex e fora do sitemap até a revisão (src/landing/paginas.js).
        </div>
      ) : null}

      {/* 1. DOR */}
      <section className="relative overflow-hidden text-white" style={{ background: `linear-gradient(135deg, ${AZUL} 0%, #082C4D 60%, #061F36 100%)` }}>
        <div className="relative mx-auto grid max-w-6xl gap-10 px-4 py-14 sm:px-6 sm:py-20 lg:grid-cols-5 lg:items-center">
          <div className="lg:col-span-3">
            <p className="text-xs font-semibold uppercase tracking-[0.2em]" style={{ color: BRONZE }}>
              {landing.dor.kicker}
            </p>
            <h1 className="mt-4 text-3xl font-bold leading-tight sm:text-4xl lg:text-[2.6rem]">
              {landing.dor.titulo}
              <Revisar ativo={r} />
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-200 sm:text-lg">{landing.dor.texto}</p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a
                href={whats}
                target="_blank"
                rel="noopener noreferrer"
                data-origem="landing-heroi"
                className={`inline-flex items-center justify-center rounded-lg bg-[#25D366] px-5 py-3 text-sm font-semibold text-white hover:bg-[#1ebe5b] ${focus}`}
              >
                Conversar pelo WhatsApp
              </a>
              <a
                href="#contato"
                className={`inline-flex items-center justify-center rounded-lg border border-white/30 px-5 py-3 text-sm font-semibold text-white hover:bg-white/10 ${focus}`}
              >
                Pedir proposta
              </a>
            </div>
          </div>
          <ul className="space-y-3 lg:col-span-2">
            {landing.dor.pontos.map((p) => (
              <li key={p} className="rounded-xl border border-white/15 bg-white/5 p-4 text-sm leading-relaxed text-slate-100">
                {p}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 2. PROVA */}
      <section aria-labelledby="lp-prova" className="border-b border-slate-100 bg-white py-12">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <h2 id="lp-prova" className="text-center text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">
            Organizações que confiaram na Integrade
          </h2>
          <dl className="mx-auto mt-8 grid max-w-4xl grid-cols-2 gap-6 sm:grid-cols-4">
            {numeros.map((n) => (
              <div key={n.rotulo} className="border-l-2 border-[#B08968] pl-4">
                <dd className="text-2xl font-semibold text-[#0B4F8F]">{n.valor}</dd>
                <dt className="mt-1 text-xs font-medium uppercase tracking-wider text-slate-500">{n.rotulo}</dt>
              </div>
            ))}
          </dl>
        </div>
        <div className="mt-10">
          <FaixaLogos />
        </div>
      </section>

      {/* 3. COMO FUNCIONA */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <Titulo revisar={r}>Como funciona</Titulo>
        <ol className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {landing.passos.map((p, i) => (
            <li key={p.t} className="rounded-2xl border border-slate-200 p-6">
              <span className="text-sm font-bold" style={{ color: BRONZE }}>{String(i + 1).padStart(2, '0')}</span>
              <h3 className="mt-2 text-lg font-bold text-slate-900">{p.t}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">{p.d}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* 4. ENTREGÁVEIS + 5. NORMAS */}
      <section className="border-y border-slate-200 bg-slate-50">
        <div className="mx-auto grid max-w-6xl gap-12 px-4 py-16 sm:px-6 lg:grid-cols-2">
          <div>
            <Titulo revisar={r}>O que você recebe</Titulo>
            <ul className="mt-6 space-y-3">
              {landing.entregaveis.map((e) => (
                <li key={e} className="flex gap-2.5 text-sm leading-relaxed text-slate-700">
                  <Check />
                  <span>{e}</span>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <Titulo revisar={r}>Normas atendidas</Titulo>
            <ul className="mt-6 grid gap-3 sm:grid-cols-2">
              {landing.normas.map((n) => (
                <li key={n.sigla} className="rounded-xl border border-slate-200 bg-white p-4">
                  <p className="text-sm font-bold" style={{ color: AZUL }}>{n.sigla}</p>
                  <p className="mt-1 text-sm text-slate-600">{n.nome}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* 6. FAQ (dados estruturados FAQPage em src/seo/meta.js) */}
      <section className="mx-auto max-w-3xl px-4 py-16 sm:px-6">
        <Titulo revisar={r}>Perguntas frequentes</Titulo>
        <div className="mt-6 divide-y divide-slate-200 rounded-2xl border border-slate-200">
          {landing.faq.map((f) => (
            <details key={f.q} className="group p-5">
              <summary className="cursor-pointer list-none text-base font-semibold text-slate-900 marker:hidden">
                {f.q}
              </summary>
              <p className="mt-3 text-sm leading-relaxed text-slate-600">{f.a}</p>
            </details>
          ))}
        </div>
      </section>

      {/* 7. CONTATO */}
      <section id="contato" className="scroll-mt-6 px-4 pb-20 sm:px-6">
        <div className="mx-auto grid max-w-6xl gap-10 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-10 lg:grid-cols-5">
          <div className="lg:col-span-2">
            <Titulo revisar={r}>Peça uma proposta</Titulo>
            <p className="mt-3 text-sm leading-relaxed text-slate-600">
              Conte o seu cenário. O escopo é definido no início do projeto, conforme a necessidade.
            </p>
            <div className="mt-6 flex flex-col gap-3">
              <a
                href={whats}
                target="_blank"
                rel="noopener noreferrer"
                data-origem="landing-contato"
                className={`inline-flex items-center justify-center rounded-lg bg-[#25D366] px-5 py-3 text-sm font-semibold text-white hover:bg-[#1ebe5b] ${focus}`}
              >
                WhatsApp {EMPRESA.whatsapp}
              </a>
              <a
                href={EMPRESA.telefoneHref}
                data-origem="landing-contato"
                className={`inline-flex items-center justify-center rounded-lg border border-[#0B3B66]/25 px-5 py-3 text-sm font-semibold text-[#0B3B66] hover:bg-slate-50 ${focus}`}
              >
                Ligar {EMPRESA.telefone}
              </a>
            </div>
          </div>
          <div className="lg:col-span-3">
            <FormularioCurto landing={landing} />
          </div>
        </div>
      </section>
    </div>
  )
}
