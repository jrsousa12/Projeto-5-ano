// Lê contas escritas no texto ("13 416 + 15 962 = 29 378", "3 × 2/8 = 6/8", "1 kg = 1 000 g",
// "2/5 > 1/3", "19h30 + 45 min = 20h15") e confere se fecham. Contas exatas, com frações.
import { fracao, somar, subtrair, multiplicar, dividir, comparar, inteiro, escrever, divisaoComResto } from '../../app-aluna/js/motor/numeros.js';

// Unidades: [nome, grandeza, quanto vale na unidade base]. Mais longas primeiro.
const UNIDADES = [
  ['miligramas', 'massa', [1, 1000]], ['miligrama', 'massa', [1, 1000]], ['mg', 'massa', [1, 1000]],
  ['quilogramas', 'massa', [1000]], ['quilograma', 'massa', [1000]], ['quilos', 'massa', [1000]], ['quilo', 'massa', [1000]], ['kg', 'massa', [1000]],
  ['toneladas', 'massa', [1000000]], ['tonelada', 'massa', [1000000]], ['gramas', 'massa', [1]], ['grama', 'massa', [1]],
  ['mililitros', 'capacidade', [1]], ['mililitro', 'capacidade', [1]], ['mL', 'capacidade', [1]], ['ml', 'capacidade', [1]],
  ['litros', 'capacidade', [1000]], ['litro', 'capacidade', [1000]], ['L', 'capacidade', [1000]],
  ['segundos', 'tempo', [1]], ['segundo', 'tempo', [1]], ['seg', 'tempo', [1]], ['minutos', 'tempo', [60]], ['minuto', 'tempo', [60]],
  ['min', 'tempo', [60]], ['horas', 'tempo', [3600]], ['hora', 'tempo', [3600]],
  ['cm²', 'area', [1]], ['m²', 'area', [10000]], ['km', 'comprimento', [100000]], ['cm', 'comprimento', [1]],
  ['metros', 'comprimento', [100]], ['metro', 'comprimento', [100]], ['°C', 'temperatura', [1]], ['ºC', 'temperatura', [1]],
  ['reais', 'dinheiro', [1]], ['real', 'dinheiro', [1]],
  ['g', 'massa', [1]], ['t', 'massa', [1000000]], ['s', 'tempo', [1]], ['h', 'tempo', [3600]], ['m', 'comprimento', [100]],
];
const fonte = (s) => s.replace(/[$]/g, (c) => `\\${c}`);
const RE_UNIDADE = new RegExp(`\\s?(?:de\\s)?(${UNIDADES.map(([u]) => fonte(u)).join('|')})(?![\\p{L}\\d²])`, 'uy');
const RE_HORA = /(\d{1,2})h(\d{2})?(?![\p{L}\d])/uy;
const RE_NUM = /(R\$\s?)?(\d{1,3}(?:[   ]\d{3})+(?!\d)|\d+)(?:,(\d+))?/y;
const RE_FRAC = /\/(\d+)/y;
const RE_MISTO = /\s(\d+)\/(\d+)/y;
const RE_OP = /(?:\s*([+−–×÷])\s*|\s+(-|x|de)\s+)/y;
const RE_REL = /\s*(=|<|>|≠|≤|≥)\s*/y;

const casar = (re, s, i) => { re.lastIndex = i; const m = re.exec(s); return m; };
const digitos = (x) => Number(x.replace(/\D/g, ''));

// Um valor no texto, a partir da posição i: { v (na unidade base), grandeza, fator, unidade, fim, natural }.
export function lerValor(s, i) {
  const h = casar(RE_HORA, s, i);
  if (h) {
    const seg = Number(h[1]) * 3600 + Number(h[2] || 0) * 60;
    return { v: fracao(seg), grandeza: 'tempo', fator: fracao(3600), unidade: 'h', fim: RE_HORA.lastIndex, hora: true };
  }
  const m = casar(RE_NUM, s, i);
  if (!m) return null;
  let fim = RE_NUM.lastIndex;
  let v = m[3] ? fracao(digitos(m[2] + m[3]), 10 ** m[3].length) : fracao(digitos(m[2]));
  let natural = !m[3];
  if (!m[3] && !/\s/.test(m[2])) {
    const fr = casar(RE_FRAC, s, fim);
    if (fr) { v = fracao(digitos(m[2]), Number(fr[1])); fim = RE_FRAC.lastIndex; natural = false; }
    else {
      const mi = casar(RE_MISTO, s, fim);
      if (mi) { v = somar(v, fracao(Number(mi[1]), Number(mi[2]))); fim = RE_MISTO.lastIndex; natural = false; }
    }
  }
  if (!v) return null;
  if (s[fim] === '%') { v = multiplicar(v, fracao(1, 100)); fim += 1; natural = false; }
  let grandeza = m[1] ? 'dinheiro' : null;
  let fator = fracao(1);
  let unidade = m[1] ? 'R$' : '';
  const u = casar(RE_UNIDADE, s, fim);
  if (u) {
    const [nome, g, [a, b = 1]] = UNIDADES.find(([x]) => x === u[1]);
    grandeza = g; fator = fracao(a, b); unidade = nome; fim = RE_UNIDADE.lastIndex;
  }
  return { v: multiplicar(v, fator), grandeza, fator, unidade, fim, natural: natural && !grandeza };
}

// Junta dois valores numa operação; null se a conta não faz sentido (ex.: kg + minutos).
function operar(op, a, b) {
  const g = a.grandeza || b.grandeza;
  const base = a.grandeza ? a : b;
  if (op === '+' || op === '−') {
    if (a.grandeza && b.grandeza && a.grandeza !== b.grandeza) return null;
    const x = a.grandeza ? a.v : multiplicar(a.v, base.fator);
    const y = b.grandeza ? b.v : multiplicar(b.v, base.fator);
    return { v: op === '+' ? somar(x, y) : subtrair(x, y), grandeza: g, fator: base.fator, unidade: base.unidade };
  }
  if (op === '×') {
    if (a.grandeza && b.grandeza) return null;
    return { v: multiplicar(a.v, b.v), grandeza: g, fator: base.fator, unidade: base.unidade };
  }
  if (!b.grandeza) return b.v.n === 0 ? null : { v: dividir(a.v, b.v), grandeza: a.grandeza, fator: a.fator, unidade: a.unidade };
  if (a.grandeza === b.grandeza) return { v: dividir(a.v, b.v), grandeza: null, fator: fracao(1), unidade: '' };
  return null;
}

const NOME_OP = { '+': '+', '−': '−', '–': '−', '-': '−', '×': '×', x: '×', de: '×', '÷': '÷' };

// Uma expressão (valor op valor op ...), respeitando × e ÷ antes de + e −.
export function lerExpressao(s, i) {
  const primeiro = lerValor(s, i);
  if (!primeiro) return null;
  const termos = [primeiro];
  const ops = [];
  let fim = primeiro.fim;
  for (;;) {
    const o = casar(RE_OP, s, fim);
    if (!o) break;
    const nome = o[1] || o[2];
    // "de" só vale como vezes depois de fração ou porcentagem ("1/2 de 3").
    if (nome === 'de' && (termos.at(-1).natural || termos.at(-1).grandeza)) break;
    const prox = lerValor(s, RE_OP.lastIndex);
    if (!prox) break;
    ops.push(NOME_OP[nome]);
    termos.push(prox);
    fim = prox.fim;
  }
  const divisao = ops.length === 1 && ops[0] === '÷' && termos.every((t) => t.natural) ? [termos[0].v.n, termos[1].v.n] : null;
  // 1ª passada: × e ÷; 2ª: + e −.
  const pilha = [termos[0]];
  const resto = [];
  for (let k = 0; k < ops.length; k++) {
    if (ops[k] === '×' || ops[k] === '÷') {
      const r = operar(ops[k], pilha.pop(), termos[k + 1]);
      if (!r) return { invalida: true, fim };
      pilha.push(r);
    } else { resto.push(ops[k]); pilha.push(termos[k + 1]); }
  }
  let total = pilha[0];
  for (let k = 0; k < resto.length; k++) {
    total = operar(resto[k], total, pilha[k + 1]);
    if (!total) return { invalida: true, fim };
  }
  return { ...total, ops: ops.length, divisao, hora: termos.some((t) => t.hora), inicio: i, fim, texto: s.slice(i, fim) };
}

// Compara dois lados; devolve -1, 0, 1 ou null (grandezas diferentes: não dá para conferir).
export function compararLados(a, b) {
  if (a.grandeza && b.grandeza && a.grandeza !== b.grandeza) return null;
  const x = a.grandeza ? a.v : multiplicar(a.v, b.grandeza ? b.fator : fracao(1));
  const y = b.grandeza ? b.v : multiplicar(b.v, a.grandeza ? a.fator : fracao(1));
  return comparar(x, y);
}

// Valor escrito na unidade do lado, para a mensagem ("dá 568", "dá 2,5 L").
export function mostrar(e) {
  const v = e.grandeza ? dividir(e.v, e.fator) : e.v;
  if (e.hora) { const t = e.v.n / e.v.d; return `${Math.floor(t / 3600)}h${String(Math.round((t % 3600) / 60)).padStart(2, '0')}`; }
  return `${escrever(v, { decimal: !!e.grandeza })}${e.unidade && e.unidade !== 'R$' ? ` ${e.unidade}` : ''}`;
}

const VALE = { '=': (c) => c === 0, '<': (c) => c < 0, '>': (c) => c > 0, '≠': (c) => c !== 0, '≤': (c) => c <= 0, '≥': (c) => c >= 0 };
const RE_RESTO = /(?:resto|restam|resta|sobram|sobra)\D{0,15}?(\d+)/;

// Confere uma relação a = b (ou <, >) entre duas expressões. Devolve null se fecha, ou o motivo.
function conferirPar(a, rel, b, depois) {
  const c = compararLados(a, b);
  if (c === null) return null;
  if (VALE[rel](c)) return null;
  // Divisão com resto: "139 ÷ 4 = 34, e restam 3".
  if (rel === '=' && a.divisao && inteiro(b.v) && !b.grandeza) {
    const { quociente, resto } = divisaoComResto(...a.divisao);
    if (quociente === b.v.n) {
      const r = RE_RESTO.exec(depois.slice(0, 60));
      return r && Number(r[1]) !== resto ? `o resto de ${a.texto} é ${resto}, não ${r[1]}` : null;
    }
    return `${a.texto} dá ${quociente} e resto ${resto}`;
  }
  if (rel === '=') return `${a.texto} dá ${mostrar(a)}, não ${b.texto}`;
  return `${a.texto} ${rel} ${b.texto} é falso (${mostrar(a)} e ${mostrar(b)})`;
}

const LIMITE = /[\p{L}\d,./]/u;
// O número é só parte de uma soma em palavras ("1 min e 20 s = 80 s", "30 min mais 15 min = 20h15"):
// o "=" que vem depois fala da soma toda, então não dá para conferir só este pedaço.
const PARTE_DE_SOMA = /(?:\d\s?(?:h|min|minutos?|horas?|s|seg|segundos?)\s+e|\bmais|\bmenos)\s+$/iu;

// Todas as contas com =, <, > do texto, já conferidas: [{ trecho, erro }] (erro null = fecha).
export function contasNoTexto(texto) {
  const s = String(texto || '');
  const achadas = [];
  for (let i = 0; i < s.length; i++) {
    if (!/[\dR]/.test(s[i]) || (i > 0 && LIMITE.test(s[i - 1]))) continue;
    const e = lerExpressao(s, i);
    if (!e) continue;
    if (PARTE_DE_SOMA.test(s.slice(Math.max(0, i - 14), i))) { i = e.fim - 1; continue; }
    const lados = [e];
    const rels = [];
    let fim = e.fim;
    for (;;) {
      const r = casar(RE_REL, s, fim);
      if (!r) break;
      const prox = lerExpressao(s, RE_REL.lastIndex);
      if (!prox) break;
      rels.push(r[1]); lados.push(prox); fim = prox.fim;
    }
    if (rels.length) {
      if (lados.some((l) => l.invalida)) { i = fim - 1; continue; }
      const erros = rels.map((r, k) => conferirPar(lados[k], r, lados[k + 1], s.slice(fim))).filter(Boolean);
      achadas.push({ trecho: s.slice(i, fim), erro: erros[0] || null, lados, rels });
    }
    i = fim - 1;
  }
  return achadas;
}

// Lê um texto que é só uma expressão (alternativa, item de ordenar, lado do ligar).
// Aceita no fim um complemento entre parênteses ou depois de vírgula/"ou" ("5/2, ou 2 1/2 de fita").
export function valorDoTexto(texto) {
  const s = String(texto || '').trim();
  const e = lerExpressao(s, 0);
  if (!e || e.invalida) return null;
  const sobra = s.slice(e.fim).trim();
  if (sobra && !/^(\(.*\)|,.*|ou\s.*)$/.test(sobra)) return null;
  return e;
}
