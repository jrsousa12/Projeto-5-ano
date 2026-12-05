// Junta os textos de um assunto com o "papel" de cada um (o que a aluna lê e em que situação).
// Papéis: enunciado, certa (já dentro da frase da pergunta), errada, porque, explicacao, dica,
// afirmacaoV / afirmacaoF (V ou F), par (ligar), item (ordenar), texto (cartões, resumão etc.).

const ultimaFrase = (t) => String(t ?? '').split(/(?<=[.!?])\s+/).filter(Boolean).at(-1) || '';

// A certa lida "no lugar": na lacuna entra no ___; na múltipla vem depois da pergunta.
export function certaNoContexto(q) {
  const certa = String(q.alternativas?.[0] ?? '');
  if (q.tipo === 'lacuna') return String(q.enunciado ?? '').replace(/_{2,}/, certa);
  return `${ultimaFrase(q.enunciado)} ${certa}`;
}

export function textosQuestao(q) {
  const t = [];
  const add = (papel, texto, extra = {}) => { if (String(texto ?? '').trim()) t.push({ id: q.id, papel, texto: String(texto), ...extra }); };
  if (q.tipo === 'vf') add(q.resposta ? 'afirmacaoV' : 'afirmacaoF', q.afirmacao);
  else add('enunciado', q.enunciado);
  if (['multipla', 'lacuna'].includes(q.tipo) && q.alternativas?.length) {
    add('certa', certaNoContexto(q), { sozinha: String(q.alternativas[0]) });
    q.alternativas.slice(1).forEach((x) => add('errada', x));
    (q.porque || []).forEach((x) => add('porque', x));
  }
  (q.pares || []).forEach((p) => add('par', `${p[0]} — ${p[1]}`));
  (q.itens || []).forEach((x) => add('item', x));
  add('explicacao', q.explicacao);
  add('dica', q.dica);
  return t;
}

// Textos de estudo do assunto (fora das questões): id "<assunto>:<campo><n>".
export function textosAssunto(a) {
  const t = [];
  const add = (campo, texto) => { if (String(texto ?? '').trim()) t.push({ id: `${a.id}:${campo}`, papel: 'texto', texto: String(texto) }); };
  add('clau', a.clau);
  (a.objetivos || []).forEach((x, i) => add(`objetivo${i + 1}`, x));
  (a.cartoes || []).forEach((c, i) => { add(`cartao${i + 1}`, c.titulo); add(`cartao${i + 1}`, c.texto); add(`cartao${i + 1}`, c.exemplo); });
  (a.fiqueDeOlho || []).forEach((x, i) => add(`fiqueDeOlho${i + 1}`, x));
  (a.palavrasChave || []).forEach((p, i) => add(`palavraChave${i + 1}`, `${p.termo}: ${p.significado}`));
  (a.resumao || []).forEach((x, i) => add(`resumao${i + 1}`, x));
  return t;
}
