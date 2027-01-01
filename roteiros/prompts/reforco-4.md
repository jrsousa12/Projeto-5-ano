# Pacote 4 de 11 do reforço: Comparar números · Montar e desmontar números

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
  "id": "rf-ef02ma01",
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
      "48": "…",
      "59": "…"
    }
  }
}
```

- Em `porques`, use o número da questão (`q01`, `q02`…). Dentro dela, **copie cada alternativa errada exatamente como está** (com ponto, acento e maiúscula) e escreva o porquê ao lado.
- Se precisar de aspas dentro de uma frase, use aspas simples.
- Não mude perguntas, alternativas nem explicações. Se achar erro em alguma questão, faça o porquê assim mesmo e avise o professor **fora** do arquivo.
- Entregue dentro de um arquivo de texto para baixar: `resposta-reforco-4.txt`.

---

## ASSUNTO `rf-ef02ma01`: Comparar números

- **Habilidade da BNCC**: EF02MA01 — Comparar e ordenar números naturais (até a ordem de centenas) pela compreensão de características do sistema de numeração decimal (valor posicional e função do zero).
- **O que os cartões ensinam**: comparar primeiro as dezenas e depois as unidades; vem antes (antecessor) e vem depois (sucessor); colocar em ordem; números que mostram posição (1º, 2º, 8º).
- **Erros comuns neste assunto**: olhar só o algarismo das unidades; trocar antes por depois; confundir maior com menor; inverter os algarismos.

### As 30 questões

**q01** Qual número vem logo antes do 58?
- Certa: 57
- Erradas: "59" · "48"
- Explicação que já existe: Antes do 58 vem o 57.

**q02** Qual destes números é o menor: 15, 51 ou 25?
- Certa: 15
- Erradas: "51" · "25"
- Explicação que já existe: O menor entre 15, 51 e 25 é 15.

**q03** Qual destes números é o maior: 14, 41 ou 24?
- Certa: 41
- Erradas: "14" · "24"
- Explicação que já existe: O maior entre 14, 41 e 24 é 41.

**q04** Qual destes números é o maior: 68, 86 ou 58?
- Certa: 86
- Erradas: "68" · "58"
- Explicação que já existe: O maior entre 68, 86 e 58 é 86.

**q05** Qual destes números é o menor: 27, 72 ou 47?
- Certa: 27
- Erradas: "72" · "47"
- Explicação que já existe: O menor entre 27, 72 e 47 é 27.

**q06** Qual destes números é o menor: 39, 93 ou 59?
- Certa: 39
- Erradas: "93" · "59"
- Explicação que já existe: O menor entre 39, 93 e 59 é 39.

**q07** Qual destes números é o maior: 61, 16 ou 51?
- Certa: 61
- Erradas: "16" · "51"
- Explicação que já existe: O maior entre 61, 16 e 51 é 61.

**q08** Qual número vem logo depois do 12?
- Certa: 13
- Erradas: "11" · "22"
- Explicação que já existe: Depois do 12 vem o 13.

**q09** Qual número vem logo antes do 26?
- Certa: 25
- Erradas: "27" · "16"
- Explicação que já existe: Antes do 26 vem o 25.

**q10** Qual número vem logo antes do 35?
- Certa: 34
- Erradas: "36" · "25"
- Explicação que já existe: Antes do 35 vem o 34.

**q11** Qual é o MENOR número de dois algarismos formado por 6 e 2?
- Certa: 26
- Erradas: "27" · "20"
- Explicação que já existe: Começando pelo menor algarismo (2) e depois o 6, formamos 26.

**q12** Qual número é MENOR que 23?
- Certa: 18
- Erradas: "25" · "32"
- Explicação que já existe: 18 vem antes de 23, portanto é menor.

**q13** Na fila da biblioteca, Ana é a oitava. Como escrevemos isso em número ordinal?
- Certa: 8º
- Erradas: "8" · "18º"
- Explicação que já existe: Oitava corresponde ao número ordinal 8º.

**q14** Qual é a ordem do menor para o maior: 90, 30 e 60?
- Certa: 30, 60 e 90
- Erradas: "60, 30 e 90" · "90, 60 e 30"
- Explicação que já existe: Do menor para o maior temos 30, 60 e 90.

**q15** Qual número tem o algarismo da dezena MENOR que o da unidade?
- Certa: 28
- Erradas: "21" · "31"
- Explicação que já existe: Em 28, a dezena é 2 e a unidade é 8, e 2 é menor que 8.

**q16** Qual número está entre 45 e 52?
- Certa: 48
- Erradas: "42" · "55"
- Explicação que já existe: 48 é maior que 45 e menor que 52.

**q17** Na corrida de saco, Pedro chegou em 8º lugar e Caio chegou logo depois. Em que lugar Caio chegou?
- Certa: 9º lugar
- Erradas: "7º lugar" · "10º lugar"
- Explicação que já existe: Depois do 8º lugar vem o 9º lugar.

**q18** Como se lê o número ordinal '10º'?
- Certa: Décimo
- Erradas: "Dez" · "Vigésimo"
- Explicação que já existe: O ordinal 10º se lê décimo.

**q19** Qual é o sucessor (vem logo depois) de 49?
- Certa: 50
- Erradas: "48" · "59"
- Explicação que já existe: Depois do 49 vem o número 50.

**q20** Na prateleira há 29 livros de contos, 19 de bichos e 39 de jogos. Qual coleção tem MENOS livros?
- Certa: De bichos (19)
- Erradas: "De contos (29)" · "De jogos (39)"
- Explicação que já existe: 19 é o menor número entre 19, 29 e 39.

**q21** Qual é o MAIOR número de dois algarismos diferentes que podemos formar com 5, 8 e 3?
- Certa: 85
- Erradas: "58" · "88"
- Explicação que já existe: Escolhendo os dois maiores algarismos diferentes (8 e 5), formamos 85.

**q22** Na fila do ônibus, Clara é a 9ª e Mateus está logo na frente dela. Qual é a posição de Mateus?
- Certa: 8º lugar
- Erradas: "10º lugar" · "7º lugar"
- Explicação que já existe: Quem está logo na frente do 9º ocupa o 8º lugar.

**q23** Qual número está logo antes de 100?
- Certa: 99
- Erradas: "98" · "90"
- Explicação que já existe: O antecessor de 100 é 99.

**q24** Qual destas placas mostra o MAIOR número: 87, 78 ou 89?
- Certa: 89
- Erradas: "87" · "78"
- Explicação que já existe: Entre 87 e 89, 89 tem mais unidades.

**q25** Como escrevemos 'décimo primeiro' em número ordinal?
- Certa: 11º
- Erradas: "10º" · "12º"
- Explicação que já existe: Décimo primeiro é 11º.

**q26** Lucas tem 84 figurinhas, Sofia tem 79 e Tiago tem 88. Quem tem MENOS figurinhas?
- Certa: Sofia (79)
- Erradas: "Lucas (84)" · "Tiago (88)"
- Explicação que já existe: 79 tem 7 dezenas, sendo menor que 84 e 88.

**q27** Qual é a ordem da temperatura mais baixa para a mais alta: 29 °C, 18 °C e 34 °C?
- Certa: 18 °C, 29 °C e 34 °C
- Erradas: "34 °C, 29 °C e 18 °C" · "29 °C, 18 °C e 34 °C"
- Explicação que já existe: Do menor para o maior: 18 °C, 29 °C e 34 °C.

**q28** Na gincana, a turma A fez 67 pontos, a B fez 62 e a C fez 69. Qual é a ordem do menor para o maior?
- Certa: 62, 67 e 69
- Erradas: "69, 67 e 62" · "67, 62 e 69"
- Explicação que já existe: Todas têm 6 dezenas; olhando as unidades: 2, 7 e 9.

**q29** Qual é o antecessor (vem logo antes) de 90?
- Certa: 89
- Erradas: "91" · "80"
- Explicação que já existe: Antes do 90 vem o número 89.

**q30** Qual é o sucessor de 79?
- Certa: 80
- Erradas: "78" · "89"
- Explicação que já existe: Depois de 79 vem 80.

---

## ASSUNTO `rf-ef02ma04`: Montar e desmontar números

- **Habilidade da BNCC**: EF02MA04 — Compor e decompor números naturais de até três ordens, com suporte de material manipulável, por meio de diferentes adições.
- **O que os cartões ensinam**: dezena vale 10 e unidade vale 1; montar e desmontar (36 = 30 + 6); quanto vale cada algarismo conforme o lugar; juntar ou tirar dezenas inteiras; grupos de 10 e o que fica solto.
- **Erros comuns neste assunto**: trocar dezenas por unidades; somar os algarismos (3 + 6) em vez de 30 + 6; esquecer os que ficaram soltos.

### As 30 questões

**q01** Quanto é 2 dezenas e 4 unidades?
- Certa: 24
- Erradas: "42" · "25"
- Explicação que já existe: 2 dezenas (20) mais 4 unidades formam 24.

**q02** Como podemos decompor o número 95?
- Certa: 90 + 5
- Erradas: "50 + 9" · "9 + 5"
- Explicação que já existe: O número 95 tem 9 dezenas (90) e 5 unidades (5).

**q03** Quanto é 3 dezenas e 7 unidades?
- Certa: 37
- Erradas: "73" · "38"
- Explicação que já existe: 3 dezenas (30) mais 7 unidades formam 37.

**q04** Quanto é 5 dezenas e 9 unidades?
- Certa: 59
- Erradas: "95" · "60"
- Explicação que já existe: 5 dezenas (50) mais 9 unidades formam 59.

**q05** Como podemos decompor o número 63?
- Certa: 60 + 3
- Erradas: "30 + 6" · "6 + 3"
- Explicação que já existe: O número 63 tem 6 dezenas (60) e 3 unidades (3).

**q06** Como podemos decompor o número 39?
- Certa: 30 + 9
- Erradas: "90 + 3" · "3 + 9"
- Explicação que já existe: O número 39 tem 3 dezenas (30) e 9 unidades (9).

**q07** No número 47, qual é o valor do algarismo 4?
- Certa: 40
- Erradas: "41" · "50"
- Explicação que já existe: O 4 está na casa das dezenas, então vale 40.

**q08** Como decompomos o número 36 em dezenas e unidades?
- Certa: 3 dezenas e 6 unidades
- Erradas: "6 dezenas e 3 unidades" · "3 dezenas e 3 unidades"
- Explicação que já existe: 36 tem 3 dezenas e 6 unidades.

**q09** Saquinhos com 10 sementes cada: 8 saquinhos de 10 e 9 sementes soltas. Quantas há ao todo?
- Certa: 89 sementes
- Erradas: "17 sementes" · "98 sementes"
- Explicação que já existe: 80 + 9 = 89 sementes.

**q10** Quantas unidades valem 6 dezenas?
- Certa: 60 unidades
- Erradas: "6 unidades" · "16 unidades"
- Explicação que já existe: Se 1 dezena tem 10 unidades, 6 dezenas valem 60 unidades.

**q11** Qual número é formado por 2 dezenas e 3 unidades?
- Certa: 23
- Erradas: "32" · "20"
- Explicação que já existe: 2 dezenas (20) e 3 unidades formam 23.

**q12** Qual soma representa o número 87?
- Certa: 80 + 7
- Erradas: "70 + 8" · "8 + 7"
- Explicação que já existe: O número 87 é formado por 80 + 7.

**q13** Qual número tem 1 dezena e 4 unidades?
- Certa: 14
- Erradas: "24" · "10"
- Explicação que já existe: 1 dezena (10) e 4 unidades formam 14.

**q14** Quantas dezenas inteiras há no número 80?
- Certa: 8 dezenas
- Erradas: "80 dezenas" · "18 dezenas"
- Explicação que já existe: Como 1 dezena vale 10, em 80 há 8 dezenas.

**q15** Se tirarmos 3 dezenas do número 78, qual número sobra?
- Certa: 48
- Erradas: "49" · "38"
- Explicação que já existe: 78 menos 30 (3 dezenas) é igual a 48.

**q16** Quanto é 40 + 9?
- Certa: 49
- Erradas: "59" · "40"
- Explicação que já existe: 40 mais 9 é igual a 49.

**q17** Se juntarmos 4 dezenas com 2 dezenas, qual número formamos?
- Certa: 60
- Erradas: "42" · "50"
- Explicação que já existe: 4 dezenas mais 2 dezenas dão 6 dezenas, que é 60.

**q18** Luana juntou 60 palitos em amarrados de 10. Quantos amarrados de 10 ela fez?
- Certa: 6 amarrados
- Erradas: "60 amarrados" · "16 amarrados"
- Explicação que já existe: Em 60 palitos cabem 6 grupos de 10 palitos.

**q19** No número 49, qual algarismo ocupa a casa das unidades?
- Certa: 9
- Erradas: "4" · "8"
- Explicação que já existe: Em 49, o 4 fica na dezena e o 9 fica na unidade.

**q20** Qual número é igual a 70 + 3?
- Certa: 73
- Erradas: "37" · "70"
- Explicação que já existe: 70 mais 3 forma o número 73.

**q21** Na feira havia 6 caixas com 10 laranjas e 14 laranjas soltas. Quantas laranjas havia ao todo?
- Certa: 74
- Erradas: "64" · "85"
- Explicação que já existe: 6 caixas de 10 dão 60; somando 14 soltas, temos 74 laranjas.

**q22** Quanto falta para 60 + ___ ser igual a 75?
- Certa: 15
- Erradas: "5" · "16"
- Explicação que já existe: De 60 para 75 faltam 15 unidades.

**q23** Na biblioteca chegaram 4 caixas com 10 livros e 3 caixas com 10 livros. Quantos livros chegaram ao todo?
- Certa: 70
- Erradas: "43" · "60"
- Explicação que já existe: 4 dezenas + 3 dezenas = 7 dezenas, que são 70 livros.

**q24** Qual número tem 2 dezenas a mais que 67?
- Certa: 87
- Erradas: "69" · "47"
- Explicação que já existe: 67 + 20 = 87.

**q25** Se trocarmos de lugar os algarismos do número 69, quanto o novo número aumenta?
- Certa: 27
- Erradas: "30" · "17"
- Explicação que já existe: Trocando 69 vira 96; de 69 para 96 aumenta 27.

**q26** Qual número está entre 70 e 80 e tem 6 unidades?
- Certa: 76
- Erradas: "67" · "86"
- Explicação que já existe: 7 dezenas e 6 unidades formam 76.

**q27** A professora tem 5 pacotes com 10 lápis e ganhou mais 2 pacotes de 10 e 3 lápis soltos. Quantos lápis tem agora?
- Certa: 73
- Erradas: "53" · "84"
- Explicação que já existe: 5 pacotes + 2 pacotes = 7 pacotes (70), mais 3 soltos = 73.

**q28** Se somarmos 4 dezenas ao número 51, qual número obtemos?
- Certa: 91
- Erradas: "55" · "81"
- Explicação que já existe: 51 + 40 = 91.

**q29** Em uma caixa há 93 botões. Se guardarmos em saquinhos de 10, quantos botões ficarão soltos?
- Certa: 3
- Erradas: "9" · "13"
- Explicação que já existe: 93 tem 9 grupos de 10 (90) e sobram 3 unidades soltas.

**q30** Bia tinha 82 palitos e usou 2 dezenas para fazer um trabalho. Quantos palitos sobraram?
- Certa: 62
- Erradas: "80" · "72"
- Explicação que já existe: 82 − 20 = 62 palitos.

---

## Antes de entregar, confira
1. 2 blocos JSON válidos, um por assunto, com o `id` certo.
2. Todas as questões estão em `porques`, de `q01` a `q30`, sem pular nenhuma e sem "continua".
3. Cada questão tem todas as erradas, copiadas sem mudar nada, e a certa não aparece.
4. As contas dos porquês e dos exemplos estão corretas.
5. Nenhum exemplo dos cartões repete uma conta, um texto ou uma frase das questões.
