// Dados do painel, só neste aparelho (localStorage): hash do PIN, relatórios das alunas, tarefas enviadas,
// calendário (telas/calendario.js) e ajustes de questões (escondidas/criadas, telas/questoes.js).
const CHAVE = 'clau-painel';

export function ler() {
  try {
    return { pin: null, alunas: {}, tarefas: [], calendario: null, ajustes: null, ...JSON.parse(localStorage.getItem(CHAVE) || '{}') };
  } catch {
    return { pin: null, alunas: {}, tarefas: [], calendario: null, ajustes: null };
  }
}

export function gravar(d) {
  try { localStorage.setItem(CHAVE, JSON.stringify(d)); } catch { /* sem espaço */ }
}

const chaveAluna = (nome) => nome.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().trim();

// Guarda o relatório (um por dia: o mais novo do dia substitui). Devolve a chave da aluna.
export function guardarRelatorio(d, r) {
  const k = chaveAluna(r.n);
  const al = (d.alunas[k] ||= { nome: r.n, relatorios: [] });
  al.nome = r.n;
  al.relatorios = [...al.relatorios.filter((x) => x.d !== r.d), r].sort((a, b) => a.d.localeCompare(b.d)).slice(-30);
  return k;
}

export const ultimo = (al) => al.relatorios[al.relatorios.length - 1];

export function guardarTarefa(d, t) {
  d.tarefas = [t, ...d.tarefas.filter((x) => x.id !== t.id)].slice(0, 20);
}
