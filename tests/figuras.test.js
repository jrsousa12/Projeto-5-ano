// Figuras das questões: os modelos do roteiro valem, os erros são pegos e os desenhos saem certos.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { errosFigura, figuraHtml, descreverFigura } from '../app-aluna/js/figuras/index.js';
import { FORMAS } from '../app-aluna/js/figuras/fichas-formas.js';
import { medir } from '../app-aluna/js/figuras/malha.js';
import { enunciado, textoParaOuvir } from '../app-aluna/js/questoes/montar.js';
import { apoioTexto } from '../ferramentas/lib/apoio.js';
import { montarPrompt } from '../ferramentas/prompt-gemini.js';
import { validarAssunto } from '../ferramentas/lib/regras.js';
import { materias } from '../ferramentas/lib/arquivos.js';

const roteiro = readFileSync(new URL('../roteiros/regras-figuras.md', import.meta.url), 'utf8');
const modelos = Object.fromEntries([...roteiro.matchAll(/```json\n(.*)\n```/g)].map((m) => JSON.parse(m[1])).map((f) => [f.tipo, f]));
const erro = (f, re) => assert.match(errosFigura(f).join(' | '), re);

test('os 8 modelos do roteiro são válidos, desenham e têm descrição', () => {
  assert.deepEqual(Object.keys(modelos).sort(), ['cartaz', 'formas', 'grafico', 'malha', 'mapa', 'quadrinhos', 'reta', 'tabela']);
  for (const f of Object.values(modelos)) {
    assert.deepEqual(errosFigura(f), [], f.tipo);
    assert.match(figuraHtml(f), /^<figure/);
    assert.ok(!/NaN|undefined/.test(figuraHtml(f) + descreverFigura(f) + apoioTexto({ figura: f }).join()), f.tipo);
  }
});

test('todas as formas da ficha estão no roteiro e no quadro de 100 × 100', () => {
  for (const [nome, svg] of Object.entries(FORMAS)) {
    assert.match(roteiro, new RegExp(`\\b${nome}\\b`), nome);
    [...svg.matchAll(/points="([^"]+)"/g)].flatMap((m) => m[1].split(/[ ,]/).map(Number)).forEach((n) => assert.ok(n >= 0 && n <= 100, `${nome}: ${n}`));
  }
});

test('dados errados são pegos, sem quebrar', () => {
  const { grafico, reta, malha, mapa, tabela, formas, quadrinhos } = modelos;
  erro({ tipo: 'pizza' }, /desconhecido/); erro(null, /desconhecido/); erro({ tipo: 'constructor' }, /desconhecido/);
  erro({ ...tabela, linhas: [['5º A', 1], ['5º B', 1, 2]] }, /não tem 3 células/);
  erro({ ...grafico, passo: 10 }, /difícil de ler/);
  erro({ ...grafico, passo: 1 }, /mais de 10/);
  erro({ ...grafico, barras: [['Paralelepípedo', 2], ['Uva', 4], ['Pera', 4], ['Kiwi', 4]] }, /longo demais/);
  erro({ ...reta, pontos: [{ em: 2.5, nome: 'P' }] }, /entrega a resposta/);
  erro({ ...reta, pontos: [{ em: 2.33, nome: 'P' }] }, /risquinho/);
  erro({ ...reta, inicio: 1000, fim: 2000, passo: 100, mostrar: [1000, 1100, 1200], pontos: [] }, /encavalados/);
  erro({ ...malha, figuras: [{ pontos: [[0, 0], [2, 2], [2, 0], [0, 2]] }] }, /fora de ordem/);
  erro({ ...malha, figuras: [{ pontos: [[0, 0], [12, 0], [0, 2]] }] }, /dentro da malha/);
  erro({ ...malha, figuras: [{ nome: 'A', pontos: [[0, 0], [3, 0], [3, 3], [0, 3]] }, { nome: 'B', pontos: [[1, 1], [2, 1], [2, 2], [1, 2]] }] }, /em cima da outra/);
  erro({ ...mapa, lugares: [{ nome: 'Escola', icone: '🏫', em: 'H9' }] }, /não existe/);
  erro({ ...mapa, caminho: ['A1', 'B2'] }, /uma casa por vez/);
  erro({ ...formas, itens: [{ forma: 'estrela' }] }, /não existe/);
  erro({ ...formas, itens: [{ forma: 'cubo' }, { forma: 'cone' }] }, /"nome" diferente/);
  erro({ ...quadrinhos, quadros: [{}] }, /vazio/);
});

test('malha: área e perímetro contados pelo motor', () => {
  assert.deepEqual(medir([[1, 1], [4, 1], [4, 3], [1, 3]]), { area: 6, perimetro: 10 });
  assert.deepEqual(medir([[5, 1], [9, 1], [9, 5], [7, 5], [7, 3], [5, 3]]), { area: 12, perimetro: 16 });
  assert.deepEqual(medir([[0, 0], [2, 2], [0, 2]]), { area: 2, perimetro: null });
});

test('a questão mostra a figura; a voz descreve sem dizer a forma nem os valores; textos são escapados', () => {
  const q = { tipo: 'multipla', enunciado: 'Que forma é essa?', figura: { tipo: 'formas', itens: [{ forma: 'trapezio' }] } };
  assert.match(enunciado(q), /<figure[\s\S]*<\/figure><p class="enunciado">/);
  assert.equal(textoParaOuvir(q), 'Uma forma desenhada. Que forma é essa?');
  assert.ok(!enunciado(q).includes('trapezio'));
  assert.ok(!/8|11/.test(descreverFigura(modelos.grafico)));
  assert.ok(!figuraHtml({ ...modelos.tabela, titulo: '<img src=x>' }).includes('<img'));
  assert.ok(!figuraHtml({ ...modelos.malha, lado: '<b>1' }).includes('<b>1'));
});

test('assunto com figura: o prompt leva as regras e o validador exige o desenho', () => {
  const ids = materias().flatMap((m) => m.assuntos).filter((a) => a.figura).map((a) => a.id);
  assert.equal(ids.length, 7);
  ids.forEach((id) => { const p = montarPrompt(id); assert.match(p, /Figuras das questões/); assert.match(p, /Foco deste assunto/); });
  assert.ok(!montarPrompt('ma-porcentagem').includes('Figuras das questões'));
  const a = { id: ids[1], materia: 'matematica', habilidades: ['EF05MA14'], questoes: [{ id: `${ids[1]}-q01`, tipo: 'vf' }, { id: `${ids[1]}-q02`, tipo: 'vf', figura: { tipo: 'mapa' } }] };
  const erros = validarAssunto(a, materias()).join('\n');
  assert.match(erros, /q01: falta "figura"/);
  assert.match(erros, /q02: figura: mapa precisa/);
});
