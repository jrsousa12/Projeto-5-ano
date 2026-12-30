// Festa: som + confete na tela (sem confete para quem pediu menos movimento no aparelho). Estilo: css/jornada.css.
import { somFesta } from './sons.js';

const CORES = ['#ff6b6b', '#ffd43b', '#51cf66', '#4dabf7', '#9775fa', '#f783ac'];

export function confete(quantos = 60) {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  document.querySelector('.chuva-confete')?.remove();
  const caixa = document.createElement('div');
  caixa.className = 'chuva-confete';
  caixa.setAttribute('aria-hidden', 'true');
  caixa.innerHTML = Array.from({ length: quantos }, (_, i) => `<i style="left:${Math.random() * 100}%;background:${CORES[i % CORES.length]};
    animation-delay:${(Math.random() * 0.5).toFixed(2)}s;rotate:${Math.round(Math.random() * 360)}deg"></i>`).join('');
  document.body.append(caixa);
  setTimeout(() => caixa.remove(), 3000);
}

export function festejar() { somFesta(); confete(); }
