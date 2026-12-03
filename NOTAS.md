# Notas — decisões tomadas

<!-- PROXIMA:INICIO (gerado por ferramentas/registro.js; não editar à mão) -->
## 👉 Próxima tarefa (ler primeiro)
**Dono: ler os relatórios em `relatorios/` e aprovar ma-operacoes-fracoes, ma-comparar-fracoes, ma-quatro-operacoes, ma-medidas → `node ferramentas/aprovar.js <id>`**
- Modelo indicado: **Haiku** (só rodar o aprovar.js depois que o dono ler o relatório). Trocar com `/model`.

### Depois, nesta ordem
2. Etapa 3: reforçar `ge-climas-brasil` e `hi-constituicao` (prova de História e Geografia em 10/12) — modelo **Sonnet**
   - `ge-climas-brasil` não ensina os tipos de clima do Brasil (equatorial, tropical, semiárido, subtropical…); só tempo × clima, relevo, solo e paisagens.
   - `hi-constituicao` é genérico: falta a Constituição de 1988 e exemplos concretos de direitos.
   - O dono vai enviar o material de aula aos poucos: transcrever sem nomes em `roteiros/material-sala/<id>.md` e só gerar o prompt quando ele disser que terminou (sem material: prompt de reforço só com a BNCC).
   - Depois: `node ferramentas/prompt-gemini.js --lote ge-climas-brasil,hi-constituicao`, mandar o texto completo ao dono e importar a resposta com `ciclo.js <arquivo> --substituir`.
3. Conferir com o dono 3 pontos do conteúdo — modelo **Haiku**
   - `lp-am-ao` q01: alternativas "-ei" e "-ará" estranhas.
   - `ma-medidas` q09: alternativa errada "15h80" (horário que não existe).
   - `ma-operacoes-fracoes`: o título promete "multiplicação de frações", mas o conteúdo não ensina.
4. Etapa 2: ligar no app as questões com números sorteados (motor pronto; dono lê relatorios/amostra-sorteio.md e decide onde entram: prática, revisão ou 'Treino de contas') — modelo **Opus**
5. Distratores: 112 lacunas já importadas estão sem 'porque'; com autorização do dono, (a) validar.js passa a exigir porque em multipla/lacuna e (b) prompt do Gemini para completar os porquês — modelo **Opus**

_Resolveu? `node ferramentas/registro.js --resolver 1 "o que foi feito"` (tira daqui, grava no `HISTORICO.md` e traz a próxima)._
<!-- PROXIMA:FIM -->

Para não perguntar de novo ao dono. Acima de ~150 linhas, mover o antigo para `HISTORICO.md`.

## 02/12/2026 — planejamento inicial
- **Nome**: Estude com a Clau. **Mascote**: Clau, a corujinha 🦉 (símbolo do conhecimento).
- **Formato**: PWA (preferência do dono). Uso principal: celular e tablet; às vezes notebook.
- **Público**: alunas do 5º ano; **2 alunas** por enquanto.
- **Matérias**: Português, Matemática, História, Geografia, Ciências (Arte e Ensino Religioso removidos em 02/12/2026, decisão do dono). Primeiro **só os temas da prova** (`MATRIZ.md`); o resto com o aviso "🦉 Ainda estamos construindo isso!".
- **Conteúdo**: temas do roteiro da escola + opção B (BNCC do 5º ano para completar). BNCC norteia textos e atividades, **foco nas habilidades**. PDF da BNCC enviado pelo dono (não guardado no repositório: 3 MB).
- **Quem escreve**: textos pelo dono no **Gemini**, a partir do roteiro do Claude; o Claude importa e confere com motores. Código: Claude; se o limite semanal acabar, roteiro para outra IA.
- **Painel do professor**: sem banco de dados, no modelo do Conta Comigo (relatório e tarefas por link).
- **PIN do painel**: definido pelo dono, **fica fora do Git**. Solução: o professor digita o PIN no 1º acesso; o painel guarda só o hash no aparelho. O número **não** é anotado em nenhum arquivo do projeto.
- **Extras aprovados**: ouvir em voz alta, estrelas e medalhas, imprimir resumão.
- **Protocolo-token**: cópia integral de `projeto-plataforma-de-fisica/.claude/skills/protocolo-token/` + barra de contexto.
- **Regra**: só codar com autorização do dono.
- **Avaliações**: Português 07/12 · Matemática 08/12 · História e Geografia 10/12 · Ciências 14/12. O app começa a ser usado na semana de 07/12.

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
