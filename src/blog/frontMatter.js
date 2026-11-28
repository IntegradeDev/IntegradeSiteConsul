/* Leitor mínimo de front matter (bloco `---` no topo do Markdown).

   Aceita só o necessário para os artigos: `chave: valor` por linha, com
   valores entre aspas simples/duplas ou sem aspas, e true/false. Sem
   dependência externa. */

function limparValor(bruto) {
  const v = bruto.trim()
  if (v === 'true') return true
  if (v === 'false') return false
  if ((v.startsWith('"') && v.endsWith('"')) || (v.startsWith("'") && v.endsWith("'"))) {
    return v.slice(1, -1)
  }
  return v
}

export function lerFrontMatter(texto) {
  const fonte = String(texto || '').replace(/^﻿/, '').replace(/\r\n/g, '\n')
  const m = fonte.match(/^---\n([\s\S]*?)\n---\n?([\s\S]*)$/)
  if (!m) return { dados: {}, corpo: fonte }

  const dados = {}
  m[1].split('\n').forEach((linha) => {
    if (!linha.trim() || linha.trim().startsWith('#')) return
    const i = linha.indexOf(':')
    if (i === -1) return
    const chave = linha.slice(0, i).trim()
    dados[chave] = limparValor(linha.slice(i + 1))
  })
  return { dados, corpo: m[2] }
}
