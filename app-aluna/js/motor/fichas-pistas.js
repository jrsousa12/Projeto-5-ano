// Fichas do jogo de pistas "Qual é?" (#pistas/clima e #pistas/animal). **Calibrar aqui**, não no motor (pistas.js).
// Cada item: 3 pistas, da mais difícil à mais fácil. Conferidas no teste (tests/pistas.test.js):
// 3 pistas por item e a resposta nunca aparece escrita nas pistas.

// Climas do Brasil (ge-climas-brasil), pelo texto da folha de sala.
export const PISTAS_CLIMA = {
  'Equatorial': ['Tenho temperaturas altas e muita umidade no ar.', 'Chove muito durante quase o ano todo.',
    'Estou perto da Linha do Equador, na Região Norte, onde fica a Floresta Amazônica.'],
  'Tropical': ['Tenho duas estações bem definidas.', 'No inverno fica mais fresco e quase não chove; no verão é quente e chuvoso.',
    'Estou no centro do Brasil, principalmente na Região Centro-Oeste.'],
  'Tropical Semiárido': ['Sou quente e seco.', 'Chove pouco e há longos períodos de seca.',
    'Sou típico do sertão, no interior da Região Nordeste.'],
  'Tropical de Altitude': ['Pareço o clima tropical, mas sou um pouco mais frio.', 'Fico nas áreas mais altas: serras e planaltos.',
    'Estou em partes de Minas Gerais e São Paulo e no norte do Paraná.'],
  'Tropical Litorâneo': ['Sou quente e chuvoso.', 'Recebo a umidade que vem do oceano Atlântico.',
    'Fico na faixa perto do mar, do Rio Grande do Norte até o Rio de Janeiro.'],
  'Subtropical': ['Tenho verão quente e inverno mais frio.', 'No inverno pode ter geada e até neve em alguns lugares.',
    'Sou o clima da Região Sul do Brasil.'],
};

// Animais (ci-animais-grupos, ci-vertebrados, ci-invertebrados, ci-cadeia-alimentar).
export const PISTAS_ANIMAL = {
  'Baleia': ['Sou um animal vertebrado e respiro por pulmões.', 'Vivo no mar, mas não sou peixe: sou mamífero.',
    'Sou o maior animal do planeta.'],
  'Morcego': ['Sou mamífero: mamo quando sou filhote.', 'Durmo de cabeça para baixo durante o dia.',
    'Sou o único mamífero que voa.'],
  'Pinguim': ['Tenho penas e bico.', 'Sou uma ave, mas não consigo voar.',
    'Nado muito bem e vivo em lugares gelados.'],
  'Sapo': ['Sou vertebrado e tenho a pele úmida.', 'Quando filhote sou girino e vivo na água.',
    'Sou um anfíbio que pula e coaxa.'],
  'Jacaré': ['Sou vertebrado e nasço de ovo.', 'Tenho a pele coberta de escamas duras e sou réptil.',
    'Vivo em rios e lagoas e tenho uma boca enorme com muitos dentes.'],
  'Tubarão': ['Sou vertebrado e respiro por brânquias.', 'Sou um peixe e vivo no mar.',
    'Sou famoso pelos meus dentes afiados e pela barbatana nas costas.'],
  'Minhoca': ['Sou invertebrado: não tenho ossos.', 'Meu corpo é mole, comprido e dividido em anéis.',
    'Vivo na terra e ajudo a deixar o solo fofo.'],
  'Borboleta': ['Sou invertebrado e tenho 6 patas.', 'Passo pela metamorfose: ovo, lagarta, casulo e adulto.',
    'Tenho asas coloridas e gosto do néctar das flores.'],
  'Aranha': ['Sou invertebrado e artrópode.', 'Tenho 8 patas e não sou inseto.',
    'Faço teias para pegar insetos.'],
  'Polvo': ['Sou invertebrado e tenho o corpo mole: sou molusco.', 'Vivo no mar e solto tinta para fugir.',
    'Tenho 8 braços cheios de ventosas.'],
  'Estrela-do-mar': ['Sou invertebrado e vivo no fundo do mar.', 'Sou um equinodermo: tenho a pele com espinhos.',
    'Tenho 5 braços e, se eu perder um, ele cresce de novo.'],
  'Caracol': ['Sou invertebrado e molusco.', 'Ando devagar e deixo um rastro de gosma.',
    'Carrego a minha casa nas costas: uma concha.'],
};
