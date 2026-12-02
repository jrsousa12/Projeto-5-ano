# Plano — Estude com a Clau 🦉

Só o que falta fazer e os planos futuros. Decisões ficam em `NOTAS.md`.
Regra: **nenhum código sem autorização do dono.** Cada etapa termina com algo para o dono aprovar.

## Visão
PWA para as alunas do 5º ano estudarem para as avaliações finais, pelo **celular ou tablet** (às vezes notebook), offline, com a **Clau** guiando. A professora acompanha pelo **painel sem banco de dados**.

## Arquitetura (igual ao Conta Comigo e ao 9º ano)
- `index.html` (entrada: **Sou aluna** / **Sou professora**), `app-aluna/`, `painel-professora/`, cada um com `manifest`, `sw.js`, `css/`, `js/`, `icons/`.
- O painel lê o conteúdo da pasta da aluna (uma cópia só).
- Progresso no `localStorage` da aluna; **cópia de segurança por código**.
- **Relatório por link**: aluna → WhatsApp → `painel-professora/#r=<relatório>`; painel guarda histórico das alunas no aparelho da professora.
- **Tarefas por link**: professora → `app-aluna/#t=<tarefa>`; a situação volta no próximo relatório.
- **PIN do painel**: criado pela professora no 1º acesso; guardado só no aparelho (hash). Nunca no Git.

## App da aluna
- **Início**: Clau dá boas-vindas, tarefa da professora, "Revisar hoje", contagem para a próxima prova, 6 cartões de matéria.
- **Matéria**: assuntos da prova em destaque, estrelas e progresso. Matéria/assunto ainda vazio → "🦉 Ainda estamos construindo isso!".
- **Assunto** (sempre na mesma ordem): 🎯 O que vou aprender (habilidade em linguagem de criança) → 📖 Explicação em cartões → 💡 Fique de olho! → 🔑 Palavras-chave → ✏️ Vamos praticar → 🧠 Resumão.
- **Simulado da prova** por matéria (tema da data marcada) e simulado geral.
- **Extras**: 🔊 ouvir o texto (voz do aparelho), ⭐ estrelas e medalhas, 🖨️ imprimir resumão.
- **Tipos de questão**: múltipla escolha, V ou F, ligar colunas, ordenar, completar lacuna, toque na imagem; Matemática com números sorteados.

## Motores de revisão (dentro do app)
1. **Revisão espaçada**: erro volta em 1, 3 e 7 dias → "Revisar hoje".
2. **Caderno de erros**: sai depois de 2 acertos seguidos.
3. **Revisão por habilidade**: acha a habilidade mais fraca e monta treino.
4. **Gerador de simulados**: equilibrado por habilidade, sem repetir.
5. **Revisão-relâmpago**: cartões rápidos para a véspera.

## Motores de produção (para nós)
- **Roteiro para o Gemini** (formato exato do conteúdo) → **importador** → **validador** (habilidade, gabarito, explicação, nível) → **relatório de revisão** para o dono (`relatorios/`) → só `revisada: true` entra.
- **Motor de teoria** (confere alternativas pelas fichas), **matriz BNCC** (cobertura habilidade × assunto), **catálogo**, **lista offline**, **ícones**, **varredura**, **testes seletivos**, comando único antes de publicar.

## Identidade visual
- Clau: corujinha em SVG feita pelo código, com expressões (normal, explicando, feliz, festa, "tente de novo").
- Cor por matéria: Português roxo · Matemática azul · Ciências verde · História laranja · Geografia turquesa · Ensino Religioso dourado. Fundo creme, detalhes azul-noite.
- Estilo caderno escolar, letra grande, cartões arredondados, muitas caixas de destaque.

## Etapas (ordem pelas datas das provas)
> Atenção: a prova de Português é em **07/12**. Para chegar a tempo, a etapa 1 já sai com Português e as outras matérias entram em seguida, uma por prova.

| # | Etapa | Entrega para aprovar | Quem escreve |
|---|---|---|---|
| 0 ✅ | Plano, matriz, funcionalidades | Este arquivo + `MATRIZ.md` + `funcionalidades.md` | Claude |
| 0.5 ✅ | **Roteiro de conteúdo para o Gemini** (formato + regras BNCC + exemplo pronto) | `roteiros/conteudo-gemini.md` | Claude |
| 1 ✅ (02/12) | **Base do app + Português** (estrutura PWA, Clau, início, matéria, assunto, prática, aviso "construindo") | Link para testar no celular | Claude (ou outra IA pelo roteiro) |
| 2 | Matemática (com questões de números sorteados) | Link | idem |
| 3 | História e Geografia | Link | idem |
| 4 | Ciências (+ Ensino Religioso, se o tema do trabalho vier) | Link | idem |
| 5 | Painel da professora (PIN, relatórios, tarefas, impressão) | Link do painel | idem |
| 6 | Restante das matérias pela BNCC do 5º ano (opção B) + funcionalidades escolhidas | Matriz ampliada | — |

Motores de revisão e gamificação entram aos poucos: o mínimo (caderno de erros, estrelas, revisão espaçada) já na etapa 1.

## Etapa 1 — o que ficou pronto (02/12)
- App da aluna completo: boas-vindas, início (contagem para a prova, continuar, revisar hoje), matérias, lição em passos, prática com 5 tipos de questão, resultado, perfil (medalhas, habilidades, ajustes), resumão para imprimir, aviso "construindo", offline e instalável.
- Motores: revisão espaçada + caderno de erros, montagem da prática, estrelas, 9 medalhas; importador, validador, relatório de revisão, aprovação, índice, lista offline, ícones, comando único `preparar`.
- Conteúdo: 1 assunto de exemplo (pronomes do caso reto, 20 questões) escrito pelo Claude, **aguardando revisão do dono** (`relatorios/revisao-lp-pronomes-retos.md`).
- Falta: os outros 7 assuntos de Português (Gemini) e publicar (dono liga o GitHub Pages uma vez).

## Ideias para a etapa 2 em diante (não aprovadas)
- Motor gerador de questões de verbos regulares (-AR, -ER, -IR em todos os modos) com sorteio: muitas questões sem escrever uma a uma.
- Desempenho por habilidade com o texto da habilidade (hoje mostra só o código).

## Pendências com o dono
- Fotos das páginas do livro de Matemática e da xerox de História/Geografia.
- Tema do trabalho de Arte e Religião (14/12).
- Aprovar: este plano, `MATRIZ.md`, cores e estilo da Clau.
- Escolher em `funcionalidades.md` o que entra na etapa 1.
