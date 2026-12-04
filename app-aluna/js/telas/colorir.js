// Prêmio colorível (#colorir e #colorir/<desenho>): cada matéria terminada libera um desenho para pintar.
// Na Clau dá para trocar o acessório (só os já ganhos) por cima do desenho.
import { esc } from '../util/html.js';
import { clauFala } from '../clau.js';
import { ACESSORIOS } from '../clau-pecas.js';
import { listaMaterias, materia } from '../conteudo.js';
import { assuntosDaProva } from '../grupos.js';
import { cabecalho } from '../comum.js';
import { DESENHOS, PALETA } from '../colorir-desenhos.js';
import { desenhosLiberados, pintar, apagarPintura, corDe } from '../motor/colorir.js';
import { acessoriosLiberados, acessorioEscolhido } from '../motor/clau-visual.js';
import { somAcerto } from '../sons.js';

const aidsPorMateria = () => Object.fromEntries(listaMaterias().map((m) => [m.id, assuntosDaProva(m.id)]));

export function desenhoSvg(estado, id, tamanho = 260, acessorio = null) {
  const d = DESENHOS[id];
  const partes = d.partes.map((p) => `<g data-regiao="${p.regiao}" fill="${corDe(estado, id, p.regiao)}">${p.forma}</g>`).join('');
  const extra = id === 'clau' && acessorio ? ACESSORIOS[acessorio]?.desenho || '' : '';
  return `<svg class="desenho-colorir" width="${tamanho}" height="${tamanho}" viewBox="0 0 120 120" role="img" aria-label="${esc(d.nome)} para colorir"
    stroke="#222f5c" stroke-width="1.6" stroke-linejoin="round">${partes}<g pointer-events="none">${d.fixo}${extra}</g></svg>`;
}

function lista(app) {
  const livres = desenhosLiberados(app.estado, aidsPorMateria());
  const cartoes = Object.entries(DESENHOS).map(([id, d]) => {
    const m = materia(d.materia);
    if (!m) return '';
    return livres.includes(id)
      ? `<a class="premio" href="#colorir/${id}">${desenhoSvg(app.estado, id, 110, id === 'clau' ? acessorioEscolhido(app.estado) : null)}<strong>${esc(d.nome)}</strong><small>Prêmio de ${esc(m.nome)}</small></a>`
      : `<div class="premio trancado"><span class="trava">🔒</span><strong>${esc(d.nome)}</strong><small>Ganhe estrela em todos os assuntos de ${esc(m.nome)}</small></div>`;
  }).join('');
  app.tela.innerHTML = `${cabecalho('🎨 Prêmios para colorir', '#perfil')}
    <section class="colorir">
      ${clauFala(livres.length ? 'Escolha um desenho e pinte do seu jeito! 🖍️' : 'Termine uma matéria (pelo menos 1 estrela em cada assunto da prova) para ganhar um desenho para pintar!', livres.length ? 'feliz' : 'incentivando', 72)}
      <div class="grade-premios">${cartoes}</div></section>`;
}

function pintura(app, id) {
  let cor = PALETA[0];
  let acessorio = acessorioEscolhido(app.estado);
  const acessorios = acessoriosLiberados(app.estado);
  const desenhar = () => {
    app.tela.querySelector('.quadro').innerHTML = desenhoSvg(app.estado, id, 280, acessorio);
  };
  app.tela.innerHTML = `${cabecalho(`🎨 ${DESENHOS[id].nome}`, '#colorir')}
    <section class="colorir">
      <p class="centro">Escolha uma cor e toque numa parte do desenho.</p>
      <div class="paleta" role="radiogroup" aria-label="Cores">${PALETA.map((c, i) => `<button type="button" class="cor ${i === 0 ? 'usando' : ''}" data-cor="${c}" style="background:${c}" aria-label="Cor ${i + 1}" aria-checked="${i === 0}" role="radio"></button>`).join('')}</div>
      <div class="quadro"></div>
      ${id === 'clau' && acessorios.length > 1 ? `<div class="troca-acessorio">${acessorios.map((a) => `<button type="button" class="btn sec ${a === acessorio ? 'usando' : ''}" data-acessorio="${a}">${esc(ACESSORIOS[a].nome)}</button>`).join('')}</div>` : ''}
      <div class="acoes-final"><button class="btn sec" type="button" data-apagar>🧽 Apagar tudo</button><a class="btn" href="#colorir">✅ Pronto!</a></div></section>`;
  app.tela.querySelectorAll('.cor').forEach((b) => b.addEventListener('click', () => {
    cor = b.dataset.cor;
    app.tela.querySelectorAll('.cor').forEach((x) => { x.classList.toggle('usando', x === b); x.setAttribute('aria-checked', x === b); });
  }));
  app.tela.querySelector('.quadro').addEventListener('click', (ev) => {
    const g = ev.target.closest('[data-regiao]');
    if (!g || !pintar(app.estado, id, g.dataset.regiao, cor)) return;
    g.setAttribute('fill', cor);
    app.salvar();
    somAcerto();
  });
  app.tela.querySelectorAll('[data-acessorio]').forEach((b) => b.addEventListener('click', () => {
    acessorio = b.dataset.acessorio;
    app.tela.querySelectorAll('[data-acessorio]').forEach((x) => x.classList.toggle('usando', x === b));
    desenhar();
  }));
  app.tela.querySelector('[data-apagar]').addEventListener('click', () => { apagarPintura(app.estado, id); app.salvar(); desenhar(); });
  desenhar();
}

export function telaColorir(app, id) {
  if (id && DESENHOS[id] && desenhosLiberados(app.estado, aidsPorMateria()).includes(id)) pintura(app, id);
  else if (id) location.hash = '#colorir';
  else lista(app);
}
