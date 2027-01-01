// Perfil: medalhas, desempenho por habilidade, ajustes, instalar e privacidade.
import { escolhaHtml, ligarEscolha, lerEscolha } from '../mascote-escolha.js';
import { mascoteDe } from '../motor/mascote.js';
import { esc } from '../util/html.js';
import { hoje, sequenciaDias } from '../util/datas.js';
import { clau } from '../clau.js';
import { cabecalho, barra, toast } from '../comum.js';
import { MEDALHAS } from '../motor/medalhas.js';
import { trofeusHtml } from '../trofeus-chefao.js';
import { habilidadesFracas } from '../motor/revisao.js';
import { META, JANELA } from '../motor/metas.js';
import { doEstado, listaDescritores } from '../saeb-metas.js';
import { listaMaterias } from '../conteudo.js';
import { podeInstalar, instalar } from '../pwa.js';
import { ligarSons } from '../sons.js';
import { TEMAS } from '../tema.js';
import { backupHtml, ligarBackup } from '../backup-botoes.js';
import { botaoRelatorio, ligarRelatorio } from '../enviar-relatorio.js';
import { visualClauHtml, ligarVisualClau } from '../visual-clau.js';

// Frase encorajadora para cada situação.
function dica(m) {
  if (m.nivel === 'dominada') return '<small>Parabéns! 🦉 Meta batida.</small>';
  if (m.nivel === 'atencao') return '<small>Vamos reforçar? Pratique de novo esse assunto. 💪</small>';
  return `<small>${m.faltam ? `Responda mais ${m.faltam} questão(ões) para ver se já dominou.` : 'Quase lá! Falta pouco para a meta. 🌟'}</small>`;
}

function saeb(e) {
  const l = doEstado(e);
  if (!l.length) return '<p class="nota">Pratique Português ou Matemática para ver suas metas do Saeb aqui.</p>';
  return `<p class="nota">🎯 Meta: ${Math.round(META * 100)}% nas últimas ${JANELA} questões de cada descritor.</p>${listaDescritores(l, (d) => `<br>${dica(d.meta)}`)}`;
}

function desempenho(e) {
  const habs = habilidadesFracas(e);
  if (!habs.length) return '<p class="nota">Faça uma prática para ver seu desempenho aqui.</p>';
  const dominadas = habs.filter((h) => h.meta.nivel === 'dominada').length;
  return `<p class="nota">🎯 Meta: ${Math.round(META * 100)}% de acertos nas últimas ${JANELA} questões de cada habilidade.
    Você já domina <strong>${dominadas}</strong> de ${habs.length}!</p>
    <ul class="desempenho">${habs.map((h) => `<li><span>${h.meta.icone} <strong>${h.cod}</strong> · ${Math.round(h.meta.taxa * 100)}% nas últimas ${h.meta.n} · ${h.meta.nome}</span>
    ${barra(h.meta.taxa)}${dica(h.meta)}</li>`).join('')}</ul>`;
}

function estrelasPorMateria(e) {
  return listaMaterias().filter((m) => m.assuntos.length).map((m) => {
    const tem = m.assuntos.reduce((s, a) => s + (e.assuntos[a.id]?.estrelas || 0), 0);
    return `<li>${m.icone} ${esc(m.nome)}: <strong>${tem}</strong> de ${m.assuntos.length * 3} ★</li>`;
  }).join('');
}

export function telaPerfil(app) {
  const e = app.estado;
  const a = e.ajustes;
  const medalhas = MEDALHAS.map((m) => `<div class="medalha ${e.medalhas[m.id] ? 'ganhou' : ''}">
    <span>${e.medalhas[m.id] ? m.icone : '🔒'}</span><strong>${esc(m.nome)}</strong><small>${esc(m.desc)}</small></div>`).join('');

  app.tela.innerHTML = `${cabecalho('Meu perfil', '#inicio')}
    <section class="perfil">
      <div class="perfil-topo">${clau('feliz', 72)}<div><h2>${esc(e.nome)}</h2>
        <p>🔥 ${sequenciaDias(e.dias, hoje())} dia(s) seguidos · 📒 ${Object.keys(e.caderno).length} no caderno de erros</p></div></div>
      <h2 class="titulo-secao">Estrelas</h2><ul class="lista-simples">${estrelasPorMateria(e)}</ul>
      <h2 class="titulo-secao">Medalhas</h2><div class="grade-medalhas">${medalhas}</div>
      ${trofeusHtml(e)}
      <h2 class="titulo-secao">Meu bichinho</h2>
      <form class="form-nome meu-bicho">${escolhaHtml(mascoteDe(e))}<button class="btn" type="submit">Salvar meu bichinho</button></form>
      ${visualClauHtml(e)}
      <div class="grade-jogos premios-links"><a class="btn jogo-btn" href="#colorir">🎨 Prêmios para colorir</a>
      <a class="btn jogo-btn" href="#jornada">🗺️ Minha jornada</a>
      <a class="btn jogo-btn" href="#album">📔 Álbum dos animais</a></div>
      <h2 class="titulo-secao">Minhas metas do Saeb</h2>
      <p><a class="btn sec" href="#diagnostico">🧭 Meu ponto de partida</a>
      <a class="btn sec" href="#trilha">🛤️ Minha trilha</a></p>${saeb(e)}
      <h2 class="titulo-secao">Habilidades e metas (da mais difícil para a mais fácil)</h2>${desempenho(e)}
      <h2 class="titulo-secao">Professor</h2>
      <p class="nota">O relatório mostra ao professor suas estrelas, acertos e tarefas. <a href="#tarefas">📌 Ver tarefas</a></p>
      ${botaoRelatorio()}
      ${backupHtml()}
      <h2 class="titulo-secao">Ajustes</h2>
      <div class="ajustes">
        <label>Tamanho da letra
          <select id="letra"><option value="1">Normal</option><option value="1.15">Grande</option><option value="1.3">Enorme</option></select></label>
        <label>Tema
          <select id="tema">${TEMAS.map(([v, n]) => `<option value="${v}">${n}</option>`).join('')}</select></label>
        <label class="chave"><input type="checkbox" id="sons" ${a.sons ? 'checked' : ''}> Sons e vibração</label>
        <label class="chave"><input type="checkbox" id="vozAuto" ${a.vozAuto ? 'checked' : ''}> Ler os textos sozinha (voz)</label>
        <label class="chave"><input type="checkbox" id="telaCheia" ${document.fullscreenElement ? 'checked' : ''} ${document.fullscreenEnabled ? '' : 'disabled'}> Tela cheia ${document.fullscreenEnabled ? '(até fechar o app)' : '(este aparelho não permite)'}</label>
        <label class="chave"><input type="checkbox" id="clauMomento" ${a.clauMomento !== false ? 'checked' : ''}> A Clau muda com o horário e a prova</label>
      </div>
      ${podeInstalar() ? '<button class="btn grande" id="instalar" type="button">📲 Instalar o app</button>' : ''}
      <details class="sobre"><summary>📲 Como instalar no celular</summary>
        <p><b>Android:</b> menu ⋮ do Chrome → "Instalar app" ou "Adicionar à tela inicial".</p>
        <p><b>iPhone/iPad:</b> botão Compartilhar do Safari → "Adicionar à Tela de Início".</p></details>
      <details class="sobre"><summary>🔒 Privacidade</summary>
        <p>O app guarda só o seu primeiro nome e o seu progresso, <b>neste aparelho</b>. Nada é enviado sozinho:
        o relatório só vai para o professor quando você toca em "Enviar".
        Se limpar os dados do navegador, o progresso é apagado.</p></details>
    </section>`;

  const t = app.tela;
  ligarRelatorio(app, t);
  ligarBackup(app, t);
  ligarVisualClau(app, t);
  const bichinho = t.querySelector('.meu-bicho');
  ligarEscolha(bichinho);
  bichinho.addEventListener('submit', (ev) => {
    ev.preventDefault();
    e.mascote = lerEscolha(bichinho);
    app.salvar();
    app.aplicarAjustes();
    toast(`Pronto! Agora é com ${esc(e.mascote.nome)}. 🦉`);
    app.rotear();
  });
  t.querySelector('#letra').value = String(a.letra);
  t.querySelector('#letra').addEventListener('change', (ev) => { a.letra = Number(ev.target.value); app.salvar(); app.aplicarAjustes(); });
  t.querySelector('#tema').value = a.tema;
  t.querySelector('#tema').addEventListener('change', (ev) => { a.tema = ev.target.value; app.salvar(); app.aplicarAjustes(); });
  t.querySelector('#sons').addEventListener('change', (ev) => { a.sons = ev.target.checked; ligarSons(a.sons); app.salvar(); });
  t.querySelector('#vozAuto').addEventListener('change', (ev) => { a.vozAuto = ev.target.checked; app.salvar(); });
  t.querySelector('#telaCheia').addEventListener('change', (ev) => {
    const pedido = ev.target.checked ? document.documentElement.requestFullscreen() : document.exitFullscreen();
    pedido.catch(() => { ev.target.checked = Boolean(document.fullscreenElement); });
  });
  // Saiu pelo aparelho (botão voltar, Esc): a opção acompanha.
  document.onfullscreenchange = () => { const c = document.querySelector('#telaCheia'); if (c) c.checked = Boolean(document.fullscreenElement); };
  t.querySelector('#clauMomento').addEventListener('change', (ev) => { a.clauMomento = ev.target.checked; app.salvar(); app.aplicarAjustes(); });
  t.querySelector('#instalar')?.addEventListener('click', async () => {
    if (await instalar()) toast('App instalado! Procure o Bora Estudar na sua tela inicial. 🦉');
  });
}
