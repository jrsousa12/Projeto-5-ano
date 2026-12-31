// Teste no navegador da "Minha trilha": convite, cartões, rodada com meta, voltar aos cartões, continuar de onde
// parou, passos até o fim e a volta depois de 7 dias.
// Uso: node tests/trilha.mjs (FOTOS=pasta salva capturas)
import { iniciarServidor } from './ajudantes/servidor.mjs';
import { responder, questoesDaMateria, questaoDaRodada } from './ajudantes/responder.mjs';
import { chromium, conferir, foto, novaPagina, parou, encerrar } from './ajudantes/teste.mjs';

const srv = await iniciarServidor();
const nav = await chromium.launch();
const erros = [];
const url = (h) => `${srv.url}/app-aluna/?previa=0#${h}`;
const QS = new Map([...questoesDaMateria('portugues'), ...questoesDaMateria('matematica')]);

try {
  const p = await novaPagina(nav, erros);
  await p.clock.install({ time: new Date('2027-02-01T10:00:00') });
  const estado = () => p.evaluate(() => JSON.parse(localStorage.getItem('clau-v1')));
  const jogar = async (de, ate, certa) => {
    for (let n = de; n < ate; n++) {
      await p.locator('.placar', { hasText: `Questão ${n + 1} de` }).waitFor();
      const r = await p.evaluate(() => JSON.parse(localStorage.getItem('clau-rodada')));
      await responder(p, questaoDaRodada(QS, r, r.itens[r.i].id), certa(n));
      await p.locator('.retorno .proxima').click();
    }
  };

  await p.goto(url('inicio'));
  await p.locator('#nome').fill('Ana');
  await p.getByRole('button', { name: 'Começar!' }).click();
  await p.waitForSelector('.grade-materias');
  conferir(await p.locator('.trilha-cartao').count() === 0, 'sem ponto de partida, o início não mostra a trilha');
  await p.goto(url('trilha'));
  await p.waitForSelector('.trilha');
  conferir((await p.locator('.trilha').innerText()).includes('ponto de partida'), 'trilha vazia convida para o ponto de partida');

  // Ponto de partida pronto: 1 fraco de Português e 1 de Matemática com poucas questões.
  await p.evaluate(() => {
    const e = JSON.parse(localStorage.getItem('clau-v1'));
    const r = (pts) => ({ inicio: pts, pts, data: '2027-01-30' });
    e.diagnostico.resultados = { 'LP-D1': r(0), 'LP-D3': r(3), 'MA-D12': r(1) };
    localStorage.setItem('clau-v1', JSON.stringify(e));
  });
  await p.goto(url('inicio'));
  await p.reload();
  await p.waitForSelector('.trilha-cartao');
  conferir((await p.locator('.trilha-cartao').innerText()).includes('2 partes'), 'início chama para a trilha');
  await p.locator('.trilha-cartao').click();
  await p.waitForSelector('.trilha-item');
  conferir(await p.locator('.trilha-item').count() === 2, 'dois descritores na trilha');
  conferir(await p.locator('.trilha-item').first().locator('.trilha-passos li').count() === 4
    && await p.locator('.trilha-item').nth(1).locator('.trilha-passos li').count() === 2, '4 passos; 2 quando há poucas questões');
  await foto(p, 'tr1-lista');

  // Português: cartões → rodada fácil com 3 de 5 → rever → outras questões.
  await p.locator('.trilha-item .btn').first().click();
  await p.waitForSelector('.trilha-cartoes');
  conferir(await p.locator('.cartao-licao').count() === 3, 'mostra 3 cartões');
  await foto(p, 'tr2-cartoes');
  await p.locator('.entendi').click();
  await jogar(0, 5, (n) => n > 1);
  await p.waitForSelector('.trilha-fim');
  conferir((await p.locator('.trilha-fim').innerText()).includes('acerte 4 de 5'), '3 de 5: não avança e explica a meta');
  await foto(p, 'tr3-rever');
  const antes = (await estado()).trilha['LP-D1'].ultimas;
  await p.locator('.seguir').click();
  await p.locator('.entendi').click();
  await jogar(0, 2, () => true);
  const agora = await p.evaluate(() => JSON.parse(localStorage.getItem('clau-rodada')).itens.map((x) => x.id));
  // São 8 questões de nível 1: 3 novas dessas + 2 do nível seguinte, nenhuma repetida.
  conferir(!agora.some((id) => antes.includes(id)), 'na nova tentativa vêm outras questões');

  // Para no meio, recarrega e continua.
  await p.goto(url('trilha'));
  await p.waitForSelector('.trilha-item');
  await p.reload();
  await p.waitForSelector('.trilha-item');
  conferir((await p.locator('.trilha-item').first().innerText()).includes('Continuar'), 'mostra Continuar');
  await p.locator('.trilha-item .btn').first().click();
  await jogar(2, 5, () => true);
  for (const passo of ['media', 'desafio']) {
    await p.waitForSelector('.trilha-fim');
    conferir((await estado()).trilha['LP-D1'].passo === passo, `avança para ${passo}`);
    await p.locator('.seguir').click();
    await jogar(0, 5, () => true);
  }
  await p.waitForSelector('.trilha-fim');
  conferir((await p.locator('.trilha-fim').innerText()).includes('Volto em 08/02'), 'fim dos passos: a Clau volta em 7 dias');
  await foto(p, 'tr4-esperar');

  // Matemática com poucas questões (inclui as sorteadas): um treino só.
  await p.goto(url('trilha/MA-D12'));
  await p.locator('.entendi').click();
  await jogar(0, 5, () => true);
  await p.waitForSelector('.trilha-fim');
  conferir(Boolean((await estado()).trilha['MA-D12'].lembrar), 'trilha curta termina em um treino');

  // 7 dias depois: 3 questões para lembrar.
  await p.clock.setFixedTime(new Date('2027-02-08T10:00:00'));
  await p.goto(url('trilha'));
  await p.reload();
  await p.waitForSelector('.trilha-item');
  conferir((await p.locator('.trilha-item').first().innerText()).includes('Você ainda lembra?'), '7 dias depois a Clau pergunta de novo');
  await p.locator('.trilha-item .btn').first().click();
  await jogar(0, 3, () => true);
  await p.waitForSelector('.trilha-fim');
  await p.getByRole('link', { name: 'Ver minha trilha' }).click();
  await p.waitForSelector('.lista-simples');
  conferir((await p.locator('.trilha').innerText()).includes('Achar informações no texto') && Boolean((await estado()).trilha['LP-D1'].concluida), 'descritor concluído');
  await foto(p, 'tr5-fim');
} catch (e) {
  parou(e);
}
await encerrar({ erros, nav, srv, ok: 'trilha ok' });
