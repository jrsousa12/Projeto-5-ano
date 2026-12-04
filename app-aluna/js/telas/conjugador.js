// Conjugador da Clau (#conjugador): escolhe verbo e tempo e vê a tabela com a terminação colorida.
import { esc } from '../util/html.js';
import { clauFala } from '../clau.js';
import { materia } from '../conteudo.js';
import { cabecalho } from '../comum.js';
import { VERBOS_CONJUGADOR, TEMPOS, tabelaConjugacao, grupoDoVerbo, ehIrregular } from '../motor/conjugar-tabela.js';
import { botaoOuvir } from '../voz.js';

const opcoes = (lista, atual) => lista.map(([v, t]) => `<option value="${esc(v)}" ${v === atual ? 'selected' : ''}>${esc(t)}</option>`).join('');

export function telaConjugador(app) {
  const cor = `var(--${materia('portugues').id})`;
  let verbo = 'cantar';
  let tempo = 'ind-pres';

  app.tela.innerHTML = `${cabecalho('🔤 Conjugador da Clau', '#materia/portugues', cor)}
    <section class="conjugador" style="--cor:${cor}">
      ${clauFala('Escolha um <strong>verbo</strong> e um <strong>tempo</strong>. A parte <span class="fim-verbo">colorida</span> é a terminação: é ela que muda!', 'lendo', 64)}
      <div class="escolhas-verbo">
        <label>Verbo <select id="verbo">${opcoes(VERBOS_CONJUGADOR.map((v) => [v, v]), verbo)}</select></label>
        <label>Tempo e modo <select id="tempo">${opcoes(Object.entries(TEMPOS), tempo)}</select></label>
      </div>
      <div class="tabela-verbo" aria-live="polite"></div></section>`;

  const desenhar = () => {
    const linhas = tabelaConjugacao(verbo, tempo);
    const irregular = ehIrregular(verbo);
    app.tela.querySelector('.tabela-verbo').innerHTML = `<p class="grupo-verbo"><strong>${esc(verbo)}</strong> · ${grupoDoVerbo(verbo)} · <em>${TEMPOS[tempo]}</em></p>
      <table><tbody>${linhas.map((l) => `<tr><th>${esc(l.pronome)}</th><td>${l.radical ? `<span class="radical">${esc(l.radical)}</span>` : ''}<span class="${irregular ? 'irregular' : 'fim-verbo'}">${esc(l.fim)}</span></td></tr>`).join('')}</tbody></table>
      ${irregular ? '<p class="nota">⚠️ Verbo <strong>irregular</strong>: o radical também muda, por isso a palavra inteira está marcada. Vale decorar!</p>'
    : '<p class="nota">💡 O <strong>radical</strong> (parte cinza) não muda; só a terminação colorida muda com a pessoa e o tempo.</p>'}
      ${botaoOuvir(linhas.map((l) => `${l.pronome} ${l.forma}`).join(', '))}`;
  };
  app.tela.querySelector('#verbo').addEventListener('change', (ev) => { verbo = ev.target.value; desenhar(); });
  app.tela.querySelector('#tempo').addEventListener('change', (ev) => { tempo = ev.target.value; desenhar(); });
  desenhar();
}
