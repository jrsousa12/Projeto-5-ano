# Revisão de Língua Portuguesa – 6º ano

App temporário de revisão (Resumo + Quiz) da 4ª avaliação, volume 4. Temas: texto instrucional (P. 3), modos e tempos verbais (P. 7), formas nominais e locuções verbais (P. 29). Abra o `index.html` no navegador; não precisa de servidor nem de instalação.

```
index.html          estrutura da página (topo, identificação, abas, resumo, quiz) e a Clau em SVG
css/base.css        cores, modo escuro, tipografia, botões
css/layout.css      barra do topo, menu (embaixo no celular, em cima no computador), janela de identificação, grades
css/resumo.css      seletor de assuntos e peças do resumo (árvore de tempos, formas nominais, locução)
css/quiz.css        cartão da questão (3 tipos), feedback, painel de desempenho, mapa, resultado
js/questoes.js      banco de questões (editar aqui para incluir ou mudar questões)
js/base.js          tema, identificação do aluno, abas, seletor do resumo
js/quiz.js          sorteio, progresso salvo, cartões, painel de desempenho e resultado
```

Tipos de questão em `js/questoes.js`: `M` (múltipla escolha), `VF` (verdadeiro ou falso) e `LIG` (ligar). Ao mudar a quantidade de questões, o progresso salvo no navegador é descartado.
