// Ficha do jogo "Qual é o sinal?" (calibrar aqui). O ___ é o lugar do sinal.
// serve = explicação depois da resposta; efeitos = o que o sinal mostra (descritor D14 do Saeb).
export const SINAIS = {
  '.': { nome: 'ponto final', serve: 'O ponto final termina uma frase que conta ou informa alguma coisa.' },
  '?': { nome: 'ponto de interrogação', serve: 'O ponto de interrogação termina uma pergunta.' },
  '!': { nome: 'ponto de exclamação', serve: 'O ponto de exclamação mostra emoção: alegria, susto, surpresa ou ordem.' },
  ',': { nome: 'vírgula', serve: 'A vírgula separa os itens de uma lista e também a pessoa com quem se fala.' },
  ':': { nome: 'dois-pontos', serve: 'Os dois-pontos avisam que vem uma fala, uma lista ou uma explicação.' },
  '…': { nome: 'reticências', serve: 'As reticências mostram que a frase ficou no ar: dúvida, suspense ou algo que não foi dito.' },
  '—': { nome: 'travessão', serve: 'O travessão mostra que uma personagem começou a falar.' },
};

// [frase, sinal certo, sinais que não servem]
export const FRASES_PONTUACAO = [
  ['Quem deixou a janela aberta___', '?', '.,:'], ['Onde você guardou o meu caderno___', '?', '.:,'], ['Quantos alunos vieram hoje___', '?', '.,…'],
  ['Por que o céu fica laranja à tarde___', '?', '.:,'], ['Você já leu este livro___', '?', ',:—'],
  ['Que susto você me deu___', '!', '?,:'], ['Nossa, que bolo delicioso___', '!', '?:,'], ['Cuidado com o degrau___', '!', '?,:'],
  ['Viva, ganhamos o campeonato___', '!', '?:,'], ['Socorro, a panela está pegando fogo___', '!', '?,…'],
  ['A biblioteca abre às oito horas___', '.', '?,:'], ['O Brasil fica na América do Sul___', '.', '?:,'], ['Minha avó mora em outra cidade___', '.', '?,:'],
  ['As baleias são mamíferos___', '.', '?:,'],
  ['Comprei lápis___ borracha e régua.', ',', '.?!'], ['Ana___ venha almoçar!', ',', '.?:'], ['Na feira havia uva___ manga e caju.', ',', '.?!'],
  ['Pedro___ você viu meu tênis?', ',', '.?:'], ['Vimos macacos___ araras e onças no zoológico.', ',', '.?!'],
  ['A professora avisou___ amanhã tem prova.', ':', ',?!'], ['Leve para o passeio___ boné, água e lanche.', ':', '?!.'],
  ['O menino gritou___\n— Esperem por mim!', ':', ',?.'], ['A receita leva três ingredientes___ ovos, leite e farinha.', ':', '?!.'],
  ['A mãe perguntou___\n— Já arrumou a mochila?', ':', ',?!'],
  ['Abri a porta devagar e então___', '…', '?,:'], ['Eu ia contar um segredo, mas___', '…', '?!:'], ['Não sei se vou à festa, talvez___', '…', '?!,'],
  ['O detetive olhou a pegada e pensou: “Será que foi ele___”', '?', '.,:'],
  ['O avô chamou:\n___ Venham ver a lua!', '—', ':,?'], ['A menina respondeu:\n___ Eu já terminei a lição.', '—', ':,!'],
  ['O vendedor disse:\n___ Hoje a fruta está fresquinha.', '—', '?,:'],
];

// [frase, sinal em destaque, efeito certo, efeitos errados]
export const EFEITOS_PONTUACAO = [
  ['“Você comeu o bolo inteiro sozinho?!”', '?!', 'pergunta com espanto', ['lista de coisas', 'fala de outra pessoa', 'fim de um aviso']],
  ['“Eu queria tanto ir, mas…”', '…', 'pensamento que ficou no ar', ['uma ordem', 'uma pergunta', 'muita alegria']],
  ['“A porta rangeu… e a luz apagou.”', '…', 'suspense', ['uma pergunta', 'uma lista', 'uma ordem']],
  ['“Gooool! O time virou o jogo!”', '!', 'emoção e alegria', ['dúvida', 'uma lista', 'uma pergunta']],
  ['“Saia já daí!”', '!', 'uma ordem', ['dúvida', 'uma pergunta', 'pensamento que ficou no ar']],
  ['“— Bom dia! — disse o porteiro.”', '—', 'começo da fala de alguém', ['uma lista de coisas', 'uma dúvida', 'suspense']],
  ['“Trouxe tudo: pão, queijo e suco.”', ':', 'que vem uma lista', ['uma pergunta', 'suspense', 'susto']],
  ['“Ele é o ‘gênio’ da turma: errou até o nome.”', '‘ ’', 'ironia (quer dizer o contrário)', ['uma pergunta', 'uma lista', 'suspense']],
];
export const RODADA_PONTUACAO = { sinais: 6, efeitos: 2 };
