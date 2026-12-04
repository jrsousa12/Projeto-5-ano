// Teste no navegador do Mercadinho da Clau (#mercadinho): botão na Matemática, total, troco montado e placar.
// Uso: node tests/mercadinho.mjs (FOTOS=pasta salva capturas)
import { createRequire } from 'node:module';
import { mkdirSync } from 'node:fs';
import { iniciarServidor } from './ajudantes/servidor.mjs';
import { RODADAS_MERCADINHO, jeitoDeDar } from '../app-aluna/js/motor/mercadinho.js';

const { chromium } = createRequire(import.meta.url)('playwright');
const FOTOS = process.env.FOTOS;
if (FOTOS) mkdirSync(FOTOS, { recursive: true });

let falhas = 0;
const conferir = (ok, msg) => { console.log(`${ok ? '✅' : '❌'} ${msg}`); if (!ok) falhas++; };
const foto = async (p, nome) => { if (FOTOS) await p.screenshot({ path: `${FOTOS}/${nome}.png`, fullPage: true }); };
const centavos = (t) => Number(t.replace(/[^\d,]/g, '').replace(',', '')); // "R$ 5,50" → 550

const srv = await iniciarServidor();
const nav = await chromium.launch();
const erros = [];
const url = (h) => `${srv.url}/app-aluna/?previa=0#${h}`;

try {
  const p = await (await nav.newContext({ viewport: { width: 390, height: 844 }, serviceWorkers: 'block' })).newPage();
  p.on('pageerror', (e) => erros.push(e.message));
  p.on('console', (m) => { if (m.type() === 'error') erros.push(m.text()); });
  await p.goto(url('inicio'));
  await p.locator('#nome').fill('Ana');
  await p.getByRole('button', { name: 'Começar!' }).click();
  await p.goto(url('materia/matematica'));
  conferir(await p.locator('.extra-btn', { hasText: 'Mercadinho' }).count() === 1, 'matemática mostra "Mercadinho da Clau"');
  await p.goto(url('mercadinho'));
  for (let r = 0; r < RODADAS_MERCADINHO; r++) {
    await p.waitForSelector('.merc-lista');
    // Total certo = soma de qtd × preço da lista.
    const linhas = await p.locator('.merc-lista li').allInnerTexts();
    const total = linhas.reduce((a, t) => a + (Number((t.match(/(\d+) ×/) || [0, 1])[1]) * centavos(t.match(/R\$ [\d,]+/)[0])), 0);
    const opcao = r === 1 ? p.locator('.merc-total .opcao').filter({ hasNotText: new RegExp(`^R\\$ ${Math.floor(total / 100)},${String(total % 100).padStart(2, '0')}$`) }).first()
      : p.locator(`.merc-total .opcao[data-v="${total}"]`);
    await opcao.click();
    if (r === 1) conferir(await p.locator('.merc-total .opcao.errada').count() === 1, 'mercadinho: total errado fica marcado');
    const pago = centavos(await p.locator('.merc-troco .pergunta-jogo strong').first().innerText());
    const pecas = jeitoDeDar(pago - total);
    if (r === 0) { // põe uma peça a mais e tira (tocar na bandeja tira)
      await p.locator('.merc-dinheiro .dinheiro[data-c="5"]').click();
      await p.locator('.merc-bandeja .dinheiro').first().click();
      conferir(await p.locator('.merc-bandeja .dinheiro').count() === 0, 'mercadinho: tocar na peça do troco tira');
    }
    for (const c of r === 2 ? [...pecas, 5] : pecas) await p.locator(`.merc-dinheiro .dinheiro[data-c="${c}"]`).click();
    if (r === 0) await foto(p, 'mercadinho');
    await p.locator('.merc-troco [data-conferir]').click();
    if (r === 0) conferir(await p.locator('.caixa-retorno.ok').count() === 1, 'mercadinho: total e troco certos contam ponto');
    if (r === 2) conferir(await p.locator('.caixa-retorno.erro').count() === 1 && (await p.locator('.explica-jogo').innerText()).includes('Você deu'),
      'mercadinho: troco errado mostra a conta');
    await p.locator('.retorno .proxima').click();
  }
  await p.waitForSelector('.resultado');
  conferir((await p.locator('.resultado').innerText()).includes(`${RODADAS_MERCADINHO - 2} de ${RODADAS_MERCADINHO}`), 'mercadinho: placar final');
} catch (e) {
  console.error(e);
  falhas++;
} finally {
  conferir(!erros.length, `sem erros no console${erros.length ? `: ${erros.join(' | ')}` : ''}`);
  await nav.close();
  srv.fechar?.();
  srv.close?.();
}
console.log(falhas ? `❌ ${falhas} falha(s)` : '✅ mercadinho ok');
process.exit(falhas ? 1 : 0);
