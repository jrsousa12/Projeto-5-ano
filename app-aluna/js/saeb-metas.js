// Lista das metas por descritor do Saeb (perfil da aluna e painel).
import { descritor } from './motor/saeb.js';
import { situacaoHabilidade } from './motor/metas.js';
import { barra } from './comum.js';
import { esc } from './util/html.js';

const MATERIAS = [['LP', '📝 Português'], ['MA', '➗ Matemática']];

// dados: [[cod, acertos, erros, recentes]] → só descritores conhecidos, do mais fraco ao mais forte.
export function situacoes(dados) {
  return dados.filter(([cod]) => descritor(cod))
    .map(([cod, a, e, rec]) => ({ ...descritor(cod), total: a + e, meta: situacaoHabilidade(a, e, rec) }))
    .sort((x, y) => x.meta.taxa - y.meta.taxa);
}

export const doEstado = (estado) =>
  situacoes(Object.entries(estado.descritores || {}).map(([cod, x]) => [cod, x.acertos, x.erros, x.recentes]));

export const doRelatorio = (r) =>
  situacoes(Object.entries(r.q || {}).map(([cod, [a, e, rec]]) => [cod, a, e, rec]));

// extra(item) devolve um HTML a mais para cada descritor (frase da Clau, assuntos a reforçar).
export function listaDescritores(lista, extra = () => '') {
  return MATERIAS.map(([sigla, nome]) => {
    const l = lista.filter((d) => d.cod.startsWith(sigla));
    if (!l.length) return '';
    return `<h3>${nome}</h3><ul class="desempenho">${l.map((d) => `<li><span>${d.meta.icone} <strong>${d.curto}</strong> · ${Math.round(d.meta.taxa * 100)}% nas últimas ${d.meta.n} · ${d.meta.nome}</span>
      ${barra(d.meta.taxa)}<small>${esc(d.texto)}</small>${extra(d)}</li>`).join('')}</ul>`;
  }).join('');
}
