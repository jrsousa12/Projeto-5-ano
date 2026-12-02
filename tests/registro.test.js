// Testes do motor de registro: histórico por dia, fila de pendências e blocos "Próxima tarefa".
import test from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, writeFileSync, readFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { anotar, lerHistorico } from '../ferramentas/lib/historico.js';
import { acharPendencia, limparAprovadas, blocoNotas, blocoClaude, trocarBloco } from '../ferramentas/lib/pendencias.js';

const pasta = mkdtempSync(join(tmpdir(), 'registro-'));
const fila = [
  { id: 'a', tipo: 'conteudo', texto: 'Primeira tarefa', detalhes: ['detalhe da primeira'] },
  { id: 'b', tipo: 'codigo-novo', texto: 'Segunda tarefa', detalhes: [] },
];

test('histórico: dias do mais novo para o mais antigo, sem repetir linha', () => {
  const arq = join(pasta, 'HISTORICO.md');
  anotar('- 🔧 ajuste antigo', '30/11/2026', arq);
  anotar(['- ✅ coisa nova', '- ✅ coisa nova'], '02/12/2026', arq);
  anotar('- 🔧 outra do mesmo dia', '02/12/2026', arq);
  const h = lerHistorico(arq);
  assert.deepEqual([...h.dias.keys()], ['02/12/2026', '30/11/2026']);
  assert.deepEqual(h.dias.get('02/12/2026'), ['- ✅ coisa nova', '- 🔧 outra do mesmo dia']);
  assert.ok(readFileSync(arq, 'utf8').indexOf('## 02/12/2026') < readFileSync(arq, 'utf8').indexOf('## 30/11/2026'));
});

test('pendências: acha por número ou id; a 1ª é a próxima tarefa nos dois blocos', () => {
  assert.equal(acharPendencia(fila, '1'), 0);
  assert.equal(acharPendencia(fila, 'b'), 1);
  assert.equal(acharPendencia(fila, 'zzz'), -1);
  const notas = blocoNotas(fila);
  assert.ok(notas.startsWith('## 👉 Próxima tarefa'));
  assert.ok(notas.includes('**Primeira tarefa**') && notas.includes('detalhe da primeira') && notas.includes('2. Segunda tarefa'));
  assert.ok(blocoClaude(fila).includes('Primeira tarefa') && blocoClaude(fila).includes('Sonnet'));
  assert.ok(blocoNotas([]).includes('Nenhuma pendência'));
});

test('pendência de aprovação some sozinha quando os assuntos já estão aprovados', () => {
  const lista = [{ id: 'ap', tipo: 'revisar', aprovar: ['lp-pronomes-retos', 'id-que-nao-existe'] }, ...fila];
  const { lista: fica, resolvidas } = limparAprovadas(lista);
  assert.deepEqual(fica[0].aprovar, ['id-que-nao-existe']);
  assert.equal(resolvidas.length, 0);
  const r2 = limparAprovadas([{ id: 'ap2', tipo: 'revisar', aprovar: ['lp-pronomes-retos'] }]);
  assert.equal(r2.lista.length, 0);
  assert.equal(r2.resolvidas.length, 1);
});

test('bloco entre marcas: insere uma vez, troca depois e o --conferir acusa diferença', () => {
  const arq = join(pasta, 'NOTAS.md');
  writeFileSync(arq, '# Notas\n\nTexto que fica.\n');
  trocarBloco(arq, 'PROXIMA', 'versão 1', '# Notas');
  trocarBloco(arq, 'PROXIMA', 'versão 2', '# Notas');
  const txt = readFileSync(arq, 'utf8');
  assert.equal((txt.match(/PROXIMA:INICIO/g) || []).length, 1);
  assert.ok(txt.includes('versão 2') && !txt.includes('versão 1') && txt.includes('Texto que fica.'));
  assert.equal(trocarBloco(arq, 'PROXIMA', 'versão 3', '# Notas', true), false);
  assert.equal(trocarBloco(arq, 'PROXIMA', 'versão 2', '# Notas', true), true);
});
