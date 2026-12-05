// Chefões do Desafio da Clau, um por matéria (calibrar aqui: nome, emoji e falas).
export const CHEFOES = {
  portugues: { nome: 'Dragão das Palavras', emoji: '🐉', grito: 'Ninguém acerta as minhas palavras difíceis!' },
  matematica: { nome: 'Robô das Contas', emoji: '🤖', grito: 'Minhas contas são impossíveis! Bip, bop!' },
  historia: { nome: 'Guardião do Tempo', emoji: '🧙', grito: 'Será que você lembra do passado do Brasil?' },
  geografia: { nome: 'Polvo dos Mapas', emoji: '🐙', grito: 'Vou embaralhar todos os mapas do Brasil!' },
  ciencias: { nome: 'Dino da Ciência', emoji: '🦖', grito: 'Grrr! Os seres vivos são o meu segredo!' },
};

export const chefaoDe = (mid) => CHEFOES[mid] || { nome: 'Chefão', emoji: '👾', grito: 'Será que você consegue me vencer?' };
