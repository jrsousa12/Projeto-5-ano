// Desafio da Clau (#chefao/<matéria>): 15 questões contra o chefão da matéria.
// Cada acerto é um golpe (tira um coração); vence com 12. Correção na hora, como num jogo.
import { esc } from '../util/html.js';
import { hoje } from '../util/datas.js';
import { clau, clauFala } from '../clau.js';
import { materia } from '../conteudo.js';
import { cabecalho, barra } from '../comum.js';
import { montarQuestao, enunciado, textoParaOuvir, respostaCertaHtml, explicacaoHtml } from '../questoes/montar.js';
import { correta } from '../questoes/corrigir.js';
import { registrarResposta } from '../motor/revisao.js';
import { montarChefao, vidaDoChefao, aindaDa, metaPara } from '../motor/chefao.js';
import { chefaoDe } from '../motor/fichas-chefao.js';
import { assuntosDaProva, gruposDe } from '../grupos.js';
import { lerRodada, gravarRodada } from '../estado.js';
import { ligarSaida } from '../sair-rodada.js';
import { botaoOuvir, calar } from '../voz.js';
import { somAcerto, somErro } from '../sons.js';
import { mostrarFimChefao } from './chefao-fim.js';

async function prepararRodada(mid) {
  const volta = `#chefao/${mid}`;
  const salva = lerRodada();
  if (salva && salva.volta === volta && salva.chefao) return salva;
  const semente = Date.now();
  const itens = montarChefao(await gruposDe(assuntosDaProva(mid), semente));
  return { volta, titulo: `⚔️ Desafio da Clau: ${materia(mid).nome}`, chefao: true, mid, itens, i: 0, acertos: 0, respostas: [], semente };
}

// Chefão com os corações que faltam tirar.
export function cartaoChefao(mid, acertos, meta, golpe = '') {
  const c = chefaoDe(mid);
  const vida = vidaDoChefao(acertos, meta);
  const coracoes = Array.from({ length: meta }, (_, k) => `<span class="${k < vida ? 'cheio' : 'vazio'}">${k < vida ? '❤️' : '🤍'}</span>`).join('');
  return `<div class="chefao-cartao ${golpe}"><span class="chefao-emoji" aria-hidden="true">${c.emoji}</span>
    <div><strong class="chefao-nome">${esc(c.nome)}</strong>
    <div class="coracoes" aria-label="O chefão ainda tem ${vida} de ${meta} corações">${coracoes}</div></div></div>`;
}

export async function telaChefao(app, mid) {
  const m = materia(mid);
  if (!m || !assuntosDaProva(mid).length) { location.hash = '#inicio'; return; }
  const cor = `var(--${m.id})`;
  const voltar = `#materia/${mid}`;
  const rodada = await prepararRodada(mid);
  const grupos = await gruposDe([...new Set(rodada.itens.map((x) => x.assunto))], rodada.semente);
  const mapa = new Map(grupos.flatMap((g) => g.questoes.map((q) => [q.id, { q, aid: g.aid }])));
  rodada.itens = rodada.itens.filter((x) => mapa.has(x.id));
  const total = rodada.itens.length;
  const meta = metaPara(total);
  gravarRodada(rodada);

  const desenhar = () => {
    calar();
    if (rodada.i >= total) { gravarRodada(null); mostrarFimChefao(app, rodada, cor); return; }
    const { q, aid } = mapa.get(rodada.itens[rodada.i].id);
    const c = chefaoDe(mid);
    app.tela.innerHTML = `${cabecalho(rodada.titulo, voltar, cor)}
      <section class="pratica chefao" style="--cor:${cor}">
        ${rodada.i === 0 ? clauFala(`O <strong>${esc(c.nome)}</strong> disse: "${esc(c.grito)}" Cada acerto é um golpe. Acerte <strong>${meta} de ${total}</strong> para vencer! ⚔️`, 'feliz', 64) : ''}
        ${cartaoChefao(mid, rodada.acertos, meta)}
        <div class="placar"><span>Questão ${rodada.i + 1} de ${total}</span><span>⚔️ <b class="golpes">${rodada.acertos}</b> de ${meta}</span></div>
        ${barra(rodada.i / total)}
        <article class="cartao-questao">
          <div class="cartao-topo"><span class="nivel">Nível ${q.nivel}</span>${botaoOuvir(textoParaOuvir(q))}</div>
          ${enunciado(q)}
          <div class="area-resposta"></div>
        </article>
        <div class="retorno" aria-live="polite"></div>
      </section>`;
    ligarSaida(app.tela, () => rodada.i > 0);
    montarQuestao(q, app.tela.querySelector('.area-resposta'), (resposta, marcar) => {
      const certa = correta(q, resposta);
      marcar(certa);
      registrarResposta(app.estado, q, aid, certa, hoje());
      if (certa) rodada.acertos++;
      rodada.respostas.push({ id: q.id, assunto: aid, certa });
      rodada.i++;
      gravarRodada(rodada);
      app.salvar();
      certa ? somAcerto() : somErro();
      app.tela.querySelector('.chefao-cartao').outerHTML = cartaoChefao(mid, rodada.acertos, meta, certa ? 'golpe' : 'esquiva');
      app.tela.querySelector('.golpes').textContent = rodada.acertos;
      const da = aindaDa(rodada.acertos, rodada.i, total, meta);
      const fala = certa ? (vidaDoChefao(rodada.acertos, meta) ? 'Golpe certeiro! 💥' : 'O chefão caiu! 🏆')
        : da ? 'O chefão desviou! Olhe a resposta:' : 'Ufa, esse chefão é forte! Continue treinando:';
      const el = app.tela.querySelector('.retorno');
      el.innerHTML = `<div class="caixa-retorno ${certa ? 'ok' : 'erro'}">
        <div class="retorno-clau">${clau(certa ? 'feliz' : 'pensando', 56)}<strong>${fala}</strong></div>
        ${certa ? '' : `${respostaCertaHtml(q)}${explicacaoHtml(q)}`}
        <button class="btn grande proxima" type="button">${rodada.i >= total ? 'Ver o resultado 🏁' : 'Próxima →'}</button></div>`;
      el.querySelector('.proxima').addEventListener('click', () => { desenhar(); window.scrollTo({ top: 0 }); });
      el.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    });
    if (app.estado.ajustes.vozAuto) app.tela.querySelector('.btn-ouvir')?.click();
  };
  desenhar();
}
