// Início do painel: alunas com o último relatório, atalhos (tarefa, exercícios, questões), planilhas e como receber relatórios.
import { esc } from '../../../app-aluna/js/util/html.js';
import { dataBonita } from '../../../app-aluna/js/util/datas.js';
import { clauFala } from '../../../app-aluna/js/clau.js';
import { acesso, sair } from '../acesso.js';
import { ultimo } from '../armazem.js';
import { resumo } from '../analise.js';
import { toast } from '../../../app-aluna/js/comum.js';
import { hoje } from '../../../app-aluna/js/util/datas.js';
import { listaMaterias, pronto, textoHabilidade } from '../conteudo.js';
import { planilhaAssuntos, planilhaHabilidades, paraCsv, baixar } from '../planilha.js';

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
        ${acesso()?.controle ? '<a class="btn grande" href="#controle">🏫 Painel de controle</a>' : ''}
        <a class="btn grande" href="#tarefa">📌 Mandar tarefa</a>
        <a class="btn grande sec" href="#calendario">📅 Calendário de provas</a>
        <a class="btn grande sec" href="#exercicios">🖨️ Exercícios para imprimir</a>
        <a class="btn grande sec" href="#questoes">🛠️ Editar questões</a>
        <a class="btn grande sec" href="#turma">👨‍👩‍👧 Crianças e códigos</a>
      </div>
      <h2 class="titulo-secao">Alunas</h2>
      ${alunas.map(([k, al]) => cartaoAluna(k, al)).join('') || '<p class="nota">Nenhuma aluna ainda.</p>'}
      ${alunas.length ? `<div class="acoes-linha planilhas"><button class="btn sec" type="button" data-planilha="assuntos">📊 Planilha das notas</button>
        <button class="btn sec" type="button" data-planilha="habilidades">📊 Planilha das habilidades</button></div>` : ''}
      <details class="sobre" ${alunas.length ? '' : 'open'}><summary>📥 Como receber os relatórios</summary>
        <p>1. No app, a aluna abre <b>Perfil</b> (🦉) e toca em <b>“Enviar meu relatório ao professor”</b>.</p>
        <p>2. Ela manda o link pelo WhatsApp. 3. Você abre o link <b>neste aparelho</b> e entra no painel: o relatório fica guardado aqui.</p>
        <p>Nada vai para a internet: o relatório vai dentro do próprio link e fica só neste aparelho.</p>
        <p><b>Painel instalado</b> (principalmente no iPhone): se o link abrir no navegador e não no painel, copie o link no WhatsApp e cole aqui:</p>
        <button class="btn sec" type="button" id="colar-relatorio">📥 Colar o link do relatório</button></details>
      <p class="nota"><a href="#senha">🔑 Trocar a minha senha</a></p>
    </section>`;
  painel.tela.querySelectorAll('[data-planilha]').forEach((b) => b.addEventListener('click', () => {
    const materias = listaMaterias().map((m) => ({ ...m, assuntos: m.assuntos.filter((a) => pronto(a.id)) })).filter((m) => m.assuntos.length);
    const linhas = b.dataset.planilha === 'assuntos' ? planilhaAssuntos(painel.dados.alunas, materias) : planilhaHabilidades(painel.dados.alunas, textoHabilidade);
    baixar(`clau-${b.dataset.planilha}-${hoje()}.csv`, paraCsv(linhas));
  }));
  painel.tela.querySelector('#colar-relatorio').addEventListener('click', () => {
    const txt = String(prompt('Cole aqui o link do relatório:') || '');
    const i = txt.indexOf('#r=');
    if (i >= 0) location.hash = txt.slice(i).trim(); else if (txt) toast('Este não é um link de relatório do Bora Estudar!.');
  });
  painel.tela.querySelector('#sair').addEventListener('click', () => { sair(); painel.rotear(); });
}
