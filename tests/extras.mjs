// Teste no navegador dos 8 recursos de 04/12: plano da véspera (relógio em 06/12), Clau do momento,
// caça ao sujeito, conjugador, álbum, prêmio colorível, pizza das frações, loja da porcentagem e mapa dos climas.
// Uso: node tests/extras.mjs (FOTOS=pasta salva capturas)
import { createRequire } from 'node:module';
import { readFileSync, mkdirSync } from 'node:fs';
import { iniciarServidor } from './ajudantes/servidor.mjs';

const { chromium } = createRequire(import.meta.url)('playwright');
const FOTOS = process.env.FOTOS;
if (FOTOS) mkdirSync(FOTOS, { recursive: true });
const MATERIAS = JSON.parse(readFileSync(new URL('../app-aluna/conteudo/materias.json', import.meta.url))).materias;

let falhas = 0;
const conferir = (ok, msg) => { console.log(`${ok ? '✅' : '❌'} ${msg}`); if (!ok) falhas++; };
const foto = async (p, nome) => { if (FOTOS) await p.screenshot({ path: `${FOTOS}/${nome}.png`, fullPage: true }); };

const srv = await iniciarServidor();
const nav = await chromium.launch();
const erros = [];
async function pagina(quando) {
  const p = await (await nav.newContext({ viewport: { width: 390, height: 844 }, serviceWorkers: 'block' })).newPage();
  p.on('pageerror', (e) => erros.push(e.message));
  p.on('console', (m) => { if (m.type() === 'error') erros.push(m.text()); });
  await p.clock.install({ time: new Date(quando) });
  return p;
}
const url = (h) => `${srv.url}/app-aluna/?previa=0#${h}`;
const estado = (p) => p.evaluate(() => JSON.parse(localStorage.getItem('clau-v1')));
const mudarEstado = (p, f) => p.evaluate((src) => {
  const e = JSON.parse(localStorage.getItem('clau-v1'));
  new Function('e', src)(e); // eslint-disable-line no-new-func
  localStorage.setItem('clau-v1', JSON.stringify(e));
}, f);
const proxima = (p) => p.locator('.retorno .proxima').click();

try {
  const p = await pagina('2026-12-06T10:00:00'); // véspera da prova de Português (07/12)
  await p.goto(url('inicio'));
  await p.locator('#nome').fill('Ana');
  await p.getByRole('button', { name: 'Começar!' }).click();
  await p.waitForSelector('.grade-materias');

  // 1 e 6. Véspera: cartão no início e Clau de óculos falando da véspera.
  conferir(await p.locator('.vespera-cartao').count() === 1, 'início mostra o Plano da véspera');
  conferir((await p.locator('.fala-momento').innerText()).includes('óculos'), 'Clau da véspera fala dos óculos');
  await foto(p, 'x1-inicio-vespera');
  await p.locator('.vespera-cartao').click();
  await p.waitForSelector('.passos-vespera');
  conferir(await p.locator('.passo-vespera').count() === 3 && await p.locator('.passo-vespera.agora').innerText().then((t) => t.includes('Resumão')), 'véspera: 3 passos, o Resumão em destaque');
  await p.locator('.passo-vespera.agora a').click();
  await p.waitForSelector('.cartao-resumo');
  conferir(await p.locator('.cartao-resumo').count() >= 10, 'resumão da matéria com todos os assuntos');
  await p.getByRole('button', { name: '✅ Li o resumão!' }).click();
  await p.waitForSelector('.passo-vespera.feito');
  conferir((await p.locator('.passo-vespera.agora').innerText()).includes('relâmpago'), 'depois do resumão, o próximo passo é o relâmpago');
  await foto(p, 'x2-vespera');
  await p.goto(url('simuladocurto/portugues'));
  await p.waitForSelector('.area-resposta');
  conferir((await p.locator('.placar').innerText()).includes('de 8'), 'simulado curto com 8 questões');
  await p.goto(url('inicio'));

  // 2. Caça ao sujeito.
  await p.goto(url('materia/portugues'));
  conferir(await p.locator('.extra-btn', { hasText: 'Caça ao sujeito' }).count() === 1 && await p.locator('.extra-btn', { hasText: 'Conjugador' }).count() === 1, 'Português mostra Caça ao sujeito e Conjugador');
  await p.goto(url('sujeito'));
  for (let i = 0; i < 6; i++) {
    await p.locator('.frase-caca .palavra').first().click();
    await p.getByRole('button', { name: 'Conferir ✔️' }).click();
    await p.waitForSelector('.caixa-retorno');
    if (i === 0) { conferir(await p.locator('.frase-caca .eh-sujeito').count() >= 1, 'sujeito aparece colorido'); await foto(p, 'x3-sujeito'); }
    await proxima(p);
  }
  await p.waitForSelector('.resultado');
  conferir((await estado(p)).missao?.jogo === true, 'caça ao sujeito conta como jogo da missão');

  // 3. Conjugador.
  await p.goto(url('conjugador'));
  conferir((await p.locator('.tabela-verbo tr').first().innerText()).replace(/\s/g, '') === 'eucanto', 'conjugador: eu canto');
  await p.locator('#verbo').selectOption('ter');
  conferir(await p.locator('.tabela-verbo .irregular').count() === 6, 'verbo ter marcado como irregular');
  await p.locator('#tempo').selectOption('sub-pres');
  conferir((await p.locator('.tabela-verbo th').first().innerText()) === 'que eu', 'subjuntivo com "que"');
  await foto(p, 'x4-conjugador');

  // 4. Álbum.
  await p.goto(url('album'));
  conferir(await p.locator('.figurinha.falta').count() === 24, 'álbum vazio com 24 espaços');
  await mudarEstado(p, "e.album = { ids: { coruja: '2026-12-06', polvo: '2026-12-06' }, repetidas: 0 };");
  await p.reload();
  await p.waitForSelector('button.figurinha');
  await p.locator('button.figurinha').first().click();
  conferir(await p.locator('button.figurinha.virada').count() === 1 && await p.locator('button.figurinha').count() === 2, 'figurinhas coladas viram carta');
  await foto(p, 'x5-album');

  // 5. Prêmio colorível.
  await p.goto(url('colorir'));
  conferir(await p.locator('.premio.trancado').count() === 5, 'sem matéria terminada, todos trancados');
  const lp = MATERIAS.find((m) => m.id === 'portugues').assuntos.filter((a) => a.prova !== false).map((a) => a.id);
  await mudarEstado(p, `for (const a of ${JSON.stringify(lp)}) e.assuntos[a] = { estrelas: 1 };`);
  await p.reload();
  await p.goto(url('materia/portugues'));
  conferir(await p.locator('.premio-cartao').count() === 1, 'matéria terminada mostra o prêmio');
  await p.goto(url('colorir/clau'));
  await p.locator('.paleta .cor').nth(3).click();
  await p.locator('[data-regiao="barriga"]').click();
  conferir((await estado(p)).pinturas?.clau?.barriga === '#3aa676', 'pintou a barriga da Clau');
  await foto(p, 'x6-colorir');
  const ma = MATERIAS.find((m) => m.id === 'matematica').assuntos.filter((a) => a.prova !== false).map((a) => a.id);
  await mudarEstado(p, `for (const a of ${JSON.stringify(ma)}) e.assuntos[a] = { estrelas: 1 };`);
  await p.reload();
  await p.goto(url('colorir/peixe'));
  await p.waitForSelector('[data-regiao="p5"]');
  await p.locator('.paleta .cor').nth(5).click();
  await p.locator('[data-regiao="p5"]').dispatchEvent('click');
  conferir((await estado(p)).pinturas?.peixe?.p5 === '#2f80d1' && await p.locator('[data-regiao="p5"]').getAttribute('fill') === '#2f80d1', 'pintou uma parte do peixe (desenho do Ler-e-Brincar)');
  await foto(p, 'x6b-peixe');

  // 7. Pizza e loja.
  await p.goto(url('pizza'));
  for (let i = 0; i < 6; i++) {
    const n = Number(await p.locator('.fracao-alvo sup').innerText());
    const d = Number(await p.locator('.fracao-alvo sub').innerText());
    const fatias = await p.locator('.fatia').count();
    for (let k = 0; k < (n * fatias) / d; k++) await p.locator('.fatia').nth(k).click();
    if (i === 2) await foto(p, 'x7-pizza');
    await p.getByRole('button', { name: 'Conferir ✔️' }).click();
    await proxima(p);
  }
  await p.waitForSelector('.resultado');
  conferir((await estado(p)).recordes.pizza === 6, 'pizza: 6 de 6 calculando as equivalentes');
  await p.goto(url('loja'));
  for (let i = 0; i < 6; i++) {
    const preco = Number((await p.locator('.etiqueta .preco').innerText()).replace(/[^\d,]/g, '').replace(',', '.'));
    const pct = Number((await p.locator('.etiqueta .desconto').innerText()).replace(/\D/g, ''));
    const final = (await p.locator('.pergunta-jogo').innerText()).includes('fica');
    const certa = final ? preco - (preco * pct) / 100 : (preco * pct) / 100;
    await p.locator(`.opcao[data-v="${certa}"]`).click();
    if (i === 0) await foto(p, 'x8-loja');
    await proxima(p);
  }
  await p.waitForSelector('.resultado');
  conferir((await estado(p)).recordes.loja === 6, 'loja: 6 de 6');

  // 8. Mapa dos climas.
  await p.goto(url('materia/geografia'));
  conferir(await p.locator('.extra-btn', { hasText: 'Mapa dos climas' }).count() === 1, 'Geografia mostra o Mapa dos climas');
  await p.goto(url('climas'));
  await p.locator('.legenda-climas [data-clima="semiarido"]').click();
  conferir((await p.locator('.cartao-clima').innerText()).includes('sertão'), 'ficha do clima semiárido');
  await p.locator('.zona[data-clima="equatorial"]').dispatchEvent('click');
  conferir((await p.locator('.cartao-clima h2').innerText()) === 'Equatorial', 'tocar no mapa mostra o clima');
  await foto(p, 'x9-climas');
  await p.goto(url('climas/quiz'));
  const NOMES = { Equatorial: 'equatorial', Tropical: 'tropical', 'Tropical Semiárido': 'semiarido', Subtropical: 'subtropical', 'Tropical de Altitude': 'altitude', 'Tropical Litorâneo': 'litoraneo' };
  for (let i = 0; i < 5; i++) {
    const nome = await p.locator('.pergunta-jogo strong').innerText();
    await p.locator(`.zona[data-clima="${NOMES[nome]}"]`).dispatchEvent('click');
    await proxima(p);
  }
  await p.waitForSelector('.resultado');
  conferir((await estado(p)).recordes.climas === 5, 'desafio do mapa: 5 de 5');
  await p.goto(url('materia/ciencias'));
  conferir(await p.locator('.extra-btn', { hasText: 'Álbum' }).count() === 1, 'Ciências mostra o Álbum');

  // 6. Clau da noite e o ajuste para desligar.
  const n = await pagina('2026-12-03T22:30:00');
  await n.goto(url('inicio'));
  await n.locator('#nome').fill('Bia');
  await n.getByRole('button', { name: 'Começar!' }).click();
  await n.waitForSelector('.grade-materias');
  conferir((await n.locator('.fala-momento').innerText()).includes('tarde') && (await n.locator('.clau-fala svg').innerHTML()).includes('#5b6bb5'), 'à noite a Clau usa touca e fala de dormir');
  await n.goto(url('perfil'));
  await n.locator('#clauMomento').uncheck();
  await n.goto(url('inicio'));
  conferir(await n.locator('.fala-momento').count() === 0, 'desligado no Perfil, a Clau fica com o acessório escolhido');
} catch (e) {
  console.error(e);
  falhas++;
} finally {
  conferir(!erros.length, `sem erros no console${erros.length ? `: ${erros.join(' | ')}` : ''}`);
  await nav.close();
  srv.fechar?.();
  srv.close?.();
}
console.log(falhas ? `❌ ${falhas} falha(s)` : '✅ recursos novos ok');
process.exit(falhas ? 1 : 0);
