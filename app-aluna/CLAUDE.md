# app-aluna/ — regras locais

- **Rotas**: `js/app.js`. Uma tela por arquivo em `js/telas/`.
- **Questões**: um tipo por arquivo em `js/questoes/`; resposta certa só pela regra única `corrigir.js`.
- **Motores** (`js/motor/`): revisão espaçada, sessão/prática, estrelas, medalhas, tarefas, relatório.
- **Matemática sorteada**: motor `sorteio.js` + contas e erros típicos `contas-sorteadas.js` + situações `modelos-matematica.js` (**calibrar aqui**, não no motor).
- **Verbos sorteados** (Português): conjugação `motor/conjugar.js` (+ tabelas de pôr e auxiliares em `verbos-irregulares.js`), perguntas e erros típicos `verbos-sorteados.js`, verbos/tempos por assunto `modelos-verbos.js` (**calibrar aqui**). Treinos por matéria em `TREINOS` (`sorteio.js`): `#treino` (contas) e `#treino/portugues` (verbos).
- **Questões "nova"** (acrescentadas, ainda sem aprovação): `conteudo.js` esconde fora do modo prévia; o painel nunca mostra.
- **Simulado e relâmpago**: motor `motor/simulado.js` (montar e resumo) + `grupos.js` (questões por assunto); telas `telas/simulado.js` (+ `simulado-correcao.js`); relâmpago usa `telas/pratica.js` (`#relampago/materia`). Histórico em `estado.simulados`.
- **Etapa 6 (jogos e estudo)**: "📖 Reveja" na correção = `motor/reveja.js` (acha o cartão pela semelhança de palavras) + `reveja-botao.js`. Cartões `#cartoes/<assunto|matéria>` (`motor/cartoes.js`, `estado.flash`). Jogos rápidos de 60 s `#jogo/<id>` (`motor/jogos.js`; listas em `motor/fichas-jogos.js`, **calibrar aqui**; sílaba tônica em MAIÚSCULAS define o tipo). Memória `#memoria/<assunto|matéria|animais>` (`motor/memoria.js`). Missão do dia + meta (`motor/missao.js`, cartão `missao-cartao.js`; respostas contadas em `registrarResposta`). Recordes em `estado.recordes`. Teste: `tests/jogos.mjs` + `tests/jogos.test.js`.
- **Progresso**: `localStorage` `clau-v1`; campo novo entra em `base()` de `js/estado.js` (o `carregar()` mescla). Rodada em andamento: `clau-rodada`.
- **Links**: relatório (aluna → professor, `#r=`) e tarefa (professor → aluna, `#t=`) em `js/util/link.js`; o painel reaproveita estes módulos.
- **Ilustrações**: `js/ilustracoes/` (kit de peças em `kit.js`). Ícones da Clau: `js/clau.js` → `node ferramentas/icones.js`.
- **Voz**: só o enunciado é lido (ler alternativas entregaria a certa).
- **Conteúdo** (`conteudo/<materia>/<id>.json`): **nunca ler inteiro**; usar validador/relatório. Só entra o que tiver `revisada: true`. `indice.json` é gerado.
- **Gerados (não editar)**: `conteudo/indice.json`, `ARQUIVOS` e `VERSAO` do `sw.js`, `icons/*`.
- **Offline**: `sw.js` "rede primeiro"; arquivo novo entra na lista pelo `preparar`.
- **Texto com negrito**: sempre `md()` (nunca `esc()`) em enunciado, alternativas, itens de ligar/ordenar e resposta certa. Caixa flex com texto (ex.: `.explicacao`): o texto vai dentro de um `<span>`, senão cada pedaço em negrito vira uma coluna e a tela vaza para o lado. Correção: `respostaCertaHtml`/`explicacaoHtml` (`questoes/montar.js`).
- **Missão do dia** (05/12, dono): 6 cartões, 3 questões, meta de 6 (`motor/missao.js`, `TAMANHO_CARTOES`).
- **Testes**: `node tests/navegador.mjs` (telas), `npm test` (motores), `node tests/telas-celular.mjs` (varre tudo em 390 px: nada vaza, sem `**`).
