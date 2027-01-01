// Mandar tarefa: escolher assuntos, estrelas pedidas e recado → link para a aluna (app-aluna/#t=...).
// Abaixo, as tarefas já enviadas e a situação de cada aluna (pelo último relatório dela).
import { esc } from '../../../app-aluna/js/util/html.js';
import { hoje, dataBonita } from '../../../app-aluna/js/util/datas.js';
import { situacaoTarefa } from '../../../app-aluna/js/motor/tarefas.js';
import { listaMaterias, pronto, tituloAssunto } from '../conteudo.js';
import { guardarTarefa, ultimo } from '../armazem.js';
import { linkParaAluna, copiar, mostrarLink } from '../link-pronto.js';

function escolhas() {
  return listaMaterias().filter((m) => m.assuntos.some((a) => pronto(a.id))).map((m) => `<fieldset class="escolha-materia">
    <legend>${m.icone} ${esc(m.nome)}${m.prova ? ` <small>(prova ${dataBonita(m.prova)})</small>` : ''}</legend>
    ${m.assuntos.filter((a) => pronto(a.id)).map((a) => `<label class="chave"><input type="checkbox" name="a" value="${a.id}"> ${esc(a.titulo)}</label>`).join('')}
  </fieldset>`).join('');
}

function enviadas(painel) {
  const alunas = Object.values(painel.dados.alunas);
  return painel.dados.tarefas.map((t) => `<article class="tarefa-enviada">
    <p><b>📌 ${dataBonita(t.d)}</b> ${t.p ? `· até ${dataBonita(t.p)} ` : ''}· meta ${'★'.repeat(t.e)} · ${t.a.map((id) => esc(tituloAssunto(id))).join(', ')}</p>
    ${t.m ? `<p class="nota">“${esc(t.m)}”</p>` : ''}
    <ul class="lista-simples">${alunas.map((al) => {
    const r = ultimo(al);
    if (!(r.t || []).includes(t.id)) return `<li>${esc(al.nome)}: <i>sem notícia ainda</i></li>`;
    const s = situacaoTarefa(t, (aid) => r.a[aid]?.[2] || 0);
    return `<li>${esc(al.nome)}: ${s.feitos} de ${s.total} ${s.completa ? '✅' : ''} <small>(relatório de ${dataBonita(r.d)})</small></li>`;
  }).join('') || '<li><i>Nenhuma aluna mandou relatório ainda.</i></li>'}</ul>
    <button class="btn sec mini-sec" type="button" data-copiar="${t.id}">📋 Copiar o link de novo</button></article>`).join('');
}

export function telaTarefa(painel) {
  painel.tela.innerHTML = `<header class="topo"><a class="voltar" href="#inicio" aria-label="Voltar">←</a><h1>📌 Mandar tarefa</h1></header>
    <form class="form-tarefa">
      <p class="nota">Marque os assuntos. A aluna recebe um link; o assunto fica feito quando ela tiver as estrelas pedidas.</p>
      ${escolhas()}
      <label>Estrelas pedidas em cada assunto
        <select name="e"><option value="1">★ (50% de acertos)</option><option value="2" selected>★★ (70%)</option><option value="3">★★★ (90%)</option></select></label>
      <label>Entregar até (opcional)<input type="date" name="p" min="${hoje()}"></label>
      <label>Recado (opcional)<textarea name="m" maxlength="200" rows="2" placeholder="Ex.: Estude para a prova de sexta!"></textarea></label>
      <p class="aviso" role="alert"></p>
      <button class="btn grande" type="submit">Criar link da tarefa</button>
    </form>
    <div id="pronto"></div>
    <h2 class="titulo-secao">Tarefas enviadas</h2>
    ${enviadas(painel) || '<p class="nota">Nenhuma ainda.</p>'}`;

  const t = painel.tela;
  t.querySelector('form').addEventListener('submit', (ev) => {
    ev.preventDefault();
    const f = new FormData(ev.target);
    const a = f.getAll('a');
    if (!a.length) { t.querySelector('.aviso').textContent = 'Marque pelo menos um assunto.'; return; }
    const tarefa = { id: Date.now().toString(36), d: hoje(), m: String(f.get('m') || '').trim(), a, e: Number(f.get('e')) };
    if (f.get('p')) tarefa.p = f.get('p');
    guardarTarefa(painel.dados, tarefa);
    painel.gravar();
    mostrarLink(t.querySelector('#pronto'), {
      titulo: '✅ Tarefa criada!', rotulo: 'Link da tarefa', texto: `🦉 Tarefa do Bora Estudar!: ${tarefa.m || 'estude estes assuntos!'}`,
      link: linkParaAluna('t', tarefa),
    });
  });
  t.querySelectorAll('[data-copiar]').forEach((b) => b.addEventListener('click', () => {
    copiar(linkParaAluna('t', painel.dados.tarefas.find((x) => x.id === b.dataset.copiar)));
  }));
}
