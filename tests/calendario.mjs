// Calendário de ponta a ponta (celular): professor cadastra → link #c= → aluna vê, marca "já fiz" → véspera só com os
// assuntos marcados → professor muda a data → relatório mostra quem recebeu; tarefa com prazo entra no calendário.
// Uso: node tests/calendario.mjs   (FOTOS=pasta salva capturas)
import { iniciarServidor } from './ajudantes/servidor.mjs';
import { chromium, conferir, foto, novaPagina, parou, encerrar } from './ajudantes/teste.mjs';
import { hoje, somarDias } from '../app-aluna/js/util/datas.js';

const srv = await iniciarServidor();
const nav = await chromium.launch();
const erros = [];
const aluna = await novaPagina(nav, erros);
const prof = await novaPagina(nav, erros);
const PAINEL = `${srv.url}/painel-professor/`;
const APP = `${srv.url}/app-aluna/`;
const dia = (n) => somarDias(hoje(), n);
const cabe = (p) => p.evaluate(() => document.documentElement.scrollWidth <= innerWidth);

async function cadastrar({ t, m, d, r = '', a = [] }) {
  const antes = await prof.locator('.tarefa-enviada').count();
  await prof.locator('[name="t"]').selectOption(t);
  await prof.locator('[name="m"]').selectOption(m);
  await prof.locator('[name="d"]').fill(d);
  await prof.locator('[name="r"]').fill(r);
  for (const id of a) await prof.locator(`input[value="${id}"]`).check();
  await prof.getByRole('button', { name: 'Pôr no calendário' }).click();
  await prof.waitForFunction((n) => document.querySelectorAll('.tarefa-enviada').length === n, antes + 1);
}
async function criarLink() {
  await prof.locator('#link-calendario').click();
  return prof.locator('.link-pronto input').inputValue();
}
const abrirNaAluna = async (link) => { await aluna.goto('about:blank'); await aluna.goto(link); await aluna.waitForSelector('.calendario'); };

try {
  await prof.goto(PAINEL);
  for (const c of ['#pin', '#pin2']) await prof.locator(c).fill('2580');
  await prof.getByRole('button', { name: 'Criar PIN e entrar' }).click();
  await prof.getByRole('link', { name: /Calendário de provas/ }).click();
  await prof.waitForSelector('.form-calendario');
  conferir(await prof.locator('[data-materia]:visible').count() === 1, 'prova mostra os assuntos só da matéria escolhida');
  await prof.locator('[name="t"]').selectOption('trabalho');
  conferir(await prof.locator('[data-materia]:visible').count() === 0, 'trabalho não pede assuntos');
  await prof.locator('[name="d"]').fill(dia(-3));
  await prof.getByRole('button', { name: 'Pôr no calendário' }).click();
  conferir((await prof.locator('.aviso').innerText()).includes('já passou'), 'data passada é recusada com aviso');

  await cadastrar({ t: 'prova', m: 'matematica', d: dia(1), r: 'Levar régua', a: ['ma-porcentagem'] });
  await cadastrar({ t: 'trabalho', m: 'portugues', d: dia(6) });
  await cadastrar({ t: 'entrega', m: 'portugues', d: dia(9) });
  conferir(await prof.locator('#falta-mandar').isVisible(), 'painel lembra de mandar o link');
  await foto(prof, 'cal1-painel');
  conferir(await cabe(prof), 'calendário do painel cabe no celular');
  const link1 = await criarLink();

  await aluna.goto(APP);
  await aluna.evaluate(() => localStorage.setItem('clau-v1', JSON.stringify({ nome: 'Bia' })));
  await abrirNaAluna(link1);
  conferir(await aluna.locator('.evento').count() === 3, 'aluna recebe as 3 datas');
  const prova = aluna.locator('.evento').first();
  conferir((await prova.innerText()).includes('É amanhã!') && (await prova.innerText()).includes('Levar régua'), 'prova de amanhã com o recado');
  await prova.locator('summary').click();
  conferir(await prova.locator('details a').count() === 1, 'mostra o assunto que cai na prova');
  await aluna.locator('[data-feito]').first().check();
  await aluna.waitForSelector('.evento.feito');
  await foto(aluna, 'cal2-aluna');
  conferir(await cabe(aluna), 'calendário da aluna cabe no celular');
  await aluna.reload();
  await aluna.waitForSelector('.evento.feito');
  conferir(true, '"já fiz" fica guardado');

  await aluna.goto(`${APP}#inicio`);
  await aluna.waitForSelector('.calendario-cartao');
  conferir((await aluna.locator('.contagem').innerText()).includes('É amanhã') && await aluna.locator('.vespera-cartao').count() === 1, 'contagem e plano da véspera voltam no início');
  await foto(aluna, 'cal3-inicio');
  await aluna.goto(`${APP}#resumao/matematica`);
  await aluna.waitForSelector('.cartao-resumo');
  conferir(await aluna.locator('.cartao-resumo').count() === 1, 'véspera só com os assuntos marcados');

  // Professor muda a prova: o calendário inteiro é trocado; o link velho não volta.
  await prof.goto(`${PAINEL}#calendario`);
  await prof.locator('.tarefa-enviada a').first().click();
  await prof.waitForFunction(() => document.querySelector('.form-calendario [type="submit"]')?.textContent === 'Guardar a mudança');
  conferir(await prof.locator('input[value="ma-porcentagem"]').isChecked(), 'editar traz os assuntos marcados');
  await prof.locator('[name="d"]').fill(dia(4));
  await prof.getByRole('button', { name: 'Guardar a mudança' }).click();
  await prof.waitForSelector('#link-calendario');
  const apagar = prof.locator('[data-apagar]').last();
  await apagar.click(); await apagar.click();
  await prof.waitForFunction(() => document.querySelectorAll('.tarefa-enviada').length === 2);
  await abrirNaAluna(await criarLink());
  conferir((await aluna.locator('.evento').first().innerText()).includes('Faltam 4 dias') && await aluna.locator('.evento').count() === 2, 'link novo troca a data e tira o que foi apagado');
  conferir(await aluna.locator('.evento.feito').count() === 1, 'o que já estava feito continua feito');
  await abrirNaAluna(link1);
  conferir((await aluna.locator('.evento').first().innerText()).includes('Faltam 4 dias'), 'link velho aberto de novo não volta as datas');

  // Tarefa com prazo.
  await prof.goto(`${PAINEL}#tarefa`);
  await prof.locator('input[value="ma-medidas"]').check();
  await prof.locator('[name="p"]').fill(dia(2));
  await prof.getByRole('button', { name: 'Criar link da tarefa' }).click();
  await aluna.goto('about:blank');
  await aluna.goto(await prof.locator('.link-pronto input').inputValue());
  await aluna.waitForSelector('.tarefa');
  conferir((await aluna.locator('.tarefa').innerText()).includes('Entregar até'), 'tarefa mostra o prazo');
  await aluna.goto(`${APP}#calendario`);
  await aluna.waitForSelector('.evento');
  conferir((await aluna.locator('.evento').first().innerText()).includes('Tarefa do professor'), 'tarefa com prazo entra no calendário');

  // Relatório → painel mostra quem recebeu.
  const rel = await aluna.evaluate(async () => (await import('./js/enviar-relatorio.js')).linkRelatorio((await import('./js/estado.js')).carregar()));
  await prof.goto('about:blank');
  await prof.goto(rel);
  await prof.waitForSelector('.relatorio');
  await prof.goto(`${PAINEL}#calendario`);
  await prof.waitForSelector('.form-calendario');
  const quem = await prof.locator('.lista-simples').innerText();
  conferir(quem.includes('calendário em dia') && quem.includes('1 de 1'), 'painel mostra quem recebeu e o que foi feito');
} catch (e) { parou(e); }
await encerrar({ erros, nav, srv, ok: 'calendário OK' });
