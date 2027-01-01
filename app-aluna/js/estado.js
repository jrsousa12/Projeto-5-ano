// Progresso da aluna no aparelho (localStorage). Campos novos entram pela base().
const CHAVE = 'clau-v1';

export function base() {
  return {
    nome: '',
    mascote: null, // { bicho, nome } (motor/mascote.js)
    ajustes: { letra: 1, sons: true, vozAuto: false, tema: 'claro', acessorio: 'laco', clauMomento: true },
    assuntos: {}, questoes: {}, caderno: {}, habilidades: {}, descritores: {}, medalhas: {},
    dias: [], historico: [], tarefas: {}, simulados: [], flash: {}, recordes: {}, missao: null, missoes: 0, casa: {}, professor: null,
    vespera: {}, chefoes: {}, calendario: { atual: null, feitos: {} }, diagnostico: { andamento: {}, resultados: {} }, trilha: {}, degrau: {}, album: { ids: {}, repetidas: 0, nova: null }, pinturas: {}, jornada: null,
    seqAcertos: 0, maiorSeq: 0, cadernoLimpos: 0, revisoes: 0, impressoes: 0,
  };
}

export function carregar() {
  try {
    const salvo = JSON.parse(localStorage.getItem(CHAVE) || '{}');
    const b = base();
    return { ...b, ...salvo, ajustes: { ...b.ajustes, ...(salvo.ajustes || {}) } };
  } catch {
    return base();
  }
}

export function salvar(estado) {
  try { localStorage.setItem(CHAVE, JSON.stringify(estado)); } catch { /* sem espaço ou modo privado */ }
}

// Rodada em andamento (continuar de onde parou), fora do progresso.
const CHAVE_RODADA = 'clau-rodada';
export function lerRodada() {
  try { return JSON.parse(localStorage.getItem(CHAVE_RODADA) || 'null'); } catch { return null; }
}
export function gravarRodada(r) {
  try { r ? localStorage.setItem(CHAVE_RODADA, JSON.stringify(r)) : localStorage.removeItem(CHAVE_RODADA); } catch { /* ignora */ }
}

// Modo prévia: mostra assuntos ainda não revisados (para o dono testar). ?previa=1 liga, ?previa=0 desliga.
export function previaLigada() {
  try {
    const p = new URLSearchParams(location.search).get('previa');
    if (p !== null) localStorage.setItem('clau-previa', p);
    return localStorage.getItem('clau-previa') === '1';
  } catch { return false; }
}
