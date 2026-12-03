// Ficha de contas de Matemática com números sorteados. Cada tipo de conta sorteia os números,
// calcula a resposta certa e monta as erradas a partir de ERROS TÍPICOS de alunos (com o "porquê").
// A explicação sempre traz a conta completa, para o conferidor de contas poder recalcular.
import { escreverInteiro as N } from './numeros.js';

const F = (n, d) => `${n}/${d}`;
const VEZES = { 2: 'duas', 3: 'três', 4: 'quatro', 5: 'cinco' };
const HORA = (min) => `${Math.floor(min / 60)}h${String(min % 60).padStart(2, '0')}`;
const algarismos = (x) => String(x).split('').reverse().map(Number);
const comTroca = (a, b) => algarismos(a).some((x, i) => x + (algarismos(b)[i] || 0) > 9);
const comEmprestimo = (a, b) => algarismos(a).some((x, i) => x < (algarismos(b)[i] || 0));
// Soma coluna por coluna sem o "vai um"; subtração tirando o menor do maior em cada coluna.
const porColuna = (a, b, f) => Number(algarismos(a).map((x, i) => f(x, algarismos(b)[i] || 0)).reverse().join(''));

export const CONTAS = {
  adicao(s, { digitos = 5 }) {
    let a, b;
    // A soma fica com o mesmo número de algarismos das parcelas, como no livro (13 416 + 15 962 = 29 378).
    const ate = 10 ** digitos / 2 - 1;
    do { a = s.inteiro(10 ** (digitos - 1), ate); b = s.inteiro(10 ** (digitos - 1), ate); } while (!comTroca(a, b));
    const c = a + b;
    return {
      v: { a: N(a), b: N(b) }, certa: N(c),
      erradas: [
        [N(porColuna(a, b, (x, y) => (x + y) % 10)), 'Esse resultado esqueceu o "vai um" quando a soma de uma coluna passou de 9.'],
        [N(c - 1000), 'Está 1 000 a menos que a soma certa: confira a troca que vai para a unidade de milhar.'],
        [N(c + 10), 'Está 10 a mais: a coluna das dezenas foi somada errado.'],
      ],
      explicacao: `Somando ordem por ordem, com as trocas, ${N(a)} + ${N(b)} = ${N(c)}.`,
    };
  },

  subtracao(s, { digitos = 5 }) {
    let a, b;
    do { a = s.inteiro(10 ** (digitos - 1) * 2, 10 ** digitos - 1); b = s.inteiro(10 ** (digitos - 1), a - 1); } while (!comEmprestimo(a, b));
    const c = a - b;
    return {
      v: { a: N(a), b: N(b) }, certa: N(c),
      erradas: [
        [N(porColuna(a, b, (x, y) => Math.abs(x - y))), 'Tirou o menor do maior em cada coluna, sem fazer a troca.'],
        [N(c + 1000), 'Está 1 000 a mais: depois de uma troca, a ordem vizinha fica com 1 a menos.'],
        [N(a + b), 'Esse é o resultado de somar, e o problema pede a diferença.'],
      ],
      explicacao: `Fazendo as trocas quando o algarismo de cima é menor, ${N(a)} − ${N(b)} = ${N(c)}.`,
    };
  },

  multiplicacao(s) {
    const a = s.inteiro(112, 489);
    let b;
    do { b = s.inteiro(12, 48); } while (b % 10 === 0 || b % 10 === 1);
    const u = b % 10; const dz = b - u; const c = a * b;
    return {
      v: { a: N(a), b: N(b) }, certa: N(c),
      erradas: [
        [N(a * u + a * (dz / 10)), `Esqueceu que o ${dz / 10} vale ${dz}: o resultado das dezenas termina em zero.`],
        [N(a * u), `Multiplicou só pelas unidades (${u}) e esqueceu as dezenas.`],
        [N(a * dz), `Multiplicou só pelas dezenas (${dz}) e esqueceu as unidades.`],
      ],
      explicacao: `Primeiro ${u} × ${N(a)} = ${N(a * u)}, depois ${dz} × ${N(a)} = ${N(a * dz)}; somando, ${N(a * u)} + ${N(a * dz)} = ${N(c)}.`,
    };
  },

  divisao(s) {
    let a, b;
    do { b = s.inteiro(3, 9); a = s.inteiro(100, 999); } while (a % b === 0);
    const q = Math.floor(a / b); const r = a % b;
    const sobra = (x) => (x === 0 ? 'e não sobra nada' : `e sobra${x === 1 ? '' : 'm'} ${x}`);
    return {
      v: { a: N(a), b: String(b) }, certa: `${q}, ${sobra(r)}`,
      erradas: [
        [`${q - 1}, ${sobra(r + b)}`, `O resto não pode ser igual ou maior que o divisor (${b}): ainda cabe mais um grupo.`],
        [`${q + 1}, ${sobra(0)}`, `${q + 1} × ${b} = ${N((q + 1) * b)}, que passa de ${N(a)}.`],
        [`${q}, ${sobra(b - r === r ? r + 1 : b - r)}`, `O quociente está certo, mas o resto é ${N(a)} − ${N(q * b)}.`],
      ],
      explicacao: `Como ${q} × ${b} = ${N(q * b)} e ${N(a)} − ${N(q * b)} = ${r}, temos ${N(a)} ÷ ${b} = ${q}, com resto ${r}.`,
    };
  },

  fracaoSoma(s) {
    let d, n1, n2;
    do { d = s.inteiro(5, 12); n1 = s.inteiro(1, d - 2); n2 = s.inteiro(1, d - 1 - n1); } while (n1 * n2 === n1 + n2 || d === 2 * (n1 + n2));
    const t = n1 + n2;
    return {
      v: { d: String(d), n1: String(n1), n2: String(n2), f1: F(n1, d), f2: F(n2, d) }, certa: F(t, d),
      erradas: [
        [F(t, 2 * d), 'Somou também os denominadores; com o mesmo denominador, ele continua igual.'],
        [F(n1 * n2, d), 'Multiplicou os numeradores, mas a conta é de mais.'],
        [F(d - t, d), 'Essa é a parte que ainda falta, não a que foi feita.'],
      ],
      explicacao: `Com o mesmo denominador, somamos só os numeradores: ${F(n1, d)} + ${F(n2, d)} = ${F(t, d)}.`,
    };
  },

  fracaoFalta(s) {
    let d, k;
    do { d = s.inteiro(5, 12); k = s.inteiro(2, d - 2); } while (2 * k === d || d - k === 1);
    return {
      v: { d: String(d), k: String(k), f: F(k, d) }, certa: F(d - k, d),
      erradas: [
        [F(k, d), 'Essa é a parte que já foi usada, não a que sobrou.'],
        [F(d + k, d), 'Somou em vez de tirar do inteiro.'],
        [F(1, d), 'Sobra mais de uma parte: faça o inteiro menos a parte usada.'],
      ],
      explicacao: `O inteiro é ${F(d, d)}; tirando ${F(k, d)}, sobra ${F(d, d)} − ${F(k, d)} = ${F(d - k, d)}.`,
    };
  },

  fracaoVezes(s) {
    let k, n, d;
    do { k = s.inteiro(2, 5); d = s.inteiro(5, 12); n = s.inteiro(1, 3); } while (k * n > 2 * d || k + n === k * n);
    return {
      v: { k: String(k), d: String(d), f: F(n, d) }, certa: F(k * n, d),
      erradas: [
        [F(k * n, k * d), 'Multiplicou também o denominador; só o numerador é multiplicado.'],
        [F(k + n, d), 'Somou o número com o numerador, mas a conta é de vezes.'],
        [F(n, k * d), 'Esse resultado diminui a fração, e juntando partes ela deve aumentar.'],
      ],
      explicacao: `Multiplicar por ${k} é somar ${F(n, d)} ${VEZES[k]} vezes: ${k} × ${F(n, d)} = ${F(k * n, d)}.`,
    };
  },

  compararFracoes(s) {
    let n1, d1, n2, d2;
    do { d1 = s.inteiro(2, 9); d2 = s.inteiro(2, 9); n1 = s.inteiro(1, d1 - 1); n2 = s.inteiro(1, d2 - 1); } while (d1 === d2 || n1 * d2 === n2 * d1);
    const D = d1 * d2; const x = n1 * d2; const y = n2 * d1; const sinal = x > y ? '>' : '<';
    return {
      v: { f1: F(n1, d1), f2: F(n2, d2) }, certa: sinal,
      erradas: [[sinal === '>' ? '<' : '>', 'Compare as frações equivalentes com o mesmo denominador.'], ['=', 'As frações equivalentes têm numeradores diferentes, então não são iguais.']],
      explicacao: `Com o mesmo denominador: ${F(n1, d1)} = ${F(x, D)} e ${F(n2, d2)} = ${F(y, D)}; como ${F(x, D)} ${sinal} ${F(y, D)}, então ${F(n1, d1)} ${sinal} ${F(n2, d2)}.`,
    };
  },

  conversao(s, { de = 'kg', para = 'g' }) {
    const decimal = s.inteiro(0, 1) === 1;
    const x = decimal ? `${s.inteiro(1, 4)},5` : String(s.inteiro(2, 9));
    const mil = Math.round(Number(x.replace(',', '.')) * 1000);
    return {
      v: { x, de, para }, certa: N(mil),
      erradas: [[N(mil / 10), `Multiplicou por 100, mas 1 ${de} = 1 000 ${para}.`], [N(mil / 100), `Multiplicou por 10, mas 1 ${de} = 1 000 ${para}.`], [N(mil * 10), `Multiplicou por 10 000, mas 1 ${de} = 1 000 ${para}.`]],
      explicacao: `Como 1 ${de} = 1 000 ${para}, temos ${x} ${de} = ${N(mil)} ${para}.`,
    };
  },

  horario(s, { sentido = 'depois' }) {
    let ini, dur, fim;
    // Sorteia de novo início e duração até a hora mudar (ex.: 12h35 + 25 min = 13h00).
    do {
      ini = s.inteiro(7 * 12, 19 * 12) * 5; dur = s.inteiro(3, 11) * 5;
      fim = sentido === 'depois' ? ini + dur : ini - dur;
    } while (Math.floor(ini / 60) === Math.floor(fim / 60));
    const certa = HORA(fim);
    const passou = sentido === 'depois' ? fim - 60 : fim + 60;
    return {
      v: { ini: HORA(ini), dur: String(dur) }, certa,
      erradas: [
        [HORA(passou), sentido === 'depois' ? 'Passou de 60 minutos: a hora também muda (soma 1 à hora).' : 'Voltando no relógio, a hora também muda (tira 1 da hora).'],
        [HORA(sentido === 'depois' ? ini - dur : ini + dur), sentido === 'depois' ? 'Voltou no tempo; o problema pede o horário depois.' : 'Avançou no tempo; o problema pede o horário antes.'],
        [HORA(fim + 15), 'Está 15 minutos a mais; conte de novo os minutos.'],
      ],
      explicacao: sentido === 'depois' ? `Somando a duração: ${HORA(ini)} + ${dur} min = ${certa}.` : `Voltando a duração no relógio: ${HORA(ini)} − ${dur} min = ${certa}.`,
    };
  },
};
