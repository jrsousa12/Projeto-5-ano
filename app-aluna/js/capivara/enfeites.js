// Os prêmios do app (os mesmos da corujinha, ver clau-pecas.js) vestidos na capivara: id → SVG por cima do desenho.
// Lugares e medidas: ver roupas.js (320×320; olhos em 110,138 e 212,138; topo da cabeça por volta de y = 80).
import { capivaraRoupas } from './roupas.js';

const CAPELO = '<g><path d="M118,66 v24 q42,16 84,0 v-24 z" fill="#2a2a33"/><path d="M84,62 l76,-28 l76,28 l-76,28 z" fill="#222" stroke="#444" stroke-width="2" stroke-linejoin="round"/>' +
  '<path d="M160,62 L222,68 v30" fill="none" stroke="#F7C843" stroke-width="5"/><circle cx="222" cy="104" r="7" fill="#F7C843"/></g>';
const TOUCA = '<g><path d="M106,92 q14,-56 66,-52 q46,5 72,42 l9,22 q-74,-24 -147,-12 z" fill="#5b6bb5" stroke="#3d4f8a" stroke-width="2"/>' +
  '<path d="M104,94 q66,-20 150,6" fill="none" stroke="#fff" stroke-width="11" stroke-linecap="round"/><circle cx="254" cy="106" r="13" fill="#fff"/></g>';
const TREVO = '<g transform="translate(206 84)" fill="#3aa676" stroke="#2a7a55" stroke-width="2"><circle cx="-10" cy="-10" r="11"/><circle cx="10" cy="-10" r="11"/>' +
  '<circle cx="-10" cy="10" r="11"/><circle cx="10" cy="10" r="11"/><path d="M0,10 q4,18 14,24" fill="none" stroke-width="4"/></g>';
const FAIXA = '<g><path d="M92,106 q68,-28 136,0" fill="none" stroke="#e8433b" stroke-width="14" stroke-linecap="round"/><path d="M228,104 l12,28 l-18,-8 z M228,104 l26,14 l-14,10 z" fill="#e8433b"/></g>';

// cabeca: troca a laranja (e o chapéu de festa); extra: desenhado junto, sem tirar a laranja.
export const ENFEITES = {
  laco: { extra: capivaraRoupas.peca('laco') },
  oculos: { extra: capivaraRoupas.peca('redondos') },
  capelo: { cabeca: CAPELO },
  coroa: { cabeca: capivaraRoupas.peca('coroa') },
  touca: { cabeca: TOUCA },
  trevo: { cabeca: TREVO },
  faixa: { extra: FAIXA },
};
