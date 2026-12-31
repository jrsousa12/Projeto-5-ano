// Motor do Desafio da Clau (app-aluna/js/motor/chefao.js) e ficha dos chefões.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { montarChefao, vidaDoChefao, aindaDa, metaPara, registrarChefao, trofeus, TOTAL_CHEFAO, META_CHEFAO } from '../app-aluna/js/motor/chefao.js';
import { CHEFOES, chefaoDe } from '../app-aluna/js/motor/fichas-chefao.js';
import { novasMedalhas } from '../app-aluna/js/motor/medalhas.js';
import { base } from '../app-aluna/js/estado.js';
import { readFileSync } from 'node:fs';

const semente = (s = 3) => () => { s = (s * 1103515245 + 12345) % 2147483648; return s / 2147483648; };
const grupo = (aid, n) => ({ aid, questoes: Array.from({ length: n }, (_, k) => ({ id: `${aid}-${k}` })) });

test('chefão: 15 questões espalhadas pelos assuntos, sem repetir', () => {
  const itens = montarChefao([grupo('a', 10), grupo('b', 10), grupo('c', 2)], semente());
  assert.equal(itens.length, TOTAL_CHEFAO);
  assert.equal(new Set(itens.map((x) => x.id)).size, TOTAL_CHEFAO);
  assert.equal(itens.filter((x) => x.assunto === 'c').length, 2);
});

test('chefão: corações, chance de vencer e meta proporcional', () => {
  assert.equal(META_CHEFAO, 12);
  assert.equal(vidaDoChefao(0), 12);
  assert.equal(vidaDoChefao(12), 0);
  assert.equal(vidaDoChefao(15), 0);
  assert.equal(aindaDa(9, 12, 15), true);
  assert.equal(aindaDa(8, 12, 15), false);
  assert.equal(metaPara(15), 12);
  assert.equal(metaPara(10), 8);
  assert.equal(metaPara(1), 1);
});

test('chefão: registra tentativa, vitória, recorde, troféu e medalha', () => {
  const e = base();
  let r = registrarChefao(e, 'portugues', 10, 15, '2026-12-06');
  assert.deepEqual([r.venceu, r.primeira, r.recorde], [false, false, true]);
  assert.equal(novasMedalhas(e, '2026-12-06').some((m) => m.id === 'chefao'), false);
  r = registrarChefao(e, 'portugues', 12, 15, '2026-12-06');
  assert.deepEqual([r.venceu, r.primeira, r.recorde], [true, true, true]);
  r = registrarChefao(e, 'portugues', 13, 15, '2026-12-07');
  assert.deepEqual([r.venceu, r.primeira], [true, false]);
  assert.deepEqual(e.chefoes.portugues, { melhor: 13, tentativas: 3, vitorias: 2, venceuEm: '2026-12-06', total: 15 });
  assert.deepEqual(trofeus(e), ['portugues']);
  assert.equal(novasMedalhas(e, '2026-12-07').some((m) => m.id === 'chefao'), true);
});

test('ficha: um chefão para cada matéria com prova', () => {
  const materias = JSON.parse(readFileSync(new URL('../app-aluna/conteudo/materias.json', import.meta.url))).materias;
  for (const m of materias.filter((x) => x.temProva && x.assuntos.length)) {
    assert.ok(CHEFOES[m.id], `falta chefão para ${m.id}`);
  }
  for (const c of Object.values(CHEFOES)) assert.ok(c.nome && c.emoji && c.grito);
  assert.equal(chefaoDe('xx').nome, 'Chefão');
});
