// Lição de um assunto, em passos: objetivos → cartões → fique de olho → palavras-chave → resumão.
import { esc, md } from '../util/html.js';
import { clauFala } from '../clau.js';
import { assunto, materiaDoAssunto, disponivel } from '../conteudo.js';
import { cabecalho, barra, construindo } from '../comum.js';
import { botaoOuvir, calar } from '../voz.js';
import { ilustracao } from '../ilustracoes/index.js';

function passos(a) {
  const lista = [{
    titulo: '🎯 O que vou aprender',
    html: `${clauFala(md(a.clau || 'Vamos lá!'), 'feliz')}<ul class="objetivos">${a.objetivos.map((o) => `<li>${md(o)}</li>`).join('')}</ul>`,
    ouvir: [a.clau, ...a.objetivos].join(' '),
  }];
  a.cartoes.forEach((c, i) => lista.push({
    titulo: `📖 ${c.titulo}`,
    html: `<p class="texto">${md(c.texto)}</p>${ilustracao(a.id, i)}${c.exemplo ? `<div class="exemplo"><span>Exemplo</span>${md(c.exemplo)}</div>` : ''}`,
    ouvir: `${c.titulo}. ${c.texto} ${c.exemplo ? `Exemplo: ${c.exemplo}` : ''}`,
    rotulo: `Cartão ${i + 1} de ${a.cartoes.length}`,
  }));
  lista.push({
    titulo: '💡 Fique de olho!',
    html: `<ul class="fique">${a.fiqueDeOlho.map((f) => `<li>${md(f)}</li>`).join('')}</ul>`,
    ouvir: a.fiqueDeOlho.join(' '),
  });
  lista.push({
    titulo: '🔑 Palavras-chave',
    html: `<dl class="glossario">${a.palavrasChave.map((p) => `<dt>${esc(p.termo)}</dt><dd>${md(p.significado)}</dd>`).join('')}</dl>`,
    ouvir: a.palavrasChave.map((p) => `${p.termo}: ${p.significado}`).join('. '),
  });
  lista.push({
    titulo: '🧠 Resumão',
    html: `<ul class="resumao">${a.resumao.map((r) => `<li>${md(r)}</li>`).join('')}</ul>
      <div class="acoes-final"><a class="btn grande" href="#praticar/${a.id}">✏️ Vamos praticar!</a>
      <a class="btn sec" href="#cartoes/${a.id}">🃏 Cartões</a>
      <a class="btn sec" href="#memoria/${a.id}">🧩 Memória</a>
      <a class="btn sec" href="#imprimir/${a.id}">🖨️ Imprimir resumão</a></div>`,
    ouvir: a.resumao.join(' '),
  });
  return lista;
}

export async function telaAssunto(app, id) {
  const m = materiaDoAssunto(id);
  if (!m) { location.hash = '#inicio'; return; }
  const cor = `var(--${m.id})`;
  if (!disponivel(id)) {
    app.tela.innerHTML = cabecalho(m.nome, `#materia/${m.id}`, cor) + construindo('este assunto');
    return;
  }
  const a = await assunto(id);
  const lista = passos(a);
  let i = 0;

  const desenhar = () => {
    calar();
    const p = lista[i];
    if (i === lista.length - 1 && !app.estado.assuntos[id]?.lido) {
      (app.estado.assuntos[id] ||= { lido: false, melhor: 0, estrelas: 0, rodadas: 0 }).lido = true;
      app.salvar();
      app.conferirMedalhas();
    }
    app.tela.innerHTML = `${cabecalho(a.titulo, `#materia/${m.id}`, cor)}
      <section class="licao" style="--cor:${cor}">
        ${barra((i + 1) / lista.length)}
        <article class="cartao-licao">
          <div class="cartao-topo"><h2>${esc(p.titulo)}</h2>${botaoOuvir(p.ouvir)}</div>
          ${p.rotulo ? `<p class="rotulo">${p.rotulo}</p>` : ''}
          ${p.html}
        </article>
        <nav class="passos">
          <button class="btn sec" type="button" data-ir="-1" ${i === 0 ? 'disabled' : ''}>← Voltar</button>
          ${i < lista.length - 1 ? '<button class="btn" type="button" data-ir="1">Próximo →</button>' : `<a class="btn" href="#praticar/${a.id}">Praticar →</a>`}
        </nav>
      </section>`;
    app.tela.querySelectorAll('[data-ir]').forEach((b) => b.addEventListener('click', () => {
      i = Math.max(0, Math.min(lista.length - 1, i + Number(b.dataset.ir)));
      desenhar();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }));
    if (app.estado.ajustes.vozAuto) app.tela.querySelector('.btn-ouvir')?.click();
  };
  desenhar();
}
