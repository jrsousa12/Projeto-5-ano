// Marca um assunto como revisado pelo dono (aparece para as alunas). --desfazer volta para prévia.
// Uso: node ferramentas/aprovar.js <id> [--desfazer]
import { acharAssunto, gravarJson } from './lib/arquivos.js';
import { gerarIndice } from './indice.js';

const [id] = process.argv.slice(2).filter((x) => !x.startsWith('--'));
const achado = id && acharAssunto(id);
if (!achado) { console.log(`❌ Assunto "${id}" não encontrado.`); process.exit(1); }
achado.dados.revisada = !process.argv.includes('--desfazer');
gravarJson(achado.caminho, achado.dados);
gerarIndice();
console.log(`OK: ${id} → revisada: ${achado.dados.revisada}`);
