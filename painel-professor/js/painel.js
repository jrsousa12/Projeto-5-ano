// Painel do professor: login (acesso.js), relatórios das alunas (#r=...), tarefas por link, exercícios para imprimir e edição de questões.
import { ler, gravar, guardarRelatorio, antigo } from './armazem.js';
import { acesso, reconferir, nuvem } from './acesso.js';
import { iniciarConteudo, definirAjustes, definirCalendario } from './conteudo.js';
import { telaEntrar, telaAntigo } from './telas/entrar.js';
import { telaLista } from './telas/lista.js';
import { telaAluna } from './telas/aluna.js';
import { telaTarefa } from './telas/tarefa.js';
import { telaCalendario } from './telas/calendario.js';
import { telaExercicios } from './telas/exercicios.js';
import { telaQuestoes } from './telas/questoes.js';
import { telaTurma } from './telas/turma.js';
import { telaControle } from './telas/controle.js';
import { telaEquipe } from './telas/equipe.js';
import { telaRegistro } from './telas/registro.js';
import { telaSenha } from './telas/senha.js';
import { decodificar } from '../../app-aluna/js/util/link.js';
import { relatorioValido } from '../../app-aluna/js/motor/relatorio.js';
import { toast } from '../../app-aluna/js/comum.js';
import { esc } from '../../app-aluna/js/util/html.js';
import { registrarSW } from '../../app-aluna/js/pwa.js';
import { iniciarFaixaInstalar } from '../../app-aluna/js/faixa-instalar.js';
import { ligarIcones } from '../../app-aluna/js/icones.js';

ligarIcones();

const ROTAS = { inicio: telaLista, aluna: telaAluna, tarefa: telaTarefa, calendario: telaCalendario, exercicios: telaExercicios, questoes: telaQuestoes, turma: telaTurma, senha: telaSenha };
const SO_CONTROLE = { controle: telaControle, equipe: telaEquipe, registro: telaRegistro };
const PENDENTE = 'clau-painel-relatorio';

const painel = {
  uid: null,
  dados: null,
  antigoVisto: false,
  tela: document.getElementById('tela'),
  gravar() { gravar(this.uid, this.dados); },
  // Cada conta tem os seus dados neste aparelho.
  abrirConta(uid) {
    if (this.uid === uid) return;
    this.uid = uid;
    this.dados = ler(uid);
    this.antigoVisto = false;
    this.usarDados();
  },
  usarDados() { definirAjustes(this.dados.ajustes); definirCalendario(this.dados.calendario); },
  fechar(aviso = '') { this.uid = null; this.dados = null; this.tela.onclick = null; telaEntrar(this, () => this.rotear(), aviso); },
  async rotear() {
    this.tela.onclick = null; // cada tela liga os seus próprios toques
    // Relatório chegando por link: guarda até a pessoa entrar.
    if (location.hash.startsWith('#r=')) {
      sessionStorage.setItem(PENDENTE, location.hash.slice(3));
      history.replaceState(null, '', '#inicio');
    }
    const quem = acesso();
    if (!quem) { this.fechar(); return; }
    this.abrirConta(quem.uid);
    if (!this.antigoVisto && antigo()) {
      telaAntigo(this, () => { this.antigoVisto = true; this.usarDados(); this.rotear(); });
      return;
    }
    // Senha provisória (criada pelo controle): troca antes de qualquer coisa.
    if (nuvem.senhaProvisoria()) { telaSenha(this); return; }
    reconferir().then((aviso) => { if (aviso) this.fechar(aviso); });
    const cod = sessionStorage.getItem(PENDENTE);
    if (cod) {
      sessionStorage.removeItem(PENDENTE);
      const r = decodificar(cod);
      if (relatorioValido(r)) {
        const k = guardarRelatorio(this.dados, r);
        this.gravar();
        toast(`📥 Relatório de <strong>${esc(r.n)}</strong> recebido!`);
        history.replaceState(null, '', `#aluna/${encodeURIComponent(k)}`);
      } else toast('Este link de relatório não abriu. Peça à aluna para enviar de novo.');
    }
    const [nome, param] = (location.hash.slice(1) || 'inicio').split('/');
    try {
      await (ROTAS[nome] || (quem.controle && SO_CONTROLE[nome]) || telaLista)(this, param && decodeURIComponent(param));
    } catch (erro) {
      console.error(erro);
      this.tela.innerHTML = '<p class="erro-geral">Ops! Algo deu errado. <a href="#inicio">Voltar ao início</a></p>';
    }
  },
};

window.addEventListener('hashchange', () => { painel.rotear(); window.scrollTo({ top: 0 }); });

(async () => {
  try {
    await iniciarConteudo();
  } catch {
    painel.tela.innerHTML = '<p class="erro-geral">Não consegui abrir o conteúdo. Confira a internet e abra de novo.</p>';
    return;
  }
  painel.rotear();
  registrarSW();
  iniciarFaixaInstalar({
    chave: 'clau-painel-instalar-dispensa',
    android: '<b>Instale o painel</b> como aplicativo: abre mais rápido, até sem internet!',
    ios: '<b>Instale o painel!</b> Toque em <b>Compartilhar</b> ⬆️ e depois em <b>"Adicionar à Tela de Início"</b>.',
    pronto: 'Painel instalado! Procure o “Painel” na tela inicial. 👨‍🏫',
  });
})();
