// Coerência de cada questão: gabarito × explicação, dica que entrega a resposta, "porque" copiado,
// lacuna que dobra palavra e habilidade BNCC que não combina com a matéria. Só avisa.
import { palavras, frases, temNegacao, expressao, trecho, semAcento } from './comum.js';

const AREA = { portugues: 'LP', matematica: 'MA', historia: 'HI', geografia: 'GE', ciencias: 'CI', 'educacao-fisica': 'EF', arte: 'AR', 'ensino-religioso': 'ER' };
const CODIGO = /^EF\d{2}([A-Z]{2})\d{2}$/;
// Alternativas curtas e comuns demais para procurar no texto (pronomes, artigos).
const COMUNS = new Set('a o as os e um uma de do da em no na me te se lhe nos vos ele ela eu tu nos eles elas sim nao'.split(' '));

export function conferirHabilidade(codigo, materia) {
  const m = CODIGO.exec(String(codigo ?? ''));
  if (!m) return `código "${codigo}" fora do formato BNCC (ex.: EF05MA06)`;
  if (AREA[materia] && m[1] !== AREA[materia]) return `código "${codigo}" é de ${m[1]}, mas a matéria é ${materia} (${AREA[materia]})`;
  return '';
}

function vf(q) {
  const ex = semAcento(q.explicacao).trim();
  const diz = q.resposta
    ? /^(falso|errado|incorreto|mentira)\b|\b(afirmacao|frase|sentenca) (e|esta) (falsa|errada|incorreta)/.test(ex)
    : /^(verdadeiro|certo|correto|exato|sim)\b|\b(afirmacao|frase|sentenca) (e|esta) (verdadeira|certa|correta)/.test(ex);
  return diz ? [['contradiz', `a explicação fala o contrário do gabarito (${q.resposta ? 'V' : 'F'})`]] : [];
}

const procuravel = (alt) => { const n = palavras(alt).join(" "); return n.length >= 2 && !COMUNS.has(n) ? expressao(alt) : null; };

function escolha(q) {
  const av = [];
  const [certa, ...erradas] = (q.alternativas || []).map(String);
  if (!certa) return av;
  const toksEx = palavras(q.explicacao);
  const acharCerta = procuravel(certa);
  const citaCerta = acharCerta && acharCerta(toksEx) >= 0;
  if (acharCerta && !citaCerta) {
    // Errada citada numa frase sem negação, e a certa nem aparece: a explicação pode estar trocada.
    for (const e of erradas) {
      const achar = procuravel(e);
      if (!achar) continue;
      const frase = frases(q.explicacao).find((f) => { const t = palavras(f); return !temNegacao(t) && achar(t) >= 0; });
      if (frase) { av.push(['explicacaoErrada', `a explicação fala de "${e}" (errada) e não fala de "${certa}" (certa)`]); break; }
    }
  }
  if (q.dica && acharCerta && acharCerta(palavras(q.dica)) >= 0 && acharCerta(palavras(q.enunciado)) < 0) {
    av.push(['dicaEntrega', `a dica já traz a resposta "${certa}"`]);
  }
  const pq = (q.porque || []).map((x) => semAcento(x).trim());
  if (new Set(pq).size < pq.length) av.push(['porqueRepetido', 'duas erradas com o mesmo "porque"']);
  if (pq.includes(semAcento(q.explicacao).trim())) av.push(['porqueRepetido', '"porque" igual à explicação']);
  if (q.tipo === 'lacuna') {
    const [antes, depois] = String(q.enunciado).split(/_{2,}/);
    const ult = palavras(antes).at(-1);
    const prim = palavras(depois).at(0);
    const tc = palavras(certa);
    if ((ult && ult === tc[0]) || (prim && prim === tc.at(-1))) av.push(['lacunaDobrada', `com a resposta, a palavra se repete ("${ult === tc[0] ? ult : prim}")`]);
  }
  return av;
}

export function conferirCoerencia(q, materia) {
  const av = q.tipo === 'vf' ? vf(q) : ['multipla', 'lacuna'].includes(q.tipo) ? escolha(q) : [];
  const hab = conferirHabilidade(q.habilidade, materia);
  if (hab) av.push(['habilidade', hab]);
  return av.map(([regra, detalhe]) => ({ id: q.id, regra, detalhe, trecho: trecho(q.afirmacao || q.enunciado) }));
}
