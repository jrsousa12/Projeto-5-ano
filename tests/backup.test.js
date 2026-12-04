import test from 'node:test';
import assert from 'node:assert/strict';
import { criarBackup, lerBackup, nomeDoArquivo } from '../app-aluna/js/motor/backup.js';
import { base } from '../app-aluna/js/estado.js';

test('backup: ida e volta mantém o progresso', () => {
  const e = { ...base(), nome: 'Ana', assuntos: { x: { estrelas: 2 } } };
  assert.deepEqual(lerBackup(criarBackup(e, '2026-12-04')), e);
});

test('backup: recusa arquivos que não são do app', () => {
  for (const t of ['', 'abc', '[]', '{}', '{"clau":2,"estado":{}}',
    '{"clau":1,"estado":{"nome":"a","assuntos":[],"ajustes":{}}}', '{"clau":1,"estado":null}']) {
    assert.equal(lerBackup(t), null, t);
  }
});

test('backup: nome do arquivo leva a data', () => {
  assert.equal(nomeDoArquivo('2026-12-04'), 'clau-progresso-2026-12-04.json');
});
