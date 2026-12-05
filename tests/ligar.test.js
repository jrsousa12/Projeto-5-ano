// Testes do motor "Ligue os pronomes" (#ligar/pronomes): fichas coerentes e rodadas sem par ambíguo.
import test from 'node:test';
import assert from 'node:assert/strict';
import { montarRodadaLigar, JOGOS_LIGAR } from '../app-aluna/js/motor/ligar-pares.js';
import { PESSOAS, RETO_OBLIQUO, TRATAMENTO, ABREVIACOES } from '../app-aluna/js/motor/fichas-ligar.js';
import { PRONOMES } from '../app-aluna/js/motor/fichas-jogos.js';
import { correta } from '../app-aluna/js/questoes/corrigir.js';

test('fichas: retos e oblíquos batem com a ficha dos jogos rápidos; nenhum oblíquo em dois retos', () => {
  const vistos = new Set();
  for (const [r, obs] of Object.entries(RETO_OBLIQUO)) {
    assert.ok(PRONOMES.Reto.includes(r), r);
    for (const o of obs) { assert.ok(PRONOMES.Oblíquo.includes(o), o); assert.ok(!vistos.has(o), `${o} repetido`); vistos.add(o); }
  }
  for (const lista of [PESSOAS, TRATAMENTO, ABREVIACOES]) {
    assert.equal(new Set(lista.map((p) => p[0])).size, lista.length);
    assert.equal(new Set(lista.map((p) => p[1])).size, lista.length);
  }
});

test('rodadas: 6 com tudo liberado, pares sem repetir lado, explicação e correção certa', () => {
  for (let k = 0; k < 50; k++) {
    const r = montarRodadaLigar();
    assert.equal(r.length, 6);
    for (const it of r) {
      assert.ok(it.pares.length >= 3 && it.pergunta && it.explica);
      assert.equal(new Set(it.pares.map((p) => p[0])).size, it.pares.length);
      assert.equal(new Set(it.pares.map((p) => p[1])).size, it.pares.length);
      assert.ok(correta({ tipo: 'ligar', pares: it.pares }, it.pares));
    }
  }
});

test('rodadas: só entram os assuntos liberados', () => {
  assert.equal(montarRodadaLigar((id) => id === 'lp-pronomes-retos').length, 2);
  assert.equal(montarRodadaLigar(() => false).length, 0);
  assert.deepEqual(JOGOS_LIGAR.pronomes.precisa, ['lp-pronomes-retos', 'lp-pronomes-obliquos', 'lp-pronomes-tratamento']);
});
