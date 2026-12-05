// Teste no navegador do "Passo a passo com a Clau" (#passoapasso): botão na Matemática, menu com 6 tipos,
// jogo de 4 rodadas (erro mostra a dica da Clau e perde o ponto), desenho animado e placar final.
// Uso: node tests/passo-a-passo.mjs (FOTOS=pasta salva capturas)
import { createRequire } from 'node:module';
import { mkdirSync } from 'node:fs';
import { iniciarServidor } from './ajudantes/servidor.mjs';
import { TIPOS_PASSO, RODADAS_PASSO } from '../app-aluna/js/motor/passo-a-passo.js';

const { chromium } = createRequire(import.meta.url)('playwright');
const FOTOS = process.env.FOTOS;
if (FOTOS) mkdirSync(FOTOS, { recursive: true });

let falhas = 0;
const conferir = (ok, msg) => { console.log(`${ok ? '✅' : '❌'} ${msg}`); if (!ok) falhas++; };
const foto = async (p, nome) => { if (FOTOS) await p.screenshot({ path: `${FOTOS}/${nome}.png`, fullPage: true }); };

const srv = await iniciarServidor();
const nav = await chromium.launch();
const erros = [];
const url = (h) => `${srv.url}/app-aluna/?previa=1#${h}`;

try {
  const p = await (await nav.newContext({ viewport: { width: 390, height: 844 }, serviceWorkers: 'block' })).newPage();
  p.on('pageerror', (e) => erros.push(e.message));
  p.on('console', (m) => { if (m.type() === 'error') erros.push(m.text()); });
  await p.goto(url('inicio'));
  await p.locator('#nome').fill('Ana');
  await p.getByRole('button', { name: 'Começar!' }).click();
  await p.goto(url('materia/matematica'));
  conferir(await p.locator('.extra-btn', { hasText: 'Passo a passo com a Clau' }).count() === 1, 'matemática mostra "Passo a passo com a Clau"');

  await p.goto(url('passoapasso'));
  await p.waitForSelector('.pap-card-tipo');
  conferir(await p.locator('.pap-card-tipo').count() === TIPOS_PASSO.length, `menu mostra os ${TIPOS_PASSO.length} tipos de conta`);
  await foto(p, 'passo-menu');

  // Cada tipo abre, desenha a conta e oferece opções na 1ª etapa.
  for (const t of TIPOS_PASSO) {
    await p.goto(url(`passoapasso/${t.id}`));
    await p.waitForSelector('.pap-btn-opcao');
    const ok = await p.locator('.pap-visual').innerHTML().then((h) => h.length > 40);
    conferir(ok && await p.locator('.pap-btn-opcao').count() >= 2, `${t.id}: conta desenhada e etapa 1 com opções`);
    await foto(p, `passo-${t.id}`);
  }

  // Jogo completo (soma): na 1ª rodada erra de propósito; nas outras, tenta as opções até acertar.
  await p.goto(url('passoapasso/soma'));
  for (let r = 0; r < RODADAS_PASSO; r++) {
    await p.waitForSelector('.pap-btn-opcao');
    if (r === 0) {
      const certa = p.locator('.pap-btn-opcao').first();
      // clica na 1ª; se for a certa, a rodada continua; senão aparece a dica da Clau
      await certa.click();
      await p.waitForTimeout(700);
    }
    for (let n = 0; n < 60; n++) {
      if (await p.locator('.retorno .proxima').count()) break;
      const botao = p.locator('.pap-btn-opcao:not([disabled])').first();
      if (await botao.count()) await botao.click({ timeout: 2000 }).catch(() => {});
      await p.waitForTimeout(r === 0 ? 650 : 120);
      if (r === 0 && n === 0 && await p.locator('.pap-dica-area .clau-fala, .pap-dica-area *').count()) await foto(p, 'passo-dica');
    }
    conferir(await p.locator('.retorno .proxima').count() === 1, `soma: rodada ${r + 1} termina com explicação e botão Próxima`);
    await p.locator('.retorno .proxima').click();
  }
  await p.waitForSelector('.resultado');
  conferir((await p.locator('.resultado').innerText()).includes(`de ${RODADAS_PASSO}`), 'soma: placar final aparece');
} catch (e) {
  console.error(e);
  falhas++;
} finally {
  conferir(!erros.length, `sem erros no console${erros.length ? `: ${erros.join(' | ')}` : ''}`);
  await nav.close();
  srv.fechar?.();
  srv.close?.();
}
console.log(falhas ? `❌ ${falhas} falha(s)` : '✅ passo a passo ok');
process.exit(falhas ? 1 : 0);
