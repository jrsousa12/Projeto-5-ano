// Kit de peças das ilustrações das lições: grupos (colunas), cadeia (setas), tabela e desenho.
// Cada figura é montada com estas peças, a partir de dados curtos (ver ciencias.js).
import { esc } from '../util/html.js';
import { DESENHOS } from './desenhos.js';

// Ilustração do projeto Animais (8º ano), em img/ciencias/<nome>.webp.
const imagem = (f, n) => `<img src="img/ciencias/${f}.webp" alt="${esc(n)}" loading="lazy" decoding="async">`;

// Um "bicho": ilustração (f:'nome'), desenho SVG (d:'nome') ou emoji (e), com o nome embaixo.
function bicho(b) {
  const img = b.f ? imagem(b.f, b.n) : b.d ? DESENHOS[b.d] : `<b aria-hidden="true">${b.e}</b>`;
  return `<span class="bicho">${img}<small>${esc(b.n)}</small></span>`;
}

// Colunas lado a lado: [{ t: título, b: [bichos], nota }]; grande=true para ilustrações maiores.
export function grupos(colunas, grande = false) {
  return `<div class="il-grupos ${grande ? 'grande' : ''}">${colunas.map((c) => `<div class="il-grupo">
    <strong>${esc(c.t)}</strong><div class="il-bichos">${c.b.map(bicho).join('')}</div>
    ${c.nota ? `<p>${esc(c.nota)}</p>` : ''}</div>`).join('')}</div>`;
}

// Cadeia com setas: [{ e|d, n, papel }]; volta=true desenha a seta de volta (ciclo).
export function cadeia(elos, volta = '') {
  const partes = elos.map((b) => `<span class="il-elo">${bicho(b)}${b.papel ? `<em>${esc(b.papel)}</em>` : ''}</span>`);
  return `<div class="il-cadeia">${partes.join('<span class="il-seta" aria-hidden="true">→</span>')}</div>
    ${volta ? `<p class="il-volta">↩ ${esc(volta)}</p>` : ''}`;
}

// Tabela simples: cab = títulos; linhas = [[célula, ...]]. A 1ª coluna fica em destaque.
export function tabela(cab, linhas) {
  return `<div class="il-tabela"><table><thead><tr>${cab.map((c) => `<th>${esc(c)}</th>`).join('')}</tr></thead>
    <tbody>${linhas.map((l) => `<tr>${l.map((c, i) => (i ? `<td>${esc(c)}</td>` : `<th>${esc(c)}</th>`)).join('')}</tr>`).join('')}</tbody></table></div>`;
}

// Desenho ou ilustração grande com legenda: [{ d: desenho | f: ilustração, n: legenda }]
export function desenhos(lista) {
  return `<div class="il-desenhos">${lista.map((x) => `<span class="il-desenho">${x.f ? imagem(x.f, x.n) : DESENHOS[x.d]}<small>${esc(x.n)}</small></span>`).join('')}</div>`;
}

// Moldura da figura: conteúdo + legenda (lida também pela voz da tela, se quiser).
export function figura(conteudo, legenda) {
  return `<figure class="ilustra">${conteudo}${legenda ? `<figcaption>${esc(legenda)}</figcaption>` : ''}</figure>`;
}
