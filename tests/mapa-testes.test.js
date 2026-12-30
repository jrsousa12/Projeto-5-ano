// Testes do mapa 'arquivo alterado → testes ligados' (ferramentas/lib/mapa-testes.js).
import test from 'node:test';
import assert from 'node:assert/strict';
import { readdirSync } from 'node:fs';
import { casa, escolherTestes, lerMapa } from '../ferramentas/lib/mapa-testes.js';

const mapa = lerMapa();

test('padrões: ** e *', () => {
  assert.ok(casa('**/*.md', 'NOTAS.md'));
  assert.ok(casa('**/*.md', 'app-aluna/CLAUDE.md'));
  assert.ok(casa('app-aluna/js/**', 'app-aluna/js/telas/inicio.js'));
  assert.ok(casa('tests/*.test.js', 'tests/ciclo.test.js'));
  assert.ok(!casa('tests/*.test.js', 'tests/ajudantes/x.test.js'));
  assert.ok(!casa('index.html', 'app-aluna/index.html'));
});

test('escolha: soma regras, texto não testa, arquivo sem regra roda tudo', () => {
  assert.deepEqual(escolherTestes(['NOTAS.md'], mapa).testes, []);
  assert.deepEqual(escolherTestes(['ferramentas/ciclo.js'], mapa).testes, ['motores']);
  assert.deepEqual(escolherTestes(['painel-professor/js/app.js'], mapa).testes, ['painel', 'recursos', 'calendario', 'figuras']);
  assert.ok(escolherTestes(['app-aluna/js/voz.js'], mapa).testes.includes('voz'));
  const r = escolherTestes(['package.json'], mapa);
  assert.deepEqual(r.semRegra, ['package.json']);
  assert.deepEqual(r.testes, Object.keys(mapa.testes));
});

test('todo teste da pasta tests/ está no mapa e em alguma regra', () => {
  const comandos = Object.values(mapa.testes).join(' ');
  const usados = new Set(mapa.regras.flatMap((r) => r.testes));
  for (const arq of readdirSync(new URL('.', import.meta.url)).filter((a) => /\.(test\.js|mjs)$/.test(a))) {
    const coberto = comandos.includes(`tests/${arq}`) || (arq.endsWith('.test.js') && comandos.includes('tests/*.test.js'));
    assert.ok(coberto, `teste novo fora do mapa: tests/${arq} (incluir em fichas/mapa-testes.json)`);
  }
  for (const nome of Object.keys(mapa.testes)) assert.ok(usados.has(nome), `teste '${nome}' sem nenhuma regra`);
  for (const r of mapa.regras) r.testes.forEach((t) => assert.ok(mapa.testes[t], `regra ${r.padrao}: teste '${t}' não existe`));
});
