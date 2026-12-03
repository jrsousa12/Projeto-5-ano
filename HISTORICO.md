# Histórico do projeto

Tudo o que foi feito, ajustado ou decidido, do mais novo para o mais antigo. **Gerado e mantido por
`node ferramentas/registro.js`** (não apagar linhas; para acrescentar: `--feito "texto"` ou `--resolver`).
Legenda: ✅ resolvido · 🔧 ajuste · 📥 conteúdo importado · 👍 aprovado · 📦 commit do Git
<!-- ultimo-commit: c42fd69 -->

## 03/12/2026
- 🔧 Matemática: 12 páginas do livro transcritas sem nomes em roteiros/material-sala (ma-medidas, ma-comparar-fracoes, ma-operacoes-fracoes, ma-quatro-operacoes); falta porcentagem
- 📦 `7e78aec` Gera lote 6 de prompts (ge-climas-brasil e hi-constituicao)
- 📦 `4bc88b6` Transcreve páginas do livro de Matemática (4 assuntos) sem nomes
- 📦 `c992dd7` Matemática: regra de usar somente o conteúdo das páginas; gera lotes 7 e 8
- 📦 `29a98e8` Matemática: pode complementar só com anos iniciais; regera lotes 9 e 10
- 📦 `d8a68bf` Matemática: corrige lista do que não usar e regera lotes 11 e 12
- 📥 Importado do Gemini: ma-operacoes-fracoes (20 questões)
- 📥 Importado do Gemini: ma-comparar-fracoes (20 questões)
- 📥 Importado do Gemini: ma-quatro-operacoes (20 questões)
- 📥 Importado do Gemini: ma-medidas (20 questões)
- 📦 `f73f6c2` Importa ma-operacoes-fracoes, ma-comparar-fracoes, ma-quatro-operacoes, ma-medidas (aguarda aprovação)
- ✅ Resolvido: Etapa 2: Matemática com questões de números sorteados (só depois da etapa 3, decisão do dono) — Motores de Matemática prontos: conferidor de contas (textos e gabaritos; ligado ao validar, ciclo e relatório) e gerador de questões sorteadas com erros típicos (15 modelos das páginas do livro; testado com 2 250 sorteios). Falta ligar no app.
- 📦 `dda7da4` Matemática: conferidor de contas (textos e gabaritos) ligado ao validador e ao relatório
- 🔧 Teste do navegador: troca a checagem da matéria Arte (removida) por um assunto sem conteúdo aberto pelo link
- 🔧 Roteiro do Gemini: regra de distratores (erro típico + porquê) em todas as questões de todas as matérias; porque obrigatório também na lacuna
- 📦 `aaa7f57` Matemática: motor de questões com números sorteados (erros típicos), amostra para o dono e conserto do teste da Arte
- ✅ Resolvido: Distratores: 112 lacunas já importadas estão sem 'porque'; com autorização do dono, (a) validar.js passa a exigir porque em multipla/lacuna e (b) prompt do Gemini para completar os porquês — Motor porques.js criado; validar avisa lacunas sem porquê (vira erro após completar)
- 📦 `e448377` Roteiro do Gemini: distratores de erro típico com porquê em todas as questões
- ✅ Resolvido: Completar 112 porquês das lacunas: 5 lotes em roteiros/porques/ (lote-1 enviado ao Gemini; ao colar a resposta, rodar porques.js --aplicar) — 112 porquês das lacunas escritos e aplicados (porques.js); validar sem avisos de lacuna
- 📦 `df9d537` Distratores: motor porques.js para explicar as alternativas erradas das lacunas
- 🔧 lp-verbo-por-q09 reescrita: enunciado com um momento único, só 'puseram' serve
- 📦 `437e101` Distratores: 112 porquês das lacunas escritos; validador agora exige porque em multipla e lacuna
- 👍 Aprovado pelo dono: ma-operacoes-fracoes
- 👍 Aprovado pelo dono: ma-comparar-fracoes
- 👍 Aprovado pelo dono: ma-quatro-operacoes
- 👍 Aprovado pelo dono: ma-medidas
- ✅ Resolvido: aprovação de ma-operacoes-fracoes, ma-comparar-fracoes, ma-quatro-operacoes, ma-medidas (assuntos aprovados)
- 📦 `ad44e35` lp-verbo-por-q09: enunciado reescrito para ter uma só resposta certa
- 📦 `c42fd69` Aprovados os 4 assuntos de matemática (frações, comparar frações, quatro operações, medidas)

## 02/12/2026
- 📦 `bee6e60` Planejamento inicial: CLAUDE.md, plano, matriz BNCC, funcionalidades, ideias e protocolo-token
- 📦 `a7e4a12` Etapa 1: app da aluna (PWA) com a Clau, motores de revisão e de produção, roteiro do Gemini e planejamento inicial
- 📦 `8f82161` Publicação: usar o ramo principal do repositório (não existe main)
- 📦 `9051c65` Material de sala no app: novos assuntos, transcrições e prompts prontos do Gemini
- 📦 `7a702b1` Publicação pelo ramo main
- 📦 `7b37db1` Extras do material de sala também caem na prova
- 📦 `529c56d` Professor, não professora: botão de entrada, pasta do painel e documentos
- 📦 `338d57f` Roteiro do Gemini: professor e autor
- 📦 `38cd8e4` Plano atualizado e situação automática com modelo indicado
- 📦 `4322a25` Importa o assunto Pronomes oblíquos (aguardando aprovação)
- 📦 `7e355a3` Registra regra: após importar conteúdo do Gemini, enviar o prompt da próxima etapa
- 📦 `37f854b` Registra regra: enviar o texto completo do prompt na conversa
- 📦 `371da77` Registra o ciclo do Gemini e a pendência atual
- 📦 `b8436c1` Importa conteúdo 'Pronomes de tratamento' (aguardando aprovação)
- 📦 `24c1e50` NOTAS: pendência atual é lp-verbos
- 📦 `3b9ef98` Importa assunto lp-verbos (20 questões, não revisado)
- 📦 `1de4b04` Importa lp-verbos-1conj (Gemini) e gera relatório de revisão
- 📦 `f6e6a9f` Importa lp-verbos-2conj (Gemini) e gera relatório de revisão
- 📦 `6922153` Importa lp-verbos-3conj (Gemini) e gera relatório de revisão
- 📦 `e275c59` Importa conteúdo lp-verbo-por (aguarda aprovação)
- 📦 `7d7877a` Importa conteúdo lp-verbos-auxiliares (aguarda aprovação)
- 📦 `94456cf` Importa conteúdo lp-sujeito-predicado (aguarda aprovação)
- 📦 `50f01fa` Importa conteúdo lp-sujeito-predicado (aguarda aprovação)
- 📦 `dfe334f` Adiciona ferramentas/ciclo.js (ciclo do Gemini em um comando)
- 📦 `3046e51` Registra decisões e pendências no NOTAS.md (ciclo.js, aprovações, próximo prompt)
- 📦 `61c581e` Registra prompts em lote (3 assuntos por prompt) em roteiros/lotes e pendências no NOTAS.md
- 📦 `5b05be4` Importa lote 1 (lp-am-ao, lp-adjetivos-patrios, lp-locucao-adjetiva), aguardam aprovação
- 📦 `1543422` Importa lote 2 (lp-silaba-tonica, ma-quatro-operacoes, ma-comparar-fracoes), aguardam aprovação
- 📦 `5c6fd31` Registra lote 3 de prompts
- 📦 `1c5bb7e` Lote 3: reforça no prompt as regras de lacuna, ligar e ordenar
- 📦 `4622eda` Importa lote 3 (ma-operacoes-fracoes, ma-porcentagem, ma-medidas) e registra lote 4
- 📦 `322caf7` Importa ma-operacoes-fracoes (lote 3), aguarda aprovação
- 📦 `6797335` Importa lote 4 (hi-constituicao, ge-climas-brasil, ci-animais-grupos) e registra lote 5
- 📦 `8c8a387` Lote 5: remove nota de ilustrações do prompt
- 📦 `84fec20` Importa lote 5 (ci-invertebrados, ci-vertebrados, ci-cadeia-alimentar), aguardam aprovação
- 📦 `6c44e11` Equilibra V ou F (50%), aprova os 25 assuntos e atualiza etapas e notas
- 📦 `e801ce0` Motores do ciclo do Gemini: vários assuntos, encaixe, consertos, lote e gancho de captura
- 📦 `faf7423` Registra a situação e as pendências no NOTAS.md e no CLAUDE.md antes do /clear
- 🔧 Lotes 1 a 5 (`roteiros/lotes/`) importados. Correções do Claude nos JSON do Gemini: ligar com itens repetidos, ordenar curto, lacuna com 2 `___`, `porque` faltando, histórias incoerentes (ma-operacoes-fracoes q19) — hoje o `ciclo.js` conserta isso sozinho.
- 🔧 **V ou F equilibrado** (decisão do dono): 47 afirmações viraram falsas. Regra gravada em `roteiros/conteudo-gemini.md` (vale para todo prompt).
- 🔧 **Motores autorizados e feitos**: teste de navegador com índice simulado; aviso de V ou F no `validar.js`; `ciclo.js` com vários assuntos (`lib/blocos.js`, `lib/encaixe.js`, `lib/consertos.js`); `prompt-gemini.js --lote` (`lib/lote.js`); gancho `captura-gemini`; `situacao.js` prioriza a etapa em andamento. Testes guardados: `tests/ciclo.test.js` (19 testes no total).
- 🔧 Dica de protocolo: respostas do Gemini são grandes; uma conversa por lote e `/clear` depois.
- 🔧 Motor de registro criado (registro.js + lib/historico.js + lib/pendencias.js): fila única de pendências, próxima tarefa no topo do CLAUDE.md e do NOTAS.md, histórico com todos os commits; ligado ao preparar, ciclo, aprovar e PLANO
- 📦 `481be38` Motor de registro: próxima tarefa no topo do CLAUDE.md e do NOTAS.md e HISTORICO.md com tudo o que muda
- 📦 `3192a9c` Histórico: registra o commit do motor de registro
- 🔧 Botão de pausar a leitura da Clau: 🔊 vira ⏸️ ao ler e ▶️ quando pausado (continua da frase em que parou); teste em tests/voz.mjs. Nova matéria Educação Física (⚽) com o assunto ef-campo-taco (EF35EF05, EF35EF06) e transcrição do quadro de 16/11.
- 📦 `ce2e4fa` Botão de pausar a leitura da Clau e nova matéria Educação Física
- 📥 Importado do Gemini: ef-campo-taco (20 questões)
- 🔧 ef-campo-taco reforçado: 8 cartões mais completos (posições, bases e pontos, eliminação, críquete, taco/bets, esporte profissional × lazer, estratégias) e 30 questões (+10); relatório refeito, aguarda aprovação do dono
- 📦 `7ee444a` Importa ef-campo-taco (aguarda aprovação)
- 👍 Aprovado pelo dono: ef-campo-taco
- ✅ Resolvido: aprovação de ef-campo-taco (assuntos aprovados)
- 🔧 Aprovado o assunto ef-campo-taco (Educação Física) pelo dono; agora aparece para as alunas
- 📦 `7e4d372` Ed. Física: campo e taco mais completo (8 cartões, 30 questões)
- 📦 `f2e902a` Aprova ef-campo-taco (Educação Física) e atualiza situação do projeto
- 🔧 Educação Física: +30 questões (q31–q60) em ef-campo-taco; limite do validador subiu de 40 para 60 questões por assunto
- 📦 `1e362b2` Educação Física: mais 30 questões em ef-campo-taco e limite do validador em 60
- 🔧 Removidas as matérias Arte e Ensino Religioso (pedido do dono)
- 📦 `d633fbd` Remove as matérias Arte e Ensino Religioso
- 🔧 Faixa 'Instalar o app' aparece logo ao abrir o link (Android: botão; iPhone: instrução), dispensável por 3 dias
- 📦 `2b1d7a4` Faixa de instalação do app logo ao abrir o link
