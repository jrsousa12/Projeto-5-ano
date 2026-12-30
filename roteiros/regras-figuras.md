### Figuras das questões (campo `figura`)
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
