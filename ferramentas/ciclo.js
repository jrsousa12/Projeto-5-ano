// Ciclo completo do Gemini em um comando: conserta erros comuns de digitação, importa,
// gera o relatório, roda o preparar, atualiza o NOTAS.md, faz commit e push e mostra o
// prompt da próxima etapa.
// Uso: node ferramentas/ciclo.js <arquivo.txt|-> [--sem-push] [--substituir]   ("-" lê da entrada padrão)
import { readFileSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { dirname } from 'node:path';
import { execFileSync } from 'node:child_process';
import { materias, caminhoAssunto, gravarJson } from './lib/arquivos.js';
import { validarAssunto, avisosAssunto } from './lib/regras.js';
import { gerarIndice } from './indice.js';
import { extrairJson } from './importar.js';

const args = process.argv.slice(2);
const arq = args.find((x) => !x.startsWith('--') || x === '-');
if (!arq) { console.log('Uso: node ferramentas/ciclo.js <arquivo.txt|-> [--sem-push] [--substituir]'); process.exit(1); }

const sai = (msg) => { console.log(`❌ ${msg}`); process.exit(1); };
const rodar = (cmd, a) => execFileSync(cmd, a, { encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] });

// 1) Conserta erros de digitação que o Gemini repete e lê o JSON.
export function consertar(txt, correcoes = []) {
  let t = txt;
  t = t.replace(/"(nivel|resposta)\s+(\d|true|false)\s*,/g, (_, c, v) => { correcoes.push(`"${c} ${v},` + ' → ' + `"${c}": ${v},`); return `"${c}": ${v},`; });
  t = t.replace(/"(nivel)"\s*:\s*"(\d)"/g, (_, c, v) => { correcoes.push(`"nivel": "${v}" → ${v}`); return `"${c}": ${v}`; });
  return t;
}

const bruto = arq === '-' ? readFileSync(0, 'utf8') : readFileSync(arq, 'utf8');
const correcoes = [];
let dados;
try { dados = extrairJson(consertar(bruto, correcoes)); } catch (err) { sai(`JSON inválido: ${err.message}`); }
dados.revisada = false;

// Lacunas com mais de um ___ não funcionam no app: avisa para o dono decidir.
const duplas = (dados.questoes || []).filter((q) => q.tipo === 'lacuna' && (q.enunciado.match(/___/g) || []).length !== 1);
if (duplas.length) sai(`Lacuna(s) com número de ___ diferente de 1: ${duplas.map((q) => q.id).join(', ')}. Nada foi gravado.`);

const erros = validarAssunto(dados, materias());
if (erros.length) { erros.forEach((x) => console.log(`❌ ${x}`)); sai(`${erros.length} erro(s); nada foi gravado.`); }

// 2) Importa, relatório e preparar.
const id = dados.id;
const destino = caminhoAssunto(dados.materia, id);
if (existsSync(destino) && !args.includes('--substituir')) sai(`${id} já existe. Use --substituir.`);
mkdirSync(dirname(destino), { recursive: true });
gravarJson(destino, dados);
gerarIndice();
avisosAssunto(dados).forEach((x) => console.log(`⚠️  ${x}`));
rodar('node', ['ferramentas/revisao.js', id]);
let prep;
try { prep = rodar('node', ['ferramentas/preparar.js', '--sem-navegador']); } catch (e) { console.log((e.stdout || '') + (e.stderr || '')); sai('preparar falhou.'); }
const resumo = prep.split('\n').filter((l) => /Conteúdo:|TUDO OK|❌/.test(l)).join(' | ');

// 3) NOTAS, commit, push e próximo prompt.
const notas = readFileSync('NOTAS.md', 'utf8');
if (!notas.includes(id)) writeFileSync('NOTAS.md', notas.replace(' já importados', `, ${id} já importados`));
rodar('git', ['add', '-A']);
try { rodar('git', ['commit', '-qm', `Importa conteúdo ${id} (aguarda aprovação)\n\nCo-Authored-By: Claude Sonnet 5.5 <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01MsLSAgR31AkmCx8mrWFf6J`]); } catch { /* nada novo para gravar */ }
let push = 'sem push';
if (!args.includes('--sem-push')) {
  push = 'push FALHOU';
  for (let i = 0; i < 4; i++) {
    try { rodar('git', ['push', '-q', '-u', 'origin', 'HEAD']); push = 'push ok'; break; } catch { /* tenta de novo */ }
  }
}

console.log(`\n✅ ${id}: ${dados.questoes.length} questões gravadas (revisada: false)`);
console.log(`Correções automáticas: ${correcoes.length ? correcoes.join('; ') : 'nenhuma'}`);
console.log(`${resumo} | ${push}`);
console.log(`Relatório: relatorios/revisao-${id}.md → depois: node ferramentas/aprovar.js ${id}`);
const par = readFileSync('PLANO.md', 'utf8').match(/Em paralelo\*\*:[^\n]*?`(roteiros\/prompts\/[\w-]+\.md)`/);
if (par && existsSync(par[1])) console.log(`\nPRÓXIMO PROMPT (${par[1]}):\n\n\`\`\`\`\n${readFileSync(par[1], 'utf8').trimEnd()}\n\`\`\`\``);
else console.log('\n(Sem próximo prompt indicado no PLANO.md.)');
