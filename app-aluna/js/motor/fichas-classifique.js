// Ficha do jogo "Classifique" (#classifique). **Calibrar aqui.**
// Grupos de animais e como nascem vêm de fichas-jogos.js (ANIMAIS, NASCIMENTO); aqui ficam a alimentação
// e as figuras de cada animal.

// Alimentação (ci-cadeia-alimentar, EF04CI04): exemplos da lição + animais sem dúvida para o 5º ano.
export const ALIMENTACAO = {
  Herbívoro: ['boi', 'cavalo', 'carneiro', 'gafanhoto', 'coelho', 'girafa', 'zebra', 'vaca'],
  Carnívoro: ['onça', 'leão', 'jacaré', 'tubarão', 'águia', 'coruja', 'lobo'],
  Onívoro: ['ser humano', 'porco', 'galinha', 'urso', 'rato'],
};

// Ilustração em img/ciencias/<arquivo>.webp (mesmas do álbum dos animais).
export const FIGURA_IMG = {
  'tubarão': 'tubarao', sardinha: 'sardinha', 'peixe-palhaço': 'peixe-tropical', sapo: 'sapo', 'jacaré': 'jacare',
  tartaruga: 'tartaruga', cobra: 'serpente', lagartixa: 'lagarto', pato: 'pato', pinguim: 'pinguim', papagaio: 'papagaio',
  coruja: 'coruja', 'águia': 'aguia', baleia: 'baleia', morcego: 'morcego', cachorro: 'cachorro', golfinho: 'golfinho',
  gato: 'gato', cavalo: 'cavalo', macaco: 'macaco', 'onça': 'onca', aranha: 'aranha', borboleta: 'borboleta',
  caranguejo: 'caranguejo', abelha: 'abelha', formiga: 'formiga', polvo: 'polvo', caracol: 'caracol', lula: 'lula',
  minhoca: 'grupo-anelideo', 'estrela-do-mar': 'grupo-equinodermo',
};

// Sem ilustração: emoji (quem não tem nenhum dos dois aparece só com o nome).
export const FIGURA_EMOJI = {
  'rã': '🐸', perereca: '🐸', salamandra: '🦎', galinha: '🐔', lesma: '🐌', sanguessuga: '🪱', lombriga: '🪱',
  vaca: '🐄', coelho: '🐇', elefante: '🐘', 'ser humano': '🧑', boi: '🐂', carneiro: '🐑', gafanhoto: '🦗',
  'leão': '🦁', porco: '🐖', urso: '🐻', rato: '🐀', girafa: '🦒', zebra: '🦓', lobo: '🐺',
};
