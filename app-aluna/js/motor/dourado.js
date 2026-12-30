// Material dourado do 5º ano (#dourado): montar um número com as peças, ler as peças e ler com trocas (14 cubinhos = 1 barra e 4).
// Adaptado do Ler e Brincar (30/12). Cada rodada: { tipo, numero, mesa, pergunta, opcoes, explica }.
import { embaralhar } from '../util/sorteio.js';

export const PECAS = [
  { chave: 'm', valor: 1000, nome: 'cubo', plural: 'cubos', ordem: 'Milhar' },
  { chave: 'c', valor: 100, nome: 'placa', plural: 'placas', ordem: 'Centena' },
  { chave: 'd', valor: 10, nome: 'barra', plural: 'barras', ordem: 'Dezena' },
  { chave: 'u', valor: 1, nome: 'cubinho', plural: 'cubinhos', ordem: 'Unidade' },
];
// Calibrar aqui: ordem das rodadas (algarismos do número).
export const RODADAS_DOURADO = [
  { tipo: 'montar', casas: 3 }, { tipo: 'ler', casas: 3, zero: true }, { tipo: 'trocar', casas: 3 },
  { tipo: 'montar', casas: 4, zero: true }, { tipo: 'ler', casas: 4, zero: true }, { tipo: 'trocar', casas: 4 },
];

export const milhar = (n) => String(n).replace(/\B(?=(\d{3})+$)/g, ' ');
export const separar = (n) => Object.fromEntries(PECAS.map((p) => [p.chave, Math.floor(n / p.valor) % 10]));
export const juntar = (mesa) => PECAS.reduce((s, p) => s + (mesa[p.chave] || 0) * p.valor, 0);

// "2 cubos, 4 placas e 5 cubinhos" (só o que tem).
export function contarPecas(mesa) {
  const l = PECAS.filter((p) => mesa[p.chave]).map((p) => `${mesa[p.chave]} ${mesa[p.chave] === 1 ? p.nome : p.plural}`);
  return l.length > 1 ? `${l.slice(0, -1).join(', ')} e ${l.at(-1)}` : l[0] || 'nenhuma peça';
}

// 2 405 → "2 × 1 000 + 4 × 100 + 5 × 1"
export const decompor = (n) => PECAS.filter((p) => separar(n)[p.chave]).map((p) => `${separar(n)[p.chave]} × ${milhar(p.valor)}`).join(' + ');

const inteiro = (al, a, b) => a + Math.floor(al() * (b - a + 1));

function sortearNumero(al, casas, zero) {
  const alg = Array.from({ length: casas }, () => inteiro(al, 1, 9));
  if (zero) alg[inteiro(al, 1, casas - 1)] = 0;
  return Number(alg.join(''));
}

// Erros típicos: trocar algarismos de lugar, esquecer o zero e errar uma ordem.
function erradasDe(n) {
  const s = String(n);
  const troca = (i, j) => { const a = [...s]; [a[i], a[j]] = [a[j], a[i]]; return Number(a.join('')); };
  return [Number(s.replace('0', '')), troca(s.length - 1, s.length - 2), troca(0, 1), troca(1, s.length - 1), n + 10, n + 100, n - 10];
}

function comOpcoes(certa, erradas, al) {
  const boas = [...new Set(erradas)].filter((x) => x !== certa && x > 0 && x <= 99999).slice(0, 3);
  return embaralhar([certa, ...boas], al);
}

function rodadaTrocar(al, casas) {
  const n = sortearNumero(al, casas, false);
  const mesa = separar(n);
  // Desfaz uma ou duas trocas: tira 1 da ordem maior e põe 10 na menor (continua o mesmo número).
  const pares = [['d', 'u'], ['c', 'd'], ...(casas === 4 ? [['m', 'c']] : [])];
  const feitas = embaralhar(pares, al).slice(0, 1);
  feitas.forEach(([maior, menor]) => { mesa[maior] -= 1; mesa[menor] += 10; });
  const colado = Number(PECAS.filter((p) => mesa[p.chave] || p.valor < 10 ** (casas - 1)).map((p) => mesa[p.chave]).join(''));
  const [maior, menor] = feitas[0].map((k) => PECAS.find((p) => p.chave === k));
  const semTroca = n - maior.valor;
  return { tipo: 'trocar', numero: n, mesa, pergunta: 'Que número estas peças formam? <small>Cuidado: tem ordem com mais de 9!</small>',
    opcoes: comOpcoes(n, [semTroca, colado, n + maior.valor, n + 10], al),
    explica: `São ${contarPecas(mesa)}. Troque <strong>10 ${menor.plural} por 1 ${maior.nome}</strong>: ficam ${contarPecas(separar(n))} = <strong>${milhar(n)}</strong>.` };
}

export function montarRodadaDourado(al = Math.random) {
  const usados = new Set();
  return RODADAS_DOURADO.map(({ tipo, casas, zero }) => {
    let r;
    do {
      if (tipo === 'trocar') r = rodadaTrocar(al, casas);
      else {
        const n = sortearNumero(al, casas, zero);
        r = { tipo, numero: n, mesa: tipo === 'ler' ? separar(n) : null, casas,
          pergunta: tipo === 'ler' ? 'Que número as peças mostram?' : `Monte o número <strong>${milhar(n)}</strong>`,
          opcoes: tipo === 'ler' ? comOpcoes(n, erradasDe(n), al) : null,
          explica: `<strong>${milhar(n)}</strong> = ${decompor(n)}<br>São ${contarPecas(separar(n))}.` };
      }
    } while (usados.has(r.numero));
    usados.add(r.numero);
    return r;
  });
}
