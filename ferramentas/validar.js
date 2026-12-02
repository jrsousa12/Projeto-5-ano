// Confere todo o conteúdo. Mostra só erros e avisos; termina com um resumo de uma linha.
// Uso: node ferramentas/validar.js
import { materias, assuntosEscritos } from './lib/arquivos.js';
import { validarAssunto, avisosAssunto } from './lib/regras.js';
import { basename } from 'node:path';

export function validarTudo() {
  const ms = materias();
  const erros = [];
  const avisos = [];
  const lista = assuntosEscritos();
  for (const { caminho, dados } of lista) {
    if (basename(caminho) !== `${dados.id}.json`) erros.push(`${basename(caminho)}: o nome do arquivo deve ser ${dados.id}.json`);
    erros.push(...validarAssunto(dados, ms));
    avisos.push(...avisosAssunto(dados));
  }
  return { erros, avisos, total: lista.length, questoes: lista.reduce((s, x) => s + (x.dados.questoes?.length || 0), 0) };
}

if (process.argv[1]?.endsWith('validar.js')) {
  const r = validarTudo();
  r.erros.forEach((x) => console.log(`❌ ${x}`));
  r.avisos.forEach((x) => console.log(`⚠️  ${x}`));
  console.log(`${r.erros.length ? 'FALHOU' : 'OK'}: ${r.total} assunto(s), ${r.questoes} questões, ${r.erros.length} erro(s), ${r.avisos.length} aviso(s)`);
  process.exit(r.erros.length ? 1 : 0);
}
