// Ficha da Caça ao sujeito (lp-sujeito-predicado, EF05LP06 / EF07LP07). **Calibrar aqui**, não no motor (sujeito.js).
// Sujeito (de quem se fala) + predicado (o que se diz dele) com o verbo concordando: s = singular, p = plural.
// Pessoas só com predicados de pessoas; animais só com predicados de animais (frases que fazem sentido).

export const SUJEITOS = {
  pessoas: [
    ['A menina', 's'], ['O professor', 's'], ['Minha avó', 's'], ['O pequeno Lucas', 's'], ['A turma do 5º ano', 's'],
    ['Os meninos', 'p'], ['As alunas', 'p'], ['Meus primos', 'p'], ['Os vizinhos da rua', 'p'], ['Pedro e Ana', 'p'],
  ],
  animais: [
    ['O cachorro', 's'], ['A gata branca', 's'], ['O papagaio do sítio', 's'], ['Uma formiga', 's'], ['O macaco', 's'],
    ['Os pássaros', 'p'], ['As abelhas', 'p'], ['Os peixinhos do aquário', 'p'], ['Os cavalos', 'p'], ['As tartarugas', 'p'],
  ],
};

export const PREDICADOS = {
  pessoas: [
    { s: 'leu um livro de aventura', p: 'leram um livro de aventura' },
    { s: 'chegou cedo à escola', p: 'chegaram cedo à escola' },
    { s: 'preparou um bolo de cenoura', p: 'prepararam um bolo de cenoura' },
    { s: 'estudou para a prova', p: 'estudaram para a prova' },
    { s: 'plantou flores no jardim', p: 'plantaram flores no jardim' },
    { s: 'gosta de desenhar', p: 'gostam de desenhar' },
    { s: 'viajou nas férias', p: 'viajaram nas férias' },
  ],
  animais: [
    { s: 'dormiu a tarde toda', p: 'dormiram a tarde toda' },
    { s: 'comeu muito hoje', p: 'comeram muito hoje' },
    { s: 'está com fome', p: 'estão com fome' },
    { s: 'brincou no quintal', p: 'brincaram no quintal' },
    { s: 'fugiu da chuva', p: 'fugiram da chuva' },
    { s: 'bebeu água fresca', p: 'beberam água fresca' },
  ],
};

// Frases com o sujeito depois do verbo ou no meio (o sujeito vem entre colchetes).
export const FRASES_INVERTIDAS = [
  'Chegaram [as férias].',
  'Nasceram [os filhotes da gata].',
  'Apareceu [uma estrela] no céu.',
  'No fim da tarde, [o vento] ficou forte.',
  'Começou [a festa da escola].',
  'Ontem [minha tia] fez pipoca.',
  'Caiu [uma folha] da árvore.',
  'Na praça, [as crianças] jogaram bola.',
];
