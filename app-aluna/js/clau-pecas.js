// Peças do desenho da Clau (SVG): olhos, asas, extras de cada expressão e acessórios.
export const COR = { corpo: '#3d4f8a', asa: '#2c3b6e', barriga: '#f7ead0', bico: '#f2a541', laco: '#e86aa6', olho: '#1d2340', ouro: '#f6c343', iris: '#e9b54a', rosto: '#5468ae', contorno: '#222f5c' };

export const EXPRESSOES = ['normal', 'feliz', 'festa', 'pensando', 'triste', 'incentivando', 'surpresa', 'dormindo', 'lendo', 'medalha'];

const brilho = (cx, cy) => `<circle cx="${cx + 1.5}" cy="${cy - 1.5}" r="1.6" fill="#fff"/><circle cx="${cx - 1.5}" cy="${cy + 1.5}" r=".8" fill="#fff" opacity=".7"/>`;

export function olhos(exp) {
  if (exp === 'feliz' || exp === 'festa' || exp === 'medalha') {
    return `<g class="olhos"><path d="M40 50 q6 -8 12 0" class="arco"/><path d="M68 50 q6 -8 12 0" class="arco"/></g>`;
  }
  if (exp === 'dormindo') return `<g class="olhos"><path d="M40 50 q6 6 12 0" class="arco"/><path d="M68 50 q6 6 12 0" class="arco"/></g>`;
  if (exp === 'surpresa') {
    const alvo = (cx) => `<circle cx="${cx}" cy="50" r="3.5" fill="${COR.olho}"/>${brilho(cx, 50)}`;
    return `<path d="M36 30 q10 -7 20 0" class="arco"/><path d="M64 30 q10 -7 20 0" class="arco"/>${alvo(46)}${alvo(74)}`;
  }
  const dx = exp === 'pensando' ? 3 : 0;
  const dy = exp === 'pensando' ? -3 : exp === 'triste' ? 3 : exp === 'lendo' ? 5 : 0;
  const pupila = (cx) => `<circle cx="${cx + dx}" cy="${50 + dy}" r="8" fill="${COR.iris}"/><circle cx="${cx + dx}" cy="${50 + dy}" r="5" fill="${COR.olho}"/>${brilho(cx + dx, 50 + dy)}`;
  const sobrancelha = exp === 'triste' ? `<path d="M36 41 l14 -5" class="arco"/><path d="M84 41 l-14 -5" class="arco"/>`
    : exp === 'incentivando' ? `<path d="M36 36 l14 4" class="arco"/><path d="M84 36 l-14 4" class="arco"/>` : '';
  return `${sobrancelha}<g class="olhos">${pupila(46)}${pupila(74)}</g>`;
}

const asa = (d) => `<path d="${d}" fill="${COR.asa}" stroke="${COR.contorno}" stroke-width="1" stroke-linejoin="round"/>`;
const ASA_E = 'M25 62 q-12 20 3 44 l5 -7 l3 8 l5 -10 l4 5 q4 -22 -2 -38 z';
const ASA_D = 'M95 62 q12 20 -3 44 l-5 -7 l-3 8 l-5 -10 l-4 5 q-4 -22 2 -38 z';

export function asas(exp) {
  if (exp === 'festa' || exp === 'surpresa') {
    return `${asa('M26 72 q-18 -18 -8 -40 l6 5 l2 -8 l5 8 l4 -3 q4 18 1 36 z')}${asa('M94 72 q18 -18 8 -40 l-6 5 l-2 -8 l-5 8 l-4 -3 q-4 18 -1 36 z')}`;
  }
  if (exp === 'incentivando') return `${asa(ASA_E)}${asa('M95 72 q18 -6 15 -32 l-6 4 l-1 -7 l-5 7 l-3 -3 q-8 12 -10 24 z')}`;
  if (exp === 'pensando') return `${asa(ASA_E)}${asa('M96 72 q6 -12 -10 -22 l-3 6 l-4 -5 q-4 12 0 22 z')}`;
  return `${asa(ASA_E)}${asa(ASA_D)}`;
}

const confete = `<g class="confete">
  <rect x="8" y="10" width="6" height="6" fill="#f6c343" transform="rotate(20 11 13)"/>
  <rect x="104" y="14" width="6" height="6" fill="#4cb6a0" transform="rotate(-15 107 17)"/>
  <circle cx="16" cy="34" r="3" fill="#e86aa6"/><circle cx="106" cy="38" r="3" fill="#7a5cc0"/>
  <rect x="96" y="2" width="5" height="5" fill="#e8743b"/></g>`;

const livro = `<path d="M32 90 q14 -7 28 2 q14 -9 28 -2 v17 q-14 -6 -28 2 q-14 -8 -28 -2 z" fill="#fff" stroke="#8a6d3b" stroke-width="2"/>
  <path d="M60 92 v17 M38 94 q8 -2 16 1 M38 100 q8 -2 16 1 M66 95 q8 -3 16 -1 M66 101 q8 -3 16 -1" fill="none" stroke="#b9a37a" stroke-width="1.2"/>`;

const medalha = `<path d="M50 76 l10 16 l10 -16" fill="none" stroke="#e8433b" stroke-width="5" stroke-linejoin="round"/>
  <circle cx="60" cy="98" r="10" fill="${COR.ouro}" stroke="#d29a12" stroke-width="2"/>
  <path d="M60 92 l1.8 4 l4.4 .5 l-3.3 3 l.9 4.3 l-3.8 -2.2 l-3.8 2.2 l.9 -4.3 l-3.3 -3 l4.4 -.5z" fill="#fff"/>`;

const zzz = `<g class="zzz" fill="${COR.asa}" font-family="sans-serif" font-weight="700">
  <text x="92" y="30" font-size="14">z</text><text x="100" y="18" font-size="11">z</text></g>`;

const brilhos = `<g class="confete"><path d="M104 40 l2 6 l6 2 l-6 2 l-2 6 l-2 -6 l-6 -2 l6 -2z" fill="${COR.ouro}"/>
  <path d="M14 46 l1.5 4 l4 1.5 l-4 1.5 l-1.5 4 l-1.5 -4 l-4 -1.5 l4 -1.5z" fill="${COR.ouro}"/></g>`;

const exclamacao = `<g class="confete" fill="${COR.laco}"><rect x="104" y="14" width="5" height="14" rx="2"/><circle cx="106.5" cy="34" r="3"/></g>`;

// Antes do corpo (atrás) e na frente (por cima da barriga).
export const extraAtras = (exp) => (exp === 'festa' ? confete : exp === 'incentivando' ? brilhos : exp === 'surpresa' ? exclamacao : exp === 'dormindo' ? zzz : '');
export const extraFrente = (exp) => (exp === 'lendo' ? livro : exp === 'medalha' ? medalha : '');

const LACO = `<path d="M70 22 l10 -6 l0 12 z M90 22 l-10 -6 l0 12 z" fill="${COR.laco}"/><circle cx="80" cy="22" r="3" fill="${COR.laco}"/>`;

// Acessórios da cabeça. `laco` é o padrão; os outros trocam o laço (óculos fica junto).
export const ACESSORIOS = {
  laco: { nome: 'Laço', desenho: LACO },
  oculos: { nome: 'Óculos', medalha: 'leitora', desenho: `${LACO}<g stroke="#2a2a33" stroke-width="2.2"><circle cx="46" cy="50" r="13.5" fill="#bfe3ff" fill-opacity=".2"/><circle cx="74" cy="50" r="13.5" fill="#bfe3ff" fill-opacity=".2"/><path d="M59 48 q1 -3 2 0 M32.5 48 l-6 -3 M87.5 48 l6 -3" fill="none" stroke-linecap="round"/></g>` },
  capelo: { nome: 'Capelo', medalha: 'tres-estrelas', desenho: `<path d="M41 22 v9 q19 7 38 0 v-9 z" fill="#2a2a33"/><path d="M26 19 l34 -12 l34 12 l-34 12 z" fill="#222" stroke="#444" stroke-width="1" stroke-linejoin="round"/><path d="M60 19 L88 22 v11" fill="none" stroke="${COR.ouro}" stroke-width="2.5"/><circle cx="88" cy="35" r="3" fill="${COR.ouro}"/>` },
  coroa: { nome: 'Coroa', medalha: 'cinco-assuntos', desenho: `<path d="M34 33 l4 -22 l11 11 l11 -17 l11 17 l11 -11 l4 22 z" fill="${COR.ouro}" stroke="#d29a12" stroke-width="2" stroke-linejoin="round"/><circle cx="38" cy="11" r="2.3" fill="${COR.laco}"/><circle cx="60" cy="5" r="2.3" fill="${COR.laco}"/><circle cx="82" cy="11" r="2.3" fill="${COR.laco}"/><circle cx="60" cy="26" r="2.8" fill="#4cb6a0"/>` },
  // Roupas do momento (motor/clau-momento.js): não aparecem para escolher no Perfil.
  touca: { nome: 'Touca de dormir', momento: true, desenho: `<path d="M34 30 q6 -24 30 -22 q20 2 32 18 l4 10 q-34 -10 -66 -6 z" fill="#5b6bb5" stroke="#3d4f8a" stroke-width="1.5"/><path d="M32 31 q30 -9 66 2" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round"/><circle cx="101" cy="36" r="5.5" fill="#fff"/>` },
  trevo: { nome: 'Trevo da sorte', momento: true, desenho: `${LACO}<g transform="translate(36 20)" fill="#3aa676" stroke="#2a7a55" stroke-width="1"><circle cx="-4" cy="-4" r="4.5"/><circle cx="4" cy="-4" r="4.5"/><circle cx="-4" cy="4" r="4.5"/><circle cx="4" cy="4" r="4.5"/><path d="M0 4 q2 8 6 10" fill="none" stroke-width="2"/></g>` },
  faixa: { nome: 'Faixa de campeã', medalha: 'dez-seguidos', desenho: `<path d="M33 31 q27 -12 54 0" fill="none" stroke="#e8433b" stroke-width="5.5" stroke-linecap="round"/><path d="M86 30 l4 11 l-6 -3 z M86 30 l9 6 l-5 3 z" fill="#e8433b"/>` },
};
