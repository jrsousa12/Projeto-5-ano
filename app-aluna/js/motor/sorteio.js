// Questões de Matemática com números sorteados: cada vez que a aluna pratica, os números mudam.
// Junta a situação (modelos-matematica.js) com a conta e os erros típicos (contas-sorteadas.js)
// e devolve a questão no mesmo formato das questões escritas (a 1ª alternativa é a certa).
import { CONTAS } from './contas-sorteadas.js';
import { MODELOS } from './modelos-matematica.js';
import { MODELOS_VERBOS } from './modelos-verbos.js';
import { montarVerbo } from './verbos-sorteados.js';

// Sorteio com semente: a mesma semente dá sempre os mesmos números (bom para testar).
export function criarSorteio(semente = Date.now()) {
  let t = semente >>> 0;
  const proximo = () => {
    t = (t + 0x6d2b79f5) >>> 0;
    let x = Math.imul(t ^ (t >>> 15), 1 | t);
    x ^= x + Math.imul(x ^ (x >>> 7), 61 | x);
    return ((x ^ (x >>> 14)) >>> 0) / 4294967296;
  };
  return {
    inteiro: (min, max) => min + Math.floor(proximo() * (max - min + 1)),
    escolher: (lista) => lista[Math.floor(proximo() * lista.length)],
  };
}

const preencher = (texto, v) => texto.replace(/\{(\w+)\}/g, (_, k) => v[k] ?? `{${k}}`);

export function montarQuestao(modelo, sorteio) {
  const r = CONTAS[modelo.conta](sorteio, modelo.opcoes || {});
  const erradas = r.erradas.filter(([x], i, l) => x !== r.certa && l.findIndex(([y]) => y === x) === i);
  return {
    id: `${modelo.assunto}-qs-${modelo.id}`,
    tipo: modelo.tipo || 'multipla',
    habilidade: modelo.habilidade,
    nivel: modelo.nivel,
    enunciado: preencher(modelo.enunciado, r.v),
    alternativas: [r.certa, ...erradas.map(([x]) => x)],
    porque: erradas.map(([, p]) => p),
    explicacao: r.explicacao,
    sorteada: true,
  };
}

// Questões sorteadas de um assunto (uma por modelo, até "quantas"; sem "quantas": todas).
export function questoesSorteadas(assunto, { quantas = Infinity, semente } = {}) {
  const s = criarSorteio(semente);
  const verbos = MODELOS_VERBOS.filter((m) => m.assunto === assunto);
  if (verbos.length) return verbos.slice(0, quantas).map((m) => montarVerbo(m, s));
  return MODELOS.filter((m) => m.assunto === assunto).slice(0, quantas).map((m) => montarQuestao(m, s));
}

// Assuntos que têm questões sorteadas, por matéria (usado pelos treinos de contas e de verbos).
export const assuntosSorteados = (materia = 'matematica') =>
  [...new Set((materia === 'portugues' ? MODELOS_VERBOS : MODELOS).map((m) => m.assunto))];

// Treinos por matéria: título, rota e chamada do botão.
export const TREINOS = {
  matematica: { titulo: '🧮 Treino de contas', rota: '#treino', chamada: 'Números novos a cada vez!' },
  portugues: { titulo: '✍️ Treino de verbos', rota: '#treino/portugues', chamada: 'Verbos e tempos novos a cada vez!' },
};
