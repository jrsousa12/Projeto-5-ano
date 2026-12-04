# painel-professor/ — regras locais

- **Entrada**: `js/painel.js`; uma tela por arquivo em `js/telas/` (entrar, lista, aluna, tarefa, exercícios).
- **PIN** (`js/pin.js`): criado no 1º acesso; só o hash (SHA-256 com sal) no `localStorage`. **Nunca** gravar o número em arquivo do projeto.
- **Dados** (`js/armazem.js`): só neste aparelho; sem servidor nem banco.
- **Relatório** chega por link `#r=`; **tarefa** sai por link `#t=` (formato em `app-aluna/js/util/link.js`).
- **Editar questões** (`#questoes`, `telas/questoes.js` + `questao-form.js`): esconder, criar (múltipla ou V/F), usar como modelo; fica em `dados.ajustes` e vai às alunas por link `#e=` (regras em `app-aluna/js/motor/ajustes-professor.js`). `conteudo.assunto()` já aplica os ajustes (exercícios para imprimir); `assuntoOriginal()` é o arquivo puro.
- **Planilhas** (`js/planilha.js`): CSV com `;` das notas por assunto e das habilidades, botões no início.
- **Reaproveita** `app-aluna/js` (conteúdo, motores, questões); não copiar código de lá.
- **Privacidade**: só o primeiro nome da aluna; nada de nomes, contatos ou escola no repositório.
- **Testes**: `node tests/painel.mjs`.
