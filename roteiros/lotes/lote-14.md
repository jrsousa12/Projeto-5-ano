Você é professor do 5º ano do Ensino Fundamental e autor de material didático alinhado à **BNCC**. Escreva o conteúdo de estudo de **2 assuntos** para um aplicativo de revisão para as provas. O aplicativo se chama **Estude com a Clau**, e a mascote é a **Clau, uma corujinha** que conversa com as alunas.

Cada assunto vira um JSON independente, com suas próprias habilidades, suas próprias 20 questões e seus próprios ids. Não misture o conteúdo de um assunto com o do outro.

## ASSUNTO 1: Leitura: palavras que ligam as ideias
**id**: lp-saeb-d12-conectivos
**Matéria**: portugues
**Habilidades BNCC** (use somente estes códigos no campo `habilidade`):
- EF05LP07: Identificar, em textos, o uso de conjunções e a relação que estabelecem entre partes do texto: adição, oposição, tempo, causa, condição, finalidade.

**Foco deste assunto**: assunto de LEITURA (modelo Saeb). Descritor D12: reconhecer a relação marcada por conjunções e advérbios do texto (mas, porque, quando, se, para que, então, também, ontem, ali, talvez): oposição, causa, tempo, condição, finalidade, conclusão, soma, lugar, dúvida. Cite no enunciado o trecho do texto com a palavra em destaque entre aspas. Pergunte a ideia que a palavra indica, sem cobrar nomes de classificação gramatical. No máximo 4 questões sobre causa, que tem assunto próprio. Os cartões ensinam a estratégia de leitura, com exemplos curtos.

### Material trabalhado em sala (base principal)
Não há material de sala transcrito para este assunto. Siga a BNCC e o nível do 5º ano.

## ASSUNTO 2: Leitura: o que tem graça no texto
**id**: lp-saeb-d13-humor
**Matéria**: portugues
**Habilidades BNCC** (use somente estes códigos no campo `habilidade`):
- EF05LP10: Ler e compreender, com autonomia, anedotas, piadas e cartuns, dentre outros gêneros do campo da vida cotidiana, de acordo com as convenções do gênero e considerando a situação comunicativa e a finalidade do texto.

**Foco deste assunto**: assunto de LEITURA (modelo Saeb). Descritor D13: identificar o que provoca humor ou ironia no texto (duplo sentido, surpresa no final, exagero, mal-entendido, dizer o contrário do que se pensa). Use piadas, anedotas, tirinhas contadas em diálogo, crônicas e poemas divertidos, todos inéditos. Pelo menos 6 questões são de ironia. O humor nunca zomba de aparência, origem, deficiência ou família de ninguém. Os distratores são partes verdadeiras do texto que não causam a graça. Os cartões ensinam a estratégia de leitura, com exemplos curtos.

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

## REGRAS DE ELABORAÇÃO DAS QUESTÕES DE LEITURA (MODELO SAEB)
Valem mais que as regras gerais quando houver diferença.

**O texto (`texto`)**
1. TODA questão tem o campo extra `texto`, que a aluna lê antes de responder: de 40 a 120 palavras, com `\n` para separar linhas e parágrafos.
2. Texto **inédito, escrito por você**, completo e com sentido sozinho: não copie livros, músicas nem sites; sem marcas e sem pessoas reais.
3. Varie os gêneros: bilhete, convite, aviso, notícia curta, fábula, conto, poema, verbete, receita, cartaz, diálogo. Nenhum gênero em mais de 4 questões.
4. Cada texto serve a no máximo 2 questões (repita o `texto` igual nas duas), e a resposta de uma não pode aparecer na outra.

**O comando (`enunciado` ou `afirmacao`)**
5. Cada questão avalia **um só descritor**, o do assunto. Traz só a pergunta, direta e completa, sem repetir o texto.
6. A resposta depende de ler o texto. Não pode sair de conhecimento prévio, de gramática decorada nem de opinião.

**As alternativas**
7. Na `multipla`, use **4 alternativas**, com **uma única** correta, e que se justifica por um trecho do texto.
8. As 4 têm a mesma estrutura gramatical e tamanho parecido, e todas são possíveis para quem não leu o texto com atenção.
9. Use só os tipos `multipla` (pelo menos 14 das 20), `vf` e `lacuna`. **Não use `ligar` nem `ordenar`** (ignore esses dois no exemplo do formato). Toda questão do seu JSON tem o campo `texto`, mesmo que o exemplo não mostre.

**Dificuldade**
10. Nível 1: texto curto, informação visível e vocabulário simples. Nível 2: é preciso juntar duas partes do texto. Nível 3: texto mais longo, com distratores muito próximos.

## ERROS QUE VOCÊ NÃO PODE COMETER
1. Pergunta que dá para responder **sem ler o texto**.
2. Duas alternativas corretas, ou uma correta que depende de interpretação pessoal.
3. Alternativa certa **mais longa** ou mais detalhada que as erradas. **Confira uma por uma, contando as letras**: em cada `multipla` e `lacuna`, pelo menos uma alternativa errada tem de ser MAIS COMPRIDA que a certa **e pelo menos uma tem de ser MAIS CURTA**. A certa não pode ser sempre a menor: isso também entrega a resposta.
4. Palavras como "apenas", "somente", "nunca", "sempre" ou "todos" só nas alternativas erradas.
5. Alternativa certa que **repete as palavras do enunciado** enquanto as erradas não repetem (entrega a resposta). Quando der, escreva a certa com palavras diferentes das do texto.
6. "Todas as anteriores", "nenhuma das anteriores" ou "as alternativas A e B".
7. Pergunta negativa ("o que NÃO…"). Se for inevitável, escreva **NÃO** em maiúsculas, no máximo uma por assunto.
8. Alternativa absurda, engraçada ou fora do assunto do texto.
9. `dica` que entrega a resposta ou copia a alternativa certa.
10. `porque` genérico ("está errado", "não está no texto") ou repetido: diga qual foi o engano e onde olhar no texto.
11. Questões quase iguais, ou o mesmo enunciado em textos parecidos.
12. `lacuna` com dois `___`, ou em que mais de uma alternativa completa bem a frase. Todas as alternativas têm de encaixar na frase (masculino/feminino, singular/plural); se só a certa encaixa, a resposta fica entregue.
13. Mais de 65% das `vf` verdadeiras (ou falsas).
14. Erro de ortografia, concordância ou pontuação em qualquer texto, e vocabulário difícil demais para 10 e 11 anos (a não ser a palavra que a questão pede para descobrir).
15. Citar "alternativa A", "letra B" ou a posição de uma opção: o app embaralha.
16. Alternativa **inventada**, com algo que o texto nem cita (ex.: o texto tem caixas vermelha, amarela e azul, e a errada fala em "caixa marrom"). Se só houver 3 opções possíveis, use 3 alternativas.
17. Pergunta confusa ou mal escrita. Releia em voz alta: uma criança precisa entender de primeira.
18. Escrever "descritor", "D4", "D6" ou "Saeb" nos textos que a aluna lê (cartões, fiqueDeOlho, palavrasChave, resumao, explicacao). Fale em linguagem de criança.

## FORMATO DA RESPOSTA
Responda com **exatamente 2 blocos de código JSON**, um para cada assunto, na ordem: lp-saeb-d12-conectivos, lp-saeb-d13-humor. Cada bloco é um JSON válido e completo, **sem comentários**. Não escreva nenhum texto antes, entre ou depois dos blocos. **Não junte os 2 em uma lista**: são 2 blocos separados. Cada um segue este formato:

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
