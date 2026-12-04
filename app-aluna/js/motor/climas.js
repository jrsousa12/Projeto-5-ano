// Mapa dos climas do Brasil (ge-climas-brasil): os 6 climas do resumão, com área aproximada no mapa.
// **Calibrar aqui**. Área = pontos do mapa (texto "x,y x,y") ou [longitude, latitude] (projetados); o mapa recorta pelo contorno.
// Equatorial ≈ Amazônia e Semiárido ≈ Caatinga (mesmas áreas do mapa dos biomas).
// A ordem é a ordem de desenho: quem vem depois fica por cima.

// Contorno do Brasil e áreas da Amazônia e da Caatinga: copiados do projeto Biomas-Brasileiros (js/mapa.js, desenho aprovado pelo dono).
export const CONTORNO = '136,9 140,9 141,10 141,14 144,17 144,22 141,29 144,38 147,42 151,44 156,43 165,39 167,37 176,38 181,33 188,33 191,35 200,34 201,35 206,35 210,32 210,27 215,22 216,19 218,17 220,17 222,20 222,25 226,35 233,41 231,52 235,56 245,58 247,62 257,61 259,63 262,63 270,66 272,68 272,69 278,70 281,73 282,78 293,77 298,80 302,80 303,82 316,79 322,81 329,86 334,87 344,98 347,99 354,99 355,101 360,101 363,104 364,108 364,114 366,115 367,119 366,130 362,139 359,142 355,148 351,151 346,156 340,166 337,170 334,170 331,175 331,198 329,202 329,211 323,219 322,229 319,233 317,239 313,242 311,246 310,252 304,255 301,260 279,261 271,267 265,268 251,277 245,282 243,286 245,303 241,311 233,318 230,323 228,325 228,327 218,341 203,354 202,356 200,356 199,346 189,337 179,332 163,325 163,323 178,309 180,308 181,306 195,297 197,293 197,288 195,284 190,282 192,270 190,268 183,268 183,259 181,258 180,255 174,252 166,253 162,250 160,250 160,241 158,236 158,230 161,223 160,213 159,211 155,210 154,201 150,201 148,199 141,199 140,198 140,196 138,192 139,186 136,178 131,175 128,176 124,175 121,172 116,171 112,168 103,166 100,163 96,161 93,154 93,144 91,142 85,142 81,144 76,148 69,151 64,154 47,153 45,151 45,146 44,144 33,146 29,141 26,140 22,133 20,131 16,124 16,118 21,113 21,110 24,106 24,103 26,101 34,96 40,95 43,92 49,93 51,91 55,68 54,62 50,56 50,51 53,49 53,46 52,45 53,40 66,40 74,37 79,45 83,47 90,47 94,46 102,42 107,35 106,33 103,30 103,27 102,23 102,20 103,19 116,20 118,18 123,18 128,15 132,15';

export const CLIMAS = [
  { id: 'tropical', nome: 'Tropical', cor: '#f2a541', onde: 'Centro do país: Centro-Oeste e partes do Sudeste e do Nordeste.',
    tempo: 'Quente quase o ano todo.', chuva: 'Verão chuvoso e inverno seco.', exemplo: 'Cuiabá (MT)',
    area: CONTORNO },
  { id: 'equatorial', nome: 'Equatorial', cor: '#2e9e62', onde: 'Região Norte (Floresta Amazônica), perto da Linha do Equador.',
    tempo: 'Quente o ano todo.', chuva: 'Muito úmido, chove muito o ano inteiro.', exemplo: 'Manaus (AM)',
    area: '136,8 140,8 141,9 141,13 145,16 145,23 142,30 146,40 152,43 163,39 166,37 175,37 180,32 189,32 192,34 200,34 202,35 205,35 209,31 210,27 214,22 216,18 217,16 221,16 222,19 223,25 227,35 233,40 233,47 232,51 233,53 237,56 243,56 245,57 248,61 258,61 259,62 263,62 271,65 273,67 273,68 279,70 282,72 282,77 283,78 283,87 278,96 271,97 268,103 266,106 253,105 250,106 248,113 249,118 245,126 245,133 240,134 237,131 235,132 234,135 228,144 222,144 221,147 217,149 218,157 216,162 216,166 212,170 193,172 188,167 183,166 178,161 173,161 171,163 171,167 169,169 166,171 162,171 155,163 155,159 153,157 152,156 142,156 141,158 141,168 143,172 145,173 147,181 148,182 150,185 155,185 157,182 161,178 169,177 171,179 171,184 166,189 164,194 151,195 149,199 141,200 138,193 138,187 136,179 131,176 127,177 123,175 121,173 116,172 112,168 102,166 100,163 95,161 92,155 93,145 91,143 82,144 76,149 69,151 65,154 47,154 44,151 45,146 43,145 33,147 29,142 25,141 22,134 19,132 16,125 16,118 21,113 21,109 24,105 24,102 25,100 33,95 40,94 43,92 48,92 50,91 54,68 53,63 49,57 49,52 53,49 52,46 52,39 65,39 69,39 72,36 75,36 79,44 82,46 89,47 93,46 101,42 105,36 105,34 103,31 103,28 101,24 101,20 102,18 111,18 115,20 117,18 122,18 128,15 131,14' },
  { id: 'semiarido', nome: 'Tropical Semiárido', cor: '#d9b26a', onde: 'Interior do Nordeste (o sertão).',
    tempo: 'Muito calor.', chuva: 'Pouca chuva e secas longas.', exemplo: 'Petrolina (PE)',
    area: '315,78 318,78 319,80 322,80 330,85 334,87 345,97 347,99 355,99 356,100 361,101 365,108 365,114 359,117 359,126 357,129 352,132 352,135 348,138 347,143 342,146 342,149 338,158 336,160 329,161 328,165 324,167 322,172 319,174 320,176 319,182 312,188 307,189 298,191 297,195 293,195 291,191 288,196 279,194 279,191 282,187 282,185 280,184 280,180 284,176 286,161 285,154 279,153 280,143 279,142 279,139 283,133 283,123 285,122 286,119 291,115 291,106 294,102 293,92 295,87 302,84 305,80 309,80' },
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

// Projeção do mapa dos biomas (viewBox 0 0 400 365): ponta oeste do Acre em x 16, Chuí em y 357.
export const projetar = ([lon, lat]) => [(16 + (lon + 73.99) * 8.954).toFixed(1), (8 + (5.27 - lat) * 8.944).toFixed(1)];
// Pontos para <polygon points>: texto já no formato do mapa ou lista de [longitude, latitude].
export const pontosDe = (area) => (typeof area === 'string' ? area : area.map((p) => projetar(p).join(',')).join(' '));

// Quiz: n climas sorteados sem repetir.
export function montarQuizClimas(al = Math.random, n = 5) {
  const ids = CLIMAS.map((c) => c.id);
  for (let i = ids.length - 1; i > 0; i--) { const j = Math.floor(al() * (i + 1)); [ids[i], ids[j]] = [ids[j], ids[i]]; }
  return ids.slice(0, n);
}
