# Notas — decisões tomadas

Para não perguntar de novo ao dono. Acima de ~150 linhas, mover o antigo para `HISTORICO.md`.

## 02/12/2026 — planejamento inicial
- **Nome**: Estude com a Clau. **Mascote**: Clau, a corujinha 🦉 (símbolo do conhecimento).
- **Formato**: PWA (preferência do dono). Uso principal: celular e tablet; às vezes notebook.
- **Público**: alunas do 5º ano; **2 alunas** por enquanto.
- **Matérias**: Português, Matemática, História, Geografia, Ciências, Ensino Religioso. Primeiro **só os temas da prova** (`MATRIZ.md`); o resto com o aviso "🦉 Ainda estamos construindo isso!".
- **Conteúdo**: temas do roteiro da escola + opção B (BNCC do 5º ano para completar). BNCC norteia textos e atividades, **foco nas habilidades**. PDF da BNCC enviado pelo dono (não guardado no repositório: 3 MB).
- **Quem escreve**: textos pelo dono no **Gemini**, a partir do roteiro do Claude; o Claude importa e confere com motores. Código: Claude; se o limite semanal acabar, roteiro para outra IA.
- **Painel do professor**: sem banco de dados, no modelo do Conta Comigo (relatório e tarefas por link).
- **PIN do painel**: definido pelo dono, **fica fora do Git**. Solução: o professor digita o PIN no 1º acesso; o painel guarda só o hash no aparelho. O número **não** é anotado em nenhum arquivo do projeto.
- **Extras aprovados**: ouvir em voz alta, estrelas e medalhas, imprimir resumão.
- **Protocolo-token**: cópia integral de `projeto-plataforma-de-fisica/.claude/skills/protocolo-token/` + barra de contexto.
- **Regra**: só codar com autorização do dono.
- **Avaliações**: Português 07/12 · Matemática 08/12 · História e Geografia 10/12 · Ciências + trabalho de Arte e Religião 14/12. O app começa a ser usado na semana de 07/12.

## 02/12/2026 — etapa 1
- **Conteúdo em JSON**, um arquivo por assunto (`app-aluna/conteudo/<materia>/<id>.json`). Só aparece para as alunas com `revisada: true` (dono aprova com `ferramentas/aprovar.js`).
- **Modo prévia** (`?previa=1`): para o dono testar assuntos ainda não revisados. Fica gravado no aparelho até `?previa=0`.
- **Revisão espaçada**: erro volta em 1 dia; acerto no caderno → 3 e depois 7 dias; sai com 2 acertos seguidos.
- **Estrelas**: 50% = 1, 70% = 2, 90% = 3 (melhor rodada). Rodada de prática: 10 questões (caderno primeiro, depois as não vistas).
- **Voz**: só o enunciado é lido (ler as alternativas na ordem do arquivo entregaria a certa).
- Sem fontes externas por enquanto (letra do sistema, arredondada quando houver); dá para guardar uma fonte em `vendor/` depois.

## 02/12/2026 — material de sala
- Fotos de folhas/livro recebidas (Português e Ciências). **Não vão para o Git** (têm nomes de alunas e da escola). Conteúdo transcrito sem nomes em `roteiros/material-sala/`.
- Novos assuntos da prova: verbo pôr, verbos auxiliares (LP); os animais e seus grupos (Ciências). Extras (`prova: false`, "Para saber mais"): AM/ÃO, sílaba tônica, adjetivos pátrios, locução adjetiva, cadeia alimentar. Dono pode confirmar se algum extra cai na prova.
- Caderno de fluência (2º ano) e "Encontrando palavras" viraram ideias de jogo (`ideias.md`).
- Texto oficial das habilidades: `app-aluna/conteudo/habilidades.json` (extraído do PDF da BNCC).
- 02/12: dono confirmou que os extras **também caem na prova** (AM/ÃO, sílaba tônica, adjetivos pátrios, locução adjetiva, cadeia alimentar): saíram de "Para saber mais". A seção continua no app para assuntos extras futuros.
- 02/12: o dono é **professor** (não professora): painel em `painel-professor/`, botão "Sou professor".

- 02/12/2026: depois de registrar um conteúdo do Gemini, o Claude já envia o prompt da próxima etapa (ver CLAUDE.md).

- 02/12/2026: **`ferramentas/ciclo.js`** (autorizado pelo dono para acelerar): um comando faz conserto de erros de digitação do JSON do Gemini (`"nivel 1,`, `"nivel": "2"`), importa, relatório, preparar, NOTAS, commit, push e imprime o próximo prompt. Para (sem gravar) se uma lacuna tiver mais de um `___`. Erros recorrentes do Gemini: `"nivel 1,` sem `":` (q08/q16) e lacuna com dois `___`.
- 02/12/2026: o dono pode revisar a q07 de `lp-sujeito-predicado` (alternativa "a lição para a turma" pode confundir). Aprovação pendente (`aprovar.js`): lp-verbo-por, lp-verbos-auxiliares, lp-sujeito-predicado.

## Aguardando Gemini
- **Prompts em lote** (decisão do dono, 02/12/2026): 3 assuntos num único prompt, resposta em 3 blocos JSON separados. Arquivos em `roteiros/lotes/` (feitos a partir de `roteiros/prompts/`, ainda sem motor; separar os 3 JSON e rodar `ciclo.js` em cada um).
  - `lote-1.md`: lp-am-ao, lp-adjetivos-patrios, lp-locucao-adjetiva — **importado em 02/12/2026, aguardando aprovação do dono**.
  - `lote-2.md`: lp-silaba-tonica, ma-quatro-operacoes, ma-comparar-fracoes — **importado em 02/12/2026, aguardando aprovação do dono**.
  - `lote-3.md`: ma-operacoes-fracoes, ma-porcentagem, ma-medidas — **importado em 02/12/2026, aguardando aprovação do dono**.
  - `lote-4.md`: hi-constituicao, ge-climas-brasil, ci-animais-grupos — **importado em 02/12/2026, aguardando aprovação do dono**.
  - `lote-5.md`: ci-invertebrados, ci-vertebrados, ci-cadeia-alimentar — **importado em 02/12/2026, aguardando aprovação do dono**.
- Já importados (aguardam aprovação do dono): ci-invertebrados, ci-vertebrados, ci-cadeia-alimentar, ci-animais-grupos, ge-climas-brasil, hi-constituicao, ma-operacoes-fracoes, ma-porcentagem, ma-medidas, lp-silaba-tonica, ma-quatro-operacoes, ma-comparar-fracoes, lp-am-ao, lp-adjetivos-patrios, lp-locucao-adjetiva, lp-pronomes-tratamento, lp-verbos, lp-verbos-1conj, lp-verbos-2conj, lp-verbo-por, lp-verbos-auxiliares, lp-sujeito-predicado.
- Proposta pendente: virar motor (`prompt-gemini.js --lote id1,id2,id3`), pois o lote é a 2ª vez feito à mão; precisa de autorização do dono (regra do código).
- 02/12/2026: lote 1 importado. Correções do Claude no JSON do Gemini: lp-am-ao q11 e q15 (ligar com itens repetidos), q20 (ordenar com 2 itens, ganhou o presente) e q19 (2 lacunas); lp-adjetivos-patrios q14 (2 lacunas). Ao revisar, conferir esses itens. Próximo: colar `roteiros/lotes/lote-2.md` no Gemini.
- 02/12/2026: lote 2 importado. Correção do Claude: lp-silaba-tonica q11 e q15 (ligar com itens repetidos; tirei o par repetido, q15 ganhou abóbora→bó). Matemática sem material de sala: conferir os cálculos nos relatórios. Próximo: colar o lote 3 (ma-operacoes-fracoes, ma-porcentagem, ma-medidas).
- 02/12/2026: lote 3 importado. Correções do Claude: ma-operacoes-fracoes q11 (ligar com '6' repetido; 2/3 de 9 virou 2/3 de 15 = 10) e q19 (história incoerente, reescrita). Observação: o assunto promete 'multiplicação de frações' no título mas só ensina soma, subtração e fração de quantidade. Próximo: lote 4 (hi-constituicao, ge-climas-brasil, ci-animais-grupos).
- 02/12/2026: lote 4 importado. Correção do Claude: ci-animais-grupos q15 (ligar com 2 pares; ganhou 'Baleia → Aquático'). LACUNAS DE CONTEÚDO a decidir com o dono: ge-climas-brasil não ensina os tipos de clima do Brasil (equatorial, tropical, semiárido, subtropical etc.), só tempo × clima e paisagens; hi-constituicao não traz datas nem exemplos concretos (ex.: 1988). Sem material de sala para os dois, pedir ao Gemini um reforço ou o dono passar o conteúdo da prova. Próximo: lote 5 (ci-invertebrados, ci-vertebrados, ci-cadeia-alimentar).
- 02/12/2026: lote 5 importado (os 22 assuntos da 1ª entrega estão no app, todos aguardando aprovação). Correções do Claude: ci-vertebrados q01 e ci-invertebrados q13 (faltava 1 frase em 'porque'; eu escrevi). Pendências: reforçar ge-climas-brasil e hi-constituicao; dono aprovar com aprovar.js; propor motor --lote + conserto automático no ciclo.js (autorização do dono).
- 02/12/2026: **V ou F equilibrado** (decisão do dono): eram 110 verdadeiras × 14 falsas; o Claude converteu 47 afirmações em falsas (agora 63 V × 61 F, ~50%). Regra gravada em `roteiros/conteudo-gemini.md` e nos lotes. Os 25 assuntos foram **aprovados** (revisada: true) pelo dono nesta data.
- 02/12/2026: **Motores autorizados e feitos** (dono): (1) `tests/navegador.mjs` testa o bloqueio com um índice simulado (vale com qualquer conteúdo real); (2) aviso de V ou F desequilibrado no `validar.js`; (3) `ciclo.js` aceita vários assuntos, encaixa sozinho (`lib/encaixe.js`), conserta erros repetidos (`lib/consertos.js`) e gera o próximo lote; (4) `prompt-gemini.js --lote` (`lib/lote.js`); (5) gancho `captura-gemini` salva a resposta colada em `roteiros/respostas/` e roda o diagnóstico. Testes guardados: `tests/ciclo.test.js`. Etapa 2 só depois de resolver História e Geografia (decisão do dono).
