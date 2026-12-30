// Ficha do Saeb (5º ano): descritores das matrizes oficiais, com habilidades BNCC relacionadas,
// e as regras que ligam as questões do app a um descritor. Calibrar = editar esta ficha.
// Cada linha: [número, texto oficial, códigos BNCC relacionados (aproximação pedagógica nossa)].
const LP = [
  [1, 'Localizar informações explícitas em um texto.', 'EF15LP03'],
  [2, 'Estabelecer relações entre partes de um texto, identificando repetições ou substituições que contribuem para a continuidade de um texto.', 'EF35LP06 EF35LP14'],
  [3, 'Inferir o sentido de uma palavra ou expressão.', 'EF35LP05'],
  [4, 'Inferir uma informação implícita em um texto.', 'EF35LP04'],
  [5, 'Interpretar texto com auxílio de material gráfico diverso (propagandas, quadrinhos, foto etc.).', 'EF15LP04 EF15LP14 EF15LP18'],
  [6, 'Identificar o tema de um texto.', 'EF35LP03'],
  [7, 'Identificar o conflito gerador do enredo e os elementos que constroem a narrativa.', 'EF35LP26 EF35LP29'],
  [8, 'Estabelecer relação causa/consequência entre partes e elementos do texto.', 'EF05LP07'],
  [9, 'Identificar a finalidade de textos de diferentes gêneros.', 'EF15LP01'],
  [10, 'Identificar as marcas linguísticas que evidenciam o locutor e o interlocutor de um texto.', 'EF35LP11 EF35LP22'],
  [11, 'Distinguir um fato da opinião relativa a esse fato.', 'EF05LP15'],
  [12, 'Estabelecer relações lógico-discursivas presentes no texto, marcadas por conjunções, advérbios etc.', 'EF05LP07'],
  [13, 'Identificar efeitos de ironia ou humor em textos variados.', 'EF05LP10'],
  [14, 'Identificar o efeito de sentido decorrente do uso da pontuação e de outras notações.', 'EF05LP04'],
  [15, 'Reconhecer diferentes formas de tratar uma informação na comparação de textos que tratam do mesmo tema, em função das condições em que ele foi produzido e daquelas em que será recebido.', 'EF05LP16'],
];

const MA = [
  [1, 'Identificar a localização/movimentação de objeto em mapas, croquis e outras representações gráficas.', 'EF05MA14 EF05MA15'],
  [2, 'Identificar propriedades comuns e diferenças entre poliedros e corpos redondos, relacionando figuras tridimensionais com suas planificações.', 'EF05MA16'],
  [3, 'Identificar propriedades comuns e diferenças entre figuras bidimensionais pelo número de lados, pelos tipos de ângulos.', 'EF05MA17'],
  [4, 'Identificar quadriláteros observando as posições relativas entre seus lados (paralelos, concorrentes, perpendiculares).', 'EF05MA17'],
  [5, 'Reconhecer a conservação ou modificação de medidas dos lados, do perímetro, da área em ampliação e/ou redução de figuras poligonais usando malhas quadriculadas.', 'EF05MA18'],
  [6, 'Estimar a medida de grandezas utilizando unidades de medida convencionais ou não.', 'EF05MA19'],
  [7, 'Resolver problemas significativos utilizando unidades de medida padronizadas como km/m/cm/mm, kg/g/mg, l/ml.', 'EF05MA19'],
  [8, 'Estabelecer relações entre unidades de medida de tempo.', 'EF05MA19 EF04MA22'],
  [9, 'Estabelecer relações entre o horário de início e término e/ou o intervalo da duração de um evento ou acontecimento.', 'EF04MA22'],
  [10, 'Num problema, estabelecer trocas entre cédulas e moedas do sistema monetário brasileiro, em função de seus valores.', 'EF05MA07'],
  [11, 'Resolver problema envolvendo o cálculo do perímetro de figuras planas, desenhadas em malhas quadriculadas.', 'EF05MA20'],
  [12, 'Resolver problema envolvendo o cálculo ou estimativa de áreas de figuras planas, desenhadas em malhas quadriculadas.', 'EF05MA19 EF05MA20'],
  [13, 'Reconhecer e utilizar características do sistema de numeração decimal, tais como agrupamentos e trocas na base 10 e princípio do valor posicional.', 'EF05MA01'],
  [14, 'Identificar a localização de números naturais na reta numérica.', 'EF05MA01'],
  [15, 'Reconhecer a decomposição de números naturais nas suas diversas ordens.', 'EF05MA01'],
  [16, 'Reconhecer a composição e a decomposição de números naturais em sua forma polinomial.', 'EF05MA01'],
  [17, 'Calcular o resultado de uma adição ou subtração de números naturais.', 'EF05MA07'],
  [18, 'Calcular o resultado de uma multiplicação ou divisão de números naturais.', 'EF05MA08'],
  [19, 'Resolver problema com números naturais, envolvendo diferentes significados da adição ou subtração.', 'EF05MA07'],
  [20, 'Resolver problema com números naturais, envolvendo diferentes significados da multiplicação ou divisão.', 'EF05MA08 EF05MA09'],
  [21, 'Identificar diferentes representações de um mesmo número racional.', 'EF05MA04'],
  [22, 'Identificar a localização de números racionais representados na forma decimal na reta numérica.', 'EF05MA02 EF05MA05'],
  [23, 'Resolver problema utilizando a escrita decimal de cédulas e moedas do sistema monetário brasileiro.', 'EF05MA07'],
  [24, 'Identificar fração como representação que pode estar associada a diferentes significados.', 'EF05MA03'],
  [25, 'Resolver problema com números racionais expressos na forma decimal envolvendo diferentes significados da adição ou subtração.', 'EF05MA07'],
  [26, 'Resolver problema envolvendo noções de porcentagem (25%, 50%, 100%).', 'EF05MA06'],
  [27, 'Ler informações e dados apresentados em tabelas.', 'EF05MA24'],
  [28, 'Ler informações e dados apresentados em gráficos (particularmente em gráficos de colunas).', 'EF05MA24'],
];

const montar = (sigla, materia, linhas) => linhas.map(([n, texto, bncc]) => ({
  cod: `${sigla}-D${n}`, curto: `D${n}`, materia, texto, bncc: bncc.split(' '),
}));

export const DESCRITORES = [...montar('LP', 'portugues', LP), ...montar('MA', 'matematica', MA)];

// Regras por assunto, na ordem: vale a primeira que casar. d: null = sem descritor no Saeb.
// hab: código BNCC da questão · fig: tipo da figura (q.figura) · re: palavras no enunciado (em minúsculas).
const VOCABULARIO = /chamad|recebe o nome|minuendo|dividendo|divisor|termo/;
const SO_CONTA = /^(ao (somar|dividir)|na (subtração|divisão|adição|multiplicação)|ligue|coloque)/;
const pronomes = [{ d: 'LP-D2' }];

export const REGRAS = {
  'lp-pronomes-retos': pronomes,
  'lp-pronomes-obliquos': pronomes,
  'lp-pronomes-tratamento': [{ d: 'LP-D10' }],
  'lp-saeb-d1-localizar': [{ d: 'LP-D1' }],
  'lp-saeb-d3-sentido': [{ d: 'LP-D3' }],
  'lp-saeb-d4-implicita': [{ d: 'LP-D4' }],
  'lp-saeb-d6-tema': [{ d: 'LP-D6' }],
  'lp-saeb-d7-enredo': [{ d: 'LP-D7' }],
  'lp-saeb-d8-causa': [{ d: 'LP-D8' }],
  'lp-saeb-d9-finalidade': [{ d: 'LP-D9' }],
  'lp-saeb-d11-fato-opiniao': [{ d: 'LP-D11' }],
  'lp-saeb-d12-conectivos': [{ d: 'LP-D12' }],
  'lp-saeb-d13-humor': [{ d: 'LP-D13' }],
  'lp-saeb-d14-pontuacao': [{ d: 'LP-D14' }],
  'lp-saeb-d15-comparar': [{ d: 'LP-D15' }],
  'lp-saeb-d5-imagem': [{ d: 'LP-D5' }],
  'ma-saeb-d1-mapas': [{ d: 'MA-D1' }],
  'ma-saeb-d2-solidos': [{ d: 'MA-D2' }],
  'ma-saeb-d3-poligonos': [{ re: /quadrilátero|paralel|perpendicular|trapézio|losango/, d: 'MA-D4' }, { d: 'MA-D3' }],
  'ma-saeb-d5-ampliar': [{ d: 'MA-D5' }],
  'ma-saeb-d14-reta': [{ hab: 'EF05MA01', d: 'MA-D14' }, { hab: 'EF05MA02', d: 'MA-D22' }],
  'ma-saeb-d28-graficos': [{ fig: 'tabela', d: 'MA-D27' }, { fig: 'grafico', d: 'MA-D28' }],
  'ma-saeb-d6-estimar': [{ d: 'MA-D6' }],
  'ma-saeb-d10-trocas': [{ d: 'MA-D10' }],
  'ma-saeb-d13-ordens': [{ d: 'MA-D13' }],
  'ma-saeb-d15-decompor': [{ d: 'MA-D15' }],
  'ma-saeb-d16-multiplicar': [{ d: 'MA-D16' }],
  'ma-saeb-d23-precos': [{ d: 'MA-D23' }],
  'ma-saeb-d25-decimais': [{ d: 'MA-D25' }],
  'ma-quatro-operacoes': [
    { re: VOCABULARIO, d: null },
    { hab: 'EF05MA07', re: SO_CONTA, d: 'MA-D17' },
    { hab: 'EF05MA08', re: SO_CONTA, d: 'MA-D18' },
    { hab: 'EF05MA07', d: 'MA-D19' },
    { hab: 'EF05MA08', d: 'MA-D20' },
  ],
  'ma-comparar-fracoes': [{ hab: 'EF05MA03', d: 'MA-D24' }, { hab: 'EF05MA04', d: 'MA-D21' }],
  'ma-porcentagem': [{ d: 'MA-D26' }],
  'ma-medidas': [
    { hab: 'EF05MA20', re: /perímetro/, d: 'MA-D11' },
    { hab: 'EF05MA20', d: 'MA-D12' },
    { hab: 'EF04MA23', d: null }, // temperatura não tem descritor
    { re: /equivalente.*(tempo|duração)|intervalo de tempo|fração de uma hora|segundos para|em \d+ segundos/, d: 'MA-D8' },
    { hab: 'EF04MA22', d: 'MA-D9' },
    { re: /quadriculad|cm²|área/, d: 'MA-D12' },
    { d: 'MA-D7' },
  ],
};
