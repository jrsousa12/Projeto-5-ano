// Testes dos recursos de 04/12 (2º lote): curiosidade do dia, "Mitos ou verdades?" e "← Anterior" da prática.
import test from 'node:test';
import assert from 'node:assert/strict';
import { numeroDoDia, fatosDoAssunto, escolherDoDia, curiosidadeDoDia } from '../app-aluna/js/motor/curiosidade.js';
import { montarDesafio, lerModo, itemDaQuestao, MODOS } from '../app-aluna/js/motor/desafio.js';
import { podeVoltar, botaoAnterior, htmlRever } from '../app-aluna/js/rever-anterior.js';

const VF_V = { id: 'a1', tipo: 'vf', afirmacao: 'O morcego é **mamífero**.', resposta: true, explicacao: 'Mama quando filhote.' };
const VF_F = { id: 'a2', tipo: 'vf', afirmacao: 'O morcego é ave.', resposta: false, explicacao: 'Não tem penas.' };
const MULT = { id: 'a3', tipo: 'multipla', enunciado: 'Qual?', alternativas: ['x', 'y'], explicacao: 'e', nivel: 1 };
const ASSUNTO = { id: 'ci-x', questoes: [VF_V, VF_F, MULT], palavrasChave: [{ termo: 'Vertebrado', significado: 'tem coluna' }] };

test('curiosidade: só V ou F verdadeiras; sem elas, palavras-chave', () => {
  assert.deepEqual(fatosDoAssunto(ASSUNTO).map((f) => f.texto), [VF_V.afirmacao]);
  const sem = fatosDoAssunto({ id: 'y', questoes: [VF_F], palavrasChave: ASSUNTO.palavrasChave });
  assert.equal(sem[0].texto, '**Vertebrado**: tem coluna');
});

test('curiosidade: mesma escolha no dia inteiro, muda com a data', () => {
  assert.equal(numeroDoDia('2026-12-04'), numeroDoDia('2026-12-04'));
  assert.notEqual(numeroDoDia('2026-12-04'), numeroDoDia('2026-12-05'));
  assert.equal(escolherDoDia([], '2026-12-04'), null);
  const lista = ['a', 'b', 'c'];
  assert.ok(lista.includes(escolherDoDia(lista, '2026-12-04')));
});

test('curiosidade: vem da próxima prova; sem prova, nada', async () => {
  const prova = { materias: [{ id: 'ciencias', icone: '🔬' }] };
  const c = await curiosidadeDoDia(prova, '2026-12-04', () => ['ci-x'], async () => ASSUNTO);
  assert.equal(c.aid, 'ci-x');
  assert.equal(c.materia.id, 'ciencias');
  assert.equal(await curiosidadeDoDia(null, '2026-12-04', () => [], async () => ASSUNTO), null);
});

test('mitos ou verdades: só V ou F, botões Verdade/Mito, 60 s, recorde próprio', async () => {
  assert.deepEqual(lerModo('mitos-ciencias'), { modo: 'mitos', mid: 'ciencias' });
  assert.deepEqual(lerModo('desafio-historia'), { modo: 'desafio', mid: 'historia' });
  assert.equal(lerModo('pronomes'), null);
  const m = { id: 'ciencias', assuntos: [{ id: 'ci-x' }] };
  const j = await montarDesafio(m, () => true, async () => ASSUNTO, 'mitos');
  assert.equal(j.id, 'mitos-ciencias');
  assert.equal(j.segundos, MODOS.mitos.segundos);
  for (let n = 0; n < 6; n++) {
    const it = j.gerar();
    assert.equal(it.q.tipo, 'vf');
    assert.deepEqual(it.opcoes, ['Verdade', 'Mito']);
    assert.equal(it.certa, it.q.resposta ? 'Verdade' : 'Mito');
  }
  assert.equal(await montarDesafio(m, () => true, async () => ({ questoes: [MULT] }), 'mitos'), null);
  // O desafio continua com Verdadeiro/Falso.
  assert.equal(itemDaQuestao(VF_F, 'x').certa, 'Falso');
});

test('← Anterior: só aparece com questão respondida; leitura mostra a correção', () => {
  const rodada = { i: 1, itens: [{ id: 'a3' }, { id: 'a1' }], res: [{ certa: false, pq: 'Você trocou.' }] };
  assert.ok(podeVoltar(rodada, 0));
  assert.ok(!podeVoltar(rodada, -1));
  assert.ok(botaoAnterior(rodada).includes('data-anterior'));
  assert.equal(botaoAnterior({ i: 1, itens: [] }), '', 'rodada antiga, sem res: sem botão');
  const h = htmlRever(rodada, 0, MULT);
  assert.ok(h.includes('questão 1 de 2') && h.includes('errou') && h.includes('Você trocou.') && h.includes('questão 2'));
  assert.ok(!h.includes('data-anterior'), 'na 1ª não há mais para trás');
});
