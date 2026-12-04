// Motor das questões de verbos sorteadas: cada gerador recebe o modelo (modelos-verbos.js) e o
// sorteio e devolve enunciado, alternativas (a 1ª é a certa), "porque" de cada errada e explicação.
// As erradas nascem de erros típicos: tempo trocado, pessoa trocada e terminação de outra conjugação.
import { TEMPOS, PREFIXO_SUB, PESSOAS, PESSOAS_IMP, conjugar, regular, imperativo, nominais, temposDaForma, conjugacaoDe } from './conjugar.js';

const maiuscula = (t) => t.charAt(0).toUpperCase() + t.slice(1);
const TERM = { 1: 'ar', 2: 'er', 3: 'ir' };
const ehRegular = (inf) => !['ter', 'ser', 'haver', 'estar'].includes(inf) && !/p[oô]r$/.test(inf);
// Embaralha com o sorteio da rodada (mesma semente, mesma ordem).
const embaralhar = (l, s) => l.map((x) => [s.inteiro(0, 1e6), x]).sort((x, y) => x[0] - y[0]).map(([, x]) => x);
// Pessoa "vizinha" (erro típico de concordância): eu↔ele, nós↔eles, tu↔ele.
const VIZINHA = [2, 2, 0, 5, 3, 3];

// Pronome da frase: ele/ela e eles/elas variam.
function pronome(s, p) {
  if (p === 2) return s.escolher(['ele', 'ela']);
  if (p === 5) return s.escolher(['eles', 'elas']);
  return PESSOAS[p];
}
const sujeito = (tempo, pron) => (PREFIXO_SUB[tempo] ? `${PREFIXO_SUB[tempo]} ${pron}` : pron);

// Junta as erradas (sem repetir nem coincidir com a certa) até ter `n`.
function juntar(certa, candidatas, n = 3) {
  const vistos = new Set([certa]);
  const ok = [];
  for (const [x, p] of candidatas) {
    if (!x || vistos.has(x)) continue;
    vistos.add(x); ok.push([x, p]);
    if (ok.length === n) break;
  }
  return ok;
}

// Outra conjugação (erro típico: terminação de -er num verbo -ar etc.), só para regulares.
function outraConjugacao(inf, tempo, p) {
  if (!ehRegular(inf) || tempo.startsWith('ind-fut')) return [];
  const n = conjugacaoDe(inf);
  return [1, 2, 3].filter((c) => c !== n).map((c) => [regular(inf, tempo, p, TERM[c]),
    `Essa terminação é de verbo da ${c}ª conjugação (-${TERM[c]}). "${inf}" é da ${n}ª conjugação (-${TERM[n]}).`]);
}

const G = {
  conjugar(m, s) {
    const inf = s.escolher(m.verbos); const tempo = s.escolher(m.tempos); const p = s.inteiro(0, 5);
    const pron = pronome(s, p); const certa = conjugar(inf, tempo, p);
    const outroTempo = s.escolher(m.tempos.filter((t) => t !== tempo));
    const pv = VIZINHA[p];
    const erradas = juntar(certa, [
      [conjugar(inf, outroTempo, p), `"${conjugar(inf, outroTempo, p)}" é do ${TEMPOS[outroTempo]}. O tempo pedido é o ${TEMPOS[tempo]}.`],
      [conjugar(inf, tempo, pv), `"${conjugar(inf, tempo, pv)}" combina com "${PESSOAS[pv]}", não com "${pron}".`],
      ...outraConjugacao(inf, tempo, p).slice(0, 1),
      ...m.tempos.filter((t) => t !== tempo).map((t) => [conjugar(inf, t, p), `"${conjugar(inf, t, p)}" é do ${TEMPOS[t]}. O tempo pedido é o ${TEMPOS[tempo]}.`]),
    ]);
    return { tipo: 'lacuna', enunciado: `Complete com o verbo **${inf}** no ${TEMPOS[tempo]}: "${maiuscula(sujeito(tempo, pron))} ___."`,
      certa, erradas, explicacao: `${maiuscula(sujeito(tempo, pron))} ${certa}: é o ${TEMPOS[tempo]} do verbo ${inf}.`, dica: 'Pense em quem faz a ação e em quando ela acontece.' };
  },

  tempo(m, s) {
    let inf; let tempo; let p; let forma;
    for (let i = 0; i < 50; i++) { // forma que só existe em um tempo (cantamos serve a dois: evitar)
      inf = s.escolher(m.verbos); tempo = s.escolher(m.tempos); p = s.inteiro(0, 5);
      forma = conjugar(inf, tempo, p);
      if (forma !== inf && temposDaForma(inf, forma).length === 1) break;
    }
    const pron = pronome(s, p);
    const outros = Object.keys(TEMPOS).filter((t) => t !== tempo && (t.slice(0, 3) === tempo.slice(0, 3) || m.tempos.includes(t)));
    const erradas = juntar(TEMPOS[tempo], embaralhar(outros, s)
      .map((t) => [TEMPOS[t], `No ${TEMPOS[t]}, seria "${conjugar(inf, t, p)}".`]));
    const modo = tempo.startsWith('ind') ? 'O indicativo mostra certeza.' : 'O subjuntivo mostra dúvida ou possibilidade.';
    return { tipo: 'multipla', enunciado: `Em que tempo e modo está o verbo destacado? "${maiuscula(sujeito(tempo, pron))} **${forma}**."`,
      certa: TEMPOS[tempo], erradas, explicacao: `"${forma}" é o ${TEMPOS[tempo]} do verbo ${inf}. ${modo}` };
  },

  plural(m, s) {
    const inf = s.escolher(m.verbos); const tempo = s.escolher(m.tempos);
    const eu = conjugar(inf, tempo, 0); const certa = conjugar(inf, tempo, 3);
    const outro = s.escolher(m.tempos.filter((t) => t !== tempo));
    const erradas = juntar(certa, [
      [conjugar(inf, tempo, 5), `"${conjugar(inf, tempo, 5)}" combina com "eles", não com "nós".`],
      [conjugar(inf, outro, 3), `"${conjugar(inf, outro, 3)}" mudou o tempo (${TEMPOS[outro]}). A frase continua no ${TEMPOS[tempo]}.`],
      [conjugar(inf, tempo, 4), `"${conjugar(inf, tempo, 4)}" combina com "vós", não com "nós".`],
      [conjugar(inf, tempo, 2), `"${conjugar(inf, tempo, 2)}" é do singular (ele/ela).`],
    ]);
    return { tipo: 'lacuna', enunciado: `Passe para a 1ª pessoa do plural (nós): "Eu ${eu}." → "Nós ___."`,
      certa, erradas, explicacao: `Com "nós", o verbo ${inf} fica "${certa}", no mesmo tempo: ${TEMPOS[tempo]}.` };
  },

  nominais(m, s) {
    const inf = s.escolher(m.verbos); const tempo = s.escolher(m.tempos); const p = s.inteiro(0, 5);
    const forma = conjugar(inf, tempo, p); const nom = nominais(inf);
    const nomes = { infinitivo: 'infinitivo', gerundio: 'gerúndio', participio: 'particípio' };
    const pede = s.escolher(['infinitivo', 'gerundio', 'participio']);
    const certa = nom[pede];
    const n = conjugacaoDe(inf); const errada = TERM[n === 1 ? 2 : 1];
    const fim = { gerundio: { ar: 'ando', er: 'endo', ir: 'indo' }, participio: { ar: 'ado', er: 'ido', ir: 'ido' }, infinitivo: { ar: 'ar', er: 'er', ir: 'ir' } };
    const erradas = juntar(certa, [
      ...Object.keys(nomes).filter((k) => k !== pede).map((k) => [nom[k], `"${nom[k]}" é o ${nomes[k]}, não o ${nomes[pede]}.`]),
      ehRegular(inf) ? [inf.slice(0, -2) + fim[pede][errada], `Essa terminação é da ${n === 1 ? 2 : 1}ª conjugação. "${inf}" é da ${n}ª.`] : null,
    ].filter(Boolean));
    return { tipo: 'multipla', enunciado: `Qual é o **${nomes[pede]}** do verbo destacado? "${maiuscula(sujeito(tempo, pronome(s, p)))} **${forma}**."`,
      certa, erradas, explicacao: `Formas nominais de ${inf}: infinitivo "${nom.infinitivo}", gerúndio "${nom.gerundio}" e particípio "${nom.participio}".` };
  },

  imperativo(m, s) {
    const inf = s.escolher(m.verbos); const afirm = s.inteiro(0, 1) === 1; const p = s.escolher([0, 1, 2, 4]);
    const certa = imperativo(inf, afirm, p); const oposto = imperativo(inf, !afirm, p);
    const pIndic = [1, 2, 3, 4, 5][p]; const indic = conjugar(inf, 'ind-pres', pIndic);
    const outraP = p === 0 ? 1 : 0;
    const erradas = juntar(certa, [
      [oposto, `"${oposto}" é do imperativo ${afirm ? 'negativo' : 'afirmativo'}. Aqui é o ${afirm ? 'afirmativo' : 'negativo'}.`],
      [indic, `"${indic}" é o presente do indicativo (uma certeza), não uma ordem ou pedido.`],
      [imperativo(inf, afirm, outraP), `"${imperativo(inf, afirm, outraP)}" é a forma para "${PESSOAS_IMP[outraP]}", não para "${PESSOAS_IMP[p]}".`],
      [imperativo(inf, afirm, 4), `"${imperativo(inf, afirm, 4)}" é a forma para "vocês".`],
    ]);
    const nao = afirm ? '' : 'Não ';
    return { tipo: 'lacuna', enunciado: `Complete com o imperativo **${afirm ? 'afirmativo' : 'negativo'}** do verbo **${inf}**: "${nao}___ ${PESSOAS_IMP[p]}!"`,
      certa, erradas, explicacao: `Imperativo ${afirm ? 'afirmativo' : 'negativo'} de ${inf} para "${PESSOAS_IMP[p]}": "${nao}${certa}". O imperativo serve para ordem, pedido ou conselho.` };
  },

  conjugacao(m, s) {
    const inf = s.escolher(m.verbos); const n = conjugacaoDe(inf);
    const nome = (c) => `${c}ª conjugação (-${TERM[c]})`;
    const ehPor = /p[oô]r$/.test(inf);
    const erradas = [1, 2, 3].filter((c) => c !== n).map((c) => [nome(c), ehPor
      ? `"${inf}" não termina em -${TERM[c]}: vem do antigo verbo "poer", por isso é da 2ª conjugação.`
      : `"${inf}" termina em -${inf.slice(-2)}, e não em -${TERM[c]}.`]);
    return { tipo: 'multipla', enunciado: `O verbo **${inf}** pertence a qual conjugação?`, certa: nome(n), erradas,
      explicacao: ehPor ? `Pôr e seus derivados (compor, repor, dispor) são da 2ª conjugação, porque vêm do antigo verbo "poer".` : `"${inf}" termina em -${inf.slice(-2)} no infinitivo: é da ${n}ª conjugação.` };
  },

  auxiliar(m, s) {
    const inf = s.escolher(m.verbos); const nom = nominais(inf); const p = s.inteiro(0, 5); const pron = pronome(s, p);
    const [aux, principal] = s.escolher([['estar', nom.gerundio], ['ter', nom.participio], ['haver', nom.participio]]);
    const tempo = aux === 'haver' ? 'ind-imperf' : s.escolher(['ind-pres', 'ind-imperf']); // "hei cantado" soa estranho
    const a = conjugar(aux, tempo, p);
    const erradas = juntar(a, [
      [principal, `"${principal}" é o verbo principal (${inf}): é ele que diz a ação.`],
      [`${a} ${principal}`, 'As duas palavras juntas formam a locução verbal. O auxiliar é só a primeira.'],
      [inf, `"${inf}" é o infinitivo do verbo principal, e ele nem aparece assim na frase.`],
    ]);
    return { tipo: 'multipla', enunciado: `Qual é o verbo **auxiliar** na frase? "${maiuscula(pron)} ${a} ${principal}."`, certa: a, erradas,
      explicacao: `"${a}" é o verbo auxiliar (do verbo ${aux}). Ele ajuda o verbo principal, ${inf}.` };
  },
};

export function montarVerbo(modelo, sorteio) {
  const r = G[modelo.gerador](modelo, sorteio);
  return {
    id: `${modelo.assunto}-qs-${modelo.id}`,
    tipo: r.tipo, habilidade: modelo.habilidade, nivel: modelo.nivel,
    enunciado: r.enunciado,
    alternativas: [r.certa, ...r.erradas.map(([x]) => x)],
    porque: r.erradas.map(([, p]) => p),
    explicacao: r.explicacao,
    ...(r.dica ? { dica: r.dica } : {}),
    sorteada: true,
  };
}
