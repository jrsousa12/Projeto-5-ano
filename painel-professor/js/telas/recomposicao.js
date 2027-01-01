// Seção "Ponto de partida e trilha" do relatório da aluna: onde começou, como está agora e o passo do reforço.
import { esc } from '../../../app-aluna/js/util/html.js';
import { dataBonita } from '../../../app-aluna/js/util/datas.js';
import { nomeDescritor } from '../../../app-aluna/js/motor/fichas-diagnostico.js';
import { PASSOS } from '../../../app-aluna/js/motor/trilha.js';
import { recomposicao, trazRecomposicao } from '../recomposicao.js';

const MUDOU = { avancou: '<br><b>📈 Avançou</b>', caiu: '<br><b>📉 Caiu</b>' };

function celulaPartida(p) {
  if (!p) return '—';
  return `${p.inicio.icone} ${p.inicio.prof}${p.refeito ? `<br><small>Refez em ${dataBonita(p.data)}: ${p.ultimo.icone} ${p.ultimo.prof.toLowerCase()}</small>` : ''}`;
}

function celulaAgora({ meta, poucas, mudou }) {
  if (!meta) return '<small>Ainda sem prática</small>';
  const conta = `${Math.round(meta.taxa * 100)}% em ${meta.n} ${meta.n === 1 ? 'questão' : 'questões'}`;
  return poucas ? `${conta}<br><small>Poucas para avaliar</small>` : `${meta.icone} ${conta}${MUDOU[mudou] || ''}`;
}

function celulaTrilha(t) {
  if (!t) return '—';
  if (t.fase === 'concluida') return `🏁 Concluída em ${dataBonita(t.concluida)}`;
  if (t.fase === 'esperando') return `⏳ Passos feitos<br><small>Conferir em ${dataBonita(t.lembrar)}</small>`;
  const voltas = t.voltas ? `<br><small>🔁 Não bateu a meta ${t.voltas} ${t.voltas === 1 ? 'vez' : 'vezes'}</small>` : '';
  if (t.fase === 'lembrar') return `${PASSOS.lembrar.icone} Conferir se ainda lembra${voltas}`;
  const passo = `${PASSOS[t.passo].icone} ${PASSOS[t.passo].nome}<br><small>Passo ${t.numero}${t.total ? ` de ${t.total}` : ''}${t.rever ? ', revendo os cartões' : ''}</small>`;
  return `${passo}${voltas}`;
}

const celulaDegrau = (d) => (d ? `<br><small>🪜 Degrau: ${d.acertos} de ${d.total} (${d.rodadas} ${d.rodadas === 1 ? 'vez' : 'vezes'})</small>` : '');

export function recomposicaoHtml(r) {
  if (!trazRecomposicao(r)) return '<p class="nota">Este relatório é de uma versão antiga do app. Peça um relatório novo para ver esta parte.</p>';
  const l = recomposicao(r);
  if (!l.length) return '<p class="nota">Ainda não fez o "🧭 Meu ponto de partida".</p>';
  return `<p class="nota">Ponto de partida: 2 questões por descritor. Agora: últimas 10 questões. Trilha: reforço, com meta de 80% em cada passo. 🪜 Degrau: questões mais simples (2º e 3º ano) antes do passo; não contam nas outras notas.</p>
    <table class="tabela recomposicao"><thead><tr><th>Descritor</th><th>Ponto de partida</th><th>Agora</th><th>Trilha</th></tr></thead><tbody>
    ${l.map((x) => `<tr><td><b>${x.cod.startsWith('LP') ? '📝' : '➗'} ${esc(x.curto)}</b><br><small>${esc(nomeDescritor(x.cod))}</small></td><td>${celulaPartida(x.partida)}</td>
      <td>${celulaAgora(x)}</td><td>${celulaTrilha(x.trilha)}${celulaDegrau(x.degrau)}</td></tr>`).join('')}</tbody></table>`;
}
