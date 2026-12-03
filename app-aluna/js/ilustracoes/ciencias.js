// Ilustrações das lições de Ciências: uma por cartão (na ordem dos cartões do JSON).
// Calibrar aqui: trocar bichos, legendas ou a peça do kit. null = cartão sem figura.
import { grupos, cadeia, tabela, desenhos, figura } from './kit.js';

export const CIENCIAS = {
  'ci-animais-grupos': [
    () => figura(grupos([
      { t: '🌱 Planta', b: [{ e: '🌳', n: 'árvore' }, { e: '☀️', n: 'luz do Sol' }], nota: 'Produz o próprio alimento.' },
      { t: '🐾 Animal', b: [{ e: '🐄', n: 'vaca' }, { e: '🌿', n: 'capim' }], nota: 'Precisa comer outros seres vivos.' },
    ]), 'Plantas fazem o próprio alimento; animais precisam se alimentar.'),
    () => figura(grupos([
      { t: 'Terrestres', b: [{ e: '🐂', n: 'boi' }, { e: '🦁', n: 'leão' }, { e: '🐍', n: 'serpente' }, { e: '🐺', n: 'lobo' }] },
      { t: 'Aquáticos', b: [{ e: '🐟', n: 'peixe' }, { e: '🐋', n: 'baleia' }, { e: '🦭', n: 'foca' }, { e: '🦑', n: 'lula' }] },
      { t: 'Água e terra', b: [{ e: '🐸', n: 'sapo' }], nota: 'Parte da vida na água, parte na terra.' },
    ]), 'Hábitat: onde cada animal vive.'),
    () => figura(grupos([
      { t: 'Locomoção', b: [{ e: '🐦', n: 'voa' }, { e: '🐟', n: 'nada' }, { e: '🐎', n: 'corre' }, { e: '🐸', n: 'pula' }, { e: '🐍', n: 'se arrasta' }] },
      { t: 'Comunicação', b: [{ e: '🐺', n: 'uiva' }, { e: '🐕', n: 'late' }, { e: '🐄', n: 'muge' }] },
    ]), 'Como os animais se movem e se comunicam.'),
    () => figura(grupos([
      { t: 'Ovíparos', b: [{ e: '🥚', n: 'ovo' }, { e: '🐢', n: 'tartaruga' }], nota: 'O filhote se desenvolve dentro do ovo.' },
      { t: 'Vivíparos', b: [{ e: '🐕', n: 'cadela' }, { e: '🐶', n: 'filhote' }], nota: 'O filhote se desenvolve dentro do corpo da mãe.' },
    ]), 'Ovíparo nasce do ovo; vivíparo, da barriga da mãe.'),
    () => figura(grupos([
      { t: 'Invertebrados', b: [{ e: '🐝', n: 'abelha' }, { d: 'minhoca', n: 'minhoca' }, { e: '🐙', n: 'polvo' }], nota: 'Sem coluna vertebral.' },
      { t: 'Vertebrados', b: [{ e: '🐟', n: 'peixe' }, { e: '🐸', n: 'sapo' }, { e: '🐊', n: 'jacaré' }, { e: '🐦', n: 'ave' }, { e: '🐕', n: 'cão' }], nota: 'Com coluna vertebral.' },
    ]), 'A Zoologia divide os animais em dois grandes grupos.'),
  ],
  'ci-invertebrados': [
    () => figura(grupos([
      { t: 'Artrópodes', b: [{ e: '🐝', n: 'abelha' }] },
      { t: 'Moluscos', b: [{ e: '🐙', n: 'polvo' }] },
      { t: 'Nematódeos', b: [{ d: 'lombriga', n: 'lombriga' }] },
      { t: 'Anelídeos', b: [{ d: 'minhoca', n: 'minhoca' }] },
      { t: 'Equinodermos', b: [{ d: 'estrela', n: 'estrela-do-mar' }] },
    ]), 'Cinco grupos de invertebrados: nenhum tem coluna vertebral nem ossos.'),
    () => figura(grupos([
      { t: 'Insetos', b: [{ e: '🐝', n: 'abelha' }, { e: '🦋', n: 'borboleta' }, { e: '🐜', n: 'formiga' }] },
      { t: 'Aracnídeos', b: [{ e: '🕷️', n: 'aranha' }, { e: '🦂', n: 'escorpião' }] },
      { t: 'Crustáceos', b: [{ e: '🦀', n: 'siri' }, { e: '🦐', n: 'camarão' }] },
    ]), 'Artrópodes: corpo articulado, com pernas e antenas.'),
    () => figura(grupos([
      { t: 'Com concha', b: [{ e: '🦪', n: 'ostra' }, { e: '🐚', n: 'concha de marisco' }], nota: 'A tridacna também tem concha.' },
      { t: 'Sem concha', b: [{ e: '🐙', n: 'polvo' }, { d: 'lesma', n: 'lesma' }] },
    ]), 'Moluscos: corpo mole, com ou sem concha.'),
    () => figura(desenhos([
      { d: 'lombriga', n: 'Nematódeo (lombriga): corpo liso, pontas finas' },
      { d: 'minhoca', n: 'Anelídeo (minhoca): corpo dividido em anéis' },
    ]), 'Os dois são chamados de vermes. Repare nos anéis da minhoca!'),
    () => figura(desenhos([
      { d: 'estrela', n: 'estrela-do-mar' },
      { d: 'ourico', n: 'ouriço-do-mar' },
    ]), 'Equinodermos: só vivem no mar 🌊 e têm o corpo com espinhos.'),
  ],
  'ci-vertebrados': [
    () => figura(desenhos([{ d: 'coluna', n: 'Todo vertebrado tem crânio e coluna vertebral' }]),
      'A coluna vertebral é feita de pequenos ossos: as vértebras.'),
    () => figura(grupos([
      { t: 'Peixes 🐟', b: [{ e: '🐟', n: 'peixe' }], nota: 'Escamas ou pele lisa · nadadeiras · brânquias · ovos sem casca.' },
      { t: 'Anfíbios 🐸', b: [{ e: '🐸', n: 'perereca' }], nota: 'Pele lisa · filhote na água (brânquias) · adulto na terra (pulmões e pele).' },
    ]), 'Peixes e anfíbios põem ovos sem casca e dependem da água.'),
    () => figura(grupos([
      { t: 'Répteis 🐊', b: [{ e: '🐊', n: 'jacaré' }, { e: '🐢', n: 'tartaruga' }, { e: '🐍', n: 'serpente' }], nota: 'Escamas, couraça ou carapaça · pulmões · ovos com casca.' },
      { t: 'Aves 🐦', b: [{ e: '🐦', n: 'gaivota' }, { e: '🐔', n: 'galinha' }], nota: 'Penas · bico · dois pés · pulmões · ovos com casca.' },
    ]), 'Répteis e aves respiram por pulmões e põem ovos com casca.'),
    () => figura(grupos([
      { t: 'Mamíferos', b: [{ e: '🐕', n: 'cão' }, { e: '🐈', n: 'gato' }, { e: '🧒', n: 'ser humano' }, { e: '🐋', n: 'baleia' }],
        nota: 'Pelos · pulmões · desenvolvem-se no corpo da mãe · mamam quando filhotes.' },
    ]), 'O ser humano também é mamífero.'),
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
      { t: 'Herbívoros', b: [{ e: '🐂', n: 'boi' }, { e: '🐎', n: 'cavalo' }, { e: '🐑', n: 'carneiro' }, { e: '🦗', n: 'gafanhoto' }], nota: 'Comem plantas.' },
      { t: 'Carnívoros', b: [{ e: '🐆', n: 'onça' }, { e: '🦁', n: 'leão' }, { e: '🐊', n: 'jacaré' }], nota: 'Comem outros animais.' },
      { t: 'Onívoros', b: [{ e: '🧒', n: 'ser humano' }, { e: '🐖', n: 'porco' }, { e: '🐔', n: 'galinha' }], nota: 'Comem plantas e animais.' },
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
      { e: '🐛', n: 'lagarta', papel: 'consumidor primário' },
      { e: '🐦', n: 'passarinho', papel: 'consumidor secundário' },
    ], 'Quando morrem → 🍄 🦠 decompositores'), 'Lendo a cadeia: a seta aponta para quem come.'),
  ],
};
