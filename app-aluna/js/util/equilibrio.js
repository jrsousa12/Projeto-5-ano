// Lugar da resposta certa: em vez de só sorte (que pode repetir a letra A várias vezes), usa o lugar menos usado
// até agora e não repete o último. As outras opções ficam embaralhadas. Veio do Ler e Brincar (30/12).
import { embaralhar } from './sorteio.js';

const usos = {}; // por número de opções: { vezes: [0, 1, 0, 0], ultimo: 1 }

export function lugarDaCerta(n, aleatorio = Math.random, memoria = usos) {
  const u = (memoria[n] ||= { vezes: Array(n).fill(0), ultimo: -1 });
  const menor = Math.min(...u.vezes);
  const livres = [...u.vezes.keys()].filter((i) => u.vezes[i] === menor);
  const semRepetir = livres.filter((i) => i !== u.ultimo);
  const lista = n > 2 && semRepetir.length ? semRepetir : livres;
  const lugar = lista[Math.floor(aleatorio() * lista.length)];
  u.vezes[lugar]++;
  u.ultimo = lugar;
  return lugar;
}

// Cópia da lista com a certa (a 1ª, como no nosso conteúdo) num lugar equilibrado.
export function equilibrar([certa, ...outras], aleatorio = Math.random, memoria = usos) {
  const l = embaralhar(outras, aleatorio);
  l.splice(lugarDaCerta(outras.length + 1, aleatorio, memoria), 0, certa);
  return l;
}
