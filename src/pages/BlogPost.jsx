import React from 'react'
import { Link, useParams } from 'react-router-dom'
import { EMPRESA, mailtoComercial } from '../data/empresa.js'
import { autorPorId } from '../blog/autores.js'
import { categoriaPorId, whatsappDaCategoria } from '../blog/categorias.js'
import { formatarData, postPorSlug, postsRelacionados } from '../blog/posts.js'
import { BLOG } from '../seo/meta.js'
import { Breadcrumb, CartaoPost } from './BlogIndex.jsx'
import NotFound from './NotFound.jsx'

const AZUL = '#0B3B66'
const BRONZE = '#B08968'

function BlocoAutor({ autor }) {
  const definido = autor && autor.nome
  return (
    <aside aria-label="Autor" className="mt-12 flex gap-4 rounded-2xl border border-slate-200 bg-slate-50 p-5 sm:p-6">
      {definido && autor.foto ? (
        <img
          src={autor.foto}
          alt={autor.tipo === 'organizacao' ? '' : `Foto de ${autor.nome}`}
          width="64"
          height="64"
          loading="lazy"
          className={`h-16 w-16 shrink-0 rounded-full ${autor.tipo === 'organizacao' ? 'bg-white object-contain p-2 ring-1 ring-slate-200' : 'object-cover'}`}
        />
      ) : (
        <span aria-hidden="true" className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-slate-200 text-xl font-bold text-slate-400">
          ?
        </span>
      )}
      <div className="min-w-0">
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-500">Autor</p>
        {definido ? (
          <>
            <p className="mt-1 font-bold text-slate-900">{autor.nome}</p>
            {autor.cargo ? <p className="text-sm text-slate-600">{autor.cargo}</p> : null}
            {autor.tipo === 'pessoa' && autor.registro ? <p className="text-sm text-slate-600">{autor.registro}</p> : null}
            {autor.bio ? <p className="mt-2 text-sm leading-relaxed text-slate-600">{autor.bio}</p> : null}
          </>
        ) : (
          <p className="mt-1 text-sm font-semibold text-amber-700">
            REVISAR — autor a definir: nome, foto e registro profissional em src/blog/autores.js.
          </p>
        )}
      </div>
    </aside>
  )
}

function CtaCategoria({ categoria }) {
  if (!categoria) return null
  const { cta } = categoria
  return (
    <section
      aria-label="Fale com a Integrade"
      className="mt-12 rounded-2xl p-6 text-white sm:p-8"
      style={{ background: `linear-gradient(120deg, ${AZUL}, #12507F)` }}
    >
      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#E3CDB6]">{categoria.nome}</p>
      <h2 className="mt-2 text-xl font-bold sm:text-2xl">{cta.titulo}</h2>
      <p className="mt-3 text-sm leading-relaxed text-slate-200">{cta.texto}</p>
      <div className="mt-6 flex flex-col gap-3 sm:flex-row">
        <a
          href={whatsappDaCategoria(categoria.id)}
          target="_blank"
          rel="noopener noreferrer"
          data-origem={`blog-cta-${categoria.id}`}
          className="inline-flex items-center justify-center rounded-lg bg-[#25D366] px-5 py-3 text-sm font-semibold text-white hover:bg-[#1ebe5b] focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
        >
          Conversar pelo WhatsApp
        </a>
        <Link
          to="/contato"
          className="inline-flex items-center justify-center rounded-lg bg-white px-5 py-3 text-sm font-semibold text-[#0B3B66] hover:bg-slate-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
        >
          Fale com um especialista
        </Link>
        {cta.link ? (
          <Link
            to={cta.link.to}
            className="inline-flex items-center justify-center rounded-lg border border-white/30 px-5 py-3 text-sm font-semibold text-white hover:bg-white/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            {cta.link.label}
          </Link>
        ) : null}
      </div>
      <p className="mt-4 text-xs text-slate-300">
        Ou ligue {EMPRESA.telefone} ·{' '}
        <a href={mailtoComercial(`Blog — ${categoria.nome}`)} className="underline">
          {EMPRESA.email}
        </a>
      </p>
    </section>
  )
}

export default function BlogPost() {
  const { slug } = useParams()
  const post = postPorSlug(slug)
  if (!post) return <NotFound />

  const autor = autorPorId(post.autor)
  const categoria = categoriaPorId(post.categoria)
  const relacionados = postsRelacionados(post)

  return (
    <div className="text-slate-900">
      {post.rascunho ? (
        <div className="border-b border-amber-300 bg-amber-50 px-4 py-2 text-center text-sm font-semibold text-amber-800">
          RASCUNHO — esta página não é indexada e não aparece no blog, no sitemap nem no RSS.
        </div>
      ) : null}

      <article className="mx-auto max-w-3xl px-4 py-12 sm:px-6 sm:py-16">
        <Breadcrumb
          itens={[
            { nome: 'Início', caminho: '/' },
            { nome: BLOG.nome, caminho: BLOG.caminho },
            { nome: post.titulo, caminho: post.caminho },
          ]}
        />
        <header className="mt-8">
          {post.categoriaNome ? (
            <p className="text-xs font-semibold uppercase tracking-[0.2em]" style={{ color: BRONZE }}>
              {post.categoriaNome}
            </p>
          ) : null}
          <h1 className="mt-3 text-3xl font-bold leading-tight sm:text-4xl" style={{ color: AZUL }}>
            {post.titulo}
          </h1>
          <p className="mt-4 text-lg leading-relaxed text-slate-600">{post.descricao}</p>
          <p className="mt-5 text-sm text-slate-500">
            {post.data ? (
              <>
                Publicado em <time dateTime={post.data}>{formatarData(post.data)}</time>
              </>
            ) : null}
            {post.atualizacao && post.atualizacao !== post.data ? (
              <>
                {' '}· Atualizado em <time dateTime={post.atualizacao}>{formatarData(post.atualizacao)}</time>
              </>
            ) : null}
            {autor && autor.nome ? <> · Por {autor.nome}</> : null}
          </p>
        </header>

        <div className="artigo mt-10" dangerouslySetInnerHTML={{ __html: post.html }} />

        <BlocoAutor autor={autor} />
        <CtaCategoria categoria={categoria} />
      </article>

      <section aria-labelledby="relacionados" className="border-t border-slate-100 bg-slate-50">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <h2 id="relacionados" className="text-xl font-bold sm:text-2xl" style={{ color: AZUL }}>
            Artigos relacionados
          </h2>
          {relacionados.length ? (
            <div className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {relacionados.map((p) => (
                <CartaoPost key={p.slug} post={p} />
              ))}
            </div>
          ) : (
            <p className="mt-4 text-sm text-slate-600">
              Os artigos relacionados aparecem aqui quando houver outros artigos publicados.{' '}
              <Link to={BLOG.caminho} className="font-semibold text-[#0B3B66] underline">
                Ir para o blog
              </Link>
            </p>
          )}
        </div>
      </section>
    </div>
  )
}
