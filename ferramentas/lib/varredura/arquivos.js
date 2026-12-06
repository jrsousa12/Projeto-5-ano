// Varredura do código: lista e leitura dos arquivos do projeto (só o que está no Git).
import { execSync } from 'node:child_process';
import { readFileSync, existsSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { RAIZ } from '../arquivos.js';

export { RAIZ };
export const CODIGO = /\.(js|mjs)$/;
// Pastas de dados e gerados: não são código escrito à mão.
const FORA = /^(app-aluna\/conteudo\/|relatorios\/|roteiros\/(prompts|lotes)\/)/;

export function listarArquivos(raiz = RAIZ) {
  const saida = execSync('git ls-files -co --exclude-standard', { cwd: raiz, encoding: 'utf8' });
  return saida.split('\n').filter((f) => f && !FORA.test(f) && existsSync(join(raiz, f)));
}

export const ler = (raiz, rel) => readFileSync(join(raiz, rel), 'utf8');

export const existe = (raiz, rel) => existsSync(join(raiz, rel));
export const ehPasta = (raiz, rel) => existe(raiz, rel) && statSync(join(raiz, rel)).isDirectory();

// Tira comentários (/* */ e linhas que começam com //) sem mexer no resto.
export function semComentarios(texto) {
  return texto.replace(/\/\*[\s\S]*?\*\//g, (m) => m.replace(/[^\n]/g, ' '))
    .split('\n').map((l) => (/^\s*\/\//.test(l) ? '' : l)).join('\n');
}
