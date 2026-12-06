// Varredura: trechos de código copiados entre arquivos (6+ linhas iguais seguidas).
import { CODIGO, ler } from './arquivos.js';

const JANELA = 6;
const normalizar = (l) => l.trim().replace(/\s+/g, ' ');
const conta = (l) => l.length >= 12 && !/^(\/\/|\*|\/\*|import |export \{|\}|\)|\];?$)/.test(l);

export function conferirDuplicadas(raiz, arquivos) {
  const vistos = new Map(); // trecho → primeiro lugar
  const pares = new Map(); // "a|b" → { a, b, linhaA, linhaB, n }
  for (const f of arquivos.filter((x) => CODIGO.test(x) && !/(^|\/)sw\.js$/.test(x))) {
    const linhas = ler(raiz, f).split('\n').map((l, i) => ({ t: normalizar(l), i: i + 1 })).filter((l) => conta(l.t));
    for (let k = 0; k + JANELA <= linhas.length; k++) {
      const chave = linhas.slice(k, k + JANELA).map((l) => l.t).join('\n');
      const antes = vistos.get(chave);
      if (!antes) { vistos.set(chave, { f, i: linhas[k].i }); continue; }
      if (antes.f === f) continue;
      const id = `${antes.f}|${f}`;
      const p = pares.get(id) || { a: antes.f, b: f, linhaA: antes.i, linhaB: linhas[k].i, n: 0 };
      p.n++; pares.set(id, p);
    }
  }
  return [...pares.values()].map((p) => ({ tipo: 'aviso', grupo: 'Código repetido', arquivo: `${p.b}:${p.linhaB}`,
    msg: `${p.n + JANELA - 1}+ linhas iguais a ${p.a}:${p.linhaA} (virar uma peça comum)` }));
}
