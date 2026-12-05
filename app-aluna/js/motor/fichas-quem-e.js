// Ficha do jogo "Quem é este?" (#quemeeste, Ciências). **Calibrar aqui.**
// Cada animal: desenho em img/ciencias/<img>.webp, grupo (mesmos nomes de fichas-jogos.js ANIMAIS),
// foco = pedaço ampliado no começo (x% y% do desenho) e 3 nomes parecidos para as opções erradas.
// Fora de propósito: peixe-tropical (não é peixe-palhaço), estrela-do-mar e lombriga (desenhos com 2 animais).
export const QUEM_E = [
  { nome: 'abelha', img: 'abelha', grupo: 'Artrópodes', foco: '40% 45%', parecidos: ['vespa', 'mosca', 'formiga'] },
  { nome: 'águia', img: 'aguia', grupo: 'Aves', foco: '25% 40%', parecidos: ['coruja', 'papagaio', 'morcego'] },
  { nome: 'aranha', img: 'aranha', grupo: 'Artrópodes', foco: '50% 50%', parecidos: ['escorpião', 'formiga', 'caranguejo'] },
  { nome: 'baleia', img: 'baleia', grupo: 'Mamíferos', foco: '85% 35%', parecidos: ['tubarão', 'golfinho', 'sardinha'] },
  { nome: 'borboleta', img: 'borboleta', grupo: 'Artrópodes', foco: '25% 35%', parecidos: ['abelha', 'mariposa', 'morcego'] },
  { nome: 'cachorro', img: 'cachorro', grupo: 'Mamíferos', foco: '50% 25%', parecidos: ['gato', 'onça', 'lobo'] },
  { nome: 'camarão', img: 'camarao', grupo: 'Artrópodes', foco: '25% 45%', parecidos: ['lagosta', 'lula', 'minhoca'] },
  { nome: 'caracol', img: 'caracol', grupo: 'Moluscos', foco: '35% 40%', parecidos: ['lesma', 'ostra', 'tartaruga'] },
  { nome: 'caranguejo', img: 'caranguejo', grupo: 'Artrópodes', foco: '22% 25%', parecidos: ['aranha', 'escorpião', 'camarão'] },
  { nome: 'cavalo', img: 'cavalo', grupo: 'Mamíferos', foco: '28% 25%', parecidos: ['zebra', 'boi', 'cachorro'] },
  { nome: 'coruja', img: 'coruja', grupo: 'Aves', foco: '50% 25%', parecidos: ['águia', 'papagaio', 'pinguim'] },
  { nome: 'escorpião', img: 'escorpiao', grupo: 'Artrópodes', foco: '55% 15%', parecidos: ['aranha', 'caranguejo', 'camarão'] },
  { nome: 'formiga', img: 'formiga', grupo: 'Artrópodes', foco: '30% 40%', parecidos: ['abelha', 'aranha', 'barata'] },
  { nome: 'gato', img: 'gato', grupo: 'Mamíferos', foco: '55% 20%', parecidos: ['onça', 'cachorro', 'coelho'] },
  { nome: 'golfinho', img: 'golfinho', grupo: 'Mamíferos', foco: '25% 50%', parecidos: ['tubarão', 'baleia', 'sardinha'] },
  { nome: 'minhoca', img: 'grupo-anelideo', grupo: 'Anelídeos', foco: '45% 65%', parecidos: ['lombriga', 'cobra', 'lagarta'] },
  { nome: 'jacaré', img: 'jacare', grupo: 'Répteis', foco: '85% 35%', parecidos: ['lagarto', 'tartaruga', 'sapo'] },
  { nome: 'lagarta', img: 'lagarta', grupo: 'Artrópodes', foco: '45% 50%', parecidos: ['minhoca', 'lesma', 'centopeia'] },
  { nome: 'lagarto', img: 'lagarto', grupo: 'Répteis', foco: '62% 25%', parecidos: ['jacaré', 'cobra', 'salamandra'] },
  { nome: 'lula', img: 'lula', grupo: 'Moluscos', foco: '70% 25%', parecidos: ['polvo', 'camarão', 'água-viva'] },
  { nome: 'macaco', img: 'macaco', grupo: 'Mamíferos', foco: '50% 22%', parecidos: ['preguiça', 'gato', 'urso'] },
  { nome: 'morcego', img: 'morcego', grupo: 'Mamíferos', foco: '20% 40%', parecidos: ['águia', 'coruja', 'borboleta'] },
  { nome: 'onça', img: 'onca', grupo: 'Mamíferos', foco: '45% 45%', parecidos: ['gato', 'cachorro', 'leão'] },
  { nome: 'ostra', img: 'ostra', grupo: 'Moluscos', foco: '50% 50%', parecidos: ['caracol', 'caranguejo', 'tartaruga'] },
  { nome: 'papagaio', img: 'papagaio', grupo: 'Aves', foco: '40% 22%', parecidos: ['coruja', 'pato', 'águia'] },
  { nome: 'pato', img: 'pato', grupo: 'Aves', foco: '28% 25%', parecidos: ['galinha', 'pinguim', 'papagaio'] },
  { nome: 'pinguim', img: 'pinguim', grupo: 'Aves', foco: '55% 20%', parecidos: ['pato', 'coruja', 'foca'] },
  { nome: 'polvo', img: 'polvo', grupo: 'Moluscos', foco: '30% 35%', parecidos: ['lula', 'caranguejo', 'água-viva'] },
  { nome: 'preguiça', img: 'preguica', grupo: 'Mamíferos', foco: '65% 55%', parecidos: ['macaco', 'urso', 'coruja'] },
  { nome: 'sapo', img: 'sapo-cururu', grupo: 'Anfíbios', foco: '45% 55%', parecidos: ['lagarto', 'tartaruga', 'jacaré'] },
  { nome: 'sardinha', img: 'sardinha', grupo: 'Peixes', foco: '25% 50%', parecidos: ['tubarão', 'golfinho', 'lula'] },
  { nome: 'cobra', img: 'serpente', grupo: 'Répteis', foco: '30% 15%', parecidos: ['minhoca', 'lagarto', 'lagarta'] },
  { nome: 'tartaruga', img: 'tartaruga', grupo: 'Répteis', foco: '50% 40%', parecidos: ['jacaré', 'caracol', 'sapo'] },
  { nome: 'tubarão', img: 'tubarao', grupo: 'Peixes', foco: '30% 50%', parecidos: ['golfinho', 'baleia', 'sardinha'] },
];

// Por que é desse grupo (aparece depois da resposta).
export const POR_QUE_GRUPO = {
  Peixes: 'vive na água, respira por brânquias e tem nadadeiras e escamas',
  Anfíbios: 'nasce na água (girino) e depois vive também na terra; tem a pele úmida',
  Répteis: 'tem a pele com escamas ou carapaça e bota ovos com casca',
  Aves: 'tem penas, bico e asas, e bota ovos com casca',
  Mamíferos: 'tem pelos e mama no leite da mãe quando é filhote',
  Artrópodes: 'é invertebrado, com o corpo dividido em partes e patas com articulações',
  Moluscos: 'é invertebrado de corpo mole; muitos têm concha',
  Anelídeos: 'é invertebrado com o corpo mole dividido em anéis',
};

// Grupos que mais confundem (viram as opções erradas do 2º passo; completa com os outros).
export const CONFUNDE = {
  Peixes: ['Mamíferos', 'Anfíbios', 'Répteis'], Anfíbios: ['Répteis', 'Peixes', 'Mamíferos'],
  Répteis: ['Anfíbios', 'Mamíferos', 'Peixes'], Aves: ['Mamíferos', 'Répteis', 'Artrópodes'],
  Mamíferos: ['Peixes', 'Aves', 'Répteis'], Artrópodes: ['Moluscos', 'Anelídeos', 'Aves'],
  Moluscos: ['Artrópodes', 'Anelídeos', 'Peixes'], Anelídeos: ['Répteis', 'Artrópodes', 'Moluscos'],
};
