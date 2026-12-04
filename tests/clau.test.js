import test from 'node:test';
import assert from 'node:assert/strict';
import { clau, definirAcessorio } from '../app-aluna/js/clau.js';
import { EXPRESSOES, ACESSORIOS } from '../app-aluna/js/clau-pecas.js';
import { reacao, saudacao } from '../app-aluna/js/motor/clau-falas.js';
import { acessoriosLiberados, acessorioEscolhido, escolherAcessorio } from '../app-aluna/js/motor/clau-visual.js';
import { MEDALHAS } from '../app-aluna/js/motor/medalhas.js';
import { base } from '../app-aluna/js/estado.js';

test('clau: todas as expressões desenham um SVG; expressão desconhecida vira normal', () => {
  for (const e of EXPRESSOES) assert.match(clau(e), new RegExp(`<svg class="clau clau-${e}"`));
  assert.match(clau('inexistente'), /clau-normal/);
});

test('clau: acessório por parâmetro e pelo padrão global', () => {
  assert.ok(clau('feliz', 64, 'coroa').includes(ACESSORIOS.coroa.desenho));
  definirAcessorio('capelo');
  assert.ok(clau('feliz').includes(ACESSORIOS.capelo.desenho));
  definirAcessorio('nao-existe');
  assert.ok(clau('feliz').includes(ACESSORIOS.laco.desenho));
});

test('acessórios: cada um aponta para uma medalha que existe', () => {
  for (const a of Object.values(ACESSORIOS)) if (a.medalha) assert.ok(MEDALHAS.some((m) => m.id === a.medalha), a.medalha);
});

test('acessórios: só os ganhos podem ser escolhidos; sem medalha volta ao laço', () => {
  const e = base();
  assert.deepEqual(acessoriosLiberados(e), ['laco']);
  assert.equal(escolherAcessorio(e, 'coroa'), false);
  e.medalhas.leitora = '2026-12-04';
  assert.equal(escolherAcessorio(e, 'oculos'), true);
  assert.equal(acessorioEscolhido(e), 'oculos');
  delete e.medalhas.leitora;
  assert.equal(acessorioEscolhido(e), 'laco');
});

test('falas: acerto, sequência, erro e erros seguidos', () => {
  assert.equal(reacao(true, 1, 0, 0).exp, 'feliz');
  assert.equal(reacao(true, 3, 0, 0).exp, 'festa');
  assert.match(reacao(true, 10, 0, 0).texto, /10|!|🚀|🔥|🌟/);
  assert.equal(reacao(false, 0, 1, 0).exp, 'triste');
  assert.equal(reacao(false, 0, 2, 0).exp, 'incentivando');
  assert.ok(!reacao(true, 5, 0, 0.99).texto.includes('{n}'));
});

test('falas: boas-vindas conforme a pausa e a sequência de dias', () => {
  assert.equal(saudacao('Ana', 0, 0, 0).exp, 'feliz');
  assert.equal(saudacao('Ana', 0, 4, 0).exp, 'festa');
  assert.match(saudacao('Ana', 0, 4, 0).texto, /4 dias/);
  assert.equal(saudacao('Ana', 5, 0, 0).exp, 'surpresa');
  assert.ok(saudacao('Ana', 5, 0, 0.99).texto.includes('Ana'));
});
