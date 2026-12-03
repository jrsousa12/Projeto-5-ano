// Conferidor de contas de um assunto de Matemática: recalcula as contas escritas nos textos e
// confere o gabarito das questões quando ele é uma conta (múltipla, lacuna, ligar, ordenar, V ou F).
// Devolve uma lista de avisos curtos; lista vazia = todas as contas fecham.
import { contasNoTexto, valorDoTexto, lerExpressao, lerValor, compararLados, mostrar } from './expressoes.js';

const SINAIS = ['<', '>', '='];
const VALE = { '<': (c) => c < 0, '>': (c) => c > 0, '=': (c) => c === 0 };
const curto = (q) => q.id.replace(/^.*-(q\d+)$/, '$1');

function contasErradas(texto, onde, saida) {
  for (const c of contasNoTexto(texto)) if (c.erro) saida.push(`${onde}: ${c.erro}`);
}

// Expressões com conta (+ − × ÷) que estão soltas no enunciado, sem "=" (ex.: "Quanto é 176 × 41?").
function contasSoltas(texto) {
  const s = String(texto || '');
  const ligadas = contasNoTexto(s).map((c) => c.trecho);
  const soltas = [];
  for (let i = 0; i < s.length; i++) {
    if (!/\d/.test(s[i]) || (i > 0 && /[\p{L}\d,./]/u.test(s[i - 1]))) continue;
    const e = lerExpressao(s, i);
    if (!e) continue;
    if (!e.invalida && e.ops > 0 && !ligadas.some((t) => t.includes(e.texto))) soltas.push(e);
    i = e.fim - 1;
  }
  return soltas;
}

// Par "A e B" no enunciado, para questões de comparar com <, > ou =.
function parParaComparar(texto) {
  const s = String(texto || '');
  const pares = [];
  for (const m of s.matchAll(/(?:^|[\s(])(\d[\d/ ,]*?)\s+e\s+(\d[\d/ ,]*\d)/g)) {
    const a = valorDoTexto(m[1]);
    const b = valorDoTexto(m[2]);
    if (a && b) pares.push([a, b]);
  }
  return pares.length === 1 ? pares[0] : null;
}

function conferirSinais(q, a, b, alternativas, saida) {
  const c = compararLados(a, b);
  if (c === null) return;
  const certos = alternativas.filter((x) => VALE[x](c));
  if (!VALE[alternativas[0]](c)) saida.push(`${curto(q)}: o gabarito diz ${a.texto} ${alternativas[0]} ${b.texto}, mas o certo é ${certos[0] || '?'}`);
}

// Alternativas que são afirmações com conta ("3/4 > 2/3, pois 9/12 > 8/12"): a certa é verdadeira, as erradas não.
function conferirAfirmacoes(q, alts, saida) {
  const contas = alts.map((x) => contasNoTexto(x));
  if (!contas.every((c) => c.length)) return false;
  const falsa = (c) => c.some((x) => x.erro);
  if (falsa(contas[0])) saida.push(`${curto(q)}: a alternativa certa "${alts[0]}" tem conta errada: ${contas[0].find((x) => x.erro).erro}`);
  contas.slice(1).forEach((c, k) => { if (!falsa(c)) saida.push(`${curto(q)}: a alternativa errada "${alts[k + 1]}" também é verdadeira`); });
  return true;
}

function conferirMultipla(q, saida) {
  const alts = (q.alternativas || []).map((x) => String(x).trim());
  if (conferirAfirmacoes(q, alts, saida)) return;
  if (alts.length && alts.every((x) => SINAIS.includes(x))) {
    const par = parParaComparar(q.enunciado);
    if (par) conferirSinais(q, ...par, alts, saida);
    return;
  }
  const soltas = contasSoltas(q.enunciado);
  const valores = alts.map(valorDoTexto);
  if (soltas.length !== 1 || valores.some((v) => !v)) return;
  const conta = soltas[0];
  const iguais = valores.map((v) => compararLados(conta, v));
  if (iguais.some((c) => c === null)) return;
  if (iguais[0] !== 0) saida.push(`${curto(q)}: ${conta.texto} dá ${mostrar(conta)}, mas a alternativa certa diz "${alts[0]}"`);
  iguais.slice(1).forEach((c, k) => { if (c === 0) saida.push(`${curto(q)}: a alternativa errada "${alts[k + 1]}" também é resultado de ${conta.texto}`); });
}

// Valor de uma alternativa: a conta inteira ("1/5 + 1/5 + 1/5") ou o primeiro número ("Fernanda, com 7/10").
function valorDaAlternativa(texto) {
  const e = valorDoTexto(texto);
  if (e) return e;
  const s = String(texto || '');
  for (let i = 0; i < s.length; i++) {
    if (!/[\dR]/.test(s[i]) || (i > 0 && /[\p{L}\d,./]/u.test(s[i - 1]))) continue;
    const v = lerValor(s, i);
    if (v) return { ...v, texto: s.slice(i, v.fim), inicio: i };
  }
  return null;
}

// Resultados a que a explicação chega, na ordem do texto: os lados das contas com "=", as contas
// soltas e o número depois de "temos", "obtendo", "é", "às"... ("somando, temos 5 170 visitantes").
const RE_CHEGA = /(?:^|[^\p{L}])(?:temos|obtendo|obtemos|chegando a|chegamos a|encontramos|resultando em|resulta em|dá|restam|sobram|sobra|falta|faltam|é igual a|correspondem a|corresponde a|equivale a|equivalem a|ou seja|é|são|às|fica|ficam)\s+/giu;
function resultadosDaExplicacao(texto) {
  const s = String(texto || '');
  const achados = contasNoTexto(s).filter((c) => c.rels.every((r) => r === '=')).flatMap((c) => c.lados.slice(1));
  achados.push(...contasSoltas(s));
  for (const m of s.matchAll(RE_CHEGA)) {
    const pos = m.index + m[0].length;
    const v = valorDaAlternativa(s.slice(pos, pos + 25));
    if (v) achados.push({ ...v, inicio: pos + (v.inicio || 0) });
  }
  return achados.sort((a, b) => a.inicio - b.inicio);
}

// Múltipla e lacuna de situação-problema: a explicação deve chegar no valor da alternativa certa.
// Vale primeiro o resultado FINAL da explicação; se ele não for nenhuma alternativa, qualquer resultado.
function conferirComExplicacao(q, saida) {
  const alts = (q.alternativas || []).map(valorDaAlternativa);
  if (alts.length < 2 || alts.some((v) => !v)) return;
  const chega = resultadosDaExplicacao(q.explicacao);
  if (!chega.length) return;
  const igual = (r, v) => compararLados(r, v) === 0;
  const final = chega.at(-1);
  let errada = -1;
  if (igual(final, alts[0])) return;
  errada = alts.findIndex((v, k) => k > 0 && igual(final, v));
  if (errada < 0) {
    if (chega.some((r) => igual(r, alts[0]))) return;
    errada = alts.findIndex((v, k) => k > 0 && chega.some((r) => igual(r, v)));
  }
  if (errada > 0) saida.push(`${curto(q)}: a explicação chega em ${alts[errada].texto}, que é a alternativa errada "${q.alternativas[errada]}" (gabarito: "${q.alternativas[0]}")`);
}

// Lacuna: põe cada alternativa no "___" e confere as contas que passam a existir.
function conferirLacuna(q, saida) {
  const enun = String(q.enunciado || '');
  if (!enun.includes('___')) return;
  const base = contasNoTexto(enun).length;
  (q.alternativas || []).forEach((alt, k) => {
    const contas = contasNoTexto(enun.replace('___', String(alt)));
    if (contas.length <= base) return;
    const erradas = contas.filter((c) => c.erro);
    if (k === 0 && erradas.length) saida.push(`${curto(q)}: com a resposta certa "${alt}": ${erradas[0].erro}`);
    if (k > 0 && !erradas.length) saida.push(`${curto(q)}: a alternativa errada "${alt}" também fecha a conta`);
  });
}

function conferirLigar(q, saida) {
  for (const [esq, dir] of q.pares || []) {
    const d = String(dir).trim();
    if (SINAIS.includes(d)) {
      const par = parParaComparar(esq);
      if (par) conferirSinais(q, ...par, [d, ...SINAIS.filter((x) => x !== d)], saida);
      continue;
    }
    const a = valorDoTexto(esq);
    const b = valorDoTexto(dir);
    if (!a || !b) continue;
    const c = compararLados(a, b);
    if (c !== null && c !== 0) saida.push(`${curto(q)}: o par "${esq}" → "${dir}" não fecha (${esq} dá ${mostrar(a)})`);
  }
}

function conferirOrdenar(q, saida) {
  const valores = (q.itens || []).map(valorDoTexto);
  if (valores.length < 2 || valores.some((v) => !v)) return;
  const desce = /decrescente|maior para o menor/i.test(q.enunciado || '');
  for (let k = 1; k < valores.length; k++) {
    const c = compararLados(valores[k - 1], valores[k]);
    if (c === null) return;
    if (desce ? c < 0 : c > 0) {
      saida.push(`${curto(q)}: a ordem certa não está ${desce ? 'decrescente' : 'crescente'} ("${q.itens[k - 1]}" e "${q.itens[k]}")`);
      return;
    }
  }
}

export function conferirQuestao(q) {
  const saida = [];
  const id = curto(q);
  if (q.tipo === 'vf' && q.resposta === true) contasErradas(q.afirmacao, `${id} (afirmação verdadeira)`, saida);
  if (q.tipo !== 'lacuna') contasErradas(q.enunciado, `${id} enunciado`, saida);
  contasErradas(q.explicacao, `${id} explicação`, saida);
  contasErradas(q.dica, `${id} dica`, saida);
  (q.porque || []).forEach((p, k) => contasErradas(p, `${id} porquê ${k + 1}`, saida));
  if (q.tipo === 'multipla') conferirMultipla(q, saida);
  if (q.tipo === 'lacuna') conferirLacuna(q, saida);
  const afirmacoes = (q.alternativas || []).every((x) => contasNoTexto(x).length);
  if ((q.tipo === 'multipla' || q.tipo === 'lacuna') && !afirmacoes && !saida.some((x) => x.startsWith(`${id}: `))) conferirComExplicacao(q, saida);
  if (q.tipo === 'ligar') conferirLigar(q, saida);
  if (q.tipo === 'ordenar') conferirOrdenar(q, saida);
  return saida;
}

export function conferirAssunto(a) {
  const saida = [];
  (a.cartoes || []).forEach((c, k) => {
    contasErradas(c.texto, `cartão ${k + 1}`, saida);
    contasErradas(c.exemplo, `cartão ${k + 1} (exemplo)`, saida);
  });
  (a.fiqueDeOlho || []).forEach((t, k) => contasErradas(t, `fique de olho ${k + 1}`, saida));
  (a.resumao || []).forEach((t, k) => contasErradas(t, `resumão ${k + 1}`, saida));
  (a.palavrasChave || []).forEach((p) => contasErradas(p.significado, `palavra-chave "${p.termo}"`, saida));
  for (const q of a.questoes || []) saida.push(...conferirQuestao(q));
  return saida.map((x) => `${a.id} ${x}`);
}
