// Descritores do Saeb: ficha, ligação das questões e metas por descritor.
import { readFileSync } from 'node:fs';
import test from 'node:test';
import assert from 'node:assert/strict';
import { base } from '../app-aluna/js/estado.js';
import { registrarResposta } from '../app-aluna/js/motor/revisao.js';
import { montarRelatorio } from '../app-aluna/js/motor/relatorio.js';
import { DESCRITORES, REGRAS } from '../app-aluna/js/motor/fichas-saeb.js';
import { montarPromptMais } from '../ferramentas/lib/prompt-mais.js';
import { montarPrompt } from '../ferramentas/prompt-gemini.js';
import { gravarLote, idsDoLote } from '../ferramentas/lib/lote.js';
import { validarAssunto } from '../ferramentas/lib/regras.js';
import { materias, acharAssunto } from '../ferramentas/lib/arquivos.js';
import { descritorDe, assuntosDoDescritor } from '../app-aluna/js/motor/saeb.js';

const q = (habilidade, enunciado) => ({ id: 'x', habilidade, enunciado });

test('ficha: 15 descritores de LP, 28 de Matemática e regras só com códigos que existem', () => {
  assert.equal(DESCRITORES.filter((d) => d.cod.startsWith('LP')).length, 15);
  assert.equal(DESCRITORES.filter((d) => d.cod.startsWith('MA')).length, 28);
  const cods = new Set(DESCRITORES.map((d) => d.cod));
  assert.equal(cods.size, 43);
  Object.values(REGRAS).flat().forEach((r) => assert.ok(r.d === null || cods.has(r.d), r.d));
});

test('ligação: conta, problema, vocabulário e medidas', () => {
  const contas = 'ma-quatro-operacoes';
  assert.equal(descritorDe(q('EF05MA07', 'Ao somar 3 + 4, escrevemos:'), contas), 'MA-D17');
  assert.equal(descritorDe(q('EF05MA08', 'Mariana dividiu 125 balas entre 4 amigas.'), contas), 'MA-D20');
  assert.equal(descritorDe(q('EF05MA08', 'Na divisão 84 ÷ 4, qual é o **dividendo**?'), contas), null);
  assert.equal(descritorDe(q('EF04MA22', 'O jogo começou às 19h30. Quando termina?'), 'ma-medidas'), 'MA-D9');
  assert.equal(descritorDe(q('EF05MA19', 'Meio litro equivale a quantos mL?'), 'ma-medidas'), 'MA-D7');
  assert.equal(descritorDe(q('EF05MA03', 'Pinte'), 'ma-operacoes-fracoes'), null);
  assert.equal(descritorDe({ ...q('EF05LP05', 'x'), descritor: 'LP-D1' }, 'lp-verbos'), 'LP-D1');
  const graf = 'ma-saeb-d28-graficos';
  assert.equal(descritorDe({ ...q('EF05MA24', 'x'), figura: { tipo: 'tabela' } }, graf), 'MA-D27');
  assert.equal(descritorDe({ ...q('EF05MA24', 'x'), figura: { tipo: 'grafico' } }, graf), 'MA-D28');
  assert.equal(descritorDe(q('EF05MA17', 'Qual **quadrilátero** aparece?'), 'ma-saeb-d3-poligonos'), 'MA-D4');
  assert.deepEqual(assuntosDoDescritor('LP-D10'), ['lp-pronomes-tratamento']);
});

test('metas por descritor: a resposta conta e vai no relatório', () => {
  const e = base();
  registrarResposta(e, q('EF05MA06', 'Quanto é 50% de 10?'), 'ma-porcentagem', true, '2026-12-01');
  registrarResposta(e, q('EF05LP05', 'Qual é o tempo verbal?'), 'lp-verbos', false, '2026-12-01');
  assert.deepEqual(Object.keys(e.descritores), ['MA-D26']);
  assert.deepEqual(montarRelatorio(e, '2026-12-01').q, { 'MA-D26': [1, 0, '1'] });
});

test('Matemática só com texto: todo descritor tem assunto, com foco próprio no prompt', () => {
  DESCRITORES.filter((d) => d.cod.startsWith('MA')).forEach((d) => assert.ok(assuntosDoDescritor(d.cod).length, `${d.cod} sem assunto`));
  const ids = materias().find((m) => m.id === 'matematica').assuntos.filter((a) => a.id.includes('-saeb-') && !a.figura).map((a) => a.id);
  assert.equal(ids.length, 7);
  ids.forEach((id) => {
    assert.ok(REGRAS[id], id);
    const p = montarPrompt(id);
    assert.match(p, /Foco deste assunto/);
    assert.doesNotMatch(p, /campo `figura`/);
  });
});

test('mais questões por descritor: o prompt pede o campo e o validador confere o código', () => {
  const medidas = montarPromptMais('ma-medidas', montarPrompt);
  ['MA-D8', 'MA-D9', 'MA-D11', '"tipo": "malha"'].forEach((x) => assert.ok(medidas.includes(x), x));
  assert.doesNotMatch(medidas, /"tipo": "mapa"/);
  assert.match(montarPromptMais('ma-quatro-operacoes', montarPrompt), /"descritor": "MA-D20", "nivel"/);
  assert.doesNotMatch(montarPromptMais('ma-porcentagem', montarPrompt), /descritor/);
  const a = structuredClone(acharAssunto('ma-medidas').dados);
  a.questoes[0].descritor = 'MA-D8';
  assert.deepEqual(validarAssunto(a, materias()), []);
  a.questoes[0].descritor = 'D8';
  assert.match(validarAssunto(a, materias()).join(), /descritor "D8" não existe/);
});

test('lote com os mesmos assuntos reaproveita o arquivo que já está na fila', () => {
  const ids = ['ma-saeb-d6-estimar', 'ma-saeb-d13-ordens'];
  const arq = gravarLote(ids, montarPrompt);
  assert.equal(gravarLote(ids, montarPrompt), arq);
  assert.deepEqual(idsDoLote(readFileSync(new URL(`../${arq}`, import.meta.url), 'utf8')), ids);
});
