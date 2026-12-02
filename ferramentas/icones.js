// Gera os ícones do app a partir do desenho da Clau (js/clau.js): SVG + PNG 192/512 + maskable.
// Uso: node ferramentas/icones.js   (precisa do Playwright com Chromium)
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { createRequire } from 'node:module';
import { APP } from './lib/arquivos.js';
import { clau } from '../app-aluna/js/clau.js';

const pasta = join(APP, 'icons');
mkdirSync(pasta, { recursive: true });
const svg = clau('feliz', 512).replace('<svg ', '<svg xmlns="http://www.w3.org/2000/svg" ');
writeFileSync(join(pasta, 'clau.svg'), `${svg}\n`);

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
