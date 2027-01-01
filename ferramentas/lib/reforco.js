// Peças do motor do reforço de 2º e 3º ano (ferramentas/reforco.js): ler, filtrar, escolher e converter
// as questões do Ler e Brincar. Funções puras, menos lerFonte. Ficha: ferramentas/fichas/reforco.json.
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import vm from 'node:vm';
import { conferirQuestao as pistas } from './teoria.js';
import { conferirQuestao as contas } from './conferir-contas.js';
import { palavras } from './especialista/comum.js';

export const idTema = (hab) => `rf-${hab.toLowerCase()}`;

// Lê conteudo/lp.js e conteudo/mat.js de lá (um item por linha) numa caixa isolada.
export function lerFonte(pasta) {
  const caixa = vm.createContext({ LB: {} });
  for (const f of ['lp', 'mat']) vm.runInContext(readFileSync(join(pasta, 'conteudo', `${f}.js`), 'utf8'), caixa, { timeout: 5000 });
  return JSON.parse(JSON.stringify([...caixa.LB.lp, ...caixa.LB.mat]));
}

// Regra de lá: em 'operacao' ou com texto, `correta` é o valor; senão, é a posição.
export function posicaoCerta(q) {
  if (q.tipo === 'operacao' || typeof q.correta === 'string') return q.opcoes.findIndex((o) => String(o) === String(q.correta));
  return q.correta;
}

// 'Leia: "texto" Pergunta?' → o texto vai para o quadro de leitura do app.
export function separarTexto(enunciado) {
  const m = enunciado.match(/^Leia(?: o texto| a frase)?: ?"(.{20,})" ([^"]*[?:])$/su);
  return m ? { texto: m[1].trim(), enunciado: m[2].trim() } : { enunciado };
}

export function descritorDoTema(tema, enunciado) {
  const t = enunciado.toLowerCase();
  return (tema.regras || []).find((r) => new RegExp(r.re, 'u').test(t))?.descritor || tema.descritor;
}

// Sinais de conta como no app (×, ÷, −) e explicação sem repetir "Resposta: ..." no fim.
const sinais = (t) => t.replace(/(\d) ?x ?(?=\d)/g, '$1 × ').replace(/(\d) \/ (?=\d)/g, '$1 ÷ ').replace(/(\d) - (?=\d|_)/g, '$1 − ');
// Alternativa que é só um sinal ganha o nome dele: sozinho, o ponto quase some na tela.
const NOMES = { '?': '? (interrogação)', '.': '. (ponto final)', '!': '! (exclamação)', ',': ', (vírgula)', ':': ': (dois-pontos)' };
const limpar = (t) => sinais(t.trim()).replace(/(.) Resposta(?: certa)?: .*$/su, '$1').replace(/([^.])\.\.$/, '$1.');

export function converter(q, tema) {
  const i = posicaoCerta(q);
  const ops = q.opcoes.map((o) => NOMES[o] || sinais(String(o)));
  const partes = separarTexto(sinais(q.enunciado.trim()));
  return {
    id: '', tipo: q.tipo === 'completar' ? 'lacuna' : 'multipla', habilidade: q.habilidadeBNCC, descritor: descritorDoTema(tema, partes.enunciado),
    nivel: q.nivel, ...partes, alternativas: [ops[i], ...ops.filter((_, k) => k !== i)], explicacao: limpar(q.explicacao), origem: q.id,
  };
}

const semPontos = (t) => t.replace(/[\p{P}\s]/gu, '').toLowerCase();
const DESENHO = /\p{Extended_Pictographic}/u;

// Motivo para não usar a questão, ou null. Desenho de lá não existe aqui: só passa se a pergunta já traz os números.
export function motivoFora(q, nova, tema = {}, fora = {}) {
  if (fora[q.id]) return 'barrada na leitura';
  if (tema.excluir && new RegExp(tema.excluir, 'iu').test(nova.enunciado)) return 'fora do tema';
  if (q.figura || (q.apoioVisual && (q.enunciado.match(/\d+/g) || []).length < 2)) return 'precisa do desenho';
  if (DESENHO.test([nova.enunciado, ...nova.alternativas].join(' '))) return 'precisa do desenho';
  const alt = nova.alternativas;
  if (alt.length < 3 || alt.length > 4 || alt.some((a) => !a || a === 'undefined')) return 'formato';
  if (new Set(alt.map((a) => a.trim().toLowerCase())).size !== alt.length) return 'formato';
  if (!nova.explicacao || ![1, 2, 3].includes(nova.nivel)) return 'formato';
  if (nova.tipo === 'lacuna' && !/_{2,}/.test(nova.enunciado)) return 'formato';
  if (contas(nova).length) return 'conta não fecha';
  if (pistas(nova).length) return 'fácil de chutar';
  if (/^Sobre o que/.test(nova.enunciado) && alt.every((a) => /^D[aeo]s? /.test(a))) return 'resposta não combina com a pergunta';
  // Mesma frase só mudando o sinal do fim: a afirmação aceita ".", "?" e "!" (mais de uma certa).
  if (new Set(alt.map(semPontos)).size === 1 && semPontos(alt[0]) && /[.!]$/.test(alt[0]) && !/[,:;—]/.test(alt.join(''))) return 'mais de uma certa';
  if (nova.texto && !/[.!?].+[.!?]/su.test(nova.texto) && /(primeira|segunda|última) frase|frase final/i.test(nova.explicacao)) return 'explicação não combina com o texto';
  return null;
}

// Molde: a pergunta sem números nem trechos entre aspas ("Qual é o dobro de #?").
export const molde = (q) => q.enunciado.toLowerCase().replace(/["'“][^"'”]*["'”]/g, '#').replace(/\d+/g, '#').replace(/[^\p{L}#]+/gu, ' ').trim();

// Ordem sorteada, mas sempre a mesma (o motor pode rodar de novo sem trocar as questões).
const sorte = (t) => [...t].reduce((h, c) => Math.imul(h ^ c.charCodeAt(0), 16777619) >>> 0, 2166136261);
const parecidas = (a, b) => { const n = [...a].filter((x) => b.has(x)).length; return n / (a.size + b.size - n || 1); };

// Escolhe n por nível sem repetir o mesmo molde; faltou num nível, completa com os mais fáceis.
export function escolher(lista, porNivel, porMolde = Infinity) {
  const fila = lista.map((q) => ({ q, m: molde(q), p: new Set(palavras(`${q.texto || ''} ${q.enunciado} ${q.alternativas[0]}`)) }))
    .sort((a, b) => sorte(a.q.origem) - sorte(b.q.origem));
  const dentro = [];
  const pegar = (serve, n) => {
    for (let limite = 0.35; n > 0 && limite <= 0.85; limite += 0.1) {
      for (const x of fila) {
        if (n <= 0) break;
        if (dentro.filter((d) => d.m === x.m && !(x.q.texto && d.q.texto)).length >= porMolde) continue;
        if (dentro.includes(x) || !serve(x.q) || dentro.some((d) => parecidas(d.p, x.p) > limite)) continue;
        dentro.push(x); n--;
      }
    }
    return n;
  };
  const faltam = [1, 2, 3].reduce((s, nivel) => s + pegar((q) => q.nivel === nivel, porNivel), 0);
  [1, 2, 3].reduce((n, nivel) => pegar((q) => q.nivel === nivel, n), faltam);
  return dentro.map((x) => x.q).sort((a, b) => a.nivel - b.nivel);
}

// Todos os temas da ficha: { assuntos, motivos: { hab: { motivo: n } } }.
export function montar(questoes, ficha) {
  const motivos = {};
  const assuntos = ficha.temas.map((tema) => {
    const conta = (motivos[tema.hab] = {});
    const boas = questoes.filter((q) => q.habilidadeBNCC === tema.hab).map((q) => ({ q, nova: converter(q, tema) }))
      .filter(({ q, nova }) => { const m = motivoFora(q, nova, tema, ficha.fora); if (m) conta[m] = (conta[m] || 0) + 1; return !m; }).map((x) => x.nova);
    const id = idTema(tema.hab);
    const qs = escolher(boas, ficha.porNivel, ficha.porMolde).map((q, i) => ({ ...q, id: `${id}-q${String(i + 1).padStart(2, '0')}` }));
    return { id, materia: tema.materia, titulo: tema.titulo, reforco: Number(tema.hab.slice(2, 4)) > 3 ? 3 : Number(tema.hab.slice(2, 4)), habilidades: [tema.hab], revisada: false, questoes: qs };
  });
  return { assuntos, motivos };
}
