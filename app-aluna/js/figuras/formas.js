// Formas prontas: { tipo: 'formas', itens: [{ nome: 'A', forma: 'trapezio' }] }  (nomes das formas em fichas-formas.js)
import { FORMAS } from './fichas-formas.js';
import { ehTexto, entre, repetido, svg } from './comum.js';
import { esc } from '../util/html.js';

const nomes = (f) => f.itens.map((x) => x.nome).filter(Boolean);

export const desenhar = (f) => `<div class="fig-formas">${f.itens.map((x) => `<div>${svg(100, 100, FORMAS[x.forma], x.nome ? `Forma ${x.nome}` : 'Forma desenhada')}${x.nome ? `<b>${esc(x.nome)}</b>` : ''}</div>`).join('')}</div>`;

// Não diz o nome da forma: seria a resposta.
export const descrever = (f) => (nomes(f).length ? `Formas desenhadas: ${nomes(f).join(', ')}.` : 'Uma forma desenhada.');

export function conferir(f) {
  if (!entre(f.itens, 1, 4)) return ['"formas" precisa de 1 a 4 "itens"'];
  const e = f.itens.filter((x) => !Object.hasOwn(FORMAS, x?.forma)).map((x) => `forma "${x?.forma}" não existe (use: ${Object.keys(FORMAS).join(', ')})`);
  if (f.itens.length > 1 && (!f.itens.every((x) => ehTexto(x?.nome, 12)) || repetido(nomes(f)))) e.push('com 2 ou mais formas, cada uma precisa de um "nome" diferente (até 12 letras)');
  return e;
}
