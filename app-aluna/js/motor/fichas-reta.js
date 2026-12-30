// Ficha da Reta numérica (calibrar aqui). Cada escala: marcas = espaços da reta;
// número da marca = (início + k) × passo ÷ div, ou fração com "partes" (quartos, quintos, décimos).
// maxInicio: quantas retas para a frente ela pode começar (0 = sempre do zero).
export const ESCALAS = {
  natural: [
    { passo: 50, div: 1, marcas: 10, maxInicio: 3 }, { passo: 100, div: 1, marcas: 10, maxInicio: 4 },
    { passo: 250, div: 1, marcas: 8, maxInicio: 2 }, { passo: 1000, div: 1, marcas: 10, maxInicio: 3 },
  ],
  decimal: [
    { passo: 1, div: 10, marcas: 10, maxInicio: 6 }, { passo: 5, div: 10, marcas: 8, maxInicio: 2 },
    { passo: 2, div: 10, marcas: 10, maxInicio: 3 }, { passo: 25, div: 100, marcas: 8, maxInicio: 1 },
  ],
  fracao: [{ partes: 4, marcas: 8, maxInicio: 0 }, { partes: 5, marcas: 10, maxInicio: 0 }, { partes: 10, marcas: 10, maxInicio: 0 }, { partes: 3, marcas: 9, maxInicio: 0 }],
};

// Ordem das rodadas: [o que fazer, tipo de número].
export const RODADAS_RETA = [
  ['achar', 'natural'], ['ler', 'natural'], ['pulos', 'natural'], ['achar', 'decimal'],
  ['ler', 'decimal'], ['pulos', 'decimal'], ['achar', 'fracao'], ['ler', 'fracao'],
];
