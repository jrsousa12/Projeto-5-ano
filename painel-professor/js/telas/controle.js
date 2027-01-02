// Painel de controle (#controle): redes → escolas → turmas. Só o dono do projeto.
import { esc } from '../../../app-aluna/js/util/html.js';
import { toast } from '../../../app-aluna/js/comum.js';
import { abrirCaixa } from '../caixa.js';
import { pedirSenha } from '../pedir-senha.js';
import { ACIMA, lerEstrutura, criarLugar, mudarLugar, apagarLugar, explicar } from '../controle-dados.js';
import { carregar } from '../carregar.js';

const TOPO = '<header class="topo"><a class="voltar" href="#inicio" aria-label="Voltar">←</a><h1>🏫 Painel de controle</h1></header>';
const NOME = { redes: 'rede', escolas: 'escola', turmas: 'turma' };
const botao = (acao, tabela, id, texto, rotulo) => `<button class="btn mini sec" type="button" data-${acao}="${tabela}" data-id="${esc(id)}" aria-label="${esc(rotulo)}">${texto}</button>`;
const acoes = (tabela, x) => `<span class="lugar-acoes">${botao('mudar', tabela, x.id, '✏️', `Mudar ${x.nome}`)}${botao('apagar', tabela, x.id, '🗑️', `Apagar ${x.nome}`)}</span>`;

function desenhar({ redes, escolas, turmas }) {
  const turma = (t) => `<li><span>${esc(t.nome)} · ${esc(t.ano)} <small>(${t.criancas.length} criança(s))</small></span>${acoes('turmas', t)}</li>`;
  const escola = (e) => `<section class="lugar-escola"><h3>${esc(e.nome)} ${acoes('escolas', e)}</h3>
    <ul class="lugar-turmas">${turmas.filter((t) => t.escola_id === e.id).map(turma).join('') || '<li class="nota">Nenhuma turma.</li>'}</ul>
    ${botao('nova', 'turmas', e.id, '➕ Turma', `Nova turma em ${e.nome}`)}</section>`;
  return redes.map((r) => `<article class="cartao lugar-rede"><h2>${esc(r.nome)} ${acoes('redes', r)}</h2>
    ${escolas.filter((e) => e.rede_id === r.id).map(escola).join('') || '<p class="nota">Nenhuma escola.</p>'}
    ${botao('nova', 'escolas', r.id, '➕ Escola', `Nova escola em ${r.nome}`)}</article>`).join('') || '<p class="nota">Nenhuma rede ainda. Comece criando uma.</p>';
}

const camposDe = (tabela, x = {}) => [{ id: 'nome', rotulo: `Nome da ${NOME[tabela]}`, valor: x.nome, max: tabela === 'turmas' ? 40 : 80 },
  ...(tabela === 'turmas' ? [{ id: 'ano', rotulo: 'Ano letivo', tipo: 'number', valor: x.ano || new Date().getFullYear() }] : [])];

export async function telaControle(painel) {
  const est = await carregar(painel, TOPO, lerEstrutura, () => telaControle(painel));
  if (!est) return;
  painel.tela.innerHTML = `${TOPO}
    <div class="atalhos"><a class="btn grande" href="#equipe">👥 Equipe e acessos</a>
      <a class="btn grande sec" href="#turma">👨‍👩‍👧 Crianças e códigos</a>
      <a class="btn grande sec" href="#registro">📜 Quem fez o quê</a></div>
    <h2 class="titulo-secao">Redes, escolas e turmas</h2>
    <div id="lugares">${desenhar(est)}</div>
    ${botao('nova', 'redes', '', '➕ Rede', 'Nova rede')}
    <p class="nota">Rede é o cliente: a Semed de uma cidade ou uma escola particular. Uma rede nunca vê a outra.</p>`;

  painel.tela.onclick = async (ev) => {
    const b = ev.target.closest('button[data-nova], button[data-mudar], button[data-apagar]');
    if (!b) return;
    const { id } = b.dataset;
    const tabela = b.dataset.nova || b.dataset.mudar || b.dataset.apagar;
    const x = est[tabela].find((y) => y.id === id);
    let feito;
    if (b.dataset.nova) {
      feito = await abrirCaixa({ titulo: `Nova ${NOME[tabela]}`, campos: camposDe(tabela), sim: 'Criar', mensagem: explicar,
        aoEnviar: async (v) => { await criarLugar(tabela, { ...v, ...(ACIMA[tabela] ? { [ACIMA[tabela]]: id } : {}) }); } });
    } else if (b.dataset.mudar) {
      feito = await abrirCaixa({ titulo: `Mudar ${NOME[tabela]}`, campos: camposDe(tabela, x), sim: 'Salvar', mensagem: explicar,
        aoEnviar: async (v) => { await mudarLugar(tabela, id, v); } });
    } else {
      feito = await pedirSenha({ titulo: `Apagar ${x.nome}?`, texto: 'Só dá para apagar se estiver vazia. Os acessos ligados a ela também saem.', sim: 'Apagar', explicar,
        aoConfirmar: async () => { await apagarLugar(tabela, id); } });
    }
    if (feito) { toast('Pronto!'); await telaControle(painel); }
  };
}
