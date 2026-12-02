// Lista de assuntos de uma matéria, com estrelas e situação de cada um.
import { esc } from '../util/html.js';
import { dataBonita } from '../util/datas.js';
import { materia, disponivel, emRevisao } from '../conteudo.js';
import { cabecalho, estrelas, construindo } from '../comum.js';

export function telaMateria(app, id) {
  const m = materia(id);
  if (!m) { location.hash = '#inicio'; return; }
  const cor = `var(--${m.id})`;
  const lista = m.assuntos.map((a, n) => {
    const ok = disponivel(a.id);
    const est = app.estado.assuntos[a.id]?.estrelas || 0;
    const selo = !ok ? '<span class="selo">🛠️ em construção</span>' : emRevisao(a.id) ? '<span class="selo previa">🔎 prévia</span>' : estrelas(est);
    const tag = ok ? 'a' : 'div';
    return `<${tag} class="assunto ${ok ? '' : 'bloqueado'}" ${ok ? `href="#assunto/${a.id}"` : ''}>
      <span class="num">${n + 1}</span><span class="txt"><strong>${esc(a.titulo)}</strong>
      <small>${a.habilidades.join(' · ')}</small></span>${selo}</${tag}>`;
  }).join('');

  app.tela.innerHTML = `${cabecalho(`${m.icone} ${m.nome}`, '#inicio', cor)}
    <section class="materia-tela" style="--cor:${cor}">
    ${m.prova ? `<p class="prova">📅 Prova: <strong>${dataBonita(m.prova)}</strong></p>` : ''}
    ${m.assuntos.length ? `<h2 class="titulo-secao">Assuntos da prova</h2><div class="lista-assuntos">${lista}</div>` : construindo('esta matéria')}
    </section>`;
}
