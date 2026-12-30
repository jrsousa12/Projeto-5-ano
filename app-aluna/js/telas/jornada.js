// Minha jornada (#jornada): trilha com a Clau, paisagens e a semana de estudo. Motores: motor/jornada.js e motor/semana.js.
import { hoje } from '../util/datas.js';
import { clau } from '../clau.js';
import { cabecalho } from '../comum.js';
import { festejar } from '../festa.js';
import { visitar, PONTOS } from '../motor/jornada.js';
import { CASAS, PAISAGENS } from '../motor/fichas-jornada.js';
import { recordeDias } from '../motor/semana.js';
import { semanaHtml } from '../semana-cartao.js';

const LUGARES = [[6, 80], [91, 70], [8, 46], [92, 38], [10, 14], [86, 8]]; // cantos livres para os enfeites
const lugar = ({ x, y }) => `left:${x}%;top:${y}%`;

function mapa(p) {
  const casas = PONTOS.map((pt, i) => {
    if (i === CASAS) return `<span class="jor-casa presente" style="${lugar(pt)}">🎁</span>`;
    const situacao = i < p.casa ? 'feita' : i === p.casa ? 'aqui' : '';
    return `<span class="jor-casa ${situacao}" style="${lugar(pt)}">${i < p.casa ? '🏠' : i + 1}</span>`;
  }).join('');
  const linha = PONTOS.map((pt) => `${pt.x},${pt.y}`).join(' ');
  return `<div class="jor-mapa jor-${p.paisagem.id}" role="img" aria-label="Trilha: ${p.paisagem.nome}. A Clau está na casinha ${p.casa + 1} de ${CASAS}.">
    <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><polyline class="jor-chao" points="${linha}"/><polyline class="jor-tracos" points="${linha}"/></svg>
    ${LUGARES.map(([x, y], k) => `<span class="jor-enfeite" style="${lugar({ x, y })}">${p.paisagem.enfeites[k % p.paisagem.enfeites.length]}</span>`).join('')}
    ${casas}<span class="jor-clau" style="${lugar(PONTOS[p.saiDe])}">${clau('feliz', 62)}</span></div>`;
}

export function telaJornada(app) {
  const p = visitar(app.estado);
  app.salvar();
  const atual = p.trecho % PAISAGENS.length;
  const estrelas = p.faltam === 1 ? '1 estrela' : `${p.faltam} estrelas`;
  app.tela.innerHTML = `${cabecalho('🗺️ Minha jornada', '#perfil')}
    <section class="jornada">
      ${p.atravessou ? `<p class="jor-festa">🎁 A Clau atravessou: <strong>${p.atravessou.nome}</strong>! Começa um lugar novo.</p>` : ''}
      <ol class="jor-paisagens">${PAISAGENS.map((x, k) => `<li class="${k < atual ? 'feita' : k === atual ? 'atual' : ''}"><span aria-hidden="true">${x.emoji}</span><small>${x.nome}</small></li>`).join('')}</ol>
      <p class="centro">${p.paisagem.emoji} <strong>${p.paisagem.nome}</strong>, casinha ${p.casa + 1} de ${CASAS}. Faltam <strong>${estrelas}</strong> para o presente.</p>
      ${mapa(p)}
      <p class="nota">Cada ⭐ que você ganha nos assuntos faz a Clau andar uma casinha.</p>
      ${semanaHtml(app.estado.dias, hoje())}
      ${app.estado.dias.length ? `<p class="nota">Seu recorde: <strong>${recordeDias(app.estado.dias)}</strong> dia(s) seguidos. 🏆</p>` : ''}
    </section>`.replace('Faltam <strong>1 ', 'Falta <strong>1 ');
  const boneca = app.tela.querySelector('.jor-clau');
  if (p.saiDe !== p.casa) setTimeout(() => { boneca.style.cssText = lugar(PONTOS[p.casa]); }, 500);
  if (p.atravessou) festejar();
}
