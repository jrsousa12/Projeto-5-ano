// Teste no navegador do "Meu ponto de partida" (diagnóstico): convite no início, 12 questões sem correção
// na hora, parar e continuar, resultado com nomes de criança, correção do que errou e refazer.
// Uso: node tests/diagnostico.mjs (FOTOS=pasta salva capturas)
import { iniciarServidor } from './ajudantes/servidor.mjs';
import { responder, questoesDaMateria } from './ajudantes/responder.mjs';
import { readFileSync } from 'node:fs';
import { blocos, proxima } from '../app-aluna/js/motor/diagnostico.js';
import { chromium, conferir, foto, novaPagina, parou, encerrar } from './ajudantes/teste.mjs';

// Quantas partes o diagnóstico tem depende dos assuntos aprovados.
const indice = JSON.parse(readFileSync(new URL('../app-aluna/conteudo/indice.json', import.meta.url)));
const PARTES = blocos((aid) => indice[aid]?.revisada).length;

const srv = await iniciarServidor();
const nav = await chromium.launch();
const erros = [];
const url = (h) => `${srv.url}/app-aluna/?previa=0#${h}`;

try {
  const p = await novaPagina(nav, erros);
  const estado = () => p.evaluate(() => JSON.parse(localStorage.getItem('clau-v1')));
  // Responde de "de" até "ate"; acerta quando certa(n) é verdadeiro.
  const jogar = async (bloco, qs, de, ate, certa) => {
    for (let n = de; n < ate; n++) {
      await p.locator('.placar', { hasText: `Questão ${n + 1} de` }).waitFor();
      const item = proxima((await estado()).diagnostico.andamento[bloco]);
      await responder(p, qs.get(item.id), certa(n));
      await p.waitForSelector('.caixa-retorno.guardada');
      if (n === 0) conferir(!await p.locator('.nivel').isVisible(), `${bloco}: esconde o nível`);
      if (n === 0) conferir(await p.locator('.opcao.certa, .opcao.errada').count() === 0, `${bloco}: não mostra se acertou`);
      await p.locator('.proxima').click();
    }
  };

  await p.goto(url('inicio'));
  await p.locator('#nome').fill('Ana');
  await p.getByRole('button', { name: 'Começar!' }).click();
  await p.waitForSelector('.grade-materias');
  conferir((await p.locator('.cartao.partida').innerText()).includes(`0 de ${PARTES}`), 'início convida para o ponto de partida');
  await foto(p, 'dg1-inicio');
  await p.locator('.cartao.partida').click();
  await p.waitForSelector('.diag-bloco');
  conferir(await p.locator('.diag-bloco').count() === PARTES, 'uma parte para cada até 6 descritores');
  await foto(p, 'dg2-partes');

  // Português: responde 5, sai, volta e continua na 6ª. Erra as médias pares e as fáceis delas.
  const lp = questoesDaMateria('portugues');
  await p.locator('.diag-bloco').first().click();
  await jogar('lp1', lp, 0, 5, (n) => n % 2 === 1);
  await foto(p, 'dg3-questao');
  await p.locator('.topo .voltar').click();
  await p.getByRole('button', { name: 'Sair e continuar depois' }).click();
  await p.waitForSelector('.diag-bloco');
  conferir((await p.locator('.diag-bloco').first().innerText()).includes('Continuar: 5 de 12'), 'mostra onde parou');
  await p.reload();
  await p.locator('.diag-bloco').first().click();
  await jogar('lp1', lp, 5, 12, (n) => n % 2 === 1);
  await p.waitForSelector('.diagnostico-fim');
  const texto = await p.locator('.diagnostico-fim').innerText();
  conferir(await p.locator('.por-assunto li').count() === 6 && await p.locator('.por-assunto li.fraco').count() === 3, 'resultado: 6 partes, 3 para treinar');
  conferir(await p.locator('.por-assunto li.fraco a').count() === 3, 'as fracas têm o botão Rever');
  conferir(!/descritor|D\d|Saeb/i.test(texto.split('Vamos entender')[0]), 'resultado em linguagem de criança');
  conferir(await p.locator('.correcao-item').count() === 6, 'corrige as 6 que errou');
  await foto(p, 'dg4-resultado');
  const e = await estado();
  conferir(Object.keys(e.diagnostico.resultados).length === 6 && !e.diagnostico.andamento.lp1, 'resultado guardado e rodada encerrada');
  conferir(Object.keys(e.descritores).length === 6, 'as respostas contam nas metas');

  // Voltar depois: mostra o resultado; refazer começa de novo.
  await p.goto(url('diagnostico/lp1'));
  await p.waitForSelector('.diagnostico-fim');
  await p.locator('.refazer').click();
  await p.locator('.placar', { hasText: 'Questão 1 de 12' }).waitFor();
  conferir(true, 'refazer começa de novo');

  // Matemática parte 2: tudo certo; convite atualizado no início.
  await p.goto(url('diagnostico/ma2'));
  await p.locator('.topo', { hasText: 'Matemática (parte 2)' }).waitFor();
  await jogar('ma2', questoesDaMateria('matematica'), 0, 12, () => true);
  await p.waitForSelector('.diagnostico-fim');
  conferir(await p.locator('.por-assunto li.fraco').count() === 0 && await p.locator('.correcao-item').count() === 0, 'tudo certo: nada para treinar');
  await p.goto(url('inicio'));
  conferir((await p.locator('.cartao.partida').innerText()).includes(`2 de ${PARTES}`), 'início mostra as partes feitas');
} catch (e) {
  parou(e);
}
await encerrar({ erros, nav, srv, ok: 'diagnóstico ok' });
