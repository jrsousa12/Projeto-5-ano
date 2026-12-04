// Laboratório de medidas (#medidas, Matemática): régua, balança, jarra, termômetro e relógio.
// 10 rodadas (2 de cada) no molde rodada-jogo.js: a aluna mexe no instrumento e confere.
import { disponivel } from '../conteudo.js';
import { jogoPorRodadas } from '../rodada-jogo.js';
import { md } from '../util/html.js';
import { montarRodadaMedidas, mover, conferirMedida, explicarMedida, PESOS } from '../motor/medidas.js';
import { DESENHOS, BOTOES, NOMES } from './medidas-desenhos.js';

export const PRECISA_MEDIDAS = ['ma-medidas'];
const MAX_PESOS = 12;
const nomePeso = (g) => (g >= 1000 ? `${g / 1000} kg` : `${g} g`);
const peso = (g, extra = '') => `<button class="med-peso${g >= 1000 ? ' grande' : ''}" type="button" data-g="${g}" ${extra}>${nomePeso(g)}</button>`;

// Instrumentos de um número só (régua, jarra, termômetro, relógio): botões + e −.
function instrumento(area, x) {
  let v = x.inicio;
  const caixa = area.querySelector('.med-instrumento');
  const desenhar = () => { caixa.innerHTML = DESENHOS[x.tipo](v); area.querySelector('.med-area').dataset.valor = v; };
  area.querySelector('.med-controles').innerHTML = BOTOES[x.tipo]
    .map(([d, rotulo]) => `<button class="btn sec med-botao" type="button" data-d="${d}">${rotulo}</button>`).join('');
  area.querySelectorAll('[data-d]').forEach((b) => b.addEventListener('click', () => { v = mover(x.tipo, v, Number(b.dataset.d)); desenhar(); }));
  desenhar();
  return () => v;
}

// Balança: tocar num peso põe no prato; tocar no peso do prato tira.
function balanca(area) {
  const pesos = [];
  const caixa = area.querySelector('.med-instrumento');
  caixa.innerHTML = `${DESENHOS.balanca()}<div class="med-prato-pesos" aria-live="polite"></div>`;
  const prato = caixa.querySelector('.med-prato-pesos');
  const desenhar = () => {
    prato.innerHTML = pesos.length ? pesos.map((g, k) => peso(g, `data-k="${k}" aria-label="Tirar ${nomePeso(g)}"`)).join('')
      : '<span class="med-vazio">Toque nos pesos para pôr no prato</span>';
    area.querySelector('.med-area').dataset.valor = pesos.reduce((a, g) => a + g, 0);
  };
  area.querySelector('.med-controles').innerHTML = PESOS.map((g) => peso(g, `aria-label="Pôr ${nomePeso(g)}"`)).join('');
  area.querySelectorAll('.med-controles [data-g]').forEach((b) => b.addEventListener('click', () => {
    if (pesos.length < MAX_PESOS) { pesos.push(Number(b.dataset.g)); pesos.sort((a, c) => c - a); desenhar(); }
  }));
  prato.addEventListener('click', (ev) => {
    const b = ev.target.closest('[data-k]');
    if (b && !area.querySelector('.med-area').dataset.travado) { pesos.splice(Number(b.dataset.k), 1); desenhar(); }
  });
  desenhar();
  return () => pesos.reduce((a, g) => a + g, 0);
}

export function telaMedidas(app) {
  if (!PRECISA_MEDIDAS.some(disponivel)) { location.hash = '#inicio'; return; }
  jogoPorRodadas(app, {
    id: 'medidas', titulo: '🔬 Laboratório de medidas', cor: 'var(--matematica)', voltar: '#materia/matematica',
    instrucao: 'Bem-vinda ao laboratório da Clau! Leia o pedido, <strong>mexa no instrumento</strong> até chegar na medida e toque em Conferir.',
    itens: montarRodadaMedidas(),
    desenhar(area, x, responder) {
      area.innerHTML = `<div class="med-area" data-tipo="${x.tipo}" data-alvo="${x.alvo}">
        <p class="med-nome">${NOMES[x.tipo]}</p><p class="pergunta-jogo">${md(x.pedido)}</p>
        <div class="med-instrumento"></div><div class="med-controles"></div>
        <button class="btn grande" type="button" data-conferir>Conferir ✔️</button></div>`;
      const valor = x.tipo === 'balanca' ? balanca(area) : instrumento(area, x);
      area.querySelector('[data-conferir]').addEventListener('click', (ev) => {
        const v = valor();
        const certa = conferirMedida(x, v);
        const caixa = area.querySelector('.med-area');
        caixa.dataset.travado = '1';
        caixa.classList.add(certa ? 'certa' : 'errada');
        area.querySelectorAll('button').forEach((b) => { b.disabled = true; });
        ev.currentTarget.disabled = true;
        if (x.tipo === 'balanca') { // agora sim a balança mostra se ficou leve ou pesado
          area.querySelector('.med-svg').outerHTML = DESENHOS.balanca(Math.sign(v - x.alvo) * 8);
        }
        responder(certa, md(explicarMedida(x, v)));
      });
    },
  });
}
