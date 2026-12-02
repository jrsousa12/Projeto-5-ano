Você é professor do 5º ano do Ensino Fundamental e autora de material didático alinhado à **BNCC**. Escreva o conteúdo de estudo de UM assunto para um aplicativo de revisão para as provas. O aplicativo se chama **Estude com a Clau**, e a mascote é a **Clau, uma corujinha** que conversa com as alunas.

**Assunto**: Animais vertebrados
**id**: ci-vertebrados
**Matéria**: ciencias
**Habilidades BNCC** (use somente estes códigos no campo `habilidade`):
- EF03CI06: Comparar alguns animais e organizar grupos com base em características externas comuns (presença de penas, pelos, escamas, bico, garras, antenas, patas etc.).
- EF03CI04: Identificar características sobre o modo de vida (o que comem, como se reproduzem, como se deslocam etc.) dos animais mais comuns no ambiente próximo.

### Material trabalhado em sala (base principal)
## Livro — "Animais vertebrados"
- **Vertebrados** têm **coluna vertebral e crânio**. "Vertebrado" vem de **vértebras**: os pequenos ossos que formam a coluna vertebral, que sustenta o resto do esqueleto.
- **Esqueleto** é o conjunto de ossos do animal: sustenta os órgãos e, junto com os músculos, permite o movimento.
- A maioria dos vertebrados também tem **membros**. (Figura: esqueleto de cavalo com coluna vertebral, crânio e membros.)
- Classificação: **peixes, anfíbios, répteis, aves e mamíferos**.

### Peixes
Corpo coberto de **escamas** ou de pele lisa · reproduzem-se por **ovos sem casca** · **não têm pulmões**: respiram por **brânquias** · usam **nadadeiras** para se locomover (animais aquáticos).
### Anfíbios
Pele **lisa e escorregadia** · nascem e vivem **na água** enquanto filhotes · adultos vivem na terra, mas **dependem da água para a reprodução** · filhotes respiram por **brânquias**; adultos, por **pulmões e pela pele** · põem **ovos sem casca na água**. Ex.: a perereca.
### Répteis
Corpo coberto de **escamas, couraça ou carapaça** · a maioria vive no ambiente terrestre · respiram por **pulmões** · põem **ovos com casca**. Ex.: jacaré-de-papo-amarelo.
### Aves
Corpo coberto de **penas** · respiram por **pulmões** · põem **ovos com casca** · têm **bico** · são **bípedes** (andam sobre dois pés) · a maioria pode voar, como a gaivota.
### Mamíferos
Corpo coberto de **pelos** · respiram por **pulmões** · **mamam** quando filhotes · desenvolvem-se **dentro do corpo das fêmeas**. O ser humano também mama quando é bebê.

Reaproveitar: ilustrações do Projeto-8-ano (`img/animais/`: peixe, sapo, jacaré, tartaruga, serpente, pato, harpia, cavalo, cachorro, golfinho etc.).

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

### Tipos de questão
- `multipla`: `alternativas` com 3 ou 4 opções, **a primeira é sempre a correta** (o app embaralha). Use `porque` para explicar as erradas: uma frase para cada alternativa errada, na mesma ordem (sem a correta).
- `vf`: `afirmacao` + `resposta` (`true` ou `false`).
- `lacuna`: `enunciado` com `___` no lugar da palavra; `alternativas` como na `multipla` (a primeira é a certa).
- `ligar`: `pares` com 3 a 5 pares `[esquerda, direita]`.
- `ordenar`: `itens` na **ordem certa** (3 a 6); o app embaralha.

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

Antes de responder, revise: (1) o JSON é válido; (2) todas as questões têm `habilidade` da lista acima; (3) a primeira alternativa é a correta; (4) `porque` tem uma frase para cada alternativa errada; (5) são 20 questões.
