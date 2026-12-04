// Testes do conferidor de contas de Matemática: números exatos, leitura de contas e gabaritos.
import test from 'node:test';
import assert from 'node:assert/strict';
import { fracao, somar, comparar, escrever, divisaoComResto } from '../app-aluna/js/motor/numeros.js';
import { contasNoTexto, valorDoTexto } from '../ferramentas/lib/expressoes.js';
import { conferirQuestao, conferirAssunto } from '../ferramentas/lib/conferir-contas.js';

const erros = (t) => contasNoTexto(t).filter((c) => c.erro).length;
const q = (x) => ({ id: 'ma-teste-q01', habilidade: 'EF05MA07', nivel: 1, ...x });

test('números exatos: frações, comparação e escrita', () => {
  assert.deepEqual(somar(fracao(5, 8), fracao(2, 8)), fracao(7, 8));
  assert.equal(comparar(fracao(2, 5), fracao(1, 3)), 1);
  assert.equal(escrever(fracao(29378)), '29 378');
  assert.equal(escrever(fracao(5, 2), { decimal: true }), '2,5');
  assert.deepEqual(divisaoComResto(139, 4), { quociente: 34, resto: 3 });
});

test('soma em palavras ("1 min e 20 s", "mais 15 min") não é lida como conta errada', () => {
  for (const t of ['1 min e 20 s = 80 segundos', '30 min até 20h00 mais 15 min = 20h15', '2 h e 30 min = 150 minutos']) assert.equal(erros(t), 0, t);
  assert.equal(erros('20 s = 90 segundos'), 1);
});

test('contas certas no texto não geram aviso', () => {
  for (const t of [
    '13 416 + 15 962 = 29 378', '3 × 2/8 = 2/8 + 2/8 + 2/8 = 6/8 do melão', '139 ÷ 4 = 34, e restam 3 unidades',
    '1 kg = 1 000 g e 1 t = 1 000 kg', '30 min = 1/2 h', 'Como 6/15 > 5/15, concluímos', '19h30 + 45 min = 20h15',
    '4 × 250 mL = 1 000 mL = 1 L', '1 000 − 850 = 150 kg', 'R$ 4,00 × 10 = R$ 40,00', '1/2 de 3 = 3/2 ou 1 1/2',
    '3/4 de hora = 45 minutos', '20 000 mL ÷ 500 mL = 40', '2,5 L = 2 500 mL',
  ]) assert.equal(erros(t), 0, t);
});

test('contas erradas no texto são encontradas', () => {
  for (const t of ['4 × 142 = 578', '139 ÷ 4 = 34 e resto 2', '1/2 > 3/4', '1 kg = 100 g', '19h30 + 45 min = 20h30', '5/8 + 2/8 = 7/16']) {
    assert.equal(erros(t), 1, t);
  }
  assert.equal(contasNoTexto('Em 2020 houve 3 485 internações').length, 0);
});

test('valor de alternativa com complemento', () => {
  assert.deepEqual(valorDoTexto('5/2, ou 2 1/2 de fita').v, fracao(5, 2));
  assert.deepEqual(valorDoTexto('1/2 hora (meia hora)').v, fracao(1800));
  assert.equal(valorDoTexto('31 balas para cada uma e sobra 1'), null);
});

test('múltipla: gabarito que não é o resultado da conta', () => {
  const certa = q({ tipo: 'multipla', enunciado: 'Quanto é 176 × 41?', alternativas: ['7 216', '7 116', '1 760'] });
  assert.deepEqual(conferirQuestao(certa), []);
  assert.equal(conferirQuestao({ ...certa, alternativas: ['7 116', '7 216', '1 760'] }).length, 2);
  const sinal = q({ tipo: 'multipla', enunciado: 'Qual sinal completa a comparação entre 3/5 e 4/7?', alternativas: ['<', '>', '='] });
  assert.equal(conferirQuestao(sinal).length, 1);
});

test('lacuna: resposta certa precisa fechar e as erradas não', () => {
  const l = q({ tipo: 'lacuna', enunciado: 'Comparando, 3/8 ___ 6/8.', alternativas: ['<', '>', '='] });
  assert.deepEqual(conferirQuestao(l), []);
  assert.equal(conferirQuestao({ ...l, alternativas: ['>', '<', '='] }).length, 2);
  const n = q({ tipo: 'lacuna', enunciado: 'Meio litro: 1/2 L = ___ mL.', alternativas: ['500', '250', '0,5'] });
  assert.deepEqual(conferirQuestao(n), []);
});

test('ligar, ordenar, V ou F e explicação', () => {
  const lig = q({ tipo: 'ligar', pares: [['145 × 22', '3 190'], ['1/3 e 2/3', '<'], ['54 × 31', '1 684']] });
  assert.equal(conferirQuestao(lig).length, 1);
  const ord = q({ tipo: 'ordenar', enunciado: 'Ordem crescente', itens: ['500 mg', '500 g', '1 t', '500 kg'] });
  assert.equal(conferirQuestao(ord).length, 1);
  assert.equal(conferirQuestao(q({ tipo: 'vf', afirmacao: '2/7 + 3/7 = 5/14', resposta: false })).length, 0);
  assert.equal(conferirQuestao(q({ tipo: 'vf', afirmacao: '2/7 + 3/7 = 5/14', resposta: true })).length, 1);
  assert.equal(conferirQuestao(q({ tipo: 'vf', afirmacao: 'x', resposta: true, explicacao: '568 + 1 420 = 1 998' })).length, 1);
});

test('assunto inteiro: cartões e resumão também são conferidos', () => {
  const a = { id: 'ma-teste', cartoes: [{ texto: '8/8 − 7/8 = 1/8', exemplo: '2 × 13 416 = 26 822' }], resumao: ['1 L = 1 000 mL'], questoes: [] };
  assert.equal(conferirAssunto(a).length, 1);
});

test('situação-problema: a explicação precisa chegar na alternativa certa', () => {
  const carros = q({ tipo: 'multipla', enunciado: 'Passaram 12 340 carros na 1ª hora e 14 825 na 2ª. Quantos ao todo?',
    alternativas: ['27 165', '26 165', '27 155'], explicacao: 'Somando 12 340 + 14 825, trocamos 11 centenas e obtemos 27 165 carros.' });
  assert.deepEqual(conferirQuestao(carros), []);
  assert.equal(conferirQuestao({ ...carros, alternativas: ['26 165', '27 165', '27 155'] }).length, 1);
  const album = q({ tipo: 'multipla', enunciado: 'Que fração do álbum falta?', alternativas: ['3/10', '7/10', '1/10'],
    explicacao: 'Ele já colou 4/10 + 3/10 = 7/10; como o álbum inteiro é 10/10, falta 10/10 − 7/10 = 3/10.' });
  assert.deepEqual(conferirQuestao(album), []);
  assert.equal(conferirQuestao({ ...album, alternativas: ['7/10', '3/10', '1/10'] }).length, 1, 'vale o resultado final');
  const hora = q({ tipo: 'multipla', enunciado: 'A que horas começou o 2º tempo?', alternativas: ['19h30', '19h15', '19h00'],
    explicacao: 'O jogo começou às 18h30; o 1º tempo foi até 19h15 e o 2º tempo começou às 19h30.' });
  assert.deepEqual(conferirQuestao(hora), []);
  assert.equal(conferirQuestao({ ...hora, alternativas: ['19h15', '19h30', '19h00'] }).length, 1);
});

test('alternativas que são afirmações: a certa é verdadeira e as erradas, falsas', () => {
  const m = q({ tipo: 'multipla', enunciado: 'Qual comparação é verdadeira?', explicacao: 'Como 9 > 8, 3/4 > 2/3.',
    alternativas: ['3/4 > 2/3, pois 9/12 > 8/12', '3/4 < 2/3, pois 9/12 < 8/12', '2/3 > 3/4, pois 3 é menor que 4'] });
  assert.deepEqual(conferirQuestao(m), []);
  assert.equal(conferirQuestao({ ...m, alternativas: [m.alternativas[1], m.alternativas[0], m.alternativas[2]] }).length, 2);
});
