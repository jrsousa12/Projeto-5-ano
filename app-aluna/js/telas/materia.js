// Lista de assuntos de uma matéria, com estrelas e situação de cada um.
import { esc } from '../util/html.js';
import { dataBonita } from '../util/datas.js';
import { materia, disponivel, emRevisao } from '../conteudo.js';
import { assuntosDaProva } from '../grupos.js';
import { cabecalho, estrelas, construindo } from '../comum.js';
import { TREINOS, assuntosSorteados } from '../motor/sorteio.js';
import { destaquesMateria } from '../extras-materia.js';
import { jogosHtml } from '../jogos-lista.js';

export function telaMateria(app, id) {
  const m = materia(id);
  if (!m) { location.hash = '#inicio'; return; }
  const cor = `var(--${m.id})`;
  const item = (a, n) => {
    const ok = disponivel(a.id);
    const est = app.estado.assuntos[a.id]?.estrelas || 0;
    const selo = !ok ? '<span class="selo">🛠️ em construção</span>' : emRevisao(a.id) ? '<span class="selo previa">🔎 prévia</span>' : estrelas(est);
    const tag = ok ? 'a' : 'div';
    return `<${tag} class="assunto ${ok ? '' : 'bloqueado'}" ${ok ? `href="#assunto/${a.id}"` : ''}>
      <span class="num">${n + 1}</span><span class="txt"><strong>${esc(a.titulo)}</strong>
      <small>${a.habilidades.join(' · ')}</small></span>${selo}</${tag}>`;
  };
  const daProva = m.assuntos.filter((a) => a.prova !== false);
  const extras = m.assuntos.filter((a) => a.prova === false);
  const estrelasDe = (a) => app.estado.assuntos[a.id]?.estrelas || 0;
  const dominado = (a) => disponivel(a.id) && estrelasDe(a) >= 3;
  const secao = (titulo, lista, inicio = 0) => (lista.length
    ? `<h2 class="titulo-secao">${titulo}</h2><div class="lista-assuntos">${lista.map((a, n) => item(a, n + inicio)).join('')}</div>` : '');
  // Para estudar primeiro; os dominados (3 estrelas) vão para uma seção própria; em construção por último.
  const paraEstudar = daProva.filter((a) => !dominado(a) && disponivel(a.id));
  const prontos = daProva.filter(dominado);
  const faltando = daProva.filter((a) => !disponivel(a.id));
  const assuntosHtml = secao('Assuntos da prova', [...paraEstudar, ...faltando])
    + secao('⭐ Já dominados', prontos, paraEstudar.length + faltando.length) + secao('📚 Para saber mais', extras, daProva.length);

  app.tela.innerHTML = `${cabecalho(`${m.icone} ${m.nome}`, '#inicio', cor)}
    <section class="materia-tela" style="--cor:${cor}">
    ${m.prova ? `<p class="prova">📅 Prova: <strong>${dataBonita(m.prova)}</strong></p>` : m.provaAdiada ? '<p class="prova">📅 Prova: <strong>data a confirmar</strong></p>' : ''}
    ${destaquesMateria(m, app.estado)}
    ${TREINOS[m.id] && assuntosSorteados(m.id).some(disponivel) ? `<a class="btn grande treino" href="${TREINOS[m.id].rota}">${TREINOS[m.id].titulo}
      <small>${TREINOS[m.id].chamada}</small></a>` : ''}
    ${assuntosDaProva(m.id).length ? `<div class="acoes-prova">
      <a class="btn grande simulado-btn" href="#simulado/${m.id}">📝 Simulado<small>Como na prova, correção no fim</small></a>
      <a class="btn grande relampago-btn" href="#relampago/${m.id}">⚡ Relâmpago<small>Revisão rápida da véspera</small></a>
      <a class="btn grande chefao-btn" href="#chefao/${m.id}">⚔️ Desafio da Clau<small>Vença o chefão: acerte 12 de 15</small></a></div>` : ''}
    ${jogosHtml(m)}
    ${m.assuntos.length ? assuntosHtml : construindo('esta matéria')}
    </section>`;
}
