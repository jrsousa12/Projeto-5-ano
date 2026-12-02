// Motor de registro: mantém a próxima tarefa no topo do CLAUDE.md e do NOTAS.md, tira o que foi
// resolvido e grava tudo no HISTORICO.md (inclusive os commits do Git, sozinho).
// Uso:
//   node ferramentas/registro.js                          atualiza blocos + traz commits novos ao histórico
//   node ferramentas/registro.js --lista                  mostra a fila numerada
//   node ferramentas/registro.js --nova "texto" [--tipo conteudo] [--primeiro] [--detalhe "x"]...
//   node ferramentas/registro.js --resolver <n|id> "o que foi feito"   (1 = a próxima tarefa)
//   node ferramentas/registro.js --feito "texto"          ajuste avulso direto no histórico
//   node ferramentas/registro.js --conferir               só confere se os blocos estão em dia
import { join } from 'node:path';
import { RAIZ } from './lib/arquivos.js';
import { anotar, sincronizarCommits } from './lib/historico.js';
import { lerPendencias, gravarPendencias, acharPendencia, limparAprovadas, blocoNotas, blocoClaude, trocarBloco } from './lib/pendencias.js';

const NOTAS = join(RAIZ, 'NOTAS.md');
const CLAUDE = join(RAIZ, 'CLAUDE.md');

// Atualiza a fila (aprovações feitas somem) e os dois blocos. Devolve false se algo estava desatualizado (--conferir).
export function atualizarRegistro({ conferir = false } = {}) {
  const { lista, resolvidas } = limparAprovadas(lerPendencias());
  if (!conferir) {
    resolvidas.forEach((p) => anotar(`- ✅ Resolvido: ${p.titulo || 'aprovação do dono'} (assuntos aprovados)`));
    gravarPendencias(lista);
  }
  const a = trocarBloco(NOTAS, 'PROXIMA', blocoNotas(lista), '# Notas', conferir);
  const b = trocarBloco(CLAUDE, 'PROXIMA', blocoClaude(lista), '# Estude com a Clau', conferir);
  return a && b;
}

export function novaPendencia(p, primeiro = false) {
  const lista = lerPendencias();
  const item = { id: p.id || `p${Date.now().toString(36)}`, tipo: 'planejamento', detalhes: [], ...p };
  const sem = lista.filter((x) => x.id !== item.id);
  gravarPendencias(primeiro ? [item, ...sem] : [...sem, item]);
  atualizarRegistro();
  return item;
}

export function resolver(chave, feito = '') {
  const lista = lerPendencias();
  const i = acharPendencia(lista, chave);
  if (i < 0) throw new Error(`Pendência "${chave}" não encontrada (veja --lista).`);
  const [p] = lista.splice(i, 1);
  gravarPendencias(lista);
  anotar(`- ✅ Resolvido: ${p.texto}${feito ? ` — ${feito}` : ''}`);
  atualizarRegistro();
  return p;
}

if (process.argv[1]?.endsWith('registro.js')) {
  const args = process.argv.slice(2);
  const valor = (f) => { const i = args.indexOf(f); return i >= 0 ? args[i + 1] : undefined; };
  const todos = (f) => args.flatMap((x, i) => (x === f ? [args[i + 1]] : [])).filter(Boolean);
  const mostrar = () => lerPendencias().forEach((p, i) => console.log(`${i + 1}. [${p.id}] ${p.texto}`));
  try {
    if (args.includes('--conferir')) {
      const ok = atualizarRegistro({ conferir: true });
      console.log(ok ? 'Registro em dia' : 'Registro desatualizado: rode node ferramentas/registro.js');
      process.exit(ok ? 0 : 1);
    } else if (args.includes('--lista')) mostrar();
    else if (valor('--nova')) {
      const p = novaPendencia({ texto: valor('--nova'), tipo: valor('--tipo') || 'planejamento', detalhes: todos('--detalhe'), ...(valor('--id') ? { id: valor('--id') } : {}) }, args.includes('--primeiro'));
      console.log(`OK: pendência ${p.id} registrada.`); mostrar();
    } else if (valor('--resolver')) {
      const p = resolver(valor('--resolver'), args[args.indexOf('--resolver') + 2] || '');
      console.log(`OK: resolvida e no histórico: ${p.texto}`); mostrar();
    } else if (valor('--feito')) {
      anotar(`- 🔧 ${valor('--feito')}`); atualizarRegistro(); console.log('OK: anotado no HISTORICO.md');
    } else {
      const n = sincronizarCommits();
      atualizarRegistro();
      console.log(`OK: próxima tarefa no topo do CLAUDE.md e do NOTAS.md · ${n} commit(s) novo(s) no histórico`);
    }
  } catch (err) { console.log(`❌ ${err.message}`); process.exit(1); }
}
