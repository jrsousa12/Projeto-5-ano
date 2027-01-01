// Roupinhas da capivara (SVG, 320×320, mesmas medidas de desenho.js): uma peça por lugar.
// Lugares: cabeca (troca a laranja/chapéu de festa), rosto (por cima dos olhos) e pescoco (embaixo do queixo).
// Lista, nomes e estrelas de cada peça: o Ler e Brincar. 
export const capivaraRoupas = (function () {
  const bola = (cx, cy, r, cor, extra) => '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="' + cor + '"' + (extra || '') + '/>';

  const PECAS = {
    // Cabeça
    bone: '<g><path d="M106,94 Q108,44 160,40 Q212,44 214,94 Q160,84 106,94 Z" fill="#E5484D" stroke="#B3262B" stroke-width="2"/>' +
      '<path d="M178,90 Q232,78 252,98 Q226,108 180,100 Z" fill="#C7343A" stroke="#9E2027" stroke-width="2"/>' +
      '<path d="M160,42 L160,88" stroke="#B3262B" stroke-width="2" opacity=".6"/>' + bola(160, 41, 6, '#F7F7F7') + '</g>',
    flor: '<g transform="translate(204 86)">' +
      [0, 72, 144, 216, 288].map(a => '<ellipse cx="0" cy="-13" rx="9" ry="13" fill="#F7A1C4" stroke="#E07AA6" stroke-width="1.5" transform="rotate(' + a + ')"/>').join('') +
      bola(0, 0, 8, '#FFD54A', ' stroke="#E6B422" stroke-width="1.5"') + '</g>',
    palha: '<g><ellipse cx="160" cy="88" rx="84" ry="15" fill="#E9C26F" stroke="#B98A34" stroke-width="2"/>' +
      '<path d="M116,88 Q116,44 160,42 Q204,44 204,88 Z" fill="#F2D28B" stroke="#B98A34" stroke-width="2"/>' +
      '<path d="M117,76 Q160,66 203,76 L204,88 Q160,78 116,88 Z" fill="#E96B8A"/>' + bola(196, 80, 7, '#FFF3F6') + '</g>',
    coroa: '<g><path d="M116,90 L114,48 L138,70 L160,38 L182,70 L206,48 L204,90 Q160,82 116,90 Z" fill="#F7C843" stroke="#C9962B" stroke-width="2.5" stroke-linejoin="round"/>' +
      bola(114, 46, 5, '#F7C843', ' stroke="#C9962B" stroke-width="2"') + bola(160, 36, 5.5, '#F7C843', ' stroke="#C9962B" stroke-width="2"') +
      bola(206, 46, 5, '#F7C843', ' stroke="#C9962B" stroke-width="2"') +
      bola(138, 80, 5, '#E5484D') + bola(160, 77, 6, '#4C9BE8') + bola(182, 80, 5, '#3DBB7A') + '</g>',
    // Rosto (olhos em 110,138 e 212,138)
    escuros: '<g><circle cx="110" cy="138" r="21" fill="#1F2937" fill-opacity=".82" stroke="#111827" stroke-width="4"/>' +
      '<circle cx="212" cy="138" r="21" fill="#1F2937" fill-opacity=".82" stroke="#111827" stroke-width="4"/>' +
      '<path d="M131,134 Q161,124 191,134" stroke="#111827" stroke-width="4" fill="none"/>' +
      '<path d="M98,128 L106,124 M200,128 L208,124" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".8"/></g>',
    redondos: '<g fill="#fff" fill-opacity=".18" stroke="#7C4DFF" stroke-width="4"><circle cx="110" cy="138" r="20"/><circle cx="212" cy="138" r="20"/>' +
      '<path d="M130,136 Q161,126 192,136" fill="none"/></g>',
    // Pescoço (queixo por volta de y = 228)
    laco: '<g><path d="M160,234 L128,218 Q122,234 128,250 Z" fill="#E5484D" stroke="#B3262B" stroke-width="2" stroke-linejoin="round"/>' +
      '<path d="M160,234 L192,218 Q198,234 192,250 Z" fill="#E5484D" stroke="#B3262B" stroke-width="2" stroke-linejoin="round"/>' +
      bola(160, 234, 8, '#C7343A', ' stroke="#B3262B" stroke-width="2"') + '</g>',
    cachecol: '<g><path d="M100,222 Q160,250 220,222 L222,240 Q160,270 98,240 Z" fill="#4C9BE8" stroke="#2F6FB5" stroke-width="2"/>' +
      '<path d="M186,244 L200,300 L178,302 L168,250 Z" fill="#4C9BE8" stroke="#2F6FB5" stroke-width="2"/>' +
      '<path d="M120,236 L124,252 M150,244 L152,260 M180,242 L178,258 M190,280 L180,282" stroke="#fff" stroke-width="4" opacity=".7"/></g>',
    medalha: '<g><path d="M128,222 L160,262 L192,222" stroke="#3B82F6" stroke-width="7" fill="none" stroke-linejoin="round"/>' +
      bola(160, 268, 16, '#F7C843', ' stroke="#C9962B" stroke-width="3"') +
      '<path d="M160,258 L163,265 L170,265 L164.5,269.5 L166.5,277 L160,272.5 L153.5,277 L155.5,269.5 L150,265 L157,265 Z" fill="#fff"/></g>'
  };

  // Peça pelo nome ('' se não houver)
  const peca = id => PECAS[id] || '';
  return { peca, PECAS };
})();
