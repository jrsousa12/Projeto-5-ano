// Peça comum dos testes no navegador: Chromium, placar de falhas, fotos e página de celular.
// Uso: import { chromium, conferir, falhas, foto, novaPagina, semErros } from './ajudantes/teste.mjs';
import { createRequire } from 'node:module';
import { mkdirSync } from 'node:fs';

export const { chromium } = createRequire(import.meta.url)('playwright');
export const FOTOS = process.env.FOTOS;
if (FOTOS) mkdirSync(FOTOS, { recursive: true });

// falhas é lida ao vivo por quem importa (process.exit(falhas ? 1 : 0)).
export let falhas = 0;
export const conferir = (ok, msg) => { console.log(`${ok ? '✅' : '❌'} ${msg}`); if (!ok) falhas++; };
export const foto = async (p, nome) => { if (FOTOS) await p.screenshot({ path: `${FOTOS}/${nome}.png`, fullPage: true }); };

// Página de celular (390 × 844, sem service worker) que junta os erros do console em `erros`.
export async function novaPagina(nav, erros, opcoes = {}) {
  const p = await (await nav.newContext({ viewport: { width: 390, height: 844 }, serviceWorkers: 'block', ...opcoes })).newPage();
  p.on('pageerror', (e) => erros.push(e.message));
  p.on('console', (m) => { if (m.type() === 'error') erros.push(m.text()); });
  return p;
}

export const semErros = (erros) => conferir(!erros.length, `sem erros no console${erros.length ? `: ${erros.join(' | ')}` : ''}`);

// Fim do teste: erro inesperado vira falha; depois fecha tudo e sai com o placar.
export const parou = (e) => { console.error(e); conferir(false, `o teste parou no meio: ${e.message}`); };
export async function encerrar({ erros, nav, srv, ok }) {
  semErros(erros);
  await nav.close();
  srv.fechar?.();
  srv.close?.();
  console.log(falhas ? `❌ ${falhas} falha(s)` : `✅ ${ok}`);
  process.exit(falhas ? 1 : 0);
}

// O calendário real pode mudar (prova adiada): testes de véspera fixam Português em 07/12.
export async function fixarProvaPortugues(p, data = '2026-12-07') {
  await p.route('**/conteudo/materias.json', async (rota) => {
    const r = await rota.fetch();
    const j = await r.json();
    j.materias.find((m) => m.id === 'portugues').prova = data;
    await rota.fulfill({ response: r, json: j });
  });
}
