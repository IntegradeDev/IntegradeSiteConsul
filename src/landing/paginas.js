/* Landing pages — conteúdo de cada página do modelo LandingPage.jsx.

   REGRA: só informações que já estão no site (Serviços, Soluções, Clientes,
   Calculadora). Nenhum número, prazo, preço ou case novo.

   `revisar: true` → os blocos aparecem com o selo "REVISAR", a página sai com
   noindex e fica FORA do sitemap. Depois da revisão do texto, troque para
   `false` e a página passa a ser indexável e entra no sitemap. */

export const LANDINGS = [
  {
    caminho: '/inventario-patrimonial-fim-de-exercicio/',
    revisar: true,
    seo: {
      titulo: 'Inventário patrimonial para o fim do exercício | Integrade Consulting',
      descricao:
        'Inventário físico, conciliação físico × contábil e saneamento da base patrimonial para o fechamento do exercício, a auditoria e o balanço.',
    },
    whatsapp:
      'Olá! Vi a página de inventário patrimonial para o fim do exercício e quero falar sobre o inventário da nossa empresa.',
    assuntoEmail: 'Landing — Inventário patrimonial de fim de exercício',
    dor: {
      kicker: 'Inventário patrimonial · fim de exercício',
      titulo: 'O exercício vai fechar e o físico não bate com o contábil?',
      texto:
        'Levantamento físico completo, conciliação com a contabilidade e tratamento das sobras e faltas — com a base saneada e documentada para o balanço e para o auditor.',
      pontos: [
        'Bens registrados que ninguém localiza e bens em uso que não estão no registro',
        'Vida útil e valor residual sem revisão no fim do exercício',
        'Controle em planilhas que se desatualiza a cada transferência e baixa',
      ],
    },
    passos: [
      { t: 'Planejamento', d: 'Diagnóstico da situação atual e definição do escopo, critérios e regras contábeis do projeto.' },
      { t: 'Inventário físico', d: 'Vistoria e contagem dos bens em campo, com coleta padronizada por RFID, QR-Code ou código de barras.' },
      { t: 'Conciliação', d: 'Cruzamento entre os dados físicos e os registros contábeis, com apontamento das divergências.' },
      { t: 'Saneamento e entrega', d: 'Baixas, reclassificações e correções, com relatórios completos e a base organizada.' },
    ],
    entregaveis: [
      'Inventário físico de bens móveis com registro fotográfico',
      'Registro de localização e estado de conservação por item',
      'Emplaquetamento e reemplaquetamento de bens',
      'Conciliação físico × contábil com apontamento técnico de cada divergência',
      'Formalização de baixas e reclassificação de itens',
      'Relatórios completos e base pronta para seguir atualizada no Integrade One',
    ],
    normas: [
      { sigla: 'CPC 27', nome: 'Ativo imobilizado — vida útil, depreciação e valor residual' },
      { sigla: 'CPC 01', nome: 'Redução ao valor recuperável (impairment)' },
      { sigla: 'ICPC 10', nome: 'Custo atribuído na adoção inicial' },
      { sigla: 'ABNT NBR 14653', nome: 'Avaliação de bens' },
    ],
    faq: [
      {
        q: 'O que é a conciliação físico × contábil?',
        a: 'É o cruzamento entre o que foi apurado no levantamento físico e o que está registrado na contabilidade, com apontamento técnico de cada divergência: bens não localizados ou não registrados.',
      },
      {
        q: 'Quais tecnologias de identificação são usadas no inventário?',
        a: 'A tecnologia é escolhida conforme a operação: RFID, QR-Code ou código de barras.',
      },
      {
        q: 'A equipe de campo é terceirizada?',
        a: 'Não. A Integrade mobiliza equipe própria, sem terceirização do campo.',
      },
      {
        q: 'Também é preciso revisar a vida útil dos bens no fim do exercício?',
        a: 'O CPC 27 pede a revisão da vida útil e do valor residual ao menos ao fim de cada exercício. A Integrade elabora laudos de vida útil econômica e valor residual, assinados por profissionais habilitados.',
      },
      {
        q: 'O que acontece com a base depois do inventário?',
        a: 'A base é entregue saneada, com relatórios completos, e pode seguir atualizada no Integrade One — para que o controle não se perca depois do inventário.',
      },
    ],
  },
  {
    caminho: '/inventario-patrimonial-setor-publico/',
    revisar: true,
    seo: {
      titulo: 'Inventário patrimonial para o setor público | Integrade Consulting',
      descricao:
        'Inventário de bens públicos, conciliação e avaliação com entregas aderentes a NBC TSP, MCASP e Lei 4.320/64. A Integrade participa de licitações.',
    },
    whatsapp:
      'Olá! Vi a página de inventário patrimonial para o setor público e quero falar sobre o inventário do nosso órgão.',
    assuntoEmail: 'Setor público — licitação / termo de referência',
    dor: {
      kicker: 'Inventário patrimonial · setor público',
      titulo: 'Inventário de bens públicos sem base confiável para a prestação de contas?',
      texto:
        'Inventários rotativos e anuais, conciliação com a contabilidade e avaliação de bens com entregas aderentes a NBC TSP, MCASP e Lei 4.320/64 — via licitação.',
      pontos: [
        'Base patrimonial que não reflete o que existe nas unidades',
        'Depreciação e avaliação de bens que precisam seguir o MCASP',
        'Órgãos de controle cobrando inventário e conciliação documentados',
      ],
    },
    passos: [
      { t: 'Planejamento', d: 'Diagnóstico da situação atual e definição do escopo, critérios e regras contábeis do projeto.' },
      { t: 'Inventário físico', d: 'Vistoria e contagem dos bens em campo, com coleta padronizada por RFID, QR-Code ou código de barras.' },
      { t: 'Conciliação', d: 'Cruzamento entre os dados físicos e os registros contábeis, com apontamento das divergências.' },
      { t: 'Saneamento e entrega', d: 'Baixas, reclassificações e correções, com relatórios completos e a base organizada.' },
    ],
    entregaveis: [
      'Inventários rotativos e anuais de bens móveis',
      'Registro de localização e estado de conservação por item, com registro fotográfico',
      'Emplaquetamento e reemplaquetamento de bens',
      'Conciliação físico × contábil e tratamento de sobras e faltas',
      'Avaliação e depreciação de bens conforme o MCASP',
      'Base saneada pronta para seguir atualizada no Integrade One',
    ],
    normas: [
      { sigla: 'NBC TSP 07', nome: 'Ativo imobilizado no setor público' },
      { sigla: 'MCASP', nome: 'Manual de contabilidade aplicada ao setor público' },
      { sigla: 'Lei 4.320/64', nome: 'Inventário e controle de bens públicos' },
      { sigla: 'ABNT NBR 14653', nome: 'Avaliação de bens' },
    ],
    faq: [
      {
        q: 'A Integrade participa de licitações?',
        a: 'Sim. A Integrade atende órgãos públicos, estatais, universidades, portos e energia via licitação, e também o setor privado.',
      },
      {
        q: 'Quais normas do setor público as entregas atendem?',
        a: 'As entregas são aderentes a NBC TSP, MCASP e Lei 4.320/64. Imóveis são avaliados com metodologia aderente à ABNT NBR 14653.',
      },
      {
        q: 'Vocês fazem a avaliação e a depreciação dos bens conforme o MCASP?',
        a: 'Sim. A avaliação e a depreciação de bens patrimoniais seguem o Manual de Contabilidade Aplicada ao Setor Público.',
      },
      {
        q: 'A equipe de campo é terceirizada?',
        a: 'Não. A Integrade mobiliza equipe própria, sem terceirização do campo.',
      },
      {
        q: 'O inventário pode ser rotativo ou só anual?',
        a: 'Os dois. A Integrade realiza inventários rotativos e anuais, inclusive no setor público.',
      },
    ],
  },
]

export function landingPorCaminho(caminho) {
  const alvo = caminho.endsWith('/') ? caminho : `${caminho}/`
  return LANDINGS.find((l) => l.caminho === alvo) || null
}
