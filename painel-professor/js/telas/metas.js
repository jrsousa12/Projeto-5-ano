// Metas por habilidade no relatório da aluna: o que está fraco e quais assuntos reforçar.
import { esc } from '../../../app-aluna/js/util/html.js';
import { META, JANELA, NIVEIS } from '../../../app-aluna/js/motor/metas.js';
import { assuntosDaHabilidade } from '../conteudo.js';

const pct = (x) => `${Math.round(x * 100)}%`;

export function metasHtml(lista) {
  if (!lista.length) return '';
  const cont = (n) => lista.filter((h) => h.meta.nivel === n).length;
  const resumo = Object.entries(NIVEIS).map(([n, v]) => `${v.icone} ${cont(n)} ${v.nome.toLowerCase()}`).join(' · ');
  const fracas = lista.filter((h) => h.meta.nivel !== 'dominada').slice(0, 6);
  const reforco = fracas.map((h) => {
    const as = assuntosDaHabilidade(h.cod);
    return `<li>${h.meta.icone} <b>${h.cod}</b> (${pct(h.meta.taxa)} nas últimas ${h.meta.n})${as.length
      ? `<br><small>Reforçar: ${as.map((a) => `${a.icone} ${esc(a.titulo)}`).join(', ')}</small>` : ''}</li>`;
  }).join('');
  return `<p class="nota">🎯 Meta: ${pct(META)} de acertos nas últimas ${JANELA} questões de cada habilidade. ${resumo}.</p>
    ${reforco ? `<h3>O que reforçar</h3><ul class="lista-simples">${reforco}</ul>` : '<p class="nota">Todas as habilidades praticadas estão dominadas! 👏</p>'}`;
}
