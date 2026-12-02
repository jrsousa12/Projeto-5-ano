// Importa a resposta do Gemini (texto com um bloco JSON), confere e grava o assunto.
// Uso: node ferramentas/importar.js <arquivo.txt> [--substituir]
import { readFileSync, existsSync, mkdirSync } from 'node:fs';
import { dirname } from 'node:path';
import { materias, caminhoAssunto, gravarJson } from './lib/arquivos.js';
import { validarAssunto, avisosAssunto } from './lib/regras.js';
import { gerarIndice } from './indice.js';

export function extrairJson(txt) {
  const bloco = txt.match(/```(?:json)?\s*([\s\S]*?)```/);
  const bruto = bloco ? bloco[1] : txt.slice(txt.indexOf('{'), txt.lastIndexOf('}') + 1);
  try {
    return JSON.parse(bruto);
  } catch {
    // Às vezes o Gemini usa aspas "curvas" no lugar das retas; tenta de novo trocando.
    return JSON.parse(bruto.replace(/[“”]/g, '"'));
  }
}

if (process.argv[1]?.endsWith('importar.js')) {
  const [arq] = process.argv.slice(2).filter((x) => !x.startsWith('--'));
  if (!arq) { console.log('Uso: node ferramentas/importar.js <arquivo.txt> [--substituir]'); process.exit(1); }
  let dados;
  try { dados = extrairJson(readFileSync(arq, 'utf8')); } catch (err) {
    console.log(`❌ Não achei um JSON válido no arquivo: ${err.message}`); process.exit(1);
  }
  dados.revisada = false;
  const erros = validarAssunto(dados, materias());
  if (erros.length) { erros.forEach((x) => console.log(`❌ ${x}`)); console.log(`FALHOU: ${erros.length} erro(s); nada foi gravado.`); process.exit(1); }
  const destino = caminhoAssunto(dados.materia, dados.id);
  if (existsSync(destino) && !process.argv.includes('--substituir')) {
    console.log(`❌ ${dados.id} já existe. Use --substituir para trocar.`); process.exit(1);
  }
  mkdirSync(dirname(destino), { recursive: true });
  gravarJson(destino, dados);
  gerarIndice();
  avisosAssunto(dados).forEach((x) => console.log(`⚠️  ${x}`));
  console.log(`OK: ${dados.id} gravado (${dados.questoes.length} questões, revisada: false). Próximo: node ferramentas/revisao.js ${dados.id}`);
}
