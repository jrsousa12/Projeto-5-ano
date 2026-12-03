// Ilustrações das lições de Ciências: uma por cartão (na ordem dos cartões do JSON).
// f = ilustração do projeto Animais (img/ciencias/<f>.webp) · d = desenho SVG · e = emoji (quando não há ilustração).
// Calibrar aqui: trocar bichos, legendas ou a peça do kit. null = cartão sem figura.
import { grupos, cadeia, tabela, desenhos, figura } from './kit.js';

export const CIENCIAS = {
  'ci-animais-grupos': [
    () => figura(grupos([
      { t: '🌱 Planta', b: [{ e: '🌳', n: 'árvore' }, { e: '☀️', n: 'luz do Sol' }], nota: 'Produz o próprio alimento.' },
      { t: '🐾 Animal', b: [{ f: 'cavalo', n: 'cavalo' }, { f: 'lagarta', n: 'lagarta' }], nota: 'Precisa comer outros seres vivos.' },
    ]), 'Plantas fazem o próprio alimento; animais precisam se alimentar.'),
    () => figura(grupos([
      { t: 'Terrestres', b: [{ f: 'jacare', n: 'jacaré' }, { f: 'serpente', n: 'serpente' }, { f: 'onca', n: 'onça' }, { f: 'cavalo', n: 'cavalo' }] },
      { t: 'Aquáticos', b: [{ f: 'sardinha', n: 'peixe' }, { f: 'baleia', n: 'baleia' }, { f: 'lula', n: 'lula' }, { f: 'polvo', n: 'polvo' }] },
      { t: 'Água e terra', b: [{ f: 'sapo-cururu', n: 'sapo' }], nota: 'Parte da vida na água, parte na terra.' },
    ]), 'Hábitat: onde cada animal vive.'),
    () => figura(grupos([
      { t: 'Locomoção', b: [{ f: 'aguia', n: 'voa' }, { f: 'sardinha', n: 'nada' }, { f: 'cavalo', n: 'corre' }, { f: 'sapo', n: 'pula' }, { f: 'serpente', n: 'se arrasta' }] },
      { t: 'Comunicação', b: [{ f: 'cachorro', n: 'late' }, { f: 'passarinho', n: 'canta' }, { f: 'macaco', n: 'grita' }] },
    ]), 'Como os animais se movem e se comunicam.'),
    () => figura(grupos([
      { t: 'Ovíparos', b: [{ e: '🥚', n: 'ovo' }, { f: 'tartaruga', n: 'tartaruga' }, { f: 'jacare', n: 'jacaré' }], nota: 'O filhote se desenvolve dentro do ovo.' },
      { t: 'Vivíparos', b: [{ f: 'cachorro', n: 'cão' }, { f: 'gato', n: 'gato' }, { f: 'baleia', n: 'baleia' }], nota: 'O filhote se desenvolve dentro do corpo da mãe.' },
    ]), 'Ovíparo nasce do ovo; vivíparo, da barriga da mãe.'),
    () => figura(grupos([
      { t: 'Invertebrados', b: [{ f: 'abelha', n: 'abelha' }, { f: 'caracol', n: 'caracol' }, { f: 'polvo', n: 'polvo' }], nota: 'Sem coluna vertebral.' },
      { t: 'Vertebrados', b: [{ f: 'sardinha', n: 'peixe' }, { f: 'sapo', n: 'perereca' }, { f: 'jacare', n: 'jacaré' }, { f: 'papagaio', n: 'papagaio' }, { f: 'cachorro', n: 'cão' }], nota: 'Com coluna vertebral.' },
    ]), 'A Zoologia divide os animais em dois grandes grupos.'),
  ],
  'ci-invertebrados': [
    () => figura(grupos([
      { t: 'Artrópodes', b: [{ f: 'grupo-artropode', n: 'borboleta e caranguejo' }] },
      { t: 'Moluscos', b: [{ f: 'grupo-molusco', n: 'polvo, caracol e ostra' }] },
      { t: 'Nematódeos', b: [{ f: 'grupo-nematodeo', n: 'lombriga' }] },
      { t: 'Anelídeos', b: [{ f: 'grupo-anelideo', n: 'minhoca' }] },
      { t: 'Equinodermos', b: [{ f: 'grupo-equinodermo', n: 'estrela e ouriço-do-mar' }] },
    ], true), 'Cinco grupos de invertebrados: nenhum tem coluna vertebral nem ossos.'),
    () => figura(grupos([
      { t: 'Insetos', b: [{ f: 'abelha', n: 'abelha' }, { f: 'borboleta', n: 'borboleta' }, { f: 'formiga', n: 'formiga' }] },
      { t: 'Aracnídeos', b: [{ f: 'aranha', n: 'aranha' }, { f: 'escorpiao', n: 'escorpião' }] },
      { t: 'Crustáceos', b: [{ f: 'caranguejo', n: 'siri' }, { f: 'camarao', n: 'camarão' }] },
    ]), 'Artrópodes: corpo articulado, com pernas e antenas.'),
    () => figura(grupos([
      { t: 'Com concha', b: [{ f: 'ostra', n: 'ostra' }, { f: 'caracol', n: 'caracol' }], nota: 'A tridacna também tem concha.' },
      { t: 'Sem concha', b: [{ f: 'polvo', n: 'polvo' }, { f: 'lula', n: 'lula' }, { d: 'lesma', n: 'lesma' }] },
    ]), 'Moluscos: corpo mole, com ou sem concha.'),
    () => figura(desenhos([
      { f: 'grupo-nematodeo', n: 'Nematódeo (lombriga): corpo liso, pontas finas' },
      { f: 'grupo-anelideo', n: 'Anelídeo (minhoca): corpo dividido em anéis' },
    ]), 'Os dois são chamados de vermes. Repare nos anéis da minhoca!'),
    () => figura(desenhos([{ f: 'grupo-equinodermo', n: 'estrela-do-mar e ouriço-do-mar' }]),
      'Equinodermos: só vivem no mar 🌊 e têm o corpo com espinhos.'),
  ],
  'ci-vertebrados': [
    () => figura(desenhos([{ d: 'coluna', n: 'Todo vertebrado tem crânio e coluna vertebral' }]),
      'A coluna vertebral é feita de pequenos ossos: as vértebras.'),
    () => figura(grupos([
      { t: 'Peixes', b: [{ f: 'sardinha', n: 'sardinha' }, { f: 'peixe-tropical', n: 'peixe' }], nota: 'Escamas ou pele lisa · nadadeiras · brânquias · ovos sem casca.' },
      { t: 'Anfíbios', b: [{ f: 'sapo', n: 'perereca' }, { f: 'sapo-cururu', n: 'sapo-cururu' }], nota: 'Pele lisa · filhote na água (brânquias) · adulto na terra (pulmões e pele).' },
    ]), 'Peixes e anfíbios põem ovos sem casca e dependem da água.'),
    () => figura(grupos([
      { t: 'Répteis', b: [{ f: 'jacare', n: 'jacaré' }, { f: 'tartaruga', n: 'tartaruga' }, { f: 'serpente', n: 'serpente' }, { f: 'lagarto', n: 'lagarto' }], nota: 'Escamas, couraça ou carapaça · pulmões · ovos com casca.' },
      { t: 'Aves', b: [{ f: 'passarinho', n: 'bem-te-vi' }, { f: 'papagaio', n: 'papagaio' }, { f: 'pato', n: 'pato' }], nota: 'Penas · bico · dois pés · pulmões · ovos com casca.' },
    ]), 'Répteis e aves respiram por pulmões e põem ovos com casca.'),
    () => figura(grupos([
      { t: 'Mamíferos', b: [{ f: 'cachorro', n: 'cão' }, { f: 'gato', n: 'gato' }, { f: 'macaco', n: 'macaco' }, { f: 'baleia', n: 'baleia' }, { e: '🧒', n: 'ser humano' }],
        nota: 'Pelos · pulmões · desenvolvem-se no corpo da mãe · mamam quando filhotes.' },
    ]), 'O ser humano também é mamífero. A baleia também: vive na água, mas respira por pulmões.'),
    () => figura(tabela(['Grupo', 'Corpo', 'Respira', 'Filhotes'], [
      ['🐟 Peixes', 'escamas ou pele lisa', 'brânquias', 'ovos sem casca'],
      ['🐸 Anfíbios', 'pele lisa', 'brânquias (filhote) e pulmões (adulto)', 'ovos sem casca'],
      ['🐊 Répteis', 'escamas, couraça ou carapaça', 'pulmões', 'ovos com casca'],
      ['🐦 Aves', 'penas', 'pulmões', 'ovos com casca'],
      ['🐕 Mamíferos', 'pelos', 'pulmões', 'dentro da mãe; mamam'],
    ]), 'Comparando os 5 grupos de vertebrados.'),
  ],
  'ci-cadeia-alimentar': [
    () => figura(grupos([
      { t: 'Herbívoros', b: [{ f: 'cavalo', n: 'cavalo' }, { f: 'preguica', n: 'preguiça' }, { f: 'lagarta', n: 'lagarta' }], nota: 'Comem plantas.' },
      { t: 'Carnívoros', b: [{ f: 'onca', n: 'onça' }, { f: 'jacare', n: 'jacaré' }, { f: 'aguia', n: 'águia' }], nota: 'Comem outros animais.' },
      { t: 'Onívoros', b: [{ e: '🧒', n: 'ser humano' }, { f: 'macaco', n: 'macaco' }, { f: 'pato', n: 'pato' }], nota: 'Comem plantas e animais.' },
    ]), 'O que cada animal come.'),
    () => figura(cadeia([{ e: '🌾', n: 'capim' }, { e: '🐂', n: 'boi' }, { e: '🧒', n: 'ser humano' }]),
      'A seta mostra para onde vai o alimento: o capim é comido pelo boi, e o boi pelo ser humano.'),
    () => figura(cadeia([
      { e: '☀️', n: 'Sol', papel: 'energia' },
      { e: '🌾', n: 'capim', papel: 'produtor' },
      { e: '🐂', n: 'boi', papel: 'consumidor primário' },
      { e: '🧒', n: 'ser humano', papel: 'consumidor secundário' },
    ], 'Restos de todos → 🍄 fungos e 🦠 bactérias (decompositores)'), 'Produtores, consumidores e decompositores.'),
    () => figura(cadeia([
      { e: '☀️', n: 'Sol', papel: 'luz e energia' },
      { e: '🌱', n: 'planta', papel: 'fotossíntese' },
      { e: '🍂', n: 'restos', papel: 'seres que morreram' },
      { e: '🍄', n: 'decompositores', papel: 'devolvem nutrientes' },
    ], 'Os nutrientes voltam para o solo e a planta usa de novo.'), 'A energia vem do Sol; os nutrientes vêm do solo.'),
    () => figura(cadeia([
      { e: '🌿', n: 'folha', papel: 'produtor' },
      { f: 'lagarta', n: 'lagarta', papel: 'consumidor primário' },
      { f: 'passarinho', n: 'bem-te-vi', papel: 'consumidor secundário' },
    ], 'Quando morrem → 🍄 🦠 decompositores'), 'Lendo a cadeia: a seta aponta para quem come.'),
  ],
};
