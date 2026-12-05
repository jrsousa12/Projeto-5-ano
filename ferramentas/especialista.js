// Motor especialista (revisor automático): fatos errados (pelas fichas), gabarito × explicação,
// dica que entrega, ortografia, digitação, linguagem do 5º ano, questões quase iguais e habilidade BNCC.
// Uso: node ferramentas/especialista.js                    (todas as matérias)
//      node ferramentas/especialista.js historia,lp-am-ao  (matérias ou ids de assunto)
//      --todas-notas  lista no relatório também os avisos leves (nota < 10)
// Só avisa; nunca altera questões. Resumo curto aqui; detalhes em relatorios/especialista.md.
// Fichas: ferramentas/fichas/especialista/ (geral.json + <materia>.json). Calibrar = editar a ficha.
import { writeFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';
import { assuntosEscritos, RAIZ } from './lib/arquivos.js';
import { conferirTudo, notas, REGRAS } from './lib/especialista/index.js';

export function revisar(filtro = []) {
  const assuntos = assuntosEscritos().map((x) => x.dados)
    .filter((a) => !filtro.length || filtro.includes(a.materia) || filtro.includes(a.id));
  const avisos = conferirTudo(assuntos);
  return { assuntos, avisos, ranking: notas(avisos) };
}

const icone = (n) => (n >= 50 ? '🔴' : n >= 20 ? '🟠' : '🟡');

export function relatorio({ assuntos, avisos, ranking }, { todas = false } = {}) {
  const l = ['# Revisão do especialista (gerado por ferramentas/especialista.js; não editar)', '',
    `${assuntos.length} assunto(s) · ${avisos.length} aviso(s) · ${ranking.length} questão(ões)/texto(s) com aviso.`,
    'É só aviso: o dono decide. Nota de risco: 🔴 50+ olhar primeiro · 🟠 20–49 · 🟡 até 19 (leve).', '',
    '## Por regra', '', '| Regra | Avisos |', '|---|---|'];
  for (const [r, [, nome]] of Object.entries(REGRAS)) {
    const n = avisos.filter((x) => x.regra === r).length;
    if (n) l.push(`| ${nome} | ${n} |`);
  }
  l.push('', '## Olhar primeiro (por nota de risco)', '');
  const lista = ranking.filter((p) => todas || p.nota >= 10);
  for (const p of lista) {
    l.push(`### ${icone(p.nota)} ${p.nota} · \`${p.id}\` (${p.materia})`);
    for (const x of p.avisos) l.push(`- **${REGRAS[x.regra]?.[1] || x.regra}**: ${x.detalhe}`);
    const t = p.avisos.find((x) => x.trecho)?.trecho;
    if (t) l.push(`  > ${t}`);
    l.push('');
  }
  const leves = ranking.length - lista.length;
  if (leves) l.push(`_+ ${leves} com avisos leves (só digitação/linguagem). Para ver: \`--todas-notas\`._`, '');
  return l.join('\n');
}

if (process.argv[1]?.endsWith('especialista.js')) {
  const args = process.argv.slice(2);
  const filtro = args.filter((x) => !x.startsWith('--')).flatMap((x) => x.split(','));
  const r = revisar(filtro);
  mkdirSync(join(RAIZ, 'relatorios'), { recursive: true });
  writeFileSync(join(RAIZ, 'relatorios', 'especialista.md'), `${relatorio(r, { todas: args.includes('--todas-notas') })}\n`);
  for (const [regra, [, nome]] of Object.entries(REGRAS)) {
    const n = r.avisos.filter((x) => x.regra === regra).length;
    if (n) console.log(`🦉 ${n} × ${nome}`);
  }
  const altos = r.ranking.filter((p) => p.nota >= 50).length;
  console.log(`${r.avisos.length ? 'CONFERIR' : 'OK'}: ${r.assuntos.length} assunto(s), ${r.avisos.length} aviso(s), ${altos} para olhar primeiro (🔴) → relatorios/especialista.md`);
}
