// Instalação na tela inicial e aviso de versão nova (service worker).
import { toast } from './comum.js';

let pedido = null;
window.addEventListener('beforeinstallprompt', (ev) => { ev.preventDefault(); pedido = ev; });

export const podeInstalar = () => Boolean(pedido);

export async function instalar() {
  if (!pedido) return false;
  pedido.prompt();
  const { outcome } = await pedido.userChoice;
  pedido = null;
  return outcome === 'accepted';
}

export function registrarSW() {
  if (!('serviceWorker' in navigator) || location.protocol === 'file:') return;
  const tinhaControle = Boolean(navigator.serviceWorker.controller);
  navigator.serviceWorker.register('sw.js').catch(() => {});
  navigator.serviceWorker.addEventListener('controllerchange', () => {
    if (!tinhaControle) return;
    toast('🦉 Tem novidade no app! <button class="btn mini" onclick="location.reload()">Atualizar</button>', 8000);
  });
}
