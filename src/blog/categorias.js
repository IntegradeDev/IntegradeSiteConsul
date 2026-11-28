import { whatsappComercial } from '../data/empresa.js'

/* Categorias do blog. O `id` é o valor usado no front matter (`categoria:`).
   Cada categoria tem o próprio CTA: mensagem de WhatsApp (o comercial sabe de
   onde veio o contato) e assunto de e-mail. Textos de CTA: REVISAR. */

export const CATEGORIAS = [
  {
    id: 'inventario-patrimonial',
    nome: 'Inventário patrimonial',
    cta: {
      titulo: 'Precisa fazer o inventário dos seus bens?',
      texto:
        'Levantamento físico, conciliação com a contabilidade e tratamento das divergências, com a base saneada ao final.',
      whatsapp: 'Olá! Li um artigo sobre inventário patrimonial no site da Integrade Consulting e quero falar sobre o inventário da minha organização.',
      link: { to: '/inventario-patrimonial-fim-de-exercicio/', label: 'Ver como funciona o inventário' },
    },
  },
  {
    id: 'controle-patrimonial',
    nome: 'Controle patrimonial',
    cta: {
      titulo: 'Quer manter o patrimônio sob controle depois do inventário?',
      texto:
        'Identificação, rotinas de atualização e o Integrade One para manter a base certa mês a mês.',
      whatsapp: 'Olá! Li um artigo sobre controle patrimonial no site da Integrade Consulting e quero organizar o controle dos nossos bens.',
      link: { to: '/servicos', label: 'Conhecer os serviços' },
    },
  },
  {
    id: 'avaliacao-normas',
    nome: 'Avaliação e normas contábeis',
    cta: {
      titulo: 'Precisa de laudo de avaliação ou de vida útil?',
      texto:
        'Laudos de valor justo, vida útil econômica, valor residual e impairment para atender CPC 27, CPC 01 e ICPC 10.',
      whatsapp: 'Olá! Li um artigo sobre avaliação e normas contábeis no site da Integrade Consulting e quero falar sobre um laudo.',
      link: { to: '/servicos', label: 'Ver avaliações e laudos' },
    },
  },
  {
    id: 'setor-publico',
    nome: 'Setor público',
    cta: {
      titulo: 'Órgão público com inventário ou avaliação pela frente?',
      texto:
        'Entregas aderentes a NBC TSP, MCASP e Lei 4.320/64. Participamos de licitações.',
      whatsapp: 'Olá! Li um artigo sobre patrimônio no setor público no site da Integrade Consulting e quero falar sobre o nosso órgão.',
      link: { to: '/inventario-patrimonial-setor-publico/', label: 'Ver o inventário para o setor público' },
    },
  },
]

export function categoriaPorId(id) {
  return CATEGORIAS.find((c) => c.id === id) || null
}

export function whatsappDaCategoria(id) {
  const c = categoriaPorId(id)
  return whatsappComercial(c ? c.cta.whatsapp : 'Olá! Li um artigo no site da Integrade Consulting e quero falar com um especialista.')
}
