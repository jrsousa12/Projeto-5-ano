// Teste no navegador do lote das 11 ideias (04/12): jogo de pistas "Qual clima?" e "Qual animal?" e jogos
// de ordem (fatos, cadeia alimentar, trem das frações), Monte a palavra, Classifique, Palavra escondida e Quem é este?.
// Uso: node tests/ideias.mjs (FOTOS=pasta salva capturas)
import { createRequire } from 'node:module';
import { mkdirSync } from 'node:fs';
import { iniciarServidor } from './ajudantes/servidor.mjs';
import { JOGOS_PISTAS, RODADAS_PISTAS } from '../app-aluna/js/motor/pistas.js';
import { FATOS, CADEIAS } from '../app-aluna/js/motor/fichas-ordem.js';
import { conjugar, TEMPOS, PESSOAS } from '../app-aluna/js/motor/conjugar.js';
import { TIPOS_CLASSIFIQUE, RODADAS_CLASSIFIQUE } from '../app-aluna/js/motor/classifique.js';
import { PALAVRAS_ESCONDIDAS } from '../app-aluna/js/motor/fichas-palavra-escondida.js';
import { RODADAS_ESCONDIDA, posicao } from '../app-aluna/js/motor/palavra-escondida.js';
import { RODADAS_QUEM_E } from '../app-aluna/js/motor/quem-e.js';
import { QUEM_E } from '../app-aluna/js/motor/fichas-quem-e.js';

const { chromium } = createRequire(import.meta.url)('playwright');
const FOTOS = process.env.FOTOS;
if (FOTOS) mkdirSync(FOTOS, { recursive: true });

let falhas = 0;
const conferir = (ok, msg) => { console.log(`${ok ? '✅' : '❌'} ${msg}`); if (!ok) falhas++; };
const foto = async (p, nome) => { if (FOTOS) await p.screenshot({ path: `${FOTOS}/${nome}.png`, fullPage: true }); };

const srv = await iniciarServidor();
const nav = await chromium.launch();
const erros = [];
const url = (h) => `${srv.url}/app-aluna/?previa=0#${h}`;

// Resposta de uma rodada de pistas: a que tem a 1ª pista igual à mostrada.
const respostaDe = (tipo, pista1) => Object.entries(JOGOS_PISTAS[tipo].ficha).find(([, ps]) => ps[0] === pista1)[0];

try {
  const p = await (await nav.newContext({ viewport: { width: 390, height: 844 }, serviceWorkers: 'block' })).newPage();
  p.on('pageerror', (e) => erros.push(e.message));
  p.on('console', (m) => { if (m.type() === 'error') erros.push(m.text()); });
  await p.goto(url('inicio'));
  await p.locator('#nome').fill('Ana');
  await p.getByRole('button', { name: 'Começar!' }).click();
  await p.waitForSelector('.grade-materias');

  // Pistas: botões na matéria; rodada inteira com "mais uma pista" e um erro de propósito.
  for (const [tipo, mid, texto] of [['clima', 'geografia', 'Qual clima?'], ['animal', 'ciencias', 'Qual animal?']]) {
    await p.goto(url(`materia/${mid}`));
    conferir(await p.locator('.extra-btn', { hasText: texto }).count() === 1, `${mid} mostra "${texto}"`);
    await p.goto(url(`pistas/${tipo}`));
    for (let r = 0; r < RODADAS_PISTAS; r++) {
      await p.waitForSelector('.pistas li');
      const pista1 = (await p.locator('.pistas li').first().innerText()).replace(/^Pista 1:\s*/, '');
      const certa = respostaDe(tipo, pista1);
      if (r === 0) {
        await p.locator('.mais-pista').click();
        await p.locator('.mais-pista').click();
        conferir(await p.locator('.pistas li').count() === 3 && await p.locator('.mais-pista').count() === 0, `${tipo}: 3 pistas no máximo`);
        await foto(p, `pistas-${tipo}`);
      }
      const alvo = r === 1 ? p.locator('.pistas-opcoes .opcao', { hasNotText: certa }).first() : p.getByRole('button', { name: certa, exact: true });
      await alvo.click();
      if (r === 1) conferir(await p.locator('.pistas-opcoes .opcao.certa').innerText() === certa, `${tipo}: no erro, a certa aparece marcada`);
      await p.locator('.retorno .proxima').click();
    }
    await p.waitForSelector('.resultado');
    conferir((await p.locator('.resultado').innerText()).includes(`${RODADAS_PISTAS - 1} de ${RODADAS_PISTAS}`), `${tipo}: placar final conta os acertos`);
  }

  // Ordem: joga a 1ª rodada certa (pela ficha ou pelo valor da fração) e confere o placar.
  const valor = (t) => { const [n, d] = t.split('/').map(Number); return n / d; };
  for (const [tipo, mid, texto] of [['fatos', 'historia', 'Ordem dos fatos'], ['cadeia', 'ciencias', 'Monte a cadeia alimentar'], ['fracoes', 'matematica', 'Trem das frações']]) {
    await p.goto(url(`materia/${mid}`));
    conferir(await p.locator('.extra-btn', { hasText: texto }).count() === 1, `${mid} mostra "${texto}"`);
    await p.goto(url(`ordem/${tipo}`));
    await p.waitForSelector('.questao-ordem .opcao');
    const soltos = await p.locator('.questao-ordem .opcao').allInnerTexts();
    const certa = tipo === 'fracoes' ? [...soltos].sort((a, b) => valor(a) - valor(b))
      : (tipo === 'fatos' ? FATOS.map((f) => f.itens) : CADEIAS).find((l) => l.length === soltos.length && l.every((x) => soltos.includes(x)));
    for (const t of certa) await p.locator('.questao-ordem .opcao', { hasText: t }).first().click();
    await foto(p, `ordem-${tipo}`);
    await p.locator('.questao-ordem .conferir').click();
    conferir(await p.locator('.caixa-retorno.ok').count() === 1 && await p.locator('.pontos').innerText() === '1', `${tipo}: ordem certa conta ponto`);
  }

  // Monte a palavra: botão em Português; a terminação certa (pelo motor de conjugação) completa a palavra.
  await p.goto(url('materia/portugues'));
  conferir(await p.locator('.extra-btn', { hasText: 'Monte a palavra' }).count() === 1, 'portugues mostra "Monte a palavra"');
  await p.goto(url('montepalavra'));
  await p.waitForSelector('.palavra-montada');
  const radical = await p.locator('.palavra-montada .radical').innerText();
  const [quem, verbo] = (await p.locator('.pergunta-jogo strong').allInnerTexts());
  const tempoNome = await p.locator('.tempo-pedido').innerText();
  const tempo = Object.keys(TEMPOS).find((t) => TEMPOS[t] === tempoNome);
  const fimCerto = conjugar(verbo, tempo, PESSOAS.indexOf(quem.split(' ').pop())).slice(radical.length);
  await p.getByRole('button', { name: `-${fimCerto}`, exact: true }).click();
  conferir(await p.locator('.palavra-montada').innerText() === radical + fimCerto && await p.locator('.caixa-retorno.ok').count() === 1, 'monte a palavra: terminação certa completa a palavra e conta ponto');

  // Classifique: botão em Ciências; rodada 1 certa (1 animal arrastado, os outros por toque), rodada 2 com erro.
  await p.goto(url('materia/ciencias'));
  conferir(await p.locator('.extra-btn', { hasText: 'Classifique os animais' }).count() === 1, 'ciencias mostra "Classifique os animais"');
  await p.goto(url('classifique'));
  for (let r = 0; r < RODADAS_CLASSIFIQUE; r++) {
    await p.waitForSelector('.classif-soltos .classif-animal');
    const perg = await p.locator('.pergunta-jogo').innerText();
    const t = Object.values(TIPOS_CLASSIFIQUE).find((x) => perg.startsWith(x.pergunta));
    const grupoDe = (nome) => Object.keys(t.grupos).find((g) => t.grupos[g].includes(nome));
    const nomes = await p.locator('.classif-soltos .classif-animal').evaluateAll((l) => l.map((b) => b.dataset.nome));
    for (const [k, nome] of nomes.entries()) {
      let g = grupoDe(nome);
      if (r === 1 && k === 0) g = (await p.locator('.classif-caixa').evaluateAll((l) => l.map((c) => c.dataset.grupo))).find((x) => x !== g);
      const caixa = p.locator(`.classif-caixa[data-grupo="${g}"]`);
      const animal = p.locator(`.classif-animal[data-nome="${nome}"]`);
      if (r === 0 && k === 0) {
        const a = await animal.boundingBox();
        const c = await caixa.boundingBox();
        await p.mouse.move(a.x + a.width / 2, a.y + a.height / 2);
        await p.mouse.down();
        await p.mouse.move(c.x + c.width / 2, c.y + 30, { steps: 8 });
        await p.mouse.up();
        conferir(await caixa.locator(`.classif-animal[data-nome="${nome}"]`).count() === 1, 'classifique: arrastar põe o animal na caixa');
      } else { await animal.click(); await caixa.click({ position: { x: 10, y: 10 } }); }
    }
    if (r === 0) await foto(p, 'classifique');
    await p.locator('.area-jogo .conferir').click();
    if (r === 0) conferir(await p.locator('.caixa-retorno.ok').count() === 1 && await p.locator('.pontos').innerText() === '1', 'classifique: tudo certo conta ponto');
    if (r === 1) conferir(await p.locator('.caixa-retorno.erro').count() === 1 && await p.locator('.classif-animal.errada').count() === 1, 'classifique: animal errado fica marcado');
    await p.locator('.retorno .proxima').click();
  }
  await p.waitForSelector('.resultado');
  conferir((await p.locator('.resultado').innerText()).includes(`${RODADAS_CLASSIFIQUE - 1} de ${RODADAS_CLASSIFIQUE}`), 'classifique: placar final');
  // Palavra escondida: botão sempre em Português; rodada 1 com pedaço errado e depois tudo achado; rodada 2 "mostrar".
  await p.goto(url('materia/portugues'));
  conferir(await p.locator('.extra-btn', { hasText: 'Palavra escondida' }).count() === 1, 'portugues mostra "Palavra escondida"');
  await p.goto(url('palavraescondida'));
  for (let r = 0; r < RODADAS_ESCONDIDA; r++) {
    await p.waitForSelector('.esc-letra');
    const palavra = (await p.locator('.esc-letra').allInnerTexts()).join('');
    const item = PALAVRAS_ESCONDIDAS.find((x) => x.palavra === palavra);
    const letra = (i) => p.locator(`.esc-letra[data-i="${i}"]`);
    if (r === 1) {
      await p.locator('.esc-mostrar').click();
      conferir(await p.locator('.caixa-retorno.erro').count() === 1 && await p.locator('.esc-lista li.achada').count() === item.escondidas.length,
        'palavra escondida: mostrar as respostas revela tudo e não conta ponto');
    } else {
      if (r === 0) {
        const [a] = posicao(item, 0);
        const outra = a === 0 ? 1 : 0; // pedaço de 2 letras que não é escondida
        await letra(outra).click(); await letra(outra + 1).click();
        const quem = item.escondidas.findIndex((e) => e.p.toLowerCase() === palavra.slice(outra, outra + 2).toLowerCase());
        if (quem < 0) conferir((await p.locator('.esc-aviso').innerText()).includes('não está na lista') && await p.locator('.caixa-retorno').count() === 0,
          'palavra escondida: pedaço errado só avisa');
      }
      for (const k of item.escondidas.keys()) {
        if (await p.locator('.caixa-retorno').count()) break;
        const [a, b] = posicao(item, k);
        await letra(b).click(); await letra(a).click(); // de trás para a frente também vale
      }
      if (r === 0) { await foto(p, 'palavra-escondida'); conferir(await p.locator('.caixa-retorno.ok').count() === 1, 'palavra escondida: achar todas conta ponto'); }
    }
    await p.locator('.retorno .proxima').click();
  }
  await p.waitForSelector('.resultado');
  conferir((await p.locator('.resultado').innerText()).includes(`${RODADAS_ESCONDIDA - 1} de ${RODADAS_ESCONDIDA}`), 'palavra escondida: placar final');
  // Quem é este?: rodada 1 certa (1 ponto), rodada 2 com lupa (meio ponto), rodada 3 com nome errado.
  await p.goto(url('materia/ciencias'));
  conferir(await p.locator('.extra-btn', { hasText: 'Quem é este?' }).count() === 1, 'ciencias mostra "Quem é este?"');
  await p.goto(url('quemeeste'));
  for (let r = 0; r < RODADAS_QUEM_E; r++) {
    await p.waitForSelector('.quem-nomes .opcao-quem');
    const src = await p.locator('.quem-fig img').getAttribute('src');
    const bicho = QUEM_E.find((a) => src.endsWith(`/${a.img}.webp`));
    if (r === 0) { conferir(await p.locator('.quem-fig.zoom').count() === 1, 'quem é este: desenho começa ampliado'); await foto(p, 'quem-e'); }
    if (r === 1) { await p.locator('.lupa').click(); conferir(await p.locator('.quem-fig.zoom').count() === 0, 'quem é este: lupa mostra o desenho inteiro'); }
    await p.locator(`.quem-nomes [data-nome="${r === 2 ? bicho.parecidos[0] : bicho.nome}"]`).click();
    await p.locator(`.quem-grupos [data-grupo="${bicho.grupo}"]`).click();
    const pts = await p.locator('.pontos').innerText();
    if (r === 0) conferir(pts === '1' && await p.locator('.caixa-retorno.ok').count() === 1, 'quem é este: nome e grupo certos valem 1 ponto');
    if (r === 1) conferir(pts === '1,5', 'quem é este: com a lupa vale meio ponto');
    if (r === 2) conferir(pts === '1,5' && await p.locator('.caixa-retorno.erro').count() === 1 && await p.locator('.quem-nomes .errada').count() === 1, 'quem é este: nome errado não conta e fica marcado');
    await p.locator('.retorno .proxima').click();
  }
  await p.waitForSelector('.resultado');
  conferir((await p.locator('.resultado').innerText()).includes(`${RODADAS_QUEM_E - 1.5} de ${RODADAS_QUEM_E}`.replace('.', ',')), 'quem é este: placar final com meio ponto');
} catch (e) {
  console.error(e);
  falhas++;
} finally {
  conferir(!erros.length, `sem erros no console${erros.length ? `: ${erros.join(' | ')}` : ''}`);
  await nav.close();
  srv.fechar?.();
  srv.close?.();
}
console.log(falhas ? `❌ ${falhas} falha(s)` : '✅ ideias ok');
process.exit(falhas ? 1 : 0);
