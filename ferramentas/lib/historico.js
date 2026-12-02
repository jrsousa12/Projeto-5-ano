// HISTORICO.md: registro permanente de tudo o que mudou no projeto (o mais novo em cima).
// Cada dia tem sua seção; os commits do Git entram sozinhos (marca "ultimo-commit").
import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import { execFileSync } from 'node:child_process';
import { RAIZ } from './arquivos.js';

export const HISTORICO = join(RAIZ, 'HISTORICO.md');
const CABECALHO = `# Histórico do projeto

Tudo o que foi feito, ajustado ou decidido, do mais novo para o mais antigo. **Gerado e mantido por
\`node ferramentas/registro.js\`** (não apagar linhas; para acrescentar: \`--feito "texto"\` ou \`--resolver\`).
Legenda: ✅ resolvido · 🔧 ajuste · 📥 conteúdo importado · 👍 aprovado · 📦 commit do Git
`;
const MARCA = /<!-- ultimo-commit: (\w+) -->/;
const dataBR = (iso) => iso.split('-').reverse().join('/');
const ordem = (d) => d.split('/').reverse().join('');
export const hojeBR = () => { const d = new Date(); return [d.getDate(), d.getMonth() + 1].map((n) => String(n).padStart(2, '0')).join('/') + `/${d.getFullYear()}`; };

// Lê o arquivo em { ultimo, dias: Map(data → [linhas]) }.
export function lerHistorico(caminho = HISTORICO) {
  const txt = existsSync(caminho) ? readFileSync(caminho, 'utf8') : '';
  const dias = new Map();
  let atual = null;
  for (const l of txt.split('\n')) {
    const cab = l.match(/^## (\d{2}\/\d{2}\/\d{4})\s*$/);
    if (cab) { atual = cab[1]; if (!dias.has(atual)) dias.set(atual, []); continue; }
    if (atual && l.trim()) dias.get(atual).push(l);
  }
  return { ultimo: txt.match(MARCA)?.[1] || '', dias };
}

export function gravarHistorico(h, caminho = HISTORICO) {
  const datas = [...h.dias.keys()].sort((a, b) => ordem(b).localeCompare(ordem(a)));
  const corpo = datas.map((d) => `## ${d}\n${h.dias.get(d).join('\n')}`).join('\n\n');
  writeFileSync(caminho, `${CABECALHO}<!-- ultimo-commit: ${h.ultimo} -->\n\n${corpo}\n`);
}

// Acrescenta linhas ao dia (padrão: hoje). Não repete uma linha igual no mesmo dia.
export function anotar(linhas, data = hojeBR(), caminho = HISTORICO) {
  const h = lerHistorico(caminho);
  const dia = h.dias.get(data) || [];
  for (const l of [].concat(linhas)) if (!dia.includes(l)) dia.push(l);
  h.dias.set(data, dia);
  gravarHistorico(h, caminho);
}

// Traz para o histórico os commits feitos desde o último registrado. Devolve quantos entraram.
export function sincronizarCommits(caminho = HISTORICO) {
  const h = lerHistorico(caminho);
  const faixa = h.ultimo ? [`${h.ultimo}..HEAD`] : [];
  let saida = '';
  try { saida = execFileSync('git', ['log', '--reverse', '--format=%h|%cs|%s', ...faixa], { cwd: RAIZ, encoding: 'utf8' }); } catch { return 0; }
  const commits = saida.split('\n').filter(Boolean).map((l) => { const [hash, data, ...t] = l.split('|'); return { hash, data: dataBR(data), assunto: t.join('|') }; });
  for (const c of commits) {
    const dia = h.dias.get(c.data) || [];
    const linha = `- 📦 \`${c.hash}\` ${c.assunto}`;
    if (!dia.includes(linha)) dia.push(linha);
    h.dias.set(c.data, dia);
  }
  if (commits.length) { h.ultimo = commits.at(-1).hash; gravarHistorico(h, caminho); }
  return commits.length;
}
