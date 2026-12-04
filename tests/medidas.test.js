// Laboratório de medidas (#medidas, Matemática): sorteio, limites, conferência e explicações.
import test from 'node:test';
import assert from 'node:assert/strict';
import { montarRodadaMedidas, sortearMedida, mover, conferirMedida, explicarMedida, formatar, hora, milhar,
  INSTRUMENTOS, LIMITES, PESOS, COPO, RODADAS_MEDIDAS } from '../app-aluna/js/motor/medidas.js';

const aleatorio = (s = 11) => () => (s = (s * 16807) % 2147483647) / 2147483647;

test('medidas: rodada com 2 de cada instrumento', () => {
  const r = montarRodadaMedidas(aleatorio());
  assert.equal(r.length, RODADAS_MEDIDAS);
  for (const t of INSTRUMENTOS) assert.equal(r.filter((x) => x.tipo === t).length, 2, t);
});

test('medidas: alvos dentro da escala e alcançáveis com os botões', () => {
  const al = aleatorio(5);
  for (let n = 0; n < 2000; n++) {
    const x = sortearMedida(INSTRUMENTOS[n % 5], al);
    const [min, max] = LIMITES[x.tipo];
    assert.ok(Number.isInteger(x.alvo) && Number.isInteger(x.inicio), x.pedido);
    if (x.tipo === 'relogio') assert.equal(x.alvo % 5, 0, x.pedido);
    else assert.ok(x.alvo >= min && x.alvo <= max && x.alvo !== x.inicio, `${x.tipo}: ${x.alvo}`);
    if (x.tipo === 'jarra') assert.equal(x.alvo % COPO, 0);
    if (x.tipo === 'balanca') assert.equal(x.alvo % 100, 0);
    assert.ok(!x.pedido.includes('undefined') && !x.exp.includes('undefined') && !x.exp.includes('NaN'), x.exp);
    assert.equal((x.pedido.match(/\*\*/g) || []).length % 2, 0, 'negrito aberto');
    assert.ok(conferirMedida(x, x.alvo));
    assert.ok(!conferirMedida(x, x.alvo + (x.tipo === 'relogio' ? 5 : 1)));
  }
});

test('medidas: contas das explicações batem com o alvo', () => {
  const al = aleatorio(9);
  for (let n = 0; n < 500; n++) {
    const x = sortearMedida('regua', al);
    assert.ok(x.exp.includes(`${x.alvo} mm`), x.exp);
    const b = sortearMedida('balanca', al);
    assert.ok(b.exp.includes(`${milhar(b.alvo)} g`), b.exp);
    const j = sortearMedida('jarra', al);
    assert.ok(j.exp.includes(`${milhar(j.alvo)} mL`) || (j.alvo === 1000 && j.exp.includes('1 L')), j.exp);
    const r = sortearMedida('relogio', al);
    assert.ok(r.exp.includes(hora(r.alvo)) || r.exp.includes(hora(r.alvo % 720)), r.exp);
  }
});

test('medidas: botões param na escala e o relógio dá a volta', () => {
  assert.equal(mover('regua', 98, 10), 100);
  assert.equal(mover('termometro', 2, -5), 0);
  assert.equal(mover('jarra', 2000, COPO), 2000);
  assert.equal(mover('relogio', 0, -5), 715);
  assert.equal(mover('relogio', 700, 60), 40);
});

test('medidas: relógio confere de 12 em 12 horas; formatos', () => {
  const x = { tipo: 'relogio', alvo: 20 * 60 + 15 };
  assert.ok(conferirMedida(x, 8 * 60 + 15));
  assert.equal(hora(19 * 60 + 30), '19h30');
  assert.equal(hora(7 * 60), '7h');
  assert.equal(formatar('relogio', 0), '12h');
  assert.equal(formatar('regua', 75), '7 cm e 5 mm (75 mm)');
  assert.equal(formatar('balanca', 1400), '1 kg e 400 g (1 400 g)');
  assert.ok(explicarMedida({ tipo: 'termometro', alvo: 31, exp: 'Ok.' }, 30).includes('Você marcou 30 °C'));
  assert.ok(!explicarMedida({ tipo: 'termometro', alvo: 31, exp: 'Ok.' }, 31).includes('Você marcou'));
});

test('medidas: pesos da balança formam qualquer alvo (múltiplo de 100) com até 12 peças', () => {
  for (let alvo = 100; alvo <= 4000; alvo += 100) {
    let resto = alvo; let n = 0;
    for (const p of PESOS) while (resto >= p) { resto -= p; n++; }
    assert.equal(resto, 0); assert.ok(n <= 12, `${alvo}: ${n}`);
  }
});
