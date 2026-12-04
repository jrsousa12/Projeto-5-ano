// Desenhos (SVG) dos instrumentos do Laboratório de medidas e os botões de cada um.
// Nenhum desenho escreve o valor marcado: a aluna precisa ler a escala (é isso que se treina).
// Cores pelas variáveis do tema (css/medidas.css).
import { COPO, milhar } from '../motor/medidas.js';

const svg = (vb, nome, miolo, classe = '') => `<svg class="med-svg ${classe}" viewBox="${vb}" role="img" aria-label="${nome}">${miolo}</svg>`;

// Régua de 10 cm: 3,4 px por milímetro, começa em x = 12. A fita colorida fica em cima.
function regua(v) {
  const x = (mm) => 14 + mm * 3.4;
  let riscos = '';
  for (let mm = 0; mm <= 100; mm++) {
    const h = mm % 10 === 0 ? 24 : mm % 5 === 0 ? 16 : 9;
    riscos += `<line class="med-risco" x1="${x(mm)}" y1="46" x2="${x(mm)}" y2="${46 + h}"/>`;
    if (mm % 10 === 0) riscos += `<text class="med-num grande" x="${x(mm)}" y="92" text-anchor="middle">${mm / 10}</text>`;
  }
  return svg('0 0 384 104', 'Régua em centímetros', `<rect class="med-corpo" x="2" y="44" width="380" height="56" rx="6"/>${riscos}
    <text class="med-unid" x="378" y="98" text-anchor="end">cm</text>
    ${v ? `<rect class="med-fita" x="${x(0)}" y="12" width="${v * 3.4}" height="26" rx="4"/>` : ''}
    <line class="med-guia" x1="${x(v)}" y1="6" x2="${x(v)}" y2="46"/>`);
}

// Jarra de 2 L com marcas de 250 em 250 mL (220 px de altura).
function jarra(v) {
  const y = (ml) => 240 - ml * 0.11;
  let marcas = '';
  for (let ml = COPO; ml <= 2000; ml += COPO) {
    marcas += `<line class="med-risco" x1="128" y1="${y(ml)}" x2="150" y2="${y(ml)}"/>
      <text class="med-num pequeno" x="156" y="${y(ml) + 4}">${milhar(ml)}</text>`;
  }
  return svg('0 0 230 252', 'Jarra com marcas em mililitros', `<path class="med-alca" d="M50 50 C10 50 10 150 50 150"/>
    ${v ? `<rect class="med-agua" x="52" y="${y(v)}" width="96" height="${v * 0.11}"/>` : ''}
    <path class="med-vidro" d="M50 14 L50 240 L150 240 L150 14"/>${marcas}
    <text class="med-unid" x="156" y="12">mL</text>`, 'med-jarra');
}

// Termômetro de 0 a 45 °C: 5,5 px por grau; 0 °C em y = 270.
function termometro(v) {
  const y = (t) => 270 - t * 5.5;
  let riscos = '';
  for (let t = 0; t <= 45; t++) {
    riscos += `<line class="med-risco" x1="${t % 5 ? 82 : 80}" y1="${y(t)}" x2="${t % 5 ? 90 : 96}" y2="${y(t)}"/>`;
    if (t % 5 === 0) riscos += `<text class="med-num pequeno" x="100" y="${y(t) + 4}">${t}</text>`;
  }
  return svg('0 0 150 320', 'Termômetro em graus Celsius', `<rect class="med-tubo" x="58" y="14" width="22" height="270" rx="11"/>
    <circle class="med-bulbo" cx="69" cy="292" r="20"/>
    <rect class="med-mercurio" x="63" y="${y(v)}" width="12" height="${285 - y(v)}"/>${riscos}
    <text class="med-unid" x="100" y="12">°C</text>`, 'med-termo');
}

// Relógio de ponteiros: v em minutos (0–719).
function relogio(v) {
  let marcas = '';
  for (let k = 0; k < 60; k++) {
    const a = (k * 6 * Math.PI) / 180;
    const r1 = k % 5 ? 92 : 86;
    marcas += `<line class="med-risco" x1="${(110 + r1 * Math.sin(a)).toFixed(1)}" y1="${(110 - r1 * Math.cos(a)).toFixed(1)}"
      x2="${(110 + 98 * Math.sin(a)).toFixed(1)}" y2="${(110 - 98 * Math.cos(a)).toFixed(1)}"/>`;
    if (k % 5 === 0) {
      marcas += `<text class="med-num" x="${(110 + 72 * Math.sin(a)).toFixed(1)}" y="${(117 - 72 * Math.cos(a)).toFixed(1)}" text-anchor="middle">${k / 5 || 12}</text>`;
    }
  }
  const ponteiro = (graus, tam, classe) => `<line class="${classe}" x1="110" y1="110" x2="110" y2="${110 - tam}" transform="rotate(${graus} 110 110)"/>`;
  return svg('0 0 220 220', 'Relógio de ponteiros', `<circle class="med-corpo" cx="110" cy="110" r="104"/>${marcas}
    ${ponteiro((v % 720) * 0.5, 48, 'med-hora')}${ponteiro((v % 60) * 6, 78, 'med-minuto')}<circle class="med-centro" cx="110" cy="110" r="6"/>`, 'med-relogio');
}

// Balança de pratos: produto no prato da esquerda, pesos (empilhados) no da direita.
// Só inclina depois de conferir (antes, ficaria fácil tentar até acertar). Tocar num peso do prato tira.
const TAM_PESO = { 1000: [40, 32], 500: [38, 28], 200: [36, 25], 100: [34, 23] };
const rotuloPeso = (g) => (g >= 1000 ? `${g / 1000} kg` : `${g} g`);
function pesosNoPrato(pesos, cx) {
  const linhas = [[]];
  let largura = 0;
  pesos.forEach((g, k) => {
    const w = TAM_PESO[g][0];
    if (largura + w > 124 && linhas.at(-1).length) { linhas.push([]); largura = 0; }
    linhas.at(-1).push({ g, k, w, h: TAM_PESO[g][1] });
    largura += w + 3;
  });
  let base = 178;
  return linhas.map((linha) => {
    const total = linha.reduce((a, p) => a + p.w + 3, -3);
    let x = cx - total / 2;
    const alto = Math.max(0, ...linha.map((p) => p.h));
    const html = linha.map(({ g, k, w, h }) => {
      const y = base - h;
      const peca = `<g class="med-peso-svg" data-k="${k}" tabindex="0" role="button" aria-label="Tirar ${rotuloPeso(g)}">
        <rect class="med-peso-alca" x="${x + w / 2 - 5}" y="${y}" width="10" height="6" rx="3"/>
        <path class="med-peso-corpo" d="M${x + 1} ${base} L${x + w - 1} ${base} L${x + w - 5} ${y + 5} L${x + 5} ${y + 5} Z"/>
        <text class="med-peso-texto" x="${x + w / 2}" y="${base - (h - 5) / 2 + 3.5}" text-anchor="middle">${rotuloPeso(g)}</text></g>`;
      x += w + 3;
      return peca;
    }).join('');
    base -= alto + 2;
    return html;
  }).join('');
}

function balanca(pesos = [], emoji = '🛍️', inclinar = 0) {
  const a = Math.max(-8, Math.min(8, inclinar));
  const d = (110 * Math.sin((a * Math.PI) / 180)).toFixed(1);
  const prato = (cx, dy, miolo) => `<g transform="translate(0 ${dy})">
    <path class="med-fio" d="M${cx} 40 L${cx - 56} 180 M${cx} 40 L${cx + 56} 180"/>${miolo}
    <path class="med-prato" d="M${cx - 62} 180 Q${cx} 206 ${cx + 62} 180 Z"/></g>`;
  return svg('0 0 360 232', 'Balança de pratos', `<rect class="med-corpo" x="130" y="214" width="100" height="14" rx="6"/>
    <rect class="med-coluna" x="174" y="40" width="12" height="176" rx="4"/>
    <g transform="rotate(${a} 180 40)"><line class="med-braco" x1="70" y1="40" x2="290" y2="40"/>
      <path class="med-fiel" d="M176 40 L180 6 L184 40 Z"/></g><circle class="med-centro" cx="180" cy="40" r="7"/>
    ${prato(70, -d, `<text x="70" y="176" font-size="46" text-anchor="middle">${emoji}</text>`)}
    ${prato(290, d, pesosNoPrato(pesos, 290))}`, 'med-balanca');
}

export const DESENHOS = { regua, jarra, termometro, relogio, balanca };

export const BOTOES = {
  regua: [[-10, '−1 cm'], [10, '+1 cm'], [-1, '−1 mm'], [1, '+1 mm']],
  jarra: [[-COPO, '🥛 Tirar um copo'], [COPO, '🥛 Pôr um copo']],
  termometro: [[-5, '−5 °C'], [5, '+5 °C'], [-1, '−1 °C'], [1, '+1 °C']],
  relogio: [[-60, '−1 hora'], [60, '+1 hora'], [-5, '−5 min'], [5, '+5 min']],
};

export const NOMES = { regua: '📏 Régua', balanca: '⚖️ Balança', jarra: '🥛 Jarra', termometro: '🌡️ Termômetro', relogio: '🕐 Relógio' };
