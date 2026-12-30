// Jogo rápido (#jogo/<id>): 60 segundos para acertar o máximo. Erro mostra a certa por um instante.
// Também o desafio contra o relógio (#jogo/desafio-<matéria>, motor/desafio.js): questões de verdade, 90 s,
// e o "Mitos ou verdades?" (#jogo/mitos-<matéria>): só V ou F do conteúdo, 60 s.
// Recorde em estado.recordes; no fim, marca o passo "jogo" da missão do dia.
import { esc, md } from '../util/html.js';
import { hoje } from '../util/datas.js';
import { clauFala } from '../clau.js';
import { materia, disponivel, assunto } from '../conteudo.js';
import { cabecalho } from '../comum.js';
import { jogo, SEGUNDOS, registrarRecorde } from '../motor/jogos.js';
import { criarSorteio } from '../motor/sorteio.js';
import { marcarMissao } from '../motor/missao.js';
import { montarDesafio, lerModo } from '../motor/desafio.js';
import { registrarResposta } from '../motor/revisao.js';
import { somAcerto, somErro } from '../sons.js';
import { festejar } from '../festa.js';
import { embaralhar } from '../util/sorteio.js';

export async function telaJogo(app, id = '') {
  const modo = lerModo(id);
  const mDesafio = modo && materia(modo.mid);
  const j = mDesafio ? await montarDesafio(mDesafio, disponivel, assunto, modo.modo) : jogo(id);
  if (!j) { location.hash = '#inicio'; return; }
  const SEG = j.segundos || SEGUNDOS;
  const m = materia(j.materia);
  const cor = `var(--${m.id})`;
  const voltar = `#materia/${m.id}`;
  const recorde = () => app.estado.recordes?.[id] || 0;
  let relogio = null;
  let saiu = false;
  // Sai da tela (troca de endereço) → para o relógio e a pausa depois da resposta (senão a pergunta
  // antiga aparece na tela do jogo seguinte).
  window.addEventListener('hashchange', () => { saiu = true; clearInterval(relogio); }, { once: true });

  const inicio = () => {
    app.tela.innerHTML = `${cabecalho(`${j.icone} ${j.titulo}`, voltar, cor)}
      <section class="jogo" style="--cor:${cor}">
        ${clauFala(`Você tem <strong>${SEG} segundos</strong>! Acerte o máximo que conseguir. ⏱️<br>Seu recorde: <strong>${recorde()}</strong>`, 'feliz')}
        <button class="btn grande" type="button" data-comecar>▶️ Começar</button></section>`;
    app.tela.querySelector('[data-comecar]').addEventListener('click', partida);
  };

  const partida = () => {
    const s = criarSorteio(Date.now());
    const fimEm = Date.now() + SEG * 1000;
    let pontos = 0;
    let erros = 0;
    let travado = false;
    app.tela.innerHTML = `${cabecalho(`${j.icone} ${j.titulo}`, voltar, cor)}
      <section class="jogo" style="--cor:${cor}">
        <div class="placar"><span class="tempo">⏱️ ${SEG}s</span><span>✅ <b class="pontos">0</b></span></div>
        <div class="jogo-pergunta${j.longo ? ' longa' : ''}" aria-live="polite"></div><div class="jogo-opcoes"></div>
        <p class="jogo-retorno" aria-live="polite"></p></section>`;
    const el = (sel) => app.tela.querySelector(sel);
    const proximo = () => {
      const item = j.gerar(s);
      el('.jogo-pergunta').innerHTML = item.pergunta;
      const opcoes = j.id === 'contas' ? embaralhar(item.opcoes) : item.opcoes;
      el('.jogo-opcoes').innerHTML = opcoes.map((o, i) => `<button class="opcao" type="button" data-i="${i}">${md(o)}</button>`).join('');
      el('.jogo-opcoes').querySelectorAll('button').forEach((b) => b.addEventListener('click', () => {
        if (travado) return;
        const certo = opcoes[Number(b.dataset.i)] === item.certa;
        if (item.q) registrarResposta(app.estado, item.q, item.aid, certo, hoje());
        b.classList.add(certo ? 'certa' : 'errada');
        if (certo) { pontos++; somAcerto(); el('.jogo-retorno').textContent = ''; } else {
          erros++; somErro(); el('.jogo-retorno').innerHTML = `✖ ${item.q ? `Era: <b>${md(item.certa)}</b>. ` : ''}${md(item.explica)}`;
        }
        el('.pontos').textContent = pontos;
        travado = true;
        setTimeout(() => { travado = false; if (!saiu && Date.now() < fimEm) proximo(); }, certo ? 250 : (j.pausaErro || 1400));
      }));
    };
    proximo();
    relogio = setInterval(() => {
      const falta = Math.max(0, Math.ceil((fimEm - Date.now()) / 1000));
      const t = el('.tempo');
      if (!t) { clearInterval(relogio); return; }
      t.textContent = `⏱️ ${falta}s`;
      if (falta <= 0) { clearInterval(relogio); fim(pontos, erros); }
    }, 250);
  };

  const fim = (pontos, erros) => {
    const bateu = registrarRecorde(app.estado, id, pontos) && pontos > 0;
    marcarMissao(app.estado, hoje(), 'jogo');
    app.salvar();
    app.conferirMedalhas();
    if (bateu) festejar();
    app.tela.innerHTML = `${cabecalho(`${j.icone} ${j.titulo}`, voltar, cor)}
      <section class="resultado" style="--cor:${cor}">
        ${clauFala(bateu ? '<strong>Recorde novo!</strong> 🏆' : '<strong>Tempo esgotado!</strong> Bora tentar bater o recorde?', bateu ? 'surpresa' : 'feliz', 110)}
        <p class="nota-grande">${pontos} ${pontos === 1 ? 'acerto' : 'acertos'}</p>
        <p class="centro">${erros} ${erros === 1 ? 'erro' : 'erros'} · recorde: <strong>${recorde()}</strong></p>
        <div class="acoes-final"><button class="btn grande" type="button" data-de-novo>🔄 Jogar de novo</button>
        <a class="btn sec" href="${voltar}">← ${esc(m.nome)}</a></div></section>`;
    app.tela.querySelector('[data-de-novo]').addEventListener('click', partida);
  };
  inicio();
}
