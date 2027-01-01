# Pacote 2 de 11 do reforço: Descobrir o que o texto não diz · Ler e entender histórias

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
  "id": "rf-ef35lp04",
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
      "Alegre": "…",
      "Sonolenta": "…"
    }
  }
}
```

- Em `porques`, use o número da questão (`q01`, `q02`…). Dentro dela, **copie cada alternativa errada exatamente como está** (com ponto, acento e maiúscula) e escreva o porquê ao lado.
- Se precisar de aspas dentro de uma frase, use aspas simples.
- Não mude perguntas, alternativas nem explicações. Se achar erro em alguma questão, faça o porquê assim mesmo e avise o professor **fora** do arquivo.
- Entregue dentro de um arquivo de texto para baixar: `resposta-reforco-2.txt`.

---

## ASSUNTO `rf-ef35lp04`: Descobrir o que o texto não diz

- **Habilidade da BNCC**: EF35LP04 — Inferir informações implícitas nos textos lidos.
- **O que os cartões ensinam**: pistas do texto + o que já sabemos = o que o texto não diz; pistas de sentimento, de tempo e de lugar; descobrir o que vai acontecer; conferir se a ideia combina com todas as pistas.
- **Erros comuns neste assunto**: inventar sem olhar as pistas; usar só uma pista e ignorar a outra; escolher o contrário do que as pistas mostram.

### As 30 questões

**q01** Ana chorou muito porque o balão estourou. Como Ana ficou?
- Certa: Triste
- Erradas: "Alegre" · "Sonolenta"
- Explicação que já existe: Quem chora porque perdeu algo está triste.

**q02** O cachorro balançava o rabo e pulava quando viu o dono. Como ele estava?
- Certa: Feliz
- Erradas: "Com medo" · "Doente"
- Explicação que já existe: Rabo balançando e pulos mostram que o cachorro está feliz.

**q03** Tito sentou à mesa e pegou o garfo e a faca. O que ele vai fazer?
- Certa: Comer
- Erradas: "Dormir" · "Pintar"
- Explicação que já existe: Garfo e faca são usados para comer.

**q04** Texto: «O sorvete de Júlia ficou esquecido na mesa, sob o sol quente. Quando ela voltou, só havia uma poça marrom.» O que aconteceu com o sorvete?
- Certa: Ele derreteu no calor.
- Erradas: "O cachorro comeu tudo." · "Ele continuou bem duro."
- Explicação que já existe: Deixar sorvete no sol quente faz com que ele derreta e vire uma poça líquida.

**q05** Texto: «Bia sentou-se na cadeira do consultório e abriu bem a boca para o doutor olhar seus dentes.» Quem está atendendo Bia?
- Certa: O dentista.
- Erradas: "O padeiro." · "Ninguém ali."
- Explicação que já existe: O profissional que examina os dentes no consultório é o dentista.

**q06** Texto: «O gatinho Félix chegou perto da tigela vazia e começou a miar olhando para a dona.» Por que o gatinho Félix estava miando?
- Certa: Porque estava com fome.
- Erradas: "Porque estava com sono." · "Porque estava com medo."
- Explicação que já existe: Miar perto da tigela vazia mostra que o gato quer comida.

**q07** Texto: «Caio pegou a bola, calçou as chuteiras e chamou os amigos para o campinho.» Do que os meninos vão brincar?
- Certa: De futebol.
- Erradas: "De pique." · "Só de pular."
- Explicação que já existe: Bola, chuteiras e campinho são pistas claras de uma partida de futebol.

**q08** Texto: «Bruna abriu a geladeira, pegou a jarra de água gelada e encheu um copo grande até a borda.» O que Bruna estava sentindo?
- Certa: Ela estava com muita sede.
- Erradas: "Ela estava com muito sono." · "Ela estava com bastante frio."
- Explicação que já existe: Encher um copo grande com água gelada mostra que ela tinha sede.

**q09** Texto: «O gatinho Mingau subiu no sofá, fechou os olhinhos e começou a ronronar bem baixinho.» O que vai acontecer com Mingau em seguida?
- Certa: Ele vai dormir.
- Erradas: "Ele vai correr." · "Ele vai comer."
- Explicação que já existe: Fechar os olhos no sofá e ronronar baixinho são sinais de que o gato está pegando no sono.

**q10** Texto: «Dona Marta pegou a vassoura e a pá e começou a juntar as folhas secas espalhadas pelo quintal.» O que Dona Marta está fazendo?
- Certa: Varrendo o quintal.
- Erradas: "Espalhando as folhas." · "Pintando o muro."
- Explicação que já existe: Usar vassoura e pá para juntar folhas secas mostra que ela está varrendo.

**q11** Texto: «Pedro assoprou as oito velinhas do bolo enquanto os amigos batiam palmas.» Quantos anos Pedro está fazendo?
- Certa: Oito anos.
- Erradas: "Sete anos." · "Todo ano."
- Explicação que já existe: Cada velinha no bolo de aniversário representa um ano de idade.

**q12** Texto: «O céu ficou escuro e começaram a cair pingos grossos no telhado. Mamãe correu para tirar as roupas do varal.» Por que mamãe tirou as roupas do varal?
- Certa: Porque começou a chover.
- Erradas: "Porque o sol estava forte." · "Porque ela lavou tudo."
- Explicação que já existe: Céu escuro e pingos grossos caindo indicam chuva, que molharia as roupas.

**q13** Texto: «Sofia abriu o pacote de ração e encheu a tigela no quintal. Logo veio um bichinho latindo e abanando o rabo.» Qual animal veio comer na tigela?
- Certa: Um cachorro.
- Erradas: "Um gatinho." · "Um passarinho."
- Explicação que já existe: O texto diz que o bichinho veio latindo e abanando o rabo, pistas de um cachorro.

**q14** Mariana colocou o casaco e o gorro para sair. Como está o tempo?
- Certa: Está frio
- Erradas: "Está calor" · "Está quente"
- Explicação que já existe: Casaco e gorro são roupas para o frio.

**q15** A vovó pegou a farinha, os ovos e o açúcar. O que ela vai fazer?
- Certa: Um bolo
- Erradas: "Uma cama" · "Um passeio"
- Explicação que já existe: Farinha, ovos e açúcar são ingredientes de bolo.

**q16** Pedro escovou os dentes e vestiu o pijama. O que ele vai fazer agora?
- Certa: Dormir
- Erradas: "Ir à escola" · "Jogar bola"
- Explicação que já existe: Quem veste pijama e escova os dentes à noite vai dormir.

**q17** Joana bocejou, esfregou os olhos e se espreguiçou. O que ela acabou de fazer?
- Certa: Acordou
- Erradas: "Comeu" · "Brincou"
- Explicação que já existe: Bocejar e se espreguiçar é o que fazemos ao acordar.

**q18** As ruas estavam molhadas e cheias de poças. O que aconteceu antes?
- Certa: Choveu
- Erradas: "Nevou" · "Fez calor"
- Explicação que já existe: Ruas molhadas e poças aparecem depois da chuva.

**q19** O sino tocou e os alunos saíram correndo da sala. O que aconteceu?
- Certa: Acabou a aula
- Erradas: "Vai amanhecer" · "Hora do jantar"
- Explicação que já existe: O sino avisa que a aula terminou e os alunos saem da sala.

**q20** João pegou o guarda-chuva antes de sair. O que provavelmente vai acontecer?
- Certa: Vai chover
- Erradas: "Vai fazer sol" · "Vai nevar"
- Explicação que já existe: João pegou o guarda-chuva, então provavelmente vai chover.

**q21** Texto: «Na aula de ciências, a turma plantou grãos de feijão em dois copinhos com algodão úmido. Um copo ficou perto da janela iluminada e o outro dentro de um armário escuro. Depois de uma semana, o feijão da janela cresceu verde e forte. O do armário ficou pálido e fraquinho.» O que o experimento mostrou sobre as plantas?
- Certa: Que elas precisam de luz para crescer bem.
- Erradas: "Que elas crescem melhor no escuro." · "Que o algodão não serve para plantar."
- Explicação que já existe: A diferença entre o feijão na janela e no armário prova que a luz do sol é essencial para a planta.

**q22** Rui pegou a pá e o balde e foi para a areia. O que ele vai fazer?
- Certa: Fazer um castelo de areia
- Erradas: "Tomar banho de mar com o pai" · "Guardar a pá e o balde em casa"
- Explicação que já existe: Pá e balde na areia servem para construir um castelo.

**q23** Texto: «A professora pediu silêncio e distribuiu as folhas viradas para baixo.» O que vai começar?
- Certa: Uma prova ou atividade.
- Erradas: "A hora do recreio." · "A aula de canto."
- Explicação que já existe: Folhas viradas para baixo em silêncio indicam início de avaliação.

**q24** Texto: «Bruno usou capacete e joelheiras antes de subir no patinete.» Com o que se preocupou?
- Certa: Com a própria segurança.
- Erradas: "Com a cor da roupa." · "Com a velocidade."
- Explicação que já existe: Equipamentos de proteção previnem machucados em quedas.

**q25** Texto: «Clara guardou o marcador entre as páginas antes de fechar o livro.» Para quê?
- Certa: Saber onde parou.
- Erradas: "Enfeitar a estante." · "Devolver à loja."
- Explicação que já existe: O marcador indica a página exata para continuar depois.

**q26** Texto: «O vento forte balançou a placa e derrubou o boné de Lucas.» Como estava o tempo?
- Certa: Ventando muito.
- Erradas: "Bem abafado." · "Seco e parado."
- Explicação que já existe: Placa balançando e boné voando mostram vento forte.

**q27** Texto: «A cozinheira provou o caldo com a colher antes de servir.» Por que ela provou?
- Certa: Conferir o tempero.
- Erradas: "Esfriar a panela." · "Limpar a colher."
- Explicação que já existe: Provar o caldo garante que o sabor e o sal estejam certos.

**q28** Texto: «A turma comemorou batendo palmas quando o teatro terminou.» O que acharam da peça?
- Certa: Gostaram muito.
- Erradas: "Acharam demorada." · "Não entenderam nada."
- Explicação que já existe: Aplaudir no fim mostra aprovação e alegria.

**q29** Texto: «Os alunos formaram roda e ouviram o colega sem interromper.» O que praticaram?
- Certa: Respeito ao outro.
- Erradas: "Corrida no pátio." · "Leitura em voz alta."
- Explicação que já existe: Ouvir sem interromper demonstra respeito na conversa.

**q30** Texto: «Enzo deu meia volta ao ver a poça funda bloqueando a calçada.» Por quê?
- Certa: Para não molhar os pés.
- Erradas: "Para pular bem alto." · "Porque esqueceu a chave."
- Explicação que já existe: Desviar da poça evita molhar os sapatos.

---

## ASSUNTO `rf-ef02lp26`: Ler e entender histórias

- **Habilidade da BNCC**: EF02LP26 — Ler e compreender, com certa autonomia, textos literários, de gêneros variados, desenvolvendo o gosto pela leitura.
- **O que os cartões ensinam**: personagem, lugar e o que aconteceu; como o personagem se sente; por que uma coisa aconteceu (causa); ler um poema curto e uma fábula e achar a mensagem.
- **Erros comuns neste assunto**: trocar personagem ou lugar; confundir a causa com o que veio depois; responder com algo que não está na história.

### As 30 questões

**q01** Texto: «O macaco Chico pulou no galho. Ele pegou uma manga bem madura.» Que fruta o macaco Chico pegou?
- Certa: Uma manga madura.
- Erradas: "Uma banana verde." · "Uma goiaba doce."
- Explicação que já existe: O texto conta que Chico pegou uma manga bem madura.

**q02** Texto: «'A lua redonda brilha no céu. Parece um pedaço de queijo no véu.'» Com o que o poema compara a lua?
- Certa: Um pedaço de queijo.
- Erradas: "Uma bola de prata." · "Um prato de leite."
- Explicação que já existe: O segundo verso diz que a lua parece um pedaço de queijo.

**q03** Texto: «Yasmin abriu a janela. Ela viu o sol brilhando forte.» Qual pista mostra que fazia calor?
- Certa: O sol brilhando forte.
- Erradas: "Ela abriu a janela." · "Estava muito frio."
- Explicação que já existe: O sol brilhando forte indica que o dia estava quente.

**q04** Texto: «O caracol Tito leva a casinha. Quando chove, ele entra lá dentro.» Quando o caracol entra na casinha?
- Certa: Quando chove.
- Erradas: "Quando faz sol." · "Quando anoitece."
- Explicação que já existe: O texto conta que ele entra na casinha quando chove.

**q05** Texto: «Cauã ganhou uma pipa amarela do seu avô.» De que cor era a pipa de Cauã?
- Certa: Era amarela.
- Erradas: "Era vermelha." · "Era azulada."
- Explicação que já existe: O texto conta logo no início que Cauã ganhou uma pipa amarela.

**q06** Texto: «O peixinho Dourado gosta de passar por dentro do castelo.» Por onde o peixinho gosta de passar?
- Certa: Por dentro do castelo.
- Erradas: "Por baixo das pedras." · "Por cima das plantas."
- Explicação que já existe: O texto diz que ele gosta de passar por dentro do castelo.

**q07** Texto: «Alice tomou sopa de legumes no jantar. Ela usou uma colher pequena.» O que Alice tomou no jantar?
- Certa: Sopa de legumes.
- Erradas: "Caldo de feijão." · "Suco de morango."
- Explicação que já existe: A primeira frase diz que Alice tomou sopa de legumes.

**q08** Texto: «Na fábula, o rato roeu a rede do leão. Assim ele ficou livre.» Como o rato libertou o leão?
- Certa: Roeu a rede.
- Erradas: "Cortou a corda." · "Abriu a jaula."
- Explicação que já existe: O texto conta que o rato roeu a rede com seus dentes.

**q09** Texto: «'O sapinho na lagoa canta alegre sem parar. Faz coachar bem baixinho.'» Onde está o sapinho do poema?
- Certa: Na lagoa.
- Erradas: "No jardim." · "No telhado."
- Explicação que já existe: O primeiro verso diz que o sapinho está na lagoa.

**q10** Texto: «Rex ouviu o barulho do portão abrindo e correu até a entrada.» Por que Rex correu até a entrada?
- Certa: Porque ouviu o portão abrir.
- Erradas: "Porque queria sair na rua." · "Porque viu um gato passar."
- Explicação que já existe: O texto explica que Rex ouviu o barulho do portão abrindo.

**q11** Texto: «O patinho Feio nadava sozinho no lago porque os outros patos riam dele. Na primavera virou cisne.» Como o patinho se sentia no começo da história?
- Certa: Triste e sozinho no lago.
- Erradas: "Alegre com muitos amigos." · "Bravo com os peixinhos."
- Explicação que já existe: Ele nadava sozinho porque os outros riam dele.

**q12** Texto: «No poema: 'O relógio na parede faz tique-taque sem parar. Avisa quando é hora de acordar e estudar.'» Para que serve o relógio no poema?
- Certa: Avisar a hora de acordar.
- Erradas: "Tocar música para dançar." · "Mostrar o tempo de chuva."
- Explicação que já existe: O poema diz que o relógio avisa quando é hora de acordar e estudar.

**q13** Texto: «Pedro colocou o casaco de lã, pegou as luvas e fechou a janela. O vento soprava forte lá fora.» Qual pista do texto mostra que fazia frio?
- Certa: Ele vestiu casaco e luvas.
- Erradas: "Ele fechou a porta da sala." · "Ele saiu para brincar fora."
- Explicação que já existe: Vestir casaco de lã e luvas indica que estava frio.

**q14** Texto: «Ana misturou farinha, ovos e leite na tigela. Depois, colocou a massa no forno quente.» O que Ana estava preparando na cozinha?
- Certa: Um bolo ou massa assada.
- Erradas: "Uma salada de frutas." · "Um suco gelado de uva."
- Explicação que já existe: Misturar farinha, ovos e leite e levar ao forno mostra que ela fazia um bolo.

**q15** Texto: «O gatinho Mingau olhou para o prato vazio e miou alto perto da dona. Ela abriu o pacote de ração.» Por que o gatinho miou perto da dona?
- Certa: Porque estava com fome.
- Erradas: "Porque queria tomar banho." · "Porque estava com sono."
- Explicação que já existe: O prato vazio e a dona abrindo a ração mostram que Mingau tinha fome.

**q16** Texto: «Lucas separou o caderno de desenho, a borracha e os lápis de cor. Guardou tudo dentro da mochila.» Para onde Lucas estava se arrumando para ir?
- Certa: Para a escola.
- Erradas: "Para a piscina." · "Para o parquinho."
- Explicação que já existe: Guardar caderno, borracha e lápis na mochila mostra que ele ia à escola.

**q17** Texto: «O sapo pulou no lago e assustou os peixes.» Quem se assustou?
- Certa: Os peixes
- Erradas: "Os patos" · "As rãs"
- Explicação que já existe: O texto diz que o sapo assustou os peixes.

**q18** Texto: «A cigarra cantou o verão todo enquanto a formiga carregava folhas. No inverno, a formiga tinha comida.» Por que a formiga tinha comida no inverno?
- Certa: Porque trabalhou no verão.
- Erradas: "Porque cantou o dia todo." · "Porque ganhou da cigarra."
- Explicação que já existe: A formiga carregou folhas durante o verão inteiro para guardar comida.

**q19** Texto: «No poema: 'Pula, pula, pipoquinha, dentro da panela quente. Vai estourando branquinha para alegrar toda a gente.'» Onde a pipoca estoura segundo o poema?
- Certa: Dentro da panela quente.
- Erradas: "Em cima da mesa fria." · "Dentro do pacote azul."
- Explicação que já existe: O poema diz que a pipoca pula dentro da panela quente.

**q20** Texto: «Mariana regou a sementinha todos os dias e deixou o vaso no sol. Logo nasceu uma folhinha verde.» O que ajudou a sementinha a crescer?
- Certa: Água e luz do sol.
- Erradas: "Sombra e vento frio." · "Areia seca no escuro."
- Explicação que já existe: Mariana regou todos os dias e deixou o vaso no sol.

**q21** Texto: «O cão viu seu reflexo na água e quis pegar o outro osso, maior. Ao latir, deixou o seu cair no rio.» Por que o cão ficou sem nenhum osso?
- Certa: Por querer pegar o que não era seu.
- Erradas: "Porque outro cão roubou o osso." · "Porque o osso derreteu na água."
- Explicação que já existe: A ganância fez o cão abrir a boca para o reflexo e perder o próprio osso.

**q22** Texto: «Lúcia separou as garrafas plásticas e as caixas de papelão em lixeiras diferentes na escola.» Para que serve separar esses materiais?
- Certa: Para ajudar na reciclagem do lixo.
- Erradas: "Para deixar as lixeiras mais cheias." · "Para guardar brinquedos velhos."
- Explicação que já existe: Separar plástico e papelão facilita a reciclagem e cuida do ambiente.

**q23** Texto: «O barco enfrentou ondas altas, mas o marinheiro segurou o leme olhando o farol até chegar ao porto.» Qual foi o papel do farol na história?
- Certa: Guiar o barco até o porto seguro.
- Erradas: "Acalmar as ondas altas do mar." · "Avisar os peixes sobre o barco."
- Explicação que já existe: A luz do farol orienta os marinheiros para encontrarem o porto.

**q24** Texto: «No poema: 'Quando erro uma conta, não fico zangado. Apago com calma e tento de novo ao lado.'» Como a criança do poema reage ao errar?
- Certa: Mantém a calma e tenta outra vez.
- Erradas: "Rasga a folha e desiste da tarefa." · "Fica brava com o caderno."
- Explicação que já existe: O poema mostra paciência para apagar e tentar novamente.

**q25** Texto: «Pedro viu a avó procurando a chave por toda a sala. Lembrou que ela tinha deixado em cima da mesa da cozinha e foi buscar.» Como Pedro ajudou a avó?
- Certa: Lembrou onde a chave estava e buscou.
- Erradas: "Comprou uma chave nova na rua." · "Procurou apenas no quarto dela."
- Explicação que já existe: Pedro recordou o lugar exato na cozinha e trouxe a chave.

**q26** Texto: «O vento norte e o sol apostaram quem tiraria o casaco de um viajante. O vento soprou forte e o homem se agasalhou mais. O sol brilhou suave e o homem tirou o casaco.» Como o sol venceu a aposta contra o vento?
- Certa: Aquecendo o viajante com suavidade.
- Erradas: "Soprando mais forte que o vento." · "Fazendo chover sobre o viajante."
- Explicação que já existe: O calor suave do sol fez o viajante sentir calor e tirar o casaco.

**q27** Texto: «'O lápis desliza no papel branco e cria estrelas, casas e dragões. Basta fechar os olhos para inventar canções.'» O que o poema valoriza na criança?
- Certa: A criatividade e a imaginação.
- Erradas: "Apenas saber copiar desenhos." · "Guardar os lápis na caixa."
- Explicação que já existe: Criar estrelas e dragões no papel mostra o poder da imaginação.

**q28** Texto: «Davi encontrou um relógio perdido no pátio da escola. Levou imediatamente para a diretoria para acharem o dono.» Qual qualidade Davi demonstrou?
- Certa: Honestidade e respeito pelos outros.
- Erradas: "Vontade de ficar com o relógio." · "Pressa para ir embora da escola."
- Explicação que já existe: Entregar um objeto achado na diretoria mostra honestidade.

**q29** Texto: «O machado do lenhador caiu no rio. Ele recusou o machado de ouro do duende, que premiou sua honestidade.» Por que o duende premiou o lenhador?
- Certa: Porque ele falou a verdade sobre o machado.
- Erradas: "Porque ele mergulhou fundo no rio." · "Porque ele pediu um machado de ouro."
- Explicação que já existe: O lenhador recusou o machado de ouro por não ser seu, mostrando honestidade.

**q30** Texto: «No poema: 'As palavras são sementes que plantamos ao falar. Palavras doces trazem flores para quem vai escutar.'» O que o poema compara às sementes?
- Certa: As palavras que dizemos.
- Erradas: "As flores do jardim." · "Os livros da estante."
- Explicação que já existe: O primeiro verso diz que as palavras são sementes plantadas ao falar.

---

## Antes de entregar, confira
1. 2 blocos JSON válidos, um por assunto, com o `id` certo.
2. Todas as questões estão em `porques`, de `q01` a `q30`, sem pular nenhuma e sem "continua".
3. Cada questão tem todas as erradas, copiadas sem mudar nada, e a certa não aparece.
4. As contas dos porquês e dos exemplos estão corretas.
5. Nenhum exemplo dos cartões repete uma conta, um texto ou uma frase das questões.
