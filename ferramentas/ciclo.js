// Ciclo do Gemini em um comando, para 1 ou vários assuntos colados juntos:
// lê → descobre onde cada assunto se encaixa → conserta erros repetidos → valida → grava
// (só o que é novo ou autorizado) → relatório → histórico e pendência de aprovação → preparar → commit e push → próximo lote.
// Uso: node ferramentas/ciclo.js <arquivo.txt|-> [--analisar] [--substituir|--acrescentar] [--sem-push]
//   --analisar   só mostra o diagnóstico (não grava nada)   ("-" lê da entrada padrão)
//   --substituir permite trocar um assunto que já existe (tira a aprovação dele)
//   --acrescentar junta as questões novas a um assunto que já existe (ficam "nova" até o dono aprovar)
import { readFileSync, mkdirSync, existsSync } from 'node:fs';
import { dirname } from 'node:path';
import { execFileSync } from 'node:child_process';
import { materias, gravarJson, lerJson } from './lib/arquivos.js';
import { juntarQuestoes } from './lib/acrescentar.js';
import { validarAssunto, avisosAssunto } from './lib/regras.js';
import { lerResposta } from './lib/blocos.js';
import { encaixar } from './lib/encaixe.js';
import { consertarAssunto } from './lib/consertos.js';
import { gerarIndice } from './indice.js';
import { gravarLote, proximosSemConteudo } from './lib/lote.js';
import { montarPrompt } from './prompt-gemini.js';
import { anotar } from './lib/historico.js';
import { novaPendencia } from './registro.js';

const ASSINATURA = 'Co-Authored-By: Claude <noreply@anthropic.com>';
const rodar = (cmd, a) => execFileSync(cmd, a, { encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] });

// 1) Lê e analisa cada assunto.
export function analisar(bruto, ms = materias(), substituir = false, acrescentar = false) {
  const r = lerResposta(bruto);
  const itens = r.assuntos.map((a) => {
    const enc = encaixar(a, ms);
    const correcoes = []; const pendencias = [];
    if (enc.situacao === 'desconhecido') return { a, enc, correcoes, pendencias, erros: enc.notas, avisos: [], acao: 'fora' };
    consertarAssunto(a, correcoes, pendencias);
    if (acrescentar && enc.situacao.startsWith('substitui')) {
      const j = juntarQuestoes(lerJson(enc.destino), a);
      correcoes.push(`${j.novas} questão(ões) nova(s) acrescentada(s)${j.repetidas ? `; ${j.repetidas} repetida(s) ficaram de fora` : ''}`);
      const erros = validarAssunto(j.dados, ms);
      return { a: j.dados, enc, correcoes, pendencias, erros, avisos: avisosAssunto(j.dados), acao: erros.length ? 'erro' : j.novas ? 'acrescentar' : 'igual', novas: j.novas };
    }
    const erros = validarAssunto(a, ms);
    const avisos = avisosAssunto(a);
    let acao = 'gravar';
    if (erros.length) acao = 'erro';
    else if (enc.situacao === 'igual') acao = 'igual';
    else if (enc.situacao.startsWith('substitui') && !substituir) acao = 'bloqueado';
    return { a, enc, correcoes, pendencias, erros, avisos, acao };
  });
  return { ...r, itens };
}

const ROTULO = {
  gravar: '✅ GRAVAR', acrescentar: '➕ ACRESCENTAR (as novas esperam a aprovação)', igual: '⏭️  já está igual no app (pulado)', erro: '❌ NÃO GRAVA (erros abaixo)',
  fora: '❌ não sei onde encaixar', bloqueado: '⛔ já existe e é diferente: só grava com --substituir',
};
export function relatorio(r) {
  const l = [`📥 ${r.itens.length} assunto(s) na resposta${r.cortado ? ' · ⚠️ resposta CORTADA no fim (peça ao Gemini "continue")' : ''}`];
  r.falhas.forEach((x) => l.push(`❌ ${x}`));
  if (r.correcoes.length) l.push(`🔧 texto: ${[...new Set(r.correcoes)].join('; ')}`);
  for (const it of r.itens) {
    const sit = it.enc.situacao === 'substitui-aprovado' ? ' (o atual está APROVADO)' : '';
    const dif = it.enc.mudadas ? ` · ${it.enc.mudadas} questão(ões) diferente(s)` : '';
    l.push(`• ${it.a.id} [${it.a.materia}] ${it.a.questoes.length} questões → ${ROTULO[it.acao]}${sit}${dif}`);
    it.enc.notas.forEach((x) => l.push(`   📍 ${x}`));
    it.correcoes.forEach((x) => l.push(`   🔧 ${x}`));
    it.pendencias.forEach((x) => l.push(`   👀 ${x}`));
    it.erros.forEach((x) => l.push(`   ❌ ${x}`));
    it.avisos.forEach((x) => l.push(`   ⚠️  ${x}`));
  }
  return l.join('\n');
}

if (process.argv[1]?.endsWith('ciclo.js')) {
  const args = process.argv.slice(2);
  const arq = args.find((x) => !x.startsWith('--') || x === '-');
  const tem = (f) => args.includes(f);
  if (!arq) { console.log('Uso: node ferramentas/ciclo.js <arquivo.txt|-> [--analisar] [--substituir|--acrescentar] [--sem-push]'); process.exit(1); }
  const bruto = arq === '-' ? readFileSync(0, 'utf8') : readFileSync(arq, 'utf8');
  const r = analisar(bruto, materias(), tem('--substituir'), tem('--acrescentar'));
  console.log(relatorio(r));
  const gravar = r.itens.filter((it) => it.acao === 'gravar' || it.acao === 'acrescentar');
  if (tem('--analisar') || !gravar.length) {
    console.log(tem('--analisar') ? '\n(só análise: nada foi gravado)' : '\nNada para gravar.');
    process.exit(0);
  }

  // 2) Grava, relatório de revisão e preparar.
  for (const { a, enc } of gravar) { mkdirSync(dirname(enc.destino), { recursive: true }); gravarJson(enc.destino, a); }
  gerarIndice();
  const ids = gravar.map((it) => it.a.id);
  ids.forEach((id) => rodar('node', ['ferramentas/revisao.js', id]));
  let prep;
  try { prep = rodar('node', ['ferramentas/preparar.js', '--sem-navegador']); } catch (e) { console.log((e.stdout || '') + (e.stderr || '')); console.log('❌ preparar falhou (arquivos gravados, sem commit).'); process.exit(1); }
  const resumo = prep.split('\n').filter((x) => /TUDO OK|❌/.test(x)).join(' | ');

  // 3) Histórico, pendência de aprovação (no topo do CLAUDE.md e do NOTAS.md), commit e push.
  anotar(gravar.map((it) => `- 📥 Importado do Gemini: ${it.a.id} (${it.novas ? `+${it.novas} novas, total ` : ''}${it.a.questoes.length} questões${it.correcoes.length ? `; ${it.correcoes.length} conserto(s) automático(s)` : ''})`));
  novaPendencia({ id: `aprovar-${ids.join('-')}`.slice(0, 60), tipo: 'revisar', titulo: `aprovação de ${ids.join(', ')}`, aprovar: ids, texto: '', detalhes: gravar.flatMap((it) => it.pendencias.map((x) => `👀 ${x}`)) }, true);
  rodar('git', ['add', '-A']);
  try { rodar('git', ['commit', '-qm', `Importa ${ids.join(', ')} (aguarda aprovação)\n\n${ASSINATURA}`]); } catch { /* nada novo */ }
  let push = 'sem push';
  if (!tem('--sem-push')) {
    push = 'push FALHOU';
    for (let i = 0; i < 4; i++) { try { rodar('git', ['push', '-q', '-u', 'origin', 'HEAD']); push = 'push ok'; break; } catch { /* tenta de novo */ } }
  }
  console.log(`\n✅ gravados: ${ids.join(', ')} | ${resumo} | ${push}`);
  console.log(`Relatórios: ${ids.map((id) => `relatorios/revisao-${id}.md`).join(', ')} → depois: node ferramentas/aprovar.js <id>`);

  // 4) Próximo lote para o Gemini (se ainda faltar conteúdo).
  const proximos = proximosSemConteudo(3);
  if (!proximos.length) console.log('\nTodos os assuntos de materias.json já têm conteúdo.');
  else {
    const lote = gravarLote(proximos, montarPrompt);
    if (existsSync(lote)) console.log(`\nPRÓXIMO LOTE (${lote}):\n\n\`\`\`\`\n${readFileSync(lote, 'utf8').trimEnd()}\n\`\`\`\``);
  }
}
