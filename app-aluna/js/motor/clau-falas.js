// Falas da Clau por situação (frases curtas e encorajadoras). Calibrar = editar os bancos.
const ACERTO = ['Isso mesmo!', 'Mandou bem!', 'Arrasou!', 'Certinho!', 'Muito bem!', 'É isso aí!', 'Acertou em cheio!', 'Show!', 'Perfeito!', 'Uau!',
  'Excelente!', 'Incrível!', 'Fantástico!', 'Maravilha!', 'Você é fera!', 'Pensou direitinho!', 'Continue assim!', 'Você está ficando craque!', 'Assim que se faz!', 'Que orgulho de você!'];
const SEQUENCIA = ['Que sequência! Você está voando! 🚀', 'Mais uma! Você está pegando fogo! 🔥', 'Já são {n} seguidas! Incrível!', 'Não para mais! {n} acertos seguidos! 🌟'];
const ERRO = ['Quase! Vamos entender juntas.', 'Tudo bem errar, é assim que se aprende!', 'Não foi dessa vez, mas olha só:', 'Calma, vamos ver o que aconteceu.'];
const ERROS_SEGUIDOS = ['Duas seguidas difíceis, mas você consegue! Respire e leia com calma. 💪', 'Esse assunto é desafiador mesmo. Leia a explicação com carinho e tente de novo!', 'Eu acredito em você! Vamos devagar, uma de cada vez. 🦉'];
const PAUSA = ['Que bom te ver de novo! Senti sua falta! 🦉', 'Você voltou! Vamos retomar com calma?', 'Oi, sumida! Bora relembrar o que você já sabe? 📚'];
const SEQUENCIA_DIAS = ['Já são <strong>{n} dias seguidos</strong> estudando! Que orgulho! 🔥', '<strong>{n} dias seguidos!</strong> Você é uma campeã! 🏅'];
const SAUDACAO = ['Bora estudar? 📚', 'Pronta para aprender hoje? ✨', 'Vamos juntas? 🦉'];

const sortear = (l, azar = Math.random()) => l[Math.floor(azar * l.length)];
const com = (t, n) => t.replace('{n}', n);

// Elogio do acerto sem repetir os 8 últimos.
const ultimos = [];
export function elogio(azar) {
  const e = sortear(ACERTO.filter((x) => !ultimos.includes(x)), azar);
  ultimos.push(e);
  if (ultimos.length > 8) ultimos.shift();
  return e;
}

// Reação a uma resposta. `seq` = acertos seguidos; `errosSeg` = erros seguidos (contando este).
export function reacao(certa, seq = 0, errosSeg = 0, azar) {
  if (certa) {
    if (seq >= 5 && seq % 5 === 0) return { exp: 'festa', texto: com(sortear(SEQUENCIA, azar), seq) };
    if (seq >= 3) return { exp: 'festa', texto: elogio(azar) };
    return { exp: 'feliz', texto: elogio(azar) };
  }
  if (errosSeg >= 2) return { exp: 'incentivando', texto: sortear(ERROS_SEGUIDOS, azar) };
  return { exp: 'triste', texto: sortear(ERRO, azar) };
}

// Boas-vindas da tela inicial: depende de quantos dias ficou sem estudar e da sequência atual.
export function saudacao(nome, diasSemEstudar, sequencia, azar) {
  if (diasSemEstudar >= 3) return { exp: 'surpresa', texto: `<strong>${nome}</strong>! ${sortear(PAUSA, azar)}` };
  if (sequencia >= 3) return { exp: 'festa', texto: `Oi, <strong>${nome}</strong>! ${com(sortear(SEQUENCIA_DIAS, azar), sequencia)}` };
  return { exp: 'feliz', texto: `Oi, <strong>${nome}</strong>! ${sortear(SAUDACAO, azar)}` };
}
