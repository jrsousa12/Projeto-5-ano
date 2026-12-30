// Ficha da Minha jornada (calibrar aqui): cada estrela ganha = 1 casinha; 10 casinhas = 1 trecho com paisagem própria.
// Depois da última paisagem, a trilha recomeça. Cores do céu e do chão ficam em css/jornada.css (classe = id).
export const CASAS = 10;
export const PAISAGENS = [
  { id: 'floresta', nome: 'Floresta', emoji: '🌳', enfeites: ['🌳', '🍄', '🌲', '🦋'] },
  { id: 'rio', nome: 'Rio', emoji: '🏞️', enfeites: ['🐟', '🐸', '🦆', '🪷'] },
  { id: 'montanha', nome: 'Montanha', emoji: '⛰️', enfeites: ['⛰️', '🦅', '🌲', '❄️'] },
  { id: 'praia', nome: 'Praia', emoji: '🏖️', enfeites: ['🐚', '🦀', '🌴', '⛱️'] },
  { id: 'fazenda', nome: 'Fazenda', emoji: '🌻', enfeites: ['🌻', '🐄', '🐔', '🌽'] },
  { id: 'ceu', nome: 'Céu', emoji: '☁️', enfeites: ['☁️', '🌈', '🎈', '⭐'] },
];
