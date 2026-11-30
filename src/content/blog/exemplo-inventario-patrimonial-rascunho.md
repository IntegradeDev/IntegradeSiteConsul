---
titulo: "REVISAR — Artigo de exemplo: estrutura de um texto sobre inventário patrimonial"
descricao: "REVISAR — Artigo de exemplo, sem conteúdo real, para validar o modelo do blog da Integrade Consulting."
data: "2026-11-27"
atualizacao: "2026-11-27"
categoria: "inventario-patrimonial"
autor: "equipe-integrade"
busca_principal: "inventário patrimonial"
rascunho: true
---

> **Rascunho de exemplo.** Este texto existe só para validar o modelo de artigo (título, autor, dados estruturados, relacionados e CTA). Não publicar. Para publicar um artigo real, crie outro arquivo nesta pasta com `rascunho: false`.

## Como um artigo é organizado

Cada artigo é um arquivo Markdown em `src/content/blog/`. O nome do arquivo vira o endereço: `exemplo.md` fica em `/blog/exemplo/`.

O bloco no topo do arquivo (front matter) define:

- **titulo** e **descricao**: usados no título da página, na meta description e no compartilhamento;
- **data** e **atualizacao**: datas de publicação e de revisão, no formato AAAA-MM-DD;
- **categoria**: uma de `inventario-patrimonial`, `controle-patrimonial`, `depreciacao-normas`, `avaliacao-laudos` ou `setor-publico` — ela define o CTA do fim do artigo;
- **autor**: o identificador cadastrado em `src/blog/autores.js` (padrão: `equipe-integrade`);
- **busca_principal**: o termo de busca que o artigo quer responder;
- **rascunho**: `true` mantém o artigo fora da listagem, do sitemap e do RSS.

## Intertítulos e listas

Use `##` para intertítulos. Listas, **negrito**, [links](/servicos) e tabelas em Markdown funcionam normalmente.

| Campo | Exemplo |
| --- | --- |
| categoria | inventario-patrimonial |
| busca_principal | inventário patrimonial |
