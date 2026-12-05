// Testes do motor especialista: cada regra tem um caso que deve avisar e um parecido que não.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { conferirAssunto, conferirTudo, notas } from '../ferramentas/lib/especialista/index.js';
import { prepararFatos, conferirFrase } from '../ferramentas/lib/especialista/fatos.js';
import { prepararEscrita } from '../ferramentas/lib/especialista/escrita.js';
import { checarFicha, PASTA } from '../ferramentas/lib/especialista/fichas.js';

const fatos = prepararFatos({ fatos: [
  { tema: ['baleia'], errados: ['peixe'], nota: 'mamífero' },
  { tema: ['oxitona'], errados: ['penultima'], grupo: 's', nota: 'última' },
  { tema: ['paroxitona'], errados: ['antepenultima'], grupo: 's', nota: 'penúltima' },
  { tema: ['hora'], errados: ['30 minutos'], exceto: ['meia'], nota: '60 min' },
  { tema: ['futuro'], errados: ['re:\\p{L}+aram'], nota: '-ão' },
] });
const geral = { ortografia: [{ errado: 'concerteza', certo: 'com certeza' }, { errado: 'nao', certo: 'não' }],
  dificeis: [{ palavra: 'denomina', troca: 'chama' }], permitidas: ['denominador'] };
const prep = { fatos, escrita: prepararEscrita(geral) };
const assunto = (questoes, x = {}) => ({ id: 't', materia: 'ciencias', habilidades: ['EF03CI06'], questoes, ...x });
const regras = (q, x) => conferirAssunto(assunto([{ id: 't-q01', habilidade: 'EF03CI06', nivel: 1, explicacao: 'Muito bem.', ...q }], x), prep).map((a) => a.regra);
const m = (alternativas, x = {}) => ({ tipo: 'multipla', enunciado: 'Qual é o grupo da baleia?', alternativas, porque: alternativas.slice(1).map((_, i) => `motivo ${i}.`), ...x });

test('fatos: tema seguido da ideia errada avisa; negação, grupo e exceto não', () => {
  assert.equal(conferirFrase('A baleia é um peixe grande.', fatos).length, 1);
  assert.equal(conferirFrase('A baleia não é peixe.', fatos).length, 0);
  assert.equal(conferirFrase('Peixe come plâncton, como a baleia.', fatos).length, 0);
  assert.equal(conferirFrase('Oxítona é a penúltima sílaba.', fatos).length, 1);
  assert.equal(conferirFrase('Última é oxítona, penúltima é paroxítona.', fatos).length, 0);
  assert.equal(conferirFrase('Meia hora tem 30 minutos.', fatos).length, 0);
  assert.equal(conferirFrase('No futuro, eles cantaram.', fatos).length, 1);
});

test('fatos: gabarito errado pesa mais; alternativa errada e V/F falsa não avisam', () => {
  assert.ok(regras(m(['Peixe', 'Mamífero', 'Ave'])).includes('fatoResposta'));
  assert.ok(!regras(m(['Mamífero', 'Peixe', 'Ave'])).some((r) => r.startsWith('fato')));
  assert.ok(regras({ tipo: 'vf', afirmacao: 'A baleia é um peixe.', resposta: true }).includes('fatoResposta'));
  assert.ok(!regras({ tipo: 'vf', afirmacao: 'A baleia é um peixe.', resposta: false, explicacao: 'Falso: ela é mamífero.' }).some((r) => r.startsWith('fato')));
});

test('coerência: explicação contra o gabarito do V ou F', () => {
  assert.ok(regras({ tipo: 'vf', afirmacao: 'A Terra é redonda.', resposta: true, explicacao: 'Falso, ela é redonda.' }).includes('contradiz'));
  assert.ok(regras({ tipo: 'vf', afirmacao: 'O Sol é frio.', resposta: false, explicacao: 'Verdadeiro! O Sol é frio.' }).includes('contradiz'));
  assert.ok(!regras({ tipo: 'vf', afirmacao: 'O Sol é frio.', resposta: false, explicacao: 'Falso: o Sol é muito quente.' }).includes('contradiz'));
});

test('coerência: explicação falando da errada, dica que entrega, porque repetido, lacuna dobrada', () => {
  assert.ok(regras(m(['Mamífero', 'Peixe', 'Ave'], { explicacao: 'Ela é um peixe enorme.' })).includes('explicacaoErrada'));
  assert.ok(!regras(m(['Mamífero', 'Peixe', 'Ave'], { explicacao: 'Ela não é peixe: é mamífero.' })).includes('explicacaoErrada'));
  assert.ok(regras(m(['Mamífero', 'Peixe', 'Ave'], { dica: 'Pense em mamífero.' })).includes('dicaEntrega'));
  assert.ok(regras(m(['Mamífero', 'Peixe', 'Ave'], { porque: ['igual.', 'igual.'] })).includes('porqueRepetido'));
  assert.ok(regras({ tipo: 'lacuna', enunciado: 'Eu vi o ___ ontem.', alternativas: ['o gato', 'cão', 'rato'], porque: ['a.', 'b.'] }).includes('lacunaDobrada'));
  assert.ok(!regras({ tipo: 'lacuna', enunciado: 'Eu vi o ___ ontem.', alternativas: ['gato', 'cão', 'rato'], porque: ['a.', 'b.'] }).includes('lacunaDobrada'));
});

test('habilidade: formato e área da matéria', () => {
  assert.ok(regras({ tipo: 'vf', afirmacao: 'Ok.', resposta: true, habilidade: 'EF05MA06' }).includes('habilidade'));
  assert.ok(!regras({ tipo: 'vf', afirmacao: 'Ok.', resposta: true }).includes('habilidade'));
});

test('escrita: ortografia, digitação e linguagem; Português aceita erro de propósito na errada', () => {
  assert.ok(regras({ tipo: 'vf', afirmacao: 'Concerteza  vai chover.', resposta: true }).includes('ortografia'));
  assert.ok(regras({ tipo: 'vf', afirmacao: 'Concerteza  vai chover.', resposta: true }).includes('digitacao'));
  assert.ok(!regras({ tipo: 'vf', afirmacao: "A forma 'concerteza' está errada.", resposta: false, explicacao: 'Falso.' }).includes('ortografia'));
  const pt = (x) => regras(m(['com certeza', 'concerteza', 'comcerteza'], x), { materia: 'portugues', habilidades: ['EF05LP01'] });
  assert.ok(!pt({ habilidade: 'EF05LP01' }).includes('ortografia'));
  assert.ok(regras({ tipo: 'vf', afirmacao: 'O bicho denominado sapo pula.', resposta: true }).includes('linguagem'));
  assert.ok(!regras({ tipo: 'vf', afirmacao: 'O denominador é 4.', resposta: true }).includes('linguagem'));
  assert.ok(regras({ tipo: 'vf', afirmacao: `${'palavra '.repeat(35)}fim.`, resposta: true }).includes('linguagem'));
});

test('duplicadas entre assuntos e nota de risco', () => {
  const q = (id) => ({ id, tipo: 'vf', habilidade: 'EF03CI06', nivel: 1, explicacao: 'Ok.', resposta: true, afirmacao: 'Os sapos vivem perto da água e põem ovos na lagoa.' });
  const av = conferirTudo([assunto([q('a-q01')], { id: 'a' }), assunto([q('b-q01')], { id: 'b' })]);
  assert.ok(av.some((x) => x.regra === 'duplicada' && x.id === 'b-q01'));
  const [primeira] = notas([{ id: 'x', regra: 'contradiz' }, { id: 'x', regra: 'digitacao' }, { id: 'y', regra: 'linguagem' }]);
  assert.equal(primeira.id, 'x');
  assert.equal(primeira.nota, 65);
});

test('fichas do especialista têm formato certo', () => {
  for (const f of readdirSync(PASTA).filter((x) => x.endsWith('.json'))) {
    assert.deepEqual(checarFicha(JSON.parse(readFileSync(join(PASTA, f), 'utf8'))), [], f);
  }
});
