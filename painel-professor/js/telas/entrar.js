// Tela do PIN: criar (1º acesso, digitado 2 vezes) ou entrar. Depois de 5 erros, espera 30 segundos.
import { clauFala } from '../../../app-aluna/js/clau.js';
import { criarPin, conferirPin, pinValido } from '../pin.js';

let erros = 0;
let esperaAte = 0;

export function telaEntrar(painel, aoEntrar) {
  const novo = !painel.dados.pin;
  painel.tela.innerHTML = `<section class="entrar">
    ${clauFala(novo ? '<strong>Bem-vindo ao painel!</strong><br>Crie um PIN de 4 a 8 números. Ele fica guardado só neste aparelho.'
    : '<strong>Painel do professor</strong><br>Digite o seu PIN.', 'feliz', 96)}
    <form class="form-pin">
      <label>PIN <input id="pin" type="password" inputmode="numeric" autocomplete="${novo ? 'new-password' : 'current-password'}" maxlength="8" required></label>
      ${novo ? '<label>Repita o PIN <input id="pin2" type="password" inputmode="numeric" autocomplete="new-password" maxlength="8" required></label>' : ''}
      <p class="aviso" role="alert"></p>
      <button class="btn grande" type="submit">${novo ? 'Criar PIN e entrar' : 'Entrar'}</button>
    </form>
    ${novo ? '' : `<details class="sobre"><summary>Esqueci o PIN</summary>
      <p>O PIN não pode ser recuperado. Você pode apagar o painel deste aparelho (relatórios e tarefas guardados aqui) e criar um PIN novo.
      As alunas não perdem nada: basta elas enviarem o relatório de novo.</p>
      <button class="btn sec" type="button" id="apagar">🗑️ Apagar o painel deste aparelho</button></details>`}
    <p class="nota"><a href="../">← Voltar à entrada</a></p></section>`;

  const t = painel.tela;
  const aviso = (msg) => { t.querySelector('.aviso').textContent = msg; };
  t.querySelector('#pin').focus();
  t.querySelector('form').addEventListener('submit', async (ev) => {
    ev.preventDefault();
    const pin = t.querySelector('#pin').value.trim();
    if (novo) {
      if (!pinValido(pin)) return aviso('Use de 4 a 8 números.');
      if (pin !== t.querySelector('#pin2').value.trim()) return aviso('Os dois PINs estão diferentes.');
      await criarPin(painel.dados, pin);
      painel.gravar();
      return aoEntrar();
    }
    if (Date.now() < esperaAte) return aviso('Muitas tentativas. Espere 30 segundos.');
    if (await conferirPin(painel.dados, pin)) { erros = 0; return aoEntrar(); }
    erros++;
    if (erros >= 5) { erros = 0; esperaAte = Date.now() + 30000; }
    aviso('PIN errado. Tente de novo.');
    t.querySelector('#pin').value = '';
  });
  t.querySelector('#apagar')?.addEventListener('click', () => {
    if (!confirm('Apagar todos os relatórios e tarefas guardados neste aparelho?')) return;
    painel.dados = { pin: null, alunas: {}, tarefas: [] };
    painel.gravar();
    telaEntrar(painel, aoEntrar);
  });
}
