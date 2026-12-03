// Regras do conteúdo de um assunto (usadas pelo validador, pelo importador e pelos testes).
import { TIPOS } from '../../app-aluna/js/questoes/corrigir.js';
import { conferirAssunto } from './conferir-contas.js';

const texto = (x) => typeof x === 'string' && x.trim().length > 0;
const semRepetir = (l) => new Set(l.map((x) => String(x).trim().toLowerCase())).size === l.length;

export function validarAssunto(a, materias) {
  const erros = [];
  const e = (msg) => erros.push(`${a?.id || '?'}: ${msg}`);
  if (!a || typeof a !== 'object') return ['arquivo vazio ou inválido'];

  const m = materias.find((x) => x.id === a.materia);
  const ref = m?.assuntos.find((x) => x.id === a.id);
  if (!m) e(`matéria "${a.materia}" não existe em materias.json`);
  else if (!ref) e(`id não está na lista de assuntos de ${a.materia} em materias.json`);
  for (const campo of ['titulo', 'clau']) if (!texto(a[campo])) e(`falta "${campo}"`);
  if (typeof a.revisada !== 'boolean') e('"revisada" deve ser true ou false');
  if (!Array.isArray(a.habilidades) || !a.habilidades.length) e('falta "habilidades"');
  const habs = new Set(a.habilidades || []);

  const lista = (campo, min, max) => {
    const l = a[campo];
    if (!Array.isArray(l) || l.length < min || l.length > max) e(`"${campo}" deve ter de ${min} a ${max} itens`);
    return Array.isArray(l) ? l : [];
  };
  lista('objetivos', 2, 4).forEach((x, i) => { if (!texto(x)) e(`objetivo ${i + 1} vazio`); });
  lista('cartoes', 4, 8).forEach((c, i) => { if (!texto(c.titulo) || !texto(c.texto)) e(`cartão ${i + 1} sem título ou texto`); });
  lista('fiqueDeOlho', 2, 5).forEach((x, i) => { if (!texto(x)) e(`fique de olho ${i + 1} vazio`); });
  lista('palavrasChave', 3, 8).forEach((p, i) => { if (!texto(p.termo) || !texto(p.significado)) e(`palavra-chave ${i + 1} incompleta`); });
  lista('resumao', 4, 8).forEach((x, i) => { if (!texto(x)) e(`resumão ${i + 1} vazio`); });

  const qs = lista('questoes', 10, 60);
  const ids = new Set();
  qs.forEach((q, i) => {
    const n = q.id || `questão ${i + 1}`;
    const qe = (msg) => e(`${n}: ${msg}`);
    if (!String(q.id || '').startsWith(`${a.id}-q`)) qe(`id deve começar com "${a.id}-q"`);
    if (ids.has(q.id)) qe('id repetido');
    ids.add(q.id);
    if (!TIPOS.includes(q.tipo)) qe(`tipo "${q.tipo}" desconhecido`);
    if (!habs.has(q.habilidade)) qe(`habilidade "${q.habilidade}" não está nas habilidades do assunto`);
    if (![1, 2, 3].includes(q.nivel)) qe('nivel deve ser 1, 2 ou 3');
    if (!texto(q.explicacao)) qe('falta explicação');
    if (q.tipo === 'vf') {
      if (!texto(q.afirmacao)) qe('falta afirmação');
      if (typeof q.resposta !== 'boolean') qe('resposta deve ser true ou false');
      return;
    }
    if (!texto(q.enunciado)) qe('falta enunciado');
    if (q.tipo === 'multipla' || q.tipo === 'lacuna') {
      const alt = q.alternativas;
      if (!Array.isArray(alt) || alt.length < 3 || alt.length > 4) return qe('precisa de 3 ou 4 alternativas');
      if (!alt.every(texto)) qe('alternativa vazia');
      if (!semRepetir(alt)) qe('alternativas repetidas');
      if (q.porque && q.porque.length !== alt.length - 1) qe('"porque" deve ter uma frase para cada alternativa errada');
      if (q.tipo === 'lacuna' && !/_{2,}/.test(q.enunciado)) qe('lacuna sem ___ no enunciado');
    }
    if (q.tipo === 'ligar') {
      const p = q.pares;
      if (!Array.isArray(p) || p.length < 3 || p.length > 5) return qe('precisa de 3 a 5 pares');
      if (!p.every((x) => Array.isArray(x) && x.length === 2 && x.every(texto))) qe('par incompleto');
      if (!semRepetir(p.map((x) => x[0])) || !semRepetir(p.map((x) => x[1]))) qe('itens repetidos nos pares');
    }
    if (q.tipo === 'ordenar') {
      const it = q.itens;
      if (!Array.isArray(it) || it.length < 3 || it.length > 6) return qe('precisa de 3 a 6 itens');
      if (!it.every(texto) || !semRepetir(it)) qe('itens vazios ou repetidos');
    }
  });
  return erros;
}

// Avisos (não impedem): equilíbrio de níveis e tipos.
export function avisosAssunto(a) {
  const av = [];
  const qs = a.questoes || [];
  const nivel = (n) => qs.filter((q) => q.nivel === n).length;
  // Distratores explicados (regra do dono, 03/12/2026): toda lacuna traz o "porque" de cada alternativa errada.
  // Vira erro depois que as 112 lacunas antigas forem completadas (node ferramentas/porques.js).
  const semPorque = qs.filter((q) => q.tipo === 'lacuna' && !q.porque).length;
  if (semPorque) av.push(`${a.id}: ${semPorque} lacuna(s) sem "porque" (distratores sem explicação)`);
  if (qs.length < 20) av.push(`${a.id}: só ${qs.length} questões (meta: 20)`);
  if (!nivel(3)) av.push(`${a.id}: nenhuma questão de nível 3`);
  const tipos = new Set(qs.map((q) => q.tipo));
  if (tipos.size < 3) av.push(`${a.id}: só ${tipos.size} tipo(s) de questão`);
  // V ou F equilibrado (regra do dono, 02/12/2026): metade falsa, tolerância de 1.
  const vf = qs.filter((q) => q.tipo === 'vf');
  const verdadeiras = vf.filter((q) => q.resposta === true).length;
  if (vf.length >= 2 && Math.abs(verdadeiras - (vf.length - verdadeiras)) > 1) {
    av.push(`${a.id}: V ou F desequilibrado (${verdadeiras} V × ${vf.length - verdadeiras} F; meta: metade falsa)`);
  }
  // Matemática: o conferidor de contas recalcula textos e gabaritos.
  if (a.materia === 'matematica') av.push(...conferirAssunto(a).map((x) => `🔢 ${x}`));
  return av;
}
