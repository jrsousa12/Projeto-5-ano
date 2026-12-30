import test from 'node:test';
import assert from 'node:assert/strict';
import { receberCalendario, novoCalendario, calendarioParaLink, comCalendario, agenda, marcarFeito, textoFaltam } from '../app-aluna/js/motor/calendario.js';
import { receberTarefa } from '../app-aluna/js/motor/tarefas.js';
import { codificar, decodificar } from '../app-aluna/js/util/link.js';

const item = (i, t, m, d, extra = {}) => ({ i, t, m, d, r: '', a: [], ...extra });
const HOJE = '2027-02-10';

test('calendário: link vai e volta; o mais novo troca o anterior e o velho não volta', () => {
  const e = {};
  const c1 = novoCalendario(null, [item('b', 'trabalho', 'matematica', '2027-02-17', { r: 'Régua ✏️' }), item('a', 'prova', 'portugues', '2027-02-12')], 1000);
  assert.equal(c1.id, (1000).toString(36), 'o 1º id é o momento em que foi criado');
  assert.equal(receberCalendario(e, decodificar(codificar(c1))), 'novo');
  assert.deepEqual(e.calendario.atual.itens.map((x) => x.i), ['a', 'b']);
  assert.equal(e.calendario.atual.itens[1].r, 'Régua ✏️');
  const c2 = novoCalendario(c1, [item('b', 'trabalho', 'matematica', '2027-02-20')], 1000);
  assert.notEqual(c2.id, c1.id, 'id novo mesmo no mesmo instante');
  assert.equal(receberCalendario(e, c2), 'novo');
  assert.equal(receberCalendario(e, c1), 'antigo');
  assert.equal(e.calendario.atual.itens[0].d, '2027-02-20');
});

test('calendário: link estragado não entra e item inválido é descartado', () => {
  const e = {};
  for (const ruim of [null, {}, { id: 'x1' }, { id: '', itens: [] }]) assert.equal(receberCalendario(e, ruim), null);
  receberCalendario(e, { id: 'z', itens: [item('a', 'festa', 'portugues', HOJE), item('b', 'prova', 'portugues', '2027-02-31'), null, item('c', 'constructor', 'x', HOJE), item('d', 'entrega', 'portugues', HOJE, { a: ['x'] })] });
  assert.deepEqual(e.calendario.atual.itens, [item('d', 'entrega', 'portugues', HOJE)]);
});

test('calendário: "já fiz" vale para trabalho e entrega e continua depois de um calendário novo', () => {
  const e = {};
  const c1 = novoCalendario(null, [item('p', 'prova', 'portugues', HOJE), item('t', 'trabalho', 'portugues', HOJE), item('u', 'entrega', 'portugues', HOJE)], 5000);
  receberCalendario(e, c1);
  assert.equal(marcarFeito(e, 'p', true), false);
  marcarFeito(e, 't', true); marcarFeito(e, 'u', true);
  receberCalendario(e, novoCalendario(c1, [c1.itens.find((x) => x.i === 't')], 6000));
  assert.deepEqual(e.calendario.feitos, { t: true });
  marcarFeito(e, 't', false);
  assert.deepEqual(e.calendario.feitos, {});
});

test('calendário: a prova da matéria é a próxima, com os assuntos marcados', () => {
  const m = { id: 'portugues', prova: '2026-12-10', assuntos: [] };
  assert.equal(comCalendario(m, null, HOJE), m);
  const cal = { id: 'z', itens: [item('a', 'prova', 'portugues', '2027-02-01', { a: ['x'] }), item('b', 'prova', 'portugues', '2027-02-12', { a: ['y'] }),
    item('c', 'prova', 'portugues', '2027-03-01'), item('d', 'trabalho', 'portugues', '2027-02-11')] };
  assert.deepEqual([comCalendario(m, cal, HOJE).prova, comCalendario(m, cal, HOJE).assuntosProva], ['2027-02-12', ['y']]);
  assert.deepEqual(comCalendario(m, cal, '2027-02-13').assuntosProva, [], 'sem marcar: todos');
  const passou = comCalendario(m, cal, '2027-04-01');
  assert.deepEqual([passou.prova, passou.assuntosProva], ['2027-03-01', []]);
});

test('calendário: sem prova cadastrada, a data futura do app não vale', () => {
  const cal = { id: 'z', itens: [] };
  assert.equal(comCalendario({ id: 'm', prova: '2026-12-09' }, cal, HOJE).prova, '2026-12-09');
  const f = comCalendario({ id: 'm', prova: '2027-05-01' }, cal, HOJE);
  assert.deepEqual([f.prova, f.provaAdiada], [null, true]);
});

test('calendário: agenda junta tarefas com prazo; prova passada some, trabalho por fazer fica', () => {
  const e = {};
  receberCalendario(e, novoCalendario(null, [item('p', 'prova', 'portugues', '2027-02-09'), item('h', 'prova', 'portugues', HOJE), item('t', 'trabalho', 'portugues', '2027-02-08'),
    item('v', 'trabalho', 'portugues', '2027-01-01')], 9000));
  receberTarefa(e, { id: 't1', a: ['x'], e: 1, p: '2027-02-11' }, HOJE);
  receberTarefa(e, { id: 't2', a: ['x'], e: 1, p: 'amanhã' }, HOJE);
  assert.equal(e.tarefas.t2.p, undefined);
  const ids = (l) => l.map((x) => x.i);
  const manha = agenda(e, Object.values(e.tarefas), HOJE);
  assert.deepEqual([ids(manha.proximos), ids(manha.atrasados)], [['h', 't1'], ['t']]);
  assert.deepEqual(ids(agenda(e, [], HOJE, '2027-02-11').proximos), [], 'depois das 12h a prova de hoje sai');
});

test('calendário: o link leva só o recente e os textos de dias', () => {
  const cal = { id: 'z', enviado: 'z', itens: [item('v', 'prova', 'm', '2027-01-01'), item('n', 'prova', 'm', HOJE)] };
  assert.deepEqual(calendarioParaLink(cal, HOJE), { id: 'z', itens: [cal.itens[1]] });
  assert.deepEqual([0, 1, 3, -1, -4].map(textoFaltam), ['É hoje!', 'É amanhã!', 'Faltam 3 dias', 'Passou ontem', 'Passou há 4 dias']);
});
