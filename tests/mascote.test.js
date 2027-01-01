// O bichinho da aluna: nome limpo, troca do "Clau" nos textos, capivara desenhada e todos os prêmios vestidos.
import test from 'node:test';
import assert from 'node:assert/strict';
import { base } from '../app-aluna/js/estado.js';
import { limparNome, montarMascote, mascoteDe, trocarNome } from '../app-aluna/js/motor/mascote.js';
import { ACESSORIOS, EXPRESSOES } from '../app-aluna/js/clau-pecas.js';
import { capivaraSvg, capivaraCabeca } from '../app-aluna/js/capivara/index.js';
import { ENFEITES } from '../app-aluna/js/capivara/enfeites.js';
import { clau } from '../app-aluna/js/clau.js';
import { definirMascote } from '../app-aluna/js/mascote-atual.js';

test('quem nunca escolheu fica com a corujinha Clau; sem nome vale o do bichinho', () => {
  assert.deepEqual(mascoteDe(base()), { bicho: 'coruja', nome: 'Clau' });
  assert.deepEqual(montarMascote('capivara', '  '), { bicho: 'capivara', nome: 'Capi' });
  assert.deepEqual(montarMascote('dragão', 'bia'), { bicho: 'coruja', nome: 'Bia' });
  assert.equal(limparNome(' <b>pipoca</b> 123 '), 'Bpipocab');
  assert.equal(limparNome('maria flor do campo').length <= 12, true);
});

test('o nome troca só a palavra "Clau"', () => {
  assert.equal(trocarNome('A Clau e a Claudia. Clau!', 'Pipoca'), 'A Pipoca e a Claudia. Pipoca!');
  assert.equal(trocarNome('A Clau', 'Clau'), 'A Clau');
});

test('capivara: todos os prêmios da corujinha existem nela, em todas as expressões', () => {
  assert.deepEqual(Object.keys(ENFEITES).sort(), Object.keys(ACESSORIOS).sort());
  const vistos = new Set();
  for (const id of Object.keys(ACESSORIOS)) {
    const svg = capivaraSvg('feliz', 80, id);
    assert.ok(svg.startsWith('<svg xmlns=') && svg.endsWith('</svg>') && !svg.includes('undefined'), id);
    vistos.add(svg);
  }
  assert.equal(vistos.size, Object.keys(ACESSORIOS).length, 'cada prêmio muda o desenho');
  for (const exp of EXPRESSOES) assert.match(capivaraSvg(exp), new RegExp(`class="clau capivara clau-${exp}"`));
  assert.match(capivaraCabeca(), /viewBox="56 30 208 208"/);
});

test('clau() desenha o bichinho em uso, com o nome dado', () => {
  definirMascote({ bicho: 'capivara', nome: 'Pipoca' });
  assert.match(clau(), /aria-label="Pipoca, a capivara"/);
  definirMascote(null);
  assert.match(clau(), /aria-label="Clau, a corujinha"/);
});
