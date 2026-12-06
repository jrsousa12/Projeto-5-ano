import test from 'node:test';
import assert from 'node:assert/strict';
import { TIPOS_PASSO, RODADAS_PASSO, montarRodadaPasso } from '../app-aluna/js/motor/passo-a-passo.js';
import { gerarSoma, gerarSubtracao, gerarMultiplicacao, gerarDivisao } from '../app-aluna/js/motor/passos-contas.js';
import { gerarFracoes } from '../app-aluna/js/motor/passos-fracoes.js';
import { gerarPorcentagem } from '../app-aluna/js/motor/passos-porcentagem.js';

const aleatorio = (s = 17) => () => (s = (s * 16807) % 2147483647) / 2147483647;

function validarEtapas(item) {
  assert.ok(item.passos.length >= 2, `Item ${item.tipo} precisa ter ao menos 2 etapas`);
  for (const p of item.passos) {
    assert.ok(p.opcoes.includes(p.certa), `Opção certa ausente em: ${p.pergunta}`);
    assert.equal(new Set(p.opcoes).size, p.opcoes.length, `Opções repetidas em: ${p.pergunta}`);
    for (const op of p.opcoes) {
      assert.ok(!String(op).startsWith('-'), `Opção negativa encontrada: ${op}`);
    }
  }
}

test('passo-a-passo: montarRodadaPasso retorna 4 itens do tipo solicitado', () => {
  const rng = aleatorio();
  for (const t of TIPOS_PASSO) {
    const rodada = montarRodadaPasso(t.id, rng);
    assert.equal(rodada.length, RODADAS_PASSO);
    rodada.forEach((it) => assert.equal(it.tipo, t.id));
  }
});

test('soma: 2 000 contas com vai-um e resultado exato', () => {
  const rng = aleatorio(21);
  for (let i = 0; i < 2000; i += 1) {
    const it = gerarSoma(rng);
    validarEtapas(it);
    assert.equal(it.conta.total, it.conta.a + it.conta.b);
    assert.ok(it.passos.some((p) => p.efeito.vaiUm > 0), 'Soma deve ter pelo menos um vai-um');
  }
});

test('subtracao: 2 000 contas sem zeros no minuendo e com empréstimo', () => {
  const rng = aleatorio(31);
  for (let i = 0; i < 2000; i += 1) {
    const it = gerarSubtracao(rng);
    validarEtapas(it);
    assert.equal(it.conta.total, it.conta.a - it.conta.b);
    assert.ok(!String(it.conta.a).includes('0'), `Minuendo com zero: ${it.conta.a}`);
    assert.ok(it.passos.some((p) => p.efeito.acao === 'emprestar'), 'Subtração deve ter empréstimo');
  }
});

test('multiplicacao: 2 000 contas 3x1 algarismo corretas', () => {
  const rng = aleatorio(41);
  for (let i = 0; i < 2000; i += 1) {
    const it = gerarMultiplicacao(rng);
    validarEtapas(it);
    assert.equal(it.conta.total, it.conta.a * it.conta.b);
  }
});

test('divisao: 2 000 contas sem zero no meio do quociente', () => {
  const rng = aleatorio(51);
  for (let i = 0; i < 2000; i += 1) {
    const it = gerarDivisao(rng);
    validarEtapas(it);
    const { dividendo, divisor, quociente, resto } = it.conta;
    assert.equal(quociente, Math.floor(dividendo / divisor));
    assert.equal(resto, dividendo % divisor);
    const qStr = String(quociente);
    if (qStr.length === 3) assert.notEqual(qStr[1], '0');
  }
});

test('fracoes: 2 000 itens com mesmo denominador e resultado <= 1', () => {
  const rng = aleatorio(61);
  for (let i = 0; i < 2000; i += 1) {
    const it = gerarFracoes(rng);
    validarEtapas(it);
    assert.ok(it.conta.resNum <= it.conta.den, `Fração maior que 1: ${it.conta.resNum}/${it.conta.den}`);
  }
});

test('porcentagem: 2 000 itens apenas com 10/25/50/75/100 e resultado inteiro', () => {
  const rng = aleatorio(71);
  const permitidos = new Set([10, 25, 50, 75, 100]);
  for (let i = 0; i < 2000; i += 1) {
    const it = gerarPorcentagem(rng);
    validarEtapas(it);
    assert.ok(permitidos.has(it.conta.pct));
    assert.equal(it.conta.resultado, (it.conta.base * it.conta.pct) / 100);
    assert.ok(Number.isInteger(it.conta.resultado));
  }
});
