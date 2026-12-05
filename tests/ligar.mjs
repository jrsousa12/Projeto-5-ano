// Teste no navegador de "Ligue os pronomes" (#ligar/pronomes): botão em Português, ligar certo conta ponto,
// ligar errado não conta e mostra a resposta. Uso: node tests/ligar.mjs (FOTOS=pasta salva capturas)
import { createRequire } from 'node:module';
import { mkdirSync } from 'node:fs';
import { iniciarServidor } from './ajudantes/servidor.mjs';
import { PESSOAS, RETO_OBLIQUO, TRATAMENTO, ABREVIACOES } from '../app-aluna/js/motor/fichas-ligar.js';

const { chromium } = createRequire(import.meta.url)('playwright');
const FOTOS = process.env.FOTOS;
if (FOTOS) mkdirSync(FOTOS, { recursive: true });

let falhas = 0;
const conferir = (ok, msg) => { console.log(`${ok ? '✅' : '❌'} ${msg}`); if (!ok) falhas++; };
const foto = async (p, nome) => { if (FOTOS) await p.screenshot({ path: `${FOTOS}/${nome}.png`, fullPage: true }); };

// Par certo de cada item da esquerda (todas as fichas juntas; o par vem da ficha, não da tela).
const CERTO = new Map([...PESSOAS, ...TRATAMENTO, ...ABREVIACOES]);
const parDe = (e, direita) => direita.find((d) => RETO_OBLIQUO[e]?.includes(d)) ?? CERTO.get(e);

const srv = await iniciarServidor();
const nav = await chromium.launch();
const erros = [];
const url = (h) => `${srv.url}/app-aluna/?previa=0#${h}`;

async function ligar(p, errado) {
  await p.waitForSelector('.questao-ligar .item');
  const esq = await p.locator('.questao-ligar [data-l="e"]').allInnerTexts();
  const dir = await p.locator('.questao-ligar [data-l="d"]').allInnerTexts();
  const certos = esq.map((e) => parDe(e, dir));
  const alvo = errado ? [certos[1], certos[0], ...certos.slice(2)] : certos;
  for (let i = 0; i < esq.length; i++) {
    await p.locator('.questao-ligar [data-l="e"]').nth(i).click();
    await p.locator('.questao-ligar [data-l="d"]').nth(dir.indexOf(alvo[i])).click();
  }
  await p.locator('.questao-ligar .conferir').click();
  return certos.every(Boolean);
}

try {
  const p = await (await nav.newContext({ viewport: { width: 390, height: 844 }, serviceWorkers: 'block' })).newPage();
  p.on('pageerror', (e) => erros.push(e.message));
  p.on('console', (m) => { if (m.type() === 'error') erros.push(m.text()); });
  await p.goto(url('inicio'));
  await p.locator('#nome').fill('Ana');
  await p.getByRole('button', { name: 'Começar!' }).click();
  await p.waitForSelector('.grade-materias');
  await p.goto(url('materia/portugues'));
  conferir(await p.locator('.extra-btn', { hasText: 'Ligue os pronomes' }).count() === 1, 'português mostra "Ligue os pronomes"');

  await p.goto(url('ligar/pronomes'));
  conferir(await ligar(p, false), 'todo item da esquerda tem o par na direita');
  await foto(p, 'ligar-certo');
  conferir(await p.locator('.caixa-retorno.ok').count() === 1 && await p.locator('.pontos').innerText() === '1', 'ligar certo conta ponto');
  await p.locator('.caixa-retorno .proxima').click();
  await ligar(p, true);
  await foto(p, 'ligar-errado');
  conferir(await p.locator('.caixa-retorno.erro').count() === 1 && await p.locator('.pontos').innerText() === '1', 'ligar errado não conta ponto');
  const largura = await p.evaluate(() => document.documentElement.scrollWidth);
  conferir(largura <= 390, `nada vaza para o lado (${largura} px)`);
} finally {
  await nav.close();
  srv.fechar?.();
}
conferir(!erros.length, `sem erros no console${erros.length ? `: ${erros.join(' | ')}` : ''}`);
console.log(falhas ? `❌ ${falhas} falha(s)` : '✅ ligar ok');
process.exit(falhas ? 1 : 0);
