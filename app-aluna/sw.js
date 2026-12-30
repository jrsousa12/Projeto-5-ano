// Service worker do app da aluna: "rede primeiro", com cópia para usar sem internet.
// ARQUIVOS e VERSAO são gerados por ferramentas/offline.js (não editar à mão).
const VERSAO = 'clau-aluna-bac05b9dc9';
const ARQUIVOS = [
  './', './conteudo/atividades.json', './conteudo/ciencias/ci-animais-grupos.json', './conteudo/ciencias/ci-cadeia-alimentar.json',
  './conteudo/ciencias/ci-invertebrados.json', './conteudo/ciencias/ci-vertebrados.json', './conteudo/educacao-fisica/ef-campo-taco.json', './conteudo/geografia/ge-climas-brasil.json',
  './conteudo/habilidades.json', './conteudo/historia/hi-constituicao.json', './conteudo/indice.json', './conteudo/matematica/ma-comparar-fracoes.json',
  './conteudo/matematica/ma-medidas.json', './conteudo/matematica/ma-operacoes-fracoes.json', './conteudo/matematica/ma-porcentagem.json', './conteudo/matematica/ma-quatro-operacoes.json',
  './conteudo/matematica/ma-saeb-d1-mapas.json', './conteudo/matematica/ma-saeb-d2-solidos.json', './conteudo/matematica/ma-saeb-d3-poligonos.json', './conteudo/matematica/ma-saeb-d5-ampliar.json',
  './conteudo/materias.json', './conteudo/portugues/lp-adjetivos-patrios.json', './conteudo/portugues/lp-am-ao.json', './conteudo/portugues/lp-locucao-adjetiva.json',
  './conteudo/portugues/lp-pronomes-obliquos.json', './conteudo/portugues/lp-pronomes-retos.json', './conteudo/portugues/lp-pronomes-tratamento.json', './conteudo/portugues/lp-saeb-d1-localizar.json',
  './conteudo/portugues/lp-saeb-d11-fato-opiniao.json', './conteudo/portugues/lp-saeb-d12-conectivos.json', './conteudo/portugues/lp-saeb-d13-humor.json', './conteudo/portugues/lp-saeb-d14-pontuacao.json',
  './conteudo/portugues/lp-saeb-d15-comparar.json', './conteudo/portugues/lp-saeb-d3-sentido.json', './conteudo/portugues/lp-saeb-d4-implicita.json', './conteudo/portugues/lp-saeb-d5-imagem.json',
  './conteudo/portugues/lp-saeb-d6-tema.json', './conteudo/portugues/lp-saeb-d7-enredo.json', './conteudo/portugues/lp-saeb-d8-causa.json', './conteudo/portugues/lp-saeb-d9-finalidade.json',
  './conteudo/portugues/lp-silaba-tonica.json', './conteudo/portugues/lp-sujeito-predicado.json', './conteudo/portugues/lp-verbo-por.json', './conteudo/portugues/lp-verbos-1conj.json',
  './conteudo/portugues/lp-verbos-2conj.json', './conteudo/portugues/lp-verbos-3conj.json', './conteudo/portugues/lp-verbos-auxiliares.json', './conteudo/portugues/lp-verbos.json',
  './css/base.css', './css/calendario.css', './css/chefao.css', './css/ciclo.css',
  './css/extras.css', './css/figuras.css', './css/ilustracoes.css', './css/imprimir.css',
  './css/jogos.css', './css/medidas-balanca.css', './css/medidas.css', './css/passo-a-passo.css',
  './css/questao.css', './css/telas-grandes.css', './css/telas.css', './css/tema-escuro.css',
  './css/tema.css', './css/trilha.css', './icons/clau.svg', './icons/icone-192.png',
  './icons/icone-512.png', './icons/icone-maskable-512.png', './img/ciencias/abelha.webp', './img/ciencias/aguia.webp',
  './img/ciencias/aranha.webp', './img/ciencias/baleia.webp', './img/ciencias/borboleta.webp', './img/ciencias/cachorro.webp',
  './img/ciencias/camarao.webp', './img/ciencias/caracol.webp', './img/ciencias/caranguejo.webp', './img/ciencias/cavalo.webp',
  './img/ciencias/coruja.webp', './img/ciencias/escorpiao.webp', './img/ciencias/formiga.webp', './img/ciencias/gato.webp',
  './img/ciencias/golfinho.webp', './img/ciencias/grupo-anelideo.webp', './img/ciencias/grupo-artropode.webp', './img/ciencias/grupo-equinodermo.webp',
  './img/ciencias/grupo-molusco.webp', './img/ciencias/grupo-nematodeo.webp', './img/ciencias/jacare.webp', './img/ciencias/lagarta.webp',
  './img/ciencias/lagarto.webp', './img/ciencias/lula.webp', './img/ciencias/macaco.webp', './img/ciencias/morcego.webp',
  './img/ciencias/onca.webp', './img/ciencias/ostra.webp', './img/ciencias/papagaio.webp', './img/ciencias/passarinho.webp',
  './img/ciencias/pato.webp', './img/ciencias/peixe-tropical.webp', './img/ciencias/pinguim.webp', './img/ciencias/polvo.webp',
  './img/ciencias/preguica.webp', './img/ciencias/sapo-cururu.webp', './img/ciencias/sapo.webp', './img/ciencias/sardinha.webp',
  './img/ciencias/serpente.webp', './img/ciencias/tartaruga.webp', './img/ciencias/tubarao.webp', './img/colorir/borboleta.svg',
  './img/colorir/peixe.svg', './img/colorir/sapo.svg', './img/colorir/tartaruga.svg', './index.html',
  './js/app.js', './js/arrastar.js', './js/backup-botoes.js', './js/clau-pecas.js',
  './js/clau.js', './js/colorir-desenhos.js', './js/comum.js', './js/conteudo.js',
  './js/dialogo.js', './js/enviar-relatorio.js', './js/estado.js', './js/extras-materia.js',
  './js/faixa-instalar.js', './js/figuras/cartaz.js', './js/figuras/comum.js', './js/figuras/fichas-formas.js',
  './js/figuras/formas.js', './js/figuras/grafico.js', './js/figuras/index.js', './js/figuras/malha.js',
  './js/figuras/mapa.js', './js/figuras/quadrinhos.js', './js/figuras/reta.js', './js/figuras/tabela.js',
  './js/grupos.js', './js/ilustracoes/ciencias.js', './js/ilustracoes/desenhos.js', './js/ilustracoes/index.js',
  './js/ilustracoes/kit.js', './js/jogos-lista.js', './js/missao-cartao.js', './js/motor/ajustes-professor.js',
  './js/motor/backup.js', './js/motor/calendario.js', './js/motor/cartoes.js', './js/motor/casa.js',
  './js/motor/chefao.js', './js/motor/ciclo-vida.js', './js/motor/classifique.js', './js/motor/clau-falas.js',
  './js/motor/clau-momento.js', './js/motor/clau-visual.js', './js/motor/climas.js', './js/motor/colorir.js',
  './js/motor/conjugar-tabela.js', './js/motor/conjugar.js', './js/motor/contas-sorteadas.js', './js/motor/curiosidade.js',
  './js/motor/desafio.js', './js/motor/diagnostico.js', './js/motor/estrelas.js', './js/motor/fichas-chefao.js',
  './js/motor/fichas-ciclo.js', './js/motor/fichas-classifique.js', './js/motor/fichas-diagnostico.js', './js/motor/fichas-jogos.js',
  './js/motor/fichas-ligar.js', './js/motor/fichas-mercadinho.js', './js/motor/fichas-ordem.js', './js/motor/fichas-palavra-escondida.js',
  './js/motor/fichas-pistas.js', './js/motor/fichas-quem-e.js', './js/motor/fichas-saeb.js', './js/motor/fichas-sujeito.js',
  './js/motor/figurinhas.js', './js/motor/jogos.js', './js/motor/ligar-pares.js', './js/motor/loja.js',
  './js/motor/medalhas.js', './js/motor/medidas.js', './js/motor/memoria.js', './js/motor/mercadinho.js',
  './js/motor/metas.js', './js/motor/missao.js', './js/motor/modelos-matematica.js', './js/motor/modelos-verbos.js',
  './js/motor/monte-palavra.js', './js/motor/numeros.js', './js/motor/ordem.js', './js/motor/palavra-escondida.js',
  './js/motor/passo-a-passo.js', './js/motor/passos-ajudas.js', './js/motor/passos-comum.js', './js/motor/passos-contas.js',
  './js/motor/passos-fracoes.js', './js/motor/passos-mult-div.js', './js/motor/passos-porcentagem.js', './js/motor/pistas.js',
  './js/motor/pizza.js', './js/motor/quem-e.js', './js/motor/relatorio.js', './js/motor/reveja.js',
  './js/motor/revisao.js', './js/motor/saeb.js', './js/motor/sessao.js', './js/motor/simulado.js',
  './js/motor/sorteio.js', './js/motor/sujeito.js', './js/motor/tarefas.js', './js/motor/trem-fracoes.js',
  './js/motor/trilha.js', './js/motor/verbos-irregulares.js', './js/motor/verbos-sorteados.js', './js/motor/vespera.js',
  './js/pwa.js', './js/questoes-descritor.js', './js/questoes/cartao.js', './js/questoes/corrigir.js',
  './js/questoes/escolha.js', './js/questoes/ligar.js', './js/questoes/montar.js', './js/questoes/ordenar.js',
  './js/reveja-botao.js', './js/rever-anterior.js', './js/rodada-jogo.js', './js/saeb-metas.js',
  './js/sair-rodada.js', './js/sons.js', './js/telas/album.js', './js/telas/assunto.js',
  './js/telas/calendario.js', './js/telas/cartoes.js', './js/telas/casa.js', './js/telas/chefao-fim.js',
  './js/telas/chefao.js', './js/telas/ciclo-desenhos.js', './js/telas/ciclo-vida.js', './js/telas/classifique.js',
  './js/telas/climas.js', './js/telas/colorir.js', './js/telas/conjugador.js', './js/telas/diagnostico-fim.js',
  './js/telas/diagnostico.js', './js/telas/imprimir.js', './js/telas/inicio.js', './js/telas/jogo.js',
  './js/telas/jogos-geral.js', './js/telas/jogos-matematica.js', './js/telas/ligar.js', './js/telas/materia.js',
  './js/telas/medidas-balanca.js', './js/telas/medidas-desenhos.js', './js/telas/medidas.js', './js/telas/memoria.js',
  './js/telas/mercadinho.js', './js/telas/monte-palavra.js', './js/telas/ordem.js', './js/telas/palavra-escondida.js',
  './js/telas/passo-a-passo.js', './js/telas/passo-desenhos-contas.js', './js/telas/passo-desenhos.js', './js/telas/perfil.js',
  './js/telas/pistas.js', './js/telas/pratica.js', './js/telas/quem-e.js', './js/telas/resultado.js',
  './js/telas/simulado-correcao.js', './js/telas/simulado.js', './js/telas/sujeito.js', './js/telas/tarefas.js',
  './js/telas/trilha-fim.js', './js/telas/trilha.js', './js/telas/vespera.js', './js/tema.js',
  './js/trofeus-chefao.js', './js/util/datas.js', './js/util/html.js', './js/util/link.js',
  './js/util/ordem-provas.js', './js/util/sorteio.js', './js/visual-clau.js', './js/voz.js',
  './manifest.json', './RECURSOS.md',
];

self.addEventListener('install', (ev) => {
  ev.waitUntil(caches.open(VERSAO).then((c) => c.addAll(ARQUIVOS)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (ev) => {
  ev.waitUntil(caches.keys()
    .then((ks) => Promise.all(ks.filter((k) => k.startsWith('clau-aluna-') && k !== VERSAO).map((k) => caches.delete(k))))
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
