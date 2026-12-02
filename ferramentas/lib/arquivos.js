// Caminhos e leitura dos arquivos de conteúdo.
import { readFileSync, readdirSync, existsSync, writeFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

export const RAIZ = join(dirname(fileURLToPath(import.meta.url)), '..', '..');
export const APP = join(RAIZ, 'app-aluna');
export const CONTEUDO = join(APP, 'conteudo');

export const lerJson = (p) => JSON.parse(readFileSync(p, 'utf8'));
export const gravarJson = (p, d) => writeFileSync(p, `${JSON.stringify(d, null, 2)}\n`);
export const materias = () => lerJson(join(CONTEUDO, 'materias.json')).materias;
export const caminhoAssunto = (materia, id) => join(CONTEUDO, materia, `${id}.json`);

// Todos os assuntos já escritos: [{ caminho, dados }].
export function assuntosEscritos() {
  const lista = [];
  for (const m of materias()) {
    const pasta = join(CONTEUDO, m.id);
    if (!existsSync(pasta)) continue;
    for (const f of readdirSync(pasta).filter((x) => x.endsWith('.json')).sort()) {
      lista.push({ caminho: join(pasta, f), dados: lerJson(join(pasta, f)) });
    }
  }
  return lista;
}

export function acharAssunto(id) {
  return assuntosEscritos().find((x) => x.dados.id === id) || null;
}
