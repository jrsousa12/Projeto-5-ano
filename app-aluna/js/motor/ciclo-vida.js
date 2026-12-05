// Motor do "Ciclo de vida do sapo" (#ciclo): uma rodada por etapa (pergunta sorteada da ficha)
// + a rodada final de pôr as etapas em ordem. Sem DOM. Dados: fichas-ciclo.js.
import { embaralhar } from '../util/sorteio.js';
import { ETAPAS_CICLO } from './fichas-ciclo.js';

export const RODADAS_CICLO = ETAPAS_CICLO.length + 1;

export function montarRodadasCiclo(aleatorio = Math.random) {
  const itens = ETAPAS_CICLO.map((etapa, n) => {
    const q = etapa.perguntas[Math.floor(aleatorio() * etapa.perguntas.length)];
    return { tipo: 'etapa', n, etapa: etapa.id, pergunta: q.p, certa: q.alt[0], opcoes: embaralhar(q.alt, aleatorio), porque: q.porque };
  });
  let ordem = embaralhar(ETAPAS_CICLO.map((e) => e.id), aleatorio);
  if (ordem.every((id, k) => id === ETAPAS_CICLO[k].id)) ordem = [...ordem.slice(1), ordem[0]]; // nunca já pronta
  itens.push({ tipo: 'ordem', embaralhadas: ordem });
  return itens;
}

// Rodada de ordem: a etapa tocada é a próxima certa?
export const proximaCerta = (colocadas) => ETAPAS_CICLO[colocadas.length]?.id;
export const etapaPorId = (id) => ETAPAS_CICLO.find((e) => e.id === id);
