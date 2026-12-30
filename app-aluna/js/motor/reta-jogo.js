// Reta numérica do 5º ano (#reta): achar o lugar de um número, ler o ponto marcado e pular na reta,
// com números naturais, decimais e frações. Adaptado do Ler e Brincar (30/12).
// Contas sempre em "passos" inteiros (marca k = início + k × passo), para o decimal não errar por arredondamento.
import { embaralhar } from '../util/sorteio.js';
import { ESCALAS, RODADAS_RETA } from './fichas-reta.js';

const inteiro = (al, a, b) => a + Math.floor(al() * (b - a + 1));

// Como a marca k aparece: número com vírgula e espaço de milhar, ou fração (0, 3/4, 1, 5/4).
export function rotulo(escala, inicio, k) {
  const n = inicio + k;
  if (escala.partes) return n % escala.partes ? `${n}/${escala.partes}` : String(n / escala.partes);
  return ((n * escala.passo) / escala.div).toLocaleString('pt-BR', { minimumFractionDigits: 0, maximumFractionDigits: 2 }).replace(/\./g, ' ');
}
const passoTxt = (e) => (e.partes ? `1/${e.partes}` : rotulo(e, 0, 1));

function novaReta(al, tipo) {
  const escala = ESCALAS[tipo][inteiro(al, 0, ESCALAS[tipo].length - 1)];
  const inicio = inteiro(al, 0, escala.maxInicio) * escala.marcas; // começa num número "redondo"
  const nomes = Array.from({ length: escala.marcas + 1 }, (_, k) => rotulo(escala, inicio, k));
  return { escala, nomes };
}

// Números escritos na reta: as pontas (e o meio, se não for a resposta nem a saída).
const escritos = (marcas, fora) => [0, marcas % 2 ? -1 : marcas / 2, marcas].filter((k) => k >= 0 && !fora.includes(k));

export function sortearReta(al, modo, tipo) {
  const { escala, nomes } = novaReta(al, tipo);
  const fim = escala.marcas;
  const base = { modo, tipo, nomes, passo: passoTxt(escala) };
  const conte = `Cada risquinho vale <strong>${base.passo}</strong>.`;
  if (modo === 'pulos') {
    const n = inteiro(al, 2, 4);
    const frente = al() < 0.5;
    const de = frente ? inteiro(al, 0, fim - n - 1) : inteiro(al, n + 1, fim);
    const certa = frente ? de + n : de - n;
    return { ...base, sapo: de, certa, escritos: [...new Set([...escritos(fim, [certa]), de])],
      pergunta: `O sapo está no <strong>${nomes[de]}</strong>. Ele dá <strong>${n} pulos de ${base.passo}</strong> para ${frente ? 'a frente' : 'trás'}. Toque onde ele para.`,
      explica: `${conte} ${n} pulos de ${base.passo} para ${frente ? 'a frente' : 'trás'}: do ${nomes[de]} até o <strong>${nomes[certa]}</strong>.` };
  }
  const meio = fim % 2 ? -1 : fim / 2;
  let certa;
  do certa = inteiro(al, 1, fim - 1); while (certa === meio);
  const explica = `${conte} Do ${nomes[0]} até o <strong>${nomes[certa]}</strong> são ${certa} ${certa === 1 ? 'risquinho' : 'risquinhos'}.`;
  if (modo === 'ler') {
    const perto = embaralhar([certa - 2, certa - 1, certa + 1, certa + 2].filter((k) => k > 0 && k < fim), al).slice(0, 3);
    return { ...base, sapo: certa, certa, escritos: escritos(fim, [certa]), opcoes: embaralhar([certa, ...perto], al),
      pergunta: 'Em que número o sapo está?', explica };
  }
  return { ...base, sapo: null, certa, escritos: escritos(fim, [certa]), pergunta: `Toque no lugar do número <strong>${nomes[certa]}</strong>.`, explica };
}

export const montarRodadaReta = (al = Math.random) => RODADAS_RETA.map(([modo, tipo]) => sortearReta(al, modo, tipo));
