// Molde dos jogos por rodadas (Caça ao sujeito, Pizza das frações, Loja da porcentagem):
// placar, barra, retorno da Clau, próxima rodada e o fim (recorde, missão do dia, medalhas, jogar de novo).
// O jogo só desenha cada rodada: desenhar(area, item, responder) e chama responder(certa, explicacaoHtml, valor)
// (valor opcional: quanto a rodada vale, ex. 0.5 no Quem é este? com a lupa; padrão 1 se certa).
import { hoje } from './util/datas.js';
import { clau, clauFala } from './clau.js';
import { cabecalho, barra } from './comum.js';
import { registrarRecorde } from './motor/jogos.js';
import { marcarMissao } from './motor/missao.js';
import { elogio } from './motor/clau-falas.js';
import { somAcerto, somErro, somFesta } from './sons.js';
import { festejar } from './festa.js';

const num = (n) => String(n).replace('.', ',');

export function jogoPorRodadas(app, { id, titulo, cor, voltar, instrucao, itens, desenhar }) {
  let i = 0;
  let pontos = 0;

  const fim = () => {
    const bateu = registrarRecorde(app.estado, id, pontos);
    marcarMissao(app.estado, hoje(), 'jogo');
    app.salvar();
    app.conferirMedalhas();
    if (pontos >= itens.length * 0.7) festejar(); else somFesta();
    app.tela.innerHTML = `${cabecalho(titulo, voltar, cor)}
      <section class="resultado jogo-rodadas" style="--cor:${cor}">
        ${clauFala(`<strong>Você acertou ${num(pontos)} de ${itens.length}!</strong>${bateu && pontos ? ' Recorde novo! 🏆' : ''}`, pontos >= itens.length * 0.7 ? 'festa' : 'incentivando', 110)}
        <p class="centro">🏆 Recorde: <strong>${num(app.estado.recordes[id] || 0)}</strong></p>
        <div class="acoes-final"><a class="btn grande" href="${location.hash}" data-nova>🔄 Jogar de novo</a>
        <a class="btn sec" href="${voltar}">← Voltar</a></div></section>`;
    app.tela.querySelector('[data-nova]').addEventListener('click', (ev) => { ev.preventDefault(); app.rotear(); });
  };

  const rodada = () => {
    if (i >= itens.length) { fim(); return; }
    app.tela.innerHTML = `${cabecalho(titulo, voltar, cor)}
      <section class="jogo-rodadas" style="--cor:${cor}">
        ${i === 0 ? clauFala(instrucao, 'feliz', 64) : ''}
        <div class="placar"><span>Rodada ${i + 1} de ${itens.length}</span><span>✅ <b class="pontos">${pontos}</b></span></div>
        ${barra(i / itens.length)}
        <div class="area-jogo"></div><div class="retorno" aria-live="polite"></div></section>`;
    let respondeu = false;
    desenhar(app.tela.querySelector('.area-jogo'), itens[i], (certa, explicacao = '', valor = 1) => {
      if (respondeu) return;
      respondeu = true;
      if (certa) { pontos += valor; somAcerto(); } else somErro();
      app.tela.querySelector('.pontos').textContent = num(pontos);
      i++;
      const el = app.tela.querySelector('.retorno');
      el.innerHTML = `<div class="caixa-retorno ${certa ? 'ok' : 'erro'}">
        <div class="retorno-clau">${clau(certa ? 'feliz' : 'pensando', 56)}<strong>${certa ? elogio() : 'Quase! Olhe a resposta:'}</strong></div>
        ${explicacao ? `<p class="explica-jogo"><span>${explicacao}</span></p>` : ''}
        <button class="btn grande proxima" type="button">${i >= itens.length ? 'Ver resultado 🏁' : 'Próxima →'}</button></div>`;
      el.querySelector('.proxima').addEventListener('click', () => { rodada(); window.scrollTo({ top: 0 }); });
      el.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    });
  };
  rodada();
}
