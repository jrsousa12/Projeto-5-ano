// Relatório de revisão de um assunto para o dono ler: textos, questões, gabaritos e explicações.
// Uso: node ferramentas/revisao.js <id>   → relatorios/revisao-<id>.md
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { RAIZ, acharAssunto } from './lib/arquivos.js';
import { respostaCerta } from '../app-aluna/js/questoes/corrigir.js';
import { apoioTexto } from './lib/apoio.js';
import { conferirAssunto } from './lib/conferir-contas.js';
import { conferirAssunto as conferirTeoria, TIPOS } from './lib/teoria.js';
import { sugestoesAssunto } from './lib/fichas-teoria.js';
import { conferirAssunto as conferirEspecialista, notas, REGRAS } from './lib/especialista/index.js';

const TIPO = { multipla: 'Múltipla escolha', vf: 'Verdadeiro ou falso', lacuna: 'Completar', ligar: 'Ligar', ordenar: 'Ordenar' };

const novas = (a) => a.questoes.filter((q) => q.nova).length;

export function relatorio(a) {
  const l = [`# Revisão: ${a.titulo}`, '', `- id: \`${a.id}\` · matéria: ${a.materia} · habilidades: ${a.habilidades.join(', ')}`,
    `- Situação: ${a.revisada ? '✅ aprovado' : '🔎 aguardando revisão'} · ${a.questoes.length} questões`,
    ...(novas(a) ? [`- 🆕 **${novas(a)} questões novas aguardando aprovação** (marcadas com 🆕 abaixo; as outras já estão no app)`] : []), '',
    `> Clau: ${a.clau}`, ''];
  if (a.materia === 'matematica') {
    const contas = conferirAssunto(a);
    l.push('## 🔢 Conferidor de contas', contas.length ? contas.map((x) => `- ⚠️ ${x}`).join('\n') : '- ✅ Todas as contas e gabaritos que o motor sabe conferir estão certos.', '');
  }
  const chute = conferirTeoria(a);
  l.push('## 🦉 Fácil de chutar? (motor de teoria)', chute.length ? chute.map((x) => `- ⚠️ \`${x.id}\`: ${TIPOS[x.tipo]}${x.detalhe ? ` (${x.detalhe})` : ''}`).join('\n') : '- ✅ Nenhuma pista que entregue a resposta.', '');
  const esp = notas(conferirEspecialista(a)).filter((p) => p.nota >= 10);
  l.push('## 🎓 Especialista (fatos, gabarito × explicação, escrita)', esp.length
    ? esp.map((p) => `- ⚠️ \`${p.id}\` (risco ${p.nota}): ${p.avisos.map((x) => `${REGRAS[x.regra][1]}: ${x.detalhe}`).join(' · ')}`).join('\n')
    : '- ✅ Nada importante encontrado.', '');
  const ideias = sugestoesAssunto(a);
  if (ideias.length) l.push('## 💡 Ideias erradas da ficha (sugestões de distratores)', ...ideias.flatMap((x) => [`- \`${x.id}\``, ...x.sugestoes.map((s) => `  - ${s.ideia} — _${s.por_que}_`)]), '');
  l.push('## O que vou aprender', ...a.objetivos.map((x) => `- ${x}`), '', '## Cartões');
  a.cartoes.forEach((c, i) => l.push(`${i + 1}. **${c.titulo}**: ${c.texto}${c.exemplo ? `\n   - Exemplo: ${c.exemplo}` : ''}`));
  l.push('', '## Fique de olho', ...a.fiqueDeOlho.map((x) => `- ${x}`), '', '## Palavras-chave',
    ...a.palavrasChave.map((p) => `- **${p.termo}**: ${p.significado}`), '', '## Resumão', ...a.resumao.map((x) => `- ${x}`), '', '## Questões');
  a.questoes.forEach((q, i) => {
    l.push('', `### ${q.nova ? '🆕 ' : ''}${i + 1}. ${TIPO[q.tipo]} · nível ${q.nivel} · ${q.habilidade} · \`${q.id}\``);
    const apoio = apoioTexto(q);
    if (apoio.length) l.push(...apoio, '');
    l.push(q.tipo === 'vf' ? q.afirmacao : q.enunciado);
    if (q.alternativas) q.alternativas.forEach((x, j) => l.push(`- ${j === 0 ? '✅' : '◻️'} ${x}${j > 0 && q.porque ? ` — _${q.porque[j - 1]}_` : ''}`));
    l.push(`- **Gabarito:** ${respostaCerta(q)}`, `- **Explicação:** ${q.explicacao}`);
    if (q.dica) l.push(`- **Dica:** ${q.dica}`);
  });
  l.push('', '---', `Para aprovar: \`node ferramentas/aprovar.js ${a.id}\``, '');
  return l.join('\n');
}

if (process.argv[1]?.endsWith('revisao.js')) {
  const id = process.argv[2];
  const achado = id && acharAssunto(id);
  if (!achado) { console.log(`❌ Assunto "${id}" não encontrado.`); process.exit(1); }
  const pasta = join(RAIZ, 'relatorios');
  mkdirSync(pasta, { recursive: true });
  const destino = join(pasta, `revisao-${id}.md`);
  writeFileSync(destino, relatorio(achado.dados));
  console.log(`OK: relatorios/revisao-${id}.md`);
}
