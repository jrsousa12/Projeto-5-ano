// Teste no navegador da usabilidade de 04/12: sair no meio da rodada (pergunta e continua depois),
// guardar/restaurar o progresso em arquivo, aviso de internet e foco visível.
// Uso: node tests/usabilidade.mjs
import { createRequire } from 'node:module';
import { readFileSync } from 'node:fs';
import { iniciarServidor } from './ajudantes/servidor.mjs';

const { chromium } = createRequire(import.meta.url)('playwright');
let falhas = 0;
const conferir = (ok, msg) => { console.log(`${ok ? '✅' : '❌'} ${msg}`); if (!ok) falhas++; };

const srv = await iniciarServidor();
const nav = await chromium.launch();
const ctx = await nav.newContext({ viewport: { width: 390, height: 844 }, serviceWorkers: 'block', acceptDownloads: true });
const p = await ctx.newPage();
const erros = [];
p.on('pageerror', (e) => erros.push(e.message));
// Na simulação de internet caída, falhar ao carregar é esperado (não é erro do app).
p.on('console', (m) => { if (m.type() === 'error' && !m.text().includes('ERR_INTERNET_DISCONNECTED')) erros.push(m.text()); });
const url = (h) => `${srv.url}/app-aluna/?previa=0#${h}`;

try {
  await p.goto(url('inicio'));
  await p.locator('#nome').fill('Ana');
  await p.getByRole('button', { name: 'Começar!' }).click();
  await p.waitForSelector('.grade-materias');

  // Sair no meio: com 0 respostas sai direto; com 1 pergunta antes.
  await p.goto(url('treino'));
  await p.waitForSelector('.cartao-questao');
  await p.locator('.opcao, .btn.conferir, input').first().waitFor();
  const barra = await p.locator('.barra').first().getAttribute('aria-label');
  conferir(barra === 'Quanto já fez', 'barra de progresso tem nome para leitor de tela');
  await p.evaluate(() => {
    const r = JSON.parse(localStorage.getItem('clau-rodada'));
    r.i = 1; localStorage.setItem('clau-rodada', JSON.stringify(r));
  });
  await p.reload();
  await p.waitForSelector('.cartao-questao');
  await p.locator('.topo .voltar').click();
  conferir(await p.locator('.dialogo').isVisible(), 'sair no meio da rodada mostra a pergunta da Clau');
  await p.getByRole('button', { name: 'Ficar aqui' }).click();
  conferir(await p.locator('.dialogo').count() === 0 && p.url().includes('#treino'), '"Ficar aqui" fecha a caixa e continua na rodada');
  await p.locator('.topo .voltar').click();
  await p.keyboard.press('Escape');
  conferir(await p.locator('.dialogo').count() === 0 && p.url().includes('#treino'), 'Esc também fecha sem sair');
  await p.locator('.topo .voltar').click();
  await p.getByRole('button', { name: 'Sair e continuar depois' }).click();
  await p.waitForFunction(() => !location.hash.includes('treino'));
  conferir(await p.evaluate(() => Boolean(localStorage.getItem('clau-rodada'))), 'ao sair, a rodada fica guardada para continuar');

  // Menu: página atual marcada.
  await p.goto(url('perfil'));
  await p.waitForSelector('.perfil');
  conferir(await p.locator('.menu a[aria-current="page"]').count() === 1, 'menu marca a página atual (aria-current)');

  // Backup: guardar em arquivo e restaurar.
  const [baixou] = await Promise.all([p.waitForEvent('download'), p.locator('[data-backup="salvar"]').click()]);
  const caminho = await baixou.path();
  conferir(/^clau-progresso-\d{4}-\d{2}-\d{2}\.json$/.test(baixou.suggestedFilename()), 'guardar progresso baixa um arquivo com a data');
  const salvo = JSON.parse(readFileSync(caminho, 'utf8'));
  conferir(salvo.clau === 1 && salvo.estado.nome === 'Ana', 'o arquivo leva o progresso da aluna');

  await p.evaluate(() => { const e = JSON.parse(localStorage.getItem('clau-v1')); e.nome = 'Outra'; localStorage.setItem('clau-v1', JSON.stringify(e)); });
  await p.locator('[data-backup="arquivo"]').setInputFiles({ name: 'ruim.json', mimeType: 'application/json', buffer: Buffer.from('{"oi":1}') });
  await p.waitForSelector('.toast');
  conferir((await p.locator('.toast').last().innerText()).includes('não é uma cópia'), 'arquivo errado é recusado com aviso');
  await p.locator('[data-backup="arquivo"]').setInputFiles(caminho);
  await p.getByRole('button', { name: 'Restaurar', exact: true }).click();
  await p.waitForSelector('.perfil, .grade-materias', { timeout: 5000 });
  conferir((await p.evaluate(() => JSON.parse(localStorage.getItem('clau-v1')).nome)) === 'Ana', 'restaurar devolve o progresso do arquivo');

  // Internet caindo e voltando.
  await p.goto(url('inicio'));
  await p.waitForSelector('.grade-materias');
  await ctx.setOffline(true);
  await p.waitForSelector('.toast');
  conferir((await p.locator('.toast').last().innerText()).includes('Sem internet'), 'avisa quando a internet cai');
  await ctx.setOffline(false);

  // Foco visível ao usar o teclado.
  await p.keyboard.press('Tab');
  const contorno = await p.evaluate(() => getComputedStyle(document.activeElement).outlineStyle);
  conferir(contorno === 'solid', 'foco do teclado tem contorno visível');
  conferir(erros.length === 0, `sem erros no console${erros.length ? `: ${erros.slice(0, 3).join(' | ')}` : ''}`);
} catch (err) {
  conferir(false, `parou com erro: ${err.message.split('\n')[0]}`);
} finally {
  await nav.close();
  srv.fechar();
}
console.log(falhas ? `FALHOU: ${falhas}` : 'USABILIDADE OK');
process.exit(falhas ? 1 : 0);
