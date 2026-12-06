// Aba "Jogos": todos os jogos e cartões, por matéria, com a matéria da próxima prova primeiro.
import { esc } from '../util/html.js';
import { hoje } from '../util/datas.js';
import { listaMaterias, proximaProva, disponivel } from '../conteudo.js';
import { jogosHtml } from '../jogos-lista.js';
import { ordemPorProva } from '../util/ordem-provas.js';
import { cabecalho } from '../comum.js';

export function telaJogosGeral(app) {
  const p = proximaProva(hoje());
  const proximas = new Set(p ? p.materias.map((m) => m.id) : []);
  const com = ordemPorProva(listaMaterias(), hoje()).filter((m) => m.assuntos.some((a) => disponivel(a.id)));
  const blocos = com.map((m) => `<section class="jogos-materia" style="--cor:var(--${m.id})">
    <h2 class="titulo-secao">${m.icone} ${esc(m.nome)}${proximas.has(m.id) ? ' <span class="selo">📅 próxima prova</span>' : ''}</h2>
    ${jogosHtml(m).replace(/<h2[^>]*>.*?<\/h2>/, '')}</section>`).join('');
  app.tela.innerHTML = `${cabecalho('🎮 Jogos', '#inicio')}<div class="jogos-geral">
    ${blocos || '<p class="nota">Os jogos aparecem quando houver assuntos liberados.</p>'}</div>`;
}
