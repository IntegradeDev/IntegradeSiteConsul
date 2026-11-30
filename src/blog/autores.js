/* Autores do blog. O `id` é o valor usado no front matter (`autor:`).

   tipo: 'organizacao' → assinatura da equipe; nos dados estruturados vira a
         própria Integrade Consulting (Organization), sem registro pessoal.
   tipo: 'pessoa'      → profissional identificado; preencha nome, cargo,
         registro (ex.: CRC, CREA, IBAPE) e foto (em public/images/autores/).
         Não preencher com dados presumidos. */

export const AUTOR_PADRAO = 'equipe-integrade'

export const AUTORES = {
  'equipe-integrade': {
    tipo: 'organizacao',
    nome: 'Equipe Integrade Consulting',
    cargo: 'Inventário, controle patrimonial e avaliações',
    registro: '',
    foto: '/images/Icone%20integrade.png',
    bio: 'Conteúdo da equipe técnica da Integrade Consulting, que atua desde 2010 em inventário, controle patrimonial e avaliações de bens móveis e imóveis.',
  },
}

export function autorPorId(id) {
  return AUTORES[id] || AUTORES[AUTOR_PADRAO]
}
