// Ouvir o texto: usa a voz do próprio aparelho, em português, frase por frase.
import { semMarcas } from './util/html.js';
import { nomear } from './mascote-atual.js';

let vozEscolhida = null;

function escolherVoz() {
  if (!('speechSynthesis' in window)) return null;
  const vozes = speechSynthesis.getVoices().filter((v) => v.lang?.toLowerCase().startsWith('pt'));
  const br = vozes.filter((v) => v.lang.toLowerCase() === 'pt-br');
  const lista = br.length ? br : vozes;
  // Prefere vozes "naturais" ou do Google, que soam melhor.
  return lista.find((v) => /natural|google|online/i.test(v.name)) || lista[0] || null;
}

const temVoz = () => 'speechSynthesis' in window;

// Leitura em andamento: frases, frase atual, botão que a começou e estado.
// Pausar = parar e lembrar a frase; continuar = ler de novo a partir dela
// (o pause() do navegador falha em muitos celulares Android).
let leitura = { frases: [], i: 0, botao: null, modo: 'parado' };
let geracao = 0; // descarta avisos de falas canceladas

const ICONES = { parado: ['🔊', 'Ouvir'], falando: ['⏸️', 'Pausar a leitura'], pausado: ['▶️', 'Continuar a leitura'] };

function marcar(modo) {
  leitura.modo = modo;
  const b = leitura.botao;
  if (!b) return;
  const [icone, rotulo] = ICONES[modo];
  b.textContent = icone;
  b.setAttribute('aria-label', rotulo);
  b.classList.toggle('tocando', modo !== 'parado');
}

function dizer(g, inicio) {
  const resto = leitura.frases.slice(inicio);
  vozEscolhida ||= escolherVoz();
  let comecou = false;
  resto.forEach((f, k) => {
    const u = new SpeechSynthesisUtterance(f);
    u.lang = 'pt-BR';
    u.rate = 0.95;
    if (vozEscolhida) u.voice = vozEscolhida;
    u.onstart = () => { comecou = true; if (g === geracao) leitura.i = inicio + k; };
    u.onerror = (e) => {
      if (g !== geracao || e.error === 'canceled' || e.error === 'interrupted') return;
      marcar('parado');
    };
    if (k === resto.length - 1) u.onend = () => { if (g === geracao) marcar('parado'); };
    speechSynthesis.speak(u);
  });
  // Motor de voz travado (comum em tablets): se nada começou, reinicia e tenta de novo, uma vez.
  setTimeout(() => {
    if (g !== geracao || comecou || leitura.modo !== 'falando') return;
    speechSynthesis.cancel();
    setTimeout(() => {
      if (g !== geracao) return;
      speechSynthesis.resume();
      dizer(g, inicio);
    }, 150);
  }, 2500);
  marcar(resto.length ? 'falando' : 'parado');
}

function tocar() {
  speechSynthesis.cancel();
  speechSynthesis.resume(); // destrava motor que ficou pausado
  const g = ++geracao;
  const inicio = leitura.i;
  // Pequena espera depois do cancel(): falar na mesma hora falha em vários Androids.
  marcar(leitura.frases.length > inicio ? 'falando' : 'parado');
  setTimeout(() => { if (g === geracao) dizer(g, inicio); }, 80);
}

export function falar(texto, botao = null) {
  if (!temVoz()) return;
  calar();
  leitura = { frases: (nomear(semMarcas(texto)).match(/[^.!?]+[.!?]*\s*/g) || []).map((f) => f.trim()).filter(Boolean), i: 0, botao, modo: 'parado' };
  tocar();
}

export function pausar() {
  if (!temVoz() || leitura.modo !== 'falando') return;
  geracao++;
  speechSynthesis.cancel();
  marcar('pausado');
}

export function continuar() {
  if (!temVoz() || leitura.modo !== 'pausado') return;
  tocar();
}

export function calar() {
  if (!temVoz()) return;
  geracao++;
  speechSynthesis.cancel();
  marcar('parado');
  leitura.botao = null;
}

// Clique num botão 🔊: mesmo botão alterna pausar/continuar; outro botão começa do zero.
export function alternar(botao) {
  if (leitura.botao === botao && leitura.modo === 'falando') return pausar();
  if (leitura.botao === botao && leitura.modo === 'pausado') return continuar();
  falar(botao.dataset.ouvir, botao);
}

if (temVoz()) speechSynthesis.onvoiceschanged = () => { vozEscolhida = escolherVoz(); };

// Botão 🔊 que lê o texto guardado em data-ouvir (ligado em app.js por delegação).
export function botaoOuvir(texto, rotulo = 'Ouvir') {
  if (!temVoz()) return '';
  const t = String(texto).replace(/"/g, '&quot;');
  return `<button class="btn-ouvir" type="button" data-ouvir="${t}" aria-label="${rotulo}">🔊</button>`;
}
