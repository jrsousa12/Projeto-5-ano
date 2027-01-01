// Passo "Degrau" da trilha: quando entra, quais questões, o que guarda, e os temas aprovados por descritor.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { base } from '../app-aluna/js/estado.js';
import { novoItem } from '../app-aluna/js/motor/trilha.js';
import { precisaDegrau, temaDaVez, questoesDoDegrau, concluirDegrau, marcarDia } from '../app-aluna/js/motor/degrau.js';
import { montarRelatorio } from '../app-aluna/js/motor/relatorio.js';
import { recomposicao } from '../painel-professor/js/recomposicao.js';
import { montarDegraus } from '../ferramentas/indice.js';

const ler = (rel) => JSON.parse(readFileSync(new URL(`../app-aluna/conteudo/${rel}`, import.meta.url)));
const com = (pts, mais = {}) => {
  const e = base();
  e.diagnostico.resultados['LP-D1'] = { inicio: pts, pts, data: '2027-02-01' };
  e.trilha['LP-D1'] = { ...novoItem('2027-02-01'), ...mais };
  return e;
};

test('entra para quem errou as duas ou não bateu a meta, uma vez a cada volta', () => {
  assert.equal(precisaDegrau(com(0), 'LP-D1', 'facil'), true);
  assert.equal(precisaDegrau(com(1), 'LP-D1', 'facil'), false);
  assert.equal(precisaDegrau(com(1, { voltas: 1 }), 'LP-D1', 'media'), true);
  for (const fase of ['cartoes', 'lembrar', 'esperando', 'concluida']) assert.equal(precisaDegrau(com(0), 'LP-D1', fase), false, fase);
  const e = com(0);
  concluirDegrau(e, 'LP-D1', { acertos: 4, total: 5, ids: ['a'] }, '2027-02-01');
  assert.equal(precisaDegrau(e, 'LP-D1', 'facil'), false);
  e.trilha['LP-D1'].voltas = 1;
  assert.equal(precisaDegrau(e, 'LP-D1', 'facil'), true);
});

test('5 questões do descritor, outras na vez seguinte, e um tema de cada vez', () => {
  const e = com(0);
  const temas = ['rf-ef02lp26', 'rf-ef15lp03'];
  const tema = ler(`reforco/${temaDaVez(e, 'LP-D1', temas)}.json`);
  assert.equal(tema.id, temas[0]);
  const a = questoesDoDegrau(e, 'LP-D1', tema).map((x) => x.id);
  assert.equal(a.length, 5);
  assert.ok(a.every((id) => tema.questoes.find((q) => q.id === id).descritor === 'LP-D1'));
  concluirDegrau(e, 'LP-D1', { acertos: 3, total: 5, ids: a }, '2027-02-01');
  assert.equal(temaDaVez(e, 'LP-D1', temas), temas[1]);
  assert.ok(!questoesDoDegrau(e, 'LP-D1', tema).some((x) => a.includes(x.id)));
});

test('índice do degrau: só temas aprovados, em dia, e nenhum é assunto do 5º ano', () => {
  const mapa = montarDegraus();
  assert.deepEqual(ler('degraus.json'), mapa, 'rode node ferramentas/indice.js');
  const assuntos = new Set(ler('materias.json').materias.flatMap((m) => m.assuntos.map((a) => a.id)));
  for (const [cod, ids] of Object.entries(mapa)) {
    for (const id of ids) {
      assert.ok(!assuntos.has(id), id);
      const t = ler(`reforco/${id}.json`);
      assert.equal(t.revisada, true);
      assert.ok(t.questoes.filter((q) => q.descritor === cod).length >= 5, `${id} ${cod}`);
    }
  }
});

test('relatório leva o degrau à parte e o painel lê; dia de estudo contado uma vez', () => {
  const e = com(0);
  e.nome = 'Ana';
  concluirDegrau(e, 'LP-D1', { acertos: 3, total: 5, ids: [] }, '2027-02-01');
  marcarDia(e, '2027-02-01');
  marcarDia(e, '2027-02-01');
  assert.deepEqual(e.dias, ['2027-02-01']);
  const r = montarRelatorio(e, '2027-02-01');
  assert.deepEqual(r.dg['LP-D1'], [1, 3, 5, '2027-02-01']);
  assert.deepEqual(r.h, {});
  assert.deepEqual(recomposicao(r)[0].degrau, { rodadas: 1, acertos: 3, total: 5, data: '2027-02-01' });
});
