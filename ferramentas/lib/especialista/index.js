// Motor especialista: junta fatos, escrita e coerência de cada assunto e dá a nota de risco de cada questão.
// Só avisa; nunca altera questões. Peças em ferramentas/lib/especialista/; fichas em ferramentas/fichas/especialista/.
import { textosQuestao, textosAssunto } from './textos.js';
import { prepararFatos, conferirFatos } from './fatos.js';
import { prepararEscrita, conferirEscrita, palavrasConhecidas } from './escrita.js';
import { conferirCoerencia, conferirHabilidade } from './coerencia.js';
import { acharDuplicadas } from './duplicadas.js';
import { carregar } from './fichas.js';

// Regra → [peso na nota de risco, nome para o dono].
export const REGRAS = {
  fatoResposta: [60, 'gabarito com fato errado (pela ficha)'],
  contradiz: [60, 'explicação contradiz o gabarito'],
  habilidade: [40, 'habilidade BNCC não combina'],
  explicacaoErrada: [35, 'explicação fala da alternativa errada'],
  fato: [30, 'texto com fato errado (pela ficha)'],
  dicaEntrega: [25, 'dica entrega a resposta'],
  lacunaDobrada: [25, 'lacuna repete palavra'],
  duplicada: [20, 'questão quase igual a outra'],
  ortografia: [20, 'ortografia'],
  porqueRepetido: [10, '"porque" repetido'],
  linguagem: [8, 'linguagem difícil ou longa para o 5º ano'],
  digitacao: [5, 'digitação (espaço, pontuação)'],
};

export function preparar(materia) {
  return { fatos: prepararFatos(carregar(materia)), escrita: prepararEscrita(carregar('geral')) };
}

export function conferirAssunto(a, prep = preparar(a.materia)) {
  const ctx = { materia: a.materia, conhecidas: palavrasConhecidas(a) };
  const porQuestao = (a.questoes || []).flatMap((q) => {
    const textos = textosQuestao(q);
    return [...conferirFatos(textos, prep.fatos), ...conferirEscrita(textos, prep.escrita, ctx), ...conferirCoerencia(q, a.materia)];
  });
  const doAssunto = textosAssunto(a);
  const habs = (a.habilidades || []).map((h) => conferirHabilidade(h, a.materia)).filter(Boolean)
    .map((detalhe) => ({ id: `${a.id}:habilidades`, regra: 'habilidade', detalhe, trecho: '' }));
  return [...porQuestao, ...conferirFatos(doAssunto, prep.fatos), ...conferirEscrita(doAssunto, prep.escrita, ctx), ...habs]
    .map((x) => ({ ...x, assunto: a.id, materia: a.materia }));
}

// Nota de risco (0–100) por questão/texto: soma dos pesos das regras diferentes que avisaram.
export function notas(avisos) {
  const por = new Map();
  for (const x of avisos) {
    if (!por.has(x.id)) por.set(x.id, { id: x.id, assunto: x.assunto, materia: x.materia, regras: new Set(), avisos: [] });
    const p = por.get(x.id);
    p.regras.add(x.regra);
    p.avisos.push(x);
  }
  return [...por.values()].map((p) => ({ ...p, nota: Math.min(100, [...p.regras].reduce((s, r) => s + (REGRAS[r]?.[0] || 5), 0)) }))
    .sort((a, b) => b.nota - a.nota || a.id.localeCompare(b.id));
}

// Vários assuntos de uma vez (inclui questões quase iguais entre assuntos).
export function conferirTudo(assuntos) {
  const avisos = assuntos.flatMap((a) => conferirAssunto(a));
  const todas = assuntos.flatMap((a) => (a.questoes || []).map((q) => ({ q, assunto: a.id, materia: a.materia })));
  return [...avisos, ...acharDuplicadas(todas)];
}
