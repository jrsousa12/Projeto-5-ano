# app-aluna/ — regras locais

- **Catálogo de recursos** (jogos, telas e motores de cada lote, com rota, arquivos, fichas "calibrar aqui" e testes): `app-aluna/RECURSOS.md`. Ler **só o item** da tarefa (`grep -n "#rota" app-aluna/RECURSOS.md`).
- **Recurso novo**: tela no molde `rodada-jogo.js` (jogo por rodadas); a tela escreve em `app.tela.innerHTML` (`app` não é elemento); botão na matéria por `extras-materia.js` (`precisa: []` = sempre); CSS em arquivo próprio ligado no `index.html`; teste `tests/<id>.test.js` + `tests/<id>.mjs` no `mapa-testes.json` e no `preparar.js`; uma linha nova no `RECURSOS.md`.
- **Dados para calibrar** ficam em fichas (`motor/fichas-*.js` etc.), nunca no motor. Caixa de pergunta: `js/dialogo.js` (nunca `confirm()`). Arrastar: `js/arrastar.js`.
- **Rotas**: `js/app.js`. Uma tela por arquivo em `js/telas/`.
- **Questões**: um tipo por arquivo em `js/questoes/`; resposta certa só pela regra única `corrigir.js`.
- **Figuras das questões** (`q.figura`, 30/12): dados no JSON, desenho em `js/figuras/` (um arquivo por tipo: tabela, grafico, reta, malha, mapa, formas, quadrinhos, cartaz; ficha das formas em `fichas-formas.js`; cada um com `desenhar`/`descrever`/`conferir`); `apoioHtml(q)` = texto + figura. Formatos e modelos: `roteiros/regras-figuras.md` (os testes usam os modelos de lá). `"figura": true` no assunto (`materias.json`) → toda questão precisa de desenho. Testes: `tests/figuras.*`.
- **Motores** (`js/motor/`): revisão espaçada, sessão/prática, estrelas, medalhas, tarefas, relatório.
- **Questões "nova"** (acrescentadas, ainda sem aprovação): `conteudo.js` esconde fora do modo prévia; o painel nunca mostra.
- **Progresso**: `localStorage` `clau-v1`; campo novo entra em `base()` de `js/estado.js` (o `carregar()` mescla). Rodada em andamento: `clau-rodada`.
- **Links**: relatório (aluna → professor, `#r=`) e tarefa (professor → aluna, `#t=`) em `js/util/link.js`; o painel reaproveita estes módulos.
- **Ilustrações**: `js/ilustracoes/` (kit de peças em `kit.js`). Ícones da Clau: `js/clau.js` → `node ferramentas/icones.js`.
- **Voz**: só o enunciado é lido (ler alternativas entregaria a certa).
- **Conteúdo** (`conteudo/<materia>/<id>.json`): **nunca ler inteiro**; usar validador/relatório. Só entra o que tiver `revisada: true`. `indice.json` é gerado.
- **Gerados (não editar)**: `conteudo/indice.json`, `ARQUIVOS` e `VERSAO` do `sw.js`, `icons/*`.
- **Offline**: `sw.js` "rede primeiro"; arquivo novo entra na lista pelo `preparar`.
- **Texto com negrito**: sempre `md()` (nunca `esc()`) em enunciado, alternativas, itens de ligar/ordenar e resposta certa. Caixa flex com texto (ex.: `.explicacao`): o texto vai dentro de um `<span>`, senão cada pedaço em negrito vira uma coluna e a tela vaza para o lado. Correção: `respostaCertaHtml`/`explicacaoHtml` (`questoes/montar.js`).
- **Tema escuro** (04/12, dono): Perfil → Tema (claro / escuro / igual ao aparelho), `estado.ajustes.tema`; `js/tema.js` liga `<html data-tema>`; cores em `css/tema-escuro.css`. **Cor nova no CSS: sempre por variável do `tema.css`** (nunca `#fff…` fixo), com o valor escuro no `tema-escuro.css`. Ilustrações ficam como cartão claro. Teste: `tests/recursos.mjs`.
- **Testes**: `node tests/navegador.mjs` (telas), `npm test` (motores), `node tests/telas-celular.mjs` (varre tudo em 390 px: nada vaza, sem `**`).
