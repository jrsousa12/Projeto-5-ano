// Jogo "Ciclo de vida do sapo" (#ciclo, Ciências): uma rodada por etapa (desenho animado + texto + pergunta)
// e, no fim, pôr as 4 etapas em ordem. Molde rodada-jogo.js; motor e ficha: motor/ciclo-vida.js e fichas-ciclo.js.
import { esc, md } from '../util/html.js';
import { disponivel } from '../conteudo.js';
import { jogoPorRodadas } from '../rodada-jogo.js';
import { somErro } from '../sons.js';
import { ETAPAS_CICLO, HABILIDADE_CICLO, PRECISA_CICLO, FIM_CICLO } from '../motor/fichas-ciclo.js';
import { montarRodadasCiclo, proximaCerta, etapaPorId } from '../motor/ciclo-vida.js';
import { desenhoEtapa } from './ciclo-desenhos.js';

// Linha do ciclo no topo: etapas já vistas acesas, a atual destacada.
const linha = (atual) => `<ol class="cic-linha" aria-label="Etapas do ciclo">${ETAPAS_CICLO.map((e, k) =>
  `<li class="${k < atual ? 'feita' : k === atual ? 'atual' : ''}"><span class="cic-n">${k + 1}</span>${esc(e.nome)}</li>`).join('')}
  <li class="cic-volta" aria-hidden="true">↻</li></ol>`;

function desenharEtapa(area, item, responder) {
  const etapa = etapaPorId(item.etapa);
  area.innerHTML = `${linha(item.n)}
    <p class="pergunta-jogo">Etapa ${item.n + 1} de ${ETAPAS_CICLO.length}: <strong>${esc(etapa.nome)}</strong> <span class="selo">${HABILIDADE_CICLO}</span></p>
    <figure class="cic-quadro">${desenhoEtapa(etapa.id, 'cic-grande')}<figcaption><span>${md(etapa.texto)}</span></figcaption></figure>
    <p class="cic-pergunta">${md(item.pergunta)}</p>
    <div class="cic-opcoes">${item.opcoes.map((o) => `<button class="btn cic-opcao" type="button" data-op="${esc(o)}">${md(o)}</button>`).join('')}</div>`;
  const caixa = area.querySelector('.cic-opcoes');
  caixa.addEventListener('click', (ev) => {
    const op = ev.target.closest('[data-op]')?.dataset.op;
    if (!op) return;
    caixa.querySelectorAll('button').forEach((b) => {
      b.disabled = true;
      if (b.dataset.op === item.certa) b.classList.add('certa');
      else if (b.dataset.op === op) b.classList.add('errada');
    });
    responder(op === item.certa, md(item.porque));
  });
}

function desenharOrdem(area, item, responder) {
  const colocadas = [];
  let errou = false;
  area.innerHTML = `<p class="pergunta-jogo">Agora monte o ciclo! <span class="selo">${HABILIDADE_CICLO}</span></p>
    <p class="cic-pergunta">Toque nas etapas <strong>na ordem certa</strong>, do começo ao fim.</p>
    <ol class="cic-casas">${ETAPAS_CICLO.map((_, k) => `<li data-casa="${k}"><span class="cic-num">${k + 1}</span></li>`).join('')}</ol>
    <div class="cic-cartas">${item.embaralhadas.map((id) => {
      const e = etapaPorId(id);
      return `<button class="cic-carta" type="button" data-id="${id}">${desenhoEtapa(id)}<span>${esc(e.nome)}</span></button>`;
    }).join('')}</div>`;
  area.querySelector('.cic-cartas').addEventListener('click', (ev) => {
    const carta = ev.target.closest('[data-id]');
    if (!carta || carta.disabled) return;
    if (carta.dataset.id !== proximaCerta(colocadas)) {
      errou = true;
      somErro();
      carta.classList.remove('cic-treme');
      void carta.offsetWidth; // reinicia a animação
      carta.classList.add('cic-treme');
      carta.addEventListener('animationend', () => carta.classList.remove('cic-treme'), { once: true });
      return;
    }
    colocadas.push(carta.dataset.id);
    carta.disabled = true;
    carta.classList.add('usada');
    const casa = area.querySelector(`[data-casa="${colocadas.length - 1}"]`);
    casa.classList.add('cheia');
    casa.innerHTML = `<span class="cic-num">${colocadas.length}</span>${desenhoEtapa(carta.dataset.id)}`;
    if (colocadas.length === ETAPAS_CICLO.length) responder(!errou, md(FIM_CICLO));
  });
}

export function telaCiclo(app) {
  if (!PRECISA_CICLO.some(disponivel)) { location.hash = '#inicio'; return; }
  jogoPorRodadas(app, {
    id: 'ciclo', titulo: '🐸 Ciclo de vida do sapo', cor: 'var(--ciencias)', voltar: '#materia/ciencias',
    instrucao: 'Vamos ver como um <strong>ovo</strong> vira <strong>sapo</strong>, uma etapa de cada vez? Leia, olhe o desenho e responda!',
    itens: montarRodadasCiclo(),
    desenhar: (area, item, responder) => (item.tipo === 'ordem' ? desenharOrdem : desenharEtapa)(area, item, responder),
  });
}
