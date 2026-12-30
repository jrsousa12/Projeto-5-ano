// Fim do Desafio da Clau: venceu (festa, troféu da matéria) ou o chefão escapou (ânimo + o que rever).
import { esc } from '../util/html.js';
import { hoje } from '../util/datas.js';
import { clauFala } from '../clau.js';
import { materia, materiaDoAssunto } from '../conteudo.js';
import { cabecalho } from '../comum.js';
import { registrarChefao } from '../motor/chefao.js';
import { chefaoDe } from '../motor/fichas-chefao.js';
import { resumoPorAssunto } from '../motor/simulado.js';
import { marcarVespera, emVespera } from '../motor/vespera.js';
import { marcarMissao } from '../motor/missao.js';
import { festejar } from '../festa.js';

const tituloDe = (aid) => materiaDoAssunto(aid)?.assuntos.find((a) => a.id === aid)?.titulo || aid;

export function mostrarFimChefao(app, rodada, cor) {
  const { mid } = rodada;
  const total = rodada.respostas.length;
  const acertos = rodada.respostas.filter((r) => r.certa).length;
  const r = registrarChefao(app.estado, mid, acertos, total, hoje());
  const m = materia(mid);
  const vespera = emVespera(m.prova, hoje());
  if (vespera) marcarVespera(app.estado, mid, hoje(), 'chefao');
  marcarMissao(app.estado, hoje(), 'jogo');
  app.salvar();
  const novas = app.conferirMedalhas(false);
  if (r.venceu) festejar();

  const c = chefaoDe(mid);
  const fala = r.venceu
    ? `<strong>Você venceu o ${esc(c.nome)}!</strong> ${r.primeira ? `Ganhou o troféu de ${esc(m.nome)}! 🏆` : 'Mais uma vitória! 🏆'}`
    : `<strong>O ${esc(c.nome)} escapou por pouco!</strong> Faltaram ${r.meta - acertos} golpe${r.meta - acertos > 1 ? 's' : ''}. Reveja os assuntos abaixo e tente de novo: você consegue! 💪`;
  const fracos = resumoPorAssunto(rodada.respostas).filter((a) => a.acertos < a.total)
    .map((a) => `<li class="fraco"><span>${esc(tituloDe(a.assunto))}</span><b>${a.acertos} de ${a.total}</b><a href="#assunto/${a.assunto}">📖 Rever</a></li>`).join('');

  app.tela.innerHTML = `${cabecalho('Desafio da Clau', `#materia/${mid}`, cor)}
    <section class="resultado chefao-fim ${r.venceu ? 'venceu' : 'escapou'}" style="--cor:${cor}">
      <div class="chefao-final" aria-hidden="true">${r.venceu ? `<span class="chefao-emoji caido">${c.emoji}</span>🏆` : `<span class="chefao-emoji">${c.emoji}</span>💨`}</div>
      ${clauFala(fala, r.venceu ? 'festa' : 'incentivando', 110)}
      <p class="nota-grande">${acertos} de ${total}</p>
      <p class="centro">Para vencer: ${r.meta} · Seu melhor: <strong>${app.estado.chefoes[mid].melhor}</strong>${r.recorde && !r.primeira ? ' (recorde novo!)' : ''}</p>
      ${novas.length ? `<p class="centro">🏅 Medalha nova: <strong>${novas.map((x) => esc(x.nome)).join(', ')}</strong>!</p>` : ''}
      ${fracos ? `<h2 class="titulo-secao">Para rever</h2><ul class="por-assunto">${fracos}</ul>
        <p class="nota">As questões erradas foram para o seu caderno de erros. 🦉</p>` : ''}
      <div class="acoes-final">
        ${vespera ? `<a class="btn grande" href="#vespera/${mid}">🌙 Voltar ao plano da véspera</a>` : ''}
        <a class="btn ${vespera ? 'sec' : 'grande'}" href="${rodada.volta}" data-nova>⚔️ ${r.venceu ? 'Desafiar de novo' : 'Tentar de novo'}</a>
        <a class="btn sec" href="#materia/${mid}">← Voltar à matéria</a>
      </div>
    </section>`;
  app.tela.querySelector('[data-nova]').addEventListener('click', (ev) => { ev.preventDefault(); app.rotear(); });
}
