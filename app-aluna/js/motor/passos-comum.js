// Peças comuns dos motores do "Passo a passo": nomes das ordens, número com espaço de milhar, sorteio e opções.
export const NOMES_ORDEM = ['unidades', 'dezenas', 'centenas', 'unidades de milhar', 'dezenas de milhar'];

export function formatarMilhar(n) {
  return String(Math.trunc(n)).replace(/\B(?=(\d{3})+(?!\d))/g, '\u2009');
}

export const intEntre = (min, max, rng) => Math.floor(rng() * (max - min + 1)) + min;

function embaralharLista(lista, rng) {
  const copia = [...lista];
  for (let i = copia.length - 1; i > 0; i -= 1) {
    const j = Math.floor(rng() * (i + 1));
    [copia[i], copia[j]] = [copia[j], copia[i]];
  }
  return copia;
}

export function montarOpcoes(certa, candidatos, rng) {
  const cStr = String(certa);
  const unicos = new Set([cStr]);
  for (const cand of candidatos) {
    const num = Number(cand);
    if (!Number.isNaN(num) && num >= 0 && String(cand) !== cStr) unicos.add(String(cand));
    if (unicos.size === 4) break;
  }
  let extra = Math.max(1, Number(certa) || 1);
  while (unicos.size < 4) {
    unicos.add(String(extra));
    extra += 1;
  }
  return embaralharLista([...unicos], rng);
}

