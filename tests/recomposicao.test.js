// Recomposição no painel: ponto de partida × situação atual × passo da trilha, a partir do relatório.
import test from 'node:test';
import assert from 'node:assert/strict';
import { base } from '../app-aluna/js/estado.js';
import { codificar, decodificar } from '../app-aluna/js/util/link.js';
import { montarRelatorio } from '../app-aluna/js/motor/relatorio.js';
import { novoItem } from '../app-aluna/js/motor/trilha.js';
import { recomposicao, trazRecomposicao } from '../painel-professor/js/recomposicao.js';

const HOJE = '2027-02-10';
const enviar = (e) => decodificar(codificar(montarRelatorio({ ...e, nome: 'Bia' }, HOJE)));
const linha = (r, cod) => recomposicao(r).find((x) => x.cod === cod);
const item = (x) => ({ ...novoItem('2027-02-01'), ...x });

test('relatório leva o ponto de partida e a trilha', () => {
  const e = base();
  e.diagnostico.resultados['LP-D1'] = { inicio: 0, pts: 2, data: '2027-02-05' };
  e.trilha['LP-D1'] = item({ passo: 'media', voltas: 2, ultimas: ['a', 'b'] });
  const r = enviar(e);
  assert.deepEqual(r.p, { 'LP-D1': [0, 2, '2027-02-05'] });
  assert.deepEqual(r.l, { 'LP-D1': ['media', 0, 2, '2027-02-01', '', ''] });
});

test('relatório antigo é diferente de relatório novo sem ponto de partida', () => {
  const novo = enviar(base());
  assert.equal(trazRecomposicao(novo), true);
  assert.deepEqual(recomposicao(novo), []);
  const { p, l, ...antigo } = novo;
  assert.equal(trazRecomposicao(antigo), false);
  assert.deepEqual(recomposicao(antigo), []);
});

test('compara o começo com agora; com poucas questões não compara', () => {
  const e = base();
  const com = (cod, pts, recentes) => {
    e.diagnostico.resultados[cod] = { inicio: pts, pts, data: '2027-02-01' };
    if (recentes) e.descritores[cod] = { acertos: 0, erros: 0, recentes };
  };
  com('LP-D1', 0, '1111111111');
  com('LP-D3', 3, '0000100000');
  com('LP-D4', 1, '0111100111');
  com('LP-D6', 0, '11');
  com('MA-D7', 1);
  const r = enviar(e);
  assert.equal(linha(r, 'LP-D1').mudou, 'avancou');
  assert.equal(linha(r, 'LP-D3').mudou, 'caiu');
  assert.equal(linha(r, 'LP-D4').mudou, '');
  assert.equal(linha(r, 'LP-D6').mudou, '');
  assert.equal(linha(r, 'LP-D6').poucas, true);
  assert.equal(linha(r, 'MA-D7').meta, null);
});

test('fase da trilha na data do relatório, com número do passo; quem está na trilha vem primeiro', () => {
  const e = base();
  e.diagnostico.resultados['LP-D1'] = { inicio: 3, pts: 3, data: '2027-02-01' };
  e.trilha = {
    'LP-D2': item({ passo: 'desafio', concluida: '2027-02-09', lembrar: '2027-02-08' }),
    'LP-D3': item({ passo: 'desafio', lembrar: '2027-02-15' }),
    'LP-D4': item({ passo: 'desafio', lembrar: '2027-02-10' }),
    'LP-D6': item({ passo: 'media', rever: true, voltas: 1 }),
    'MA-D9': item({ passo: 'treino' }),
    'XX-D99': item({}),
  };
  const r = enviar(e);
  const fase = (c) => linha(r, c).trilha.fase;
  assert.deepEqual(['LP-D2', 'LP-D3', 'LP-D4', 'LP-D6', 'MA-D9'].map(fase), ['concluida', 'esperando', 'lembrar', 'cartoes', 'treino']);
  assert.deepEqual([linha(r, 'LP-D6').trilha.numero, linha(r, 'LP-D6').trilha.total], [3, 4]);
  assert.deepEqual([linha(r, 'MA-D9').trilha.numero, linha(r, 'MA-D9').trilha.total], [2, 2]);
  assert.equal(linha(r, 'LP-D1').trilha, null);
  assert.deepEqual(recomposicao(r).map((x) => x.cod), ['LP-D4', 'LP-D6', 'MA-D9', 'LP-D3', 'LP-D1', 'LP-D2']);
});
