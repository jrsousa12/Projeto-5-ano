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
