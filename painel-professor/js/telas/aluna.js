// Relatório de uma aluna: números, 14 dias, pontos de atenção, tarefas, assuntos, habilidades e rodadas.
// O botão Imprimir usa a mesma tela (css/folha.css esconde os botões no papel).
import { esc } from '../../../app-aluna/js/util/html.js';
import { hoje, dataBonita } from '../../../app-aluna/js/util/datas.js';
import { barra, estrelas, toast } from '../../../app-aluna/js/comum.js';
import { situacaoTarefa } from '../../../app-aluna/js/motor/tarefas.js';
import { listaMaterias, textoHabilidade, tituloAssunto, pronto, listaAtividades } from '../conteudo.js';
import { ultimo } from '../armazem.js';
import { metasHtml, saebHtml } from './metas.js';
import { recomposicaoHtml } from './recomposicao.js';
import { resumoSemana, textoSemana } from '../resumo-semana.js';
import { resumo, habilidades, quatorzeDias, pontosDeAtencao } from '../analise.js';

const pct = (x) => (x === null ? '—' : `${Math.round(x * 100)}%`);

function numeros(r) {
  const s = resumo(r);
  const caixa = (n, t) => `<div class="numero"><strong>${n}</strong><span>${t}</span></div>`;
  return `<div class="numeros">${caixa(`★ ${s.estrelas}`, 'estrelas')}${caixa(pct(s.taxa), 'de acertos')}${caixa(s.respondidas, 'questões feitas')}
    ${caixa(s.rodadas, 'práticas')}${caixa(s.caderno, 'no caderno de erros')}${caixa(r.m || 0, 'medalhas')}</div>
    <p class="rotulo">Dias de estudo (14 dias até ${dataBonita(r.d)}): ${s.dias}</p>
    <div class="dias14">${quatorzeDias(r).map((d) => `<span class="${d.estudou ? 'sim' : ''}" title="${dataBonita(d.d)}">${d.d.slice(8)}</span>`).join('')}</div>`;
}

function tarefas(painel, r) {
  if (!painel.dados.tarefas.length) return '<p class="nota">Nenhuma tarefa enviada ainda.</p>';
  return `<ul class="lista-simples">${painel.dados.tarefas.map((t) => {
    if (!(r.t || []).includes(t.id)) return `<li>📌 ${dataBonita(t.d)} (${t.a.length} assuntos): <i>ainda não abriu o link</i></li>`;
    const s = situacaoTarefa(t, (aid) => r.a[aid]?.[2] || 0);
    return `<li>📌 ${dataBonita(t.d)}: <b>${s.feitos} de ${s.total}</b> feitos ${s.completa ? '✅' : ''}
      ${s.completa ? '' : `<br><small>Falta: ${s.itens.filter((i) => !i.feito).map((i) => esc(tituloAssunto(i.id))).join(', ')}</small>`}</li>`;
  }).join('')}</ul>`;
}

function assuntos(r) {
  return listaMaterias().filter((m) => m.assuntos.some((a) => pronto(a.id))).map((m) => `<h3>${m.icone} ${esc(m.nome)}</h3>
    <table class="tabela por-assunto"><thead><tr><th>Assunto</th><th>Lição</th><th>Práticas</th><th>Melhor</th><th>Estrelas</th><th>Caderno</th></tr></thead><tbody>
    ${m.assuntos.filter((a) => pronto(a.id)).map((a) => {
    const [lido, melhor, est, rod] = r.a[a.id] || [0, 0, 0, 0];
    return `<tr><td>${esc(a.titulo)}</td><td>${lido ? '✅' : '—'}</td><td>${rod}</td><td>${rod ? `${melhor}%` : '—'}</td>
      <td>${estrelas(est)}</td><td>${r.c?.[a.id] || ''}</td></tr>`;
  }).join('')}</tbody></table>`).join('');
}

function listaHabilidades(r) {
  const l = habilidades(r);
  if (!l.length) return '<p class="nota">Ainda sem prática.</p>';
  return `${metasHtml(l)}<ul class="desempenho">${l.map((h) => `<li><span>${h.meta.icone} <strong>${h.cod}</strong> · ${pct(h.meta.taxa)} nas últimas ${h.meta.n} (${h.total} no total)</span>
    ${barra(h.taxa)}<small>${esc(textoHabilidade(h.cod))}</small></li>`).join('')}</ul>`;
}

// Recordes dos desafios contra o relógio e atividades de casa feitas (relatórios novos trazem k e f).
function extras(r, aj) {
  const rec = [['desafio', '🏁', 'acertos em 90 s'], ['mitos', '🤔', 'acertos no Mitos ou verdades (60 s)']].flatMap(([modo, ic, txt]) =>
    listaMaterias().filter((m) => r.k?.[`${modo}-${m.id}`] !== undefined).map((m) => `<li>${ic} ${m.icone} ${esc(m.nome)}: <b>${r.k[`${modo}-${m.id}`]}</b> ${txt}</li>`));
  const feitas = new Set(r.f || []);
  const casa = listaAtividades().filter((x) => feitas.has(x.id)).map((x) => `<li>🏠 ${esc(x.titulo)} <small>(${esc(x.habilidade)})</small></li>`);
  return `<h2 class="titulo-secao">🏁 Desafios e 🏠 atividades de casa</h2>
    ${rec.length || casa.length ? `<ul class="lista-simples">${[...rec, ...casa].join('')}</ul>` : '<p class="nota">Nenhum desafio nem atividade de casa ainda.</p>'}
    ${aj?.id ? `<p class="nota">🛠️ Suas questões (envio de ${dataBonita(aj.d)}): ${r.e === aj.id ? '✅ já recebeu' : '⚠️ ainda não abriu o link'}.</p>` : ''}
    ${listaAtividades().length ? `<p class="nota">Atividades de casa feitas: ${casa.length} de ${listaAtividades().length}.</p>` : ''}`;
}

export function telaAluna(painel, k) {
  const al = painel.dados.alunas[k];
  if (!al) { location.hash = '#inicio'; return; }
  const r = ultimo(al);
  const avisos = pontosDeAtencao(r, hoje());
  const semana = textoSemana(al.nome, resumoSemana(r, tituloAssunto));
  const hist = [...al.relatorios].reverse().map((x) => { const s = resumo(x); return `<li>${dataBonita(x.d)}: ★ ${s.estrelas} · ${pct(s.taxa)} · ${s.respondidas} questões</li>`; }).join('');
  const rodadas = [...(r.r || [])].reverse().map(([d, aid, ac, tot]) => `<li>${dataBonita(d)} · ${esc(tituloAssunto(aid))}: <b>${ac} de ${tot}</b></li>`).join('');

  painel.tela.innerHTML = `<header class="topo"><a class="voltar" href="#inicio" aria-label="Voltar">←</a><h1>👧 ${esc(al.nome)}</h1></header>
    <div class="so-tela acoes-linha"><button class="btn" type="button" id="imprimir">🖨️ Imprimir relatório</button>
      <button class="btn sec" type="button" id="apagar">🗑️ Apagar aluna</button></div>
    <article class="relatorio">
      <p class="so-papel">Estude com a Clau 🦉 · Relatório de <b>${esc(al.nome)}</b> · ${dataBonita(r.d)}</p>
      ${numeros(r)}
      <div class="so-tela"><h2 class="titulo-secao">💬 Resumo da semana para a família</h2>
        <p class="resumo-semana">${esc(semana).replace(/\n/g, '<br>')}</p>
        <button class="btn sec" type="button" id="copiar-semana">Copiar resumo</button></div>
      <h2 class="titulo-secao">⚠️ Pontos de atenção</h2>
      ${avisos.length ? `<ul class="avisos">${avisos.map((a) => `<li>${a}</li>`).join('')}</ul>` : '<p class="nota">Nada preocupante. 👏</p>'}
      <h2 class="titulo-secao">📌 Tarefas</h2>${tarefas(painel, r)}
      <h2 class="titulo-secao">📚 Assuntos</h2>${assuntos(r)}
      ${extras(r, painel.dados.ajustes)}
      <h2 class="titulo-secao">🧭 Ponto de partida e trilha de reforço</h2>${recomposicaoHtml(r)}
      <h2 class="titulo-secao">🎯 Descritores do Saeb</h2>${saebHtml(r)}
      <h2 class="titulo-secao">🎯 Habilidades BNCC (da mais difícil para a mais fácil)</h2>${listaHabilidades(r)}
      <h2 class="titulo-secao">✏️ Últimas práticas</h2>${rodadas ? `<ul class="lista-simples">${rodadas}</ul>` : '<p class="nota">Nenhuma ainda.</p>'}
      <h2 class="titulo-secao">🗂️ Relatórios recebidos</h2><ul class="lista-simples">${hist}</ul>
    </article>`;
  const t = painel.tela;
  t.querySelector('#copiar-semana').addEventListener('click', async () => {
    try { await navigator.clipboard.writeText(semana); toast('Resumo copiado! 📋'); } catch { prompt('Copie o resumo:', semana); }
  });
  t.querySelector('#imprimir').addEventListener('click', () => window.print());
  t.querySelector('#apagar').addEventListener('click', () => {
    if (!confirm(`Apagar os relatórios de ${al.nome} deste aparelho?`)) return;
    delete painel.dados.alunas[k];
    painel.gravar();
    location.hash = '#inicio';
  });
}
