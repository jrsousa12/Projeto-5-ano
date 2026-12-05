// Peças comuns do motor especialista: normalizar, separar frases e palavras, achar expressões.

export const semAcento = (t) => String(t ?? '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
export const palavras = (t) => semAcento(t).match(/[a-z0-9%/]+/g) || [];
// Palavras com acento (para a ortografia: "nao" × "não").
export const palavrasExatas = (t) => String(t ?? '').toLowerCase().match(/[\p{L}\p{N}%/]+/gu) || [];
// Tira exemplos citados (**negrito**, aspas, parênteses): não são a fala da Clau.
export const semCitacoes = (t) => String(t ?? '').replace(/\*\*[^*]*\*\*|'[^']*'|"[^"]*"|“[^”]*”|‘[^’]*’|\([^)]*\)/g, ' ');
export const frases = (t) => String(t ?? '').split(/(?<=[.!?;])\s+/).map((x) => x.trim()).filter(Boolean);
export const contarPalavras = (t) => (String(t ?? '').match(/[\p{L}\p{N}]+/gu) || []).length;

// Negação na frase: a frase está corrigindo um erro ("a baleia NÃO é peixe"), então não é fato errado.
const NEGA = /^(nao|nunca|nem|jamais|errad|fals|incorret|engan|confund|mito)/;
export const temNegacao = (toks) => toks.some((t) => NEGA.test(t));

// Expressão da ficha → função que acha a posição dela numa lista de palavras (-1 = não achou).
// "re:<regex>" casa com uma palavra só; o resto é uma sequência exata de palavras (sem acento).
// exata = true compara com acento (ortografia); senão, sem acento.
export function expressao(txt, exata = false) {
  if (txt.startsWith('re:')) {
    const re = new RegExp(`^(?:${txt.slice(3)})$`, 'u');
    return (toks, de = 0) => { for (let i = de; i < toks.length; i++) if (re.test(toks[i])) return i; return -1; };
  }
  const seq = exata ? palavrasExatas(txt) : palavras(txt);
  return (toks, de = 0) => {
    for (let i = de; i + seq.length <= toks.length; i++) if (seq.every((p, j) => toks[i + j] === p)) return i;
    return -1;
  };
}

// Mostra um pedaço curto do texto para o relatório.
export const trecho = (t, max = 90) => { const s = String(t ?? '').replace(/\s+/g, ' ').trim(); return s.length > max ? `${s.slice(0, max - 1)}…` : s; };
