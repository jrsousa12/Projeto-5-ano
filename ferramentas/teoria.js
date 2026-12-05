// Pente-fino de teoria: questões fáceis de chutar (a resposta "se entrega" sem saber o conteúdo). Só avisa.
// Uso: node ferramentas/teoria.js                       (todas as matérias)
//      node ferramentas/teoria.js portugues,matematica  (matérias ou ids de assunto)
// Resumo de uma linha por tipo de aviso; detalhes (com o texto das questões) em relatorios/teoria.md.
import { writeFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';
import { assuntosEscritos, RAIZ } from './lib/arquivos.js';
import { conferirAssunto, TIPOS } from './lib/teoria.js';
import { sugestoesAssunto } from './lib/fichas-teoria.js';

export function penteFino(filtro = []) {
  const assuntos = assuntosEscritos().map((x) => x.dados)
    .filter((a) => !filtro.length || filtro.includes(a.materia) || filtro.includes(a.id));
  return { assuntos, avisos: assuntos.flatMap(conferirAssunto), sugestoes: assuntos.flatMap((a) => sugestoesAssunto(a)) };
}

function textoQuestao(q) {
  if (q.tipo === 'vf') return `${q.afirmacao} → ${q.resposta ? 'V' : 'F'}`;
  if (q.tipo === 'ligar') return `${q.enunciado} ${(q.pares || []).map((p) => p.join(' = ')).join(' · ')}`;
  const [certa, ...erradas] = q.alternativas || [];
  return `${q.enunciado}\n  - ✅ ${certa}\n${erradas.map((x) => `  - ❌ ${x}`).join('\n')}`;
}

// Sugestões das fichas de ideias erradas (até 2 por questão): ideias para trocar uma errada fraca.
function secaoSugestoes(sugestoes) {
  if (!sugestoes.length) return [];
  return ['## 💡 Sugestões de distratores (fichas de ideias erradas)', '',
    ...sugestoes.flatMap((x) => [`- **${x.id}**`, ...x.sugestoes.map((s) => `  - ${s.ideia} — _${s.por_que}_`)]), ''];
}

export function relatorio({ assuntos, avisos, sugestoes = [] }) {
  const questoes = new Map(assuntos.flatMap((a) => (a.questoes || []).map((q) => [q.id, q])));
  const linhas = ['# Pente-fino de teoria (gerado por ferramentas/teoria.js; não editar)', '',
    'Questões que podem ser acertadas **sem saber o conteúdo**. É só aviso: o dono decide o que corrigir.', ''];
  for (const a of assuntos) {
    const doAssunto = avisos.filter((x) => x.assunto === a.id);
    if (!doAssunto.length) continue;
    linhas.push(`## ${a.id} (${doAssunto.length})`, '');
    for (const x of doAssunto) {
      linhas.push(`- **${x.id}**: ${TIPOS[x.tipo]}${x.detalhe ? ` (${x.detalhe})` : ''}`);
      linhas.push(...textoQuestao(questoes.get(x.id)).split('\n').map((l, i) => (i ? l : `  ${l}`)), '');
    }
  }
  return [...linhas, ...secaoSugestoes(sugestoes)].join('\n');
}

if (process.argv[1]?.endsWith('teoria.js')) {
  const filtro = process.argv.slice(2).filter((x) => !x.startsWith('--')).flatMap((x) => x.split(','));
  const r = penteFino(filtro);
  mkdirSync(join(RAIZ, 'relatorios'), { recursive: true });
  writeFileSync(join(RAIZ, 'relatorios', 'teoria.md'), `${relatorio(r)}\n`);
  for (const tipo of Object.keys(TIPOS)) {
    const n = r.avisos.filter((x) => x.tipo === tipo).length;
    if (n) console.log(`🦉 ${n} × ${TIPOS[tipo]}`);
  }
  if (r.sugestoes.length) console.log(`💡 ${r.sugestoes.length} questão(ões) com sugestão de distrator da ficha`);
  console.log(`${r.avisos.length ? 'CONFERIR' : 'OK'}: ${r.assuntos.length} assunto(s), ${r.avisos.length} aviso(s) → relatorios/teoria.md`);
}
