// Ajudantes comuns dos testes de navegador: responder uma questão (certo ou errado) e achar a questão da rodada.
import { readFileSync } from 'node:fs';
import { questoesSorteadas } from '../../app-aluna/js/motor/sorteio.js';
import { semMarcas } from '../../app-aluna/js/util/html.js';

export const lerConteudo = (rel) => JSON.parse(readFileSync(new URL(`../../app-aluna/conteudo/${rel}`, import.meta.url)));
const ler = lerConteudo;

// Mapa id → questão de todos os assuntos com conteúdo de uma matéria (a prévia mostra também os não aprovados).
export function questoesDaMateria(mid) {
  const indice = ler('indice.json');
  const m = ler('materias.json').materias.find((x) => x.id === mid);
  return new Map(m.assuntos.map((a) => a.id).filter((id) => indice[id])
    .flatMap((id) => ler(`${mid}/${id}.json`).questoes.map((q) => [q.id, q])));
}

// Questão da rodada: escrita ou sorteada, refeita com a semente da rodada.
export const questaoDaRodada = (mapa, r, id) => mapa.get(id) || questoesSorteadas(id.replace(/-qs-.*$/, ''), { semente: r.semente }).find((q) => q.id === id);

// Texto exato da opção (sem os ** do negrito; escapa parênteses, ponto de interrogação etc.).
export const exato = (t) => new RegExp(`^${semMarcas(t).replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}$`);

export async function responder(p, q, certo) {
  const area = p.locator('.area-resposta');
  if (q.tipo === 'vf') {
    const v = certo ? q.resposta : !q.resposta;
    await area.getByRole('button', { name: v ? 'Verdadeiro' : 'Falso' }).click();
  } else if (q.tipo === 'multipla' || q.tipo === 'lacuna') {
    await area.getByRole('button', { name: semMarcas(certo ? q.alternativas[0] : q.alternativas[1]), exact: true }).click();
  } else if (q.tipo === 'ligar') {
    const pares = certo ? q.pares : q.pares.map(([e], i) => [e, q.pares[(i + 1) % q.pares.length][1]]);
    for (const [e, d] of pares) {
      await area.locator('[data-l="e"]', { hasText: exato(e) }).click();
      await area.locator('[data-l="d"]', { hasText: exato(d) }).click();
    }
    await area.getByRole('button', { name: 'Conferir' }).click();
  } else if (q.tipo === 'ordenar') {
    const ordem = certo ? q.itens : [...q.itens].reverse();
    for (const t of ordem) await area.locator('.opcao', { hasText: exato(t) }).click();
    await area.getByRole('button', { name: 'Conferir' }).click();
  }
}
