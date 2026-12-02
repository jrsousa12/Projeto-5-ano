// Datas no formato AAAA-MM-DD, sempre no fuso do aparelho.
export function hoje(d = new Date()) {
  const p = (n) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}`;
}

function paraData(txt) {
  const [a, m, d] = txt.split('-').map(Number);
  return new Date(a, m - 1, d, 12);
}

export function somarDias(txt, n) {
  const d = paraData(txt);
  d.setDate(d.getDate() + n);
  return hoje(d);
}

export function diasEntre(de, ate) {
  return Math.round((paraData(ate) - paraData(de)) / 86400000);
}

// Maior sequência de dias seguidos que termina em `ate` (ou no dia anterior).
export function sequenciaDias(dias, ate) {
  const set = new Set(dias);
  let d = set.has(ate) ? ate : somarDias(ate, -1);
  let n = 0;
  while (set.has(d)) { n++; d = somarDias(d, -1); }
  return n;
}

export function dataBonita(txt) {
  const [, m, d] = txt.split('-');
  return `${d}/${m}`;
}
