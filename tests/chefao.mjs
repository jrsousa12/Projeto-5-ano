// Teste no navegador do Desafio da Clau (chefão), na véspera da prova de Português (06/12):
// botão na matéria, 15 questões com golpes na hora, derrota (11 de 15) e vitória (15 de 15),
// troféu e medalha no Perfil e o 4º passo do plano da véspera.
// Uso: node tests/chefao.mjs (FOTOS=pasta salva capturas)
import { createRequire } from 'node:module';
import { mkdirSync } from 'node:fs';
import { iniciarServidor } from './ajudantes/servidor.mjs';
import { responder, questoesDaMateria, questaoDaRodada } from './ajudantes/responder.mjs';

const { chromium } = createRequire(import.meta.url)('playwright');
const FOTOS = process.env.FOTOS;
if (FOTOS) mkdirSync(FOTOS, { recursive: true });
const QUESTOES = questoesDaMateria('portugues');

let falhas = 0;
const conferir = (ok, msg) => { console.log(`${ok ? '✅' : '❌'} ${msg}`); if (!ok) falhas++; };
const foto = async (p, nome) => { if (FOTOS) await p.screenshot({ path: `${FOTOS}/${nome}.png`, fullPage: true }); };

const srv = await iniciarServidor();
const nav = await chromium.launch();
const erros = [];
const p = await (await nav.newContext({ viewport: { width: 390, height: 844 }, serviceWorkers: 'block' })).newPage();
p.on('pageerror', (e) => erros.push(e.message));
p.on('console', (m) => { if (m.type() === 'error') erros.push(m.text()); });
await p.clock.install({ time: new Date('2026-12-06T10:00:00') });
const url = (h) => `${srv.url}/app-aluna/?previa=0#${h}`;
const estado = () => p.evaluate(() => JSON.parse(localStorage.getItem('clau-v1')));

// Joga o desafio inteiro: acerta as questões em que certa(n) é verdadeiro.
async function jogar(certa) {
  for (let n = 0; n < 15; n++) {
    await p.waitForSelector('.area-resposta');
    const r = await p.evaluate(() => JSON.parse(localStorage.getItem('clau-rodada') || 'null'));
    const q = r && questaoDaRodada(QUESTOES, r, r.itens[r.i]?.id);
    if (!q) { conferir(false, `chefão: questão desconhecida (${r?.itens[r.i]?.id})`); return; }
    if (n === 0) conferir(r.itens.length === 15 && r.chefao, 'chefão com 15 questões');
    await responder(p, q, certa(n));
    await p.waitForSelector('.caixa-retorno');
    if (n === 0) {
      conferir(await p.locator('.caixa-retorno.ok').count() === 1 || !certa(0), 'correção aparece na hora');
      conferir(await p.locator('.coracoes .cheio').count() === (certa(0) ? 11 : 12), 'golpe tira um coração do chefão');
      await foto(p, 'c2-chefao-golpe');
    }
    await p.locator('.retorno .proxima').click();
  }
  await p.waitForSelector('.chefao-fim');
}

try {
  await p.goto(url('inicio'));
  await p.locator('#nome').fill('Ana');
  await p.getByRole('button', { name: 'Começar!' }).click();
  await p.waitForSelector('.grade-materias');

  await p.goto(url('materia/portugues'));
  conferir(await p.locator('.chefao-btn').count() === 1, 'matéria mostra o Desafio da Clau');
  await p.locator('.chefao-btn').click();
  await p.waitForSelector('.chefao-cartao');
  conferir((await p.locator('.chefao-nome').innerText()).includes('Dragão'), 'Português tem o Dragão das Palavras');
  conferir(await p.locator('.coracoes .cheio').count() === 12, 'chefão começa com 12 corações');
  await foto(p, 'c1-chefao-inicio');

  // 1ª tentativa: 11 de 15 → o chefão escapa.
  await jogar((n) => n >= 4);
  conferir((await p.locator('.nota-grande').innerText()) === '11 de 15', 'derrota: 11 de 15');
  conferir(await p.locator('.chefao-fim.escapou').count() === 1, 'chefão escapou e a Clau anima a tentar de novo');
  conferir(await p.locator('.por-assunto li').count() >= 1, 'mostra os assuntos para rever');
  await foto(p, 'c3-chefao-escapou');
  let e = await estado();
  conferir(e.chefoes.portugues?.tentativas === 1 && !e.chefoes.portugues.vitorias, 'tentativa gravada sem vitória');
  conferir(e.vespera?.portugues?.chefao === true, 'na véspera, conta como o 4º passo do plano');

  // 2ª tentativa: 15 de 15 → vitória, troféu e medalha.
  await p.locator('[data-nova]').click();
  await jogar(() => true);
  conferir(await p.locator('.chefao-fim.venceu').count() === 1, 'vitória: o chefão caiu');
  conferir((await p.locator('.chefao-fim').innerText()).includes('troféu'), 'ganhou o troféu de Português');
  await foto(p, 'c4-chefao-venceu');
  e = await estado();
  conferir(e.chefoes.portugues.vitorias === 1 && e.chefoes.portugues.melhor === 15, 'vitória e melhor resultado gravados');
  conferir(Boolean(e.medalhas.chefao), 'medalha Vencedora do chefão');

  await p.goto(url('perfil'));
  conferir(await p.locator('.trofeu.ganhou').count() === 1 && await p.locator('.trofeu').count() >= 2, 'perfil mostra o troféu de Português e os outros trancados');
  await foto(p, 'c5-perfil-trofeus');

  await p.goto(url('vespera/portugues'));
  await p.waitForSelector('.passos-vespera');
  conferir(await p.locator('.passo-vespera').count() === 4 && await p.locator('.passo-vespera.feito', { hasText: 'chefão' }).count() === 1, 'véspera: passo do chefão feito');
  const largura = await p.evaluate(() => document.documentElement.scrollWidth);
  conferir(largura <= 390, 'nada vaza para o lado');
  conferir(erros.length === 0, `sem erros no console${erros.length ? `: ${erros.join(' | ')}` : ''}`);
} catch (err) {
  conferir(false, `erro no teste: ${err.message}`);
} finally {
  await nav.close();
  srv.fechar?.();
  srv.close?.();
}
console.log(falhas ? `❌ ${falhas} falha(s)` : '✅ Desafio da Clau ok');
process.exit(falhas ? 1 : 0);
