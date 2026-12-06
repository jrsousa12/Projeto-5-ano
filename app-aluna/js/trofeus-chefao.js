// Troféus do Desafio da Clau no Perfil: um por matéria da prova (🏆 vencido, 🔒 ainda não), com o melhor resultado.
import { esc } from './util/html.js';
import { listaMaterias } from './conteudo.js';
import { assuntosDaProva } from './grupos.js';
import { chefaoDe } from './motor/fichas-chefao.js';

export function trofeusHtml(e) {
  const ms = listaMaterias().filter((m) => (m.prova || m.provaAdiada) && assuntosDaProva(m.id).length);
  if (!ms.length) return '';
  const itens = ms.map((m) => {
    const c = e.chefoes?.[m.id];
    const venceu = c?.vitorias > 0;
    return `<a class="medalha trofeu ${venceu ? 'ganhou' : ''}" href="#chefao/${m.id}"><span>${venceu ? '🏆' : '🔒'}</span>
      <strong>${esc(m.nome)}</strong><small>${venceu ? `Venceu o ${esc(chefaoDe(m.id).nome)}` : 'Chefão ainda não vencido'}${c ? ` · melhor: ${c.melhor}` : ''}</small></a>`;
  }).join('');
  return `<h2 class="titulo-secao">Troféus do Desafio da Clau</h2><div class="grade-medalhas trofeus">${itens}</div>`;
}
