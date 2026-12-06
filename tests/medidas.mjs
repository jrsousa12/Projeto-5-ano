// Teste no navegador do Laboratório de medidas (#medidas): botão na Matemática, os 5 instrumentos, erro com explicação e placar.
// Uso: node tests/medidas.mjs (FOTOS=pasta salva capturas)
import { iniciarServidor } from './ajudantes/servidor.mjs';
import { RODADAS_MEDIDAS, PESOS } from '../app-aluna/js/motor/medidas.js';
import { chromium, conferir, foto, novaPagina, parou, encerrar } from './ajudantes/teste.mjs';

const srv = await iniciarServidor();
const nav = await chromium.launch();
const erros = [];
const url = (h) => `${srv.url}/app-aluna/?previa=0#${h}`;

// Toca nos botões até o instrumento marcar o alvo (maior botão primeiro).
async function chegar(p, tipo, alvo) {
  const area = p.locator('.med-area');
  if (tipo === 'balanca') {
    let resto = alvo;
    for (const g of PESOS) while (resto >= g) { await p.locator(`.med-controles [data-g="${g}"]`).click(); resto -= g; }
    return;
  }
  const passos = (await p.locator('.med-controles [data-d]').evaluateAll((bs) => bs.map((b) => Number(b.dataset.d)))).sort((a, b) => Math.abs(b) - Math.abs(a));
  for (let n = 0; n < 200; n++) {
    const v = Number(await area.getAttribute('data-valor'));
    let falta = tipo === 'relogio' ? (((alvo % 720) - v) % 720 + 720) % 720 : alvo - v;
    if (!falta) return;
    const d = passos.find((s) => Math.sign(s) === Math.sign(falta) && Math.abs(s) <= Math.abs(falta));
    await p.locator(`.med-controles [data-d="${d}"]`).click();
  }
}

try {
  const p = await novaPagina(nav, erros);
  await p.goto(url('inicio'));
  await p.locator('#nome').fill('Ana');
  await p.getByRole('button', { name: 'Começar!' }).click();
  await p.goto(url('materia/matematica'));
  conferir(await p.locator('.extra-btn', { hasText: 'Laboratório de medidas' }).count() === 1, 'matemática mostra "Laboratório de medidas"');
  await p.goto(url('medidas'));
  const vistos = new Set();
  let errou = false;
  for (let r = 0; r < RODADAS_MEDIDAS; r++) {
    await p.waitForSelector('.med-area .med-svg');
    const area = p.locator('.med-area');
    const tipo = await area.getAttribute('data-tipo');
    const alvo = Number(await area.getAttribute('data-alvo'));
    if (!vistos.has(tipo)) await foto(p, `medidas-${tipo}`);
    vistos.add(tipo);
    if (!errou && tipo !== 'relogio' && tipo !== 'balanca') { // erra de propósito: um passo a menos
      errou = true;
      await chegar(p, tipo, alvo);
      const menos = await p.locator('.med-controles [data-d]').evaluateAll((bs) => bs.map((b) => Number(b.dataset.d)).filter((d) => d < 0));
      await p.locator(`.med-controles [data-d="${Math.max(...menos)}"]`).click();
      await p.locator('[data-conferir]').click();
      conferir(await p.locator('.caixa-retorno.erro').count() === 1 && (await p.locator('.explica-jogo').innerText()).includes('Você marcou'),
        `medidas (${tipo}): medida errada mostra a conta e o que foi marcado`);
    } else {
      if (tipo === 'balanca') { // põe um peso a mais e tira tocando no prato
        await p.locator('.med-controles [data-g="100"]').click();
        await p.locator('.med-balanca [data-k]').first().click();
        conferir(await p.locator('.med-balanca [data-k]').count() === 0, 'medidas: tocar no peso do prato tira');
      }
      await chegar(p, tipo, alvo);
      if (tipo === 'balanca') {
        const n = await p.locator('.med-balanca [data-k]').count();
        conferir(n > 0 && n === (await p.locator('.med-balanca .med-peso-texto').count()), `medidas: os ${n} pesos aparecem em cima do prato`);
        await foto(p, 'medidas-balanca-pesos');
      }
      await p.locator('[data-conferir]').click();
      conferir(await p.locator('.caixa-retorno.ok').count() === 1, `medidas (${tipo}): medida certa conta ponto`);
    }
    await p.locator('.retorno .proxima').click();
  }
  conferir(vistos.size === 5, `medidas: apareceram os 5 instrumentos (${[...vistos].join(', ')})`);
  await p.waitForSelector('.resultado');
  conferir((await p.locator('.resultado').innerText()).includes(`${RODADAS_MEDIDAS - 1} de ${RODADAS_MEDIDAS}`), 'medidas: placar final');
} catch (e) {
  parou(e);
}
await encerrar({ erros, nav, srv, ok: 'medidas ok' });
