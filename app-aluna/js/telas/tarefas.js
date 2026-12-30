// Tarefas do professor: recado, assuntos pedidos (com estrelas) e botão para avisar o professor.
import { esc } from '../util/html.js';
import { dataBonita } from '../util/datas.js';
import { clauFala } from '../clau.js';
import { cabecalho, barra, estrelas } from '../comum.js';
import { listaMaterias } from '../conteudo.js';
import { situacaoTarefa, estrelasDoEstado } from '../motor/tarefas.js';
import { botaoRelatorio, ligarRelatorio } from '../enviar-relatorio.js';

const tituloDe = (id) => {
  for (const m of listaMaterias()) {
    const a = m.assuntos.find((x) => x.id === id);
    if (a) return `${m.icone} ${a.titulo}`;
  }
  return id;
};

function cartaoTarefa(t, estado) {
  const s = situacaoTarefa(t, estrelasDoEstado(estado));
  return `<article class="tarefa ${s.completa ? 'completa' : ''}">
    <h2>📌 Tarefa de ${dataBonita(t.d)} ${s.completa ? '✅' : ''}</h2>
    ${t.m ? `<p class="recado">“${esc(t.m)}”</p>` : ''}
    ${t.p ? `<p class="nota">🗓️ Entregar até <strong>${dataBonita(t.p)}</strong></p>` : ''}
    <p class="nota">Meta: ${'★'.repeat(t.e)} em cada assunto · ${s.feitos} de ${s.total} feitos</p>
    ${barra(s.feitos / s.total)}
    <ul class="lista-tarefa">${s.itens.map((i) => `<li class="${i.feito ? 'feito' : ''}">
      <a href="#assunto/${i.id}">${i.feito ? '✅' : '⬜'} ${esc(tituloDe(i.id))}</a>${estrelas(i.estrelas)}</li>`).join('')}</ul></article>`;
}

export function telaTarefas(app) {
  const lista = Object.values(app.estado.tarefas || {}).sort((a, b) => b.recebida.localeCompare(a.recebida));
  app.tela.innerHTML = `${cabecalho('Tarefas do professor', '#inicio')}
    <section class="tarefas">
      ${lista.length ? clauFala('Faça a lição e pratique cada assunto até ganhar as estrelas pedidas. Depois, avise o professor! 💪', 'feliz')
    : clauFala('Você ainda não recebeu tarefa. Quando o professor mandar um link, ela aparece aqui! 📬', 'pensando')}
      ${lista.map((t) => cartaoTarefa(t, app.estado)).join('')}
      ${lista.length ? botaoRelatorio() : ''}
    </section>`;
  ligarRelatorio(app, app.tela);
}
