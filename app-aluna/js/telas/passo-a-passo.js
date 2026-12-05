// Tela do jogo "Passo a passo com a Clau": menu de tópicos e execução guiada por etapas.
import { disponivel } from '../conteudo.js';
import { jogoPorRodadas } from '../rodada-jogo.js';
import { clauFala } from '../clau.js';
import { cabecalho } from '../comum.js';
import { md, esc } from '../util/html.js';
import { somAcerto, somErro } from '../sons.js';
import { TIPOS_PASSO, montarRodadaPasso } from '../motor/passo-a-passo.js';
import { desenharVisualConta, aplicarEfeitoDesenho } from './passo-desenhos.js';

export const PRECISA_PASSO = ['ma-quatro-operacoes', 'ma-operacoes-fracoes', 'ma-porcentagem'];

function renderizarMenu(app) {
  const disponiveis = TIPOS_PASSO.filter((t) => disponivel(t.assunto));
  const botoes = disponiveis
    .map(
      (t) => `<a class="pap-card-tipo" href="#passoapasso/${esc(t.id)}">
        <span class="pap-card-emoji" aria-hidden="true">${t.emoji}</span>
        <span class="pap-card-titulo">${esc(t.titulo)}</span>
        <span class="pap-card-bncc">${esc(t.habilidade)}</span>
      </a>`,
    )
    .join('');

  app.tela.innerHTML = `${cabecalho('Passo a passo com a Clau', '#materia/matematica', 'var(--matematica)')}
    <main class="pap-menu">
      ${clauFala(md('Vamos resolver **uma etapa de cada vez**? Escolha o assunto que você quer treinar!'), 'feliz', 64)}
      <div class="pap-grid-tipos">${botoes}</div>
    </main>`;
}

export function telaPassoAPasso(app, tipo) {
  if (!PRECISA_PASSO.some(disponivel)) {
    location.hash = '#inicio';
    return;
  }

  if (!tipo) {
    renderizarMenu(app);
    return;
  }

  const infoTipo = TIPOS_PASSO.find((t) => t.id === tipo);
  if (!infoTipo || !disponivel(infoTipo.assunto)) {
    location.hash = '#passoapasso';
    return;
  }

  jogoPorRodadas(app, {
    id: `passo-${infoTipo.id}`,
    titulo: `${infoTipo.emoji} ${infoTipo.titulo}`,
    cor: 'var(--matematica)',
    voltar: '#passoapasso',
    instrucao: 'Resolva <strong>cada etapa</strong> junto com a Clau.',
    itens: montarRodadaPasso(infoTipo.id),
    desenhar(area, item, responder) {
      let indicePasso = 0;
      let tudoDePrimeira = true;
      let bloqueado = false;

      area.innerHTML = `<section class="pap-palco">
        <div class="pap-topo-item">
          <span class="pap-badge-bncc">${esc(item.habilidade)}</span>
          <p class="pap-enunciado">${md(item.enunciado)}</p>
        </div>
        <div class="pap-visual" data-visual>${desenharVisualConta(item.conta)}</div>
        <div class="pap-etapa-box">
          <div class="pap-progresso-etapas" data-progresso></div>
          <div class="pap-pergunta" aria-live="polite" data-pergunta></div>
          <div class="pap-dica-area" data-dica></div>
          <div class="pap-opcoes" data-opcoes></div>
        </div>
      </section>`;

      const visualEl = area.querySelector('[data-visual]');
      const progEl = area.querySelector('[data-progresso]');
      const pergEl = area.querySelector('[data-pergunta]');
      const dicaEl = area.querySelector('[data-dica]');
      const opcoesEl = area.querySelector('[data-opcoes]');

      function renderizarEtapa() {
        const passo = item.passos[indicePasso];
        progEl.textContent = `Etapa ${indicePasso + 1} de ${item.passos.length}`;
        pergEl.innerHTML = md(passo.pergunta);
        dicaEl.innerHTML = '';

        opcoesEl.innerHTML = passo.opcoes
          .map((op) => `<button type="button" class="pap-btn-opcao" data-valor="${esc(op)}">${esc(op)}</button>`)
          .join('');

        opcoesEl.querySelectorAll('.pap-btn-opcao').forEach((btn) => {
          btn.addEventListener('click', () => {
            if (bloqueado) return;
            const escolha = btn.getAttribute('data-valor');

            if (escolha === passo.certa) {
              bloqueado = true;
              btn.classList.add('is-certa');
              somAcerto();
              aplicarEfeitoDesenho(visualEl, item.conta, passo.efeito);

              window.setTimeout(() => {
                indicePasso += 1;
                bloqueado = false;
                if (indicePasso < item.passos.length) {
                  renderizarEtapa();
                } else {
                  responder(tudoDePrimeira, md(item.explicacao));
                }
              }, 520);
            } else {
              tudoDePrimeira = false;
              btn.classList.add('is-errada');
              btn.disabled = true;
              somErro();
              dicaEl.innerHTML = clauFala(md(passo.dica), 'incentivando', 50);
            }
          });
        });
      }

      renderizarEtapa();
    },
  });
}
