// Regra única de resposta certa para todos os tipos de questão.
// multipla/lacuna: a resposta é o texto escolhido (a 1ª alternativa é a certa).
// vf: true/false. ligar: lista de [esquerda, direita]. ordenar: lista na ordem escolhida.
export function correta(q, resposta) {
  switch (q.tipo) {
    case 'multipla':
    case 'lacuna':
      return resposta === q.alternativas[0];
    case 'vf':
      return resposta === q.resposta;
    case 'ligar': {
      const certo = new Map(q.pares.map(([e, d]) => [e, d]));
      return Array.isArray(resposta) && resposta.length === q.pares.length &&
        resposta.every(([e, d]) => certo.get(e) === d);
    }
    case 'ordenar':
      return Array.isArray(resposta) && resposta.length === q.itens.length &&
        resposta.every((x, i) => x === q.itens[i]);
    default:
      return false;
  }
}

// Frase que explica por que a alternativa escolhida está errada (se houver).
export function porqueErrou(q, resposta) {
  if (!Array.isArray(q.porque) || !Array.isArray(q.alternativas)) return '';
  const i = q.alternativas.indexOf(resposta);
  return i > 0 ? (q.porque[i - 1] || '') : '';
}

// Texto da resposta certa, para mostrar depois do erro.
export function respostaCerta(q) {
  switch (q.tipo) {
    case 'multipla':
    case 'lacuna': return q.alternativas[0];
    case 'vf': return q.resposta ? 'Verdadeiro' : 'Falso';
    case 'ligar': return q.pares.map(([e, d]) => `${e} → ${d}`).join(' · ');
    case 'ordenar': return q.itens.join(' → ');
    default: return '';
  }
}

export const TIPOS = ['multipla', 'vf', 'lacuna', 'ligar', 'ordenar'];
