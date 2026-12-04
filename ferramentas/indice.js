// Gera app-aluna/conteudo/indice.json: quais assuntos existem e se já foram revisados.
// Uso: node ferramentas/indice.js [--conferir]  (--conferir só avisa se está desatualizado)
import { readFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import { CONTEUDO, assuntosEscritos, gravarJson } from './lib/arquivos.js';

export function montarIndice() {
  const indice = {};
  for (const { dados } of assuntosEscritos()) {
    const novas = dados.questoes.filter((q) => q.nova).length;
    indice[dados.id] = { revisada: dados.revisada === true, questoes: dados.questoes.length - novas, ...(novas ? { novas } : {}) };
  }
  return indice;
}

export function gerarIndice(conferir = false) {
  const destino = join(CONTEUDO, 'indice.json');
  const novo = `${JSON.stringify(montarIndice(), null, 2)}\n`;
  const atual = existsSync(destino) ? readFileSync(destino, 'utf8') : '';
  if (novo === atual) return true;
  if (conferir) return false;
  gravarJson(destino, JSON.parse(novo));
  return true;
}

if (process.argv[1]?.endsWith('indice.js')) {
  const conferir = process.argv.includes('--conferir');
  const ok = gerarIndice(conferir);
  console.log(ok ? 'Índice OK' : 'Índice desatualizado: rode node ferramentas/indice.js');
  process.exit(ok ? 0 : 1);
}
