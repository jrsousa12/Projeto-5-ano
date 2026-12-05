// Desenhos animados (SVG) das etapas do ciclo de vida do sapo. A animação fica em css/ciclo.css (prefixo cic-).
// Ilustração = cartão claro (cores fixas dentro do SVG, como as outras ilustrações).

const AGUA = '<rect x="0" y="0" width="200" height="130" fill="#e6f6ff"/><path d="M0 46 Q25 40 50 46 T100 46 T150 46 T200 46 V130 H0 Z" fill="#9fd8f5" class="cic-onda"/>';
const PLANTA = '<path d="M14 130 Q10 95 20 70 M22 130 Q26 100 34 84" stroke="#4caf50" stroke-width="4" fill="none" stroke-linecap="round"/>';

const OLHO = (x, y) => `<circle cx="${x}" cy="${y}" r="3.2" fill="#fff"/><circle cx="${x + 0.8}" cy="${y}" r="1.7" fill="#222"/>`;

function ovos() {
  const pos = [[90, 80], [102, 76], [114, 82], [96, 92], [108, 92], [120, 94], [84, 92], [102, 104], [114, 106], [90, 104]];
  const bolhas = pos.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="7" fill="#ffffffaa" stroke="#7fb8d6"/><circle cx="${x}" cy="${y}" r="2.8" fill="#333"/>`).join('');
  return `${AGUA}${PLANTA}<g class="cic-ovos">${bolhas}</g>`;
}

// Girino: cabeça oval + cauda que balança. pernas = 0 (sem), 1 (com pernas de trás e da frente).
function girino(pernas) {
  const cauda = pernas
    ? '<path class="cic-cauda" d="M86 88 Q70 82 60 90 Q70 94 86 92 Z" fill="#5d6b3a"/>'
    : '<path class="cic-cauda" d="M84 88 Q62 76 44 90 Q62 100 84 93 Z" fill="#4a5530"/>';
  const membros = pernas
    ? '<path d="M98 98 l-6 10 l-5 1 M104 98 l3 10 l5 1" stroke="#5d6b3a" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M110 96 l4 7" stroke="#5d6b3a" stroke-width="2.6" stroke-linecap="round"/>'
    : '';
  return `${AGUA}${PLANTA}<g class="cic-nada">${cauda}${membros}
    <ellipse cx="102" cy="90" rx="18" ry="12" fill="${pernas ? '#6b7a40' : '#4a5530'}"/>${OLHO(112, 86)}
    <circle class="cic-bolha" cx="124" cy="84" r="2.5" fill="none" stroke="#5aa9d6"/></g>`;
}

function adulto() {
  return `<rect x="0" y="0" width="200" height="130" fill="#e6f6ff"/>
    <path d="M0 96 Q50 90 100 96 T200 96 V130 H0 Z" fill="#9fd8f5" class="cic-onda"/>
    <path d="M60 100 Q100 70 150 100 Z" fill="#a1887f"/>${PLANTA}
    <g class="cic-sapo">
      <ellipse cx="104" cy="74" rx="26" ry="16" fill="#5f8f3a"/>
      <ellipse class="cic-papo" cx="104" cy="82" rx="12" ry="6" fill="#d9e8b0"/>
      <path d="M80 82 q-8 6 -4 12 h10 M128 82 q8 6 4 12 h-10" stroke="#4d7a2e" stroke-width="5" fill="none" stroke-linecap="round"/>
      <circle cx="94" cy="60" r="6" fill="#5f8f3a"/><circle cx="114" cy="60" r="6" fill="#5f8f3a"/>${OLHO(93, 59)}${OLHO(113, 59)}
      <path d="M96 72 q8 5 16 0" stroke="#2f4f1c" stroke-width="1.6" fill="none"/>
    </g>`;
}

const DESENHOS = { ovos, girino: () => girino(0), pernas: () => girino(1), adulto };

export function desenhoEtapa(id, classe = '') {
  return `<svg class="cic-svg ${classe}" viewBox="0 0 200 130" role="img" aria-hidden="true" focusable="false">${DESENHOS[id]()}</svg>`;
}
