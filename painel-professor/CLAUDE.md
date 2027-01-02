# painel-professor/ — regras locais

- **Entrada**: `js/painel.js`; uma tela por arquivo em `js/telas/` (entrar, lista, aluna, tarefa, exercícios).
- **PIN** (`js/pin.js`): criado no 1º acesso; só o hash (SHA-256 com sal) no `localStorage`. **Nunca** gravar o número em arquivo do projeto.
- **Dados** (`js/armazem.js`): relatórios, tarefas e calendário ficam só neste aparelho.
- **Crianças e códigos** (`#turma`, `telas/turma.js` + `turma-dados.js`): única tela que usa o banco (`app-aluna/js/nuvem/`, regras em `banco/`); entra com e-mail e senha do Supabase (sessão até fechar a aba). Testes: `tests/nuvem.test.js`, `tests/turma.mjs` (banco simulado).
- **Relatório** chega por link `#r=`; **tarefa** sai por link `#t=` (formato em `app-aluna/js/util/link.js`).
- **Ponto de partida e trilha** (`js/recomposicao.js` regras + `telas/recomposicao.js` tabela): vem do relatório (`p` e `l`); fase da trilha na data do relatório; "avançou/caiu" só com 4+ questões.
- **Calendário** (`#calendario`, `telas/calendario.js`): `dados.calendario` { id, itens, enviado }, um só para todas as alunas; sai inteiro por link `#c=`; id novo a cada mudança. Caixa de link comum: `js/link-pronto.js`.
- **Editar questões** (`#questoes`, `telas/questoes.js` + `questao-form.js`): esconder, criar (múltipla ou V/F), usar como modelo; fica em `dados.ajustes` e vai às alunas por link `#e=` (regras em `app-aluna/js/motor/ajustes-professor.js`). `conteudo.assunto()` já aplica os ajustes (exercícios para imprimir); `assuntoOriginal()` é o arquivo puro.
- **Planilhas** (`js/planilha.js`): CSV com `;` das notas por assunto e das habilidades, botões no início.
- **Aplicativo instalável** (04/12, dono): `manifest.json` + `sw.js` ("rede primeiro"; `ARQUIVOS`/`VERSAO` **gerados** por `ferramentas/offline.js`, com os js/css/ícones/conteúdo do app da aluna). Registro e faixa "Instalar" reaproveitam `app-aluna/js/pwa.js` e `faixa-instalar.js` (com textos próprios). No iPhone o app instalado tem armazenamento separado do Safari: botão "📥 Colar o link do relatório" no início.
- **Reaproveita** `app-aluna/js` (conteúdo, motores, questões); não copiar código de lá.
- **Privacidade**: só o primeiro nome da aluna; nada de nomes, contatos ou escola no repositório.
- **Testes**: `node tests/painel.mjs`.
