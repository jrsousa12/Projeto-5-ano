// Fim da rodada: acertos, estrelas e medalhas novas.
import { esc } from '../util/html.js';
import { hoje } from '../util/datas.js';
import { clauFala } from '../clau.js';
import { cabecalho, estrelas, toast } from '../comum.js';
import { materiaDoAssunto } from '../conteudo.js';
import { assuntosDaProva } from '../grupos.js';
import { materiaConcluida } from '../motor/colorir.js';
import { registrarRodada } from '../motor/estrelas.js';
import { festejar } from '../festa.js';
import { marcarVespera } from '../motor/vespera.js';

export function mostrarResultado(app, rodada, cor) {
  const total = rodada.itens.length;
  const fracao = total ? rodada.acertos / total : 0;
  let est = 0;
  const mAlvo = rodada.alvo ? materiaDoAssunto(rodada.alvo) : null;
  const antes = mAlvo ? materiaConcluida(app.estado, assuntosDaProva(mAlvo.id)) : true;
  if (rodada.alvo) est = registrarRodada(app.estado, rodada.alvo, rodada.acertos, total, hoje()).estrelas;
  else if (!rodada.treino) app.estado.revisoes++;
  if (rodada.relampago) marcarVespera(app.estado, rodada.relampago, hoje(), 'relampago');
  app.salvar();
  if (!antes && materiaConcluida(app.estado, assuntosDaProva(mAlvo.id))) toast(`🎨 Você terminou ${esc(mAlvo.nome)}! Ganhou um desenho para colorir.`, 4000);
  const novas = app.conferirMedalhas(false);

  const exp = novas.length ? 'medalha' : fracao >= 0.7 ? 'festa' : fracao >= 0.5 ? 'feliz' : 'pensando';
  const frase = fracao >= 0.9 ? 'Incrível! Você está craque nisso!' : fracao >= 0.7 ? 'Muito bem! Está quase lá!'
    : fracao >= 0.5 ? 'Bom trabalho! Mais um treino e você domina.' : 'Vamos rever a lição e tentar de novo? Eu te ajudo!';
  if (fracao >= 0.7) festejar();

  app.tela.innerHTML = `${cabecalho('Resultado', '#inicio', cor)}
    <section class="resultado" style="--cor:${cor}">
      ${clauFala(`<strong>${frase}</strong>`, exp, 110)}
      <p class="nota-grande">${rodada.acertos} de ${total}</p>
      ${rodada.alvo ? `<p class="centro">${estrelas(est)}</p>` : ''}
      ${novas.length ? `<div class="medalhas-novas"><h2>Medalha nova!</h2>${novas.map((m) =>
        `<div class="medalha ganhou"><span>${m.icone}</span><strong>${esc(m.nome)}</strong><small>${esc(m.desc)}</small></div>`).join('')}</div>` : ''}
      <div class="acoes-final">
        ${rodada.alvo ? `<a class="btn grande" href="#praticar/${rodada.alvo}" data-nova>🔄 Praticar de novo</a>
        <a class="btn sec" href="#assunto/${rodada.alvo}">📖 Rever a lição</a>` : ''}
        ${rodada.treino ? `<a class="btn grande" href="${rodada.volta}" data-nova>🔄 Treinar de novo</a>` : ''}
        ${rodada.relampago ? `<a class="btn grande" href="#vespera/${rodada.relampago}">🌙 Plano da véspera</a>
        <a class="btn sec" href="#relampago/${rodada.relampago}" data-nova>⚡ Mais um relâmpago</a>` : ''}
        <a class="btn sec" href="#inicio">🏠 Início</a>
      </div>
    </section>`;
  // O mesmo endereço não dispara a troca de tela: força a nova rodada.
  app.tela.querySelector('[data-nova]')?.addEventListener('click', (ev) => { ev.preventDefault(); app.rotear(); });
}
