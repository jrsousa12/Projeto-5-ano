// Início do app: estado, rotas (#tela/parametro), voz, ajustes e medalhas.
import { aplicarTema } from './tema.js';
import { definirAcessorio } from './clau.js';
import { definirMascote, ligarNomeMascote } from './mascote-atual.js';
import { mascoteDe } from './motor/mascote.js';
import { acessorioEscolhido } from './motor/clau-visual.js';
import { carregar, salvar } from './estado.js';
import { iniciarConteudo, definirAjustes, definirCalendario, proximaProva } from './conteudo.js';
import { momentoClau, momentoLigado } from './motor/clau-momento.js';
import { telaInicio, telaBoasVindas } from './telas/inicio.js';
import { telaMateria } from './telas/materia.js';
import { telaAssunto } from './telas/assunto.js';
import { telaPratica } from './telas/pratica.js';
import { TREINOS } from './motor/sorteio.js';
import { telaPerfil } from './telas/perfil.js';
import { telaImprimir } from './telas/imprimir.js';
import { telaTarefas } from './telas/tarefas.js';
import { telaCalendario } from './telas/calendario.js';
import { telaSimulado } from './telas/simulado.js';
import { telaDiagnostico } from './telas/diagnostico.js';
import { telaTrilha } from './telas/trilha.js';
import { telaChefao } from './telas/chefao.js';
import { telaCartoes } from './telas/cartoes.js';
import { telaJogo } from './telas/jogo.js';
import { telaJogosGeral } from './telas/jogos-geral.js';
import { telaMemoria } from './telas/memoria.js';
import { telaCasa } from './telas/casa.js';
import { telaVespera, telaResumaoMateria } from './telas/vespera.js';
import { telaSujeito } from './telas/sujeito.js';
import { telaConjugador } from './telas/conjugador.js';
import { telaAlbum } from './telas/album.js';
import { telaColorir } from './telas/colorir.js';
import { telaPizza, telaLoja } from './telas/jogos-matematica.js';
import { telaClimas } from './telas/climas.js';
import { telaPistas } from './telas/pistas.js';
import { telaOrdem } from './telas/ordem.js';
import { telaLigar } from './telas/ligar.js';
import { telaMontePalavra } from './telas/monte-palavra.js';
import { telaClassifique } from './telas/classifique.js';
import { telaQuemE } from './telas/quem-e.js';
import { telaCiclo } from './telas/ciclo-vida.js';
import { telaPalavraEscondida } from './telas/palavra-escondida.js';
import { telaMercadinho } from './telas/mercadinho.js';
import { telaMedidas } from './telas/medidas.js';
import { telaPassoAPasso } from './telas/passo-a-passo.js';
import { telaDourado } from './telas/dourado.js';
import { telaReta } from './telas/reta.js';
import { telaLeiaGrafico } from './telas/leia-grafico.js';
import { telaPontuacao } from './telas/pontuacao.js';
import { telaEscrita } from './telas/escrita.js';
import { telaJornada } from './telas/jornada.js';
import { ajustesValidos, limparAjustes } from './motor/ajustes-professor.js';
import { receberCalendario } from './motor/calendario.js';
import { receberTarefa } from './motor/tarefas.js';
import { decodificar } from './util/link.js';
import { novasMedalhas } from './motor/medalhas.js';
import { hoje, diasEntre } from './util/datas.js';
import { toast } from './comum.js';
import { alternar, calar } from './voz.js';
import { ligarSons } from './sons.js';
import { registrarSW, avisarConexao } from './pwa.js';
import { iniciarFaixaInstalar } from './faixa-instalar.js';
import { ligarIcones, trocarBichoDosIcones } from './icones.js';
import { ligarAvisoErro } from './aviso-erro.js';

const ROTAS = {
  inicio: telaInicio,
  materia: telaMateria,
  assunto: telaAssunto,
  praticar: telaPratica,
  revisar: (app) => telaPratica(app, null),
  treino: (app, mid = 'matematica') => telaPratica(app, null, TREINOS[mid] ? mid : 'matematica'),
  relampago: (app, mid) => telaPratica(app, null, false, mid),
  simulado: telaSimulado,
  cartoes: telaCartoes,
  jogo: telaJogo,
  jogos: telaJogosGeral,
  memoria: telaMemoria,
  casa: telaCasa,
  vespera: telaVespera,
  resumao: telaResumaoMateria,
  simuladocurto: (app, mid) => telaSimulado(app, mid, true),
  diagnostico: telaDiagnostico,
  trilha: telaTrilha,
  chefao: telaChefao,
  sujeito: telaSujeito,
  conjugador: telaConjugador,
  album: telaAlbum,
  colorir: telaColorir,
  pizza: telaPizza,
  loja: telaLoja,
  climas: telaClimas,
  pistas: telaPistas,
  ordem: telaOrdem,
  ligar: telaLigar,
  montepalavra: telaMontePalavra,
  classifique: telaClassifique,
  quemeeste: telaQuemE,
  ciclo: telaCiclo,
  palavraescondida: telaPalavraEscondida,
  mercadinho: telaMercadinho,
  medidas: telaMedidas,
  passoapasso: telaPassoAPasso,
  dourado: telaDourado,
  reta: telaReta,
  grafico: telaLeiaGrafico,
  pontuacao: telaPontuacao,
  escrita: telaEscrita,
  jornada: telaJornada,
  perfil: telaPerfil,
  imprimir: telaImprimir,
  tarefas: telaTarefas,
  calendario: telaCalendario,
};

ligarAvisoErro();
ligarIcones();
ligarNomeMascote();

const app = {
  estado: carregar(),
  tela: document.getElementById('tela'),
  salvar() { salvar(this.estado); },
  aplicarAjustes() {
    document.documentElement.style.setProperty('--escala', this.estado.ajustes.letra);
    ligarSons(this.estado.ajustes.sons);
    aplicarTema(this.estado.ajustes.tema);
    this.vestirClau();
  },
  // Roupa do momento (noite, véspera, dia de prova) ou o acessório escolhido.
  vestirClau() {
    definirMascote(mascoteDe(this.estado));
    trocarBichoDosIcones();
    let dias = null;
    try { const p = proximaProva(hoje()); dias = p ? diasEntre(hoje(), p.data) : null; } catch { /* conteúdo ainda não carregou */ }
    this.momento = momentoLigado(this.estado) ? momentoClau(new Date().getHours(), dias) : null;
    definirAcessorio(this.momento?.acessorio || acessorioEscolhido(this.estado));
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
    // Tarefa do professor por link (#t=...): guarda e mostra a lista de tarefas.
    if (location.hash.startsWith('#t=')) {
      const t = receberTarefa(this.estado, decodificar(location.hash.slice(3)), hoje());
      if (t) { this.salvar(); toast('📌 Tarefa nova do professor!'); } else toast('Este link de tarefa não abriu. Peça outro ao professor.');
      history.replaceState(null, '', this.estado.nome ? '#tarefas' : '#inicio');
    }
    // Questões ajustadas pelo professor (#e=...): substituem os ajustes anteriores.
    if (location.hash.startsWith('#e=')) {
      const a = decodificar(location.hash.slice(3));
      if (ajustesValidos(a)) {
        this.estado.professor = limparAjustes(a);
        this.salvar();
        definirAjustes(this.estado.professor);
        toast('🛠️ O professor atualizou as questões!');
      } else toast('Este link do professor não abriu. Peça outro ao professor.');
      history.replaceState(null, '', '#inicio');
    }
    // Calendário do professor (#c=...): o mais novo substitui o anterior.
    if (location.hash.startsWith('#c=')) {
      const r = receberCalendario(this.estado, decodificar(location.hash.slice(3)));
      if (r === 'novo') { this.salvar(); definirCalendario(this.estado.calendario.atual); }
      toast({ novo: '📅 Calendário do professor atualizado!', antigo: 'Você já tem um calendário mais novo. 👍' }[r] || 'Este link de calendário não abriu. Peça outro ao professor.');
      history.replaceState(null, '', this.estado.nome ? '#calendario' : '#inicio');
    }
    const [nome, param] = (location.hash.slice(1) || 'inicio').split('/');
    document.body.dataset.rota = this.estado.nome ? nome : 'boasvindas'; // telas grandes: largura por tela
    if (!this.estado.nome) { telaBoasVindas(this); return; }
    this.vestirClau();
    const tela = ROTAS[nome] || telaInicio;
    if (nome === 'imprimir') document.body.classList.add('imprimindo');
    document.querySelectorAll('.menu a').forEach((a) => {
      const ativo = a.getAttribute('href') === `#${nome}`;
      a.classList.toggle('ativo', ativo);
      if (ativo) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current');
    });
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

(async () => {
  app.aplicarAjustes();
  definirAjustes(app.estado.professor);
  definirCalendario(app.estado.calendario?.atual);
  try {
    await iniciarConteudo();
  } catch {
    app.tela.innerHTML = '<p class="erro-geral">Não consegui abrir o conteúdo. Confira a internet e abra o app de novo.</p>';
    return;
  }
  // Trocar de tela só depois do conteúdo carregado (evita abrir tela sem as matérias).
  window.addEventListener('hashchange', () => { app.rotear(); window.scrollTo({ top: 0 }); });
  app.rotear();
  registrarSW();
  avisarConexao();
  iniciarFaixaInstalar();
})();
