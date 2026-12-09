// Instalação na tela inicial e aviso de versão nova (service worker).
import { toast } from './comum.js';

let pedido = null;
const ouvintes = [];
window.addEventListener('beforeinstallprompt', (ev) => {
  ev.preventDefault();
  pedido = ev;
  ouvintes.forEach((f) => f());
});
window.addEventListener('appinstalled', () => { pedido = null; document.getElementById('faixa-instalar')?.remove(); });

// Avisa quando o navegador libera a instalação (pode ocorrer depois da tela abrir).
export const aoPoderInstalar = (f) => { ouvintes.push(f); if (pedido) f(); };

export const podeInstalar = () => Boolean(pedido);

export async function instalar() {
  if (!pedido) return false;
  pedido.prompt();
  const { outcome } = await pedido.userChoice;
  pedido = null;
  return outcome === 'accepted';
}

// Avisa com carinho quando a internet cai ou volta (o app continua funcionando offline).
export function avisarConexao() {
  window.addEventListener('offline', () => toast('📴 Sem internet. Tudo bem: o app funciona assim também!', 4000));
  window.addEventListener('online', () => toast('📶 A internet voltou!', 2500));
}

// Aviso de versão nova: fica na tela até a aluna clicar em Atualizar (não some sozinho).
function avisarNovidade() {
  if (document.getElementById('aviso-atualizar')) return;
  const el = document.createElement('div');
  el.id = 'aviso-atualizar';
  el.className = 'toast';
  el.setAttribute('role', 'alert');
  el.innerHTML = '🦉 Tem novidade no app! <button class="btn mini" type="button">Atualizar</button>';
  el.querySelector('button').addEventListener('click', () => location.reload());
  document.body.append(el);
}

export function registrarSW() {
  if (!('serviceWorker' in navigator) || location.protocol === 'file:') return;
  const tinhaControle = Boolean(navigator.serviceWorker.controller);
  navigator.serviceWorker.register('sw.js').catch(() => {});
  navigator.serviceWorker.addEventListener('controllerchange', () => {
    if (!tinhaControle) return;
    avisarNovidade();
  });
}
