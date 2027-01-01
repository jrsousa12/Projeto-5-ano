// Recomposição das aprendizagens lida do relatório (funções puras): ponto de partida × situação atual × trilha.
import { descritor } from '../../app-aluna/js/motor/saeb.js';
import { PARTIDAS } from '../../app-aluna/js/motor/fichas-diagnostico.js';
import { faseDe, passosDe } from '../../app-aluna/js/motor/trilha.js';
import { doRelatorio } from '../../app-aluna/js/saeb-metas.js';

const MIN_COMPARAR = 4; // com menos questões que isso, ainda não dá para dizer se avançou ou caiu
const COMPLETA = passosDe(Infinity);
const CURTA = passosDe(0);

// Relatórios de versões antigas do app não trazem estes dados.
export const trazRecomposicao = (r) => Boolean(r.p || r.l);

function trilhaDe(dados, dia) {
  if (!dados) return null;
  const [passo, rever, voltas, desde, lembrar, concluida] = dados;
  const item = { passo, rever: Boolean(rever), voltas, desde, lembrar, concluida };
  const passos = CURTA.includes(passo) && passo !== 'cartoes' ? CURTA : COMPLETA;
  // Nos cartões iniciais ainda não se sabe se a trilha é a curta: total fica null.
  return { ...item, fase: faseDe(item, dia), numero: passos.indexOf(passo) + 1, total: passo === 'cartoes' ? null : passos.length };
}

const degrauDe = (d) => (d ? { rodadas: d[0], acertos: d[1], total: d[2], data: d[3] } : null);

function mudanca(partida, meta) {
  if (!partida || !meta || meta.n < MIN_COMPARAR) return '';
  if (partida.inicio.fraco && meta.nivel === 'dominada') return 'avancou';
  return !partida.inicio.fraco && meta.nivel === 'atencao' ? 'caiu' : '';
}

const ordem = ({ trilha }) => (!trilha ? 2 : { esperando: 1, concluida: 3 }[trilha.fase] ?? 0);

// Uma linha por descritor com ponto de partida ou trilha; primeiro quem está treinando agora.
export function recomposicao(r) {
  const metas = new Map(doRelatorio(r).map((x) => [x.cod, x.meta]));
  const cods = [...new Set([...Object.keys(r.p || {}), ...Object.keys(r.l || {})])].filter(descritor);
  const num = (c) => Number(c.split('-D')[1]);
  return cods.map((cod) => {
    const p = r.p?.[cod];
    const partida = p ? { inicio: PARTIDAS[p[0]], ultimo: PARTIDAS[p[1]], refeito: p[0] !== p[1], data: p[2] } : null;
    const meta = metas.get(cod) || null;
    return { cod, curto: descritor(cod).curto, partida, meta, poucas: Boolean(meta && meta.n < MIN_COMPARAR),
      mudou: mudanca(partida, meta), trilha: trilhaDe(r.l?.[cod], r.d), degrau: degrauDe(r.dg?.[cod]) };
  }).sort((a, b) => ordem(a) - ordem(b) || a.cod.slice(0, 2).localeCompare(b.cod.slice(0, 2)) || num(a.cod) - num(b.cod));
}
