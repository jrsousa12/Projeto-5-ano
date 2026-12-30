// Exercícios para imprimir: escolher o assunto e a quantidade → folha A4 com espaço para o nome e gabarito no fim.
// As alternativas são embaralhadas (no arquivo, a 1ª é a certa).
import { esc, md } from '../../../app-aluna/js/util/html.js';
import { apoioHtml } from '../../../app-aluna/js/questoes/montar.js';
import { embaralhar } from '../../../app-aluna/js/util/sorteio.js';
import { listaMaterias, pronto, assunto, infoAssunto } from '../conteudo.js';

const LETRAS = 'abcdefgh';
const lacuna = (txt) => md(txt).replace(/_{2,}/g, '<span class="linha-lacuna"></span>');

// Cada questão vira { html, gabarito }; o texto de leitura e a figura, se houver, vão antes da pergunta.
function folhaQuestao(q) {
  const f = folhaSemTexto(q);
  return f && { ...f, html: apoioHtml(q) + f.html };
}

function folhaSemTexto(q) {
  if (q.tipo === 'vf') return { html: `<p>( &nbsp; ) ${md(q.afirmacao)}</p><p class="dica">Escreva V (verdadeiro) ou F (falso).</p>`, gabarito: q.resposta ? 'V' : 'F' };
  if (q.tipo === 'multipla' || q.tipo === 'lacuna') {
    const alts = embaralhar(q.alternativas);
    const certa = LETRAS[alts.indexOf(q.alternativas[0])];
    return { html: `<p>${lacuna(q.enunciado)}</p><ol class="alternativas" type="a">${alts.map((x) => `<li>${md(x)}</li>`).join('')}</ol>`, gabarito: `${certa}) ${md(q.alternativas[0])}` };
  }
  if (q.tipo === 'ligar') {
    const dir = embaralhar(q.pares.map((p) => p[1]));
    return {
      html: `<p>${md(q.enunciado)}</p><div class="ligar-papel"><ol>${q.pares.map((p) => `<li>${md(p[0])}</li>`).join('')}</ol>
        <ul>${dir.map((d) => `<li>( &nbsp; ) ${md(d)}</li>`).join('')}</ul></div>`,
      gabarito: dir.map((d) => `(${q.pares.findIndex((p) => p[1] === d) + 1}) ${md(d)}`).join(' · '),
    };
  }
  if (q.tipo === 'ordenar') {
    const itens = embaralhar(q.itens);
    return { html: `<p>${md(q.enunciado)}</p><p class="dica">Numere na ordem certa.</p><ul class="sem-marca">${itens.map((x) => `<li>( &nbsp; ) ${md(x)}</li>`).join('')}</ul>`,
      gabarito: itens.map((x) => `(${q.itens.indexOf(x) + 1})`).join(' ') };
  }
  return null;
}

function escolher(painel) {
  painel.tela.innerHTML = `<header class="topo"><a class="voltar" href="#inicio" aria-label="Voltar">←</a><h1>🖨️ Exercícios para imprimir</h1></header>
    <p class="nota">Escolha o assunto. A folha sai com as questões misturadas e o gabarito na última página.</p>
    ${listaMaterias().filter((m) => m.assuntos.some((a) => pronto(a.id))).map((m) => `<h2 class="titulo-secao">${m.icone} ${esc(m.nome)}</h2>
      <div class="lista-links">${m.assuntos.filter((a) => pronto(a.id)).map((a) => `<a class="cartao" href="#exercicios/${a.id}">${esc(a.titulo)}</a>`).join('')}</div>`).join('')}`;
}

export async function telaExercicios(painel, aid) {
  if (!aid || !pronto(aid)) { escolher(painel); return; }
  const { m } = infoAssunto(aid);
  const a = await assunto(aid);
  const n = Number(sessionStorage.getItem('clau-painel-qtd')) || 10;
  const desenhar = () => {
    const qs = embaralhar(a.questoes).slice(0, n).sort((x, y) => (x.nivel || 1) - (y.nivel || 1)).map((q) => ({ q, f: folhaQuestao(q) })).filter((x) => x.f);
    painel.tela.innerHTML = `<header class="topo so-tela"><a class="voltar" href="#exercicios" aria-label="Voltar">←</a><h1>🖨️ ${esc(a.titulo)}</h1></header>
      <div class="so-tela acoes-linha">
        <label>Questões <select id="qtd">${[5, 10, 15, 20, 30].map((x) => `<option ${x === n ? 'selected' : ''}>${x}</option>`).join('')}</select></label>
        <button class="btn sec" type="button" id="outras">🔀 Sortear outras</button>
        <button class="btn" type="button" id="imprimir">🖨️ Imprimir</button></div>
      <article class="folha-exercicios">
        <header><p>Estude com a Clau 🦉 · ${esc(m.nome)} · Habilidades: ${a.habilidades.join(', ')}</p><h1>${esc(a.titulo)}</h1>
          <p class="nome-data">Nome: ______________________________ &nbsp; Data: ____/____</p></header>
        <ol class="questoes-papel">${qs.map(({ q, f }) => `<li>${f.html}<small class="cod">${q.habilidade || ''}</small></li>`).join('')}</ol>
        <section class="gabarito"><h2>Gabarito · ${esc(a.titulo)}</h2>
          <ol>${qs.map(({ f }) => `<li>${f.gabarito}</li>`).join('')}</ol></section>
      </article>`;
    const t = painel.tela;
    t.querySelector('#qtd').addEventListener('change', (ev) => { sessionStorage.setItem('clau-painel-qtd', ev.target.value); telaExercicios(painel, aid); });
    t.querySelector('#outras').addEventListener('click', desenhar);
    t.querySelector('#imprimir').addEventListener('click', () => window.print());
  };
  desenhar();
}
