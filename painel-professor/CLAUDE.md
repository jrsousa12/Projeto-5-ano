# painel-professor/ — regras locais

- **Entrada**: `js/painel.js`; uma tela por arquivo em `js/telas/` (entrar, lista, aluna, tarefa, exercícios).
- **Entrada** (`js/acesso.js`, `telas/entrar.js`): e-mail e senha no banco; entra quem é `controle` ou `professor` na `equipe`. Lembra o login (`localStorage`, sem a senha) até Sair; reconfere o acesso a cada 10 min com internet; sem internet abre por até 30 dias. `js/pedir-senha.js` pede a senha de novo em ação séria. `js/pin.js` e `telaAntigo` só trazem os dados do tempo do PIN.
- **Dados** (`js/armazem.js`): relatórios, tarefas e calendário ficam só neste aparelho, separados por conta (`clau-painel:<id>`).
- **Crianças e códigos** (`#turma`, `telas/turma.js` + `turma-dados.js`): única tela de dados que usa o banco (`app-aluna/js/nuvem/`, regras em `banco/`). Testes: `tests/nuvem.test.js`, `tests/turma.mjs` (banco simulado).
- **Painel de controle** (só `controle`; `#controle`, `#equipe`, `#registro`; dados em `js/controle-dados.js`): redes/escolas/turmas, contas e acessos, quem fez o quê. Contas passam pela função do servidor `equipe` (`banco/funcoes/equipe/`). `js/caixa.js` = caixa com formulário; `js/carregar.js` = busca com "tentar de novo". Toques de tela inteira em `painel.tela.onclick` (o `rotear` limpa). `#senha`: trocar a própria senha; senha provisória abre aqui antes de tudo. Teste: `tests/controle.mjs`.
- **Relatório** chega por link `#r=`; **tarefa** sai por link `#t=` (formato em `app-aluna/js/util/link.js`).
- **Ponto de partida e trilha** (`js/recomposicao.js` regras + `telas/recomposicao.js` tabela): vem do relatório (`p` e `l`); fase da trilha na data do relatório; "avançou/caiu" só com 4+ questões.
- **Calendário** (`#calendario`, `telas/calendario.js`): `dados.calendario` { id, itens, enviado }, um só para todas as alunas; sai inteiro por link `#c=`; id novo a cada mudança. Caixa de link comum: `js/link-pronto.js`.
- **Editar questões** (`#questoes`, `telas/questoes.js` + `questao-form.js`): esconder, criar (múltipla ou V/F), usar como modelo; fica em `dados.ajustes` e vai às alunas por link `#e=` (regras em `app-aluna/js/motor/ajustes-professor.js`). `conteudo.assunto()` já aplica os ajustes (exercícios para imprimir); `assuntoOriginal()` é o arquivo puro.
- **Planilhas** (`js/planilha.js`): CSV com `;` das notas por assunto e das habilidades, botões no início.
- **Aplicativo instalável** (04/12, dono): `manifest.json` + `sw.js` ("rede primeiro"; `ARQUIVOS`/`VERSAO` **gerados** por `ferramentas/offline.js`, com os js/css/ícones/conteúdo do app da aluna). Registro e faixa "Instalar" reaproveitam `app-aluna/js/pwa.js` e `faixa-instalar.js` (com textos próprios). No iPhone o app instalado tem armazenamento separado do Safari: botão "📥 Colar o link do relatório" no início.
- **Reaproveita** `app-aluna/js` (conteúdo, motores, questões); não copiar código de lá.
- **Privacidade**: só o primeiro nome da aluna; nada de nomes, contatos ou escola no repositório.
- **Testes**: `node tests/painel.mjs`, `node tests/entrar.mjs`; banco de mentira comum: `tests/ajudantes/banco.mjs` (`simularBanco`, `entrarPainel`).
