// Amostra de questões já aprovadas para o dono ler (revisão em lote, sem abrir os JSON).
// Uso: node ferramentas/amostra-questoes.js <id1,id2,...> [quantas por assunto, padrão 6] [--desde 21]
//      (--desde N: só questões de número N em diante, ex.: as acrescentadas depois das 20 primeiras)
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { RAIZ, acharAssunto } from './lib/arquivos.js';
import { apoioTexto } from './lib/apoio.js';
import { embaralhar } from '../app-aluna/js/util/sorteio.js';

const args = process.argv.slice(2);
const desde = Number(args[args.indexOf('--desde') + 1]) || 1;
const [ids, quantas = 6] = args.filter((x, i) => !x.startsWith('--') && args[i - 1] !== '--desde');
const numero = (q) => Number(/q(\d+)$/.exec(q.id)?.[1] || 0);
const mostrar = (q) => {
  const c = q.tipo === 'vf' ? [`- ${q.afirmacao} → **${q.resposta ? 'VERDADEIRO' : 'FALSO'}**`]
    : q.tipo === 'ligar' ? q.pares.map(([a, b]) => `- ${a} ↔ ${b}`)
    : q.tipo === 'ordenar' ? q.itens.map((x, i) => `- ${i + 1}. ${x}`)
    : (q.alternativas || []).map((x, j) => `- ${j ? '◻️' : '✅'} ${x}${q.porque?.[j - 1] ? ` — _${q.porque[j - 1]}_` : ''}`);
  return [`**${q.id}** (${q.tipo}, ${q.habilidade}, nível ${q.nivel}) ${q.enunciado || ''}`, ...apoioTexto(q), ...c, `- **Explicação:** ${q.explicacao}`, ''];
};
const l = ['# Amostra de questões aprovadas', '', 'Leia com olho de professora: o gabarito está certo? O texto serve para o 5º ano?', ''];
for (const id of String(ids || '').split(',').filter(Boolean)) {
  const a = acharAssunto(id);
  if (!a) { console.log(`❌ "${id}" não encontrado`); continue; }
  const pool = a.dados.questoes.filter((q) => numero(q) >= desde);
  l.push(`## ${id} (${pool.length} questões; amostra de ${Math.min(quantas, pool.length)})`, '', ...embaralhar(pool).slice(0, Number(quantas)).flatMap(mostrar));
}
mkdirSync(join(RAIZ, 'relatorios'), { recursive: true });
writeFileSync(join(RAIZ, 'relatorios', 'amostra-questoes.md'), l.join('\n'));
console.log(`OK: relatorios/amostra-questoes.md (${l.length} linhas)`);
