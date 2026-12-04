// Ajustes do professor nas questões: esconder questões do arquivo e criar questões novas.
// Chegam à aluna por link (#e=...) e substituem os anteriores. O painel usa as mesmas regras.
// Formato: { id, d: data, o: [ids escondidos], q: [questões criadas, cada uma com `assunto`] }.
const texto = (x) => typeof x === 'string' && x.trim().length > 0;
export const MAX_ALTERNATIVAS = 5;

// Questão criada pelo professor: só múltipla escolha ou V/F (a 1ª alternativa é a certa, como no conteúdo).
export function questaoProfValida(q) {
  if (!q || !texto(q.id) || !texto(q.assunto) || !texto(q.habilidade) || !texto(q.explicacao) || ![1, 2, 3].includes(q.nivel)) return false;
  if (q.tipo === 'vf') return texto(q.afirmacao) && typeof q.resposta === 'boolean';
  if (q.tipo === 'multipla') {
    const alt = q.alternativas;
    return texto(q.enunciado) && Array.isArray(alt) && alt.length >= 2 && alt.length <= MAX_ALTERNATIVAS &&
      alt.every(texto) && new Set(alt.map((x) => x.trim())).size === alt.length;
  }
  return false;
}

export function ajustesValidos(a) {
  return Boolean(a && texto(a.id) && Array.isArray(a.o) && Array.isArray(a.q) &&
    a.o.every((x) => typeof x === 'string') && a.q.every(questaoProfValida));
}

// Só os campos conhecidos (o link vem de fora).
const CAMPOS = ['id', 'assunto', 'tipo', 'habilidade', 'nivel', 'enunciado', 'alternativas', 'afirmacao', 'resposta', 'explicacao', 'dica'];
export function limparAjustes(a) {
  const limpa = (q) => Object.fromEntries(CAMPOS.filter((c) => q[c] !== undefined && q[c] !== '').map((c) => [c, q[c]]));
  return { id: a.id, d: a.d || '', o: a.o.slice(0, 500), q: a.q.slice(0, 100).map(limpa) };
}

// Questões do assunto depois dos ajustes: sem as escondidas, com as criadas no fim (marcadas prof: true).
export function aplicarAjustes(aid, questoes, a) {
  if (!a) return questoes;
  const ocultas = new Set(a.o);
  return [...questoes.filter((q) => !ocultas.has(q.id)), ...a.q.filter((q) => q.assunto === aid && !ocultas.has(q.id)).map((q) => ({ ...q, prof: true }))];
}

// Id de questão nova: <assunto>-p<número>, sem repetir as que já existem.
export function novoIdQuestao(aid, existentes) {
  const usados = new Set(existentes);
  let n = 1;
  while (usados.has(`${aid}-p${String(n).padStart(2, '0')}`)) n++;
  return `${aid}-p${String(n).padStart(2, '0')}`;
}
