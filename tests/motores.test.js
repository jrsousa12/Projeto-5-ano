// Testes dos motores puros (revisão, prática, estrelas, medalhas, correção, datas).
import test from 'node:test';
import assert from 'node:assert/strict';
import { base } from '../app-aluna/js/estado.js';
import { registrarResposta, paraRevisarHoje, habilidadesFracas } from '../app-aluna/js/motor/revisao.js';
import { montarPratica, montarPraticaMista, SORTEADAS } from '../app-aluna/js/motor/sessao.js';
import { estrelasDe, registrarRodada } from '../app-aluna/js/motor/estrelas.js';
import { novasMedalhas } from '../app-aluna/js/motor/medalhas.js';
import { correta, porqueErrou, respostaCerta } from '../app-aluna/js/questoes/corrigir.js';
import { somarDias, sequenciaDias, diasEntre } from '../app-aluna/js/util/datas.js';

const q = { id: 'x-q01', tipo: 'multipla', habilidade: 'EF35LP14', alternativas: ['a', 'b', 'c'], porque: ['pb', 'pc'] };

test('datas: soma, diferença e sequência', () => {
  assert.equal(somarDias('2026-12-31', 1), '2027-01-01');
  assert.equal(diasEntre('2026-12-02', '2026-12-07'), 5);
  assert.equal(sequenciaDias(['2026-12-01', '2026-12-02', '2026-12-03'], '2026-12-03'), 3);
  assert.equal(sequenciaDias(['2026-12-01', '2026-12-02'], '2026-12-03'), 2);
});

test('revisão espaçada: erro entra, 2 acertos seguidos tiram do caderno', () => {
  const e = base();
  registrarResposta(e, q, 'x', false, '2026-12-02');
  assert.equal(e.caderno['x-q01'].proxima, '2026-12-03');
  assert.deepEqual(paraRevisarHoje(e, '2026-12-02'), []);
  assert.equal(paraRevisarHoje(e, '2026-12-03').length, 1);
  // Filtro por assuntos (revisão do dia só com a próxima prova)
  assert.equal(paraRevisarHoje(e, '2026-12-03', ['x']).length, 1);
  assert.equal(paraRevisarHoje(e, '2026-12-03', ['outro']).length, 0);
  assert.equal(paraRevisarHoje(e, '2026-12-03', []).length, 1); // lista vazia = sem filtro
  registrarResposta(e, q, 'x', true, '2026-12-03');
  assert.equal(e.caderno['x-q01'].proxima, '2026-12-06');
  registrarResposta(e, q, 'x', true, '2026-12-06');
  assert.equal(e.caderno['x-q01'], undefined);
  assert.equal(e.cadernoLimpos, 1);
  assert.equal(e.habilidades.EF35LP14.acertos, 2);
  assert.equal(habilidadesFracas(e)[0].cod, 'EF35LP14');
});

test('prática: começa pelo caderno e não repete questões', () => {
  const qs = Array.from({ length: 15 }, (_, i) => ({ id: `q${i}` }));
  const e = base();
  e.caderno.q7 = { proxima: '2026-12-01' };
  e.questoes.q0 = { vistas: 5, acertos: 5, erros: 0 };
  const ids = montarPratica(qs, e, 10, () => 0.3);
  assert.equal(ids.length, 10);
  assert.equal(new Set(ids).size, 10);
  assert.ok(ids.includes('q7'));
  assert.ok(!ids.includes('q0'));
});

test('prática mista: até 3 sorteadas + escritas, sem repetir', () => {
  const escritas = Array.from({ length: 15 }, (_, i) => ({ id: `q${i}` }));
  const sorteadas = Array.from({ length: 6 }, (_, i) => ({ id: `s${i}` }));
  const ids = montarPraticaMista(escritas, sorteadas, base(), 10, () => 0.3);
  assert.equal(ids.length, 10);
  assert.equal(new Set(ids).size, 10);
  assert.equal(ids.filter((x) => x.startsWith('s')).length, SORTEADAS);
  // assunto sem sorteadas: rodada só com escritas
  assert.equal(montarPraticaMista(escritas, [], base(), 10, () => 0.3).length, 10);
});

test('estrelas e medalhas', () => {
  assert.deepEqual([estrelasDe(0.4), estrelasDe(0.5), estrelasDe(0.7), estrelasDe(0.95)], [0, 1, 2, 3]);
  const e = base();
  const r = registrarRodada(e, 'x', 9, 10, '2026-12-02');
  assert.equal(r.estrelas, 3);
  const ids = novasMedalhas(e, '2026-12-02').map((m) => m.id);
  assert.ok(ids.includes('primeiro-passo') && ids.includes('tres-estrelas'));
  assert.equal(novasMedalhas(e, '2026-12-02').length, 0);
});

test('correção de todos os tipos', () => {
  assert.ok(correta(q, 'a'));
  assert.ok(!correta(q, 'b'));
  assert.equal(porqueErrou(q, 'c'), 'pc');
  assert.ok(correta({ tipo: 'vf', resposta: false }, false));
  const lig = { tipo: 'ligar', pares: [['eu', '1ª'], ['tu', '2ª']] };
  assert.ok(correta(lig, [['tu', '2ª'], ['eu', '1ª']]));
  assert.ok(!correta(lig, [['tu', '1ª'], ['eu', '2ª']]));
  const ord = { tipo: 'ordenar', itens: ['a', 'b', 'c'] };
  assert.ok(correta(ord, ['a', 'b', 'c']));
  assert.ok(!correta(ord, ['b', 'a', 'c']));
  assert.equal(respostaCerta(ord), 'a → b → c');
});

test('amostra-questoes: gera o relatório só com as questões pedidas (--desde)', async () => {
  const { execFileSync } = await import('node:child_process');
  const { readFileSync } = await import('node:fs');
  const saida = execFileSync('node', ['ferramentas/amostra-questoes.js', 'lp-verbos-1conj', '3', '--desde', '21'], { encoding: 'utf8' });
  assert.match(saida, /OK: relatorios\/amostra-questoes\.md/);
  const ids = [...readFileSync('relatorios/amostra-questoes.md', 'utf8').matchAll(/\*\*lp-verbos-1conj-q(\d+)\*\*/g)].map((m) => Number(m[1]));
  assert.equal(ids.length, 3);
  assert.ok(ids.every((n) => n >= 21));
});

test('metas: 80% nas últimas 10 questões decide 🟢 🟡 🔴', async () => {
  const { situacaoHabilidade, juntarRecente } = await import('../app-aluna/js/motor/metas.js');
  assert.equal(situacaoHabilidade(0, 0, '').nivel, 'progresso');
  assert.equal(situacaoHabilidade(3, 0, '111').nivel, 'progresso'); // poucas questões
  assert.equal(situacaoHabilidade(5, 0, '11111').nivel, 'dominada');
  assert.equal(situacaoHabilidade(8, 2, '1111111100').nivel, 'dominada'); // 8 de 10 = 80%
  assert.equal(situacaoHabilidade(7, 3, '1111111000').nivel, 'progresso'); // 70%
  assert.equal(situacaoHabilidade(2, 3, '10100').nivel, 'atencao'); // 40%
  assert.equal(situacaoHabilidade(1, 3).nivel, 'atencao'); // dados antigos, sem janela
  assert.equal(situacaoHabilidade(20, 0, '0000011111').taxa, 0.5); // só vale a janela
  assert.equal(juntarRecente('1'.repeat(10), false), '1'.repeat(9) + '0');
});

test('metas: registrarResposta guarda a janela e o relatório leva', async () => {
  const { montarRelatorio } = await import('../app-aluna/js/motor/relatorio.js');
  const e = base();
  for (let i = 0; i < 12; i++) registrarResposta(e, { ...q, id: `x-q${i}` }, 'lp-x', i % 2 === 0, '2026-12-01');
  assert.equal(e.habilidades.EF35LP14.recentes.length, 10);
  assert.equal(habilidadesFracas(e)[0].meta.n, 10);
  assert.equal(montarRelatorio(e, '2026-12-01').h.EF35LP14[2], e.habilidades.EF35LP14.recentes);
});
