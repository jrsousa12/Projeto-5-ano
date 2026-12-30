// Motores que vieram do Ler e Brincar (30/12): dourado, reta, gráfico, pontuação, escrita, jornada, semana, equilíbrio, elogios e ícones.
import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { montarRodadaDourado, juntar, separar, decompor, contarPecas, milhar } from '../app-aluna/js/motor/dourado.js';
import { montarRodadaReta, rotulo } from '../app-aluna/js/motor/reta-jogo.js';
import { ESCALAS } from '../app-aluna/js/motor/fichas-reta.js';
import { montarRodadaGrafico } from '../app-aluna/js/motor/grafico-jogo.js';
import { errosFigura } from '../app-aluna/js/figuras/index.js';
import { montarRodadaPontuacao } from '../app-aluna/js/motor/pontuacao.js';
import { SINAIS, FRASES_PONTUACAO, EFEITOS_PONTUACAO } from '../app-aluna/js/motor/fichas-pontuacao.js';
import { lerMolde, montarRodadaEscrita } from '../app-aluna/js/motor/escrita.js';
import { FAMILIAS } from '../app-aluna/js/motor/fichas-escrita.js';
import { posicao, visitar, totalEstrelas } from '../app-aluna/js/motor/jornada.js';
import { semana, recordeDias, fraseSemana } from '../app-aluna/js/motor/semana.js';
import { equilibrar } from '../app-aluna/js/util/equilibrio.js';
import { elogio } from '../app-aluna/js/motor/clau-falas.js';
import { desenhoDe, partir } from '../app-aluna/js/icones.js';
import { TELA, FIGURAS } from '../app-aluna/js/icones-mapa.js';
import { resumoSemana, textoSemana } from '../painel-professor/js/resumo-semana.js';

const VEZES = 300;
const semRepetir = (l) => new Set(l.map(String)).size === l.length;
const boasOpcoes = (r) => { assert.ok(r.opcoes.includes(r.certa), JSON.stringify(r)); assert.ok(semRepetir(r.opcoes) && r.opcoes.length >= 3, JSON.stringify(r)); };

test('dourado: peças sempre valem o número e as opções não repetem', () => {
  assert.equal(milhar(2405), '2 405');
  assert.equal(decompor(2405), '2 × 1 000 + 4 × 100 + 5 × 1');
  assert.equal(contarPecas({ m: 0, c: 1, d: 3, u: 0 }), '1 placa e 3 barras');
  for (let i = 0; i < VEZES; i++) {
    for (const r of montarRodadaDourado()) {
      assert.equal(juntar(separar(r.numero)), r.numero);
      if (r.mesa) { assert.equal(juntar(r.mesa), r.numero); boasOpcoes({ ...r, certa: r.numero }); }
      if (r.tipo === 'trocar') assert.ok(Object.values(r.mesa).some((x) => x > 9) && Object.values(r.mesa).every((x) => x >= 0));
    }
  }
});

test('reta: rótulos sem erro de arredondamento e resposta dentro da reta', () => {
  assert.equal(rotulo({ passo: 1, div: 10 }, 20, 7), '2,7');
  assert.equal(rotulo({ passo: 1000, div: 1 }, 10, 2), '12 000');
  assert.equal(rotulo({ partes: 4 }, 0, 3), '3/4');
  assert.equal(rotulo({ partes: 4 }, 0, 8), '2');
  assert.ok(Object.values(ESCALAS).flat().every((e) => e.marcas <= 10));
  for (let i = 0; i < VEZES; i++) {
    for (const r of montarRodadaReta()) {
      assert.ok(r.certa >= 0 && r.certa < r.nomes.length && semRepetir(r.nomes), JSON.stringify(r));
      assert.ok(!r.escritos.includes(r.certa), 'a resposta não pode estar escrita na reta');
      assert.ok(r.escritos.length >= 1);
      if (r.opcoes) boasOpcoes(r);
      if (r.modo === 'pulos') assert.notEqual(r.sapo, r.certa);
    }
  }
});

test('gráfico: figuras válidas e certa entre as opções', () => {
  for (let i = 0; i < VEZES; i++) {
    for (const r of montarRodadaGrafico()) { assert.deepEqual(errosFigura(r.figura), []); boasOpcoes(r); }
  }
});

test('pontuação e escrita: fichas completas', () => {
  for (const [frase, certa, erradas] of FRASES_PONTUACAO) {
    assert.equal(frase.split('___').length, 2, frase);
    assert.ok(SINAIS[certa] && [...erradas].every((s) => SINAIS[s]) && !erradas.includes(certa) && erradas.length === 3, frase);
  }
  EFEITOS_PONTUACAO.forEach(([f, , certa, erradas]) => assert.ok(erradas.length === 3 && !erradas.includes(certa), f));
  for (const f of FAMILIAS) for (const m of f.palavras) assert.ok(f.opcoes.includes(lerMolde(m).certa), m);
  assert.deepEqual(lerMolde('ga[rr]afa 🍾'), { antes: 'ga', certa: 'rr', depois: 'afa', figura: '🍾' });
  for (let i = 0; i < VEZES; i++) {
    const p = montarRodadaPontuacao();
    assert.equal(p.length, 8);
    p.forEach(boasOpcoes);
    assert.equal(new Set(montarRodadaEscrita().map((x) => x.familia)).size, 8);
  }
});

test('jornada: 1 estrela = 1 casinha, trecho novo dá festa uma vez', () => {
  const e = { assuntos: { a: { estrelas: 3 }, b: { estrelas: 3 }, c: {} }, jornada: null };
  assert.equal(totalEstrelas(e), 6);
  assert.deepEqual([visitar(e).casa, visitar(e).saiDe, visitar(e).atravessou], [6, 6, null]);
  e.assuntos.c.estrelas = 3; e.assuntos.d = { estrelas: 2 };
  const v = visitar(e);
  assert.deepEqual([v.trecho, v.casa, v.saiDe, v.atravessou.nome], [1, 1, 0, 'Floresta']);
  assert.equal(visitar(e).atravessou, null);
  assert.equal(posicao(60).paisagem.nome, 'Floresta');
});

test('semana: 7 dias, recorde e frase sem cobrança', () => {
  const dias = ['2026-12-20', '2026-12-21', '2026-12-22', '2026-12-29'];
  const s = semana(dias, '2026-12-30');
  assert.deepEqual(s.map((d) => d.feito), [false, false, false, false, false, true, false]);
  assert.equal(s[6].nome, 'quarta');
  assert.equal(recordeDias(dias), 3);
  assert.match(fraseSemana(dias, '2026-12-30'), /chegar a 2 dias/);
  assert.match(fraseSemana([], '2026-12-30'), /primeiro foguinho/);
});

test('equilíbrio: a certa passa por todos os lugares e não repete o último', () => {
  const memoria = {};
  const lugares = Array.from({ length: 40 }, () => equilibrar(['certa', 'x', 'y', 'z'], Math.random, memoria).indexOf('certa'));
  assert.deepEqual([0, 1, 2, 3].map((l) => lugares.filter((x) => x === l).length), [10, 10, 10, 10]);
});

test('elogios: não repete os 8 últimos', () => {
  const l = Array.from({ length: 60 }, () => elogio());
  l.forEach((x, i) => assert.ok(!l.slice(Math.max(0, i - 8), i).includes(x), x));
});

test('ícones: todo emoji do mapa tem desenho e emoji composto não quebra', () => {
  const pasta = fileURLToPath(new URL('../app-aluna/img/icones/', import.meta.url));
  Object.values(TELA).forEach((n) => assert.ok(existsSync(`${pasta}${n}.svg`), n));
  Object.values(FIGURAS).forEach((n) => assert.ok(existsSync(`${pasta}${n}.webp`), n));
  assert.equal(partir('Sem desenho: 👨‍🏫 e ★'), null);
  assert.deepEqual(partir('Oi ✏️!').map((p) => p.emoji || p), ['Oi ', '✏️', '!']);
  assert.match(desenhoDe('🦉'), /clau\.svg$/);
  assert.equal(desenhoDe('🧒🏽'), '', 'com cor de pele fica o emoji');
});

test('resumo da semana: conta só os 7 dias e separa o que foi bem do que rever', () => {
  const r = { d: '2026-12-30', s: ['2026-12-10', '2026-12-28', '2026-12-30'], c: { a: 2 },
    r: [['2026-12-10', 'velho', 0, 10], ['2026-12-28', 'a', 4, 10], ['2026-12-30', 'b', 9, 10]] };
  const t = textoSemana('Ana', resumoSemana(r, (x) => `Assunto ${x}`));
  assert.match(t, /24\/12 a 30\/12/);
  assert.match(t, /2 dias e fez 2 práticas, com 65% de acertos/);
  assert.match(t, /Foi bem em: Assunto b\./);
  assert.match(t, /Vale rever: Assunto a\./);
  assert.doesNotMatch(t, /velho/);
});
