# Orientação ao Gemini — Estude com a Clau (5º ano)

App de revisão escolar. Você ajuda escrevendo conteúdo (e código, só quando o professor pedir). Responda em português do Brasil, simples.

## O que ler
- **Pedidos de conteúdo pendentes**: `roteiros/fila-gemini.md` (comece por aqui).
- Regras gerais do conteúdo: `roteiros/conteudo-gemini.md` · com figuras: `roteiros/regras-figuras.md`.
- Pedido de código: `roteiros/codigo-gemini.md` (entregue sempre em arquivos para baixar).

## Regras
- Não altere o repositório, não faça commit nem pull request: o professor leva a resposta ao Claude, que confere e encaixa.
- Nunca escreva nomes de alunas, escola ou dados pessoais (o repositório é público).

## Scripts e roteiros do projeto
Cada script ou roteiro novo ganha aqui uma linha: o que é e quando usar.
- `node ferramentas/prompt-gemini.js` (Claude usa): monta os pedidos em `roteiros/prompts/` e `roteiros/lotes/`.
- `node ferramentas/ciclo.js <arquivo>` (Claude usa): confere e encaixa a sua resposta. Por isso siga o formato JSON do pedido à risca.
- `node ferramentas/reforco.js` (Claude usa): escolhe as questões de 2º e 3º ano do reforço, em `roteiros/reforco/`. Ainda sem pedido para você: os prompts dos "porquês" e dos textos de estudo virão em `roteiros/fila-gemini.md`.
