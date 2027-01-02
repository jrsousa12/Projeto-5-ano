// Dados do painel, só neste aparelho (localStorage), separados por conta: relatórios das alunas, tarefas enviadas,
// calendário (telas/calendario.js) e ajustes de questões (escondidas/criadas, telas/questoes.js).
const ANTIGA = 'clau-painel'; // do tempo do PIN, sem dono
const chave = (uid) => `${ANTIGA}:${uid}`;
const vazio = () => ({ alunas: {}, tarefas: [], calendario: null, ajustes: null });
const abrir = (k) => { try { return JSON.parse(localStorage.getItem(k) || 'null'); } catch { return null; } };

export const ler = (uid) => ({ ...vazio(), ...abrir(chave(uid)) });

export function gravar(uid, d) {
  try { localStorage.setItem(chave(uid), JSON.stringify(d)); } catch { /* sem espaço */ }
}

// Dados do tempo do PIN que ainda valem a pena trazer (ou null).
export function antigo() {
  const d = abrir(ANTIGA);
  return d && (Object.keys(d.alunas || {}).length || d.tarefas?.length || d.calendario || d.ajustes) ? d : null;
}
export const apagarAntigo = () => localStorage.removeItem(ANTIGA);

// Junta os antigos aos da conta; se os dois têm, vale o da conta.
export function trazerAntigo(d) {
  const { pin, ...a } = { ...vazio(), ...antigo() };
  return { ...d, alunas: { ...a.alunas, ...d.alunas }, tarefas: [...d.tarefas, ...a.tarefas].slice(0, 20),
    calendario: d.calendario || a.calendario, ajustes: d.ajustes || a.ajustes };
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
