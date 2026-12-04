// Testes das questões com números sorteados: formato, contas certas (pelo conferidor) e troca de gabarito detectada.
import test from 'node:test';
import assert from 'node:assert/strict';
import { criarSorteio, montarQuestao, questoesSorteadas } from '../app-aluna/js/motor/sorteio.js';
import { MODELOS } from '../app-aluna/js/motor/modelos-matematica.js';
import { CONTAS } from '../app-aluna/js/motor/contas-sorteadas.js';
import { conferirQuestao } from '../ferramentas/lib/conferir-contas.js';
import { materias } from '../ferramentas/lib/arquivos.js';

const RODADAS = 150;

test('sorteio com semente repete os mesmos números', () => {
  const a = questoesSorteadas('ma-quatro-operacoes', { quantas: 6, semente: 42 });
  const b = questoesSorteadas('ma-quatro-operacoes', { quantas: 6, semente: 42 });
  assert.deepEqual(a, b);
  assert.notDeepEqual(a, questoesSorteadas('ma-quatro-operacoes', { quantas: 6, semente: 43 }));
});

test('ficha de modelos: assunto, habilidade e conta existem', () => {
  const ms = materias().find((m) => m.id === 'matematica').assuntos;
  for (const m of MODELOS) {
    const a = ms.find((x) => x.id === m.assunto);
    assert.ok(a, `${m.id}: assunto ${m.assunto}`);
    assert.ok(a.habilidades.includes(m.habilidade), `${m.id}: habilidade ${m.habilidade}`);
    assert.ok(CONTAS[m.conta], `${m.id}: conta ${m.conta}`);
    assert.ok([1, 2, 3].includes(m.nivel));
  }
});

test(`${RODADAS} sorteios por modelo: formato certo e contas que fecham`, () => {
  for (const m of MODELOS) {
    const s = criarSorteio(m.id.length * 1000);
    for (let i = 0; i < RODADAS; i++) {
      const q = montarQuestao(m, s);
      const alt = q.alternativas;
      assert.ok(alt.length >= 3 && alt.length <= 4, `${q.id}: ${alt.length} alternativas`);
      assert.equal(new Set(alt).size, alt.length, `${q.id}: alternativas repetidas ${alt}`);
      assert.equal(q.porque.length, alt.length - 1);
      assert.ok(!/\{\w+\}/.test(q.enunciado), `${q.id}: sobrou marcador no enunciado`);
      if (q.tipo === 'lacuna') assert.ok(q.enunciado.includes('___'));
      assert.deepEqual(conferirQuestao(q), [], `${q.id}: ${q.enunciado} → ${alt.join(' | ')}`);
    }
  }
});

test('o conferidor percebe quando o gabarito de uma questão sorteada é trocado', () => {
  for (const m of MODELOS) {
    const s = criarSorteio(7);
    for (let i = 0; i < 30; i++) {
      const q = montarQuestao(m, s);
      const trocada = { ...q, alternativas: [q.alternativas[1], q.alternativas[0], ...q.alternativas.slice(2)] };
      assert.ok(conferirQuestao(trocada).length > 0, `${q.id}: troca não percebida (${q.alternativas.join(' | ')})`);
    }
  }
});

test('nível do livro: soma com o mesmo número de algarismos das parcelas', () => {
  const s = criarSorteio(3);
  const m = MODELOS.find((x) => x.id === 'rodovia');
  for (let i = 0; i < 100; i++) assert.ok(montarQuestao(m, s).alternativas[0].replace(/\D/g, '').length <= 5);
});

// Verbos sorteados (Português): conjugação conferida com as tabelas do livro e questões bem formadas.
import { conjugar, imperativo, nominais, temposDaForma } from '../app-aluna/js/motor/conjugar.js';
import { MODELOS_VERBOS } from '../app-aluna/js/motor/modelos-verbos.js';
import { montarVerbo } from '../app-aluna/js/motor/verbos-sorteados.js';

test('verbos: conjugação regular, pôr e derivados, auxiliares e imperativo', () => {
  const linha = (v, t) => [0, 1, 2, 3, 4, 5].map((p) => conjugar(v, t, p)).join(' ');
  assert.equal(linha('cantar', 'ind-imperf'), 'cantava cantavas cantava cantávamos cantáveis cantavam');
  assert.equal(linha('vender', 'sub-imperf'), 'vendesse vendesses vendesse vendêssemos vendêsseis vendessem');
  assert.equal(linha('partir', 'ind-perf'), 'parti partiste partiu partimos partistes partiram');
  assert.equal(linha('falar', 'ind-futpret'), 'falaria falarias falaria falaríamos falaríeis falariam');
  assert.equal(linha('pôr', 'sub-fut'), 'puser puseres puser pusermos puserdes puserem');
  assert.equal(conjugar('compor', 'ind-perf', 2), 'compôs');
  assert.equal(conjugar('repor', 'ind-pres', 5), 'repõem');
  assert.equal(linha('estar', 'ind-pres'), 'estou estás está estamos estais estão');
  assert.equal([0, 1, 2, 3, 4].map((p) => imperativo('cantar', true, p)).join(' '), 'canta cante cantemos cantai cantem');
  assert.equal([0, 1, 2, 3, 4].map((p) => imperativo('partir', false, p)).join(' '), 'partas parta partamos partais partam');
  assert.equal(imperativo('pôr', true, 0), 'põe');
  assert.deepEqual(nominais('compor'), { infinitivo: 'compor', gerundio: 'compondo', participio: 'composto' });
  assert.deepEqual(temposDaForma('cantar', 'cantamos'), ['ind-pres', 'ind-perf']);
});

test('verbos: questões sorteadas bem formadas (1ª certa, sem repetir, um "porque" por errada)', () => {
  const s = criarSorteio(1);
  for (let k = 0; k < 200; k++) {
    for (const m of MODELOS_VERBOS) {
      const q = montarVerbo(m, s);
      assert.ok(q.alternativas.length >= 3 && q.alternativas.length <= 4, q.id);
      assert.equal(new Set(q.alternativas).size, q.alternativas.length, q.id);
      assert.equal(q.porque.length, q.alternativas.length - 1, q.id);
      if (q.tipo === 'lacuna') assert.equal((q.enunciado.match(/___/g) || []).length, 1, q.id);
    }
  }
  const a = questoesSorteadas('lp-verbo-por', { semente: 9 });
  assert.deepEqual(a, questoesSorteadas('lp-verbo-por', { semente: 9 }));
  assert.ok(a.length >= 5 && a.every((q) => q.id.startsWith('lp-verbo-por-qs-')));
});

test('verbos: cada modelo usa uma habilidade do seu assunto (materias.json)', async () => {
  const { readFileSync } = await import('node:fs');
  const ms = JSON.parse(readFileSync(new URL('../app-aluna/conteudo/materias.json', import.meta.url))).materias;
  const habs = Object.fromEntries(ms.flatMap((m) => m.assuntos.map((a) => [a.id, a.habilidades])));
  for (const m of MODELOS_VERBOS) assert.ok(habs[m.assunto]?.includes(m.habilidade), `${m.assunto}/${m.id}: ${m.habilidade}`);
});
