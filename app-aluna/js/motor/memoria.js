// Jogo da Memória: pares (termo ↔ significado, ou animal ↔ grupo) viram cartas embaralhadas.
// Recorde = menor número de jogadas (estado.recordes['mem-<id>']).
import { embaralhar } from '../util/sorteio.js';

export const PARES_MEMORIA = 6;

export function montarMemoria(pares, aleatorio = Math.random) {
  const escolhidos = embaralhar(pares, aleatorio).slice(0, PARES_MEMORIA);
  const cartas = escolhidos.flatMap(([a, b], par) => [{ par, lado: 'a', texto: a }, { par, lado: 'b', texto: b }]);
  return embaralhar(cartas, aleatorio).map((c, i) => ({ ...c, i }));
}

export const formamPar = (x, y) => x.par === y.par && x.lado !== y.lado;

export function registrarMemoria(estado, id, jogadas) {
  const r = (estado.recordes ||= {});
  const k = `mem-${id}`;
  const bateu = !r[k] || jogadas < r[k];
  if (bateu) r[k] = jogadas;
  return bateu;
}
