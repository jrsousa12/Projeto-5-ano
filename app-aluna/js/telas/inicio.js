// Tela inicial: boas-vindas, contagem para a prova, revisar hoje, continuar e cartões das matérias.
import { esc, md } from '../util/html.js';
import { hoje, diasEntre, dataBonita, sequenciaDias } from '../util/datas.js';
import { clauFala } from '../clau.js';
import { escolhaHtml, ligarEscolha, lerEscolha } from '../mascote-escolha.js';
import { montarMascote } from '../motor/mascote.js';
import { saudacao } from '../motor/clau-falas.js';
import { ordemPorProva } from '../util/ordem-provas.js';
import { listaMaterias, proximaProva, disponivel, assunto } from '../conteudo.js';
import { assuntosDaProva, assuntosMarcados, assuntosDaProximaProva } from '../grupos.js';
import { paraRevisarHoje } from '../motor/revisao.js';
import { lerRodada } from '../estado.js';
import { tarefasAbertas, situacaoTarefa, estrelasDoEstado } from '../motor/tarefas.js';
import { blocosDoApp, descritoresDoApp } from '../questoes-descritor.js';
import { paraTreinar } from '../motor/trilha.js';
import { blocoFeito } from '../motor/diagnostico.js';
import { cartaoCalendario } from './calendario.js';
import { cartaoMissao } from '../missao-cartao.js';
import { situacaoVespera } from '../motor/vespera.js';
import { curiosidadeDoDia } from '../motor/curiosidade.js';
import { cartaoJornada } from '../semana-cartao.js';

// Curiosidade do dia (fato da próxima prova): carrega depois, sem atrasar a tela.
async function mostrarCuriosidade(el) {
  const c = await curiosidadeDoDia(proximaProva(hoje()) || { materias: listaMaterias().filter((m) => m.temProva) }, hoje(), assuntosMarcados, assunto).catch(() => null);
  if (!c || !el.isConnected) return;
  el.innerHTML = `<div class="cartao curiosidade" style="border-left-color:var(--${c.materia.id})">💡 <strong>Você sabia?</strong>
    <p>${md(c.texto)}</p>${c.extra ? `<small>${md(c.extra)}</small>` : ''}
    <a class="link-curiosidade" href="#assunto/${c.aid}">${c.materia.icone} Estudar este assunto →</a></div>`;
}

export function telaBoasVindas(app) {
  app.tela.innerHTML = `<section class="boasvindas">
    ${clauFala('Oi! Vamos estudar juntas para as provas! 🦉<br>Como você se chama?', 'feliz', 110)}
    <form class="form-nome"><label for="nome">Seu primeiro nome</label>
      <input id="nome" name="nome" maxlength="20" autocomplete="given-name" required placeholder="Digite aqui">
      ${escolhaHtml(montarMascote())}
      <button class="btn grande" type="submit">Começar!</button></form>
    <p class="nota">Seu progresso fica guardado só neste aparelho.</p></section>`;
  const form = app.tela.querySelector('form');
  ligarEscolha(form);
  form.addEventListener('submit', (ev) => {
    ev.preventDefault();
    const nome = app.tela.querySelector('#nome').value.trim().split(/\s+/)[0];
    if (!nome) return;
    app.estado.nome = nome.charAt(0).toUpperCase() + nome.slice(1);
    app.estado.mascote = lerEscolha(form);
    app.salvar();
    app.aplicarAjustes();
    location.hash = '#inicio';
    app.rotear();
  });
}

function contagem(estado) {
  const d = hoje();
  const p = proximaProva(d);
  if (!p) return '';
  const n = diasEntre(d, p.data);
  const nomes = p.materias.map((m) => m.nome).join(' e ');
  const quando = n === 0 ? '<strong>É hoje!</strong> Boa prova! 🍀' : n === 1 ? '<strong>É amanhã!</strong>' : `Faltam <strong>${n} dias</strong>`;
  // Na véspera e no dia da prova: atalho para a revisão-relâmpago de cada matéria.
  const relampago = n <= 1 ? p.materias.filter((m) => assuntosDaProva(m.id).length).map((m) => {
    const v = situacaoVespera(estado, m.id, d);
    return `<a class="cartao vespera-cartao" href="#vespera/${m.id}">🌙 <strong>Plano da véspera: ${esc(m.nome)}</strong><br>
    <span>${v.pronto ? 'Tudo pronto! ✅ Descanse bem.' : `Resumão + relâmpago + simulado curto (${v.feitos} de ${v.total})`}</span></a>
    <a class="cartao relampago" href="#relampago/${m.id}">⚡ <strong>Revisão-relâmpago</strong><br>
    <span>${esc(m.nome)}: seus erros + uma questão de cada assunto</span></a>`;
  }).join('') : '';
  return `<a class="cartao contagem" href="#materia/${p.materias[0].id}">📅 ${quando}<br>
    <span>Prova de ${esc(nomes)} (${dataBonita(p.data)})</span></a>${relampago}`;
}

// Convite para descobrir o ponto de partida; some quando todas as partes estão feitas (depois, pelo Perfil).
function convitePartida(e) {
  const bs = blocosDoApp();
  const feitos = bs.filter((b) => blocoFeito(e, b)).length;
  if (feitos === bs.length) return '';
  return `<a class="cartao partida" href="#diagnostico">🧭 <strong>Meu ponto de partida</strong><br>
    <span>Descubra o que você já sabe (${feitos} de ${bs.length} partes feitas)</span></a>`;
}

function conviteTrilha(e) {
  const n = paraTreinar(e, hoje(), descritoresDoApp());
  return n ? `<a class="cartao trilha-cartao" href="#trilha">🛤️ <strong>Minha trilha</strong><br>
    <span>${n} ${n === 1 ? 'parte' : 'partes'} para treinar com a Clau</span></a>` : '';
}

function progressoMateria(m, estado) {
  const total = m.assuntos.length * 3;
  const tem = m.assuntos.reduce((s, a) => s + (estado.assuntos[a.id]?.estrelas || 0), 0);
  return total ? tem / total : 0;
}

// Quantos dias desde o último estudo (0 se estudou hoje ou se é a primeira vez).
function diasParada(e, d) {
  const ultimo = e.dias[e.dias.length - 1];
  return ultimo ? Math.max(0, diasEntre(ultimo, d)) : 0;
}

export function telaInicio(app) {
  const e = app.estado;
  const saud = saudacao(esc(e.nome), diasParada(e, hoje()), sequenciaDias(e.dias, hoje()));
  const revisar = paraRevisarHoje(e, hoje(), assuntosDaProximaProva(hoje())).length;
  const rodada = lerRodada();
  const abertas = tarefasAbertas(e);
  const tarefa = abertas.length ? (() => {
    const s = abertas.map((t) => situacaoTarefa(t, estrelasDoEstado(e))).reduce((x, y) => ({ f: x.f + y.feitos, t: x.t + y.total }), { f: 0, t: 0 });
    return `<a class="cartao tarefa-cartao" href="#tarefas">📌 <strong>Tarefa do professor</strong><br><span>${s.f} de ${s.t} assuntos feitos</span></a>`;
  })() : '';
  const proximas = new Set((proximaProva(hoje())?.materias || []).map((m) => m.id));
  const cartoes = ordemPorProva(listaMaterias(), hoje()).map((m) => {
    const prontos = m.assuntos.filter((a) => disponivel(a.id)).length;
    const p = progressoMateria(m, e);
    return `<a class="materia${proximas.has(m.id) ? ' proxima' : ''}" href="#materia/${m.id}" style="--cor:var(--${m.id})">
      <span class="icone">${m.icone}</span><span class="nome">${esc(m.nome)}</span>
      ${proximas.has(m.id) ? '<span class="selo-prova">📅 próxima prova</span>' : ''}<span class="info">${prontos ? `${prontos} de ${m.assuntos.length} assuntos` : '🛠️ em construção'}</span>
      <span class="mini-barra"><i style="width:${Math.round(p * 100)}%"></i></span></a>`;
  }).join('');

  app.tela.innerHTML = `<section class="inicio">
    ${clauFala(app.momento ? `${saud.texto}<br><small class="fala-momento">${app.momento.fala}</small>` : saud.texto, saud.exp)}
    ${e.mascote ? '' : '<a class="cartao bicho-novo" href="#perfil">🦉 <strong>Novidade: escolha seu bichinho</strong><br><span>Corujinha ou capivara, com o nome que você quiser</span></a>'}
    ${tarefa}
    ${contagem(e)}
    ${cartaoCalendario(e)}
    ${rodada ? `<a class="cartao continuar" href="${rodada.volta}">▶️ <strong>Continuar de onde parou</strong><br><span>${esc(rodada.titulo)}</span></a>` : ''}
    ${revisar ? `<a class="cartao revisar" href="#revisar">🔁 <strong>Revisar hoje</strong><br><span>${revisar} ${revisar === 1 ? 'questão separada' : 'questões separadas'} pela Clau</span></a>` : ''}
    ${conviteTrilha(e)}
    ${convitePartida(e)}
    ${cartaoMissao(e)}
    ${cartaoJornada(e, hoje())}
    <h2 class="titulo-secao">Matérias</h2>
    <div class="grade-materias">${cartoes}</div>
    ${assuntosDaProva('geral').length ? `<a class="cartao simulado-geral" href="#simulado/geral">📝 <strong>Simulado geral</strong><br>
    <span>20 questões de todas as matérias da prova</span></a>` : ''}
    <a class="cartao jogos-atalho" href="#jogos">🎮 <strong>Jogos</strong><br><span>Todos os jogos e cartões, por matéria</span></a>
    <div class="curiosidade-dia"></div></section>`;
  mostrarCuriosidade(app.tela.querySelector('.curiosidade-dia'));
}
