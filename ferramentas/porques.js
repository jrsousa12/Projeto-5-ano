// Completa o "porque" (explicação dos distratores) das lacunas que ainda não têm.
// Uso: node ferramentas/porques.js                          → grava roteiros/porques/lote-N.md (até 25 lacunas por lote)
//      node ferramentas/porques.js --aplicar <resposta>     → lê o JSON do Gemini, grava os "porque" e confere
import { readFileSync, writeFileSync, mkdirSync, readdirSync, rmSync } from 'node:fs';
import { join } from 'node:path';
import { RAIZ, assuntosEscritos, gravarJson } from './lib/arquivos.js';
import { validarAssunto } from './lib/regras.js';
import { materias } from './lib/arquivos.js';

const PASTA = join(RAIZ, 'roteiros', 'porques');
const TAM = 25;

// Lacunas sem "porque": [{ caminho, dados, q }]
function faltando() {
  const itens = [];
  for (const { caminho, dados } of assuntosEscritos()) {
    for (const q of dados.questoes || []) if (q.tipo === 'lacuna' && !q.porque) itens.push({ caminho, dados, q });
  }
  return itens;
}

function montarPrompt(lote, n, total) {
  const itens = lote.map(({ q }) => {
    const [certa, ...erradas] = q.alternativas;
    return `- **${q.id}**\n  - Frase: ${q.enunciado}\n  - Certa: "${certa}"\n  - Erradas: ${erradas.map((x) => `"${x}"`).join(', ')}`;
  }).join('\n');
  return `# Pedido ${n} de ${total}: explicar os distratores das lacunas

Você vai escrever a explicação de cada alternativa **errada** de cada questão de lacuna abaixo.

Regras:
- Para cada questão, o campo "porque" tem **uma frase por alternativa errada**, na **mesma ordem** em que elas aparecem em "Erradas". **Não** explique a certa.
- Cada frase diz **qual foi o engano** (um erro típico de aluno do 5º ano) e **como acertar**, em uma ou duas frases curtas.
- Português do Brasil, frases curtas, para meninas de 10 e 11 anos. Sem nomes de pessoas reais.
- Não mude a alternativa certa nem as erradas.

Responda **só** com um bloco JSON, neste formato (sem texto antes ou depois):

\`\`\`json
[
  { "id": "${lote[0].q.id}", "porque": ["frase da errada 1", "frase da errada 2"] }
]
\`\`\`

## Questões

${itens}
`;
}

function gerarLotes() {
  const itens = faltando();
  rmSync(PASTA, { recursive: true, force: true });
  mkdirSync(PASTA, { recursive: true });
  const partes = [];
  for (let i = 0; i < itens.length; i += TAM) partes.push(itens.slice(i, i + TAM));
  partes.forEach((lote, k) => writeFileSync(join(PASTA, `lote-${k + 1}.md`), montarPrompt(lote, k + 1, partes.length)));
  console.log(`${itens.length} lacuna(s) sem "porque" → ${partes.length} lote(s) em roteiros/porques/ (lote-1.md … lote-${partes.length}.md)`);
}

function aplicar(arquivo) {
  const texto = readFileSync(arquivo, 'utf8');
  const trecho = texto.match(/\[[\s\S]*\]/);
  if (!trecho) return console.log('❌ não achei o JSON (uma lista [ … ]) nesse arquivo');
  let respostas;
  try { respostas = JSON.parse(trecho[0]); } catch (e) { return console.log(`❌ JSON inválido: ${e.message}`); }
  const pendentes = new Map(faltando().map((x) => [x.q.id, x]));
  const problemas = [];
  const tocados = new Map();
  let ok = 0;
  for (const r of respostas) {
    const it = pendentes.get(r?.id);
    if (!it) { problemas.push(`${r?.id}: não é lacuna sem "porque" (id errado ou já feito)`); continue; }
    const esperado = it.q.alternativas.length - 1;
    const frases = Array.isArray(r.porque) && r.porque.length === esperado && r.porque.every((x) => typeof x === 'string' && x.trim());
    if (!frases) { problemas.push(`${r.id}: precisa de ${esperado} frase(s) em "porque", uma por alternativa errada`); continue; }
    it.q.porque = r.porque;
    tocados.set(it.caminho, it.dados);
    pendentes.delete(r.id);
    ok++;
  }
  for (const [caminho, dados] of tocados) gravarJson(caminho, dados);
  const ms = materias();
  const erros = [...tocados.values()].flatMap((d) => validarAssunto(d, ms));
  problemas.forEach((x) => console.log(`❌ ${x}`));
  erros.forEach((x) => console.log(`❌ ${x}`));
  console.log(`${ok} lacuna(s) completada(s); ainda sem "porque": ${faltando().length}${erros.length ? ` (${erros.length} erro(s) acima)` : ''}`);
}

const i = process.argv.indexOf('--aplicar');
if (i >= 0) aplicar(process.argv[i + 1]);
else gerarLotes();
