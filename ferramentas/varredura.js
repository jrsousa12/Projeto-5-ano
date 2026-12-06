// Motor de varredura do código: procura inconsistências em todo o app (código, links, imagens, documentos).
// Uso: node ferramentas/varredura.js [--sem-sintaxe] [--erros] [--consertar]
// --consertar tira as importações sem uso e varre de novo.
// Saída: resumo curto aqui + relatório completo em relatorios/varredura.md.
// ❌ erro = algo quebrado (importação, link, sintaxe, arquivo grande demais) · ⚠️ aviso = limpeza · ℹ️ informação.
import { writeFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { varrer } from './lib/varredura/index.js';
import { consertarImportacoes } from './lib/varredura/consertar.js';
import { RAIZ } from './lib/arquivos.js';

const ICONE = { erro: '❌', aviso: '⚠️', info: 'ℹ️' };

export function montarRelatorio({ achados, arquivos, resumo }) {
  const linhas = ['# Varredura do código', '', `Gerado por \`node ferramentas/varredura.js\`. ${arquivos} arquivos lidos.`, '',
    `**${resumo.erros} erro(s) · ${resumo.avisos} aviso(s) · ${resumo.info} informação(ões)**`, ''];
  const grupos = [...new Set(achados.map((a) => a.grupo))];
  const peso = (g) => (achados.some((a) => a.grupo === g && a.tipo === 'erro') ? 0 : achados.some((a) => a.grupo === g && a.tipo === 'aviso') ? 1 : 2);
  for (const g of grupos.sort((a, b) => peso(a) - peso(b))) {
    const lista = achados.filter((a) => a.grupo === g);
    linhas.push(`## ${g} (${lista.length})`, '', ...lista.map((a) => `- ${ICONE[a.tipo]} \`${a.arquivo}\`: ${a.msg}`), '');
  }
  if (!achados.length) linhas.push('Nada encontrado. Código limpo! 🦉');
  return `${linhas.join('\n')}\n`;
}

async function principal() {
  const sintaxe = !process.argv.includes('--sem-sintaxe');
  let r = await varrer({ sintaxe });
  if (process.argv.includes('--consertar')) {
    const n = consertarImportacoes(RAIZ, r.achados);
    console.log(`🧹 ${n} importação(ões) sem uso retirada(s)`);
    if (n) r = await varrer({ sintaxe });
  }
  mkdirSync(join(RAIZ, 'relatorios'), { recursive: true });
  writeFileSync(join(RAIZ, 'relatorios', 'varredura.md'), montarRelatorio(r));
  const porGrupo = {};
  for (const a of r.achados) porGrupo[`${ICONE[a.tipo]} ${a.grupo}`] = (porGrupo[`${ICONE[a.tipo]} ${a.grupo}`] || 0) + 1;
  console.log(`🔎 Varredura: ${r.arquivos} arquivos · ${r.resumo.erros} erro(s) · ${r.resumo.avisos} aviso(s) · ${r.resumo.info} info`);
  Object.entries(porGrupo).sort().forEach(([g, n]) => console.log(`   ${g}: ${n}`));
  r.achados.filter((a) => a.tipo === 'erro').slice(0, 15).forEach((a) => console.log(`   ❌ ${a.arquivo}: ${a.msg}`));
  console.log('   Relatório: relatorios/varredura.md');
  process.exit(process.argv.includes('--erros') && r.resumo.erros ? 1 : 0);
}

if (process.argv[1] === fileURLToPath(import.meta.url)) principal();
