// Diagnóstico por descritor do Saeb (funções puras, sem tela): 2 questões por descritor.
// A 1ª é média; acertou → a 2ª é difícil; errou → a 2ª é fácil. Bloco = até 6 descritores (12 questões).
import { embaralhar } from '../util/sorteio.js';
import { DESCRITORES, REGRAS } from './fichas-saeb.js';
import { descritorDe } from './saeb.js';
import { MATERIAS_BLOCO, PARTIDAS } from './fichas-diagnostico.js';

const POR_BLOCO = 6;
const PREFERENCIA = { 1: [1, 2, 3], 2: [2, 1, 3], 3: [3, 2, 1] }; // sem questão do nível, vale a do mais próximo

// Blocos possíveis com os assuntos liberados: [{ id: 'ma1', cods, nome, icone, materia }].
export function blocos(liberado = () => true) {
  const cobertos = new Set(Object.entries(REGRAS).filter(([aid]) => liberado(aid)).flatMap(([, rs]) => rs.map((r) => r.d)));
  return MATERIAS_BLOCO.flatMap((m) => {
    const cods = DESCRITORES.map((d) => d.cod).filter((c) => c.startsWith(m.sigla) && cobertos.has(c));
    const partes = Math.ceil(cods.length / POR_BLOCO);
    return Array.from({ length: partes }, (_, i) => ({
      ...m, id: `${m.id}${i + 1}`, nome: partes > 1 ? `${m.nome} (parte ${i + 1})` : m.nome,
      cods: cods.slice(i * POR_BLOCO, (i + 1) * POR_BLOCO),
    }));
  });
}

export const blocoFeito = (estado, bloco) => bloco.cods.every((c) => estado.diagnostico.resultados[c]);

// Questões escritas agrupadas: { cod: [{ q, aid }] }.
export function porDescritor(grupos) {
  const mapa = {};
  for (const { aid, questoes } of grupos) {
    for (const q of questoes) {
      const cod = q.nivel ? descritorDe(q, aid) : null;
      if (cod) (mapa[cod] ||= []).push({ q, aid });
    }
  }
  return mapa;
}

// Melhor questão para o nível: evita V ou F (fácil de chutar), as já vistas e o texto já usado.
function escolher(lista, nivel, fora, estado, aleatorio) {
  const peso = ({ q }) => PREFERENCIA[nivel].indexOf(q.nivel) * 8 + (q.tipo === 'vf' ? 4 : 0)
    + (fora && q.texto && q.texto === fora.q.texto ? 2 : 0) + (estado.questoes[q.id] ? 1 : 0);
  const x = embaralhar(lista.filter((y) => y.q.id !== fora?.q.id), aleatorio).sort((a, b) => peso(a) - peso(b))[0];
  return x;
}

function opcoesDe(lista, estado, aleatorio) {
  const media = escolher(lista, 2, null, estado, aleatorio);
  const item = (x) => ({ id: x.q.id, assunto: x.aid });
  return { 1: item(escolher(lista, 1, media, estado, aleatorio)), 2: item(media), 3: item(escolher(lista, 3, media, estado, aleatorio)) };
}

// Começa um bloco. Descritor com menos de 2 questões fica de fora.
export function iniciarBloco(bloco, questoes, estado, aleatorio = Math.random) {
  const cods = embaralhar(bloco.cods.filter((c) => (questoes[c] || []).length >= 2), aleatorio);
  return { bloco: bloco.id, cods, opcoes: Object.fromEntries(cods.map((c) => [c, opcoesDe(questoes[c], estado, aleatorio)])), respostas: [] };
}

export const totalDoBloco = (r) => r.cods.length * 2;

// Próxima questão: { cod, id, assunto } ou null no fim. Primeiro todas as médias, depois a 2ª de cada descritor.
export function proxima(r) {
  const i = r.respostas.length;
  const n = r.cods.length;
  if (i >= n * 2) return null;
  const cod = r.cods[i % n];
  const nivel = i < n ? 2 : r.respostas[i - n].certa ? 3 : 1;
  return { cod, ...r.opcoes[cod][nivel] };
}

// Rodada guardada ainda serve? (uma questão pode ter saído do app depois que a aluna parou)
export const rodadaServe = (r, questoes) => Boolean(r?.cods?.length)
  && r.cods.every((c) => Object.values(r.opcoes[c]).every((o) => (questoes[c] || []).some((x) => x.q.id === o.id)));

export const pontosDe = (primeira, segunda) => (primeira ? 2 : 0) + (segunda ? 1 : 0);

// Grava o resultado de cada descritor. "inicio" guarda o primeiro diagnóstico, para comparar depois.
export function concluirBloco(estado, r, hoje) {
  const n = r.cods.length;
  const { resultados, andamento } = estado.diagnostico;
  r.cods.forEach((cod, i) => {
    const pts = pontosDe(r.respostas[i].certa, r.respostas[i + n].certa);
    resultados[cod] = { inicio: resultados[cod]?.inicio ?? pts, pts, data: hoje };
  });
  delete andamento[r.bloco];
}

// Resultado dos descritores pedidos, do mais fraco ao mais forte.
export const resultadoDe = (estado, cods) => cods.filter((c) => estado.diagnostico.resultados[c])
  .map((cod) => ({ cod, ...estado.diagnostico.resultados[cod], ...PARTIDAS[estado.diagnostico.resultados[cod].pts] }))
  .sort((a, b) => a.pts - b.pts);
