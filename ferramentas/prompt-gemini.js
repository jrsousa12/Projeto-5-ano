// Monta o prompt pronto do Gemini para um assunto: roteiro + habilidades (texto oficial) + material de sala.
// Uso: node ferramentas/prompt-gemini.js <id>      → roteiros/prompts/<id>.md
//      node ferramentas/prompt-gemini.js --todos   → um arquivo para cada assunto que ainda não tem conteúdo
import { readFileSync, writeFileSync, existsSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';
import { RAIZ, CONTEUDO, materias, lerJson, acharAssunto } from './lib/arquivos.js';

const MATERIAL = join(RAIZ, 'roteiros', 'material-sala');
const PROMPTS = join(RAIZ, 'roteiros', 'prompts');

// Assuntos que usam o material de outro arquivo (além do próprio <id>.md).
const MATERIAL_EXTRA = {
  'lp-verbos': ['lp-verbos'],
  'lp-verbos-1conj': ['lp-verbos'],
  'lp-verbos-2conj': ['lp-verbos', 'lp-verbo-por'],
  'lp-verbos-3conj': ['lp-verbos'],
  'lp-verbo-por': ['lp-verbos'],
  'lp-verbos-auxiliares': ['lp-verbos'],
};

// Recado extra para o Gemini em assuntos que precisam de um foco claro.
const FOCO = {
  'lp-verbos-1conj': 'Use verbos regulares terminados em -AR (cantar, falar, andar, cortar, desenhar). Mostre a conjugação nos modos indicativo, subjuntivo e imperativo e nas formas nominais, destacando as terminações.',
  'lp-verbos-2conj': 'Use verbos regulares terminados em -ER (vender, comer, correr, escrever). Mostre os modos indicativo, subjuntivo, imperativo e as formas nominais. Lembre que o verbo pôr também é da 2ª conjugação (tem assunto próprio).',
  'lp-verbos-3conj': 'Use verbos regulares terminados em -IR (partir, dividir, abrir, dormir). Mostre os modos indicativo, subjuntivo, imperativo e as formas nominais.',
  'lp-verbos': 'Conceito de verbo (ação, estado, fenômeno da natureza), as três conjugações, tempos (presente, pretérito, futuro), pessoa e número, os três modos e as formas nominais, em visão geral.',
  'ci-animais-grupos': 'Abertura do capítulo: o que é animal, hábitat (terrestres, aquáticos, anfíbios), locomoção, comunicação, ovíparos e vivíparos, invertebrados × vertebrados e Zoologia.',
};

const habilidades = lerJson(join(CONTEUDO, 'habilidades.json'));

function materialDe(id) {
  const ids = [...new Set([id, ...(MATERIAL_EXTRA[id] || [])])];
  const partes = ids.map((x) => join(MATERIAL, `${x}.md`)).filter(existsSync).map((p) => readFileSync(p, 'utf8').trim());
  return partes.length ? partes.join('\n\n') : 'Não há material de sala transcrito para este assunto. Siga a BNCC e o nível do 5º ano.';
}

export function montarPrompt(id) {
  const m = materias().find((x) => x.assuntos.some((a) => a.id === id));
  if (!m) throw new Error(`Assunto "${id}" não está em materias.json`);
  const a = m.assuntos.find((x) => x.id === id);
  const roteiro = readFileSync(join(RAIZ, 'roteiros', 'conteudo-gemini.md'), 'utf8');
  const inicio = roteiro.indexOf('## INÍCIO DO PROMPT');
  const fim = roteiro.indexOf('## FIM DO PROMPT');
  let corpo = roteiro.slice(roteiro.indexOf('\n', inicio) + 1, fim).trim();
  const habs = a.habilidades.map((c) => `- ${c}: ${habilidades[c] || '(texto não encontrado)'}`).join('\n');
  const foco = FOCO[id] ? `\n\n**Foco deste assunto**: ${FOCO[id]}` : '';
  corpo = corpo
    .replace('{{TITULO}}', `${a.titulo}${a.prova === false ? ' (assunto extra, não é da prova)' : ''}`)
    .replace('{{ID}}', id)
    .replace('{{MATERIA}}', m.id)
    .replace('{{HABILIDADES}}', habs + foco)
    .replace('{{MATERIAL}}', materialDe(id));
  return `${corpo}\n`;
}

function gravar(id) {
  mkdirSync(PROMPTS, { recursive: true });
  writeFileSync(join(PROMPTS, `${id}.md`), montarPrompt(id));
  return `roteiros/prompts/${id}.md`;
}

if (process.argv[1]?.endsWith('prompt-gemini.js')) {
  const arg = process.argv[2];
  if (!arg) { console.log('Uso: node ferramentas/prompt-gemini.js <id> | --todos'); process.exit(1); }
  const ids = arg === '--todos'
    ? materias().flatMap((m) => m.assuntos.map((a) => a.id)).filter((id) => !acharAssunto(id))
    : [arg];
  ids.forEach((id) => console.log(`OK: ${gravar(id)}`));
  console.log(`${ids.length} prompt(s) gerado(s).`);
}
