# app-aluna/ — regras locais

- **Rotas**: `js/app.js`. Uma tela por arquivo em `js/telas/`.
- **Questões**: um tipo por arquivo em `js/questoes/`; resposta certa só pela regra única `corrigir.js`.
- **Motores** (`js/motor/`): revisão espaçada, sessão/prática, estrelas, medalhas, tarefas, relatório.
- **Matemática sorteada**: motor `sorteio.js` + contas e erros típicos `contas-sorteadas.js` + situações `modelos-matematica.js` (**calibrar aqui**, não no motor).
- **Verbos sorteados** (Português): conjugação `motor/conjugar.js` (+ tabelas de pôr e auxiliares em `verbos-irregulares.js`), perguntas e erros típicos `verbos-sorteados.js`, verbos/tempos por assunto `modelos-verbos.js` (**calibrar aqui**). Treinos por matéria em `TREINOS` (`sorteio.js`): `#treino` (contas) e `#treino/portugues` (verbos).
- **Questões "nova"** (acrescentadas, ainda sem aprovação): `conteudo.js` esconde fora do modo prévia; o painel nunca mostra.
- **Simulado e relâmpago**: motor `motor/simulado.js` (montar e resumo) + `grupos.js` (questões por assunto); telas `telas/simulado.js` (+ `simulado-correcao.js`); relâmpago usa `telas/pratica.js` (`#relampago/materia`). Histórico em `estado.simulados`.
- **Progresso**: `localStorage` `clau-v1`; campo novo entra em `base()` de `js/estado.js` (o `carregar()` mescla). Rodada em andamento: `clau-rodada`.
- **Links**: relatório (aluna → professor, `#r=`) e tarefa (professor → aluna, `#t=`) em `js/util/link.js`; o painel reaproveita estes módulos.
- **Ilustrações**: `js/ilustracoes/` (kit de peças em `kit.js`). Ícones da Clau: `js/clau.js` → `node ferramentas/icones.js`.
- **Voz**: só o enunciado é lido (ler alternativas entregaria a certa).
- **Conteúdo** (`conteudo/<materia>/<id>.json`): **nunca ler inteiro**; usar validador/relatório. Só entra o que tiver `revisada: true`. `indice.json` é gerado.
- **Gerados (não editar)**: `conteudo/indice.json`, `ARQUIVOS` e `VERSAO` do `sw.js`, `icons/*`.
- **Offline**: `sw.js` "rede primeiro"; arquivo novo entra na lista pelo `preparar`.
- **Testes**: `node tests/navegador.mjs` (telas), `npm test` (motores).
