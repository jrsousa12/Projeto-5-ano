// Resumão para imprimir (A4): objetivos, fique de olho, palavras-chave e resumão.
import { esc, md } from '../util/html.js';
import { assunto, materiaDoAssunto, disponivel } from '../conteudo.js';
import { cabecalho } from '../comum.js';
import { ilustracao } from '../ilustracoes/index.js';

export async function telaImprimir(app, id) {
  const m = materiaDoAssunto(id);
  if (!m || !disponivel(id)) { location.hash = '#inicio'; return; }
  const a = await assunto(id);
  app.estado.impressoes++;
  app.salvar();
  app.conferirMedalhas();
  app.tela.innerHTML = `${cabecalho('Resumão para imprimir', `#assunto/${id}`, `var(--${m.id})`)}
    <div class="so-tela"><button class="btn grande" type="button" onclick="window.print()">🖨️ Imprimir ou salvar em PDF</button></div>
    <article class="folha">
      <header><p>Estude com a Clau 🦉 · ${esc(m.nome)}</p><h1>${esc(a.titulo)}</h1>
      <p class="habs">Habilidades BNCC: ${a.habilidades.join(', ')}</p></header>
      <h2>🎯 O que vou aprender</h2><ul>${a.objetivos.map((o) => `<li>${md(o)}</li>`).join('')}</ul>
      <h2>📖 Explicação</h2>${a.cartoes.map((c, i) => `<h3>${esc(c.titulo)}</h3><p>${md(c.texto)}</p>${ilustracao(a.id, i)}${c.exemplo ? `<p class="ex">Exemplo: ${md(c.exemplo)}</p>` : ''}`).join('')}
      <h2>💡 Fique de olho!</h2><ul>${a.fiqueDeOlho.map((f) => `<li>${md(f)}</li>`).join('')}</ul>
      <h2>🔑 Palavras-chave</h2><dl>${a.palavrasChave.map((p) => `<dt>${esc(p.termo)}</dt><dd>${md(p.significado)}</dd>`).join('')}</dl>
      <h2>🧠 Resumão</h2><ul>${a.resumao.map((r) => `<li>${md(r)}</li>`).join('')}</ul>
    </article>`;
}
