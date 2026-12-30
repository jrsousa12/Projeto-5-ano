// Fim de um passo da trilha: passou (próximo passo, esperar 7 dias ou concluída) ou vai rever os cartões.
import { esc } from '../util/html.js';
import { hoje, dataBonita } from '../util/datas.js';
import { clauFala } from '../clau.js';
import { cabecalho } from '../comum.js';
import { nomeDescritor } from '../motor/fichas-diagnostico.js';
import { PASSOS, terminarPasso } from '../motor/trilha.js';
import { festejar } from '../festa.js';

export function mostrarPasso(app, rodada, item, passos, cor) {
  const total = rodada.itens.length;
  const r = terminarPasso(item, rodada.passo, passos, { acertos: rodada.acertos, total, ids: rodada.itens.map((x) => x.id) }, hoje());
  app.salvar();
  const novas = app.conferirMedalhas(false);
  if (r.passou) festejar();
  const textos = {
    passo: ['Passo vencido! Bora para o próximo?', `${PASSOS[item.passo].icone} Próximo passo: ${PASSOS[item.passo].nome}`],
    esperar: [`Você completou os passos! Volto em ${dataBonita(item.lembrar)} para ver se você ainda lembra.`, ''],
    concluida: ['Você lembrou! Agora isso é seu para sempre. 🌳', ''],
    rever: ['Está quase! Vamos rever os cartões e tentar com outras questões.', '📖 Rever os cartões'],
  };
  const [frase, botao] = textos[r.fim];
  app.tela.innerHTML = `${cabecalho(nomeDescritor(rodada.trilha), '#trilha', cor)}
    <section class="resultado trilha-fim" style="--cor:${cor}">
      ${clauFala(`<strong>${frase}</strong>`, r.passou ? 'festa' : 'feliz', 110)}
      <p class="nota-grande">${rodada.acertos} de ${total}</p>
      ${r.passou ? '' : `<p class="centro">Para avançar, acerte ${r.minimo} de ${total}.</p>`}
      ${novas.length ? `<p class="centro">🏅 Medalha nova: <strong>${novas.map((m) => esc(m.nome)).join(', ')}</strong>!</p>` : ''}
      <div class="acoes-final">
        ${botao ? `<a class="btn grande seguir" href="${rodada.volta}">${botao}</a>` : ''}
        <a class="btn ${botao ? 'sec' : 'grande'}" href="#trilha">🛤️ Ver minha trilha</a>
        <a class="btn sec" href="#inicio">🏠 Início</a>
      </div>
    </section>`;
  // O endereço já é o da rodada: o link sozinho não trocaria de tela.
  app.tela.querySelector('.seguir')?.addEventListener('click', (ev) => { ev.preventDefault(); app.rotear(); window.scrollTo({ top: 0 }); });
}
