// Teste no navegador do "Ciclo de vida do sapo" (#ciclo): botão na matéria, 4 etapas com desenho animado,
// acerto e erro, rodada de ordem (toque errado treme, certo vai para a casa) e o fim com recorde.
// Uso: node tests/ciclo.mjs (FOTOS=pasta salva capturas)
import { createRequire } from 'node:module';
import { mkdirSync } from 'node:fs';
import { iniciarServidor } from './ajudantes/servidor.mjs';

const { chromium } = createRequire(import.meta.url)('playwright');
const FOTOS = process.env.FOTOS;
if (FOTOS) mkdirSync(FOTOS, { recursive: true });
let falhas = 0;
const conferir = (ok, msg) => { console.log(`${ok ? '✅' : '❌'} ${msg}`); if (!ok) falhas++; };
const foto = async (p, nome) => { if (FOTOS) await p.screenshot({ path: `${FOTOS}/${nome}.png`, fullPage: true }); };

const srv = await iniciarServidor();
const nav = await chromium.launch();
const erros = [];
const p = await (await nav.newContext({ viewport: { width: 390, height: 844 }, serviceWorkers: 'block' })).newPage();
p.on('pageerror', (e) => erros.push(e.message));
p.on('console', (m) => { if (m.type() === 'error') erros.push(m.text()); });
const url = (h) => `${srv.url}/app-aluna/?previa=0#${h}`;
const ORDEM = ['Ovos', 'Girino', 'Girino com pernas', 'Sapo adulto'];

try {
  await p.goto(url('inicio'));
  await p.locator('#nome').fill('Ana');
  await p.getByRole('button', { name: 'Começar!' }).click();
  await p.waitForSelector('.grade-materias');
  await p.goto(url('materia/ciencias'));
  await p.waitForSelector('a[href="#ciclo"]');
  conferir(true, 'botão do ciclo na matéria Ciências');
  await p.click('a[href="#ciclo"]');

  for (let k = 0; k < 4; k++) {
    await p.waitForSelector('.cic-opcao');
    conferir(await p.locator('.cic-quadro .cic-svg').count() === 1 && (await p.locator('.pergunta-jogo').innerText()).includes(ORDEM[k]), `etapa ${k + 1} (${ORDEM[k]}) com desenho`);
    conferir(await p.locator('.cic-linha li.atual').innerText().then((t) => t.includes(ORDEM[k])), `linha do ciclo destaca ${ORDEM[k]}`);
    if (k === 0) await foto(p, 'ciclo-etapa');
    const certa = await p.locator('.cic-opcao').count();
    await p.locator('.cic-opcao').first().click();
    await p.waitForSelector('.caixa-retorno');
    const ok = await p.locator('.caixa-retorno.ok').count() === 1;
    const marcadaCerta = await p.locator('.cic-opcao').first().evaluate((b) => b.classList.contains('certa'));
    conferir(ok === marcadaCerta && certa === 3 && await p.locator('.cic-opcao.certa').count() === 1, `etapa ${k + 1}: correção coerente`);
    conferir(!(await p.locator('.explica-jogo').innerText()).includes('**'), `etapa ${k + 1}: explicação sem **`);
    await p.click('.proxima');
  }

  await p.waitForSelector('.cic-carta');
  const nomes = await p.locator('.cic-carta span').allInnerTexts();
  conferir(nomes.join() !== ORDEM.join(), 'rodada de ordem começa embaralhada');
  const carta = (n) => p.locator('.cic-carta').filter({ has: p.locator('span', { hasText: new RegExp(`^${n}$`) }) });
  const errada = carta('Sapo adulto');
  await errada.click();
  conferir(await p.locator('.cic-carta.cic-treme, .cic-carta:not(.usada)').count() >= 1 && await p.locator('.cic-casas li.cheia').count() === 0, 'toque fora de ordem treme e não entra');
  for (const n of ORDEM) await carta(n).click();
  await p.waitForSelector('.caixa-retorno');
  conferir(await p.locator('.cic-casas li.cheia').count() === 4, 'as 4 etapas foram para as casas');
  conferir(await p.locator('.caixa-retorno.erro').count() === 1, 'com um toque errado a rodada não pontua');
  conferir((await p.locator('.explica-jogo').innerText()).includes('metamorfose'), 'fim fala da metamorfose');
  await foto(p, 'ciclo-ordem');
  await p.click('.proxima');
  await p.waitForSelector('.acoes-final');
  const est = await p.evaluate(() => JSON.parse(localStorage.getItem('clau-v1')));
  conferir(typeof est.recordes?.ciclo === 'number', 'recorde do ciclo gravado');
  const larg = await p.evaluate(() => document.documentElement.scrollWidth);
  conferir(larg <= 390, 'nada vaza para o lado em 390 px');
} catch (e) { conferir(false, `erro: ${e.message}`); }

conferir(erros.length === 0, `sem erros no console${erros.length ? `: ${erros[0]}` : ''}`);
await nav.close();
srv.fechar?.();
srv.close?.();
console.log(falhas ? `❌ ${falhas} falha(s)` : '✅ Ciclo de vida: tudo certo');
process.exit(falhas ? 1 : 0);
