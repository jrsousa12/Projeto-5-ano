// Teste no navegador dos recursos de 04/12: desafio contra o relógio (relógio adiantado), atividades em casa,
// editor de questões do professor (esconder, criar, modelo, link #e=), planilhas do painel,
// colar o link do relatório e o painel instalável (manifesto e abre sem internet).
// Uso: node tests/recursos.mjs (FOTOS=pasta salva capturas)
import { createRequire } from 'node:module';
import { readFileSync, mkdirSync } from 'node:fs';
import { iniciarServidor } from './ajudantes/servidor.mjs';
import { semMarcas } from '../app-aluna/js/util/html.js';

const { chromium } = createRequire(import.meta.url)('playwright');
const FOTOS = process.env.FOTOS;
if (FOTOS) mkdirSync(FOTOS, { recursive: true });
const HIST = JSON.parse(readFileSync(new URL('../app-aluna/conteudo/historia/hi-constituicao.json', import.meta.url)));
const PIN = String(1000 + Math.floor(Math.random() * 9000)); // PIN de teste, sorteado (nunca o PIN real)

let falhas = 0;
const conferir = (ok, msg) => { console.log(`${ok ? '✅' : '❌'} ${msg}`); if (!ok) falhas++; };
const foto = async (p, nome) => { if (FOTOS) await p.screenshot({ path: `${FOTOS}/${nome}.png`, fullPage: true }); };
const limpo = (t) => semMarcas(t).replace(/lacuna/g, '').replace(/[^a-zà-ú0-9]/gi, '').slice(0, 30);

const srv = await iniciarServidor();
const nav = await chromium.launch();
const opcoes = { viewport: { width: 390, height: 844 }, serviceWorkers: 'block', acceptDownloads: true };
const aluna = await (await nav.newContext(opcoes)).newPage();
const prof = await (await nav.newContext(opcoes)).newPage();
const erros = [];
[aluna, prof].forEach((p) => { p.on('pageerror', (e) => erros.push(e.message)); p.on('console', (m) => { if (m.type() === 'error') erros.push(m.text()); }); });
await aluna.clock.install();
const url = (h) => `${srv.url}/app-aluna/?previa=0#${h}`;
const caminho = (link) => link.slice(link.indexOf('/', 8));
const estado = () => aluna.evaluate(() => JSON.parse(localStorage.getItem('clau-v1')));

try {
  await aluna.goto(url('inicio'));
  await aluna.locator('#nome').fill('Ana');
  await aluna.getByRole('button', { name: 'Começar!' }).click();
  await aluna.waitForSelector('.grade-materias');
  await aluna.goto(url('materia/historia'));
  conferir(await aluna.locator('.desafio-btn').isVisible() && await aluna.locator('.casa-btn').isVisible(), 'matéria mostra Desafio e Atividades em casa');

  // Desafio: acerta a 1ª pergunta e deixa o tempo acabar.
  await aluna.goto(url('jogo/desafio-historia'));
  conferir((await aluna.locator('.jogo').innerText()).includes('90 segundos'), 'desafio de 90 segundos');
  await aluna.getByRole('button', { name: 'Começar' }).click();
  const txt = limpo(await aluna.locator('.jogo-pergunta').innerText());
  const q = HIST.questoes.find((x) => limpo(x.afirmacao || x.enunciado) === txt);
  conferir(Boolean(q), 'pergunta do desafio vem do conteúdo de História');
  const certa = q.tipo === 'vf' ? (q.resposta ? 'Verdadeiro' : 'Falso') : semMarcas(q.alternativas[0]);
  await aluna.locator('.jogo-opcoes .opcao', { hasText: certa }).first().click();
  conferir(await aluna.locator('.pontos').innerText() === '1', 'acerto conta ponto');
  await foto(aluna, 'r1-desafio');
  await aluna.clock.runFor(91000);
  await aluna.waitForSelector('.resultado');
  const e1 = await estado();
  conferir(e1.recordes['desafio-historia'] === 1 && e1.questoes[q.id]?.acertos === 1, 'recorde do desafio e resposta registrada na revisão');

  // Atividades em casa.
  await aluna.goto(url('casa/historia'));
  await aluna.getByRole('button', { name: '✅ Fiz!' }).first().click();
  conferir((await aluna.locator('.atividade.feita').count()) === 1 && Boolean((await estado()).casa['casa-direitos']), 'atividade de casa marcada como feita');
  await foto(aluna, 'r2-casa');

  // Professor: cria PIN, esconde uma questão, cria outra (do zero e por modelo) e manda o link.
  await prof.goto(`${srv.url}/painel-professor/#questoes/hi-constituicao`);
  await prof.locator('#pin').fill(PIN);
  await prof.locator('#pin2').fill(PIN);
  await prof.getByRole('button', { name: 'Criar PIN e entrar' }).click();
  await prof.goto(`${srv.url}/painel-professor/#questoes/hi-constituicao`);
  await prof.waitForSelector('.lista-questoes');
  const escondida = HIST.questoes[0].id;
  await prof.locator(`[data-ocultar="${escondida}"]`).click();
  conferir(await prof.locator('li.escondida').count() === 1, 'questão escondida fica riscada');
  await prof.getByRole('button', { name: '➕ Criar questão nova' }).click();
  await prof.locator('[name="enunciado"]').fill('Em que ano foi feita a Constituição de **1988**?');
  await prof.locator('[name="alt"]').nth(0).fill('1988');
  await prof.locator('[name="alt"]').nth(1).fill('1500');
  await prof.getByRole('button', { name: '💾 Guardar questão' }).click();
  conferir((await prof.locator('.aviso').first().innerText()).includes('explicação'), 'sem explicação não guarda');
  await prof.locator('[name="explicacao"]').fill('A Constituição Cidadã é de 1988.');
  await prof.getByRole('button', { name: '💾 Guardar questão' }).click();
  await prof.waitForSelector('text=Minhas questões (1)');
  const modelo = HIST.questoes.find((x) => x.tipo === 'vf');
  await prof.locator(`[data-modelo="${modelo.id}"]`).click();
  conferir(await prof.locator('[name="afirmacao"]').inputValue() === modelo.afirmacao, 'usar como modelo preenche o formulário');
  await prof.locator('[name="afirmacao"]').fill('A Constituição garante o direito à educação.');
  await prof.locator('[name="resposta"]').selectOption('v');
  await prof.getByRole('button', { name: '💾 Guardar questão' }).click();
  await prof.waitForSelector('text=Minhas questões (2)');
  await foto(prof, 'r3-editor');
  await prof.getByRole('button', { name: '📤 Criar link para as alunas' }).click();
  const link = await prof.locator('#link-questoes input').inputValue();
  conferir(link.includes('/app-aluna/#e='), 'link das questões criado');

  // Aluna abre o link: a questão escondida some e as do professor entram.
  await aluna.goto(srv.url + caminho(link));
  await aluna.waitForSelector('.grade-materias');
  const ids = await aluna.evaluate(async () => (await (await import('./js/conteudo.js')).assunto('hi-constituicao')).questoes.map((x) => x.id));
  conferir(!ids.includes(escondida) && ids.includes('hi-constituicao-p01') && ids.includes('hi-constituicao-p02'), 'aluna recebe os ajustes do professor');

  // Relatório da aluna no painel: desafio, atividade de casa e ajustes recebidos.
  const linkRel = await aluna.evaluate(async () => (await import('./js/enviar-relatorio.js')).linkRelatorio((await import('./js/estado.js')).carregar()));
  await prof.goto(srv.url + caminho(linkRel));
  await prof.waitForSelector('.relatorio');
  const rel = await prof.locator('.relatorio').innerText();
  conferir(rel.includes('1 acertos em 90 s') && rel.includes('Os direitos perto de mim') && rel.includes('já recebeu'), 'painel mostra desafio, casa e questões recebidas');
  await foto(prof, 'r4-relatorio');

  // Planilha das notas.
  await prof.goto(`${srv.url}/painel-professor/#inicio`);
  const [baixa] = await Promise.all([prof.waitForEvent('download'), prof.getByRole('button', { name: '📊 Planilha das notas' }).click()]);
  const csv = readFileSync(await baixa.path(), 'utf8');
  conferir(csv.startsWith('﻿Aluna;') && csv.includes('Ana;') && csv.includes('A Constituição Federal'), 'planilha das notas baixada');
  const [baixa2] = await Promise.all([prof.waitForEvent('download'), prof.getByRole('button', { name: '📊 Planilha das habilidades' }).click()]);
  conferir(readFileSync(await baixa2.path(), 'utf8').includes('EF05HI'), 'planilha das habilidades baixada');

  // Colar o link do relatório (painel instalado no iPhone não recebe o link direto).
  prof.once('dialog', (d) => d.accept(linkRel));
  await prof.locator('.sobre summary').click();
  await prof.locator('#colar-relatorio').click();
  await prof.waitForSelector('.relatorio');
  conferir((await prof.locator('.topo h1').innerText()).includes('Ana'), 'colar o link do relatório abre o relatório');

  // Tema escuro (Perfil → Tema): liga, fundo fica escuro, continua depois de recarregar; volta ao claro.
  await aluna.goto(`${srv.url}/app-aluna/#perfil`);
  await aluna.selectOption('#tema', 'escuro');
  const fundo = () => aluna.evaluate(() => getComputedStyle(document.body).backgroundColor);
  conferir(await aluna.evaluate(() => document.documentElement.dataset.tema) === 'escuro' && (await fundo()) === 'rgb(22, 26, 41)', 'tema escuro deixa o fundo escuro');
  await aluna.reload();
  await aluna.waitForSelector('#tema');
  conferir((await estado()).ajustes.tema === 'escuro' && await aluna.inputValue('#tema') === 'escuro', 'tema escuro fica guardado');
  await foto(aluna, '20-tema-escuro');
  await aluna.selectOption('#tema', 'claro');
  conferir((await fundo()) === 'rgb(251, 246, 236)', 'volta ao tema claro');

  // Painel como aplicativo: manifesto e abre sem internet (service worker ligado).
  const ctxOff = await nav.newContext({ viewport: { width: 390, height: 844 } });
  const off = await ctxOff.newPage();
  off.on('pageerror', (e) => erros.push(e.message));
  await off.goto(`${srv.url}/painel-professor/`);
  const man = await off.evaluate(async () => (await fetch(document.querySelector('link[rel="manifest"]').href)).json());
  conferir(man.short_name === 'Painel Clau' && man.display === 'standalone', 'painel tem manifesto de aplicativo');
  await off.evaluate(() => navigator.serviceWorker.ready);
  await off.reload();
  await off.waitForSelector('#pin');
  await ctxOff.setOffline(true);
  await off.reload();
  conferir(await off.waitForSelector('#pin', { timeout: 5000 }).then(() => true, () => false), 'painel abre sem internet');
  await ctxOff.close();
  conferir(erros.length === 0, `sem erros no console${erros.length ? `: ${erros.slice(0, 3).join(' | ')}` : ''}`);
} catch (err) {
  conferir(false, `parou com erro: ${err.message.split('\n')[0]}`);
} finally {
  await nav.close();
  srv.fechar();
}
console.log(falhas ? `FALHOU: ${falhas}` : 'RECURSOS OK');
process.exit(falhas ? 1 : 0);
