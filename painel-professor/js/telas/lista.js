// Início do painel: alunas com o último relatório, atalhos (tarefa, exercícios) e como receber relatórios.
import { esc } from '../../../app-aluna/js/util/html.js';
import { dataBonita } from '../../../app-aluna/js/util/datas.js';
import { clauFala } from '../../../app-aluna/js/clau.js';
import { fecharSessao } from '../pin.js';
import { ultimo } from '../armazem.js';
import { resumo } from '../analise.js';

function cartaoAluna(k, al) {
  const r = ultimo(al);
  const s = resumo(r);
  return `<a class="cartao aluna-cartao" href="#aluna/${encodeURIComponent(k)}">
    <strong>👧 ${esc(al.nome)}</strong> <span>· relatório de ${dataBonita(r.d)}</span><br>
    <span>★ ${s.estrelas} · ${s.taxa === null ? 'sem prática' : `${Math.round(s.taxa * 100)}% de acertos`} · 📅 ${s.dias} dia(s) em 14 · 📒 ${s.caderno} no caderno</span></a>`;
}

export function telaLista(painel) {
  const alunas = Object.entries(painel.dados.alunas).sort((a, b) => ultimo(b[1]).d.localeCompare(ultimo(a[1]).d));
  painel.tela.innerHTML = `<header class="topo"><h1>👨‍🏫 Painel do professor</h1>
    <button class="btn mini" type="button" id="sair">🔒 Sair</button></header>
    <section class="painel-inicio">
      ${clauFala(alunas.length ? `Oi, professor! Tenho relatório de <strong>${alunas.length}</strong> aluna(s).` : 'Oi, professor! Ainda não chegou nenhum relatório.', 'feliz')}
      <div class="atalhos">
        <a class="btn grande" href="#tarefa">📌 Mandar tarefa</a>
        <a class="btn grande sec" href="#exercicios">🖨️ Exercícios para imprimir</a>
      </div>
      <h2 class="titulo-secao">Alunas</h2>
      ${alunas.map(([k, al]) => cartaoAluna(k, al)).join('') || '<p class="nota">Nenhuma aluna ainda.</p>'}
      <details class="sobre" ${alunas.length ? '' : 'open'}><summary>📥 Como receber os relatórios</summary>
        <p>1. No app, a aluna abre <b>Perfil</b> (🦉) e toca em <b>“Enviar meu relatório ao professor”</b>.</p>
        <p>2. Ela manda o link pelo WhatsApp. 3. Você abre o link <b>neste aparelho</b> e digita o PIN: o relatório fica guardado aqui.</p>
        <p>Nada vai para a internet: o relatório vai dentro do próprio link e fica só neste aparelho.</p></details>
    </section>`;
  painel.tela.querySelector('#sair').addEventListener('click', () => { fecharSessao(); painel.rotear(); });
}
