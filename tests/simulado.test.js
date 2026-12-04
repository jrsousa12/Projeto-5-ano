// Motor do simulado e da revisão-relâmpago (app-aluna/js/motor/simulado.js).
import test from 'node:test';
import assert from 'node:assert/strict';
import { base } from '../app-aluna/js/estado.js';
import { montarSimulado, montarRelampago, resumoPorAssunto, CADERNO_RELAMPAGO } from '../app-aluna/js/motor/simulado.js';

const grupo = (aid, n) => ({ aid, questoes: Array.from({ length: n }, (_, i) => ({ id: `${aid}-q${i}` })) });

test('simulado: espalha por igual entre os assuntos, sem repetir', () => {
  const itens = montarSimulado([grupo('a', 20), grupo('b', 20), grupo('c', 20), grupo('d', 20)], 20);
  assert.equal(itens.length, 20);
  assert.equal(new Set(itens.map((x) => x.id)).size, 20);
  for (const aid of 'abcd') assert.equal(itens.filter((x) => x.assunto === aid).length, 5);
});

test('simulado: assunto pequeno cede lugar aos outros; total limitado ao que existe', () => {
  const itens = montarSimulado([grupo('a', 2), grupo('b', 30)], 20);
  assert.equal(itens.filter((x) => x.assunto === 'a').length, 2);
  assert.equal(itens.length, 20);
  assert.equal(montarSimulado([grupo('a', 3), grupo('b', 0)], 20).length, 3);
});

test('relâmpago: caderno da matéria (mesmo fora do dia) + 1 de cada assunto que faltou', () => {
  const e = base();
  e.caderno['a-q1'] = { assunto: 'a', proxima: '2099-01-01' };
  e.caderno['a-q2'] = { assunto: 'a', proxima: '2026-01-01' };
  e.caderno['x-q1'] = { assunto: 'x', proxima: '2026-01-01' }; // outra matéria: fica de fora
  const itens = montarRelampago(e, [grupo('a', 5), grupo('b', 5), grupo('c', 5)]);
  assert.deepEqual(itens.filter((x) => x.assunto === 'a').map((x) => x.id).sort(), ['a-q1', 'a-q2']);
  assert.equal(itens.filter((x) => x.assunto === 'b').length, 1);
  assert.equal(itens.filter((x) => x.assunto === 'c').length, 1);
  assert.equal(itens.length, 4);
});

test('relâmpago: caderno limitado; sem erros vira 1 de cada assunto', () => {
  const e = base();
  for (let i = 0; i < 15; i++) e.caderno[`a-q${i}`] = { assunto: 'a', proxima: '2026-01-01' };
  assert.equal(montarRelampago(e, [grupo('a', 20)]).length, CADERNO_RELAMPAGO);
  assert.equal(montarRelampago(base(), [grupo('a', 5), grupo('b', 5)]).length, 2);
});

test('simulado: resumo por assunto, do mais fraco ao mais forte', () => {
  const r = resumoPorAssunto([
    { assunto: 'a', certa: true }, { assunto: 'a', certa: true },
    { assunto: 'b', certa: false }, { assunto: 'b', certa: true },
  ]);
  assert.deepEqual(r, [{ assunto: 'b', acertos: 1, total: 2 }, { assunto: 'a', acertos: 2, total: 2 }]);
});
