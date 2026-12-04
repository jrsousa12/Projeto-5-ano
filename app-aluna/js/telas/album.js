// Álbum de figurinhas dos animais (#album): as coladas mostram o animal e viram a carta da espécie
// (grupo, vertebrado ou não e uma curiosidade); as que faltam aparecem com o número.
import { esc } from '../util/html.js';
import { clauFala } from '../clau.js';
import { cabecalho, barra } from '../comum.js';
import { FIGURINHAS, contarFigurinhas } from '../motor/figurinhas.js';
import { ANIMAIS } from '../motor/fichas-jogos.js';

export function telaAlbum(app) {
  const e = app.estado;
  const cor = 'var(--ciencias)';
  const tem = contarFigurinhas(e);
  if (e.album?.nova) { e.album.nova = null; app.salvar(); }
  const fala = tem === FIGURINHAS.length ? '<strong>Álbum completo!</strong> Você é uma verdadeira cientista! 🔬🎉'
    : tem ? `Você já tem <strong>${tem} de ${FIGURINHAS.length}</strong> figurinhas. Toque numa figurinha para ver a carta!`
      : 'Cada questão de <strong>Ciências</strong> que você acertar cola uma figurinha nova aqui! 🐾';
  const cartas = FIGURINHAS.map((f, i) => {
    if (!e.album?.ids?.[f.id]) return `<div class="figurinha falta" aria-label="Figurinha ${i + 1}, ainda não colada"><span class="num">${i + 1}</span><span>?</span></div>`;
    const vert = ANIMAIS[f.grupo]?.vertebrado ? 'Vertebrado (tem coluna)' : 'Invertebrado (sem coluna)';
    return `<button type="button" class="figurinha" aria-label="${esc(f.nome)}: ver a carta">
      <span class="frente">${f.img ? `<img src="img/ciencias/${f.img}.webp" alt="" loading="lazy" decoding="async">` : `<span class="emoji">${f.emoji}</span>`}<strong>${esc(f.nome)}</strong></span>
      <span class="verso"><strong>${esc(f.nome)}</strong><small>${esc(f.grupo)} · ${vert}</small><span>${esc(f.fato)}</span></span></button>`;
  }).join('');
  app.tela.innerHTML = `${cabecalho('📒 Álbum dos animais', '#materia/ciencias', cor)}
    <section class="album" style="--cor:${cor}">
      ${clauFala(fala, tem === FIGURINHAS.length ? 'festa' : 'feliz', 72)}
      ${barra(tem / FIGURINHAS.length)}
      ${e.album?.repetidas ? `<p class="centro nota">Repetidas: ${e.album.repetidas} 😄</p>` : ''}
      <div class="grade-album">${cartas}</div>
      ${tem < FIGURINHAS.length ? '<a class="btn grande" href="#materia/ciencias">🔬 Ganhar mais figurinhas</a>' : ''}</section>`;
  app.tela.querySelectorAll('button.figurinha').forEach((b) => b.addEventListener('click', () => b.classList.toggle('virada')));
}
