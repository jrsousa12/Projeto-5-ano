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

// Classifique os animais (#classifique): grupos sem animal repetido, nenhuma caixa vazia, figuras existentes.
import { existsSync } from 'node:fs';
import { TIPOS_CLASSIFIQUE, montarClassifique, montarRodadasClassifique, conferirClassifique, figuraAnimal, ANIMAIS_POR_RODADA, RODADAS_CLASSIFIQUE } from '../app-aluna/js/motor/classifique.js';
import { FIGURA_IMG } from '../app-aluna/js/motor/fichas-classifique.js';

test('classifique: cada animal está em um só grupo de cada tipo', () => {
  for (const [tipo, t] of Object.entries(TIPOS_CLASSIFIQUE)) {
    const todos = Object.values(t.grupos).flat();
    assert.equal(new Set(todos).size, todos.length, `${tipo}: animal repetido`);
    assert.ok(Object.keys(t.grupos).length >= t.caixas, tipo);
    assert.match(t.habilidade, /^EF0\dCI\d\d$/, tipo);
  }
});

test('classifique: rodada com 6 animais, todas as caixas com animal e gabarito certo', () => {
  for (const tipo of Object.keys(TIPOS_CLASSIFIQUE)) {
    for (let k = 0; k < 30; k++) {
      const r = montarClassifique(tipo);
      assert.equal(r.animais.length, ANIMAIS_POR_RODADA, tipo);
      assert.equal(new Set(r.animais.map((a) => a.nome)).size, ANIMAIS_POR_RODADA, tipo);
      r.grupos.forEach((g) => assert.ok(r.animais.some((a) => a.grupo === g), `${tipo}: caixa ${g} vazia`));
      r.animais.forEach((a) => assert.ok(TIPOS_CLASSIFIQUE[tipo].grupos[a.grupo].includes(a.nome)));
      const postos = Object.fromEntries(r.animais.map((a) => [a.nome, a.grupo]));
      assert.equal(conferirClassifique(r, postos).certa, true);
      const outro = r.grupos.find((g) => g !== r.animais[0].grupo);
      const ruim = conferirClassifique(r, { ...postos, [r.animais[0].nome]: outro });
      assert.equal(ruim.certa, false);
      assert.deepEqual(ruim.erros.map((e) => e.nome), [r.animais[0].nome]);
    }
  }
});

test('classifique: rodadas revezam os tipos liberados e as figuras existem', () => {
  const rs = montarRodadasClassifique(['coluna', 'alimentacao']);
  assert.equal(rs.length, RODADAS_CLASSIFIQUE);
  assert.deepEqual(new Set(rs.map((r) => r.tipo)), new Set(['coluna', 'alimentacao']));
  assert.deepEqual(montarRodadasClassifique([]), []);
  Object.values(FIGURA_IMG).forEach((f) => assert.ok(existsSync(`app-aluna/img/ciencias/${f}.webp`), f));
  assert.ok(figuraAnimal('sapo').img && figuraAnimal('leão').emoji);
});

// Palavra escondida (#palavraescondida)
import { PALAVRAS_ESCONDIDAS } from '../app-aluna/js/motor/fichas-palavra-escondida.js';
import { montarRodadaEscondida, acharEscondida, posicao, pedaco, RODADAS_ESCONDIDA, TIPOS_ESCONDIDA }
  from '../app-aluna/js/motor/palavra-escondida.js';

test('palavra escondida: ficha confere (escondidas existem, sem repetir, tipos válidos)', () => {
  assert.ok(PALAVRAS_ESCONDIDAS.length >= 30);
  assert.equal(new Set(PALAVRAS_ESCONDIDAS.map((x) => x.palavra)).size, PALAVRAS_ESCONDIDAS.length, 'palavra grande repetida');
  for (const item of PALAVRAS_ESCONDIDAS) {
    assert.equal(item.palavra, item.palavra.toLocaleUpperCase('pt-BR'), `${item.palavra} em maiúsculas`);
    assert.ok(item.escondidas.length >= 1 && item.escondidas.length <= 3, item.palavra);
    assert.equal(new Set(item.escondidas.map((e) => e.p.toLowerCase())).size, item.escondidas.length, `${item.palavra}: repetida`);
    for (const [k, e] of item.escondidas.entries()) {
      assert.ok(TIPOS_ESCONDIDA[e.tipo], `${item.palavra}: tipo ${e.tipo}`);
      assert.ok([...e.p].length >= 3 && [...e.p].length < [...item.palavra].length, `${item.palavra}: tamanho de ${e.p}`);
      if (e.tipo === 'nome') assert.match(e.p, /^\p{Lu}/u, `${e.p}: nome com maiúscula`);
      const pos = posicao(item, k);
      assert.ok(pos, `${e.p} não está dentro de ${item.palavra}`);
      assert.equal(acharEscondida(item, pos[0], pos[1]), k);
      assert.equal(acharEscondida(item, pos[1], pos[0]), k, 'ordem dos toques não importa');
    }
  }
});

test('palavra escondida: pedaço errado ou de 1 letra não conta; rodada sem repetir', () => {
  const sapato = PALAVRAS_ESCONDIDAS.find((x) => x.palavra === 'SAPATO');
  assert.equal(pedaco('SAPATO', 2, 2), '');
  assert.equal(acharEscondida(sapato, 2, 2), -1);
  assert.equal(acharEscondida(sapato, 0, 2), -1); // "sap"
  assert.equal(acharEscondida(sapato, 2, 5), 0); // "pato"
  let s = 7;
  const r = montarRodadaEscondida(() => (s = (s * 16807) % 2147483647) / 2147483647);
  assert.equal(r.length, RODADAS_ESCONDIDA);
  assert.equal(new Set(r.map((x) => x.palavra)).size, RODADAS_ESCONDIDA);
});
