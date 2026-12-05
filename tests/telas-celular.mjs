// Varredura de tela de celular (390 px): nenhuma tela pode "vazar" para o lado (rolagem horizontal)
// nem mostrar ** do negrito. Passa por início, perfil, cada matéria, cada passo de cada lição,
// TODAS as questões (montadas + correção com a explicação), cartões, memória, jogos e o relâmpago de cada matéria.
// Uso: node tests/telas-celular.mjs   (FOTOS=pasta salva captura de cada problema)
import { createRequire } from 'node:module';
import { readFileSync, mkdirSync } from 'node:fs';
import { iniciarServidor } from './ajudantes/servidor.mjs';
import { JOGOS } from '../app-aluna/js/motor/jogos.js';

const { chromium } = createRequire(import.meta.url)('playwright');
const FOTOS = process.env.FOTOS;
if (FOTOS) mkdirSync(FOTOS, { recursive: true });
const MATERIAS = JSON.parse(readFileSync(new URL('../app-aluna/conteudo/materias.json', import.meta.url))).materias;
const INDICE = JSON.parse(readFileSync(new URL('../app-aluna/conteudo/indice.json', import.meta.url)));
const ASSUNTOS = MATERIAS.flatMap((m) => m.assuntos.filter((a) => INDICE[a.id]?.revisada).map((a) => ({ m: m.id, id: a.id })));

const problemas = [];
const srv = await iniciarServidor();
const nav = await chromium.launch();
const ctx = await nav.newContext({ viewport: { width: 390, height: 844 }, serviceWorkers: 'block' });
const p = await ctx.newPage();
const erros = [];
p.on('pageerror', (e) => erros.push(e.message));

// Confere a tela atual: largura e ** à mostra.
async function conferir(onde) {
  const r = await p.evaluate(() => ({
    largura: document.documentElement.scrollWidth, janela: window.innerWidth,
    marcas: (document.getElementById('tela')?.innerText || '').includes('**'),
  }));
  const falhas = [];
  if (r.largura > r.janela + 1) falhas.push(`vaza para o lado (${r.largura}px)`);
  if (r.marcas) falhas.push('mostra ** do negrito');
  if (falhas.length) {
    problemas.push(`${onde}: ${falhas.join(', ')}`);
    if (FOTOS) await p.screenshot({ path: `${FOTOS}/${problemas.length}.png`, fullPage: true });
  }
}
// Responde qualquer coisa (quase sempre errado) em qualquer tipo de questão.
async function errar() {
  const area = p.locator('.area-resposta');
  if (await area.locator('.ligar').count()) {
    const e = area.locator('[data-l="e"]');
    const d = area.locator('[data-l="d"]');
    for (let i = 0; i < await e.count(); i++) { await e.nth(i).click(); await d.nth(i).click(); }
    await area.getByRole('button', { name: 'Conferir' }).click();
  } else if (await area.locator('.fila').count()) {
    while (await area.locator('.opcoes .opcao').count()) await area.locator('.opcoes .opcao').first().click();
    await area.getByRole('button', { name: 'Conferir' }).click();
  } else await area.locator('.opcao').last().click();
}
const abrir = async (h, sel) => { await p.goto(`${srv.url}/app-aluna/?previa=0#${h}`); await p.waitForSelector(sel); };

try {
  await abrir('inicio', '#nome');
  await p.locator('#nome').fill('ana');
  await p.getByRole('button', { name: 'Começar!' }).click();
  await p.waitForSelector('.grade-materias');
  await conferir('início');
  await abrir('perfil', '.perfil-topo'); await conferir('perfil');
  for (const m of MATERIAS) { await abrir(`materia/${m.id}`, '.materia-tela'); await conferir(`matéria ${m.id}`); }
  // Atividades em casa e desafio contra o relógio de cada matéria (o desafio: 1ª pergunta na tela).
  for (const m of MATERIAS) {
    await abrir(`materia/${m.id}`, '.materia-tela');
    if (!(await p.locator(`a[href="#casa/${m.id}"]`).count())) continue;
    await abrir(`casa/${m.id}`, '.casa'); await conferir(`casa ${m.id}`);
    await abrir(`jogo/desafio-${m.id}`, '.jogo');
    await p.locator('[data-comecar]').click();
    await p.waitForSelector('.jogo-opcoes .opcao');
    await conferir(`desafio ${m.id}`);
  }

  for (const a of ASSUNTOS) {
    // Lição: todos os passos.
    await abrir(`assunto/${a.id}`, '.cartao-licao');
    for (let n = 0; n < 30; n++) {
      await conferir(`lição ${a.id}, passo ${n + 1}`);
      const prox = p.locator('button[data-ir="1"]');
      if (!(await prox.count())) break;
      await prox.click();
    }
    // Todas as questões do assunto: montadas como na prática, com a correção aberta.
    const ruins = await p.evaluate(async (aid) => {
      const { assunto } = await import('./js/conteudo.js');
      const { montarQuestao, enunciado, respostaCertaHtml, explicacaoHtml } = await import('./js/questoes/montar.js');
      const dados = await assunto(aid);
      const tela = document.getElementById('tela');
      const ruim = [];
      for (const q of dados.questoes) {
        tela.innerHTML = `<section class="pratica"><article class="cartao-questao">${enunciado(q)}<div class="area-resposta"></div></article>
          <div class="retorno"><div class="caixa-retorno erro">${respostaCertaHtml(q)}${explicacaoHtml(q, '<button class="btn-ouvir">🔊</button>')}</div></div></section>`;
        montarQuestao(q, tela.querySelector('.area-resposta'), () => {});
        if (document.documentElement.scrollWidth > window.innerWidth + 1 || tela.innerText.includes('**')) ruim.push(q.id);
      }
      return ruim;
    }, a.id);
    ruins.forEach((id) => problemas.push(`questão ${id}: vaza para o lado ou mostra **`));

    await abrir(`cartoes/${a.id}`, '.flash');
    await p.locator('.flash').click();
    await conferir(`cartões ${a.id}`);
    await abrir(`memoria/${a.id}`, '.carta');
    await p.locator('.carta').first().click();
    await conferir(`memória ${a.id}`);
  }
  for (const j of JOGOS) {
    await abrir(`jogo/${j.id}`, '[data-comecar]');
    await p.locator('[data-comecar]').click();
    await p.waitForSelector('.jogo-opcoes .opcao');
    await conferir(`jogo ${j.id}`);
  }
  await abrir('memoria/animais', '.carta'); await conferir('memória dos animais');
  // Recursos do lote dos 8 (04/12).
  for (const [rota, sel] of [['vespera/portugues', '.passos-vespera'], ['resumao/portugues', '.cartao-resumo'], ['sujeito', '.frase-caca'],
    ['conjugador', '.tabela-verbo tr'], ['album', '.grade-album'], ['colorir', '.grade-premios'], ['pizza', '.pizza'], ['loja', '.etiqueta'],
    ['climas', '.mapa-brasil'], ['climas/quiz', '.mapa-brasil'], ['mercadinho', '.merc-lista'], ['medidas', '.med-svg'], ['passoapasso', '.pap-grid-tipos'], ['passoapasso/soma', '.pap-visual'], ['passoapasso/divisao', '.pap-visual'], ['passoapasso/fracoes', '.pap-visual'], ['ciclo', '.cic-quadro']]) { await abrir(rota, sel); await conferir(rota); }
  // Relâmpago de verdade (questões escritas + sorteadas, "Reveja" e "porquê"), errando de propósito.
  for (const m of MATERIAS.filter((x) => x.prova)) {
    await abrir(`relampago/${m.id}`, '.area-resposta');
    for (let n = 0; n < 40 && !(await p.locator('.resultado').count()); n++) {
      await errar();
      await p.waitForSelector('.caixa-retorno');
      await conferir(`relâmpago ${m.id}, questão ${n + 1} (correção)`);
      await p.locator('.proxima').click();
      await p.waitForSelector('.area-resposta, .resultado');
    }
  }
} catch (err) {
  problemas.push(`parou com erro: ${err.message.split('\n')[0]}`);
} finally {
  await nav.close();
  srv.fechar();
}
if (erros.length) problemas.push(`erros no console: ${erros.slice(0, 3).join(' | ')}`);
problemas.slice(0, 30).forEach((x) => console.log(`❌ ${x}`));
console.log(problemas.length ? `FALHOU: ${problemas.length} problema(s)` : `✅ ${ASSUNTOS.length} assuntos, todas as questões, lições, cartões, memória e jogos cabem no celular\nTELAS OK`);
process.exit(problemas.length ? 1 : 0);
