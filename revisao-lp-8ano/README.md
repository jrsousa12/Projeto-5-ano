# Revisão de Língua Portuguesa – 6º ano

App temporário de revisão (Resumo + Quiz) da 4ª avaliação, volume 4. Temas: texto instrucional (P. 3), modos e tempos verbais (P. 7), formas nominais e locuções verbais (P. 29). Abra o `index.html` no navegador; não precisa de servidor nem de instalação.

```
index.html          página (estrutura e Clau em SVG)
css/base.css        cores, modo escuro, regras gerais
css/cabecalho.css   topo, identificação e abas
css/resumo.css      cartões de resumo e chips
css/quiz.css        painel de desempenho, cartões de questão, ligar, resultado
js/questoes.js      banco de questões (editar aqui para incluir/mudar questões)
js/base.js          utilidades, tema, identificação, abas
js/quiz.js          sorteio, progresso salvo, painel de desempenho, cartões e resultado
```

Tipos de questão em `js/questoes.js`: múltipla escolha (sem `t`), `t:'vf'` (verdadeiro ou falso) e `t:'lig'` (ligar). Ao mudar a quantidade de questões, o progresso salvo no navegador é descartado.
