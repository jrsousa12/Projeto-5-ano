# Notas — decisões tomadas

<!-- PROXIMA:INICIO (gerado por ferramentas/registro.js; não editar à mão) -->
## 👉 Próxima tarefa (ler primeiro)
**Dono: ler os relatórios em `relatorios/` e aprovar ma-quatro-operacoes → `node ferramentas/aprovar.js <id>`**
- Modelo indicado: **Haiku** (só rodar o aprovar.js depois que o dono ler o relatório). Trocar com `/model`.

### Depois, nesta ordem
2. Dono: ler os relatórios em `relatorios/` e aprovar ma-medidas → `node ferramentas/aprovar.js <id>` — modelo **Haiku**
3. Dono: ler os relatórios em `relatorios/` e aprovar ma-saeb-d25-decimais → `node ferramentas/aprovar.js <id>` — modelo **Haiku**
4. Dono: ler os relatórios em `relatorios/` e aprovar ma-saeb-d10-trocas, ma-saeb-d23-precos → `node ferramentas/aprovar.js <id>` — modelo **Haiku**
5. Dono: ler os relatórios em `relatorios/` e aprovar ma-saeb-d15-decompor, ma-saeb-d16-multiplicar → `node ferramentas/aprovar.js <id>` — modelo **Haiku**
6. Dono: ler os relatórios em `relatorios/` e aprovar ma-saeb-d6-estimar, ma-saeb-d13-ordens → `node ferramentas/aprovar.js <id>` — modelo **Haiku**
7. Dono: ler os relatórios em `relatorios/` e aprovar ma-saeb-d14-reta, ma-saeb-d28-graficos → `node ferramentas/aprovar.js <id>` — modelo **Haiku**
8. Gemini: fazer os 7 pacotes de roteiros/fila-gemini.md, começando pelo pacote 1 (lote-19), e enviar cada resposta aqui (pacotes 6 e 7 entram com ciclo.js --acrescentar) — modelo **Sonnet**
9. Dono: ler os relatórios em `relatorios/` e aprovar ma-saeb-d3-poligonos, ma-saeb-d5-ampliar → `node ferramentas/aprovar.js <id>` — modelo **Haiku**
10. Dono: ler os relatórios em `relatorios/` e aprovar ma-saeb-d1-mapas, ma-saeb-d2-solidos → `node ferramentas/aprovar.js <id>` — modelo **Haiku**
11. Dono: ler os relatórios em `relatorios/` e aprovar lp-saeb-d5-imagem → `node ferramentas/aprovar.js <id>` — modelo **Haiku**
12. Dono: ler os relatórios em `relatorios/` e aprovar lp-saeb-d14-pontuacao, lp-saeb-d15-comparar → `node ferramentas/aprovar.js <id>` — modelo **Haiku**
13. Dono: ler os relatórios em `relatorios/` e aprovar lp-saeb-d12-conectivos, lp-saeb-d13-humor → `node ferramentas/aprovar.js <id>` — modelo **Haiku**
14. Dono: ler os relatórios em `relatorios/` e aprovar lp-saeb-d9-finalidade, lp-saeb-d11-fato-opiniao → `node ferramentas/aprovar.js <id>` — modelo **Haiku**
15. Dono: ler os relatórios em `relatorios/` e aprovar lp-saeb-d7-enredo, lp-saeb-d8-causa → `node ferramentas/aprovar.js <id>` — modelo **Haiku**
16. Dono: decidir se as 1901 questões de 2º e 3º ano do Ler e Brincar entram na trilha de reforço (faltam o porquê das erradas e os textos de estudo, com o Gemini) — modelo **—**

_Resolveu? `node ferramentas/registro.js --resolver 1 "o que foi feito"` (tira daqui, grava no `HISTORICO.md` e traz a próxima)._
<!-- PROXIMA:FIM -->

Para não perguntar de novo ao dono. Acima de ~150 linhas, mover o antigo para `HISTORICO.md`.

## 30/12/2026 — etapa 10.5, item 5 (leitura que falta)
- **Fila do Gemini no repositório (30/12, dono)**: o Gemini do dono lê o repositório. A entrada é `roteiros/fila-gemini.md` (7 pacotes: lotes 19 a 23 e dois `-mais`). O dono só manda a mensagem curta "leia roteiros/fila-gemini.md e faça o pacote N". Pacote novo → pôr na tabela. O `ciclo.js` reaproveita o lote que já existe com os mesmos assuntos.
- 8 assuntos de leitura cadastrados (D7, D8, D9, D11 a D15), sem conteúdo ainda. Vão ao Gemini de 2 em 2; o `ciclo.js` gera o lote seguinte sozinho.
- **Conferir com a BNCC original**: os textos de EF15LP01, EF35LP26, EF35LP29, EF05LP04, EF05LP07, EF05LP10, EF05LP15 e EF05LP16 em `habilidades.json` foram escritos sem acesso ao documento (rede bloqueada).
- **Figuras nas questões: autorizadas pelo dono e prontas (30/12)**. A questão guarda só os dados (`figura`); o app desenha: tabela, gráfico de colunas, reta numérica, malha, mapa, formas, tirinha e cartaz (as duas últimas com emojis). 7 assuntos cadastrados: LP D5 e Matemática D1, D2, D3+D4, D5, D14+D22, D27+D28.
- **Também a conferir com a BNCC original**: EF15LP04, EF15LP14, EF05MA01, EF05MA02, EF05MA14 a EF05MA18 e EF05MA24.
- **Matemática só com texto: cadastrada (30/12)**: D6, D13, D15, D16, D10, D23 e D25, um assunto para cada (`ma-saeb-*`). Depois do lote-19, o `ciclo.js` gera os lotes deles de 2 em 2, sozinho.
- **Mais questões de D8, D9, D11 (`ma-medidas`) e D20 (`ma-quatro-operacoes`)**: prompts prontos em `roteiros/prompts/<id>-mais.md`; a resposta entra com `ciclo.js <arquivo> --acrescentar`. Cada questão traz o campo `descritor`, que manda na ligação. Focos em `ferramentas/lib/prompt-mais.js`.
- **Limite respeitado nesses pedidos**: as regras do material de sala. D8 só com hora, minuto e segundo; D20 sem combinações, proporção nem fileiras e colunas (não estão nas páginas do livro). Para cobrir isso, o dono precisa liberar.
- Editor do professor: questão com texto de leitura ou figura não vira modelo (o formulário não guarda os dois, e a pergunta chegaria à aluna sem eles).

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
