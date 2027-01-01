# Pacote 11 de 11 do reforço: Dividir · Compras e troco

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
  "id": "rf-ef03ma08",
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
      "9": "…",
      "14": "…"
    }
  }
}
```

- Em `porques`, use o número da questão (`q01`, `q02`…). Dentro dela, **copie cada alternativa errada exatamente como está** (com ponto, acento e maiúscula) e escreva o porquê ao lado.
- Se precisar de aspas dentro de uma frase, use aspas simples.
- Não mude perguntas, alternativas nem explicações. Se achar erro em alguma questão, faça o porquê assim mesmo e avise o professor **fora** do arquivo.
- Entregue dentro de um arquivo de texto para baixar: `resposta-reforco-11.txt`.

---

## ASSUNTO `rf-ef03ma08`: Dividir

- **Habilidade da BNCC**: EF03MA08 — Resolver e elaborar problemas de divisão de um número natural por outro (até 10), com resto zero e com resto diferente de zero, com os significados de repartição equitativa e de medida, por meio de estratégias e registros pessoais.
- **O que os cartões ensinam**: dividir é repartir em partes iguais ou ver quantos grupos cabem; usar a tabuada ao contrário; o que sobra é o resto, sempre menor que o número pelo qual se divide; problemas com duas contas.
- **Erros comuns neste assunto**: subtrair em vez de dividir (40 − 8 em vez de 40 ÷ 8); errar por 1 na tabuada; esquecer o resto ou deixar resto grande demais.

### As 30 questões

**q01** Mamãe repartiu 16 maçãs igualmente entre 2 cestas. Quantas maçãs ficaram em cada cesta?
- Certa: 8
- Erradas: "9" · "14"
- Explicação que já existe: 16 ÷ 2 = 8. Ficaram 8 maçãs em cada cesta.

**q02** Papai repartiu 14 lápis igualmente entre 3 filhos. Quantos lápis cada filho ganhou e quantos restaram na caixa?
- Certa: 4 lápis cada e restaram 2
- Erradas: "5 lápis cada e restou 1" · "3 lápis cada e restaram 3"
- Explicação que já existe: 3 grupos de 4 dão 12 lápis: 4 lápis cada e restaram 2 na caixa.

**q03** Qual divisão tem como resultado o número 6?
- Certa: 30 ÷ 5
- Erradas: "24 ÷ 6" · "35 ÷ 5"
- Explicação que já existe: 30 ÷ 5 = 6, pois 5 × 6 = 30. A divisão é 30 ÷ 5.

**q04** Havia 17 balas para repartir igualmente entre 4 crianças. Quantas balas cada uma recebeu e quantas sobraram?
- Certa: 4 balas cada e sobrou 1
- Erradas: "5 balas cada e sobrou 1" · "3 balas cada e sobraram 2"
- Explicação que já existe: 4 grupos de 4 dão 16 balas: 4 balas cada e sobrou 1.

**q05** Se 4 × 7 = 28, qual é o resultado de 28 ÷ 4?
- Certa: 7
- Erradas: "6" · "9"
- Explicação que já existe: A divisão é a operação inversa da multiplicação: 28 dividido por 4 é 7.

**q06** Quanto é 18 ÷ 3?
- Certa: 6
- Erradas: "7" · "15"
- Explicação que já existe: 18 ÷ 3 = 6. Repartindo 18 em 3 partes iguais, cada parte fica com 6, porque 3 × 6 = 18.

**q07** Quanto é 14 ÷ 2?
- Certa: 7
- Erradas: "8" · "12"
- Explicação que já existe: 14 ÷ 2 = 7, porque 7 + 7 = 14.

**q08** Bia organizou 20 livros igualmente em 2 prateleiras. Quantos livros ficaram em cada prateleira?
- Certa: 10
- Erradas: "11" · "18"
- Explicação que já existe: 20 ÷ 2 = 10. Ficaram 10 livros em cada prateleira.

**q09** Tia Clara repartiu 18 ovos igualmente entre 6 receitas de bolo. Quantos ovos usou em cada receita?
- Certa: 3
- Erradas: "4" · "12"
- Explicação que já existe: 18 ÷ 6 = 3. Ela usou 3 ovos em cada receita.

**q10** Lucas repartiu 18 morangos igualmente em 2 tigelas. Quantos morangos ficaram em cada tigela?
- Certa: 9
- Erradas: "10" · "16"
- Explicação que já existe: 18 ÷ 2 = 9. Ficaram 9 morangos em cada tigela.

**q11** Papai repartiu 20 maçãs igualmente entre 4 crianças. Quantas maçãs cada criança recebeu?
- Certa: 5
- Erradas: "6" · "16"
- Explicação que já existe: 20 ÷ 4 = 5. Cada criança recebeu 5 maçãs.

**q12** Tio Rui dividiu 15 mangas igualmente entre 5 vizinhos. Quantas mangas cada vizinho ganhou?
- Certa: 3
- Erradas: "4" · "10"
- Explicação que já existe: 15 ÷ 5 = 3. Cada vizinho ganhou 3 mangas.

**q13** O tratador dividiu 14 frutas igualmente entre 7 araras. Quantas frutas cada arara recebeu?
- Certa: 2
- Erradas: "3" · "7"
- Explicação que já existe: 14 ÷ 7 = 2. Cada arara recebeu 2 frutas.

**q14** Divida 8 maçãs entre 2 crianças. Quantas cada uma recebe?
- Certa: 4
- Erradas: "5" · "6"
- Explicação que já existe: 8 ÷ 2 = 4 maçãs para cada criança.

**q15** Quanto é 15 ÷ 3?
- Certa: 5
- Erradas: "6" · "12"
- Explicação que já existe: 15 ÷ 3 = 5, porque 5 + 5 + 5 = 15.

**q16** Vovó repartiu 18 rosquinhas igualmente em 2 potes. Quantas rosquinhas ficaram em cada pote?
- Certa: 9
- Erradas: "10" · "16"
- Explicação que já existe: 18 ÷ 2 = 9. Ficaram 9 rosquinhas em cada pote.

**q17** Se 8 × 14 = 112, qual é o resultado da divisão 112 ÷ 8?
- Certa: 14
- Erradas: "17" · "12"
- Explicação que já existe: A divisão é o inverso da multiplicação: se 8 × 14 = 112, então 112 ÷ 8 = 14.

**q18** Lucas guardou 18 tênis divididos igualmente em 9 prateleiras. Quantos tênis ficaram em cada prateleira?
- Certa: 2
- Erradas: "3" · "9"
- Explicação que já existe: 18 ÷ 9 = 2. Ficaram 2 tênis em cada prateleira.

**q19** Mamãe guardou 16 luvas repartidas igualmente em 8 gavetas. Quantas luvas ficaram em cada gaveta?
- Certa: 2
- Erradas: "3" · "8"
- Explicação que já existe: 16 ÷ 8 = 2. Ficaram 2 luvas em cada gaveta.

**q20** Qual divisão exata tem como resultado o número 25?
- Certa: 150 ÷ 6
- Erradas: "140 ÷ 6" · "125 ÷ 6"
- Explicação que já existe: 6 × 25 = 150, por isso 150 dividido por 6 dá exatamente 25.

**q21** Para a excursão, 420 alunos foram divididos igualmente em 7 ônibus. Quantos alunos foram em cada ônibus?
- Certa: 60
- Erradas: "61" · "413"
- Explicação que já existe: 420 ÷ 7 = 60. Foram 60 alunos em cada ônibus.

**q22** A florista repartiu 432 rosas igualmente em 8 vasos grandes. Quantas rosas ficaram em cada vaso?
- Certa: 54
- Erradas: "55" · "424"
- Explicação que já existe: 432 ÷ 8 = 54. Ficaram 54 rosas em cada vaso.

**q23** O padeiro fez 68 pãezinhos e vai embalar 8 em cada pacote. Quantos pacotes completos ele monta e quantos pãezinhos restam?
- Certa: 8 pacotes e restam 4
- Erradas: "9 pacotes e restam 4" · "8 pacotes e restam 2"
- Explicação que já existe: 8 × 8 = 64 pãezinhos embalados em 8 pacotes, restando 68 − 64 = 4 pãezinhos.

**q24** A livraria repartiu 648 livros igualmente em 9 estantes. Quantos livros ficaram em cada estante?
- Certa: 72
- Erradas: "73" · "639"
- Explicação que já existe: 648 ÷ 9 = 72. Ficaram 72 livros em cada estante.

**q25** Bia tem 53 figurinhas e quer repartir igualmente entre 6 amigas. Quantas figurinhas cada amiga recebe e quantas sobram?
- Certa: 8 cada e sobram 5
- Erradas: "9 cada e sobra 1" · "7 cada e sobram 11"
- Explicação que já existe: 6 × 8 = 48 figurinhas distribuídas, e sobram 53 − 48 = 5 figurinhas.

**q26** O sítio dividiu 672 mangas igualmente em 7 caixas grandes. Quantas mangas ficaram em cada caixa?
- Certa: 96
- Erradas: "97" · "665"
- Explicação que já existe: 672 ÷ 7 = 96. Ficaram 96 mangas em cada caixa.

**q27** A turma juntou 250 tampinhas, mas 34 estavam amassadas. O restante foi dividido igualmente em 6 caixas. Quantas ficaram em cada caixa?
- Certa: 36
- Erradas: "37" · "41"
- Explicação que já existe: Sobraram 250 − 34 = 216 tampinhas boas; dividindo por 6, ficam 36 em cada caixa.

**q28** O depósito repartiu 504 garrafas igualmente em 6 caixotes. Quantas garrafas ficaram em cada caixote?
- Certa: 84
- Erradas: "85" · "498"
- Explicação que já existe: 504 ÷ 6 = 84. Ficaram 84 garrafas em cada caixote.

**q29** Havia 145 laranjas em um cesto e mais 95 em outro. Tudo foi repartido igualmente em 8 sacolas. Quantas laranjas ficaram em cada sacola?
- Certa: 30
- Erradas: "31" · "25"
- Explicação que já existe: Ao todo são 145 + 95 = 240 laranjas; dividindo por 8, ficam 240 ÷ 8 = 30 em cada sacola.

**q30** Na obra foram divididos 576 tijolos igualmente em 8 pilhas. Quantos tijolos há em cada pilha?
- Certa: 72
- Erradas: "73" · "568"
- Explicação que já existe: 576 ÷ 8 = 72. Há 72 tijolos em cada pilha.

---

## ASSUNTO `rf-ef03ma24`: Compras e troco

- **Habilidade da BNCC**: EF03MA24 — Resolver e elaborar problemas que envolvam a comparação e a equivalência de valores monetários do sistema brasileiro em situações de compra, venda e troca.
- **O que os cartões ensinam**: somar o que foi comprado, multiplicando quando há mais de um igual; troco = dinheiro dado − total da compra; conferir o troco somando de volta; ler uma tabela de preços.
- **Erros comuns neste assunto**: responder o total da compra em vez do troco; somar o dinheiro dado com o preço; esquecer o segundo item igual; escolher na tabela um produto que não foi comprado.

### As 30 questões

**q01** Um caderno custa 8 reais. Pagando com 10 reais, quanto sobra de troco?
- Certa: 2 reais
- Erradas: "3 reais" · "4 reais"
- Explicação que já existe: 10 − 8 = 2 reais.

**q02** Se um lápis custa 3 reais e você paga com 5 reais, qual é o troco?
- Certa: 2 reais
- Erradas: "1 real" · "4 reais"
- Explicação que já existe: 5 − 3 = 2 reais de troco.

**q03** Lia comprou uma borracha de 3 reais e pagou com 5 reais. Quanto recebeu de troco?
- Certa: 2
- Erradas: "3" · "8"
- Explicação que já existe: 5 − 3 = 2. O troco foi de 2 reais.

**q04** Léo comprou um lápis de 6 reais e pagou com 10 reais. Quanto recebeu de troco?
- Certa: 4
- Erradas: "5" · "16"
- Explicação que já existe: 10 − 6 = 4. O troco foi de 4 reais.

**q05** Um bolo custa 14 reais e você paga com uma nota de 20 reais. Qual o troco?
- Certa: 6 reais
- Erradas: "5 reais" · "8 reais"
- Explicação que já existe: 20 − 14 = 6 reais.

**q06** Se um suco custa 6 reais e você paga com 10 reais, qual o troco?
- Certa: 4 reais
- Erradas: "3 reais" · "6 reais"
- Explicação que já existe: 10 − 6 = 4 reais.

**q07** Teo comprou um sorvete de 7 reais e pagou com 10 reais. Quanto recebeu de troco?
- Certa: 3
- Erradas: "4" · "17"
- Explicação que já existe: 10 − 7 = 3. O troco foi de 3 reais.

**q08** Ana comprou um suco de 6 reais e pagou com uma nota de 10 reais. Quanto recebeu de troco?
- Certa: 4
- Erradas: "5" · "16"
- Explicação que já existe: 10 − 6 = 4. Ana recebeu 4 reais de troco.

**q09** Rafael comprou 3 pães franceses (R$ 1,00 cada) e 1 copo de suco (R$ 4,00). Pagou com R$ 10,00. Qual foi o troco?
- Certa: R$ 3,00
- Erradas: "R$ 7,00" · "R$ 2,00"
- Explicação que já existe: 3 + 4 = 7. Troco: 10 − 7 = R$ 3,00.

**q10** Marina comprou 1 caderno (R$ 14,00) e 2 borrachas (R$ 2,00 cada). Pagou com R$ 20,00. Quanto sobrou de troco?
- Certa: R$ 2,00
- Erradas: "R$ 4,00" · "R$ 6,00"
- Explicação que já existe: 14 + 2 + 2 = 18. Troco: 20 − 18 = R$ 2,00.

**q11** Na quitanda, o quilo da banana custa R$ 5,00 e a manga custa R$ 3,00. Vovó comprou 2 kg de banana e 2 mangas. Quanto gastou?
- Certa: R$ 16,00
- Erradas: "R$ 8,00" · "R$ 13,00"
- Explicação que já existe: 2 kg de banana custam R$ 10,00 e 2 mangas custam R$ 6,00. Ao todo são R$ 16,00.

**q12** Tabela: 1 kg de cenoura = R$ 4,00; 1 repolho = R$ 3,00; 1 alface = R$ 2,00. Comprou 1 kg de cenoura, 1 repolho e 1 alface. Quanto gastou?
- Certa: R$ 9,00
- Erradas: "R$ 7,00" · "R$ 10,00"
- Explicação que já existe: 4,00 + 3,00 + 2,00 = R$ 9,00.

**q13** Tabela: 1 pote de geleia = R$ 9,00; 1 pão de forma = R$ 7,00; 1 manteiga = R$ 8,00. Comprou 1 pão de forma e 1 manteiga. Pagou com R$ 20,00. Qual o troco?
- Certa: R$ 5,00
- Erradas: "R$ 15,00" · "R$ 6,00"
- Explicação que já existe: 7,00 + 8,00 = R$ 15,00. Troco: 20,00 − 15,00 = R$ 5,00.

**q14** Tia Bia trocou uma nota de 10 reais por moedas de 1 real. Quantas moedas ela recebeu?
- Certa: 10 moedas
- Erradas: "5 moedas" · "20 moedas"
- Explicação que já existe: Como cada moeda vale 1 real, 10 reais equivalem a 10 moedas de 1 real.

**q15** Pedro levou uma nota de 20 reais à padaria e gastou 12 reais. Quantos reais ele recebeu de troco?
- Certa: 8
- Erradas: "12" · "32"
- Explicação que já existe: 20 − 12 = 8. Pedro recebeu 8 reais de troco.

**q16** Na papelaria, o caderno custa 11 reais e o apontador custa 3 reais. Pedro comprou 1 caderno e 2 apontadores e pagou com 20 reais. Quanto recebeu de troco?
- Certa: 3 reais
- Erradas: "17 reais" · "6 reais"
- Explicação que já existe: 1 caderno (11 reais) + 2 apontadores (6 reais) = 17 reais. Pagando com 20 reais, o troco é 20 − 17 = 3 reais.

**q17** Dona Lúcia gastou 37 reais na farmácia e pagou com uma nota de 50 reais. Quanto ela recebeu de troco?
- Certa: 13 reais
- Erradas: "23 reais" · "27 reais"
- Explicação que já existe: 50 menos 37 é igual a 13 reais de troco.

**q18** Caio comprou um gibizinho de R$ 8,00 e um álbum de R$ 15,00. Pagou com R$ 30,00. Qual foi o troco?
- Certa: R$ 7,00
- Erradas: "R$ 17,00" · "R$ 23,00"
- Explicação que já existe: 8 + 15 = 23 reais. De R$ 30,00 sobram R$ 7,00 de troco.

**q19** Bia pagou um brinquedo de 26 reais com uma nota de 50 reais e recebeu 3 notas de troco. Quais notas ela recebeu?
- Certa: 1 nota de 20 e 2 de 2
- Erradas: "2 notas de 10 e 1 de 5" · "1 nota de 20 e 2 de 5"
- Explicação que já existe: 50 − 26 = 24 reais. Com 3 notas, ela recebeu 1 de 20 e 2 de 2 reais (20 + 2 + 2 = 24).

**q20** Tabela: 1 pastel = R$ 6,00; 1 caldo de cana = R$ 4,00. Ana comprou 2 pastéis e 1 caldo de cana. Pagou com R$ 20,00. Qual foi o troco?
- Certa: R$ 4,00
- Erradas: "R$ 10,00" · "R$ 16,00"
- Explicação que já existe: 2 pastéis (R$ 12,00) + 1 caldo (R$ 4,00) = R$ 16,00. O troco para R$ 20,00 é R$ 4,00.

**q21** Mamãe pagou uma conta de 164 reais usando 200 reais. Quanto ela recebeu de troco?
- Certa: 36
- Erradas: "37" · "364"
- Explicação que já existe: 200 − 164 = 36. Ela recebeu 36 reais de troco.

**q22** Tio Pedro comprou uma bicicleta infantil por 245 reais e pagou com 300 reais. Qual foi o troco?
- Certa: 55
- Erradas: "56" · "545"
- Explicação que já existe: 300 − 245 = 55. O troco foi de 55 reais.

**q23** Tabela: vaso = 36 reais; saco de terra = 15 reais; muda de rosa = 12 reais. Vovó comprou 1 vaso, 1 saco de terra e 2 mudas. Pagou com 100 reais. Qual o troco?
- Certa: 25 reais
- Erradas: "75 reais" · "37 reais"
- Explicação que já existe: A compra deu 36 + 15 + 24 = 75 reais; pagando com 100 reais, o troco é 25 reais.

**q24** Tabela: livro de ciências = 44 reais; atlas = 52 reais; dicionário = 39 reais. A escola comprou o livro de ciências e o atlas com 100 reais. Qual foi o troco?
- Certa: 4 reais
- Erradas: "96 reais" · "14 reais"
- Explicação que já existe: Os dois livros custam 44 + 52 = 96 reais; pagando com 100 reais, sobram 4 reais.

**q25** Na feira de artesanato, o chapéu custa 38 reais e a bolsa custa 49 reais. Tia Clara comprou os dois e pagou com 100 reais. Quanto sobrou de troco?
- Certa: 13 reais
- Erradas: "87 reais" · "23 reais"
- Explicação que já existe: Chapéu e bolsa custam 38 + 49 = 87 reais; pagando com 100 reais, sobram 13 reais.

**q26** O clube comprou redes de gol por 365 reais e pagou com 500 reais. Quanto sobrou de troco?
- Certa: 135
- Erradas: "136" · "865"
- Explicação que já existe: 500 − 365 = 135. Sobraram 135 reais de troco.

**q27** Dona Ana deu uma nota de 100 reais para pagar um pedido de 76 reais. Qual foi o troco?
- Certa: 24
- Erradas: "25" · "176"
- Explicação que já existe: 100 − 76 = 24. O troco foi de 24 reais.

**q28** Tabela de preços: camiseta = 35 reais; bermuda = 28 reais; boné = 19 reais. Pedro comprou 1 camiseta e 1 bermuda, pagando com 100 reais. Qual foi o troco?
- Certa: 37 reais
- Erradas: "63 reais" · "47 reais"
- Explicação que já existe: Camiseta e bermuda custam 35 + 28 = 63 reais; o troco para 100 reais é 37 reais.

**q29** No armazém, 1 saco de ração para aves custa 47 reais e 1 comedouro custa 29 reais. Tio Marcos comprou 2 sacos de ração e pagou com 100 reais. Qual foi o troco?
- Certa: 6 reais
- Erradas: "94 reais" · "16 reais"
- Explicação que já existe: Dois sacos custam 47 + 47 = 94 reais; pagando com 100 reais, o troco é 6 reais.

**q30** Tabela: 1 pacote de ração = 64 reais; 1 coleira = 22 reais; 1 tigela = 18 reais. Davi comprou 1 ração e 1 coleira com 100 reais. Quanto recebeu de troco?
- Certa: 14 reais
- Erradas: "86 reais" · "24 reais"
- Explicação que já existe: Ração e coleira custam 64 + 22 = 86 reais; pagando com 100 reais, o troco é 14 reais.

---

## Antes de entregar, confira
1. 2 blocos JSON válidos, um por assunto, com o `id` certo.
2. Todas as questões estão em `porques`, de `q01` a `q30`, sem pular nenhuma e sem "continua".
3. Cada questão tem todas as erradas, copiadas sem mudar nada, e a certa não aparece.
4. As contas dos porquês e dos exemplos estão corretas.
5. Nenhum exemplo dos cartões repete uma conta, um texto ou uma frase das questões.
