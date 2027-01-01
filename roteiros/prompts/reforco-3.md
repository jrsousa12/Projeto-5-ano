# Pacote 3 de 11 do reforço: Pontuação · Sinônimos e antônimos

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
  "id": "rf-ef02lp09",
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
      ". (ponto final)": "…",
      "! (exclamação)": "…"
    }
  }
}
```

- Em `porques`, use o número da questão (`q01`, `q02`…). Dentro dela, **copie cada alternativa errada exatamente como está** (com ponto, acento e maiúscula) e escreva o porquê ao lado.
- Se precisar de aspas dentro de uma frase, use aspas simples.
- Não mude perguntas, alternativas nem explicações. Se achar erro em alguma questão, faça o porquê assim mesmo e avise o professor **fora** do arquivo.
- Entregue dentro de um arquivo de texto para baixar: `resposta-reforco-3.txt`.

---

## ASSUNTO `rf-ef02lp09`: Pontuação

- **Habilidade da BNCC**: EF02LP09 — Usar adequadamente ponto final, ponto de interrogação e ponto de exclamação.
- **O que os cartões ensinam**: ponto final para contar ou afirmar; interrogação para perguntar; exclamação para surpresa, alegria, susto ou aviso; vírgula para separar itens de uma lista; dois-pontos e travessão para anunciar e marcar a fala.
- **Erros comuns neste assunto**: usar ponto final em pergunta; confundir exclamação com interrogação; separar o último item com vírgula no lugar do "e"; não conhecer o nome dos sinais.

### As 30 questões

**q01** Qual sinal de pontuação completa a frase: 'Como você se chama___'
- Certa: ? (interrogação)
- Erradas: ". (ponto final)" · "! (exclamação)"
- Explicação que já existe: Como é uma pergunta, usamos o ponto de interrogação (?).

**q02** Qual sinal completa a frase: 'O cachorro dormiu no tapete___'
- Certa: . (ponto final)
- Erradas: "? (interrogação)" · "! (exclamação)"
- Explicação que já existe: Como é uma frase afirmativa simples, usamos ponto final (.).

**q03** Qual sinal falta na pergunta: 'Quem deixou a porta aberta___'
- Certa: ? (interrogação)
- Erradas: ". (ponto final)" · "! (exclamação)"
- Explicação que já existe: A frase faz uma pergunta e precisa do ponto de interrogação (?).

**q04** Qual sinal completa a frase: 'Parabéns pelo desenho lindo___'
- Certa: ! (exclamação)
- Erradas: ". (ponto final)" · "? (interrogação)"
- Explicação que já existe: Ao dar parabéns com emoção, usamos o ponto de exclamação (!).

**q05** Qual sinal de pontuação falta em: 'Onde está o meu lápis___'
- Certa: ? (interrogação)
- Erradas: ". (ponto final)" · "! (exclamação)"
- Explicação que já existe: É uma pergunta, então termina com ponto de interrogação (?).

**q06** Complete a fala de surpresa: 'Nossa, como você cresceu___'
- Certa: ! (exclamação)
- Erradas: "? (interrogação)" · ". (ponto final)"
- Explicação que já existe: Frases de surpresa terminam com ponto de exclamação (!).

**q07** Qual frase termina corretamente com ponto final (.)?
- Certa: A abelha pousou na flor.
- Erradas: "Qual é o nome do seu cachorro." · "Que susto enorme."
- Explicação que já existe: 'A abelha pousou na flor.' é uma afirmação simples e usa ponto final (.).

**q08** Complete a frase do diário: 'Hoje eu desenhei um foguete azul___'
- Certa: . (ponto final)
- Erradas: "? (interrogação)" · "! (exclamação)"
- Explicação que já existe: Como é uma frase declarativa que conta o que aconteceu, usamos ponto final (.).

**q09** Qual sinal completa o aviso rápido: 'Cuidado com a poça de água___'
- Certa: ! (exclamação)
- Erradas: "? (interrogação)" · ". (ponto final)"
- Explicação que já existe: Avisos urgentes levam ponto de exclamação (!) no final.

**q10** Se colocarmos '?' no fim de 'O lanche está na mesa.', a frase vira:
- Certa: uma pergunta
- Erradas: "um grito de susto" · "uma ordem"
- Explicação que já existe: O ponto de interrogação (?) transforma a afirmação em uma pergunta.

**q11** Qual sinal combina com uma pergunta?
- Certa: ? (interrogação)
- Erradas: ". (ponto)" · "! (exclamação)"
- Explicação que já existe: A interrogação (?) é usada em perguntas.

**q12** Qual frase está com a pontuação certa?
- Certa: Onde você mora?
- Erradas: "Onde você mora." · "Onde você mora!"
- Explicação que já existe: Uma pergunta termina com ponto de interrogação.

**q13** Qual sinal completa o grito de alegria: 'Viva, ganhei uma bicicleta nova___'?
- Certa: ! (exclamação)
- Erradas: "? (interrogação)" · ". (ponto final)"
- Explicação que já existe: Usamos o ponto de exclamação (!) para mostrar alegria e entusiasmo.

**q14** Escolha a frase que faz uma pergunta:
- Certa: Quem trouxe brigadeiro para a festa?
- Erradas: "Quem trouxe brigadeiro para a festa!" · "Quem trouxe brigadeiro para a festa."
- Explicação que já existe: Perguntas terminam com ponto de interrogação (?).

**q15** Qual sinal completa a fala: 'Que estrela brilhante no céu___'?
- Certa: ! (exclamação)
- Erradas: "? (interrogação)" · ". (ponto final)"
- Explicação que já existe: Frases que começam com 'Que' admirando algo usam '!'.

**q16** Complete a pergunta: 'Por que a galinha cacarejou tão alto___'
- Certa: ? (interrogação)
- Erradas: ". (ponto final)" · "! (exclamação)"
- Explicação que já existe: Frases que começam com 'Por que' perguntando algo levam '?'.

**q17** Qual sinal completa a frase de espanto: 'Ai, bati o joelho na cadeira___'?
- Certa: ! (exclamação)
- Erradas: "? (interrogação)" · ". (ponto final)"
- Explicação que já existe: Expressões de dor ou susto usam ponto de exclamação (!).

**q18** Complete a pergunta da tia: 'Vocês já lavaram as mãos para o lanche___'
- Certa: ? (interrogação)
- Erradas: ". (ponto final)" · "! (exclamação)"
- Explicação que já existe: É uma pergunta feita às crianças, por isso leva '?'.

**q19** Complete a pergunta: 'Quando vamos visitar nossos primos___'
- Certa: ? (interrogação)
- Erradas: ". (ponto final)" · "! (exclamação)"
- Explicação que já existe: A palavra 'Quando' inicia uma pergunta, que pede '?'.

**q20** Qual sinal completa o pedido de socorro: 'Socorro, meu balão voou longe___'?
- Certa: ! (exclamação)
- Erradas: "? (interrogação)" · ". (ponto final)"
- Explicação que já existe: Gritos de socorro levam ponto de exclamação (!).

**q21** Qual sinal usamos para mostrar espanto, alegria ou susto?
- Certa: Ponto de exclamação (!)
- Erradas: "Ponto final (.)" · "Dois-pontos (:)"
- Explicação que já existe: O ponto de exclamação (!) expressa emoção ou surpresa.

**q22** Qual sinal anuncia que uma fala ou lista vai começar?
- Certa: Dois-pontos (:)
- Erradas: "Ponto final (.)" · "Ponto de exclamação (!)"
- Explicação que já existe: Os dois-pontos (:) anunciam falas, explicações ou listas.

**q23** Qual sinal indica quem vai falar em um diálogo?
- Certa: Travessão (—)
- Erradas: "Ponto de interrogação (?)" · "Vírgula (,)"
- Explicação que já existe: O travessão (—) marca o início da fala de um personagem.

**q24** Qual frase precisa de ponto final no fim?
- Certa: A biblioteca abre às oito horas
- Erradas: "Qual é o seu livro favorito" · "Que história incrível"
- Explicação que já existe: "A biblioteca abre às oito horas" é uma afirmação simples.

**q25** Qual sinal falta em "Quantos anos você tem___"?
- Certa: ? (interrogação)
- Erradas: ". (ponto final)" · ": (dois-pontos)"
- Explicação que já existe: É uma pergunta, portanto falta o ponto de interrogação (?).

**q26** Qual frase está pontuada corretamente para uma pergunta?
- Certa: Que horas são agora?
- Erradas: "Que horas são agora!" · "Que horas são agora."
- Explicação que já existe: Como é uma pergunta, precisa do ponto de interrogação (?).

**q27** Qual sinal encerra uma frase comum afirmativa?
- Certa: Ponto final (.)
- Erradas: "Ponto de interrogação (?)" · "Dois-pontos (:)"
- Explicação que já existe: Frases declarativas terminam com ponto final (.).

**q28** Qual sinal separa itens de uma lista, como "maçã, uva e pera"?
- Certa: Vírgula (,)
- Erradas: "Travessão (—)" · "Ponto final (.)"
- Explicação que já existe: A vírgula (,) separa elementos em uma enumeração.

**q29** Qual opção usa a vírgula corretamente na lista?
- Certa: Comprei pão, queijo e leite.
- Erradas: "Comprei pão queijo, e leite." · "Comprei, pão queijo e leite."
- Explicação que já existe: A vírgula separa "pão" e "queijo" antes do "e".

**q30** Na frase "Mamãe perguntou: — Você já lanchou?", o travessão mostra:
- Certa: a fala da mãe
- Erradas: "uma pergunta sem voz" · "o fim da história"
- Explicação que já existe: O travessão indica o começo da fala da personagem.

---

## ASSUNTO `rf-ef02lp10`: Sinônimos e antônimos

- **Habilidade da BNCC**: EF02LP10 — Identificar sinônimos de palavras de texto lido, determinando a diferença de sentido entre eles, e formar antônimos de palavras encontradas em texto lido pelo acréscimo do prefixo de negação in-/im-.
- **O que os cartões ensinam**: sinônimo é sentido parecido; antônimo é sentido contrário; trocar a palavra na frase para testar o sentido; ler bem se a pergunta pede o mesmo sentido ou o contrário.
- **Erros comuns neste assunto**: marcar o contrário quando a pergunta pede o mesmo sentido; marcar o mesmo sentido quando pede o contrário; escolher palavra do mesmo assunto que não tem o mesmo sentido.

### As 30 questões

**q01** Qual é o contrário (antônimo) de 'molhado'?
- Certa: seco
- Erradas: "úmido" · "gelado"
- Explicação que já existe: O contrário de estar molhado é estar seco.

**q02** Qual palavra tem o mesmo sentido de 'enorme'?
- Certa: gigante
- Erradas: "minúsculo" · "curto"
- Explicação que já existe: Gigante e enorme significam algo muito grande.

**q03** Qual palavra significa o mesmo que 'achar'?
- Certa: encontrar
- Erradas: "perder" · "esconder"
- Explicação que já existe: Achar e encontrar têm o mesmo sentido.

**q04** Qual par de palavras mostra dois sinônimos (mesmo sentido)?
- Certa: pular e saltar
- Erradas: "subir e descer" · "abrir e fechar"
- Explicação que já existe: Pular e saltar têm o mesmo significado.

**q05** Na frase 'O cachorro é muito valente.', qual palavra pode substituir 'valente' sem mudar o sentido?
- Certa: corajoso
- Erradas: "medroso" · "preguiçoso"
- Explicação que já existe: Valente e corajoso são sinônimos.

**q06** Na frase 'A menina ajudou a amiga.', qual palavra tem o mesmo sentido de 'ajudou'?
- Certa: auxiliou
- Erradas: "atrapalhou" · "deixou"
- Explicação que já existe: Auxiliar significa o mesmo que ajudar.

**q07** Na frase 'A criança estava sorridente.', qual palavra significa o mesmo que 'sorridente'?
- Certa: risonha
- Erradas: "zangada" · "sorriso"
- Explicação que já existe: Risonha significa o mesmo que sorridente.

**q08** Qual par de palavras mostra dois antônimos (sentidos contrários)?
- Certa: rir e chorar
- Erradas: "alegre e feliz" · "pular e saltar"
- Explicação que já existe: Rir e chorar têm sentidos contrários, por isso são antônimos.

**q09** Na frase 'O quarto está limpo.', qual palavra tem o mesmo sentido de 'limpo'?
- Certa: asseado
- Erradas: "bagunçado" · "sujo"
- Explicação que já existe: Asseado significa limpo, bem cuidado.

**q10** Qual é o contrário de 'acordar'?
- Certa: dormir
- Erradas: "levantar" · "pular"
- Explicação que já existe: Dormir é o contrário de acordar.

**q11** Na frase 'O bolo ficou muito saboroso.', qual palavra pode substituir 'saboroso'?
- Certa: delicioso
- Erradas: "salgado" · "queimado"
- Explicação que já existe: Saboroso e delicioso têm o mesmo sentido.

**q12** Na frase 'A tartaruga caminhava lentamente.', qual palavra significa o mesmo que 'lentamente'?
- Certa: devagar
- Erradas: "depressa" · "correndo"
- Explicação que já existe: Lentamente e devagar têm o mesmo sentido.

**q13** Na frase 'O menino ficou contente com o presente.', qual palavra tem o mesmo sentido de 'contente'?
- Certa: satisfeito
- Erradas: "triste" · "zangado"
- Explicação que já existe: Contente e satisfeito expressam alegria.

**q14** Na frase 'O cachorrinho é muito esperto.', qual palavra substitui 'esperto' sem mudar o sentido?
- Certa: sabido
- Erradas: "lento" · "preguiçoso"
- Explicação que já existe: Esperto e sabido têm significados semelhantes.

**q15** Na frase 'A princesa morava num castelo enorme.', qual palavra significa o mesmo que 'enorme'?
- Certa: imenso
- Erradas: "minúsculo" · "estreito"
- Explicação que já existe: Enorme e imenso são sinônimos.

**q16** Qual palavra tem o mesmo sentido de "feliz"?
- Certa: contente
- Erradas: "triste" · "cansado"
- Explicação que já existe: "Contente" e "feliz" significam a mesma coisa.

**q17** Qual é o contrário de "grande"?
- Certa: pequeno
- Erradas: "enorme" · "alto"
- Explicação que já existe: O contrário de "grande" é "pequeno".

**q18** Qual palavra tem o mesmo sentido de "bonito"?
- Certa: belo
- Erradas: "feio" · "triste"
- Explicação que já existe: "Belo" e "bonito" significam a mesma coisa.

**q19** Qual é o contrário de "cheio"?
- Certa: vazio
- Erradas: "pesado" · "novo"
- Explicação que já existe: O contrário de cheio é vazio.

**q20** Qual palavra significa o mesmo que 'auxiliar'?
- Certa: ajudar
- Erradas: "atrapalhar" · "impedir"
- Explicação que já existe: Auxiliar e ajudar são sinônimos.

**q21** Na frase 'O artista construiu uma escultura linda.', qual palavra substitui 'construiu'?
- Certa: ergueu
- Erradas: "quebrou" · "derrubou"
- Explicação que já existe: Construir e erguer têm o mesmo sentido.

**q22** Qual é o contrário de 'aparecer' na frase 'O sol vai aparecer atrás das nuvens.'?
- Certa: desaparecer
- Erradas: "surgir" · "brilhar"
- Explicação que já existe: O antônimo de aparecer é desaparecer.

**q23** Qual é o contrário de 'lembrar' o nome do amigo?
- Certa: esquecer
- Erradas: "recordar" · "decorar"
- Explicação que já existe: O antônimo de lembrar é esquecer.

**q24** Qual palavra é o contrário de "escasso"?
- Certa: Abundante
- Erradas: "Raro" · "Pouco"
- Explicação que já existe: "Abundante" indica grande quantidade, o contrário de "escasso".

**q25** Qual é o contrário de 'vencer' o campeonato?
- Certa: perder
- Erradas: "ganhar" · "triunfar"
- Explicação que já existe: O contrário de vencer é perder.

**q26** Qual é o contrário de 'entrada' no teatro?
- Certa: saída
- Erradas: "portão" · "chegada"
- Explicação que já existe: O antônimo de entrada é saída.

**q27** Qual é o contrário de 'ligar' a televisão?
- Certa: desligar
- Erradas: "conectar" · "acender"
- Explicação que já existe: O contrário de ligar é desligar.

**q28** Qual é o contrário de 'juntar' os brinquedos?
- Certa: espalhar
- Erradas: "reunir" · "agrupar"
- Explicação que já existe: O contrário de juntar é separar ou espalhar.

**q29** Qual é o contrário de 'aceitar' um convite?
- Certa: recusar
- Erradas: "receber" · "aprovar"
- Explicação que já existe: O contrário de aceitar é recusar.

**q30** Qual é o contrário de 'raso' na piscina?
- Certa: fundo
- Erradas: "baixo" · "plano"
- Explicação que já existe: O contrário de raso é fundo.

---

## Antes de entregar, confira
1. 2 blocos JSON válidos, um por assunto, com o `id` certo.
2. Todas as questões estão em `porques`, de `q01` a `q30`, sem pular nenhuma e sem "continua".
3. Cada questão tem todas as erradas, copiadas sem mudar nada, e a certa não aparece.
4. As contas dos porquês e dos exemplos estão corretas.
5. Nenhum exemplo dos cartões repete uma conta, um texto ou uma frase das questões.
