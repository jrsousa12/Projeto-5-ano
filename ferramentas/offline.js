// Gera a lista ARQUIVOS e a VERSAO (impressão digital do app) no app-aluna/sw.js.
// Uso: node ferramentas/offline.js [--conferir]
import { readFileSync, writeFileSync, readdirSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';
import { createHash } from 'node:crypto';
import { APP } from './lib/arquivos.js';

function listar(pasta) {
  return readdirSync(pasta).flatMap((f) => {
    const p = join(pasta, f);
    return statSync(p).isDirectory() ? listar(p) : [p];
  });
}

export function gerarOffline(conferir = false) {
  const swCaminho = join(APP, 'sw.js');
  const arquivos = listar(APP).filter((p) => !p.endsWith('sw.js') && !p.endsWith('.svg~')).map((p) => relative(APP, p).split('\\').join('/')).sort();
  const hash = createHash('sha256');
  arquivos.forEach((a) => hash.update(a).update(readFileSync(join(APP, a))));
  const versao = `clau-aluna-${hash.digest('hex').slice(0, 10)}`;
  const lista = ['./', ...arquivos.map((a) => `./${a}`)];
  const sw = readFileSync(swCaminho, 'utf8');
  const novo = sw
    .replace(/const VERSAO = '[^']*';/, `const VERSAO = '${versao}';`)
    .replace(/const ARQUIVOS = \[[\s\S]*?\];/, `const ARQUIVOS = [\n${lista.map((a) => `  '${a}',`).join('\n')}\n];`);
  if (novo === sw) return { ok: true, versao, total: lista.length };
  if (conferir) return { ok: false, versao, total: lista.length };
  writeFileSync(swCaminho, novo);
  return { ok: true, versao, total: lista.length };
}

if (process.argv[1]?.endsWith('offline.js')) {
  const r = gerarOffline(process.argv.includes('--conferir'));
  console.log(r.ok ? `Offline OK: ${r.total} arquivos, ${r.versao}` : 'sw.js desatualizado: rode node ferramentas/offline.js');
  process.exit(r.ok ? 0 : 1);
}
