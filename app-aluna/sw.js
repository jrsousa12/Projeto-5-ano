// Service worker do app da aluna: "rede primeiro", com cópia para usar sem internet.
// ARQUIVOS e VERSAO são gerados por ferramentas/offline.js (não editar à mão).
const VERSAO = 'clau-aluna-4a3397908b';
const ARQUIVOS = [
  './',
  './conteudo/ciencias/ci-animais-grupos.json',
  './conteudo/ciencias/ci-cadeia-alimentar.json',
  './conteudo/ciencias/ci-invertebrados.json',
  './conteudo/ciencias/ci-vertebrados.json',
  './conteudo/educacao-fisica/ef-campo-taco.json',
  './conteudo/geografia/ge-climas-brasil.json',
  './conteudo/habilidades.json',
  './conteudo/historia/hi-constituicao.json',
  './conteudo/indice.json',
  './conteudo/matematica/ma-comparar-fracoes.json',
  './conteudo/matematica/ma-medidas.json',
  './conteudo/matematica/ma-operacoes-fracoes.json',
  './conteudo/matematica/ma-porcentagem.json',
  './conteudo/matematica/ma-quatro-operacoes.json',
  './conteudo/materias.json',
  './conteudo/portugues/lp-adjetivos-patrios.json',
  './conteudo/portugues/lp-am-ao.json',
  './conteudo/portugues/lp-locucao-adjetiva.json',
  './conteudo/portugues/lp-pronomes-obliquos.json',
  './conteudo/portugues/lp-pronomes-retos.json',
  './conteudo/portugues/lp-pronomes-tratamento.json',
  './conteudo/portugues/lp-silaba-tonica.json',
  './conteudo/portugues/lp-sujeito-predicado.json',
  './conteudo/portugues/lp-verbo-por.json',
  './conteudo/portugues/lp-verbos-1conj.json',
  './conteudo/portugues/lp-verbos-2conj.json',
  './conteudo/portugues/lp-verbos-3conj.json',
  './conteudo/portugues/lp-verbos-auxiliares.json',
  './conteudo/portugues/lp-verbos.json',
  './css/base.css',
  './css/ilustracoes.css',
  './css/imprimir.css',
  './css/questao.css',
  './css/telas.css',
  './css/tema.css',
  './icons/clau.svg',
  './icons/icone-192.png',
  './icons/icone-512.png',
  './icons/icone-maskable-512.png',
  './index.html',
  './js/app.js',
  './js/clau.js',
  './js/comum.js',
  './js/conteudo.js',
  './js/enviar-relatorio.js',
  './js/estado.js',
  './js/faixa-instalar.js',
  './js/ilustracoes/ciencias.js',
  './js/ilustracoes/desenhos.js',
  './js/ilustracoes/index.js',
  './js/ilustracoes/kit.js',
  './js/motor/contas-sorteadas.js',
  './js/motor/estrelas.js',
  './js/motor/medalhas.js',
  './js/motor/modelos-matematica.js',
  './js/motor/numeros.js',
  './js/motor/relatorio.js',
  './js/motor/revisao.js',
  './js/motor/sessao.js',
  './js/motor/sorteio.js',
  './js/motor/tarefas.js',
  './js/pwa.js',
  './js/questoes/corrigir.js',
  './js/questoes/escolha.js',
  './js/questoes/ligar.js',
  './js/questoes/montar.js',
  './js/questoes/ordenar.js',
  './js/sons.js',
  './js/telas/assunto.js',
  './js/telas/imprimir.js',
  './js/telas/inicio.js',
  './js/telas/materia.js',
  './js/telas/perfil.js',
  './js/telas/pratica.js',
  './js/telas/resultado.js',
  './js/telas/tarefas.js',
  './js/util/datas.js',
  './js/util/html.js',
  './js/util/link.js',
  './js/util/sorteio.js',
  './js/voz.js',
  './manifest.json',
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
  ev.respondWith(fetch(ev.request)
    .then((r) => {
      if (r.ok) { const copia = r.clone(); caches.open(VERSAO).then((c) => c.put(ev.request, copia)); }
      return r;
    })
    .catch(() => caches.match(ev.request, { ignoreSearch: true })
      .then((r) => r || (ev.request.mode === 'navigate' ? caches.match('./index.html') : Response.error()))));
});
