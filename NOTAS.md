# Notas — decisões tomadas

<!-- PROXIMA:INICIO (gerado por ferramentas/registro.js; não editar à mão) -->
## 👉 Próxima tarefa (ler primeiro)
**Colar no Gemini o roteiros/lotes/lote-12.md (leitura D7 e D8) e enviar a resposta; depois D9/D11, D12/D13 e D14/D15 (o ciclo.js gera os lotes)**
- Modelo indicado: **Opus** (plano, decisões pedagógicas e de estrutura). Trocar com `/model`.

### Depois, nesta ordem
2. Etapa 10.5, item 5: conteúdo que falta (LP: D5, D7, D8, D9, D11 a D15; Matemática: 16 descritores e mais questões de D8, D9, D11 e D20) — modelo **Opus**
3. Painel: tabela 'Assuntos' do relatório passa da largura do celular (já era assim antes) — modelo **Opus**

_Resolveu? `node ferramentas/registro.js --resolver 1 "o que foi feito"` (tira daqui, grava no `HISTORICO.md` e traz a próxima)._
<!-- PROXIMA:FIM -->

Para não perguntar de novo ao dono. Acima de ~150 linhas, mover o antigo para `HISTORICO.md`.

## 30/12/2026 — etapa 10.5, item 5 (leitura que falta)
- 8 assuntos de leitura cadastrados (D7, D8, D9, D11 a D15), sem conteúdo ainda. Vão ao Gemini de 2 em 2; o `ciclo.js` gera o lote seguinte sozinho.
- **Conferir com a BNCC original**: os textos de EF15LP01, EF35LP26, EF35LP29, EF05LP04, EF05LP07, EF05LP10, EF05LP15 e EF05LP16 em `habilidades.json` foram escritos sem acesso ao documento (rede bloqueada).
- **D5 (texto com imagem) e parte da Matemática (D1 a D5, D14, D22, D27, D28) precisam de figura, tabela ou gráfico na questão**: o app ainda não tem isso; exige código e autorização do dono. O resto da Matemática só precisa de texto.

## 30/12/2026 — etapa 11 (calendário)
- Dono aprovou: **um calendário só para as duas alunas**; link com o **calendário inteiro** (não um link por prova: corrigir ou apagar ficaria confuso); prazo opcional nas tarefas; pais veem no aparelho da aluna até a etapa 13.

## 05/12/2026 — motor especialista (revisor automático)
- Dono pediu um revisor automático de questões de todas as matérias (fatos, gabarito × explicação, linguagem do 5º ano, ortografia, quase iguais, habilidade × matéria, nota de risco). Versão **sem internet**: só regras e fichas em `ferramentas/fichas/especialista/`; só avisa.
- **Internet fica desligada** (decisão do dono). **Possibilidade futura**: opção `--internet` que manda as questões ao Gemini por chave de API (chave fora do repositório, guardada no ambiente) ou gera lotes de revisão para colar no Gemini; respostas guardadas em cache; a publicação nunca depende disso. Sites (Wikipédia etc.) descartados.

## 04/12/2026 — etapa 6
- Dono escolheu: sem assuntos novos da BNCC por enquanto (todos os temas da prova já estão no app); recursos do `funcionalidades.md`; **na ordem das provas** (LP 07/12 → MA 08/12 → HI/GE 10/12 → CI 14/12).
- A prova de **Educação Física já aconteceu** (o assunto continua no app para revisar).
- Proposta da etapa 6 em `PLANO.md`; o código só começa com o "sim" do dono.

## 04/12/2026 — código também vai pelo Gemini, em arquivo
- Quando o prompt for de **código**, o Gemini deve **entregar arquivo(s) para baixar** (ou `.zip`), nunca código colado no chat. O dono baixa e envia o arquivo aqui; o Claude confere, encaixa e testa. Modelo: `roteiros/codigo-gemini.md`.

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
- **Avaliações** (06/12: Português e Matemática adiadas, sem data; `provaAdiada` em `materias.json`, trocar por `prova` quando houver data): Português 10/12 · Matemática 09/12 · História e Geografia 15/12 · Ciências 14/12. O app começa a ser usado na semana de 07/12.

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
