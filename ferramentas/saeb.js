// Cobertura do Saeb: quantas questões de cada descritor o app tem. Uso: node ferramentas/saeb.js
import { readFileSync, writeFileSync } from 'node:fs';
import { DESCRITORES } from '../app-aluna/js/motor/fichas-saeb.js';
import { descritorDe } from '../app-aluna/js/motor/saeb.js';

const ler = (c) => JSON.parse(readFileSync(new URL(`../app-aluna/conteudo/${c}`, import.meta.url)));
const conta = {};
const semDescritor = {};
for (const m of ler('materias.json').materias.filter((x) => x.ativa !== false)) {
  for (const a of m.assuntos) {
    let dados;
    try { dados = ler(`${m.id}/${a.id}.json`); } catch { continue; }
    for (const q of dados.questoes) {
      const d = descritorDe(q, a.id);
      if (d) conta[d] = (conta[d] || 0) + 1;
      else semDescritor[a.id] = (semDescritor[a.id] || 0) + 1;
    }
  }
}

const linhas = ['# Cobertura dos descritores do Saeb (gerado por ferramentas/saeb.js)', ''];
for (const [sigla, nome] of [['LP', 'Língua Portuguesa'], ['MA', 'Matemática']]) {
  const ds = DESCRITORES.filter((d) => d.cod.startsWith(sigla));
  const vazios = ds.filter((d) => !conta[d.cod]);
  linhas.push(`## ${nome}: ${ds.length - vazios.length} de ${ds.length} descritores com questões`, '', '| Descritor | Questões | Texto |', '|---|---|---|');
  ds.forEach((d) => linhas.push(`| ${d.curto} | ${conta[d.cod] || '**0**'} | ${d.texto} |`));
  linhas.push('');
  console.log(`${nome}: ${ds.length - vazios.length}/${ds.length} com questões · sem nenhuma: ${vazios.map((d) => d.curto).join(', ')}`);
}
linhas.push('## Questões sem descritor, por assunto', '', ...Object.entries(semDescritor).map(([a, n]) => `- ${a}: ${n}`), '');
writeFileSync(new URL('../relatorios/saeb.md', import.meta.url), linhas.join('\n'));
