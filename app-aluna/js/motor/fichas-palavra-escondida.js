// Ficha do jogo "Palavra escondida" (#palavraescondida): CALIBRAR AQUI.
// Cada item: a palavra grande (em MAIÚSCULAS) e as palavras escondidas nela, letra por letra, sem pular
// nenhuma (o teste confere). tipo: 'animal', 'nome' (nome de pessoa, com maiúscula) ou 'palavra'.
// Inspirado na folha de sala "Encontrando palavras" (SAPATO → pato; SERENATA → Renata; SOLDADO → sol, solda, dado).
const a = (p) => ({ p, tipo: 'animal' });
const n = (p) => ({ p, tipo: 'nome' });
const w = (p) => ({ p, tipo: 'palavra' });

export const PALAVRAS_ESCONDIDAS = [
  // Animais escondidos
  { palavra: 'SAPATO', escondidas: [a('pato')] },
  { palavra: 'RATOEIRA', escondidas: [a('rato')] },
  { palavra: 'PERUCA', escondidas: [a('peru')] },
  { palavra: 'GALOCHA', escondidas: [a('galo')] },
  { palavra: 'BOINA', escondidas: [a('boi')] },
  { palavra: 'PLANTA', escondidas: [a('anta')] },
  { palavra: 'DISCURSO', escondidas: [a('urso'), w('curso')] },
  { palavra: 'GLOBO', escondidas: [a('lobo')] },
  { palavra: 'COBRADOR', escondidas: [a('cobra'), w('dor')] },
  { palavra: 'ESTIMULAR', escondidas: [a('mula'), w('lar')] },
  { palavra: 'MOSTRAR', escondidas: [a('ostra')] },
  { palavra: 'SUFOCADO', escondidas: [a('foca')] },
  // Nomes de pessoas escondidos
  { palavra: 'SERENATA', escondidas: [n('Renata')] },
  { palavra: 'MENINA', escondidas: [n('Nina')] },
  { palavra: 'FAMÍLIA', escondidas: [n('Lia')] },
  { palavra: 'PETRÓLEO', escondidas: [n('Leo')] },
  { palavra: 'MOTIVO', escondidas: [n('Ivo')] },
  { palavra: 'VENCEDORA', escondidas: [n('Dora'), w('vence')] },
  { palavra: 'ARMÁRIO', escondidas: [n('Mário')] },
  { palavra: 'ALFABETO', escondidas: [n('Beto')] },
  { palavra: 'LEVAR', escondidas: [n('Eva')] },
  { palavra: 'BANANA', escondidas: [n('Ana')] },
  // Palavras dentro de palavras
  { palavra: 'SOLDADO', escondidas: [w('sol'), w('solda'), w('dado')] },
  { palavra: 'GIRASSOL', escondidas: [w('gira'), w('sol')] },
  { palavra: 'CORAÇÃO', escondidas: [w('cor'), w('ação')] },
  { palavra: 'BOLACHA', escondidas: [w('bola'), w('acha')] },
  { palavra: 'AMORA', escondidas: [w('amor'), w('mora')] },
  { palavra: 'TOMATE', escondidas: [w('tom'), w('mate')] },
  { palavra: 'PIANO', escondidas: [w('pia'), w('ano')] },
  { palavra: 'MARMELADA', escondidas: [w('mar'), w('mel')] },
  { palavra: 'CAMINHADA', escondidas: [w('caminha'), w('minha')] },
  { palavra: 'ESCOLA', escondidas: [w('cola')] },
  { palavra: 'CANETA', escondidas: [w('neta')] },
  { palavra: 'TESOURO', escondidas: [w('ouro')] },
  { palavra: 'CHAVEIRO', escondidas: [w('chave')] },
];
