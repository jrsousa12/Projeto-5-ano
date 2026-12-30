// Cartões da semana (foguinhos) e da jornada, usados no início, no perfil e na tela da jornada.
import { semana, fraseSemana } from './motor/semana.js';
import { posicao, totalEstrelas } from './motor/jornada.js';
import { CASAS } from './motor/fichas-jornada.js';

export function semanaHtml(dias, dia) {
  const bolinhas = semana(dias, dia).map((d) => `<li class="${d.feito ? 'feito' : ''}${d.hoje ? ' hoje' : ''}" aria-label="${d.nome}: ${d.feito ? 'estudou' : 'sem estudo'}">
    <span aria-hidden="true">${d.feito ? '🔥' : '·'}</span><small aria-hidden="true">${d.letra}</small></li>`).join('');
  return `<div class="semana"><ol class="semana-dias">${bolinhas}</ol><p>${fraseSemana(dias, dia)}</p></div>`;
}

export function cartaoJornada(estado, dia) {
  const p = posicao(totalEstrelas(estado));
  return `<a class="cartao jornada-cartao" href="#jornada">🗺️ <strong>Minha jornada</strong><br>
    <span>${p.paisagem.nome}: casinha ${p.casa + 1} de ${CASAS}</span>${semanaHtml(estado.dias, dia)}</a>`;
}
