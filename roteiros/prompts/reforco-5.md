# Pacote 5 de 11 do reforço: Somas e subtrações · Problemas de somar e tirar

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
  "id": "rf-ef02ma05",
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
      "14": "…",
      "16": "…"
    }
  }
}
```

- Em `porques`, use o número da questão (`q01`, `q02`…). Dentro dela, **copie cada alternativa errada exatamente como está** (com ponto, acento e maiúscula) e escreva o porquê ao lado.
- Se precisar de aspas dentro de uma frase, use aspas simples.
- Não mude perguntas, alternativas nem explicações. Se achar erro em alguma questão, faça o porquê assim mesmo e avise o professor **fora** do arquivo.
- Entregue dentro de um arquivo de texto para baixar: `resposta-reforco-5.txt`.

---

## ASSUNTO `rf-ef02ma05`: Somas e subtrações

- **Habilidade da BNCC**: EF02MA05 — Construir fatos básicos da adição e subtração e utilizá-los no cálculo mental ou escrito.
- **O que os cartões ensinam**: completar 10 para somar mais rápido; completar até 20; quanto falta é uma subtração; conferir a subtração com a adição.
- **Erros comuns neste assunto**: errar por 1 na contagem (contar o número de partida); somar quando é para tirar; inverter os algarismos do resultado.

### As 30 questões

**q01** Quanto é 11 − 5?
- Certa: 6
- Erradas: "14" · "16"
- Explicação que já existe: 11 − 5 = 6. Tire 5 de 11 e conte o que sobra: 6.

**q02** Quanto é 9 − 1?
- Certa: 8
- Erradas: "9" · "10"
- Explicação que já existe: 9 − 1 = 8. Tire 1 de 9 e conte o que sobra: 8.

**q03** Quanto é 3 + 12?
- Certa: 15
- Erradas: "16" · "51"
- Explicação que já existe: 3 + 12 = 15. Some dezenas com dezenas e unidades com unidades: 0 + 10 = 10 e 3 + 2 = 5. Depois, 10 + 5 = 15.

**q04** Quanto falta para o número 3 completar 10?
- Certa: 7
- Erradas: "8" · "10"
- Explicação que já existe: 3 + 7 = 10, então faltam 7.

**q05** Quanto falta para o número 11 completar 20?
- Certa: 9
- Erradas: "10" · "12"
- Explicação que já existe: 11 + 9 = 20, então faltam 9.

**q06** Quanto falta para o número 4 completar 10?
- Certa: 6
- Erradas: "7" · "9"
- Explicação que já existe: 4 + 6 = 10, então faltam 6.

**q07** Clara tinha 9 livros de histórias e ganhou mais 8 no aniversário. Com quantos livros ficou?
- Certa: 17
- Erradas: "18" · "71"
- Explicação que já existe: 9 + 8 = 17. Clara ficou com 17 livros.

**q08** No quintal ciscavam 7 pintinhos amarelos e 6 pintinhos pretos. Quantos pintinhos havia ao todo?
- Certa: 13
- Erradas: "14" · "31"
- Explicação que já existe: 7 + 6 = 13. Havia 13 pintinhos ao todo.

**q09** 7 + ___ = 15. Qual número falta?
- Certa: 8
- Erradas: "7" · "9"
- Explicação que já existe: 7 + 8 = 15, então falta 8.

**q10** 9 + ___ = 14. Qual número falta?
- Certa: 5
- Erradas: "4" · "6"
- Explicação que já existe: 9 + 5 = 14, então falta 5.

**q11** Bia tinha 7 maçãs e ganhou mais 5 da vovó. Com quantas maçãs ficou?
- Certa: 12
- Erradas: "13" · "21"
- Explicação que já existe: 7 + 5 = 12. Bia ficou com 12 maçãs.

**q12** Lucas encheu 8 balões azuis e 4 balões amarelos. Quantos balões encheu?
- Certa: 12
- Erradas: "13" · "21"
- Explicação que já existe: 8 + 4 = 12. Lucas encheu 12 balões.

**q13** 6 + ___ = 15. Qual número completa essa conta?
- Certa: 9
- Erradas: "7" · "10"
- Explicação que já existe: 6 + 9 = 15, por isso o número que falta é 9.

**q14** Para chegar a 20 saindo do 15, quanto falta?
- Certa: 5
- Erradas: "3" · "6"
- Explicação que já existe: 15 + 5 = 20, então faltam 5.

**q15** O livro fino tem 20 páginas e Lucas já leu 7. Quantas páginas faltam para ele terminar?
- Certa: 13
- Erradas: "14" · "27"
- Explicação que já existe: 20 − 7 = 13. Faltam 13 páginas para terminar.

**q16** Na lagoa nadavam 11 patinhos e 6 saíram para a grama. Quantos patinhos ficaram na água?
- Certa: 5
- Erradas: "15" · "17"
- Explicação que já existe: 11 − 6 = 5. Ficaram 5 patinhos na água.

**q17** Um quebra-cabeça tem 18 peças e Ana já encaixou 9. Quantas peças ainda faltam?
- Certa: 9
- Erradas: "11" · "27"
- Explicação que já existe: 18 − 9 = 9. Ainda faltam 9 peças.

**q18** Qual conta dá 12?
- Certa: 7 + 5
- Erradas: "7 + 6" · "6 + 5"
- Explicação que já existe: 7 + 5 = 12.

**q19** Qual conta dá 8?
- Certa: 14 − 6
- Erradas: "14 − 5" · "14 − 7"
- Explicação que já existe: 14 − 6 = 8.

**q20** Vovó assou 13 bolinhos e as crianças comeram 7 no lanche. Quantos bolinhos sobraram?
- Certa: 6
- Erradas: "14" · "20"
- Explicação que já existe: 13 − 7 = 6. Sobraram 6 bolinhos.

**q21** Bia tinha 16 balas no pote e deu 9 para seus primos. Com quantas balas ela ficou?
- Certa: 7
- Erradas: "13" · "25"
- Explicação que já existe: 16 − 9 = 7. Bia ficou com 7 balas.

**q22** Havia 14 passarinhos no fio e 5 voaram para a árvore. Quantos passarinhos ficaram no fio?
- Certa: 9
- Erradas: "11" · "19"
- Explicação que já existe: 14 − 5 = 9. Ficaram 9 passarinhos no fio.

**q23** No prato havia 8 biscoitos de chocolate e 8 biscoitos de coco. Quantos biscoitos havia ao todo?
- Certa: 16
- Erradas: "17" · "61"
- Explicação que já existe: 8 + 8 = 16. Havia 16 biscoitos ao todo.

**q24** Davi estacionou 4 carrinhos na garagem e 9 na pista. Quantos carrinhos ele tem?
- Certa: 13
- Erradas: "14" · "31"
- Explicação que já existe: 4 + 9 = 13. Davi tem 13 carrinhos.

**q25** Qual conta abaixo tem o resultado igual a 17?
- Certa: 9 + 8
- Erradas: "8 + 8" · "9 + 9"
- Explicação que já existe: 9 + 8 = 17.

**q26** 8 + ___ = 17. Qual número falta para completar a soma?
- Certa: 9
- Erradas: "8" · "11"
- Explicação que já existe: De 8 para chegar a 17 faltam 9 (8 + 9 = 17).

**q27** 19 − ___ = 11. Qual número falta nesta subtração?
- Certa: 8
- Erradas: "9" · "6"
- Explicação que já existe: 19 − 8 = 11.

**q28** 9 + ___ = 18. Qual número completa essa soma?
- Certa: 9
- Erradas: "8" · "11"
- Explicação que já existe: 9 + 9 = 18.

**q29** 15 − ___ = 6. Qual número foi tirado de 15?
- Certa: 9
- Erradas: "8" · "11"
- Explicação que já existe: 15 − 9 = 6.

**q30** 7 + ___ = 16. Qual número completa essa conta?
- Certa: 9
- Erradas: "8" · "11"
- Explicação que já existe: 7 + 9 = 16.

---

## ASSUNTO `rf-ef02ma06`: Problemas de somar e tirar

- **Habilidade da BNCC**: EF02MA06 — Resolver e elaborar problemas de adição e de subtração, envolvendo números de até três ordens, com os significados de juntar, acrescentar, separar, retirar, utilizando estratégias pessoais.
- **O que os cartões ensinam**: descobrir se a história junta, tira, compara ou completa; problemas com duas contas, um passo por vez; voltar à pergunta no fim; conferir se o resultado faz sentido.
- **Erros comuns neste assunto**: parar na primeira conta; somar quando é para tirar; esquecer de trocar 1 dezena por 10 unidades.

### As 30 questões

**q01** Lucas tinha 13 lápis e achou mais 6. Com quantos ficou?
- Certa: 19
- Erradas: "20" · "91"
- Explicação que já existe: 13 + 6 = 19. Ficou com 19 lápis.

**q02** Bia encheu 4 balões e ganhou mais 11. Com quantos ficou?
- Certa: 15
- Erradas: "16" · "51"
- Explicação que já existe: 4 + 11 = 15. Ficou com 15 balões.

**q03** Sofia tinha 9 livros e pegou mais 3. Com quantos ficou?
- Certa: 12
- Erradas: "13" · "21"
- Explicação que já existe: 9 + 3 = 12. Ficou com 12 livros.

**q04** No aquário havia 4 peixes. Depois chegaram mais 14. Quantos peixes há agora?
- Certa: 18
- Erradas: "19" · "81"
- Explicação que já existe: 4 + 14 = 18. Agora há 18 peixes.

**q05** Helena comprou 14 balas e ganhou mais 3. Com quantas ficou?
- Certa: 17
- Erradas: "18" · "71"
- Explicação que já existe: 14 + 3 = 17. Ficou com 17 balas.

**q06** Caio fez 10 biscoitos e ganhou mais 2. Com quantos ficou?
- Certa: 12
- Erradas: "13" · "21"
- Explicação que já existe: 10 + 2 = 12. Ficou com 12 biscoitos.

**q07** Marina tinha 5 adesivos e recebeu mais 10. Com quantos ficou?
- Certa: 15
- Erradas: "16" · "51"
- Explicação que já existe: 5 + 10 = 15. Ficou com 15 adesivos.

**q08** Davi tinha 20 maçãs e comeu 11. Quantas sobraram?
- Certa: 9
- Erradas: "11" · "31"
- Explicação que já existe: 20 − 11 = 9. Sobraram 9 maçãs.

**q09** Ana tinha 12 maçãs e ganhou mais 7. Com quantas ficou?
- Certa: 19
- Erradas: "20" · "91"
- Explicação que já existe: 12 + 7 = 19. Ficou com 19 maçãs.

**q10** Rafael tinha na caixa 13 carrinhos e guardou 7. Quantos restaram?
- Certa: 6
- Erradas: "14" · "20"
- Explicação que já existe: 13 − 7 = 6. Sobraram 6 carrinhos.

**q11** No jardim voavam 9 borboletas amarelas e 9 borboletas azuis. Quantas borboletas havia?
- Certa: 18
- Erradas: "19" · "81"
- Explicação que já existe: 9 + 9 = 18. Havia 18 borboletas.

**q12** A caixa tinha 14 ovos e papai usou 7 para fazer panquecas. Quantos ovos sobraram?
- Certa: 7
- Erradas: "13" · "21"
- Explicação que já existe: 14 − 7 = 7. Sobraram 7 ovos.

**q13** Havia 48 sonhos, fizeram mais 32 e venderam 65. Quantos sobraram?
- Certa: 15 sonhos
- Erradas: "80 sonhos" · "25 sonhos"
- Explicação que já existe: 48 + 32 = 80; 80 − 65 = 15.

**q14** Lorena tinha 31 adesivos, ganhou 19 e colou 27 no caderno. Quantos restaram?
- Certa: 23 adesivos
- Erradas: "50 adesivos" · "13 adesivos"
- Explicação que já existe: 31 + 19 = 50; 50 − 27 = 23.

**q15** Havia 39 flores, nasceram 21 e colheram 16 para o vaso. Quantas ficaram?
- Certa: 44 flores
- Erradas: "60 flores" · "34 flores"
- Explicação que já existe: 39 + 21 = 60; 60 − 16 = 44.

**q16** Tinha 58 clipes, colocaram mais 22 e usaram 35. Quantos sobraram?
- Certa: 45 clipes
- Erradas: "80 clipes" · "35 clipes"
- Explicação que já existe: 58 + 22 = 80; 80 − 35 = 45.

**q17** Fizeram 30 biscoitos de coco e 20 de chocolate; comeram 22. Quantos sobraram?
- Certa: 28 biscoitos
- Erradas: "50 biscoitos" · "18 biscoitos"
- Explicação que já existe: 30 + 20 = 50; 50 − 22 = 28.

**q18** Havia 38 carros, entraram 16 e saíram 24. Quantos carros ficaram?
- Certa: 30 carros
- Erradas: "54 carros" · "20 carros"
- Explicação que já existe: 38 + 16 = 54; 54 − 24 = 30.

**q19** Bia achou 23 conchas, depois 17, e deu 15 para a irmã. Com quantas ficou?
- Certa: 25 conchas
- Erradas: "40 conchas" · "20 conchas"
- Explicação que já existe: 23 + 17 = 40; 40 − 15 = 25.

**q20** Fizeram 65 brigadeiros e 35 beijinhos; entregaram 75 na festa. Quantos sobraram?
- Certa: 25 doces
- Erradas: "100 doces" · "35 doces"
- Explicação que já existe: 65 + 35 = 100; 100 − 75 = 25.

**q21** Na cesta havia 87 cerejas e tia Carla usou 42 para decorar bolos. Quantas sobraram?
- Certa: 45
- Erradas: "46" · "129"
- Explicação que já existe: 87 − 42 = 45. Sobraram 45 cerejas.

**q22** Léo guardou 29 tampinhas azuis e 51 tampinhas verdes. Quantas tampinhas ele guardou ao todo?
- Certa: 80
- Erradas: "70" · "81"
- Explicação que já existe: 29 + 51 = 80. Léo guardou 80 tampinhas ao todo.

**q23** Havia 75 bananas na cesta da cozinha. Durante a semana comeram 28 bananas. Quantas bananas restaram?
- Certa: 47
- Erradas: "53" · "103"
- Explicação que já existe: 75 − 28 = 47. Restaram 47 bananas.

**q24** No estacionamento havia 39 carros e chegaram mais 42 carros. Quantos carros estão estacionados agora?
- Certa: 81
- Erradas: "71" · "82"
- Explicação que já existe: 39 + 42 = 81. Estão 81 carros estacionados agora.

**q25** Júlia tinha 67 balas no pote e deu 19 balas para os colegas. Com quantas balas Júlia ficou?
- Certa: 48
- Erradas: "52" · "86"
- Explicação que já existe: 67 − 19 = 48. Júlia ficou com 48 balas.

**q26** No jogo, a equipe azul fez 46 pontos e a equipe verde também fez 46 pontos. Quantos pontos fizeram juntas?
- Certa: 92
- Erradas: "82" · "93"
- Explicação que já existe: 46 + 46 = 92. As duas equipes fizeram 92 pontos juntas.

**q27** Davi tinha 90 blocos de montar e usou 45 para fazer um castelo. Quantos blocos ficaram na caixa?
- Certa: 45
- Erradas: "55" · "135"
- Explicação que já existe: 90 − 45 = 45. Ficaram 45 blocos na caixa.

**q28** No lago havia 53 peixes dourados e foram colocados mais 27 peixes. Quantos peixes há no lago agora?
- Certa: 80
- Erradas: "70" · "81"
- Explicação que já existe: 53 + 27 = 80. Há 80 peixes no lago agora.

**q29** O feirante levou 79 maçãs e vendeu 47 pela manhã. Quantas maçãs ainda ficaram na banca?
- Certa: 32
- Erradas: "33" · "126"
- Explicação que já existe: 79 − 47 = 32. Ficaram 32 maçãs na banca.

**q30** Na sala do 2º ano há 51 lápis pretos e 38 lápis coloridos. Quantos lápis há no total?
- Certa: 89
- Erradas: "90" · "98"
- Explicação que já existe: 51 + 38 = 89. Há 89 lápis no total.

---

## Antes de entregar, confira
1. 2 blocos JSON válidos, um por assunto, com o `id` certo.
2. Todas as questões estão em `porques`, de `q01` a `q30`, sem pular nenhuma e sem "continua".
3. Cada questão tem todas as erradas, copiadas sem mudar nada, e a certa não aparece.
4. As contas dos porquês e dos exemplos estão corretas.
5. Nenhum exemplo dos cartões repete uma conta, um texto ou uma frase das questões.
