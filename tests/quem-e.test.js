// "Quem é este?" (#quemeeste): ficha coerente com os grupos do app, desenhos existentes e pontuação.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { QUEM_E, POR_QUE_GRUPO, CONFUNDE } from '../app-aluna/js/motor/fichas-quem-e.js';
import { ANIMAIS } from '../app-aluna/js/motor/fichas-jogos.js';
import { montarQuemE, montarRodadasQuemE, pontosQuemE, RODADAS_QUEM_E } from '../app-aluna/js/motor/quem-e.js';

test('quem é este: desenhos existem, nomes únicos, grupo igual ao dos outros jogos', () => {
  const nomes = QUEM_E.map((a) => a.nome);
  assert.equal(new Set(nomes).size, nomes.length);
  for (const a of QUEM_E) {
    assert.ok(existsSync(`app-aluna/img/ciencias/${a.img}.webp`), a.img);
    assert.ok(POR_QUE_GRUPO[a.grupo], a.grupo);
    const outro = Object.entries(ANIMAIS).find(([, g]) => g.animais.includes(a.nome));
    if (outro) assert.equal(outro[0], a.grupo, a.nome);
    assert.equal(new Set([a.nome, ...a.parecidos]).size, 4, `${a.nome}: 3 parecidos diferentes`);
    assert.match(a.foco, /^\d+% \d+%$/);
  }
  for (const [g, lista] of Object.entries(CONFUNDE)) assert.ok(lista.every((x) => x !== g && POR_QUE_GRUPO[x]), g);
});

test('quem é este: rodada com 4 nomes e 4 grupos, a certa entre eles', () => {
  for (const a of QUEM_E) {
    const r = montarQuemE(a);
    assert.equal(r.nomes.length, 4); assert.ok(r.nomes.includes(a.nome));
    assert.equal(new Set(r.grupos).size, 4); assert.ok(r.grupos.includes(a.grupo));
  }
  const rs = montarRodadasQuemE();
  assert.equal(rs.length, RODADAS_QUEM_E);
  assert.equal(new Set(rs.map((x) => x.nome)).size, RODADAS_QUEM_E);
});

test('quem é este: 1 ponto, meio com a lupa, 0 se errar nome ou grupo', () => {
  const r = montarQuemE(QUEM_E[0]);
  assert.equal(pontosQuemE(r, r.nome, r.grupo, false), 1);
  assert.equal(pontosQuemE(r, r.nome, r.grupo, true), 0.5);
  assert.equal(pontosQuemE(r, r.parecidos[0], r.grupo, false), 0);
  assert.equal(pontosQuemE(r, r.nome, 'Peixes' === r.grupo ? 'Aves' : 'Peixes', false), 0);
});
