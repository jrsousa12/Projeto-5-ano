// Gera a lista ARQUIVOS e a VERSAO (impressão digital) dos service workers:
// app-aluna/sw.js (arquivos do app) e painel-professor/sw.js (arquivos do painel + os do app que ele reaproveita).
// Uso: node ferramentas/offline.js [--conferir]
import { readFileSync, writeFileSync, readdirSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';
import { createHash } from 'node:crypto';
import { APP, RAIZ } from './lib/arquivos.js';

const PAINEL = join(RAIZ, 'painel-professor');
const fora = (p) => p.endsWith('sw.js') || p.endsWith('.svg~') || p.endsWith('CLAUDE.md');

function listar(pasta) {
  return readdirSync(pasta).flatMap((f) => {
    const p = join(pasta, f);
    return statSync(p).isDirectory() ? listar(p) : [p];
  });
}

// Vários nomes por linha: a lista cresce a cada recurso e o sw.js não pode passar de 300 linhas.
const POR_LINHA = 4;
const emLinhas = (lista) => Array.from({ length: Math.ceil(lista.length / POR_LINHA) }, (_, i) =>
  `  ${lista.slice(i * POR_LINHA, (i + 1) * POR_LINHA).map((a) => `'${a}',`).join(' ')}`).join('\n');

// fontes: pastas cujos arquivos entram na lista, com o caminho visto a partir da pasta do sw.js.
function gerarSw(pastaSw, prefixo, fontes, conferir) {
  const swCaminho = join(pastaSw, 'sw.js');
  const arquivos = fontes.flatMap((pasta) => listar(pasta).filter((p) => !fora(p)))
    .map((p) => ({ p, url: relative(pastaSw, p).split('\\').join('/') }))
    .sort((a, b) => a.url.localeCompare(b.url));
  const hash = createHash('sha256');
  arquivos.forEach((a) => hash.update(a.url).update(readFileSync(a.p)));
  const versao = `${prefixo}${hash.digest('hex').slice(0, 10)}`;
  const lista = ['./', ...arquivos.map((a) => (a.url.startsWith('..') ? a.url : `./${a.url}`))];
  const sw = readFileSync(swCaminho, 'utf8');
  const novo = sw
    .replace(/const VERSAO = '[^']*';/, `const VERSAO = '${versao}';`)
    .replace(/const ARQUIVOS = \[[\s\S]*?\];/, `const ARQUIVOS = [\n${emLinhas(lista)}\n];`);
  if (novo === sw) return { ok: true, versao, total: lista.length };
  if (conferir) return { ok: false, versao, total: lista.length };
  writeFileSync(swCaminho, novo);
  return { ok: true, versao, total: lista.length };
}

export function gerarOffline(conferir = false) {
  const aluna = gerarSw(APP, 'clau-aluna-', [APP], conferir);
  // O painel usa js, css, ícones e conteúdo do app da aluna (não a página nem o manifesto dela).
  const painel = gerarSw(PAINEL, 'clau-painel-', [PAINEL, ...['js', 'css', 'icons', 'conteudo', 'img', 'fontes'].map((p) => join(APP, p))], conferir);
  return { ok: aluna.ok && painel.ok, total: aluna.total, painel: painel.total, versao: aluna.versao };
}

if (process.argv[1]?.endsWith('offline.js')) {
  const r = gerarOffline(process.argv.includes('--conferir'));
  console.log(r.ok ? `Offline OK: app ${r.total} arquivos, painel ${r.painel}` : 'sw.js desatualizado: rode node ferramentas/offline.js');
  process.exit(r.ok ? 0 : 1);
}
