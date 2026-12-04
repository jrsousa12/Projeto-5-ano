// Mercadinho da Clau (#mercadinho, Matemática): ficha de produtos, total, alternativas e troco.
import test from 'node:test';
import assert from 'node:assert/strict';
import { PRODUTOS_MERCADINHO } from '../app-aluna/js/motor/fichas-mercadinho.js';
import { sortearMercadinho, montarRodadaMercadinho, opcoesTotal, conferirTroco, jeitoDeDar, explicarTotal, explicarTroco,
  reais, soma, DINHEIRO, RODADAS_MERCADINHO } from '../app-aluna/js/motor/mercadinho.js';

const aleatorio = (s = 7) => () => (s = (s * 16807) % 2147483647) / 2147483647;

test('mercadinho: ficha com preços em centavos, múltiplos de 5', () => {
  assert.ok(PRODUTOS_MERCADINHO.length >= 10);
  assert.equal(new Set(PRODUTOS_MERCADINHO.map((p) => p.nome)).size, PRODUTOS_MERCADINHO.length);
  for (const p of PRODUTOS_MERCADINHO) for (const c of p.precos) assert.ok(Number.isInteger(c) && c > 0 && c % 5 === 0, `${p.nome}: ${c}`);
});

test('mercadinho: reais com vírgula e dois centavos', () => {
  assert.equal(reais(550), 'R$ 5,50');
  assert.equal(reais(5), 'R$ 0,05');
  assert.equal(reais(10000), 'R$ 100,00');
});

test('mercadinho: total, troco, alternativas e níveis em muitos sorteios', () => {
  const al = aleatorio();
  for (let n = 0; n < 600; n++) {
    const nivel = 1 + (n % 3);
    const x = sortearMercadinho(al, nivel);
    assert.equal(x.total, soma(x.itens.map((i) => i.preco * i.qtd)));
    assert.equal(new Set(x.itens.map((i) => i.nome)).size, x.itens.length, 'produto repetido');
    assert.equal(x.itens.length, nivel === 3 ? 3 : 2);
    if (nivel === 1) assert.ok(x.itens.every((i) => i.qtd === 1));
    if (nivel === 2) assert.ok(x.itens.some((i) => i.qtd > 1));
    assert.ok(x.pago > x.total && x.troco === x.pago - x.total && x.troco % 5 === 0);
    assert.equal(x.opcoes.length, 4);
    assert.equal(new Set(x.opcoes).size, 4);
    assert.ok(x.opcoes.includes(x.total) && x.opcoes.every((v) => v > 0));
    const pecas = jeitoDeDar(x.troco);
    assert.ok(pecas.every((c) => DINHEIRO.includes(c)) && conferirTroco(x, pecas));
    assert.ok(!conferirTroco(x, [...pecas, 5]));
  }
});

test('mercadinho: erros típicos entram nas alternativas', () => {
  const itens = [{ nome: 'Pão', preco: 75, qtd: 2 }, { nome: 'Leite', preco: 450, qtd: 1 }]; // 1,50 + 4,50 = 6,00
  const op = opcoesTotal(itens, 600, aleatorio());
  assert.ok(op.includes(525), 'esqueceu a quantidade');
  assert.ok(op.includes(500), 'esqueceu o vai um dos centavos');
  assert.ok(op.includes(150), 'esqueceu um item');
});

test('mercadinho: rodada com 6 compras e explicações com as contas', () => {
  const r = montarRodadaMercadinho(aleatorio(3));
  assert.equal(r.length, RODADAS_MERCADINHO);
  const x = { itens: [{ nome: 'Pão', preco: 75, qtd: 2 }, { nome: 'Leite', preco: 450, qtd: 1 }], total: 600, pago: 1000, troco: 400 };
  assert.match(explicarTotal(x), /2 × R\$ 0,75 = R\$ 1,50/);
  assert.match(explicarTroco(x), /R\$ 10,00 − R\$ 6,00 = <strong>R\$ 4,00/);
  const y = { ...x, total: 550, troco: 450 };
  assert.match(explicarTroco(y), /de R\$ 5,50 até R\$ 6,00 faltam R\$ 0,50/);
  assert.match(explicarTroco(y), /R\$ 2,00 \+ R\$ 2,00 \+ R\$ 0,50/);
});
