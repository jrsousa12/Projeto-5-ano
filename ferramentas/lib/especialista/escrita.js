// Escrita: ortografia (lista da ficha geral), digitação (espaço, pontuação, palavra repetida)
// e linguagem do 5º ano (frase longa, enunciado longo, palavra difícil). Só avisa.
import { palavras, palavrasExatas, semCitacoes, frases, contarPalavras, expressao, trecho, semAcento } from './comum.js';

// Prepara a ficha geral uma vez.
export function prepararEscrita(geral) {
  return {
    ortografia: (geral?.ortografia || []).map((o) => ({ ...o, achar: expressao(o.errado, true) })),
    dificeis: (geral?.dificeis || []).map((d) => ({ ...d, prefixo: semAcento(d.palavra) })),
    permitidas: (geral?.permitidas || []).map(semAcento),
    limites: { palavrasFrase: 30, palavrasEnunciado: 60, palavrasExplicacao: 60, ...(geral?.limites || {}) },
  };
}

const LINGUAGEM = new Set(['enunciado', 'explicacao', 'afirmacaoV', 'afirmacaoF', 'dica', 'texto']);
const PONTO_FINAL = new Set(['explicacao', 'afirmacaoV', 'afirmacaoF']);
const MAIUSCULA = new Set(['explicacao', 'afirmacaoV', 'afirmacaoF', 'enunciado']);

function digitacao(t) {
  const av = [];
  const x = t.texto;
  const d = (detalhe) => av.push({ id: t.id, regra: 'digitacao', detalhe: `${detalhe} (${t.papel})`, trecho: trecho(x) });
  if (/\S {2,}\S/.test(x)) d('espaço duplo');
  if (/\s[,;!?]|\s\.(?!\.)/.test(x)) d('espaço antes da pontuação');
  const rep = x.match(/(?<![\p{L}-])(\p{L}{2,})\s+\1(?![\p{L}-])/iu);
  if (rep) d(`palavra repetida "${rep[0]}"`);
  const conta = (re) => (x.match(re) || []).length;
  if (conta(/\(/g) !== conta(/\)/g)) d('parêntese sem par');
  if (conta(/“/g) !== conta(/”/g) || conta(/"/g) % 2 || conta(/\*\*/g) % 2) d('aspas ou negrito sem par');
  if (PONTO_FINAL.has(t.papel) && /[\p{L}\p{N}]$/u.test(x.trim())) d('sem ponto final');
  if (MAIUSCULA.has(t.papel) && /^\p{Ll}/u.test(x.trim())) d('começa com letra minúscula');
  return av;
}

function ortografia(t, e, materia) {
  // Em Português a alternativa errada pode ter erro de propósito (é o distrator).
  if (t.papel === 'errada' && materia === 'portugues') return [];
  const toks = palavrasExatas(semCitacoes(t.texto));
  return e.ortografia.filter((o) => o.achar(toks) >= 0)
    .map((o) => ({ id: t.id, regra: 'ortografia', detalhe: `"${o.errado.replace(/^re:/, '')}" → ${o.certo} (${t.papel})`, trecho: trecho(t.texto) }));
}

function linguagem(t, e, conhecidas) {
  const av = [];
  const L = e.limites;
  const add = (detalhe) => av.push({ id: t.id, regra: 'linguagem', detalhe: `${detalhe} (${t.papel})`, trecho: trecho(t.texto) });
  if (LINGUAGEM.has(t.papel)) {
    const longa = frases(t.texto).map(contarPalavras).find((n) => n > L.palavrasFrase);
    if (longa) add(`frase com ${longa} palavras (meta: até ${L.palavrasFrase})`);
    const n = contarPalavras(t.texto);
    if (t.papel === 'enunciado' && n > L.palavrasEnunciado) add(`enunciado com ${n} palavras (meta: até ${L.palavrasEnunciado})`);
    if (t.papel === 'explicacao' && n > L.palavrasExplicacao) add(`explicação com ${n} palavras (meta: até ${L.palavrasExplicacao})`);
  }
  const toks = palavras(semCitacoes(t.texto));
  for (const d of e.dificeis) {
    const achou = toks.find((p) => p.startsWith(d.prefixo) && !conhecidas.has(p) && !e.permitidas.some((x) => p.startsWith(x)));
    if (achou) add(`palavra difícil "${achou}" → ${d.troca}`);
  }
  return av;
}

// Palavras ensinadas no próprio assunto (palavras-chave) não contam como difíceis.
export const palavrasConhecidas = (a) => new Set((a.palavrasChave || []).flatMap((p) => palavras(p.termo)));

export function conferirEscrita(textos, e, { materia, conhecidas = new Set() } = {}) {
  return textos.flatMap((t) => [...digitacao(t), ...ortografia(t, e, materia), ...linguagem(t, e, conhecidas)]);
}
