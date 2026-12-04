// Testes do ciclo do Gemini: leitura de vários blocos, consertos automáticos, encaixe no app,
// aviso de V ou F desequilibrado e prompt em lote.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { recortarObjetos, consertarTexto, lerResposta } from '../ferramentas/lib/blocos.js';
import { consertarAssunto } from '../ferramentas/lib/consertos.js';
import { encaixar } from '../ferramentas/lib/encaixe.js';
import { avisosAssunto } from '../ferramentas/lib/regras.js';
import { montarLote } from '../ferramentas/lib/lote.js';
import { montarPrompt } from '../ferramentas/prompt-gemini.js';
import { analisar } from '../ferramentas/ciclo.js';
import { materias } from '../ferramentas/lib/arquivos.js';

const real = () => JSON.parse(readFileSync(new URL('../app-aluna/conteudo/portugues/lp-pronomes-retos.json', import.meta.url)));
const qDo = (a, tipo) => a.questoes.find((q) => q.tipo === tipo);

test('blocos: acha vários JSON, com e sem ```json, e ignora chaves dentro de textos', () => {
  const txt = 'Aqui está:\n```json\n{"id":"a","t":"uma { chave } e \\"aspas\\""}\n```\ntexto no meio\n{"id":"b","x":[1,{"y":2}]}';
  const { objetos, cortado } = recortarObjetos(txt);
  assert.equal(objetos.length, 2);
  assert.equal(JSON.parse(objetos[0]).t, 'uma { chave } e "aspas"');
  assert.equal(cortado, false);
  assert.equal(recortarObjetos('{"id":"a","questoes":[').cortado, true);
});

test('blocos: abre o envelope {"assuntos": [...]} que o Gemini às vezes manda', () => {
  const txt = '```json\n{"assuntos":[{"id":"a","questoes":[]},{"id":"b","questoes":[{"id":"b-q01"}]}]}\n```';
  const r = lerResposta(txt);
  assert.deepEqual(r.assuntos.map((a) => a.id), ['a', 'b']);
  assert.ok(r.correcoes.some((c) => c.includes('envelope')));
  assert.equal(lerResposta('{"id":"x","questoes":[]}').assuntos.length, 1);
});

test('blocos: conserta "nivel 1," e "nivel": "2"', () => {
  const cor = [];
  assert.equal(consertarTexto('{"nivel 1, "b": 1, "nivel": "2"}', cor), '{"nivel": 1, "b": 1, "nivel": 2}');
  assert.equal(cor.length, 2);
});

test('consertos: lacuna com 2 espaços, ligar repetido, porque curto e ids fora do padrão', () => {
  const a = real();
  const lac = qDo(a, 'lacuna'); lac.enunciado = 'Eu ___ e ele ___.';
  const lig = qDo(a, 'ligar'); lig.pares = [...lig.pares.slice(0, 3), [lig.pares[0][0], 'outro']];
  const mul = qDo(a, 'multipla'); mul.porque = mul.porque.slice(0, 1);
  a.questoes[0].id = 'errado-1';
  const cor = []; const pend = [];
  consertarAssunto(a, cor, pend);
  assert.equal(lac.tipo, 'multipla');
  assert.equal(lig.pares.length, 3);
  assert.equal(mul.porque.length, mul.alternativas.length - 1);
  assert.equal(a.questoes[0].id, 'lp-pronomes-retos-q01');
  assert.ok(pend.some((x) => x.includes('porque')));
  assert.equal(a.revisada, false);
});

test('encaixe: igual, id trocado, matéria errada e assunto desconhecido', () => {
  const ms = materias();
  assert.equal(encaixar(real(), ms).situacao, 'igual');
  const trocado = { ...real(), id: 'pronomes-retos', materia: 'matematica' };
  const enc = encaixar(trocado, ms);
  assert.equal(trocado.id, 'lp-pronomes-retos');
  assert.equal(trocado.materia, 'portugues');
  assert.equal(enc.notas.length, 2);
  assert.equal(encaixar({ id: 'xx', titulo: 'Nada', questoes: [] }, ms).situacao, 'desconhecido');
});

test('analisar: resposta com 2 assuntos (1 igual, 1 diferente) só grava com --substituir', () => {
  const igual = real();
  const dif = real(); dif.clau = 'Frase nova da Clau!';
  const txt = `${JSON.stringify(igual)}\n\n\`\`\`json\n${JSON.stringify(dif)}\n\`\`\``;
  const r = analisar(txt);
  assert.deepEqual(r.itens.map((it) => it.acao), ['igual', 'bloqueado']);
  assert.equal(analisar(txt, materias(), true).itens[1].acao, 'gravar');
  assert.equal(lerResposta('{"id": "a" "x"}').falhas.length, 1);
});

test('aviso: V ou F desequilibrado', () => {
  const a = real();
  a.questoes.filter((q) => q.tipo === 'vf').forEach((q) => { q.resposta = true; });
  assert.ok(avisosAssunto(a).some((x) => x.includes('V ou F desequilibrado')));
  assert.ok(!avisosAssunto(real()).some((x) => x.includes('V ou F')));
});

test('lote: um prompt com 3 assuntos, na ordem, e as regras comuns uma só vez', () => {
  const ids = ['ci-invertebrados', 'ci-vertebrados', 'ci-cadeia-alimentar'];
  const t = montarLote(ids, montarPrompt);
  assert.equal((t.match(/^## ASSUNTO \d/gm) || []).length, 3);
  assert.equal((t.match(/^## REGRAS PEDAGÓGICAS/gm) || []).length, 1);
  assert.ok(t.includes(`na ordem: ${ids.join(', ')}`));
  assert.ok(!t.includes('Reaproveitar:'));
});

// Questões a mais (--acrescentar): juntam-se ao assunto sem trocar a lição; ficam "nova" até aprovar.
import { juntarQuestoes } from '../ferramentas/lib/acrescentar.js';
import { montarPromptMais } from '../ferramentas/lib/prompt-mais.js';

test('acrescentar: novas ganham ids seguintes e "nova"; repetidas ficam de fora; lição intacta', () => {
  const atual = real();
  const total = atual.questoes.length;
  const repetida = { ...atual.questoes[0], id: 'x' };
  const nova = { ...qDo(atual, 'vf'), id: 'lp-pronomes-retos-q01', afirmacao: 'Afirmação totalmente nova para o teste.' };
  const { dados, novas, repetidas } = juntarQuestoes(atual, { habilidades: atual.habilidades, questoes: [repetida, nova] });
  assert.equal(novas, 1); assert.equal(repetidas, 1);
  assert.equal(dados.questoes.length, total + 1);
  const ultima = dados.questoes.at(-1);
  assert.equal(ultima.nova, true);
  assert.equal(ultima.id, `lp-pronomes-retos-q${String(total + 1).padStart(2, '0')}`);
  assert.deepEqual(dados.cartoes, atual.cartoes);
  assert.equal(dados.revisada, atual.revisada);
});

test('acrescentar: o ciclo só junta com --acrescentar e valida o assunto inteiro', () => {
  const atual = real();
  const bloco = { id: atual.id, materia: atual.materia, titulo: atual.titulo, habilidades: atual.habilidades,
    questoes: [{ ...qDo(atual, 'vf'), id: 'z', afirmacao: 'Outra afirmação nova de teste.' }] };
  const txt = JSON.stringify(bloco);
  assert.equal(analisar(txt, materias()).itens[0].acao, 'erro'); // sem lição: não grava como assunto novo
  const it = analisar(txt, materias(), false, true).itens[0];
  assert.equal(it.acao, 'acrescentar');
  assert.equal(it.novas, 1);
  assert.equal(it.a.questoes.filter((q) => q.nova).length, 1);
});

test('prompt de questões a mais: lista as que já existem e pede só questões', () => {
  const p = montarPromptMais('lp-pronomes-retos', montarPrompt);
  const a = real();
  assert.match(p, /20 questões NOVAS/);
  assert.ok(p.includes(a.questoes[0].enunciado || a.questoes[0].afirmacao));
  assert.ok(!p.includes('"cartoes"'));
});

test('consertos: "porque" com uma frase a mais (a da certa, no começo) perde a 1ª, não a última', () => {
  const a = real();
  const q = a.questoes.find((x) => x.tipo === 'multipla');
  q.porque = ['sobre a certa', ...q.porque];
  const antes = q.porque.slice(1);
  consertarAssunto(a, [], []);
  assert.deepEqual(q.porque, antes);
});
