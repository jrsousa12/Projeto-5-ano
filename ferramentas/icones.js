// Gera os ícones: clau.svg (a corujinha, usada no lugar do 🦉) e o ícone do app com os dois bichinhos
// (app.svg + PNG 192/512 + maskable), a partir de js/clau.js e js/capivara/.
// Uso: node ferramentas/icones.js   (precisa do Playwright com Chromium)
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { createRequire } from 'node:module';
import { APP } from './lib/arquivos.js';
import { bicho } from '../app-aluna/js/clau.js';

const pasta = join(APP, 'icons');
mkdirSync(pasta, { recursive: true });
const XMLNS = 'xmlns="http://www.w3.org/2000/svg"';
const coruja = bicho('coruja', 'feliz', 512, 'laco').replace('<svg ', `<svg ${XMLNS} `);
writeFileSync(join(pasta, 'clau.svg'), `${coruja}\n`);
// A dupla lado a lado: corujinha à esquerda, capivara à direita.
const colocar = (desenho, x, y, lado) => desenho.replace(/width="\d+" height="\d+"/, `x="${x}" y="${y}" width="${lado}" height="${lado}"`);
const svg = `<svg ${XMLNS} width="512" height="512" viewBox="0 0 512 512">${colocar(coruja, -8, 120, 276)}${colocar(bicho('capivara', 'feliz', 512, 'laco'), 232, 104, 296)}</svg>`;
writeFileSync(join(pasta, 'app.svg'), `${svg}\n`);

const { chromium } = createRequire(import.meta.url)('playwright');
const navegador = await chromium.launch();
const pagina = await navegador.newPage();
async function png(nome, tamanho, margem) {
  const dentro = Math.round(tamanho * (1 - 2 * margem));
  await pagina.setViewportSize({ width: tamanho, height: tamanho });
  await pagina.setContent(`<body style="margin:0;background:#fbf6ec;display:grid;place-items:center;height:${tamanho}px">
    ${svg.replace(/width="512" height="512"/, `width="${dentro}" height="${dentro}"`)}</body>`);
  await pagina.screenshot({ path: join(pasta, nome) });
}
await png('icone-192.png', 192, 0.04);
await png('icone-512.png', 512, 0.04);
await png('icone-maskable-512.png', 512, 0.16);
await navegador.close();
console.log('OK: ícones gerados em app-aluna/icons/');
