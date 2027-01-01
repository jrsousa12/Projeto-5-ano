// Faixa "Instalar o app" mostrada logo que a aluna abre o link (Android/Chrome e iPhone/iPad).
// O painel do professor usa a mesma faixa, com os próprios textos (opções).
import { podeInstalar, instalar, aoPoderInstalar } from './pwa.js';
import { toast } from './comum.js';

const PADRAO = {
  chave: 'clau-instalar-dispensa',
  android: '<b>Instale o Bora Estudar!</b> e estude mais rápido, até sem internet!',
  ios: '<b>Instale o app!</b> Toque em <b>Compartilhar</b> ⬆️ e depois em <b>"Adicionar à Tela de Início"</b>.',
  pronto: 'App instalado! Procure o Bora Estudar na sua tela inicial. 🦉',
};
let op = PADRAO;
const DIAS_SEM_INSISTIR = 3;

const jaInstalado = () => matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
const noIOS = () => /iphone|ipad|ipod/i.test(navigator.userAgent);

function dispensada() {
  try {
    const t = Number(localStorage.getItem(op.chave) || 0);
    return Date.now() - t < DIAS_SEM_INSISTIR * 86400000;
  } catch { return false; }
}

function dispensar() {
  try { localStorage.setItem(op.chave, String(Date.now())); } catch { /* sem armazenamento */ }
  document.getElementById('faixa-instalar')?.remove();
}

function mostrar(corpo, comBotao) {
  if (document.getElementById('faixa-instalar')) return;
  const f = document.createElement('div');
  f.id = 'faixa-instalar';
  f.className = 'faixa-instalar';
  f.innerHTML = `<span class="fi-icone">🦉</span><div class="fi-texto">${corpo}</div>
    ${comBotao ? '<button class="btn mini" id="fi-instalar" type="button">📲 Instalar</button>' : ''}
    <button class="fi-fechar" id="fi-fechar" type="button" aria-label="Agora não">✕</button>`;
  document.body.prepend(f);
  f.querySelector('#fi-fechar').addEventListener('click', dispensar);
  f.querySelector('#fi-instalar')?.addEventListener('click', async () => {
    if (await instalar()) toast(op.pronto);
    f.remove();
  });
}

export function iniciarFaixaInstalar(opcoes = {}) {
  op = { ...PADRAO, ...opcoes };
  if (jaInstalado() || dispensada()) return;
  if (noIOS()) { mostrar(op.ios, false); return; }
  aoPoderInstalar(() => { if (podeInstalar()) mostrar(op.android, true); });
}
