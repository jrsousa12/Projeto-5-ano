// Simulado da prova (#simulado/materia ou #simulado/geral): responde tudo sem ver se acertou;
// a correção vem no fim, como numa prova de verdade.
import { hoje } from '../util/datas.js';
import { clauFala } from '../clau.js';
import { materia } from '../conteudo.js';
import { cabecalho, barra } from '../comum.js';
import { montarQuestao, enunciado, textoParaOuvir } from '../questoes/montar.js';
import { correta } from '../questoes/corrigir.js';
import { registrarResposta } from '../motor/revisao.js';
import { montarSimulado } from '../motor/simulado.js';
import { TAMANHO_CURTO } from '../motor/vespera.js';
import { assuntosDaProva, gruposDe, nomeDoAlvo } from '../grupos.js';
import { lerRodada, gravarRodada } from '../estado.js';
import { ligarSaida } from '../sair-rodada.js';
import { botaoOuvir, calar } from '../voz.js';
import { mostrarCorrecao } from './simulado-correcao.js';

async function prepararSimulado(app, mid, curto) {
  const volta = `#${curto ? 'simuladocurto' : 'simulado'}/${mid}`;
  const salva = lerRodada();
  if (salva && salva.volta === volta && salva.simulado) return salva;
  const semente = Date.now();
  const itens = montarSimulado(await gruposDe(assuntosDaProva(mid), semente), curto ? TAMANHO_CURTO : undefined);
  return { volta, titulo: `📝 Simulado${curto ? ' curto' : ''}: ${nomeDoAlvo(mid)}`, simulado: true, curto, mid, itens, i: 0, respostas: [], inicio: Date.now(), semente };
}

// curto: simulado do plano da véspera (#simuladocurto/materia), com TAMANHO_CURTO questões.
export async function telaSimulado(app, mid = 'geral', curto = false) {
  if (!assuntosDaProva(mid).length || (curto && mid === 'geral')) { location.hash = '#inicio'; return; }
  const cor = mid === 'geral' ? 'var(--revisar)' : `var(--${materia(mid).id})`;
  const voltar = mid === 'geral' ? '#inicio' : curto ? `#vespera/${mid}` : `#materia/${mid}`;
  const rodada = await prepararSimulado(app, mid, curto);
  const grupos = await gruposDe([...new Set(rodada.itens.map((x) => x.assunto))], rodada.semente);
  const mapa = new Map(grupos.flatMap((g) => g.questoes.map((q) => [q.id, { q, aid: g.aid }])));
  rodada.itens = rodada.itens.filter((x) => mapa.has(x.id));
  gravarRodada(rodada);

  const desenhar = () => {
    calar();
    if (rodada.i >= rodada.itens.length) { gravarRodada(null); mostrarCorrecao(app, rodada, mapa, cor); return; }
    const { q, aid } = mapa.get(rodada.itens[rodada.i].id);
    app.tela.innerHTML = `${cabecalho(rodada.titulo, voltar, cor)}
      <section class="pratica simulado" style="--cor:${cor}">
        ${rodada.i === 0 ? clauFala('Modo prova! Responda com calma. A correção aparece só no final. 🍀', 'pensando', 64) : ''}
        <div class="placar"><span>Questão ${rodada.i + 1} de ${rodada.itens.length}</span><span>📝</span></div>
        ${barra(rodada.i / rodada.itens.length)}
        <article class="cartao-questao">
          <div class="cartao-topo"><span class="nivel">Nível ${q.nivel}</span>${botaoOuvir(textoParaOuvir(q))}</div>
          ${enunciado(q)}
          <div class="area-resposta"></div>
        </article>
        <div class="retorno" aria-live="polite"></div>
      </section>`;
    ligarSaida(app.tela, () => rodada.i > 0);
    montarQuestao(q, app.tela.querySelector('.area-resposta'), (resposta) => {
      const certa = correta(q, resposta);
      registrarResposta(app.estado, q, aid, certa, hoje());
      rodada.respostas.push({ id: q.id, assunto: aid, certa });
      rodada.i++;
      gravarRodada(rodada);
      app.salvar();
      const fim = rodada.i >= rodada.itens.length;
      const el = app.tela.querySelector('.retorno');
      el.innerHTML = `<div class="caixa-retorno guardada"><p>✍️ Resposta guardada!</p>
        <button class="btn grande proxima" type="button">${fim ? 'Ver a correção 🏁' : 'Próxima →'}</button></div>`;
      el.querySelector('.proxima').addEventListener('click', () => { desenhar(); window.scrollTo({ top: 0 }); });
      el.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    });
    if (app.estado.ajustes.vozAuto) app.tela.querySelector('.btn-ouvir')?.click();
  };
  desenhar();
}
