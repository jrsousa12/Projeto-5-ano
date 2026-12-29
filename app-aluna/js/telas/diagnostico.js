// Meu ponto de partida (#diagnostico): escolhe a parte; #diagnostico/<bloco> (lp1, ma1, ma2…) responde.
// Sem correção na hora; o resultado vem no fim. Fica guardado no progresso: dá para parar e continuar.
import { hoje } from '../util/datas.js';
import { clauFala } from '../clau.js';
import { disponivel, assunto, materia } from '../conteudo.js';
import { cabecalho, barra } from '../comum.js';
import { cartaoQuestao } from '../questoes/cartao.js';
import { montarQuestao } from '../questoes/montar.js';
import { correta } from '../questoes/corrigir.js';
import { registrarResposta } from '../motor/revisao.js';
import { blocos, blocoFeito, porDescritor, iniciarBloco, proxima, totalDoBloco, rodadaServe, concluirBloco } from '../motor/diagnostico.js';
import { ligarSaida } from '../sair-rodada.js';
import { calar } from '../voz.js';
import { mostrarPartida } from './diagnostico-fim.js';

export const blocosDoApp = () => blocos(disponivel);

function situacao(e, b) {
  const r = e.diagnostico.andamento[b.id];
  if (r?.respostas.length) return `▶️ Continuar: ${r.respostas.length} de ${totalDoBloco(r)}`;
  return blocoFeito(e, b) ? '✅ Feito · ver ou refazer' : `${b.cods.length * 2} questões`;
}

function telaEscolha(app) {
  const lista = blocosDoApp().map((b) => `<a class="cartao diag-bloco" href="#diagnostico/${b.id}" style="border-left-color:var(--${b.materia})">
    ${b.icone} <strong>${b.nome}</strong><br><span>${situacao(app.estado, b)}</span></a>`).join('');
  app.tela.innerHTML = `${cabecalho('🧭 Meu ponto de partida', '#inicio', 'var(--revisar)')}
    <section class="pratica diagnostico">
      ${clauFala('Vamos descobrir o que você já sabe e o que vale treinar? <strong>Não vale nota!</strong> Se não souber, tudo bem: escolha a que achar melhor.', 'feliz', 80)}
      ${lista || '<p class="nota">Ainda estamos preparando as questões.</p>'}
      <p class="nota">Faça uma parte por dia, com calma. Dá para parar e continuar depois.</p>
    </section>`;
}

async function carregarQuestoes(mid) {
  const aids = materia(mid).assuntos.map((a) => a.id).filter(disponivel);
  return porDescritor(await Promise.all(aids.map(async (aid) => ({ aid, questoes: (await assunto(aid)).questoes }))));
}

export async function telaDiagnostico(app, id) {
  const bloco = blocosDoApp().find((b) => b.id === id);
  if (!bloco) { telaEscolha(app); return; }
  const e = app.estado;
  const cor = `var(--${bloco.materia})`;
  const questoes = await carregarQuestoes(bloco.materia);
  const achar = (qid) => Object.values(questoes).flat().find((x) => x.q.id === qid);
  const { andamento } = e.diagnostico;
  const comecar = () => { andamento[bloco.id] = iniciarBloco(bloco, questoes, e); app.salvar(); desenhar(); };

  function desenhar() {
    calar();
    const r = andamento[bloco.id];
    const item = proxima(r);
    const i = r.respostas.length;
    const { q, aid } = achar(item.id);
    app.tela.innerHTML = `${cabecalho(`🧭 ${bloco.nome}`, '#diagnostico', cor)}
      <section class="pratica simulado diagnostico" style="--cor:${cor}">
        ${i === 0 ? clauFala('Responda com calma. No final eu mostro o que você já sabe! 🍀', 'pensando', 64) : ''}
        <div class="placar"><span>Questão ${i + 1} de ${totalDoBloco(r)}</span><span>🧭</span></div>
        ${barra(i / totalDoBloco(r))}
        ${cartaoQuestao(q)}
        <div class="retorno" aria-live="polite"></div>
      </section>`;
    ligarSaida(app.tela, () => r.respostas.length > 0 && proxima(r) !== null);
    montarQuestao(q, app.tela.querySelector('.area-resposta'), (resposta) => {
      const certa = correta(q, resposta);
      registrarResposta(e, q, aid, certa, hoje());
      r.respostas.push({ id: q.id, assunto: aid, cod: item.cod, certa });
      const fim = !proxima(r);
      if (fim) concluirBloco(e, r, hoje());
      app.salvar();
      const el = app.tela.querySelector('.retorno');
      el.innerHTML = `<div class="caixa-retorno guardada"><p>✍️ Resposta guardada!</p>
        <button class="btn grande proxima" type="button">${fim ? 'Ver meu resultado 🏁' : 'Próxima →'}</button></div>`;
      el.querySelector('.proxima').addEventListener('click', () => {
        if (fim) { calar(); mostrarPartida(app, bloco, comecar, r.respostas, achar); } else desenhar();
        window.scrollTo({ top: 0 });
      });
      el.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    });
    if (e.ajustes.vozAuto) app.tela.querySelector('.btn-ouvir')?.click();
  }

  if (rodadaServe(andamento[bloco.id], questoes)) desenhar();
  else if (blocoFeito(e, bloco)) mostrarPartida(app, bloco, comecar);
  else comecar();
}
