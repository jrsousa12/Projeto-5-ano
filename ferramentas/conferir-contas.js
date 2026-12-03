// Conferidor de contas de Matemática: recalcula as contas dos textos e o gabarito das questões.
// Uso: node ferramentas/conferir-contas.js            (todos os assuntos de Matemática)
//      node ferramentas/conferir-contas.js ma-medidas  (só um assunto)
//      node ferramentas/conferir-contas.js --contar     (mostra também quantas contas foram conferidas)
import { assuntosEscritos } from './lib/arquivos.js';
import { conferirAssunto } from './lib/conferir-contas.js';
import { contasNoTexto } from './lib/expressoes.js';

export function conferirTudo(ids = []) {
  const lista = assuntosEscritos()
    .map((x) => x.dados)
    .filter((a) => a.materia === 'matematica' && (!ids.length || ids.includes(a.id)));
  const avisos = lista.flatMap(conferirAssunto);
  const contas = lista.reduce((s, a) => s + contasNoTexto(JSON.stringify(a)).length, 0);
  return { avisos, assuntos: lista.length, contas };
}

if (process.argv[1]?.endsWith('conferir-contas.js')) {
  const ids = process.argv.slice(2).filter((x) => !x.startsWith('--'));
  const r = conferirTudo(ids);
  r.avisos.forEach((x) => console.log(`🔢 ${x}`));
  const extra = process.argv.includes('--contar') ? `, ~${r.contas} contas lidas` : '';
  console.log(`${r.avisos.length ? 'CONFERIR' : 'OK'}: ${r.assuntos} assunto(s) de Matemática${extra}, ${r.avisos.length} conta(s) a conferir`);
  process.exit(r.avisos.length ? 1 : 0);
}
