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
3. **"Reavaliação" na página Soluções** ("Valor justo, custo atribuído (deemed cost) e reavaliação"): a reavaliação espontânea de ativos deixou de ser permitida para as companhias com a Lei 11.638/2007, e o custo atribuído (ICPC 10) valeu só na adoção inicial, em 2010. Vale um contador da Integrade rever essa linha.
