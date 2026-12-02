// Ouvir o texto: usa a voz do próprio aparelho, em português, frase por frase.
import { semMarcas } from './util/html.js';

let vozEscolhida = null;

function escolherVoz() {
  if (!('speechSynthesis' in window)) return null;
  const vozes = speechSynthesis.getVoices().filter((v) => v.lang?.toLowerCase().startsWith('pt'));
  const br = vozes.filter((v) => v.lang.toLowerCase() === 'pt-br');
  const lista = br.length ? br : vozes;
  // Prefere vozes "naturais" ou do Google, que soam melhor.
  return lista.find((v) => /natural|google|online/i.test(v.name)) || lista[0] || null;
}

export const temVoz = () => 'speechSynthesis' in window;

export function falar(texto) {
  if (!temVoz()) return;
  speechSynthesis.cancel();
  vozEscolhida ||= escolherVoz();
  const frases = semMarcas(texto).split(/(?<=[.!?])\s+/).filter(Boolean);
  for (const f of frases) {
    const u = new SpeechSynthesisUtterance(f);
    u.lang = 'pt-BR';
    u.rate = 0.95;
    if (vozEscolhida) u.voice = vozEscolhida;
    speechSynthesis.speak(u);
  }
}

export function calar() {
  if (temVoz()) speechSynthesis.cancel();
}

if (temVoz()) speechSynthesis.onvoiceschanged = () => { vozEscolhida = escolherVoz(); };

// Botão 🔊 que lê o texto guardado em data-ouvir (ligado em app.js por delegação).
export function botaoOuvir(texto, rotulo = 'Ouvir') {
  if (!temVoz()) return '';
  const t = String(texto).replace(/"/g, '&quot;');
  return `<button class="btn-ouvir" type="button" data-ouvir="${t}" aria-label="${rotulo}">🔊</button>`;
}
