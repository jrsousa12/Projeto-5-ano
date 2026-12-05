// Testes do motor de correção de questões (ferramentas/corrigir.js).
import test from 'node:test';
import assert from 'node:assert/strict';
import { aplicarTrocas } from '../ferramentas/corrigir.js';

const assunto = () => ({ id: 'hi-x', questoes: [{ id: 'hi-x-q01', tipo: 'multipla', enunciado: 'Qual?', alternativas: ['Certa', 'Errada A', 'Errada B'], porque: ['a', 'b'] }] });

test('troca as erradas e o "porque" mantendo a certa', () => {
  const a = assunto();
  assert.deepEqual(aplicarTrocas(a, [{ id: 'hi-x-q01', alternativas: ['Certa', 'Nova A', 'Nova B'], porque: ['x', 'y'] }]), []);
  assert.deepEqual(a.questoes[0].alternativas, ['Certa', 'Nova A', 'Nova B']);
});

test('avisa quando a certa muda sem "trocarCerta", "porque" de tamanho errado, id ou campo desconhecido', () => {
  assert.equal(aplicarTrocas(assunto(), [{ id: 'hi-x-q01', alternativas: ['Outra', 'A', 'B'] }]).length, 1);
  assert.equal(aplicarTrocas(assunto(), [{ id: 'hi-x-q01', alternativas: ['Outra', 'A', 'B'], trocarCerta: true }]).length, 0);
  assert.equal(aplicarTrocas(assunto(), [{ id: 'hi-x-q01', alternativas: ['Certa', 'A', 'B', 'C'] }]).length, 1);
  assert.equal(aplicarTrocas(assunto(), [{ id: 'hi-x-q99' }]).length, 1);
  assert.equal(aplicarTrocas(assunto(), [{ id: 'hi-x-q01', gabarito: 'x' }]).length, 1);
});
