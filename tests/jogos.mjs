// Teste no navegador da etapa 6: "📖 Reveja" na correção, cartões, jogo rápido (relógio adiantado),
// Jogo da Memória e missão do dia na tela inicial. Uso: node tests/jogos.mjs (FOTOS=pasta salva capturas)
import { readFileSync } from 'node:fs';
import { iniciarServidor } from './ajudantes/servidor.mjs';
import { TONICAS } from '../app-aluna/js/motor/fichas-jogos.js';
import { lerTonica } from '../app-aluna/js/motor/jogos.js';
import { cartaoDaQuestao } from '../app-aluna/js/motor/reveja.js';
import { semMarcas } from '../app-aluna/js/util/html.js';
import { chromium, conferir, falhas, foto, novaPagina } from './ajudantes/teste.mjs';

const ler = (c) => JSON.parse(readFileSync(new URL(`../app-aluna/conteudo/${c}.json`, import.meta.url)));
const RETOS = ler('portugues/lp-pronomes-retos');
const HIST = ler('historia/hi-constituicao');
const MATERIAS = ler('materias');
const TIPO = new Map(TONICAS.map(lerTonica).map((t) => [t.palavra, t.tipo]));

const srv = await iniciarServidor();
const nav = await chromium.launch();
const erros = [];
const p = await novaPagina(nav, erros);
await p.clock.install();
const url = (h) => `${srv.url}/app-aluna/?previa=0#${h}`;

try {
  await p.goto(url('inicio'));
  await p.locator('#nome').fill('ana');
  await p.getByRole('button', { name: 'Começar!' }).click();
  await p.waitForSelector('.grade-materias');
  conferir(await p.locator('.missao .passos-missao li').count() === 3, 'missão do dia aparece no início com 3 passos');

  // 📖 Reveja: errar uma questão de múltipla escolha ou V/F mostra o cartão da lição.
  await p.goto(url('praticar/lp-pronomes-retos'));
  let viu = false;
  for (let n = 0; n < 10 && !viu; n++) {
    await p.waitForSelector('.area-resposta');
    const r = await p.evaluate(() => JSON.parse(localStorage.getItem('clau-rodada')));
    const q = RETOS.questoes.find((x) => x.id === r.itens[r.i].id);
    if (q && (q.tipo === 'vf' || q.tipo === 'multipla') && cartaoDaQuestao(RETOS, q) >= 0) {
      const area = p.locator('.area-resposta');
      if (q.tipo === 'vf') await area.getByRole('button', { name: q.resposta ? 'Falso' : 'Verdadeiro' }).click();
      else await area.getByRole('button', { name: q.alternativas[1], exact: true }).click();
      await p.waitForSelector('.reveja');
      await p.locator('.reveja summary').click();
      viu = await p.locator('.reveja p').isVisible();
      await foto(p, '1-reveja');
    } else {
      await p.evaluate(() => { const r = JSON.parse(localStorage.getItem('clau-rodada')); r.i++; localStorage.setItem('clau-rodada', JSON.stringify(r)); });
      await p.reload();
    }
  }
  conferir(viu, 'ao errar, "📖 Reveja" abre o cartão da lição ali mesmo');

  // ← Anterior: depois de responder, volta para ler a questão já respondida (só leitura) e retorna.
  await p.locator('.retorno .proxima').click();
  await p.waitForSelector('.area-resposta');
  await p.locator('[data-anterior]').click();
  await p.waitForSelector('.rever');
  const leitura = await p.locator('.pratica').innerText();
  conferir(leitura.includes('Revendo a questão') && leitura.includes('Esta você errou') && leitura.includes('Resposta certa'), '"← Anterior" mostra a questão já respondida, com a correção');
  await foto(p, '1b-anterior');
  await p.locator('[data-voltar]').click();
  conferir(await p.locator('.area-resposta').isVisible(), '"Voltar para a questão" retorna à questão atual');

  // 🤔 Mitos ou verdades? (História): só V ou F do conteúdo, botões Verdade/Mito, 60 s.
  await p.goto(url('jogo/mitos-historia'));
  conferir((await p.locator('.jogo').innerText()).includes('60 segundos'), 'Mitos ou verdades: 60 segundos');
  await p.getByRole('button', { name: '▶️ Começar' }).click();
  await p.waitForSelector('.jogo-opcoes .opcao');
  const botoes = await p.locator('.jogo-opcoes .opcao').allTextContents();
  const frase = (await p.locator('.jogo-pergunta').innerText()).trim();
  const vf = HIST.questoes.filter((x) => x.tipo === 'vf').map((x) => semMarcas(x.afirmacao).trim());
  conferir(botoes.join('|') === 'Verdade|Mito' && vf.includes(frase), 'Mitos ou verdades usa as afirmações de V ou F, com os botões Verdade e Mito');
  await foto(p, '1c-mitos');
  await p.evaluate(() => localStorage.removeItem('clau-rodada'));

  // Matéria: seção de jogos.
  await p.goto(url('materia/portugues'));
  await p.waitForSelector('.grade-jogos');
  conferir(await p.locator('.grade-jogos a').count() >= 5, 'Português mostra cartões, memória e 3 jogos rápidos');
  await foto(p, '2-materia-jogos');

  // Aba Jogos: todas as matérias com jogos, na ordem da prova (Português primeiro).
  await p.goto(url('jogos'));
  await p.waitForSelector('.jogos-materia');
  const proxima = await p.evaluate(async () => { const c = await import('./js/conteudo.js'); const q = c.proximaProva(new Date().toISOString().slice(0, 10)); return q ? q.materias[0].nome : null; });
  const quem = async (sel) => (await p.locator(sel).first().innerText());
  conferir(await p.locator('.jogos-materia').count() >= 2 && (!proxima || (await quem('.jogos-materia h2')).includes(proxima)), 'aba Jogos lista as matérias, com a da próxima prova primeiro');
  conferir(await p.locator('.menu a[href="#jogos"]').count() === 1, 'menu tem o atalho Jogos');
  await p.goto(url('inicio'));
  await p.waitForSelector('.grade-materias .materia');
  conferir(!proxima || (await quem('.grade-materias .materia')).includes(proxima), 'início mostra primeiro a matéria da próxima prova');

  // Cartões: virar e responder "Sabia!" até o fim.
  await p.goto(url('cartoes/lp-pronomes-retos'));
  await p.waitForSelector('.flash');
  await p.locator('.flash').click();
  await foto(p, '3-cartao-virado');
  for (let n = 0; n < 12 && await p.locator('.flash').count(); n++) {
    await p.locator('.flash').click();
    await p.getByRole('button', { name: /Sabia/ }).click();
  }
  conferir(await p.getByText('Rodada de cartões feita').isVisible(), 'rodada de cartões termina e conta o que ela já sabe');

  // Jogo rápido da sílaba tônica: 3 acertos, depois o relógio adianta 61 s.
  await p.goto(url('jogo/tonica'));
  await p.getByRole('button', { name: /Começar/ }).click();
  for (let n = 0; n < 3; n++) {
    await p.waitForSelector('.jogo-opcoes .opcao:not(.certa)');
    const palavra = (await p.locator('.jogo-pergunta').innerText()).trim();
    await p.locator('.jogo-opcoes .opcao', { hasText: new RegExp(`^${TIPO.get(palavra)}$`) }).click();
    await p.clock.runFor(400);
  }
  await foto(p, '4-jogo');
  await p.clock.fastForward(61000);
  await p.clock.runFor(500);
  await p.waitForSelector('.nota-grande');
  conferir((await p.locator('.nota-grande').innerText()).startsWith('3'), 'jogo rápido acaba em 60 s com os acertos contados');
  conferir(await p.evaluate(() => JSON.parse(localStorage.getItem('clau-v1')).recordes.tonica) === 3, 'recorde gravado');

  // Sair de "AM ou ÃO?" logo depois de um erro e abrir "Direito ou dever?": a pausa antiga não pode
  // escrever a pergunta do jogo anterior na tela nova.
  await p.goto(url('jogo/am-ao'));
  await p.getByRole('button', { name: /Começar/ }).click();
  await p.waitForSelector('.jogo-opcoes .opcao');
  const fraseAmAo = await p.locator('.jogo-pergunta').innerText();
  const errada = /ontem|passad/i.test(fraseAmAo) ? 'ÃO' : 'AM';
  await p.locator('.jogo-opcoes .opcao', { hasText: new RegExp(`^${errada}$`) }).click();
  await p.goto(url('jogo/direito-dever'));
  await p.getByRole('button', { name: /Começar/ }).click();
  await p.clock.runFor(2000);
  const opcoesDD = await p.locator('.jogo-opcoes .opcao').allTextContents();
  conferir(opcoesDD.join() === 'Direito,Dever', 'jogo novo não recebe a pergunta do jogo que ficou para trás');

  // Memória de História: achar todos os pares.
  await p.goto(url('memoria/hi-constituicao'));
  await p.waitForSelector('.carta');
  const textos = await p.locator('.carta span').allTextContents();
  const def = new Map(HIST.palavrasChave.map((k) => [k.termo, semMarcas(k.significado)]));
  for (const [i, t] of textos.entries()) {
    if (!def.has(t)) continue;
    const j = textos.findIndex((x) => x === def.get(t));
    await p.locator('.carta').nth(i).click();
    await p.locator('.carta').nth(j).click();
  }
  await foto(p, '5-memoria');
  conferir(await p.getByText('Achou todos os pares').isVisible(), 'Jogo da Memória termina quando acha todos os pares');

  // Missão: cartões e jogo marcados.
  await p.goto(url('inicio'));
  await p.waitForSelector('.missao');
  conferir(await p.locator('.passos-missao .feito').count() >= 2, 'missão marca cartões e jogo como feitos');
  await foto(p, '6-missao');
  // 💡 Curiosidade do dia: aparece enquanto houver prova pela frente.
  const hojeIso = new Date().toISOString().slice(0, 10);
  const temProva = MATERIAS.materias.some((m) => m.prova && m.prova >= hojeIso);
  if (temProva) {
    await p.waitForSelector('.curiosidade', { timeout: 5000 }).catch(() => null);
    conferir(await p.locator('.curiosidade').getByText('Você sabia?').isVisible(), 'curiosidade do dia da próxima prova na tela inicial');
  }
  conferir(erros.length === 0, `sem erros no console${erros.length ? `: ${erros.slice(0, 3).join(' | ')}` : ''}`);
} catch (err) {
  conferir(false, `parou com erro: ${err.message.split('\n')[0]}`);
} finally {
  await nav.close();
  srv.fechar();
}
console.log(falhas ? `FALHOU: ${falhas}` : 'JOGOS OK');
process.exit(falhas ? 1 : 0);
