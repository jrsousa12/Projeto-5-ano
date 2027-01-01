# Pacote 6 de 11 do reforço: Multiplicar · Dobro e metade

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
  "id": "rf-ef02ma07",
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
      "18": "…",
      "29": "…"
    }
  }
}
```

- Em `porques`, use o número da questão (`q01`, `q02`…). Dentro dela, **copie cada alternativa errada exatamente como está** (com ponto, acento e maiúscula) e escreva o porquê ao lado.
- Se precisar de aspas dentro de uma frase, use aspas simples.
- Não mude perguntas, alternativas nem explicações. Se achar erro em alguma questão, faça o porquê assim mesmo e avise o professor **fora** do arquivo.
- Entregue dentro de um arquivo de texto para baixar: `resposta-reforco-6.txt`.

---

## ASSUNTO `rf-ef02ma07`: Multiplicar

- **Habilidade da BNCC**: EF02MA07 — Resolver e elaborar problemas de multiplicação (por 2, 3, 4 e 5) com a ideia de adição de parcelas iguais por meio de estratégias e formas de registro pessoais, utilizando ou não suporte de imagens e/ou material manipulável.
- **O que os cartões ensinam**: multiplicar é juntar grupos iguais (3 grupos de 4 = 4 + 4 + 4 = 3 × 4); fileiras e colunas; escrever a conta; multiplicar e depois juntar ou tirar.
- **Erros comuns neste assunto**: somar os dois números (3 + 4) em vez de juntar os grupos; contar um grupo a mais ou a menos; esquecer a segunda parte do problema.

### As 30 questões

**q01** Sofia fez 3 grupos de 9 conchinhas na praia. Quantas conchinhas ela juntou?
- Certa: 27
- Erradas: "18" · "29"
- Explicação que já existe: Três grupos de 9 conchinhas somam 9 + 9 + 9 = 27 conchinhas.

**q02** No pomar há 4 fileiras com 7 árvores plantadas. Quantas árvores há no pomar?
- Certa: 28
- Erradas: "30" · "21"
- Explicação que já existe: Quatro fileiras de 7 árvores dão 4 × 7 = 28 árvores.

**q03** Qual multiplicação representa 6 + 6 + 6 + 6 + 6?
- Certa: 5 × 6
- Erradas: "6 + 5" · "4 × 6"
- Explicação que já existe: O 6 foi somado 5 vezes, então a conta é 5 × 6 = 30.

**q04** Qual multiplicação dá o mesmo que 8 + 8 + 8 + 8 + 8 + 8?
- Certa: 6 vezes 8
- Erradas: "5 vezes 8" · "8 + 6"
- Explicação que já existe: O número 8 aparece 6 vezes na soma.

**q05** Quanto é 2 grupos de 9 adesivos?
- Certa: 18
- Erradas: "11" · "27"
- Explicação que já existe: Dois grupos de 9 adesivos dão 9 + 9 = 18 adesivos.

**q06** Na estante há 3 fileiras com 8 livros arrumados. Quantos livros são ao todo?
- Certa: 24
- Erradas: "16" · "26"
- Explicação que já existe: Três fileiras de 8 livros dão 3 × 8 = 24 livros.

**q07** Papai comprou 6 pacotes com 3 pães dentro. Quantos pães ele comprou?
- Certa: 18
- Erradas: "9" · "15"
- Explicação que já existe: Seis pacotes de 3 pães formam 6 × 3 = 18 pães.

**q08** Em 7 pacotes há 6 figurinhas dentro. Quantas figurinhas são ao todo?
- Certa: 42
- Erradas: "36" · "49"
- Explicação que já existe: 7 vezes 6 é igual a 42 figurinhas.

**q09** Na festa havia 5 mesas com 4 balões presos. Quantos balões havia ao todo?
- Certa: 20
- Erradas: "18" · "24"
- Explicação que já existe: Cinco grupos de 4 balões formam 5 × 4 = 20 balões.

**q10** Qual conta mostra 2 grupos de 7 maçãs?
- Certa: 2 × 7
- Erradas: "2 + 7" · "3 × 7"
- Explicação que já existe: Dois grupos iguais de 7 maçãs são representados por 2 × 7.

**q11** Vovô arrumou 9 grupos de 4 laranjas na cesta. Quantas laranjas há?
- Certa: 36
- Erradas: "32" · "41"
- Explicação que já existe: 9 vezes 4 é igual a 36 laranjas.

**q12** Na horta há 8 fileiras com 6 pés de tomate. Quantos pés de tomate há?
- Certa: 48
- Erradas: "42" · "56"
- Explicação que já existe: 8 vezes 6 é igual a 48 pés de tomate.

**q13** Vovô plantou 5 fileiras de 5 mudas de alface na horta. Quantas mudas ele plantou?
- Certa: 25
- Erradas: "20" · "31"
- Explicação que já existe: 5 fileiras de 5 mudas dão 5 + 5 + 5 + 5 + 5 = 25 mudas.

**q14** Pedro juntou 5 grupos de 3 bolinhas de gude. Quantas bolinhas ele juntou?
- Certa: 15
- Erradas: "8" · "12"
- Explicação que já existe: Cinco grupos de 3 bolinhas formam 5 × 3 = 15 bolinhas.

**q15** Qual soma é igual a 6 vezes o número 4?
- Certa: 4 + 4 + 4 + 4 + 4 + 4
- Erradas: "6 + 4" · "4 + 4 + 4 + 4"
- Explicação que já existe: 6 vezes o 4 é 4 + 4 + 4 + 4 + 4 + 4: o 4 somado seis vezes.

**q16** Qual conta representa 4 fileiras de 9 cadeiras?
- Certa: 4 × 9
- Erradas: "4 + 9" · "9 − 4"
- Explicação que já existe: 4 fileiras de 9 cadeiras é 4 × 9.

**q17** Davi juntou 6 grupos de 4 tampinhas coloridas. Quantas tampinhas ele conseguiu?
- Certa: 24
- Erradas: "20" · "29"
- Explicação que já existe: 6 grupos de 4 tampinhas somam 4 + 4 + 4 + 4 + 4 + 4 = 24 tampinhas.

**q18** Mamãe arrumou 2 pratos com 6 morangos em cima. Quantos morangos há nos pratos?
- Certa: 12
- Erradas: "8" · "18"
- Explicação que já existe: Dois grupos de 6 morangos formam 6 + 6 = 12 morangos.

**q19** Tia Ana fez 3 fileiras de 7 vasos na varanda. Quantos vasos ela colocou?
- Certa: 21
- Erradas: "14" · "24"
- Explicação que já existe: Três fileiras de 7 vasos somam 7 + 7 + 7 = 21 vasos.

**q20** Qual conta mostra 8 pacotes de 3 biscoitos?
- Certa: 8 × 3
- Erradas: "8 + 3" · "8 − 3"
- Explicação que já existe: 8 pacotes de 3 biscoitos se escreve 8 × 3.

**q21** Uma caixa guarda 9 pacotes de 9 cartinhas. Quantas cartinhas há na caixa?
- Certa: 81
- Erradas: "72" · "91"
- Explicação que já existe: 9 vezes 9 é igual a 81 cartinhas.

**q22** No auditório há 9 fileiras de 8 cadeiras. Quantas cadeiras estão arrumadas?
- Certa: 72
- Erradas: "64" · "81"
- Explicação que já existe: 9 vezes 8 é igual a 72 cadeiras.

**q23** Em uma parede há 9 fileiras de 7 azulejos. Quantos azulejos há na parede?
- Certa: 63
- Erradas: "56" · "73"
- Explicação que já existe: 9 vezes 7 é igual a 63 azulejos.

**q24** Ana fez 6 pacotes de 9 balas, mas deu 4 balas ao irmão. Quantas sobraram?
- Certa: 50
- Erradas: "54" · "59"
- Explicação que já existe: 6 vezes 9 dá 54, tirando 4 sobram 50 balas.

**q25** Pedro juntou 8 grupos de 7 tampinhas e achou mais 4 soltas. Quantas tem?
- Certa: 60
- Erradas: "56" · "65"
- Explicação que já existe: 8 vezes 7 dá 56, e 56 mais 4 dá 60 tampinhas.

**q26** Tia Rosa fez 10 pacotes com 8 biscoitos caseiros. Quantos biscoitos ela fez?
- Certa: 80
- Erradas: "70" · "91"
- Explicação que já existe: 10 vezes 8 é igual a 80 biscoitos.

**q27** Para completar 70 adesivos, Bia já colou 8 fileiras de 8. Quantos faltam?
- Certa: 6
- Erradas: "10" · "14"
- Explicação que já existe: 8 vezes 8 dá 64; de 64 para 70 faltam 6 adesivos.

**q28** Léo tem 7 pacotes de 8 figurinhas e Caio tem 60. Quem tem mais figurinhas?
- Certa: Caio tem mais
- Erradas: "Os dois têm igual" · "Léo tem mais"
- Explicação que já existe: Léo tem 7 vezes 8, que é 56; Caio tem 60, então Caio tem mais.

**q29** Beto fez 7 pacotes de 10 balas e deu 1 pacote para Ana. Com quantas balas ficou?
- Certa: 60
- Erradas: "70" · "51"
- Explicação que já existe: 7 pacotes de 10 são 70; dando 1 pacote de 10, ficam 60 balas.

**q30** Marina quer ter 100 figurinhas. Ela já tem 9 pacotes de 10. Quantas faltam?
- Certa: 10
- Erradas: "20" · "9"
- Explicação que já existe: 9 pacotes de 10 são 90; para 100 faltam 10 figurinhas.

---

## ASSUNTO `rf-ef02ma08`: Dobro e metade

- **Habilidade da BNCC**: EF02MA08 — Resolver e elaborar problemas envolvendo dobro, metade, triplo e terça parte, com o suporte de imagens ou material manipulável, utilizando estratégias pessoais.
- **O que os cartões ensinam**: dobro é duas vezes (somar o número com ele mesmo); metade é repartir em 2 partes iguais; dobro e metade desfazem um ao outro; problemas em que se compara ou se junta depois.
- **Erros comuns neste assunto**: somar 2 em vez de dobrar; trocar dobro por metade; parar no dobro quando a pergunta pede o total ou a diferença.

### As 30 questões

**q01** Qual é o dobro de 1?
- Certa: 2
- Erradas: "4" · "5"
- Explicação que já existe: O dobro de 1 é 1 + 1 = 2.

**q02** Qual é a metade de 16?
- Certa: 8
- Erradas: "10" · "14"
- Explicação que já existe: A metade de 16 é 8, porque 8 + 8 = 16.

**q03** Quanto é 5 × 2?
- Certa: 10
- Erradas: "7" · "12"
- Explicação que já existe: 5 × 2 = 10 (ou 5 + 5).

**q04** Quanto é 8 + 8?
- Certa: 16
- Erradas: "14" · "15"
- Explicação que já existe: 8 + 8 = 16.

**q05** Quanto é 3 × 2?
- Certa: 6
- Erradas: "4" · "5"
- Explicação que já existe: 3 × 2 = 6 (ou 3 + 3).

**q06** Qual é o dobro de 10?
- Certa: 20
- Erradas: "12" · "21"
- Explicação que já existe: O dobro de 10 é 10 + 10 = 20.

**q07** Qual é o dobro de 21?
- Certa: 42
- Erradas: "23" · "43"
- Explicação que já existe: O dobro de 21 é 21 + 21 = 42.

**q08** Qual é a metade de 14?
- Certa: 7
- Erradas: "9" · "12"
- Explicação que já existe: A metade de 14 é 7, porque 7 + 7 = 14.

**q09** Qual é a metade de 30?
- Certa: 15
- Erradas: "17" · "28"
- Explicação que já existe: A metade de 30 é 15, porque 15 + 15 = 30.

**q10** Na sala há 30 cadeiras. A metade delas está ocupada. Quantas cadeiras estão ocupadas?
- Certa: 15
- Erradas: "16" · "20"
- Explicação que já existe: A metade de 30 é 15, pois 15 + 15 = 30.

**q11** Caio tem 15 anos e seu primo tem o dobro da idade dele. Quantos anos o primo tem?
- Certa: 30
- Erradas: "17" · "25"
- Explicação que já existe: O dobro de 15 é 15 + 15 = 30 anos.

**q12** Lucas tem 7 figurinhas e seu irmão tem o dobro. Quantas figurinhas o irmão tem?
- Certa: 14
- Erradas: "9" · "12"
- Explicação que já existe: O dobro de 7 é 7 + 7 = 14 figurinhas.

**q13** Julia fez 25 pontos no jogo e Mariana fez o dobro. Quantos pontos Mariana fez?
- Certa: 50
- Erradas: "27" · "40"
- Explicação que já existe: O dobro de 25 é 25 + 25 = 50 pontos.

**q14** Na biblioteca havia 46 livros de contos na mesa. A metade foi guardada na estante. Quantos livros foram guardados?
- Certa: 23
- Erradas: "22" · "25"
- Explicação que já existe: A metade de 46 é 23, pois 23 + 23 = 46.

**q15** Rui saltou 28 vezes na corda e Pedro saltou o dobro. Quantos saltos Pedro deu?
- Certa: 56
- Erradas: "55" · "46"
- Explicação que já existe: O dobro de 28 é 28 + 28 = 56.

**q16** Em um pote havia 50 balas de morango. A metade das balas era azedinha. Quantas balas eram azedinhas?
- Certa: 25
- Erradas: "24" · "27"
- Explicação que já existe: A metade de 50 é 25, pois 25 + 25 = 50.

**q17** Na quadra havia 58 alunos brincando. A metade foi beber água. Quantos alunos foram beber água?
- Certa: 29
- Erradas: "28" · "31"
- Explicação que já existe: A metade de 58 é 29, pois 29 + 29 = 58.

**q18** Arthur montou uma torre com 33 blocos e Theo montou uma com o dobro. Quantos blocos Theo usou?
- Certa: 66
- Erradas: "65" · "56"
- Explicação que já existe: O dobro de 33 é 33 + 33 = 66.

**q19** Tia Nina assou 31 pãezinhos de queijo e vovó assou o dobro. Quantos pãezinhos vovó assou?
- Certa: 62
- Erradas: "61" · "52"
- Explicação que já existe: O dobro de 31 é 31 + 31 = 62.

**q20** Beto fez 18 gols no campeonato e Igor fez o dobro. Quantos gols Igor fez?
- Certa: 36
- Erradas: "35" · "26"
- Explicação que já existe: O dobro de 18 é 18 + 18 = 36.

**q21** No tanque havia 96 peixes. Tiraram a metade. Quantos peixes ficaram no tanque?
- Certa: 48
- Erradas: "46" · "44"
- Explicação que já existe: A metade de 96 é 48 peixes.

**q22** Pedro fez 29 pontos e Rui fez o dobro. Quantos pontos Rui fez a mais que Pedro?
- Certa: 29
- Erradas: "30" · "39"
- Explicação que já existe: O dobro de 29 é 58; Rui fez 58 − 29 = 29 pontos a mais.

**q23** O dobro de um número é 64. Que número é esse?
- Certa: 32
- Erradas: "34" · "28"
- Explicação que já existe: Se o dobro é 64, o número é a metade de 64, que é 32.

**q24** Caio tem 18 figurinhas e Léo tem o dobro. Quantas figurinhas os dois têm juntos?
- Certa: 54
- Erradas: "36" · "48"
- Explicação que já existe: Léo tem 36 (dobro de 18); juntos têm 18 + 36 = 54.

**q25** O que é maior: o dobro de 35 ou a metade de 90?
- Certa: O dobro de 35
- Erradas: "A metade de 90" · "São iguais"
- Explicação que já existe: O dobro de 35 é 70 e a metade de 90 é 45; 70 é maior.

**q26** Se a metade de uma caixa tem 39 lápis, quantos lápis há na caixa inteira?
- Certa: 78
- Erradas: "68" · "89"
- Explicação que já existe: A caixa inteira tem o dobro de 39, que é 39 + 39 = 78 lápis.

**q27** Tia Nina fez 39 cocadas pela manhã e o dobro à tarde. Quantas fez à tarde?
- Certa: 78
- Erradas: "68" · "76"
- Explicação que já existe: O dobro de 39 é 39 + 39 = 78 cocadas.

**q28** Clara tem 34 anos e sua mãe tem o dobro. Qual é a diferença entre as idades delas?
- Certa: 34
- Erradas: "35" · "24"
- Explicação que já existe: A mãe tem 68 anos; 68 − 34 = 34 anos de diferença.

**q29** Na festa havia 64 balões. Metade era azul, 10 eram verdes e o resto era amarelo. Quantos eram amarelos?
- Certa: 22
- Erradas: "32" · "23"
- Explicação que já existe: Metade de 64 é 32 azuis; sobram 32, tirando 10 verdes ficam 22 amarelos.

**q30** Lucas tem 40 carrinhos. Se ele ganhar a metade do que já tem, com quantos fica?
- Certa: 60
- Erradas: "61" · "81"
- Explicação que já existe: A metade de 40 é 20; 40 + 20 = 60 carrinhos.

---

## Antes de entregar, confira
1. 2 blocos JSON válidos, um por assunto, com o `id` certo.
2. Todas as questões estão em `porques`, de `q01` a `q30`, sem pular nenhuma e sem "continua".
3. Cada questão tem todas as erradas, copiadas sem mudar nada, e a certa não aparece.
4. As contas dos porquês e dos exemplos estão corretas.
5. Nenhum exemplo dos cartões repete uma conta, um texto ou uma frase das questões.
