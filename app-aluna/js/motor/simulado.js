// Simulado da prova e revisão-relâmpago da véspera (funções puras, sem tela).
// grupos = [{ aid, questoes: [...] }], um por assunto liberado da matéria (ou de todas).
import { embaralhar } from '../util/sorteio.js';
import { montarPratica } from './sessao.js';

export const TAMANHO_SIMULADO = 20;
export const CADERNO_RELAMPAGO = 10;

// Simulado: questões espalhadas por igual entre os assuntos (uma de cada por vez), sem repetir.
export function montarSimulado(grupos, n = TAMANHO_SIMULADO, aleatorio = Math.random) {
  const filas = embaralhar(grupos.filter((g) => g.questoes.length), aleatorio)
    .map((g) => ({ aid: g.aid, fila: embaralhar(g.questoes, aleatorio) }));
  const itens = [];
  while (itens.length < n && filas.some((f) => f.fila.length)) {
    for (const f of filas) {
      if (itens.length >= n) break;
      const q = f.fila.shift();
      if (q) itens.push({ id: q.id, assunto: f.aid });
    }
  }
  return embaralhar(itens, aleatorio);
}

// Relâmpago: até CADERNO_RELAMPAGO questões do caderno de erros dessa matéria (mesmo as que
// ainda não chegaram no dia) + 1 questão de cada assunto que ficou de fora.
export function montarRelampago(estado, grupos, aleatorio = Math.random) {
  const aids = new Set(grupos.map((g) => g.aid));
  const existe = new Set(grupos.flatMap((g) => g.questoes.map((q) => q.id)));
  const caderno = Object.entries(estado.caderno)
    .filter(([id, c]) => aids.has(c.assunto) && existe.has(id))
    .sort((a, b) => a[1].proxima.localeCompare(b[1].proxima))
    .slice(0, CADERNO_RELAMPAGO)
    .map(([id, c]) => ({ id, assunto: c.assunto }));
  const cobertos = new Set(caderno.map((x) => x.assunto));
  const umDeCada = grupos.filter((g) => !cobertos.has(g.aid) && g.questoes.length)
    .map((g) => ({ id: montarPratica(g.questoes, estado, 1, aleatorio)[0], assunto: g.aid }));
  return embaralhar([...caderno, ...umDeCada], aleatorio);
}

// Respostas do simulado ([{ assunto, certa }]) → acertos por assunto, do mais fraco ao mais forte.
export function resumoPorAssunto(respostas) {
  const mapa = new Map();
  for (const r of respostas) {
    const a = mapa.get(r.assunto) || { assunto: r.assunto, acertos: 0, total: 0 };
    a.total++;
    if (r.certa) a.acertos++;
    mapa.set(r.assunto, a);
  }
  return [...mapa.values()].sort((x, y) => x.acertos / x.total - y.acertos / y.total);
}
