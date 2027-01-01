// Teste no navegador do bichinho: escolher capivara nas boas-vindas, o nome nas telas e trocar no Perfil.
// Uso: node tests/mascote.mjs (FOTOS=pasta salva capturas)
import { iniciarServidor } from './ajudantes/servidor.mjs';
import { chromium, conferir, foto, novaPagina, parou, encerrar } from './ajudantes/teste.mjs';

const srv = await iniciarServidor();
const nav = await chromium.launch();
const erros = [];
const url = (h) => `${srv.url}/app-aluna/?previa=0#${h}`;

try {
  const p = await novaPagina(nav, erros);
  await p.goto(url('inicio'));
  await p.waitForSelector('.escolha-bicho');
  conferir(await p.locator('.escolha-bicho .bicho').count() === 2, 'duas opções de bichinho');
  await p.locator('#nome').fill('Ana');
  await p.locator('.bicho', { hasText: 'Capivara' }).click();
  await p.locator('#nome-bicho').fill('pipoca');
  await foto(p, 'mc1-boas-vindas');
  await p.getByRole('button', { name: 'Começar!' }).click();
  await p.waitForSelector('.grade-materias');
  conferir(await p.locator('.clau-fala svg.capivara').count() === 1, 'a capivara fala no início');
  conferir(await p.locator('.bicho-novo').count() === 0, 'quem acabou de escolher não vê o convite');
  conferir((await p.locator('.menu img.ic[alt="🦉"]').getAttribute('src')).startsWith('data:image/svg'), 'o ícone do menu vira capivara');
  await foto(p, 'mc2-inicio');

  const semClau = async (rota) => {
    await p.goto(url(rota));
    await p.waitForTimeout(200);
    const texto = await p.evaluate(() => [document.querySelector('#tela').innerText,
      ...[...document.querySelectorAll('#tela [aria-label]')].map((e) => e.getAttribute('aria-label'))].join(' '));
    conferir(!/\bClau\b/.test(texto), `${rota}: só aparece o nome dado`);
    return texto;
  };
  await semClau('inicio');
  conferir((await semClau('jornada')).includes('Pipoca'), 'a jornada usa o nome');
  await semClau('materia/matematica');
  await semClau('materia/portugues');
  await semClau('jogos');
  conferir((await semClau('perfil')).includes('Visual da Pipoca'), 'o visual leva o nome');
  conferir(await p.locator('.acessorio svg.capivara').count() >= 1, 'os prêmios aparecem na capivara');
  await foto(p, 'mc3-perfil');

  // Volta para a corujinha, com outro nome.
  await p.locator('.meu-bicho .bicho', { hasText: 'Corujinha' }).click();
  await p.locator('#nome-bicho').fill('Lila');
  await p.getByRole('button', { name: 'Salvar meu bichinho' }).click();
  await p.waitForFunction(() => document.querySelector('.perfil-topo svg:not(.capivara)'));
  conferir((await p.locator('.perfil').innerText()).includes('Visual da Lila'), 'trocar no Perfil vale na hora');
  const e = await p.evaluate(() => JSON.parse(localStorage.getItem('clau-v1')));
  conferir(e.mascote.bicho === 'coruja' && e.mascote.nome === 'Lila', 'escolha guardada');

  // Quem já usava o app continua com a Clau e recebe o convite.
  await p.evaluate(() => { const x = JSON.parse(localStorage.getItem('clau-v1')); x.mascote = null; localStorage.setItem('clau-v1', JSON.stringify(x)); });
  await p.goto(url('inicio'));
  await p.reload();
  await p.waitForSelector('.bicho-novo');
  conferir(await p.locator('.clau-fala svg.capivara').count() === 0, 'sem escolha, segue a corujinha');
} catch (e) {
  parou(e);
}
await encerrar({ erros, nav, srv, ok: 'mascote ok' });
