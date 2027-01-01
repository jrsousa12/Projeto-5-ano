// Marca um assunto como revisado pelo dono (aparece para as alunas). --desfazer volta para prévia.
// Uso: node ferramentas/aprovar.js <id> [--desfazer] · temas do reforço: <rf-...> ou "reforco" (todos)
import { join } from 'node:path';
import { acharAssunto, gravarJson } from './lib/arquivos.js';
import { PASTA, gravados } from './reforco.js';
import { gerarIndice } from './indice.js';
import { anotar } from './lib/historico.js';
import { atualizarRegistro } from './registro.js';

const [id] = process.argv.slice(2).filter((x) => !x.startsWith('--'));
if (id === 'reforco' || id?.startsWith('rf-')) {
  const aprovar = !process.argv.includes('--desfazer');
  const alvos = gravados().filter((t) => id === 'reforco' || t.id === id);
  if (!alvos.length) { console.log(`❌ Tema "${id}" não encontrado.`); process.exit(1); }
  alvos.forEach((t) => gravarJson(join(PASTA, `${t.id}.json`), { ...t, revisada: aprovar }));
  gerarIndice();
  anotar(`- ${aprovar ? '👍 Aprovado pelo dono' : '🔧 Aprovação desfeita'}: reforço (${id === 'reforco' ? `${alvos.length} temas` : id})`);
  console.log(`OK: ${alvos.length} tema(s) do reforço → revisada: ${aprovar}`);
  process.exit(0);
}
const achado = id && acharAssunto(id);
if (!achado) { console.log(`❌ Assunto "${id}" não encontrado.`); process.exit(1); }
achado.dados.revisada = !process.argv.includes('--desfazer');
const novas = achado.dados.questoes.filter((q) => q.nova);
if (achado.dados.revisada) novas.forEach((q) => delete q.nova); // questões acrescentadas passam a aparecer
gravarJson(achado.caminho, achado.dados);
gerarIndice();
anotar(achado.dados.revisada ? `- 👍 Aprovado pelo dono: ${id}` : `- 🔧 Aprovação desfeita: ${id}`);
atualizarRegistro(); // tira o assunto da pendência de aprovação (some quando todos forem aprovados)
console.log(`OK: ${id} → revisada: ${achado.dados.revisada}${achado.dados.revisada && novas.length ? ` (+${novas.length} questões novas liberadas)` : ''}`);
