// Curiosidade do dia na tela inicial: um fato curto da próxima prova.
// Fonte: afirmações VERDADEIRAS das questões de V ou F (já revisadas pelo dono), com a explicação.
// Sem V ou F verdadeira, usa uma palavra-chave do assunto (termo: significado).
// A escolha muda a cada dia e é a mesma o dia inteiro (sorteio pela data).

// Número fixo para uma data ('2026-12-04' → inteiro), para escolher sempre o mesmo item no dia.
export function numeroDoDia(data) {
  let h = 0;
  for (const c of data) h = (h * 31 + c.charCodeAt(0)) >>> 0;
  return h;
}

// Fatos de um assunto: [{ texto, extra, aid }].
export function fatosDoAssunto(a) {
  const vf = (a.questoes || []).filter((q) => q.tipo === 'vf' && q.resposta === true && !q.texto && !q.figura)
    .map((q) => ({ texto: q.afirmacao, extra: q.explicacao || '', aid: a.id }));
  if (vf.length) return vf;
  return (a.palavrasChave || []).map((p) => ({ texto: `**${p.termo}**: ${p.significado}`, extra: '', aid: a.id }));
}

export const escolherDoDia = (lista, data) => (lista.length ? lista[numeroDoDia(data) % lista.length] : null);

// Curiosidade da próxima prova. prova = { materias: [...] }; aids(mid) = assuntos da prova liberados;
// carregar(aid) devolve o assunto. Devolve { texto, extra, aid, materia } ou null.
export async function curiosidadeDoDia(prova, data, aids, carregar) {
  if (!prova) return null;
  const fatos = [];
  for (const m of prova.materias) {
    for (const aid of aids(m.id)) fatos.push(...fatosDoAssunto(await carregar(aid)).map((f) => ({ ...f, materia: m })));
  }
  return escolherDoDia(fatos, data);
}
