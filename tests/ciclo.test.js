// "Ciclo de vida do sapo" (#ciclo): ficha coerente e rodadas bem montadas.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { ETAPAS_CICLO, PRECISA_CICLO } from '../app-aluna/js/motor/fichas-ciclo.js';
import { montarRodadasCiclo, proximaCerta, RODADAS_CICLO } from '../app-aluna/js/motor/ciclo-vida.js';
import { desenhoEtapa } from '../app-aluna/js/telas/ciclo-desenhos.js';

test('ciclo: 4 etapas na ordem ovos → girino → pernas → adulto, cada uma com desenho', () => {
  assert.deepEqual(ETAPAS_CICLO.map((e) => e.id), ['ovos', 'girino', 'pernas', 'adulto']);
  for (const e of ETAPAS_CICLO) assert.match(desenhoEtapa(e.id), /^<svg[\s\S]*<\/svg>$/);
  assert.ok(PRECISA_CICLO.length);
});

test('ciclo: perguntas com 3 alternativas diferentes, porquê e sem "metamorfose" na pergunta', () => {
  for (const e of ETAPAS_CICLO) {
    assert.ok(e.perguntas.length >= 2, e.id);
    for (const q of e.perguntas) {
      assert.equal(new Set(q.alt).size, 3, q.p);
      assert.ok(q.porque.length > 20, q.p);
      assert.doesNotMatch(q.p + q.alt.join(' '), /metamorfose/i, 'metamorfose é só curiosidade');
    }
  }
});

test('ciclo: rodadas = uma por etapa + ordem; opções têm a certa; ordem nunca vem pronta', () => {
  for (let s = 0; s < 50; s++) {
    let x = s + 1;
    const aleatorio = () => ((x = (x * 9301 + 49297) % 233280) / 233280);
    const itens = montarRodadasCiclo(aleatorio);
    assert.equal(itens.length, RODADAS_CICLO);
    itens.slice(0, 4).forEach((it, k) => { assert.equal(it.etapa, ETAPAS_CICLO[k].id); assert.ok(it.opcoes.includes(it.certa)); });
    const ordem = itens[4].embaralhadas;
    assert.deepEqual([...ordem].sort(), ETAPAS_CICLO.map((e) => e.id).sort());
    assert.notDeepEqual(ordem, ETAPAS_CICLO.map((e) => e.id));
  }
  assert.equal(proximaCerta([]), 'ovos');
  assert.equal(proximaCerta(['ovos', 'girino']), 'pernas');
});
