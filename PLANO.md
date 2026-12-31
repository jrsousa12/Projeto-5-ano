# Plano — Estude com a Clau 🦉

Decisões ficam em `NOTAS.md`; o histórico do planejamento, em `PLANEJAMENTO-INICIAL.md`.
Regra: **nenhum código sem autorização do dono.** Cada etapa termina com algo para o dono aprovar.

## Situação agora (automático)
A parte abaixo é **gerada** por `node ferramentas/situacao.js` (roda sozinha no `preparar.js`).
Para mudar etapas ou modelos, editar `ferramentas/fichas/etapas.json` e `ferramentas/fichas/modelos.json`.

<!-- SITUACAO:INICIO (gerado por ferramentas/situacao.js; não editar à mão) -->
_Atualizado em 31/12._

### 👉 Próxima tarefa
- Dono: ler os relatórios em `relatorios/` e aprovar ma-saeb-d3-poligonos, ma-saeb-d5-ampliar → `node ferramentas/aprovar.js <id>`
- **Modelo indicado: Haiku** (só rodar o aprovar.js depois que o dono ler o relatório). Trocar com `/model`.
- **Em paralelo**: Etapa 10.5: Matriz Saeb 2027 (5º ano): descritores de LP e Matemática, metas por descritor e recomposição das aprendizagens — modelo indicado: **Opus**.

### Provas
| Data | Matéria | Faltam | Assuntos no app |
|---|---|---|---|
| 09/12 | Matemática | já foi | 14 de 18 |
| 10/12 | Língua Portuguesa | já foi | 18 de 27 |
| 11/12 | História | já foi | 1 de 1 |
| 11/12 | Geografia | já foi | 1 de 1 |
| 14/12 | Ciências | já foi | 4 de 4 |

### Etapas
| # | Etapa | Situação | Modelo |
|---|---|---|---|
| 0 | Plano, matriz BNCC, funcionalidades, ideias e protocolo-token | ✅ feito (02/12) | Opus |
| 0.5 | Roteiro do Gemini, material de sala transcrito e motor de prompts | ✅ feito (02/12) | Opus |
| 1 | Base do app da aluna (PWA, Clau, lição, prática, revisão espaçada, medalhas) | ✅ feito (02/12) | Opus |
| 1.1 | Publicação no GitHub Pages pelo ramo main | ✅ feito (02/12) | Haiku |
| 1.2 | Conteúdo de Português (Gemini → importar → revisar → aprovar) | ✅ feito (02/12) | Sonnet |
| 2 | Matemática: conteúdo do livro + conferidor de contas + questões sorteadas na prática (3 por rodada) | ✅ feito (03/12) | Opus |
| 3 | História e Geografia: conteúdo reforçado com o material de sala (climas, Constituição e eleições) | ✅ feito (03/12) | Sonnet |
| 4 | Ciências: conteúdo + ilustrações (20 figuras, kit de peças) | ✅ feito (03/12) | Sonnet |
| 5 | Painel do professor (PIN, relatórios por link, tarefas, impressão) | ✅ feito (03/12) | Opus |
| 5.5 | Simulado da prova (por matéria e geral) e revisão-relâmpago da véspera | ✅ feito (04/12) | Opus |
| 5.6 | Reforço para as provas: treino de verbos sorteados e questões a mais (História e Geografia) | ✅ feito (04/12) | Opus |
| 6 | Recursos na ordem das provas: Reveja, cartões, jogos rápidos, memória, missão do dia | ✅ feito (04/12) | Opus |
| 7 | Desafio contra o relógio, atividades em casa, planilhas das notas e editor de questões do professor | ✅ feito (04/12) | Opus |
| 8 | Plano da véspera, caça ao sujeito, conjugador, álbum dos animais, prêmio colorível, Clau do momento, pizza/loja e mapa dos climas | ✅ feito (04/12) | Opus |
| 9 | Botão "← Anterior" na prática, curiosidade do dia na tela inicial e jogo "Mitos ou verdades?" | ✅ feito (04/12) | Opus |
| 10 | Acompanhamento: metas (80%) e alertas por habilidade BNCC em LP e Matemática | ✅ feito (29/12) | Opus |
| 10.5 | Matriz Saeb 2027 (5º ano): descritores de LP e Matemática, metas por descritor e recomposição das aprendizagens | 🔄 andamento | Opus |
| 11 | Acompanhamento: calendário de provas e tarefas | ✅ feito | Opus |
| 12 | Acompanhamento: diário e observações do professor | ⏳ pendente | Opus |
| 13 | Acompanhamento: visão dos pais (sem servidor, por link) | ⏳ pendente | Opus |

### Conteúdo (39 no app · 13 aguardando o dono · 0 com prompt pronto)
Legenda: ✅ aprovado e no app · 🔎 importado, falta o dono aprovar · 📝 falta o Gemini (prompt pronto em `roteiros/prompts/`)
- **Língua Portuguesa**: ✅ Pronomes pessoais do caso reto (20 q.) · ✅ Pronomes oblíquos (20 q.) · ✅ Pronomes de tratamento (20 q.) · ✅ Verbos: tempo, pessoa e número (40 q.) · ✅ Verbos da 1ª conjugação (-AR) (40 q.) · ✅ Verbos da 2ª conjugação (-ER) (40 q.) · ✅ Verbos da 3ª conjugação (-IR) (40 q.) · ✅ O verbo pôr e seus derivados (20 q.) · ✅ Verbos auxiliares: ter, ser, haver e estar (20 q.) · ✅ Sujeito e predicado (40 q.) · ✅ Uso de AM e ÃO (20 q.) · ✅ Sílaba tônica: oxítonas, paroxítonas e proparoxítonas (20 q.) · ✅ Adjetivos pátrios (20 q.) · ✅ Locução adjetiva (20 q.) · ✅ Leitura: achar informações no texto (20 q.) · ✅ Leitura: o sentido das palavras no texto (20 q.) · ✅ Leitura: o que o texto não diz direto (20 q.) · ✅ Leitura: qual é o tema do texto (20 q.) · 🔎 Leitura: o problema que move a história (20 q.) · 🔎 Leitura: causa e consequência (20 q.) · 🔎 Leitura: para que serve o texto (20 q.) · 🔎 Leitura: fato ou opinião? (20 q.) · 🔎 Leitura: palavras que ligam as ideias (20 q.) · 🔎 Leitura: o que tem graça no texto (20 q.) · 🔎 Leitura: o que a pontuação quer dizer (20 q.) · 🔎 Leitura: comparar dois textos (20 q.) · 🔎 Leitura: tirinhas e cartazes (20 q.)
- **Matemática**: ✅ As 4 operações (60 q.) · ✅ Comparação de frações (40 q.) · ✅ Adição, subtração e multiplicação de frações (40 q.) · ✅ Porcentagem (40 q.) · ✅ Medidas de tempo, massa, capacidade, temperatura e área (60 q.) · 🔎 Mapas: localização e caminhos (20 q.) · 🔎 Sólidos geométricos e planificações (20 q.) · 🔎 Polígonos: lados, ângulos e quadriláteros (20 q.) · 🔎 Ampliar e reduzir figuras na malha (20 q.) · ✅ Números na reta numérica (20 q.) · ✅ Tabelas e gráficos (20 q.) · ✅ Estimar medidas (20 q.) · ✅ Ordens, classes e valor dos algarismos (20 q.) · ✅ Decompor números (20 q.) · ✅ Números escritos com multiplicações (20 q.) · ✅ Dinheiro: trocas de cédulas e moedas (20 q.) · ✅ Dinheiro: preços, compras e troco (20 q.) · ✅ Problemas com números decimais (20 q.)
- **História**: ✅ A Constituição Federal (40 q.)
- **Geografia**: ✅ Climas do Brasil (40 q.)
- **Ciências**: ✅ Os animais e seus grupos (20 q.) · ✅ Animais invertebrados (20 q.) · ✅ Animais vertebrados (20 q.) · ✅ Alimentação dos animais e cadeia alimentar (20 q.)
- **Educação Física**: ✅ Esportes de campo e taco (60 q.)
<!-- SITUACAO:FIM -->

## Como trabalhamos (fluxo que já funciona)
1. **Material de sala**: o dono manda fotos → o Claude transcreve **sem nomes** em `roteiros/material-sala/<id>.md` (fotos nunca vão para o Git).
2. **Prompt**: `node ferramentas/prompt-gemini.js --todos` junta roteiro + texto oficial da habilidade BNCC + material de sala → `roteiros/prompts/<id>.md`.
3. **Gemini**: o dono cola o prompt e traz a resposta (JSON).
4. **Importar**: `node ferramentas/importar.js <arquivo>` confere e grava (`revisada: false`) → `node ferramentas/revisao.js <id>` gera o relatório.
5. **Aprovar**: o dono lê `relatorios/revisao-<id>.md` → `node ferramentas/aprovar.js <id>` → aparece para as alunas.
6. **Publicar**: `node ferramentas/preparar.js` (tudo verde) → commit → envio para o ramo de trabalho e para o `main` → GitHub Actions publica.
7. **Fim de cada tarefa**: atualizar `ferramentas/fichas/etapas.json` se uma etapa mudou; o `preparar` atualiza a situação acima; dizer ao dono a próxima tarefa e o modelo indicado.

## O que já está pronto
- **App da aluna (PWA)**: boas-vindas com a Clau, início (contagem para a prova, continuar de onde parou, revisar hoje), 7 matérias com cor própria, lição em passos (objetivos → cartões → fique de olho → palavras-chave → resumão), prática com 5 tipos de questão (múltipla, V ou F, lacuna, ligar, ordenar), resultado com estrelas, perfil (medalhas, habilidades, ajustes de letra, sons e voz), resumão para imprimir, **simulado** (por matéria e geral, correção no fim) e **revisão-relâmpago** da véspera, 🔊 ouvir, aviso "Ainda estamos construindo isso!", offline e instalável.
- **Motores do app**: revisão espaçada (1, 3, 7 dias) + caderno de erros (sai com 2 acertos seguidos), prática que prioriza erros e inéditas, estrelas, 9 medalhas.
- **Motores de produção**: prompt do Gemini, importador, validador, relatório de revisão, aprovar, índice, lista offline, ícones, situação do plano, comando único `preparar`; testes dos motores e de navegador (celular).
- **Conteúdo**: 25 assuntos cadastrados (todos caem na prova), texto oficial das habilidades em `app-aluna/conteudo/habilidades.json`, material de sala transcrito de Português e Ciências.
- **Publicação**: ramo `main` + GitHub Pages ligado pelo dono; conferência automática a cada envio.
- **Entrada**: "Sou aluna" / "Sou professor" (painel em `painel-professor/`: PIN, relatórios por link, tarefas por link, exercícios e relatório para imprimir).

## Visão e arquitetura
- PWA para as alunas do 5º ano estudarem para as avaliações finais, pelo **celular ou tablet**, offline, com a **Clau**. O professor acompanha pelo **painel sem banco de dados**.
- Dois apps (como Conta Comigo e 9º ano): `app-aluna/` e `painel-professor/`; o painel lê o conteúdo da pasta da aluna.
- Progresso no `localStorage` da aluna. **Relatório por link** (aluna → WhatsApp → `painel-professor/#r=…`) e **tarefas por link** (professor → `app-aluna/#t=…`).
- **PIN do painel**: criado pelo professor no 1º acesso; só o hash, só no aparelho. Nunca no Git.
- Visual: Clau em SVG (normal, feliz, festa, pensando, triste); cor por matéria; estilo caderno escolar, letra grande.

## Etapa 6 — feita em 04/12 (dono disse "sim para todos")
Decisões do dono (04/12): **opção b** (não entram assuntos novos da BNCC; os temas da prova já estão todos no app) · recursos tirados do `funcionalidades.md` · **ordem das provas**. A prova de Ed. Física já aconteceu.
Critério: só o que ainda **não existe** no app e ajuda a prova seguinte; cada item usa o conteúdo que já está aprovado (sem Gemini).

| # | Recurso (catálogo) | Para qual prova | O que a aluna vê | Tamanho |
|---|---|---|---|---|
| 6.1 | Ao errar: "📖 Reveja: <parte do texto>" (§3) | Português 07/12 (vale para todas) | na correção, um botão leva ao cartão da lição que explica aquela questão | pequeno |
| 6.2 | Flashcards (§3) | Português 07/12 (vale para todas) | cartões "frente e verso" com as palavras-chave e o resumão de cada assunto; "sabia / não sabia" | médio |
| 6.3 | Jogo "Decida rápido" (ideias.md: "Importa a ordem?") | Português 07/12 | "Reto ou oblíquo?", "Indicativo ou subjuntivo?", "Oxítona ou paroxítona?"; depois Ciências | médio |
| 6.4 | Relâmpago 60 s (ideias.md) com recorde (§4) | Matemática 08/12 | contas sorteadas contra o relógio (usa o motor de contas que já existe) | pequeno |
| 6.5 | Jogo da Memória (ideias.md) | História e Geografia 10/12 | pares palavra ↔ significado, tirados das palavras-chave | médio |
| 6.6 | "Decida rápido" e Memória de Ciências | Ciências 14/12 | "Vertebrado ou invertebrado?", animal ↔ grupo | pequeno (reaproveita 6.3 e 6.5) |
| 6.7 | Missão do dia + meta diária (§4) | todas | um botão no início: 1 leitura + 5 questões + 1 jogo da próxima prova | médio |

**Depois das provas** (não agora): tema escuro, vários perfis no aparelho, cópia de segurança por código, XP e níveis, botão "Anterior", compartilhar resultado.
Modelo: **Opus** para escrever o código; o dono pode mandar itens para o Gemini (`roteiros/codigo-gemini.md`).

## Acompanhamento escolar (plano aprovado em 29/12/2026) — foco em LP e Matemática
**Decisões do dono:** o app vira acompanhamento escolar de **Língua Portuguesa e Matemática** (as outras matérias ficam no projeto com `"ativa": false` e fora do app; já publicado) · usuários: **professor, alunas e pais** · **sem servidor por enquanto** (relatório e tarefas por link, como hoje; LGPD e repositório público) · **meta de domínio = 80%** de acertos · ordem pedida: metas/alertas → calendário → diário → pais.

**Foco no Saeb 2027 (dono, 29/12/2026):** o app mira o **Saeb 2027** (5º ano, LP e Matemática) e a **recomposição das aprendizagens**. Pesquisa de 29/12: o Saeb está sendo alinhado à BNCC, com consolidação prevista para 2027 (sujeita a mudanças); não há cronograma oficial nem formato do 5º ano confirmados; conferir no Inep (gov.br/inep) antes de fixar datas. Lacuna principal: o conteúdo de LP é quase só gramática, e o Saeb avalia **leitura e interpretação**.

| Etapa | O que entrega | Observações |
|---|---|---|
| 10 | **Metas e alertas por habilidade.** Cada habilidade BNCC ganha estado: 🟢 dominada (≥ 80% nas últimas 10 questões), 🟡 em progresso, 🔴 precisa de atenção. Painel mostra "o que está fraco" e sugere assuntos para reforçar; a aluna vê versão leve com a Clau. | Usa os dados que o app já coleta; sem servidor. **Começa aqui.** |
| 10.5 | **Matriz Saeb 2027 (5º ano).** (1) Gravar os descritores como ficha fixa: **LP D1 a D15** (leitura: localizar informação, inferir, tema, fato × opinião, gêneros, coesão, ironia, pontuação…) e **Matemática D1 a D28** (espaço e forma, grandezas e medidas, números e operações, tratamento da informação), copiados das matrizes oficiais do Saeb. (2) Ligar cada assunto e questão a um descritor, ao lado do código BNCC. (3) Refazer as metas da etapa 10 **por descritor** (mesmos 80% nas últimas 10). (4) **Recomposição das aprendizagens:** diagnóstico inicial por descritor e trilha de reforço que volta a habilidades de anos anteriores quando o descritor está fraco. (5) **Conteúdo novo** (Gemini, `prompt-gemini.js`): LP em leitura e interpretação (textos curtos + questões por descritor) e Matemática nas lacunas. | **Itens 1 a 4 feitos (30/12)**; falta o 5. Cobertura atual: LP 2/15, Matemática 12/28 (`relatorios/saeb.md`). Vem **antes** do calendário (etapa 11). O conteúdo novo começa **depois** do mapeamento (itens 1 a 3), para saber o que falta de verdade. |
| 11 | **Calendário de provas e tarefas.** O professor cadastra provas, trabalhos e entregas (hoje as datas ficam no `materias.json`); aluna e pais veem, com a contagem regressiva que já existe. | **Feita (30/12).** Link próprio (`#c=`) com o calendário inteiro. |
| 12 | **Diário e observações do professor**, por aluna, com data e habilidade opcional. Só o marcado como "compartilhar" chega aos pais. | Só o primeiro nome da aluna; nada no Git. |
| 13 | **Visão dos pais**: tela simples, sem PIN de professor, com progresso, alertas, calendário e observações compartilhadas. | Por link/arquivo; servidor só se for realmente preciso (ver abaixo). |

**Servidor (adiado):** sincronizar entre aparelhos exigiria banco (ex.: Supabase), login de pais e professor e consentimento dos responsáveis (LGPD, dados de crianças). Reavaliar depois da etapa 13; hoje a decisão é **não usar**.
**Antes de cada etapa:** o dono autoriza o código (regra de ouro). Modelo indicado: Sonnet para a etapa 10; Opus para planejar o servidor, se um dia entrar.

## Ideias para as próximas etapas (não aprovadas)
- Gerador automático de questões de verbos (regulares -AR/-ER/-IR, pôr e auxiliares, todos os modos), a partir das tabelas do material de sala.
- Mostrar o texto da habilidade no perfil (hoje só o código).
- Jogos em `ideias.md`; recursos de app em `funcionalidades.md`.

## Pendências com o dono
- Revisar e aprovar o exemplo `relatorios/revisao-lp-pronomes-retos.md`.
- Fotos do livro de Matemática (p. 46–189) e da xerox de História/Geografia.
