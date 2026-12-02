Você é professor do 5º ano do Ensino Fundamental e autor de material didático alinhado à **BNCC**. Escreva o conteúdo de estudo de **3 assuntos** para um aplicativo de revisão para as provas. O aplicativo se chama **Estude com a Clau**, e a mascote é a **Clau, uma corujinha** que conversa com as alunas.

Cada assunto vira um JSON independente, com suas próprias habilidades, suas próprias 20 questões e seus próprios ids. Não misture o conteúdo de um assunto com o do outro.

## ASSUNTO 1: Sílaba tônica: oxítonas, paroxítonas e proparoxítonas
**id**: lp-silaba-tonica
**Matéria**: portugues
**Habilidades BNCC** (use somente estes códigos no campo `habilidade`):
- EF03LP06: Identificar a sílaba tônica em palavras, classificando-as em oxítonas, paroxítonas e proparoxítonas.
- EF05LP03: Acentuar corretamente palavras oxítonas, paroxítonas e proparoxítonas.

### Material trabalhado em sala (base principal)
## Folha "Sílaba tônica e classificações"
- Sílaba tônica é a sílaba falada com mais força.
- Classificação pela posição da tônica: **oxítona** (última sílaba), **paroxítona** (penúltima), **proparoxítona** (antepenúltima).
- Quadro da folha (palavra · separação · tônica · classificação): sofá · so-fá · fá · oxítona | fábula · fá-bu-la · fá · proparoxítona | astro · as-tro · as · paroxítona | café · ca-fé · fé · oxítona | pirulito · pi-ru-li-to · li · paroxítona | canguru · can-gu-ru · ru · oxítona | paisagem · pai-sa-gem · sa · paroxítona
- Coloque 1 (oxítona), 2 (paroxítona) ou 3 (proparoxítona): ferrugem 2 · óculos 3 · espelho 2 · abóbora 3 · médico 3 · fazenda 2 · urubu 1 · boneca 2 · pássaro 3 · folgado 2 · ginástica 3 · jardim 1
- Atenção: na folha, "pássaro" e "boneca" aparecem com números trocados; o correto é pássaro = proparoxítona (3) e boneca = paroxítona (2). Na tabela, a tônica de paisagem é "sa" (pai-SA-gem).
- A mesma folha pede para pintar palavras com **dígrafo** (ex.: rr, ss, lh, nh, ch, qu, gu).

## ASSUNTO 2: As 4 operações
**id**: ma-quatro-operacoes
**Matéria**: matematica
**Habilidades BNCC** (use somente estes códigos no campo `habilidade`):
- EF05MA07: Resolver e elaborar problemas de adição e subtração com números naturais e com números racionais, cuja representação decimal seja finita, utilizando estratégias diversas, como cálculo por estimativa, cálculo mental e algoritmos.
- EF05MA08: Resolver e elaborar problemas de multiplicação e divisão com números naturais e com números racionais cuja representação decimal é finita (com multiplicador natural e divisor natural e diferente de zero), utilizando estratégias diversas, como cálculo por estimativa, cálculo mental e algoritmos.

### Material trabalhado em sala (base principal)
Não há material de sala transcrito para este assunto. Siga a BNCC e o nível do 5º ano.

## ASSUNTO 3: Comparação de frações
**id**: ma-comparar-fracoes
**Matéria**: matematica
**Habilidades BNCC** (use somente estes códigos no campo `habilidade`):
- EF05MA03: Identificar e representar frações (menores e maiores que a unidade), associando-as ao resultado de uma divisão ou à ideia de parte de um todo, utilizando a reta numérica como recurso.
- EF05MA04: Identificar frações equivalentes.
- EF05MA05: Comparar e ordenar números racionais positivos (representações fracionária e decimal), relacionando-os a pontos na reta numérica.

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

## TIPOS DE QUESTÃO
- `multipla`: `alternativas` com 3 ou 4 opções, **a primeira é sempre a correta** (o app embaralha). Use `porque` para explicar as erradas: uma frase para cada alternativa errada, na mesma ordem (sem a correta).
- `vf`: `afirmacao` + `resposta` (`true` ou `false`). **Cerca de METADE das questões V ou F deve ser FALSA** (erro típico de aluno), para não dar para acertar chutando "Verdadeiro".
- `lacuna`: `enunciado` com `___` no lugar da palavra; `alternativas` como na `multipla` (a primeira é a certa).
- `ligar`: `pares` com 3 a 5 pares `[esquerda, direita]`.
- `ordenar`: `itens` na **ordem certa** (3 a 6); o app embaralha.

Todas as questões têm: `id` (o id do assunto + `-q01`, `-q02`…), `tipo`, `habilidade`, `nivel` (1, 2 ou 3), `explicacao` (1 ou 2 frases que ensinam, mostradas depois de responder) e `dica` (opcional, sem entregar a resposta).

## FORMATAÇÃO DENTRO DOS TEXTOS
- `**palavra**` deixa em **negrito**. Use para o termo principal de cada cartão.
- Não use HTML, emojis no meio das frases nem listas com marcadores; uma ideia por frase.

## FORMATO DA RESPOSTA
Responda com **exatamente 3 blocos de código JSON**, um para cada assunto, na ordem: lp-silaba-tonica, ma-quatro-operacoes, ma-comparar-fracoes. Cada bloco é um JSON válido e completo, **sem comentários**. Não escreva nenhum texto antes, entre ou depois dos blocos. **Não junte os 3 em uma lista**: são 3 blocos separados. Cada um segue este formato:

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

Antes de responder, revise cada um dos 3 JSONs: (1) é válido; (2) todas as questões têm `habilidade` da lista do respectivo assunto; (3) a primeira alternativa é a correta; (4) `porque` tem uma frase para cada alternativa errada; (5) são 20 questões; (6) os ids das questões começam com o id do próprio assunto.
