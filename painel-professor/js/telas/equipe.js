// Equipe e acessos (#equipe): criar contas, dar e retirar acessos, nova senha, apagar conta. Só o dono do projeto.
import { esc } from '../../../app-aluna/js/util/html.js';
import { toast } from '../../../app-aluna/js/comum.js';
import { pedirSenha } from '../pedir-senha.js';
import { copiar } from '../link-pronto.js';
import { carregar } from '../carregar.js';
import { PAPEIS, lerEstrutura, lerEquipe, alvos, nomeDoAlvo, darAcesso, retirarAcesso, criarConta, novaSenha, apagarConta, explicar } from '../controle-dados.js';

const TOPO = '<header class="topo"><a class="voltar" href="#controle" aria-label="Voltar">←</a><h1>👥 Equipe e acessos</h1></header>';

function cartao(c, est) {
  const acessos = c.acessos.map((a) => `<li><span>${esc(PAPEIS[a.papel])}: <b>${esc(nomeDoAlvo(a, est))}</b></span>
    <button class="btn mini sec" type="button" data-retirar="${esc(a.id)}">Retirar</button></li>`).join('');
  const situacao = c.provisoria ? '🔑 ainda com a senha provisória' : c.entrou ? '✅ já entrou' : '⏳ nunca entrou';
  return `<article class="cartao" data-conta="${esc(c.id)}"><strong>${esc(c.nome || c.email)}</strong>${c.nome ? `<br><small class="conta-email">${esc(c.email)}</small>` : ''}
    <p class="nota">${c.controle ? '🏫 Controle geral do projeto' : situacao}</p>
    <ul class="lugar-turmas">${acessos || (c.controle ? '' : '<li class="nota">Sem nenhum acesso.</li>')}</ul>
    <div class="acoes-linha"><button class="btn mini" type="button" data-dar>➕ Acesso</button>
      ${c.acessos.length && !c.controle ? '<button class="btn mini sec" type="button" data-senha>🔑 Nova senha</button>' : ''}
      ${!c.acessos.length && !c.controle ? '<button class="btn mini sec" type="button" data-apagar>🗑️ Apagar conta</button>' : ''}</div></article>`;
}

// A senha provisória aparece uma vez só, numa mensagem pronta para mandar à pessoa.
function mostrarSenha(alvo, email, senha) {
  const texto = `Oi! Seu acesso ao painel do Bora Estudar! está pronto.\nEndereço: ${location.origin}${location.pathname}\nE-mail: ${email}\nSenha provisória: ${senha}\nNa primeira entrada, o painel pede para você criar a sua própria senha.`;
  alvo.innerHTML = `<div class="cartao turma-aviso"><p><b>Mande esta mensagem para a pessoa.</b> A senha não aparece de novo.</p>
    <pre class="senha-pronta">${esc(texto)}</pre><button class="btn" type="button">📋 Copiar a mensagem</button></div>`;
  alvo.querySelector('button').addEventListener('click', () => copiar(texto, 'Texto'));
  alvo.scrollIntoView({ block: 'center' });
}

export async function telaEquipe(painel, pronta = null) {
  const dados = await carregar(painel, TOPO, () => Promise.all([lerEstrutura(), lerEquipe()]), () => telaEquipe(painel));
  if (!dados) return;
  const [est, contas] = dados;
  // Um seletor só, com papel e lugar juntos: "Professor(a) da turma: 5º A · Escola".
  const opcoes = Object.keys(PAPEIS).flatMap((p) => alvos(p, est).map(([id, t]) => [`${p}|${id}`, `${PAPEIS[p]}: ${t}`]));
  const campoAcesso = { id: 'acesso', rotulo: 'O que a pessoa vai acompanhar', opcoes };
  painel.tela.innerHTML = `${TOPO}<div id="senha-nova" aria-live="polite"></div>
    ${opcoes.length ? '<button class="btn grande" type="button" id="nova-pessoa">➕ Nova pessoa</button>' : '<p class="cartao">Antes de criar contas, cadastre uma rede, uma escola e uma turma no <a href="#controle">painel de controle</a>.</p>'}
    <p class="nota">O painel do professor já funciona. Os painéis da coordenação da escola e da Semed ainda estão em construção: essas contas podem ser criadas, mas ainda não entram.</p>
    <h2 class="titulo-secao">Pessoas (${contas.length})</h2>${contas.map((c) => cartao(c, est)).join('')}`;
  if (pronta?.senha) mostrarSenha(painel.tela.querySelector('#senha-nova'), pronta.email, pronta.senha);

  const ligar = async (id, v) => { const [papel, alvo] = v.acesso.split('|'); await darAcesso(id, papel, alvo); };
  async function agir(b) {
    if (b.id === 'nova-pessoa') {
      return pedirSenha({ titulo: 'Nova pessoa', sim: 'Criar conta', explicar,
        campos: [{ id: 'nome', rotulo: 'Nome', max: 40 }, { id: 'email', rotulo: 'E-mail', tipo: 'email', max: 120 }, campoAcesso],
        aoConfirmar: async (v) => {
          const r = await criarConta(v.nome, v.email);
          await ligar(r.id, v);
          return { email: v.email, senha: r.senha };
        } });
    }
    const c = contas.find((x) => x.id === b.closest('[data-conta]').dataset.conta);
    const nome = c.nome || c.email;
    if (b.matches('[data-dar]')) return pedirSenha({ titulo: `Novo acesso para ${nome}`, sim: 'Dar acesso', campos: [campoAcesso], explicar, aoConfirmar: (v) => ligar(c.id, v) });
    if (b.dataset.retirar) return pedirSenha({ titulo: `Retirar este acesso de ${nome}?`, texto: 'A pessoa deixa de ver esses dados na hora.', sim: 'Retirar', explicar, aoConfirmar: () => retirarAcesso(b.dataset.retirar) });
    if (b.matches('[data-senha]')) return pedirSenha({ titulo: `Nova senha para ${nome}?`, texto: 'A senha atual para de funcionar e a pessoa sai de todos os aparelhos.', sim: 'Criar senha', explicar, aoConfirmar: async () => ({ email: c.email, senha: (await novaSenha(c.id)).senha }) });
    return pedirSenha({ titulo: `Apagar a conta de ${nome}?`, texto: 'Não dá para desfazer.', sim: 'Apagar', explicar, aoConfirmar: () => apagarConta(c.id) });
  }
  painel.tela.onclick = async (ev) => {
    const b = ev.target.closest('#nova-pessoa, [data-dar], [data-retirar], [data-senha], [data-apagar]');
    if (!b) return;
    const feito = await agir(b);
    if (!feito) return;
    toast(b.id === 'nova-pessoa' && !feito.senha ? 'Essa pessoa já tinha conta: só ganhou o acesso.' : 'Pronto!');
    await telaEquipe(painel, feito);
  };
}
