# Planejamento inicial (02/12/2026)

Registro da conversa de planejamento entre o dono e o Claude, antes do primeiro código.
Decisões resumidas também em `NOTAS.md`; plano vivo em `PLANO.md`.

## 1. Pedido
- Plataforma de estudo com várias matérias, para as alunas do **5º ano** estudarem o conteúdo completo das provas da **4ª avaliação**.
- Estilo pedagógico, com apelo visual: matéria e assuntos em destaque.
- Planejar tudo antes de codar; **só codar com autorização do dono**.

## 2. Respostas do dono (rodada 1)
- **PWA**.
- Matérias: Matemática, Língua Portuguesa, Geografia, História, Ciências, Ensino Religioso (+ **Arte**, decidida na rodada 3, sem assuntos ainda).
- Assuntos: enviados em imagem (roteiro da escola). **Opção B também**: BNCC norteia textos e atividades, **foco total nas habilidades**.
- O Claude escreve e criamos **motores automáticos de revisão**.
- Uso: celular ou tablet, às vezes notebook.
- **Painel da professora sem banco de dados**, como nos outros projetos.
- Extras: ouvir em voz alta, estrelas e medalhas, imprimir resumão.
- Mascote: corujinha (símbolo do conhecimento).

## 3. Respostas do dono (rodada 2)
- Fazer **primeiro os temas da prova**; as outras matérias e assuntos depois, com o aviso "🦉 Ainda estamos construindo isso!".
- Nome: **Estude com a Clau** (a mascote é a Clau).
- **2 alunas** por enquanto. Uso a partir da próxima semana.
- **PIN do painel**: definido pelo dono e **nunca no Git** (fica só no aparelho da professora).
- Visitar todos os projetos e trazer **todas** as funcionalidades → `funcionalidades.md` e `ideias.md`.
- Trazer **integralmente** o protocolo-token da plataforma de Física.
- Textos escritos pelo dono no **Gemini**; código por outra IA quando o limite semanal do Claude acabar (o Claude escreve o roteiro).
- PDF da BNCC enviado pelo dono (consultado; não guardado no repositório).

## 4. Rodada 3 (autorização)
- Roteiro de conteúdo para o Gemini: **pode**.
- Arte: como as outras matérias ainda sem assunto.
- Funcionalidades: **seguir as sugestões do Claude** por enquanto; com o app rodando, revisar com calma.
- **Etapa 1 autorizada.**

## 5. Temas da prova (roteiro da escola)
| Data | Matéria | Temas |
|---|---|---|
| 07/12 | Língua Portuguesa | Pronomes (reto, oblíquos, tratamento); verbos; verbos da 1ª, 2ª e 3ª conjugação (indicativo, subjuntivo, imperativo, formas nominais); sujeito e predicado |
| 08/12 | Matemática | 4 operações; comparação de frações; adição, subtração e multiplicação de frações; porcentagem; medidas de tempo, massa, capacidade, temperatura e área |
| 10/12 | História e Geografia | A Constituição Federal; climas do Brasil |
| 14/12 | Ciências + trabalho de Arte e Religião | Os animais: invertebrados (artrópodes, moluscos, nematódeos, anelídeos, equinodermos) e vertebrados (peixes, anfíbios, répteis, aves, mamíferos) |

Habilidades BNCC de cada tema: `MATRIZ.md`.

## 6. Achados do Claude
- Vários temas vão além do 5º ano na BNCC (subjuntivo/imperativo/sujeito e predicado → 6º–7º; operações com frações e climas → 6º; animais → base do 3º). Ligados à habilidade de origem, com texto adaptado.
- O Projeto-8-ano tem textos e ilustrações dos mesmos grupos de animais: reaproveitar em Ciências.
- Arquitetura escolhida: a do Conta Comigo / 9º ano (dois apps, relatório e tarefas por link).

## 7. Arquivos criados no planejamento
`CLAUDE.md` · `PLANO.md` · `MATRIZ.md` · `funcionalidades.md` · `ideias.md` · `NOTAS.md` · `.claude/` (protocolo-token + barra de contexto) · este arquivo.
