// Fichas dos jogos de ordem (#ordem/fatos e #ordem/cadeia). **Calibrar aqui**, não no motor (ordem.js).
// Cada sequência já está na ORDEM CERTA (o jogo embaralha). Conferidas no teste (tests/ideias.test.js).

// Ordem dos fatos (hi-constituicao): linhas do tempo e passos da folha de cidadania e eleições.
export const FATOS = [
  { titulo: 'Coloque os fatos na ordem em que aconteceram:', itens: [
    'Nasce a democracia em Atenas, na Grécia (há mais de 2.500 anos)',
    'Declaração dos Direitos do Homem, na Revolução Francesa (1789)',
    'Declaração Universal dos Direitos Humanos, da ONU (1948)',
    'Constituição Cidadã do Brasil (1988)'] },
  { titulo: 'Coloque os fatos da história do Brasil em ordem:', itens: [
    'Fim da ditadura militar (1985)',
    'A Assembleia Nacional Constituinte começa a escrever a nova Constituição (1987)',
    'A Constituição é promulgada, em 5 de outubro de 1988',
    'Primeira eleição direta para presidente depois da ditadura (1989)'] },
  { titulo: 'Como votar na urna eletrônica? Coloque os passos em ordem:', itens: [
    'Digitar os números do candidato', 'Conferir a foto e o nome na tela',
    'Apertar o botão verde (Confirma)', 'Aparece FIM: o voto está guardado'] },
  { titulo: 'Em que ordem os cargos aparecem na urna, nas eleições gerais?', itens: [
    'Deputado federal', 'Deputado estadual', 'Senador', 'Governador', 'Presidente'] },
];

// Cadeias alimentares (ci-cadeia-alimentar): do produtor (planta) ao último consumidor.
export const CADEIAS = [
  ['Capim', 'Boi', 'Ser humano'],
  ['Capim', 'Gafanhoto', 'Sapo', 'Cobra'],
  ['Folhas', 'Lagarta', 'Passarinho', 'Gavião'],
  ['Milho', 'Rato', 'Cobra', 'Gavião'],
  ['Capim', 'Zebra', 'Leão'],
  ['Algas', 'Peixe pequeno', 'Peixe grande', 'Tubarão'],
  ['Grama', 'Coelho', 'Raposa'],
];
