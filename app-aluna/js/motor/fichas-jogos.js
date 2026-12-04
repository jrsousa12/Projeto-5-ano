// Fichas dos jogos rápidos e da memória dos animais. **Calibrar aqui** (listas), não no motor (jogos.js).
// Conferidas pelos testes (tests/jogos.test.js): sílaba tônica bate com o acento, sem palavra repetida.

// Pronomes pessoais: caso reto × oblíquo (lp-pronomes-retos, lp-pronomes-obliquos).
export const PRONOMES = {
  Reto: ['eu', 'tu', 'ele', 'ela', 'nós', 'vós', 'eles', 'elas'],
  Oblíquo: ['me', 'mim', 'comigo', 'te', 'ti', 'contigo', 'se', 'si', 'consigo', 'o', 'a', 'lhe',
    'nos', 'conosco', 'vos', 'convosco', 'os', 'as', 'lhes'],
};

// Sílabas separadas por hífen; a sílaba tônica em MAIÚSCULAS (lp-silaba-tonica).
// O tipo (oxítona, paroxítona, proparoxítona) sai da posição da sílaba tônica.
export const TONICAS = [
  'ca-FÉ', 'so-FÁ', 'ja-ca-RÉ', 'u-ru-BU', 'cha-PÉU', 'gua-ra-NÁ', 'pi-co-LÉ', 'bam-BU', 'ca-JU', 'ma-ra-cu-JÁ',
  'ta-TU', 'fu-NIL', 'pa-PEL', 'a-NEL', 'a-MOR', 'ca-LOR', 'ja-bu-TI', 'a-ba-ca-XI', 'ro-BÔ', 'vo-VÓ',
  'tam-BÉM', 'nin-GUÉM', 'fe-LIZ', 'na-RIZ', 'ra-PAZ', 'a-VÓ', 'a-VÔ',
  'CA-sa', 'ME-sa', 'LI-vro', 'es-CO-la', 'ca-DER-no', 'ja-NE-la', 'me-NI-no', 'BO-la', 'ca-DEI-ra', 'sa-PA-to',
  'bor-RA-cha', 'te-SOU-ra', 'ba-NA-na', 'gi-RA-fa', 'LÁ-pis', 'a-ÇÚ-car', 'FÁ-cil', 'Ú-til', 'TÁ-xi', 'VÍ-rus',
  'TÊ-nis', 'a-MÁ-vel', 'JO-vem', 'HO-mem',
  'LÂM-pa-da', 'PÁS-sa-ro', 'MÉ-di-co', 'MÚ-si-ca', 'ÁR-vo-re', 'SÁ-ba-do', 'FÓS-fo-ro', 'XÍ-ca-ra', 'NÚ-me-ro',
  'ma-te-MÁ-ti-ca', 'gra-MÁ-ti-ca', 'PÊS-se-go', 'MÁ-qui-na', 'Ô-ni-bus', 're-LÂM-pa-go', 'SÍ-la-ba', 'ÚL-ti-mo',
  'tri-ÂN-gu-lo', 'PÂN-ta-no',
];

// Grupos de animais (ci-animais-grupos, ci-vertebrados, ci-invertebrados).
export const ANIMAIS = {
  Peixes: { vertebrado: true, animais: ['tubarão', 'sardinha', 'cavalo-marinho', 'peixe-palhaço'] },
  Anfíbios: { vertebrado: true, animais: ['sapo', 'rã', 'salamandra', 'perereca'] },
  Répteis: { vertebrado: true, animais: ['jacaré', 'tartaruga', 'cobra', 'lagartixa'] },
  Aves: { vertebrado: true, animais: ['galinha', 'pinguim', 'papagaio', 'avestruz'] },
  Mamíferos: { vertebrado: true, animais: ['baleia', 'morcego', 'cachorro', 'golfinho'] },
  Artrópodes: { vertebrado: false, animais: ['aranha', 'borboleta', 'caranguejo', 'abelha'] },
  Moluscos: { vertebrado: false, animais: ['polvo', 'caracol', 'lula', 'lesma'] },
  Anelídeos: { vertebrado: false, animais: ['minhoca', 'sanguessuga'] },
  Nematódeos: { vertebrado: false, animais: ['lombriga'] },
  Equinodermos: { vertebrado: false, animais: ['estrela-do-mar', 'ouriço-do-mar'] },
};

// Como nascem (ci-animais-grupos): só animais sem exceção conhecida.
export const NASCIMENTO = {
  Ovíparo: ['galinha', 'pato', 'avestruz', 'tartaruga', 'jacaré', 'sapo', 'borboleta', 'formiga', 'lagartixa', 'pinguim', 'papagaio', 'rã'],
  Vivíparo: ['cachorro', 'gato', 'vaca', 'cavalo', 'baleia', 'golfinho', 'morcego', 'macaco', 'coelho', 'elefante', 'onça', 'ser humano'],
};

// AM ou ÃO? (lp-am-ao): AM = passado, ÃO = futuro. Cada frase tem uma palavra de tempo (ontem, amanhã…)
// e um só ___ no lugar da terminação. Conferido no teste (tests/jogos.test.js).
export const AM_AO = {
  AM: ['Ontem eles pescar___ muitos peixes.', 'Na semana passada, as meninas dançar___ na festa.',
    'Ontem à noite, os vizinhos cantar___ parabéns.', 'Vocês andar___ muito no passeio de ontem.',
    'Ano passado, meus primos viajar___ para a praia.', 'Ontem as crianças comer___ toda a salada.',
    'No sábado passado, eles jogar___ futebol.', 'Ontem os alunos estudar___ para a prova.',
    'Na semana passada, as professoras chegar___ cedo.', 'Ontem eles bater___ a porta com força.',
    'Ontem os pássaros voar___ sobre o lago.', 'No domingo passado, elas assistir___ a um filme.'],
  ÃO: ['Amanhã eles pescar___ no rio.', 'Na semana que vem, as meninas dançar___ na festa.',
    'Amanhã os monitores nos acompanhar___ no passeio.', 'No ano que vem, meus primos viajar___ para a praia.',
    'Amanhã as crianças comer___ bolo de cenoura.', 'No próximo sábado, eles jogar___ futebol.',
    'Amanhã os alunos estudar___ para a prova.', 'Quem terminar a atividade poder___ ir para o recreio amanhã.',
    'Na semana que vem, as professoras chegar___ cedo.', 'Amanhã cedo eles sair___ de casa.',
    'Daqui a pouco, os pássaros voar___ para o ninho.', 'No próximo domingo, elas assistir___ a um filme.'],
};

// Direito ou dever? (hi-constituicao): "duas faces da mesma moeda" da folha de cidadania.
export const DIREITO_DEVER = {
  Direito: ['estudar numa escola de qualidade', 'ter atendimento médico (SUS)', 'ter uma moradia',
    'ir e vir livremente', 'dizer o que pensa (liberdade de expressão)', 'escolher a sua religião',
    'ser protegido e ter segurança', 'brincar e ter lazer', 'ter alimentação', 'ser tratado com igualdade'],
  Dever: ['respeitar as leis', 'proteger a natureza', 'respeitar o próximo', 'cuidar do patrimônio público',
    'não jogar lixo na rua', 'respeitar as diferenças entre as pessoas', 'cuidar das carteiras da escola',
    'respeitar as regras do trânsito', 'economizar água', 'não pichar muros e prédios'],
};
