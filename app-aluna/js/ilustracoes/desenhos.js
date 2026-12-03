// Desenhos em SVG para o que não tem emoji (ou cujo emoji confunde): equinodermos, vermes, lesma, coluna.
const svg = (vb, corpo, rotulo) => `<svg viewBox="${vb}" role="img" aria-label="${rotulo}" class="il-svg">${corpo}</svg>`;

// Estrela-do-mar: 5 braços com pontinhos (espinhos).
const pontos = [0, 72, 144, 216, 288].map((g) => {
  const r = (g - 90) * Math.PI / 180;
  return [18, 30].map((d) => `<circle cx="${50 + d * Math.cos(r)}" cy="${50 + d * Math.sin(r)}" r="2.2" fill="#fff6"/>`).join('');
}).join('');
const estrela = svg('0 0 100 100', `<path d="M50 6 L61 38 L95 38 L67 58 L78 92 L50 71 L22 92 L33 58 L5 38 L39 38 Z"
  fill="#f08a4b" stroke="#c4602a" stroke-width="3" stroke-linejoin="round"/>${pontos}`, 'estrela-do-mar');

// Ouriço-do-mar: bola com muitos espinhos.
const espinhos = Array.from({ length: 24 }, (_, i) => {
  const r = (i * 15) * Math.PI / 180;
  return `<line x1="${50 + 22 * Math.cos(r)}" y1="${55 + 22 * Math.sin(r)}" x2="${50 + 42 * Math.cos(r)}" y2="${55 + 40 * Math.sin(r)}"/>`;
}).join('');
const ourico = svg('0 0 100 100', `<g stroke="#5a2e7a" stroke-width="3" stroke-linecap="round">${espinhos}</g>
  <circle cx="50" cy="55" r="24" fill="#7b3fa6"/>`, 'ouriço-do-mar');

// Minhoca: corpo cilíndrico dividido em anéis.
const aneis = Array.from({ length: 11 }, (_, i) => `<line x1="${18 + i * 6.5}" y1="22" x2="${18 + i * 6.5}" y2="38"/>`).join('');
const minhoca = svg('0 0 100 60', `<rect x="6" y="20" width="88" height="20" rx="10" fill="#e48a8a"/>
  <g stroke="#b85c5c" stroke-width="1.6">${aneis}</g><circle cx="88" cy="28" r="2" fill="#7a3b3b"/>`, 'minhoca, corpo com anéis');

// Lombriga: corpo cilíndrico liso, com as pontas finas (afiladas).
const lombriga = svg('0 0 100 60', `<path d="M4 30 Q20 21 50 22 Q80 21 96 30 Q80 39 50 38 Q20 39 4 30 Z" fill="#efe2c8" stroke="#b9a37a" stroke-width="2"/>`,
  'lombriga, corpo liso com pontas finas');

// Lesma: molusco sem concha.
const lesma = svg('0 0 100 60', `<path d="M8 46 Q10 30 34 28 Q60 24 80 32 Q92 36 92 46 Z" fill="#c99a5b" stroke="#8a6532" stroke-width="2"/>
  <line x1="82" y1="32" x2="88" y2="14" stroke="#8a6532" stroke-width="2.5"/><line x1="77" y1="31" x2="78" y2="16" stroke="#8a6532" stroke-width="2.5"/>
  <circle cx="88" cy="13" r="2.5" fill="#3b2a12"/><circle cx="78" cy="15" r="2.5" fill="#3b2a12"/>`, 'lesma, molusco sem concha');

// Coluna vertebral: crânio + vértebras (pequenos ossos em fila).
const vertebras = Array.from({ length: 9 }, (_, i) => `<rect x="${58 + i * 15}" y="40" width="12" height="16" rx="4"/>`).join('');
const coluna = svg('0 0 200 92', `<g fill="#f4ecdc" stroke="#9c8a66" stroke-width="2">
  <ellipse cx="32" cy="46" rx="26" ry="22"/>${vertebras}</g>
  <circle cx="24" cy="42" r="6" fill="#9c8a66"/>
  <text x="32" y="86" text-anchor="middle">crânio</text>
  <text x="125" y="30" text-anchor="middle">vértebras</text>
  <path d="M60 62 h134" stroke="#3aa676" stroke-width="2.5" fill="none"/>
  <text x="125" y="78" text-anchor="middle" fill="#2e8a60">coluna vertebral</text>`, 'crânio e coluna vertebral formada por vértebras');

export const DESENHOS = { estrela, ourico, minhoca, lombriga, lesma, coluna };
