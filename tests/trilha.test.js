// Trilha de reforço: quem entra, passos, meta, volta aos cartões, 7 dias depois e escolha das questões.
import test from 'node:test';
import assert from 'node:assert/strict';
import { base } from '../app-aluna/js/estado.js';
import { cartoesPara } from '../app-aluna/js/motor/reveja.js';
import { candidatos, completarTrilha, ativos, esperando, concluidos, paraTreinar, passosDe, novoItem, faseDe, minimoPara, cartoesVistos, terminarPasso, questoesDoPasso }
  from '../app-aluna/js/motor/trilha.js';

const HOJE = '2026-12-29';
const COBERTOS = ['LP-D1', 'LP-D2', 'LP-D3', 'LP-D4', 'LP-D6'];
const com = (pts, metas = {}) => {
  const e = base();
  Object.entries(pts).forEach(([c, p]) => { e.diagnostico.resultados[c] = { inicio: p, pts: p, data: HOJE }; });
  Object.entries(metas).forEach(([c, r]) => { e.descritores[c] = { acertos: 0, erros: 0, recentes: r }; });
  return e;
};
const rodada = (acertos, total = 5) => ({ acertos, total, ids: ['a', 'b'] });

test('entram até 3, dos mais fracos; forte e já dominado ficam de fora', () => {
  const e = com({ 'LP-D1': 1, 'LP-D2': 0, 'LP-D3': 1, 'LP-D4': 3, 'LP-D6': 1 }, { 'LP-D1': '01', 'LP-D2': '00', 'LP-D3': '0111111111', 'LP-D6': '01' });
  assert.deepEqual(candidatos(e, COBERTOS), ['LP-D2', 'LP-D1', 'LP-D6']);
  e.descritores['LP-D4'] = { acertos: 1, erros: 4, recentes: '00010' }; // foi bem na partida, mas está 🔴
  assert.equal(candidatos(e, COBERTOS).length, 4);
  assert.equal(paraTreinar(e, HOJE, COBERTOS), 3);
  assert.equal(completarTrilha(e, HOJE, COBERTOS), true);
  assert.equal(ativos(e, HOJE, COBERTOS).length, 3);
  assert.equal(completarTrilha(e, HOJE, COBERTOS), false);
  assert.equal(paraTreinar(base(), HOJE, COBERTOS), 0);
});

test('caminho completo: cartões, 3 rodadas, 7 dias, lembrar e concluída', () => {
  const passos = passosDe(20);
  const e = com({});
  const it = (e.trilha['LP-D1'] = novoItem(HOJE));
  assert.equal(faseDe(it, HOJE), 'cartoes');
  cartoesVistos(it, passos);
  assert.equal(faseDe(it, HOJE), 'facil');
  assert.equal(terminarPasso(it, 'facil', passos, rodada(4), HOJE).fim, 'passo');
  assert.equal(terminarPasso(it, 'media', passos, rodada(5), HOJE).fim, 'passo');
  assert.equal(terminarPasso(it, 'desafio', passos, rodada(4), HOJE).fim, 'esperar');
  assert.equal(it.lembrar, '2027-01-05');
  assert.deepEqual(esperando(e, '2027-01-04', COBERTOS), ['LP-D1']);
  assert.equal(faseDe(it, '2027-01-05'), 'lembrar');
  assert.equal(terminarPasso(it, 'lembrar', passos, rodada(2, 3), '2027-01-05').fim, 'concluida');
  assert.deepEqual(concluidos(e, '2027-01-05', COBERTOS), ['LP-D1']);
  assert.deepEqual(candidatos(e, COBERTOS), []);
  e.descritores['LP-D1'] = { acertos: 0, erros: 5, recentes: '00000' }; // piorou depois: pode voltar
  assert.deepEqual(candidatos(e, COBERTOS), ['LP-D1']);
});

test('não bateu a meta: revê os cartões e volta ao mesmo passo; esqueceu: recomeça', () => {
  const passos = passosDe(20);
  const it = novoItem(HOJE);
  it.passo = 'media';
  assert.equal(terminarPasso(it, 'media', passos, rodada(3), HOJE).fim, 'rever');
  assert.equal(faseDe(it, HOJE), 'cartoes');
  cartoesVistos(it, passos);
  assert.equal(faseDe(it, HOJE), 'media');
  assert.equal(it.voltas, 1);
  it.lembrar = HOJE;
  assert.equal(terminarPasso(it, 'lembrar', passos, rodada(1, 3), HOJE).fim, 'rever');
  cartoesVistos(it, passos);
  assert.equal(faseDe(it, HOJE), 'facil');
});

test('meta arredondada e trilha curta para descritor com poucas questões', () => {
  assert.deepEqual([5, 4, 3, 2, 1].map(minimoPara), [4, 3, 2, 2, 1]);
  assert.deepEqual(passosDe(4), ['cartoes', 'treino']);
  const it = { ...novoItem(HOJE), passo: 'treino' };
  assert.equal(terminarPasso(it, 'treino', passosDe(4), rodada(3, 4), HOJE).fim, 'esperar');
  const cresceu = { ...novoItem(HOJE), passo: 'treino' }; // chegaram questões novas no meio
  terminarPasso(cresceu, 'treino', passosDe(20), rodada(5), HOJE);
  assert.equal(cresceu.passo, 'desafio');
});

test('questões do passo: nível certo e outras na nova tentativa', () => {
  const lista = [1, 2, 3].flatMap((nivel) => Array.from({ length: 10 }, (_, i) => ({ q: { id: `n${nivel}-${i}`, nivel }, aid: 'x' })));
  const it = novoItem(HOJE);
  const um = questoesDoPasso(lista, 'media', it, base()).map((x) => x.id);
  assert.equal(um.length, 5);
  assert.ok(um.every((id) => id.startsWith('n2')));
  it.ultimas = um;
  const dois = questoesDoPasso(lista, 'media', it, base()).map((x) => x.id);
  assert.ok(dois.every((id) => id.startsWith('n2') && !um.includes(id)));
});

test('cartões do reforço: os que mais combinam com as questões, na ordem da lição', () => {
  const licao = { id: 'x', cartoes: ['soma parcelas', 'divisão resto', 'fração metade', 'perímetro contorno'].map((t) => ({ titulo: t, texto: t })) };
  const q = (enunciado) => ({ aid: 'x', q: { enunciado } });
  const r = cartoesPara([licao], [q('o contorno e o perímetro'), q('perímetro da figura, contorno'), q('soma das parcelas')], 2);
  assert.deepEqual(r.map((c) => c.i), [0, 3]);
});
