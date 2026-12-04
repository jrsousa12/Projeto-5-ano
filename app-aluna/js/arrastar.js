// Arrastar e soltar para dedo e mouse (pointer events), com o "tocar e depois tocar no destino" como
// alternativa (e para o teclado). ligarArrastar(raiz, { item, destino, mover }):
// item = seletor das peças; destino = seletor dos lugares (com a peça dentro ou não); mover(peca, lugar).
const LIMIAR = 8; // px antes de virar arrasto (menos que isso é um toque)

export function ligarArrastar(raiz, { item, destino, mover }) {
  let escolhida = null;
  let arrasto = { p: null, t: 0 }; // o clique que vem logo depois de um arrasto (na mesma peça) é ignorado
  const escolher = (p) => {
    escolhida?.classList.remove('escolhida');
    escolhida = p === escolhida ? null : p;
    escolhida?.classList.add('escolhida');
    raiz.classList.toggle('com-escolhida', Boolean(escolhida));
  };
  const soltarEm = (p, lugar) => { escolher(null); if (lugar) mover(p, lugar); };

  raiz.addEventListener('click', (ev) => {
    if (raiz.dataset.travado || (arrasto.p?.contains(ev.target) && Date.now() - arrasto.t < 400)) return;
    const p = ev.target.closest(item);
    const lugar = ev.target.closest(destino);
    if (p && (!escolhida || escolhida === p || lugar?.contains(escolhida) || !lugar)) { escolher(p); return; }
    if (escolhida && lugar) soltarEm(escolhida, lugar);
  });

  raiz.addEventListener('pointerdown', (ev) => {
    const p = ev.target.closest(item);
    if (!p || raiz.dataset.travado || (ev.pointerType === 'mouse' && ev.button !== 0)) return;
    const x0 = ev.clientX;
    const y0 = ev.clientY;
    let arrastando = false;
    const mexer = (e) => {
      const dx = e.clientX - x0;
      const dy = e.clientY - y0;
      if (!arrastando && Math.hypot(dx, dy) < LIMIAR) return;
      if (!arrastando) { arrastando = true; p.classList.add('arrastando'); escolher(null); }
      p.style.transform = `translate(${dx}px, ${dy}px)`;
      e.preventDefault();
    };
    const fim = (e) => {
      p.removeEventListener('pointermove', mexer);
      p.removeEventListener('pointerup', fim);
      p.removeEventListener('pointercancel', fim);
      if (!arrastando) return;
      p.classList.remove('arrastando');
      p.style.transform = '';
      p.style.pointerEvents = 'none';
      const lugar = document.elementFromPoint(e.clientX, e.clientY)?.closest(destino);
      p.style.pointerEvents = '';
      arrasto = { p, t: Date.now() };
      if (lugar && raiz.contains(lugar)) mover(p, lugar);
    };
    p.setPointerCapture?.(ev.pointerId);
    p.addEventListener('pointermove', mexer);
    p.addEventListener('pointerup', fim);
    p.addEventListener('pointercancel', fim);
  });

  return { escolher };
}
