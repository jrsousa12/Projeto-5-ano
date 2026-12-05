// Testes do motor de teoria (questões fáceis de chutar): cada aviso tem um caso que deve avisar e um parecido que não.
import test from 'node:test';
import assert from 'node:assert/strict';
import { conferirQuestao, conferirAssunto } from '../ferramentas/lib/teoria.js';

const m = (enunciado, alternativas, x = {}) => ({ id: 't-q01', tipo: 'multipla', enunciado, alternativas, porque: alternativas.slice(1).map(() => 'ok'), ...x });
const tipos = (q) => conferirQuestao(q).map((a) => a.tipo);

test('certa bem mais longa avisa; tamanhos parecidos não', () => {
  assert.ok(tipos(m('Por que chove?', ['Porque o vapor de água sobe, esfria e forma gotas nas nuvens', 'Sol', 'Vento', 'Lua'])).includes('longa'));
  assert.ok(!tipos(m('Qual é a capital?', ['Brasília', 'Salvador', 'Rio de Janeiro', 'Recife'])).includes('longa'));
});

test('"apenas/nunca" só nas erradas avisa; se a certa também tem, não', () => {
  assert.ok(tipos(m('Quem põe ovos?', ['Aves', 'Apenas peixes', 'Somente cães', 'Gatos'])).includes('absolutas'));
  assert.ok(!tipos(m('Quem põe ovos?', ['Apenas aves e répteis', 'Apenas peixes', 'Somente cães', 'Gatos'])).includes('absolutas'));
});

test('eco: só a certa repete palavra do enunciado; palavra citada entre aspas não conta', () => {
  assert.ok(tipos(m('O que estuda a geografia física?', ['O relevo e a geografia', 'Os números', 'As letras', 'As músicas'])).includes('eco'));
  assert.ok(!tipos(m("Em 'A árvore cresceu', quem cresceu?", ['a árvore', 'o vento', 'a casa', 'o rio'])).includes('eco'));
});

test('repetidas, "todas as anteriores" e "porque" vazio', () => {
  assert.ok(tipos(m('Qual?', ['Sol', 'sol', 'Lua'])).includes('repetidas'));
  assert.ok(tipos(m('Qual?', ['Sol', 'Lua', 'Todas as anteriores'])).includes('todas'));
  assert.ok(tipos(m('Qual?', ['Sol', 'Lua', 'Mar'], { porque: ['ok', ''] })).includes('semPorque'));
  assert.deepEqual(tipos(m('Qual astro brilha de dia?', ['Sol', 'Lua', 'Marte'])), []);
});

test('pergunta negativa: avisa sem MAIÚSCULAS; não avisa com NÃO, com "não" citado nem em "Por que não"', () => {
  assert.ok(tipos(m('Qual destes não é um mamífero?', ['Sapo', 'Cão', 'Gato'])).includes('negativa'));
  assert.ok(!tipos(m('Qual destes NÃO é um mamífero?', ['Sapo', 'Cão', 'Gato'])).includes('negativa'));
  assert.ok(!tipos(m("Na frase 'Não corra!', o verbo está no:", ['imperativo', 'presente', 'futuro'])).includes('negativa'));
  assert.ok(!tipos(m('Qual frase usa o **imperativo negativo** (com **não**)?', ['Não corra', 'Corri', 'Correrei'])).includes('negativa'));
  assert.ok(!tipos(m('Por que não dizemos isso?', ['Porque está errado', 'Porque sim', 'Porque não'])).includes('negativa'));
});

test('ligar com item repetido avisa', () => {
  assert.deepEqual(tipos({ id: 'x', tipo: 'ligar', pares: [['eu', '1ª'], ['eu', '2ª']] }), ['ligarRepetido']);
  assert.deepEqual(tipos({ id: 'x', tipo: 'ligar', pares: [['eu', '1ª'], ['tu', '2ª']] }), []);
});

test('V ou F: "sempre/nunca" só nas falsas vira pista; se aparece numa verdadeira, não', () => {
  const vf = (afirmacao, resposta) => ({ id: afirmacao, tipo: 'vf', afirmacao, resposta });
  const falsas = [vf('O Sol sempre nasce no oeste.', false), vf('Peixes nunca nadam.', false), vf('Só cães latem e miam.', false)];
  assert.equal(conferirAssunto({ id: 'a', questoes: falsas }).length, 3);
  assert.equal(conferirAssunto({ id: 'a', questoes: [...falsas, vf('A água sempre ferve a 100 °C ao nível do mar.', true)] }).length, 0);
});
