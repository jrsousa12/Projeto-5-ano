// Testes do conteúdo e dos motores de produção (validador e importador).
import test from 'node:test';
import assert from 'node:assert/strict';
import { validarTudo } from '../ferramentas/validar.js';
import { validarAssunto } from '../ferramentas/lib/regras.js';
import { extrairJson } from '../ferramentas/importar.js';
import { materias, acharAssunto } from '../ferramentas/lib/arquivos.js';

test('todo o conteúdo passa no validador', () => {
  const r = validarTudo();
  assert.deepEqual(r.erros, []);
});

test('validador pega erros comuns', () => {
  const a = structuredClone(acharAssunto('lp-pronomes-retos').dados);
  a.questoes[0].alternativas = ['nós', 'nós', 'casa'];
  a.questoes[1].habilidade = 'EF99XX99';
  a.questoes[2].resposta = 'sim';
  const erros = validarAssunto(a, materias()).join('\n');
  assert.match(erros, /alternativas repetidas/);
  assert.match(erros, /EF99XX99/);
  assert.match(erros, /true ou false/);
});

test('importador acha o JSON dentro da resposta do Gemini', () => {
  const txt = 'Claro! Aqui está:\n```json\n{ "id": "x", “lista”: [1, 2] }\n```\nBons estudos!';
  assert.deepEqual(extrairJson(txt), { id: 'x', lista: [1, 2] });
});

test('importador mantém aspas curvas dentro dos textos', () => {
  const txt = '{ "frase": "A palavra “ela” é pronome." }';
  assert.equal(extrairJson(txt).frase, 'A palavra “ela” é pronome.');
});

test('prompt do Gemini sai preenchido (habilidades, material de sala, sem campos vazios)', async () => {
  const { montarPrompt } = await import('../ferramentas/prompt-gemini.js');
  const p = montarPrompt('lp-verbo-por');
  assert.ok(!p.includes('{{'), 'sobrou campo {{…}} sem preencher');
  assert.match(p, /EF06LP04: Analisar a função/);
  assert.match(p, /eu ponho, tu pões/);
  assert.match(p, /Responda \*\*somente\*\* com um bloco JSON/);
});

test('toda habilidade usada em materias.json tem o texto oficial', async () => {
  const { lerJson, CONTEUDO } = await import('../ferramentas/lib/arquivos.js');
  const { join } = await import('node:path');
  const textos = lerJson(join(CONTEUDO, 'habilidades.json'));
  const usadas = materias().flatMap((m) => m.assuntos.flatMap((a) => a.habilidades));
  assert.deepEqual(usadas.filter((c) => !textos[c]), []);
});

test('situação: próxima tarefa e modelo indicado seguem a ordem certa', async () => {
  const { proximaTarefa } = await import('../ferramentas/situacao.js');
  const modelos = { tipos: { revisar: { modelo: 'Haiku' }, conteudo: { modelo: 'Sonnet' }, 'codigo-novo': { modelo: 'Opus' }, planejamento: { modelo: 'Opus' } } };
  const etapas = [{ n: '5', nome: 'Painel', status: 'pendente', tipo: 'codigo-novo' }];
  const m = (prova, estados) => ({ nome: 'X', prova, assuntos: estados.map((e, i) => ({ id: `a${i}`, titulo: 'T', estado: e })) });
  assert.equal(proximaTarefa([m('2026-12-07', ['revisar', 'falta'])], etapas, modelos, '2026-12-02').modelo, 'Haiku');
  const c = proximaTarefa([m('2026-12-08', ['falta']), m('2026-12-07', ['aprovado', 'falta'])], etapas, modelos, '2026-12-02');
  assert.equal(c.modelo, 'Sonnet');
  assert.match(c.texto, /a1\.md/);
  assert.equal(proximaTarefa([m('2026-12-01', ['falta'])], etapas, modelos, '2026-12-02').modelo, 'Opus');
});

test('conserto: título de cartão perde os ** (apareceriam na tela)', async () => {
  const { consertarAssunto } = await import('../ferramentas/lib/consertos.js');
  const feito = [];
  const a = consertarAssunto({ id: 'x', cartoes: [{ titulo: 'O **conflito**', texto: 'O **conflito** é…' }], questoes: [] }, feito);
  assert.deepEqual(a.cartoes[0], { titulo: 'O conflito', texto: 'O **conflito** é…' });
  assert.equal(feito.length, 1);
});
