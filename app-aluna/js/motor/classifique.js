// Jogo "Classifique" (#classifique): em cada rodada, 6 animais e 2 ou 3 caixas; a aluna põe cada animal
// na caixa certa (arrastando ou tocando). A rodada vale ponto se todos estiverem no lugar certo.
// Fichas: fichas-jogos.js (grupos, nascimento) e fichas-classifique.js (alimentação, figuras).
import { embaralhar } from '../util/sorteio.js';
import { ANIMAIS, NASCIMENTO } from './fichas-jogos.js';
import { ALIMENTACAO, FIGURA_IMG, FIGURA_EMOJI } from './fichas-classifique.js';

export const RODADAS_CLASSIFIQUE = 6;
export const ANIMAIS_POR_RODADA = 6;

const doGrupo = (fn) => Object.fromEntries(Object.entries(ANIMAIS).filter(([, g]) => fn(g)).map(([n, g]) => [n, g.animais]));
const juntar = (fn) => Object.values(ANIMAIS).filter(fn).flatMap((g) => g.animais);

// Cada tipo: pergunta, habilidade BNCC, assuntos que liberam, quantas caixas e os grupos possíveis.
export const TIPOS_CLASSIFIQUE = {
  coluna: { pergunta: 'Tem coluna vertebral (esqueleto por dentro)?', habilidade: 'EF03CI06', caixas: 2,
    precisa: ['ci-vertebrados', 'ci-invertebrados', 'ci-animais-grupos'],
    grupos: { Vertebrado: juntar((g) => g.vertebrado), Invertebrado: juntar((g) => !g.vertebrado) } },
  vertebrados: { pergunta: 'Em qual grupo de vertebrados está cada animal?', habilidade: 'EF03CI06', caixas: 3,
    precisa: ['ci-vertebrados', 'ci-animais-grupos'], grupos: doGrupo((g) => g.vertebrado) },
  invertebrados: { pergunta: 'Em qual grupo de invertebrados está cada animal?', habilidade: 'EF03CI06', caixas: 3,
    precisa: ['ci-invertebrados', 'ci-animais-grupos'], grupos: doGrupo((g) => !g.vertebrado && g.animais.length >= 2) },
  nascimento: { pergunta: 'Como cada animal nasce?', habilidade: 'EF03CI04', caixas: 2,
    precisa: ['ci-animais-grupos', 'ci-vertebrados'], grupos: NASCIMENTO },
  alimentacao: { pergunta: 'O que cada animal come?', habilidade: 'EF04CI04', caixas: 3,
    precisa: ['ci-cadeia-alimentar'], grupos: ALIMENTACAO },
};

// Uma rodada de um tipo: sorteia as caixas, 1 animal de cada (nenhuma fica vazia) e completa com os outros.
export function montarClassifique(tipo, al = Math.random, n = ANIMAIS_POR_RODADA) {
  const t = TIPOS_CLASSIFIQUE[tipo];
  const grupos = embaralhar(Object.keys(t.grupos), al).slice(0, t.caixas);
  const sobras = [];
  const animais = grupos.map((g) => {
    const [um, ...resto] = embaralhar(t.grupos[g], al);
    resto.forEach((nome) => sobras.push({ nome, grupo: g }));
    return { nome: um, grupo: g };
  });
  animais.push(...embaralhar(sobras, al).slice(0, n - animais.length));
  const ordem = Object.keys(t.grupos);
  return { tipo, pergunta: t.pergunta, habilidade: t.habilidade,
    grupos: grupos.sort((a, b) => ordem.indexOf(a) - ordem.indexOf(b)), animais: embaralhar(animais, al) };
}

// As rodadas do jogo, revezando os tipos liberados (ordem sorteada).
export function montarRodadasClassifique(tipos, al = Math.random, total = RODADAS_CLASSIFIQUE) {
  if (!tipos.length) return [];
  const ordem = embaralhar(tipos, al);
  return Array.from({ length: total }, (_, i) => montarClassifique(ordem[i % ordem.length], al));
}

// Confere: { certa, erros: [{ nome, grupo, posto }] } (posto = caixa escolhida; '' = ficou de fora).
export function conferirClassifique(item, postos) {
  const erros = item.animais.filter((a) => postos[a.nome] !== a.grupo).map((a) => ({ ...a, posto: postos[a.nome] || '' }));
  return { certa: !erros.length, erros };
}

export const figuraAnimal = (nome) => (FIGURA_IMG[nome] ? { img: `img/ciencias/${FIGURA_IMG[nome]}.webp` } : { emoji: FIGURA_EMOJI[nome] || '' });
