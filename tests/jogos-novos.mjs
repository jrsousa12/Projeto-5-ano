// Teste no navegador do que veio do Ler e Brincar (30/12): ícones no lugar dos emojis, 5 jogos, jornada, semana e aviso de erro.
// Uso: node tests/jogos-novos.mjs (FOTOS=pasta salva capturas)
import { iniciarServidor } from './ajudantes/servidor.mjs';
import { chromium, conferir, foto, novaPagina, parou, encerrar } from './ajudantes/teste.mjs';

const srv = await iniciarServidor();
const nav = await chromium.launch();
const erros = [];
const url = (h) => `${srv.url}/app-aluna/?previa=0#${h}`;
const semVazar = async (p, onde) => conferir(await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1), `${onde}: nada vaza para o lado`);

try {
  const p = await novaPagina(nav, erros);
  await p.goto(url('inicio'));
  await p.locator('#nome').fill('Ana');
  await p.getByRole('button', { name: 'Começar!' }).click();
  await p.waitForSelector('.grade-materias');

  // Ícones: menu e matérias com desenho aberto de verdade; emoji fica no alt.
  await p.waitForFunction(() => [...document.querySelectorAll('img.ic')].every((i) => i.complete));
  conferir(await p.locator('.menu img.ic').count() === 4, 'os 4 botões do menu têm ícone desenhado');
  conferir(await p.evaluate(() => [...document.querySelectorAll('img.ic')].every((i) => i.naturalWidth > 0 && i.alt)), 'todo ícone abriu e tem o emoji no alt');
  conferir(await p.evaluate(() => document.fonts.check('700 16px "Baloo 2"')), 'letra dos títulos vem do próprio app');
  conferir(await p.locator('.jornada-cartao .semana-dias li').count() === 7, 'início mostra a jornada com os 7 dias');
  await foto(p, 'novos-inicio');

  for (const [mat, nomes] of [['matematica', ['Material dourado', 'Reta numérica', 'Leia o gráfico']], ['portugues', ['Qual é o sinal?', 'Escrever certo']]]) {
    await p.goto(url(`materia/${mat}`));
    for (const n of nomes) conferir(await p.locator('.extra-btn', { hasText: n }).count() === 1, `${mat} mostra "${n}"`);
  }

  // Joga cada um até o fim. Dourado: monta o número pedido de verdade.
  for (const [rota, total] of [['dourado', 6], ['reta', 8], ['grafico', 7], ['pontuacao', 8], ['escrita', 8]]) {
    await p.goto(url(rota));
    for (let r = 0; r < total; r++) {
      await p.waitForFunction((n) => document.querySelector('.placar')?.textContent.includes(`Rodada ${n} de`), r + 1);
      if (r < 6) await foto(p, `novos-${rota}-${r + 1}`);
      if (rota === 'dourado' && await p.locator('.dou-pronto').count()) {
        const alg = (await p.locator('.pergunta-jogo strong').innerText()).replace(/\D/g, '').padStart(4, '0');
        for (const [i, k] of [...'mcdu'].entries()) for (let v = 0; v < Number(alg[i]); v++) await p.locator(`[data-p="${k}"][data-d="1"]`).click();
        if (!r) await foto(p, 'novos-dourado-montado');
        await p.locator('.dou-pronto').click();
        conferir(await p.locator('.caixa-retorno.ok').count() === 1, `dourado: montar ${Number(alg)} conta ponto`);
      } else if (await p.locator('button.reta-ponto').count()) {
        await p.locator('button.reta-ponto').nth(1).click();
        conferir(await p.locator('.reta-ponto.certa').count() === 1, 'reta: mostra o lugar certo');
      } else {
        await p.locator('.opcoes-jogo .opcao').first().click();
        conferir(await p.locator('.opcoes-jogo .opcao.certa').count() === 1, `${rota}: a certa fica marcada (rodada ${r + 1})`);
      }
      await semVazar(p, `${rota} ${r + 1}`);
      if (r === 1) await foto(p, `novos-${rota}-resposta`);
      await p.locator('.retorno .proxima').click();
    }
    await p.waitForSelector('.resultado');
    conferir((await p.locator('.resultado').innerText()).includes(`de ${total}`), `${rota}: chega ao resultado`);
  }

  // Jornada: 11 estrelas = 2º trecho; festa e medalha só na primeira vez.
  await p.goto(url('jornada'));
  await p.waitForSelector('.jor-mapa');
  await foto(p, 'novos-jornada');
  await p.evaluate(() => {
    const e = JSON.parse(localStorage.getItem('clau-v1'));
    ['a', 'b', 'c', 'd'].forEach((k, i) => { e.assuntos[k] = { estrelas: i === 3 ? 2 : 3, rodadas: 1, melhor: 1 }; });
    e.dias = [new Date().toLocaleDateString('sv')];
    localStorage.setItem('clau-v1', JSON.stringify(e));
  });
  await p.reload();
  await p.waitForSelector('.jor-festa');
  conferir(await p.locator('.chuva-confete i').count() > 20, 'jornada: atravessar um trecho solta confete');
  conferir(await p.locator('.semana-dias .feito').count() === 1, 'semana: o dia de hoje tem foguinho');
  await p.waitForTimeout(1900);
  await foto(p, 'novos-jornada-rio');
  await semVazar(p, 'jornada');
  await p.reload();
  await p.waitForSelector('.jor-mapa');
  conferir(await p.locator('.jor-festa').count() === 0, 'jornada: a festa não se repete');

  // Tema escuro.
  await p.evaluate(() => { document.documentElement.dataset.tema = 'escuro'; });
  await foto(p, 'novos-jornada-escuro');

  // Tela cheia (Perfil → Ajustes): liga, continua ao trocar de tela, desliga e acompanha a saída pelo próprio aparelho.
  const cheia = (sim) => p.waitForFunction((s) => Boolean(document.fullscreenElement) === s, sim, { timeout: 5000 }).then(() => true, () => false);
  await p.goto(url('perfil'));
  await p.locator('#telaCheia').check();
  conferir(await cheia(true), 'tela cheia: liga pelo Perfil');
  await p.locator('.menu a[href="#jogos"]').click();
  await p.waitForSelector('.jogos-materia');
  conferir(await cheia(true), 'tela cheia: continua ao trocar de tela');
  await p.locator('.menu a[href="#perfil"]').click();
  await p.waitForSelector('#telaCheia');
  conferir(await p.locator('#telaCheia').isChecked(), 'tela cheia: Perfil mostra que está ligada');
  await p.locator('#telaCheia').uncheck();
  conferir(await cheia(false), 'tela cheia: desliga pelo Perfil');
  await p.locator('#telaCheia').check();
  await cheia(true);
  await p.evaluate(() => document.exitFullscreen()); // como o botão voltar do celular ou a tecla Esc
  await cheia(false);
  await p.waitForTimeout(200);
  conferir(!(await p.locator('#telaCheia').isChecked()), 'tela cheia: sair pelo aparelho desmarca a opção');
  await p.goto(url('jornada'));
  await p.waitForSelector('.jor-mapa');

  // Aviso de erro: aparece, e "Recomeçar" recarrega.
  conferir(await p.evaluate(async () => (await import('./js/aviso-erro.js')).avisarErro(new Error('teste'))), 'erro sem tratamento mostra o aviso amigo');
  await p.getByRole('button', { name: 'Recomeçar' }).click();
  await p.waitForSelector('.jor-mapa');
  conferir(await p.locator('#aviso-erro').count() === 0, '"Recomeçar" abre o app de novo');
} catch (e) {
  parou(e);
}
await encerrar({ erros, nav, srv, ok: 'o que veio do Ler e Brincar está ok' });
