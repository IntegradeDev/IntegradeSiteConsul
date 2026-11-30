import { whatsappComercial } from '../data/empresa.js'

/* Categorias do blog — alinhadas às páginas do site (cada uma leva ao
   serviço/página correspondente). O `id` é o valor usado no front matter
   (`categoria:`). Temas de outsourcing, plaquetas, aplicativos e sistemas
   ficam no blog da Integrade (integrade.com.br), não aqui.

   Cada categoria tem o próprio CTA: mensagem de WhatsApp (o comercial sabe
   de onde veio o contato) e o link para a página relacionada. */

export const CATEGORIAS = [
  {
    id: 'inventario-patrimonial',
    nome: 'Inventário patrimonial',
    descricao: 'Como planejar, executar e conferir o inventário físico dos bens.',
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
    descricao: 'Ativo imobilizado, cadastro, baixas e conciliação físico × contábil no dia a dia.',
    cta: {
      titulo: 'Quer manter o patrimônio sob controle depois do inventário?',
      texto:
        'Identificação, conciliação, saneamento da base e rotinas para mantê-la atualizada.',
      whatsapp: 'Olá! Li um artigo sobre controle patrimonial no site da Integrade Consulting e quero organizar o controle dos nossos bens.',
      link: { to: '/servicos', label: 'Conhecer os serviços' },
    },
  },
  {
    id: 'depreciacao-normas',
    nome: 'Depreciação e normas contábeis',
    descricao: 'Depreciação, vida útil, valor residual, impairment e as normas do imobilizado (CPC 27, CPC 01, ICPC 10).',
    cta: {
      titulo: 'Precisa revisar vida útil, valor residual ou fazer o teste de impairment?',
      texto:
        'Laudos de vida útil econômica, valor residual e impairment para atender CPC 27, CPC 01 e ICPC 10.',
      whatsapp: 'Olá! Li um artigo sobre depreciação e normas contábeis no site da Integrade Consulting e quero falar sobre um laudo.',
      link: { to: '/calculadora-depreciacao', label: 'Usar a calculadora de depreciação' },
    },
  },
  {
    id: 'avaliacao-laudos',
    nome: 'Avaliação de bens e laudos',
    descricao: 'Avaliação de máquinas, equipamentos e imóveis, valor justo e laudos técnicos (ABNT NBR 14653).',
    cta: {
      titulo: 'Precisa de um laudo de avaliação?',
      texto:
        'Laudos de bens móveis, máquinas e equipamentos e imóveis, assinados por profissionais habilitados, para fins contábeis, fiscais, de seguros e judiciais.',
      whatsapp: 'Olá! Li um artigo sobre avaliação de bens no site da Integrade Consulting e quero falar sobre um laudo de avaliação.',
      link: { to: '/servicos', label: 'Ver avaliações e laudos' },
    },
  },
  {
    id: 'setor-publico',
    nome: 'Setor público e regulados',
    descricao: 'Inventário e avaliação de bens públicos (NBC TSP, MCASP, Lei 4.320/64) e setores regulados.',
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
