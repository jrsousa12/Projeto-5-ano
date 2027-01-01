// Teste de ponta a ponta do painel do professor (etapa 5), em tela de celular:
// aluna envia relatório (#r=) → professor cria PIN e recebe → manda tarefa (#t=) → aluna recebe e faz →
// novo relatório mostra a tarefa feita → PIN errado/certo → exercícios com gabarito.
// Uso: node tests/painel.mjs   (FOTOS=pasta salva capturas)
import { iniciarServidor } from './ajudantes/servidor.mjs';
import { chromium, conferir, falhas, foto } from './ajudantes/teste.mjs';

const PIN = String(1000 + Math.floor(Math.random() * 9000)); // PIN de teste, sorteado (nunca o PIN real)

const srv = await iniciarServidor();
const nav = await chromium.launch();
const opcoes = { viewport: { width: 390, height: 844 }, serviceWorkers: 'block' };
const aluna = await (await nav.newContext(opcoes)).newPage();
const prof = await (await nav.newContext({ ...opcoes, permissions: ['clipboard-read', 'clipboard-write'] })).newPage();
const erros = [];
[aluna, prof].forEach((p) => { p.on('pageerror', (e) => erros.push(e.message)); p.on('console', (m) => { if (m.type() === 'error') erros.push(m.text()); }); });

// Link do relatório como a aluna geraria (o mesmo código do botão do Perfil).
const linkDaAluna = () => aluna.evaluate(async () => (await import('./js/enviar-relatorio.js')).linkRelatorio((await import('./js/estado.js')).carregar()));
const caminho = (link) => link.slice(link.indexOf('/', 8));

try {
  await aluna.goto(`${srv.url}/app-aluna/`);
  await aluna.evaluate(() => localStorage.setItem('clau-v1', JSON.stringify({
    nome: 'Bia', dias: [new Date().toISOString().slice(0, 10)],
    assuntos: { 'ma-porcentagem': { lido: true, melhor: 0.8, estrelas: 2, rodadas: 1 } },
    habilidades: { EF03CI06: { acertos: 1, erros: 5 } },
    caderno: { a: { assunto: 'ma-porcentagem' }, b: { assunto: 'ma-porcentagem' }, c: { assunto: 'ma-porcentagem' } },
    historico: [{ data: '2026-12-03', assunto: 'ma-porcentagem', acertos: 8, total: 10 }],
    descritores: { 'LP-D1': { acertos: 9, erros: 1, recentes: '1111111110' }, 'MA-D26': { acertos: 3, erros: 7, recentes: '0100100100' }, 'LP-D3': { acertos: 1, erros: 1, recentes: '01' } },
    diagnostico: { andamento: {}, resultados: { 'LP-D1': { inicio: 0, pts: 2, data: '2026-12-20' }, 'LP-D3': { inicio: 1, pts: 1, data: '2026-12-20' }, 'MA-D26': { inicio: 3, pts: 3, data: '2026-12-20' } } },
    degrau: { 'LP-D1': { rodadas: 2, acertos: 7, total: 10, data: '2026-12-22', ultimas: [] } },
    trilha: { 'LP-D1': { passo: 'desafio', rever: false, voltas: 0, ultimas: [], desde: '2026-12-20', lembrar: '2026-12-28', concluida: '2026-12-28' },
      'LP-D3': { passo: 'media', rever: true, voltas: 2, ultimas: [], desde: '2026-12-20', lembrar: '', concluida: '' } },
  })));
  await aluna.reload();
  await aluna.goto(`${srv.url}/app-aluna/#perfil`);
  conferir(await aluna.getByRole('button', { name: /Enviar meu relatório/ }).isVisible(), 'perfil da aluna tem "Enviar meu relatório"');

  // Professor abre o link: cria o PIN e recebe o relatório.
  await prof.goto(srv.url + caminho(await linkDaAluna()));
  await prof.locator('#pin').fill(PIN);
  await prof.locator('#pin2').fill(PIN);
  await foto(prof, 'p1-criar-pin');
  await prof.getByRole('button', { name: 'Criar PIN e entrar' }).click();
  await prof.waitForSelector('.relatorio');
  conferir((await prof.locator('.topo h1').innerText()).includes('Bia'), 'relatório da Bia aberto depois de criar o PIN');
  conferir(await prof.locator('.avisos li', { hasText: 'EF03CI06' }).count() === 1, 'ponto de atenção da habilidade fraca');
  conferir(await prof.locator('.avisos li', { hasText: 'caderno de erros' }).count() === 1, 'ponto de atenção do caderno de erros');
  const semana = await prof.locator('.resumo-semana').innerText();
  conferir(semana.includes('semana de Bia') && await prof.locator('#copiar-semana').count() === 1, 'painel mostra o resumo da semana para a família');
  await prof.locator('#copiar-semana').click();
  await prof.locator('.toast', { hasText: 'Resumo copiado!' }).waitFor();
  conferir((await prof.evaluate(() => navigator.clipboard.readText())).trim() === semana.trim(), '"Copiar resumo" copia o mesmo texto da tela, com as linhas');
  // Aparelho que não deixa copiar: abre a caixa com o texto para copiar à mão.
  await prof.evaluate(() => { navigator.clipboard.writeText = () => Promise.reject(new Error('bloqueado')); });
  const caixa = prof.waitForEvent('dialog').then(async (d) => { const t = d.defaultValue(); await d.dismiss(); return t; });
  await prof.locator('#copiar-semana').click();
  conferir((await caixa).includes('semana de Bia'), '"Copiar resumo" sem permissão mostra o texto numa caixa');
  await prof.evaluate(() => { delete navigator.clipboard.writeText; });
  const linha = (t) => prof.locator('.recomposicao tbody tr', { hasText: t }).innerText();
  const [d1, d3, d26] = [await linha('Achar informações'), await linha('sentido das palavras'), await linha('Porcentagem')];
  conferir(d1.includes('Errou as duas') && d1.includes('Avançou') && d1.includes('Concluída em 28/12') && d1.includes('Degrau: 7 de 10 (2 vezes)'), 'recomposição: descritor que avançou e concluiu a trilha');
  conferir(d3.includes('Poucas para avaliar') && d3.includes('Passo 3 de 4') && d3.includes('2 vezes'), 'recomposição: passo da trilha e voltas');
  conferir(d26.includes('Acertou as duas') && d26.includes('Caiu'), 'recomposição: descritor que caiu');
  conferir(await prof.locator('.recomposicao').evaluate((t) => t.scrollWidth <= t.clientWidth + 1 && t.getBoundingClientRect().right <= 390), 'tabela da recomposição cabe na largura do celular');
  const largas = await prof.locator('.tabela').evaluateAll((ts) => ts.filter((t) => t.getBoundingClientRect().right > 390 || t.scrollWidth > t.clientWidth + 1).map((t) => `${t.className} (${Math.round(t.getBoundingClientRect().right)}px)`));
  conferir(!largas.length, `todas as tabelas do relatório cabem na largura do celular ${largas.join(', ')}`);
  // A letra muda de um aparelho para outro: confere com a letra normal e com uma bem mais larga.
  const apertadas = (larga) => prof.locator('.por-assunto').evaluateAll((ts, fonte) => ts.flatMap((t) => {
    t.style.fontFamily = fonte;
    const quebrados = [...t.querySelectorAll('th')].filter((c) => { const r = document.createRange(); r.selectNodeContents(c); return new Set([...r.getClientRects()].map((x) => Math.round(x.top))).size > 1; });
    const ruins = [...quebrados, ...[...t.querySelectorAll('td')].filter((c) => c.scrollWidth > c.clientWidth + 1)].map((c) => c.innerText);
    t.style.fontFamily = '';
    return ruins;
  }), larga ? '"DejaVu Sans", Verdana, sans-serif' : '');
  for (const larga of [false, true]) {
    const ruins = [...new Set(await apertadas(larga))];
    conferir(!ruins.length, `tabela Assuntos (letra ${larga ? 'larga' : 'normal'}): títulos em uma linha e nada invade a coluna vizinha ${ruins.join(', ')}`);
  }
  conferir(await prof.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth + 1), 'relatório não rola para o lado no celular');
  await prof.locator('.recomposicao').scrollIntoViewIfNeeded();
  await foto(prof, 'p2b-recomposicao');
  const guardado = await prof.evaluate(() => localStorage.getItem('clau-painel'));
  conferir(!guardado.includes(PIN) && JSON.parse(guardado).pin.hash.length === 64, 'PIN guardado só como hash');
  await foto(prof, 'p2-relatorio');

  // Tarefa: professor cria o link, aluna abre.
  await prof.goto(`${srv.url}/painel-professor/#tarefa`);
  await prof.locator('input[value="ma-porcentagem"]').check();
  await prof.locator('input[value="ma-medidas"]').check();
  await prof.getByRole('button', { name: 'Criar link da tarefa' }).click();
  const linkTarefa = await prof.locator('.link-pronto input').inputValue();
  conferir(linkTarefa.includes('/app-aluna/#t='), 'link da tarefa criado');
  await foto(prof, 'p3-tarefa');
  await aluna.goto(srv.url + caminho(linkTarefa));
  await aluna.waitForSelector('.tarefa');
  conferir((await aluna.locator('.tarefa .nota').innerText()).includes('1 de 2'), 'aluna recebe a tarefa (1 de 2 feitos)');
  await foto(aluna, 'p4-tarefa-aluna');
  await aluna.goto(`${srv.url}/app-aluna/#inicio`);
  conferir(await aluna.locator('.tarefa-cartao').isVisible(), 'cartão da tarefa no início da aluna');

  // Aluna completa e manda novo relatório: o painel mostra a tarefa completa.
  await aluna.evaluate(() => { const e = JSON.parse(localStorage.getItem('clau-v1')); e.assuntos['ma-medidas'] = { lido: true, melhor: 0.9, estrelas: 3, rodadas: 2 }; localStorage.setItem('clau-v1', JSON.stringify(e)); });
  await prof.goto(srv.url + caminho(await linkDaAluna()));
  await prof.waitForSelector('.relatorio');
  conferir((await prof.locator('.relatorio').innerText()).includes('2 de 2 feitos'), 'painel mostra a tarefa feita (2 de 2)');

  // Sair e entrar: PIN errado não entra; certo entra.
  await prof.goto(`${srv.url}/painel-professor/#inicio`);
  await prof.locator('#sair').click();
  await prof.locator('#pin').fill(PIN === '1234' ? '4321' : '1234');
  await prof.getByRole('button', { name: 'Entrar' }).click();
  conferir((await prof.locator('.aviso').innerText()).includes('PIN errado'), 'PIN errado não entra');
  await prof.locator('#pin').fill(PIN);
  await prof.getByRole('button', { name: 'Entrar' }).click();
  await prof.waitForSelector('.aluna-cartao');
  conferir(await prof.locator('.aluna-cartao').count() === 1, 'PIN certo entra e mostra 1 aluna');
  await foto(prof, 'p5-inicio');

  // Exercícios para imprimir com gabarito.
  await prof.goto(`${srv.url}/painel-professor/#exercicios/ma-porcentagem`);
  await prof.waitForSelector('.questoes-papel');
  const nq = await prof.locator('.questoes-papel > li').count();
  conferir(nq === 10 && await prof.locator('.gabarito li').count() === nq, 'folha com 10 questões e gabarito');
  await foto(prof, 'p6-exercicios');
  conferir(erros.length === 0, `sem erros no console${erros.length ? `: ${erros.slice(0, 3).join(' | ')}` : ''}`);
} catch (err) {
  conferir(false, `parou com erro: ${err.message.split('\n')[0]}`);
} finally {
  await nav.close();
  srv.fechar();
}
console.log(falhas ? `FALHOU: ${falhas}` : 'PAINEL OK');
process.exit(falhas ? 1 : 0);
