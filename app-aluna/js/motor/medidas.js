// Laboratório de medidas (#medidas, EF05MA19 · EF04MA22 · EF04MA23): régua, balança, jarra, termômetro e relógio.
// Cada rodada pede uma medida escrita de outro jeito (ex.: 1,5 kg) e a aluna mexe no instrumento até chegar nela.
// Valores sempre inteiros: régua (10 cm) em mm, balança em g, jarra em mL, termômetro em °C, relógio em minutos (0–719).
// Situações iguais às do livro (roteiros/material-sala/ma-medidas.md): calibrar aqui.
import { embaralhar } from '../util/sorteio.js';

export const RODADAS_MEDIDAS = 10; // 2 de cada instrumento
export const INSTRUMENTOS = ['regua', 'balanca', 'jarra', 'termometro', 'relogio'];
export const LIMITES = { regua: [0, 100], balanca: [0, 5000], jarra: [0, 2000], termometro: [0, 45], relogio: [0, 720] };
export const PESOS = [1000, 500, 200, 100];
export const COPO = 250;

const escolher = (lista, al) => lista[Math.floor(al() * lista.length)];
const entre = (a, b, al) => a + Math.floor(al() * (b - a + 1));
const NB = ' ';
export const milhar = (n) => (n >= 1000 ? `${Math.floor(n / 1000)}${NB}${String(n % 1000).padStart(3, '0')}` : String(n));
export const hora = (min) => { const h = Math.floor(min / 60) % 24; const m = min % 60; return `${h}h${m ? String(m).padStart(2, '0') : ''}`; };
const mostrador = (v) => { const m = ((v % 720) + 720) % 720; return hora(m).replace(/^0h/, '12h'); };

export function formatar(tipo, v) {
  if (tipo === 'regua') return `${Math.floor(v / 10)} cm e ${v % 10} mm (${v} mm)`;
  if (tipo === 'balanca') return v >= 1000 && v % 1000 ? `${Math.floor(v / 1000)} kg e ${v % 1000} g (${milhar(v)} g)` : `${milhar(v)} g`;
  if (tipo === 'jarra') return `${milhar(v)} mL`;
  if (tipo === 'termometro') return `${v} °C`;
  return mostrador(v);
}

const OBJETOS = ['✏️ O lápis', '🖍️ O giz de cera', '🔑 A chave', '🐛 A lagarta', '🥕 A cenoura', '🖌️ O pincel'];
function regua(al) {
  const cm = entre(2, 9, al);
  const forma = escolher(['cm-mm', 'mm', 'meio'], al);
  const mm = forma === 'meio' ? 5 : entre(1, 9, al);
  const alvo = cm * 10 + mm;
  const medida = { 'cm-mm': `${cm} cm e ${mm} mm`, mm: `${alvo} mm`, meio: `${cm},5 cm` }[forma];
  const exp = forma === 'mm' ? `1 cm = 10 mm. ${alvo} mm = ${cm * 10} mm + ${mm} mm = ${cm} cm e ${mm} mm.`
    : `1 cm = 10 mm${forma === 'meio' ? ' e meio centímetro = 5 mm' : ''}. ${medida} = ${cm * 10} mm + ${mm} mm = ${alvo} mm.`;
  return { tipo: 'regua', alvo, inicio: 0, pedido: `${escolher(OBJETOS, al)} mede **${medida}**. Pinte a fita da régua até essa medida.`, exp };
}

const COMPRAS = ['🍎 maçãs', '🥔 batatas', '🍚 arroz', '🧀 queijo', '🥩 carne', '🍌 bananas'];
function balanca(al) {
  const forma = escolher(['kg-g', 'decimal', 'g', 'soma'], al);
  if (forma === 'soma') {
    const a = entre(2, 6, al) * 100;
    const b = entre(2, 9, al) * 100;
    return { tipo: 'balanca', alvo: a + b, inicio: 0, emoji: '🍱', pedido: `Duas refeições: uma de **${a} g** e outra de **${b} g**. Ponha os pesos das duas juntas na balança.`,
      exp: `${a} g + ${b} g = ${milhar(a + b)} g${a + b >= 1000 ? ` (1 kg = 1${NB}000 g)` : ''}.` };
  }
  const kg = entre(1, 3, al);
  const g = forma === 'decimal' ? 500 : entre(1, 9, al) * 100;
  const alvo = kg * 1000 + g;
  const medida = { 'kg-g': `${kg} kg e ${g} g`, decimal: `${kg},5 kg`, g: `${milhar(alvo)} g` }[forma];
  const exp = forma === 'g' ? `1 kg = 1${NB}000 g. ${milhar(alvo)} g = ${milhar(kg * 1000)} g + ${g} g = ${kg} kg e ${g} g.`
    : `1 kg = 1${NB}000 g${forma === 'decimal' ? ' e meio quilo = 500 g' : ''}. ${medida} = ${milhar(kg * 1000)} g + ${g} g = ${milhar(alvo)} g.`;
  const compra = escolher(COMPRAS, al);
  return { tipo: 'balanca', alvo, inicio: 0, emoji: compra.split(' ')[0], pedido: `A Clau quer **${medida}** de ${compra}. Ponha os pesos na balança.`, exp };
}

const LITROS = [[250, '¼ L (um quarto de litro)', '1 L = 1 000 mL e ¼ L = 250 mL.'], [500, '½ L (meio litro)', '1 L = 1 000 mL e ½ L = 500 mL.'],
  [500, '0,5 L', '0,5 L é meio litro: 1 000 mL ÷ 2 = 500 mL.'], [1000, '1 L', '1 L = 1 000 mL.'],
  [1250, '1 L e 250 mL', '1 L = 1 000 mL. 1 000 mL + 250 mL = 1 250 mL.'], [1500, '1,5 L', '1,5 L é 1 L e meio: 1 000 mL + 500 mL = 1 500 mL.'],
  [1500, '1 L e meio', '1 L e meio: 1 000 mL + 500 mL = 1 500 mL.'], [1750, '1 L e 750 mL', '1 L = 1 000 mL. 1 000 mL + 750 mL = 1 750 mL.'],
  [2000, '2 L', '1 L = 1 000 mL, então 2 L = 2 000 mL.']];
function jarra(al) {
  if (al() < 0.35) {
    const tomou = escolher([250, 500, 750, 1000], al);
    return { tipo: 'jarra', alvo: 2000 - tomou, inicio: 2000, pedido: `A jarra tem **2 L** de suco. A Lia tomou **${milhar(tomou)} mL**. Tire os copos e deixe só o que sobrou.`,
      exp: `2 L = 2${NB}000 mL. 2${NB}000 mL − ${milhar(tomou)} mL = ${milhar(2000 - tomou)} mL.` };
  }
  const [alvo, medida, exp] = escolher(LITROS, al);
  return { tipo: 'jarra', alvo, inicio: 0, pedido: `Encha a jarra com **${medida}** de água. Cada copo tem 250 mL.`, exp: exp.replace(/(\d) (\d{3})/g, `$1${NB}$2`) };
}

const LUGARES = ['O termômetro de rua da praia marca', 'A temperatura da sala de aula é', 'Num dia frio de inverno, fez', 'Hoje à tarde, a cidade da Clau marcou'];
function termometro(al) {
  const forma = escolher(['direto', 'febre', 'subiu', 'desceu'], al);
  const leitura = (t) => `Cada risquinho vale 1 °C e os números vão de 5 em 5: ${t} °C fica ${t % 5 ? `${t % 5} risquinho${t % 5 > 1 ? 's' : ''} acima do ${t - (t % 5)}` : 'bem no número'}.`;
  if (forma === 'febre') {
    const t = entre(38, 40, al);
    return { tipo: 'termometro', alvo: t, inicio: 0, pedido: `A Ana está de cama. O termômetro dela marcou **${t} °C**. Mostre essa temperatura.`,
      exp: `${leitura(t)} O corpo fica perto de 36 °C; ${t} °C é febre!` };
  }
  if (forma === 'direto') {
    const t = entre(12, 36, al);
    return { tipo: 'termometro', alvo: t, inicio: 0, pedido: `${escolher(LUGARES, al)} **${t} °C**. Mostre essa temperatura.`, exp: leitura(t) };
  }
  const a = entre(14, 30, al);
  const d = entre(3, 9, al);
  const alvo = forma === 'subiu' ? a + d : a - d;
  return { tipo: 'termometro', alvo, inicio: a, exp: `${a} ${forma === 'subiu' ? '+' : '−'} ${d} = ${alvo} °C. ${leitura(alvo)}`,
    pedido: forma === 'subiu' ? `De manhã fazia **${a} °C**. À tarde esquentou **${d} graus**. Mostre a temperatura da tarde.`
      : `À tarde fazia **${a} °C**. À noite esfriou **${d} graus**. Mostre a temperatura da noite.` };
}

const DURACOES = [[15, 'um quarto de hora (15 min)'], [30, 'meia hora (30 min)'], [45, '45 minutos'], [60, '1 hora'], [90, '1 hora e meia (90 min)']];
const ATIVIDADES = ['O 1º tempo do jogo de futebol começou às', 'A aula de natação começou às', 'O filme começou às', 'O bolo foi ao forno às', 'O recreio começou às'];
const ponteiros = (min) => {
  const m = min % 60;
  const h = Math.floor(min / 60) % 12 || 12;
  return `o ponteiro pequeno (das horas) fica ${m ? `entre o ${h} e o ${h % 12 + 1}` : `no ${h}`} e o grande (dos minutos) no ${m / 5 || 12}${m ? ` (${m / 5} × 5 = ${m} min)` : ''}`;
};
const noite = (min) => (min >= 13 * 60 ? ` No relógio de ponteiros, ${hora(min)} aparece como ${hora(min - 720)}.` : '');
function relogio(al) {
  const forma = escolher(['direto', 'duracao', 'duracao', 'acordar'], al);
  let alvo; let pedido; let exp;
  if (forma === 'direto') {
    alvo = entre(1, 12, al) * 60 + entre(0, 11, al) * 5;
    pedido = `Coloque os ponteiros em **${hora(alvo)}**.`;
    exp = `Em ${hora(alvo)}, ${ponteiros(alvo)}.`;
  } else if (forma === 'duracao') {
    const inicio = entre(7 * 4, 19 * 4, al) * 15;
    const [d, nome] = escolher(DURACOES, al);
    alvo = inicio + d;
    pedido = `${escolher(ATIVIDADES, al)} **${hora(inicio)}** e durou **${nome}**. Marque a hora em que terminou.`;
    exp = `${hora(inicio)} + ${d} min = ${hora(alvo)}.${noite(alvo)} Em ${hora(alvo % 720 || 720)}, ${ponteiros(alvo)}.`;
  } else {
    const chegada = escolher([7 * 60, 7 * 60 + 30, 8 * 60], al);
    const arrumar = escolher([30, 45], al);
    const caminho = escolher([15, 30], al);
    alvo = chegada - arrumar - caminho;
    pedido = `O portão da escola fecha às **${hora(chegada)}**. A Camila leva **${arrumar} min** para se arrumar e **${caminho} min** até a escola. A que horas ela deve acordar?`;
    exp = `${arrumar} + ${caminho} = ${arrumar + caminho} min. ${hora(chegada)} − ${arrumar + caminho} min = ${hora(alvo)}. Em ${hora(alvo)}, ${ponteiros(alvo)}.`;
  }
  return { tipo: 'relogio', alvo, inicio: 0, pedido, exp };
}

const SORTEAR = { regua, balanca, jarra, termometro, relogio };
export const sortearMedida = (tipo, al = Math.random) => SORTEAR[tipo](al);
export const montarRodadaMedidas = (al = Math.random) => embaralhar([...INSTRUMENTOS, ...INSTRUMENTOS], al).map((t) => sortearMedida(t, al));

// Valor novo depois de um botão: o relógio dá a volta; os outros param no começo/fim da escala.
export function mover(tipo, v, d) {
  if (tipo === 'relogio') return (((v + d) % 720) + 720) % 720;
  const [min, max] = LIMITES[tipo];
  return Math.min(max, Math.max(min, v + d));
}
export const conferirMedida = (x, v) => (x.tipo === 'relogio' ? ((v % 720) + 720) % 720 === x.alvo % 720 : v === x.alvo);
export const explicarMedida = (x, v) => `${x.exp}${conferirMedida(x, v) ? '' : ` Você marcou ${formatar(x.tipo, v)}.`}`;
