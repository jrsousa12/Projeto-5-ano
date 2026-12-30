// Service worker do painel do professor: "rede primeiro", com cópia para usar sem internet.
// Guarda os arquivos do painel e os do app da aluna que ele reaproveita (js, css, ícones, conteúdo).
// ARQUIVOS e VERSAO são gerados por ferramentas/offline.js (não editar à mão).
const VERSAO = 'clau-painel-a6bbdc42aa';
const ARQUIVOS = [
  './', '../app-aluna/conteudo/atividades.json', '../app-aluna/conteudo/ciencias/ci-animais-grupos.json', '../app-aluna/conteudo/ciencias/ci-cadeia-alimentar.json',
  '../app-aluna/conteudo/ciencias/ci-invertebrados.json', '../app-aluna/conteudo/ciencias/ci-vertebrados.json', '../app-aluna/conteudo/educacao-fisica/ef-campo-taco.json', '../app-aluna/conteudo/geografia/ge-climas-brasil.json',
  '../app-aluna/conteudo/habilidades.json', '../app-aluna/conteudo/historia/hi-constituicao.json', '../app-aluna/conteudo/indice.json', '../app-aluna/conteudo/matematica/ma-comparar-fracoes.json',
  '../app-aluna/conteudo/matematica/ma-medidas.json', '../app-aluna/conteudo/matematica/ma-operacoes-fracoes.json', '../app-aluna/conteudo/matematica/ma-porcentagem.json', '../app-aluna/conteudo/matematica/ma-quatro-operacoes.json',
  '../app-aluna/conteudo/matematica/ma-saeb-d1-mapas.json', '../app-aluna/conteudo/matematica/ma-saeb-d2-solidos.json', '../app-aluna/conteudo/matematica/ma-saeb-d3-poligonos.json', '../app-aluna/conteudo/matematica/ma-saeb-d5-ampliar.json',
  '../app-aluna/conteudo/materias.json', '../app-aluna/conteudo/portugues/lp-adjetivos-patrios.json', '../app-aluna/conteudo/portugues/lp-am-ao.json', '../app-aluna/conteudo/portugues/lp-locucao-adjetiva.json',
  '../app-aluna/conteudo/portugues/lp-pronomes-obliquos.json', '../app-aluna/conteudo/portugues/lp-pronomes-retos.json', '../app-aluna/conteudo/portugues/lp-pronomes-tratamento.json', '../app-aluna/conteudo/portugues/lp-saeb-d1-localizar.json',
  '../app-aluna/conteudo/portugues/lp-saeb-d11-fato-opiniao.json', '../app-aluna/conteudo/portugues/lp-saeb-d12-conectivos.json', '../app-aluna/conteudo/portugues/lp-saeb-d13-humor.json', '../app-aluna/conteudo/portugues/lp-saeb-d14-pontuacao.json',
  '../app-aluna/conteudo/portugues/lp-saeb-d15-comparar.json', '../app-aluna/conteudo/portugues/lp-saeb-d3-sentido.json', '../app-aluna/conteudo/portugues/lp-saeb-d4-implicita.json', '../app-aluna/conteudo/portugues/lp-saeb-d5-imagem.json',
  '../app-aluna/conteudo/portugues/lp-saeb-d6-tema.json', '../app-aluna/conteudo/portugues/lp-saeb-d7-enredo.json', '../app-aluna/conteudo/portugues/lp-saeb-d8-causa.json', '../app-aluna/conteudo/portugues/lp-saeb-d9-finalidade.json',
  '../app-aluna/conteudo/portugues/lp-silaba-tonica.json', '../app-aluna/conteudo/portugues/lp-sujeito-predicado.json', '../app-aluna/conteudo/portugues/lp-verbo-por.json', '../app-aluna/conteudo/portugues/lp-verbos-1conj.json',
  '../app-aluna/conteudo/portugues/lp-verbos-2conj.json', '../app-aluna/conteudo/portugues/lp-verbos-3conj.json', '../app-aluna/conteudo/portugues/lp-verbos-auxiliares.json', '../app-aluna/conteudo/portugues/lp-verbos.json',
  '../app-aluna/css/base.css', '../app-aluna/css/calendario.css', '../app-aluna/css/chefao.css', '../app-aluna/css/ciclo.css',
  '../app-aluna/css/extras.css', '../app-aluna/css/figuras.css', '../app-aluna/css/ilustracoes.css', '../app-aluna/css/imprimir.css',
  '../app-aluna/css/jogos.css', '../app-aluna/css/medidas-balanca.css', '../app-aluna/css/medidas.css', '../app-aluna/css/passo-a-passo.css',
  '../app-aluna/css/questao.css', '../app-aluna/css/telas-grandes.css', '../app-aluna/css/telas.css', '../app-aluna/css/tema-escuro.css',
  '../app-aluna/css/tema.css', '../app-aluna/css/trilha.css', '../app-aluna/icons/clau.svg', '../app-aluna/icons/icone-192.png',
  '../app-aluna/icons/icone-512.png', '../app-aluna/icons/icone-maskable-512.png', '../app-aluna/img/ciencias/abelha.webp', '../app-aluna/img/ciencias/aguia.webp',
  '../app-aluna/img/ciencias/aranha.webp', '../app-aluna/img/ciencias/baleia.webp', '../app-aluna/img/ciencias/borboleta.webp', '../app-aluna/img/ciencias/cachorro.webp',
  '../app-aluna/img/ciencias/camarao.webp', '../app-aluna/img/ciencias/caracol.webp', '../app-aluna/img/ciencias/caranguejo.webp', '../app-aluna/img/ciencias/cavalo.webp',
  '../app-aluna/img/ciencias/coruja.webp', '../app-aluna/img/ciencias/escorpiao.webp', '../app-aluna/img/ciencias/formiga.webp', '../app-aluna/img/ciencias/gato.webp',
  '../app-aluna/img/ciencias/golfinho.webp', '../app-aluna/img/ciencias/grupo-anelideo.webp', '../app-aluna/img/ciencias/grupo-artropode.webp', '../app-aluna/img/ciencias/grupo-equinodermo.webp',
  '../app-aluna/img/ciencias/grupo-molusco.webp', '../app-aluna/img/ciencias/grupo-nematodeo.webp', '../app-aluna/img/ciencias/jacare.webp', '../app-aluna/img/ciencias/lagarta.webp',
  '../app-aluna/img/ciencias/lagarto.webp', '../app-aluna/img/ciencias/lula.webp', '../app-aluna/img/ciencias/macaco.webp', '../app-aluna/img/ciencias/morcego.webp',
  '../app-aluna/img/ciencias/onca.webp', '../app-aluna/img/ciencias/ostra.webp', '../app-aluna/img/ciencias/papagaio.webp', '../app-aluna/img/ciencias/passarinho.webp',
  '../app-aluna/img/ciencias/pato.webp', '../app-aluna/img/ciencias/peixe-tropical.webp', '../app-aluna/img/ciencias/pinguim.webp', '../app-aluna/img/ciencias/polvo.webp',
  '../app-aluna/img/ciencias/preguica.webp', '../app-aluna/img/ciencias/sapo-cururu.webp', '../app-aluna/img/ciencias/sapo.webp', '../app-aluna/img/ciencias/sardinha.webp',
  '../app-aluna/img/ciencias/serpente.webp', '../app-aluna/img/ciencias/tartaruga.webp', '../app-aluna/img/ciencias/tubarao.webp', '../app-aluna/img/colorir/borboleta.svg',
  '../app-aluna/img/colorir/peixe.svg', '../app-aluna/img/colorir/sapo.svg', '../app-aluna/img/colorir/tartaruga.svg', '../app-aluna/js/app.js',
  '../app-aluna/js/arrastar.js', '../app-aluna/js/backup-botoes.js', '../app-aluna/js/clau-pecas.js', '../app-aluna/js/clau.js',
  '../app-aluna/js/colorir-desenhos.js', '../app-aluna/js/comum.js', '../app-aluna/js/conteudo.js', '../app-aluna/js/dialogo.js',
  '../app-aluna/js/enviar-relatorio.js', '../app-aluna/js/estado.js', '../app-aluna/js/extras-materia.js', '../app-aluna/js/faixa-instalar.js',
  '../app-aluna/js/figuras/cartaz.js', '../app-aluna/js/figuras/comum.js', '../app-aluna/js/figuras/fichas-formas.js', '../app-aluna/js/figuras/formas.js',
  '../app-aluna/js/figuras/grafico.js', '../app-aluna/js/figuras/index.js', '../app-aluna/js/figuras/malha.js', '../app-aluna/js/figuras/mapa.js',
  '../app-aluna/js/figuras/quadrinhos.js', '../app-aluna/js/figuras/reta.js', '../app-aluna/js/figuras/tabela.js', '../app-aluna/js/grupos.js',
  '../app-aluna/js/ilustracoes/ciencias.js', '../app-aluna/js/ilustracoes/desenhos.js', '../app-aluna/js/ilustracoes/index.js', '../app-aluna/js/ilustracoes/kit.js',
  '../app-aluna/js/jogos-lista.js', '../app-aluna/js/missao-cartao.js', '../app-aluna/js/motor/ajustes-professor.js', '../app-aluna/js/motor/backup.js',
  '../app-aluna/js/motor/calendario.js', '../app-aluna/js/motor/cartoes.js', '../app-aluna/js/motor/casa.js', '../app-aluna/js/motor/chefao.js',
  '../app-aluna/js/motor/ciclo-vida.js', '../app-aluna/js/motor/classifique.js', '../app-aluna/js/motor/clau-falas.js', '../app-aluna/js/motor/clau-momento.js',
  '../app-aluna/js/motor/clau-visual.js', '../app-aluna/js/motor/climas.js', '../app-aluna/js/motor/colorir.js', '../app-aluna/js/motor/conjugar-tabela.js',
  '../app-aluna/js/motor/conjugar.js', '../app-aluna/js/motor/contas-sorteadas.js', '../app-aluna/js/motor/curiosidade.js', '../app-aluna/js/motor/desafio.js',
  '../app-aluna/js/motor/diagnostico.js', '../app-aluna/js/motor/estrelas.js', '../app-aluna/js/motor/fichas-chefao.js', '../app-aluna/js/motor/fichas-ciclo.js',
  '../app-aluna/js/motor/fichas-classifique.js', '../app-aluna/js/motor/fichas-diagnostico.js', '../app-aluna/js/motor/fichas-jogos.js', '../app-aluna/js/motor/fichas-ligar.js',
  '../app-aluna/js/motor/fichas-mercadinho.js', '../app-aluna/js/motor/fichas-ordem.js', '../app-aluna/js/motor/fichas-palavra-escondida.js', '../app-aluna/js/motor/fichas-pistas.js',
  '../app-aluna/js/motor/fichas-quem-e.js', '../app-aluna/js/motor/fichas-saeb.js', '../app-aluna/js/motor/fichas-sujeito.js', '../app-aluna/js/motor/figurinhas.js',
  '../app-aluna/js/motor/jogos.js', '../app-aluna/js/motor/ligar-pares.js', '../app-aluna/js/motor/loja.js', '../app-aluna/js/motor/medalhas.js',
  '../app-aluna/js/motor/medidas.js', '../app-aluna/js/motor/memoria.js', '../app-aluna/js/motor/mercadinho.js', '../app-aluna/js/motor/metas.js',
  '../app-aluna/js/motor/missao.js', '../app-aluna/js/motor/modelos-matematica.js', '../app-aluna/js/motor/modelos-verbos.js', '../app-aluna/js/motor/monte-palavra.js',
  '../app-aluna/js/motor/numeros.js', '../app-aluna/js/motor/ordem.js', '../app-aluna/js/motor/palavra-escondida.js', '../app-aluna/js/motor/passo-a-passo.js',
  '../app-aluna/js/motor/passos-ajudas.js', '../app-aluna/js/motor/passos-comum.js', '../app-aluna/js/motor/passos-contas.js', '../app-aluna/js/motor/passos-fracoes.js',
  '../app-aluna/js/motor/passos-mult-div.js', '../app-aluna/js/motor/passos-porcentagem.js', '../app-aluna/js/motor/pistas.js', '../app-aluna/js/motor/pizza.js',
  '../app-aluna/js/motor/quem-e.js', '../app-aluna/js/motor/relatorio.js', '../app-aluna/js/motor/reveja.js', '../app-aluna/js/motor/revisao.js',
  '../app-aluna/js/motor/saeb.js', '../app-aluna/js/motor/sessao.js', '../app-aluna/js/motor/simulado.js', '../app-aluna/js/motor/sorteio.js',
  '../app-aluna/js/motor/sujeito.js', '../app-aluna/js/motor/tarefas.js', '../app-aluna/js/motor/trem-fracoes.js', '../app-aluna/js/motor/trilha.js',
  '../app-aluna/js/motor/verbos-irregulares.js', '../app-aluna/js/motor/verbos-sorteados.js', '../app-aluna/js/motor/vespera.js', '../app-aluna/js/pwa.js',
  '../app-aluna/js/questoes-descritor.js', '../app-aluna/js/questoes/cartao.js', '../app-aluna/js/questoes/corrigir.js', '../app-aluna/js/questoes/escolha.js',
  '../app-aluna/js/questoes/ligar.js', '../app-aluna/js/questoes/montar.js', '../app-aluna/js/questoes/ordenar.js', '../app-aluna/js/reveja-botao.js',
  '../app-aluna/js/rever-anterior.js', '../app-aluna/js/rodada-jogo.js', '../app-aluna/js/saeb-metas.js', '../app-aluna/js/sair-rodada.js',
  '../app-aluna/js/sons.js', '../app-aluna/js/telas/album.js', '../app-aluna/js/telas/assunto.js', '../app-aluna/js/telas/calendario.js',
  '../app-aluna/js/telas/cartoes.js', '../app-aluna/js/telas/casa.js', '../app-aluna/js/telas/chefao-fim.js', '../app-aluna/js/telas/chefao.js',
  '../app-aluna/js/telas/ciclo-desenhos.js', '../app-aluna/js/telas/ciclo-vida.js', '../app-aluna/js/telas/classifique.js', '../app-aluna/js/telas/climas.js',
  '../app-aluna/js/telas/colorir.js', '../app-aluna/js/telas/conjugador.js', '../app-aluna/js/telas/diagnostico-fim.js', '../app-aluna/js/telas/diagnostico.js',
  '../app-aluna/js/telas/imprimir.js', '../app-aluna/js/telas/inicio.js', '../app-aluna/js/telas/jogo.js', '../app-aluna/js/telas/jogos-geral.js',
  '../app-aluna/js/telas/jogos-matematica.js', '../app-aluna/js/telas/ligar.js', '../app-aluna/js/telas/materia.js', '../app-aluna/js/telas/medidas-balanca.js',
  '../app-aluna/js/telas/medidas-desenhos.js', '../app-aluna/js/telas/medidas.js', '../app-aluna/js/telas/memoria.js', '../app-aluna/js/telas/mercadinho.js',
  '../app-aluna/js/telas/monte-palavra.js', '../app-aluna/js/telas/ordem.js', '../app-aluna/js/telas/palavra-escondida.js', '../app-aluna/js/telas/passo-a-passo.js',
  '../app-aluna/js/telas/passo-desenhos-contas.js', '../app-aluna/js/telas/passo-desenhos.js', '../app-aluna/js/telas/perfil.js', '../app-aluna/js/telas/pistas.js',
  '../app-aluna/js/telas/pratica.js', '../app-aluna/js/telas/quem-e.js', '../app-aluna/js/telas/resultado.js', '../app-aluna/js/telas/simulado-correcao.js',
  '../app-aluna/js/telas/simulado.js', '../app-aluna/js/telas/sujeito.js', '../app-aluna/js/telas/tarefas.js', '../app-aluna/js/telas/trilha-fim.js',
  '../app-aluna/js/telas/trilha.js', '../app-aluna/js/telas/vespera.js', '../app-aluna/js/tema.js', '../app-aluna/js/trofeus-chefao.js',
  '../app-aluna/js/util/datas.js', '../app-aluna/js/util/html.js', '../app-aluna/js/util/link.js', '../app-aluna/js/util/ordem-provas.js',
  '../app-aluna/js/util/sorteio.js', '../app-aluna/js/visual-clau.js', '../app-aluna/js/voz.js', './css/folha.css',
  './css/painel.css', './index.html', './js/analise.js', './js/armazem.js',
  './js/conteudo.js', './js/link-pronto.js', './js/painel.js', './js/pin.js',
  './js/planilha.js', './js/recomposicao.js', './js/telas/aluna.js', './js/telas/calendario.js',
  './js/telas/entrar.js', './js/telas/exercicios.js', './js/telas/lista.js', './js/telas/metas.js',
  './js/telas/questao-form.js', './js/telas/questoes.js', './js/telas/recomposicao.js', './js/telas/tarefa.js',
  './manifest.json',
];

self.addEventListener('install', (ev) => {
  ev.waitUntil(caches.open(VERSAO).then((c) => c.addAll(ARQUIVOS)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (ev) => {
  ev.waitUntil(caches.keys()
    .then((ks) => Promise.all(ks.filter((k) => k.startsWith('clau-painel-') && k !== VERSAO).map((k) => caches.delete(k))))
    .then(() => self.clients.claim()));
});

self.addEventListener('fetch', (ev) => {
  if (ev.request.method !== 'GET' || new URL(ev.request.url).origin !== location.origin) return;
  // cache: 'no-cache' → sempre pergunta ao servidor se o arquivo mudou (sem isso, o navegador
  // reaproveitava a cópia antiga por até 10 minutos depois de publicar uma correção).
  ev.respondWith(fetch(ev.request, { cache: 'no-cache' })
    .then((r) => {
      if (r.ok) { const copia = r.clone(); caches.open(VERSAO).then((c) => c.put(ev.request, copia)); }
      return r;
    })
    .catch(() => caches.match(ev.request, { ignoreSearch: true })
      .then((r) => r || (ev.request.mode === 'navigate' ? caches.match('./index.html') : Response.error()))));
});
