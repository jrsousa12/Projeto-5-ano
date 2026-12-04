// Escolhe os testes ligados aos arquivos alterados, pela ficha fichas/mapa-testes.json.
// Regra: soma os testes de todas as regras que casam; arquivo sem regra → todos os testes.
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

export const ARQ_MAPA = join(fileURLToPath(import.meta.url), '..', '..', 'fichas', 'mapa-testes.json');
export const lerMapa = (arq = ARQ_MAPA) => JSON.parse(readFileSync(arq, 'utf8'));

// Padrão simples: '**' = qualquer caminho, '*' = qualquer nome dentro de uma pasta.
export function casa(padrao, arquivo) {
  const re = padrao.replace(/[.+^${}()|[\]\\]/g, '\\$&')
    .replace(/\*\*\//g, '\u0001').replace(/\*\*/g, '\u0002').replace(/\*/g, '[^/]*')
    .replace(/\u0001/g, '(?:.*/)?').replace(/\u0002/g, '.*');
  return new RegExp(`^${re}$`).test(arquivo);
}

// Devolve { testes: [nomes], semRegra: [arquivos] }.
export function escolherTestes(arquivos, mapa = lerMapa()) {
  const todos = Object.keys(mapa.testes);
  const escolhidos = new Set();
  const semRegra = [];
  for (const arq of arquivos) {
    const regras = mapa.regras.filter((r) => casa(r.padrao, arq));
    if (!regras.length) semRegra.push(arq);
    regras.forEach((r) => r.testes.forEach((t) => escolhidos.add(t)));
  }
  if (semRegra.length) todos.forEach((t) => escolhidos.add(t));
  return { testes: todos.filter((t) => escolhidos.has(t)), semRegra };
}
