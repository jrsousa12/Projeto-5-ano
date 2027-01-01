# Pacote 10 de 11 do reforço: Problemas de contas · Problemas de multiplicar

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
  "id": "rf-ef03ma06",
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
      "5": "…",
      "16": "…"
    }
  }
}
```

- Em `porques`, use o número da questão (`q01`, `q02`…). Dentro dela, **copie cada alternativa errada exatamente como está** (com ponto, acento e maiúscula) e escreva o porquê ao lado.
- Se precisar de aspas dentro de uma frase, use aspas simples.
- Não mude perguntas, alternativas nem explicações. Se achar erro em alguma questão, faça o porquê assim mesmo e avise o professor **fora** do arquivo.
- Entregue dentro de um arquivo de texto para baixar: `resposta-reforco-10.txt`.

---

## ASSUNTO `rf-ef03ma06`: Problemas de contas

- **Habilidade da BNCC**: EF03MA06 — Resolver e elaborar problemas de adição e subtração com os significados de juntar, acrescentar, separar, retirar, comparar e completar quantidades, utilizando diferentes estratégias de cálculo exato ou aproximado, incluindo cálculo mental.
- **O que os cartões ensinam**: juntar, tirar, comparar e completar com números de três algarismos; armar a conta com unidade embaixo de unidade; trocar 1 dezena por 10 unidades; problemas com duas contas.
- **Erros comuns neste assunto**: esquecer o "vai 1" ou a troca; errar por 10; fazer só a primeira conta; somar quando a pergunta é quanto falta.

### As 30 questões

**q01** Caio tem 73 bolinhas e Davi tem 58. Quantas bolinhas Davi tem a menos que Caio?
- Certa: 15
- Erradas: "16" · "5"
- Explicação que já existe: A diferença entre 73 e 58 é 73 − 58 = 15 bolinhas.

**q02** Na padaria foram feitos 128 pães de manhã e 145 à tarde. Quantos pães foram feitos no dia?
- Certa: 273
- Erradas: "283" · "272"
- Explicação que já existe: Juntando os dois períodos: 128 + 145 = 273 pães.

**q03** Vovó assou 90 biscoitos e as crianças comeram 34. Quantos biscoitos sobraram?
- Certa: 56
- Erradas: "57" · "46"
- Explicação que já existe: Tirando os 34 biscoitos comidos: 90 − 34 = 56 biscoitos.

**q04** Para uma excursão vão 120 alunos, mas só 85 entregaram o bilhete. Quantos alunos ainda faltam?
- Certa: 35
- Erradas: "45" · "34"
- Explicação que já existe: Faltam 120 − 85 = 35 alunos entregarem o bilhete.

**q05** No sítio há 134 galinhas e 89 patos. Quantas galinhas há a mais que patos?
- Certa: 45
- Erradas: "46" · "35"
- Explicação que já existe: Comparando os dois grupos: 134 − 89 = 45 galinhas a mais.

**q06** Júlia tinha 57 lápis de cor e ganhou uma caixa com 24 lápis. Com quantos ficou?
- Certa: 81
- Erradas: "91" · "80"
- Explicação que já existe: Juntando os lápis: 57 + 24 = 81 lápis de cor.

**q07** Um livro tem 210 páginas. Mateus já leu 135 páginas. Quantas páginas faltam para terminar?
- Certa: 75
- Erradas: "76" · "65"
- Explicação que já existe: Para completar a leitura: 210 − 135 = 75 páginas.

**q08** Lucas precisa de 100 pontos para ganhar o jogo. Ele já fez 68. Quantos pontos faltam?
- Certa: 32
- Erradas: "33" · "22"
- Explicação que já existe: Para completar 100 a partir de 68, fazemos 100 − 68 = 32 pontos.

**q09** Na horta havia 340 pés de alface. Foram colhidos 125. Quantos pés ficaram na horta?
- Certa: 215
- Erradas: "225" · "214"
- Explicação que já existe: Tirando os colhidos: 340 − 125 = 215 pés de alface.

**q10** Ana colheu 64 laranjas e Bia colheu 49. Quantas laranjas Ana colheu a mais que Bia?
- Certa: 15
- Erradas: "25" · "14"
- Explicação que já existe: Comparando as quantidades: 64 − 49 = 15 laranjas a mais.

**q11** O time azul fez 165 pontos e o time verde fez 148. Quantos pontos o time azul fez a mais?
- Certa: 17
- Erradas: "18" · "7"
- Explicação que já existe: A diferença entre os pontos é 165 − 148 = 17 pontos.

**q12** Pedro tinha 82 figurinhas e deu 27 para seu primo. Com quantas figurinhas ele ficou?
- Certa: 55
- Erradas: "56" · "45"
- Explicação que já existe: Tirando 27 de 82, fazemos 82 − 27 = 55 figurinhas.

**q13** Na biblioteca havia 145 livros. Chegaram 38 livros novos. Quantos livros há agora?
- Certa: 183
- Erradas: "173" · "107"
- Explicação que já existe: Juntando 145 + 38 = 183 livros no total.

**q14** Em um ônibus viajavam 46 pessoas. Na parada desceram 19. Quantas pessoas continuaram no ônibus?
- Certa: 27
- Erradas: "28" · "17"
- Explicação que já existe: Tirando as 19 pessoas que desceram: 46 − 19 = 27 pessoas.

**q15** Na escola estudam 230 meninas e 215 meninos. Quantos alunos estudam na escola ao todo?
- Certa: 445
- Erradas: "455" · "444"
- Explicação que já existe: Somando meninas e meninos: 230 + 215 = 445 alunos.

**q16** Havia 382 folhas de cartolina no armário da escola. Foram usadas 194 na feira cultural. Quantas folhas sobraram?
- Certa: 188
- Erradas: "212" · "198"
- Explicação que já existe: Fazendo 382 − 194, sobraram 188 folhas de cartolina.

**q17** O ônibus interestadual percorreu 218 quilômetros de manhã e 195 quilômetros à tarde. Quantos quilômetros ele andou no total?
- Certa: 413
- Erradas: "403" · "421"
- Explicação que já existe: Somando 218 + 195, o ônibus percorreu 413 quilômetros.

**q18** Davi quer juntar 360 tampinhas para a arte da escola. Ele já tem 275. Quantas tampinhas ainda faltam?
- Certa: 85
- Erradas: "95" · "80"
- Explicação que já existe: Para chegar a 360 tampinhas: 360 − 275 = 85 tampinhas.

**q19** Para encher um tanque são necessários 400 litros de água. Já foram colocados 235 litros. Quantos litros ainda faltam?
- Certa: 165
- Erradas: "235" · "175"
- Explicação que já existe: De 235 para 400 faltam 165 litros (400 − 235 = 165).

**q20** Para pintar o muro, são necessárias 160 latas de tinta. Já compraram 95 latas. Quantas latas faltam?
- Certa: 65
- Erradas: "75" · "60"
- Explicação que já existe: Para chegar a 160 latas: 160 − 95 = 65 latas.

**q21** Uma enciclopédia tem 950 páginas. Tiago já leu 375 páginas no mês passado e 285 neste mês. Quantas páginas faltam ler?
- Certa: 290
- Erradas: "291" · "300"
- Explicação que já existe: Tiago já leu 375 + 285 = 660 páginas. Faltam 950 − 660 = 290 páginas.

**q22** No pomar do sítio há 487 laranjeiras e 395 limoeiros. Quantas árvores frutíferas há ao todo nesse pomar?
- Certa: 882
- Erradas: "872" · "782"
- Explicação que já existe: Somando 487 + 395, encontramos 882 árvores ao todo.

**q23** A gráfica imprimiu 920 folhetos e entregou 648 para a escola. Quantos folhetos ainda ficaram na gráfica?
- Certa: 272
- Erradas: "328" · "282"
- Explicação que já existe: Subtraindo 648 de 920 (920 − 648), ficaram 272 folhetos.

**q24** Na fazenda foram colhidos 576 abacaxis na segunda-feira e 368 na terça-feira. Quantos abacaxis foram colhidos ao todo?
- Certa: 944
- Erradas: "934" · "844"
- Explicação que já existe: Juntando 576 + 368, foram colhidos 944 abacaxis.

**q25** No supermercado havia 842 pacotes de biscoito. Foram vendidos 567 no fim de semana. Quantos pacotes restaram?
- Certa: 275
- Erradas: "325" · "285"
- Explicação que já existe: Tirando 567 de 842 (842 − 567), restaram 275 pacotes de biscoito.

**q26** O auditório tem 800 lugares. Já foram vendidos 435 ingressos pela internet e 240 na bilheteria. Quantos lugares ainda estão livres?
- Certa: 125
- Erradas: "126" · "135"
- Explicação que já existe: Foram vendidos 435 + 240 = 675 ingressos. Sobram 800 − 675 = 125 lugares.

**q27** Luana tem 615 conchinhas e sua prima tem 478. Quantas conchinhas a prima precisa juntar para ficar com a mesma quantidade de Luana?
- Certa: 137
- Erradas: "138" · "147"
- Explicação que já existe: A diferença entre 615 e 478 é 137 conchinhas (615 − 478 = 137).

**q28** Um álbum completo tem 720 figurinhas. Igor já tem 465 e ganhou um pacote com 85 figurinhas novas. Quantas ainda faltam?
- Certa: 170
- Erradas: "171" · "180"
- Explicação que já existe: Igor passou a ter 465 + 85 = 550 figurinhas. Faltam 720 − 550 = 170 figurinhas.

**q29** Havia 750 tijolos na construção. Os pedreiros usaram 385 no muro e depois chegaram mais 160 tijolos. Quantos tijolos há agora?
- Certa: 525
- Erradas: "365" · "515"
- Explicação que já existe: Sobraram 750 − 385 = 365 tijolos; com mais 160, ficaram 365 + 160 = 525.

**q30** Um caminhão transportava 620 caixas de leite. Deixou 245 no mercado A e 180 no mercado B. Quantas caixas ainda estão no caminhão?
- Certa: 195
- Erradas: "196" · "205"
- Explicação que já existe: Foram entregues 245 + 180 = 425 caixas. Ainda restam 620 − 425 = 195 caixas.

---

## ASSUNTO `rf-ef03ma07`: Problemas de multiplicar

- **Habilidade da BNCC**: EF03MA07 — Resolver e elaborar problemas de multiplicação (por 2, 3, 4, 5 e 10) com os significados de adição de parcelas iguais e elementos apresentados em disposição retangular, utilizando diferentes estratégias de cálculo e registros.
- **O que os cartões ensinam**: grupos iguais com mais alguns soltos; fileiras e colunas; combinações (cada blusa com cada saia); dúzia = 12; escolher a conta que combina com a história.
- **Erros comuns neste assunto**: somar em vez de multiplicar nas combinações; esquecer os soltos; ir para o resultado vizinho da tabuada.

### As 30 questões

**q01** Cada estojo tem 2 lápis. Quantos lápis há em 5 estojos?
- Certa: 10
- Erradas: "7" · "12"
- Explicação que já existe: 5 × 2 = 10. Há 10 lápis.

**q02** Cada caixa tem 2 ursinhos. Quantos ursinhos há em 4 caixas?
- Certa: 8
- Erradas: "9" · "10"
- Explicação que já existe: 4 × 2 = 8. Há 8 ursinhos.

**q03** Na sapateira há 9 pares de sapatos. Sabendo que cada par tem 2 pés, quantos sapatos há ao todo?
- Certa: 18
- Erradas: "11" · "20"
- Explicação que já existe: 9 × 2 = 18. Há 18 sapatos ao todo.

**q04** Vovó arrumou 3 pratos com 6 rosquinhas em cada um. Quantas rosquinhas há ao todo?
- Certa: 18
- Erradas: "9" · "24"
- Explicação que já existe: 3 × 6 = 18. Há 18 rosquinhas ao todo.

**q05** Cada pessoa tem 10 dedos nos pés. Quantos dedos nos pés têm 2 crianças juntas?
- Certa: 20
- Erradas: "12" · "30"
- Explicação que já existe: 2 × 10 = 20. As 2 crianças têm 20 dedos nos pés.

**q06** Qual soma de parcelas iguais corresponde à multiplicação 4 × 9?
- Certa: 9 + 9 + 9 + 9
- Erradas: "4 + 4 + 4 + 4" · "9 + 9 + 9"
- Explicação que já existe: 4 × 9 significa somar o número 9 quatro vezes: 9 + 9 + 9 + 9.

**q07** Qual multiplicação representa a soma 7 + 7 + 7 + 7 + 7?
- Certa: 5 × 7
- Erradas: "7 × 7" · "4 × 7"
- Explicação que já existe: O número 7 aparece somado 5 vezes, o que é igual a 5 × 7.

**q08** Cada joaninha tem 2 antenas. Quantas antenas têm 8 joaninhas?
- Certa: 16
- Erradas: "10" · "18"
- Explicação que já existe: 8 × 2 = 16. Têm 16 antenas.

**q09** Ana tem 3 blusas e 4 saias diferentes. De quantas maneiras ela pode combinar 1 blusa e 1 saia?
- Certa: 12
- Erradas: "7" · "9"
- Explicação que já existe: Multiplicamos 3 blusas por 4 saias: 3 × 4 = 12 combinações.

**q10** Para organizar 6 fileiras com 4 cadeiras em cada fileira, quantas cadeiras são precisas?
- Certa: 24
- Erradas: "25" · "20"
- Explicação que já existe: 6 fileiras vezes 4 cadeiras é igual a 24 cadeiras.

**q11** Na sorveteria há 4 sabores de sorvete e 2 tipos de casquinha. Quantas opções diferentes existem?
- Certa: 8
- Erradas: "6" · "12"
- Explicação que já existe: Multiplicamos 4 sabores por 2 casquinhas: 4 × 2 = 8 opções.

**q12** Uma dúzia tem 12 unidades. A cliente da feira levou duas dúzias de bananas. Quantas bananas ela levou?
- Certa: 24
- Erradas: "20" · "12"
- Explicação que já existe: Duas dúzias = 12 + 12 = 24 bananas.

**q13** Lucas comprou 1 dúzia de ovos (R$ 12,00) e 2 maços de cheiro-verde (R$ 3,00 cada). Quanto gastou ao todo?
- Certa: R$ 18,00
- Erradas: "R$ 15,00" · "R$ 21,00"
- Explicação que já existe: 12 + 3 + 3 = 18. Ele gastou R$ 18,00.

**q14** Bia comprou 4 pacotes com 10 adesivos em cada um e ganhou mais 6 soltos. Quantos adesivos ela tem?
- Certa: 46
- Erradas: "40" · "56"
- Explicação que já existe: 4 pacotes de 10 adesivos dão 40; somando os 6 soltos (40 + 6), Bia tem 46 adesivos.

**q15** Qual multiplicação tem o mesmo resultado que 4 × 9?
- Certa: 6 × 6
- Erradas: "5 × 7" · "4 × 8"
- Explicação que já existe: 4 × 9 = 36 e 6 × 6 também é igual a 36.

**q16** Qual multiplicação representa o total de quadradinhos em uma grade com 7 linhas e 12 colunas?
- Certa: 7 × 12
- Erradas: "7 + 12" · "6 × 12"
- Explicação que já existe: Uma grade com 7 linhas e 12 colunas tem 7 × 12 = 84 quadradinhos.

**q17** Na lanchonete há 6 sabores de vitamina e 3 tamanhos de copo. Quantas escolhas diferentes de 1 vitamina e 1 copo existem?
- Certa: 18
- Erradas: "9" · "24"
- Explicação que já existe: Fazendo 6 × 3, encontramos 18 opções diferentes.

**q18** Para o desfile da escola, há 4 tipos de bandeira e 5 cores de fita. Quantas combinações diferentes de 1 bandeira e 1 fita podem ser feitas?
- Certa: 20
- Erradas: "21" · "25"
- Explicação que já existe: Multiplicando 4 × 5, temos 20 combinações diferentes.

**q19** Caio tem 3 caixas com 10 carrinhos em cada uma e mais 5 carrinhos soltos. Quantos carrinhos ele tem?
- Certa: 35
- Erradas: "18" · "45"
- Explicação que já existe: 3 caixas de 10 carrinhos dão 30 carrinhos; somando os 5 soltos, temos 30 + 5 = 35.

**q20** Pedro brincava com 4 carrinhos. Cada carrinho tem 4 rodas. Quantas rodas têm os 4 carrinhos?
- Certa: 16
- Erradas: "8" · "20"
- Explicação que já existe: 4 × 4 = 16. Os 4 carrinhos têm 16 rodas.

**q21** Na aula de arte há 9 grupos e cada grupo recebeu 8 pincéis. Quantos pincéis foram distribuídos?
- Certa: 72
- Erradas: "17" · "80"
- Explicação que já existe: 9 × 8 = 72. Foram distribuídos 72 pincéis.

**q22** Caio montou 8 torres usando 7 peças de encaixe em cada torre. Quantas peças ele usou?
- Certa: 56
- Erradas: "15" · "63"
- Explicação que já existe: 8 × 7 = 56. Caio usou 56 peças.

**q23** No torneio da escola jogaram 7 times com 5 crianças em cada time. Quantas crianças participaram?
- Certa: 35
- Erradas: "12" · "40"
- Explicação que já existe: 7 × 5 = 35. Participaram 35 crianças.

**q24** Tia Lúcia fez 9 saquinhos surpresa com 6 balas de goma em cada um. Quantas balas ela colocou?
- Certa: 54
- Erradas: "15" · "60"
- Explicação que já existe: 9 × 6 = 54. Ela colocou 54 balas.

**q25** A diretora entregou 6 estojos novos com 8 canetinhas em cada um. Quantas canetinhas foram entregues?
- Certa: 48
- Erradas: "14" · "56"
- Explicação que já existe: 6 × 8 = 48. Foram entregues 48 canetinhas.

**q26** Um tabuleiro de damas tem 8 linhas com 8 quadradinhos em cada linha. Quantos quadradinhos há?
- Certa: 64
- Erradas: "16" · "72"
- Explicação que já existe: 8 × 8 = 64. Há 64 quadradinhos no tabuleiro.

**q27** No canteiro da escola há 7 fileiras com 9 mudas de girassol em cada fila. Quantas mudas há?
- Certa: 63
- Erradas: "16" · "72"
- Explicação que já existe: 7 × 9 = 63. Há 63 mudas de girassol.

**q28** Na padaria há 4 prateleiras com 9 bolinhos em cada uma. Quantos bolinhos há ao todo?
- Certa: 36
- Erradas: "13" · "45"
- Explicação que já existe: 4 × 9 = 36. Há 36 bolinhos ao todo.

**q29** A cozinheira comprou 8 caixinhas com 6 ovos em cada uma. Quantos ovos ela comprou?
- Certa: 48
- Erradas: "14" · "54"
- Explicação que já existe: 8 × 6 = 48. Ela comprou 48 ovos.

**q30** O feirante encheu 9 sacolas com 8 mexericas em cada sacola. Quantas mexericas são?
- Certa: 72
- Erradas: "17" · "80"
- Explicação que já existe: 9 × 8 = 72. São 72 mexericas ao todo.

---

## Antes de entregar, confira
1. 2 blocos JSON válidos, um por assunto, com o `id` certo.
2. Todas as questões estão em `porques`, de `q01` a `q30`, sem pular nenhuma e sem "continua".
3. Cada questão tem todas as erradas, copiadas sem mudar nada, e a certa não aparece.
4. As contas dos porquês e dos exemplos estão corretas.
5. Nenhum exemplo dos cartões repete uma conta, um texto ou uma frase das questões.
