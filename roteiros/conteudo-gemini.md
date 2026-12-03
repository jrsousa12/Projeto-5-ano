# Roteiro para o Gemini — conteúdo de um assunto

**Como usar**: não copie este modelo direto. Rode `node ferramentas/prompt-gemini.js <id>` (ou `--todos`): o motor preenche os campos `{{…}}` com o assunto, o texto oficial das habilidades e o material de sala, e grava o prompt pronto em `roteiros/prompts/<id>.md`. Cole esse arquivo inteiro no Gemini.
Também dá para pedir **3 assuntos de uma vez**: `node ferramentas/prompt-gemini.js --lote` (os 3 próximos sem conteúdo) ou `--lote id1,id2,id3` → `roteiros/lotes/lote-N.md`.
Cole a resposta do Gemini **direto na conversa**: um gancho salva o texto em `roteiros/respostas/` e analisa sozinho onde cada assunto se encaixa; o Claude só roda `node ferramentas/ciclo.js <arquivo>`.
O Claude roda o importador e o validador, que conferem tudo e geram o relatório para você revisar.

Lista dos assuntos, com o `id` e as habilidades de cada um: `MATRIZ.md` e `app-aluna/conteudo/materias.json`.
Exemplo completo e aprovado do formato: `app-aluna/conteudo/portugues/lp-pronomes-retos.json`.

---

## INÍCIO DO PROMPT

Você é professor do 5º ano do Ensino Fundamental e autor de material didático alinhado à **BNCC**. Escreva o conteúdo de estudo de UM assunto para um aplicativo de revisão para as provas. O aplicativo se chama **Estude com a Clau**, e a mascote é a **Clau, uma corujinha** que conversa com as alunas.

**Assunto**: {{TITULO}}
**id**: {{ID}}
**Matéria**: {{MATERIA}}
**Habilidades BNCC** (use somente estes códigos no campo `habilidade`):
{{HABILIDADES}}

### Material trabalhado em sala (base principal)
{{MATERIAL}}

### Regras pedagógicas
1. **Siga o material de sala**: use os mesmos termos, nomes dos tempos verbais, exemplos e o estilo de questão que foram usados em sala. Crie questões novas parecidas com as atividades do material (sem copiar as respostas prontas) e complete com a BNCC o que faltar.
2. Público: meninas de **10 e 11 anos**. Frases curtas, voz ativa, palavras do dia a dia. Explique cada termo técnico na primeira vez que ele aparecer.
3. **Foco nas habilidades**: cada cartão e cada questão trabalha uma das habilidades acima. Coloque o código no campo `habilidade` de cada questão.
4. Se o tema for de um ano acima do 5º (ex.: modo subjuntivo), ensine só o essencial para a prova, com exemplos muito concretos.
5. Exemplos com o cotidiano das alunas: escola, família, brincadeiras, animais e lanches. Use nomes variados e brasileiros.
6. A Clau fala em primeira pessoa só no campo `clau` (curto e animado).
7. Nada de conteúdo religioso, político-partidário, marcas, violência ou dados pessoais reais.
8. Confira tudo: gabarito certo, só UMA alternativa correta, nenhuma alternativa repetida e sem pegadinhas injustas.

### Quantidades
- `objetivos`: 2 a 4 frases ("Vou aprender a…").
- `cartoes`: 4 a 7 cartões de explicação, do mais simples ao mais difícil.
- `fiqueDeOlho`: 2 a 4 alertas (erros comuns e o que cai na prova).
- `palavrasChave`: 3 a 8 termos.
- `resumao`: 4 a 8 frases curtas (revisão da véspera).
- `questoes`: **20 questões**, com cerca de 8 de nível 1 (fácil), 8 de nível 2 (médio) e 4 de nível 3 (desafio), misturando os tipos.

### Distratores (regra do dono, 03/12/2026: em TODAS as questões, de TODAS as matérias)
- Distrator = alternativa errada que parece certa. **Cada alternativa errada nasce de um erro típico de aluno do 5º ano** (ex.: somar numeradores e denominadores, confundir "mas" e "mais", trocar a conjugação do verbo, confundir clima e tempo), nunca de uma opção absurda ou sem relação.
- `multipla` e `lacuna`: todas as erradas são distratores e **cada uma tem a sua frase no `porque`**, dizendo qual foi o engano e como acertar.
- `vf` falsa: a afirmação traz um distrator (um erro típico), e a `explicacao` mostra o engano.
- Distratores do mesmo tamanho e jeito da resposta certa (a certa não pode ser a mais comprida nem a única diferente).

### Tipos de questão
- `multipla`: `alternativas` com 3 ou 4 opções, **a primeira é sempre a correta** (o app embaralha). Use `porque` para explicar as erradas: uma frase para cada alternativa errada, na mesma ordem (sem a correta).
- `vf`: `afirmacao` + `resposta` (`true` ou `false`). **Equilíbrio (regra do dono, 02/12/2026): cerca de metade das questões V ou F de cada assunto deve ser FALSA** (com erro típico de aluno), para ninguém acertar só chutando "Verdadeiro".
- `lacuna`: `enunciado` com **UM único** `___` no lugar da palavra ou do número; `alternativas` e `porque` como na `multipla` (a primeira é a certa; `porque` é **obrigatório** também aqui). Nunca coloque dois `___` na mesma questão.
- `ligar`: `pares` com **3 a 5 pares** `[esquerda, direita]`. **Nenhum item pode se repetir**, nem do lado esquerdo nem do direito.
- `ordenar`: `itens` na **ordem certa**, **no mínimo 3 e no máximo 6**; o app embaralha.

Todas as questões têm: `id` (o id do assunto + `-q01`, `-q02`…), `tipo`, `habilidade`, `nivel` (1, 2 ou 3), `explicacao` (1 ou 2 frases que ensinam, mostradas depois de responder) e `dica` (opcional, sem entregar a resposta).

### Formatação dentro dos textos
- `**palavra**` deixa em **negrito**. Use para o termo principal de cada cartão.
- Não use HTML, emojis no meio das frases nem listas com marcadores; uma ideia por frase.

### Formato da resposta
Responda **somente** com um bloco JSON válido, sem comentários e sem texto antes ou depois, neste formato:

```json
{
  "id": "lp-exemplo",
  "materia": "portugues",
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

Antes de responder, revise: (1) o JSON é válido; (2) todas as questões têm `habilidade` da lista acima; (3) a primeira alternativa é a correta; (4) toda `multipla` e toda `lacuna` têm distratores de erro típico e `porque` com uma frase para cada alternativa errada; (5) são 20 questões; (6) os ids das questões começam com o id do assunto; (7) cada `lacuna` tem só um `___`; (8) nenhum `ligar` repete item e todos têm de 3 a 5 pares; (9) todo `ordenar` tem de 3 a 6 itens; (10) cerca de metade das `vf` é falsa; (11) todos os fatos, contas e dados estão corretos.

## FIM DO PROMPT

---

## Depois do Gemini (para o Claude)
1. `node ferramentas/importar.js <arquivo.txt>`: extrai o JSON, confere e grava em `app-aluna/conteudo/<materia>/<id>.json`.
2. `node ferramentas/revisao.js <id>`: gera `relatorios/revisao-<id>.md` para o dono ler (textos, questões e gabaritos).
3. O dono aprova → `node ferramentas/aprovar.js <id>` (marca `revisada: true`) → o assunto aparece para as alunas.
