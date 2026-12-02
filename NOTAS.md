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

## Situação em 02/12/2026 (fim da conversa; ler antes de continuar)
- **No ar (ramo `main`, GitHub Pages)**: os 25 assuntos da 1ª entrega (14 LP, 5 MA, 1 HI, 1 GE, 4 CI), 500 questões, **todos aprovados** (`revisada: true`). V ou F equilibrado (63 V × 61 F).
- **Ramo de trabalho**: `ccr-a207a4ed-wk888z` = `main` (tudo enviado).
- **Fluxo novo do Gemini** (ver CLAUDE.md, "Comandos úteis"): o dono cola a resposta na conversa → gancho `captura-gemini` salva em `roteiros/respostas/` e mostra o diagnóstico → Claude roda `node ferramentas/ciclo.js <arquivo>` (nunca reescrever o JSON à mão). Se o aviso "🦉 Resposta do Gemini salva…" não aparecer, o dono abre `/hooks` uma vez ou começa conversa nova. Assunto que já existe só é trocado com `--substituir`.

## Aguardando o dono (próxima conversa)
- **Etapa 3 (atual; modelo Sonnet): reforçar `ge-climas-brasil` e `hi-constituicao`**, que têm pouco conteúdo (prova de HI e GE em 10/12):
  - `ge-climas-brasil` não ensina os **tipos de clima do Brasil** (equatorial, tropical, semiárido, subtropical…); só tempo × clima, relevo, solo e paisagens.
  - `hi-constituicao` é genérico: sem a **Constituição de 1988**, sem exemplos concretos de direitos.
  - Dono vai **enviar material aos poucos** (opção a: o que a professora deu em aula, transcrito sem nomes em `roteiros/material-sala/<id>.md`). Sem material, opção b: prompt de reforço só com a BNCC.
  - Depois: gerar o prompt (`prompt-gemini.js <id>` ou `--lote ge-climas-brasil,hi-constituicao`), mandar o texto completo ao dono e importar a resposta com `--substituir`.
- **Etapa 2 (Matemática com números sorteados)** só depois da etapa 3 (decisão do dono).
- Conferir com o dono: `lp-am-ao` q01 (alternativas "-ei" e "-ará" estranhas), `ma-medidas` q09 (alternativa "15h80"), `ma-operacoes-fracoes` promete "multiplicação" no título mas não ensina.

## Histórico resumido de 02/12/2026
- Lotes 1 a 5 (`roteiros/lotes/`) importados. Correções do Claude nos JSON do Gemini: ligar com itens repetidos, ordenar curto, lacuna com 2 `___`, `porque` faltando, histórias incoerentes (ma-operacoes-fracoes q19) — hoje o `ciclo.js` conserta isso sozinho.
- **V ou F equilibrado** (decisão do dono): 47 afirmações viraram falsas. Regra gravada em `roteiros/conteudo-gemini.md` (vale para todo prompt).
- **Motores autorizados e feitos**: teste de navegador com índice simulado; aviso de V ou F no `validar.js`; `ciclo.js` com vários assuntos (`lib/blocos.js`, `lib/encaixe.js`, `lib/consertos.js`); `prompt-gemini.js --lote` (`lib/lote.js`); gancho `captura-gemini`; `situacao.js` prioriza a etapa em andamento. Testes guardados: `tests/ciclo.test.js` (19 testes no total).
- Dica de protocolo: respostas do Gemini são grandes; uma conversa por lote e `/clear` depois.
