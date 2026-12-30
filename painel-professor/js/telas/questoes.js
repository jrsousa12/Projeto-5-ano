// Editar questões (#questoes, #questoes/<assunto>): esconder questões do arquivo, criar questões novas
// (do zero ou usando outra como modelo) e mandar tudo às alunas por um link (app-aluna/#e=...).
// Os ajustes ficam em painel.dados.ajustes { id, d, o: [escondidas], q: [criadas], mudou }.
import { esc, md } from '../../../app-aluna/js/util/html.js';
import { hoje, dataBonita } from '../../../app-aluna/js/util/datas.js';
import { codificar } from '../../../app-aluna/js/util/link.js';
import { respostaCerta } from '../../../app-aluna/js/questoes/corrigir.js';
import { novoIdQuestao } from '../../../app-aluna/js/motor/ajustes-professor.js';
import { toast } from '../../../app-aluna/js/comum.js';
import { listaMaterias, pronto, assuntoOriginal, infoAssunto, definirAjustes } from '../conteudo.js';
import { apoioHtml } from '../../../app-aluna/js/questoes/montar.js';
import { formQuestaoHtml, ligarForm, lerForm, modeloDe } from './questao-form.js';

const vazio = () => ({ id: '', d: '', o: [], q: [], mudou: false });
const topo = (titulo, volta) => `<header class="topo"><a class="voltar" href="${volta}" aria-label="Voltar">←</a><h1>${titulo}</h1></header>`;

function linkAjustes(aj) {
  const url = new URL('../app-aluna/', location.href);
  url.hash = `e=${codificar({ id: aj.id, d: aj.d, o: aj.o, q: aj.q.map(({ prof, ...q }) => q) })}`;
  return url.href;
}

function guardar(painel, aj) {
  aj.mudou = true;
  painel.dados.ajustes = aj;
  painel.gravar();
  definirAjustes(aj);
}

// Caixa do link: sempre gera um link novo (id novo) com os ajustes atuais.
function caixaEnviar(painel) {
  const aj = painel.dados.ajustes;
  if (!aj || (!aj.o.length && !aj.q.length && !aj.id)) return '';
  return `<div class="link-pronto envio-questoes">
    <p>${aj.mudou ? '⚠️ <b>Há mudanças que as alunas ainda não receberam.</b>' : `✅ Último envio: ${dataBonita(aj.d)}.`}
      ${aj.o.length} escondida(s) · ${aj.q.length} criada(s).</p>
    <button class="btn grande" type="button" id="enviar-questoes">📤 Criar link para as alunas</button><div id="link-questoes"></div></div>`;
}

function ligarEnviar(painel) {
  painel.tela.querySelector('#enviar-questoes')?.addEventListener('click', () => {
    const aj = { ...painel.dados.ajustes, id: Date.now().toString(36), d: hoje(), mudou: false };
    painel.dados.ajustes = aj;
    painel.gravar();
    const link = linkAjustes(aj);
    painel.tela.querySelector('#link-questoes').innerHTML = `<p><b>Mande este link para as alunas.</b> Ao abrir, o app delas fica com as suas questões.</p>
      <input readonly value="${esc(link)}" aria-label="Link das questões">
      <a class="btn grande" href="https://wa.me/?text=${encodeURIComponent(`🦉 A Clau tem questões novas do professor! Abra:\n${link}`)}" target="_blank" rel="noopener">💬 Mandar pelo WhatsApp</a>
      <button class="btn sec" type="button" id="copiar-questoes">📋 Copiar o link</button>`;
    painel.tela.querySelector('#copiar-questoes').addEventListener('click', async () => {
      try { await navigator.clipboard.writeText(link); toast('Link copiado! 📋'); } catch { prompt('Copie o link:', link); }
    });
  });
}

function escolher(painel) {
  const aj = painel.dados.ajustes || vazio();
  const conta = (aid) => {
    const o = aj.o.filter((id) => new RegExp(`^${aid}-[qp]\\d+$`).test(id)).length;
    const c = aj.q.filter((q) => q.assunto === aid).length;
    return o || c ? `<small> · ${o ? `🙈 ${o}` : ''} ${c ? `✏️ ${c}` : ''}</small>` : '';
  };
  painel.tela.innerHTML = `${topo('🛠️ Editar questões', '#inicio')}
    <p class="nota">Escolha o assunto para <b>esconder</b> questões ou <b>criar</b> as suas. Depois, crie o link e mande às alunas.</p>
    ${caixaEnviar(painel)}
    ${listaMaterias().filter((m) => m.assuntos.some((a) => pronto(a.id))).map((m) => `<h2 class="titulo-secao">${m.icone} ${esc(m.nome)}</h2>
      <div class="lista-links">${m.assuntos.filter((a) => pronto(a.id)).map((a) => `<a class="cartao" href="#questoes/${a.id}">${esc(a.titulo)}${conta(a.id)}</a>`).join('')}</div>`).join('')}`;
  ligarEnviar(painel);
}

const resumoQuestao = (q) => `${apoioHtml(q)}${q.tipo === 'vf' ? md(q.afirmacao) : md(q.enunciado)}<br><small>✅ ${md(respostaCerta(q))} · nível ${q.nivel} · ${esc(q.habilidade || '')}</small>`;

export async function telaQuestoes(painel, aid) {
  if (!aid || !pronto(aid)) { escolher(painel); return; }
  const a = await assuntoOriginal(aid);
  const { m } = infoAssunto(aid);
  let editando = null; // questão no formulário: { id } (nova) ou a criada sendo editada

  const desenhar = () => {
    const aj = painel.dados.ajustes || vazio();
    const ocultas = new Set(aj.o);
    const minhas = aj.q.filter((q) => q.assunto === aid);
    const visiveis = a.questoes.filter((q) => !ocultas.has(q.id)).length + minhas.filter((q) => !ocultas.has(q.id)).length;
    const item = (q, minha) => `<li class="${ocultas.has(q.id) ? 'escondida' : ''}">${resumoQuestao(q)}
      <div class="acoes-linha">
        <button class="btn sec mini-sec" type="button" data-ocultar="${q.id}">${ocultas.has(q.id) ? '👁️ Mostrar' : '🙈 Esconder'}</button>
        ${minha ? `<button class="btn sec mini-sec" type="button" data-editar="${q.id}">✏️ Editar</button>
          <button class="btn sec mini-sec" type="button" data-apagar="${q.id}">🗑️ Apagar</button>`
    : modeloDe(q) ? `<button class="btn sec mini-sec" type="button" data-modelo="${q.id}">📋 Usar como modelo</button>` : ''}</div></li>`;
    painel.tela.innerHTML = `${topo(`🛠️ ${esc(a.titulo)}`, '#questoes')}
      <p class="nota">${m.icone} ${esc(m.nome)} · <b>${visiveis}</b> questões aparecem para as alunas.</p>
      ${caixaEnviar(painel)}
      <button class="btn grande" type="button" id="nova">➕ Criar questão nova</button>
      <div id="formulario"></div>
      <h2 class="titulo-secao">✏️ Minhas questões (${minhas.length})</h2>
      ${minhas.length ? `<ol class="lista-questoes">${minhas.map((q) => item(q, true)).join('')}</ol>` : '<p class="nota">Nenhuma ainda.</p>'}
      <h2 class="titulo-secao">📚 Questões do app (${a.questoes.length})</h2>
      <ol class="lista-questoes">${a.questoes.map((q) => item(q, false)).join('')}</ol>`;
    ligar();
  };

  const abrirForm = (q) => {
    editando = q;
    const caixa = painel.tela.querySelector('#formulario');
    caixa.innerHTML = `<h2 class="titulo-secao">${q.assunto ? '✏️ Editar questão' : '➕ Questão nova'}</h2>${formQuestaoHtml(q, a.habilidades)}`;
    const form = caixa.querySelector('form');
    ligarForm(form);
    form.addEventListener('submit', (ev) => {
      ev.preventDefault();
      const aj = painel.dados.ajustes ? { ...painel.dados.ajustes } : vazio();
      const todos = [...a.questoes.map((x) => x.id), ...aj.q.map((x) => x.id)];
      const id = editando.assunto ? editando.id : novoIdQuestao(aid, todos);
      const r = lerForm(form, { id, assunto: aid });
      if (r.erro) { form.querySelector('.aviso').textContent = r.erro; return; }
      aj.q = editando.assunto ? aj.q.map((x) => (x.id === id ? r.q : x)) : [...aj.q, r.q];
      guardar(painel, aj);
      toast('💾 Questão guardada! Lembre de criar o link para as alunas.');
      desenhar();
    });
    caixa.scrollIntoView({ behavior: 'smooth' });
  };

  const ligar = () => {
    const t = painel.tela;
    ligarEnviar(painel);
    t.querySelector('#nova').addEventListener('click', () => abrirForm({ habilidade: a.habilidades[0], nivel: 1 }));
    t.querySelectorAll('[data-modelo]').forEach((b) => b.addEventListener('click', () => abrirForm(modeloDe(a.questoes.find((q) => q.id === b.dataset.modelo)))));
    t.querySelectorAll('[data-editar]').forEach((b) => b.addEventListener('click', () => abrirForm(painel.dados.ajustes.q.find((q) => q.id === b.dataset.editar))));
    t.querySelectorAll('[data-ocultar]').forEach((b) => b.addEventListener('click', () => {
      const aj = painel.dados.ajustes ? { ...painel.dados.ajustes } : vazio();
      const id = b.dataset.ocultar;
      aj.o = aj.o.includes(id) ? aj.o.filter((x) => x !== id) : [...aj.o, id];
      guardar(painel, aj);
      desenhar();
    }));
    t.querySelectorAll('[data-apagar]').forEach((b) => b.addEventListener('click', () => {
      if (!confirm('Apagar esta questão?')) return;
      const aj = { ...painel.dados.ajustes };
      aj.q = aj.q.filter((x) => x.id !== b.dataset.apagar);
      aj.o = aj.o.filter((x) => x !== b.dataset.apagar);
      guardar(painel, aj);
      desenhar();
    }));
  };
  desenhar();
}
