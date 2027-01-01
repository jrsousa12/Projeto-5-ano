// Gera app-aluna/conteudo/indice.json (quais assuntos existem e se já foram revisados) e degraus.json (reforço por descritor).
// Uso: node ferramentas/indice.js [--conferir]  (--conferir só avisa se está desatualizado)
import { readFileSync, existsSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { CONTEUDO, assuntosEscritos, gravarJson, lerJson } from './lib/arquivos.js';

export function montarIndice() {
  const indice = {};
  for (const { dados } of assuntosEscritos()) {
    const novas = dados.questoes.filter((q) => q.nova).length;
    indice[dados.id] = { revisada: dados.revisada === true, questoes: dados.questoes.length - novas, ...(novas ? { novas } : {}) };
  }
  return indice;
}

// Reforço (passo "Degrau"): descritor → temas aprovados com pelo menos 5 questões dele (uma rodada).
export function montarDegraus() {
  const pasta = join(CONTEUDO, 'reforco');
  const temas = readdirSync(pasta).filter((f) => f.endsWith('.json')).sort().map((f) => lerJson(join(pasta, f)))
    .filter((t) => t.revisada === true).sort((a, b) => a.reforco - b.reforco || a.id.localeCompare(b.id));
  const mapa = {};
  for (const t of temas) {
    for (const cod of new Set(t.questoes.map((q) => q.descritor))) {
      if (t.questoes.filter((q) => q.descritor === cod).length >= 5) (mapa[cod] ||= []).push(t.id);
    }
  }
  return Object.fromEntries(Object.entries(mapa).sort(([a], [b]) => a.localeCompare(b)));
}

function gerar(nome, dados, conferir) {
  const destino = join(CONTEUDO, nome);
  const novo = `${JSON.stringify(dados, null, 2)}\n`;
  const atual = existsSync(destino) ? readFileSync(destino, 'utf8') : '';
  if (novo === atual) return true;
  if (conferir) return false;
  gravarJson(destino, dados);
  return true;
}

export function gerarIndice(conferir = false) {
  const ok = [gerar('indice.json', montarIndice(), conferir), gerar('degraus.json', montarDegraus(), conferir)];
  return ok.every(Boolean);
}

if (process.argv[1]?.endsWith('indice.js')) {
  const conferir = process.argv.includes('--conferir');
  const ok = gerarIndice(conferir);
  console.log(ok ? 'Índice OK' : 'Índice desatualizado: rode node ferramentas/indice.js');
  process.exit(ok ? 0 : 1);
}
