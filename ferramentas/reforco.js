// Reforço de 2º e 3º ano: escolhe e converte as questões do Ler e Brincar (30 por tema) e faz a ponte com o Gemini.
// Uso: node ferramentas/reforco.js --fonte <pasta do Ler-e-Brincar> [--gravar] [--refazer]
//      node ferramentas/reforco.js --prompts                         → roteiros/prompts/reforco-N.md (2 temas por pacote)
//      node ferramentas/reforco.js --aplicar <resposta> [--testar] [--substituir]  → encaixa a resposta do Gemini
//      node ferramentas/reforco.js --leitura                         → relatorios/reforco-leitura.md (para o dono revisar)
// Grava em app-aluna/conteudo/reforco/<id>.json (o passo "Degrau" do app): fora de materias.json, sem "porque" nem textos de estudo (Gemini).
// Arquivo que já recebeu "porque" não é trocado, a não ser com --refazer.
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';
import { RAIZ, CONTEUDO, lerJson, gravarJson } from './lib/arquivos.js';
import { idTema, lerFonte, montar } from './lib/reforco.js';
import { pacotes, montarPedido, lerPacote, leitura } from './lib/reforco-gemini.js';
import { conferirTudo } from './lib/especialista/index.js';
import { conferirAssunto as pistas } from './lib/teoria.js';
import { conferirAssunto as contas } from './lib/conferir-contas.js';
import { descritor } from '../app-aluna/js/motor/saeb.js';

export const PASTA = join(CONTEUDO, 'reforco');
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

const caminho = (id) => join(PASTA, `${id}.json`);
const completo = (a) => a.questoes.every((q) => q.porque);
export const gravados = () => lerFicha().temas.map((t) => lerJson(caminho(idTema(t.hab))));

function prompts() {
  const ficha = lerFicha();
  const lotes = pacotes(gravados(), ficha.porPacote);
  lotes.forEach((l, i) => writeFileSync(join(RAIZ, 'roteiros', 'prompts', `reforco-${i + 1}.md`), montarPedido(l, ficha, i + 1, lotes.length)));
  console.log(`${lotes.length} pacotes em roteiros/prompts/ (reforco-1.md … reforco-${lotes.length}.md)`);
}

function gravarLeitura() {
  const prontos = gravados().filter(completo);
  writeFileSync(join(RAIZ, 'relatorios', 'reforco-leitura.md'), leitura(prontos));
  console.log(`${prontos.length} temas em relatorios/reforco-leitura.md`);
}

function aplicar(arquivo, { testar, substituir }) {
  if (!arquivo || !existsSync(arquivo)) throw new Error('Diga o arquivo da resposta: --aplicar <arquivo>');
  const ids = new Set(lerFicha().temas.map((t) => idTema(t.hab)));
  const { prontos, erros, correcoes } = lerPacote(readFileSync(arquivo, 'utf8'), (id) => (ids.has(id) ? lerJson(caminho(id)) : null));
  correcoes.forEach((x) => console.log(`🔧 ${x}`));
  erros.slice(0, 30).forEach((x) => console.log(`❌ ${x}`));
  if (erros.length > 30) console.log(`❌ … e mais ${erros.length - 30}`);
  for (const a of prontos) {
    const avisos = [...conferirTudo([a]).filter((x) => x.regra !== 'habilidade').map((x) => `${x.id}: ${x.detalhe}`), ...pistas(a).map((x) => `${x.id}: ${x.tipo}`), ...(a.materia === 'matematica' ? contas(a) : [])];
    avisos.forEach((x) => console.log(`   ⚠️ ${x}`));
    const jaTem = completo(lerJson(caminho(a.id)));
    const grava = !testar && (!jaTem || substituir);
    if (grava) gravarJson(caminho(a.id), a);
    console.log(`${grava ? '✅ gravado' : jaTem && !testar ? '⏭️ já tinha porquês (use --substituir)' : '🔎 só teste'}: ${a.id} ${a.titulo}, ${avisos.length} aviso(s)`);
  }
  console.log(`Prontos no total: ${gravados().filter(completo).length} de ${ids.size} temas`);
  if (erros.length) process.exitCode = 1;
}

function principal(args) {
  if (args.includes('--prompts')) { prompts(); return; }
  if (args.includes('--leitura')) { gravarLeitura(); return; }
  if (args.includes('--aplicar')) { aplicar(args[args.indexOf('--aplicar') + 1], { testar: args.includes('--testar'), substituir: args.includes('--substituir') }); return; }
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
  console.log(`Gravados ${r.assuntos.length - pulados} em app-aluna/conteudo/reforco/${pulados ? ` · ${pulados} já com "porque", não mexidos` : ''}`);
}

if (import.meta.url === pathToFileURL(process.argv[1] || '').href) {
  try { principal(process.argv.slice(2)); } catch (err) { console.error(`❌ ${err.message}`); process.exit(1); }
}
