// Ficha do jogo "Leia o gráfico" (calibrar aqui): temas com nomes curtos (cabem embaixo da coluna).
// passo = valor de cada linha do gráfico; os valores saem de meio em meio passo.
export const TEMAS_GRAFICO = [
  { titulo: 'Fruta preferida da turma', eixo: 'Votos', passo: 2, itens: ['Uva', 'Manga', 'Maçã', 'Pera'] },
  { titulo: 'Livros lidos no mês', eixo: 'Livros', passo: 2, itens: ['Ana', 'Beto', 'Carla', 'Davi'] },
  { titulo: 'Pontos na gincana', eixo: 'Pontos', passo: 10, itens: ['Azul', 'Verde', 'Rosa', 'Roxo'] },
  { titulo: 'Garrafas recolhidas para reciclar', eixo: 'Garrafas', passo: 20, itens: ['Seg', 'Ter', 'Qua', 'Qui'] },
  { titulo: 'Ingressos vendidos no teatro', eixo: 'Ingressos', passo: 50, itens: ['Quinta', 'Sexta', 'Sáb', 'Dom'] },
  { titulo: 'Dias de chuva', eixo: 'Dias', passo: 4, itens: ['Jan', 'Fev', 'Mar', 'Abr'] },
];

// Tabelas de duas entradas (descritor D27): cada linha tem dois números.
export const TEMAS_TABELA = [
  { titulo: 'Alunos em cada esporte', colunas: ['Esporte', '4º ano', '5º ano'], linhas: ['Futebol', 'Vôlei', 'Natação', 'Judô'], de: 4, ate: 18, coisa: 'alunos' },
  { titulo: 'Lanches vendidos na cantina', colunas: ['Lanche', 'Manhã', 'Tarde'], linhas: ['Suco', 'Pão', 'Fruta', 'Bolo'], de: 10, ate: 60, coisa: 'lanches' },
  { titulo: 'Livros emprestados na biblioteca', colunas: ['Tipo', 'Março', 'Abril'], linhas: ['Poesia', 'Gibi', 'Conto', 'Ciência'], de: 12, ate: 48, coisa: 'livros' },
];

// Ordem das rodadas: [figura, pergunta].
export const RODADAS_GRAFICO = [
  ['grafico', 'maior'], ['grafico', 'quantos'], ['grafico', 'diferenca'], ['tabela', 'celula'], ['tabela', 'somaLinha'], ['grafico', 'total'], ['tabela', 'maiorColuna'],
];
