# Pacote 8 de 11 do reforço: Calendário e semana · Moedas e cédulas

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
  "id": "rf-ef02ma18",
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
      "3": "…",
      "5": "…"
    }
  }
}
```

- Em `porques`, use o número da questão (`q01`, `q02`…). Dentro dela, **copie cada alternativa errada exatamente como está** (com ponto, acento e maiúscula) e escreva o porquê ao lado.
- Se precisar de aspas dentro de uma frase, use aspas simples.
- Não mude perguntas, alternativas nem explicações. Se achar erro em alguma questão, faça o porquê assim mesmo e avise o professor **fora** do arquivo.
- Entregue dentro de um arquivo de texto para baixar: `resposta-reforco-8.txt`.

---

## ASSUNTO `rf-ef02ma18`: Calendário e semana

- **Habilidade da BNCC**: EF02MA18 — Indicar a duração de intervalos de tempo entre duas datas, como dias da semana e meses do ano, utilizando calendário, para planejamentos e organização de agenda.
- **O que os cartões ensinam**: 7 dias da semana e 12 meses em ordem; antes, depois e entre; contar quantos dias faltam; 1 semana = 7 dias; 1 ano = 12 meses; hora em ponto no relógio.
- **Erros comuns neste assunto**: contar o dia de hoje como se fosse um dia que passou; pular um dia ou um mês; trocar antes por depois; usar 5 ou 10 dias para a semana.

### As 30 questões

**q01** Quantos dias há no fim de semana (sábado e domingo)?
- Certa: 2
- Erradas: "3" · "5"
- Explicação que já existe: O fim de semana junta 2 dias: sábado e domingo.

**q02** Qual dia vem logo antes de sábado?
- Certa: Sexta-feira
- Erradas: "Domingo" · "Quinta-feira"
- Explicação que já existe: Antes de sábado vem sexta-feira.

**q03** Quantos meses tem um ano completo?
- Certa: 12
- Erradas: "10" · "6"
- Explicação que já existe: Um ano inteiro tem 12 meses.

**q04** Quando o ponteiro grande está no 12 e o pequeno no 3, que horas são?
- Certa: 3 horas
- Erradas: "12 horas" · "6 horas"
- Explicação que já existe: O ponteiro pequeno no 3 indica 3 horas em ponto.

**q05** Quantos dias tem uma semana inteira?
- Certa: 7
- Erradas: "5" · "10"
- Explicação que já existe: A semana tem 7 dias: domingo a sábado.

**q06** Qual dia vem logo depois de quarta-feira?
- Certa: Quinta-feira
- Erradas: "Terça-feira" · "Sexta-feira"
- Explicação que já existe: Na ordem da semana, após quarta-feira vem quinta-feira.

**q07** Hoje é dia 30 de maio e o mês de maio tem 31 dias. Que dia será amanhã?
- Certa: Dia 31 de maio
- Erradas: "Dia 1 de junho" · "Dia 29 de maio"
- Explicação que já existe: Como maio vai até o dia 31, depois do dia 30 vem o dia 31 de maio.

**q08** Pedro tem consulta no dentista dia 19. Hoje é dia 14. Quantos dias faltam?
- Certa: 5 dias
- Erradas: "4 dias" · "6 dias"
- Explicação que já existe: De 14 até 19 faltam 19 − 14 = 5 dias.

**q09** Quantos dias há na semana em que você vai para a escola (de segunda a sexta-feira)?
- Certa: 5 dias
- Erradas: "7 dias" · "6 dias"
- Explicação que já existe: De segunda-feira até sexta-feira são 5 dias de aula.

**q10** Que dia da semana fica bem no meio entre terça-feira e quinta-feira?
- Certa: Quarta-feira
- Erradas: "Segunda-feira" · "Sexta-feira"
- Explicação que já existe: A sequência é terça-feira, quarta-feira e quinta-feira.

**q11** Se hoje é dia 2 e a feira acontece toda semana (de 7 em 7 dias), qual será o dia da próxima feira?
- Certa: Dia 9
- Erradas: "Dia 8" · "Dia 10"
- Explicação que já existe: Somando 7 dias ao dia 2 (2 + 7), a próxima feira será dia 9.

**q12** Que mês vem depois de março?
- Certa: Abril
- Erradas: "Fevereiro" · "Maio"
- Explicação que já existe: Depois de março vem abril.

**q13** Hoje é dia 10. Que dia será daqui a 5 dias?
- Certa: Dia 15
- Erradas: "Dia 5" · "Dia 16"
- Explicação que já existe: 10 + 5 = 15. Será dia 15.

**q14** Hoje é dia 20. Que dia foi há 3 dias?
- Certa: Dia 17
- Erradas: "Dia 23" · "Dia 16"
- Explicação que já existe: 20 − 3 = 17. Foi dia 17.

**q15** Paulo ficou 21 dias na casa dos avós. Quantas semanas completas ele ficou lá?
- Certa: 3 semanas
- Erradas: "2 semanas" · "5 semanas"
- Explicação que já existe: Como 1 semana tem 7 dias, 3 semanas têm 7 + 7 + 7 = 21 dias.

**q16** Qual destes dias NÃO faz parte dos dias de aula da semana?
- Certa: Domingo
- Erradas: "Quarta-feira" · "Segunda-feira"
- Explicação que já existe: Domingo faz parte do fim de semana e não tem aula regular.

**q17** Qual é o segundo mês do ano?
- Certa: Fevereiro
- Erradas: "Janeiro" · "Março"
- Explicação que já existe: Janeiro é o 1º mês e fevereiro é o 2º.

**q18** Qual mês fica entre fevereiro e abril?
- Certa: Março
- Erradas: "Janeiro" · "Maio"
- Explicação que já existe: A ordem dos meses é fevereiro, março e abril.

**q19** Um bimestre tem 2 meses. Quantos meses têm 3 bimestres?
- Certa: 6 meses
- Erradas: "5 meses" · "8 meses"
- Explicação que já existe: Três bimestres somam 2 + 2 + 2 = 6 meses.

**q20** O jogo de futebol será dia 22 e hoje é dia 15. Quantos dias faltam para o jogo?
- Certa: 7 dias
- Erradas: "6 dias" · "9 dias"
- Explicação que já existe: De 15 até 22 faltam 7 dias (22 − 15 = 7).

**q21** Hoje é domingo. Quantos dias faltam para sábado?
- Certa: 6 dias
- Erradas: "7 dias" · "5 dias"
- Explicação que já existe: De domingo a sábado são 6 dias: segunda, terça, quarta, quinta, sexta e sábado.

**q22** Quantos dias há em 6 semanas completas?
- Certa: 42 dias
- Erradas: "36 dias" · "49 dias"
- Explicação que já existe: 6 vezes 7 dias = 42 dias.

**q23** Quantos dias faltam para acabar um ano comum (365 dias) se já passaram 300 dias?
- Certa: 65 dias
- Erradas: "55 dias" · "76 dias"
- Explicação que já existe: 365 − 300 = 65 dias.

**q24** Se dia 1º de maio foi sexta-feira, que dia da semana foi dia 10 de maio?
- Certa: Domingo
- Erradas: "Sábado" · "Segunda-feira"
- Explicação que já existe: Dia 1º e dia 8 são sextas-feiras; dia 9 é sábado e dia 10 é domingo.

**q25** Um remédio deve ser tomado por 21 dias. Quantas semanas dura o tratamento?
- Certa: 3 semanas
- Erradas: "2 semanas" · "5 semanas"
- Explicação que já existe: 3 vezes 7 dias = 21 dias.

**q26** Quantos meses existem em 3 anos inteiros?
- Certa: 36 meses
- Erradas: "24 meses" · "30 meses"
- Explicação que já existe: Um ano tem 12 meses; 12 + 12 + 12 = 36 meses.

**q27** Lucas viajou por 35 dias. Quantas semanas completas ele ficou viajando?
- Certa: 5 semanas
- Erradas: "4 semanas" · "7 semanas"
- Explicação que já existe: 5 vezes 7 dias = 35 dias, então foram 5 semanas.

**q28** Quantos meses faltam para acabar o ano se estamos no início de agosto?
- Certa: 5 meses
- Erradas: "4 meses" · "7 meses"
- Explicação que já existe: Faltam agosto, setembro, outubro, novembro e dezembro: 5 meses.

**q29** Quantos dias têm juntos os meses de julho (31 dias) e agosto (31 dias)?
- Certa: 62 dias
- Erradas: "60 dias" · "61 dias"
- Explicação que já existe: 31 + 31 = 62 dias.

**q30** Bia começou um curso em março e terminou em agosto. Quantos meses durou o curso, contando março e agosto?
- Certa: 6 meses
- Erradas: "5 meses" · "8 meses"
- Explicação que já existe: Março, abril, maio, junho, julho e agosto: são 6 meses.

---

## ASSUNTO `rf-ef02ma20`: Moedas e cédulas

- **Habilidade da BNCC**: EF02MA20 — Estabelecer a equivalência de valores entre moedas e cédulas do sistema monetário brasileiro para resolver situações cotidianas.
- **O que os cartões ensinam**: cédulas e moedas do real; somar os valores e não contar as notas; 2 moedas de 50 centavos = 1 real; trocar uma nota por outras de mesmo valor; quanto gastou e quanto sobrou.
- **Erros comuns neste assunto**: contar quantas notas há em vez de somar os valores; somar só um item quando comprou dois; parar no total gasto quando a pergunta é quanto sobrou.

### As 30 questões

**q01** Duas notas de 2 reais formam quantos reais?
- Certa: 4 reais
- Erradas: "2 reais" · "6 reais"
- Explicação que já existe: 2 + 2 = 4 reais.

**q02** Uma nota de 5 reais mais uma nota de 2 reais dá quanto?
- Certa: 7 reais
- Erradas: "6 reais" · "10 reais"
- Explicação que já existe: 5 + 2 = 7 reais.

**q03** Um picolé custa 4 reais. Quanto custam 2 picolés iguais?
- Certa: 8 reais
- Erradas: "6 reais" · "10 reais"
- Explicação que já existe: 4 + 4 = 8 reais.

**q04** Quantas notas de 2 reais precisamos para juntar 10 reais?
- Certa: 5 notas
- Erradas: "4 notas" · "8 notas"
- Explicação que já existe: Cinco notas de 2 reais somam 10 reais: a resposta é 5 notas.

**q05** Quanto falta para 7 reais chegarem a 10 reais?
- Certa: 3 reais
- Erradas: "2 reais" · "5 reais"
- Explicação que já existe: 10 − 7 = 3 reais.

**q06** Quantas moedas de 1 real formam 5 reais?
- Certa: 5 moedas
- Erradas: "4 moedas" · "10 moedas"
- Explicação que já existe: Cinco moedas de 1 real somam 5 reais.

**q07** Qual nota tem maior valor: 2 reais, 5 reais ou 10 reais?
- Certa: 10 reais
- Erradas: "5 reais" · "2 reais"
- Explicação que já existe: Entre 2, 5 e 10, a nota de 10 reais vale mais.

**q08** Qual destas quantias é menor: 5 reais, 8 reais ou 12 reais?
- Certa: 5 reais
- Erradas: "8 reais" · "12 reais"
- Explicação que já existe: Entre 5, 8 e 12, o menor valor é 5 reais.

**q09** Bia juntou 3 notas de 5 reais. Quantos reais ela tem?
- Certa: 15 reais
- Erradas: "10 reais" · "20 reais"
- Explicação que já existe: 5 + 5 + 5 = 15 reais.

**q10** Uma borracha custa 2 reais e um apontador custa 3 reais. Qual o total?
- Certa: 5 reais
- Erradas: "4 reais" · "7 reais"
- Explicação que já existe: 2 + 3 = 5 reais.

**q11** Davi tinha R$ 50,00, gastou R$ 18,00 no almoço e R$ 12,00 no lanche. Quanto sobrou?
- Certa: R$ 20,00
- Erradas: "R$ 30,00" · "R$ 15,00"
- Explicação que já existe: Gastou 18 + 12 = 30; sobrou 50 − 30 = 20.

**q12** Qual valor é o MENOR: R$ 47,00, R$ 39,00 ou R$ 51,00?
- Certa: R$ 39,00
- Erradas: "R$ 47,00" · "R$ 51,00"
- Explicação que já existe: 39 < 47 < 51.

**q13** Pacote de sal (R$ 3,00), garrafa de óleo (R$ 8,00) e pacote de arroz (R$ 24,00). Qual é a ordem do mais barato para o mais caro?
- Certa: R$ 3,00, R$ 8,00 e R$ 24,00
- Erradas: "R$ 8,00, R$ 3,00 e R$ 24,00" · "R$ 24,00, R$ 8,00 e R$ 3,00"
- Explicação que já existe: Do mais barato para o mais caro: R$ 3,00, R$ 8,00 e R$ 24,00.

**q14** Na padaria, o pão doce custa 3 reais e o achocolatado custa 4 reais. Bia comprou 2 pães doces e 2 achocolatados. Quanto ela gastou?
- Certa: 14 reais
- Erradas: "7 reais" · "11 reais"
- Explicação que já existe: 2 pães doces (6 reais) + 2 achocolatados (8 reais) = 14 reais.

**q15** Na barraca, o ingresso da cama elástica custa 6 reais e o da pescaria custa 4 reais. Caio foi 2 vezes na cama elástica e 1 vez na pescaria. Quanto gastou?
- Certa: 16 reais
- Erradas: "10 reais" · "14 reais"
- Explicação que já existe: 2 vezes na cama elástica (12 reais) + 1 vez na pescaria (4 reais) = 16 reais.

**q16** Lia tem 4 moedas de 50 centavos no bolso. Quantos reais ela tem?
- Certa: 2 reais
- Erradas: "4 reais" · "5 reais"
- Explicação que já existe: Duas moedas de 50 centavos formam 1 real. Então 4 moedas formam 2 reais.

**q17** Na feira, a bandeja de morango custa 7 reais e o cacho de banana custa 4 reais. Mamãe comprou 2 bandejas de morango e 1 cacho de banana. Quanto gastou?
- Certa: 18 reais
- Erradas: "11 reais" · "15 reais"
- Explicação que já existe: 2 bandejas de morango (14 reais) + 1 cacho de banana (4 reais) = 18 reais.

**q18** Na sorveteria, o picolé de fruta custa 3 reais e o picolé de chocolate custa 5 reais. Tiago comprou 3 picolés de fruta e 1 de chocolate. Quanto pagou?
- Certa: 14 reais
- Erradas: "8 reais" · "18 reais"
- Explicação que já existe: 3 picolés de fruta (9 reais) + 1 de chocolate (5 reais) = 14 reais.

**q19** Nina juntou 7 notas de 2 reais no cofre. Quantos reais ela juntou ao todo?
- Certa: 14
- Erradas: "9" · "16"
- Explicação que já existe: 7 × 2 = 14. Nina juntou 14 reais ao todo.

**q20** Gabriel tinha R$ 45,00, ganhou R$ 35,00 e comprou um jogo de R$ 50,00. Quanto sobrou?
- Certa: R$ 30,00
- Erradas: "R$ 80,00" · "R$ 20,00"
- Explicação que já existe: 45 + 35 = 80; 80 − 50 = 30.

**q21** Vovô tinha 70 reais e deu 40 reais para os netos comprarem lanche. Com quantos reais vovô ficou?
- Certa: 30
- Erradas: "31" · "110"
- Explicação que já existe: 70 − 40 = 30. Vovô ficou com 30 reais.

**q22** Uma camiseta custa 29 reais e um boné custa 11 reais. Quanto custam as duas peças juntas?
- Certa: 40
- Erradas: "30" · "41"
- Explicação que já existe: 29 + 11 = 40. As duas peças juntas custam 40 reais.

**q23** Rafael juntou 9 moedas de 5 reais no cofrinho. Quantos reais ele juntou ao todo?
- Certa: 45
- Erradas: "14" · "50"
- Explicação que já existe: 9 × 5 = 45. Ele juntou 45 reais ao todo.

**q24** Caio tem 1 nota de 50 reais, 1 nota de 20 reais e 3 notas de 5 reais. Quanto ele tem?
- Certa: 85 reais
- Erradas: "75 reais" · "90 reais"
- Explicação que já existe: 50 + 20 = 70 reais, mais 3 notas de 5 reais (15 reais), totalizando 85 reais.

**q25** Na barraca, o suco custa 6 reais e o pastel custa 8 reais. Quanto custam 2 sucos e 2 pastéis?
- Certa: 28 reais
- Erradas: "22 reais" · "30 reais"
- Explicação que já existe: Dois sucos custam 12 reais e dois pastéis custam 16 reais. Juntos custam 28 reais.

**q26** Quantas notas de 5 reais podemos trocar por uma nota de 100 reais?
- Certa: 20 notas
- Erradas: "10 notas" · "15 notas"
- Explicação que já existe: Como 2 notas de 5 formam 10 reais, para formar 100 reais precisamos de 20 notas de 5.

**q27** Na papelaria, o caderno custa 14 reais e a agenda custa 22 reais. Quanto custam 2 cadernos e 1 agenda?
- Certa: 50 reais
- Erradas: "36 reais" · "58 reais"
- Explicação que já existe: Dois cadernos custam 28 reais. Somando 22 reais da agenda, o total é 50 reais.

**q28** Tia Clara tem uma nota de 100 reais e quer comprar um vestido de 68 reais e um cinto de 25 reais. O dinheiro dá?
- Certa: Sim, e sobram 7 reais.
- Erradas: "Não, faltam 7 reais." · "Sim, e sobram 17 reais."
- Explicação que já existe: 68 + 25 = 93 reais. Como 93 é menor que 100, o dinheiro dá e sobram 7 reais.

**q29** Tio Marcos guardou 4 cédulas de 20 reais na carteira. Quantos reais ele guardou?
- Certa: 80
- Erradas: "24" · "84"
- Explicação que já existe: 20 × 4 = 80. Ele guardou 80 reais.

**q30** Júlia guardou 5 moedas de 1 real em cada um dos 6 cofrinhos. Quantos reais ela guardou?
- Certa: 30
- Erradas: "11" · "36"
- Explicação que já existe: 5 × 6 = 30. Ela guardou 30 reais.

---

## Antes de entregar, confira
1. 2 blocos JSON válidos, um por assunto, com o `id` certo.
2. Todas as questões estão em `porques`, de `q01` a `q30`, sem pular nenhuma e sem "continua".
3. Cada questão tem todas as erradas, copiadas sem mudar nada, e a certa não aparece.
4. As contas dos porquês e dos exemplos estão corretas.
5. Nenhum exemplo dos cartões repete uma conta, um texto ou uma frase das questões.
