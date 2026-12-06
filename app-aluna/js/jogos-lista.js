// Botões de jogos e cartões de uma matéria (usado na tela da matéria e na aba Jogos).
import { esc } from './util/html.js';
import { disponivel, listaAtividades } from './conteudo.js';
import { atividadesDaMateria } from './motor/casa.js';
import { jogosDaMateria } from './motor/jogos.js';
import { extrasDaMateria } from './extras-materia.js';

// Jogos e cartões da matéria (só com assuntos liberados).
export function jogosHtml(m) {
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
