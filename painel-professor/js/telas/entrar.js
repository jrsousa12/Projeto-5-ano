// Entrada do painel (e-mail e senha) e, uma única vez, a passagem dos dados do tempo do PIN para a conta.
import { clauFala } from '../../../app-aluna/js/clau.js';
import { esc } from '../../../app-aluna/js/util/html.js';
import { perguntar } from '../../../app-aluna/js/dialogo.js';
import { entrar, mensagem } from '../acesso.js';
import { conferirPin } from '../pin.js';
import { antigo, trazerAntigo, apagarAntigo } from '../armazem.js';

export function telaEntrar(painel, aoEntrar, aviso = '') {
  const t = painel.tela;
  t.innerHTML = `<section class="entrar">
    ${clauFala('<strong>Painel do professor</strong><br>Entre com o seu e-mail e a sua senha.', 'feliz', 96)}
    <form class="form-pin" id="login">
      <label>E-mail <input id="email" type="email" autocomplete="username" required></label>
      <label>Senha <input id="senha" type="password" autocomplete="current-password" required></label>
      <p class="aviso" role="alert">${esc(aviso)}</p>
      <button class="btn grande" type="submit">Entrar</button>
    </form>
    <details class="sobre"><summary>Esqueci a senha ou não tenho conta</summary>
      <p>Fale com o responsável pelo projeto: só essa pessoa cria contas e troca senhas.</p></details>
    <p class="nota">A primeira entrada precisa de internet. Depois, este aparelho lembra o seu login até você tocar em Sair. Em computador de uso comum, toque em Sair ao terminar.</p>
    <p class="nota"><a href="../">← Voltar à entrada</a></p></section>`;
  const f = t.querySelector('#login');
  f.email.focus();
  f.addEventListener('submit', async (ev) => {
    ev.preventDefault();
    const botao = f.querySelector('button');
    botao.disabled = true;
    f.querySelector('.aviso').textContent = '';
    try { await entrar(f.email.value.trim(), f.senha.value); } catch (e) {
      f.querySelector('.aviso').textContent = mensagem(e);
      f.senha.value = '';
      botao.disabled = false;
      return;
    }
    aoEntrar();
  });
}

let erros = 0;
let esperaAte = 0;

// Relatórios guardados antes do login: só quem sabe o PIN antigo leva para a própria conta.
export function telaAntigo(painel, aoTerminar) {
  const t = painel.tela;
  t.innerHTML = `<section class="entrar">
    ${clauFala('<strong>Achei relatórios guardados neste aparelho!</strong><br>Digite o PIN antigo pela última vez para trazê-los para a sua conta.', 'feliz', 96)}
    <form class="form-pin"><label>PIN antigo <input id="pin" type="password" inputmode="numeric" autocomplete="off" maxlength="8" required></label>
      <p class="aviso" role="alert"></p>
      <button class="btn grande" type="submit">Trazer para a minha conta</button>
      <button class="btn sec" type="button" id="depois">Agora não</button></form>
    <details class="sobre"><summary>Não lembro o PIN</summary>
      <p>Sem o PIN não dá para trazer. Você pode apagar esses dados antigos; as crianças não perdem nada e podem enviar o relatório de novo.</p>
      <button class="btn sec" type="button" id="apagar">🗑️ Apagar os dados antigos</button></details></section>`;
  const aviso = (msg) => { t.querySelector('.aviso').textContent = msg; };
  t.querySelector('form').addEventListener('submit', async (ev) => {
    ev.preventDefault();
    if (Date.now() < esperaAte) { aviso('Muitas tentativas. Espere 30 segundos.'); return; }
    const campo = t.querySelector('#pin');
    if (await conferirPin(antigo(), campo.value.trim())) { painel.dados = trazerAntigo(painel.dados); painel.gravar(); apagarAntigo(); aoTerminar(); return; }
    erros++;
    if (erros >= 5) { erros = 0; esperaAte = Date.now() + 30000; }
    aviso('PIN errado. Tente de novo.');
    campo.value = '';
  });
  t.querySelector('#depois').addEventListener('click', aoTerminar);
  t.querySelector('#apagar').addEventListener('click', async () => {
    if (!await perguntar({ titulo: 'Apagar os dados antigos?', texto: 'Apaga os relatórios e tarefas guardados neste aparelho antes do login. Não dá para desfazer.', sim: 'Apagar', nao: 'Cancelar' })) return;
    apagarAntigo();
    aoTerminar();
  });
}
