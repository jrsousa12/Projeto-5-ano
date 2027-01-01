// O bichinho da aluna (funções puras): corujinha ou capivara, com o nome que ela der.
// estado.mascote = { bicho, nome } · os textos do app escrevem "Clau" e a tela troca pelo nome dado.
export const BICHOS = {
  coruja: { rotulo: 'Corujinha', padrao: 'Clau' },
  capivara: { rotulo: 'Capivara', padrao: 'Capi' },
};
export const NOME_MAXIMO = 12;

// Só letras, espaço, hífen e apóstrofo (o nome vai para a tela); primeira letra maiúscula.
export function limparNome(texto) {
  const n = String(texto || '').replace(/[^\p{L} '-]/gu, '').replace(/\s+/g, ' ').trim().slice(0, NOME_MAXIMO).trim();
  return n.charAt(0).toUpperCase() + n.slice(1);
}

export function montarMascote(bicho, nome) {
  const b = Object.hasOwn(BICHOS, bicho) ? bicho : 'coruja';
  return { bicho: b, nome: limparNome(nome) || BICHOS[b].padrao };
}

export const mascoteDe = (estado) => montarMascote(estado.mascote?.bicho, estado.mascote?.nome);

// "Claudia" e outras palavras que começam igual ficam como estão.
export const trocarNome = (texto, nome) => (nome === 'Clau' ? texto : texto.replace(/(?<!\p{L})Clau(?!\p{L})/gu, () => nome));
