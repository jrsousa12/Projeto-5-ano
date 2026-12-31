// Ficha do diagnóstico ("Meu ponto de partida"): nome de cada descritor do Saeb em linguagem de criança
// e as frases do resultado. Calibrar = editar aqui. Descritor novo com questões: incluir o nome dele.
import { descritor } from './saeb.js';

export const NOMES = {
  'LP-D1': 'Achar informações no texto',
  'LP-D2': 'Saber a quem o pronome se refere',
  'LP-D3': 'Descobrir o sentido das palavras',
  'LP-D4': 'Entender o que o texto não diz direto',
  'LP-D5': 'Entender tirinhas e cartazes',
  'LP-D6': 'Descobrir o tema do texto',
  'LP-D7': 'Achar o problema da história',
  'LP-D8': 'Ligar a causa à consequência',
  'LP-D9': 'Descobrir para que serve o texto',
  'LP-D10': 'Perceber quem fala e com quem fala',
  'LP-D11': 'Separar fato de opinião',
  'LP-D12': 'Entender as palavras que ligam as ideias',
  'LP-D13': 'Perceber o que tem graça no texto',
  'LP-D14': 'Entender o que a pontuação quer dizer',
  'LP-D15': 'Comparar dois textos sobre o mesmo tema',
  'MA-D1': 'Achar lugares e caminhos no mapa',
  'MA-D2': 'Sólidos e suas formas abertas',
  'MA-D3': 'Lados e ângulos das figuras',
  'MA-D4': 'Figuras de quatro lados',
  'MA-D5': 'Aumentar e diminuir figuras',
  'MA-D6': 'Escolher a medida que faz sentido',
  'MA-D7': 'Problemas com metros, quilos e litros',
  'MA-D8': 'Horas, minutos e segundos',
  'MA-D9': 'Hora de começar, de terminar e duração',
  'MA-D10': 'Trocar cédulas e moedas',
  'MA-D11': 'Perímetro: a medida do contorno',
  'MA-D12': 'Área: a medida de dentro da figura',
  'MA-D13': 'Ordens e valor dos algarismos',
  'MA-D14': 'Números na reta',
  'MA-D15': 'Separar e juntar números',
  'MA-D16': 'Números escritos com vezes',
  'MA-D17': 'Contas de mais e de menos',
  'MA-D18': 'Contas de vezes e de dividir',
  'MA-D19': 'Problemas de mais e de menos',
  'MA-D20': 'Problemas de vezes e de dividir',
  'MA-D21': 'Frações iguais escritas de outro jeito',
  'MA-D22': 'Números com vírgula na reta',
  'MA-D23': 'Preços, compras e troco',
  'MA-D24': 'O que a fração representa',
  'MA-D25': 'Problemas com números com vírgula',
  'MA-D26': 'Porcentagem',
  'MA-D27': 'Ler tabelas',
  'MA-D28': 'Ler gráficos',
};

export const nomeDescritor = (cod) => NOMES[cod] || descritor(cod).texto;

// Pontos (0 a 3). "nome" é para a aluna; "prof", para o painel do professor.
export const PARTIDAS = [
  { icone: '🌱', nome: 'Vamos começar juntas', prof: 'Errou as duas', fraco: true },
  { icone: '🌿', nome: 'Vale treinar', prof: 'Acertou só a fácil', fraco: true },
  { icone: '🌼', nome: 'Quase lá', prof: 'Acertou só a média', fraco: false },
  { icone: '🌳', nome: 'Você já sabe', prof: 'Acertou as duas', fraco: false },
];

export const MATERIAS_BLOCO = [
  { sigla: 'LP', id: 'lp', nome: 'Português', icone: '📝', materia: 'portugues' },
  { sigla: 'MA', id: 'ma', nome: 'Matemática', icone: '➗', materia: 'matematica' },
];
