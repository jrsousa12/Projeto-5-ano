// Reforço de 2º e 3º ano, etapa 1: escolhe e converte as questões do Ler e Brincar (30 por tema).
// Uso: node ferramentas/reforco.js --fonte <pasta do Ler-e-Brincar> [--gravar] [--refazer]
// Grava em roteiros/reforco/<id>.json: fora do app, sem "porque" nem textos de estudo (etapa 2, Gemini).
// Arquivo que já recebeu "porque" não é trocado, a não ser com --refazer.
import { existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';
import { RAIZ, lerJson, gravarJson } from './lib/arquivos.js';
import { lerFonte, montar } from './lib/reforco.js';
import { descritor } from '../app-aluna/js/motor/saeb.js';

export const PASTA = join(RAIZ, 'roteiros', 'reforco');
export const lerFicha = () => lerJson(join(RAIZ, 'ferramentas', 'fichas', 'reforco.json'));

export function relatorio({ assuntos, motivos }, meta) {
  const linhas = ['# Reforço de 2º e 3º ano: questões escolhidas (gerado por ferramentas/reforco.js; não editar)', ''];
  for (const a of assuntos) {
    const n = [1, 2, 3].map((k) => a.questoes.filter((q) => q.nivel === k).length);
    const fora = Object.entries(motivos[a.habilidades[0]]).map(([m, k]) => `${k} ${m}`).join(', ');
    linhas.push(`## ${a.titulo} (${a.id})`, `${a.questoes.length} de ${meta} · níveis ${n.join('/')} · barradas: ${fora || 'nenhuma'}`, '');
    for (const q of a.questoes) {
      linhas.push(`- **${q.id.split('-').at(-1)}** N${q.nivel} ${q.descritor} (${q.origem}) ${q.texto ? `«${q.texto}» ` : ''}${q.enunciado} → ✅ ${q.alternativas.join(' | ')} — ${q.explicacao}`);
    }
    linhas.push('');
  }
  return linhas.join('\n');
}

function principal(args) {
  const i = args.indexOf('--fonte');
  const fonte = i >= 0 ? args[i + 1] : '';
  if (!fonte || !existsSync(join(fonte, 'conteudo', 'lp.js'))) throw new Error('Diga a pasta do Ler e Brincar: --fonte <pasta>');
  const ficha = lerFicha();
  const errados = ficha.temas.flatMap((t) => [t.descritor, ...(t.regras || []).map((r) => r.descritor)]).filter((c) => !descritor(c));
  if (errados.length) throw new Error(`Descritor que não existe na ficha do Saeb: ${errados.join(', ')}`);
  const r = montar(lerFonte(fonte), ficha);
  const meta = ficha.porNivel * 3;
  writeFileSync(join(RAIZ, 'relatorios', 'reforco.md'), relatorio(r, meta));
  const total = r.assuntos.reduce((s, a) => s + a.questoes.length, 0);
  const incompletos = r.assuntos.filter((a) => a.questoes.length < meta).map((a) => `${a.id} (${a.questoes.length})`);
  console.log(`${r.assuntos.length} temas, ${total} questões, ${new Set(r.assuntos.flatMap((a) => a.questoes.map((q) => q.descritor))).size} descritores${incompletos.length ? ` · incompletos: ${incompletos.join(', ')}` : ''} · relatorios/reforco.md`);
  if (!args.includes('--gravar')) return;
  mkdirSync(PASTA, { recursive: true });
  let pulados = 0;
  for (const a of r.assuntos) {
    const arq = join(PASTA, `${a.id}.json`);
    if (existsSync(arq) && !args.includes('--refazer') && lerJson(arq).questoes.some((q) => q.porque)) { pulados++; continue; }
    gravarJson(arq, a);
  }
  console.log(`Gravados ${r.assuntos.length - pulados} em roteiros/reforco/${pulados ? ` · ${pulados} já com "porque", não mexidos` : ''}`);
}

if (import.meta.url === pathToFileURL(process.argv[1] || '').href) {
  try { principal(process.argv.slice(2)); } catch (err) { console.error(`❌ ${err.message}`); process.exit(1); }
}
