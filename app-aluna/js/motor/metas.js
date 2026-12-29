// Metas por habilidade BNCC: meta de domínio = 80% de acertos nas últimas 10 questões da habilidade.
// 🟢 dominada · 🟡 em progresso · 🔴 precisa de atenção. Fonte única das regras (app da aluna e painel).
export const META = 0.8;
export const JANELA = 10;
const MIN_DOMINADA = 5; // poucas questões não bastam para dizer "dominada"
const MIN_ALERTA = 4;
const LIMITE_ALERTA = 0.6;

export const NIVEIS = {
  dominada: { icone: '🟢', nome: 'Dominada' },
  progresso: { icone: '🟡', nome: 'Em progresso' },
  atencao: { icone: '🔴', nome: 'Precisa de atenção' },
};

// recentes: texto de 1 (acerto) e 0 (erro), do mais antigo ao mais novo. Sem ele (dados antigos), usa o total.
export function situacaoHabilidade(acertos, erros, recentes = '') {
  const r = recentes.slice(-JANELA);
  const n = r.length || acertos + erros;
  const ac = r.length ? [...r].filter((c) => c === '1').length : acertos;
  const taxa = n ? ac / n : 0;
  let nivel = 'progresso';
  if (n >= MIN_DOMINADA && taxa >= META) nivel = 'dominada';
  else if (n >= MIN_ALERTA && taxa < LIMITE_ALERTA) nivel = 'atencao';
  return { n, taxa, nivel, ...NIVEIS[nivel], faltam: Math.max(0, MIN_DOMINADA - n) };
}

// Guarda a resposta na janela das últimas questões (usado por registrarResposta).
export const juntarRecente = (recentes = '', certa) => `${recentes}${certa ? 1 : 0}`.slice(-JANELA);
