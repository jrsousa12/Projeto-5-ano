// Jogos de Matemática por rodadas: Pizza das frações (#pizza) e Loja da porcentagem (#loja).
import { disponivel } from '../conteudo.js';
import { jogoPorRodadas } from '../rodada-jogo.js';
import { montarRodadaPizza, conferirPizza, explicarPizza } from '../motor/pizza.js';
import { montarRodadaLoja, explicarLoja, reais } from '../motor/loja.js';

export const PRECISA_PIZZA = ['ma-comparar-fracoes', 'ma-operacoes-fracoes'];
export const PRECISA_LOJA = ['ma-porcentagem'];
const COR = 'var(--matematica)';
const VOLTAR = '#materia/matematica';

// Pizza em SVG: uma fatia (setor) por parte, todas iguais.
function pizzaSvg(fatias) {
  const r = 100;
  const ponto = (k) => {
    const ang = (2 * Math.PI * k) / fatias - Math.PI / 2;
    return `${(110 + r * Math.cos(ang)).toFixed(2)} ${(110 + r * Math.sin(ang)).toFixed(2)}`;
  };
  const setores = Array.from({ length: fatias }, (_, k) =>
    `<path class="fatia" data-i="${k}" tabindex="0" role="button" aria-pressed="false" aria-label="Fatia ${k + 1}" d="M110 110 L${ponto(k)} A${r} ${r} 0 0 1 ${ponto(k + 1)} Z"/>`).join('');
  return `<svg class="pizza" viewBox="0 0 220 220" width="240" height="240"><circle cx="110" cy="110" r="106" class="borda-pizza"/>${setores}</svg>`;
}

export function telaPizza(app) {
  if (!PRECISA_PIZZA.some(disponivel)) { location.hash = '#inicio'; return; }
  jogoPorRodadas(app, {
    id: 'pizza', titulo: '🍕 Pizza das frações', cor: COR, voltar: VOLTAR,
    instrucao: 'Toque nas fatias para pintar a <strong>fração</strong> pedida. Atenção: às vezes a pizza tem mais fatias que o denominador!',
    itens: montarRodadaPizza(),
    desenhar(area, item, responder) {
      area.innerHTML = `<p class="pergunta-jogo">Pinte <strong class="fracao-alvo"><sup>${item.n}</sup>⁄<sub>${item.d}</sub></strong> da pizza</p>
        <div class="centro">${pizzaSvg(item.fatias)}</div>
        <p class="centro contagem-fatias">Pintadas: <b>0</b> de ${item.fatias}</p>
        <button class="btn grande" type="button" data-conferir>Conferir ✔️</button>`;
      const pintadas = new Set();
      const alternar = (f) => {
        const i = Number(f.dataset.i);
        pintadas.has(i) ? pintadas.delete(i) : pintadas.add(i);
        f.classList.toggle('pintada', pintadas.has(i));
        f.setAttribute('aria-pressed', pintadas.has(i));
        area.querySelector('.contagem-fatias b').textContent = pintadas.size;
      };
      area.querySelectorAll('.fatia').forEach((f) => {
        f.addEventListener('click', () => alternar(f));
        f.addEventListener('keydown', (ev) => { if (ev.key === 'Enter' || ev.key === ' ') { ev.preventDefault(); alternar(f); } });
      });
      area.querySelector('[data-conferir]').addEventListener('click', (ev) => {
        ev.currentTarget.disabled = true;
        area.querySelector('.pizza').classList.add('travada');
        responder(conferirPizza(item, pintadas.size), explicarPizza(item));
      });
    },
  });
}

export function telaLoja(app) {
  if (!PRECISA_LOJA.some(disponivel)) { location.hash = '#inicio'; return; }
  jogoPorRodadas(app, {
    id: 'loja', titulo: '🛍️ Loja da porcentagem', cor: COR, voltar: VOLTAR,
    instrucao: 'Bem-vinda à loja da Clau! Tudo em <strong>promoção</strong>. Calcule o desconto e escolha a resposta certa.',
    itens: montarRodadaLoja(),
    desenhar(area, x, responder) {
      const pergunta = x.pergunta === 'final' ? 'Quanto fica com o desconto?' : 'Quantos reais você economiza?';
      area.innerHTML = `<div class="etiqueta"><span class="produto">${x.emoji}</span><strong>${x.nome}</strong>
        <span class="preco">${reais(x.preco)}</span><span class="desconto">-${x.pct}%</span></div>
        <p class="pergunta-jogo">${pergunta}</p>
        <div class="jogo-opcoes">${x.opcoes.map((v) => `<button class="opcao" type="button" data-v="${v}">${reais(v)}</button>`).join('')}</div>`;
      area.querySelectorAll('.opcao').forEach((b) => b.addEventListener('click', () => {
        const certa = Number(b.dataset.v) === x.certa;
        area.querySelectorAll('.opcao').forEach((o) => {
          o.disabled = true;
          if (Number(o.dataset.v) === x.certa) o.classList.add('certa');
        });
        if (!certa) b.classList.add('errada');
        responder(certa, explicarLoja(x));
      }));
    },
  });
}
