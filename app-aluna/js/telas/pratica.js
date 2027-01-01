// Rodada de prática de um assunto (#praticar/id), revisão do dia (#revisar)
// treino de contas ou de verbos (#treino, #treino/portugues: só questões sorteadas da matéria)
// ou revisão-relâmpago da véspera (#relampago/materia: caderno de erros + 1 de cada assunto).
import { md } from '../util/html.js';
import { hoje } from '../util/datas.js';
import { clau, clauFala } from '../clau.js';
import { assunto, materia, materiaDoAssunto, disponivel } from '../conteudo.js';
import { cabecalho, barra, toast } from '../comum.js';
import { cartaoQuestao } from '../questoes/cartao.js';
import { montarQuestao, respostaCertaHtml, explicacaoHtml } from '../questoes/montar.js';
import { correta, porqueErrou } from '../questoes/corrigir.js';
import { registrarResposta, paraRevisarHoje } from '../motor/revisao.js';
import { montarPratica, montarPraticaMista } from '../motor/sessao.js';
import { questoesSorteadas, assuntosSorteados, TREINOS } from '../motor/sorteio.js';
import { montarRelampago } from '../motor/simulado.js';
import { assuntosMarcados, assuntosDaProximaProva, gruposDe } from '../grupos.js';
import { lerRodada, gravarRodada } from '../estado.js';
import { botaoOuvir, calar } from '../voz.js';
import { somAcerto, somErro } from '../sons.js';
import { mostrarResultado } from './resultado.js';
import { caixaReveja } from '../reveja-botao.js';
import { ligarSaida } from '../sair-rodada.js';
import { reacao } from '../motor/clau-falas.js';
import { figurinhaNova } from '../motor/figurinhas.js';
import { botaoAnterior, htmlRever } from '../rever-anterior.js';


// As sorteadas usam a semente da rodada: ao voltar para a rodada, os números são os mesmos.
async function questoesDe(ids, semente) {
  const mapa = new Map();
  for (const aid of new Set(ids.map((x) => x.assunto))) {
    if (!materiaDoAssunto(aid) || !disponivel(aid)) continue;
    const a = await assunto(aid);
    [...a.questoes, ...questoesSorteadas(aid, { semente })].forEach((q) => mapa.set(q.id, { q, aid }));
  }
  return mapa;
}

// Treino (contas ou verbos): 10 sorteadas de todos os assuntos liberados, primeiro as que ela mais erra.
function rodadaTreino(app, semente, mid) {
  const qs = assuntosSorteados(mid).filter(disponivel)
    .flatMap((aid) => questoesSorteadas(aid, { semente }).map((q) => ({ ...q, aid })));
  const ids = montarPratica(qs, app.estado);
  const itens = ids.map((id) => ({ id, assunto: qs.find((q) => q.id === id).aid }));
  return { volta: TREINOS[mid].rota, titulo: TREINOS[mid].titulo, alvo: null, treino: mid, itens, i: 0, acertos: 0, semente };
}

async function rodadaRelampago(app, mid, semente) {
  const grupos = await gruposDe(assuntosMarcados(mid), semente);
  const itens = montarRelampago(app.estado, grupos);
  return { volta: `#relampago/${mid}`, titulo: `⚡ Relâmpago: ${materia(mid).nome}`, alvo: null, relampago: mid, itens, i: 0, acertos: 0, semente };
}

async function prepararRodada(app, alvo, treino, mid) {
  const volta = mid ? `#relampago/${mid}` : treino ? TREINOS[treino].rota : alvo ? `#praticar/${alvo}` : '#revisar';
  const salva = lerRodada();
  if (salva && salva.volta === volta && salva.semente) return salva;
  const semente = Date.now();
  if (mid) return rodadaRelampago(app, mid, semente);
  if (treino) return rodadaTreino(app, semente, treino);
  if (alvo) {
    const a = await assunto(alvo);
    const ids = montarPraticaMista(a.questoes, questoesSorteadas(alvo, { semente }), app.estado)
      .map((id) => ({ id, assunto: alvo }));
    return { volta, titulo: `Praticar: ${a.titulo}`, alvo, itens: ids, i: 0, acertos: 0, semente };
  }
  const itens = paraRevisarHoje(app.estado, hoje(), assuntosDaProximaProva(hoje())).slice(0, 15);
  return { volta, titulo: 'Revisão do dia', alvo: null, itens, i: 0, acertos: 0, semente };
}

// mid: matéria da revisão-relâmpago (rota #relampago/mid).
export async function telaPratica(app, alvo = null, treino = false, mid = null) {
  const m = mid ? materia(mid) : treino ? materia(treino) : alvo ? materiaDoAssunto(alvo) : null;
  if ((alvo && (!m || !disponivel(alvo))) || (mid && (!m || !assuntosMarcados(mid).length))) { location.hash = '#inicio'; return; }
  const cor = m ? `var(--${m.id})` : 'var(--revisar)';
  const voltar = mid ? `#materia/${mid}` : treino ? `#materia/${treino}` : alvo ? `#assunto/${alvo}` : '#inicio';
  const rodada = await prepararRodada(app, alvo, treino, mid);
  await jogarRodada(app, rodada, { cor, voltar, fim: () => mostrarResultado(app, rodada, cor) });
}

// O que cada resposta conta: revisão, estatísticas, sequência e figurinhas.
function registrarNasEstatisticas(app, q, aid, certa) {
  registrarResposta(app.estado, q, aid, certa, hoje());
  app.salvar();
  const fig = figurinhaNova(app.estado);
  if (fig) { app.salvar(); toast(`${fig.emoji} Figurinha nova no álbum: <strong>${fig.nome}</strong>!`); }
}

// Joga uma rodada já montada (prática, revisão, treino, relâmpago e trilha), com correção na hora.
// O Degrau passa os seus: questoes (de onde vêm), licao (para o Reveja) e registrar (não conta nas estatísticas).
export async function jogarRodada(app, rodada, { cor, voltar, fim, questoes = questoesDe, licao, registrar = registrarNasEstatisticas }) {
  const mapa = await questoes(rodada.itens, rodada.semente);
  rodada.itens = rodada.itens.filter((x) => mapa.has(x.id));

  if (!rodada.itens.length) {
    app.tela.innerHTML = cabecalho('Revisão do dia', '#inicio', cor) +
      clauFala('Nada para revisar hoje! Seu caderno de erros está em dia. 🎉<br>Descanse um pouquinho e volte amanhã! 🌙', 'dormindo');
    gravarRodada(null);
    return;
  }
  gravarRodada(rodada);

  const desenhar = () => {
    calar();
    if (rodada.i >= rodada.itens.length) { gravarRodada(null); fim(); return; }
    const { q, aid } = mapa.get(rodada.itens[rodada.i].id);
    app.tela.innerHTML = `${cabecalho(rodada.titulo, voltar, cor)}
      <section class="pratica" style="--cor:${cor}">
        <div class="placar"><span>Questão ${rodada.i + 1} de ${rodada.itens.length}</span><span>✅ ${rodada.acertos}</span></div>
        ${barra(rodada.i / rodada.itens.length)}
        ${cartaoQuestao(q, { dica: true })}
        <div class="retorno" aria-live="polite"></div>
        ${botaoAnterior(rodada)}
      </section>`;
    ligarSaida(app.tela, () => rodada.i > 0);
    app.tela.querySelector('[data-anterior]')?.addEventListener('click', () => rever(rodada.i - 1));
    montarQuestao(q, app.tela.querySelector('.area-resposta'), (resposta, marcar) => {
      const certa = correta(q, resposta);
      marcar(certa);
      if (certa) rodada.acertos++;
      (rodada.res ||= [])[rodada.i] = { certa, pq: certa ? '' : porqueErrou(q, resposta) };
      rodada.errosSeg = certa ? 0 : (rodada.errosSeg || 0) + 1;
      rodada.i++;
      gravarRodada(rodada);
      registrar(app, q, aid, certa);
      certa ? somAcerto() : somErro();
      mostrarRetorno(q, resposta, certa, aid);
    });
    if (app.estado.ajustes.vozAuto) app.tela.querySelector('.btn-ouvir')?.click();
  };

  const mostrarRetorno = async (q, resposta, certa, aid) => {
    const el = app.tela.querySelector('.retorno');
    const pq = certa ? '' : porqueErrou(q, resposta);
    const fala = reacao(certa, app.estado.seqAcertos, rodada.errosSeg || 0);
    const reveja = certa ? '' : await caixaReveja(aid, q, licao);
    el.innerHTML = `<div class="caixa-retorno ${certa ? 'ok' : 'erro'}">
      <div class="retorno-clau">${clau(fala.exp, 64)}<strong>${fala.texto}</strong></div>
      ${certa ? '' : respostaCertaHtml(q)}
      ${pq ? `<p>${md(pq)}</p>` : ''}
      ${explicacaoHtml(q, botaoOuvir(q.explicacao))}
      ${reveja}
      <button class="btn grande proxima" type="button">${rodada.i >= rodada.itens.length ? 'Ver resultado 🏁' : 'Próxima →'}</button></div>`;
    el.querySelector('.proxima').addEventListener('click', () => { desenhar(); window.scrollTo({ top: 0 }); });
    el.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  };

  // "← Anterior": só leitura das questões já respondidas.
  const rever = (k) => {
    calar();
    const { q } = mapa.get(rodada.itens[k].id);
    app.tela.querySelector('.pratica').innerHTML = htmlRever(rodada, k, q);
    app.tela.querySelector('[data-anterior]')?.addEventListener('click', () => rever(k - 1));
    app.tela.querySelector('[data-voltar]').addEventListener('click', () => { desenhar(); window.scrollTo({ top: 0 }); });
    window.scrollTo({ top: 0 });
  };

  desenhar();
}
