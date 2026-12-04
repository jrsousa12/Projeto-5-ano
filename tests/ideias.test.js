// Testes do lote das 11 ideias (04/12), motores puros: jogo de pistas "Qual é?" (clima e animal) e jogos de
// ordem (fatos, cadeia alimentar, trem das frações) e Monte a palavra.
// Os jogos rápidos "AM ou ÃO?" e "Direito ou dever?" ficam em tests/jogos.test.js.
import test from 'node:test';
import assert from 'node:assert/strict';
import { JOGOS_PISTAS, montarRodadaPistas, RODADAS_PISTAS } from '../app-aluna/js/motor/pistas.js';
import { CLIMAS } from '../app-aluna/js/motor/climas.js';
import { criarSorteio } from '../app-aluna/js/motor/sorteio.js';
import { JOGOS_ORDEM, montarRodadaOrdem } from '../app-aluna/js/motor/ordem.js';
import { FATOS, CADEIAS } from '../app-aluna/js/motor/fichas-ordem.js';
import { sortearTrem } from '../app-aluna/js/motor/trem-fracoes.js';
import { sortearPalavra, montarRodadaPalavra, RODADAS_PALAVRA } from '../app-aluna/js/motor/monte-palavra.js';
import { conjugar } from '../app-aluna/js/motor/conjugar.js';

const semAcento = (t) => t.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();

test('pistas: 3 pistas por item, da ficha, sem entregar a resposta escrita', () => {
  for (const [tipo, j] of Object.entries(JOGOS_PISTAS)) {
    for (const [resp, pistas] of Object.entries(j.ficha)) {
      assert.equal(pistas.length, 3, `${tipo}: ${resp}`);
      assert.equal(new Set(pistas).size, 3, `${tipo}: ${resp}`);
      // A palavra principal da resposta (a última com 4+ letras: "semiárido", "altitude", "estrela") não aparece nas pistas.
      const chave = semAcento(resp.split(/[ -]/).filter((w) => w.length >= 4).pop());
      for (const p of pistas) assert.ok(!semAcento(p).includes(chave), `${tipo}: "${p}" entrega ${resp}`);
    }
  }
});

test('pistas: os climas são os 6 do mapa', () => {
  assert.deepEqual(Object.keys(JOGOS_PISTAS.clima.ficha).sort(), CLIMAS.map((c) => c.nome).sort());
});

test('pistas: rodada com itens sem repetir e 4 opções com a certa', () => {
  const s = criarSorteio(5);
  for (const tipo of Object.keys(JOGOS_PISTAS)) {
    for (let k = 0; k < 50; k++) {
      const r = montarRodadaPistas(tipo, () => s.inteiro(0, 999) / 1000);
      assert.equal(r.length, RODADAS_PISTAS);
      assert.equal(new Set(r.map((x) => x.resposta)).size, r.length);
      for (const it of r) {
        assert.equal(it.opcoes.length, 4);
        assert.equal(new Set(it.opcoes).size, 4);
        assert.ok(it.opcoes.includes(it.resposta));
      }
    }
  }
});

test('ordem: fichas sem item repetido; cadeias começam pela planta; anos dos fatos em ordem', () => {
  const PLANTAS = ['Capim', 'Folhas', 'Milho', 'Algas', 'Grama'];
  for (const f of FATOS) assert.equal(new Set(f.itens).size, f.itens.length, f.titulo);
  for (const c of CADEIAS) {
    assert.equal(new Set(c).size, c.length, c.join());
    assert.ok(PLANTAS.includes(c[0]) && c.slice(1).every((x) => !PLANTAS.includes(x)), `cadeia começa pelo produtor: ${c}`);
  }
  for (const f of FATOS) {
    const anos = f.itens.map((t) => Number((t.match(/\b(1\d{3})\b/) || [])[1])).filter(Boolean);
    assert.deepEqual(anos, [...anos].sort((a, b) => a - b), f.titulo);
  }
});

test('trem das frações: 4 frações diferentes, em ordem crescente, sem MMC (denominador comum da família)', () => {
  const s = criarSorteio(11);
  const al = () => s.inteiro(0, 9999) / 10000;
  for (let k = 0; k < 400; k++) {
    const t = sortearTrem(al, k % 2 === 0);
    const v = t.itens.map((x) => { const [n, d] = x.split('/').map(Number); assert.ok(n > 0 && n < d, x); return n / d; });
    assert.equal(v.length, 4);
    assert.equal(new Set(v).size, 4, t.itens.join());
    assert.ok(v.every((x, i) => i === 0 || x > v[i - 1]), t.itens.join());
    assert.ok(t.explica.endsWith(t.itens.join(' < ')), t.explica);
  }
});

test('ordem: rodadas de cada jogo com itens e explicação', () => {
  for (const tipo of Object.keys(JOGOS_ORDEM)) {
    const r = montarRodadaOrdem(tipo);
    assert.ok(r.length >= 4, tipo);
    for (const it of r) assert.ok(it.itens.length >= 3 && it.explica && it.pergunta, tipo);
  }
});

test('monte a palavra: radical + terminação = forma conjugada; 4 terminações diferentes com a certa', () => {
  const s = criarSorteio(21);
  const al = () => s.inteiro(0, 9999) / 10000;
  for (let k = 0; k < 500; k++) {
    const it = sortearPalavra(al);
    assert.equal(it.radical + it.terminacao, conjugar(it.verbo, it.tempo, it.pessoa), it.forma);
    assert.equal(it.forma, it.radical + it.terminacao);
    assert.equal(it.opcoes.length, 4, it.forma);
    assert.equal(new Set(it.opcoes).size, 4, it.opcoes.join());
    assert.ok(it.opcoes.includes(it.terminacao));
  }
  const r = montarRodadaPalavra(al);
  assert.equal(new Set(r.map((x) => x.forma)).size, RODADAS_PALAVRA);
});
