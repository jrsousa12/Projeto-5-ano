// Desenhos para colorir (prêmio de cada matéria concluída). Cada parte pintável tem data-regiao;
// o resto (contornos, pupilas) é fixo. A Clau usa o acessório escolhido por cima (sem pintar).
// viewBox 0 0 120 120 em todos.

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
  peixe: {
    nome: 'Peixe-palhaço', materia: 'matematica',
    partes: [
      R('cauda', '<path d="M86 60 l24 -20 v40 z"/>'),
      R('barbatanas', '<path d="M44 42 q14 -22 30 -2 z M48 78 q10 16 22 2 z"/>'),
      R('corpo', '<ellipse cx="55" cy="60" rx="36" ry="22"/>'),
      R('listras', '<path d="M42 39 q-7 21 0 42 h9 q-7 -21 0 -42 z M68 40 q-6 20 0 40 h8 q-6 -20 0 -40 z"/>'),
      R('olho', '<circle cx="30" cy="55" r="6"/>'),
      R('bolhas', '<circle cx="12" cy="40" r="4"/><circle cx="8" cy="26" r="3"/><circle cx="14" cy="14" r="2.5"/>'),
    ],
    fixo: olhoFixo(30, 55, 2.5),
  },
  borboleta: {
    nome: 'Borboleta', materia: 'historia',
    partes: [
      R('asas de cima', '<path d="M58 56 C40 18 8 20 12 44 C14 60 36 64 58 60 z M62 56 C80 18 112 20 108 44 C106 60 84 64 62 60 z"/>'),
      R('asas de baixo', '<path d="M58 62 C36 66 22 92 38 98 C50 102 58 84 58 66 z M62 62 C84 66 98 92 82 98 C70 102 62 84 62 66 z"/>'),
      R('bolinhas', '<circle cx="30" cy="40" r="6"/><circle cx="90" cy="40" r="6"/><circle cx="42" cy="84" r="4.5"/><circle cx="78" cy="84" r="4.5"/>'),
      R('corpo', '<ellipse cx="60" cy="64" rx="5" ry="26"/>'),
    ],
    fixo: '<path d="M58 40 q-6 -16 -14 -20 M62 40 q6 -16 14 -20" fill="none" stroke="#222f5c" stroke-width="2" stroke-linecap="round"/>',
  },
  tartaruga: {
    nome: 'Tartaruga', materia: 'geografia',
    partes: [
      R('patas', '<ellipse cx="34" cy="80" rx="9" ry="6"/><ellipse cx="82" cy="80" rx="9" ry="6"/><path d="M18 70 l-10 4 l10 3 z"/>'),
      R('cabeça', '<circle cx="102" cy="64" r="11"/>'),
      R('casco', '<path d="M20 74 q0 -44 40 -44 q40 0 40 44 z"/>'),
      R('manchas', '<path d="M52 42 h16 l6 12 l-6 12 h-16 l-6 -12 z M30 62 l8 -10 l10 4 v14 h-16 z M90 62 l-8 -10 l-10 4 v14 h16 z"/>'),
      R('barriga', '<path d="M20 74 h80 q-4 8 -12 8 h-56 q-8 0 -12 -8 z"/>'),
    ],
    fixo: olhoFixo(106, 61, 2.2),
  },
  sapo: {
    nome: 'Sapo', materia: 'ciencias',
    partes: [
      R('folha', '<path d="M8 106 a52 11 0 1 0 104 0 a52 11 0 1 0 -104 0 z M60 106 l20 -9 l4 4 z"/>'),
      R('corpo', '<ellipse cx="60" cy="76" rx="38" ry="28"/>'),
      R('olhos', '<circle cx="42" cy="46" r="12"/><circle cx="78" cy="46" r="12"/>'),
      R('barriga', '<ellipse cx="60" cy="86" rx="22" ry="15"/>'),
      R('patas', '<path d="M22 96 q-8 6 2 10 h18 q-4 -8 -8 -10 z M98 96 q8 6 -2 10 h-18 q4 -8 8 -10 z"/>'),
    ],
    fixo: `${olhoFixo(42, 46, 4)}${olhoFixo(78, 46, 4)}<path d="M44 68 q16 10 32 0" fill="none" stroke="#222f5c" stroke-width="2.5" stroke-linecap="round"/>`,
  },
};

export const PALETA = ['#e8433b', '#f2a541', '#f6c343', '#3aa676', '#4cb6a0', '#2f80d1', '#3d4f8a', '#7a5cc0', '#e86aa6', '#8a5a3b', '#f7ead0', '#ffffff'];
