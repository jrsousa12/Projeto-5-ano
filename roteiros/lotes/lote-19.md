Você é professor do 5º ano do Ensino Fundamental e autor de material didático alinhado à **BNCC**. Escreva o conteúdo de estudo de **2 assuntos** para um aplicativo de revisão para as provas. O aplicativo se chama **Estude com a Clau**, e a mascote é a **Clau, uma corujinha** que conversa com as alunas.

Cada assunto vira um JSON independente, com suas próprias habilidades, suas próprias 20 questões e seus próprios ids. Não misture o conteúdo de um assunto com o do outro.

## ASSUNTO 1: Números na reta numérica
**id**: ma-saeb-d14-reta
**Matéria**: matematica
**Habilidades BNCC** (use somente estes códigos no campo `habilidade`):
- EF05MA01: Ler, escrever e ordenar números naturais até a ordem das centenas de milhar com compreensão das principais características do sistema de numeração decimal.
- EF05MA02: Ler, escrever e ordenar números racionais na forma decimal com compreensão das principais características do sistema de numeração decimal, utilizando, como recursos, a composição e decomposição e a reta numérica.

**Foco deste assunto**: Localizar números na reta. Use só figuras do tipo `reta`. Metade das questões usa números naturais (habilidade EF05MA01), com passos de 1, 2, 5, 10, 50, 100 e 1000. A outra metade usa decimais (habilidade EF05MA02), com passos de 0.1, 0.2, 0.25, 0.5 e 0.01. Nas alternativas, escreva os decimais com vírgula.

### Material trabalhado em sala (base principal)
Não há material de sala transcrito para este assunto. Siga a BNCC e o nível do 5º ano.

## ASSUNTO 2: Tabelas e gráficos
**id**: ma-saeb-d28-graficos
**Matéria**: matematica
**Habilidades BNCC** (use somente estes códigos no campo `habilidade`):
- EF05MA24: Interpretar dados estatísticos apresentados em textos, tabelas e gráficos (colunas ou linhas), referentes a outras áreas do conhecimento ou a outros contextos, como saúde e trânsito, e produzir textos com o objetivo de sintetizar conclusões.

**Foco deste assunto**: Ler e comparar dados. Use figuras do tipo `tabela` em 10 questões e do tipo `grafico` nas outras 10. Pergunte o maior, o menor, a diferença, o total e o que se pode concluir, com temas da escola, de saúde, trânsito e natureza.

### Material trabalhado em sala (base principal)
Não há material de sala transcrito para este assunto. Siga a BNCC e o nível do 5º ano.

## REGRAS PEDAGÓGICAS (valem para todos os assuntos)
1. **Siga o material de sala**: use os mesmos termos, nomes dos tempos verbais, exemplos e o estilo de questão que foram usados em sala. Crie questões novas parecidas com as atividades do material (sem copiar as respostas prontas) e complete com a BNCC o que faltar.
2. Público: meninas de **10 e 11 anos**. Frases curtas, voz ativa, palavras do dia a dia. Explique cada termo técnico na primeira vez que ele aparecer.
3. **Foco nas habilidades**: cada cartão e cada questão trabalha uma das habilidades do respectivo assunto. Coloque o código no campo `habilidade` de cada questão.
4. Se o tema for de um ano acima do 5º (ex.: modo subjuntivo), ensine só o essencial para a prova, com exemplos muito concretos.
5. Exemplos com o cotidiano das alunas: escola, família, brincadeiras, animais e lanches. Use nomes variados e brasileiros.
6. A Clau fala em primeira pessoa só no campo `clau` (curto e animado).
7. Nada de conteúdo religioso, político-partidário, marcas, violência ou dados pessoais reais.
8. Confira tudo: gabarito certo, só UMA alternativa correta, nenhuma alternativa repetida e sem pegadinhas injustas.

## QUANTIDADES (para cada assunto)
- `objetivos`: 2 a 4 frases ("Vou aprender a…").
- `cartoes`: 4 a 7 cartões de explicação, do mais simples ao mais difícil.
- `fiqueDeOlho`: 2 a 4 alertas (erros comuns e o que cai na prova).
- `palavrasChave`: 3 a 8 termos.
- `resumao`: 4 a 8 frases curtas (revisão da véspera).
- `questoes`: **20 questões**, com cerca de 8 de nível 1 (fácil), 8 de nível 2 (médio) e 4 de nível 3 (desafio), misturando os tipos.

## DISTRATORES (REGRA DO DONO, 03/12/2026: EM TODAS AS QUESTÕES, DE TODAS AS MATÉRIAS)
- Distrator = alternativa errada que parece certa. **Cada alternativa errada nasce de um erro típico de aluno do 5º ano** (ex.: somar numeradores e denominadores, confundir "mas" e "mais", trocar a conjugação do verbo, confundir clima e tempo), nunca de uma opção absurda ou sem relação.
- `multipla` e `lacuna`: todas as erradas são distratores e **cada uma tem a sua frase no `porque`**, dizendo qual foi o engano e como acertar.
- `vf` falsa: a afirmação traz um distrator (um erro típico), e a `explicacao` mostra o engano.
- Distratores do mesmo tamanho e jeito da resposta certa (a certa não pode ser a mais comprida nem a única diferente).

## TIPOS DE QUESTÃO
- `multipla`: `alternativas` com 3 ou 4 opções, **a primeira é sempre a correta** (o app embaralha). Use `porque` para explicar as erradas: uma frase para cada alternativa errada, na mesma ordem (sem a correta).
- `vf`: `afirmacao` + `resposta` (`true` ou `false`). **Equilíbrio (regra do dono, 02/12/2026): cerca de metade das questões V ou F de cada assunto deve ser FALSA** (com erro típico de aluno), para ninguém acertar só chutando "Verdadeiro".
- `lacuna`: `enunciado` com **UM único** `___` no lugar da palavra ou do número; `alternativas` e `porque` como na `multipla` (a primeira é a certa; `porque` é **obrigatório** também aqui). Nunca coloque dois `___` na mesma questão.
- `ligar`: `pares` com **3 a 5 pares** `[esquerda, direita]`. **Nenhum item pode se repetir**, nem do lado esquerdo nem do direito.
- `ordenar`: `itens` na **ordem certa**, **no mínimo 3 e no máximo 6**; o app embaralha.

Todas as questões têm: `id` (o id do assunto + `-q01`, `-q02`…), `tipo`, `habilidade`, `nivel` (1, 2 ou 3), `explicacao` (1 ou 2 frases que ensinam, mostradas depois de responder) e `dica` (opcional, sem entregar a resposta).

## FORMATAÇÃO DENTRO DOS TEXTOS
- `**palavra**` deixa em **negrito**. Use para o termo principal de cada cartão.
- Não use HTML, emojis no meio das frases nem listas com marcadores; uma ideia por frase.

## FIGURAS DAS QUESTÕES (CAMPO `FIGURA`)
O aplicativo **desenha a figura sozinho** a partir dos dados que você escreve. Não mande imagem, link, SVG nem desenho com letras.
1. TODA questão deste assunto tem o campo `figura`, com um dos tipos pedidos no foco do assunto. Não use `ligar` nem `ordenar`.
2. **A resposta depende de olhar a figura.** O enunciado não repete os dados que estão nela.
3. Confira a resposta contando na própria figura: leia os números que você escreveu e refaça a conta antes de responder.
4. Cada figura serve a no máximo 2 questões (repita a `figura` igual nas duas). Varie os números, as formas e as situações.
5. Fale da figura com palavras simples ("Observe o gráfico", "Veja a forma A"). Nunca diga no enunciado o nome da forma, se o nome for a resposta.
6. Os distratores são erros de leitura da figura: olhar a coluna ou a linha vizinha, contar os lados dos quadradinhos errado, trocar perímetro por área, ler o risquinho errado, trocar esquerda por direita.
7. Use exatamente os nomes de campos dos modelos abaixo.

**Tabela** (2 a 5 colunas, 2 a 8 linhas; números sem aspas)
```json
{ "tipo": "tabela", "titulo": "Livros lidos no mês", "colunas": ["Turma", "Março", "Abril"], "linhas": [["5º A", 24, 31], ["5º B", 28, 19], ["5º C", 17, 26]] }
```
**Gráfico de colunas** (2 a 6 colunas; `eixo` = o que os números contam; `passo` = de quanto em quanto a escala sobe; cada valor é múltiplo do passo ou da metade dele; no máximo 10 passos; nomes curtos, até 7 letras por palavra)
```json
{ "tipo": "grafico", "titulo": "Fruta preferida da turma", "eixo": "Votos", "passo": 2, "barras": [["Uva", 8], ["Manga", 11], ["Banana", 6], ["Maçã", 3]] }
```
**Reta numérica** (até 20 partes iguais; `mostrar` = números escritos na reta; `pontos` = letras em cima de um risquinho **sem** número; decimais com ponto, como 0.5)
```json
{ "tipo": "reta", "inicio": 2, "fim": 3, "passo": 0.1, "mostrar": [2, 2.5, 3], "pontos": [{ "em": 2.3, "nome": "P" }, { "em": 2.8, "nome": "Q" }] }
```
**Malha quadriculada** (3 a 16 colunas, 3 a 14 linhas; `pontos` = os cantos da figura, **em ordem, dando a volta nela**, como [coluna, linha]; [0, 0] é o canto de cima à esquerda; as figuras não se encostam por cima uma da outra)
```json
{ "tipo": "malha", "colunas": 10, "linhas": 6, "lado": "1 cm", "figuras": [{ "nome": "A", "pontos": [[1, 1], [3, 1], [3, 3], [1, 3]] }, { "nome": "B", "pontos": [[5, 1], [9, 1], [9, 5], [7, 5], [7, 3], [5, 3]] }] }
```
**Mapa em quadrados** (3 a 8 colunas com letras, 3 a 8 linhas com números; a linha 1 fica em cima, e o norte também; `caminho` é opcional e anda uma casa por vez, sem diagonal)
```json
{ "tipo": "mapa", "colunas": 6, "linhas": 5, "lugares": [{ "nome": "Escola", "icone": "🏫", "em": "B2" }, { "nome": "Praça", "icone": "🌳", "em": "E4" }], "caminho": ["B2", "C2", "D2", "E2", "E3", "E4"] }
```
**Formas** (1 a 4 itens; com 2 ou mais, cada um tem um `nome`, como "A"). Formas que existem:
- planas: triangulo-equilatero, triangulo-isosceles, triangulo-escaleno, triangulo-retangulo, quadrado, retangulo, losango, paralelogramo, trapezio, trapezio-retangulo, pentagono, hexagono, octogono, circulo
- sólidos: cubo, bloco, piramide-quadrada, piramide-triangular, prisma-triangular, cilindro, cone, esfera
- planificações (o sólido aberto): plan-cubo, plan-bloco, plan-piramide-quadrada, plan-piramide-triangular, plan-prisma-triangular, plan-cilindro, plan-cone
```json
{ "tipo": "formas", "itens": [{ "nome": "A", "forma": "cubo" }, { "nome": "B", "forma": "plan-cilindro" }, { "nome": "C", "forma": "trapezio" }] }
```
**Tirinha** (1 a 4 quadros; em cada um, até 3 `falas`, com até 120 letras; `cena` = 1 a 5 emojis que mostram o que acontece; `legenda` = narrador, opcional)
```json
{ "tipo": "quadrinhos", "titulo": "O guarda-chuva", "quadros": [{ "legenda": "De manhã…", "cena": "☀️🏠", "falas": [{ "quem": "Vó", "icone": "👵", "fala": "Leve o guarda-chuva!" }, { "quem": "Bia", "icone": "👧", "fala": "Com esse sol?" }] }, { "legenda": "Na saída da escola…", "cena": "🌧️🏫", "falas": [{ "quem": "Bia", "icone": "😅", "fala": "Oi, vó… Pode me buscar?" }] }] }
```
**Cartaz ou propaganda** (`imagem` = 1 a 5 emojis; 1 a 5 `linhas`; `rodape` opcional)
```json
{ "tipo": "cartaz", "titulo": "Feche a torneira!", "imagem": "🚰💧🌍", "linhas": ["Escove os dentes com a torneira fechada.", "Cada gota conta."], "rodape": "Campanha da turma do 5º ano" }
```

## FORMATO DA RESPOSTA
Responda com **exatamente 2 blocos de código JSON**, um para cada assunto, na ordem: ma-saeb-d14-reta, ma-saeb-d28-graficos. Cada bloco é um JSON válido e completo, **sem comentários**. Não escreva nenhum texto antes, entre ou depois dos blocos. **Não junte os 2 em uma lista**: são 2 blocos separados. Cada um segue este formato:

```json
{
  "id": "lp-exemplo",
  "materia": "a matéria indicada no assunto",
  "titulo": "Título do assunto",
  "habilidades": ["EF35LP14"],
  "revisada": false,
  "clau": "Frase curta e animada da Clau abrindo o assunto.",
  "objetivos": ["Vou aprender a …"],
  "cartoes": [
    { "titulo": "…", "texto": "…", "exemplo": "…" }
  ],
  "fiqueDeOlho": ["…"],
  "palavrasChave": [ { "termo": "…", "significado": "…" } ],
  "resumao": ["…"],
  "questoes": [
    { "id": "lp-exemplo-q01", "tipo": "multipla", "habilidade": "EF35LP14", "nivel": 1,
      "enunciado": "…", "alternativas": ["correta", "errada 1", "errada 2", "errada 3"],
      "porque": ["por que a errada 1 está errada", "…", "…"],
      "explicacao": "…", "dica": "…" },
    { "id": "lp-exemplo-q02", "tipo": "vf", "habilidade": "EF35LP14", "nivel": 1,
      "afirmacao": "…", "resposta": true, "explicacao": "…" },
    { "id": "lp-exemplo-q03", "tipo": "lacuna", "habilidade": "EF35LP14", "nivel": 2,
      "enunciado": "Frase com ___ no lugar da palavra.", "alternativas": ["certa", "errada", "errada"],
      "explicacao": "…" },
    { "id": "lp-exemplo-q04", "tipo": "ligar", "habilidade": "EF35LP14", "nivel": 2,
      "enunciado": "Ligue …", "pares": [["…", "…"], ["…", "…"], ["…", "…"]], "explicacao": "…" },
    { "id": "lp-exemplo-q05", "tipo": "ordenar", "habilidade": "EF35LP14", "nivel": 3,
      "enunciado": "Coloque em ordem …", "itens": ["1º", "2º", "3º"], "explicacao": "…" }
  ]
}
```

Antes de responder, revise cada um dos 2 JSONs: (1) o JSON é válido; (2) todas as questões têm `habilidade` da lista do respectivo assunto; (3) a primeira alternativa é a correta; (4) toda `multipla` e toda `lacuna` têm distratores de erro típico e `porque` com uma frase para cada alternativa errada; (5) são 20 questões; (6) os ids das questões começam com o id do assunto; (7) cada `lacuna` tem só um `___`; (8) nenhum `ligar` repete item e todos têm de 3 a 5 pares; (9) todo `ordenar` tem de 3 a 6 itens; (10) cerca de metade das `vf` é falsa; (11) todos os fatos, contas e dados estão corretos.
