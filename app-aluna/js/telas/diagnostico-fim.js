// Resultado de uma parte do ponto de partida: o que já sabe, o que vale treinar e a correção do que errou.
import { esc } from '../util/html.js';
import { clauFala } from '../clau.js';
import { disponivel } from '../conteudo.js';
import { cabecalho } from '../comum.js';
import { assuntosDoDescritor } from '../motor/saeb.js';
import { resultadoDe } from '../motor/diagnostico.js';
import { nomeDescritor } from '../motor/fichas-diagnostico.js';
import { correcaoDasErradas } from './simulado-correcao.js';

function linha(r) {
  const aid = r.fraco && assuntosDoDescritor(r.cod).find(disponivel);
  return `<li class="${r.fraco ? 'fraco' : ''}"><span>${r.icone} <strong>${esc(nomeDescritor(r.cod))}</strong><br><small>${r.nome}</small></span>
    ${aid ? `<a href="#assunto/${aid}">📖 Rever</a>` : ''}</li>`;
}

// respostas e achar(id): só quando acabou de responder (mostra a correção).
export async function mostrarPartida(app, bloco, refazer, respostas = [], achar = () => null) {
  const lista = resultadoDe(app.estado, bloco.cods);
  const sabe = lista.filter((r) => !r.fraco).length;
  const cor = `var(--${bloco.materia})`;
  const frase = sabe === lista.length ? 'Uau! Você já sabe bastante coisa daqui!'
    : sabe ? 'Muito bem! Agora sabemos por onde começar.' : 'Obrigada por tentar! Agora sei como ajudar você.';
  const novas = app.conferirMedalhas(false);
  const erradas = await correcaoDasErradas(respostas, achar);
  app.tela.innerHTML = `${cabecalho(`🧭 ${bloco.nome}`, '#diagnostico', cor)}
    <section class="resultado diagnostico-fim" style="--cor:${cor}">
      ${clauFala(`<strong>${frase}</strong>`, sabe ? 'festa' : 'feliz', 100)}
      ${novas.length ? `<p class="centro">🏅 Medalha nova: <strong>${novas.map((m) => esc(m.nome)).join(', ')}</strong>!</p>` : ''}
      <h2 class="titulo-secao">Meu ponto de partida</h2>
      <ul class="por-assunto">${lista.map(linha).join('')}</ul>
      ${erradas ? `<h2 class="titulo-secao">Vamos entender o que errou</h2>${erradas}` : ''}
      <div class="acoes-final">
        ${sabe < lista.length ? '<a class="btn grande" href="#trilha">🛤️ Ir para a minha trilha</a>' : ''}
        <a class="btn ${sabe < lista.length ? 'sec' : 'grande'}" href="#diagnostico">🧭 Ver as outras partes</a>
        <button class="btn sec refazer" type="button">🔁 Fazer de novo</button>
        <a class="btn sec" href="#inicio">🏠 Início</a>
      </div>
    </section>`;
  app.tela.querySelector('.refazer').addEventListener('click', () => { refazer(); window.scrollTo({ top: 0 }); });
}
