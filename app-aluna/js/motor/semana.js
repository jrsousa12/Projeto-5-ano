// Minha semana: os últimos 7 dias (estudou ou não) e o recorde de dias seguidos. Sem castigo: dia que faltou só fica
// clarinho e a frase convida, nunca cobra. Veio do Ler e Brincar (30/12).
import { somarDias, sequenciaDias } from '../util/datas.js';

const LETRAS = ['D', 'S', 'T', 'Q', 'Q', 'S', 'S'];
const NOMES = ['domingo', 'segunda', 'terça', 'quarta', 'quinta', 'sexta', 'sábado'];

export function semana(dias, hoje) {
  const feitos = new Set(dias);
  return Array.from({ length: 7 }, (_, k) => {
    const data = somarDias(hoje, k - 6);
    const d = new Date(`${data}T12:00:00`).getDay();
    return { data, letra: LETRAS[d], nome: NOMES[d], feito: feitos.has(data), hoje: k === 6 };
  });
}

export const recordeDias = (dias) => dias.reduce((maior, d) => Math.max(maior, sequenciaDias(dias, d)), 0);

export function fraseSemana(dias, hoje) {
  const n = sequenciaDias(dias, hoje);
  if (dias.includes(hoje)) return n > 1 ? `${n} dias seguidos! Volte amanhã para somar mais um.` : 'Foguinho de hoje aceso! Volte amanhã para somar mais um.';
  if (n) return `Estude hoje para chegar a ${n + 1} dias seguidos!`;
  return dias.length ? 'Que bom te ver! Cada dia de estudo acende um foguinho novo.' : 'Faça uma prática e acenda o primeiro foguinho!';
}
