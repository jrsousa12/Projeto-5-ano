// Jogo rápido (#jogo/<id>): 60 segundos para acertar o máximo. Erro mostra a certa por um instante.
// Recorde em estado.recordes; no fim, marca o passo "jogo" da missão do dia.
import { esc } from '../util/html.js';
import { hoje } from '../util/datas.js';
import { clauFala } from '../clau.js';
import { materia } from '../conteudo.js';
import { cabecalho } from '../comum.js';
import { jogo, SEGUNDOS, registrarRecorde } from '../motor/jogos.js';
import { criarSorteio } from '../motor/sorteio.js';
import { marcarMissao } from '../motor/missao.js';
import { somAcerto, somErro, somFesta } from '../sons.js';
import { embaralhar } from '../util/sorteio.js';

export function telaJogo(app, id) {
  const j = jogo(id);
  if (!j) { location.hash = '#inicio'; return; }
  const m = materia(j.materia);
  const cor = `var(--${m.id})`;
  const voltar = `#materia/${m.id}`;
  const recorde = () => app.estado.recordes?.[id] || 0;
  let relogio = null;
  // Sai da tela (troca de endereço) → para o relógio.
  window.addEventListener('hashchange', () => clearInterval(relogio), { once: true });

  const inicio = () => {
    app.tela.innerHTML = `${cabecalho(`${j.icone} ${j.titulo}`, voltar, cor)}
      <section class="jogo" style="--cor:${cor}">
        ${clauFala(`Você tem <strong>${SEGUNDOS} segundos</strong>! Acerte o máximo que conseguir. ⏱️<br>Seu recorde: <strong>${recorde()}</strong>`, 'feliz')}
        <button class="btn grande" type="button" data-comecar>▶️ Começar</button></section>`;
    app.tela.querySelector('[data-comecar]').addEventListener('click', partida);
  };

  const partida = () => {
    const s = criarSorteio(Date.now());
    const fimEm = Date.now() + SEGUNDOS * 1000;
    let pontos = 0;
    let erros = 0;
    let travado = false;
    app.tela.innerHTML = `${cabecalho(`${j.icone} ${j.titulo}`, voltar, cor)}
      <section class="jogo" style="--cor:${cor}">
        <div class="placar"><span class="tempo">⏱️ ${SEGUNDOS}s</span><span>✅ <b class="pontos">0</b></span></div>
        <div class="jogo-pergunta" aria-live="polite"></div><div class="jogo-opcoes"></div>
        <p class="jogo-retorno" aria-live="polite"></p></section>`;
    const el = (sel) => app.tela.querySelector(sel);
    const proximo = () => {
      const item = j.gerar(s);
      el('.jogo-pergunta').innerHTML = item.pergunta;
      const opcoes = j.id === 'contas' ? embaralhar(item.opcoes) : item.opcoes;
      el('.jogo-opcoes').innerHTML = opcoes.map((o) => `<button class="opcao" type="button">${esc(o)}</button>`).join('');
      el('.jogo-opcoes').querySelectorAll('button').forEach((b) => b.addEventListener('click', () => {
        if (travado) return;
        const certo = b.textContent === item.certa;
        b.classList.add(certo ? 'certa' : 'errada');
        if (certo) { pontos++; somAcerto(); el('.jogo-retorno').textContent = ''; } else {
          erros++; somErro(); el('.jogo-retorno').textContent = `✖ ${item.explica}`;
        }
        el('.pontos').textContent = pontos;
        travado = true;
        setTimeout(() => { travado = false; if (Date.now() < fimEm) proximo(); }, certo ? 250 : 1400);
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
    if (bateu) somFesta();
    app.tela.innerHTML = `${cabecalho(`${j.icone} ${j.titulo}`, voltar, cor)}
      <section class="resultado" style="--cor:${cor}">
        ${clauFala(bateu ? '<strong>Recorde novo!</strong> 🏆' : '<strong>Tempo esgotado!</strong> Bora tentar bater o recorde?', bateu ? 'festa' : 'feliz', 110)}
        <p class="nota-grande">${pontos} ${pontos === 1 ? 'acerto' : 'acertos'}</p>
        <p class="centro">${erros} ${erros === 1 ? 'erro' : 'erros'} · recorde: <strong>${recorde()}</strong></p>
        <div class="acoes-final"><button class="btn grande" type="button" data-de-novo>🔄 Jogar de novo</button>
        <a class="btn sec" href="${voltar}">← ${esc(m.nome)}</a></div></section>`;
    app.tela.querySelector('[data-de-novo]').addEventListener('click', partida);
  };
  inicio();
}
