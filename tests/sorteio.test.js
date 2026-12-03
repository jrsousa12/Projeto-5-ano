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
