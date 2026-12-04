// Fila de pendências (fonte única: ferramentas/fichas/pendencias.json). A 1ª é a próxima tarefa.
// Daqui saem os blocos "Próxima tarefa" do topo do CLAUDE.md e do NOTAS.md.
import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import { RAIZ, CONTEUDO, lerJson } from './arquivos.js';

export const ARQ = join(RAIZ, 'ferramentas', 'fichas', 'pendencias.json');
const LEIA = 'Fila de pendências: a 1ª é a próxima tarefa. Editar com node ferramentas/registro.js (--nova, --resolver, --lista). tipo liga ao modelo indicado (modelos.json). aprovar: ids que somem sozinhos quando o dono aprova.';

export const lerPendencias = () => (existsSync(ARQ) ? lerJson(ARQ).pendencias : []);
export const gravarPendencias = (lista) => writeFileSync(ARQ, `${JSON.stringify({ _leia: LEIA, pendencias: lista }, null, 2)}\n`);
const modelos = () => lerJson(join(RAIZ, 'ferramentas', 'fichas', 'modelos.json')).tipos;

// Acha pelo número (1 = a primeira) ou pelo id.
export function acharPendencia(lista, chave) {
  const n = Number(chave);
  return Number.isInteger(n) && n >= 1 && n <= lista.length ? n - 1 : lista.findIndex((p) => p.id === chave);
}

// Pendências de aprovação: tira os assuntos já aprovados; devolve as que ficaram vazias (resolvidas).
export function limparAprovadas(lista) {
  const indice = existsSync(join(CONTEUDO, 'indice.json')) ? lerJson(join(CONTEUDO, 'indice.json')) : {};
  const resolvidas = [];
  const fica = lista.filter((p) => {
    if (!Array.isArray(p.aprovar)) return true;
    p.aprovar = p.aprovar.filter((id) => !indice[id]?.revisada || indice[id]?.novas);
    p.texto = `Dono: ler os relatórios em \`relatorios/\` e aprovar ${p.aprovar.join(', ')} → \`node ferramentas/aprovar.js <id>\``;
    if (p.aprovar.length) return true;
    resolvidas.push(p);
    return false;
  });
  return { lista: fica, resolvidas };
}

const modeloDe = (p) => modelos()[p.tipo] || { modelo: '—', porque: '' };

export function blocoNotas(lista) {
  if (!lista.length) return '## 👉 Próxima tarefa\nNenhuma pendência. Escolher a próxima etapa no `PLANO.md` e registrar com `node ferramentas/registro.js --nova "texto"`.';
  const [p, ...resto] = lista;
  const m = modeloDe(p);
  const l = ['## 👉 Próxima tarefa (ler primeiro)', `**${p.texto}**`, `- Modelo indicado: **${m.modelo}** (${m.porque}). Trocar com \`/model\`.`];
  (p.detalhes || []).forEach((d) => l.push(`- ${d}`));
  if (resto.length) {
    l.push('', '### Depois, nesta ordem');
    resto.forEach((x, i) => {
      l.push(`${i + 2}. ${x.texto} — modelo **${modeloDe(x).modelo}**`);
      (x.detalhes || []).forEach((d) => l.push(`   - ${d}`));
    });
  }
  l.push('', '_Resolveu? `node ferramentas/registro.js --resolver 1 "o que foi feito"` (tira daqui, grava no `HISTORICO.md` e traz a próxima)._');
  return l.join('\n');
}

export function blocoClaude(lista) {
  if (!lista.length) return '> 👉 **Próxima tarefa**: nenhuma pendência registrada (ver `PLANO.md`).';
  const p = lista[0];
  return `> 👉 **Próxima tarefa**: ${p.texto} — modelo **${modeloDe(p).modelo}**. Detalhes e fila: topo do \`NOTAS.md\`. Histórico: \`HISTORICO.md\`.\n> Ao resolver algo: \`node ferramentas/registro.js --resolver 1 "o que foi feito"\`; ajuste avulso: \`--feito "texto"\`.`;
}

// Troca o trecho entre as marcas; se não houver marcas, insere logo depois da linha `depois`.
export function trocarBloco(caminho, nome, conteudo, depois, conferir = false) {
  const ini = `<!-- ${nome}:INICIO (gerado por ferramentas/registro.js; não editar à mão) -->`;
  const fim = `<!-- ${nome}:FIM -->`;
  const txt = readFileSync(caminho, 'utf8');
  const novoBloco = `${ini}\n${conteudo}\n${fim}`;
  const i = txt.indexOf(`<!-- ${nome}:INICIO`);
  const f = txt.indexOf(fim);
  let novo;
  if (i >= 0 && f > i) novo = txt.slice(0, i) + novoBloco + txt.slice(f + fim.length);
  else { const k = txt.indexOf('\n', txt.indexOf(depois)) + 1; novo = `${txt.slice(0, k)}\n${novoBloco}\n${txt.slice(k)}`; }
  if (novo === txt) return true;
  if (conferir) return false;
  writeFileSync(caminho, novo);
  return true;
}
