// Balança de pratos clássica em estilo didático para o Laboratório de Medidas (EF05MA19).

const TAMANHOS_PESO = {
  1000: { l: 44, a: 32, rotulo: '1 kg', classe: 'med-peso-1000' },
  500: { l: 38, a: 27, rotulo: '500 g', classe: 'med-peso-500' },
  200: { l: 33, a: 23, rotulo: '200 g', classe: 'med-peso-200' },
  100: { l: 29, a: 20, rotulo: '100 g', classe: 'med-peso-100' },
};

const ESPACO_X = 3;
const ESPACO_Y = 2;
const LARGURA_MAX_FILA = 128;

function desenharPeso({ g, k, info, x, baseY }) {
  const { l, a, rotulo, classe } = info;
  const topoY = baseY - a;
  const alcaL = Math.max(10, Math.round(l * 0.34));
  const alcaX = x + (l - alcaL) / 2;
  const corpoY = topoY + 5;
  const corpoA = a - 5;
  const recuo = Math.max(2.5, l * 0.08);
  const textoY = corpoY + corpoA / 2 + 3.5;

  return `<g class="med-peso-svg ${classe}" data-k="${k}" tabindex="0" role="button" aria-label="Tirar ${rotulo}">
    <rect class="med-peso-alca" x="${alcaX.toFixed(1)}" y="${topoY.toFixed(1)}" width="${alcaL}" height="6" rx="3"/>
    <path class="med-peso-corpo" d="M${(x + recuo).toFixed(1)} ${corpoY.toFixed(1)} H${(x + l - recuo).toFixed(1)} L${(x + l).toFixed(1)} ${baseY.toFixed(1)} H${x.toFixed(1)} Z"/>
    <line class="med-peso-brilho" x1="${(x + recuo + 2).toFixed(1)}" y1="${(corpoY + 2.5).toFixed(1)}" x2="${(x + l - recuo - 2).toFixed(1)}" y2="${(corpoY + 2.5).toFixed(1)}"/>
    <text class="med-peso-texto" x="${(x + l / 2).toFixed(1)}" y="${textoY.toFixed(1)}" text-anchor="middle">${rotulo}</text>
  </g>`;
}

function montarPilhaPesos(pesos, centroX, basePratoY) {
  if (!pesos.length) return '';

  const filas = [[]];
  let larguraAtual = 0;

  pesos.forEach((g, k) => {
    const info = TAMANHOS_PESO[g] || TAMANHOS_PESO[100];
    const extra = filas[filas.length - 1].length ? ESPACO_X : 0;
    if (larguraAtual + extra + info.l > LARGURA_MAX_FILA && filas[filas.length - 1].length) {
      filas.push([]);
      larguraAtual = 0;
    }
    const separador = filas[filas.length - 1].length ? ESPACO_X : 0;
    filas[filas.length - 1].push({ g, k, info });
    larguraAtual += separador + info.l;
  });

  let baseY = basePratoY;
  return filas.map((fila) => {
    const larguraFila = fila.reduce((acc, item) => acc + item.info.l, 0) + ESPACO_X * (fila.length - 1);
    let x = centroX - larguraFila / 2;
    const alturaFila = Math.max(...fila.map((item) => item.info.a));

    const pecas = fila.map((item) => {
      const svgPeso = desenharPeso({ ...item, x, baseY });
      x += item.info.l + ESPACO_X;
      return svgPeso;
    }).join('');

    baseY -= alturaFila + ESPACO_Y;
    return pecas;
  }).join('');
}

function desenharConjuntoPrato(centro, dy, conteudo) {
  const cx = Number(centro); // número: com texto, `cx + 66` juntaria em vez de somar
  const topoHasteY = 74;
  const pratoY = 198;
  return `<g class="med-conjunto-prato" transform="translate(0 ${dy})">
    <circle class="med-argola" cx="${cx}" cy="${topoHasteY}" r="3.5"/>
    <path class="med-fio" d="M${cx} ${topoHasteY + 3} L${cx - 56} ${pratoY} M${cx} ${topoHasteY + 3} L${cx + 56} ${pratoY}"/>
    <circle class="med-pino-prato" cx="${cx - 56}" cy="${pratoY}" r="2.5"/>
    <circle class="med-pino-prato" cx="${cx + 56}" cy="${pratoY}" r="2.5"/>
    ${conteudo}
    <path class="med-prato" d="M${cx - 66} ${pratoY} H${cx + 66} C${cx + 62} ${pratoY + 18}, ${cx - 62} ${pratoY + 18}, ${cx - 66} ${pratoY} Z"/>
    <line class="med-prato-borda" x1="${cx - 64}" y1="${pratoY + 2}" x2="${cx + 64}" y2="${pratoY + 2}"/>
  </g>`;
}

export function balanca(pesos = [], emoji = '🛍️', inclinar = 0) {
  const angulo = Math.max(-8, Math.min(8, Number(inclinar) || 0));
  const rad = (angulo * Math.PI) / 180;
  const raioBraco = 108;
  const dx = (raioBraco * (1 - Math.cos(rad))).toFixed(2);
  const dy = (raioBraco * Math.sin(rad)).toFixed(2);

  const cxEsq = (72 + Number(dx)).toFixed(2);
  const cxDir = (288 - Number(dx)).toFixed(2);

  const produtoSvg = `<text class="med-produto-emoji" x="${cxEsq}" y="191" text-anchor="middle">${emoji}</text>`;
  const pesosSvg = montarPilhaPesos(pesos, Number(cxDir), 198);

  return `<svg class="med-svg med-balanca" viewBox="0 0 360 258" role="img" aria-label="Balança de pratos">
    <!-- Base e pedestal central -->
    <rect class="med-base-sombra" x="104" y="241" width="152" height="10" rx="5"/>
    <path class="med-base" d="M112 244 H248 L240 230 H120 Z"/>
    <rect class="med-base-degrau" x="136" y="220" width="88" height="11" rx="4"/>
    <path class="med-coluna" d="M171 220 L174 86 H186 L189 220 Z"/>
    <rect class="med-anel-coluna" x="169" y="152" width="22" height="6" rx="3"/>

    <!-- Mostrador de equilíbrio (arco graduado) -->
    <path class="med-arco-escala" d="M156 42 A28 28 0 0 1 204 42"/>
    <line class="med-marca-zero" x1="180" y1="30" x2="180" y2="39"/>
    <line class="med-marca-escala" x1="164" y1="35" x2="167" y2="41"/>
    <line class="med-marca-escala" x1="196" y1="35" x2="193" y2="41"/>

    <!-- Travessão articulado e ponteiro (fiel) -->
    <g transform="rotate(${angulo} 180 74)">
      <path class="med-braco" d="M72 74 Q126 67 180 68 Q234 67 288 74 L288 78 Q234 75 180 78 Q126 75 72 78 Z"/>
      <polygon class="med-fiel" points="176,69 180,35 184,69"/>
      <circle class="med-centro-externo" cx="180" cy="74" r="10"/>
      <circle class="med-centro-interno" cx="180" cy="74" r="4.5"/>
    </g>

    <!-- Prato esquerdo (produto) e prato direito (pesos empilhados) -->
    ${desenharConjuntoPrato(cxEsq, (-Number(dy)).toFixed(2), produtoSvg)}
    ${desenharConjuntoPrato(cxDir, Number(dy).toFixed(2), pesosSvg)}
  </svg>`;
}
