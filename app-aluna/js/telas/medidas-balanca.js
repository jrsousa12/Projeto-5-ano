// Balança de pratos do Laboratório de medidas (EF05MA19), no estilo das figuras de molde:
// braço curvo com ponteiro em cima, coluna creme, base de madeira, pratos de tigela e pesos de cilindro.
// Produto no prato da esquerda; pesos empilhados no da direita (tocar num peso tira).
// Só inclina depois de conferir. Nunca escreve o total de gramas. Cores em css/medidas-balanca.css.

// Largura e altura do corpo de cada peso (o pegador fica por cima, +9).
const PESOS = {
  1000: { l: 42, a: 30, rotulo: '1 kg' },
  500: { l: 36, a: 25, rotulo: '500 g' },
  200: { l: 31, a: 21, rotulo: '200 g' },
  100: { l: 28, a: 18, rotulo: '100 g' },
};
const PEGADOR = 9;
const ESPACO = 3;
const FILA_MAX = 128;
const PIVO = { x: 180, y: 70 };
const GANCHO = { x: 108, y: 8 }; // distância do gancho de cada prato até o pivô (braço reto)
const QUEDA = 112; // do gancho até a borda do prato
const n = (v) => v.toFixed(1);

function peso({ g, k, x, base }) {
  const { l, a, rotulo } = PESOS[g] || PESOS[100];
  const topo = base - a;
  const cx = x + l / 2;
  const pesc = Math.round(l * 0.3);
  const tampa = Math.round(l * 0.46);
  return `<g class="med-peso-svg med-peso-${g}" data-k="${k}" tabindex="0" role="button" aria-label="Tirar ${rotulo}">
    <rect class="med-peso-pegador" x="${n(cx - pesc / 2)}" y="${n(topo - 5)}" width="${pesc}" height="6"/>
    <rect class="med-peso-pegador" x="${n(cx - tampa / 2)}" y="${n(topo - PEGADOR)}" width="${tampa}" height="5" rx="2.5"/>
    <rect class="med-peso-corpo" x="${n(x)}" y="${n(topo)}" width="${l}" height="${a}" rx="4"/>
    <ellipse class="med-peso-topo" cx="${n(cx)}" cy="${n(topo + 1)}" rx="${n(l / 2 - 1.5)}" ry="2.2"/>
    <line class="med-peso-brilho" x1="${n(x + 5)}" y1="${n(topo + 6)}" x2="${n(x + 5)}" y2="${n(base - 4)}"/>
    <text class="med-peso-texto" x="${n(cx + 1)}" y="${n(topo + a / 2 + 4)}" text-anchor="middle">${rotulo}</text>
  </g>`;
}

// Arruma os pesos em filas (do maior para o menor, como chegam) e empilha uma fila sobre a outra.
function pilha(pesos, centro, borda) {
  const filas = [[]];
  let largura = 0;
  pesos.forEach((g, k) => {
    const l = (PESOS[g] || PESOS[100]).l;
    const fila = filas[filas.length - 1];
    if (fila.length && largura + ESPACO + l > FILA_MAX) { filas.push([]); largura = 0; }
    largura += (filas[filas.length - 1].length ? ESPACO : 0) + l;
    filas[filas.length - 1].push({ g, k });
  });
  let base = borda;
  return filas.map((fila) => {
    const total = fila.reduce((s, p) => s + (PESOS[p.g] || PESOS[100]).l, 0) + ESPACO * (fila.length - 1);
    let x = centro - total / 2;
    const alto = Math.max(...fila.map((p) => (PESOS[p.g] || PESOS[100]).a)) + PEGADOR;
    const html = fila.map((p) => { const s = peso({ ...p, x, base }); x += (PESOS[p.g] || PESOS[100]).l + ESPACO; return s; }).join('');
    base -= alto + 1;
    return html;
  }).join('');
}

// Prato pendurado no gancho (hx, hy): 3 fios que se juntam no gancho e uma tigela rasa.
function prato(hx, hy, conteudo) {
  const y = hy + QUEDA;
  return `<g class="med-conjunto-prato">
    <path class="med-fio" d="M${n(hx)} ${n(hy)} L${n(hx - 60)} ${n(y)} M${n(hx)} ${n(hy)} L${n(hx + 60)} ${n(y)} M${n(hx)} ${n(hy)} L${n(hx)} ${n(y - 5)}"/>
    <path class="med-prato" d="M${n(hx - 64)} ${n(y)} C${n(hx - 52)} ${n(y + 22)} ${n(hx + 52)} ${n(y + 22)} ${n(hx + 64)} ${n(y)} Z"/>
    <ellipse class="med-prato-borda" cx="${n(hx)}" cy="${n(y)}" rx="64" ry="4.5"/>
    ${conteudo}
    <circle class="med-gancho" cx="${n(hx)}" cy="${n(hy)}" r="3.2"/>
  </g>`;
}

// Gira um ponto em volta do pivô (mesma conta do braço girado).
function girar(dx, dy, rad) {
  return { x: PIVO.x + dx * Math.cos(rad) - dy * Math.sin(rad), y: PIVO.y + dx * Math.sin(rad) + dy * Math.cos(rad) };
}

export function balanca(pesos = [], emoji = '🛍️', inclinar = 0) {
  const angulo = Math.max(-8, Math.min(8, Number(inclinar) || 0));
  const rad = (angulo * Math.PI) / 180;
  const esq = girar(-GANCHO.x, GANCHO.y, rad);
  const dir = girar(GANCHO.x, GANCHO.y, rad);
  const produto = `<text class="med-produto-emoji" x="${n(esq.x)}" y="${n(esq.y + QUEDA - 2)}" text-anchor="middle">${emoji}</text>`;

  return `<svg class="med-svg med-balanca" viewBox="0 0 360 262" role="img" aria-label="Balança de pratos">
    <!-- Base de madeira em dois degraus, com pezinhos -->
    <rect class="med-madeira-escura" x="104" y="250" width="14" height="7" rx="2"/>
    <rect class="med-madeira-escura" x="242" y="250" width="14" height="7" rx="2"/>
    <rect class="med-madeira" x="94" y="234" width="172" height="17" rx="3"/>
    <rect class="med-madeira" x="120" y="219" width="120" height="16" rx="3"/>
    <path class="med-veio" d="M132 227 Q150 224 168 227 T204 227 M104 243 Q130 240 150 243 M200 243 Q226 240 252 243"/>

    <!-- Coluna creme com anéis -->
    <path class="med-creme" d="M162 220 Q170 212 171 200 L174 84 H186 L189 200 Q190 212 198 220 Z"/>
    <rect class="med-creme" x="166" y="196" width="28" height="8" rx="4"/>
    <rect class="med-creme" x="168" y="80" width="24" height="9" rx="4.5"/>
    <line class="med-brilho-coluna" x1="177" y1="92" x2="176" y2="192"/>

    <!-- Braço curvo com pontas enroladas e ponteiro (giram juntos no pivô) -->
    <g transform="rotate(${angulo} ${PIVO.x} ${PIVO.y})">
      <path class="med-braco-contorno" d="M64 62 Q63 77 72 77 C112 74 148 62 180 62 C212 62 248 74 288 77 Q297 77 296 62"/>
      <path class="med-braco" d="M64 62 Q63 77 72 77 C112 74 148 62 180 62 C212 62 248 74 288 77 Q297 77 296 62"/>
      <path class="med-ponteiro" d="M180 14 L186 30 Q188 56 180 68 Q172 56 174 30 Z"/>
      <circle class="med-creme" cx="180" cy="68" r="8"/>
      <circle class="med-pivo" cx="180" cy="68" r="3"/>
    </g>

    ${prato(esq.x, esq.y, produto)}
    ${prato(dir.x, dir.y, pilha(pesos, dir.x, dir.y + QUEDA))}
  </svg>`;
}
