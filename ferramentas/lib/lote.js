// Prompt do Gemini com vários assuntos de uma vez (lote), montado a partir do prompt de cada
// assunto (roteiros/conteudo-gemini.md). Resposta esperada: um bloco JSON por assunto.
import { readdirSync, writeFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';
import { RAIZ, materias, acharAssunto } from './arquivos.js';

const LOTES = join(RAIZ, 'roteiros', 'lotes');
const trecho = (t, de, ate) => t.slice(t.indexOf(de), ate ? t.indexOf(ate) : undefined);

// Os próximos `n` assuntos de materias.json que ainda não têm conteúdo.
// Assuntos do Saeb vão de 2 em 2 (cada questão leva um texto ou uma figura, e a resposta fica longa) e só com
// outros de mesmas regras: leitura com leitura, figura com figura, da mesma matéria.
export function proximosSemConteudo(n = 3) {
  const faltam = materias().flatMap((m) => m.assuntos.map((a) => ({ id: a.id, saeb: a.id.includes('-saeb-'), regras: `${m.id} ${Boolean(a.figura)}` })))
    .filter((a) => !acharAssunto(a.id));
  const [primeiro] = faltam;
  if (!primeiro?.saeb) return faltam.filter((a) => !a.saeb).slice(0, n).map((a) => a.id);
  return faltam.filter((a) => a.saeb && a.regras === primeiro.regras).slice(0, Math.min(n, 2)).map((a) => a.id);
}

function montarLote(ids, montarPrompt) {
  const prompts = ids.map(montarPrompt);
  const assuntos = prompts.map((t, i) => {
    const bloco = trecho(t, '**Assunto**', '### Regras pedagógicas').trim();
    const titulo = bloco.match(/\*\*Assunto\*\*: (.*)/)[1];
    return `## ASSUNTO ${i + 1}: ${titulo}\n${bloco.replace(/^\*\*Assunto\*\*:.*\n/, '')}`;
  });
  const comum = trecho(prompts[0], '### Regras pedagógicas', '### Formato da resposta').trim()
    .replace(/^### (.*)$/gm, (_, x) => `## ${x.toUpperCase()}`)
    .replace('## REGRAS PEDAGÓGICAS', '## REGRAS PEDAGÓGICAS (valem para todos os assuntos)')
    .replace('## QUANTIDADES', '## QUANTIDADES (para cada assunto)')
    .replace('uma das habilidades acima', 'uma das habilidades do respectivo assunto');
  const ini = prompts[0].indexOf('```json', prompts[0].indexOf('### Formato da resposta'));
  const exemplo = prompts[0].slice(ini, prompts[0].indexOf('```', ini + 7) + 3).replace('"materia": "portugues"', '"materia": "a matéria indicada no assunto"');
  const revisao = prompts[0].slice(prompts[0].indexOf('Antes de responder, revise:')).trim()
    .replace('revise:', `revise cada um dos ${ids.length} JSONs:`).replace('da lista acima', 'da lista do respectivo assunto');
  const n = ids.length;
  return [
    `Você é professor do 5º ano do Ensino Fundamental e autor de material didático alinhado à **BNCC**. Escreva o conteúdo de estudo de **${n} assuntos** para um aplicativo de revisão para as provas. O aplicativo se chama **Estude com a Clau**, e a mascote é a **Clau, uma corujinha** que conversa com as alunas.`,
    'Cada assunto vira um JSON independente, com suas próprias habilidades, suas próprias 20 questões e seus próprios ids. Não misture o conteúdo de um assunto com o do outro.',
    ...assuntos,
    comum,
    `## FORMATO DA RESPOSTA\nResponda com **exatamente ${n} blocos de código JSON**, um para cada assunto, na ordem: ${ids.join(', ')}. Cada bloco é um JSON válido e completo, **sem comentários**. Não escreva nenhum texto antes, entre ou depois dos blocos. **Não junte os ${n} em uma lista**: são ${n} blocos separados. Cada um segue este formato:`,
    exemplo,
    revisao,
  ].join('\n\n') + '\n';
}

// Grava roteiros/lotes/lote-N.md (N = próximo número) e devolve o caminho relativo.
export function gravarLote(ids, montarPrompt) {
  mkdirSync(LOTES, { recursive: true });
  const numeros = readdirSync(LOTES).map((f) => Number(f.match(/^lote-(\d+)\.md$/)?.[1])).filter(Boolean);
  const arq = `lote-${(numeros.length ? Math.max(...numeros) : 0) + 1}.md`;
  writeFileSync(join(LOTES, arq), montarLote(ids, montarPrompt));
  return `roteiros/lotes/${arq}`;
}
