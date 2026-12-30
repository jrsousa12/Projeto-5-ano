// Jogo da Memória (#memoria/<assunto>, #memoria/<matéria> ou #memoria/animais).
// Pares: palavra-chave ↔ significado (do conteúdo aprovado) ou animal ↔ grupo (ficha dos jogos).
import { esc, semMarcas } from '../util/html.js';
import { hoje } from '../util/datas.js';
import { clauFala } from '../clau.js';
import { assunto, materia, materiaDoAssunto, disponivel } from '../conteudo.js';
import { assuntosDaProva } from '../grupos.js';
import { cabecalho } from '../comum.js';
import { montarMemoria, formamPar, registrarMemoria } from '../motor/memoria.js';
import { paresAnimais } from '../motor/jogos.js';
import { criarSorteio } from '../motor/sorteio.js';
import { marcarMissao } from '../motor/missao.js';
import { somAcerto, somErro } from '../sons.js';
import { festejar } from '../festa.js';

const ANIMAIS = { id: 'animais', titulo: 'Animais e seus grupos', materia: 'ciencias', precisa: ['ci-vertebrados', 'ci-invertebrados'] };

// Escolhe o baralho: assunto, "animais" ou uma matéria (sorteia um assunto liberado dela).
async function baralho(param) {
  if (param === 'animais' && ANIMAIS.precisa.some(disponivel)) {
    return { id: 'animais', titulo: ANIMAIS.titulo, m: materia('ciencias'), pares: paresAnimais(criarSorteio(Date.now())) };
  }
  let aid = param;
  const m = materia(param);
  if (m) {
    const lista = assuntosDaProva(m.id).length ? assuntosDaProva(m.id) : m.assuntos.map((a) => a.id).filter(disponivel);
    aid = lista[Math.floor(Math.random() * lista.length)];
  }
  if (!aid || !disponivel(aid)) return null;
  const a = await assunto(aid);
  return { id: aid, titulo: a.titulo, m: materiaDoAssunto(aid), pares: a.palavrasChave.map((p) => [p.termo, semMarcas(p.significado)]) };
}

export async function telaMemoria(app, param) {
  const b = await baralho(param);
  if (!b) { location.hash = '#inicio'; return; }
  const cor = `var(--${b.m.id})`;
  const voltar = `#materia/${b.m.id}`;
  const cartas = montarMemoria(b.pares);
  const achadas = new Set();
  let abertas = [];
  let jogadas = 0;

  app.tela.innerHTML = `${cabecalho(`🧩 Memória: ${b.titulo}`, voltar, cor)}
    <section class="memoria" style="--cor:${cor}">
      ${clauFala(b.id === 'animais' ? 'Ache os pares: cada <strong>animal</strong> com o seu <strong>grupo</strong>!' : 'Ache os pares: cada <strong>palavra</strong> com o seu <strong>significado</strong>!', 'feliz', 64)}
      <div class="placar"><span>Jogadas: <b class="jogadas">0</b></span><span>Pares: <b class="pares">0</b> de ${cartas.length / 2}</span></div>
      <div class="grade-memoria">${cartas.map((c) => `<button class="carta ${c.lado === 'a' ? 'termo' : 'def'}" type="button" data-i="${c.i}" aria-label="Carta virada">
        <span>${esc(c.texto)}</span></button>`).join('')}</div></section>`;
  const botoes = [...app.tela.querySelectorAll('.carta')];

  const fim = () => {
    const bateu = registrarMemoria(app.estado, b.id, jogadas);
    marcarMissao(app.estado, hoje(), 'jogo');
    app.salvar();
    app.conferirMedalhas();
    festejar();
    app.tela.querySelector('.memoria').insertAdjacentHTML('beforeend', `<div class="resultado">
      ${clauFala(`<strong>Achou todos os pares em ${jogadas} jogadas!</strong>${bateu ? ' Recorde! 🏆' : ''}`, bateu ? 'surpresa' : 'festa', 90)}
      <div class="acoes-final"><a class="btn grande" href="#memoria/${param}" data-nova>🔄 Jogar de novo</a>
      <a class="btn sec" href="${voltar}">← ${esc(b.m.nome)}</a></div></div>`);
    app.tela.querySelector('[data-nova]').addEventListener('click', (ev) => { ev.preventDefault(); app.rotear(); });
  };

  botoes.forEach((bt) => bt.addEventListener('click', () => {
    const c = cartas[Number(bt.dataset.i)];
    if (abertas.length === 2 || achadas.has(c.i) || abertas.includes(c)) return;
    bt.classList.add('aberta');
    bt.setAttribute('aria-label', c.texto);
    abertas.push(c);
    if (abertas.length < 2) return;
    jogadas++;
    app.tela.querySelector('.jogadas').textContent = jogadas;
    const [x, y] = abertas;
    if (formamPar(x, y)) {
      achadas.add(x.i); achadas.add(y.i);
      [x, y].forEach((k) => botoes[k.i].classList.add('achada'));
      abertas = [];
      somAcerto();
      app.tela.querySelector('.pares').textContent = achadas.size / 2;
      if (achadas.size === cartas.length) fim();
    } else {
      somErro();
      setTimeout(() => {
        [x, y].forEach((k) => { botoes[k.i].classList.remove('aberta'); botoes[k.i].setAttribute('aria-label', 'Carta virada'); });
        abertas = [];
      }, 1100);
    }
  }));
}
