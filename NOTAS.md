# Notas — decisões tomadas

Para não perguntar de novo ao dono. Acima de ~150 linhas, mover o antigo para `HISTORICO.md`.

## 02/12/2026 — planejamento inicial
- **Nome**: Estude com a Clau. **Mascote**: Clau, a corujinha 🦉 (símbolo do conhecimento).
- **Formato**: PWA (preferência do dono). Uso principal: celular e tablet; às vezes notebook.
- **Público**: alunas do 5º ano; **2 alunas** por enquanto.
- **Matérias**: Português, Matemática, História, Geografia, Ciências, Ensino Religioso. Primeiro **só os temas da prova** (`MATRIZ.md`); o resto com o aviso "🦉 Ainda estamos construindo isso!".
- **Conteúdo**: temas do roteiro da escola + opção B (BNCC do 5º ano para completar). BNCC norteia textos e atividades, **foco nas habilidades**. PDF da BNCC enviado pelo dono (não guardado no repositório: 3 MB).
- **Quem escreve**: textos pelo dono no **Gemini**, a partir do roteiro do Claude; o Claude importa e confere com motores. Código: Claude; se o limite semanal acabar, roteiro para outra IA.
- **Painel da professora**: sem banco de dados, no modelo do Conta Comigo (relatório e tarefas por link).
- **PIN do painel**: definido pelo dono, **fica fora do Git**. Solução: a professora digita o PIN no 1º acesso; o painel guarda só o hash no aparelho. O número **não** é anotado em nenhum arquivo do projeto.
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
