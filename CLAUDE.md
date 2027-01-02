# Bora Estudar! — planejamento e guia do projeto

<!-- PROXIMA:INICIO (gerado por ferramentas/registro.js; não editar à mão) -->
> 👉 **Próxima tarefa**: Banco: dono decide os acessos por papel (PLANO-BANCO.md §10: Semed sem nomes, coordenação com nomes, professor gera códigos da turma) e quem responde pelos dados; depois autoriza a A1 — modelo **Opus**. Detalhes e fila: topo do `NOTAS.md`. Histórico: `HISTORICO.md`.
> Ao resolver algo: `node ferramentas/registro.js --resolver 1 "o que foi feito"`; ajuste avulso: `--feito "texto"`.
<!-- PROXIMA:FIM -->

Segue o **protocolo-token** (economia de contexto e tokens), de cumprimento obrigatório. Comando: `/protocolo-token` (`.claude/skills/protocolo-token/`, cópia integral da plataforma de Física).

## 0. Contexto do Projeto

- **O que é**: plataforma de estudo (PWA) para **alunas do 5º ano** revisarem o conteúdo das avaliações. **O ano letivo encerrou; o app é preparado para o próximo (fevereiro ou março), sem datas de prova no app** (as datas entram pelo calendário do painel). Nome do app: **Bora Estudar!** (antes "Estude com a Clau"; 01/01/2027). Mascotes: **corujinha ou capivara**, com o nome que a aluna der (nos textos escreve-se "Clau" e o app troca) 🦉. Hoje são **2 alunas**.
- **Matérias**: Língua Portuguesa, Matemática, História, Geografia, e Ciências (Arte e Ensino Religioso foram removidos, 02/12/2026). **1ª entrega: só os temas da prova** (ver `MATRIZ.md`); o resto aparece com o aviso "🦉 Ainda estamos construindo isso!".
- **Base pedagógica**: BNCC, **foco total nas habilidades**. Todo texto, questão e jogo aponta o código da habilidade (ex.: `EF05MA06`). Temas acima do 5º ano (ex.: subjuntivo, sujeito e predicado) usam a habilidade do ano seguinte, adaptada; ver `MATRIZ.md`.
- **Stack**: PWA estático em HTML, CSS e JavaScript puro (módulos ES), sem build, framework nem servidor. Offline com `sw.js` ("rede primeiro"). Publicação automática no GitHub Pages pelo GitHub Actions (`.github/workflows/publicar.yml`: confere a cada envio; publica só no ramo `main`).
- **Comandos úteis** (Node 22; testes de navegador usam o Playwright já instalado):
  - Servidor local: `npm start` → http://localhost:8080 (aluna em `/app-aluna/`; `?previa=1` mostra assuntos ainda não revisados, `?previa=0` desliga)
  - **Antes de cada commit**: `node ferramentas/preparar.js` (índice, lista offline, validação, testes dos motores e de navegador). `--conferir` não muda arquivos (é o que o GitHub roda); `--sem-navegador` pula o Chromium.
  - Testes rápidos: `npm test` (motores e conteúdo, < 1 s) · navegador: `node tests/navegador.mjs` (`FOTOS=pasta` salva capturas)
  - **Testes seletivos** (no meio da tarefa): `node ferramentas/testes-ligados.js` roda só os testes ligados ao que mudou (mapa em `ferramentas/fichas/mapa-testes.json`; `--mostrar` só lista; `--desde <ref>`). Teste novo entra no mapa na hora. Suíte completa: `preparar.js`
  - Prompt pronto do Gemini: `node ferramentas/prompt-gemini.js <id>` ou `--todos` → `roteiros/prompts/<id>.md`; **em lote**: `--lote [id1,id2,id3]` (sem ids: os 3 próximos sem conteúdo) → `roteiros/lotes/lote-N.md`
  - **Ciclo do Gemini em 1 comando**: `node ferramentas/ciclo.js <arquivo.txt|->` aceita 1 ou vários assuntos; descobre onde cada um se encaixa, conserta erros repetidos (lacuna com 2 `___`, `ligar` repetido, `porque` faltando, ids), valida, grava só o novo, relatório, preparar, NOTAS, commit, push e gera o próximo lote. `--analisar` (só diagnóstico), `--substituir`, `--sem-push`
  - **Gancho captura-gemini** (`.claude/hooks/captura-gemini.mjs`): o dono cola a resposta do Gemini na conversa → o texto vai para `roteiros/respostas/` (fora do Git) com o diagnóstico. **Nunca reescrever o JSON à mão**: rodar o `ciclo.js` no arquivo indicado
  - **Questões a mais** num assunto que já existe: `node ferramentas/prompt-gemini.js --mais id1[,id2]` → `roteiros/prompts/<id>-mais.md` → resposta do Gemini: `node ferramentas/ciclo.js <arquivo> --acrescentar` (as novas ficam `"nova": true`, escondidas até o `aprovar.js`)
  - Conteúdo do Gemini: `node ferramentas/importar.js <arquivo.txt>` → `node ferramentas/revisao.js <id>` (relatório em `relatorios/`) → dono aprova → `node ferramentas/aprovar.js <id>`
  - **Registro (memória do projeto)**: `node ferramentas/registro.js` → fila em `ferramentas/fichas/pendencias.json` (a 1ª = próxima tarefa, no topo do CLAUDE.md e do NOTAS.md); `--resolver <n> "feito"`, `--nova "texto" [--tipo] [--primeiro] [--detalhe]`, `--feito "ajuste"`, `--lista`. Tudo vai para o `HISTORICO.md` (commits entram sozinhos)
  - **Amostra de questões aprovadas** (revisão em lote): `node ferramentas/amostra-questoes.js id1,id2 [n] [--desde 21]` → `relatorios/amostra-questoes.md`
  - Situação do projeto: `node ferramentas/situacao.js` (roda no `preparar`) → parte automática do `PLANO.md`: próxima tarefa, **modelo indicado**, provas, etapas e conteúdo. Fichas: `ferramentas/fichas/etapas.json` (etapas) e `modelos.json` (tipo de tarefa → modelo)
  - **Motor de teoria** (questões fáceis de chutar: certa mais longa, "apenas/nunca" só nas erradas, eco do enunciado, negativa sem MAIÚSCULAS, repetidas): `node ferramentas/teoria.js [materia|id,...]` → resumo + `relatorios/teoria.md`; só avisa. Também sugere até 2 distratores por questão a partir das fichas `ferramentas/fichas/teoria/<materia>.json` (calibrar = editar a ficha). Já entra no relatório do `revisao.js`
  - **Saeb**: descritores e regras de ligação em `app-aluna/js/motor/fichas-saeb.js` (calibrar = editar a ficha) · cobertura: `node ferramentas/saeb.js` → `relatorios/saeb.md`
  - **Motor especialista** (revisor automático, sem internet): `node ferramentas/especialista.js [materia|id,...]` → resumo + `relatorios/especialista.md` (nota de risco; 🔴 olhar primeiro). Confere fatos errados (fichas `ferramentas/fichas/especialista/<materia>.json`), explicação × gabarito, dica que entrega, "porque" repetido, lacuna dobrada, habilidade × matéria, ortografia/digitação/linguagem do 5º ano (`geral.json`) e questões quase iguais. Só avisa; entra no `revisao.js` e no `preparar`. Calibrar = editar a ficha
  - **Corrigir questões já escritas** (sem abrir o JSON): `node ferramentas/corrigir.js --avisos <materia>` (questões com aviso de teoria) ou `--mostrar id1,id2` → escrever as trocas em `roteiros/correcoes/<nome>.json` (`[{id, alternativas, porque, ...}]`; a certa não muda sem `"trocarCerta": true`) → `node ferramentas/corrigir.js <arquivo> [--testar]` (aplica e mostra avisos antes → depois)
  - **Motor de varredura do código** (software limpo): `node ferramentas/varredura.js [--consertar] [--sem-sintaxe]` → resumo + `relatorios/varredura.md`. ❌ erros (importação quebrada ou nome que não existe, link/imagem/ícone que não existe, sintaxe, arquivo > 300 linhas) **travam o `preparar`**; ⚠️ avisos: importações e exportações sem uso, funções esquecidas, arquivos órfãos, imagens sem uso, código repetido (6+ linhas), `console.log`/pendências no código, comandos citados nos documentos que não existem. `--consertar` tira as importações sem uso. Peça comum dos testes de navegador: `tests/ajudantes/teste.mjs`
  - **Reforço de 2º e 3º ano** (Ler e Brincar): `node ferramentas/reforco.js --fonte <pasta do Ler-e-Brincar> [--gravar]` → `app-aluna/conteudo/reforco/*.json` (22 temas × 30; no app só pelo passo "🪜 Degrau" da trilha, índice `conteudo/degraus.json`; aprovar: `aprovar.js <rf-id>` ou `reforco`) + `relatorios/reforco.md` · pedidos do Gemini: `--prompts` → `roteiros/prompts/reforco-N.md` · resposta dele (blocos com `"porques"`): `node ferramentas/reforco.js --aplicar <arquivo> [--testar] [--substituir]` (não é o `ciclo.js`) · para o dono ler: `--leitura` → `relatorios/reforco-leitura.md`
  - Validar conteúdo: `node ferramentas/validar.js` · Ícones (da Clau em `js/clau.js`): `node ferramentas/icones.js`
  - **Distratores das lacunas**: `node ferramentas/porques.js` → lotes em `roteiros/porques/lote-N.md` (25 lacunas cada) · colar a resposta do Gemini e rodar `node ferramentas/porques.js --aplicar <arquivo>`
  - **Matemática**: conferidor de contas `node ferramentas/conferir-contas.js [id]` (recalcula contas dos textos e gabaritos; já roda no `validar`/`ciclo`/relatório) · números sorteados: ver `app-aluna/CLAUDE.md` · amostra para o dono ler: `node ferramentas/amostra-sorteio.js [n]` → `relatorios/amostra-sorteio.md`
- **Estrutura**: `index.html` (entrada) · `app-aluna/` (`js/app.js` rotas; `js/telas/` uma tela por arquivo; `js/questoes/` tipos de questão + `corrigir.js` regra única de resposta certa; `js/motor/` revisão espaçada, prática, estrelas, medalhas; `conteudo/` JSON) · `painel-professor/` (PIN, relatório `#r=`, tarefas `#t=`, exercícios para imprimir; reaproveita `app-aluna/js`) · `ferramentas/` motores · `banco/` Supabase (plano em `PLANO-BANCO.md`) · `tests/`.
- **Gerados (não editar à mão)**: `roteiros/prompts/*`, `app-aluna/conteudo/indice.json`, `ARQUIVOS` e `VERSAO` do `app-aluna/sw.js` e do `painel-professor/sw.js`, `app-aluna/icons/*`, `relatorios/*`.
- **Publicar no `main` (autorização permanente do dono, 04/12/2026)**: sempre que for preciso subir ao `main`, subir sem perguntar (`git push origin HEAD:main`, depois do `preparar` verde).
- **Código "separe o artefato" (dono, 08/12/2026)**: quando o dono escrever isso, tirar da publicação principal o app temporário de revisão de LP (pasta `revisao-lp-6ano/` no `main`; publicada em `/revisao-lp-6ano/`), deixando só o app "Bora Estudar!". Passos: `git rm -r revisao-lp-6ano` e tirar `revisao-lp-6ano` do `cp` em `.github/workflows/publicar.yml` → conferir se algo no `index.html`, no `sw.js` ou no workflow cita a pasta → `node ferramentas/preparar.js` verde → `git push origin HEAD:main` (autorização permanente acima). **Não apagar** o ramo `revisao-lp-8ano` (backup antigo, 77 questões) nem o artefato "Revisão LP 6º Ano" no claude.ai: são a cópia de segurança. Só executar quando o dono disser o código.
- **Regra de ouro do dono**: **só escrever código quando o dono autorizar** (decisão de 02/12/2026). Planejar e documentar pode; código, não.
- **Convenções**:
  - Dois apps separados, como no Conta Comigo (Projeto-Sophie) e no 9º ano: `app-aluna/` e `painel-professor/` + página de entrada na raiz.
  - Conteúdo separado do código, um arquivo por assunto, cada item com `habilidade`, `nivel`, `gabarito` e `explicacao`; só entra no app o que estiver `revisada: true`.
  - Nomes de arquivos, variáveis e comentários em português.
  - Formato do conteúdo: `roteiros/conteudo-gemini.md` (regras) + exemplo `app-aluna/conteudo/portugues/lp-pronomes-retos.json`. Na `multipla`/`lacuna` a 1ª alternativa é a certa (o app embaralha). Nunca ler os JSON de conteúdo inteiros: usar validador/relatório.
  - Regras de cada pasta: `app-aluna/CLAUDE.md`, `painel-professor/CLAUDE.md`, `ferramentas/CLAUDE.md` (ler só o da pasta da tarefa).
- **PIN do painel**: **nunca** gravar o PIN no repositório nem em nenhum arquivo do projeto (nem aqui). O professor cria o PIN no primeiro acesso ao painel; fica só no aparelho dela (hash no `localStorage`). Ver `NOTAS.md`.
- **Privacidade (LGPD)**: só o primeiro nome da aluna; nada vai para servidor; não registrar nomes de alunas, contatos nem a escola no repositório (o repositório é público). **Fotos de folhas e cadernos nunca vão para o Git** (têm nomes): transcrever o conteúdo, sem nomes, em `roteiros/material-sala/`.
- **Assunto extra** (fora do roteiro da prova): `"prova": false` em `materias.json` → aparece em "📚 Para saber mais".
- **Documentos do projeto** (ler só o que a tarefa pede):
  - `PLANO.md`: plano completo e etapas · `MATRIZ.md`: temas da prova × habilidades BNCC
  - `funcionalidades.md`: recursos de app dos outros projetos, para decidir o que entra em cada etapa
  - `ideias.md`: jogos e modos dos outros projetos · `NOTAS.md`: decisões tomadas
- **Próximas tarefas**: ver "Situação agora" no `PLANO.md` (automático).
- **Fim de cada tarefa** (obrigatório): registrar com o **motor de registro** (`node ferramentas/registro.js --resolver <n> "o que foi feito"`, ou `--feito "ajuste"`, ou `--nova "pendência"`); se uma etapa mudou, atualizar `ferramentas/fichas/etapas.json`; rodar `node ferramentas/preparar.js` (atualiza PLANO, topo do CLAUDE.md e NOTAS.md e traz os commits ao `HISTORICO.md`); na resposta ao dono, dizer a **próxima tarefa** e o **modelo indicado**.
- **Público**: o dono é professor e não programa; explicar em português simples.
- **V ou F**: cerca de metade falsa em cada assunto (decisão do dono, 02/12/2026); o `validar.js` avisa se as falsas ficarem fora de 35%–65% (ajuste de 04/12/2026).
- **Material de sala vem aos poucos**: o dono envia por partes; transcrever sem nomes em `roteiros/material-sala/<id>.md` e só gerar o prompt quando ele disser que terminou.
- **Idioma**: responder sempre em português do Brasil (PT-BR), inclusive resumos, avisos e mensagens de commit. Texto do app em PT-BR, tom leve e encorajador, com a Clau.

### Trabalho com outra IA (economia do limite semanal)
- **Textos (conteúdo)**: o dono escreve com o **Gemini**. O Claude prepara o **roteiro** (formato exato, regras BNCC, exemplos) e depois **importa e confere** a resposta com motores (validador, relatório de revisão), sem ler os dados inteiros.
- **Código**: quando o limite semanal do Claude estiver acabando, o Claude escreve o **roteiro/prompt** da parte do código, o dono manda para a outra IA, cola a resposta aqui e o Claude **confere, encaixa e testa**. Avisar o dono quando for a hora de mudar para esse modelo.
- **Regra permanente (dono, 02/12/2026)**: ao terminar de registrar (importar + relatório) um conteúdo vindo do Gemini, **mostrar na mesma resposta o prompt da próxima etapa** (o lote que o `ciclo.js` imprime, ou o `roteiros/prompts/<id>.md` da tarefa), para o dono colar direto no Gemini. **Colar o texto completo do prompt na resposta (não só o caminho do arquivo)**, para ele copiar daqui (decisão de 02/12/2026).
- **Ciclo do Gemini (regra permanente do dono, 02/12/2026)**:
  1. Eu envio o **prompt completo escrito na mensagem** (em bloco de código, nunca só em saída de comando) e **antes do `/clear`** registro aqui/`NOTAS.md` qual é a pendência.
  2. O dono cola no Gemini, dá `/clear` e cola a resposta (JSON) na conversa nova.
  3. **Se o dono colar um JSON do Gemini, a próxima tarefa é sempre**: o gancho já salvou o arquivo e mostrou o diagnóstico → consertar à mão só o que o diagnóstico marcar (👀/❌) → `node ferramentas/ciclo.js <arquivo>` (faz o resto) → dizer ao dono para ler o relatório e aprovar → **mandar o prompt completo do próximo lote** (o `ciclo.js` imprime).
  4. Pendência atual: bloco "👉 Próxima tarefa" no topo deste arquivo e do `NOTAS.md` (gerado pelo `registro.js`).
- **Código com o Gemini (regra permanente do dono, 04/12/2026)**: vale para **código**, não só para conteúdo. O prompt de código segue o modelo `roteiros/codigo-gemini.md` e **sempre** manda o Gemini **entregar o código dentro de arquivo(s) para baixar** (um arquivo por módulo, com o caminho no nome, ex. `app-aluna/js/telas/x.js`; vários arquivos → um `.zip`). O dono baixa e **envia o(s) arquivo(s) aqui**; o Claude confere, encaixa e roda `preparar.js`. Nunca pedir código colado no texto. Continua valendo a regra de ouro: só gerar o prompt de código com autorização do dono.
- **Todo script ou roteiro novo vira orientação ao Gemini (regra permanente do dono, 31/12/2026)**: sempre que o Claude criar um prompt, roteiro ou script, gravar no projeto e apontar em `GEMINI.md` (o que é, quando usar); pedido de conteúdo entra também na tabela de `roteiros/fila-gemini.md`. Enviar ao `main`, para o Gemini ler.
- Roteiros ficam em `roteiros/` (um por tarefa). Modelo de referência: `ferramentas/roteiro-outra-ia.md` do Projeto-Sophie.

> Mantenha esta seção curta. Regras de um domínio vão no `CLAUDE.md` do subdiretório.

---

## 1. Modularização e Limite de Tamanho de Arquivo

- **Limite**: nenhum arquivo de código acima de **300 linhas**; ideal abaixo de **200**.
- **Ação corretiva**: ao ler um arquivo acima do limite, a primeira tarefa é **propor um plano de modularização** antes de qualquer outra edição.
- **Arquivos de dados** (linhas longas, gerados, bancos): o critério é o tamanho, não as linhas. Nunca ler inteiro; localizar com `grep` e ler só o trecho. Se as linhas forem enormes (o `grep` traz tudo), usar o **motor de item único** (seção 8): nunca ler nem dar `grep` nesses arquivos.
- **Exceções toleradas**: (listar aqui, com o motivo e a data da decisão do dono)
- **Novas funcionalidades**: já nascem em módulos pequenos, uma responsabilidade por arquivo.

## 2. Hierarquia de Contexto (CLAUDE.md)

- **Raiz**: só regras globais, comandos e convenções.
- **Subdiretórios**: um `CLAUDE.md` por pasta-chave, com as regras daquele domínio e suas exceções locais.
- **Concisão**: bullets e cabeçalhos; nada de prosa longa.

## 3. Edição e Leitura de Código

- **Edições cirúrgicas**: editar o trecho, não reescrever o arquivo.
- **Leitura sob demanda**: só os arquivos/trechos da tarefa, com `grep` e intervalos de linhas. O dono pode indicar arquivos com `@nome`.
- **Plano antes do código**: em tarefas complexas, descrever os passos e validar com o dono antes de mexer.
- **Motores para tarefas repetitivas**: se uma tarefa se repete (gerar, converter, conferir ou corrigir em lote), criar um script (motor) que a faça, em vez de refazê-la à mão a cada vez; depois, só rodar o motor e ler o resumo da saída (tipos na seção 8).

## 4. Higiene de Comandos

- **Silenciar** comandos barulhentos (`-q`, `--silent`) ou filtrar (`| grep -E "(FAIL|PASS|Error)"`).
- **Saída concisa**: nunca despejar logs inteiros no contexto.

## 5. Protocolo de Sessão

- **Mudança de assunto** → lembrar o dono de usar `/clear`.
- **Mesma tarefa, conversa longa** → sugerir `/compact` com direcionamento (ex.: `/compact mantenha as decisões e os arquivos alterados`).
- Só o dono pode executar `/clear` e `/compact`.

## 6. Vigia de Contexto

- **Alertar** quando: um arquivo em edição se aproxima de 300 linhas; a conversa acumula informação repetida; houver releitura desnecessária; a mesma tarefa for feita à mão pela 2ª ou 3ª vez (propor um motor, seção 8).
- **Como**: uma frase com o motivo + a ação (`/compact`, `/clear` ou modularizar).
- **Regra de ouro**: nunca editar arquivo acima do limite sem **perguntar** antes. A decisão é sempre do dono.

## 7. Manutenção deste Arquivo

- Manter abaixo de **200 linhas**; o excedente vai para os `CLAUDE.md` dos subdiretórios.
- Revisar a cada mudança estrutural (nova stack, módulo ou fluxo de build).

## 8. Motores e Automações

Motor = script que faz o trabalho pesado e devolve só um resumo curto. Criar quando a tarefa se repete; propor ao dono antes (plano aprovado), registrar em "Comandos úteis" (seção 0) e manter cada motor pequeno (seção 1). Tipos que valem a pena:

- **Comando único de build**: um script que roda tudo em ordem (montar, versionar, validar, gerar docs), cada etapa com `| tail -2`.
- **Validador/auditor**: confere dados em lote (formato, cálculo, unidades, links) e lista só os erros.
- **Gerador de conteúdo**: cria itens novos (questões, páginas, registros) a partir de dados mínimos, já conferidos.
- **Motor de teoria e de cálculo** (projetos com questões): um motor de cada tipo para todas as áreas + uma ficha de dados por área (erros típicos e ideias erradas comuns). Calibrar = editar a ficha. Receita: `motor-teoria.md` do protocolo-token.
- **Moldes e kit de peças**: partes prontas reaproveitáveis; o novo se monta com elas, nunca recopiando código.
- **Catálogo/índice**: gera um `.md` curto do que já existe (chave + frase), para achar o que reaproveitar sem abrir arquivos grandes.
- **Extrator de dados**: exporta só o pedaço necessário (ex.: JSON de um banco), em vez de ler o arquivo inteiro.
- **Motor de item único** (dados em linhas enormes): mostra um item pelo id (`ID`, `-c campos`), busca por texto (`--busca`), altera (`campo=texto`, `campo:=json`, `-x campo`) trocando só o trecho do item, com teste guardado. Receita: `motor-questao.md` do protocolo-token.
- **Correção em lote**: acha e corrige um mesmo erro em todos os arquivos de uma vez.
- **Gerados automáticos**: versão, tabelas do README, listas; nunca editar à mão (anotar na seção 0).
- **Testes guardados**: todo teste criado numa tarefa vira arquivo permanente (um por assunto, ex.: `testes/t_<assunto>`), nunca descartável. Antes de criar, procurar um teste existente e ampliá-lo; não reescrever testes que já existem.
- **Testes seletivos**: um mapa "arquivo alterado → testes ligados" escolhe só os testes fundamentais da tarefa (incluído ou modificado); teste novo entra no mapa na hora. Suíte completa só no fim da tarefa ou antes de publicar.
- **Ajudantes comuns de teste**: abrir navegador, simular serviço externo etc. num só módulo usado por todos os testes.
- **Revisão em lote**: capturas/relatórios de muitos itens de uma vez, em vez de um por um.
- **Memória do projeto**: listas de ideias e pendências (`IDEIAS.md`, `NOTAS.md`) para não redescobrir decisões. Quando passarem de ~150 linhas, mover o que já foi feito para um arquivo de histórico.
- **Travas e barra**: `.claude/settings.json` + `.claude/hooks/` impedem ler dados enormes direto e mostram o % do contexto usado (receita: `travas-e-barra.md` do protocolo-token).

## 9. Recursos de Apoio (criar quando o projeto pedir)

- **Modelos e exemplos**: esqueletos gerados por comando e uma pasta `exemplos/`; começar copiando, nunca do zero.
- **Cache de consultas externas**: guardar páginas/respostas da internet já consultadas e reusá-las, em vez de buscar de novo.
- **Lista de fontes confiáveis**: arquivo com os sites aceitos; dispensa pesquisar fontes a cada tarefa.
- **Registro do que já foi feito**: arquivo (ex.: `.jsonl`) com os itens já aplicados; não refazer nem reconferir.
- **Guias passo a passo**: receitas curtas em `.md` para cada processo repetido; seguir a receita em vez de redescobrir.
- **Fonte única da verdade**: cada lista (itens, páginas, configurações) num só arquivo, lido por todos os scripts.
- **Relatórios em arquivo**: saída longa vai para um `.md`/`.txt`; na conversa, só o resumo.


## 10. Dicas para o Dono (lembrar quando couber, em uma frase)

- Uma tarefa por conversa; `/clear` ao trocar de assunto.
- Indicar o arquivo com `@nome` quando souber qual é.
- Pedidos diretos ("faça X em Y"); responder "sim"/"não" às perguntas basta.
- Tarefa simples (corrigir um texto, trocar um valor): `/model` com Sonnet ou Haiku; Opus para planos e tarefas difíceis.
- Olhar a barra de contexto embaixo: perto de 50%, `/compact`; ao terminar o assunto, `/clear`.
- Decisões tomadas ficam anotadas (`NOTAS.md`), para não serem perguntadas de novo.

