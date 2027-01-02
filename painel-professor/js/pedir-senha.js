// Pede a senha de novo antes de uma ação séria (ex.: apagar um cadastro). Promessa: true = confirmou, false = desistiu.
import { esc } from '../../app-aluna/js/util/html.js';
import { nuvem, mensagem } from './acesso.js';

export function pedirSenha({ titulo, texto, sim }) {
  return new Promise((resolve) => {
    const d = document.createElement('dialog');
    d.className = 'dialogo';
    d.setAttribute('aria-labelledby', 'ps-t');
    d.innerHTML = `<form class="turma-form"><h2 id="ps-t">${esc(titulo)}</h2><p>${esc(texto)}</p>
      <label for="ps-senha">Sua senha</label><input id="ps-senha" type="password" autocomplete="current-password" required>
      <p class="aviso" role="alert"></p>
      <div class="dialogo-acoes"><button class="btn sec" type="button" data-nao>Cancelar</button><button class="btn" type="submit">${esc(sim)}</button></div></form>`;
    const fechar = (r) => { d.remove(); resolve(r); };
    d.addEventListener('cancel', () => fechar(false));
    d.querySelector('[data-nao]').addEventListener('click', () => fechar(false));
    d.querySelector('form').addEventListener('submit', async (ev) => {
      ev.preventDefault();
      const campo = d.querySelector('input');
      try { await nuvem.confirmarSenha(campo.value); fechar(true); } catch (e) {
        d.querySelector('.aviso').textContent = e.tipo === 'entrada' ? 'Senha errada. Tente de novo.' : mensagem(e);
        campo.value = '';
      }
    });
    document.body.append(d);
    d.showModal();
  });
}
