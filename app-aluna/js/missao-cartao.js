// Cartão "🎯 Missão do dia" da tela inicial: 3 passos da matéria da próxima prova + meta diária.
import { esc } from './util/html.js';
import { clau } from './clau.js';
import { hoje } from './util/datas.js';
import { listaMaterias, proximaProva, disponivel } from './conteudo.js';
import { assuntosMarcados, assuntosDaProximaProva } from './grupos.js';
import { barra } from './comum.js';
import { situacaoMissao, QUESTOES_MISSAO } from './motor/missao.js';
import { paraRevisarHoje } from './motor/revisao.js';
import { jogosDaMateria } from './motor/jogos.js';

// Matéria da missão: a da próxima prova (com assuntos liberados); senão, a primeira com assuntos.
function materiaDaMissao(d) {
  const p = proximaProva(d);
  const daProva = p?.materias.find((m) => assuntosMarcados(m.id).length);
  return daProva || listaMaterias().find((m) => m.assuntos.some((a) => disponivel(a.id)));
}

export function cartaoMissao(estado) {
  const d = hoje();
  const m = materiaDaMissao(d);
  if (!m) return '';
  const s = situacaoMissao(estado, d);
  const liberados = m.assuntos.filter((a) => disponivel(a.id));
  const maisFraco = [...liberados].sort((x, y) => (estado.assuntos[x.id]?.estrelas || 0) - (estado.assuntos[y.id]?.estrelas || 0))[0];
  const praticar = paraRevisarHoje(estado, d, assuntosDaProximaProva(d)).length ? '#revisar' : `#praticar/${maisFraco.id}`;
  const jogos = jogosDaMateria(m.id, disponivel);
  const dia = Number(d.slice(-2));
  const jogo = jogos.length && dia % 3 ? `#jogo/${jogos[dia % jogos.length].id}` : `#memoria/${m.id}`;
  const passo = (feito, href, txt) => `<li class="${feito ? 'feito' : ''}"><a href="${href}">${feito ? '✅ ' : ''}${txt}</a></li>`;
  return `<div class="cartao missao" style="--cor:var(--${m.id})">
    <p>🎯 <strong>${s.cumprida ? 'Missão cumprida! 🎉' : 'Missão do dia'}</strong> <span>· ${m.icone} ${esc(m.nome)}</span></p>
    <ol class="passos-missao">
      ${passo(s.passos.cartoes, `#cartoes/${m.id}`, '🃏 Cartões')}
      ${passo(s.passos.questoes, praticar, `✏️ ${QUESTOES_MISSAO} questões`)}
      ${passo(s.passos.jogo, jogo, '🎮 1 jogo')}
    </ol>
    ${s.cumprida ? `<p class="dorme">${clau('dormindo', 44)}<span>Missão feita! Descanse e volte amanhã. 🌙</span></p>` : ''}
    <p class="meta">Meta do dia: <strong>${Math.min(s.respostas, s.meta)} de ${s.meta}</strong> questões${s.respostas >= s.meta ? ' ⭐' : ''}</p>
    ${barra(Math.min(1, s.respostas / s.meta))}</div>`;
}
