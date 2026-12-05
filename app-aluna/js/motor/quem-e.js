// Jogo "Quem é este?" (#quemeeste, Ciências, EF03CI06): o desenho começa ampliado num pedaço; a aluna
// diz o nome do animal (4 opções) e depois o grupo dele (4 opções). Lupa (ver o desenho inteiro antes
// de responder o nome) faz a rodada valer meio ponto. Ficha: fichas-quem-e.js.
import { embaralhar } from '../util/sorteio.js';
import { QUEM_E, POR_QUE_GRUPO, CONFUNDE } from './fichas-quem-e.js';

export const RODADAS_QUEM_E = 8;
export const PRECISA_QUEM_E = ['ci-animais-grupos', 'ci-vertebrados', 'ci-invertebrados'];
const GRUPOS = Object.keys(POR_QUE_GRUPO);

// Uma rodada: nomes e grupos já embaralhados; a certa vem em .nome e .grupo.
export function montarQuemE(animal, al = Math.random) {
  const outros = embaralhar(GRUPOS.filter((g) => g !== animal.grupo && !CONFUNDE[animal.grupo].includes(g)), al);
  return { ...animal, figura: `img/ciencias/${animal.img}.webp`,
    nomes: embaralhar([animal.nome, ...animal.parecidos], al),
    grupos: embaralhar([animal.grupo, ...[...CONFUNDE[animal.grupo], ...outros].slice(0, 3)], al) };
}

export const montarRodadasQuemE = (al = Math.random, total = RODADAS_QUEM_E) =>
  embaralhar(QUEM_E, al).slice(0, total).map((a) => montarQuemE(a, al));

// Pontos da rodada: 1 (nome e grupo certos), ½ com a lupa, 0 se errou algum.
export const pontosQuemE = (item, nome, grupo, lupa) => (nome === item.nome && grupo === item.grupo ? (lupa ? 0.5 : 1) : 0);

export const porQueGrupo = (grupo) => POR_QUE_GRUPO[grupo];
