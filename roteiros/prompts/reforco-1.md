# Pacote 1 de 11 do reforço: Achar a informação no texto · Ideia principal do texto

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
  "id": "rf-ef15lp03",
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
      "Na cama": "…",
      "No chão": "…"
    }
  }
}
```

- Em `porques`, use o número da questão (`q01`, `q02`…). Dentro dela, **copie cada alternativa errada exatamente como está** (com ponto, acento e maiúscula) e escreva o porquê ao lado.
- Se precisar de aspas dentro de uma frase, use aspas simples.
- Não mude perguntas, alternativas nem explicações. Se achar erro em alguma questão, faça o porquê assim mesmo e avise o professor **fora** do arquivo.
- Entregue dentro de um arquivo de texto para baixar: `resposta-reforco-1.txt`.

---

## ASSUNTO `rf-ef15lp03`: Achar a informação no texto

- **Habilidade da BNCC**: EF15LP03 — Localizar informações explícitas em textos.
- **O que os cartões ensinam**: voltar ao texto e procurar a parte que responde; palavras que guiam a busca (quem, onde, quando, o quê); responder duas perguntas de uma vez; conferir se a resposta está mesmo escrita no texto.
- **Erros comuns neste assunto**: responder pelo que acha, sem voltar ao texto; trocar uma informação por outra que também aparece; acertar só metade de uma pergunta dupla.

### As 30 questões

**q01** Texto: «O gato preto dormia no sofá azul.» Onde o gato dormia?
- Certa: No sofá
- Erradas: "Na cama" · "No chão"
- Explicação que já existe: O texto diz que o gato dormia no sofá azul.

**q02** Texto: «Na sexta-feira, Rita foi ao parque com a mãe.» Com quem Rita foi ao parque?
- Certa: Com a mãe
- Erradas: "Com o pai" · "Com a avó"
- Explicação que já existe: O texto diz que Rita foi com a mãe.

**q03** Texto: «Pedro acordou cedo e tomou café com leite.» O que Pedro tomou?
- Certa: Café com leite
- Erradas: "Suco de laranja" · "Pão com manteiga"
- Explicação que já existe: O texto diz que Pedro tomou café com leite.

**q04** Texto: «Marina perdeu a borracha. O colega Davi achou perto da lixeira.» Quem encontrou a borracha de Marina?
- Certa: O colega Davi.
- Erradas: "A própria Marina." · "A professora Rita."
- Explicação que já existe: A última frase conta que o colega Davi achou a borracha perto da lixeira.

**q05** Texto: «No sábado, papai levou Lucas para cortar o cabelo no salão da esquina.» Quando Lucas cortou o cabelo?
- Certa: No sábado.
- Erradas: "No domingo." · "Na segunda."
- Explicação que já existe: Logo no início o texto informa que foi no sábado.

**q06** Texto: «Ensaiaram na sala de aula. Na sexta, cantaram no pátio para os pais.» Onde cantaram para os pais?
- Certa: No pátio da escola.
- Erradas: "Na sala de aula." · "Na rua da escola."
- Explicação que já existe: Os ensaios foram na sala, mas a apresentação para os pais aconteceu no pátio.

**q07** Texto: «O cachorro Totó enterrou o osso de borracha perto da roseira no quintal.» Onde Totó enterrou o osso?
- Certa: Perto da roseira no quintal.
- Erradas: "Debaixo da mesa da sala." · "Longe da roseira do jardim."
- Explicação que já existe: O texto diz que o osso ficou enterrado perto da roseira no quintal.

**q08** Texto: «No sábado à noite, papai levou o filho Tiago ao circo.» Quem foi ao circo no sábado à noite?
- Certa: Papai e Tiago.
- Erradas: "Apenas o papai." · "Tiago e a mamãe."
- Explicação que já existe: O texto conta que papai levou o filho Tiago para assistir ao circo no sábado.

**q09** Texto: «Ontem à tarde, Mateus montou um quebra-cabeça na sala.» Quando Mateus montou o quebra-cabeça?
- Certa: Ontem à tarde.
- Erradas: "Hoje bem cedinho." · "Na semana passada."
- Explicação que já existe: O texto diz que Mateus montou o quebra-cabeça ontem à tarde.

**q10** Texto: «No recreio, Júlia e Bia comeram maçã. As duas sentaram no banco do pátio.» Onde Júlia e Bia sentaram?
- Certa: No banco do pátio.
- Erradas: "Na cadeira da sala." · "Na grama do campo."
- Explicação que já existe: A segunda frase diz que as duas sentaram no banco do pátio.

**q11** Texto: «Na roda, eles inventaram um jogo de adivinhação e cada um esperava a sua vez de falar sem tumulto.» Que pista mostra boa convivência na brincadeira?
- Certa: Cada um esperava a sua vez de falar sem tumulto.
- Erradas: "Ninguém deixava os outros falarem." · "Eles brigaram por causa das charadas."
- Explicação que já existe: Esperar a vez sem tumulto é uma pista clara de organização e respeito mútuo.

**q12** Texto: «Cauê escreveu uma carta caprichada para o primo, em vez de mandar uma mensagem apressada.» Qual pista mostra o capricho de Cauê ao escrever?
- Certa: Escreveu uma carta caprichada, sem pressa.
- Erradas: "Mandou só uma mensagem apressada para o primo." · "Escreveu uma carta para a professora da escola."
- Explicação que já existe: O contraste entre 'carta caprichada' e 'mensagem apressada' mostra o esmero de Cauê.

**q13** Texto: «A professora pediu que respirassem fundo e falassem devagar. Repetiram duas vezes e o ritmo melhorou.» O que aconteceu depois da orientação?
- Certa: O ritmo melhorou depois de repetirem duas vezes.
- Erradas: "A peça foi cancelada pela direção." · "Ninguém conseguiu falar uma palavra."
- Explicação que já existe: O texto afirma que, depois de repetirem duas vezes, o ritmo melhorou.

**q14** Texto: «No ensaio de teatro, alguns alunos ficavam nervosos, falavam rápido demais e erravam falas.» Qual pista mostra uma dificuldade no começo do ensaio?
- Certa: Ficar nervosos, falar rápido demais e errar falas.
- Erradas: "Saber todas as falas de cor sem precisar ensaiar." · "Falar devagar demais e dormir em cena."
- Explicação que já existe: A pista está na descrição do nervosismo, da fala apressada e dos erros nas falas.

**q15** Texto: «Pedro lavou bem as laranjas, espremeu, coou o suco e provou um pouquinho.» Qual pista mostra o cuidado de Pedro com o suco?
- Certa: Lavou bem as laranjas e coou o suco.
- Erradas: "Espremeu as laranjas sem lavar e sem coar." · "Provou o suco antes de espremer as laranjas."
- Explicação que já existe: Lavar as frutas e coar os bagaços são pistas de preparo caprichoso.

**q16** Texto: «Lorena separou os livros por assunto: histórias de um lado, ciências e jogos do outro.» Qual pista mostra como ela dividiu o acervo?
- Certa: Por assunto: histórias num lado, ciências e jogos no outro.
- Erradas: "Pelo tamanho: livros grandes de um lado, pequenos do outro." · "Por cor da capa: livros azuis de um lado, vermelhos do outro."
- Explicação que já existe: O texto detalha exatamente essa separação por assunto nas prateleiras.

**q17** Texto: «No recreio de quinta-feira, Laura dividiu seu pacote de biscoitos integrais com a amiga Camila. As duas sentaram no banco debaixo da mangueira do pátio. Depois, beberam água no bebedouro.» O que Laura dividiu e onde as duas amigas sentaram?
- Certa: Biscoitos; no banco sob a mangueira.
- Erradas: "Um sanduíche; na escada da biblioteca." · "Biscoitos; na mesa do refeitório."
- Explicação que já existe: Laura dividiu biscoitos integrais e elas sentaram no banco debaixo da mangueira.

**q18** Texto: «Com uma vara comprida e sem pressa, eles soltaram a pipa sem estragar nada.» Que pistas indicam que a retirada da pipa foi bem-sucedida?
- Certa: Soltaram a pipa com uma vara, sem estragar nada.
- Erradas: "Puxaram a linha com força e rasgaram o papel." · "Subiram na árvore para pegar a pipa."
- Explicação que já existe: A frase destaca o uso da vara, a calma ('sem pressa') e a preservação da pipa.

**q19** Texto: «Na estante cheia de Lorena, os livros ficavam empilhados. Ao procurar um, ela demorava.» Qual pista mostra o problema antes da organização?
- Certa: Os livros ficavam empilhados e ela demorava a procurar.
- Erradas: "A estante estava vazia e os livros ficavam na caixa." · "Lorena tinha livros demais e queria dar todos embora."
- Explicação que já existe: O texto aponta o empilhamento e a demora ao procurar os livros.

**q20** Texto: «Ontem à tarde, Mariana encontrou um gatinho cinza escondido atrás dos vasos da varanda. Ela deu leite morno em um pires azul e colocou uma almofada macia para ele. O gatinho dormiu logo depois.» Onde o gatinho estava escondido e o que ele bebeu?
- Certa: Atrás dos vasos da varanda; leite morno.
- Erradas: "Debaixo da mesa da sala; água gelada." · "Atrás dos vasos da varanda; água gelada."
- Explicação que já existe: O gatinho estava atrás dos vasos da varanda e bebeu leite morno num pires azul.

**q21** Texto: «Bia esqueceu seu guarda-chuva amarelo na casa da tia Clara no domingo. Na segunda-feira choveu forte, então Bia foi para a escola usando uma capa azul da mãe. Na quarta-feira, tia Clara trouxe o guarda-chuva amarelo de volta.» O que Bia usou na segunda-feira e quando recuperou o guarda-chuva?
- Certa: Uma capa azul; na quarta-feira.
- Erradas: "O guarda-chuva; na segunda-feira." · "Uma capa azul; no domingo."
- Explicação que já existe: Na segunda-feira ela usou a capa azul da mãe e recuperou seu guarda-chuva na quarta-feira.

**q22** Texto: «No mercado municipal, a barraca de frutas do Seu Manuel abre às seis da manhã. Ele organiza maçãs vermelhas na frente, bananas no meio e abacaxis no fundo. Dona Lúcia sempre chega às sete horas para comprar bananas maduras.» Onde ficam as bananas na barraca e que horas Dona Lúcia chega?
- Certa: No meio da barraca; às sete horas.
- Erradas: "Na frente da barraca; às seis horas." · "No meio da barraca; às seis horas."
- Explicação que já existe: As bananas ficam no meio da barraca e Dona Lúcia chega às sete horas.

**q23** Texto: «Vovô guardou suas ferramentas velhas em um baú de madeira na garagem. No sábado, Lucas ajudou a limpar as chaves de fenda e os martelos com um pano seco. Em agradecimento, Vovô ensinou Lucas a fazer um carrinho de rolimã.» Onde ficava o baú e o que Vovô ensinou Lucas a fazer?
- Certa: Na garagem; um carrinho de rolimã.
- Erradas: "No quintal; uma pipa colorida." · "Na garagem; uma pipa colorida."
- Explicação que já existe: O baú ficava na garagem e Vovô ensinou Lucas a fazer um carrinho de rolimã.

**q24** Texto: «Durante a semana do meio ambiente, os alunos plantaram vinte mudas de árvores ao redor da praça do bairro. O jardineiro Seu Antônio ajudou a cavar os buracos na terra. Cada turma ficou responsável por regar cinco mudas todas as manhãs.» Quem ajudou a cavar os buracos e quantas mudas cada turma regava?
- Certa: Seu Antônio; cinco mudas por turma.
- Erradas: "Os alunos; vinte mudas por turma." · "Seu Antônio; vinte mudas por turma."
- Explicação que já existe: Seu Antônio ajudou a cavar e cada turma regava cinco mudas todas as manhãs.

**q25** Texto: «No sábado, Tiago e seu pai foram até a oficina consertar o pneu da bicicleta. O mecânico mergulhou a câmara de ar em uma bacia com água para achar o furo. Depois de colar um remendo redondo, encheu o pneu novamente.» Como o mecânico achou o furo e onde eles foram?
- Certa: Numa bacia com água; até a oficina.
- Erradas: "Olhando com uma lupa; foram à loja." · "Numa bacia com água; ficaram em casa."
- Explicação que já existe: Eles foram à oficina e o mecânico mergulhou a câmara numa bacia com água.

**q26** Texto: «Mamãe comprou um aquário retangular no sábado. No domingo, ela lavou as pedrinhas coloridas, colocou plantas artificiais e encheu com água tratada. Só na terça-feira ela trouxe dois peixinhos laranjas da loja para morar no aquário.» Quando os peixinhos foram colocados no aquário e qual era a cor deles?
- Certa: Na terça-feira; eram peixinhos laranjas.
- Erradas: "No sábado; eram peixinhos dourados." · "Na terça-feira; eram peixinhos azuis."
- Explicação que já existe: Ela trouxe dois peixinhos laranjas da loja na terça-feira.

**q27** Texto: «Na aula de arte, os alunos fizeram máscaras de animais usando pratos de papelão e tinta guache. Lucas fez uma máscara de leão com juba de lã amarela. No final da aula, penduraram todas as máscaras no varal do corredor.» De que animal era a máscara de Lucas e onde penduraram?
- Certa: De leão; no varal do corredor.
- Erradas: "De tigre; na parede da sala." · "De leão; na parede da sala."
- Explicação que já existe: Lucas fez uma máscara de leão e penduraram todas no varal do corredor.

**q28** Texto: «Na festa de encerramento do ano, cada turma apresentou uma dança no pátio coberto. O 2º ano dançou ciranda com fitas coloridas, e o 3º ano apresentou uma dança folclórica com chapéus de palha. No final, todos lancharam salgados e suco de uva.» O que o 3º ano apresentou e o que todos beberam no final?
- Certa: Uma dança folclórica; suco de uva.
- Erradas: "Uma ciranda com fitas; refrigerante." · "Uma dança folclórica; refrigerante."
- Explicação que já existe: O 3º ano apresentou uma dança folclórica e todos beberam suco de uva.

**q29** Texto: «Vovó Nina costura colchas de retalhos na máquina antiga da sala. Na terça-feira, ela juntou quadrados de tecido azul, verde e florido para fazer uma manta. No domingo, deu a colcha pronta de presente para a neta Sofia.» Onde fica a máquina de costura e quem ganhou a colcha?
- Certa: Na sala; a neta Sofia.
- Erradas: "No quarto; a filha Clara." · "Na sala; a filha Clara."
- Explicação que já existe: A máquina fica na sala e Vovó Nina deu a colcha para a neta Sofia.

**q30** Texto: «Na quinta-feira, a professora Ana pediu que os alunos trouxessem objetos antigos para uma exposição na sala. Camila levou um telefone de disco preto do seu avô, e Pedro trouxe uma moeda de mil novecentos e oitenta. A exposição aconteceu na sexta-feira.» O que Camila levou e de quem era o objeto?
- Certa: Um telefone de disco, do seu avô.
- Erradas: "Uma moeda antiga, do seu pai." · "Um telefone de disco, do seu pai."
- Explicação que já existe: Camila levou um telefone de disco preto que pertencia ao seu avô.

---

## ASSUNTO `rf-ef35lp03`: Ideia principal do texto

- **Habilidade da BNCC**: EF35LP03 — Identificar a ideia central do texto, demonstrando compreensão global.
- **O que os cartões ensinam**: assunto é aquilo de que o texto fala do começo ao fim; diferença entre ideia principal e detalhe; juntar as frases e resumir em poucas palavras; conferir se a resposta serve para o texto inteiro.
- **Erros comuns neste assunto**: escolher um detalhe (um objeto, uma cor, um lugar); escolher algo que não aparece no texto; olhar só a primeira ou a última frase.

### As 30 questões

**q01** Texto: «Mari toca chocalho com o bebê. Mari canta e sorri para ele.» Do que o texto fala?
- Certa: De Mari brincando com o bebê.
- Erradas: "Do chocalho da caixa azul." · "De Mari brigando com o bebê."
- Explicação que já existe: O texto mostra Mari cantando, brincando e sorrindo com o bebê. Não há briga no texto.

**q02** Texto: «Rafa lava as mãos antes do lanche. Rafa seca na toalha.» Do que o texto fala?
- Certa: De Rafa lavando as mãos.
- Erradas: "Da toalha molhada." · "De Rafa sujando as mãos."
- Explicação que já existe: O texto conta passo a passo Rafa lavando as mãos. Ele limpa as mãos, não suja.

**q03** Texto: «Lucas rega as plantas do quintal. Lucas usa o regador azul. Cuida das flores.» Do que o texto fala?
- Certa: De Lucas cuidando de plantas.
- Erradas: "Do regador azul do Lucas." · "Do quintal sem flores."
- Explicação que já existe: O texto fala sobre Lucas regando e cuidando das plantas. Há flores no quintal, então não está sem flores.

**q04** Texto: «Sofia lê livros antes de dormir. Sofia guarda os livros na estante.» Do que o texto fala?
- Certa: De Sofia lendo livros.
- Erradas: "Da estante do quarto." · "De Sofia jogando bola."
- Explicação que já existe: O foco do texto é Sofia lendo livros e cuidando deles. Jogar bola não aparece no texto.

**q05** Texto: «Caio arruma a mochila para a aula. Caio põe o caderno e o estojo.» Do que o texto fala?
- Certa: De Caio arrumando a mochila.
- Erradas: "Do estojo quebrado no chão." · "De Caio faltando à aula."
- Explicação que já existe: Todas as frases mostram Caio arrumando a mochila para ir à aula. Não há falta à aula no texto.

**q06** Texto: «Duda monta blocos no tapete. Duda faz torres e mostra ao irmão.» Do que o texto fala?
- Certa: De Duda brincando de montar.
- Erradas: "Do tapete colorido da sala." · "Do irmão mais velho da Duda."
- Explicação que já existe: O texto mostra Duda montando torres com blocos. O tapete é só o lugar onde ela brinca.

**q07** Texto: «Vovó faz bolo de banana na cozinha. Vovó amassa as bananas.» Do que o texto fala?
- Certa: Da vovó fazendo bolo.
- Erradas: "Da cozinha da casa." · "Do bolo de chocolate."
- Explicação que já existe: O texto mostra a vovó preparando um bolo de banana. O bolo é de banana, não de chocolate.

**q08** Texto: «Pedro anda de bicicleta na praça. Pedro toca a campainha. Pedro pedala devagar.» Do que o texto fala?
- Certa: De Pedro andando de bike.
- Erradas: "Da praça cheia de gente." · "De Pedro dormindo cedo."
- Explicação que já existe: O texto mostra Pedro andando de bicicleta na praça. Ele não está dormindo no texto.

**q09** Texto: «Bia pinta desenhos coloridos. Bia usa lápis de cor. Bia guarda na pasta.» Do que o texto fala?
- Certa: Dos desenhos da Bia.
- Erradas: "Da pasta da escola." · "Da roupa da Bia."
- Explicação que já existe: O assunto do texto são os desenhos que Bia pinta e guarda. A roupa dela não aparece no texto.

**q10** Texto: «Tico é um cachorro alegre. Tico corre no quintal. Tico abana o rabo para Leo.» Do que o texto fala?
- Certa: Do cachorro Tico.
- Erradas: "Do quintal da casa." · "Do lanche do Leo."
- Explicação que já existe: O texto fala o tempo todo do cachorro Tico e do que ele faz. O quintal e o lanche não são o assunto principal.

**q11** Texto: «Os golfinhos são animais marinhos muito inteligentes. Eles vivem em grupos e se comunicam por meio de assobios. Esses mamíferos também gostam de saltar fora da água.» Qual é o assunto principal do texto?
- Certa: Como são os golfinhos.
- Erradas: "O som dos assobios no mar." · "A vida dos tubarões brancos."
- Explicação que já existe: O texto descreve características dos golfinhos; os assobios são apenas um detalhe.

**q12** Texto: «A biblioteca da escola foi reformada neste mês. As paredes ganharam tinta azul. As prateleiras ficaram baixas.» Qual é o assunto principal do texto?
- Certa: A reforma da biblioteca da escola.
- Erradas: "A cor azul clara das paredes." · "A compra de cadernos novos."
- Explicação que já existe: O texto todo fala sobre a reforma da biblioteca; a cor da parede é só um detalhe.

**q13** Texto: «Brincar de pular corda é divertido. Duas pessoas batem a corda e outra salta no meio. Cantar músicas ajuda a manter o ritmo.» Do que o texto fala?
- Certa: Da brincadeira de pular corda.
- Erradas: "De músicas antigas de roda." · "De corridas na quadra da escola."
- Explicação que já existe: O assunto central é a brincadeira de pular corda; cantar é apenas um detalhe.

**q14** Texto: «Vovô pegou uma lupa e abriu um álbum antigo. Mostrou selos de vários países aos netos, que adoraram os desenhos.» Sobre o que o texto trata?
- Certa: Vovô mostrando sua coleção de selos aos netos.
- Erradas: "Vovô escrevendo cartas para amigos distantes." · "Os netos desenhando mapas no caderno."
- Explicação que já existe: Com a lupa e o álbum, o avô apresentou os selos de vários países às crianças.

**q15** Texto: «Nina colocou terra adubada em três garrafas cortadas. Depois plantou mudinhas de hortelã, manjericão e cebolinha. Pendurou tudo na parede da varanda onde bate sol.» Qual é a ideia principal do texto?
- Certa: Nina montando uma pequena horta na varanda.
- Erradas: "Nina colhendo frutas no quintal da avó." · "Nina limpando as garrafas para reciclar."
- Explicação que já existe: Ao plantar temperos em garrafas na varanda, Nina criou uma pequena horta.

**q16** Texto: «Lia limpou a estante e foi arrumando o quarto: organizou os brinquedos e varreu o chão.» Do que trata o texto?
- Certa: De Lia limpando e arrumando o próprio quarto.
- Erradas: "De Lia decorando a sala para uma festa." · "De Lia procurando um livro perdido na estante."
- Explicação que já existe: Limpar a poeira, guardar brinquedos e varrer mostram Lia arrumando seu quarto.

**q17** Texto: «A gata Lili subiu na poltrona. Amassou a almofada com as patinhas, se enrolou e começou a ronronar de olhos fechados.» Do que fala esse texto?
- Certa: Da gata Lili se ajeitando para dormir na poltrona.
- Erradas: "Da gata Lili brincando com um novelo de lã." · "Da gata Lili pedindo comida na cozinha."
- Explicação que já existe: Amassar a almofada, enrolar-se e fechar os olhos mostram que Lili foi dormir.

**q18** Texto: «A turma ensaiou uma música com flautas e chocalhos durante semanas. No dia da apresentação, os pais encheram o auditório. Ao final, todos aplaudiram de pé os pequenos músicos.» Qual é a ideia principal do texto?
- Certa: O sucesso da apresentação musical dos alunos.
- Erradas: "A compra de novos instrumentos para a escola." · "Uma aula silenciosa de leitura na biblioteca."
- Explicação que já existe: Os ensaios e os aplausos dos pais mostram o sucesso da apresentação musical da turma.

**q19** Texto: «No recreio, a turma formou duas filas no pátio. Cada criança tentava acertar a bola dentro do cesto colorido. Quando alguém marcava ponto, todos batiam palmas.» Qual é o tema principal do texto?
- Certa: Uma brincadeira de acertar a bola no cesto.
- Erradas: "Uma aula de pintura na sala de artes." · "Uma corrida de bicicleta na praça."
- Explicação que já existe: O texto descreve as crianças jogando e comemorando pontos ao acertar a bola no cesto.

**q20** Texto: «No domingo de manhã, Lucas pegou sua vara de pescar e um balde. Ele foi com o tio até a beira do rio. Os dois ficaram em silêncio esperando os peixes morderem a isca.» Qual é a ideia principal desse texto?
- Certa: Lucas foi pescar no rio com o tio.
- Erradas: "Lucas limpou o balde no quintal." · "O tio comprou peixes na feira."
- Explicação que já existe: O texto junta a saída com vara e balde e a ida ao rio para mostrar que foram pescar.

**q21** Texto: «Mariana olhou pela janela e viu as ruas molhadas. Calçou suas galochas amarelas e vestiu a capa impermeável. Pegou a mochila e saiu pulando as poças da calçada. Mesmo sem sol, ela sorria no caminho da escola.» O que podemos entender sobre o dia de Mariana?
- Certa: Ela foi feliz para a escola mesmo em dia chuvoso.
- Erradas: "Ela voltou para casa porque esqueceu o guarda-chuva." · "Ela ficou triste por causa das poças na calçada."
- Explicação que já existe: As ruas molhadas, galochas e capa mostram chuva, e o sorriso mostra que ela estava contente.

**q22** Texto: «O estádio estava lotado e a torcida cantava sem parar. Faltava apenas um minuto para o apito final e o placar marcava empate. O atacante chutou forte no canto e a bola entrou. Todos pularam abraçados nas arquibancadas.» Qual é a ideia principal dessa cena?
- Certa: A comemoração de um gol decisivo no fim do jogo.
- Erradas: "O treino silencioso dos jogadores antes da partida." · "A tristeza da torcida com a derrota do time."
- Explicação que já existe: O gol marcado faltando um minuto desempatou o jogo e fez a torcida vibrar.

**q23** Texto: «Téo passou a semana inteira estudando as tabuadas com fichas coloridas. No dia da atividade, leu cada questão com calma e conferiu suas contas. Quando recebeu a folha corrigida, viu uma estrela dourada no topo. Ele correu para mostrar ao pai.» O que o texto mostra principalmente?
- Certa: O esforço de Téo nos estudos trouxe um bom resultado.
- Erradas: "Téo achou a prova difícil e não conseguiu terminar." · "O pai ajudou Téo a fazer as contas durante a aula."
- Explicação que já existe: Estudar a semana toda e ganhar uma estrela dourada indicam que Téo foi muito bem na atividade.

**q24** Texto: «Na cozinha, havia farinha espalhada na mesa e cascas de ovos perto da pia. O cheiro doce de chocolate saía do forno quentinho. Bia escondia um pacote embrulhado atrás das costas enquanto a mãe entrava. Na mesa estava escrito 'Parabéns, mamãe!' em um cartão.» Qual é a ideia principal do texto?
- Certa: Bia preparou uma surpresa de aniversário para a mãe.
- Erradas: "Bia sujou a cozinha e ficou de castigo sem sobremesa." · "A mãe estava ensinando Bia a limpar o fogão."
- Explicação que já existe: O bolo assando, o presente escondido e o cartão de parabéns revelam uma festa surpresa para a mãe.

**q25** Texto: «As folhas das árvores começaram a ficar amareladas e a cair pelo jardim. O vento soprava mais fresco no fim da tarde. As crianças tiraram os casacos leves do armário para brincar na praça. O calor forte dos últimos meses tinha ido embora.» Do que o texto fala principalmente?
- Certa: Da chegada do outono e do clima mais fresco.
- Erradas: "De um dia muito quente de verão na praia." · "De uma tempestade que derrubou todas as árvores."
- Explicação que já existe: Folhas caindo, vento fresco e fim do calor descrevem a chegada do outono.

**q26** Texto: «Rafa viu um filhote de passarinho caído perto do arbusto. O bichinho piava baixinho e ainda não sabia voar. Com muito cuidado, Rafa pegou uma escada com o pai e devolveu o filhote ao ninho. A mãe passarinho logo pousou ao lado dele.» Qual é a ideia principal dessa história?
- Certa: Rafa e o pai salvaram um filhote de passarinho.
- Erradas: "Rafa levou um passarinho para criar na gaiola." · "O passarinho machucou a asa ao bater na janela."
- Explicação que já existe: Eles ajudaram o filhote indefeso a voltar em segurança para o ninho junto da mãe.

**q27** Texto: «Toda manhã, Dona Rosa coloca alpiste na janela e água limpa na vasilha. No começo, os bem-te-vis ficavam longe, desconfiados. Hoje eles pousam bem pertinho e cantam enquanto ela toma café. A visita das aves alegra o dia da idosa.» O que o texto transmite como ideia principal?
- Certa: A amizade criada entre Dona Rosa e os passarinhos.
- Erradas: "O trabalho de Dona Rosa limpando as janelas." · "O barulho dos pássaros atrapalhando o sono dela."
- Explicação que já existe: Com paciência e alimento diário, Dona Rosa conquistou a confiança e a companhia dos pássaros.

**q28** Texto: «Lucas abriu o zíper da mochila e procurou em todos os bolsos. Olhou debaixo da carteira e perguntou aos colegas da fila. Sem encontrar o estojo, lembrou que tinha feito a lição na mesa da sala de casa. Suspirou aliviado ao saber onde estava.» Qual é o assunto principal do texto?
- Certa: Lucas percebeu que esqueceu seu estojo em casa.
- Erradas: "Lucas perdeu o estojo no recreio e nunca achou." · "Um colega pegou o estojo de Lucas por engano."
- Explicação que já existe: Ao lembrar onde fez a lição, Lucas descobriu que havia deixado o estojo em casa.

**q29** Texto: «Os castores cortam galhos com seus dentes fortes e empilham tudo no rio. Eles usam lama e pedras para fechar os espaços entre os troncos. Assim constroem barreiras que formam lagos calmos. Dentro desses lagos ficam suas tocas protegidas.» Qual é a ideia principal desse texto informativo?
- Certa: Como os castores constroem barreiras e abrigos nos rios.
- Erradas: "Por que os castores gostam de nadar no mar salgado." · "Como os peixes fogem dos castores durante a noite."
- Explicação que já existe: O texto explica os materiais e o motivo pelos quais os castores constroem represas.

**q30** Texto: «Os livros usados que ficavam guardados na prateleira de Ana já tinham sido lidos várias vezes. Ela conversou com os pais e decidiu doar os exemplares para uma creche do bairro. As crianças pequenas ficaram encantadas com as figuras coloridas. Ana percebeu que compartilhar traz muita alegria.» Qual é a mensagem principal desse texto?
- Certa: Doar livros leva alegria a outras crianças.
- Erradas: "Guardar livros velhos evita que eles estraguem." · "Ana precisava comprar uma estante maior."
- Explicação que já existe: Ao doar seus livros já lidos, Ana proporcionou alegria às crianças da creche e sentiu-se feliz.

---

## Antes de entregar, confira
1. 2 blocos JSON válidos, um por assunto, com o `id` certo.
2. Todas as questões estão em `porques`, de `q01` a `q30`, sem pular nenhuma e sem "continua".
3. Cada questão tem todas as erradas, copiadas sem mudar nada, e a certa não aparece.
4. As contas dos porquês e dos exemplos estão corretas.
5. Nenhum exemplo dos cartões repete uma conta, um texto ou uma frase das questões.
