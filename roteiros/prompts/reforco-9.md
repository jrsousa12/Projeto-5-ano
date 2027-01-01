# Pacote 9 de 11 do reforço: Números até 1000 · Fatos de somar e multiplicar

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
  "id": "rf-ef03ma01",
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
      "805, 795 e 810": "…",
      "810, 805 e 795": "…"
    }
  }
}
```

- Em `porques`, use o número da questão (`q01`, `q02`…). Dentro dela, **copie cada alternativa errada exatamente como está** (com ponto, acento e maiúscula) e escreva o porquê ao lado.
- Se precisar de aspas dentro de uma frase, use aspas simples.
- Não mude perguntas, alternativas nem explicações. Se achar erro em alguma questão, faça o porquê assim mesmo e avise o professor **fora** do arquivo.
- Entregue dentro de um arquivo de texto para baixar: `resposta-reforco-9.txt`.

---

## ASSUNTO `rf-ef03ma01`: Números até 1000

- **Habilidade da BNCC**: EF03MA01 — Ler, escrever e comparar números naturais de até a ordem de unidade de milhar, estabelecendo relações entre os registros numéricos e em língua materna.
- **O que os cartões ensinam**: centena, dezena e unidade; ler e escrever números até 1000; o zero que guarda lugar (104 e 140); comparar começando pelas centenas; antes e depois quando vira a dezena (249 → 250).
- **Erros comuns neste assunto**: esquecer o zero; trocar dezenas por unidades; comparar pelo último algarismo; errar ao virar a dezena ou a centena.

### As 30 questões

**q01** Qual é a ordem do menor para o maior: 810, 795 e 805?
- Certa: 795, 805 e 810
- Erradas: "805, 795 e 810" · "810, 805 e 795"
- Explicação que já existe: 795 vem antes de 800, depois vem 805 e por último 810.

**q02** Como escrevemos com algarismos o número 'quatrocentos e vinte e oito'?
- Certa: 428
- Erradas: "482" · "438"
- Explicação que já existe: Quatrocentos (400) + vinte (20) + oito (8) forma 428.

**q03** Como se lê o número 290?
- Certa: Duzentos e noventa
- Erradas: "Duzentos e nove" · "Novecentos e vinte"
- Explicação que já existe: O número 290 se lê duzentos e noventa.

**q04** Qual número é igual a 900 + 30 + 2?
- Certa: 932
- Erradas: "923" · "942"
- Explicação que já existe: Somando 900 + 30 + 2, temos 932.

**q05** Qual número está entre 360 e 370?
- Certa: 369
- Erradas: "358" · "375"
- Explicação que já existe: O número 369 é maior que 360 e menor que 370.

**q06** Como escrevemos 'seiscentos e oitenta e um' com algarismos?
- Certa: 681
- Erradas: "618" · "691"
- Explicação que já existe: Seiscentos (600) + oitenta (80) + um (1) = 681.

**q07** Qual número representa 'quinhentos e setenta'?
- Certa: 570
- Erradas: "507" · "750"
- Explicação que já existe: Quinhentos (500) + setenta (70) = 570.

**q08** Na biblioteca da escola há 425 livros de aventura e 452 livros de ciências. Qual coleção tem mais livros?
- Certa: A de ciências (452)
- Erradas: "A de aventura (425)" · "As duas têm a mesma quantidade"
- Explicação que já existe: 452 é maior que 425 porque tem 5 dezenas contra 2 dezenas.

**q09** Bia contou 415 conchinhas na praia e Pedro contou 451. Quem contou mais conchinhas?
- Certa: Pedro (451)
- Erradas: "Bia (415)" · "Contaram a mesma quantidade"
- Explicação que já existe: Os dois números têm 4 centenas, mas 451 tem 5 dezenas e 415 tem só 1 dezena.

**q10** Como escrevemos 'cento e quatro' usando algarismos?
- Certa: 104
- Erradas: "140" · "114"
- Explicação que já existe: Cento (100) e quatro (4) não tem dezenas, então escrevemos 104.

**q11** Qual é o antecessor de 410?
- Certa: 409
- Erradas: "411" · "400"
- Explicação que já existe: Antes do número 410 vem o 409.

**q12** Qual número tem o algarismo 4 na ordem das centenas e 7 nas unidades?
- Certa: 417
- Erradas: "471" · "418"
- Explicação que já existe: Em 417, o 4 ocupa as centenas e o 7 ocupa as unidades.

**q13** No número 381, qual algarismo ocupa a ordem das unidades?
- Certa: 1
- Erradas: "8" · "3"
- Explicação que já existe: Em 381, o 3 é centena, o 8 é dezena e o 1 é unidade.

**q14** No número 482, quanto vale o algarismo 8?
- Certa: 80
- Erradas: "81" · "90"
- Explicação que já existe: O algarismo 8 está na ordem das dezenas, por isso vale 80.

**q15** Na fila do cinema, Lucas pegou a senha 289. Qual é o número da senha seguinte?
- Certa: 290
- Erradas: "288" · "299"
- Explicação que já existe: Logo depois do 289 vem o 290.

**q16** Qual número vem logo depois de 249?
- Certa: 250
- Erradas: "248" · "260"
- Explicação que já existe: Depois de 249 vem o número 250.

**q17** Como escrevemos 'duzentos e cinquenta e três' em algarismos?
- Certa: 253
- Erradas: "235" · "263"
- Explicação que já existe: Duzentos (200) + cinquenta (50) + três (3) = 253.

**q18** Na gincana, o 5º A arrecadou 128 garrafas, o 5º B arrecadou 142 e o 5º C arrecadou 119. Qual turma arrecadou mais garrafas?
- Certa: 5º B (142 garrafas)
- Erradas: "5º A (128 garrafas)" · "5º C (119 garrafas)"
- Explicação que já existe: Comparando: 142 é maior que 128 e 119.

**q19** Qual número é MENOR: 215, 251 ou 209?
- Certa: 209
- Erradas: "215" · "251"
- Explicação que já existe: 209 < 215 < 251.

**q20** Qual é a ordem da distância mais curta para a mais longa: 300 m, 120 m e 250 m?
- Certa: 120 m, 250 m e 300 m
- Erradas: "250 m, 120 m e 300 m" · "300 m, 250 m e 120 m"
- Explicação que já existe: 120 < 250 < 300.

**q21** No jogo de pontos, Ana fez 740 pontos, Leo fez 704 e Mia fez 744. Quem ficou em segundo lugar?
- Certa: Ana (740)
- Erradas: "Mia (744)" · "Leo (704)"
- Explicação que já existe: Do maior para o menor temos: 744 (1º), 740 (2º) e 704 (3º). Ana ficou em segundo.

**q22** Qual número é formado por 9 centenas, 0 dezenas e 4 unidades?
- Certa: 904
- Erradas: "940" · "914"
- Explicação que já existe: Com 9 centenas (900), 0 dezenas e 4 unidades, escrevemos 904.

**q23** Um álbum tem 600 figurinhas e Caio já colou 598. Quantas figurinhas faltam para completar o álbum?
- Certa: 2 figurinhas
- Erradas: "12 figurinhas" · "1 figurinha"
- Explicação que já existe: Depois do 598 vêm o 599 e o 600, então faltam 2 figurinhas.

**q24** Qual é o número que vem imediatamente antes de 910?
- Certa: 909
- Erradas: "911" · "900"
- Explicação que já existe: O antecessor de 910 é 909.

**q25** Quantas dezenas inteiras existem no número 600?
- Certa: 60 dezenas
- Erradas: "6 dezenas" · "600 dezenas"
- Explicação que já existe: Uma centena vale 10 dezenas, então 6 centenas (600) formam 60 dezenas.

**q26** Uma trilha tem 1000 metros. Se Júlia já caminhou 995 metros, quantos metros faltam para o final?
- Certa: 5 metros
- Erradas: "15 metros" · "4 metros"
- Explicação que já existe: De 995 até 1000 faltam 5 metros (996, 997, 998, 999, 1000).

**q27** Pedro estava na página 698 do livro e leu mais 3 páginas. Em qual página ele parou?
- Certa: 701
- Erradas: "700" · "711"
- Explicação que já existe: Contando 3 páginas depois de 698: 699, 700 e 701.

**q28** Qual é o MAIOR número de três algarismos diferentes formado por 6, 9 e 1?
- Certa: 961
- Erradas: "916" · "691"
- Explicação que já existe: Colocando os algarismos do maior para o menor (9, 6 e 1), formamos 961.

**q29** Qual é a decomposição correta do número 947?
- Certa: 900 + 40 + 7
- Erradas: "900 + 70 + 4" · "90 + 40 + 7"
- Explicação que já existe: 947 tem 9 centenas (900), 4 dezenas (40) e 7 unidades (7).

**q30** Qual número está entre 715 e 725 e termina com o algarismo 9?
- Certa: 719
- Erradas: "729" · "791"
- Explicação que já existe: O número 719 fica entre 715 e 725 e tem 9 nas unidades.

---

## ASSUNTO `rf-ef03ma03`: Fatos de somar e multiplicar

- **Habilidade da BNCC**: EF03MA03 — Construir e utilizar fatos básicos da adição e da multiplicação para o cálculo mental ou escrito.
- **O que os cartões ensinam**: tabuada como grupos iguais; trocar a ordem não muda o resultado (4 × 5 = 5 × 4); usar uma conta conhecida para achar outra; ler uma tabela de preços e somar os itens.
- **Erros comuns neste assunto**: somar os dois números em vez de multiplicar; pular para o resultado vizinho da tabuada; esquecer de multiplicar o preço pela quantidade.

### As 30 questões

**q01** Quanto é 2 × 2?
- Certa: 4
- Erradas: "5" · "6"
- Explicação que já existe: 2 × 2 = 4. São 2 grupos de 2: 2 + 2 = 4.

**q02** Quanto é 3 × 3?
- Certa: 9
- Erradas: "10" · "12"
- Explicação que já existe: 3 × 3 = 9. São 3 grupos de 3: 3 + 3 + 3 = 9.

**q03** Há 3 pratos com 2 balas em cada um. Quantas balas há ao todo?
- Certa: 6
- Erradas: "5" · "8"
- Explicação que já existe: 3 × 2 = 6. Ao todo são 6 balas.

**q04** Quanto é 2 × 3?
- Certa: 6
- Erradas: "5" · "9"
- Explicação que já existe: 2 × 3 = 6. São 2 grupos de 3: 3 + 3 = 6.

**q05** Qual multiplicação tem o mesmo resultado de 6 × 4?
- Certa: 8 × 3
- Erradas: "7 × 3" · "9 × 3"
- Explicação que já existe: 6 × 4 é igual a 24, e 8 × 3 também é igual a 24.

**q06** Qual conta dá 56?
- Certa: 7 × 8
- Erradas: "6 × 9" · "8 × 8"
- Explicação que já existe: Na tabuada, 7 vezes 8 é igual a 56.

**q07** Mamãe colocou 4 maçãs em cada uma das 3 cestas. Quantas maçãs há ao todo?
- Certa: 12
- Erradas: "7" · "16"
- Explicação que já existe: 3 × 4 = 12. Há 12 maçãs ao todo.

**q08** Uma semana tem 7 dias. Quantos dias têm 2 semanas?
- Certa: 14
- Erradas: "9" · "21"
- Explicação que já existe: 2 × 7 = 14. Duas semanas têm 14 dias.

**q09** Na estante há 2 prateleiras com 9 livros em cada uma. Quantos livros há na estante?
- Certa: 18
- Erradas: "11" · "27"
- Explicação que já existe: 2 × 9 = 18. Há 18 livros na estante.

**q10** Lucas colocou 8 biscoitos em cada um dos 2 pratos. Quantos biscoitos ele colocou?
- Certa: 16
- Erradas: "10" · "24"
- Explicação que já existe: 2 × 8 = 16. Ele colocou 16 biscoitos.

**q11** No jardim de casa há 6 vasos com 3 tulipas em cada vaso. Quantas tulipas há no jardim?
- Certa: 18
- Erradas: "9" · "21"
- Explicação que já existe: 6 × 3 = 18. Há 18 tulipas no jardim.

**q12** Tia Ana arrumou 3 bandejas com 6 bolinhos em cada bandeja. Quantos bolinhos ela arrumou?
- Certa: 18
- Erradas: "9" · "24"
- Explicação que já existe: 3 × 6 = 18. Ela arrumou 18 bolinhos.

**q13** A janela da sala tem 4 colunas com 4 vidros em cada coluna. Quantos vidros tem a janela?
- Certa: 16
- Erradas: "8" · "20"
- Explicação que já existe: 4 × 4 = 16. A janela tem 16 vidros.

**q14** Na mesa há 3 estojos com 5 lápis em cada um. Quantos lápis há no total?
- Certa: 15
- Erradas: "8" · "20"
- Explicação que já existe: 3 × 5 = 15. Há 15 lápis no total.

**q15** Vovó comprou 2 caixas com 6 ovos em cada caixa. Quantos ovos ela comprou?
- Certa: 12
- Erradas: "8" · "18"
- Explicação que já existe: 2 × 6 = 12. Ela comprou 12 ovos.

**q16** Para a festa, papai encheu 5 pacotes com 3 balões em cada um. Quantos balões ele encheu?
- Certa: 15
- Erradas: "8" · "18"
- Explicação que já existe: 5 × 3 = 15. Ele encheu 15 balões.

**q17** No bolo de aniversário há 8 duplas de cerejas (2 cerejas em cada dupla). Quantas cerejas enfeitam o bolo?
- Certa: 16
- Erradas: "10" · "18"
- Explicação que já existe: 8 × 2 = 16. 16 cerejas enfeitam o bolo.

**q18** 5 crianças levantaram as 2 mãos na sala. Quantas mãos ficaram levantadas?
- Certa: 10
- Erradas: "7" · "12"
- Explicação que já existe: 5 × 2 = 10. Ficaram 10 mãos levantadas.

**q19** Cada um dos 3 cachorros ganhou 3 ossinhos. Quantos ossinhos eles ganharam juntos?
- Certa: 9
- Erradas: "10" · "12"
- Explicação que já existe: 3 × 3 = 9. Eles ganharam 9 ossinhos juntos.

**q20** Tabela: 1 maçã = R$ 2,00; 1 laranja = R$ 1,00; 1 mamão = R$ 5,00. Comprou 3 maçãs e 2 laranjas. Quanto gastou ao todo?
- Certa: R$ 8,00
- Erradas: "R$ 10,00" · "R$ 6,00"
- Explicação que já existe: (3 × 2,00) + (2 × 1,00) = 6,00 + 2,00 = R$ 8,00.

**q21** Lucas comprou 4 pacotes com 7 figurinhas em cada pacote. Quantas figurinhas ele comprou?
- Certa: 28
- Erradas: "11" · "35"
- Explicação que já existe: 4 × 7 = 28. Lucas comprou 28 figurinhas.

**q22** Ana colou 7 fileiras com 5 adesivos em cada fileira. Quantos adesivos ela colou?
- Certa: 35
- Erradas: "12" · "40"
- Explicação que já existe: 7 × 5 = 35. Ana colou 35 adesivos.

**q23** Lia separou 4 potes com 7 canetinhas coloridas em cada pote. Quantas canetinhas são?
- Certa: 28
- Erradas: "11" · "35"
- Explicação que já existe: 4 × 7 = 28. São 28 canetinhas coloridas.

**q24** A padaria arrumou 9 bandejas com 7 pães de queijo em cada bandeja. Quantos pães há?
- Certa: 63
- Erradas: "16" · "70"
- Explicação que já existe: 9 × 7 = 63. Há 63 pães de queijo.

**q25** No álbum de ciências há 8 páginas com 4 borboletas coladas em cada página. Quantas são?
- Certa: 32
- Erradas: "12" · "36"
- Explicação que já existe: 8 × 4 = 32. São 32 borboletas coladas.

**q26** Mamãe preparou 6 espetinhos com 9 uvas verdes em cada um. Quantas uvas ela usou?
- Certa: 54
- Erradas: "15" · "63"
- Explicação que já existe: 6 × 9 = 54. Mamãe usou 54 uvas verdes.

**q27** Num campeonato, 3 times inscreveram 15 jogadores cada um. Quantos jogadores participam?
- Certa: 45
- Erradas: "18" · "48"
- Explicação que já existe: 15 × 3 = 45. Participam 45 jogadores.

**q28** Tia Bia decorou 3 caixas com 8 cupcakes de morango em cada caixa. Quantos cupcakes são?
- Certa: 24
- Erradas: "11" · "32"
- Explicação que já existe: 3 × 8 = 24. São 24 cupcakes de morango.

**q29** Na bicicletaria há 14 bicicletas estacionadas, cada uma com 2 rodas. Quantas rodas há?
- Certa: 28
- Erradas: "16" · "30"
- Explicação que já existe: 14 × 2 = 28. Há 28 rodas ao todo.

**q30** Na loja há 6 aquários com 7 peixinhos dourados em cada aquário. Quantos peixes são?
- Certa: 42
- Erradas: "13" · "49"
- Explicação que já existe: 6 × 7 = 42. São 42 peixinhos dourados.

---

## Antes de entregar, confira
1. 2 blocos JSON válidos, um por assunto, com o `id` certo.
2. Todas as questões estão em `porques`, de `q01` a `q30`, sem pular nenhuma e sem "continua".
3. Cada questão tem todas as erradas, copiadas sem mudar nada, e a certa não aparece.
4. As contas dos porquês e dos exemplos estão corretas.
5. Nenhum exemplo dos cartões repete uma conta, um texto ou uma frase das questões.
