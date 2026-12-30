Você é professor do 5º ano do Ensino Fundamental e autor de material didático alinhado à **BNCC**. Escreva o conteúdo de estudo de **2 assuntos** para um aplicativo de revisão para as provas. O aplicativo se chama **Estude com a Clau**, e a mascote é a **Clau, uma corujinha** que conversa com as alunas.

Cada assunto vira um JSON independente, com suas próprias habilidades, suas próprias 20 questões e seus próprios ids. Não misture o conteúdo de um assunto com o do outro.

## ASSUNTO 1: Dinheiro: trocas de cédulas e moedas
**id**: ma-saeb-d10-trocas
**Matéria**: matematica
**Habilidades BNCC** (use somente estes códigos no campo `habilidade`):
- EF05MA07: Resolver e elaborar problemas de adição e subtração com números naturais e com números racionais, cuja representação decimal seja finita, utilizando estratégias diversas, como cálculo por estimativa, cálculo mental e algoritmos.

**Foco deste assunto**: Trocar cédulas e moedas por outras de mesmo valor. Use só as que circulam: cédulas de 2, 5, 10, 20, 50, 100 e 200 reais e moedas de 5, 10, 25 e 50 centavos e de 1 real. Pergunte quantas cédulas ou moedas são precisas para trocar um valor, que grupo vale o mesmo que outro e qual é o menor número de cédulas. Não peça troco de compras, que tem assunto próprio. Diga sempre que cédulas ou moedas podem ser usadas, para haver uma só resposta. Erro típico: contar as cédulas em vez de somar os valores. As questões são só com texto: não use figura nem diga "observe a imagem". Não escreva "Saeb" nem "descritor" nos textos.

### Material trabalhado em sala (base principal)
Não há material de sala transcrito para este assunto. Siga a BNCC e o nível do 5º ano.

## ASSUNTO 2: Dinheiro: preços, compras e troco
**id**: ma-saeb-d23-precos
**Matéria**: matematica
**Habilidades BNCC** (use somente estes códigos no campo `habilidade`):
- EF05MA07: Resolver e elaborar problemas de adição e subtração com números naturais e com números racionais, cuja representação decimal seja finita, utilizando estratégias diversas, como cálculo por estimativa, cálculo mental e algoritmos.

**Foco deste assunto**: Resolver problemas com preços escritos na forma decimal (R$ 4,75): total de uma compra, troco, quanto falta, diferença entre dois preços e que cédulas e moedas formam um preço. Escreva os valores sempre com R$ e duas casas depois da vírgula, com preços possíveis de pagar com moedas de 5 centavos ou mais. Use só adição e subtração. Erros típicos: ler R$ 3,05 como 3 reais e 50 centavos e esquecer o "vai 1" dos centavos. As questões são só com texto: não use figura nem diga "observe a imagem". Não escreva "Saeb" nem "descritor" nos textos.

### Material trabalhado em sala (base principal)
Não há material de sala transcrito para este assunto. Siga a BNCC e o nível do 5º ano.

## REGRAS PEDAGÓGICAS (valem para todos os assuntos)
1. **Siga o material de sala**: use os mesmos termos, nomes dos tempos verbais, exemplos e o estilo de questão que foram usados em sala. Crie questões novas parecidas com as atividades do material (sem copiar as respostas prontas) e complete com a BNCC o que faltar.
2. Público: meninas de **10 e 11 anos**. Frases curtas, voz ativa, palavras do dia a dia. Explique cada termo técnico na primeira vez que ele aparecer.
3. **Foco nas habilidades**: cada cartão e cada questão trabalha uma das habilidades do respectivo assunto. Coloque o código no campo `habilidade` de cada questão.
4. Se o tema for de um ano acima do 5º (ex.: modo subjuntivo), ensine só o essencial para a prova, com exemplos muito concretos.
5. Exemplos com o cotidiano das alunas: escola, família, brincadeiras, animais e lanches. Use nomes variados e brasileiros.
6. A Clau fala em primeira pessoa só no campo `clau` (curto e animado).
7. Nada de conteúdo religioso, político-partidário, marcas, violência ou dados pessoais reais.
8. Confira tudo: gabarito certo, só UMA alternativa correta, nenhuma alternativa repetida e sem pegadinhas injustas.

## QUANTIDADES (para cada assunto)
- `objetivos`: 2 a 4 frases ("Vou aprender a…").
- `cartoes`: 4 a 7 cartões de explicação, do mais simples ao mais difícil.
- `fiqueDeOlho`: 2 a 4 alertas (erros comuns e o que cai na prova).
- `palavrasChave`: 3 a 8 termos.
- `resumao`: 4 a 8 frases curtas (revisão da véspera).
- `questoes`: **20 questões**, com cerca de 8 de nível 1 (fácil), 8 de nível 2 (médio) e 4 de nível 3 (desafio), misturando os tipos.

## DISTRATORES (REGRA DO DONO, 03/12/2026: EM TODAS AS QUESTÕES, DE TODAS AS MATÉRIAS)
- Distrator = alternativa errada que parece certa. **Cada alternativa errada nasce de um erro típico de aluno do 5º ano** (ex.: somar numeradores e denominadores, confundir "mas" e "mais", trocar a conjugação do verbo, confundir clima e tempo), nunca de uma opção absurda ou sem relação.
- `multipla` e `lacuna`: todas as erradas são distratores e **cada uma tem a sua frase no `porque`**, dizendo qual foi o engano e como acertar.
- `vf` falsa: a afirmação traz um distrator (um erro típico), e a `explicacao` mostra o engano.
- Distratores do mesmo tamanho e jeito da resposta certa (a certa não pode ser a mais comprida nem a única diferente).

## TIPOS DE QUESTÃO
- `multipla`: `alternativas` com 3 ou 4 opções, **a primeira é sempre a correta** (o app embaralha). Use `porque` para explicar as erradas: uma frase para cada alternativa errada, na mesma ordem (sem a correta).
- `vf`: `afirmacao` + `resposta` (`true` ou `false`). **Equilíbrio (regra do dono, 02/12/2026): cerca de metade das questões V ou F de cada assunto deve ser FALSA** (com erro típico de aluno), para ninguém acertar só chutando "Verdadeiro".
- `lacuna`: `enunciado` com **UM único** `___` no lugar da palavra ou do número; `alternativas` e `porque` como na `multipla` (a primeira é a certa; `porque` é **obrigatório** também aqui). Nunca coloque dois `___` na mesma questão.
- `ligar`: `pares` com **3 a 5 pares** `[esquerda, direita]`. **Nenhum item pode se repetir**, nem do lado esquerdo nem do direito.
- `ordenar`: `itens` na **ordem certa**, **no mínimo 3 e no máximo 6**; o app embaralha.

Todas as questões têm: `id` (o id do assunto + `-q01`, `-q02`…), `tipo`, `habilidade`, `nivel` (1, 2 ou 3), `explicacao` (1 ou 2 frases que ensinam, mostradas depois de responder) e `dica` (opcional, sem entregar a resposta).

## FORMATAÇÃO DENTRO DOS TEXTOS
- `**palavra**` deixa em **negrito**. Use para o termo principal de cada cartão.
- Não use HTML, emojis no meio das frases nem listas com marcadores; uma ideia por frase.

## FORMATO DA RESPOSTA
Responda com **exatamente 2 blocos de código JSON**, um para cada assunto, na ordem: ma-saeb-d10-trocas, ma-saeb-d23-precos. Cada bloco é um JSON válido e completo, **sem comentários**. Não escreva nenhum texto antes, entre ou depois dos blocos. **Não junte os 2 em uma lista**: são 2 blocos separados. Cada um segue este formato:

```json
{
  "id": "lp-exemplo",
  "materia": "a matéria indicada no assunto",
  "titulo": "Título do assunto",
  "habilidades": ["EF35LP14"],
  "revisada": false,
  "clau": "Frase curta e animada da Clau abrindo o assunto.",
  "objetivos": ["Vou aprender a …"],
  "cartoes": [
    { "titulo": "…", "texto": "…", "exemplo": "…" }
  ],
  "fiqueDeOlho": ["…"],
  "palavrasChave": [ { "termo": "…", "significado": "…" } ],
  "resumao": ["…"],
  "questoes": [
    { "id": "lp-exemplo-q01", "tipo": "multipla", "habilidade": "EF35LP14", "nivel": 1,
      "enunciado": "…", "alternativas": ["correta", "errada 1", "errada 2", "errada 3"],
      "porque": ["por que a errada 1 está errada", "…", "…"],
      "explicacao": "…", "dica": "…" },
    { "id": "lp-exemplo-q02", "tipo": "vf", "habilidade": "EF35LP14", "nivel": 1,
      "afirmacao": "…", "resposta": true, "explicacao": "…" },
    { "id": "lp-exemplo-q03", "tipo": "lacuna", "habilidade": "EF35LP14", "nivel": 2,
      "enunciado": "Frase com ___ no lugar da palavra.", "alternativas": ["certa", "errada", "errada"],
      "explicacao": "…" },
    { "id": "lp-exemplo-q04", "tipo": "ligar", "habilidade": "EF35LP14", "nivel": 2,
      "enunciado": "Ligue …", "pares": [["…", "…"], ["…", "…"], ["…", "…"]], "explicacao": "…" },
    { "id": "lp-exemplo-q05", "tipo": "ordenar", "habilidade": "EF35LP14", "nivel": 3,
      "enunciado": "Coloque em ordem …", "itens": ["1º", "2º", "3º"], "explicacao": "…" }
  ]
}
```

Antes de responder, revise cada um dos 2 JSONs: (1) o JSON é válido; (2) todas as questões têm `habilidade` da lista do respectivo assunto; (3) a primeira alternativa é a correta; (4) toda `multipla` e toda `lacuna` têm distratores de erro típico e `porque` com uma frase para cada alternativa errada; (5) são 20 questões; (6) os ids das questões começam com o id do assunto; (7) cada `lacuna` tem só um `___`; (8) nenhum `ligar` repete item e todos têm de 3 a 5 pares; (9) todo `ordenar` tem de 3 a 6 itens; (10) cerca de metade das `vf` é falsa; (11) todos os fatos, contas e dados estão corretos.
