// Acrescenta questões novas (vindas do Gemini) a um assunto que já existe, sem trocar a lição
// nem as questões antigas. As novas ganham ids seguintes (q21, q22…) e "nova": true: o app só
// as mostra depois que o dono aprovar (aprovar.js tira a marca). Repetidas (mesmo texto) ficam de fora.

const normal = (t) => String(t || '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
const textoDe = (q) => normal(q.tipo === 'vf' ? q.afirmacao : `${q.enunciado} ${(q.alternativas || q.itens || q.pares || []).flat().join(' ')}`);
const numero = (id) => Number(String(id).match(/-q(\d+)$/)?.[1]) || 0;

// Devolve { dados, novas, repetidas }: `dados` é o assunto atual com as novas no fim.
export function juntarQuestoes(atual, novo) {
  const vistos = new Set(atual.questoes.map(textoDe));
  let n = Math.max(0, ...atual.questoes.map((q) => numero(q.id)));
  const novas = []; let repetidas = 0;
  for (const q of novo.questoes || []) {
    const t = textoDe(q);
    if (vistos.has(t)) { repetidas += 1; continue; }
    vistos.add(t);
    n += 1;
    novas.push({ ...q, id: `${atual.id}-q${String(n).padStart(2, '0')}`, nova: true });
  }
  const habilidades = [...new Set([...atual.habilidades, ...novas.map((q) => q.habilidade).filter((h) => (novo.habilidades || []).includes(h))])];
  return { dados: { ...atual, habilidades, questoes: [...atual.questoes, ...novas] }, novas: novas.length, repetidas };
}
