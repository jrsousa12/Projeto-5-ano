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
