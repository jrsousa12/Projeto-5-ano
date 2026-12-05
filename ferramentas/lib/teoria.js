// Motor de teoria: procura questões "fáceis de chutar" (pistas que entregam a resposta sem saber o conteúdo).
// Só avisa; nunca altera questões. Regras na receita motor-teoria.md do protocolo-token.
// Na multipla/lacuna a 1ª alternativa é a certa (o app embaralha).

const minusc = (t) => String(t ?? '').toLowerCase().replace(/\s+/g, ' ').trim();
const semAcento = (t) => minusc(t).normalize('NFD').replace(/[̀-ͯ]/g, '');
const ABSOLUTAS = /(?<!\p{L})(sempre|nunca|apenas|somente|jamais|todos|todas|nenhum|nenhuma|só)(?!\p{L})/iu;
const TODAS_NENHUMA = /\b(todas|nenhuma) (as|das) (alternativas|anteriores|respostas|opç(ões|ao)|acima)\b/i;
const NEGATIVA = /(?<!\p{L})(não|nao|incorreta|incorreto|errada|errado|exceto|falsa)(?!\p{L})/iu;
const VAZIAS = new Set(('para pela pelo pelas pelos como qual quais quando onde porque sobre entre esta este essa esse isso ' +
  'mais muito muita cada outra outro outras outros pode podem sendo seria foram tinha temos ainda depois antes também ' +
  'frase frases palavra palavras alternativa resposta correta certa texto abaixo complete').split(' '));

export const TIPOS = {
  longa: 'certa bem mais longa que as erradas',
  absolutas: '"sempre/nunca/apenas" só nas erradas',
  eco: 'só a certa repete palavras do enunciado',
  repetidas: 'alternativas repetidas',
  todas: '"todas/nenhuma das anteriores" (o app embaralha)',
  negativa: 'pergunta negativa sem destaque em MAIÚSCULAS',
  semPorque: 'errada sem explicação ("porque" vazio)',
  vfAbsolutas: 'V ou F: "sempre/nunca" só nas falsas (pista)',
  ligarRepetido: 'ligar: item repetido',
};

// Palavras de conteúdo (6+ letras, sem as comuns), sem acento.
const palavras = (t) => new Set(semAcento(t).match(/[a-z]{6,}/g)?.filter((p) => !VAZIAS.has(p)) || []);
// Tira o que está entre aspas, parênteses ou **negrito**: é exemplo citado, não a pergunta em si.
const semCitacoes = (t) => String(t ?? '').replace(/\*\*[^*]*\*\*|'[^']*'|"[^"]*"|“[^”]*”|\([^)]*\)/g, ' ');
const media = (xs) => xs.reduce((s, x) => s + x, 0) / (xs.length || 1);

function alternativas(q) {
  const av = [];
  const alt = q.alternativas || [];
  const [certa, ...erradas] = alt.map(String);
  if (!certa || !erradas.length) return av;
  const tamErr = media(erradas.map((x) => x.length));
  if (certa.length > 1.6 * tamErr && certa.length - tamErr > 15) av.push(['longa', `certa ${certa.length} letras × erradas ${Math.round(tamErr)}`]);
  const absErr = erradas.filter((x) => ABSOLUTAS.test(x)).length;
  if (absErr >= 2 && !ABSOLUTAS.test(certa)) av.push(['absolutas', `${absErr} erradas`]);
  if (q.tipo === 'multipla') {
    const enun = palavras(semCitacoes(q.enunciado));
    const ecoCerta = [...palavras(certa)].filter((p) => enun.has(p));
    const ecoErr = erradas.some((x) => [...palavras(x)].some((p) => enun.has(p)));
    if (ecoCerta.length && !ecoErr) av.push(['eco', ecoCerta.join(', ')]);
  }
  const vistos = alt.map(minusc);
  if (new Set(vistos).size < vistos.length) av.push(['repetidas', '']);
  if (alt.some((x) => TODAS_NENHUMA.test(x))) av.push(['todas', '']);
  if ((q.porque || []).some((p) => !minusc(p))) av.push(['semPorque', '']);
  return av;
}

// A pergunta é a última frase do enunciado (o que vem antes costuma ser o texto de apoio).
function negativa(q) {
  if (q.tipo !== 'multipla') return [];
  const frases = String(q.enunciado || '').split(/(?<=[.!?:])\s+/).filter(Boolean);
  const pergunta = frases.at(-1) || '';
  if (!/[?:]\s*$/.test(pergunta) || /^por que\b/i.test(pergunta.trim())) return [];
  const m = semCitacoes(pergunta).match(NEGATIVA);
  if (!m) return [];
  return m[0] === m[0].toUpperCase() ? [] : [['negativa', `"${m[0]}"`]];
}

function ligar(q) {
  const lados = [0, 1].map((i) => (q.pares || []).map((p) => minusc(p[i])));
  return lados.some((l) => new Set(l).size < l.length) ? [['ligarRepetido', '']] : [];
}

export function conferirQuestao(q) {
  const av = ['multipla', 'lacuna'].includes(q.tipo) ? [...alternativas(q), ...negativa(q)] : q.tipo === 'ligar' ? ligar(q) : [];
  return av.map(([tipo, detalhe]) => ({ tipo, detalhe, id: q.id }));
}

// V ou F: se as palavras absolutas aparecem 3+ vezes nas falsas e nunca nas verdadeiras, viram pista.
function vfAssunto(a) {
  const vf = (a.questoes || []).filter((q) => q.tipo === 'vf');
  const falsas = vf.filter((q) => q.resposta === false && ABSOLUTAS.test(q.afirmacao));
  const verdadeiras = vf.filter((q) => q.resposta === true && ABSOLUTAS.test(q.afirmacao));
  if (falsas.length >= 3 && !verdadeiras.length) {
    return falsas.map((q) => ({ tipo: 'vfAbsolutas', detalhe: `${falsas.length} falsas com a pista, 0 verdadeiras`, id: q.id }));
  }
  return [];
}

export function conferirAssunto(a) {
  return [...(a.questoes || []).flatMap(conferirQuestao), ...vfAssunto(a)].map((x) => ({ ...x, assunto: a.id, materia: a.materia }));
}
