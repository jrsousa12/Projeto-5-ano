// Fichas do jogo "Ligue os pronomes" (#ligar/pronomes). **Calibrar aqui**, não no motor (ligar-pares.js).
// Cada par: [esquerda, direita]. Numa rodada, nenhum lado se repete (conferido em tests/ligar.test.js).

// Pronome reto ↔ pessoa do discurso (lp-pronomes-retos).
export const PESSOAS = [
  ['eu', '1ª pessoa do singular'], ['tu', '2ª pessoa do singular'], ['ele / ela', '3ª pessoa do singular'],
  ['nós', '1ª pessoa do plural'], ['vós', '2ª pessoa do plural'], ['eles / elas', '3ª pessoa do plural'],
];

// Reto ↔ oblíquo da mesma pessoa (lp-pronomes-obliquos). Sem "lhe", "se", "si" e "consigo",
// que servem para mais de um reto (a rodada ficaria com duas respostas certas).
export const RETO_OBLIQUO = {
  eu: ['me', 'mim', 'comigo'], tu: ['te', 'ti', 'contigo'], ele: ['o'], ela: ['a'],
  nós: ['nos', 'conosco'], vós: ['vos', 'convosco'], eles: ['os'], elas: ['as'],
};

// Pronome de tratamento ↔ com quem usar (lp-pronomes-tratamento), como no conteúdo do assunto.
export const TRATAMENTO = [
  ['você', 'um amigo ou colega'], ['o senhor / a senhora', 'uma pessoa mais velha'],
  ['Vossa Excelência', 'uma autoridade alta (presidente, governador)'],
  ['Vossa Senhoria', 'uma carta formal para a direção da escola'],
  ['Dona', 'antes do nome de uma senhora (Dona Márcia)'],
];

// Pronome de tratamento ↔ abreviação (lp-pronomes-tratamento).
export const ABREVIACOES = [['Vossa Senhoria', 'V. S.ª'], ['Vossa Excelência', 'V. Ex.ª'], ['Senhor', 'Sr.']];
