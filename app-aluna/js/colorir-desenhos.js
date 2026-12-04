// Desenhos para colorir (prêmio de cada matéria concluída). A Clau é desenhada aqui (partes com nome, viewBox 120,
// acessório escolhido por cima, sem pintar); os outros vêm em arquivo .svg (viewBox 300) do projeto Ler-e-Brincar.

const R = (regiao, forma) => ({ regiao, forma });
const olhoFixo = (cx, cy, r = 3.5) => `<circle cx="${cx}" cy="${cy}" r="${r}" fill="#1d2340"/><circle cx="${cx + 1.2}" cy="${cy - 1.2}" r="1.2" fill="#fff"/>`;

export const DESENHOS = {
  clau: {
    nome: 'Clau, a corujinha', materia: 'portugues',
    partes: [
      R('orelhas', '<path d="M30 32 l5 -22 l14 16 z M90 32 l-5 -22 l-14 16 z"/>'),
      R('corpo', '<ellipse cx="60" cy="68" rx="39" ry="45"/>'),
      R('rosto', '<path d="M60 24 C34 24 24 44 29 60 C34 72 48 70 60 66 C72 70 86 72 91 60 C96 44 86 24 60 24 z"/>'),
      R('asas', '<path d="M25 62 q-12 20 3 44 l5 -7 l3 8 l5 -10 l4 5 q4 -22 -2 -38 z M95 62 q12 20 -3 44 l-5 -7 l-3 8 l-5 -10 l-4 5 q-4 -22 2 -38 z"/>'),
      R('barriga', '<ellipse cx="60" cy="84" rx="25" ry="26"/>'),
      R('olhos', '<circle cx="46" cy="50" r="12.5"/><circle cx="74" cy="50" r="12.5"/>'),
      R('íris', '<circle cx="46" cy="50" r="8"/><circle cx="74" cy="50" r="8"/>'),
      R('bico', '<path d="M55 60 l5 9 l5 -9 z"/>'),
      R('pés', '<path d="M41 112 l3 -8 l4 8 z M48 112 l1 -8 l4 8 z M65 112 l3 -8 l4 8 z M72 112 l1 -8 l4 8 z"/>'),
    ],
    fixo: `${olhoFixo(46, 50)}${olhoFixo(74, 50)}`,
  },
  // Desenhos do projeto Ler-e-Brincar (conteudo/colorir.js): cada parte branca é uma região "p<n>", na ordem do arquivo.
  peixe: { nome: 'Peixe', materia: 'matematica', arquivo: 'img/colorir/peixe.svg', regioes: 29 },
  borboleta: { nome: 'Borboleta', materia: 'historia', arquivo: 'img/colorir/borboleta.svg', regioes: 142 },
  tartaruga: { nome: 'Tartaruga', materia: 'geografia', arquivo: 'img/colorir/tartaruga.svg', regioes: 111 },
  sapo: { nome: 'Sapo', materia: 'ciencias', arquivo: 'img/colorir/sapo.svg', regioes: 41 },
};

export const PALETA = ['#e8433b', '#f2a541', '#f6c343', '#3aa676', '#4cb6a0', '#2f80d1', '#3d4f8a', '#7a5cc0', '#e86aa6', '#8a5a3b', '#f7ead0', '#ffffff'];
