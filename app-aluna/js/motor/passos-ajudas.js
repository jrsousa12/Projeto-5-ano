// Peças comuns dos sorteios de frações e porcentagem (números, embaralhar e alternativas).
export const DENOMINADORES = [3, 4, 5, 6, 7, 8, 9, 10];
export const PORCENTAGENS = [10, 25, 50, 75, 100];

export function intEntre(min, max, aleatorio) {
  return Math.floor(aleatorio() * (max - min + 1)) + min;
}

export function embaralharLista(lista, aleatorio) {
  const copia = [...lista];
  for (let i = copia.length - 1; i > 0; i -= 1) {
    const j = Math.floor(aleatorio() * (i + 1));
    [copia[i], copia[j]] = [copia[j], copia[i]];
  }
  return copia;
}

export function opcoesTexto(certa, candidatos, aleatorio) {
  const unicos = new Set([String(certa)]);
  for (const c of candidatos) {
    if (c && String(c) !== String(certa)) unicos.add(String(c));
    if (unicos.size === 4) break;
  }
  return embaralharLista([...unicos], aleatorio);
}

export function opcoesNumero(certa, candidatos, aleatorio) {
  const unicos = new Set([String(certa)]);
  for (const c of candidatos) {
    const n = Number(c);
    if (!Number.isNaN(n) && n >= 0 && String(n) !== String(certa)) unicos.add(String(n));
    if (unicos.size === 4) break;
  }
  let extra = Math.max(1, Number(certa) + 1);
  while (unicos.size < 4) {
    unicos.add(String(extra));
    extra += 1;
  }
  return embaralharLista([...unicos], aleatorio);
}
