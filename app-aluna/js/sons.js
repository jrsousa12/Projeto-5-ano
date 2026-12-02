// Sons curtos feitos pelo próprio aparelho (sem arquivos) e vibração.
let ctx = null;
let ligado = true;

export function ligarSons(sim) { ligado = sim; }

function tocar(notas) {
  if (!ligado) return;
  try {
    ctx ||= new (window.AudioContext || window.webkitAudioContext)();
    let t = ctx.currentTime;
    for (const [freq, dur] of notas) {
      const o = ctx.createOscillator();
      const g = ctx.createGain();
      o.type = 'sine';
      o.frequency.value = freq;
      g.gain.setValueAtTime(0.15, t);
      g.gain.exponentialRampToValueAtTime(0.001, t + dur);
      o.connect(g).connect(ctx.destination);
      o.start(t);
      o.stop(t + dur);
      t += dur * 0.8;
    }
  } catch { /* sem áudio */ }
}

function vibrar(ms) {
  if (ligado && navigator.vibrate) navigator.vibrate(ms);
}

export const somAcerto = () => { tocar([[660, 0.12], [880, 0.18]]); vibrar(30); };
export const somErro = () => { tocar([[330, 0.2]]); vibrar([40, 40, 40]); };
export const somFesta = () => tocar([[523, 0.12], [659, 0.12], [784, 0.12], [1047, 0.3]]);
