// Meu calendário (#calendario): provas, trabalhos e entregas do professor + tarefas com prazo.
// Exporta também o cartão da tela inicial.
import { esc } from '../util/html.js';
import { hoje, dataBonita, diaDeReferencia } from '../util/datas.js';
import { clauFala } from '../clau.js';
import { cabecalho } from '../comum.js';
import { listaMaterias, disponivel } from '../conteudo.js';
import { emVespera } from '../motor/vespera.js';
import { agenda, marcarFeito, textoFaltam, TIPOS_CALENDARIO } from '../motor/calendario.js';
import { situacaoTarefa, estrelasDoEstado } from '../motor/tarefas.js';

function minhaAgenda(estado) {
  const tarefas = Object.values(estado.tarefas || {}).map((t) => ({ ...t, completa: situacaoTarefa(t, estrelasDoEstado(estado)).completa }));
  return agenda(estado, tarefas, hoje(), diaDeReferencia(hoje()));
}

const materiaDo = (x) => listaMaterias().find((m) => m.id === x.m);
function tituloDo(x) {
  if (x.t === 'tarefa') return '📌 Tarefa do professor';
  const m = materiaDo(x);
  return `${TIPOS_CALENDARIO[x.t].icone} ${TIPOS_CALENDARIO[x.t].nome}${m ? ` de ${esc(m.nome)}` : ''}`;
}

function acaoDo(x) {
  if (x.t === 'tarefa') return `<a class="btn sec" href="#tarefas">${x.feito ? '✅ Tarefa completa' : 'Ver a tarefa'}</a>`;
  if (x.t !== 'prova') return `<label class="chave"><input type="checkbox" data-feito="${esc(x.i)}" ${x.feito ? 'checked' : ''}> Já fiz</label>`;
  const m = materiaDo(x);
  if (!m) return '';
  const lista = m.assuntos.filter((a) => x.a.includes(a.id) && disponivel(a.id));
  return `${lista.length ? `<details class="cai-na-prova"><summary>📖 O que cai na prova (${lista.length})</summary>
      <ul>${lista.map((a) => `<li><a href="#assunto/${a.id}">${esc(a.titulo)}</a></li>`).join('')}</ul></details>` : ''}
    ${emVespera(x.d, hoje()) ? `<a class="btn" href="#vespera/${m.id}">🌙 Plano da véspera</a>` : `<a class="btn sec" href="#materia/${m.id}">Estudar para a prova</a>`}`;
}

const cartao = (x) => `<li class="evento ${x.feito ? 'feito' : ''} ${x.faltam < 0 ? 'atrasado' : ''}" ${x.m ? `style="--cor:var(--${esc(x.m)})"` : ''}>
  <p class="quando"><strong>${textoFaltam(x.faltam)}</strong> <span>${dataBonita(x.d)}</span></p>
  <h3>${tituloDo(x)}${x.feito ? ' ✅' : ''}</h3>
  ${x.r ? `<p class="recado">“${esc(x.r)}”</p>` : ''}${acaoDo(x)}</li>`;

export function telaCalendario(app) {
  const { proximos, atrasados } = minhaAgenda(app.estado);
  const fala = proximos.length ? 'Estas são as suas próximas datas. Um pouquinho por dia e tudo fica pronto! 💪'
    : 'Nenhuma data marcada por enquanto. Quando o professor mandar o calendário, ele aparece aqui! 📬';
  app.tela.innerHTML = `${cabecalho('📅 Meu calendário', '#inicio')}
    <section class="calendario">${clauFala(fala, proximos.length ? 'feliz' : 'pensando')}
      ${atrasados.length ? `<h2 class="titulo-secao">Ainda dá tempo de terminar</h2><ul class="eventos">${atrasados.map(cartao).join('')}</ul>` : ''}
      ${proximos.length ? `<h2 class="titulo-secao">Próximas datas</h2><ul class="eventos">${proximos.map(cartao).join('')}</ul>` : ''}
    </section>`;
  app.tela.querySelectorAll('[data-feito]').forEach((c) => c.addEventListener('change', () => {
    const id = c.dataset.feito;
    marcarFeito(app.estado, id, c.checked);
    app.salvar();
    telaCalendario(app);
    [...app.tela.querySelectorAll('[data-feito]')].find((x) => x.dataset.feito === id)?.focus();
  }));
}

// Início: a próxima coisa por fazer (some quando não há nada).
export function cartaoCalendario(estado) {
  const { proximos, atrasados } = minhaAgenda(estado);
  const abertos = [...atrasados, ...proximos].filter((x) => !x.feito);
  if (!abertos.length && !proximos.length) return '';
  const x = abertos[0];
  // Prova já aparece na contagem regressiva, logo acima: aqui basta a quantidade.
  const texto = !x ? 'Tudo feito por aqui! ✅' : x.t === 'prova' ? `${abertos.length} ${abertos.length === 1 ? 'data marcada' : 'datas marcadas'}`
    : `${tituloDo(x)}: ${textoFaltam(x.faltam).toLowerCase()} (${dataBonita(x.d)})`;
  return `<a class="cartao calendario-cartao" href="#calendario">🗓️ <strong>Meu calendário</strong><br>
    <span>${texto}</span></a>`;
}
