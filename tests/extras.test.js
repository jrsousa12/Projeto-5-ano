// Testes dos 8 recursos de 04/12 (motores puros): véspera, caça ao sujeito, conjugador, álbum,
// prêmio colorível, Clau do momento, pizza, loja e mapa dos climas.
import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { base } from '../app-aluna/js/estado.js';
import { emVespera, situacaoVespera, marcarVespera, PASSOS_VESPERA } from '../app-aluna/js/motor/vespera.js';
import { SUJEITOS, PREDICADOS } from '../app-aluna/js/motor/fichas-sujeito.js';
import { partirFrase, fraseDireta, montarRodadaSujeito, conferirSujeito, textoDe } from '../app-aluna/js/motor/sujeito.js';
import { tabelaConjugacao, VERBOS_CONJUGADOR, ehIrregular } from '../app-aluna/js/motor/conjugar-tabela.js';
import { TEMPOS } from '../app-aluna/js/motor/conjugar.js';
import { FIGURINHAS, ganharFigurinha, figurinhaNova, contarFigurinhas, daFigurinha } from '../app-aluna/js/motor/figurinhas.js';
import { ANIMAIS } from '../app-aluna/js/motor/fichas-jogos.js';
import { registrarResposta } from '../app-aluna/js/motor/revisao.js';
import { DESENHOS, PALETA } from '../app-aluna/js/colorir-desenhos.js';
import { materiaConcluida, desenhosLiberados, pintar, corDe, apagarPintura } from '../app-aluna/js/motor/colorir.js';
import { momentoClau } from '../app-aluna/js/motor/clau-momento.js';
import { ACESSORIOS } from '../app-aluna/js/clau-pecas.js';
import { acessoriosLiberados } from '../app-aluna/js/motor/clau-visual.js';
import { montarRodadaPizza, conferirPizza, explicarPizza } from '../app-aluna/js/motor/pizza.js';
import { montarRodadaLoja } from '../app-aluna/js/motor/loja.js';
import { CLIMAS, pontosDe, projetar, montarQuizClimas } from '../app-aluna/js/motor/climas.js';

// Sorteio repetível para os testes.
const semente = (s = 7) => () => { s = (s * 1103515245 + 12345) % 2147483648; return s / 2147483648; };

test('véspera: vale no dia anterior e no dia da prova; 4 passos em ordem', () => {
  assert.equal(emVespera('2026-12-07', '2026-12-06'), true);
  assert.equal(emVespera('2026-12-07', '2026-12-07'), true);
  assert.equal(emVespera('2026-12-07', '2026-12-05'), false);
  assert.equal(emVespera('2026-12-07', '2026-12-08'), false);
  const e = base();
  assert.equal(situacaoVespera(e, 'portugues', '2026-12-06').proximo, 'resumao');
  marcarVespera(e, 'portugues', '2026-12-06', 'resumao');
  marcarVespera(e, 'portugues', '2026-12-06', 'relampago');
  assert.equal(situacaoVespera(e, 'portugues', '2026-12-06').proximo, 'simulado');
  marcarVespera(e, 'portugues', '2026-12-06', 'simulado');
  assert.equal(situacaoVespera(e, 'portugues', '2026-12-06').proximo, 'chefao');
  marcarVespera(e, 'portugues', '2026-12-06', 'chefao');
  const s = situacaoVespera(e, 'portugues', '2026-12-06');
  assert.equal(s.pronto, true);
  assert.equal(s.feitos, PASSOS_VESPERA.length);
  assert.equal(situacaoVespera(e, 'portugues', '2026-12-07').feitos, 0, 'zera no outro dia');
  assert.equal(marcarVespera(e, 'portugues', '2026-12-06', 'xx'), false);
});

test('caça ao sujeito: partir, conferir e concordância verbal', () => {
  const p = partirFrase('Ontem [minha tia] fez pipoca.');
  assert.deepEqual(p.map((x) => x.sujeito), [false, true, true, false, false]);
  assert.equal(textoDe(p, true), 'minha tia');
  assert.equal(conferirSujeito(p, [1, 2]), true);
  assert.equal(conferirSujeito(p, [1]), false);
  assert.equal(conferirSujeito(p, [1, 2, 3]), false);
  const al = semente();
  for (let i = 0; i < 200; i++) {
    const f = fraseDireta(al);
    const [, suj, pred] = /^\[(.+)\] (.+)\.$/.exec(f);
    const num = [...SUJEITOS.pessoas, ...SUJEITOS.animais].find(([t]) => t === suj)[1];
    assert.ok([...PREDICADOS.pessoas, ...PREDICADOS.animais].some((x) => x[num] === pred), `concordância: ${f}`);
    assert.ok(partirFrase(f).some((x) => x.sujeito) && partirFrase(f).some((x) => !x.sujeito), f);
  }
  const r = montarRodadaSujeito(semente(3));
  assert.equal(r.length, 6);
  assert.equal(new Set(r.map((x) => textoDe(x))).size, 6, 'sem frase repetida');
});

test('conjugador: radical + terminação; irregulares inteiros', () => {
  const t = tabelaConjugacao('cantar', 'ind-pres');
  assert.deepEqual(t.map((l) => l.radical + l.fim), ['canto', 'cantas', 'canta', 'cantamos', 'cantais', 'cantam']);
  assert.equal(t[3].radical, 'cant');
  assert.equal(tabelaConjugacao('vender', 'ind-fut')[0].radical, 'vender');
  assert.equal(tabelaConjugacao('partir', 'sub-pres')[0].pronome, 'que eu');
  const ter = tabelaConjugacao('ter', 'ind-pres');
  assert.equal(ter[0].radical, '');
  assert.equal(ter[0].fim, 'tenho');
  assert.equal(ehIrregular('compor'), true);
  assert.equal(tabelaConjugacao('xyz', 'ind-pres'), null);
  for (const v of VERBOS_CONJUGADOR) for (const tp of Object.keys(TEMPOS)) {
    tabelaConjugacao(v, tp).forEach((l) => assert.equal(l.radical + l.fim, l.forma, `${v} ${tp}`));
  }
});

test('álbum: figurinhas únicas, grupos da ficha e ganho só em Ciências', () => {
  FIGURINHAS.forEach((f) => assert.ok(existsSync(new URL(`../app-aluna/img/ciencias/${f.img}.webp`, import.meta.url)), `imagem de ${f.id}`));
  assert.equal(new Set(FIGURINHAS.map((f) => f.id)).size, FIGURINHAS.length);
  FIGURINHAS.forEach((f) => assert.ok(ANIMAIS[f.grupo], `${f.id}: grupo ${f.grupo}`));
  const e = base();
  registrarResposta(e, { id: 'q1' }, 'lp-verbos', true, '2026-12-04');
  assert.equal(contarFigurinhas(e), 0);
  registrarResposta(e, { id: 'q2' }, 'ci-vertebrados', false, '2026-12-04');
  assert.equal(contarFigurinhas(e), 0, 'erro não dá figurinha');
  registrarResposta(e, { id: 'q3' }, 'ci-vertebrados', true, '2026-12-04');
  assert.equal(contarFigurinhas(e), 1);
  assert.ok(figurinhaNova(e));
  assert.equal(figurinhaNova(e), null, 'aviso só uma vez');
  for (let i = 0; i < FIGURINHAS.length + 2; i++) ganharFigurinha(e, '2026-12-04', semente(i));
  assert.equal(contarFigurinhas(e), FIGURINHAS.length);
  assert.ok(e.album.repetidas >= 1);
  assert.equal(daFigurinha('ci-x'), true);
});

test('colorir: matéria concluída libera o desenho; pintar só região e cor válidas', () => {
  const e = base();
  const aids = { portugues: ['a1', 'a2'], matematica: ['m1'] };
  assert.equal(materiaConcluida(e, []), false);
  e.assuntos.a1 = { estrelas: 2 };
  assert.deepEqual(desenhosLiberados(e, aids), []);
  e.assuntos.a2 = { estrelas: 1 };
  assert.deepEqual(desenhosLiberados(e, aids), ['clau']);
  assert.equal(pintar(e, 'clau', 'corpo', PALETA[2]), true);
  assert.equal(corDe(e, 'clau', 'corpo'), PALETA[2]);
  assert.equal(pintar(e, 'clau', 'nada', PALETA[2]), false);
  assert.equal(pintar(e, 'clau', 'corpo', '#123456'), false);
  apagarPintura(e, 'clau');
  assert.equal(corDe(e, 'clau', 'corpo'), '#ffffff');
  // Desenhos em arquivo (Ler-e-Brincar): o número de regiões bate com as partes brancas do .svg.
  for (const [id, d] of Object.entries(DESENHOS).filter(([, x]) => x.arquivo)) {
    const svg = readFileSync(new URL(`../app-aluna/${d.arquivo}`, import.meta.url), 'utf8');
    assert.equal((svg.match(/<path[^>]*? fill="#FFFFFF"/g) || []).length, d.regioes, id);
    assert.equal(pintar(e, id, `p${d.regioes - 1}`, PALETA[0]), true);
    assert.equal(pintar(e, id, `p${d.regioes}`, PALETA[0]), false);
  }
  const materias = Object.values(DESENHOS).map((d) => d.materia);
  assert.equal(new Set(materias).size, materias.length, 'um desenho por matéria');
});

test('Clau do momento: prova, véspera, noite; roupas do momento fora do Perfil', () => {
  assert.equal(momentoClau(10, 0).acessorio, 'trevo');
  assert.equal(momentoClau(22, 1).acessorio, 'oculos');
  assert.equal(momentoClau(22, 5).acessorio, 'touca');
  assert.equal(momentoClau(3, null).acessorio, 'touca');
  assert.equal(momentoClau(15, 5), null);
  ['trevo', 'oculos', 'touca'].forEach((a) => assert.ok(ACESSORIOS[a], a));
  const e = base();
  Object.keys(ACESSORIOS).forEach((k) => { e.medalhas[ACESSORIOS[k].medalha] = 'x'; });
  assert.ok(!acessoriosLiberados(e).includes('touca') && !acessoriosLiberados(e).includes('trevo'));
});

test('pizza: frações equivalentes que cabem na pizza', () => {
  const r = montarRodadaPizza(semente(5));
  assert.equal(r.length, 6);
  r.slice(0, 2).forEach((p) => assert.equal(p.d, p.fatias));
  r.forEach((p) => {
    assert.ok(Number.isInteger(p.precisa) && p.precisa > 0 && p.precisa < p.fatias, JSON.stringify(p));
    assert.equal(p.n * p.fatias, p.precisa * p.d);
    assert.ok(conferirPizza(p, p.precisa) && !conferirPizza(p, p.precisa + 1));
    assert.ok(explicarPizza(p).includes(`${p.precisa}`));
  });
});

test('loja: conta certa, alternativas diferentes e positivas', () => {
  for (const x of montarRodadaLoja(semente(9), 300)) {
    assert.ok(Number.isInteger(x.desconto));
    assert.equal(x.desconto, (x.preco * x.pct) / 100);
    assert.equal(x.certa, x.pergunta === 'final' ? x.preco - x.desconto : x.desconto);
    assert.ok(x.opcoes.includes(x.certa));
    assert.equal(new Set(x.opcoes).size, x.opcoes.length);
    assert.ok(x.opcoes.length >= 3 && x.opcoes.every((v) => v > 0));
  }
});

test('climas: 6 climas do resumão, caminhos válidos e quiz sem repetir', () => {
  assert.equal(CLIMAS.length, 6);
  assert.equal(new Set(CLIMAS.map((c) => c.id)).size, 6);
  CLIMAS.forEach((c) => assert.ok(c.onde && c.tempo && c.chuva && c.exemplo && c.area.length >= 3, c.id));
  CLIMAS.forEach((c) => assert.ok(/^[\d.]+,[\d.]+( [\d.]+,[\d.]+){2,}$/.test(pontosDe(c.area)), c.id));
  // Projeção bate com o contorno do mapa dos biomas: Chuí (200,356) e Ponta do Seixas (367,119).
  const perto = (a, b) => Math.abs(a - b) <= 3;
  const [cx, cy] = projetar([-53.37, -33.75]).map(Number);
  const [sx, sy] = projetar([-34.79, -7.15]).map(Number);
  assert.ok(perto(cx, 200) && perto(cy, 356) && perto(sx, 367) && perto(sy, 119));
  const q = montarQuizClimas(semente(2));
  assert.equal(q.length, 5);
  assert.equal(new Set(q).size, 5);
});
