// Teste da leitura em voz alta da Clau: 🔊 começa, ⏸️ pausa, ▶️ continua da mesma frase,
// e trocar de tela para a leitura. Usa uma voz falsa (o Chromium de teste não fala).
// Uso: node tests/voz.mjs
import { iniciarServidor } from './ajudantes/servidor.mjs';
import { chromium, conferir, falhas } from './ajudantes/teste.mjs';

// Voz falsa: guarda o que foi pedido; "falar" a próxima frase é manual (window.__proxima()).
const VOZ_FALSA = () => {
  const fila = [];
  window.__ditas = [];
  window.SpeechSynthesisUtterance = class { constructor(t) { this.text = t; } };
  Object.defineProperty(window, 'speechSynthesis', { configurable: true, value: {
    getVoices: () => [], onvoiceschanged: null,
    speak(u) { fila.push(u); if (fila.length === 1) u.onstart?.(); },
    cancel() { const v = fila.splice(0); v.forEach((u) => u.onend?.()); },
    resume() {},
  } });
  window.__proxima = () => { const u = fila.shift(); if (!u) return; window.__ditas.push(u.text); u.onend?.(); fila[0]?.onstart?.(); };
};

const srv = await iniciarServidor();
const nav = await chromium.launch();
const p = await (await nav.newContext({ viewport: { width: 390, height: 844 } })).newPage();
const erros = [];
p.on('pageerror', (e) => erros.push(e.message));
await p.addInitScript(VOZ_FALSA);

try {
  await p.goto(`${srv.url}/app-aluna/?previa=1`);
  await p.locator('#nome').fill('ana');
  await p.getByRole('button', { name: 'Começar!' }).click();
  await p.goto(`${srv.url}/app-aluna/#materia/portugues`);
  await p.locator('.assunto', { hasText: 'caso reto' }).click();
  await p.waitForSelector('.cartao-licao');
  const btn = p.locator('.btn-ouvir').first();
  const total = (await btn.getAttribute('data-ouvir')).split(/(?<=[.!?])\s+/).filter(Boolean).length;
  conferir(total >= 2, `texto do 1º cartão com ${total} frases`);

  await btn.click();
  conferir((await btn.innerText()) === '⏸️' && (await btn.getAttribute('aria-label')) === 'Pausar a leitura', '🔊 vira ⏸️ ao começar a ler');
  await p.waitForTimeout(150); // a fala começa após uma pequena espera
  await p.evaluate(() => window.__proxima()); // 1ª frase lida; começa a 2ª
  await btn.click();
  conferir((await btn.innerText()) === '▶️', '⏸️ pausa e mostra ▶️');
  await btn.click();
  conferir((await btn.innerText()) === '⏸️', '▶️ continua a leitura');
  await p.waitForTimeout(150);
  for (let k = 1; k < total; k++) await p.evaluate(() => window.__proxima());
  const ditas = await p.evaluate(() => window.__ditas);
  conferir(ditas.length === total && new Set(ditas).size === total, 'continua da frase em que parou (sem repetir nem pular)');
  conferir((await btn.locator('img').getAttribute('alt')) === '🔊', 'volta a 🔊 ao terminar');

  await btn.click();
  await p.getByRole('button', { name: 'Próximo →' }).click();
  conferir((await p.locator('.btn-ouvir.tocando').count()) === 0, 'trocar de cartão para a leitura');
  conferir(erros.length === 0, `sem erros no console${erros.length ? `: ${erros[0]}` : ''}`);
} catch (e) {
  conferir(false, `teste travou: ${e.message.split('\n')[0]}`);
} finally {
  await nav.close();
  srv.fechar();
}
console.log(falhas ? `\n❌ ${falhas} falha(s) na voz` : '\n✅ Voz: tudo certo');
process.exit(falhas ? 1 : 0);
