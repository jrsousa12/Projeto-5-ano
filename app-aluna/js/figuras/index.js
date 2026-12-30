// Figura da questão (q.figura): escolhe o desenho pelo tipo. Os dados vêm do JSON; o app desenha.
// Formatos e exemplos: roteiros/regras-figuras.md. Tipo novo = um arquivo aqui + uma linha em TIPOS.
import * as tabela from './tabela.js';
import * as grafico from './grafico.js';
import * as reta from './reta.js';
import * as malha from './malha.js';
import * as mapa from './mapa.js';
import * as formas from './formas.js';
import * as quadrinhos from './quadrinhos.js';
import * as cartaz from './cartaz.js';
import { esc } from '../util/html.js';

const TIPOS = { tabela, grafico, reta, malha, mapa, formas, quadrinhos, cartaz };
const tipoDe = (f) => (f && Object.hasOwn(TIPOS, f.tipo) ? TIPOS[f.tipo] : null);

export const errosFigura = (f) => (tipoDe(f) ? tipoDe(f).conferir(f) : [`figura de tipo "${f?.tipo}" desconhecido (use: ${Object.keys(TIPOS).join(', ')})`]);
export const descreverFigura = (f) => tipoDe(f)?.descrever(f) || '';

export function figuraHtml(f) {
  const t = tipoDe(f);
  if (!t) return '';
  const titulo = f.titulo && f.tipo !== 'cartaz' ? `<figcaption>${esc(f.titulo)}</figcaption>` : '';
  return `<figure class="figura figura-${f.tipo}">${titulo}${t.desenhar(f)}</figure>`;
}
