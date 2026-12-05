// Motor de correção de questões já escritas: aplica trocas pequenas pelo id, sem abrir o JSON inteiro.
// Uso: node ferramentas/corrigir.js --mostrar id1,id2      (mostra as questões, uma por linha, em JSON curto)
//      node ferramentas/corrigir.js --avisos historia      (mostra as questões com aviso do motor de teoria)
//      node ferramentas/corrigir.js trocas.json [--testar]  (aplica; --testar só confere, não grava)
// trocas.json: [{ "id": "hi-x-q01", "alternativas": [...], "porque": [...], "explicacao": "..." }]
// A 1ª alternativa (a certa) não muda, a menos que a troca traga "trocarCerta": true.
import { readFileSync } from 'node:fs';
import { assuntosEscritos, gravarJson } from './lib/arquivos.js';
import { conferirQuestao, conferirAssunto, TIPOS } from './lib/teoria.js';

const CAMPOS = ['enunciado', 'afirmacao', 'alternativas', 'porque', 'explicacao', 'dica', 'pares', 'itens', 'resposta'];
const curta = (q) => JSON.stringify(Object.fromEntries(['id', 'enunciado', 'afirmacao', 'alternativas', 'porque', 'resposta', 'pares'].filter((k) => k in q).map((k) => [k, q[k]])));

// Aplica as trocas num assunto (sem gravar). Devolve os problemas encontrados.
export function aplicarTrocas(assunto, trocas) {
  const problemas = [];
  for (const t of trocas) {
    const q = assunto.questoes.find((x) => x.id === t.id);
    if (!q) { problemas.push(`${t.id}: questão não encontrada`); continue; }
    const estranhos = Object.keys(t).filter((k) => !['id', 'trocarCerta', ...CAMPOS].includes(k));
    if (estranhos.length) problemas.push(`${t.id}: campo desconhecido ${estranhos.join(', ')}`);
    if (t.alternativas && !t.trocarCerta && t.alternativas[0] !== q.alternativas?.[0]) problemas.push(`${t.id}: a 1ª alternativa (a certa) mudou; use "trocarCerta": true se for de propósito`);
    const novo = { ...q, ...Object.fromEntries(CAMPOS.filter((k) => k in t).map((k) => [k, t[k]])) };
    if (novo.alternativas && novo.porque && novo.porque.length !== novo.alternativas.length - 1) problemas.push(`${t.id}: "porque" precisa de ${novo.alternativas.length - 1} frases`);
    Object.assign(q, novo);
  }
  return problemas;
}

const porAssunto = () => new Map(assuntosEscritos().map((x) => [x.dados.id, x]));
const assuntoDe = (id) => id.replace(/-q\d+$/, '');

if (process.argv[1]?.endsWith('corrigir.js')) {
  const args = process.argv.slice(2);
  const mapa = porAssunto();
  if (args[0] === '--mostrar' || args[0] === '--avisos') {
    const filtro = (args[1] || '').split(',').filter(Boolean);
    const lista = [...mapa.values()].map((x) => x.dados);
    const ids = args[0] === '--mostrar' ? new Set(filtro)
      : new Set(lista.filter((a) => !filtro.length || filtro.includes(a.materia) || filtro.includes(a.id)).flatMap(conferirAssunto).map((x) => x.id));
    lista.flatMap((a) => a.questoes).filter((q) => ids.has(q.id)).forEach((q) => console.log(curta(q)));
    process.exit(0);
  }
  const trocas = JSON.parse(readFileSync(args.find((x) => !x.startsWith('--')), 'utf8'));
  const grupos = Map.groupBy(trocas, (t) => assuntoDe(t.id));
  let problemas = 0;
  for (const [id, lista] of grupos) {
    const x = mapa.get(id);
    if (!x) { console.log(`❌ assunto ${id} não encontrado`); problemas++; continue; }
    const antes = conferirAssunto(x.dados).filter((a) => lista.some((t) => t.id === a.id)).length;
    const erros = aplicarTrocas(x.dados, lista);
    erros.forEach((e) => console.log(`❌ ${e}`));
    problemas += erros.length;
    const depois = lista.flatMap((t) => conferirQuestao(x.dados.questoes.find((q) => q.id === t.id) || {}));
    depois.forEach((a) => console.log(`🦉 ${a.id}: ainda ${TIPOS[a.tipo]}${a.detalhe ? ` (${a.detalhe})` : ''}`));
    console.log(`${id}: ${lista.length} questão(ões), avisos de teoria ${antes} → ${depois.length}`);
    if (!erros.length && !args.includes('--testar')) gravarJson(x.caminho, x.dados);
  }
  console.log(problemas ? `NADA GRAVADO onde houve ❌ (${problemas})` : args.includes('--testar') ? 'OK (teste: nada gravado)' : 'OK: gravado. Depois: node ferramentas/validar.js');
  process.exit(problemas ? 1 : 0);
}
