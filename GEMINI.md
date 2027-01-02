# Orientação ao Gemini — Bora Estudar! (5º ano)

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
- `node ferramentas/reforco.js` (Claude usa): escolhe as questões do reforço, monta os 11 pedidos `roteiros/prompts/reforco-N.md` (`--prompts`) e encaixa a sua resposta (`--aplicar`). Copie as alternativas erradas exatamente como estão no pedido: é por elas que o encaixe funciona.

## Texto oficial da BNCC

`ferramentas/fichas/bncc-oficial.json`: texto literal das habilidades de Língua Portuguesa e Matemática do 1º ao 5º ano (do PDF do MEC). Use quando precisar citar uma habilidade; não escreva o texto de memória.

## Banco de dados (Supabase)
`banco/` tem as tabelas e regras de acesso (`banco/CLAUDE.md`); o plano está em `PLANO-BANCO.md`. Não mudar regra de acesso sem a prova `banco/testes/isolamento.sql`. Nunca colocar chave secreta nem dados de alunos no repositório.
Prova das regras sem internet: `node ferramentas/banco-prova.js`. Contas da equipe: função do servidor em `banco/funcoes/equipe/` (teste: `tests/funcao-equipe.test.js`).
