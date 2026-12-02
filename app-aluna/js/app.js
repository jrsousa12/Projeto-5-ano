// Início do app: estado, rotas (#tela/parametro), voz, ajustes e medalhas.
import { carregar, salvar } from './estado.js';
import { iniciarConteudo } from './conteudo.js';
import { telaInicio, telaBoasVindas } from './telas/inicio.js';
import { telaMateria } from './telas/materia.js';
import { telaAssunto } from './telas/assunto.js';
import { telaPratica } from './telas/pratica.js';
import { telaPerfil } from './telas/perfil.js';
import { telaImprimir } from './telas/imprimir.js';
import { novasMedalhas } from './motor/medalhas.js';
import { hoje } from './util/datas.js';
import { toast } from './comum.js';
import { alternar, calar } from './voz.js';
import { ligarSons } from './sons.js';
import { registrarSW } from './pwa.js';
import { iniciarFaixaInstalar } from './faixa-instalar.js';

const ROTAS = {
  inicio: telaInicio,
  materia: telaMateria,
  assunto: telaAssunto,
  praticar: telaPratica,
  revisar: (app) => telaPratica(app, null),
  perfil: telaPerfil,
  imprimir: telaImprimir,
};

const app = {
  estado: carregar(),
  tela: document.getElementById('tela'),
  salvar() { salvar(this.estado); },
  aplicarAjustes() {
    document.documentElement.style.setProperty('--escala', this.estado.ajustes.letra);
    ligarSons(this.estado.ajustes.sons);
  },
  // Grava medalhas novas; com avisar=true mostra um aviso para cada uma.
  conferirMedalhas(avisar = true) {
    const novas = novasMedalhas(this.estado, hoje());
    if (novas.length) this.salvar();
    if (avisar) novas.forEach((m) => toast(`${m.icone} Medalha nova: <strong>${m.nome}</strong>!`));
    return novas;
  },
  async rotear() {
    calar();
    document.body.classList.remove('imprimindo');
    const [nome, param] = (location.hash.slice(1) || 'inicio').split('/');
    if (!this.estado.nome) { telaBoasVindas(this); return; }
    const tela = ROTAS[nome] || telaInicio;
    if (nome === 'imprimir') document.body.classList.add('imprimindo');
    document.querySelectorAll('.menu a').forEach((a) => a.classList.toggle('ativo', a.getAttribute('href') === `#${nome}`));
    try {
      await tela(this, param);
    } catch (erro) {
      console.error(erro);
      this.tela.innerHTML = '<p class="erro-geral">Ops! Algo deu errado. Volte ao início e tente de novo.</p>';
    }
  },
};

// Botões 🔊 de qualquer tela (delegação): ouvir, pausar e continuar.
document.addEventListener('click', (ev) => {
  const b = ev.target.closest('[data-ouvir]');
  if (b) alternar(b);
});

window.addEventListener('hashchange', () => { app.rotear(); window.scrollTo({ top: 0 }); });

(async () => {
  app.aplicarAjustes();
  try {
    await iniciarConteudo();
  } catch {
    app.tela.innerHTML = '<p class="erro-geral">Não consegui abrir o conteúdo. Confira a internet e abra o app de novo.</p>';
    return;
  }
  app.rotear();
  registrarSW();
  iniciarFaixaInstalar();
})();
