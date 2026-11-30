/* Calculadora de depreciação — dados e textos.

   Taxas: mesmas que a calculadora já usava, com a fonte citada. Antes de
   ampliar a tabela, confira cada linha no texto oficial da IN RFB nº
   1.700/2017, Anexo III (taxa anual e prazo de vida útil por bem). */

export const FONTE_TAXAS = {
  nome: 'Instrução Normativa RFB nº 1.700/2017, Anexo III',
  nota: 'Taxas anuais de depreciação fiscal de referência. A vida útil contábil (econômica) pode ser diferente — ver CPC 27.',
}

export const CATEGORIAS = [
  { id: 'edificacoes', nome: 'Edificações', taxa: 4 },
  { id: 'instalacoes', nome: 'Instalações', taxa: 10 },
  { id: 'maquinas', nome: 'Máquinas e equipamentos', taxa: 10 },
  { id: 'moveis', nome: 'Móveis e utensílios', taxa: 10 },
  { id: 'computadores', nome: 'Computadores e periféricos', taxa: 20 },
  { id: 'veiculos', nome: 'Veículos de passageiros', taxa: 20 },
  { id: 'caminhoes', nome: 'Caminhões e veículos de carga', taxa: 25 },
  { id: 'outro', nome: 'Outro (informar vida útil)', taxa: null },
]

export const COMO_FUNCIONA = [
  {
    t: 'Escolha a categoria do bem',
    d: 'A categoria preenche a vida útil com a taxa fiscal de referência. Para outro tipo de bem, informe a vida útil em anos.',
  },
  {
    t: 'Informe custo e valor residual',
    d: 'A base depreciável é o custo de aquisição menos o valor residual estimado (CPC 27).',
  },
  {
    t: 'Defina o início de uso e a data-base',
    d: 'A depreciação começa no mês de início de uso e é contada até o mês da data-base, inclusive.',
  },
  {
    t: 'Veja o resultado',
    d: 'Depreciação mensal e anual, acumulada, valor contábil líquido e o cronograma ano a ano, pelo método linear (quotas constantes).',
  },
]

export const FAQ_CALCULADORA = [
  {
    q: 'Qual método a calculadora usa?',
    a: 'O método linear (quotas constantes): a base depreciável — custo de aquisição menos valor residual — é dividida igualmente pelos meses de vida útil.',
  },
  {
    q: 'De onde vêm as taxas de depreciação?',
    a: 'As taxas de referência por categoria são as da Instrução Normativa RFB nº 1.700/2017, Anexo III.',
  },
  {
    q: 'Posso usar uma vida útil diferente da taxa fiscal?',
    a: 'Sim. Usar a vida útil econômica (CPC 27) em vez da taxa fiscal é correto, mas exige laudo que a sustente e controle das diferenças entre o livro societário e o fiscal.',
  },
  {
    q: 'Com que frequência a vida útil deve ser revisada?',
    a: 'O CPC 27 pede a revisão da vida útil e do valor residual ao menos ao fim de cada exercício.',
  },
  {
    q: 'O resultado substitui um laudo ou o contador?',
    a: 'Não. É uma ferramenta de simulação: não substitui laudo técnico nem a orientação do seu contador.',
  },
]
