// Descobre onde cada assunto vindo do Gemini se encaixa no app (materias.json) e compara
// com o que já existe: novo, igual (pular), ou substituição (de assunto aprovado ou não).
import { existsSync } from 'node:fs';
import { caminhoAssunto, lerJson } from './arquivos.js';

const normal = (t) => String(t || '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();

// Questões novas ou diferentes em relação ao arquivo atual.
function diferencas(atual, novo) {
  const antes = new Map((atual.questoes || []).map((q) => [q.id, JSON.stringify(q)]));
  return (novo.questoes || []).filter((q) => antes.get(q.id) !== JSON.stringify(q)).length;
}

// Corrige `a` no lugar (id e matéria) e devolve { situacao, destino, notas, mudadas }.
// situacao: novo | igual | substitui | substitui-aprovado | desconhecido
export function encaixar(a, materias) {
  const notas = [];
  const todos = materias.flatMap((m) => m.assuntos.map((x) => ({ ...x, materia: m.id })));
  let ref = todos.find((x) => x.id === a.id);
  if (!ref) {
    const prefixo = String(a.questoes?.[0]?.id || '').replace(/-q\d+$/, '');
    ref = todos.find((x) => x.id === prefixo) || todos.find((x) => normal(x.titulo) === normal(a.titulo));
    if (ref) { notas.push(`id "${a.id}" não existe; encaixei em ${ref.id} (${ref.titulo})`); a.id = ref.id; }
  }
  if (!ref) return { situacao: 'desconhecido', notas: [`"${a.id}" (${a.titulo || 'sem título'}) não está em materias.json`] };
  if (a.materia !== ref.materia) { notas.push(`matéria "${a.materia}" corrigida para ${ref.materia}`); a.materia = ref.materia; }

  const destino = caminhoAssunto(ref.materia, ref.id);
  if (!existsSync(destino)) return { situacao: 'novo', destino, notas };
  const atual = lerJson(destino);
  const mudadas = diferencas(atual, a);
  const igual = JSON.stringify({ ...atual, revisada: false }) === JSON.stringify({ ...a, revisada: false });
  if (igual) return { situacao: 'igual', destino, notas, mudadas: 0 };
  return { situacao: atual.revisada ? 'substitui-aprovado' : 'substitui', destino, notas, mudadas };
}
