// Monta uma rodada de prática: primeiro as do caderno, depois as nunca vistas,
// depois as que foram vistas há mais tempo ou com mais erros.
import { embaralhar } from '../util/sorteio.js';

export const TAMANHO = 10;

export function montarPratica(questoes, estado, n = TAMANHO, aleatorio = Math.random) {
  const peso = (q) => {
    const r = estado.questoes[q.id];
    if (estado.caderno[q.id]) return 0;
    if (!r) return 1;
    return 2 + r.acertos - r.erros + r.vistas / 10;
  };
  const ordem = embaralhar(questoes, aleatorio)
    .map((q) => ({ q, p: peso(q) }))
    .sort((a, b) => a.p - b.p)
    .slice(0, Math.min(n, questoes.length))
    .map((x) => x.q);
  return embaralhar(ordem, aleatorio).map((q) => q.id);
}

// Rodada com questões escritas + até SORTEADAS questões de números sorteados (Matemática).
export const SORTEADAS = 3;

export function montarPraticaMista(escritas, sorteadas, estado, n = TAMANHO, aleatorio = Math.random) {
  const s = montarPratica(sorteadas, estado, Math.min(SORTEADAS, n), aleatorio);
  const e = montarPratica(escritas, estado, n - s.length, aleatorio);
  return embaralhar([...e, ...s], aleatorio);
}
