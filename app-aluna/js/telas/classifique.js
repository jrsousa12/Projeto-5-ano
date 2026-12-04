// Jogo "Classifique" (#classifique, Ciências): arrastar cada animal para a caixa certa (ou tocar no animal
// e depois na caixa). Molde rodada-jogo.js; motor e fichas: motor/classifique.js e fichas-classifique.js.
import { esc } from '../util/html.js';
import { disponivel } from '../conteudo.js';
import { jogoPorRodadas } from '../rodada-jogo.js';
import { ligarArrastar } from '../arrastar.js';
import { TIPOS_CLASSIFIQUE, montarRodadasClassifique, conferirClassifique, figuraAnimal } from '../motor/classifique.js';

export const tiposLiberados = () => Object.keys(TIPOS_CLASSIFIQUE).filter((t) => TIPOS_CLASSIFIQUE[t].precisa.some(disponivel));

const nomeBonito = (n) => n.charAt(0).toUpperCase() + n.slice(1);

function cartaoAnimal(a) {
  const f = figuraAnimal(a.nome);
  const fig = f.img ? `<img src="${f.img}" alt="" loading="lazy" decoding="async" draggable="false">`
    : f.emoji ? `<span class="classif-emoji" aria-hidden="true">${f.emoji}</span>` : '';
  return `<button class="classif-animal" type="button" data-nome="${esc(a.nome)}">${fig}<span>${esc(nomeBonito(a.nome))}</span></button>`;
}

function desenhar(area, item, responder) {
  area.innerHTML = `<p class="pergunta-jogo">${esc(item.pergunta)} <span class="selo">${item.habilidade}</span></p>
    <div class="classif-lugar classif-soltos" data-grupo="" aria-label="Animais para classificar">${item.animais.map(cartaoAnimal).join('')}</div>
    <div class="classif-caixas c${item.grupos.length}">${item.grupos.map((g) => `<div class="classif-lugar classif-caixa" data-grupo="${esc(g)}">
      <h3>${esc(g)}</h3><div class="classif-dentro"></div></div>`).join('')}</div>
    <button class="btn grande conferir" type="button" disabled>Conferir ✔️</button>`;
  const soltos = area.querySelector('.classif-soltos');
  const conferir = area.querySelector('.conferir');
  ligarArrastar(area, {
    item: '.classif-animal', destino: '.classif-lugar',
    mover(p, lugar) {
      (lugar.querySelector('.classif-dentro') || lugar).append(p);
      conferir.disabled = Boolean(soltos.querySelector('.classif-animal'));
    },
  });
  conferir.addEventListener('click', () => {
    const postos = {};
    area.querySelectorAll('.classif-caixa').forEach((c) => c.querySelectorAll('.classif-animal').forEach((p) => { postos[p.dataset.nome] = c.dataset.grupo; }));
    const { certa, erros } = conferirClassifique(item, postos);
    area.dataset.travado = '1';
    conferir.remove();
    const errados = new Set(erros.map((e) => e.nome));
    area.querySelectorAll('.classif-animal').forEach((p) => { p.disabled = true; p.classList.add(errados.has(p.dataset.nome) ? 'errada' : 'certa'); });
    responder(certa, certa ? `Os ${item.animais.length} animais estão no lugar certo! 🐾`
      : `Veja onde ${erros.length === 1 ? 'fica' : 'ficam'}: ${erros.map((e) => `<strong>${esc(nomeBonito(e.nome))}</strong> → ${esc(e.grupo)}`).join(' · ')}`);
  });
}

export function telaClassifique(app) {
  const tipos = tiposLiberados();
  if (!tipos.length) { location.hash = '#inicio'; return; }
  jogoPorRodadas(app, {
    id: 'classifique', titulo: '🗂️ Classifique os animais', cor: 'var(--ciencias)', voltar: '#materia/ciencias',
    instrucao: '<strong>Arraste</strong> cada animal para a caixa certa (ou toque no animal e depois na caixa). Quando todos estiverem nas caixas, toque em <strong>Conferir</strong>.',
    itens: montarRodadasClassifique(tipos), desenhar,
  });
}
