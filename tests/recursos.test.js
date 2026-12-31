// Testes dos recursos de 04/12: desafio contra o relógio, atividades em casa, planilhas do painel
// e ajustes de questões do professor (motores puros).
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { base } from '../app-aluna/js/estado.js';
import { itemDaQuestao, montarDesafio, questoesRapidas } from '../app-aluna/js/motor/desafio.js';
import { atividadesDaMateria, alternarCasa, feitasEmCasa } from '../app-aluna/js/motor/casa.js';
import { questaoProfValida, ajustesValidos, limparAjustes, aplicarAjustes, novoIdQuestao } from '../app-aluna/js/motor/ajustes-professor.js';
import { montarRelatorio } from '../app-aluna/js/motor/relatorio.js';
import { correta } from '../app-aluna/js/questoes/corrigir.js';
import { planilhaAssuntos, planilhaHabilidades, paraCsv } from '../painel-professor/js/planilha.js';
import { codificar, decodificar } from '../app-aluna/js/util/link.js';
import { temaEfetivo } from '../app-aluna/js/tema.js';

const ler = (c) => JSON.parse(readFileSync(new URL(`../app-aluna/conteudo/${c}.json`, import.meta.url)));
const MATERIAS = ler('materias').materias;
const HAB = ler('habilidades');
const ATIV = ler('atividades').atividades;

test('atividades de casa: ids únicos, assunto e habilidade existem, 3 a 5 passos', () => {
  assert.ok(ATIV.length >= 10);
  assert.equal(new Set(ATIV.map((x) => x.id)).size, ATIV.length);
  for (const x of ATIV) {
    const m = MATERIAS.find((mm) => mm.id === x.materia);
    assert.ok(m, `${x.id}: matéria`);
    const a = m.assuntos.find((aa) => aa.id === x.assunto);
    assert.ok(a, `${x.id}: assunto`);
    assert.ok(HAB[x.habilidade] && a.habilidades.includes(x.habilidade), `${x.id}: habilidade do assunto`);
    assert.ok(x.titulo && x.material && x.passos.length >= 3 && x.passos.length <= 5, `${x.id}: campos`);
  }
  // Toda matéria com prova tem pelo menos uma atividade.
  MATERIAS.filter((m) => m.temProva).forEach((m) => assert.ok(ATIV.some((x) => x.materia === m.id), m.id));
});

test('casa: filtra por matéria e assunto liberado, marca e desmarca', () => {
  assert.deepEqual(atividadesDaMateria(ATIV, 'historia', () => false), []);
  assert.ok(atividadesDaMateria(ATIV, 'historia', () => true).length >= 1);
  const e = base();
  assert.equal(alternarCasa(e, 'casa-tempo', '2026-12-04'), true);
  assert.deepEqual(feitasEmCasa(e), ['casa-tempo']);
  assert.equal(alternarCasa(e, 'casa-tempo', '2026-12-04'), false);
  assert.deepEqual(feitasEmCasa(e), []);
});

test('desafio: item certo para múltipla, lacuna e V/F; só tipos rápidos', async () => {
  const mult = { id: 'x-q01', tipo: 'multipla', enunciado: 'Quanto é **2+2**?', alternativas: ['4', '5', '3'], explicacao: 'e' };
  const it = itemDaQuestao(mult, 'x');
  assert.equal(it.certa, '4');
  assert.deepEqual([...it.opcoes].sort(), ['3', '4', '5']);
  assert.ok(it.pergunta.includes('<strong>2+2</strong>'));
  const vf = itemDaQuestao({ tipo: 'vf', afirmacao: 'a', resposta: false, explicacao: 'e' }, 'x');
  assert.equal(vf.certa, 'Falso');
  assert.ok(itemDaQuestao({ tipo: 'lacuna', enunciado: 'Eu ___ aqui.', alternativas: ['moro', 'mora'], explicacao: 'e' }, 'x').pergunta.includes('class="lacuna"'));
  assert.equal(questoesRapidas([{ q: { tipo: 'ligar' } }, { q: { tipo: 'vf' } }]).length, 1);
  // Com o conteúdo real: passa por todas antes de repetir.
  const m = MATERIAS.find((x) => x.id === 'historia');
  const j = await montarDesafio(m, () => true, async (aid) => ler(`historia/${aid}`));
  assert.equal(j.id, 'desafio-historia');
  const total = questoesRapidas(ler('historia/hi-constituicao').questoes.map((q) => ({ q }))).length;
  const vistos = new Set(Array.from({ length: total }, () => j.gerar().q.id));
  assert.equal(vistos.size, total);
  assert.equal(await montarDesafio(m, () => false, async () => null), null);
});

const QV = { id: 'hi-constituicao-p01', assunto: 'hi-constituicao', tipo: 'vf', habilidade: 'EF05HI04', nivel: 1, afirmacao: 'A', resposta: true, explicacao: 'E' };
const QM = { id: 'hi-constituicao-p02', assunto: 'hi-constituicao', tipo: 'multipla', habilidade: 'EF05HI04', nivel: 2, enunciado: 'P', alternativas: ['certa', 'errada'], explicacao: 'E' };

test('ajustes do professor: valida, limpa, aplica e cria ids', () => {
  assert.ok(questaoProfValida(QV) && questaoProfValida(QM));
  assert.ok(!questaoProfValida({ ...QM, alternativas: ['a', 'a'] }), 'repetidas');
  assert.ok(!questaoProfValida({ ...QM, alternativas: ['a'] }), 'só uma');
  assert.ok(!questaoProfValida({ ...QM, tipo: 'ligar' }));
  assert.ok(!questaoProfValida({ ...QV, nivel: 7 }));
  const aj = { id: 'abc', d: '2026-12-04', o: ['hi-constituicao-q01'], q: [QV, QM] };
  assert.ok(ajustesValidos(aj));
  assert.ok(!ajustesValidos({ ...aj, q: [{ ...QV, explicacao: '' }] }));
  assert.ok(!ajustesValidos(null));
  // O link vai e volta igual; campos estranhos somem.
  const volta = limparAjustes(decodificar(codificar({ ...aj, q: [{ ...QV, html: '<b>x</b>' }] })));
  assert.equal(volta.q[0].html, undefined);
  const arq = ler('historia/hi-constituicao').questoes;
  const depois = aplicarAjustes('hi-constituicao', arq, aj);
  assert.equal(depois.length, arq.length - 1 + 2);
  assert.ok(!depois.some((q) => q.id === 'hi-constituicao-q01'));
  assert.ok(depois.filter((q) => q.prof).every((q) => q.assunto === 'hi-constituicao'));
  assert.equal(aplicarAjustes('ge-climas-brasil', [], aj).length, 0, 'questão de outro assunto não entra');
  assert.ok(correta(QM, 'certa') && correta(QV, true));
  assert.equal(novoIdQuestao('x', ['x-p01', 'x-p02']), 'x-p03');
});

test('relatório leva recordes, atividades de casa e ajustes recebidos', () => {
  const e = { ...base(), nome: 'Bia', recordes: { 'desafio-historia': 7 }, casa: { 'casa-tempo': '2026-12-04' }, professor: { id: 'abc' } };
  const r = montarRelatorio(e, '2026-12-04');
  assert.equal(r.k['desafio-historia'], 7);
  assert.deepEqual(r.f, ['casa-tempo']);
  assert.equal(r.e, 'abc');
});

test('planilhas: uma linha por aluna e assunto/habilidade; CSV com ; e aspas', () => {
  const r = { d: '2026-12-04', a: { 'hi-constituicao': [1, 80, 2, 3] }, h: { EF05HI04: [3, 1], EF05HI05: [0, 0] }, c: { 'hi-constituicao': 2 }, k: { 'desafio-historia': 9 } };
  const alunas = { bia: { nome: 'Bia', relatorios: [r] }, ana: { nome: 'Ana', relatorios: [{ ...r, a: {} }] } };
  const mats = MATERIAS.filter((m) => m.id === 'historia');
  const l = planilhaAssuntos(alunas, mats);
  assert.equal(l.length, 3);
  assert.deepEqual(l[1].slice(0, 2), ['Ana', '2026-12-04'], 'ordem alfabética');
  assert.deepEqual(l[2].slice(5), ['sim', 3, 80, 2, 2, 9]);
  const h = planilhaHabilidades(alunas, () => 'texto; com ponto e vírgula');
  assert.equal(h.length, 3, 'habilidade sem prática fica de fora');
  assert.equal(h[1][5], 75);
  const csv = paraCsv(h);
  assert.ok(csv.startsWith('﻿Aluna;'));
  assert.ok(csv.includes('"texto; com ponto e vírgula"'));
});

test('tema: claro, escuro e igual ao aparelho', () => {
  assert.equal(base().ajustes.tema, 'claro');
  assert.equal(temaEfetivo('claro', true), 'claro');
  assert.equal(temaEfetivo('escuro', false), 'escuro');
  assert.equal(temaEfetivo('auto', true), 'escuro');
  assert.equal(temaEfetivo('auto', false), 'claro');
  assert.equal(temaEfetivo(undefined, true), 'claro');
});
