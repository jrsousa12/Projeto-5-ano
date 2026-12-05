// Jogo "Quem é este?" (#quemeeste, Ciências): desenho ampliado num pedaço → nome do animal → grupo dele.
// Molde rodada-jogo.js; motor e ficha: motor/quem-e.js e fichas-quem-e.js.
import { esc } from '../util/html.js';
import { disponivel } from '../conteudo.js';
import { jogoPorRodadas } from '../rodada-jogo.js';
import { PRECISA_QUEM_E, montarRodadasQuemE, pontosQuemE, porQueGrupo } from '../motor/quem-e.js';

const bonito = (n) => n.charAt(0).toUpperCase() + n.slice(1);
const botoes = (lista, campo) => lista.map((x) => `<button class="btn opcao-quem" type="button" data-${campo}="${esc(x)}">${esc(bonito(x))}</button>`).join('');

// Marca a escolhida e a certa; trava os botões.
function marcar(caixa, campo, escolhida, certa) {
  caixa.querySelectorAll('button').forEach((b) => {
    b.disabled = true;
    if (b.dataset[campo] === certa) b.classList.add('certa');
    else if (b.dataset[campo] === escolhida) b.classList.add('errada');
  });
}

function desenhar(area, item, responder) {
  area.innerHTML = `<p class="pergunta-jogo">Quem é este? <span class="selo">EF03CI06</span></p>
    <div class="quem-fig zoom"><img src="${item.figura}" alt="Desenho de um animal (pedaço ampliado)" style="transform-origin:${item.foco}" draggable="false"></div>
    <button class="btn sec lupa" type="button">🔍 Ver mais (vale meio ponto)</button>
    <div class="quem-opcoes quem-nomes">${botoes(item.nomes, 'nome')}</div>
    <div class="quem-passo2"></div>`;
  const fig = area.querySelector('.quem-fig');
  const lupa = area.querySelector('.lupa');
  let usouLupa = false;
  const mostrarTudo = () => { fig.classList.remove('zoom'); fig.querySelector('img').alt = 'Desenho do animal inteiro'; lupa.remove(); };
  lupa.addEventListener('click', () => { usouLupa = true; mostrarTudo(); });
  area.querySelector('.quem-nomes').addEventListener('click', (ev) => {
    const nome = ev.target.closest('[data-nome]')?.dataset.nome;
    if (!nome) return;
    marcar(area.querySelector('.quem-nomes'), 'nome', nome, item.nome);
    mostrarTudo();
    const passo2 = area.querySelector('.quem-passo2');
    passo2.innerHTML = `<p class="pergunta-jogo">${nome === item.nome ? 'Isso! ' : ''}Este animal é: <strong>${esc(bonito(item.nome))}</strong>. De qual grupo ele é?</p>
      <div class="quem-opcoes quem-grupos">${botoes(item.grupos, 'grupo')}</div>`;
    passo2.querySelector('.quem-grupos').addEventListener('click', (e2) => {
      const grupo = e2.target.closest('[data-grupo]')?.dataset.grupo;
      if (!grupo) return;
      marcar(passo2.querySelector('.quem-grupos'), 'grupo', grupo, item.grupo);
      const valor = pontosQuemE(item, nome, grupo, usouLupa);
      responder(valor > 0, `<strong>${esc(bonito(item.nome))}</strong> é do grupo <strong>${esc(item.grupo)}</strong>: ${esc(porQueGrupo(item.grupo))}.${valor === 0.5 ? ' Com a lupa, valeu meio ponto 🔍' : ''}`, valor);
    });
    passo2.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  });
}

export function telaQuemE(app) {
  if (!PRECISA_QUEM_E.some(disponivel)) { location.hash = '#inicio'; return; }
  jogoPorRodadas(app, {
    id: 'quemeeste', titulo: '🔍 Quem é este?', cor: 'var(--ciencias)', voltar: '#materia/ciencias',
    instrucao: 'Olhe o <strong>pedaço do desenho</strong> e descubra o animal! Depois diga o <strong>grupo</strong> dele. A lupa mostra o desenho inteiro, mas a rodada vale meio ponto.',
    itens: montarRodadasQuemE(), desenhar,
  });
}
