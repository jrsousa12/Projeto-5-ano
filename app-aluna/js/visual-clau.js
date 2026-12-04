// Perfil → "Visual da Clau": escolher o acessório entre os já ganhos (os outros aparecem trancados com a dica).
import { clau } from './clau.js';
import { ACESSORIOS } from './clau-pecas.js';
import { MEDALHAS } from './motor/medalhas.js';
import { acessoriosLiberados, acessorioEscolhido, escolherAcessorio } from './motor/clau-visual.js';

const nomeMedalha = (id) => MEDALHAS.find((m) => m.id === id)?.nome || id;

export function visualClauHtml(e) {
  const livres = acessoriosLiberados(e);
  const atual = acessorioEscolhido(e);
  const itens = Object.entries(ACESSORIOS).filter(([, a]) => !a.momento).map(([id, a]) => {
    const livre = livres.includes(id);
    return `<button type="button" class="acessorio ${id === atual ? 'usando' : ''}" data-id="${id}" ${livre ? '' : 'disabled'} aria-pressed="${id === atual}">
      ${livre ? clau('feliz', 56, id) : '<span class="trava">🔒</span>'}<strong>${a.nome}</strong>
      <small>${livre ? (id === atual ? 'Usando' : 'Toque para usar') : `Ganhe a medalha “${nomeMedalha(a.medalha)}”`}</small></button>`;
  }).join('');
  return `<h2 class="titulo-secao">Visual da Clau</h2><div class="grade-acessorios">${itens}</div>`;
}

export function ligarVisualClau(app, raiz) {
  raiz.querySelectorAll('.acessorio:not([disabled])').forEach((b) => b.addEventListener('click', () => {
    if (!escolherAcessorio(app.estado, b.dataset.id)) return;
    app.salvar();
    app.aplicarAjustes();
    raiz.querySelector('.grade-acessorios').outerHTML = visualClauHtml(app.estado).replace(/^<h2[^>]*>.*?<\/h2>/, '');
    ligarVisualClau(app, raiz);
  }));
}
