// Diagnóstico por descritor: blocos, escolha das questões, caminho fácil/difícil e resultado.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { base } from '../app-aluna/js/estado.js';
import { NOMES } from '../app-aluna/js/motor/fichas-diagnostico.js';
import { blocos, blocoFeito, porDescritor, iniciarBloco, proxima, totalDoBloco, rodadaServe, concluirBloco, resultadoDe } from '../app-aluna/js/motor/diagnostico.js';

const ler = (r) => JSON.parse(readFileSync(new URL(`../app-aluna/conteudo/${r}`, import.meta.url)));
const indice = ler('indice.json');
const grupos = (mid) => ler('materias.json').materias.find((m) => m.id === mid).assuntos.filter((a) => indice[a.id]?.revisada)
  .map((a) => ({ aid: a.id, questoes: ler(`${mid}/${a.id}.json`).questoes }));

const revisado = (aid) => indice[aid]?.revisada; // assunto sem questões ainda não entra nos blocos

// Responde o bloco inteiro; acerta(item, i) diz se acertou.
function responder(r, acerta) {
  for (let x = proxima(r), i = 0; x; x = proxima(r), i++) r.respostas.push({ id: x.id, assunto: x.assunto, cod: x.cod, certa: acerta(x, i) });
}

test('blocos: até 6 descritores, todos com nome de criança e pelo menos 2 questões', () => {
  const bs = blocos(revisado);
  ['lp1', 'ma1', 'ma2'].forEach((id) => assert.ok(bs.some((b) => b.id === id), `falta o bloco ${id}`));
  for (const b of bs) {
    const qs = porDescritor(grupos(b.materia));
    assert.ok(b.cods.length <= 6);
    b.cods.forEach((c) => { assert.ok(NOMES[c], `sem nome: ${c}`); assert.ok(qs[c]?.length >= 2, `poucas questões: ${c}`); });
  }
  assert.deepEqual(blocos(() => false), []);
});

test('caminho: média primeiro; acertou vai para a difícil, errou vai para a fácil; sem repetir', () => {
  const b = blocos(revisado)[0];
  const qs = porDescritor(grupos('portugues'));
  const nivel = (id) => Object.values(qs).flat().find((x) => x.q.id === id).q.nivel;
  for (const acerto of [true, false]) {
    const r = iniciarBloco(b, qs, base());
    assert.equal(totalDoBloco(r), 12);
    responder(r, () => acerto);
    assert.equal(new Set(r.respostas.map((x) => x.id)).size, 12);
    assert.ok(r.respostas.slice(0, 6).every((x) => nivel(x.id) === 2));
    assert.ok(r.respostas.slice(6).every((x) => nivel(x.id) === (acerto ? 3 : 1)));
  }
});

test('descritor com poucas questões usa o nível mais próximo, sem repetir', () => {
  const qs = porDescritor(grupos('matematica'));
  for (const b of blocos(revisado).filter((x) => x.id.startsWith('ma'))) {
    for (const acerto of [true, false]) {
      const r = iniciarBloco(b, qs, base());
      responder(r, () => acerto);
      assert.equal(new Set(r.respostas.map((x) => x.id)).size, totalDoBloco(r));
    }
  }
});

test('escolha: prefere questão nova e que não seja V ou F', () => {
  const q = (id, tipo, nivel = 2) => ({ aid: 'lp-saeb-d1-localizar', q: { id, tipo, nivel } });
  const bloco = { id: 'lp1', cods: ['LP-D1'] };
  const e = base();
  e.questoes.b = { vistas: 1 };
  const r = iniciarBloco(bloco, { 'LP-D1': [q('a', 'vf'), q('b', 'multipla'), q('c', 'multipla'), q('d', 'multipla', 1)] }, e);
  assert.equal(r.opcoes['LP-D1'][2].id, 'c');
  assert.equal(r.opcoes['LP-D1'][1].id, 'd');
});

test('resultado: pontos por descritor, guarda o primeiro e ordena do mais fraco', () => {
  const e = base();
  const b = { id: 'lp1', cods: ['LP-D1', 'LP-D3', 'LP-D4', 'LP-D6'] };
  const r = { bloco: 'lp1', cods: b.cods, respostas: [1, 1, 0, 0, 1, 0, 1, 0].map((c) => ({ certa: Boolean(c) })) };
  e.diagnostico.andamento.lp1 = r;
  assert.equal(blocoFeito(e, b), false);
  concluirBloco(e, r, '2026-12-29');
  assert.equal(blocoFeito(e, b), true);
  assert.deepEqual(e.diagnostico.andamento, {});
  assert.deepEqual(resultadoDe(e, b.cods).map((x) => [x.cod, x.pts, x.fraco]), [['LP-D6', 0, true], ['LP-D4', 1, true], ['LP-D3', 2, false], ['LP-D1', 3, false]]);
  r.respostas.forEach((x) => { x.certa = true; });
  concluirBloco(e, r, '2027-02-01');
  assert.deepEqual(e.diagnostico.resultados['LP-D6'], { inicio: 0, pts: 3, data: '2027-02-01' });
});

test('rodada guardada só serve se as questões ainda existem', () => {
  const qs = porDescritor(grupos('portugues'));
  const r = iniciarBloco(blocos(revisado)[0], qs, base());
  assert.equal(rodadaServe(r, qs), true);
  assert.equal(rodadaServe(r, { ...qs, 'LP-D1': [] }), false);
  assert.equal(rodadaServe(undefined, qs), false);
});
