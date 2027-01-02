// Trocar a própria senha (#senha). Com senha provisória, o painel abre aqui e só segue depois da troca.
import { clauFala } from '../../../app-aluna/js/clau.js';
import { toast } from '../../../app-aluna/js/comum.js';
import { nuvem, trocarSenha, sair } from '../acesso.js';
import { explicar } from '../controle-dados.js';

export function telaSenha(painel) {
  const primeira = nuvem.senhaProvisoria();
  painel.tela.innerHTML = `<section class="entrar">
    ${clauFala(primeira ? '<strong>Boas-vindas!</strong><br>Crie a sua própria senha para começar.' : '<strong>Trocar a minha senha</strong><br>Você vai sair dos outros aparelhos.', 'feliz', 96)}
    <form class="form-pin" id="troca">
      <label>${primeira ? 'Senha provisória' : 'Senha atual'} <input id="atual" type="password" autocomplete="current-password" required></label>
      <label>Senha nova (8 letras ou mais) <input id="nova" type="password" autocomplete="new-password" minlength="8" maxlength="72" required></label>
      <label>Repita a senha nova <input id="nova2" type="password" autocomplete="new-password" maxlength="72" required></label>
      <p class="aviso" role="alert"></p>
      <button class="btn grande" type="submit">Salvar a senha</button></form>
    <p class="nota">${primeira ? '<button class="btn mini sec" type="button" id="sair">🔒 Sair</button>' : '<a href="#inicio">← Voltar</a>'}</p></section>`;
  const f = painel.tela.querySelector('#troca');
  const aviso = (t) => { f.querySelector('.aviso').textContent = t; };
  painel.tela.querySelector('#sair')?.addEventListener('click', () => { sair(); painel.rotear(); });
  f.addEventListener('submit', async (ev) => {
    ev.preventDefault();
    if (f.nova.value !== f.nova2.value) { aviso('As duas senhas novas estão diferentes.'); return; }
    if (f.nova.value === f.atual.value) { aviso('A senha nova precisa ser diferente da atual.'); return; }
    const botao = f.querySelector('[type="submit"]');
    botao.disabled = true;
    try { await trocarSenha(f.atual.value, f.nova.value); } catch (e) {
      aviso(e.tipo === 'entrada' ? 'A senha atual não confere.' : explicar(e));
      botao.disabled = false;
      return;
    }
    toast('Senha trocada!');
    if (location.hash === '#senha') location.hash = '#inicio'; else painel.rotear();
  });
}
