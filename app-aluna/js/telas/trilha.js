// Minha trilha de reforço: #trilha (lista) e #trilha/<descritor> (passo atual: cartões ou questões).
import { esc, md } from '../util/html.js';
import { hoje, dataBonita } from '../util/datas.js';
import { clauFala } from '../clau.js';
import { assunto, temasDoDegrau } from '../conteudo.js';
import { cabecalho } from '../comum.js';
import { botaoOuvir, calar } from '../voz.js';
import { ilustracao } from '../ilustracoes/index.js';
import { lerRodada } from '../estado.js';
import { descritor } from '../motor/saeb.js';
import { nomeDescritor } from '../motor/fichas-diagnostico.js';
import { blocoFeito } from '../motor/diagnostico.js';
import { cartoesPara } from '../motor/reveja.js';
import { PASSOS, passosDe, faseDe, ativos, esperando, concluidos, completarTrilha, questoesDoPasso, cartoesVistos } from '../motor/trilha.js';
import { questoesPorDescritor, blocosDoApp, descritoresDoApp } from '../questoes-descritor.js';
import { jogarRodada } from './pratica.js';
import { mostrarPasso } from './trilha-fim.js';
import { telaDegrau } from './degrau.js';
import { precisaDegrau } from '../motor/degrau.js';

const escritasDe = (lista) => lista.filter((x) => !x.q.sorteada);

// Passo de agora; o Degrau entra antes das questões para quem precisa (e há tema do descritor).
function passoAgora(e, cod) {
  const fase = faseDe(e.trilha[cod], hoje());
  const salva = lerRodada();
  const comecou = salva?.volta === `#trilha/${cod}` && salva.passo === fase; // rodada do passo já aberta: termina antes
  return temasDoDegrau(cod).length && precisaDegrau(e, cod, fase) && !comecou ? 'degrau' : fase;
}

function cartaoItem(e, cod, passos) {
  const item = e.trilha[cod];
  const fase = faseDe(item, hoje());
  const proximo = passoAgora(e, cod);
  const feitos = fase === 'lembrar' ? passos.length : passos.indexOf(item.passo);
  const bolinhas = passos.map((p, i) => `<li class="${i < feitos ? 'feito' : i === feitos ? 'agora' : ''}">${i < feitos ? '✅' : PASSOS[p].icone}<small>${PASSOS[p].nome}</small></li>`).join('');
  const agora = lerRodada()?.volta === `#trilha/${cod}` ? '▶️ Continuar' : fase === 'cartoes' && item.rever ? '📖 Rever e tentar de novo' : `${PASSOS[proximo].icone} ${PASSOS[proximo].nome}`;
  return `<article class="cartao trilha-item" style="border-left-color:var(--${descritor(cod).materia})">
    <h2>${esc(nomeDescritor(cod))}</h2><ol class="trilha-passos">${bolinhas}</ol>
    <a class="btn" href="#trilha/${cod}">${agora}</a></article>`;
}

async function telaLista(app) {
  const e = app.estado;
  const dia = hoje();
  const cobertos = descritoresDoApp();
  if (completarTrilha(e, dia, cobertos)) app.salvar();
  const agora = ativos(e, dia, cobertos);
  const depois = esperando(e, dia, cobertos);
  const prontos = concluidos(e, dia, cobertos);
  const mats = [...new Set(agora.map((c) => descritor(c).materia))];
  const qs = Object.assign({}, ...await Promise.all(mats.map((m) => questoesPorDescritor(m))));
  const faltaPartida = blocosDoApp().some((b) => !blocoFeito(e, b));
  const fala = agora.length ? 'Esta é a sua trilha! Um passinho por dia e você chega lá. 🌱'
    : depois.length ? 'Você terminou os passos de agora! Daqui a uns dias eu volto para ver se você ainda lembra.'
      : faltaPartida ? 'Primeiro vamos descobrir o seu <strong>ponto de partida</strong>. Depois eu monto a sua trilha!'
        : 'Nada para reforçar agora. Você está voando! 🎉';
  const lista = (titulo, cods, extra) => (cods.length ? `<h2 class="titulo-secao">${titulo}</h2>
    <ul class="lista-simples">${cods.map((c) => `<li>${esc(nomeDescritor(c))}${extra(c)}</li>`).join('')}</ul>` : '');
  app.tela.innerHTML = `${cabecalho('🛤️ Minha trilha', '#inicio', 'var(--revisar)')}
    <section class="pratica trilha">
      ${clauFala(fala, agora.length ? 'feliz' : 'festa', 80)}
      ${agora.map((c) => cartaoItem(e, c, passosDe(escritasDe(qs[c] || []).length))).join('')}
      ${lista('⏳ A Clau volta para conferir', depois, (c) => ` <small>· ${dataBonita(e.trilha[c].lembrar)}</small>`)}
      ${lista('🌳 Você já sabe', prontos, () => '')}
      ${faltaPartida ? '<p class="centro"><a class="btn sec" href="#diagnostico">🧭 Meu ponto de partida</a></p>' : ''}
    </section>`;
}

async function telaCartoesPasso(app, cod, lista, passos, cor) {
  const item = app.estado.trilha[cod];
  const escritas = escritasDe(lista);
  const licoes = await Promise.all([...new Set(escritas.map((x) => x.aid))].map(assunto));
  const cartoes = cartoesPara(licoes, escritas);
  app.tela.innerHTML = `${cabecalho(nomeDescritor(cod), '#trilha', cor)}
    <section class="licao trilha-cartoes" style="--cor:${cor}">
      ${clauFala(item.rever ? 'Vamos olhar com calma de novo? Depois eu trago outras questões. 💪' : 'Leia estes cartões antes de começar. Eles têm o segredo! 🔑', 'lendo', 64)}
      ${cartoes.map(({ aid, i, c }) => `<article class="cartao-licao"><div class="cartao-topo"><h2>📖 ${esc(c.titulo)}</h2>${botaoOuvir(`${c.titulo}. ${c.texto} ${c.exemplo ? `Exemplo: ${c.exemplo}` : ''}`)}</div>
        <p class="texto">${md(c.texto)}</p>${ilustracao(aid, i)}${c.exemplo ? `<div class="exemplo"><span>Exemplo</span>${md(c.exemplo)}</div>` : ''}</article>`).join('')}
      <div class="acoes-final"><button class="btn grande entendi" type="button">Entendi! Vamos treinar →</button></div>
    </section>`;
  app.tela.querySelector('.entendi').addEventListener('click', () => {
    cartoesVistos(item, passos);
    app.salvar();
    calar();
    telaTrilha(app, cod);
    window.scrollTo({ top: 0 });
  });
}

export async function telaTrilha(app, cod) {
  const item = app.estado.trilha[cod];
  const fase = item && descritoresDoApp().includes(cod) ? faseDe(item, hoje()) : null;
  if (!fase || fase === 'concluida' || fase === 'esperando') {
    if (cod) history.replaceState(null, '', '#trilha');
    await telaLista(app);
    return;
  }
  const { materia } = descritor(cod);
  const cor = `var(--${materia})`;
  const volta = `#trilha/${cod}`;
  const salva = lerRodada();
  const passo = passoAgora(app.estado, cod);
  if (passo === 'degrau') { await telaDegrau(app, cod, cor); return; }
  const continua = salva?.volta === volta && salva.passo === fase && salva.itens?.length;
  const semente = continua ? salva.semente : Date.now();
  const lista = (await questoesPorDescritor(materia, semente))[cod] || [];
  const passos = passosDe(escritasDe(lista).length);
  if (fase === 'cartoes') { await telaCartoesPasso(app, cod, lista, passos, cor); return; }
  const rodada = continua ? salva
    : { volta, titulo: `🛤️ ${nomeDescritor(cod)}`, alvo: null, trilha: cod, passo: fase, itens: questoesDoPasso(lista, fase, item, app.estado), i: 0, acertos: 0, semente };
  await jogarRodada(app, rodada, { cor, voltar: '#trilha', fim: () => mostrarPasso(app, rodada, item, passos, cor) });
}
