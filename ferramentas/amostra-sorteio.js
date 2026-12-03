// Amostra das questões com números sorteados, para o dono ler (revisão em lote).
// Uso: node ferramentas/amostra-sorteio.js [quantas por modelo, padrão 3]  → relatorios/amostra-sorteio.md
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { RAIZ } from './lib/arquivos.js';
import { MODELOS } from '../app-aluna/js/motor/modelos-matematica.js';
import { criarSorteio, montarQuestao } from '../app-aluna/js/motor/sorteio.js';
import { conferirQuestao } from './lib/conferir-contas.js';

const quantas = Number(process.argv[2]) || 3;
const s = criarSorteio(Date.now());
const l = ['# Amostra: questões de Matemática com números sorteados', '',
  `Cada modelo foi sorteado ${quantas} vezes. A 1ª alternativa (✅) é a certa; no app elas aparecem embaralhadas.`,
  'Para mudar um texto, o nível ou a habilidade: `app-aluna/js/motor/modelos-matematica.js`.', ''];
let avisos = 0;
for (const m of MODELOS) {
  l.push(`## ${m.assunto} · \`${m.id}\` · ${m.habilidade} · nível ${m.nivel}`);
  for (let i = 0; i < quantas; i++) {
    const q = montarQuestao(m, s);
    const conf = conferirQuestao(q);
    avisos += conf.length;
    l.push('', `**${i + 1}.** ${q.enunciado}`, ...q.alternativas.map((x, j) => `- ${j ? '◻️' : '✅'} ${x}${j ? ` — _${q.porque[j - 1]}_` : ''}`),
      `- **Explicação:** ${q.explicacao}`, ...conf.map((x) => `- ⚠️ ${x}`));
  }
  l.push('');
}
mkdirSync(join(RAIZ, 'relatorios'), { recursive: true });
writeFileSync(join(RAIZ, 'relatorios', 'amostra-sorteio.md'), l.join('\n'));
console.log(`OK: relatorios/amostra-sorteio.md (${MODELOS.length} modelos × ${quantas}; ${avisos} conta(s) a conferir)`);
