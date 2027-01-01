# Pacote 7 de 11 do reforço: Sólidos nos objetos · Pesado, leve e litro

Você é professor dos anos iniciais e autor de material didático alinhado à **BNCC**. O aplicativo **Estude com a Clau** tem uma trilha de reforço para alunas do 5º ano que precisam retomar uma ideia mais simples. As questões já estão prontas. Você vai escrever, para cada um dos 2 assuntos abaixo:

1. **os textos de estudo** (o que a aluna lê antes de treinar);
2. **o "porquê" de cada alternativa errada** (120 frases neste pacote).

## Para quem você escreve
- Meninas de **10 e 11 anos**. A matéria é simples, mas elas não são crianças pequenas: não use diminutivos nem tom infantil.
- **Nunca diga** que o assunto é fácil, de 2º ou 3º ano, de reforço ou que ela já devia saber.
- Frases curtas, voz ativa, palavras do dia a dia. Explique cada termo técnico na primeira vez.
- Tom calmo e animador. Nada de bronca, marcas, religião, política, violência ou dados de pessoas reais.

## Textos de estudo
- `clau`: 1 frase em primeira pessoa da Clau, a corujinha do aplicativo (até 25 palavras).
- `objetivos`: 2 ou 3 frases que começam com "Vou aprender a…".
- `cartoes`: **4 ou 5 cartões**, do mais simples ao mais difícil, que ensinem o que está em "O que os cartões ensinam". Cada um tem `titulo`, `texto` (2 a 4 frases curtas) e `exemplo` (um exemplo resolvido, passo a passo quando houver conta).
- `fiqueDeOlho`: 2 a 4 alertas, tirados dos erros comuns.
- `palavrasChave`: 3 a 5 termos, com significado em uma frase.
- `resumao`: 4 a 6 frases curtas.
- **Não repita nos exemplos as contas, os textos nem as frases das questões abaixo**: o cartão não pode entregar a resposta.
- `**palavra**` deixa em negrito; use no termo principal de cada cartão. Sem HTML, sem emojis, sem listas.

## Porquês das erradas
- Uma frase para **cada** alternativa errada, com **até 25 palavras**: diz qual foi o engano e dá uma dica de como acertar.
- Seja **específico da questão**: cite o número, a palavra ou a parte do texto. Não escreva "está errado porque não é a resposta certa" nem repita a mesma frase em várias questões.
- Em conta, descubra de onde veio o número errado (somou em vez de tirar, parou na primeira conta, esqueceu os soltos). Se não houver um caminho claro, **não invente**: mostre como conferir ("7 × 8 é 56; 54 é 6 × 9").
- Faça a conta antes de escrever. Nunca chame de certa uma alternativa errada.
- Não copie a explicação que já existe; ela aparece logo depois, na mesma tela.
- Use os sinais ×, ÷ e − nas contas.

## Formato da resposta
Um bloco JSON válido **por assunto**, sem comentários e sem nada entre eles:

```json
{
  "id": "rf-ef02ma14",
  "clau": "…",
  "objetivos": [
    "Vou aprender a …"
  ],
  "cartoes": [
    {
      "titulo": "…",
      "texto": "…",
      "exemplo": "…"
    }
  ],
  "fiqueDeOlho": [
    "…"
  ],
  "palavrasChave": [
    {
      "termo": "…",
      "significado": "…"
    }
  ],
  "resumao": [
    "…"
  ],
  "porques": {
    "q01": {
      "Esfera": "…",
      "Cone": "…"
    }
  }
}
```

- Em `porques`, use o número da questão (`q01`, `q02`…). Dentro dela, **copie cada alternativa errada exatamente como está** (com ponto, acento e maiúscula) e escreva o porquê ao lado.
- Se precisar de aspas dentro de uma frase, use aspas simples.
- Não mude perguntas, alternativas nem explicações. Se achar erro em alguma questão, faça o porquê assim mesmo e avise o professor **fora** do arquivo.
- Entregue dentro de um arquivo de texto para baixar: `resposta-reforco-7.txt`.

---

## ASSUNTO `rf-ef02ma14`: Sólidos nos objetos

- **Habilidade da BNCC**: EF02MA14 — Reconhecer, nomear e comparar figuras geométricas espaciais (cubo, bloco retangular, pirâmide, cone, cilindro e esfera), relacionando-as com objetos do mundo físico.
- **O que os cartões ensinam**: cubo, bloco retangular, esfera, cilindro, cone e pirâmide em objetos do dia a dia; faces planas e partes curvas; vértices (pontas) e arestas (linhas onde as faces se encontram); figuras que aparecem nas faces.
- **Erros comuns neste assunto**: confundir cone com pirâmide e cilindro com esfera; confundir figura plana com sólido; trocar faces, vértices e arestas; esquecer a face de baixo.

### As 30 questões

**q01** Uma caixa de leite tem formato parecido com qual sólido?
- Certa: Bloco retangular
- Erradas: "Esfera" · "Cone"
- Explicação que já existe: A caixa de leite lembra um bloco retangular.

**q02** Qual figura lembra o formato de uma porta retangular?
- Certa: Retângulo
- Erradas: "Círculo" · "Triângulo"
- Explicação que já existe: A porta tem 4 lados com dois pares iguais, formando um retângulo.

**q03** Quantos lados iguais tem um quadrado?
- Certa: 4
- Erradas: "3" · "6"
- Explicação que já existe: O quadrado tem 4 lados do mesmo tamanho.

**q04** Qual objeto tem formato parecido com um cubo?
- Certa: Dado de jogo
- Erradas: "Lata de suco" · "Chapéu de festa"
- Explicação que já existe: O dado de jogo tem 6 faces quadradas iguais como um cubo.

**q05** Quantos lados tem um triângulo?
- Certa: 3
- Erradas: "4" · "5"
- Explicação que já existe: Todo triângulo tem 3 lados.

**q06** Qual objeto tem formato parecido com uma esfera?
- Certa: Bola de futebol
- Erradas: "Caixa de sapato" · "Dado de jogo"
- Explicação que já existe: A bola de futebol é redonda como uma esfera.

**q07** Qual sólido tem 6 faces quadradas do mesmo tamanho?
- Certa: cubo
- Erradas: "cone" · "esfera"
- Explicação que já existe: O cubo possui 6 faces quadradas iguais.

**q08** Qual sólido tem 1 base redonda e 1 ponta no alto?
- Certa: cone
- Erradas: "cilindro" · "cubo"
- Explicação que já existe: O cone tem base circular e apenas um vértice (ponta).

**q09** Um tambor de brinquedo redondo lembra qual sólido geométrico?
- Certa: cilindro
- Erradas: "pirâmide" · "esfera"
- Explicação que já existe: O tambor tem duas tampas redondas e lado curvo, como o cilindro.

**q10** Qual sólido tem faces laterais em forma de triângulo?
- Certa: pirâmide
- Erradas: "cubo" · "cilindro"
- Explicação que já existe: Os lados da pirâmide são triângulos que se juntam no topo.

**q11** Um lápis apontado tem a ponta parecida com qual sólido?
- Certa: cone
- Erradas: "esfera" · "cubo"
- Explicação que já existe: A ponta do lápis afina até um vértice, como o cone.

**q12** Uma melancia bem redondinha lembra qual sólido geométrico?
- Certa: esfera
- Erradas: "cilindro" · "cubo"
- Explicação que já existe: A melancia redonda lembra uma esfera.

**q13** Quantas pontas (vértices) tem um cubo?
- Certa: 8
- Erradas: "6" · "4"
- Explicação que já existe: O cubo tem 4 pontas em cima e 4 pontas embaixo, somando 8.

**q14** Uma caixa de presente com todos os lados quadrados lembra qual sólido?
- Certa: cubo
- Erradas: "cilindro" · "cone"
- Explicação que já existe: Quando todas as faces são quadradas iguais, temos um cubo.

**q15** Se olharmos um cone bem de baixo, pela sua base, qual figura vemos?
- Certa: Um círculo
- Erradas: "Um triângulo" · "Um quadrado"
- Explicação que já existe: A base do cone é redonda, formando um círculo.

**q16** Qual desses objetos lembra um cubo?
- Certa: bloco de montar quadradinho
- Erradas: "canudo de suco" · "chapéu de palhaço"
- Explicação que já existe: O bloco de montar quadradinho tem 6 faces iguais, como o cubo.

**q17** Quantas arestas (quinas) tem uma pirâmide de base quadrada?
- Certa: 8
- Erradas: "5" · "6"
- Explicação que já existe: São 4 arestas na base quadrada e 4 subindo até o topo, dando 8.

**q18** Qual destas duplas tem apenas sólidos com superfícies curvas?
- Certa: Esfera e cilindro
- Erradas: "Cubo e pirâmide" · "Bloco e cone"
- Explicação que já existe: Tanto a esfera quanto o cilindro possuem partes arredondadas (curvas).

**q19** Uma pilha de lanterna tem a forma de qual sólido geométrico?
- Certa: Cilindro
- Erradas: "Pirâmide" · "Esfera"
- Explicação que já existe: A pilha é redonda nas pontas e alongada no meio, igual a um cilindro.

**q20** Quantas faces planas tem uma esfera?
- Certa: 0
- Erradas: "1" · "6"
- Explicação que já existe: A esfera tem 0 faces planas: não tem nenhuma.

**q21** Lucas cortou uma esfera bem ao meio. Como ficou a parte plana do corte?
- Certa: Um círculo
- Erradas: "Um quadrado" · "Um triângulo"
- Explicação que já existe: Ao cortar uma bola ao meio, a face plana aberta tem forma de círculo.

**q22** Bia juntou 2 cubos iguais colando uma face na outra. Qual sólido ela formou?
- Certa: Um bloco retangular
- Erradas: "Uma pirâmide" · "Um cilindro"
- Explicação que já existe: Ao juntar dois cubos lado a lado, a figura fica mais comprida, virando um bloco retangular.

**q23** Somando os vértices de 1 cubo e 1 cone, quantos vértices temos ao todo?
- Certa: 9
- Erradas: "8" · "11"
- Explicação que já existe: O cubo tem 8 vértices e o cone tem 1; 8 + 1 = 9 vértices.

**q24** Somando as faces planas de 2 cilindros e 1 cone, quantas faces planas são?
- Certa: 5
- Erradas: "3" · "4"
- Explicação que já existe: Dois cilindros têm 4 faces planas no total, mais 1 do cone = 5 faces.

**q25** Qual destes objetos mistura um cilindro embaixo e uma semiesfera (metade de bola) em cima?
- Certa: Um cogumelo de brinquedo
- Erradas: "Uma caixa de leite" · "Um dado"
- Explicação que já existe: O caule lembra um cilindro e o chapéu redondo lembra metade de uma esfera.

**q26** Se tirarmos a tampa de cima de uma lata cilíndrica, quantas bases circulares sobram na lata?
- Certa: 1
- Erradas: "2" · "3"
- Explicação que já existe: A lata tinha 2 bases circulares; tirando a de cima, sobra 1 base no fundo.

**q27** Qual sólido tem o maior número de faces planas?
- Certa: Bloco retangular (6)
- Erradas: "Pirâmide quadrada (5)" · "Cilindro (2)"
- Explicação que já existe: O bloco retangular tem 6 faces planas, mais que a pirâmide (5) e o cilindro (2).

**q28** Pedro montou um boneco usando 1 esfera na cabeça, 1 cilindro no corpo e 2 blocos nas pernas. Quantos sólidos rolam?
- Certa: 2
- Erradas: "4" · "3"
- Explicação que já existe: Apenas a esfera e o cilindro rolam (2 sólidos); os blocos não rolam.

**q29** Qual sólido geométrico tem 9 arestas (quinas)?
- Certa: Prisma triangular
- Erradas: "Cubo" · "Pirâmide quadrada"
- Explicação que já existe: O prisma triangular tem 3 arestas na frente, 3 atrás e 3 ligando os lados: 9 arestas.

**q30** Se carimbarmos todas as faces de uma pirâmide de base quadrada, quais figuras aparecem?
- Certa: 1 quadrado e 4 triângulos
- Erradas: "4 quadrados e 1 triângulo" · "5 triângulos"
- Explicação que já existe: A base é 1 quadrado e os 4 lados que sobem são triângulos.

---

## ASSUNTO `rf-ef02ma17`: Pesado, leve e litro

- **Habilidade da BNCC**: EF02MA17 — Estimar, medir e comparar capacidade e massa, utilizando estratégias pessoais e unidades de medida não padronizadas ou padronizadas (litro, mililitro, grama e quilograma).
- **O que os cartões ensinam**: quilo e grama medem quanto pesa; litro e mililitro medem quanto cabe; 1 quilo = 1000 gramas; 1 litro = 1000 mililitros; qual instrumento usar; problemas com quilos e litros.
- **Erros comuns neste assunto**: trocar a unidade (litro por quilo); pensar que 1 quilo = 100 gramas; somar quando é para tirar; achar que o maior objeto é sempre o mais pesado.

### As 30 questões

**q01** Qual instrumento usamos para medir o peso de frutas na feira?
- Certa: Balança
- Erradas: "Régua" · "Relógio"
- Explicação que já existe: A balança serve para medir a massa ou peso.

**q02** Um lápis mede 15 centímetros e uma borracha mede 4. Qual é mais comprido?
- Certa: O lápis
- Erradas: "A borracha" · "Têm o mesmo tamanho"
- Explicação que já existe: O lápis é mais comprido: 15 centímetros é maior que 4 centímetros.

**q03** Qual instrumento usamos para medir o comprimento de um caderno?
- Certa: Régua
- Erradas: "Balança" · "Termômetro"
- Explicação que já existe: A régua mede comprimentos em centímetros.

**q04** Vovô encheu 6 garrafas de 1 litro com suco de caju. Quantos litros de suco ele guardou?
- Certa: 6 litros
- Erradas: "7 litros" · "12 litros"
- Explicação que já existe: Seis garrafas de 1 litro formam 6 litros de suco.

**q05** Bia comprou 2 pacotes de café de 500 gramas. Juntos, eles pesam quanto?
- Certa: 1 quilo
- Erradas: "100 gramas" · "5 quilos"
- Explicação que já existe: 500 gramas + 500 gramas = 1000 gramas, que é igual a 1 quilo.

**q06** Qual destas coisas tem menos de 1 quilo?
- Certa: Uma maçã
- Erradas: "Uma bicicleta" · "Um sofá"
- Explicação que já existe: Uma maçã pesa cerca de 150 gramas, bem menos que 1 quilo.

**q07** Um balde tem 8 litros de água e outro balde tem 6 litros. Quantos litros há nos dois juntos?
- Certa: 14 litros
- Erradas: "2 litros" · "12 litros"
- Explicação que já existe: Juntando os dois baldes: 8 + 6 = 14 litros de água.

**q08** Qual unidade usamos para medir coisas bem leves, como um pacote de tempero?
- Certa: Grama (g)
- Erradas: "Quilômetro (km)" · "Litro (L)"
- Explicação que já existe: Para pesos pequenos menores que 1 quilo, usamos o grama (g).

**q09** Em um garrafão havia 10 litros de água. Foram bebidos 3 litros. Quantos litros sobraram?
- Certa: 7 litros
- Erradas: "13 litros" · "5 litros"
- Explicação que já existe: Tirando 3 litros de 10 litros (10 − 3), sobraram 7 litros.

**q10** Uma jarra cheia tem 3 litros de água. Quantos litros há em 3 jarras cheias?
- Certa: 9 litros
- Erradas: "6 litros" · "12 litros"
- Explicação que já existe: Três jarras de 3 litros somam 3 + 3 + 3 = 9 litros.

**q11** Lucas pesa 28 quilos e sua irmã mais nova pesa 15 quilos. Qual é o peso dos dois juntos?
- Certa: 43 quilos
- Erradas: "33 quilos" · "13 quilos"
- Explicação que já existe: Somando os dois pesos: 28 + 15 = 43 quilos.

**q12** Num galão havia 30 litros de água. Usaram 15 litros para lavar o quintal. Quantos litros sobraram?
- Certa: 15 litros
- Erradas: "45 litros" · "10 litros"
- Explicação que já existe: Fazendo 30 − 15, sobram 15 litros de água no galão.

**q13** Uma caixa tem 6 pacotes de 2 quilos de farinha. Quantos quilos há na caixa?
- Certa: 12 quilos
- Erradas: "8 quilos" · "10 quilos"
- Explicação que já existe: São 6 pacotes de 2 quilos: 2 + 2 + 2 + 2 + 2 + 2 = 12 quilos.

**q14** Vovô colheu 16 quilos de mandioca e deu 7 quilos para a vizinha. Com quantos quilos ele ficou?
- Certa: 9 quilos
- Erradas: "8 quilos" · "23 quilos"
- Explicação que já existe: Tirando 7 quilos de 16 quilos (16 − 7), sobram 9 quilos.

**q15** Quantos litros de suco há em 7 caixinhas de 1 litro?
- Certa: 7 litros
- Erradas: "5 litros" · "8 litros"
- Explicação que já existe: Sete caixinhas de 1 litro somam 7 litros.

**q16** Qual destes objetos pesa menos?
- Certa: Um botão de camisa
- Erradas: "Uma mochila cheia" · "Um tijolo"
- Explicação que já existe: O botão é muito pequeno e leve, pesando apenas poucos gramas.

**q17** Qual destes objetos pesa mais que 1 quilo?
- Certa: Uma bicicleta
- Erradas: "Uma borracha" · "Um lápis"
- Explicação que já existe: A bicicleta é pesada e tem vários quilos; o lápis e a borracha pesam poucos gramas.

**q18** Uma sacola tem 3 pacotes de 3 quilos de sal. Qual é o peso total?
- Certa: 9 quilos
- Erradas: "6 quilos" · "15 quilos"
- Explicação que já existe: Somando 3 + 3 + 3 quilos, temos 9 quilos de sal.

**q19** Um pacote de feijão pesa 1 quilo. Quanto pesam 4 pacotes iguais?
- Certa: 4 quilos
- Erradas: "2 quilos" · "5 quilos"
- Explicação que já existe: Quatro pacotes de 1 quilo pesam 1 + 1 + 1 + 1 = 4 quilos.

**q20** Em uma panela cabem 5 litros de sopa. Em outra cabem 3 litros. Qual é a diferença entre elas?
- Certa: 2 litros
- Erradas: "8 litros" · "3 litros"
- Explicação que já existe: Fazendo 5 − 3, a diferença é de 2 litros.

**q21** Um garrafão cheio pesa 21 quilos. Quando está vazio, pesa 1 quilo. Quanto pesa só a água dentro dele?
- Certa: 20 quilos
- Erradas: "22 quilos" · "19 quilos"
- Explicação que já existe: 21 − 1 = 20 quilos de água.

**q22** Para encher uma piscina infantil de 90 litros, Léo usou 7 baldes de 10 litros. Quantos litros ainda faltam?
- Certa: 20 litros
- Erradas: "10 litros" · "31 litros"
- Explicação que já existe: 7 baldes de 10 L são 70 litros; de 70 para 90 faltam 20 litros.

**q23** Na balança, 1 caixa de maçãs e 1 pacote de 4 quilos pesam juntos 19 quilos. Quanto pesa só a caixa de maçãs?
- Certa: 15 quilos
- Erradas: "23 quilos" · "14 quilos"
- Explicação que já existe: 19 − 4 = 15 quilos.

**q24** Beto pesa 34 quilos. Seu irmão mais velho pesa o dobro menos 8 quilos. Quanto pesa o irmão?
- Certa: 60 quilos
- Erradas: "68 quilos" · "76 quilos"
- Explicação que já existe: O dobro de 34 é 68; 68 − 8 = 60 quilos.

**q25** Em um prato da balança há 12 quilos e no outro há 5 quilos. Quantos quilos precisamos pôr no lado mais leve para equilibrar?
- Certa: 7 quilos
- Erradas: "17 quilos" · "6 quilos"
- Explicação que já existe: Para 5 chegar em 12 faltam 12 − 5 = 7 quilos.

**q26** Uma mangueira solta 6 litros de água por minuto. Quantos litros ela solta em 9 minutos?
- Certa: 54 litros
- Erradas: "48 litros" · "61 litros"
- Explicação que já existe: 9 vezes 6 litros é igual a 54 litros.

**q27** Pedro tem um pacote de 1 quilo de açúcar e usou 350 gramas no doce. Quantos gramas sobraram?
- Certa: 650 gramas
- Erradas: "750 gramas" · "540 gramas"
- Explicação que já existe: 1 quilo tem 1000 gramas; 1000 − 350 = 650 gramas.

**q28** Dona Rosa comprou 3 caixas com 4 pacotes de 1 quilo de sal. Quantos quilos de sal ela comprou?
- Certa: 12 quilos
- Erradas: "7 quilos" · "16 quilos"
- Explicação que já existe: 3 vezes 4 pacotes = 12 pacotes de 1 quilo, que dá 12 quilos.

**q29** Um tanque tinha 65 litros de combustível. Gastaram 28 litros na viagem. Quantos litros sobraram?
- Certa: 37 litros
- Erradas: "43 litros" · "47 litros"
- Explicação que já existe: 65 − 28 = 37 litros.

**q30** Tia Clara tem 600 gramas de chocolate e precisa de 1 quilo (1000 gramas) para os ovos de Páscoa. Quanto falta?
- Certa: 400 gramas
- Erradas: "600 gramas" · "500 gramas"
- Explicação que já existe: 1000 − 600 = 400 gramas.

---

## Antes de entregar, confira
1. 2 blocos JSON válidos, um por assunto, com o `id` certo.
2. Todas as questões estão em `porques`, de `q01` a `q30`, sem pular nenhuma e sem "continua".
3. Cada questão tem todas as erradas, copiadas sem mudar nada, e a certa não aparece.
4. As contas dos porquês e dos exemplos estão corretas.
5. Nenhum exemplo dos cartões repete uma conta, um texto ou uma frase das questões.
