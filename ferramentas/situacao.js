// Situação do projeto no PLANO.md (parte automática): etapas, conteúdo por assunto, próxima prova,
// próxima tarefa e modelo indicado. Fontes: fichas/etapas.json, fichas/modelos.json, materias.json e o conteúdo.
// Uso: node ferramentas/situacao.js   (também roda no preparar.js)
import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import { RAIZ, materias, lerJson, assuntosEscritos } from './lib/arquivos.js';
import { lerPendencias } from './lib/pendencias.js';
import { hoje as hojeDe, diasEntre, dataBonita } from '../app-aluna/js/util/datas.js';

const FICHAS = join(RAIZ, 'ferramentas', 'fichas');
const INICIO = '<!-- SITUACAO:INICIO (gerado por ferramentas/situacao.js; não editar à mão) -->';
const FIM = '<!-- SITUACAO:FIM -->';
const ICONE = { feito: '✅', andamento: '🔄', pendente: '⏳' };

// Situação de cada assunto: aprovado (no app), revisar (importado, falta o dono aprovar) ou falta (só o prompt).
export function situacaoAssuntos() {
  const escritos = new Map(assuntosEscritos().map(({ dados }) => [dados.id, dados]));
  return materias().map((m) => ({
    ...m,
    assuntos: m.assuntos.map((a) => {
      const d = escritos.get(a.id);
      return { ...a, estado: !d ? 'falta' : d.revisada ? 'aprovado' : 'revisar', questoes: d?.questoes.length || 0 };
    }),
  }));
}

// Regra da próxima tarefa: primeiro o que o dono precisa aprovar; depois o conteúdo da prova mais próxima;
// por fim, a primeira etapa em andamento (ou, se não houver, a primeira que ainda não foi feita).
export function proximaTarefa(ms, etapas, modelos, hoje) {
  const revisar = ms.flatMap((m) => m.assuntos.filter((a) => a.estado === 'revisar').map((a) => a.id));
  const tipo = (t) => ({ tipo: t, ...modelos.tipos[t] });
  if (revisar.length) {
    return { texto: `Dono: ler os relatórios em \`relatorios/\` e aprovar (${revisar.join(', ')}) → \`node ferramentas/aprovar.js <id>\``, ...tipo('revisar') };
  }
  const comProva = ms.filter((m) => m.prova && m.prova >= hoje && m.assuntos.some((a) => a.estado === 'falta'))
    .sort((a, b) => a.prova.localeCompare(b.prova));
  if (comProva.length) {
    const m = comProva[0];
    const a = m.assuntos.find((x) => x.estado === 'falta');
    return { texto: `Colar no Gemini \`roteiros/prompts/${a.id}.md\` (${a.titulo}, prova de ${m.nome} em ${dataBonita(m.prova)}) e trazer a resposta para importar`, ...tipo('conteudo') };
  }
  const e = etapas.find((x) => x.status === 'andamento') || etapas.find((x) => x.status !== 'feito');
  return e ? { texto: `Etapa ${e.n}: ${e.nome}`, ...tipo(e.tipo) } : { texto: 'Tudo feito! Escolher novas funcionalidades em `funcionalidades.md`.', ...tipo('planejamento') };
}

export function montarSituacao(hoje = hojeDe()) {
  const etapas = lerJson(join(FICHAS, 'etapas.json')).etapas;
  const modelos = lerJson(join(FICHAS, 'modelos.json'));
  const ms = situacaoAssuntos();
  const todos = ms.flatMap((m) => m.assuntos);
  const conta = (e) => todos.filter((a) => a.estado === e).length;
  // A fila do motor de registro manda (fichas/pendencias.json); sem fila, vale a regra automática.
  const fila = lerPendencias();
  const prox = fila.length ? { texto: fila[0].texto, tipo: fila[0].tipo, ...modelos.tipos[fila[0].tipo] } : proximaTarefa(ms, etapas, modelos, hoje);
  const l = [INICIO, `_Atualizado em ${dataBonita(hoje)}._`, '', '### 👉 Próxima tarefa',
    `- ${prox.texto}`, `- **Modelo indicado: ${prox.modelo}** (${prox.porque}). Trocar com \`/model\`.`];
  if (prox.tipo === 'revisar') {
    // A revisão é do dono; o conteúdo seguinte pode andar ao mesmo tempo.
    const semRevisar = ms.map((m) => ({ ...m, assuntos: m.assuntos.map((a) => (a.estado === 'revisar' ? { ...a, estado: 'aprovado' } : a)) }));
    const par = proximaTarefa(semRevisar, etapas, modelos, hoje);
    l.push(`- **Em paralelo**: ${par.texto} — modelo indicado: **${par.modelo}**.`);
  }
  if (ms.some((m) => m.prova)) l.push('', '### Provas', '| Data | Matéria | Faltam | Assuntos no app |', '|---|---|---|---|');
  ms.filter((m) => m.prova).sort((a, b) => a.prova.localeCompare(b.prova)).forEach((m) => {
    const n = diasEntre(hoje, m.prova);
    const ok = m.assuntos.filter((a) => a.estado === 'aprovado').length;
    l.push(`| ${dataBonita(m.prova)} | ${m.nome} | ${n < 0 ? 'já foi' : n === 0 ? '**hoje**' : `${n} dia(s)`} | ${ok} de ${m.assuntos.length} |`);
  });
  l.push('', '### Etapas', '| # | Etapa | Situação | Modelo |', '|---|---|---|---|');
  etapas.forEach((e) => l.push(`| ${e.n} | ${e.nome} | ${ICONE[e.status]} ${e.status}${e.data ? ` (${e.data})` : ''} | ${modelos.tipos[e.tipo]?.modelo || '—'} |`));
  l.push('', `### Conteúdo (${conta('aprovado')} no app · ${conta('revisar')} aguardando o dono · ${conta('falta')} com prompt pronto)`,
    'Legenda: ✅ aprovado e no app · 🔎 importado, falta o dono aprovar · 📝 falta o Gemini (prompt pronto em `roteiros/prompts/`)');
  ms.filter((m) => m.assuntos.length).forEach((m) => {
    const itens = m.assuntos.map((a) => `${{ aprovado: '✅', revisar: '🔎', falta: '📝' }[a.estado]} ${a.titulo}${a.questoes ? ` (${a.questoes} q.)` : ''}`);
    l.push(`- **${m.nome}**: ${itens.join(' · ')}`);
  });
  const vazias = ms.filter((m) => !m.assuntos.length).map((m) => m.nome);
  if (vazias.length) l.push(`- **Sem assuntos ainda**: ${vazias.join(', ')} (app mostra "Ainda estamos construindo isso!")`);
  l.push(FIM);
  return l.join('\n');
}

export function gerarSituacao() {
  const caminho = join(RAIZ, 'PLANO.md');
  const plano = existsSync(caminho) ? readFileSync(caminho, 'utf8') : '';
  const i = plano.indexOf(INICIO.slice(0, 22));
  const f = plano.indexOf(FIM);
  if (i < 0 || f < 0) throw new Error('PLANO.md sem as marcas SITUACAO:INICIO/FIM');
  writeFileSync(caminho, plano.slice(0, i) + montarSituacao() + plano.slice(f + FIM.length));
}

if (process.argv[1]?.endsWith('situacao.js')) {
  gerarSituacao();
  console.log('OK: situação atualizada no PLANO.md');
}
