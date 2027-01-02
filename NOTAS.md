# Notas — decisões tomadas

<!-- PROXIMA:INICIO (gerado por ferramentas/registro.js; não editar à mão) -->
## 👉 Próxima tarefa (ler primeiro)
**Banco A3: painel de controle do dono (escolas, turmas, criar contas da equipe e das coordenações, crianças, registro de acessos), PLANO-BANCO.md §10; aguarda o dono autorizar**
- Modelo indicado: **—** (). Trocar com `/model`.

### Depois, nesta ordem
2. Dono: conferir no celular o nome Bora Estudar!, o ícone novo e a escolha do bichinho (reinstalar o app se o nome antigo continuar) — modelo **Haiku**

_Resolveu? `node ferramentas/registro.js --resolver 1 "o que foi feito"` (tira daqui, grava no `HISTORICO.md` e traz a próxima)._
<!-- PROXIMA:FIM -->

Para não perguntar de novo ao dono. Acima de ~150 linhas, mover o antigo para `HISTORICO.md`.

## 30/12/2026 — etapa 10.5, item 5 (leitura que falta)
- **Fila do Gemini no repositório (30/12, dono)**: o Gemini do dono lê o repositório. A entrada é `roteiros/fila-gemini.md` (7 pacotes: lotes 19 a 23 e dois `-mais`). O dono só manda a mensagem curta "leia roteiros/fila-gemini.md e faça o pacote N". Pacote novo → pôr na tabela. O `ciclo.js` reaproveita o lote que já existe com os mesmos assuntos.
- 8 assuntos de leitura cadastrados (D7, D8, D9, D11 a D15), sem conteúdo ainda. Vão ao Gemini de 2 em 2; o `ciclo.js` gera o lote seguinte sozinho.
- **Conferir com a BNCC original**: os textos de EF15LP01, EF35LP26, EF35LP29, EF05LP04, EF05LP07, EF05LP10, EF05LP15 e EF05LP16 em `habilidades.json` foram escritos sem acesso ao documento (rede bloqueada).
- **Figuras nas questões: autorizadas pelo dono e prontas (30/12)**. A questão guarda só os dados (`figura`); o app desenha: tabela, gráfico de colunas, reta numérica, malha, mapa, formas, tirinha e cartaz (as duas últimas com emojis). 7 assuntos cadastrados: LP D5 e Matemática D1, D2, D3+D4, D5, D14+D22, D27+D28.
- **Conferido em 01/01/2027 (dessas duas listas)**: os 18 textos são iguais aos do PDF oficial. Fonte guardada em `ferramentas/fichas/bncc-oficial.json` (LP e Matemática do 1º ao 5º ano, trazida do Ler e Brincar): **não pedir o PDF de novo** para essas matérias.
- **Também a conferir com a BNCC original**: EF15LP04, EF15LP14, EF05MA01, EF05MA02, EF05MA14 a EF05MA18 e EF05MA24.
- **Matemática só com texto: cadastrada (30/12)**: D6, D13, D15, D16, D10, D23 e D25, um assunto para cada (`ma-saeb-*`). Depois do lote-19, o `ciclo.js` gera os lotes deles de 2 em 2, sozinho.
- **Mais questões de D8, D9, D11 (`ma-medidas`) e D20 (`ma-quatro-operacoes`)**: prompts prontos em `roteiros/prompts/<id>-mais.md`; a resposta entra com `ciclo.js <arquivo> --acrescentar`. Cada questão traz o campo `descritor`, que manda na ligação. Focos em `ferramentas/lib/prompt-mais.js`.
- **Limite respeitado nesses pedidos**: as regras do material de sala. D8 só com hora, minuto e segundo; D20 sem combinações, proporção nem fileiras e colunas (não estão nas páginas do livro). Para cobrir isso, o dono precisa liberar.
- Editor do professor: questão com texto de leitura ou figura não vira modelo (o formulário não guarda os dois, e a pergunta chegaria à aluna sem eles).

## 01/01/2027 — questões de 2º e 3º ano no reforço (plano aprovado pelo dono; etapa 1 feita)
- Dono decidiu: **entram**. Fonte: repositório Ler e Brincar, **6729 questões em 39 temas** (o 1901 era de um documento antigo de lá). Todas com 3 alternativas e explicação; nenhuma com "porquê" das erradas.
- **Servem à trilha** (têm descritor do Saeb): 22 temas, 3986 questões, 18 descritores. **Ficam fora** por ora: 17 temas, 2743 questões (rimas, sílabas, ordem alfabética, ortografia, acentos, classes de palavras, sequências): a trilha anda por descritor.
- **Proposta**: 30 questões por tema (10 de cada nível quando houver) = 660, de preferência as que não dependem de desenho. Passo novo na trilha, "🪜 Degrau", só para quem começou no nível mais baixo ou não bateu a meta: 5 questões do 2º/3º ano e depois volta ao passo do 5º ano. Não entram em simulado, prova, missão nem estatística do 5º ano.
- **Etapas**: (1) motor que escolhe e converte as 660, escondidas; (2) Gemini escreve o porquê das erradas (1320 frases) e os textos de estudo dos 22 temas; (3) conferir e dono aprovar; (4) passo "Degrau" na trilha e no painel, com testes.
- **Etapa 1 feita**: `ferramentas/reforco.js` gravou as 660 em `roteiros/reforco/` (19 descritores). O Claude leu todas as escolhidas; as ruins ficaram em `fora`, com o motivo, na ficha `ferramentas/fichas/reforco.json`. "Comparar números" ficou em D13 (não D14); dentro de um tema, a pergunta pode mudar o descritor (regras na ficha).
- **Etapa 2, pedidos prontos**: 11 pacotes de 2 temas em `roteiros/prompts/reforco-N.md`, na `roteiros/fila-gemini.md`. O Gemini devolve cada porquê junto do texto da errada; se ele trocar ou mudar uma alternativa, o motor avisa e não grava. Regra dos textos: nunca dizer à aluna que é matéria de 2º/3º ano.
- **Etapa 4 feita (01/01/2027)**: o dono aprovou os 22 temas; passo "🪜 Degrau" na trilha e no painel (detalhes em `app-aluna/RECURSOS.md`). Os temas moraram em `roteiros/reforco/` e agora ficam em `app-aluna/conteudo/reforco/`.
- **Etapa 3, respostas encaixadas (01/01/2027)**: 22 temas completos em `roteiros/reforco/`, `revisada: false`. Consertos depois da leitura: 1 questão com duas respostas certas (`rf-ef02ma01-q12`, a errada 19 virou 32), 1 enunciado que citava o 2º ano (`rf-ef02ma06-q30`), porquês com o caminho do erro trocado e exemplos que entregavam questões. **Não usar `--refazer`**: apagaria porquês e consertos.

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
- **Entrada do painel (02/01/2027)**: e-mail e senha no lugar do PIN. O aparelho lembra o login até Sair e abre sem internet (até 30 dias sem conferir); dados separados por conta; apagar cadastro pede a senha de novo. O PIN antigo só serve para trazer, uma vez, os dados que já estavam no aparelho.
- **Extras aprovados**: ouvir em voz alta, estrelas e medalhas, imprimir resumão.
- **Protocolo-token**: cópia integral de `projeto-plataforma-de-fisica/.claude/skills/protocolo-token/` + barra de contexto.
- **Regra**: só codar com autorização do dono.
- **Datas de prova: removidas (dono)**. O ano letivo encerrou; o app é preparado para o próximo (fevereiro ou março). `materias.json` usa `"temProva": true` (entra no simulado geral e nos troféus). Datas novas chegam pelo calendário do painel do professor.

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
