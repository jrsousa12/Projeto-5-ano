// Fim do simulado: nota, tempo, acerto por assunto e a correção das questões erradas.
import { esc } from '../util/html.js';
import { hoje } from '../util/datas.js';
import { clauFala } from '../clau.js';
import { materiaDoAssunto } from '../conteudo.js';
import { cabecalho } from '../comum.js';
import { enunciado, respostaCertaHtml, explicacaoHtml } from '../questoes/montar.js';
import { resumoPorAssunto } from '../motor/simulado.js';
import { festejar } from '../festa.js';
import { caixaReveja } from '../reveja-botao.js';
import { marcarVespera } from '../motor/vespera.js';

const tituloDe = (aid) => materiaDoAssunto(aid)?.assuntos.find((a) => a.id === aid)?.titulo || aid;

// Correção das questões erradas; achar(id) devolve { q }.
export async function correcaoDasErradas(respostas, achar) {
  return (await Promise.all(respostas.filter((r) => !r.certa && achar(r.id)).map(async (r) => {
    const { q } = achar(r.id);
    return `<article class="correcao-item">${enunciado(q)}
      ${respostaCertaHtml(q)}${explicacaoHtml(q)}
      ${await caixaReveja(r.assunto, q)}</article>`;
  }))).join('');
}

export async function mostrarCorrecao(app, rodada, mapa, cor) {
  const total = rodada.respostas.length;
  const acertos = rodada.respostas.filter((r) => r.certa).length;
  const fracao = total ? acertos / total : 0;
  const minutos = Math.max(1, Math.round((Date.now() - (rodada.inicio || Date.now())) / 60000));
  app.estado.simulados = [...(app.estado.simulados || []), { data: hoje(), m: rodada.mid, acertos, total, min: minutos }].slice(-20);
  if (rodada.curto) marcarVespera(app.estado, rodada.mid, hoje(), 'simulado');
  app.salvar();
  const novas = app.conferirMedalhas(false);
  if (fracao >= 0.7) festejar();

  const frase = fracao >= 0.9 ? 'Nota de campeã! Você está prontíssima!' : fracao >= 0.7 ? 'Muito bem! Falta só um pouquinho.'
    : fracao >= 0.5 ? 'Bom começo! Veja abaixo o que rever.' : 'Calma, é só um treino! Vamos rever juntas o que errou.';
  const porAssunto = resumoPorAssunto(rodada.respostas).map((a) => {
    const fraco = a.acertos / a.total < 0.7;
    return `<li class="${fraco ? 'fraco' : ''}"><span>${esc(tituloDe(a.assunto))}</span><b>${a.acertos} de ${a.total}</b>
      ${fraco ? `<a href="#assunto/${a.assunto}">📖 Rever</a>` : '✅'}</li>`;
  }).join('');
  const erradas = await correcaoDasErradas(rodada.respostas, (id) => mapa.get(id));

  app.tela.innerHTML = `${cabecalho('Correção do simulado', '#inicio', cor)}
    <section class="resultado simulado-fim" style="--cor:${cor}">
      ${clauFala(`<strong>${frase}</strong>`, fracao >= 0.7 ? 'festa' : fracao >= 0.5 ? 'feliz' : 'pensando', 110)}
      <p class="nota-grande">${acertos} de ${total}</p>
      <p class="centro">⏱️ ${minutos} min</p>
      ${novas.length ? `<p class="centro">🏅 Medalha nova: <strong>${novas.map((m) => esc(m.nome)).join(', ')}</strong>!</p>` : ''}
      <h2 class="titulo-secao">Como foi em cada assunto</h2>
      <ul class="por-assunto">${porAssunto}</ul>
      ${erradas ? `<h2 class="titulo-secao">Correção do que errou</h2>${erradas}
        <p class="nota">As questões erradas foram para o seu caderno de erros. A Clau vai trazer de volta! 🦉</p>`
    : '<p class="centro">Você não errou nenhuma! 🎉</p>'}
      <div class="acoes-final">
        ${rodada.curto ? `<a class="btn grande" href="#vespera/${rodada.mid}">🌙 Voltar ao plano da véspera</a>` : ''}
        <a class="btn ${rodada.curto ? 'sec' : 'grande'}" href="${rodada.volta}" data-nova>📝 Fazer outro simulado</a>
        <a class="btn sec" href="#inicio">🏠 Início</a>
      </div>
    </section>`;
  app.tela.querySelector('[data-nova]').addEventListener('click', (ev) => { ev.preventDefault(); app.rotear(); });
}
