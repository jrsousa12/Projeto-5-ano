// Questões quase iguais (no mesmo assunto ou entre assuntos): palavras em comum (Jaccard).
import { palavras, trecho } from './comum.js';

const PEQUENAS = new Set('a o as os e de do da dos das em no na nos nas um uma que para com por se ao à'.split(' '));
const chave = (q) => [q.afirmacao || q.enunciado || '', ...(q.alternativas || []).slice(0, 1), ...(q.pares || []).flat(), ...(q.itens || [])].join(' ');

export function conjunto(q) { return new Set(palavras(chave(q)).filter((p) => !PEQUENAS.has(p))); }

export function parecenca(a, b) {
  let comum = 0;
  for (const x of a) if (b.has(x)) comum++;
  return comum / (a.size + b.size - comum || 1);
}

// questoes: [{ q, assunto, materia }] → avisos para a 2ª questão de cada par parecido.
export function acharDuplicadas(questoes, limite = 0.85, minimo = 6) {
  const lista = questoes.map((x) => ({ ...x, c: conjunto(x.q) })).filter((x) => x.c.size >= minimo);
  const av = [];
  for (let i = 0; i < lista.length; i++) {
    for (let j = i + 1; j < lista.length; j++) {
      const p = parecenca(lista[i].c, lista[j].c);
      if (p >= limite) {
        const b = lista[j];
        av.push({ id: b.q.id, assunto: b.assunto, materia: b.materia, regra: 'duplicada', detalhe: `${Math.round(p * 100)}% parecida com ${lista[i].q.id}`, trecho: trecho(b.q.afirmacao || b.q.enunciado) });
      }
    }
  }
  return av;
}
