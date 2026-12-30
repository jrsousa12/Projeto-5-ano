// Figuras das questões no navegador (celular): os 8 modelos do roteiro no lugar das questões de Medidas,
// na prática da aluna (claro e escuro), no editor de questões e na folha impressa do professor.
// Uso: node tests/figuras.mjs   (FOTOS=pasta salva capturas)
import { readFileSync } from 'node:fs';
import { iniciarServidor } from './ajudantes/servidor.mjs';
import { chromium, conferir, foto, FOTOS, novaPagina, parou, encerrar } from './ajudantes/teste.mjs';

const roteiro = readFileSync(new URL('../roteiros/regras-figuras.md', import.meta.url), 'utf8');
const modelos = [...roteiro.matchAll(/```json\n(.*)\n```/g)].map((m) => JSON.parse(m[1]));
const srv = await iniciarServidor();
const nav = await chromium.launch();
const erros = [];
const APP = `${srv.url}/app-aluna/`;
const PAINEL = `${srv.url}/painel-professor/`;
const comFiguras = (p) => p.route('**/ma-medidas.json', async (rota) => {
  const r = await rota.fetch();
  const j = await r.json();
  j.questoes = j.questoes.filter((q) => q.tipo === 'multipla').map((q, i) => ({ ...q, figura: modelos[i % modelos.length] }));
  await rota.fulfill({ response: r, json: j });
});
const cabe = (p) => p.evaluate(() => document.documentElement.scrollWidth <= innerWidth);
// Textos que saem do quadro do próprio desenho (não pode haver nenhum).
const textosFora = (p) => p.evaluate(() => [...document.querySelectorAll('.fig-svg')].flatMap((s) => {
  const q = s.getBoundingClientRect();
  return [...s.querySelectorAll('text')].filter((t) => {
    const r = t.getBoundingClientRect();
    return r.left < q.left - 1 || r.right > q.right + 1 || r.top < q.top - 2 || r.bottom > q.bottom + 2;
  }).map((t) => t.textContent);
}));

try {
  const aluna = await novaPagina(nav, erros);
  await comFiguras(aluna);
  await aluna.goto(`${APP}#inicio`);
  await aluna.locator('#nome').fill('Ana');
  await aluna.getByRole('button', { name: 'Começar!' }).click();
  await aluna.waitForSelector('.grade-materias');
  await aluna.goto(`${APP}#praticar/ma-medidas`);
  let vistas = 0;
  let coube = true;
  for (let i = 0; i < 6; i++) {
    await aluna.waitForSelector('.area-resposta .opcao');
    if (await aluna.locator('.figura').count()) vistas++;
    coube = coube && await cabe(aluna);
    await foto(aluna, `fig-pratica-${i + 1}`);
    await aluna.locator('.area-resposta .opcao').first().click();
    await aluna.locator('.proxima').click();
  }
  conferir(vistas > 0, `a figura aparece na prática (${vistas} de 6 questões)`);
  conferir(coube, 'nenhuma questão com figura vaza para o lado');
  await aluna.evaluate(() => { document.documentElement.dataset.tema = 'escuro'; });
  await foto(aluna, 'fig-escuro');

  const prof = await novaPagina(nav, erros);
  await comFiguras(prof);
  await prof.goto(PAINEL);
  for (const c of ['#pin', '#pin2']) await prof.locator(c).fill('2580');
  await prof.getByRole('button', { name: 'Criar PIN e entrar' }).click();
  await prof.waitForSelector('a[href="#questoes"]');
  await prof.goto(`${PAINEL}#questoes/ma-medidas`);
  await prof.waitForSelector('.lista-questoes .figura');
  for (const { tipo } of modelos) {
    conferir(await prof.locator(`.figura-${tipo}`).count() > 0, `editor mostra: ${tipo}`);
    if (FOTOS) await prof.locator(`.figura-${tipo}`).first().screenshot({ path: `${FOTOS}/tipo-${tipo}.png` });
  }
  conferir(await cabe(prof), 'editor com figuras cabe no celular');
  const fora = await textosFora(prof);
  conferir(!fora.length, `nenhum texto sai do desenho ${fora.join(', ')}`);
  conferir(await prof.locator('[data-modelo]').count() === 0, 'questão com figura não vira modelo (perderia o desenho)');

  await prof.goto(`${PAINEL}#exercicios/ma-medidas`);
  await prof.waitForSelector('.folha-exercicios .figura');
  const itens = await prof.locator('.questoes-papel > li').count();
  conferir(itens > 0 && itens === await prof.locator('.questoes-papel .figura').count(), 'folha impressa leva a figura de cada questão');
  await foto(prof, 'fig-folha');
} catch (e) { parou(e); }
await encerrar({ erros, nav, srv, ok: 'Figuras das questões OK' });
