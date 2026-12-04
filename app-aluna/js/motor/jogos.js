// Jogos rápidos (60 segundos): "Decida rápido" e contas contra o relógio.
// Cada jogo sorteia um item: { pergunta, opcoes, certa, explica }. As listas ficam em fichas-jogos.js.
import { PRONOMES, TONICAS, ANIMAIS, NASCIMENTO, AM_AO, DIREITO_DEVER } from './fichas-jogos.js';
import { conjugar, TEMPOS, PREFIXO_SUB, PESSOAS } from './conjugar.js';
import { VERBOS } from './modelos-verbos.js';

export const SEGUNDOS = 60;

// Sílaba tônica: 'ja-NE-la' → { palavra: 'janela', tipo: 'Paroxítona', silabas: 'ja-NE-la' }.
const TIPOS_TONICA = ['Oxítona', 'Paroxítona', 'Proparoxítona'];
export function lerTonica(txt) {
  const sil = txt.split('-');
  const i = sil.findIndex((s) => s === s.toUpperCase() && s !== s.toLowerCase());
  return { palavra: txt.replace(/-/g, '').toLowerCase(), tipo: TIPOS_TONICA[sil.length - 1 - i], silabas: txt };
}

const listaDe = (ficha) => Object.entries(ficha).flatMap(([tipo, l]) => l.map((x) => [x, tipo]));
const TODOS_ANIMAIS = Object.entries(ANIMAIS).flatMap(([g, d]) => d.animais.map((a) => [a, g, d.vertebrado]));

const sortearItem = (s, lista) => s.escolher(lista);

// Indicativo ou subjuntivo: forma conjugada de um verbo estudado.
function itemModo(s) {
  const inf = s.escolher([...VERBOS.ar, ...VERBOS.er, ...VERBOS.ir, ...VERBOS.aux, 'pôr']);
  // Metade das vezes subjuntivo (senão o indicativo, com 6 tempos, apareceria quase sempre).
  const modo = s.inteiro(0, 1) ? 'sub' : 'ind';
  const tempo = s.escolher(Object.keys(TEMPOS).filter((t) => t.startsWith(modo)));
  const p = s.inteiro(0, 5);
  const sub = tempo.startsWith('sub');
  const forma = `${sub ? `${PREFIXO_SUB[tempo]} ` : ''}${PESSOAS[p]} ${conjugar(inf, tempo, p)}`;
  return {
    pergunta: `<strong>${forma}</strong>`, opcoes: ['Indicativo', 'Subjuntivo'], certa: sub ? 'Subjuntivo' : 'Indicativo',
    explica: `“${forma}”: verbo ${inf}, ${TEMPOS[tempo]}.`,
  };
}

// Contas de cabeça: tabuada, adição, subtração, divisão exata e porcentagem fácil.
function itemConta(s) {
  const tipo = s.escolher(['x', 'x', '+', '-', '÷', '%']);
  let conta, certa, perto;
  if (tipo === 'x') { const a = s.inteiro(2, 10); const b = s.inteiro(2, 10); conta = `${a} × ${b}`; certa = a * b; perto = [a * (b + 1), a * (b - 1)]; }
  if (tipo === '+') { const a = s.inteiro(12, 89); const b = s.inteiro(12, 89); conta = `${a} + ${b}`; certa = a + b; perto = [certa + 10, certa - 1]; }
  if (tipo === '-') { const a = s.inteiro(40, 99); const b = s.inteiro(11, a - 5); conta = `${a} − ${b}`; certa = a - b; perto = [certa + 10, certa + 1]; }
  if (tipo === '÷') { const b = s.inteiro(2, 9); certa = s.inteiro(2, 10); conta = `${certa * b} ÷ ${b}`; perto = [certa + 1, certa - 1]; }
  if (tipo === '%') {
    const pc = s.escolher([10, 25, 50, 75]);
    const n = s.escolher([20, 40, 80, 100, 120, 200, 400]);
    conta = `${pc}% de ${n}`; certa = (n * pc) / 100; perto = [n / 10 === certa ? n / 2 : n / 10, certa + 10];
  }
  const opcoes = [...new Set([certa, ...perto].filter((x) => x >= 0 && Number.isInteger(x)))].map(String);
  if (opcoes.length < 3) opcoes.push(String(certa + 2));
  return { pergunta: `<strong>${conta}</strong> = ?`, opcoes, certa: String(certa), explica: `${conta} = ${certa}` };
}

export const JOGOS = [
  {
    id: 'pronomes', materia: 'portugues', icone: '👤', titulo: 'Reto ou oblíquo?', precisa: ['lp-pronomes-retos', 'lp-pronomes-obliquos'],
    gerar: (s) => { const [p, t] = sortearItem(s, listaDe(PRONOMES)); return { pergunta: `O pronome <strong>${p}</strong> é…`, opcoes: Object.keys(PRONOMES), certa: t, explica: `“${p}” é pronome do caso ${t.toLowerCase()}.` }; },
  },
  {
    id: 'modos', materia: 'portugues', icone: '🔤', titulo: 'Indicativo ou subjuntivo?', precisa: ['lp-verbos', 'lp-verbos-1conj', 'lp-verbos-2conj', 'lp-verbos-3conj'],
    gerar: itemModo,
  },
  {
    id: 'tonica', materia: 'portugues', icone: '🗣️', titulo: 'Oxítona, paroxítona ou proparoxítona?', precisa: ['lp-silaba-tonica'],
    gerar: (s) => { const t = lerTonica(s.escolher(TONICAS)); return { pergunta: `<strong>${t.palavra}</strong>`, opcoes: TIPOS_TONICA, certa: t.tipo, explica: `${t.silabas}: a sílaba forte é a que está em maiúsculas.` }; },
  },
  {
    id: 'am-ao', materia: 'portugues', icone: '⏳', titulo: 'AM ou ÃO?', precisa: ['lp-am-ao'],
    gerar: (s) => { const [f, t] = s.escolher(listaDe(AM_AO)); const tempo = t === 'AM' ? 'passado' : 'futuro'; return { pergunta: f.replace('___', '<strong>___</strong>'), opcoes: Object.keys(AM_AO), certa: t, explica: `${f.replace('___', t.toLowerCase())} A frase fala do ${tempo}: ${t}.` }; },
  },
  {
    id: 'direito-dever', materia: 'historia', icone: '⚖️', titulo: 'Direito ou dever?', precisa: ['hi-constituicao'],
    gerar: (s) => { const [a, t] = s.escolher(listaDe(DIREITO_DEVER)); return { pergunta: `<strong>${a[0].toUpperCase() + a.slice(1)}</strong> é um…`, opcoes: Object.keys(DIREITO_DEVER), certa: t, explica: t === 'Direito' ? `${a[0].toUpperCase() + a.slice(1)}: é o que a sociedade e o governo devem nos garantir.` : `${a[0].toUpperCase() + a.slice(1)}: é o que cada um deve cumprir para vivermos bem juntos.` }; },
  },
  {
    id: 'contas', materia: 'matematica', icone: '⏱️', titulo: 'Contas em 60 segundos', precisa: ['ma-quatro-operacoes'],
    gerar: itemConta,
  },
  {
    id: 'vertebrados', materia: 'ciencias', icone: '🦴', titulo: 'Vertebrado ou invertebrado?', precisa: ['ci-vertebrados', 'ci-invertebrados'],
    gerar: (s) => { const [a, g, v] = s.escolher(TODOS_ANIMAIS); const c = v ? 'Vertebrado' : 'Invertebrado'; return { pergunta: `<strong>${a}</strong>`, opcoes: ['Vertebrado', 'Invertebrado'], certa: c, explica: `${a}: grupo dos ${g.toLowerCase()}, ${v ? 'tem' : 'não tem'} coluna vertebral.` }; },
  },
  {
    id: 'nascimento', materia: 'ciencias', icone: '🥚', titulo: 'Ovíparo ou vivíparo?', precisa: ['ci-animais-grupos'],
    gerar: (s) => { const [a, t] = s.escolher(listaDe(NASCIMENTO)); return { pergunta: `<strong>${a}</strong>`, opcoes: Object.keys(NASCIMENTO), certa: t, explica: `${a}: ${t === 'Ovíparo' ? 'nasce de ovo' : 'se desenvolve na barriga da mãe'}.` }; },
  },
];

export const jogo = (id) => JOGOS.find((j) => j.id === id);
// Jogos liberados de uma matéria (pelo menos um assunto de "precisa" disponível).
export const jogosDaMateria = (mid, disponivel) => JOGOS.filter((j) => j.materia === mid && j.precisa.some(disponivel));

// Recorde (maior número de acertos). Devolve true quando bateu o recorde.
export function registrarRecorde(estado, id, pontos) {
  const r = (estado.recordes ||= {});
  const bateu = pontos > (r[id] || 0);
  if (bateu) r[id] = pontos;
  return bateu;
}

// Memória dos animais: um animal de cada grupo, sorteado (pares animal ↔ grupo, sem repetir grupo).
export function paresAnimais(s, n = 6) {
  const grupos = Object.keys(ANIMAIS);
  const escolhidos = [];
  while (escolhidos.length < Math.min(n, grupos.length)) {
    const g = s.escolher(grupos);
    if (!escolhidos.includes(g)) escolhidos.push(g);
  }
  return escolhidos.map((g) => [s.escolher(ANIMAIS[g].animais), g]);
}
