# ferramentas/ — regras locais

- **Motores**: cada um pequeno (< 200 linhas) e com saída curta; partes comuns em `lib/` (arquivos, blocos, consertos, encaixe, expressões, lote, regras, pendências, histórico).
- **Fichas** (`fichas/`, fonte única): `pendencias.json` (fila; a 1ª = próxima tarefa), `etapas.json` (etapas do PLANO), `modelos.json` (tipo de tarefa → modelo), `mapa-testes.json` (arquivo alterado → testes ligados; motor `testes-ligados.js`). Mudar só via `registro.js` ou editando a ficha, nunca o texto gerado.
- **Ordem do `preparar.js`**: índice → offline → validar → situação → testes (`--conferir` não grava; é o que o GitHub roda).
- **Ciclo do Gemini**: `ciclo.js` orquestra `importar` → consertos → `validar` → `revisao` → `preparar` → commit. Conserto repetido vira regra em `lib/consertos.js`, não edição à mão.
- **Contas**: `conferir-contas.js` (motor em `lib/conferir-contas.js` + `lib/expressoes.js`); roda no `validar`, `ciclo` e relatório.
- **Teoria**: `teoria.js` (motor em `lib/teoria.js`; teste `tests/teoria.test.js`): pistas que entregam a resposta; só avisa; entra no relatório do `revisao.js`. Sugestões de distratores: `lib/fichas-teoria.js` lê `fichas/teoria/<materia>.json` (2+ palavras do enunciado ligam a ideia; até 2 por questão; `checarFicha` confere o formato). Alarme falso → ajustar a regra no motor e pôr o caso no teste.
- **Especialista**: `especialista.js` (motor em `lib/especialista/`: comum, textos, fatos, escrita, coerencia, duplicadas, fichas, index; teste `tests/especialista.test.js`). Fichas em `fichas/especialista/` (`geral.json` + `<materia>.json`; `grupo`/`exceto` evitam alarme em frase que compara). Só avisa; entra no `revisao.js` e numa linha do `preparar`. Alarme falso → ajustar a ficha (ou a regra) e pôr o caso no teste. Internet: desligada (possibilidade futura, ver `NOTAS.md` 05/12).
- **Correção**: `corrigir.js` (teste `tests/corrigir.test.js`): trocas pelo id a partir de `roteiros/correcoes/*.json` (fica guardado o que foi trocado); confere com o motor de teoria antes de gravar.
- **Novo motor**: plano aprovado pelo dono → registrar em "Comandos úteis" do `CLAUDE.md` da raiz → teste em `tests/<assunto>.test.js`.
- **Gerados por motores (não editar)**: `roteiros/prompts/*`, `roteiros/lotes/*`, `relatorios/*`, parte automática do `PLANO.md`, topo do `CLAUDE.md` e do `NOTAS.md`.
