// Testes dos jogos, cartões, memória, missão do dia e da caixa "Reveja" (motores puros).
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { base } from '../app-aluna/js/estado.js';
import { JOGOS, lerTonica, registrarRecorde, paresAnimais, jogosDaMateria } from '../app-aluna/js/motor/jogos.js';
import { TONICAS, PRONOMES, ANIMAIS, NASCIMENTO, AM_AO, DIREITO_DEVER } from '../app-aluna/js/motor/fichas-jogos.js';
import { criarSorteio } from '../app-aluna/js/motor/sorteio.js';
import { montarBaralho, registrarCartao, contarSabidos } from '../app-aluna/js/motor/cartoes.js';
import { montarMemoria, formamPar, registrarMemoria } from '../app-aluna/js/motor/memoria.js';
import { situacaoMissao, marcarMissao, META_DIA } from '../app-aluna/js/motor/missao.js';
import { registrarResposta } from '../app-aluna/js/motor/revisao.js';
import { novasMedalhas } from '../app-aluna/js/motor/medalhas.js';
import { cartaoDaQuestao } from '../app-aluna/js/motor/reveja.js';

const ACENTO = /[áéíóúâêô]/i;

test('ficha da sílaba tônica: uma tônica por palavra e o acento cai nela', () => {
  for (const t of TONICAS) {
    const sil = t.split('-');
    const tonicas = sil.filter((s) => s === s.toUpperCase());
    assert.equal(tonicas.length, 1, t);
    sil.filter((s) => s !== tonicas[0]).forEach((s) => assert.ok(!ACENTO.test(s), `${t}: acento fora da tônica`));
  }
  assert.equal(lerTonica('ja-NE-la').tipo, 'Paroxítona');
  assert.equal(lerTonica('ca-FÉ').tipo, 'Oxítona');
  assert.equal(lerTonica('LÂM-pa-da').tipo, 'Proparoxítona');
  // Toda proparoxítona é acentuada (regra que as alunas estudam).
  TONICAS.map(lerTonica).filter((t) => t.tipo === 'Proparoxítona').forEach((t) => assert.ok(ACENTO.test(t.palavra), t.palavra));
});

test('fichas sem repetição', () => {
  const semRepetir = (l, nome) => assert.equal(new Set(l).size, l.length, nome);
  semRepetir(TONICAS.map((t) => lerTonica(t).palavra), 'tônicas');
  semRepetir(Object.values(PRONOMES).flat(), 'pronomes');
  semRepetir(Object.values(ANIMAIS).flatMap((g) => g.animais), 'animais');
  semRepetir(Object.values(NASCIMENTO).flat(), 'nascimento');
});

test('cada jogo gera itens válidos (a certa está entre as opções, sem opção repetida)', () => {
  const s = criarSorteio(42);
  for (const j of JOGOS) {
    for (let i = 0; i < 300; i++) {
      const it = j.gerar(s);
      assert.ok(it.opcoes.includes(it.certa), `${j.id}: ${it.pergunta}`);
      assert.equal(new Set(it.opcoes).size, it.opcoes.length, `${j.id}: ${it.opcoes}`);
      assert.ok(it.explica && it.pergunta);
    }
  }
});

test('contas: o resultado confere com a conta', () => {
  const s = criarSorteio(7);
  const contas = JOGOS.find((j) => j.id === 'contas');
  for (let i = 0; i < 300; i++) {
    const it = contas.gerar(s);
    const t = it.pergunta.replace(/<\/?strong>/g, '').replace(' = ?', '');
    const [a, op, b] = t.split(' ');
    const r = op === '×' ? a * b : op === '+' ? +a + +b : op === '−' ? a - b : op === '÷' ? a / b : (parseInt(a, 10) * Number(t.split(' de ')[1])) / 100;
    assert.equal(String(r), it.certa, t);
  }
});

test('modos verbais: metade indicativo, metade subjuntivo (mais ou menos)', () => {
  const s = criarSorteio(3);
  const modos = JOGOS.find((j) => j.id === 'modos');
  const sub = Array.from({ length: 400 }, () => modos.gerar(s)).filter((it) => it.certa === 'Subjuntivo').length;
  assert.ok(sub > 140 && sub < 260, `subjuntivo: ${sub} de 400`);
});

test('jogos da matéria só com assunto liberado; recorde só sobe', () => {
  assert.deepEqual(jogosDaMateria('ciencias', () => false), []);
  assert.ok(jogosDaMateria('portugues', (id) => id === 'lp-silaba-tonica').every((j) => j.id === 'tonica'));
  const e = base();
  assert.equal(registrarRecorde(e, 'contas', 5), true);
  assert.equal(registrarRecorde(e, 'contas', 3), false);
  assert.equal(e.recordes.contas, 5);
});

test('memória: pares certos, recorde é o menor número de jogadas', () => {
  const cartas = montarMemoria([['a', '1'], ['b', '2'], ['c', '3']], () => 0.3);
  assert.equal(cartas.length, 6);
  const [x] = cartas;
  const par = cartas.find((c) => c !== x && c.par === x.par);
  assert.ok(formamPar(x, par));
  assert.ok(!formamPar(x, x));
  const e = base();
  assert.ok(registrarMemoria(e, 'x', 9));
  assert.ok(!registrarMemoria(e, 'x', 12));
  assert.ok(registrarMemoria(e, 'x', 7));
  const animais = paresAnimais(criarSorteio(1));
  assert.equal(new Set(animais.map(([, g]) => g)).size, animais.length);
});

test('cartões: primeiro os que ainda não sabe; conta os sabidos', () => {
  const e = base();
  const cs = ['a', 'b', 'c'].map((t) => ({ aid: 'x', termo: t, significado: t }));
  registrarCartao(e, cs[0], true, '2026-12-04');
  const b = montarBaralho(cs, e, 10, () => 0.5);
  assert.equal(b[b.length - 1].termo, 'a');
  assert.equal(contarSabidos(cs, e), 1);
});

test('missão do dia: cartões + 3 questões + jogo; zera no dia seguinte; medalha', () => {
  const e = base();
  const q = { id: 'x-q1', tipo: 'vf', resposta: true };
  marcarMissao(e, '2026-12-04', 'cartoes');
  for (let i = 0; i < 3; i++) registrarResposta(e, q, 'x', true, '2026-12-04');
  assert.equal(situacaoMissao(e, '2026-12-04').cumprida, false);
  marcarMissao(e, '2026-12-04', 'jogo');
  assert.equal(situacaoMissao(e, '2026-12-04').cumprida, true);
  assert.equal(e.missoes, 1);
  marcarMissao(e, '2026-12-04', 'jogo');
  assert.equal(e.missoes, 1, 'conta uma vez por dia');
  assert.ok(novasMedalhas(e, '2026-12-04').some((m) => m.id === 'missao'));
  assert.equal(situacaoMissao(e, '2026-12-05').respostas, 0);
  assert.equal(situacaoMissao(e, '2026-12-04').meta, META_DIA);
});

test('Reveja: quase toda questão do conteúdo aprovado acha um cartão da lição', () => {
  const pasta = new URL('../app-aluna/conteudo/', import.meta.url);
  let total = 0;
  let achou = 0;
  for (const m of readdirSync(pasta).filter((x) => !x.includes('.') && x !== 'reforco')) {
    for (const f of readdirSync(new URL(`${m}/`, pasta))) {
      const a = JSON.parse(readFileSync(new URL(`${m}/${f}`, pasta)));
      a.questoes.forEach((q) => { total++; if (cartaoDaQuestao(a, q) >= 0) achou++; });
    }
  }
  assert.ok(achou / total > 0.95, `${achou} de ${total}`);
});

test('AM ou ÃO: um só ___, palavra de tempo certa e sem frase repetida; direito ou dever sem repetir', () => {
  const semRepetir = (l, nome) => assert.equal(new Set(l).size, l.length, nome);
  const PASSADO = /ontem|passad/i, FUTURO = /amanhã|que vem|próxim|daqui a pouco/i;
  for (const [t, lista] of Object.entries(AM_AO)) {
    semRepetir(lista, `am-ao ${t}`);
    for (const f of lista) {
      assert.equal(f.split('___').length, 2, f);
      assert.ok(t === 'AM' ? PASSADO.test(f) && !FUTURO.test(f) : FUTURO.test(f) && !PASSADO.test(f), f);
    }
  }
  semRepetir(Object.values(DIREITO_DEVER).flat(), 'direito-dever');
});
