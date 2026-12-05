// Lista de assuntos de uma matéria, com estrelas e situação de cada um.
import { esc } from '../util/html.js';
import { dataBonita } from '../util/datas.js';
import { materia, disponivel, emRevisao, listaAtividades } from '../conteudo.js';
import { atividadesDaMateria } from '../motor/casa.js';
import { assuntosDaProva } from '../grupos.js';
import { cabecalho, estrelas, construindo } from '../comum.js';
import { TREINOS, assuntosSorteados } from '../motor/sorteio.js';
import { jogosDaMateria } from '../motor/jogos.js';
import { extrasDaMateria, destaquesMateria } from '../extras-materia.js';

// Jogos e cartões da matéria (só com assuntos liberados).
function jogosHtml(m) {
  if (!m.assuntos.some((a) => disponivel(a.id))) return '';
  const rapidos = jogosDaMateria(m.id, disponivel).map((j) => `<a class="btn jogo-btn" href="#jogo/${j.id}">${j.icone} ${esc(j.titulo)}</a>`);
  const animais = m.id === 'ciencias' && ['ci-vertebrados', 'ci-invertebrados'].some(disponivel) ? ['<a class="btn jogo-btn" href="#memoria/animais">🧩 Memória dos animais</a>'] : [];
  return `<h2 class="titulo-secao">🎮 Jogos e cartões</h2><div class="grade-jogos">
    <a class="btn jogo-btn desafio-btn" href="#jogo/desafio-${m.id}">🏁 Desafio contra o relógio</a>
    <a class="btn jogo-btn mitos-btn" href="#jogo/mitos-${m.id}">🤔 Mitos ou verdades?</a>
    ${atividadesDaMateria(listaAtividades(), m.id, disponivel).length ? `<a class="btn jogo-btn casa-btn" href="#casa/${m.id}">🏠 Atividades em casa</a>` : ''}
    <a class="btn jogo-btn" href="#cartoes/${m.id}">🃏 Cartões de revisão</a>
    <a class="btn jogo-btn" href="#memoria/${m.id}">🧩 Jogo da Memória</a>${[...extrasDaMateria(m.id), ...animais, ...rapidos].join('')}</div>`;
}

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
  const secao = (titulo, lista, inicio = 0) => (lista.length
    ? `<h2 class="titulo-secao">${titulo}</h2><div class="lista-assuntos">${lista.map((a, n) => item(a, n + inicio)).join('')}</div>` : '');

  app.tela.innerHTML = `${cabecalho(`${m.icone} ${m.nome}`, '#inicio', cor)}
    <section class="materia-tela" style="--cor:${cor}">
    ${m.prova ? `<p class="prova">📅 Prova: <strong>${dataBonita(m.prova)}</strong></p>` : ''}
    ${destaquesMateria(m, app.estado)}
    ${TREINOS[m.id] && assuntosSorteados(m.id).some(disponivel) ? `<a class="btn grande treino" href="${TREINOS[m.id].rota}">${TREINOS[m.id].titulo}
      <small>${TREINOS[m.id].chamada}</small></a>` : ''}
    ${assuntosDaProva(m.id).length ? `<div class="acoes-prova">
      <a class="btn grande simulado-btn" href="#simulado/${m.id}">📝 Simulado<small>Como na prova, correção no fim</small></a>
      <a class="btn grande relampago-btn" href="#relampago/${m.id}">⚡ Relâmpago<small>Revisão rápida da véspera</small></a>
      <a class="btn grande chefao-btn" href="#chefao/${m.id}">⚔️ Desafio da Clau<small>Vença o chefão: acerte 12 de 15</small></a></div>` : ''}
    ${jogosHtml(m)}
    ${m.assuntos.length ? secao('Assuntos da prova', daProva) + secao('📚 Para saber mais', extras, daProva.length) : construindo('esta matéria')}
    </section>`;
}
