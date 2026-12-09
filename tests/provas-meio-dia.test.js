import test from 'node:test';
import assert from 'node:assert/strict';
import { diaDeReferencia } from '../app-aluna/js/util/datas.js';
import { ordemPorProva } from '../app-aluna/js/util/ordem-provas.js';

const manha = new Date(2026, 11, 9, 8, 0);
const tarde = new Date(2026, 11, 9, 12, 0);

test('provas: antes das 12h vale o dia de hoje; a partir das 12h, o dia seguinte', () => {
  assert.equal(diaDeReferencia('2026-12-09', manha), '2026-12-09');
  assert.equal(diaDeReferencia('2026-12-09', tarde), '2026-12-10');
  assert.equal(diaDeReferencia('2026-12-31', new Date(2026, 11, 31, 15)), '2027-01-01');
  assert.equal(diaDeReferencia('2026-12-08', tarde), '2026-12-08');
});

test('provas: ordem das matérias passa para a prova de amanhã depois das 12h', () => {
  const ms = [{ id: 'a', prova: '2026-12-09' }, { id: 'b', prova: '2026-12-10' }, { id: 'c', prova: null }];
  assert.deepEqual(ordemPorProva(ms, '2026-12-09', manha).map((m) => m.id), ['a', 'b', 'c']);
  assert.deepEqual(ordemPorProva(ms, '2026-12-09', tarde).map((m) => m.id), ['b', 'a', 'c']);
});
