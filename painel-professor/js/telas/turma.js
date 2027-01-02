// Crianças e códigos (#turma): o controle cadastra; o professor gera os códigos da própria turma.
// Precisa de internet: os dados vêm do banco (os relatórios por link continuam só neste aparelho).
import { esc } from '../../../app-aluna/js/util/html.js';
import { toast } from '../../../app-aluna/js/comum.js';
import { perguntar } from '../../../app-aluna/js/dialogo.js';
import { copiar } from '../link-pronto.js';
import { acesso, mensagem } from '../acesso.js';
import { pedirSenha } from '../pedir-senha.js';
import { listarTurmas, listarCriancas, cadastrar, apagarCrianca, gerarCodigo, desligarAparelhos, codigoBonito } from '../turma-dados.js';

const TOPO = '<header class="topo"><a class="voltar" href="#inicio" aria-label="Voltar">←</a><h1>👨‍👩‍👧 Crianças e códigos</h1></header>';

function cartao(c, controle) {
  const ligados = c.aparelhos.filter((a) => !a.desligado_em).length;
  const aceito = c.consentimentos.some((s) => !s.cancelado_em);
  return `<article class="cartao turma-crianca" data-id="${esc(c.id)}">
    <strong>${esc(c.primeiro_nome)}</strong>${c.apelido ? ` <span>(${esc(c.apelido)})</span>` : ''} <span>· ${esc(c.turmas?.nome || '')}</span>
    <p class="nota">${c.vinculos.length} responsável(is) · ${ligados} aparelho(s) · consentimento: ${aceito ? 'aceito ✅' : 'falta'}</p>
    <div class="acoes-linha"><button class="btn mini" type="button" data-codigo="responsavel">Código do responsável</button>
      <button class="btn mini" type="button" data-codigo="aparelho">Código do aparelho</button></div>
    <div class="turma-codigo" aria-live="polite"></div>
    ${ligados || controle ? `<details><summary>Mais</summary><div class="acoes-linha">
      ${ligados ? '<button class="btn mini sec" type="button" data-desligar>Desligar aparelhos</button>' : ''}
      ${controle ? '<button class="btn mini sec" type="button" data-apagar>Apagar cadastro</button>' : ''}</div></details>` : ''}
  </article>`;
}

function mostrarCodigo(alvo, codigo, tipo) {
  const bonito = codigoBonito(codigo);
  alvo.innerHTML = `<p>Código do ${tipo === 'aparelho' ? 'aparelho' : 'responsável'}: <b class="codigo">${esc(bonito)}</b></p>
    <p class="nota">Vale uma vez, por 7 dias. Ele não aparece de novo: copie agora.</p>
    <button class="btn mini sec" type="button" data-copiar>📋 Copiar</button>`;
  alvo.querySelector('[data-copiar]').addEventListener('click', () => copiar(bonito, 'Código'));
}

async function agir(painel, botao) {
  const art = botao.closest('[data-id]');
  const { id } = art.dataset;
  const nome = art.querySelector('strong').textContent;
  if (botao.dataset.codigo) {
    mostrarCodigo(art.querySelector('.turma-codigo'), await gerarCodigo(id, botao.dataset.codigo), botao.dataset.codigo);
  } else if (botao.matches('[data-desligar]')) {
    if (!await perguntar({ titulo: `Desligar os aparelhos de ${nome}?`, texto: 'Para ligar de novo, será preciso um código novo.', sim: 'Desligar', nao: 'Cancelar' })) return;
    await desligarAparelhos(id);
    await telaTurma(painel);
  } else if (botao.matches('[data-apagar]')) {
    if (!await pedirSenha({ titulo: `Apagar o cadastro de ${nome}?`, texto: 'Apaga do banco tudo desta criança. Não dá para desfazer.', sim: 'Apagar' })) return;
    await apagarCrianca(id);
    toast('Cadastro apagado.');
    await telaTurma(painel);
  }
}

export async function telaTurma(painel) {
  const { controle } = acesso();
  painel.tela.innerHTML = `${TOPO}<p class="carregando">🦉 Carregando…</p>`;
  let criancas; let turmas;
  try { [criancas, turmas] = await Promise.all([listarCriancas(), listarTurmas()]); } catch (e) {
    if (e.tipo === 'sessao') { painel.fechar(mensagem(e)); return; }
    painel.tela.innerHTML = `${TOPO}<p class="erro-geral">${esc(mensagem(e))}</p><button class="btn grande" type="button" id="de-novo">Tentar de novo</button>`;
    painel.tela.querySelector('#de-novo').addEventListener('click', () => telaTurma(painel));
    return;
  }
  painel.tela.innerHTML = `${TOPO}
    <p class="cartao turma-aviso">⚠️ <b>Ainda em preparação:</b> as famílias só vão usar os códigos na próxima etapa. Por enquanto, cadastre apenas <b>nomes inventados</b>, para testar.</p>
    ${controle ? `<form class="cartao turma-form" id="nova">
      <label for="turma-nova">Turma</label><select id="turma-nova" required>${turmas.map((x) => `<option value="${esc(x.id)}">${esc(x.nome)} · ${esc(x.escolas?.nome || '')} · ${esc(x.ano)}</option>`).join('')}</select>
      <label for="nome">Primeiro nome da criança</label><input id="nome" required maxlength="30" autocomplete="off">
      <label for="apelido">Para diferenciar nomes iguais (opcional)</label><input id="apelido" maxlength="30" autocomplete="off">
      <button class="btn grande" type="submit">Cadastrar</button></form>` : ''}
    <h2 class="titulo-secao">Cadastradas (${criancas.length})</h2>
    <div id="turma">${criancas.map((c) => cartao(c, controle)).join('') || '<p class="nota">Nenhuma criança ainda.</p>'}</div>`;
  const falhou = (e) => { if (e.tipo === 'sessao') painel.fechar(mensagem(e)); else toast(esc(mensagem(e))); };
  const f = painel.tela.querySelector('#nova');
  f?.addEventListener('submit', async (ev) => {
    ev.preventDefault();
    if (!f.nome.value.trim()) return;
    f.querySelector('button').disabled = true;
    try { await cadastrar(f['turma-nova'].value, f.nome.value, f.apelido.value); await telaTurma(painel); } catch (e) { f.querySelector('button').disabled = false; falhou(e); }
  });
  painel.tela.querySelector('#turma').addEventListener('click', (ev) => {
    const b = ev.target.closest('button[data-codigo], button[data-desligar], button[data-apagar]');
    if (b) agir(painel, b).catch(falhou);
  });
}
