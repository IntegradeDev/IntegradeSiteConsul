import React from 'react'
import { Link } from 'react-router-dom'
import { CATEGORIAS } from '../blog/categorias.js'
import { formatarData, postsPublicados } from '../blog/posts.js'
import { BLOG } from '../seo/meta.js'

const AZUL = '#0B3B66'
const BRONZE = '#B08968'

export function Breadcrumb({ itens }) {
  return (
    <nav aria-label="Você está em" className="text-xs text-slate-500">
      <ol className="flex flex-wrap items-center gap-1.5">
        {itens.map((it, i) => (
          <li key={it.caminho} className="flex items-center gap-1.5">
            {i > 0 ? <span aria-hidden="true">/</span> : null}
            {i < itens.length - 1 ? (
              <Link to={it.caminho} className="hover:text-[#0B3B66] hover:underline">
                {it.nome}
              </Link>
            ) : (
              <span aria-current="page" className="text-slate-700">
                {it.nome}
              </span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  )
}

export function CartaoPost({ post }) {
  return (
    <article className="flex flex-col rounded-2xl border border-slate-200 bg-white p-6 transition hover:shadow-lg">
      <p className="text-xs font-semibold uppercase tracking-[0.16em]" style={{ color: BRONZE }}>
        {post.categoriaNome}
      </p>
      <h3 className="mt-3 text-lg font-bold leading-snug text-slate-900">
        <Link to={post.caminho} className="hover:text-[#0B3B66] hover:underline">
          {post.titulo}
        </Link>
      </h3>
      <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-600">{post.descricao}</p>
      {post.data ? (
        <p className="mt-4 text-xs text-slate-500">
          <time dateTime={post.data}>{formatarData(post.data)}</time>
        </p>
      ) : null}
    </article>
  )
}

export default function BlogIndex() {
  const posts = postsPublicados()

  return (
    <div className="text-slate-900">
      <section className="border-b border-slate-100 bg-gradient-to-b from-slate-50 to-white">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-16 lg:px-8">
          <Breadcrumb itens={[{ nome: 'Início', caminho: '/' }, { nome: BLOG.nome, caminho: BLOG.caminho }]} />
          <p className="mt-6 text-xs font-semibold uppercase tracking-[0.2em]" style={{ color: BRONZE }}>
            Blog
          </p>
          <h1 className="mt-3 max-w-3xl text-3xl font-bold leading-tight sm:text-4xl" style={{ color: AZUL }}>
            Inventário, controle patrimonial e avaliações
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-600">{BLOG.descricao}</p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        {posts.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-slate-300 p-10 text-center">
            <p className="text-lg font-semibold text-slate-800">Os primeiros artigos estão a caminho.</p>
            <p className="mt-2 text-sm text-slate-600">
              Enquanto isso, conheça os{' '}
              <Link to="/servicos" className="font-semibold text-[#0B3B66] underline">
                serviços
              </Link>{' '}
              ou use a{' '}
              <Link to="/calculadora-depreciacao" className="font-semibold text-[#0B3B66] underline">
                calculadora de depreciação
              </Link>
              .
            </p>
          </div>
        ) : (
          CATEGORIAS.map((cat) => {
            const daCategoria = posts.filter((p) => p.categoria === cat.id)
            if (!daCategoria.length) return null
            return (
              <div key={cat.id} className="mb-14 last:mb-0">
                <h2 className="text-xl font-bold sm:text-2xl" style={{ color: AZUL }}>
                  {cat.nome}
                </h2>
                {cat.descricao ? <p className="mt-1 text-sm text-slate-600">{cat.descricao}</p> : null}
                <div className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                  {daCategoria.map((p) => (
                    <CartaoPost key={p.slug} post={p} />
                  ))}
                </div>
              </div>
            )
          })
        )}
      </section>
    </div>
  )
}
