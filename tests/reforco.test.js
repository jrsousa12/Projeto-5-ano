// Testes do motor do reforço de 2º e 3º ano (ferramentas/reforco.js) e do que ele gravou em roteiros/reforco/.
import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { converter, motivoFora, escolher, molde, posicaoCerta, montar } from '../ferramentas/lib/reforco.js';
import { validarAssunto } from '../ferramentas/lib/regras.js';
import { pacotes, montarPedido, lerPacote, arquivoResposta } from '../ferramentas/lib/reforco-gemini.js';
import { PASTA, lerFicha, gravados } from '../ferramentas/reforco.js';
import { CONTEUDO, RAIZ, lerJson, materias } from '../ferramentas/lib/arquivos.js';
import { descritor } from '../app-aluna/js/motor/saeb.js';

const tema = { hab: 'EF02MA05', materia: 'matematica', titulo: 'Somas', descritor: 'MA-D17', regras: [{ re: 'ganhou', descritor: 'MA-D19' }] };
const q = (x) => ({ id: 'mat-1', habilidadeBNCC: 'EF02MA05', nivel: 1, tipo: 'multipla', enunciado: 'Quanto é 5 x 2?', opcoes: ['7', '10', '12'], correta: 1, explicacao: '5 x 2 = 10. Resposta: 10.', ...x });
const motivo = (x, t = tema, fora = {}) => motivoFora(q(x), converter(q(x), t), t, fora);

test('a certa vai para a 1ª posição, nos três formatos de gabarito', () => {
  assert.equal(posicaoCerta(q({ tipo: 'operacao', opcoes: [9, 10, 11], correta: 10 })), 1);
  assert.equal(posicaoCerta(q({ tipo: 'completar', opcoes: ['a', 'b', 'c'], correta: 'c' })), 2);
  assert.deepEqual(converter(q(), tema).alternativas, ['10', '7', '12']);
});

test('converte sinais, explicação, texto de leitura, sinal sozinho e descritor', () => {
  const n = converter(q(), tema);
  assert.equal(n.enunciado, 'Quanto é 5 × 2?');
  assert.equal(n.explicacao, '5 × 2 = 10.');
  assert.equal(n.descritor, 'MA-D17');
  assert.equal(converter(q({ enunciado: 'Ana tinha 5 e ganhou 2. Com quantos ficou?' }), tema).descritor, 'MA-D19');
  const l = converter(q({ enunciado: 'Leia: "O gato preto dormia no sofá." Onde o gato dormia?' }), tema);
  assert.deepEqual([l.texto, l.enunciado], ['O gato preto dormia no sofá.', 'Onde o gato dormia?']);
  assert.equal(converter(q({ opcoes: ['?', '.', '!'], correta: 1 }), tema).alternativas[0], '. (ponto final)');
});

test('barra questão com problema e deixa passar a boa', () => {
  assert.equal(motivo({}), null);
  assert.equal(motivo({}, tema, { 'mat-1': 'x' }), 'barrada na leitura');
  assert.equal(motivo({}, { ...tema, excluir: 'quanto' }), 'fora do tema');
  assert.equal(motivo({ figura: '🐦' }), 'precisa do desenho');
  assert.equal(motivo({ apoioVisual: {}, enunciado: 'Quantas maçãs há?' }), 'precisa do desenho');
  assert.equal(motivo({ apoioVisual: {} }), null);
  assert.equal(motivo({ explicacao: '5 x 2 = 11.' }), 'conta não fecha');
  assert.equal(motivo({ enunciado: 'Qual frase está certa?', opcoes: ['O gato dormiu.', 'O gato dormiu?', 'O gato dormiu!'], correta: 0, explicacao: 'Afirma.' }), 'mais de uma certa');
  assert.equal(motivo({ enunciado: 'Sobre o que é o texto?', opcoes: ['Do gato.', 'Da rua.', 'Do sol.'], explicacao: 'Fala.' }), 'resposta não combina com a pergunta');
});

test('escolhe por nível, sem repetir molde, e completa com os mais fáceis', () => {
  const lista = [1, 2, 3, 4, 5, 6].map((i) => ({ origem: `a${i}`, nivel: 1, enunciado: `Qual é o dobro de ${i}?`, alternativas: [`${i * 2}`] }));
  assert.equal(molde(lista[0]), 'qual é o dobro de #');
  assert.equal(escolher(lista, 2, 3).length, 3);
  const palavras = ['gato azul', 'rio fundo', 'bola nova', 'casa velha'];
  const outras = palavras.map((p, i) => ({ origem: `b${i}`, nivel: i < 3 ? 1 : 3, enunciado: `${p} ${p}?`, alternativas: [p] }));
  assert.deepEqual(escolher(outras, 1).map((x) => x.nivel), [1, 1, 3]);
  const ficha = { temas: [tema], porNivel: 1, fora: {} };
  const r = montar([q(), q({ id: 'mat-2', habilidadeBNCC: 'EF09MA01' })], ficha);
  assert.deepEqual(r.assuntos[0].questoes.map((x) => [x.id, x.origem]), [['rf-ef02ma05-q01', 'mat-1']]);
});

test('ficha e arquivos gravados: 22 temas × 30, descritores válidos, fora dos assuntos do 5º ano', () => {
  const ficha = lerFicha();
  const arqs = readdirSync(PASTA).filter((f) => f.endsWith('.json'));
  assert.equal(arqs.length, ficha.temas.length);
  const noApp = new Set(materias().flatMap((m) => m.assuntos.map((a) => a.id)));
  const origens = new Set();
  for (const f of arqs) {
    const a = lerJson(join(PASTA, f));
    assert.equal(a.revisada, true, `${a.id} aprovado pelo dono em 01/01/2027`);
    assert.equal(a.questoes.length, ficha.porNivel * 3, a.id);
    assert.ok(!noApp.has(a.id) && !existsSync(join(CONTEUDO, a.materia, f)), `${a.id} não é assunto do 5º ano`);
    for (const x of a.questoes) {
      assert.ok(descritor(x.descritor), x.id);
      assert.ok(!ficha.fora[x.origem], `${x.origem} está barrada`);
      assert.ok(x.alternativas.length === 3 && !origens.has(x.origem), x.id);
      origens.add(x.origem);
    }
  }
});

// Resposta de faz de conta do Gemini, completa, para qualquer assunto.
const resposta = (a) => ({
  id: a.id, clau: 'Vamos!', objetivos: ['Vou aprender a ler.', 'Vou aprender a contar.'],
  cartoes: [1, 2, 3, 4].map((i) => ({ titulo: `T${i}`, texto: 'x', exemplo: 'y' })), fiqueDeOlho: ['a', 'b'],
  palavrasChave: ['a', 'b', 'c'].map((termo) => ({ termo, significado: 's' })), resumao: ['1', '2', '3', '4'],
  porques: Object.fromEntries(a.questoes.map((x) => [x.id.split('-').at(-1), Object.fromEntries(x.alternativas.slice(1).reverse().map((e) => [e, `porquê de ${e}`]))])),
});

test('ida e volta: a resposta completa encaixa nos 22 temas, mesmo com a ordem trocada', () => {
  for (const a of gravados()) {
    const { prontos, erros } = lerPacote(`Aqui está:\n${JSON.stringify(resposta(a))}`, (id) => (id === a.id ? a : null));
    assert.deepEqual(erros, [], a.id);
    for (const x of prontos[0].questoes) assert.deepEqual(x.porque, x.alternativas.slice(1).map((e) => `porquê de ${e}`), x.id);
    assert.equal(prontos[0].cartoes.length, 4);
    assert.equal(prontos[0].revisada, a.revisada);
  }
});

test('os 22 temas gravados estão completos e válidos', () => {
  for (const a of gravados()) {
    assert.deepEqual(validarAssunto(a, [{ id: a.materia, assuntos: [{ id: a.id }] }]), [], a.id);
    assert.ok(a.questoes.every((x) => x.porque.length === x.alternativas.length - 1), a.id);
  }
  const q = gravados().find((a) => a.id === 'rf-ef02ma01').questoes[11];
  assert.deepEqual(q.alternativas.filter((n) => Number(n) < 23), ['18'], 'só uma resposta certa');
});

test('resposta com problema não encaixa e diz o que faltou', () => {
  const a = gravados()[0];
  const tentar = (mexer) => { const r = resposta(a); mexer(r); return lerPacote(JSON.stringify(r), (id) => (id === a.id ? a : null)); };
  const falha = (mexer, msg) => { const r = tentar(mexer); assert.equal(r.prontos.length, 0); assert.match(r.erros.join('\n'), msg); };
  falha((r) => { delete r.porques.q07; }, /q07: faltou o porquê/);
  falha((r) => { r.porques.q01 = { 'Outra coisa': 'x', 'Mais uma': 'y' }; }, /q01: sem porquê para/);
  falha((r) => { r.porques.q99 = {}; }, /"q99" não existe/);
  falha((r) => { r.cartoes = r.cartoes.slice(0, 2); }, /cartoes/);
  falha((r) => { r.id = 'rf-nada'; }, /não é do reforço/);
  assert.match(lerPacote(JSON.stringify(resposta(a)).slice(0, -40), () => a).erros.join(), /cortada/);
  assert.match(lerPacote('oi', () => a).erros.join(), /não achei/);
});

test('pedidos: 11 pacotes em dia com as questões, todos na fila do Gemini', () => {
  const ficha = lerFicha();
  const lotes = pacotes(gravados(), ficha.porPacote);
  const fila = readFileSync(join(RAIZ, 'roteiros', 'fila-gemini.md'), 'utf8');
  assert.equal(lotes.length, 11);
  lotes.forEach((l, i) => {
    const arq = `roteiros/prompts/reforco-${i + 1}.md`;
    const txt = readFileSync(join(RAIZ, arq), 'utf8');
    assert.equal(txt, montarPedido(l, ficha, i + 1, lotes.length), `${arq}: rode node ferramentas/reforco.js --prompts`);
    assert.ok(!txt.includes('undefined'), arq);
    assert.ok(fila.includes(arq) && fila.includes(arquivoResposta(i + 1)), arq);
    l.forEach((a) => assert.ok(txt.includes(a.id)));
  });
});
