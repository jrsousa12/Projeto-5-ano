// "📖 Reveja": acha o cartão da lição que mais combina com a questão (palavras em comum).
// Sem mudar o conteúdo: compara o texto da questão com o título, texto e exemplo de cada cartão.
const VAZIAS = new Set(('para pela pelo pelas pelos como mais menos quando onde qual quais quem cada essa esse esta este isso isto ' +
  'aquele aquela uma umas uns dos das nos nas com sem por que ser sao são está estão tem têm foi foram muito muita ' +
  'frase frases palavra palavras resposta certa errada alternativa verdadeiro falso exemplo também ainda sobre entre ' +
  'aqui você ele ela eles elas nós').split(' '));

const tirarAcento = (t) => t.normalize('NFD').replace(/[̀-ͯ]/g, '');
export function palavras(txt) {
  return tirarAcento(String(txt || '').toLowerCase()).replace(/\*\*|_/g, ' ').split(/[^a-z0-9ç]+/)
    .filter((p) => p.length >= 4 && !VAZIAS.has(p));
}

// Todo o texto de uma questão (qualquer tipo), sem a explicação das erradas.
function textoDaQuestao(q) {
  return [q.enunciado, q.afirmacao, q.explicacao, q.alternativas?.[0], ...(q.pares || []).flat(), ...(q.itens || [])].join(' ');
}

// Índice do cartão (0, 1, ...) ou -1 quando nada combina.
export function cartaoDaQuestao(a, q) {
  const daQuestao = new Set(palavras(textoDaQuestao(q)));
  if (!daQuestao.size || !a?.cartoes?.length) return -1;
  // Palavras que aparecem em todos os cartões não ajudam a escolher.
  const porCartao = a.cartoes.map((c) => new Set(palavras(`${c.titulo} ${c.titulo} ${c.texto} ${c.exemplo || ''}`)));
  const comuns = (p) => porCartao.filter((s) => s.has(p)).length;
  let melhor = -1;
  let pontos = 0;
  porCartao.forEach((s, i) => {
    let p = 0;
    daQuestao.forEach((w) => { if (s.has(w)) p += 1 / comuns(w); });
    if (palavras(a.cartoes[i].titulo).some((w) => daQuestao.has(w))) p += 0.5;
    if (p > pontos) { pontos = p; melhor = i; }
  });
  return pontos >= 1 ? melhor : -1;
}

// Os cartões que mais ajudam num grupo de questões ([{ q, aid }]), na ordem da lição: [{ aid, i, c }].
export function cartoesPara(licoes, questoes, maximo = 3) {
  const todos = licoes.flatMap((a) => a.cartoes.map((c, i) => ({ aid: a.id, i, c, votos: 0 })));
  for (const { q, aid } of questoes) {
    const k = cartaoDaQuestao(licoes.find((a) => a.id === aid), q);
    const alvo = todos.find((x) => x.aid === aid && x.i === k);
    if (alvo) alvo.votos++;
  }
  const melhores = new Set([...todos].sort((a, b) => b.votos - a.votos).slice(0, maximo));
  return todos.filter((x) => melhores.has(x)).map(({ aid, i, c }) => ({ aid, i, c }));
}
