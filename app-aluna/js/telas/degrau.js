// Passo "🪜 Degrau" da trilha (#trilha/<descritor>): cartões do tema, 5 questões mais simples e de volta ao passo.
// A aluna nunca vê de que ano é o tema.
import { md } from '../util/html.js';
import { hoje } from '../util/datas.js';
import { clauFala } from '../clau.js';
import { temasDoDegrau, temaDoDegrau } from '../conteudo.js';
import { cabecalho } from '../comum.js';
import { botaoOuvir, calar } from '../voz.js';
import { lerRodada } from '../estado.js';
import { nomeDescritor } from '../motor/fichas-diagnostico.js';
import { PASSOS, faseDe } from '../motor/trilha.js';
import { temaDaVez, questoesDoDegrau, concluirDegrau, marcarDia } from '../motor/degrau.js';
import { festejar } from '../festa.js';
import { jogarRodada } from './pratica.js';

function mostrarFim(app, cod, rodada, cor) {
  const item = app.estado.trilha[cod];
  concluirDegrau(app.estado, cod, { acertos: rodada.acertos, total: rodada.itens.length, ids: rodada.itens.map((x) => x.id) }, hoje());
  app.salvar();
  festejar();
  const seguinte = PASSOS[faseDe(item, hoje())];
  app.tela.innerHTML = `${cabecalho(nomeDescritor(cod), '#trilha', cor)}
    <section class="resultado trilha-fim degrau-fim" style="--cor:${cor}">
      ${clauFala('<strong>Você subiu o degrau! Agora ficou mais fácil continuar.</strong>', 'festa', 110)}
      <p class="nota-grande">${rodada.acertos} de ${rodada.itens.length}</p>
      <div class="acoes-final">
        <a class="btn grande seguir" href="${rodada.volta}">${seguinte.icone} Próximo passo: ${seguinte.nome}</a>
        <a class="btn sec" href="#trilha">🛤️ Ver minha trilha</a>
      </div>
    </section>`;
  app.tela.querySelector('.seguir').addEventListener('click', (ev) => { ev.preventDefault(); app.rotear(); window.scrollTo({ top: 0 }); });
}

const jogar = (app, cod, tema, rodada, cor) => jogarRodada(app, rodada, {
  cor,
  voltar: '#trilha',
  questoes: async () => new Map(tema.questoes.map((q) => [q.id, { q, aid: tema.id }])),
  licao: async () => tema,
  registrar: () => { marcarDia(app.estado, hoje()); app.salvar(); },
  fim: () => mostrarFim(app, cod, rodada, cor),
});

export async function telaDegrau(app, cod, cor) {
  const volta = `#trilha/${cod}`;
  const salva = lerRodada();
  const continua = salva?.volta === volta && salva.passo === 'degrau' && salva.itens?.length;
  const tema = await temaDoDegrau(continua ? salva.tema : temaDaVez(app.estado, cod, temasDoDegrau(cod)));
  if (continua) { await jogar(app, cod, tema, salva, cor); return; }
  app.tela.innerHTML = `${cabecalho(nomeDescritor(cod), '#trilha', cor)}
    <section class="licao trilha-cartoes degrau-cartoes" style="--cor:${cor}">
      ${clauFala(`<strong>🪜 Um degrau antes de subir: ${md(tema.titulo)}.</strong><br>${md(tema.clau)}`, 'lendo', 64)}
      ${tema.cartoes.map((c) => `<article class="cartao-licao"><div class="cartao-topo"><h2>📖 ${md(c.titulo)}</h2>${botaoOuvir(`${c.titulo}. ${c.texto} ${c.exemplo ? `Exemplo: ${c.exemplo}` : ''}`)}</div>
        <p class="texto">${md(c.texto)}</p>${c.exemplo ? `<div class="exemplo"><span>Exemplo</span>${md(c.exemplo)}</div>` : ''}</article>`).join('')}
      <div class="acoes-final"><button class="btn grande entendi" type="button">Vamos subir o degrau →</button></div>
    </section>`;
  app.tela.querySelector('.entendi').addEventListener('click', async () => {
    calar();
    const itens = questoesDoDegrau(app.estado, cod, tema);
    const rodada = { volta, titulo: `🪜 ${tema.titulo}`, alvo: null, trilha: cod, passo: 'degrau', tema: tema.id, itens, i: 0, acertos: 0, semente: Date.now() };
    await jogar(app, cod, tema, rodada, cor);
    window.scrollTo({ top: 0 });
  });
}
