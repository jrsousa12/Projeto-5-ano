// Testes seletivos: roda só os testes ligados aos arquivos alterados (ficha fichas/mapa-testes.json).
// Uso: node ferramentas/testes-ligados.js [--desde <ref>] [--mostrar] [arquivo ...]
//   sem arquivos: usa o que mudou no git desde o último commit (ou desde <ref>), incluindo arquivos novos.
//   --mostrar: só lista os testes escolhidos, sem rodar.
// Suíte completa continua no preparar.js (fim da tarefa / antes do commit).
import { execSync } from 'node:child_process';
import { escolherTestes, lerMapa } from './lib/mapa-testes.js';

const args = process.argv.slice(2);
const i = args.indexOf('--desde');
const desde = i >= 0 ? args.splice(i, 2)[1] : 'HEAD';
const mostrar = args.includes('--mostrar');
const linhas = (cmd) => execSync(cmd, { encoding: 'utf8' }).split('\n').filter(Boolean);

let arquivos = args.filter((a) => !a.startsWith('--'));
if (!arquivos.length) arquivos = [...new Set([...linhas(`git diff --name-only ${desde}`), ...linhas('git ls-files --others --exclude-standard')])];

const mapa = lerMapa();
const { testes, semRegra } = escolherTestes(arquivos, mapa);
console.log(`📄 ${arquivos.length} arquivo(s) alterado(s) → ${testes.length ? testes.join(', ') : 'nenhum teste'}`);
if (semRegra.length) console.log(`⚠️ sem regra no mapa (roda tudo): ${semRegra.slice(0, 5).join(', ')}`);
if (mostrar || !testes.length) process.exit(0);

let falhou = false;
for (const t of testes) {
  try { execSync(mapa.testes[t], { stdio: 'pipe' }); console.log(`✅ ${t}`); } catch (err) {
    falhou = true; console.log(`❌ ${t}`);
    console.log(String(err.stdout || '').split('\n').filter((l) => /not ok|❌|Error|falhou/i.test(l)).slice(0, 10).join('\n'));
  }
}
console.log(falhou ? 'FALHOU' : 'TUDO OK (testes ligados)');
process.exit(falhou ? 1 : 0);
