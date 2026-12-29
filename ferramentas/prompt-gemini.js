// Monta o prompt pronto do Gemini para um assunto: roteiro + habilidades (texto oficial) + material de sala.
// Uso: node ferramentas/prompt-gemini.js <id>      → roteiros/prompts/<id>.md
//      node ferramentas/prompt-gemini.js --todos   → um arquivo para cada assunto que ainda não tem conteúdo
//      node ferramentas/prompt-gemini.js --lote [id1,id2,id3] → roteiros/lotes/lote-N.md (sem ids: os 3 próximos sem conteúdo)
//      node ferramentas/prompt-gemini.js --mais id1[,id2] → roteiros/prompts/<id>-mais.md (20 questões a mais; ciclo.js --acrescentar)
import { readFileSync, writeFileSync, existsSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';
import { RAIZ, CONTEUDO, materias, lerJson, acharAssunto } from './lib/arquivos.js';
import { gravarLote, proximosSemConteudo } from './lib/lote.js';
import { montarPromptMais, caminhoMais } from './lib/prompt-mais.js';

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

// Assuntos de leitura do Saeb: levam as regras de roteiros/regras-leitura-saeb.md e um foco por descritor.
const FOCO_LEITURA = {
  'lp-saeb-d1-localizar': 'Descritor D1: localizar informações explícitas (quem, o quê, onde, quando), escritas no texto. Os distratores usam outros dados do próprio texto.',
  'lp-saeb-d3-sentido': 'Descritor D3: inferir o sentido de uma palavra ou expressão pelo contexto. Os distratores são outros sentidos possíveis da palavra fora daquele texto.',
  'lp-saeb-d4-implicita': 'Descritor D4: inferir uma informação implícita (o que dá para concluir por pistas, sem estar escrito). Os distratores são conclusões apressadas ou frases copiadas do texto que não respondem.',
  'lp-saeb-d6-tema': 'Descritor D6: identificar o tema (o assunto principal do texto todo). Os distratores são detalhes do texto ou temas amplos demais.',
};
Object.entries(FOCO_LEITURA).forEach(([id, f]) => { FOCO[id] = `assunto de LEITURA (modelo Saeb). ${f} Os cartões ensinam a estratégia de leitura, com exemplos curtos.`; });
const REGRAS_LEITURA = join(RAIZ, 'roteiros', 'regras-leitura-saeb.md');

const habilidades = lerJson(join(CONTEUDO, 'habilidades.json'));

function materialDe(id) {
  const ids = [...new Set([id, ...(MATERIAL_EXTRA[id] || [])])];
  const partes = ids.map((x) => join(MATERIAL, `${x}.md`)).filter(existsSync)
    .map((p) => readFileSync(p, 'utf8').split('\n').filter((l) => !/^Reaproveitar:/.test(l)).join('\n').trim()); // notas internas não vão ao Gemini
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
  // As regras de leitura entram antes do formato da resposta (no lote, aparecem uma vez só).
  if (FOCO_LEITURA[id]) corpo = corpo.replace('### Formato da resposta', () => `${readFileSync(REGRAS_LEITURA, 'utf8').trim()}\n\n### Formato da resposta`);
  return `${corpo}\n`;
}

function gravar(id) {
  mkdirSync(PROMPTS, { recursive: true });
  writeFileSync(join(PROMPTS, `${id}.md`), montarPrompt(id));
  return `roteiros/prompts/${id}.md`;
}

if (process.argv[1]?.endsWith('prompt-gemini.js')) {
  const arg = process.argv[2];
  if (!arg) { console.log('Uso: node ferramentas/prompt-gemini.js <id> | --todos | --lote [id1,id2,id3] | --mais id1[,id2]'); process.exit(1); }
  if (arg === '--mais') {
    const ids = (process.argv[3] || '').split(',').map((x) => x.trim()).filter(Boolean);
    if (!ids.length) { console.log('Uso: node ferramentas/prompt-gemini.js --mais id1[,id2]'); process.exit(1); }
    mkdirSync(PROMPTS, { recursive: true });
    ids.forEach((id) => { writeFileSync(caminhoMais(id), montarPromptMais(id, montarPrompt)); console.log(`OK: roteiros/prompts/${id}-mais.md`); });
    process.exit(0);
  }
  if (arg === '--lote') {
    const ids = process.argv[3] ? process.argv[3].split(',').map((x) => x.trim()).filter(Boolean) : proximosSemConteudo(3);
    if (!ids.length) { console.log('Todos os assuntos de materias.json já têm conteúdo: nenhum lote a gerar.'); process.exit(0); }
    console.log(`OK: ${gravarLote(ids, montarPrompt)} (${ids.join(', ')})`);
    process.exit(0);
  }
  const ids = arg === '--todos'
    ? materias().flatMap((m) => m.assuntos.map((a) => a.id)).filter((id) => !acharAssunto(id))
    : [arg];
  ids.forEach((id) => console.log(`OK: ${gravar(id)}`));
  console.log(`${ids.length} prompt(s) gerado(s).`);
}
