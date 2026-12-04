// Mapa dos climas do Brasil (ge-climas-brasil): os 6 climas do resumão, com área aproximada no mapa.
// **Calibrar aqui**. Áreas em [longitude, latitude] (simplificadas; o mapa recorta pelo contorno do Brasil).
// A ordem é a ordem de desenho: quem vem depois fica por cima.

export const CONTORNO = [[-73.5, -7.5], [-70, -11], [-65, -10], [-60, -14], [-58, -16], [-58, -20], [-55, -22], [-54, -25.5], [-53.5, -27],
  [-57, -30], [-53.5, -33.7], [-50, -30.5], [-48.5, -28], [-48.5, -25.5], [-46, -24], [-43, -23], [-41, -22], [-40, -20], [-39, -17],
  [-39, -13.5], [-37, -11], [-35, -9], [-34.8, -7.2], [-35.5, -5.2], [-38, -3.7], [-41, -2.9], [-44, -2.4], [-48, -1], [-50, 0],
  [-51, 4], [-52, 2], [-56, 2], [-60, 5], [-61, 4], [-64, 4], [-67, 2], [-70, 1], [-69.5, -4], [-73, -4.5]];

export const CLIMAS = [
  { id: 'tropical', nome: 'Tropical', cor: '#f2a541', onde: 'Centro do país: Centro-Oeste e partes do Sudeste e do Nordeste.',
    tempo: 'Quente quase o ano todo.', chuva: 'Verão chuvoso e inverno seco.', exemplo: 'Cuiabá (MT)',
    area: [[-76, 7], [-30, 7], [-30, -36], [-76, -36]] },
  { id: 'equatorial', nome: 'Equatorial', cor: '#2e9e62', onde: 'Região Norte (Floresta Amazônica), perto da Linha do Equador.',
    tempo: 'Quente o ano todo.', chuva: 'Muito úmido, chove muito o ano inteiro.', exemplo: 'Manaus (AM)',
    area: [[-76, 7], [-44, 7], [-44, -3], [-48, -6], [-52, -9], [-60, -11], [-66, -11], [-76, -11]] },
  { id: 'semiarido', nome: 'Tropical Semiárido', cor: '#d9b26a', onde: 'Interior do Nordeste (o sertão).',
    tempo: 'Muito calor.', chuva: 'Pouca chuva e secas longas.', exemplo: 'Petrolina (PE)',
    area: [[-44.5, -3.5], [-38.5, -3.8], [-36.3, -6], [-36.5, -9], [-38.5, -11.5], [-41, -15], [-43.5, -15.5], [-44.5, -12], [-45.5, -8]] },
  { id: 'subtropical', nome: 'Subtropical', cor: '#5b9bd5', onde: 'Região Sul.',
    tempo: 'Verão quente e inverno frio, com chance de geada ou até neve.', chuva: 'Chuvas espalhadas pelo ano todo.', exemplo: 'Porto Alegre (RS)',
    area: [[-60, -24], [-47, -24], [-40, -30], [-60, -36]] },
  { id: 'altitude', nome: 'Tropical de Altitude', cor: '#9b7fd1', onde: 'Serras e planaltos do Sudeste.',
    tempo: 'Mais fresco, por causa da altitude; o inverno pode ter geada.', chuva: 'Verão chuvoso e inverno mais seco.', exemplo: 'São Paulo (SP)',
    area: [[-51, -18], [-47, -17], [-43, -18], [-41.5, -20.5], [-44, -23], [-48, -24], [-51, -23]] },
  { id: 'litoraneo', nome: 'Tropical Litorâneo', cor: '#e86aa6', onde: 'Faixa do litoral, do Rio Grande do Norte a São Paulo.',
    tempo: 'Quente.', chuva: 'Úmido e chuvoso, pela umidade que vem do mar.', exemplo: 'Salvador (BA)',
    area: [[-34, -4.6], [-33.5, -7.2], [-34, -9], [-36, -11], [-38, -13.5], [-38, -17], [-39, -20], [-40.5, -23], [-43, -24.2], [-46, -25.2], [-48.6, -26.2],
      [-48.5, -24.6], [-46, -23.3], [-43.5, -22.2], [-41.8, -20.5], [-40.6, -17], [-40.2, -13.5], [-38.5, -11], [-36.8, -9], [-36, -7], [-36.5, -5.3]] },
];

export const clima = (id) => CLIMAS.find((c) => c.id === id);

// Projeção simples para o SVG (viewBox 0 0 300 300).
export const projetar = ([lon, lat]) => [((lon + 75) * 7).toFixed(1), ((6 - lat) * 7.2).toFixed(1)];
export const caminho = (pontos) => `M${pontos.map((p) => projetar(p).join(' ')).join(' L')} Z`;

// Quiz: n climas sorteados sem repetir.
export function montarQuizClimas(al = Math.random, n = 5) {
  const ids = CLIMAS.map((c) => c.id);
  for (let i = ids.length - 1; i > 0; i--) { const j = Math.floor(al() * (i + 1)); [ids[i], ids[j]] = [ids[j], ids[i]]; }
  return ids.slice(0, n);
}
