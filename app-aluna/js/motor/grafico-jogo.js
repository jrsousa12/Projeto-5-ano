// Leia o gráfico (#grafico): gráfico de colunas ou tabela sorteados na hora, com uma pergunta (descritores D27 e D28 do Saeb).
// Adaptado do Ler e Brincar (30/12). Rodada: { figura, pergunta, opcoes, certa, explica }. As figuras são as das questões.
import { embaralhar } from '../util/sorteio.js';
import { TEMAS_GRAFICO, TEMAS_TABELA, RODADAS_GRAFICO } from './fichas-grafico.js';

const inteiro = (al, a, b) => a + Math.floor(al() * (b - a + 1));

function novoGrafico(al, tema) {
  // Valores diferentes, de meio em meio passo (o de meio passo fica entre duas linhas).
  const meios = embaralhar(Array.from({ length: 14 }, (_, i) => i + 3), al).slice(0, tema.itens.length);
  return { tipo: 'grafico', titulo: tema.titulo, eixo: tema.eixo, passo: tema.passo, barras: tema.itens.map((n, i) => [n, (meios[i] * tema.passo) / 2]) };
}

function novaTabela(al, tema) {
  const usados = new Set();
  const numero = () => { let n; do n = inteiro(al, tema.de, tema.ate); while (usados.has(n)); usados.add(n); return n; };
  return { tipo: 'tabela', titulo: tema.titulo, colunas: tema.colunas, linhas: tema.linhas.map((l) => [l, numero(), numero()]) };
}

function numeros(al, certa, erradas) {
  const boas = [...new Set(erradas)].filter((x) => x > 0 && x !== certa).slice(0, 3);
  return { certa, opcoes: embaralhar([certa, ...boas], al) };
}
const textos = (al, certa, todas) => ({ certa, opcoes: embaralhar(todas, al) });
const ordenadas = (barras) => [...barras].sort((a, b) => b[1] - a[1]);

const PERGUNTAS = {
  maior: (al, f) => {
    const l = ordenadas(f.barras);
    const mais = al() < 0.5;
    const b = mais ? l[0] : l.at(-1);
    return { pergunta: `Qual coluna mostra o <strong>${mais ? 'maior' : 'menor'}</strong> número?`, ...textos(al, b[0], f.barras.map((x) => x[0])),
      explica: `A coluna mais ${mais ? 'alta' : 'baixa'} é a de <strong>${b[0]}</strong>: ${b[1]}.` };
  },
  quantos: (al, f) => {
    const b = f.barras[inteiro(al, 0, f.barras.length - 1)];
    const meio = f.passo / 2;
    return { pergunta: `Que número a coluna <strong>${b[0]}</strong> mostra?`, ...numeros(al, b[1], embaralhar([b[1] + meio, b[1] - meio, b[1] + f.passo, b[1] - f.passo], al)),
      explica: `Cada linha vale ${f.passo}. O topo da coluna ${b[0]} está ${b[1] % f.passo ? 'no meio de duas linhas' : 'em cima de uma linha'}: <strong>${b[1]}</strong>.` };
  },
  diferenca: (al, f) => {
    const [a, b] = ordenadas(embaralhar(f.barras, al).slice(0, 2));
    const d = a[1] - b[1];
    return { pergunta: `Quanto <strong>${a[0]}</strong> tem <strong>a mais</strong> que <strong>${b[0]}</strong>?`, ...numeros(al, d, [a[1] + b[1], d + f.passo, a[1], b[1], d + f.passo / 2]),
      explica: `“A mais” pede subtração: ${a[1]} − ${b[1]} = <strong>${d}</strong>.` };
  },
  total: (al, f) => {
    const v = f.barras.map((b) => b[1]);
    const t = v.reduce((x, y) => x + y, 0);
    return { pergunta: 'Somando todas as colunas, qual é o <strong>total</strong>?', ...numeros(al, t, [t - v.at(-1), t + f.passo, t - f.passo, t + f.passo * 2]),
      explica: `Some todas: ${v.join(' + ')} = <strong>${t}</strong>.` };
  },
  celula: (al, f) => {
    const l = f.linhas[inteiro(al, 0, f.linhas.length - 1)];
    const c = inteiro(al, 1, 2);
    const outra = f.linhas.find((x) => x !== l);
    return { pergunta: `Que número está no encontro de <strong>${l[0]}</strong> com <strong>${f.colunas[c]}</strong>?`, ...numeros(al, l[c], [l[3 - c], outra[c], outra[3 - c]]),
      explica: `Siga a linha ${l[0]} até a coluna ${f.colunas[c]}: <strong>${l[c]}</strong>.` };
  },
  somaLinha: (al, f, tema) => {
    const l = f.linhas[inteiro(al, 0, f.linhas.length - 1)];
    const s = l[1] + l[2];
    return { pergunta: `Quantos ${tema.coisa} há ao todo na linha <strong>${l[0]}</strong>?`, ...numeros(al, s, [s + 10, l[1], s - 1, l[2]]),
      explica: `Some os dois números da linha: ${l[1]} + ${l[2]} = <strong>${s}</strong>.` };
  },
  maiorColuna: (al, f) => {
    const c = inteiro(al, 1, 2);
    const m = [...f.linhas].sort((a, b) => b[c] - a[c])[0];
    return { pergunta: `Olhe só a coluna <strong>${f.colunas[c]}</strong>. Qual linha tem o maior número?`, ...textos(al, m[0], f.linhas.map((x) => x[0])),
      explica: `Na coluna ${f.colunas[c]}, o maior número é ${m[c]}: <strong>${m[0]}</strong>.` };
  },
};

export function montarRodadaGrafico(al = Math.random) {
  const filas = { grafico: embaralhar(TEMAS_GRAFICO, al), tabela: embaralhar(TEMAS_TABELA, al) };
  return RODADAS_GRAFICO.map(([tipo, pergunta]) => {
    const tema = filas[tipo].shift();
    const figura = (tipo === 'grafico' ? novoGrafico : novaTabela)(al, tema);
    return { figura, tipo: pergunta, ...PERGUNTAS[pergunta](al, figura, tema) };
  });
}
