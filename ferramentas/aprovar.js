// Marca um assunto como revisado pelo dono (aparece para as alunas). --desfazer volta para prévia.
// Uso: node ferramentas/aprovar.js <id> [--desfazer]
import { acharAssunto, gravarJson } from './lib/arquivos.js';
import { gerarIndice } from './indice.js';
import { anotar } from './lib/historico.js';
import { atualizarRegistro } from './registro.js';

const [id] = process.argv.slice(2).filter((x) => !x.startsWith('--'));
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
