import React from 'react'
import { Link } from 'react-router-dom'

/* Página 404 — gerada como dist/404.html (servida com status 404) e também
   usada pelo roteador para endereços inexistentes. */
export default function NotFound() {
  const links = [
    { to: '/', label: 'Página inicial' },
    { to: '/servicos', label: 'Serviços' },
    { to: '/solucoes', label: 'Soluções' },
    { to: '/contato', label: 'Fale com um especialista' },
  ]
  return (
    <section className="mx-auto max-w-3xl px-4 py-24 text-center sm:px-6">
      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#B08968]">Erro 404</p>
      <h1 className="mt-3 text-3xl font-bold text-[#0B3B66] sm:text-4xl">Página não encontrada</h1>
      <p className="mt-4 text-slate-600">
        O endereço procurado não existe ou mudou. Use um dos atalhos abaixo para continuar.
      </p>
      <ul className="mt-8 flex flex-wrap justify-center gap-3">
        {links.map((l) => (
          <li key={l.to}>
            <Link
              to={l.to}
              className="inline-flex items-center rounded-lg border border-[#0B3B66]/25 px-4 py-2.5 text-sm font-semibold text-[#0B3B66] transition hover:border-[#0B3B66] hover:bg-slate-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0B4F8F] focus-visible:ring-offset-2"
            >
              {l.label}
            </Link>
          </li>
        ))}
      </ul>
    </section>
  )
}
