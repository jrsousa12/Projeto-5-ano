// Missão do dia e meta diária: 1 rodada de cartões + 5 questões + 1 jogo; meta de 10 questões no dia.
// Tudo em estado.missao (zera quando o dia muda); estado.missoes conta as missões cumpridas.
export const META_DIA = 10;
export const QUESTOES_MISSAO = 5;
export const PASSOS = ['cartoes', 'questoes', 'jogo'];

const vazio = (dia) => ({ dia, respostas: 0, cartoes: false, jogo: false, contada: false });

function doDia(estado, hoje) {
  if (estado.missao?.dia !== hoje) estado.missao = vazio(hoje);
  return estado.missao;
}

export function situacaoMissao(estado, hoje) {
  const d = estado.missao?.dia === hoje ? estado.missao : vazio(hoje);
  const passos = { cartoes: d.cartoes, questoes: d.respostas >= QUESTOES_MISSAO, jogo: d.jogo };
  return { passos, respostas: d.respostas, meta: META_DIA, cumprida: PASSOS.every((p) => passos[p]) };
}

// Conta a missão cumprida uma vez por dia (para a medalha).
function conferir(estado, hoje) {
  const d = doDia(estado, hoje);
  if (!d.contada && situacaoMissao(estado, hoje).cumprida) { d.contada = true; estado.missoes = (estado.missoes || 0) + 1; }
}

export function contarResposta(estado, hoje) {
  doDia(estado, hoje).respostas++;
  conferir(estado, hoje);
}

// passo: 'cartoes' ou 'jogo'.
export function marcarMissao(estado, hoje, passo) {
  doDia(estado, hoje)[passo] = true;
  conferir(estado, hoje);
}
