# Revisão dos artigos do blog — rodada 1 (29/11/2026)

Artigos reescritos a partir dos rascunhos em Word do blog antigo
(`IntegradeSite/conteudo/artigos-antigos/Blog Site Anterior/Artigos/`).
Os textos publicados que só existiam no site antigo (Internet Archive) foram
desconsiderados, como combinado.

Todos estão com `rascunho: true`: a página existe (com noindex) para revisão,
mas fica fora da listagem do blog, do sitemap e do RSS. Para publicar, troque
para `rascunho: false` no topo do arquivo em `src/content/blog/`.

Autor: "Equipe Integrade Consulting" (padrão) até definirem autor e revisor
técnico com registro.

## Critérios da revisão

- **SEO**: uma busca principal por artigo, título com a busca no início,
  description com a promessa do texto, intertítulos que respondem às dúvidas
  da busca, FAQ, links internos para a página de serviço/LP e para os outros
  artigos, sem dois artigos disputando a mesma busca.
- **Técnica e contábil**: cada norma citada conferida na versão vigente, nas
  fontes oficiais (Planalto, CPC, CFC, Tesouro). Conceitos errados ou
  desatualizados corrigidos; nada novo sobre a empresa (números, prazos,
  cases) foi acrescentado.

## Artigos

### 1. Inventário patrimonial: o que é e como fazer, passo a passo
`/blog/inventario-patrimonial/` · Inventário patrimonial · busca: "inventário patrimonial"

- **Fonte**: `Novos Artigos/Análise/inventário-de-imobilizado-mar19 revisado Patricia.docx` (N1 da triagem) + etapas da página Serviços.
- **Mudanças**: estrutura ampliada (conciliação e saneamento eram ausentes); FAQ; link para a LP de fim de exercício e a calculadora.
- **Confirmar**: nada específico.

### 2. Controle patrimonial: o que é, etapas e por onde começar
`/blog/controle-patrimonial/` · Controle patrimonial · busca: "controle patrimonial"

- **Fontes**: `O melhor momento para fazer o controle patrimonial é agora.docx`, `Gestão do Patrimônio vs.03` (N7) e `5 benefícios… Vs. 4` (N8).
- **Correções**:
  - o rascunho dizia que o controle do imobilizado inclui "peças em estoque" e "dinheiro em caixa" — errado, retirado;
  - "Integrade Solutions, mais de 30 anos de experiência" contradiz o site (desde 2010) — retirado;
  - "falta de registro contábil é omissão de receita" — afirmação imprecisa, retirada;
  - "normas do INMETRO" para avaliação — retirado.
- **Confirmar**: nada específico.

### 3. Ativo imobilizado: o que é, valor mínimo e como controlar
`/blog/ativo-imobilizado/` · Controle patrimonial · busca: "ativo imobilizado" (e "valor mínimo imobilizado")

- **Fontes**: `Texto - ativo imobilizado - Revisão 28Jan19.docx` (N8) + exemplo da embarcação do texto de gestão do patrimônio.
- **Correções**:
  - o rascunho tratava R$ 1.200 como critério contábil — é regra **fiscal** de dedução (DL 1.598/77, art. 15; RIR/2018, art. 313, §§ 1º e 2º);
  - capitalização de juros restrita a ativos qualificáveis (CPC 20);
  - plantas portadoras ficam no CPC 27 (exceção dos ativos biológicos).
- **Confirmar**: CPC 04, item 4 (software integrante do equipamento) — conferido de memória, não no texto oficial.

### 4. Depreciação do ativo imobilizado: o que é, como calcular e quando revisar
`/blog/depreciacao-ativo-imobilizado/` · Depreciação e normas contábeis · busca: "depreciação do ativo imobilizado"

- **Fonte**: `Como reduzir os impactos da Depreciação Contábil.docx` (N13).
- **Correções**: o rascunho confundia depreciação com perda de valor de mercado; foco em "reduzir impactos" substituído pelo que a norma exige (CPC 27, itens 6, 43, 51, 55, 56, 58, 62).
- **Confirmar**: as taxas da tabela vêm de uma cópia do Anexo III da IN RFB 1.700/2017 (o site da Receita não abriu na checagem). Conferir no texto oficial — mesmo pedido da triagem para N14.

### 5. Teste de impairment (CPC 01): quando e como fazer
`/blog/teste-de-impairment/` · Depreciação e normas contábeis · busca: "teste de impairment"

- **Fonte**: `Teste Impairment - Esboço .docx` (N17).
- **Correções**:
  - a lei citada estava na redação de 2007 (com "diferido"); a redação vigente é a da Lei 11.941/2009 (art. 183, § 3º, da Lei 6.404/76);
  - o exemplo do rascunho misturava impairment com revisão de vida útil — separado em seção própria;
  - exemplo numérico novo, marcado como hipotético.
- **Confirmar**: nada específico.

### 6. Laudo de avaliação de imóveis (NBR 14653): quando fazer e como funciona
`/blog/laudo-de-avaliacao-de-imoveis/` · Avaliação de bens e laudos · busca: "laudo de avaliação de imóveis"

- **Fontes**: `avaliacao-imoveis.docx`, `Avaliação Imóvel Para Venda - esboço` (2 versões) (N22). O texto `Entenda como ter a melhor avaliação de imóvel` foi pouco usado: é voltado a pessoa física vendendo imóvel, fora do público do site.
- **Correções**: "Lei 11.6638/07" (erro de digitação) retirado; foco nas finalidades empresariais.
- **Confirmar**: a responsabilidade técnica está escrita como "profissional legalmente habilitado, com registro no conselho profissional" — confirmem se os laudos de imóveis da Integrade são assinados por engenheiro (CREA) e se querem citar isso.

## Rascunho não aproveitado

- `Novos Artigos/Novo.docx` ("Avaliação de ativos – Adequação à Legislação Contábil", previsto para N19): o texto termina com **"como a Nexxto tem ajudado empresas…"**. Parece conteúdo de outra empresa; não foi reaproveitado. Além disso, dizia que a revisão de vida útil não precisa ser no fim do exercício, o que contradiz o CPC 27, item 51.

## Achados que afetam o site (decisão de vocês)

1. **NBC TSP 07 → NBC TSP 37.** A NBC TSP 37 – Ativo Imobilizado (aprovada em 11/12/2025, DOU de 17/03/2026) revoga a NBC TSP 07 a partir de **01/01/2027**. O site cita a NBC TSP 07 em Soluções, na LP de setor público, nos dados estruturados e no texto de busca. Fontes: LegisWeb (Norma NBC/TSP nº 37 de 11/12/2025) e consulta pública do CFC (gov.br/participamaisbrasil/nbctsp37r1).
2. **MCASP.** A edição vigente é a 11ª (Portarias de 18/12/2024).
3. **"Reavaliação" na página Soluções** ("Valor justo, custo atribuído (deemed cost) e reavaliação"): para **empresas**, a reavaliação espontânea deixou de ser permitida pela legislação societária (Lei 11.638/2007), e o custo atribuído (ICPC 10) valeu só na adoção inicial, em 2010. No **setor público** a reavaliação continua admitida (Lei 4.320, art. 106, § 3º; NBC TSP; MCASP). Sugestão: deixar claro que a reavaliação é para o setor público. Vale um contador da Integrade rever a linha.

# Rodada 2 (29/11/2026) — artigos das lacunas da triagem

Temas que nenhum artigo antigo cobria, escritos a partir de normas públicas
conferidas nas fontes oficiais e do que já está no site. Nenhum dado novo
sobre a empresa. Todos com `rascunho: true`.

### 7. Inventário de fim de exercício: checklist do imobilizado para o fechamento
`/blog/inventario-de-fim-de-exercicio/` · Inventário patrimonial · busca: "inventário de fim de exercício"

- **Base**: CPC 27 (itens 43, 51, 55, 61), CPC 01 (item 9), Lei 4.320 (art. 96).
- **Uso**: base da campanha de dezembro; leva à LP de fim de exercício.

### 8. Custo atribuído (deemed cost) e ICPC 10: o que é e o que vale hoje
`/blog/custo-atribuido-icpc-10/` · Depreciação e normas contábeis · busca: "custo atribuído"

- **Base**: ICPC 10 (itens 21, 22, 33 a 38), lido no texto oficial; NBC TSP 37 (custo atribuído para bens sem custo).
- **Mensagem central**: o custo atribuído valeu só na adoção inicial; a ICPC 10 segue útil pelo que exige do avaliador e do laudo de vida útil.

### 9. Inventário anual de bens no setor público: Lei 4.320, NBC TSP e MCASP
`/blog/inventario-anual-setor-publico/` · Setor público e regulados · busca: "inventário de bens públicos"

- **Base**: Lei 4.320 (arts. 94 a 96 e 106); NBC TSP 07 → NBC TSP 37 (01/01/2027); MCASP 11ª ed.; IN SEDAP 205/1988, item 8.1 (Executivo federal); segregação de funções na comissão (TCU, Acórdãos 2.310/2007 e 1.836/2008, 2ª Câmara, citados em ofício do MGI de 2024); Decreto 12.785/2025 (revogou o Decreto 9.373/2018).
- **Confirmar**: a classificação "ocioso, recuperável, antieconômico, irrecuperável" vinha do Decreto 9.373/2018, hoje revogado. Conferir se o Decreto 12.785/2025 mantém esses termos; o artigo usa a lista sem atribuir a uma norma.

### 10. Termo de referência para contratar inventário patrimonial: o que incluir
`/blog/termo-de-referencia-inventario-patrimonial/` · Setor público e regulados · busca: "termo de referência inventário patrimonial"

- **Base**: Lei 14.133/2021, art. 6º, XX e XXIII (alíneas a a j); art. 18, I e § 1º; art. 40, § 1º (compras).
- **Observação**: as sugestões práticas (dados por bem, entregáveis, medição) são orientações gerais, não exigências legais — o texto diferencia uma coisa da outra.

### 11. Material permanente x material de consumo: como classificar
`/blog/material-permanente-x-material-de-consumo/` · Setor público e regulados · busca: "material permanente e material de consumo"

- **Base**: Lei 4.320, art. 15, § 2º; Portaria STN 448/2002, arts. 2º e 3º (sem revogação encontrada); comparação com CPC 27 e o limite fiscal de R$ 1.200.
- **Confirmar**: os exemplos da tabela são ilustrativos. Conferir a redação do MCASP 11ª ed. sobre esses critérios (a checagem não leu o trecho).

### 12. Controle patrimonial no setor elétrico: o que exige o MCPSE da ANEEL
`/blog/controle-patrimonial-setor-eletrico/` · Setor público e regulados · busca: "controle patrimonial setor elétrico"

- **Base**: REN ANEEL 674/2015 (MCPSE vigente, desde 01/01/2016); REN 605/2014 (MCSE); Consulta Pública ANEEL 039/2025 (revisão proposta, **ainda não aprovada**); definições de UC e UAR do glossário da ANEEL.
- **Confirmar**: base de remuneração e indenização ao fim da concessão estão descritas de forma geral, sem citar norma. Os sites da ANEEL bloquearam parte da leitura (ODI/ODD ficaram de fora). Este é o artigo que mais pede leitura de alguém que conheça o setor.
