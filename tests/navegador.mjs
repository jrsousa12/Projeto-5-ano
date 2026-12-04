// Teste de ponta a ponta no Chromium, com tela de celular: entrada, boas-vindas, matérias,
// lição, prática (1 erro + acertos), resultado, construção, revisão, perfil, impressão e offline.
// Uso: node tests/navegador.mjs   (FOTOS=pasta salva capturas)
import { createRequire } from 'node:module';
import { readFileSync, mkdirSync } from 'node:fs';
import { iniciarServidor } from './ajudantes/servidor.mjs';
import { questoesSorteadas } from '../app-aluna/js/motor/sorteio.js';
import { semMarcas } from '../app-aluna/js/util/html.js';

const { chromium } = createRequire(import.meta.url)('playwright');
const FOTOS = process.env.FOTOS;
if (FOTOS) mkdirSync(FOTOS, { recursive: true });
const ASSUNTO = JSON.parse(readFileSync(new URL('../app-aluna/conteudo/portugues/lp-pronomes-retos.json', import.meta.url)));
const MATERIAS = JSON.parse(readFileSync(new URL('../app-aluna/conteudo/materias.json', import.meta.url))).materias;
const totalLP = MATERIAS.find((m) => m.id === 'portugues').assuntos.length;
const porId = new Map(ASSUNTO.questoes.map((q) => [q.id, q]));
const INDICE = JSON.parse(readFileSync(new URL('../app-aluna/conteudo/indice.json', import.meta.url)));
const ids = (m) => MATERIAS.find((x) => x.id === m).assuntos.map((a) => a.id);
// Todas as questões de Português (para responder o simulado e a revisão-relâmpago).
const lerAssunto = (id) => JSON.parse(readFileSync(new URL(`../app-aluna/conteudo/portugues/${id}.json`, import.meta.url)));
const assuntosLP = ids('portugues').filter((id) => INDICE[id]?.revisada).length;
const questoesLP = new Map(ids('portugues').filter((id) => INDICE[id]?.revisada).flatMap((id) => lerAssunto(id).questoes.map((q) => [q.id, q])));
// Questão da rodada: escrita ou sorteada (verbos), refeita com a semente da rodada.
const questaoLP = (r, id) => questoesLP.get(id) || questoesSorteadas(id.replace(/-qs-.*$/, ''), { semente: r.semente }).find((q) => q.id === id);

let falhas = 0;
const conferir = (ok, msg) => { console.log(`${ok ? '✅' : '❌'} ${msg}`); if (!ok) falhas++; };
const foto = async (p, nome) => { if (FOTOS) await p.screenshot({ path: `${FOTOS}/${nome}.png`, fullPage: true }); };

const srv = await iniciarServidor();
const nav = await chromium.launch();
const ctx = await nav.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 1, hasTouch: true });
const p = await ctx.newPage();
const errosConsole = [];
p.on('pageerror', (e) => errosConsole.push(e.message));
p.on('console', (m) => { if (m.type() === 'error') errosConsole.push(m.text()); });

// Texto exato da opção (sem os ** do negrito; escapa parênteses, ponto de interrogação etc.).
const exato = (t) => new RegExp(`^${semMarcas(t).replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}$`);

async function responder(q, certo) {
  const area = p.locator('.area-resposta');
  if (q.tipo === 'vf') {
    const v = certo ? q.resposta : !q.resposta;
    await area.getByRole('button', { name: v ? 'Verdadeiro' : 'Falso' }).click();
  } else if (q.tipo === 'multipla' || q.tipo === 'lacuna') {
    await area.getByRole('button', { name: semMarcas(certo ? q.alternativas[0] : q.alternativas[1]), exact: true }).click();
  } else if (q.tipo === 'ligar') {
    const pares = certo ? q.pares : q.pares.map(([e], i) => [e, q.pares[(i + 1) % q.pares.length][1]]);
    for (const [e, d] of pares) {
      await area.locator('[data-l="e"]', { hasText: exato(e) }).click();
      await area.locator('[data-l="d"]', { hasText: exato(d) }).click();
    }
    await area.getByRole('button', { name: 'Conferir' }).click();
  } else if (q.tipo === 'ordenar') {
    const ordem = certo ? q.itens : [...q.itens].reverse();
    for (const t of ordem) await area.locator('.opcao', { hasText: exato(t) }).click();
    await area.getByRole('button', { name: 'Conferir' }).click();
  }
}

// Regra de bloqueio com um índice simulado (Matemática sem conteúdo, Português sem aprovação):
// continua valendo mesmo quando todo o conteúdo real já estiver pronto e aprovado.
async function conferirBloqueios() {
  const falso = { ...INDICE };
  ids('matematica').forEach((id) => delete falso[id]);
  ids('portugues').forEach((id) => { if (falso[id]) falso[id] = { ...falso[id], revisada: false }; });
  const c2 = await nav.newContext({ viewport: { width: 390, height: 844 }, serviceWorkers: 'block' });
  await c2.route('**/conteudo/indice.json', (r) => r.fulfill({ json: falso }));
  const p2 = await c2.newPage();
  const ver = async (url) => { await p2.goto(`${srv.url}/app-aluna/${url}`); await p2.waitForSelector('.lista-assuntos'); return p2.locator('.assunto.bloqueado').count(); };
  await p2.goto(`${srv.url}/app-aluna/?previa=1`);
  await p2.locator('#nome').fill('bia');
  await p2.getByRole('button', { name: 'Começar!' }).click();
  await p2.waitForSelector('.grade-materias');
  conferir(await ver('?previa=1#materia/matematica') === ids('matematica').length, 'assunto sem conteúdo fica bloqueado (em construção)');
  conferir(await ver('?previa=0#materia/portugues') === totalLP, 'sem prévia, assunto não revisado fica bloqueado');
  conferir(await ver('?previa=1#materia/portugues') === 0, 'com prévia, assunto não revisado abre');
  // Assunto sem conteúdo aberto direto pelo link mostra o aviso da Clau (antes era a matéria Arte, removida em 02/12).
  await p2.goto(`${srv.url}/app-aluna/?previa=1#assunto/${ids('matematica')[0]}`);
  conferir(await p2.getByText('Ainda estamos construindo').isVisible(), 'assunto sem conteúdo mostra "Ainda estamos construindo"');
  await c2.close();
}

try {
  await p.goto(`${srv.url}/`);
  conferir(await p.getByText('Sou aluna').isVisible(), 'página de entrada com os 2 cartões');
  await p.goto(`${srv.url}/app-aluna/?previa=1`);
  await p.locator('#nome').fill('ana');
  await foto(p, '01-boasvindas');
  await p.getByRole('button', { name: 'Começar!' }).click();
  await p.waitForSelector('.grade-materias');
  conferir(await p.locator('.materia').count() === MATERIAS.length, `${MATERIAS.length} matérias na tela inicial`);
  conferir((await p.locator('.balao').first().innerText()).includes('Ana'), 'nome com letra maiúscula na saudação');
  await foto(p, '02-inicio');

  await p.locator('.materia', { hasText: 'Matemática' }).click();
  await p.waitForSelector('.lista-assuntos');
  conferir(await p.locator('.assunto.bloqueado').count() === ids('matematica').filter((id) => !INDICE[id]).length, 'Matemática: só fica bloqueado o que não tem conteúdo');

  await p.goto(`${srv.url}/app-aluna/#materia/portugues`);
  await foto(p, '03-materia');
  await p.locator('.assunto', { hasText: 'caso reto' }).click();
  await p.waitForSelector('.cartao-licao');
  let passos = 0;
  while (await p.getByRole('button', { name: 'Próximo →' }).count()) { await p.getByRole('button', { name: 'Próximo →' }).click(); passos++; }
  conferir(passos === ASSUNTO.cartoes.length + 3, `lição com ${passos + 1} passos`);
  await foto(p, '04-resumao');
  await p.locator('.acoes-final').getByRole('link', { name: /praticar/i }).click();

  for (let n = 0; n < 10; n++) {
    await p.waitForSelector('.area-resposta');
    const r = await p.evaluate(() => JSON.parse(localStorage.getItem('clau-rodada') || 'null'));
    const id = r?.itens[r.i]?.id;
    const q = porId.get(id);
    if (!q) { conferir(false, `questão desconhecida na rodada (${id})`); break; }
    if (n === 0) await foto(p, `05-questao-${q.tipo}`);
    await responder(q, n !== 0);
    await p.waitForSelector('.caixa-retorno');
    if (n === 0) { conferir(await p.locator('.caixa-retorno.erro').isVisible(), 'erro mostra caixa de retorno'); await foto(p, '06-retorno-erro'); }
    await p.locator('.proxima').click();
  }
  await p.waitForSelector('.resultado');
  conferir((await p.locator('.nota-grande').innerText()) === '9 de 10', 'resultado 9 de 10');
  conferir((await p.locator('.resultado .estrelas').innerText()).startsWith('★★★'), '3 estrelas com 90%');
  conferir(await p.locator('.medalhas-novas').isVisible(), 'medalhas novas no resultado');
  await foto(p, '07-resultado');
  const est = await p.evaluate(() => JSON.parse(localStorage.getItem('clau-v1')));
  conferir(Object.keys(est.caderno).length === 1, 'questão errada foi para o caderno de erros');
  conferir(est.assuntos['lp-pronomes-retos'].lido === true, 'lição marcada como lida');

  await p.goto(`${srv.url}/app-aluna/#revisar`);
  conferir(await p.getByText('Nada para revisar hoje').isVisible(), 'revisão do dia vazia (erro volta amanhã)');
  await p.goto(`${srv.url}/app-aluna/#perfil`);
  conferir(await p.locator('.medalha.ganhou').count() >= 3, 'perfil mostra medalhas ganhas');
  await foto(p, '08-perfil');
  await p.goto(`${srv.url}/app-aluna/#imprimir/lp-pronomes-retos`);
  conferir(await p.locator('.folha h1').isVisible(), 'resumão para imprimir');
  // Ilustrações de Ciências (etapa 4): figura no 1º cartão da lição e no resumão impresso.
  await p.goto(`${srv.url}/app-aluna/#assunto/ci-vertebrados`);
  await p.getByRole('button', { name: 'Próximo →' }).click();
  conferir(await p.locator('.cartao-licao .ilustra svg').isVisible(), 'lição de Ciências com ilustração');
  await p.goto(`${srv.url}/app-aluna/#imprimir/ci-cadeia-alimentar`);
  await p.waitForSelector('.folha .ilustra');
  conferir(await p.locator('.folha .ilustra').count() === 5, 'resumão de Ciências com as 5 ilustrações');

  // Matemática: a prática mistura 3 questões com números sorteados (motor/sorteio.js).
  await p.goto(`${srv.url}/app-aluna/#praticar/ma-quatro-operacoes`);
  await p.waitForSelector('.area-resposta');
  const rm = await p.evaluate(() => JSON.parse(localStorage.getItem('clau-rodada') || 'null'));
  conferir(rm?.itens.length === 10 && rm.itens.filter((x) => x.id.includes('-qs-')).length === 3, 'prática de Matemática com 3 questões sorteadas');
  await p.evaluate(() => localStorage.removeItem('clau-rodada'));

  // Treino de contas: botão na Matemática → rodada só de questões sorteadas, de vários assuntos.
  await p.goto(`${srv.url}/app-aluna/#materia/matematica`);
  await foto(p, '09-treino-botao');
  await p.getByRole('link', { name: /Treino de contas/ }).click();
  await p.waitForSelector('.area-resposta');
  await foto(p, '10-treino-questao');
  const rt = await p.evaluate(() => JSON.parse(localStorage.getItem('clau-rodada') || 'null'));
  conferir(rt?.treino && rt.itens.length === 10 && rt.itens.every((x) => x.id.includes('-qs-'))
    && new Set(rt.itens.map((x) => x.assunto)).size > 1, 'treino de contas com 10 sorteadas de vários assuntos');
  await p.evaluate(() => localStorage.removeItem('clau-rodada'));

  // Treino de verbos: botão no Português → 10 sorteadas de verbos (conjugadas pelo motor).
  await p.goto(`${srv.url}/app-aluna/#materia/portugues`);
  await p.getByRole('link', { name: /Treino de verbos/ }).click();
  await p.waitForSelector('.area-resposta');
  await foto(p, '10b-treino-verbos');
  const rv = await p.evaluate(() => JSON.parse(localStorage.getItem('clau-rodada') || 'null'));
  conferir(rv?.treino === 'portugues' && rv.itens.length === 10 && rv.itens.every((x) => x.id.startsWith('lp-') && x.id.includes('-qs-')),
    'treino de verbos com 10 sorteadas de Português');
  await p.evaluate(() => localStorage.removeItem('clau-rodada'));

  // Simulado (etapa 6): 20 questões de vários assuntos, sem correção na hora; correção no fim.
  await p.goto(`${srv.url}/app-aluna/#inicio`);
  conferir(await p.locator('.cartao.simulado-geral').isVisible(), 'início mostra o simulado geral');
  await p.goto(`${srv.url}/app-aluna/#materia/portugues`);
  await p.getByRole('link', { name: /Simulado/ }).click();
  for (let n = 0; n < 20; n++) {
    await p.waitForSelector('.area-resposta');
    const r = await p.evaluate(() => JSON.parse(localStorage.getItem('clau-rodada') || 'null'));
    const q = r && questaoLP(r, r.itens[r.i]?.id);
    if (!q) { conferir(false, `simulado: questão desconhecida (${r?.itens[r.i]?.id})`); break; }
    if (n === 0) conferir(r.itens.length === 20 && new Set(r.itens.map((x) => x.assunto)).size === assuntosLP, 'simulado com 20 questões de todos os assuntos');
    if (n === 0) await foto(p, '11-simulado-questao');
    await responder(q, n !== 0);
    await p.waitForSelector('.caixa-retorno.guardada');
    if (n === 0) conferir(await p.locator('.opcao.certa, .opcao.errada, .caixa-retorno.erro').count() === 0, 'simulado não mostra se acertou');
    await p.locator('.proxima').click();
  }
  await p.waitForSelector('.simulado-fim');
  conferir((await p.locator('.nota-grande').innerText()) === '19 de 20', 'correção do simulado: 19 de 20');
  conferir(await p.locator('.correcao-item').count() === 1, 'correção mostra a questão errada');
  conferir(await p.locator('.por-assunto li').count() > 1, 'acerto por assunto no fim do simulado');
  await foto(p, '12-simulado-correcao');

  // Revisão-relâmpago: o erro do simulado + 1 questão de cada assunto que faltou.
  await p.goto(`${srv.url}/app-aluna/#materia/portugues`);
  await p.getByRole('link', { name: /Relâmpago/ }).click();
  await p.waitForSelector('.area-resposta');
  await foto(p, '13-relampago');
  const rr = await p.evaluate(() => JSON.parse(localStorage.getItem('clau-rodada') || 'null'));
  const cad = await p.evaluate(() => Object.keys(JSON.parse(localStorage.getItem('clau-v1')).caderno));
  conferir(rr?.relampago === 'portugues' && new Set(rr.itens.map((x) => x.assunto)).size === assuntosLP
    && cad.every((id) => !questoesLP.has(id) || rr.itens.some((x) => x.id === id)), 'relâmpago com o caderno de erros + 1 de cada assunto');
  await p.evaluate(() => localStorage.removeItem('clau-rodada'));

  await p.goto(`${srv.url}/app-aluna/?previa=0#materia/portugues`);
  await p.waitForSelector('.lista-assuntos');
  conferir(await p.locator('.assunto.bloqueado').count() === ids('portugues').filter((id) => !INDICE[id]?.revisada).length, 'sem prévia, só os aprovados abrem');
  await conferirBloqueios();

  await p.goto(`${srv.url}/app-aluna/`);
  await p.evaluate(() => navigator.serviceWorker.ready);
  await p.reload();
  await p.waitForSelector('.grade-materias');
  // Faixa "Instalar o app": aparece quando o navegador libera a instalação; "✕" a dispensa.
  await p.evaluate(() => { localStorage.removeItem('clau-instalar-dispensa'); document.getElementById('faixa-instalar')?.remove(); });
  await p.reload();
  await p.waitForSelector('.grade-materias');
  await p.evaluate(() => { const e = new Event('beforeinstallprompt'); e.prompt = () => {}; e.userChoice = Promise.resolve({ outcome: 'dismissed' }); window.dispatchEvent(e); });
  conferir(await p.locator('#faixa-instalar').isVisible({ timeout: 3000 }), 'faixa "Instalar o app" aparece ao abrir');
  await p.locator('#fi-fechar').click();
  conferir(await p.locator('#faixa-instalar').count() === 0, 'faixa some ao dispensar');
  await ctx.setOffline(true);
  await p.reload();
  conferir(await p.waitForSelector('.grade-materias', { timeout: 5000 }).then(() => true, () => false), 'app abre sem internet');
  await ctx.setOffline(false);

  conferir(errosConsole.length === 0, `sem erros no console${errosConsole.length ? `: ${errosConsole.slice(0, 3).join(' | ')}` : ''}`);
} catch (err) {
  conferir(false, `parou com erro: ${err.message.split('\n')[0]}`);
} finally {
  await nav.close();
  srv.fechar();
}
console.log(falhas ? `FALHOU: ${falhas}` : 'NAVEGADOR OK');
process.exit(falhas ? 1 : 0);
